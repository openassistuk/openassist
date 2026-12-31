# Prepare and publish OpenAssist 0.2.9

Maintain this living document under [.agents/PLANS.md](../../.agents/PLANS.md).

## Purpose / Big Picture

Remove vulnerable dependencies from source builds and ship signed Linux and macOS packages. Operators should be able to install the stable release or upgrade explicitly, verify both binaries report 0.2.9 and keep their data. Signed 0.2.9 is now the default stable target. Existing installations require an explicit update.

## Progress

- [x] (2026-12-31 14:31Z) Reproduce the failing audits on clean main 7d23e60 and trace all affected copies. Inspect #115, #116 and #117, runner failures and current protections.
- [x] (2026-12-31 14:35Z) Align the candidate, tests, notes and source toolchain. Frozen install and focused checks pass and production/full audits are zero.
- [x] (2026-12-31 14:41Z) Dependency-only d1f8f64 passed pnpm verify:all. Vitest passed 692 with one skip, Node passed 273 with six skips. Both audits returned zero.
- [x] (2026-12-31 14:46Z) Add the requested model refresh on #118. Six targeted files exposed two stale expectations for the GPT-4o lifecycle and the newly seeded Sol. Correct both and pass 124 focused checks. The dependency-only PR checks passed, including Apple Silicon.
- [x] (2026-12-31 14:48Z) Repair the Codex login and label fixtures after the full run exposed three assertions that assumed no GPT-5.6 Terra deprecation. Eight Vitest and ten Node checks pass.
- [x] (2026-12-31 15:53Z) Verify combined de90343 locally and on [PR #118](https://github.com/openassistuk/openassist/pull/118). The maintainer merged it as [`6d5f003`](https://github.com/openassistuk/openassist/commit/6d5f003179140a6b3ab8a7dbcb653b88499302a8) with the same tree.
- [x] (2026-12-31 16:03Z) Verify first-attempt main checks, all audits, alert closure and superseded dependency PRs.
- [x] (2026-12-31 16:30Z) Publish the annotated tag, verify latest stable, signatures, all public installs and asset digests, and reconcile availability.

## Surprises & Discoveries

[Scheduled CI](https://github.com/openassistuk/openassist/actions/runs/52965606796) and local audits agree on seven production and fourteen full findings. Dependabot reports only six. [Service Smoke](https://github.com/openassistuk/openassist/actions/runs/52975441660) and [#117 packaging](https://github.com/openassistuk/openassist/actions/runs/52657102188) separately failed to acquire a macOS ARM runner, with no test executed in those jobs. Code and secret scanning returned no open alerts.

pnpm 12.31.0 reported two unmatched overrides. Axios now requires follow-redirects ^1.16.2 and glob requires minimatch ^11.0.31. Removing those two general overrides leaves only 1.16.2 and 11.0.31 respectively. Keep both test-exclude overrides and the lockfile tests.

The [first combined CI run](https://github.com/openassistuk/openassist/actions/runs/52984587244) on 94545f9 reproduced three local failures. Preserve the zero-warning login assertions using current GPT-6.1 Terra. Keep GPT-5.6 Terra in display tests to assert the exact warning and replacement. No production warning was suppressed.

GitHub cancelled the [first PR macOS allocation](https://github.com/openassistuk/openassist/actions/runs/52984817715/job/164052617656) before assigning a runner. Only [that job](https://github.com/openassistuk/openassist/actions/runs/52984817715/job/164060709574) was requeued and passed in PR CI attempt two. The subsequent main run needed no retries on any platform.

## Decision Log

On December 31 the maintainer requested a full patch release. Consolidate overlapping updates in one preparation PR. Keep Node 24.24.0, the tested Baileys decoder alias and patch, platform coverage, signing protection and audit policy. No suppression or timeout increase. Recheck both the PR and main before tagging.

The December 31 candidate includes the updates proposed by #115, #116 and #117, using newer patches where available. Inquirer 10 removed promise cancellation and changed editable prefill and disabled choices. The CLI uses ordinary defaults, plain choices and no promise cancellation. Six stream checks passed for kept and edited inputs, confirmation, selection, password masking and Ctrl+C. The newer SDKs do not enable vendor agents or automatic resumption.

On December 31 the user expanded 0.2.9 to include current conversational models. Update packages/config/src/provider-models.ts and setup, check exact limits and wire controls against the sources in docs/providers/model-compatibility.md and keep saved IDs. Use the current Sol and Opus successors for new configurations. Keep Codex capacity unverified and do not infer optional controls or access for special programs from SDK strings.

## Outcomes & Retrospective

The baseline failed as expected. The existing lifecycle archive suite passed 23 tests with one platform skip and the audit harness passed seven. This isolates the dependency findings from existing behavior. The updated checkout passed pnpm install --frozen-lockfile without warnings, ten dependency checks and 24 focused release/bootstrap tests with one Windows skip. Both audit summaries are zero at every severity.

Local pnpm verify:all passed on de90343 with 718 Vitest passes and one skip, 273 Node passes and six skips, and both audits clean. Line and branch coverage reached 85.61% and 76.44% for Vitest and 79.94% and 73.79% for Node. All thirteen applicable PR checks passed, including [CI](https://github.com/openassistuk/openassist/actions/runs/52984817715), [CodeQL](https://github.com/openassistuk/openassist/actions/runs/52984817689), [native packages and the signing contract](https://github.com/openassistuk/openassist/actions/runs/52984817704) and [live launchd](https://github.com/openassistuk/openassist/actions/runs/52984817697). PR analysis 2522088939 returned zero results. There were no unresolved review threads or open code alerts on the branch or PR.

[CI](https://github.com/openassistuk/openassist/actions/runs/52994421578), [CodeQL](https://github.com/openassistuk/openassist/actions/runs/52994421491), [Service Smoke](https://github.com/openassistuk/openassist/actions/runs/52994506492) and [Lifecycle E2E Smoke](https://github.com/openassistuk/openassist/actions/runs/52994510644) passed all ten jobs on attempt one. Linux, macOS and Windows each reported zero production and full audit findings. Main CodeQL analysis 2522412765 returned zero results, warnings or errors. GitHub marked Dependabot alerts 153 through 158 fixed. The merged versions cover #115, #116 and #117, all now closed. Dependency, code and secret scanning each showed zero open alerts.

The annotated v0.2.9 tag object `6422181078ed85bc135da07cf258fbdf1940d44c` resolves to `6d5f003179140a6b3ab8a7dbcb653b88499302a8`. At 2026-12-31T16:11:02Z GitHub published [v0.2.9](https://github.com/openassistuk/openassist/releases/tag/v0.2.9) as the latest stable release.

All four native packages, Linux verification and service activation, the signing contract and protected publication passed in [publication 52995861299](https://github.com/openassistuk/openassist/actions/runs/52995861299). The workflow concluded with a failure when GitHub [cancelled Apple Silicon installation](https://github.com/openassistuk/openassist/actions/runs/52995861299/job/164093634386) after 15 minutes without a runner. No test steps ran on that target. The other three installs passed. A separate [verification-only run 52999397738](https://github.com/openassistuk/openassist/actions/runs/52999397738) passed on all four targets on attempt one with packaging, signing and publication skipped. The assets were unchanged.

Public tests installed by stable channel and exact version, checked update plans and preserved data through uninstall on Linux glibc and macOS, both x64 and arm64. Both production signatures verified against `release-public.pem`. All twelve payload sizes and SHA-256 digests matched the signed index, manifest and GitHub. The four metadata downloads also matched GitHub. Only exact `v0.2.9` was added to the release environment. Reviewers, ten older policies, the v0.2.8 tag and its assets were unchanged. Paid provider calls, live account and channel tests and replacement-host certification were outside this release.

The availability PR records its own checks and the subsequent main reconciliation separately from this immutable release.

## Context and Orientation

The root package.json selects pnpm. apps/openassist-cli/package.json and apps/openassistd/package.json must share its product version. pnpm-workspace.yaml constrains nested dependencies and pnpm-lock.yaml records exact versions. The CLI validates signed downloads in apps/openassist-cli/src/lib/release.ts. scripts/release/package.mjs builds native archives. GitHub Actions runs independent checks before any protected signing job.

## Plan of Work

First update the manifests and dependency floors in tests/node/dependency-security-overrides.test.ts. Confirm test-exclude (the coverage file selector) still includes hidden sources and excludes generated files. Exercise valid packages and malformed links, existing channel and provider contracts, interactive defaults and unattended bootstrap. Then update CHANGELOG.md, docs/releases/v0.2.9.md and current source guidance. Use docs/operations/release-maintenance.md for the protected publication sequence.

## Concrete Steps

At the repository root use Node 24.24.0 and the packageManager version in package.json. Run these commands after editing the workspace policy and manifests.

    pnpm install
    pnpm install --frozen-lockfile
    pnpm exec tsx --test tests/node/dependency-*.test.ts
    pnpm exec vitest run tests/vitest/lifecycle-release.test.ts
    pnpm verify:all

Push the candidate branch, check gh pr checks and inspect unresolved reviews. After approval and merge, fast-forward main and verify CI and full CodeQL on that exact commit. Run gh workflow run service-smoke.yml --ref main and gh workflow run lifecycle-e2e-smoke.yml --ref main. Verify alerts separately. Only then create the annotated v0.2.9 tag on reviewed main, allow that exact tag in the protected release environment and push it. Run gh workflow run release.yml --ref v0.2.9 -f tag=v0.2.9 -f channel=stable -f publish=true and use the existing protected approval.

## Validation and Acceptance

Require zero findings at all severities, unchanged coverage floors, workflow lint, Linux/macOS/Windows quality, live launchd, four native packages, signing contract and no unresolved review threads. Verify stable and exact-version public installs on Linux and macOS x64 and arm64, update plans and data-preserving uninstall. Check release.json and release-index.txt signatures against release-public.pem, all sixteen asset digests and the exact source revision. Confirm GitHub latest and update availability guidance through a reviewed change. Record final merged-main checks in its PR. Paid provider or live account testing is separate.

## Idempotence and Recovery

Do not move tags or replace assets. Preserve older environment policies and reviewers. Stop on source, audit or signature failure. Distinguish unallocated runners from executed tests. For an existing publication use verify_published=true without publishing again. Retain the previous install and operator data for rollback.

## Artifacts and Notes

Baseline pnpm-lock.yaml matched main 7d23e601d151d915fbb283a57c6d1ce16d10a85d, Git blob 16ca28e3349a3b2378717e612c8150f9eeac25da, checkout SHA-256 af1a7eb116a12b1e4bc37a9d1342d260f7bdde6ca83db1b2fe6cd0c5806e8c81. Dependabot #153–158 cover Vite, Axios twice, semver, tar and minimatch. The full audit adds another tar advisory, two ws, two glob, two minimatch and one nonrecursive-glob-match finding.

## Interfaces and Dependencies

At baseline the CLI used tar 8.1.7. Baileys used Axios 1.20.0 and shared ws 8.23.2 with Discord and four OpenAI SDK routes. sharp and jsonwebtoken used semver 7.8.5, make-dir used 7.7.4. Vitest used Vite 8.3.3. c8 used test-exclude with glob 14.0.9, minimatch 11.0.12 and @isaacs/nonrecursive-glob-match 1.1.0. Keep sync/async file selection, API credentials, model choices, replay boundaries and archive validation intact.

The candidate pnpm-lock.yaml blob 0c47ed0ba0d48adafdf36fedc903a128b5d313d8 resolves tar 8.2.3, Axios 1.23.0, ws 8.23.4, semver 7.8.6, Vite 8.4.6, glob 15.0.20, minimatch 11.0.31 and @isaacs/nonrecursive-glob-match 1.1.14.

Revision 2026-12-31 records scope, baseline and release gates before implementation. The second revision records resolved versions and warning-free installation after removing obsolete overrides.

Revision 2026-12-31 adds model verification to the same release PR at the user’s request.

Revision 2026-12-31 16:30Z records the protected merge, publication and independent verification and closes the release milestones.
