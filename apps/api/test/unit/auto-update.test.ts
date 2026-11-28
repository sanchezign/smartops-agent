import { spawnSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Automatic patch updates of the demo VM (ADR-037): a nightly timer runs auto-update.sh, which deploys the
 * latest GitHub release with deploy.sh ONLY when it is a patch of the running version and old enough, and
 * rolls back (database untouched) when the deploy fails. These tests run the real script with a fake
 * deploy.sh, a fake curl (GitHub + Healthchecks) and a fake systemctl.
 */
const ROOT = fileURLToPath(new URL("../../../../", import.meta.url));
const read = (path: string): string => readFileSync(join(ROOT, path), "utf8");
const posix = (p: string) => p.replace(/\\/g, "/");

const service = read("deploy/systemd/smartops-auto-update.service");
const timer = read("deploy/systemd/smartops-auto-update.timer");
const hostSetup = read("deploy/bin/host-setup.sh");
const has = (cmd: string) =>
  spawnSync("bash", ["-c", `command -v ${cmd} >/dev/null && echo yes`], {
    encoding: "utf8",
  }).stdout.includes("yes");
const bash = has("true");
const directive = (text: string, key: string): string[] =>
  [...text.matchAll(new RegExp(`^${key}=(.*)$`, "gm"))].map((m) => m[1]!);
const hm = (h: string, m: string) => Number(h) * 60 + Number(m);

describe("auto-update units", () => {
  it("runs the running release's script, after Docker and the network, with a time limit", () => {
    expect(directive(service, "ExecStart")).toEqual([
      "/opt/smartops/current/bin/auto-update.sh run",
    ]);
    expect(directive(service, "Type")).toEqual(["oneshot"]);
    expect(directive(service, "Requires")).toEqual(["docker.service"]);
    expect(directive(service, "TimeoutStartSec")).toEqual(["45min"]);
  });

  it("is installed and enabled by install-units.sh (the switch file decides, not the unit)", () => {
    expect(read("deploy/bin/install-units.sh")).toContain(
      "systemctl enable --now smartops-auto-update.timer",
    );
  });

  // Local (Montevideo) minutes of the other night jobs; the timer states its time zone explicitly.
  const cal = /^OnCalendar=\*-\*-\* (\d\d):(\d\d):00 America\/Montevideo$/m.exec(timer);
  const delay = Number(/^RandomizedDelaySec=(\d+)min$/m.exec(timer)?.[1]);
  const start = cal ? hm(cal[1]!, cal[2]!) : NaN;

  it("starts at 05:00 Montevideo (explicit time zone), up to 10 minutes later, and never catches up", () => {
    expect(cal?.slice(1, 3)).toEqual(["05", "00"]);
    expect(delay).toBe(10);
    expect(directive(timer, "Persistent")).toEqual(["false"]);
  });

  it("starts after the apt timers, the backup and the 04:00 security reboot", () => {
    const apt = [...hostSetup.matchAll(/"apt-daily(?:-upgrade)? (\d\d):(\d\d)"/g)].map((m) =>
      hm(m[1]!, m[2]!),
    );
    expect(apt).toHaveLength(2);
    const b = /^OnCalendar=\*-\*-\* (\d\d):(\d\d):00$/m.exec(
      read("deploy/systemd/smartops-backup.timer"),
    );
    const r = /Automatic-Reboot-Time "(\d\d):(\d\d)"/.exec(hostSetup);
    const others = [...apt, hm(b![1]!, b![2]!), hm(r![1]!, r![2]!)];
    // Each of them starts and (the reboot included) is over well before 05:00.
    expect(Math.max(...others) + 30).toBeLessThanOrEqual(start);
  });
});

describe.skipIf(!bash)("auto-update.sh", () => {
  // GitHub's answer comes from $FAKE_RELEASE; a Healthchecks ping is recorded in $FAKE_STATE/hc.
  const FAKE_CURL = `#!/usr/bin/env bash
url="\${!#}"
case "$url" in
  https://hc.example/*)
    body=""; prev=""
    for a in "$@"; do [ "$prev" = "--data-raw" ] && body="$a"; prev="$a"; done
    printf '%s %s\\n' "\${url#https://hc.example/check}" "$body" >>"$FAKE_STATE/hc" ;;
  https://api.example/*) [ -f "$FAKE_RELEASE" ] && cat "$FAKE_RELEASE" || exit 22 ;;
  *) exit 7 ;;
esac
`;
  // deploy.sh <v> [--rollback …]: recorded; fails when <v> is listed in $FAKE_STATE/fail.
  const FAKE_DEPLOY = `#!/usr/bin/env bash
echo "$*" >>"$FAKE_STATE/deploys"
if grep -qx "$1" "$FAKE_STATE/fail" 2>/dev/null; then echo "ERROR: $1 is not healthy" >&2; exit 1; fi
echo "deployed $1"
`;
  const hoursAgo = (h: number) =>
    new Date(Date.now() - h * 3_600_000).toISOString().replace(/\.\d+Z$/, "Z");

  function setup(opts: {
    current?: string;
    latest?: string | null;
    publishedHoursAgo?: number;
    switchFile?: string;
    fail?: string[];
  }) {
    const dir = mkdtempSync(join(tmpdir(), "autoupd-"));
    const bin = join(dir, "bin"); // the running release's bin/ (auto-update.sh + lib.sh + deploy.sh)
    const fake = join(dir, "fake"); // curl and systemctl on PATH
    const etc = join(dir, "etc");
    const state = join(dir, "state");
    const fstate = join(dir, "fstate");
    for (const d of [bin, fake, etc, state, fstate]) mkdirSync(d);
    copyFileSync(join(ROOT, "deploy/bin/auto-update.sh"), join(bin, "auto-update.sh"));
    copyFileSync(join(ROOT, "deploy/bin/lib.sh"), join(bin, "lib.sh"));
    const exe = (path: string, text: string) => {
      writeFileSync(path, text);
      chmodSync(path, 0o755);
    };
    exe(join(bin, "deploy.sh"), FAKE_DEPLOY);
    exe(join(fake, "curl"), FAKE_CURL);
    exe(join(fake, "systemctl"), "#!/usr/bin/env bash\nexit 0\n");
    if (opts.current) {
      writeFileSync(join(state, "current"), `${opts.current}\n`);
      const rel = join(dir, "releases", opts.current, "bin");
      mkdirSync(rel, { recursive: true });
      exe(
        join(rel, "deploy.sh"),
        FAKE_DEPLOY.replace("$FAKE_STATE/deploys", "$FAKE_STATE/rollbacks"),
      );
    }
    if (opts.fail) writeFileSync(join(fstate, "fail"), `${opts.fail.join("\n")}\n`);
    if (opts.switchFile !== undefined) writeFileSync(join(etc, "auto-update.env"), opts.switchFile);
    writeFileSync(join(etc, "monitor.env"), "HC_UPDATE_URL=https://hc.example/check\n");
    const release = join(fstate, "release.json");
    if (opts.latest !== null) {
      // Shaped like GitHub's pretty-printed answer (several lines, other fields around).
      writeFileSync(
        release,
        `{\n  "url": "x",\n  "tag_name": "v${opts.latest ?? "0.19.6"}",\n  "name": "v${opts.latest ?? "0.19.6"}",\n  "published_at": "${hoursAgo(opts.publishedHoursAgo ?? 5)}",\n  "body": "notes"\n}\n`,
      );
    }
    const run = (...args: string[]) => {
      const r = spawnSync(
        "bash",
        [
          "-c",
          `PATH="$(cygpath -u "$FAKE_BIN" 2>/dev/null || echo "$FAKE_BIN"):$PATH"; bash "$SCRIPT" "$@"`,
          "auto-update",
          ...args,
        ],
        {
          encoding: "utf8",
          env: {
            ...process.env,
            SMARTOPS_LOCAL: "1",
            SMARTOPS_ETC: posix(etc),
            SMARTOPS_HOME: posix(dir),
            AUTO_UPDATE_RELEASES_URL: "https://api.example/releases/latest",
            FAKE_BIN: posix(fake),
            FAKE_STATE: posix(fstate),
            FAKE_RELEASE: posix(release),
            SCRIPT: posix(join(bin, "auto-update.sh")),
          },
          timeout: 60_000,
        },
      );
      return { code: r.status ?? -1, out: `${r.stdout}${r.stderr}` };
    };
    const lines = (name: string) =>
      existsSync(join(fstate, name))
        ? readFileSync(join(fstate, name), "utf8").trim().split("\n")
        : [];
    const log = () =>
      existsSync(join(state, "auto-update.log"))
        ? readFileSync(join(state, "auto-update.log"), "utf8")
        : "";
    const switchFile = () => readFileSync(join(etc, "auto-update.env"), "utf8");
    return { run, lines, log, switchFile };
  }

  it("deploys a patch of the running version that is old enough, and reports success", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6" });
    const r = s.run("run");
    expect(r.code, r.out).toBe(0);
    expect(s.lines("deploys")).toEqual(["0.19.6"]);
    expect(s.lines("rollbacks")).toEqual([]);
    expect(s.log()).toContain("OK: 0.19.6 is live (was 0.19.5)");
    expect(s.lines("hc")).toEqual(["/start ", " deployed 0.19.6 (was 0.19.5)"]);
  });

  it("never deploys a minor or a major by itself (only logs it)", () => {
    for (const latest of ["0.20.0", "1.0.0"]) {
      const s = setup({ current: "0.19.5", latest });
      const r = s.run("run");
      expect(r.code, r.out).toBe(0);
      expect(s.lines("deploys")).toEqual([]);
      expect(s.log()).toContain(`${latest} is not a patch of 0.19.5`);
    }
  });

  it("waits until the release is 2 hours old (the images are pushed, the owner can say off)", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6", publishedHoursAgo: 1 });
    expect(s.run("run").code).toBe(0);
    expect(s.lines("deploys")).toEqual([]);
    expect(s.log()).toContain("published 1 h ago (wait 2 h)");
  });

  it("does nothing when already up to date, when the running version is newer, or when nothing is deployed", () => {
    for (const [current, latest, why] of [
      ["0.19.6", "0.19.6", "already the latest release"],
      ["0.19.7", "0.19.6", "newer than the latest release"],
      [undefined, "0.19.6", "nothing is deployed yet"],
    ] as const) {
      const s = setup({ current, latest });
      expect(s.run("run").code).toBe(0);
      expect(s.lines("deploys")).toEqual([]);
      expect(s.log()).toContain(why);
    }
  });

  it("compares versions as numbers, not as text (0.19.10 is newer than 0.19.9)", () => {
    const s = setup({ current: "0.19.9", latest: "0.19.10" });
    expect(s.run("run").code).toBe(0);
    expect(s.lines("deploys")).toEqual(["0.19.10"]);
  });

  it("off: skips every run (and says so); on puts it back; missing file = on", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6" });
    expect(s.run("status").out).toContain("auto-update: on  (file:");
    expect(s.run("off").code).toBe(0);
    expect(s.switchFile()).toContain("AUTO_UPDATE=off");
    expect(s.run("run").code).toBe(0);
    expect(s.lines("deploys")).toEqual([]);
    expect(s.log()).toContain("auto-update is off");
    expect(s.run("on").code).toBe(0);
    expect(s.run("run").code).toBe(0);
    expect(s.lines("deploys")).toEqual(["0.19.6"]);
  });

  it("status shows what the next run would do, and changes nothing", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6" });
    const r = s.run("status");
    expect(r.code).toBe(0);
    expect(r.out).toContain("running: 0.19.5");
    expect(r.out).toContain("latest release: 0.19.6");
    expect(r.out).toContain("next run would: deploy 0.19.6");
    expect(s.lines("deploys")).toEqual([]);
  });

  it("a failed deploy goes back to the running version (database untouched) and alerts", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6", fail: ["0.19.6"] });
    const r = s.run("run");
    expect(r.code).toBe(1);
    expect(s.lines("deploys")).toEqual(["0.19.6"]);
    expect(s.lines("rollbacks")).toEqual(["0.19.5 --rollback --skip-backup"]);
    expect(s.log()).toContain("FAILED: deploy of 0.19.6: 0.19.6 is not healthy");
    expect(s.log()).toContain("rolled back to 0.19.5");
    expect(s.lines("hc").at(-1)).toMatch(
      /^\/fail deploy of 0\.19\.6 failed .*rolled back to 0\.19\.5$/,
    );
  });

  it("says loudly when the rollback fails too (never forces --accept-newer-schema)", () => {
    const s = setup({ current: "0.19.5", latest: "0.19.6", fail: ["0.19.6", "0.19.5"] });
    expect(s.run("run").code).toBe(1);
    expect(s.lines("rollbacks")).toEqual(["0.19.5 --rollback --skip-backup"]);
    expect(s.log()).toContain("ROLLBACK FAILED");
    expect(s.lines("hc").at(-1)).toContain("AND the rollback to 0.19.5 failed");
  });

  it("GitHub not answering is a failure with an alert, and nothing is deployed", () => {
    const s = setup({ current: "0.19.5", latest: null });
    expect(s.run("run").code).toBe(1);
    expect(s.lines("deploys")).toEqual([]);
    expect(s.lines("hc").at(-1)).toContain("/fail could not read the latest release");
  });

  it("an unknown command is refused", () => {
    const s = setup({ current: "0.19.5" });
    const r = s.run("deploy-now");
    expect(r.code).toBe(1);
    expect(r.out).toContain("usage: auto-update.sh status | run | on | off");
  });
});
