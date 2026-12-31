# Test Matrix

The signed [0.2.8 maintenance release](../releases/v0.2.8.md) delivers private Node 24.24.0, tar 8.1.7 and dependency security repairs, reviewed SDK updates, paired Vitest/coverage-v8 5.1.2 and pnpm 12.29.0. The [maintenance/release evidence](../execplans/maintenance-0.2.8-2026-12-12.md) records reviewed #108/main d6f46cf, exact-main CI/full CodeQL and zero audits, protected publication [49420364758](https://github.com/openassistuk/openassist/actions/runs/49420364758) attempt 2, both independent signatures/all sixteen digests and all four public-install targets. The default installer selects v0.2.8; existing installations require an explicit update. Older signed assets remain immutable and live account/provider/channel certification remains separate.

The [PR #94 dependency review](../execplans/dependabot-pr-94-2026-11-03.md) validates OpenAI SDK 7.47.0, Discord.js 14.28.0 and Inquirer prompts 8.7.5 through existing provider local-HTTP/auth/replay/tool contracts, Codex SSE/session fixtures, channel rendering/delivery boundaries and setup prompt/TTY cases. Frozen installation and the unchanged full quality/coverage/audit gate remain required. Preserve the original unassigned macOS runner failure separately from successful attempt 2; original-head checks do not certify documentation or dependency changes on a newer head. These source results are separate from immutable v0.2.6 publication and live account/provider certification.

`whatsapp-media-compatibility.test.ts` also checks the optional `@audio/decode@4.2.0` alias and patched Baileys waveform output using synthetic PCM, file and stream inputs, malformed audio in a bounded worker, and lazy MP3/FLAC/Opus/Vorbis WASM initialization. Portable artifact smoke runs the same production-graph decoder check after deployment/relocation. `dependency-security-overrides.test.ts` rejects the deprecated package name and requires the tested replacement version. These checks do not certify every codec or live WhatsApp delivery.

The lifecycle-engine source-staging unit case substitutes a tiny executable fixture at the file-copy boundary and asserts the real Node source and private-runtime destination. Native hosted lifecycle smoke retains actual Node copying and activation; the unit deadline remains unchanged.

The [0.2.6 maintenance release](../releases/v0.2.6.md) strengthens dependency floors for the November 3 audits, keeps Vitest/coverage-v8 paired at 5.0.5, and checks c8's CommonJS glob/minimatch source selection under scoped patched overrides. `release-published-fixture.test.ts` verifies fixed signed rc.1 metadata, exact identity and fatal failures without public-catalogue discovery. The hanging-channel startup case checks that initialization is still pending when runtime startup completes, with a finite deadline and cleanup in `finally`; it no longer assumes a subsecond host speed. These source checks and the separate hosted runner-capacity incident are recorded in the [maintenance plan](../execplans/maintenance-0.2.6-2026-11-03.md). The [v0.2.6 release evidence](../execplans/stable-0.2.6-release.md) separately records exact-main CI/full CodeQL and zero audits, four native packages, full Linux candidate/live lifecycle gates, signing and all four public-install targets in `41689000939` attempt 2. Both production signatures and all sixteen digests independently verify; preserve the first attempt's unassigned Apple Silicon queue cancellation. Earlier v0.2.5 evidence below remains historical.

Manual/automatic context-control regressions cover default/invalid/off config, both wizard choices and saved-false quickstart reload, near-trigger fitting requests, token/byte/preparation guards with auto off, overflow repair refusal, reopened/queued maintenance skips and late-toggle adoption rejection. Explicit-command cases cover below-trigger/off-mode progress, one-chunk catch-up, no eligible source, malformed/nonshrinking/stale/cancelled summaries, revision races, large-result reopen and row/byte hydration. Node runtime-memory cases cover current-chat scope, raw history/cursors, restricted access with no tools, durable duplicate suppression, invalid/empty commands, busy turns, local help/status/capabilities and restart skips. These offline fixtures do not certify live provider accounts.

The signed `0.2.5` [release](../releases/v0.2.5.md) retains every context regression and coverage/audit gate below. Release-doc contracts require matching root/CLI/daemon and executable versions, a versioned changelog and current notes linked from README, AGENTS, the docs index and release maintenance. The [release plan](../execplans/stable-0.2.5-release.md) records local/PR checks, exact-main CI/full CodeQL, native/candidate/signing gates, independent signatures/digests and four successful public-install targets separately. Main CI passes unchanged-code attempt 2 after a Windows startup case measured 742 ms against its 500 ms assertion and left its runtime active until the 30-minute timeout. The isolated local case and full retry pass without code changes; publication/public verification passes attempt 1. These results do not certify live provider/account/channel behavior.

The oversized-row repair adds eight context cases: foreground/maintenance recovery of a 120 KB result at a 64 KiB payload cap, both repeated after database reopen, plus protected current input, stale-digest rejection, an individually larger raw row and incomplete maintenance without progress. The first two reproduce the failure against `af71edf`; raw rows/digests, bounded excerpts/receipts and final admission remain asserted. Large fixtures are seeded directly in test-only SQLite transactions without changing production durability, test deadlines or coverage gates. The existing byte-bound maintenance regression additionally requires prepared-byte pressure to trigger compaction even below token targets.

October 18 adds four row/byte-bound hydration regressions across foreground/maintenance plus one shared-reconciliation control for orphan results and repeated call IDs. The four integration cases fail against `83545c8` before repair. They verify checkpoint progress, complete current input, no orphan frames in outgoing projections, unchanged raw history and digests covering the complete original contiguous range. The 10,001-row fixture seeds the real SQLite schema in one transaction to avoid thousands of per-row fsyncs; production durability and all existing test deadlines remain unchanged. The historical argument-excerpt fixture now supplies its intended valid tool name; its existing digest/excerpt assertions remain intact.

October 17 context follow-up adds 18 cases: aggregate seven-tool source budgets, explicit historical text/argument excerpts, seven-image foreground/maintenance recovery, ten-image bounded catch-up, protected current images, exact/unknown route output controls, impossible thinking/output settings and effective summary validation. Thirteen fail against `4010538` with five controls passing; all 59 nearest context/memory tests pass after repair. Raw history/digests and final admission guards remain asserted; no test timeout or coverage threshold changes.

The context parser's security regressions exercise plain/JSON/unlabeled fences, mixed whitespace, long internal whitespace and near-fence failures, the independent UTF-8 raw-input limit, and unchanged checkpoint coverage after rejection. The whitespace regression fails against PR #88's original parser (about 7.2 seconds on the local fixture) and passes with linear fence handling; hosted CodeQL findings must be checked on the PR/branch ref separately from CI job success.

Rejected-summary cases have independent fixtures. Cancellation waits for an explicit summarizer-start signal before stopping the manager; the frontier and enqueue assertions remain mandatory. Real SQLite context fixtures and the 100-row scheduler backfill case use a bounded 15-second integration deadline after hosted Windows disk latency exceeded the default five seconds. Database persistence, all behavioral assertions and coverage gates remain unchanged; the parser's CPU regression still requires completion within one second. No case is skipped or retried automatically.

Source model-aware context contracts live in `model-context.test.ts`: exact route limits/cost caps, prepared-payload accounting, 100-turn/ninth-fact retention, repeated tool IDs, checkpoint races/reopen, cancelled/malformed summaries, receipt/reference preservation, tool-output projection, unknown counting, finite overflow repair, wizard validation and recovery drain/resume. Existing OpenAI/Anthropic suites check native count payloads and cache usage; Node runtime/memory suites verify retained tool results and asynchronous actor extraction. These are offline fixtures; hosted/live results are recorded separately in the [context plan](../execplans/model-aware-context-2026-10-16.md).

Four-finding review regressions cover a 120,000-character completed tool result in foreground and maintenance compaction, excerpt receipts plus raw-source digest/history retention, omitted images on text-only adapters versus the vision preparation bound, and manager/deadline/caller cancellation during both asynchronous preparation calls. Node runtime-memory tests cover absent cursors with new context checkpoints or legacy mirrors, saved extraction cursors and repeated extraction without duplicate advancement. Nine context cases and two cursor cases fail before the repair; the focused suites pass 41 Vitest and five Node tests afterward.

The [v0.2.4 release plan](../execplans/stable-0.2.4-release.md) records preparation/local tests, exact merged-main CI/full CodeQL, native candidate quality/zero audits, signing contracts, protected publication and four-target public stable/exact-version installation in run 38921925528. Independent metadata signatures and all sixteen digests verify. Preserve cancelled build attempt 1 and successful attempt 2 separately; there is no public verification retry or asset replacement. Live Anthropic account testing remains deferred. Availability documentation requires its own reviewed PR and actual-head checks.

Anthropic source integration coverage (October 16) extends the existing provider-anthropic-tool-mapping, provider-auth-contracts, current-provider-models and provider-model-catalog Vitest suites. Real SDK HTTP/SSE fixtures reproduce invalid dotted/Unicode/overlong/reserved tool names, complete multi-tool turns without thinking, grouped results, restart replay, legacy-name ambiguity, provider/model scope and byte/block bounds. They also check explicit endpoint/auth/workspace headers, disabled SDK debug/tracing, and Haiku 5.5 defaults, effort conflicts and opaque-thinking removal. The focused four-suite run passes 126 tests; the two focused Node runtime/provider suites pass 26. Native SDK/runtime contracts cover complete execution, a one-round limit and interruption after persisting a second pending call, followed by database reopen. They assert completed audit/file state does not change, unmatched native calls are omitted and limit text survives. Adapter regressions cover signed-thinking/tool-only incomplete turns and older synthetic rows with duplicate metadata. These are offline fixtures, not live API-credit or channel tests. Frozen installation/full quality/coverage/audit and hosted results are recorded separately in the [integration plan](../execplans/anthropic-integration-2026-10-16.md).

Lifecycle regressions cover dedicated daemon credentials without build-time inheritance, running-build identity before record commit and track refresh afterward, owned shell-profile installation/removal, and archive link traversal through intermediate aliases. The existing lifecycle release/engine, install-context, CLI lifecycle and runtime access-mode suites contain these cases. Native Linux/macOS tests additionally extract legitimate internal symlinks/hardlinks and execute saved PATH blocks in Bash (and Zsh on macOS); Windows does not certify those Unix behaviors. The live Linux lifecycle smoke also checks the deployed candidate's own module-root discovery before activation.

This document defines local and CI validation expectations.

The Release Artifacts workflow also has a post-publication `public-install` matrix on the four native targets. It installs public channel/exact-version assets into disposable homes and checks versions, update planning and data-preserving uninstall without service installation or signing credentials. PR runs skip publication and these dependent jobs; native PR artifact/service validation remains separate.

Manual `verify_published=true` with a published tag and matching channel reruns only public installation from the dispatched test revision. It takes precedence over publishing and skips packaging, signing and uploads. Failed checks include bounded public-download diagnostics without credentials.

Stable `0.2.2` reuses the version/executable/release-notes assertions in `cli-docs-truth.test.ts` and the existing model, transport, setup, lifecycle and publication-check contracts. [Release evidence](../execplans/stable-0.2.2-release.md) records actual merged-main CI/full CodeQL, exact-tag candidate verification, protected production signing and independent signatures/digests. Publication 36876557261 passed native/signing gates but its Apple Silicon exact-version download timed out; verification-only run 36878438133 passed all four public stable-channel/exact-version installations and data-preserving uninstalls against unchanged assets. Retain both outcomes; automated lifecycle checks do not certify live provider/channel sessions.

The normal Node integration gate now includes docs-truth validation, so stale live-doc links or anchors, incomplete docs indexing, mismatched workflow statements, stale threshold references, and stale test inventories are expected to fail before merge instead of waiting for release review.

Linux and macOS are the first-class operator platforms for lifecycle and service validation in this release. Windows remains part of the required quality matrix, but it is not the service-manager parity target.

`command-runner.test.ts` additionally verifies Windows native/npm/Corepack pnpm resolution, PATH precedence, truthful missing tools and literal metacharacters in captured/streaming launches without a shell. Actual launch regressions reject an unsupported first shim despite a later runnable executable; `cli-command-integration.test.ts` verifies the dry-run prerequisite failure with git/node still available. These real Windows cases are explicitly skipped on Unix; this does not add Windows operator/service parity. The existing developer-instance integration fixture uses the same known npm entrypoint layout and retains its dedicated-state/credential checks.

## Primary Local Gate

Stable `0.2.3` reuses existing executable/version/release-notes assertions, dependency security floors, real WhatsApp media/logger/provider contracts and unchanged full quality/coverage/audit gates. The [release evidence](../execplans/stable-0.2.3-release.md) records PR #82/main/tag `cc29135`, successful exact-main CI `38076375804` and full CodeQL `38076375795`, and zero production/full audits across all three quality platforms. Publication `38076780488` passes four native packages, Linux candidate quality/lifecycle checks, signing contracts, protected production signing and all four stable-channel/exact-version public installations with update planning and data-preserving uninstall. Both production signatures and all sixteen asset digests independently verify; no retry or asset replacement was needed. These results do not certify separate fresh-host/live provider/channel sessions.

Run this before merge:

```bash
pnpm verify:all
```

`verify:all` executes workflow lint, build, lint, typecheck, both test runners, both coverage gates, and production/full dependency audits. Audit reports are retained under `coverage/audit`; high/critical findings and registry failures fail the gate.

`dependency-security-overrides.test.ts` also requires every locked `source-map-js` version to meet patched floor `1.2.2` for [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). The affected paths belong to Vite/PostCSS and coverage-v8/magicast development tooling. The regression fails on the prior `1.2.1` resolution; production dependency scope and all coverage/audit thresholds remain unchanged. See the [October 6 repair evidence](../execplans/ci-source-map-audit-2026-10-06.md).

Routine SDK upgrades use the existing OpenAI, Codex, Azure Foundry, compatible-endpoint and Anthropic provider suites plus Node runtime provider-contract/auth tests. Check request mapping, stream folding/replay, auth boundaries and catalog gating without enabling new vendor helpers. Keep Vitest and coverage-v8 versions paired and run both existing coverage gates after test-tool updates; [PR #80 preparation](../execplans/dependabot-pr-80-2026-10-06.md), including its replacement of #78, records the October 6 dependency validation. `observability-logger.test.ts` checks real built-logger JSON output, quoted child bindings and configured credential redaction during the Pino update, complementing the existing deep-redaction helper tests.

`dependency-security-overrides.test.ts` also enforces Sharp `0.35.5` and music-metadata `11.16.0` floors across every locked version. `whatsapp-media-compatibility.test.ts` resolves the actual Baileys media dependencies: it checks bundled librsvg `>=2.63.2`, SVG/PNG-to-JPEG thumbnail dimensions, one-second WAV metadata through buffer/file/byte-stream inputs, and rejection of oversized APEv2 cover art and unterminated keys in a worker with guarded allocations and a ten-second timeout. This does not execute an SVG exploit or use a live WhatsApp account. See the [October 10 repair evidence](../execplans/ci-whatsapp-media-audit-2026-10-10.md).

## Local Command Breakdown

```bash
pnpm lint:workflows
pnpm -r build
pnpm lint
pnpm typecheck
pnpm test:vitest
pnpm test:node
pnpm test:coverage:vitest
pnpm test:coverage:node
pnpm audit:dependencies
```

For a documentation-only iteration, run `pnpm exec tsx --test tests/node/cli-docs-truth.test.ts` first. Its checks cover the documented command names, live-doc links/anchors and index, coverage, platform wording, workflows, lifecycle report version, test inventory, release versions/notes and executable lifecycle flags/trust boundaries. They do not prove every prose claim or command flag correct; manually compare changed guidance with its source. The full local gate above remains required before PR publication.

`workflow-lint-script.test.ts` exercises the bundled WASM library after removal of its unused upstream CLI glob dependencies. It covers repository lint, action-version floors on explicit glob matches, unmatched targets, multiple/deduplicated targets, syntax diagnostics, configured additional runner labels and unrelated unknown labels. `dependency-security-overrides.test.ts` rejects the removed fast-glob/micromatch/braces subtree affected by [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm); no patched braces release was published at the October 4 repair. Use `pnpm lint:workflows`, which performs file matching with Node, rather than the upstream standalone CLI. Production/full audit failure semantics and coverage thresholds stay intact.

The workflow wrapper option regression simulates successful native actionlint and Docker subprocesses while executing the real wrapper and filesystem policy checks. It verifies literal values for every string-taking flag in pinned actionlint 1.7.11, repeated flags, inline values, boolean flags, `--`, options-only default workflows, missing values and rejection of outdated actions. This validates wrapper parsing and forwarding; it does not claim a live Docker execution. Option parsing follows the upstream [flag definitions](https://github.com/rhysd/actionlint/blob/v1.7.11/command.go).

The coverage-scope docs-truth check compares the documented Vitest list exactly with `vitest.config.ts`, including rejection of extra entries. Azure Foundry has provider regression tests in the normal suite, but its adapter is not included in the configured Vitest coverage report.

## Coverage Gates

Vitest gate (`pnpm test:coverage:vitest`):

- lines/statements/functions >= 81
- branches >= 71

Node integration gate (`pnpm test:coverage:node`):

- lines/statements >= 79
- functions >= 80
- branches >= 70

## Coverage Scope

`vitest.config.ts` uses one test-file worker on Windows through `fileParallelism: false`, for both ordinary and coverage runs. Parallel real SQLite migrations/WAL writes otherwise contend on hosted disks and can exceed fixture deadlines during coverage. Linux/macOS keep normal file parallelism. Every persistence/reopen fixture and intra-test concurrency case remains active; no hook/test deadline, coverage scope, threshold or audit gate changes. This source CI follow-up occurs after immutable v0.2.8 publication; its failed initial documentation-head Windows run and replacement-head results are recorded separately in the [maintenance plan](../execplans/maintenance-0.2.8-2026-12-12.md) and PR #113 validation.

Vitest coverage is intentionally targeted and currently measures:

- `apps/openassist-cli/src/lib/**/*.ts`
- `apps/openassistd/src/channel-settings.ts`
- `apps/openassistd/src/install-context.ts`
- `apps/openassistd/src/oauth-redirect.ts`
- `packages/config/src/operator-paths.ts`
- `packages/config/src/schema.ts`
- `packages/config/src/context-limits.ts`
- `packages/core-runtime/src/{attachments,clock-health,context,context-manager,memory,scheduler,one-shot,self-knowledge}.ts`
- `packages/storage-sqlite/src/context.ts`
- `packages/providers-shared/src/index.ts`
- `packages/storage-sqlite/src/one-shot.ts`
- `packages/providers-anthropic/src/index.ts`
- `packages/providers-codex/src/index.ts`
- `packages/providers-openai/src/index.ts`
- `packages/providers-openai-compatible/src/index.ts`
- `packages/tools-web/src/index.ts`

Node coverage is also targeted and currently measures:

- `apps/openassist-cli/src/commands`
- `apps/openassist-cli/src/lib`
- `apps/openassistd/src/channel-settings.ts`
- `tests/**` are excluded from coverage totals so the report reflects product code instead of test files

## Unit and Logic Suites (Vitest)

Current suite files under `tests/vitest/`:

- `live-scheduler-clock.test.ts`
- `one-shot.test.ts`
- `bootstrap-arg-parsing.test.ts`
- `channel-adapter-send.test.ts`
- `channel-env-resolution.test.ts`
- `clock-health-branches.test.ts`
- `clock-health-eval.test.ts`
- `command-runner.test.ts`
- `config-security-schema.test.ts`
- `context.test.ts`
- `model-context.test.ts`
- `env-file.test.ts`
- `exec-guardrails.test.ts`
- `fs-tool-delete.test.ts`
- `fs-tool-write.test.ts`
- `git-dirty.test.ts`
- `growth-status.test.ts`
- `health-check.test.ts`
- `install-context.test.ts`
- `install-state.test.ts`
- `lifecycle-release.test.ts`
- `lifecycle-engine.test.ts`
- `lifecycle-readiness.test.ts`
- `memory.test.ts`
- `migration.test.ts`
- `misfire-policy.test.ts`
- `oauth-redirect.test.ts`
- `observability-redaction.test.ts`
- `operator-layout-cleanup.test.ts`
- `operator-layout.test.ts`
- `operator-paths.test.ts`
- `pkg-install-tool.test.ts`
- `pnpm-workspace-policy.test.ts`
- `prompt-validation.test.ts`
- `provider-auth-contracts.test.ts`
- `provider-auth-readiness.test.ts`
- `provider-anthropic-tool-mapping.test.ts`
- `provider-azure-foundry.test.ts`
- `provider-codex-auth.test.ts`
- `provider-display.test.ts`
- `current-provider-models.test.ts`
- `provider-model-catalog.test.ts`
- `provider-openai-compatible-tool-mapping.test.ts`
- `provider-openai-tool-mapping.test.ts`
- `runtime-attachments-rendering.test.ts`
- `runtime-config-tools-wiring.test.ts`
- `runtime-context.test.ts`
- `runtime-self-knowledge.test.ts`
- `scheduler-branches.test.ts`
- `scheduler-cron.test.ts`
- `scheduler-interval.test.ts`
- `scheduler-worker.test.ts`
- `secrets-box.test.ts`
- `service-access.test.ts`
- `service-manager-adapter.test.ts`
- `service-manager-linux.test.ts`
- `service-manager-macos.test.ts`
- `setup-hub-actions.test.ts`
- `setup-hub.test.ts`
- `setup-post-save.test.ts`
- `setup-quickstart-branches.test.ts`
- `setup-quickstart-flow.test.ts`
- `setup-quickstart-oauth.test.ts`
- `setup-quickstart-validation.test.ts`
- `setup-wizard-branches.test.ts`
- `setup-wizard-runtime.test.ts`
- `setup-wizard-transform.test.ts`
- `time-validation.test.ts`
- `tool-loop-runtime.test.ts`
- `upgrade-state-machine.test.ts`
- `update-track.test.ts`
- `update-discovery.test.ts`
- `web-tool.test.ts`

## Integration Suites (Node test runner)

Current suite files under `tests/node/`:

- `cli-live-test-fixes.test.ts`
- `bootstrap-interactive-contract.test.ts`
- `cli-access-and-auth-lib-coverage.test.ts`
- `cli-api-surface-coverage.test.ts`
- `cli-command-branches.test.ts`
- `cli-command-integration.test.ts`
- `dependency-security-overrides.test.ts`
- `dependency-audit.test.ts`
- `cli-docs-truth.test.ts`
- `cli-lifecycle-modernization.test.ts`
- `cli-growth-status-coverage.test.ts`
- `cli-lib-coverage.test.ts`
- `cli-lifecycle-home-state-blackbox.test.ts`
- `cli-operator-layout-coverage.test.ts`
- `cli-prompt-validation-coverage.test.ts`
- `cli-root-commands.test.ts`
- `cli-service-command-registration.test.ts`
- `cli-service-lifecycle.test.ts`
- `cli-service-manager-coverage.test.ts`
- `cli-setup-hub-coverage.test.ts`
- `cli-setup-post-save-recovery.test.ts`
- `cli-setup-quickstart-oauth.test.ts`
- `cli-setup-quickstart-runtime.test.ts`
- `cli-setup-quickstart.test.ts`
- `cli-setup-validation-coverage.test.ts`
- `cli-setup-web-coverage.test.ts`
- `cli-setup-wizard.test.ts`
- `cli-upgrade-rollback.test.ts`
- `install-bootstrap-idempotence.test.ts`
- `install-curl-entrypoint-contract.test.ts`
- `manual-run.test.ts`
- `policy-engine.test.ts`
- `runtime-access-mode.test.ts`
- `runtime-attachments.test.ts`
- `runtime-codex-auth.test.ts`
- `runtime-chat-tool-exec.test.ts`
- `runtime-chat-tool-policy-gate.test.ts`
- `runtime-memory.test.ts`
- `runtime-pkg-install-sudo.test.ts`
- `runtime-provider-tool-contracts.test.ts`
- `runtime-tool-audit.test.ts`
- `runtime.test.ts`
- `runtime-version.test.ts`
- `release-publication-checks.test.ts`
- `release-published-fixture.test.ts`
- `whatsapp-signal-compatibility.test.ts`
- `whatsapp-media-compatibility.test.ts`
- `observability-logger.test.ts`
- `scheduler-runtime.test.ts`
- `storage.test.ts`
- `systemd-template-contract.test.ts`
- `workflow-lint-script.test.ts`

## Docs-Truth Validation

`setup-quickstart-validation.test.ts` verifies that invalid bind addresses never create a network probe, while valid-address busy-port tests remain active. Dependabot ignores major `@types/node` updates to match the Node 24 runtime; 24.x minor/patch updates remain enabled.

The wildcard health-URL case in `setup-quickstart-branches.test.ts` simulates service/HTTP results and skips only the unrelated bind probe through a test-scoped readiness spy, restored in `finally`. It uses a fixed port without opening a socket; the real occupied-port validation and quickstart repair cases still use actual sockets and production readiness.

`tests/node/cli-docs-truth.test.ts` now validates:

- command examples across all live docs except `docs/execplans/**` resolve to real `openassist` commands
- relative links and in-repo anchors across all live docs resolve to real paths and headings
- `docs/README.md` links every live non-ExecPlan doc under `docs/`
- workflow statements match `.github/workflows/ci.yml`, `.github/workflows/codeql.yml`, `.github/workflows/service-smoke.yml`, and `.github/workflows/lifecycle-e2e-smoke.yml`
- coverage-threshold wording matches `vitest.config.ts` plus root `package.json`
- coverage-scope wording matches `vitest.config.ts` plus root `package.json`
- lifecycle E2E smoke keeps its inline `doctor --json` report-version expectation aligned with the current lifecycle-report version
- this file matches the exact on-disk `tests/node/*.test.ts` and `tests/vitest/*.test.ts` inventories

## GitHub Workflow Inventory

### CI (`.github/workflows/ci.yml`)

- trigger model:
  - `push` on `main`
  - `pull_request`
  - `workflow_dispatch`
  - scheduled cadence (`daily` at `04:30 UTC`)
- jobs:
  - workflow lint (`pnpm lint:workflows`)
  - workflow lint also enforces tracked action-version floors for `actions/checkout@v6`, `actions/setup-node@v6`, `actions/upload-artifact@v7`, and `github/codeql-action/*@v4`
  - quality and coverage matrix (`pnpm ci:strict`) on:
    - `ubuntu-latest`
    - `macos-latest`
    - `windows-latest`

### CodeQL (`.github/workflows/codeql.yml`)

- trigger model:
  - `push` on `main`
  - `pull_request` targeting `main`
  - `workflow_dispatch`
  - scheduled cadence (`Mon` at `05:15 UTC`)
- jobs:
  - `CodeQL preflight`
  - `analyze (javascript-typescript)`
- public-repo note:
  - this repo is currently public, so the workflow runs normally on PRs and pushes to `main`
  - the workflow still keeps its private-repo preflight guard for reuse in other repository contexts

### macOS Live Launchd (`.github/workflows/macos-live-launchd.yml`)

- trigger model:
  - `pull_request` targeting `main`
  - `workflow_dispatch`
- required signal:
  - required `main` PR gate for live user LaunchAgent proof on hosted macOS
- hosted live lifecycle checks on:
  - `macos-latest`
- verifies:
  - `openassist service install`
  - `openassist service status`
  - `openassist service stop` followed by `openassist service start`
  - `openassist service restart`
  - `openassist service health`
  - `openassist service logs`
  - clean `openassist service uninstall`

### Service Smoke (`.github/workflows/service-smoke.yml`)

- trigger model:
  - `workflow_dispatch` (manual)
  - scheduled cadence (`Mon`/`Thu` at `06:00 UTC`)
- supplemental signal:
  - validates lifecycle dry-run behavior outside required per-push/PR gates
  - useful for periodic drift detection on hosted runners
- dry-run lifecycle checks on:
  - `ubuntu-latest`
  - `macos-latest`
- includes service install dry-run, tolerant service-status probing, and the expected `upgrade --dry-run` routing back to `openassist setup` when the checkout has not been configured as an install yet

### Lifecycle E2E Smoke (`.github/workflows/lifecycle-e2e-smoke.yml`)

- trigger model:
  - `workflow_dispatch` (manual)
  - scheduled cadence (`Tue`/`Sat` at `07:00 UTC`)
- supplemental signal:
  - validates a stronger bootstrap/home-state/install-state/doctor/upgrade path outside required per-push/PR gates
  - useful for catching lifecycle drift that dry-run-only smoke would miss
- bootstrap/home-state lifecycle checks on:
  - `ubuntu-latest`
  - `macos-latest`
- verifies:
  - non-interactive bootstrap onboarding handoff
  - home-state config/env/install-state paths
  - `openassist doctor` and `openassist doctor --json`
  - `openassist upgrade --dry-run`
  - clean repo status after normal operator-state creation outside the checkout

## Manual Acceptance Checklist

1. Bootstrap install succeeds and writes install-state.
2. Bootstrap prerequisite preflight detects missing `git`/`node`/`pnpm`, auto-installs when enabled, and provides retry/manual-fix troubleshooting flow on failures.
3. Bootstrap private-repo auth failures provide interactive recovery choices (`retry`, `clear cached credentials`, `abort`) rather than immediate hard-exit.
4. Direct CLI wrappers (`openassist`, `openassistd`) execute successfully.
5. Bare `openassist setup` opens the lifecycle hub on a TTY and refuses non-TTY mutation while printing scriptable guidance.
6. Setup quickstart enforces strict validation by default and writes schema-valid config/env output.
7. Setup wizard remains functional for advanced section edits and post-save checks support retry/skip/abort recovery.
8. Recognized legacy repo-local installs migrate safely into the home-state layout when targets are compatible, and conflicting targets stop with guided recovery instead of partial mutation.
9. Service install/start/status/restart/logs/health all behave on target platform.
10. `openassist doctor` and `openassist doctor --json` agree on the grouped lifecycle assessment.
11. Upgrade dry-run stays clean when operator state lives outside the repo, and real repo code changes still block live update.
12. Advanced developer install tracks behave predictably: branch installs follow their branch, and PR installs require explicit `--pr` or `--ref` on later upgrades.
13. Upgrade success path advances commit and remains healthy.
14. Upgrade failure path performs rollback and restores health.
15. Time status and timezone confirmation behave as configured.
16. Scheduler status/tasks/manual-run behave and persist run records.
17. Restart across scheduled windows respects misfire policy and dedup behavior.
18. Channel and OAuth command surfaces return clear diagnostics on failures.
19. In-channel `/status` returns runtime diagnostics without provider dependency and includes local docs/config/install pointers, the current service boundary, and the current self-maintenance boundary.
20. In-channel `/profile` returns global assistant profile memory without provider dependency; updates require explicit force (`/profile force=true; ...`).
21. Quickstart captures the main assistant name, persona, and ongoing objectives, and a quickstart-created install disables the later first-contact identity reminder by default.
22. Global assistant profile memory persists across sessions, and session bootstrap host profile context is injected deterministically into runtime context.
23. Provider/auth/runtime chat failures return sanitized operational diagnostic replies to channel.
24. Chat-driven tool loop executes end-to-end in `full-root` sessions and remains disabled in `operator/restricted`.
25. Tool invocation audit rows persist complete lifecycle (`running -> succeeded/failed/blocked`).
26. Guardrail blocks are visible and deterministic for destructive command patterns.
27. `/status` and `openassist tools status` show the same awareness boundary the model receives, including callable tools, native web backend state, and the current Linux service boundary when applicable.
28. Native web tools remain bounded: `web.search`/`web.fetch` work only in `full-root`, stay within HTTP/redirect/byte/result caps, and return structured unavailable guidance when no backend is configured.
29. Provider tool-call mapping contracts (OpenAI/Codex/Anthropic/Azure Foundry/OpenAI-compatible) remain interoperable.
30. Runtime startup remains non-blocking when a channel connector hangs during startup; daemon and health surfaces stay available.
31. Root `README.md`, root `AGENTS.md`, `docs/README.md`, all live non-ExecPlan docs, and `docs/testing/test-matrix.md` all describe the same current command, threshold, workflow, and troubleshooting reality.
32. In-channel `/memory`, `GET /v1/memory/status`, and `openassist memory status` agree on rolling session summary and actor-scoped durable-memory visibility for the same session and sender inputs.
33. Rolling session summaries continue to update after raw history exceeds the retained tail, and the old `[state_snapshot_written]` marker path never reappears in persisted message history.
34. Durable actor memory is recalled only for the same `<channelId>:<senderId>`, remains disabled when `runtime.memory.enabled=false`, and `memory.save` / `memory.search` remain advertised and auditable only in `full-root`.

## Remaining Gaps

- full live-provider contract certification with production credentials
- fully automated live channel end-to-end tests in CI
- long-duration multi-day soak data collection on production-like hosts

Node runtime rejection is exercised by `tests/node/runtime-version.test.ts` for both CLI and daemon before application imports.

Dependency maintenance uses pnpm 12.31.0 with `allowBuilds` and narrowly scoped security overrides in `pnpm-workspace.yaml`. `pnpm verify:all` includes `pnpm audit:dependencies`: production and full reports are retained under `coverage/audit`, high/critical findings fail verification, and registry failures never count as success. Weekly Dependabot updates group minor/patch releases while keeping major migrations separate.

`tests/node/whatsapp-signal-compatibility.test.ts` verifies real Baileys/libsignal encryption and decryption across a persisted-session reload without a network account.

- `tests/vitest/provider-model-catalog.test.ts`: current defaults, saved/retired IDs, exact capability matching, reasoning prompts, adaptive/manual validation, and actual SDK request payloads with mocked transport.

pnpm 12.31.0 ships a native executable. Bootstrap and CI install it through npm with `--allow-scripts=pnpm`; Corepack is no longer used. Workspace build permissions remain explicitly listed in `pnpm-workspace.yaml` under `allowBuilds`. Dependency audits invoke the package-manager executable directly on Linux, macOS and Windows and retain both complete JSON reports under `coverage/audit`.

`tests/vitest/provider-auth-contracts.test.ts` covers OpenAI/Anthropic callback and PKCE exchange, token metadata, missing credentials, malformed responses and error redaction, plus compatible-endpoint auth boundaries. `config-security-schema.test.ts` checks Zod 4 channel secret arrays, operator IDs, rejection paths and nested security defaults.

`dependency-security-overrides.test.ts` enforces patched floors for all 17 packages in the 2026-09-27 snapshot of 72 Dependabot alerts (including removal of UUID), and matching Vitest/coverage-v8 resolutions. The CI #391 follow-up raises the Undici floor to `6.28.1` (`GHSA-rfgv-xxqx-mfg5`) and brace-expansion to `5.0.12` (`GHSA-qhr7-859c-m2p7`, `GHSA-6j4f-fj2g-mc7p`, and the related moderate `GHSA-q2hr-2g5m-vwhr`), rejecting the vulnerable lockfile entries. The live production/full audits continue to detect advisories beyond those recorded snapshots; low/moderate findings remain reportable while high/critical findings fail verification.

The September 30 post-release follow-up raises the Axios floor to `1.20.0` for five high and two moderate advisories through WhatsApp/Baileys. The strengthened resolved-version and vulnerable-entry checks fail against the former `1.18.0` lockfile before repair. Full audits and coverage thresholds remain unchanged. These checks validate source builds containing the repair; immutable published `v0.2.0` and `v0.2.0-rc.1` packages retain the affected dependency. Signed [v0.2.1](../releases/v0.2.1.md) now delivers the patch: [publication 36789528574](https://github.com/openassistuk/openassist/actions/runs/36789528574) passed all four native and public-install targets, and independent checks verified production signatures/digests plus Axios `1.20.0` in the downloaded Linux archive. See the separate [repair](../execplans/post-release-axios-audit-2026-09-30.md) and [release evidence](../execplans/stable-0.2.1-release.md); live provider/channel checks remain unverified.

The model-catalog suite covers saved Opus 4.5 alias validation and manual request mapping. Quickstart flow tests save and reload configurations for unchanged models, compatible model changes, accepted thinking resets, and declined resets followed by another model.

`lifecycle-release.test.ts` preserves known Windows/Unix instance fingerprint values, equivalent path normalization, distinct-path separation and independence from config/env-file contents or existence. The Node/Vitest quickstart OAuth suites allocate unique fixture directories with fixed non-secret prefixes and retain all device-code/callback/retry/readiness cases. CodeQL #42 remediation is checked with a full branch analysis because PR diff analysis can omit unchanged baseline findings.

The 0.2.9 model checks in `tests/vitest/current-provider-models.test.ts` and `tests/vitest/provider-model-catalog.test.ts` cover fresh setup, legacy pins, retirement dates, route-specific limits, fixed efforts, Astra mode restrictions and Claude replay after a restart. They use offline transports.

The [0.2.9 candidate](../releases/v0.2.9.md) checks resolved security floors, drive and nested symlink rejection before extraction, and synchronous and asynchronous coverage selection with literal bracketed directories. Keep the existing Windows worker limit and coverage thresholds.

The 0.2.8 tar 8 migration adds bounded malformed-PAX size and multiline-path fixtures to the lifecycle release suite. Invalid metadata and unsafe link graphs must fail before output creation; ordinary files and native package symlinks/hardlinks remain valid controls. Dependency-floor checks cover tar 8.1.7, ws 8.23.2, protobufjs 7.6.6, cross-spawn 7.1.2 and the CommonJS coverage graph's glob 14.0.9/minimatch 11.0.12. Runtime guards reject pre-24.24.0 source runtimes; source/CI/bootstrap/native packaging pins move together without changing coverage thresholds or adding retries.

`tests/vitest/current-provider-models.test.ts` verifies GPT-6 Responses/Codex payloads, route-specific mode rejection, Claude mandatory thinking, internal stream folding, output limits and durable replay metadata after context changes. Azure provider tests exercise all three GPT-6 hints under API-key and Entra auth while retaining deployment names. These are fake-transport checks, not live account certification.

PR #61 harness follow-up updates Vitest and coverage-v8 together to 5.0.2. Existing suites add bounded/scoped Responses replay, duplicate-call suppression, database-reopen metadata, delayed-401 credential reuse, Anthropic workspace/bearer isolation and setup persistence cases. Coverage scope and thresholds remain unchanged.

## Release artifacts and lifecycle modernization

`.github/workflows/release.yml` runs native package/relocation smoke tests on Linux glibc x64/arm64 and macOS x64/arm64 for PRs and manual dispatch. Only explicit publication dispatch uses the protected release environment and signing secret. Existing scheduled/manual service and lifecycle smoke workflows retain their trigger semantics. The public runner label macos-15-intel is explicitly declared for the bundled actionlint version.

The read-only `publication-checks` job requires the latest matching main-branch CI and CodeQL runs for the exact tag commit, including workflow lint, all three OS quality jobs and actual analysis. It is rechecked in `publish` before signing; missing, pending, failed or skipped checks block publication. PR artifacts and existing-publication verification skip it. `release-publication-checks.test.ts` covers commit/branch/event identity, latest-run selection, current-attempt jobs, every required job, missing/skipped/duplicate evidence, bounded pagination, API failures/redaction and tag/dispatch agreement. Docs-truth checks keep the workflow wiring and documentation aligned.

The release `signing-contract` job validates all four real archives with an ephemeral test key through the production signing script, OpenSSL and the packaged Node verifier; production trust must reject the test signature. Scheduled/manual service and lifecycle workflows also build and smoke packaged releases; lifecycle E2E additionally runs live Linux service activation, update, rollback and data-preserving uninstall. Deterministic integration tests exercise WAL-backed conversation preservation across activation failure and rollback, isolated local builds with credentials removed, locks, and explicit instance cleanup. Hosted native jobs remain necessary even when Windows quality and simulated host tests pass.

Live Linux lifecycle checks also build the immutable tested commit from the public source repository, activate it using the managed runtime, return to a prepared release, and verify identities plus retained state. Production signing and public release publication are separate maintainer rollout steps.

New lifecycle suites exercise manifest signatures, download/archive bounds, target selection, compatibility, exclusive locks, preserved state, staged activation failure, offline application rollback, unverified restart skips, uninstall ownership, isolated credentials and update notices. Production signing keys and live channel credentials are not test fixtures. Hosted native results are separate from local Windows quality evidence.

`update-discovery.test.ts` checks fixed public request routes with locally selected versions/refs, pagination and byte/deadline bounds, old pins, missing/ambiguous refs, annotated tags, immutable commits and HEAD. It verifies initial and redirected destinations, approved artifact CDNs, URL credential/port rejection and no per-selector fallback. `cli-lifecycle-modernization.test.ts` exercises the same discovery through real installation records and notification state. CodeQL closure requires the reopened original alert to become fixed on a fresh analysis, without a rule exclusion or dismissal.

Lifecycle engine and Node integration tests inspect actual cache files to prove only local status fields are persisted. They cover legacy/malformed/future caches, omission of server-supplied version strings, cached PR guidance, notification opt-out and fresh explicit-check details.

The malformed-source-selector matrix in `lifecycle-engine.test.ts` keeps all fourteen selector/record combinations through scoped install-state load/write spies, real selector validation/discovery and per-case no-fetch assertions. This removes twenty-eight synchronous disk flushes from one five-second validation test. A separate real-file case loads both legacy tracked-ref and active-source records, verifies the actual status-only cache and preserves the original record, using four durable writes. The timeout, production writer and coverage gates are unchanged. See the [Windows lifecycle test repair](../execplans/windows-lifecycle-test-2026-11-20.md) for measured I/O and negative-control evidence.

The shared model-catalog and current-provider-model tests also cover the complete October 1 conversational inventory, exact API pins/aliases, standalone Pro Responses mapping, legacy minimal effort, Azure deployment hints, Claude 4.7/4.8 and Fable/Mythos 5 controls, Opus 4.5 effort plus manual budgets, UTC retirement boundaries, deprecated readiness notices and retired request rejection before network transport. Fake transport verifies request behavior; it does not certify account/deployment availability.
