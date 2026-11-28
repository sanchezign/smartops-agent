#!/usr/bin/env bash
# Automatic PATCH updates of the public demo (ADR-037, runbook §1.1). Still the pull model of ADR-023: the
# server asks GitHub which release is the latest and deploys it with deploy.sh (backup, migrations, health
# checks through Caddy). Nothing pushes into the server and CI holds no credential of it.
#
#   sudo auto-update.sh status    the switch, the running version, the latest release and what `run` would do
#   sudo auto-update.sh run       what the nightly timer does (05:00 Montevideo); safe to run by hand
#   sudo auto-update.sh off       stop deploying by itself (takes effect at once)
#   sudo auto-update.sh on        deploy patch releases by itself again (the default)
#
# What `run` deploys, and only then:
#   - the latest GitHub release is a PATCH of the running version (0.19.5 -> 0.19.6: same major.minor, higher
#     patch). A minor or major (new features, maybe migrations that need a person) is only logged: deploy it
#     by hand as before.
#   - it was published at least AUTO_UPDATE_MIN_AGE_HOURS ago (default 2): release.yml has finished pushing
#     the images, and the owner has time to say `off` if something looks wrong.
# If the deploy fails, the previous version goes back (deploy.sh --rollback, database untouched) and
# Healthchecks gets a /fail with the reason, if HC_UPDATE_URL is set in monitor.env. The 5-minute monitor
# alerts anyway if the demo is down.
#
# The switch is /etc/smartops/auto-update.env (no secrets): AUTO_UPDATE=on|off, AUTO_UPDATE_MIN_AGE_HOURS=N.
# Without the file it is ON. Every run is logged in /opt/smartops/state/auto-update.log.
# shellcheck source=deploy/bin/lib.sh
. "$(dirname "$0")/lib.sh"
require_root

AUTO_UPDATE_ENV="${AUTO_UPDATE_ENV:-$SMARTOPS_ETC/auto-update.env}"
MONITOR_ENV="${MONITOR_ENV:-$SMARTOPS_ETC/monitor.env}"
# Public endpoint, no token: 60 requests an hour per IP are plenty for one request a night.
RELEASES_URL="${AUTO_UPDATE_RELEASES_URL:-https://api.github.com/repos/sanchezign/smartops-agent/releases/latest}"
here="$(cd "$(dirname "$0")" && pwd)"

value() { # key → value in the switch file ("" when missing)
  [ -f "$AUTO_UPDATE_ENV" ] || return 0
  grep -E "^$1=" "$AUTO_UPDATE_ENV" | tail -n 1 | cut -d= -f2- || true
}
switch() { [ "$(value AUTO_UPDATE)" = "off" ] && echo off || echo on; }
min_age_hours() {
  local h
  h="$(value AUTO_UPDATE_MIN_AGE_HOURS)"
  [[ "$h" =~ ^[0-9]+$ ]] && echo "$h" || echo 2
}
write_switch() {
  local tmp
  mkdir -p "$(dirname "$AUTO_UPDATE_ENV")"
  tmp="$(mktemp "$AUTO_UPDATE_ENV.XXXXXX")"
  printf 'AUTO_UPDATE=%s\nAUTO_UPDATE_MIN_AGE_HOURS=%s\n' "$1" "$(min_age_hours)" >"$tmp"
  chmod 644 "$tmp"
  mv "$tmp" "$AUTO_UPDATE_ENV"
}
hc_url() { grep -E '^HC_UPDATE_URL=' "$MONITOR_ENV" 2>/dev/null | tail -n 1 | cut -d= -f2- || true; }
record() {
  mkdir -p "$STATE_DIR"
  printf '%s  %s\n' "$(date -u +%FT%TZ)" "$*" >>"$STATE_DIR/auto-update.log"
  log "$*"
}

# The latest release as "<version> <published epoch seconds>", from GitHub's JSON (no jq on the server).
latest_release() {
  local json tag published
  json="$(curl -fsS -m 20 --retry 3 -H 'Accept: application/vnd.github+json' "$RELEASES_URL")" || return 1
  tag="$(printf '%s' "$json" | tr -d '\n' | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"v\{0,1\}\([^"]*\)".*/\1/p')"
  published="$(printf '%s' "$json" | tr -d '\n' | sed -n 's/.*"published_at"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')"
  [[ "$tag" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || return 1
  published="$(date -u -d "$published" +%s 2>/dev/null)" || return 1
  printf '%s %s\n' "$tag" "$published"
}

# What `run` would do: "deploy <v>", or "skip <reason>". Never changes anything.
decide() {
  local current="$1" latest="$2" published="$3" now age_h
  [ -n "$current" ] || { echo "skip nothing is deployed yet (the first deploy is by hand)"; return; }
  [ "$latest" != "$current" ] || { echo "skip $current is already the latest release"; return; }
  if [ "$(printf '%s\n%s\n' "$current" "$latest" | sort -V | tail -n 1)" != "$latest" ]; then
    echo "skip the running $current is newer than the latest release $latest"
    return
  fi
  if [ "${current%.*}" != "${latest%.*}" ]; then
    echo "skip $latest is not a patch of $current (minor or major): deploy it by hand"
    return
  fi
  now="$(date -u +%s)"
  age_h=$(((now - published) / 3600))
  if [ "$age_h" -lt "$(min_age_hours)" ]; then
    echo "skip $latest was published ${age_h} h ago (wait $(min_age_hours) h)"
    return
  fi
  echo "deploy $latest"
}

cmd="${1:-status}"
case "$cmd" in
  status)
    current="$(read_state current)"
    echo "auto-update: $(switch)  (file: $AUTO_UPDATE_ENV$([ -f "$AUTO_UPDATE_ENV" ] || echo ', missing = on'))"
    echo "running: ${current:-none}"
    if rel="$(latest_release)"; then
      read -r latest published <<<"$rel"
      echo "latest release: $latest (published $(date -u -d "@$published" +%FT%TZ))"
      echo "next run would: $(decide "$current" "$latest" "$published")"
    else
      echo "latest release: could not ask GitHub ($RELEASES_URL)"
    fi
    if command -v systemctl >/dev/null 2>&1; then
      systemctl list-timers smartops-auto-update.timer --no-pager 2>/dev/null | sed -n '1,2p' || true
    fi
    [ -f "$STATE_DIR/auto-update.log" ] && { echo "last runs:"; tail -n 5 "$STATE_DIR/auto-update.log" | sed 's/^/  /'; }
    exit 0
    ;;
  on | off)
    write_switch "$cmd"
    log "auto-update $(echo "$cmd" | tr '[:lower:]' '[:upper:]')"
    exit 0
    ;;
  run) ;;
  *) die "usage: auto-update.sh status | run | on | off" ;;
esac

hc="$(hc_url)"
if [ "$(switch)" = "off" ]; then
  record "skip: auto-update is off ($AUTO_UPDATE_ENV)"
  hc_ping "$hc" "" "auto-update is off"
  exit 0
fi

# A deploy by hand in progress wins: skip tonight instead of failing on its lock (and "rolling back" it).
mkdir -p "$STATE_DIR"
if command -v flock >/dev/null 2>&1; then
  exec 8>"$STATE_DIR/deploy.lock"
  if ! flock -n 8; then
    record "skip: another deploy is running"
    hc_ping "$hc" "" "another deploy is running"
    exit 0
  fi
  exec 8>&-
fi

current="$(read_state current)"
if ! rel="$(latest_release)"; then
  record "FAILED: could not read the latest release from $RELEASES_URL"
  hc_ping "$hc" /fail "could not read the latest release from GitHub"
  exit 1
fi
read -r latest published <<<"$rel"
decision="$(decide "$current" "$latest" "$published")"
if [ "${decision%% *}" != "deploy" ]; then
  record "skip: ${decision#skip }"
  hc_ping "$hc" "" "${decision#skip }"
  exit 0
fi

record "deploying $latest (running: $current)"
hc_ping "$hc" /start
if out="$("$here/deploy.sh" "$latest" 2>&1)"; then
  printf '%s\n' "$out" >&2
  record "OK: $latest is live (was $current)"
  hc_ping "$hc" "" "deployed $latest (was $current)"
  exit 0
fi
printf '%s\n' "$out" >&2
reason="$(printf '%s\n' "$out" | grep 'ERROR:' | tail -n 1 | sed 's/^.*ERROR: //')"
record "FAILED: deploy of $latest: ${reason:-see journalctl -u smartops-auto-update}"

# Back to the version that was running. Its own deploy.sh (the release directory is still there), database
# untouched. If $latest already applied a migration that $current does not know, deploy.sh refuses: that
# decision (--accept-newer-schema or a restore) is the owner's, so it is reported, not forced.
back="$RELEASES_DIR/$current/bin/deploy.sh"
if [ -x "$back" ] && "$back" "$current" --rollback --skip-backup >&2; then
  record "rolled back to $current"
  hc_ping "$hc" /fail "deploy of $latest failed (${reason:-see the journal}); rolled back to $current"
else
  record "ROLLBACK FAILED: $current did not come back; see runbook §2"
  hc_ping "$hc" /fail "deploy of $latest failed AND the rollback to $current failed: runbook §2"
fi
exit 1
