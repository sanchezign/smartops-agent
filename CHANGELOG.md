# Changelog

All notable changes to this project are documented here. From v0.11.0 on, this file is
maintained by [release-please](https://github.com/googleapis/release-please) from the
[Conventional Commits](https://www.conventionalcommits.org/) history: one version for the
whole repository (API, panel and images share it). v1.0.0 is reserved for the deployed and
audited public demo.

## [0.19.8](https://github.com/sanchezign/smartops-agent/compare/v0.19.7...v0.19.8) (2026-12-21)


### Bug Fixes

* **images:** rebuild for the December Debian fixes (glibc, util-linux, shadow) ([4e4cf57](https://github.com/sanchezign/smartops-agent/commit/4e4cf57104d5b96c25871cb9c0bdec8c8e6cda40))

## [0.19.7](https://github.com/sanchezign/smartops-agent/compare/v0.19.6...v0.19.7) (2026-12-07)


### Bug Fixes

* **deps:** patch cross-spawn and rebuild the images for zlib (CVE-2026-85091) ([ca179e8](https://github.com/sanchezign/smartops-agent/commit/ca179e89b5725bc3755dc4dcc61a2f9f1a0dea0b))

## [0.19.6](https://github.com/sanchezign/smartops-agent/compare/v0.19.5...v0.19.6) (2026-11-28)


### Bug Fixes

* **docker:** apply Debian security fixes at build time and auto-deploy patch releases ([a682d66](https://github.com/sanchezign/smartops-agent/commit/a682d66f610e93d5870a688acb31df712c2c8b6d))

## [0.19.5](https://github.com/sanchezign/smartops-agent/compare/v0.19.4...v0.19.5) (2026-11-27)


### Bug Fixes

* **images:** upgrade libpam in the runtime stage (CVE-2025-6020) ([494902e](https://github.com/sanchezign/smartops-agent/commit/494902e590d1e52ad78f1c886eebef7354bcacb2))


### Documentation

* 0.19.4 is released and deployed (security patch 2026-11-23) ([d62dd61](https://github.com/sanchezign/smartops-agent/commit/d62dd617241d4c157de260b8256bb467813fc78c))
* the Oracle Free Trial checks are done ([edc0311](https://github.com/sanchezign/smartops-agent/commit/edc03117d30f172528e1bd9e373b6caa3264fd72))

## [0.19.4](https://github.com/sanchezign/smartops-agent/compare/v0.19.3...v0.19.4) (2026-11-23)


### Bug Fixes

* **deps:** patch effect, systeminformation, vite, fast-uri and ip-address ([4475a20](https://github.com/sanchezign/smartops-agent/commit/4475a206682562d9fb7f3f17a6ee23001c23a898))
* **deps:** update dependency next to v15.5.29 [security] ([9d173b5](https://github.com/sanchezign/smartops-agent/commit/9d173b5a98dbe26a98b72a48e7ee299ed1eca180))
* **deps:** update non-major dependencies ([9ea62bb](https://github.com/sanchezign/smartops-agent/commit/9ea62bb03715cda55590be62f5f20338dc39af50))


### Documentation

* 0.19.3 is released and deployed (base image patch 2026-11-05) ([ccdbcc9](https://github.com/sanchezign/smartops-agent/commit/ccdbcc9dea95909df951d4dca91ebb56b2899180))

## [0.19.3](https://github.com/sanchezign/smartops-agent/compare/v0.19.2...v0.19.3) (2026-11-05)


### Bug Fixes

* **docker:** bump node base image to 24.22.2 digest with apt 2.6.2 (CVE-2026-109518) ([79aa555](https://github.com/sanchezign/smartops-agent/commit/79aa5557174e0f5ceffa850a9986e1e36bd53523))
* **renovate:** limit the automerge rule to npm packages ([7f7032a](https://github.com/sanchezign/smartops-agent/commit/7f7032a5940f23bfdad2010953f63269cc4f8ee0))


### Documentation

* 0.19.2 is released and deployed (security patch 2026-11-01) ([00d6a20](https://github.com/sanchezign/smartops-agent/commit/00d6a207a7eb96b39834182731539c55eaafa22e))


### Tests

* **admin:** look for "Coarse sand" in the screenshots helper ([5ed1a63](https://github.com/sanchezign/smartops-agent/commit/5ed1a631a572f4ff24493b2ba6a468a1b1bfd3e9))

## [0.19.2](https://github.com/sanchezign/smartops-agent/compare/v0.19.1...v0.19.2) (2026-11-01)


### Bug Fixes

* **deps:** body-parser 2.4.0 (lockfile) ([7ebf80a](https://github.com/sanchezign/smartops-agent/commit/7ebf80a5c510098763f29a86769632873adb62a7))
* **deps:** override next&gt;postcss to 8.5.28 ([9a31c50](https://github.com/sanchezign/smartops-agent/commit/9a31c508a8050ef17c4a453ac8c0d5cdbab48c29))
* **deps:** prisma, @prisma/client and @prisma/adapter-pg 7.10.1 ([fa8a3f2](https://github.com/sanchezign/smartops-agent/commit/fa8a3f27287a47a3745093e01b9427a9af15082d))
* **deps:** zod 4.6.7 ([88e9a63](https://github.com/sanchezign/smartops-agent/commit/88e9a63777b8593e674ac471aae34a4fd81f3ca4))


### Documentation

* 0.19.1 is released and deployed (security patch 2026-10-23) ([7236705](https://github.com/sanchezign/smartops-agent/commit/7236705a605e494055106b8078573e25798a0862))
* no audit exceptions open; explain the next&gt;postcss override ([8a76500](https://github.com/sanchezign/smartops-agent/commit/8a765006edb4190a99aa80b2e33817b9caaf4c98))

## [0.19.1](https://github.com/sanchezign/smartops-agent/compare/v0.19.0...v0.19.1) (2026-10-23)


### Bug Fixes

* **deps:** n8n 2.44.6 pinned by index digest ([5fb76dd](https://github.com/sanchezign/smartops-agent/commit/5fb76ddb7f33098557e8e106901610d3fbb4311f))
* **deps:** next and eslint-config-next 15.5.28 ([8318f74](https://github.com/sanchezign/smartops-agent/commit/8318f74ed09071095b86e1f7ef3fe8756309521e))
* **deps:** node 24.22.1 base images and engines floor ([b12a0f5](https://github.com/sanchezign/smartops-agent/commit/b12a0f5e160091684e805a55e06847bd79424f25))


### Documentation

* close phase 16 — 0.19.0 deployed, demo-check and iPhone check passed ([1a21baa](https://github.com/sanchezign/smartops-agent/commit/1a21baab4ef16f2500b956626b2c6939878440ee))
* README and test numbers up to date after phase 16 ([d6951f4](https://github.com/sanchezign/smartops-agent/commit/d6951f40f028b8424b7ec9e11e1b044c2f05bad2))
* record the 2026-10-23 security patch in CLAUDE.md ([f62df28](https://github.com/sanchezign/smartops-agent/commit/f62df2851b5c015c9e8f387c6c71668964d8d084))
* the khaki margin note records that an opacity of 0.995 drops it below 4.5 ([1f84c8c](https://github.com/sanchezign/smartops-agent/commit/1f84c8c3f84e4aefb446442f290ffae8d6f68110))


### Tests

* **admin:** axe waits for a rendered frame after the animations end (WebKit) ([3d2e3c5](https://github.com/sanchezign/smartops-agent/commit/3d2e3c599a9092544253ca3f315eda0c93a13bab))

## [0.19.0](https://github.com/sanchezign/smartops-agent/compare/v0.18.0...v0.19.0) (2026-10-17)


### Features

* **admin:** phase 16 M1 — conversations that need a reply, a chat that fills the screen ([e8e0fd5](https://github.com/sanchezign/smartops-agent/commit/e8e0fd5dfa14b681d0c3b2aa3fb7d4f9d5c4d252))
* **admin:** phase 16 M4 — K2 theme prototype on Home and To do, typography A / B (ADR-033) ([418b08a](https://github.com/sanchezign/smartops-agent/commit/418b08a1fba81cf13fc609ccbfc42438079811f5))
* **admin:** phase 16 M4 — typography B, Oxanium headings + IBM Plex Sans text (ADR-033 accepted) ([a006c9b](https://github.com/sanchezign/smartops-agent/commit/a006c9b5ddcaf0bb311abbea8a549fad65c37c98))
* **admin:** phase 16 M5 — theme everywhere, names and review values emphasized (ADR-033 §7) ([38a8218](https://github.com/sanchezign/smartops-agent/commit/38a82185f7ecebfd0bd4795c2798f2a5a58536ff))
* **admin:** phase 16 M5 fix — Home task times carry the waiting line (ADR-033 §4) ([c0753fb](https://github.com/sanchezign/smartops-agent/commit/c0753fbd20be753c977b64e582bfdff7dffa6736))
* **admin:** phase 16 M6a — Web Interface Guidelines fixes ([7ff209a](https://github.com/sanchezign/smartops-agent/commit/7ff209a8e98677c596e2f9d885c310c11a112a2c))
* **admin:** phase 16 M6b — demo banner as a labelled region, axe region rule in the E2E ([4228347](https://github.com/sanchezign/smartops-agent/commit/42283471827ad9d0c02c0328c386dd4704dd509d))
* **api,admin:** phase 16 M2 — in the public demo the operator resolves every review (ADR-034) ([3b7811c](https://github.com/sanchezign/smartops-agent/commit/3b7811cce53d01a883890dc54c8b8d9e1e730fb2))
* **api,admin:** phase 16 M3 — USD everywhere, catalog currency setting (ADR-035) ([2e9eb1b](https://github.com/sanchezign/smartops-agent/commit/2e9eb1b9fe0a832bbf963ad9cfd4ad1046bcae5f))


### Bug Fixes

* **admin:** lighter dark-mode secondary text (ADR-033) ([e09382a](https://github.com/sanchezign/smartops-agent/commit/e09382a358e9aaefe125d4c130ce6bf988044953))


### Performance

* **admin:** URL filters update the address with history.replaceState ([01af47a](https://github.com/sanchezign/smartops-agent/commit/01af47a32fce471817d5db6f219abe92d963c0ce))


### CI/CD

* Browser E2E step timeout 15 min (was 12), comment with today's test count and time ([12d07cc](https://github.com/sanchezign/smartops-agent/commit/12d07cc3a6dd17eb0cacdcdb56d8c05c87b7a4a3))
* Browser E2E step timeout 20 min, job 25, with the time measured in CI ([9db142a](https://github.com/sanchezign/smartops-agent/commit/9db142a2fc058d937792c9c1ba7d9e85d2768a69))
* main-guard retries while GitHub links the merged commit to its pull request ([c863d3a](https://github.com/sanchezign/smartops-agent/commit/c863d3abeedd3f6b0683cbcd1b9fcbc383aed2f8))


### Documentation

* **adr:** ADR-033 records the owner's khaki primary (K2); iPhone keyboard check in the runbook ([ade3b96](https://github.com/sanchezign/smartops-agent/commit/ade3b9685bb2b8c71f82ab1aee3bbfbd02cab404))
* **adr:** phase 16 M0 — identity v2, demo reviews, catalog currency ([d06ee45](https://github.com/sanchezign/smartops-agent/commit/d06ee456a30154223cc2bc439cd7ab3e6fb705f5))
* phase 16 M6b — guides, ADR-033, testing, phase log, regenerated media ([54a8901](https://github.com/sanchezign/smartops-agent/commit/54a890164cd86c5056d79bacafd12bba28c70ed1))


### Tests

* **admin:** axe measures a settled page; one-click To do specs survive a retry ([757663b](https://github.com/sanchezign/smartops-agent/commit/757663b90137e8acc2ea318cf2b9e189517ab6b8))
* **admin:** cover use-unsaved-warning in Rules; exclude only the two new hooks from coverage ([2dfbc57](https://github.com/sanchezign/smartops-agent/commit/2dfbc570534145d9c182f7a3950cc6b5011f9272))
* **api:** freeze the review permission table with DEMO_MODE off (phase 16 M2) ([f28c021](https://github.com/sanchezign/smartops-agent/commit/f28c02103f166d3896e458359b91f2f7f9c78afd))

## [0.18.0](https://github.com/sanchezign/smartops-agent/compare/v0.17.1...v0.18.0) (2026-10-13)


### Features

* **admin:** phase 15 M2 — To do screen, one counter, Activity and System status ([27b6d7b](https://github.com/sanchezign/smartops-agent/commit/27b6d7bb9b33de93ad6935b490374823d6db8788))
* **admin:** phase 15 M3 — reviews as questions, one-click decisions, confirmed opt-out ([312d43a](https://github.com/sanchezign/smartops-agent/commit/312d43a45fd93bb0e875b6939fe36e607cfd7421))
* **admin:** phase 15 M4 — Activity by day, System status, news never counted as pending ([61ed42e](https://github.com/sanchezign/smartops-agent/commit/61ed42e338192ebf5e82799636eb0be4afd00e40))
* **admin:** phase 15 M5 — the Home starts with what waits for you ([0fc30fd](https://github.com/sanchezign/smartops-agent/commit/0fc30fdc5ee1b089cd1ebdc729dcfe59b5fd5976))
* **admin:** phase 15 M6 — guides, READMEs, media and demo-check for the panel triage ([5b093dd](https://github.com/sanchezign/smartops-agent/commit/5b093dd46d231fa1ab7686bf8e507253d5fedf8e))
* **api:** phase 15 M0 — ADR-032 panel triage and the alert category map ([57d1d56](https://github.com/sanchezign/smartops-agent/commit/57d1d56d37205890395ab51c1711e98c185ccde8))
* **api:** phase 15 M1 — to do read API, alert categories and new digest paths ([ae49673](https://github.com/sanchezign/smartops-agent/commit/ae49673a5c48919095526ff7965f619ee617afa7))


### Bug Fixes

* **admin:** dollars read "$" in English, a clearer product question, no repeated outcome ([df31fef](https://github.com/sanchezign/smartops-agent/commit/df31fef7165f9f173166db1934cbfa19c1658ccc))
* **admin:** each to-do item in one place, a meta line per card, clean screenshot data ([607742b](https://github.com/sanchezign/smartops-agent/commit/607742b8859188a9b2bde87f2b92d5b1b909dbaf))
* **api:** order the review queue newest first by the displayed date ([5a51bad](https://github.com/sanchezign/smartops-agent/commit/5a51bad4e343c93d94fe3d5336f0c5239b7e1c4d))


### Documentation

* complete Spanish README (how it works, engineering, stack, local run, full documentation list) ([5046f79](https://github.com/sanchezign/smartops-agent/commit/5046f7914297c51830bc94a0d8330ab36fcb86f6))
* current test counts and coverage in the case study and testing docs ([ba430b5](https://github.com/sanchezign/smartops-agent/commit/ba430b54e53578bd03dde3544bc7723f9aabd30b))
* current test counts in both READMEs ([91e7398](https://github.com/sanchezign/smartops-agent/commit/91e7398c6fdf97b7495100a0e3acee0e329e26db))
* the new public repository in CLAUDE.md and F-02 closed in the audit ([6f5d1f6](https://github.com/sanchezign/smartops-agent/commit/6f5d1f6777430baf2f42b2b0d6cd40d29a6327c8))

## [0.17.1](https://github.com/sanchezign/smartops-agent/compare/v0.17.0...v0.17.1) (2026-10-09)


### Bug Fixes

* **admin:** README and guide media are taken without the E2E test suppliers ([5dcd72a](https://github.com/sanchezign/smartops-agent/commit/5dcd72a755604efe6315727191b7d39f893ed81a))
* **deps:** update dependency next to v15.5.27 [security] ([fab70ef](https://github.com/sanchezign/smartops-agent/commit/fab70ef44051875aca887b2a74296d400efe20cc))
* **docker:** upgrade perl-base to deb12u4 in the images and drop the Perl exceptions ([e91af7a](https://github.com/sanchezign/smartops-agent/commit/e91af7aa2f9ed5da63546afc969ce67ba635036c))


### Documentation

* claims the code backs, and the audit's pre-client items ([7839b92](https://github.com/sanchezign/smartops-agent/commit/7839b9204e8c294fa1f65bbb72f0da3d85640cca))
* point commit references to the rewritten history ([6cde458](https://github.com/sanchezign/smartops-agent/commit/6cde4581f2608786fcfa5760d350bd94dab6ee00))
* redact cloud account details and close the launcher cleanup ([63a778e](https://github.com/sanchezign/smartops-agent/commit/63a778ec8fe5a2e4bfde9f3a0b686dd1a29e8cc5))
* **security:** F-02 confirmed and fixed in HEAD, history cleaned via a new repo ([4270985](https://github.com/sanchezign/smartops-agent/commit/42709856e48564a3077e2c08050f943c89552177))
* **security:** final pre-publication security audit (2026-10) ([3aae872](https://github.com/sanchezign/smartops-agent/commit/3aae872d8a11fa0e4f55e56127e9430ddadcfe2f))
* Spanish README with a language selector ([c57e751](https://github.com/sanchezign/smartops-agent/commit/c57e7517c6cbaabac71ddc96b8da829b4e9c2f06))
* total AI spend is about $0.32 (English goldens included) ([9f066d9](https://github.com/sanchezign/smartops-agent/commit/9f066d9c4a17c478c8493e2f2daff19e086bf3eb))


### Tests

* **api:** only fake phone numbers in code comments, tests and the corpus ([cd27008](https://github.com/sanchezign/smartops-agent/commit/cd27008da9063dd3d3c43800761732f9a5478672))

## [0.17.0](https://github.com/sanchezign/smartops-agent/compare/v0.16.2...v0.17.0) (2026-10-08)


### Features

* **admin:** phase 14 M1 — Señal tokens, Archivo, shell and login ([c1d10db](https://github.com/sanchezign/smartops-agent/commit/c1d10dbe48760693eccea7ffaa75b724a6198bf6))
* **admin:** phase 14 M2 — Home with pending groups, sample-data mark and nav counters ([e3bfcd5](https://github.com/sanchezign/smartops-agent/commit/e3bfcd55c319b561c3f551db7f9ba12800b5ebef))
* **admin:** phase 14 M3 — framed list rows, compact sticky chat header, canceled is not an error ([5373cf9](https://github.com/sanchezign/smartops-agent/commit/5373cf9a246eaccd306ad718e35da91e14df47c0))
* **admin:** phase 14 M4a — demo entry: English credentials, one-click sign-in, suggested path ([8e2dd5e](https://github.com/sanchezign/smartops-agent/commit/8e2dd5ef5200dcb2e84c4eb495439c83a165c3da))
* **admin:** phase 14 M5e — E2E on the English content, regenerated README and guide media, deploy language ([c3e5c2a](https://github.com/sanchezign/smartops-agent/commit/c3e5c2ac8f351570c83b30b460319507c3d5524d))
* **admin:** phase 14 M6 — product, review detail, rules, users, opted out, panel 404/error, UYU in English ([244525d](https://github.com/sanchezign/smartops-agent/commit/244525d221f1678eb44466fe21b955866980cdd9))
* **admin:** the business language says what it does, and asks before it changes (ADR-031) ([f80bb6a](https://github.com/sanchezign/smartops-agent/commit/f80bb6ab67ad32f94dfe46bfa820d7478a682878))
* **api:** phase 14 M4b — in DEMO_MODE the operator can resolve the column-mapping review (ADR-030) ([22779a7](https://github.com/sanchezign/smartops-agent/commit/22779a7d48b3590da729770bc628b05785d66726))
* **api:** phase 14 M5b — language-aware heuristics (one language table at a time) and an English prompt block ([3fe4d84](https://github.com/sanchezign/smartops-agent/commit/3fe4d847526236fc2a1449368fe06ab24c0b9e56))
* **api:** phase 14 M5c — English demo content and fixtures (no recordings yet) ([52b7250](https://github.com/sanchezign/smartops-agent/commit/52b725075c887063659bb4f7b0a78d5f63068af1))
* **api:** phase 14 M5d — recorded English goldens and their alignment tests ([c09f3ab](https://github.com/sanchezign/smartops-agent/commit/c09f3abca32e35fd45423a7521398bcc63792647))


### Bug Fixes

* **admin:** tax wording in the English panel; docs: demo-check moves into the repo ([f021f7f](https://github.com/sanchezign/smartops-agent/commit/f021f7f2799c15debeed48eaf6ca182f5df6b490))
* **api:** deterministic demo seed (catalog refs follow the declared product order); fingerprint of the Spanish seed ([3450c59](https://github.com/sanchezign/smartops-agent/commit/3450c5948fdeb3c2dbb3d2e141c67acd2cd60efd))
* **deploy:** keepalive.sh test refuses to start while a run is in progress; trial evidence ([3036b0a](https://github.com/sanchezign/smartops-agent/commit/3036b0a93e123ca9dc29c750a3d13d3f89b40dfd))


### Documentation

* **deploy:** close phase 12, Oracle Free Trial checklist, phase 14 next ([9d897c2](https://github.com/sanchezign/smartops-agent/commit/9d897c2414d5e1050d81cf18777ae8649e0dadb4))
* **deploy:** ephemeral public IP fallback and expected bucket size in the Oracle checklist ([30f9274](https://github.com/sanchezign/smartops-agent/commit/30f9274f4a590558840314771b328ed7fb565ade))
* phase 14 M5c status and phase log ([bc957cd](https://github.com/sanchezign/smartops-agent/commit/bc957cd99f2348637ed3a646119f5012d2692114))
* **phase-14:** M0 — ADR-029 visual identity, ADR-030 demo column-mapping permission, shots spec ([6348945](https://github.com/sanchezign/smartops-agent/commit/634894522ed17c321a9719e6f598862949ef3bbd))


### Tests

* **admin:** phase 14 M7 — accessibility of every screen, light and dark; docs and coverage ratchet ([13a59cd](https://github.com/sanchezign/smartops-agent/commit/13a59cdc374a86cdb4cbf2af2ab81acb48c80343))
* **api:** phase 14 M5a — fingerprint of the Spanish demo seed, taken BEFORE the content becomes data ([08f98ad](https://github.com/sanchezign/smartops-agent/commit/08f98ad8d9fae9eb3ef68ca17ebc0899bfbde6d0))

## [0.16.2](https://github.com/sanchezign/smartops-agent/compare/v0.16.1...v0.16.2) (2026-10-06)


### Bug Fixes

* **deploy:** raise the keep-alive CPUQuota to 50% (the Console averages both vCPUs) ([835cfce](https://github.com/sanchezign/smartops-agent/commit/835cfcedecf6cb0c3ac40b936fea7ec2dc4b73eb))


### CI/CD

* **security:** diff-mode audit gate, Trivy as a PR warning, exception maximum life ([7ad4199](https://github.com/sanchezign/smartops-agent/commit/7ad419971cdc75cb446eec2ddf010f8c02a5f451))
* **security:** nightly scan of main and the published images, daily base-image digests ([e1854bf](https://github.com/sanchezign/smartops-agent/commit/e1854bfbe7b008a803165c6a47d32451f0c3ad33))


### Documentation

* **security:** ADR-028 security alerts policy, nightly scan runbook and 60-day note ([d1e7426](https://github.com/sanchezign/smartops-agent/commit/d1e7426f5a5eeebd51e839fe99fbd5e09bb7027b))

## [0.16.1](https://github.com/sanchezign/smartops-agent/compare/v0.16.0...v0.16.1) (2026-10-06)


### Bug Fixes

* **deps:** move shadcn to devDependencies and update @modelcontextprotocol/sdk to 1.32.1 ([305dbcd](https://github.com/sanchezign/smartops-agent/commit/305dbcd33a260c55d2d9b76d19735987eee17e2c))
* **deps:** update sharp to 0.35.5 and source-map-js to 1.2.2 ([c735591](https://github.com/sanchezign/smartops-agent/commit/c735591c61344130eadcd12ef7b6a78928579eeb))
* **docker:** bump node base image digest, accept seven Perl CVEs for 7 days ([57f43be](https://github.com/sanchezign/smartops-agent/commit/57f43beef6bdcc800ac172975c2d0bb33e59d73e))
* **docker:** remove npm, npx and corepack from the runtime images ([2da7b97](https://github.com/sanchezign/smartops-agent/commit/2da7b97a3c990a151dd2d349a5435792d30c03a5))


### Documentation

* record the Perl Trivy exceptions and drop the libpcre2 one in CLAUDE.md ([9a8f81a](https://github.com/sanchezign/smartops-agent/commit/9a8f81a1421224f5207899b49fc46c65a92b9b98))
* slim CLAUDE.md to 31 KB and move closed history to docs/history/ ([5ec432d](https://github.com/sanchezign/smartops-agent/commit/5ec432d545b21da94d75933a79f7a16bba57c49d))

## [0.16.0](https://github.com/sanchezign/smartops-agent/compare/v0.15.0...v0.16.0) (2026-10-04)


### Features

* **deploy:** nightly keep-alive CPU load, off by default, and the calibration conclusion (phase 12 M7) ([fd611fa](https://github.com/sanchezign/smartops-agent/commit/fd611faafe1b7624873ff00ce734ff46556ea05f))


### CI/CD

* time-boxed Trivy exception for CVE-2026-103111, scan both images before failing ([2cc8972](https://github.com/sanchezign/smartops-agent/commit/2cc897266980caf7a5ec690518234b03292236dd))

## [0.15.0](https://github.com/sanchezign/smartops-agent/compare/v0.14.0...v0.15.0) (2026-10-03)


### Features

* **deploy:** CPU calibration tool and guide, demo URL in the docs (phase 12 M7) ([726d3c8](https://github.com/sanchezign/smartops-agent/commit/726d3c82ae1d446a49ad2cb3d8eff81c2638f485))


### Bug Fixes

* **deploy:** edge body limit equal to the API's, status table header, abuse-check content type ([b8000d2](https://github.com/sanchezign/smartops-agent/commit/b8000d2547243c2fede690b68477d7d71d0ace0e))


### Documentation

* **security:** why the public demo stays at Observatory B+, what would raise it, roadmap ([41564cc](https://github.com/sanchezign/smartops-agent/commit/41564cca1012fbb7abb26c7b7cded87044adb970))

## [0.14.0](https://github.com/sanchezign/smartops-agent/compare/v0.13.0...v0.14.0) (2026-10-03)


### Features

* **deploy:** monitoring setup, hc-test.sh and a bounded abuse/load check (phase 12 M6) ([641df81](https://github.com/sanchezign/smartops-agent/commit/641df810774fc3c2c6b8dc71552a20a0dd1c74cc))


### Bug Fixes

* **deploy:** backup selftest judges overwrite by the object, not by the CLI exit code ([1ab87a1](https://github.com/sanchezign/smartops-agent/commit/1ab87a12ceadd3d36e2849a14fdc3a47eacf5360))
* **deploy:** restore-test accepts the folder prefix a browser download adds ([130cd62](https://github.com/sanchezign/smartops-agent/commit/130cd6267c525f098642ea5608e9fd0ecbe26820))


### Documentation

* record M5 closing and M6 preparation ([735ea10](https://github.com/sanchezign/smartops-agent/commit/735ea1032e0462c04013e80a53affe10aeb94e72))

## [0.13.0](https://github.com/sanchezign/smartops-agent/compare/v0.12.3...v0.13.0) (2026-10-03)


### Features

* **deploy:** append-only backups to Object Storage (phase 12 M5) ([5c28241](https://github.com/sanchezign/smartops-agent/commit/5c2824174ae7054a4b49a695fac863565f09420b))
* **deploy:** on-demand Bastion tunnel with a least-privilege IAM user (phase 12 M3b) ([4958f31](https://github.com/sanchezign/smartops-agent/commit/4958f314dbe890d0ff5e287deeab091e47e25d5a))


### Bug Fixes

* **deploy:** Bastion tunnel retries while the session spreads its key, never shares the console ([662c830](https://github.com/sanchezign/smartops-agent/commit/662c830887faca6f266d6ac0ca32079bdc1dff8f))
* **deploy:** interactive ssh uses only the option set proven on the VM; -SshDebug logs every attempt ([bbaeb99](https://github.com/sanchezign/smartops-agent/commit/bbaeb995affe4745ddcf128055d4726379132711))
* **deploy:** validated apt timer drop-ins (OnCalendar had only the minutes) ([d594361](https://github.com/sanchezign/smartops-agent/commit/d5943614ebf46439d974d44859178959f82e0aad))
* **deploy:** wait for a usable Bastion tunnel and retry an ssh that never got established ([3a5be1e](https://github.com/sanchezign/smartops-agent/commit/3a5be1e36803c4fa49990dfa408a735a53eb1fa5))


### Documentation

* Bastion first real runs, how to test the tunnel again ([0784ef0](https://github.com/sanchezign/smartops-agent/commit/0784ef001ee7a7ab90075caaf9ce4ed8ee316575))
* **deploy:** final Bastion policy, verified security updates, backup resources via the web console ([3fa3543](https://github.com/sanchezign/smartops-agent/commit/3fa35438a3b29a679c5230ce181684ef13ba7446))

## [0.12.3](https://github.com/sanchezign/smartops-agent/compare/v0.12.2...v0.12.3) (2026-10-02)


### Bug Fixes

* **ci:** publish job checks out the tag and does not cancel the other app ([8b4511d](https://github.com/sanchezign/smartops-agent/commit/8b4511d9e2ed8cb87a8d1fece025bd807f2ac0be))

## [0.12.2](https://github.com/sanchezign/smartops-agent/compare/v0.12.1...v0.12.2) (2026-10-02)


### Bug Fixes

* **ci:** call the image version check with bash ([474b6e0](https://github.com/sanchezign/smartops-agent/commit/474b6e0f2811a544cc14046115f41b1badc339f0))


### Tests

* **admin:** E2E login waits for hydration before filling ([96c6d35](https://github.com/sanchezign/smartops-agent/commit/96c6d35cc26f56be9c6ff7fa1488179dafa6be76))

## [0.12.1](https://github.com/sanchezign/smartops-agent/compare/v0.12.0...v0.12.1) (2026-10-02)


### Bug Fixes

* **ci:** published images declare the release version ([e52b397](https://github.com/sanchezign/smartops-agent/commit/e52b397cdcb7c13e7ec476c8f6a4224d946e324e))

## [0.12.0](https://github.com/sanchezign/smartops-agent/compare/v0.11.0...v0.12.0) (2026-10-02)


### Features

* **admin:** English panel routes with permanent redirects; review adjustments (phase 13) ([4521143](https://github.com/sanchezign/smartops-agent/commit/45211437479f0cade4cbbb5677565505e2903086))
* **api:** light demo mode with an in-process orchestrator (phase 12 M2.1) ([5bf4e08](https://github.com/sanchezign/smartops-agent/commit/5bf4e0883ca78256b1b93838d559d8133e86fc45))
* **demo:** one public demo reset per 10 minutes for everyone; M1 Oracle guide (phase 12) ([d635081](https://github.com/sanchezign/smartops-agent/commit/d63508187211ede6b22687f40c3bd77f6d7eb464))
* **deploy:** automatic retry to create the demo VM with a least-privilege OCI user (phase 12 M1) ([f2b8d15](https://github.com/sanchezign/smartops-agent/commit/f2b8d15a015681573cbd518ed498b9933c60a7d6))
* **deploy:** light profile for a 1 GB machine (phase 12 M2.2) ([6a50bad](https://github.com/sanchezign/smartops-agent/commit/6a50bad33936202b595c0a201d82c8bef4292931))
* **deploy:** micro profile trims unused services and tightens SSH (phase 12 M3 prep) ([fe4fe1f](https://github.com/sanchezign/smartops-agent/commit/fe4fe1f249ce34739f3e66fd1f8c80f47f6f03a4))
* **deploy:** public demo bundle, shared-account safety and local deploy harness (phase 12 M0) ([21c3d4d](https://github.com/sanchezign/smartops-agent/commit/21c3d4d2da5a1656a954c477edcc248a547a6327))
* **i18n:** business language for WhatsApp texts; panel writes API texts (phase 13 M3) ([851da15](https://github.com/sanchezign/smartops-agent/commit/851da15d637f4fe64f715af97ff271896674ee97))
* **i18n:** every panel text in English and neutral Spanish (phase 13 M2) ([c935840](https://github.com/sanchezign/smartops-agent/commit/c93584058a243a6b4d1ef6803181c15d8d5a049b))
* **i18n:** panel in English and Spanish with a per-user language (phase 13 M1) ([9dec1ce](https://github.com/sanchezign/smartops-agent/commit/9dec1ce2c4a9d56045a380a06f91f2fc260a28d8))


### Bug Fixes

* **deploy:** host-setup waits for the apt lock, moves apt-daily to the small hours, masks packagekit ([98d64bf](https://github.com/sanchezign/smartops-agent/commit/98d64bf04eaa3f845d496f23318d640fdc3e977c))
* **deploy:** launch retry treats network failures as transient; 2-5 min waits (phase 12 M1) ([842138c](https://github.com/sanchezign/smartops-agent/commit/842138c98f212b6e47a7bb6cf286720c2f169741))


### Documentation

* case study in English and Spanish (phase 13 M8) ([5a11a68](https://github.com/sanchezign/smartops-agent/commit/5a11a682e94eaa5518ee9dec508fab4614214636))
* close phase 11 — v0.11.0 released, release timings and lessons ([a41b78d](https://github.com/sanchezign/smartops-agent/commit/a41b78d726a7f4b0b58d52e722f6e0ff566c129c))
* close phase 13 — i18n, English docs and portfolio (phase 13 M9) ([f3b497d](https://github.com/sanchezign/smartops-agent/commit/f3b497d01f9272a8b688f25c594d14e0d49b10c3))
* deploy on an Oracle E2.1.Micro with a light demo profile (phase 12 M2.0) ([2b8bf9e](https://github.com/sanchezign/smartops-agent/commit/2b8bf9eafbf002b2b39e0401f77a1fe60fe110ea))
* English documentation, portfolio README and link checker (phase 13 M5) ([9c98b19](https://github.com/sanchezign/smartops-agent/commit/9c98b199d6c4b6096ebbfb7581df9db7b3b2f04f))
* panel guide for the business owner in English and Spanish (phase 13 M7) ([3412565](https://github.com/sanchezign/smartops-agent/commit/34125656ee6a3921760b5f1f059bf5a3049fb211))
* README screenshots and demo GIF, reproducible media pipeline (phase 13 M6) ([d0cdcb6](https://github.com/sanchezign/smartops-agent/commit/d0cdcb690f1f6afc0e6b6d73b32ee5d5d39d86ca))
* use the author's full name in the license ([f87ee1b](https://github.com/sanchezign/smartops-agent/commit/f87ee1bf7337bacb2d20438c5d33b70cf5532bdc))


### Tests

* **i18n:** E2E in English, Spanish smoke with axe, language switch (phase 13 M4) ([eb9b6d0](https://github.com/sanchezign/smartops-agent/commit/eb9b6d0d921654828e00ad12ed05ca9b0342fce5))

## [0.11.0](https://github.com/sanchezign/smartops-agent/compare/v0.1.0...v0.11.0) (2026-09-28)


### Bug Fixes

* **admin:** toast texts meet WCAG AA; axe waits for toast transitions ([ce72ccf](https://github.com/sanchezign/smartops-agent/commit/ce72ccf90d6c2b5d438d0ddc04c52e66a79fbf42))
* **admin:** versioned robots.txt; the image no longer assumes public/ exists ([e611034](https://github.com/sanchezign/smartops-agent/commit/e611034d6dc7a30ca35787cc9a16909007af44e4))
* **ci:** E2E web servers stop on Linux (pnpm 12 process groups) ([43e74c7](https://github.com/sanchezign/smartops-agent/commit/43e74c7c493d2c0164ff67c8b0891712ffc0f239))
* **ci:** release-please setup that survives the first release (phase 11 M5) ([09683ef](https://github.com/sanchezign/smartops-agent/commit/09683ef304a937981be8352cd03c79fd523b8e9a))


### CI/CD

* quick workflow, least-privilege tokens, workflow linting and main guard (phase 11 M1) ([b075b2e](https://github.com/sanchezign/smartops-agent/commit/b075b2e2403f5dd8874a9b835fa4d8d208900930))
* release-please and multi-arch GHCR images on release (phase 11 M5) ([4d57303](https://github.com/sanchezign/smartops-agent/commit/4d57303f09688e8384f2652772fc5686f8bb52ea))
* secret scanning, dependency audit gate, Renovate and SECURITY.md (phase 11 M3) ([bab88cb](https://github.com/sanchezign/smartops-agent/commit/bab88cb8063bd4c506aa52a78079a6fe1a646ac8))
* slow suite — Postgres service, coverage gate, build, E2E by policy, nightly (phase 11 M2) ([0c914df](https://github.com/sanchezign/smartops-agent/commit/0c914dfd6bb2bf4c1116b6535424dd23f31ced7c))


### Build

* Docker images for the API and the panel, validated in CI (phase 11 M4) ([04c4952](https://github.com/sanchezign/smartops-agent/commit/04c49525488b1261a64eff08546743c73e55e2b6))


### Documentation

* CI/CD guide, ADR-022, PR and issue templates (phase 11 M6) ([c976e9d](https://github.com/sanchezign/smartops-agent/commit/c976e9d15b95c42e8d18321ee7ba08d32bea06a1))
* **ci:** measured GitHub timings, first-run fixes and phase 11 status ([4850061](https://github.com/sanchezign/smartops-agent/commit/485006120fd04191cd97f91a1c03f86393489a3a))
* **ci:** release recovery and rebase-merge notes (phase 11 M6) ([410b623](https://github.com/sanchezign/smartops-agent/commit/410b623302cb5ec035d4dff332c99aa234ec3702))
* **ci:** Release-As must go in a commit that changes files ([668e7dd](https://github.com/sanchezign/smartops-agent/commit/668e7ddf2034269a76ba8883893d7e062c497984))


### Tests

* **api:** smaller ZIP bomb that still proves the real-size cap ([5991461](https://github.com/sanchezign/smartops-agent/commit/5991461c71969d5774166b6a882879b624ead186))

## [Before v0.11.0] — phases 1–10 (2026-09-24 → 2026-09-27)

Summary of the work before the first release (details: `CLAUDE.md`, `docs/adr/`).

- **1. Scaffold** — pnpm monorepo (`apps/api`, `apps/admin`, `n8n/workflows`, `docs/adr`),
  docker compose with Postgres (app + n8n databases) and n8n.
- **2. Config, env and logging** — Zod env (fail fast), pino-http with request id, `AppError`
  + error middleware, helmet, CORS, rate limits, `/api/v1/health`, Prisma schema and first
  migrations.
- **3. WhatsApp Cloud API** — signed webhook over the raw body, outbox + pg-boss worker,
  idempotency by message id, media download and storage, outbound messages with the 24 h
  window and opt-in, local WhatsApp simulator, anonymized real fixtures.
- **4. Media normalization** — `Transcriber` interface, Groq Whisper (free plan, ZDR) and a
  fake provider, per-contact quota.
- **5. Extraction and catalog** — `ai/` module (Claude behind a provider interface, spend
  guard, versioned prompts, Zod-validated structured output), document and spreadsheet
  conversion, catalog ingest rules, price history and human review queue.
- **6. n8n multi-agent** — receiver, processor, notifier and error workflows; deterministic
  pre-filter without AI; outbox delivery to n8n with retries; anti-spam digests.
- **7. Coexistence and opt-out** — human takeover state machine, message echoes, reply as a
  person, keyword opt-out / opt-in (no LLM).
- **8. Admin auth** — orders routed to the team, Argon2id passwords, JWT access + rotating
  refresh sessions, CSRF guard, roles, declarative panel API, minimal login.
- **9. Admin panel** — mobile-first Next.js panel (dashboard, reviews, conversations,
  real time over SSE, catalog and price charts, rules, users, digest deep links) and the
  public demo mode ("Probar el sistema") at $0.
- **10. Tests** — coverage ratchet, authorization matrix, real Postgres suites (migrations,
  triggers, workers, startup smoke), n8n contract, resilience, security, property-based
  tests, mutation testing report and a real-model prompt-injection eval.
