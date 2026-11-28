# CI/CD (phase 11)

Design decisions: [ADR-022](adr/ADR-022-ci-cd.md). Test suites and what they cover:
[testing.md](testing.md).

The design started on a **private repository on GitHub Free**: no branch protection / rulesets,
no CodeQL, no GitHub secret scanning or push protection, no dependency-review action and no
artifact attestations API on private repos. Each gap got a free replacement below. Since
2026-10-09 the repository is **public**: `main` has an active ruleset (pull request required,
rebase-merge only, linear history, no force push, no deletion, and the five required checks
`quick`, `plan`, `integration-coverage`, `e2e`, `images`), secret scanning with push protection
and private vulnerability reporting are on, and `E2E_POLICY` is `public` (checked 2026-10-17).
CodeQL is still not configured.

## Workflows

| Workflow | File                             | Triggers                                                          | Jobs                                                                   |
| -------- | -------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------- |
| CI       | `.github/workflows/ci.yml`       | push (any branch), PR to `main`, nightly 03:00 Montevideo, manual | `quick`, `plan`, `integration-coverage`, `e2e`, `images`, `main-guard` |
| Release  | `.github/workflows/release.yml`  | push to `main`, manual                                            | `release-please`, `build` (4× native), `merge` (2×)                    |
| Security | `.github/workflows/security.yml` | Mondays 03:00 + every day 03:30 Montevideo, manual                | `security` (weekly: full-history gitleaks + audit), `nightly-scan`     |

### CI jobs

- **quick** — every push to any branch (and pull requests from forks). Its check is attached to
  the commit, so it also shows on the pull request without running twice:
  actionlint + zizmor on the workflows, gitleaks on the NEW commits, `pnpm install
--frozen-lockfile`, the dependency audit gate, the documentation link check (phase 13,
  `apps/api/scripts/ci/doc-links.ts`: relative links and anchors, offline), `format:check`, `lint`, `typecheck`,
  `test:fast` (API unit + e2e with Supertest, panel logic), and the **deploy bundle** checks
  (phase 12, `scripts/ci/check-deploy-bundle.sh`: shellcheck on every server / CI script,
  `caddy validate` + `caddy fmt`, `docker compose config` of `deploy/compose.yaml` with fake
  values and its invariants — only Caddy publishes ports, Postgres / n8n / worker on the
  internal network, n8n without editor or telemetry, demo without any real key, third-party
  images pinned by digest). The 1 GB **light profile** (`deploy/compose.light.yaml`, ADR-025) gets
  the same treatment plus its own invariants: no n8n or worker service, one process
  (`dist/demo-server.js`, `DEMO_ORCHESTRATOR=internal`), a memory cap on every service that adds
  up to at most 768 MiB.
- **plan** — pull requests, nightly and manual runs. Decides:
  - `code`: false for docs-only changes and for release-please's PRs (then the slow jobs skip);
  - `docker`: Dockerfiles, `.dockerignore`, any `package.json`, the lockfile, Prisma,
    `apps/admin/next.config.ts`, `scripts/ci/`, `deploy/` or `n8n/workflows/` changed (the
    deploy bundle and the workflows ship inside the API image) — always on manual runs, never
    nightly;
  - `e2e`: `apps/api/scripts/ci/e2e-policy.ts` with the repository variable `E2E_POLICY`.
- **integration-coverage** — Postgres 17 service container → `pnpm test:coverage` (API unit +
  integration against the real DB + panel; the coverage ratchet thresholds are the gate) →
  `pnpm build`.
- **e2e** — Postgres service → Playwright (desktop Chromium, Pixel 7, iPhone/WebKit, axe
  checks) against a production build of the panel and the API in DEMO_MODE. Browsers are
  installed on every run (no cache — user decision). Report uploaded on failure (7 days).
- **images** — builds the API and panel images (amd64, never pushed), checks that no image
  contains `.env` files, keys or secrets (`scripts/ci/image-secrets-check.sh`), runs both
  container smoke tests (`scripts/ci/{api,admin}-container-smoke.sh`: migrations, health,
  SIGTERM → exit 0, fake values only) and Trivy (fixable HIGH/CRITICAL OS packages: a warning in the pull
  request, blocking in the release).
- **main-guard** — push to `main`: fails if the commit does not belong to a merged pull
  request. A second safety net behind the ruleset on `main` (which already refuses a push without a
  pull request), together with the local pre-push hook (`pnpm hooks:install` once per clone;
  `ALLOW_PUSH_TO_MAIN=1` overrides it). GitHub links a merged commit to its pull request a few
  seconds after the merge, so the check retries up to 6 times, 10 s apart (PR #13, 2026-10-17).

### E2E policy (one variable)

| `E2E_POLICY`        | Pull requests      | Nightly                        | Manual |
| ------------------- | ------------------ | ------------------------------ | ------ |
| `private` (default) | only PRs to `main` | only if `main` changed in 24 h | always |
| `public`            | every PR           | only if `main` changed in 24 h | always |

Switch it in Settings → Secrets and variables → Actions → Variables. Unset = `private`.

## Running the slow suite by hand

GitHub only shows **Run workflow** for workflows that exist on the **default branch**. Until
`ci.yml` is on `main` (phase 11 close), the way to run the slow suite is a pull request:

1. On GitHub: **Pull requests → New pull request**, base `main`, compare
   `feat/phase-11-ci-cd` → **Create draft pull request**.
2. The `pull_request` run starts by itself: `plan` → `integration-coverage` + `e2e` +
   `images` (the Dockerfiles are new against `main`). `quick` already ran on the push.
3. Follow it in **Actions → CI** (the run named after the PR). The same draft PR is reused to
   close the phase.

Once `ci.yml` is on `main`: **Actions → CI → Run workflow → branch** → Run. A manual run
executes `quick`, `plan`, `integration-coverage`, `e2e` and `images` on that branch.

## Timings and minutes budget

GitHub Free, private: 2,000 Linux minutes / month; every job is rounded UP to the minute;
arm64 standard runners (`ubuntu-24.04-arm`) also consume the included minutes.

Measured on GitHub (2026-09-28, PR #2, run 36366205273 — all green, 0 flaky; `quick` from the
push run 36366200541). The jobs of one run execute in parallel: a PR to `main` is green
~7 min after the push.

| Job                  | Runs                              | Wall time | Billed | Main steps                                                                     |
| -------------------- | --------------------------------- | --------- | ------ | ------------------------------------------------------------------------------ |
| quick                | every push                        | 2 m 00 s  | 2 min  | install, audit, format, lint, typecheck, 1,139 fast tests                      |
| plan                 | PR, manual, nightly               | 6 s       | 1 min  | docs-only / Docker / E2E decisions                                             |
| integration-coverage | PR to main, manual, nightly       | 5 m 14 s  | 6 min  | `test:coverage` 210 s (real Postgres), `build` 46 s, install 16 s              |
| e2e                  | per `E2E_POLICY`                  | 6 m 58 s  | 7 min  | browsers + OS deps 42 s, build + 76 tests 322 s (Playwright exits right after) |
| images               | PR/manual when Docker inputs move | 4 m 06 s  | 5 min  | builds 64 s + 90 s, secrets check 35 s, smoke tests 16 s, Trivy 33 s           |
| release (v0.11.0)    | once per release                  | 3 m 55 s  | 17 min | 4 builds in parallel + publish (table below)                                   |

Nightly runs happen only when `main` got commits in the last 24 h.

First release, v0.11.0 (2026-09-28, run 36371046144, all green on the first attempt — including
arm64, built and tested there for the first time). Jobs run in parallel: tag + images published
3 m 55 s after the merge.

| Job                 | Wall time   | Billed    | Local build | Secrets check | Smoke | Trivy | Push by digest |
| ------------------- | ----------- | --------- | ----------- | ------------- | ----- | ----- | -------------- |
| release-please      | 12 s        | 1 min     | —           | —             | —     | —     | —              |
| build api (amd64)   | 3 m 16 s    | 4 min     | 86 s        | 20 s          | 14 s  | 18 s  | 22 s           |
| build api (arm64)   | 2 m 53 s    | 3 min     | 75 s        | 13 s          | 11 s  | 22 s  | 19 s           |
| build admin (amd64) | 3 m 07 s    | 4 min     | 102 s       | 17 s          | 2 s   | 17 s  | 18 s           |
| build admin (arm64) | 2 m 26 s    | 3 min     | 84 s        | 8 s           | 2 s   | 17 s  | 12 s           |
| publish api / admin | 18 s / 23 s | 1 + 1 min | —           | —             | —     | —     | —              |

The native arm64 runners (`ubuntu-24.04-arm`) were FASTER than amd64 here. Push by digest
reuses the checked build (same builder cache) and adds the SBOM + provenance attestations —
they show up as `unknown/unknown` entries next to `linux/amd64` and `linux/arm64` in the
multi-arch index. A release costs **17 billed minutes** (plus ~3 for the CI run of the same push).

Monthly estimate while private, with the billed minutes above: 60 pushes × 2 + 8 PRs to
`main` × 3 runs × ~19 (plan + integration + e2e + images) + ~15 nightly runs × 14 + 2
releases × ~20 (measured: 17 + 3) ≈ **830 min / month**, well under half the quota. Set the Actions budget to
**$0** so an overrun stops instead of billing (see the settings checklist).

First real run (2026-09-27, run 36358940283) failed and fixed in phase 11: a ZIP-bomb unit
test over the 5 s timeout under coverage (bomb sized down), the panel image assuming an
unversioned empty `public/` (now `robots.txt`, optional copy), toast colors below WCAG AA
(darker texts), and the E2E hanging ~24 min after its last test — pnpm 12 runs children in a
new process group, so Playwright's kill of the web server's group missed them; web servers
now run plain `node` + `exec`, with `gracefulShutdown` and a 20 min step timeout (the suite took 12.7 min in CI on 2026-10-17, 764 s; 12 min until phase 16; the job allows 25).

## Releases

- One version for the whole repository (root, API, panel and both images). Tags `vX.Y.Z`.
  v1.0.0 is reserved for the deployed and audited public demo.
- release-please keeps a **release PR** (`chore(main): release X.Y.Z`) up to date on every
  push to `main`, with the changelog built from Conventional Commits. Merging it (rebase-merge,
  only when the maintainer says so) creates the tag and the GitHub release, and the **same run**
  builds the images: a tag created with `GITHUB_TOKEN` never triggers another workflow.
- To force a version, put `Release-As: X.Y.Z` in the body of a commit **that changes at least
  one file** (one-shot; a `release-as` in the config would propose the same version forever — a
  guard test forbids it). **Never in an empty commit:** GitHub's rebase-merge drops empty
  commits, so the footer never reaches `main`. That happened with the first attempt at 0.11.0
  (`chore: release 0.11.0`, empty): release-please proposed 0.1.1 from the `fix` commits. The
  version was forced again by the docs fix that added this note (PR `fix/release-as-0.11.0`).
  The first release's compare link (`v0.1.0...`) is broken — no `v0.1.0` tag exists; accepted.
- Release PRs are opened / updated with `GITHUB_TOKEN`. Since June 2026 GitHub runs workflows on
  such bot PRs **only after a person approves them** (GitHub changelog 2026-06-11): the CI run
  shows "action_required" until you press _Approve workflows to run_ on the PR. `plan` then
  skips the slow suite for `release-please--*` branches (the diff is versions + CHANGELOG only).
  Seen once on v0.11.0: when release-please updated the PR while the first run was still
  waiting for approval, the new run failed at startup with 0 jobs ("workflow file issue") —
  cause not confirmed; watch the next release. Avoiding the approval entirely needs a GitHub App
  or PAT token for release-please — the first real secret in CI, not adopted.
- Merge phase PRs with **rebase-merge**, never squash: a squash would drop the individual
  Conventional Commit types and any `Release-As:` footer the changelog and version rely on.
  Rebase-merge keeps each commit, but not EMPTY ones (see above).
- Images: `ghcr.io/sanchezign/smartops-api` and `ghcr.io/sanchezign/smartops-admin`, tags
  `X.Y.Z`, `X.Y` and `sha-xxxxxxx` (no `latest`: deploys pin a version). Built natively on
  amd64 and arm64 runners (the Oracle VM of phase 12 is ARM), every architecture checked
  BEFORE the push (secrets check, container smoke test, Trivy), pushed by digest with SBOM and
  provenance, merged into one multi-arch tag. **Private while the repository is private**
  (re-decided in phase 12). Nothing is deployed by CI yet (phase 12).
- **If an image build fails during a release** (the tag and GitHub release already exist): use
  **Re-run failed jobs** on THAT release run — it keeps the release-please outputs. A new
  manual run of `release.yml` would not rebuild anything (`release_created` is false then). The
  arm64 images are first built and tested in the release run itself (`ci.yml` builds amd64
  only), so watch the first release closely.
- API image: one image, three commands — `node dist/server.js` (default), `node
dist/worker.js`, `node node_modules/prisma/build/index.js migrate deploy` (release step).
  Configuration only through environment variables. Panel image: Next.js `standalone`
  (`NEXT_OUTPUT=standalone`, only in the Dockerfile — Windows cannot build it without symlink
  rights), `NEXT_PUBLIC_API_BASE` is a build argument (default `/api/v1`, same origin).

## Security alerts policy (ADR-028)

Pull requests block only what the change introduces (diff-mode audit gate; Trivy in the `images` job is a warning;
the release still blocks). What already exists is owned by the **nightly scan** (`security.yml`, job
`nightly-scan`, daily 03:30 Montevideo, 2 billed minutes): the strict audit gate on main's lockfile and Trivy (OS
packages and libraries, fixable HIGH/CRITICAL, `.trivyignore`) on the published images of the latest GitHub release.
A finding, a scan that cannot run or a report that proves nothing was scanned makes the run red; GitHub's e-mail
about the failed scheduled run is the notification. Run it by hand: `gh workflow run security.yml` (the Actions tab
shows the same). Accepted findings go in `security/audit-exceptions.json` (+ `.trivyignore`): CRITICAL ≤ 7 days,
HIGH ≤ 30 days.

### Is the nightly scan still running?

A red run e-mails you; a scan that **never starts** does not. Check now and then (and after a long break) that the
last scheduled run is from the last 24 hours:

```bash
gh run list --workflow security.yml --event schedule --limit 3
gh api repos/sanchezign/smartops-agent/actions/workflows --jq '.workflows[] | select(.state != "active") | [.name, .state] | @tsv'
```

While the repository is **private** nothing disables the schedule. Once it is **public**, GitHub disables scheduled
workflows after 60 days without repository activity ([docs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows));
the second command then prints `Security … disabled_inactivity`. Any
commit is activity; re-enable with `gh workflow enable security.yml` (and `ci.yml`, which has a nightly run too).

## Supply chain

- Actions pinned to full commit SHAs (version in a comment); tool images pinned as
  `image:tag@sha256:…`; since 2026-11-23 they are bumped by hand (Renovate opens security PRs only, ADR-036).
- Renovate (Mend app, free): **security fix PRs only since 2026-11-23** (owner decision, ADR-036, amends ADR-028).
  A first package rule `{ matchPackageNames: ["*"], enabled: false }` turns off every normal update (major, minor,
  patch, pin, digest, Docker images, GitHub Actions, tool images) and `lockFileMaintenance` is off;
  `vulnerabilityAlerts.enabled: true` (label `security`, release age 1 day) and `osvVulnerabilityAlerts: true` keep
  the security PRs, because Renovate adds each alert as a rule with `force: { ...vulnerabilityAlerts }` (same as the
  official `security:only-security-updates` preset). Security PRs ignore the schedule and `prConcurrentLimit`.
  Alerts come from Dependabot alerts (needs the Mend app with `read` on "Dependabot alerts") and OSV, both for
  **direct** dependencies only: **Docker base images and transitive dependencies are covered ONLY by the nightly
  scan** (Trivy + strict audit); when it turns red, the fix is a manual PR. The older rules (grouping, the daily
  `node` / `postgres` digest rule, majors disabled for Prisma, ESLint, Next, React and the Node/Postgres images) are
  kept but no longer create PRs. Dependabot cannot update pnpm 12 lockfiles, so it is used for **alerts only**.
- Renovate automerge (2026-11-01; since ADR-036 it only applies to security fix PRs): **only `patch` updates of npm packages** (`matchManagers: ["npm"]`, the lockfile
  dependencies) merge themselves, through GitHub's auto-merge (`platformAutomerge`), so the ruleset's required checks
  decide and the merge is a **rebase** (the repo does not squash: it would break the release-please changelog); the
  3-day release age still applies. A grouped PR merges itself only when every update in it is a patch. **The owner
  always merges:** GitHub Actions and the tool / n8n / base images (they run inside CI or with release permissions:
  supply-chain risk), the pinned packages (prisma, @prisma/client, @prisma/adapter-pg, next, eslint-config-next,
  react, react-dom, eslint, @eslint/js), minor / major updates and lockFileMaintenance. Needs **Settings → General →
  Allow auto-merge** on.
- `pnpm audit --prod` gate (`apps/api/scripts/security/audit-gate.ts --base auto`, ADR-028), **diff mode**:
  the same audit runs on the base (merge-base with `origin/main`; the previous tip of `main` on a push to
  `main`) and on the head, and only HIGH/CRITICAL findings the change **introduces** (an advisory, package and
  version absent from the base) block, unless listed in `security/audit-exceptions.json`. Findings already in the
  base are a `::warning::` ("pre-existing"). So an advisory published today cannot turn a docs-only pull request
  red. If the base cannot be resolved the gate falls back to strict. Without `--base` (the weekly and nightly
  security runs) it is strict: every finding counts.
  Exceptions need a justification, a `severity` and an expiry that is at most **7 days (critical) / 30 days
  (high)** after `addedAt` (a test enforces it for the pnpm audit and the image exceptions; a `high` exception
  never covers a critical advisory). **No exceptions are open today (2026-11-01)**: the four earlier ones were fixed by updating the dependencies. `pnpm-workspace.yaml` has an `overrides` entry `"next>postcss": "8.5.28"`: next 15.5 pins postcss 8.4.31 exactly (GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849); remove it when next stops pinning postcss 8.4.x.
- Docker image OS packages (Trivy): in a **pull request** a fixable HIGH/CRITICAL finding is a warning
  annotation (the release still blocks, `release.yml`); both images are always scanned. Accepted CVEs live in `.trivyignore` (mounted into the Trivy container, `--ignorefile`,
  `--show-suppressed` prints what was ignored) and, with the reason and expiry, in the same
  `security/audit-exceptions.json` under `imageExceptions` (a test keeps both identical). Current: no OS exceptions (the seven Perl CVEs
  of 2026-10 are fixed by the node 24.22.1 base image, perl-base 5.36.0-7+deb12u4; the Dockerfile workaround step was removed on 2026-10-23). Since 2026-11-28 (ADR-037) both Dockerfiles run `apt-get upgrade` in the runtime stage, so every release build brings the Debian fixes that exist that day (it replaced the libpam-only step of 2026-11-27, CVE-2025-6020, and fixes CVE-2026-124851 in libzstd1): when the nightly scan goes red for a Debian package, a new release is the fix, and the VM deploys a patch release by itself (runbook §1.1). Base-image digest bumps that fix OS
  CVEs are security patches: the `minimumReleaseAge` rule does not apply to them (2026-10-06: digest moved to
  `d6aa754f…`, which fixed libpcre2 CVE-2026-103111).
- gitleaks: new commits on every push, the whole history weekly; `.gitleaks.toml` allowlists
  exact file + value pairs only (three fake test constants).
- Workflows: `permissions: {}` at the top, the minimum per job, `persist-credentials: false`,
  no `${{ }}` inside `run:` scripts (values go through `env:`), no Actions cache in the release
  workflow (cache poisoning), checked by actionlint and zizmor.

## GitHub settings checklist (the maintainer applies them; CI never changes repo settings)

Names follow the GitHub UI in September 2026 and may move slightly.

1. **Settings → Actions → General**
   - Actions permissions: _Allow sanchezign, and select non-sanchezign, actions and reusable
     workflows_ → allow actions created by GitHub, and specify: `pnpm/action-setup@*`,
     `docker/*`, `googleapis/release-please-action@*`.
   - Enable **Require actions to be pinned to a full-length commit SHA**.
   - Artifact and log retention: **14 days**.
   - Fork pull request workflows: require approval for all outside collaborators.
   - Workflow permissions: **Read repository contents and packages permissions** (read-only
     default) and check **Allow GitHub Actions to create and approve pull requests** (needed by
     release-please).
2. **Settings → Secrets and variables → Actions → Variables**: `E2E_POLICY` = `private`.
   No secrets are needed.
3. **Settings → Advanced Security** (Code security): Dependency graph **on**, Dependabot
   alerts **on**; Dependabot security updates and version updates **off** (Renovate).
4. **Install the Mend Renovate app** (github.com/apps/renovate) on **this repository only**.
   `renovate.json` already exists, so it starts without an onboarding PR and opens a
   "Dependency Dashboard" issue.
5. **Billing and plans → Budgets**: Actions and Packages budgets of **$0** with "stop usage"
   so nothing is ever billed.
6. **After the first release**: Profile → Packages → `smartops-api` and `smartops-admin` →
   check visibility **private** and that each is linked to this repository.
7. **At phase close**: the first push to `main` after a rebase-merge must show `main-guard`
   green — it asks the API which PR contains the commit, which can lag a few seconds after the
   merge (it retries for about a minute); if it still fails right after a legitimate merge,
   re-run the job.

Done after the repository went public (checked 2026-10-17): the ruleset for `main` (pull request
required, rebase only, the five required checks, no force push, no deletion), secret scanning +
push protection, private vulnerability reporting, and `E2E_POLICY=public`. Still open: CodeQL.

### The image declares the version it is tagged with

`deploy/bin/fetch-bundle.sh` refuses an image whose `org.opencontainers.image.version` label differs
from the version asked for. The release workflow therefore checks the same thing itself:
the build job passes the release tag to the metadata step, `scripts/ci/image-version-check.sh local`
runs in both container smoke tests **before** anything is pushed, and `… published` inspects every
platform (amd64 and arm64) of the published `X.Y.Z` tag. (v0.12.0 was published declaring `main`, v0.12.1 never got images;
v0.12.2 replaced them.)
