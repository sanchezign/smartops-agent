# ADR-037: The demo VM deploys patch releases by itself; release builds apply Debian's fixes

Date: 2026-11-28
Status: accepted (the owner asked for it, 2026-11-28). Amends ADR-023 (deploys were only by hand) and ADR-036
point 4 (a red nightly scan of an OS package needed a hand-made digest or package bump).

## Context

Since ADR-036 the Docker base images are covered only by the nightly Trivy scan of the published images. In
November 2026 it went red three times for Debian packages of the `node:24-bookworm-slim` base (apt on 11-05,
libpam on 11-27, libzstd1 on 11-28). Each time: a pull request naming the packages, a release, and a deploy that
the owner runs by hand on the VM through OCI Bastion. The owner does not want to repeat the deploy every time.

Options weighed (all free):

1. **A nightly timer on the VM that deploys the latest patch release with `deploy.sh`** (pull, as today).
2. **Watchtower** (or any tool that swaps containers when an image tag changes): it would bypass `deploy.sh` —
   no backup before migrating, no migrations, no seed, no health checks through Caddy, no rollback — and needs
   the Docker socket. Rejected.
3. **Deploy from GitHub Actions through OCI Bastion**: CI would need an OCI API key and an SSH key of the VM,
   breaking ADR-023's rule that CI holds no credential of the server, and Bastion sessions must be created per
   run. Rejected.

## Decision

1. Both Dockerfiles run `apt-get update && apt-get upgrade -y --no-install-recommends` in the runtime stage (as
   root, before `USER node`, lists removed, no new packages). Every release build therefore brings every Debian
   fix that exists that day; the per-package steps (libpam) are gone. `release.yml` still blocks the release
   on any fixable HIGH / CRITICAL finding left. A guard test (`image-exceptions.test.ts`) keeps the step.
2. `deploy/bin/auto-update.sh` and `smartops-auto-update.timer` (05:00 Montevideo, after the 04:00 security
   reboot) ask GitHub's public API for the latest release and run `deploy.sh <version>` only when it is a
   **patch** of the running version (same major.minor) and was published at least 2 hours earlier. Minors and
   majors stay a manual deploy.
3. If the deploy fails, the script runs the previous version's `deploy.sh --rollback --skip-backup` (database
   untouched; it never passes `--accept-newer-schema`) and pings an optional Healthchecks check
   (`HC_UPDATE_URL` in `monitor.env`) with `/fail`. The 5-minute monitor alerts anyway if the demo is down.
4. On by default; `sudo auto-update.sh off` (file `/etc/smartops/auto-update.env`, no secrets) stops it.

## Consequences

- A security fix reaches the demo without anyone on the VM: merge the fix, merge the release pull request, and
  the VM deploys it the next night. A pure Debian rebuild still needs a release (a `fix(docker):` commit).
- Builds are less reproducible: the same commit built on two days can get different Debian package versions.
  Accepted: the Trivy gate checks what is published, and the images are pinned by version tag on the VM.
- Whatever is released as a patch reaches the public demo unattended. Merges to `main` stay human (ruleset,
  release-please PR), and the 2-hour delay leaves time to say `off`.
- The VM makes one unauthenticated request a night to `api.github.com`.
- Getting the timer onto the VM needs one last manual deploy (the first release that ships it).
