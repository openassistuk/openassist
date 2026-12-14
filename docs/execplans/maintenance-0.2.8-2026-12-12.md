# Repair maintenance warnings and publish 0.2.8

This living ExecPlan follows `.agents/PLANS.md`. Keep Progress, Surprises & Discoveries, Decision Log and Outcomes & Retrospective current. The maintainer explicitly requested another complete warning repair and maintenance release. Preserve review/protected-signing requirements, immutable existing releases and the distinction between source verification and published delivery.

## Purpose / Big Picture

Deliver a signed 0.2.8 maintenance release that removes current dependency audit findings, advances the private/source/CI Node runtime to the current Node 24 security release and includes reviewed routine updates. Preserve bounded archive validation and ordinary installation/update/rollback behavior through the required tar 8 migration. Existing operators receive repairs through an explicit packaged update; published v0.2.7 remains immutable and the advertised stable release until 0.2.8 publication and all four public-install checks succeed.

## Progress

- [x] (2026-12-12) Fetch and verify clean main `0069ab59728ee0f9f13f1da3307b565fa450be46`; latest public stable is signed v0.2.7 with sixteen assets. Open dependency PRs are #106 (tar 8) and #107 (eight routine updates); there are no open issues or default-branch CodeQL/secret-scanning alerts.
- [x] (2026-12-12) Capture all 44 open Dependabot records: 39 tar, two minimatch and one each cross-spawn/glob/ws. Baseline lockfile SHA-256 is `2ac8aa819266bee22500696e7d6618c0aa296e0133780e05f772985b5acf02c7`. Latest scheduled CI 48876401335 fails all three quality jobs at dependency audits after the tests/coverage pass. Production audit counts are low 1/moderate 2/high 23; full counts are low 1/moderate 5/high 26/critical 1.
- [x] (2026-12-12) Trace tar 7.5.23 to CLI signed-archive admission/extraction and native packaging; ws 8.21.0 to provider/channel SDKs; cross-spawn 7.0.6 through c8/foreground-child; glob 14.0.2 and minimatch 11.0.1 through c8/test-exclude; protobufjs 7.6.5 through Baileys. Full low-level audit also identifies protobufjs findings absent from the initial GitHub snapshot. No alert dismissal or suppression is authorized as a substitute for an upgrade.
- [x] (2026-12-12) Diagnose Dependabot run 48810015806: the old test-exclude minimatch override prevents resolution above 11.0.1. Verify official Node 24.24.0 security release and checksum-verify its Windows archive under ignored local toolchain storage.
- [x] (2026-12-12) Upgrade tar to 8.1.7, ws to 8.23.2, protobufjs to 7.6.6, cross-spawn to 7.1.2 and c8/test-exclude glob/minimatch to 14.0.9/11.0.12. Migrate all tar listing/extraction/packaging calls and fixtures. Apply reviewed compatible SDK/routine updates, paired Vitest/coverage-v8 5.1.2 and pnpm 12.29.0; retain the exact Baileys decoder patch/alias with supported scoped `:peer` metadata. Production/full audits are zero at every severity.
- [x] (2026-12-12) Synchronize root/CLI/daemon 0.2.8, Node >=24.24.0 <25 guards/bootstrap/all six workflows/native packaging, current docs, changelog and reviewed candidate notes. Public availability remains on signed v0.2.7. Official Windows Node archive checksum and isolated pnpm toolchain are verified; frozen install passes without package/deprecation/peer/unused-override warnings.
- [x] (2026-12-12) Build all workspaces. Seven focused archive/provider suites pass 100 tests/one existing platform skip; focused security/runtime/bootstrap/docs checks pass 48 tests/three existing skips, including all eleven docs-truth contracts. All five deployed media/codec compatibility cases pass. Original archive controls pass before migration; malformed-PAX and ordinary link controls pass after migration.
- [x] (2026-12-12) Complete pnpm verify:all on the repaired candidate source with Node 24.24.0/pnpm 12.29.0: 692 Vitest passes/one existing skip, 273 Node passes/six existing skips and zero production/full audits. Vitest statements/branches/functions/lines are 84.64/76.41/87.32/85.57%; Node 79.92/73.71/85.60/79.92%. Original thresholds remain unchanged; no actionable package/compiler/deprecation warning is reported. Final plan/release-note evidence is documentation only and receives the focused docs-truth check before committing.
- [ ] Deliver one reviewable maintenance PR, check main and PR/branch security refs plus review threads, and pass actual-head quality, full CodeQL, native/signing/live macOS and fresh Linux/macOS service/lifecycle checks without hiding historical failures. Close #106/#107 as superseded once their verified replacement is ready for review.
- [ ] After required reviewed merge, pass fresh exact-main CI/full CodeQL and all scheduled workflows. Prepare the immutable tag and exact protected-environment authorization without weakening existing policies.
- [ ] Publish signed stable v0.2.8 through the existing protected workflow; require four public-install targets, independently verify both signatures/all sixteen digests and preserve older release/tag/assets and reviewer rules.
- [ ] Reconcile verified availability and final release/merge/check evidence in the repository, close every completed release task and leave clean main. Keep live provider/account/channel and replacement-host certification limits explicit.

## Surprises & Discoveries

The current GitHub snapshot contains 44 records, while full package audits additionally report newer transitive advisories. A zero count on GitHub alone does not establish a clean lockfile. Audit every severity, including moderate/low, and preserve the mandatory high/critical gate.

tar 8 is an API migration, not a manifest-only patch. Version 7 uses `sync: true`, Node streams and `onReadEntry`; version 8 provides explicit synchronous commands, `onEntry` and web/byte APIs. `unpackRelease` must still validate the entire bounded archive and resolve its complete link graph before creating the target directory. Existing malicious-link fixtures and ordinary symlink/hardlink controls are essential migration checks.

Node 24.24.0 is the current Node 24 security release, separately from npm audits. Official release notes cover HTTP/HTTP2/TLS/crypto and bundled dependency repairs. The local shell still defaults to 24.22.1, so verification uses a checksum-verified isolated runtime rather than the shell default. Official distribution metadata and blog dates differ; retain the exact runtime/version and source URLs rather than inventing a publication timestamp.

pnpm 12.29 reports deprecated peerDependencyRules and obsolete unmatched override entries. The decoder's exact compatibility is now expressed as `@whiskeysockets/baileys@6.7.24>audio-decode:peer`, preserving alias/patch/runtime behavior. Remove the unused picomatch 2.x and brace-expansion overrides only after the affected graph disappears; existing resolved patched-floor checks remain. Retain the parent-scoped test-exclude minimatch override as well as the glob repair, because removing it permits vulnerable minimatch 9.x despite a separate 11.x floor.

The first focused Node run found an escaped old-runtime regex in the bootstrap contract. Updating that assertion to the new 24.24.0 error text resolves the failure; all 48 focused Node/docs checks then pass. No timing threshold, coverage gate or retry behavior changed.

## Decision Log

Decision (2026-12-12): prepare 0.2.8 on `codex/maintenance-0.2.8` from clean 0069ab5, consolidating #106/#107 and verified security fixes in one maintenance PR. Retain required independent review and normal protected production approval; do not retrieve signing secrets or bypass protection.

Decision (2026-12-12): keep dependency upgrades within existing compatible major lines except tar 8, which is required by the reported security ranges. Preserve Baileys 6.7.24 and its exact optional decoder/patch/peer combination. Advance Node/private packaging/CI/source guards together to 24.24.0 and require explicit installed-operator updates.

Decision (2026-12-12): retain historical failed CI/Dependabot evidence separately from repaired source, fresh main checks, production publication and public installation. Do not label a candidate published, move an older tag or claim live provider/account/channel certification from automated checks.

## Outcomes & Retrospective

Security dependency repair, tar migration, runtime/toolchain synchronization, candidate documentation, focused compatibility checks and the full local gate are complete. Production/full audits report zero findings at every severity, and frozen installation has no package/deprecation/peer/unused-override warnings. All 692 Vitest and 273 Node tests pass with existing platform skips, and unchanged coverage gates pass. Hosted candidate/review/exact-main/publication/public-installer/availability milestones remain open. No 0.2.8 tag or publication exists at this checkpoint.

## Context and Orientation

`apps/openassist-cli/src/lib/release.ts` owns signed-manifest verification and bounded archive/link admission before extraction. `scripts/release/package.mjs` creates native application archives and separately authenticated bootstrap artifacts. Both use CLI's tar dependency. `tests/vitest/lifecycle-release.test.ts` covers malformed archives and valid package links; `tests/node/dependency-security-overrides.test.ts` enforces resolved patched floors. `pnpm-workspace.yaml` owns narrow security overrides, build permissions and the exact Baileys patch; `pnpm-lock.yaml` records every resolved copy.

The root, CLI and daemon manifests define the release version. Entry guards, quickstart, source bootstrap, all six tracked workflows and native packaging must agree on the security runtime. `.github/workflows/release.yml` requires exact-main CI/full CodeQL, four native packages, Linux live lifecycle/full candidate quality, ephemeral signing, protected production signing and public installation on Linux glibc/macOS x64/arm64. Existing published assets must never be rebuilt or replaced to deliver this repair.

## Plan of Work

Inspect the upstream APIs used, update the security/routine dependency graph and adapt tar callers without weakening admission. Keep scoped transitive overrides on supported major lines and prove all resolved copies satisfy patched floors. Extend existing archive fixtures with bounded malformed metadata/parser controls and retain normal extraction/packaging behavior. Synchronize runtime guards, test fixtures, current docs and versions, preserving historical release evidence. Run focused checks before the full local gate, commit before clone-based hosted lifecycle tests, and carry the reviewed candidate through exact-main verification and protected publication. Reconcile public availability only after actual public installation succeeds.

## Milestones

The first milestone establishes a clean source candidate: safe tar 8 admission/extraction, patched transitive resolutions, synchronized Node/tooling/version/docs and passing focused/full gates. The second delivers that candidate through required review, fresh main checks and signed production/public installation. The third records actual availability and final green links in tracked plans and leaves no stale release tasks. Each milestone requires concrete observed evidence; a green prior commit or a skipped publication job is insufficient.

## Concrete Steps

Work in `C:\Users\dange\Coding\openassist`. Use isolated checksum-verified Node 24.24.0 and the reviewed pinned pnpm. Ordinary maintenance/CI logs and baseline inventories are under ignored `.git/maintenance-2026-12-12`; repository source and plan changes remain tracked. Security findings retain their GitHub URLs and lockfile provenance; no standalone scan is started.

    pnpm install --frozen-lockfile
    pnpm build
    pnpm exec vitest run tests/vitest/lifecycle-release.test.ts
    pnpm exec tsx --test tests/node/dependency-security-overrides.test.ts tests/node/runtime-version.test.ts tests/node/bootstrap-interactive-contract.test.ts tests/node/install-bootstrap-idempotence.test.ts tests/node/cli-docs-truth.test.ts
    pnpm verify:all

Use fresh main/branch workflow dispatches for service/lifecycle/full CodeQL, not historical reruns that retain an old workflow while cloning updated main. After reviewed merge, run exact-main verification before creating any new immutable release tag. Publication/public-install and independent signature/digest results must be recorded separately.

## Validation and Acceptance

Reject malicious archive names, metadata, traversal/link chains, cycles and truncated input before target creation; preserve valid internal links and ordinary packaged bootstrap/update/rollback. Root/CLI/daemon versions and runtime/tooling pins agree. Every severity in production/full audits is zero, original coverage thresholds remain unchanged, and main plus PR-ref alerts/review threads are checked. Hosted Linux/macOS/Windows quality and native/operator-platform gates pass for the actual candidate. Completion additionally requires normal reviewed merge, exact-main checks, protected signed stable publication, both verified metadata signatures/all sixteen asset digests and all four successful public-install targets. Live provider/account/channel and replacement-host certification remains explicitly separate.

## Idempotence and Recovery

Keep all source work on the maintenance branch until required review. Never force-push main, dismiss alerts to simulate repair, lower coverage or suppress warnings. Preserve older signed assets/tags and every existing environment policy/reviewer. A failed public verification uses `verify_published=true` on the unchanged release; it does not authorize republishing. Signing secrets stay only in the protected runner. Preserve normal operator config, credentials, SQLite state and path ownership.

## Artifacts and Notes

Baseline source: 0069ab5; latest failed scheduled CI: [48876401335](https://github.com/openassistuk/openassist/actions/runs/48876401335); blocked Dependabot update: [48810015806](https://github.com/openassistuk/openassist/actions/runs/48810015806). Original update proposals: [#106](https://github.com/openassistuk/openassist/pull/106) and [#107](https://github.com/openassistuk/openassist/pull/107). Official runtime source: [Node 24.24.0](https://nodejs.org/en/blog/release/v24.24.0); local Windows archive SHA-256 `97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc`. Archive migration source: [tar 8.1.7 README](https://github.com/isaacs/node-tar/blob/v8.1.7/README.md). Baseline alerts map to tar, ws, cross-spawn, glob and minimatch; full low-level audits additionally identify protobufjs 7.6.6 as required.

## Interfaces and Dependencies

No new runtime privilege, database/config compatibility version, provider model/default or channel capability is intended. Keep SDK auth/API-version/replay/telemetry boundaries, runtime tools/access policy and exact Baileys decoder wiring. tar 8 is the only required direct major migration; compatible major lines are retained for transitive security repairs and routine updates.

Revision note (2026-12-12): record current baseline, the 44-alert snapshot, complete audit/Dependabot failure evidence, isolated security runtime and explicit source/review/publication/availability acceptance before implementation.

Revision note (2026-12-12): record implemented security/runtime/toolchain repairs, supported exact peer metadata, zero audits and warning-free frozen installation, focused archive/provider/runtime/docs/media evidence and the running full quality gate. Preserve incomplete hosted/review/publication milestones explicitly.

Revision note (2026-12-12): record the completed full local gate, actual counts/coverage/zero audits and final separate source review. Consolidate the verified replacement into one PR before closing superseded bot proposals; retain required reviewed-merge and all publication/public-verification gates.
