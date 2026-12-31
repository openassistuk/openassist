# OpenAssist Documentation

The signed [0.2.8 maintenance release](releases/v0.2.8.md) delivers private Node 24.24.0, tar 8.1.7 and dependency security repairs, reviewed SDK updates, paired Vitest/coverage-v8 5.1.2 and pnpm 12.29.0. The [maintenance/release evidence](execplans/maintenance-0.2.8-2026-12-12.md) records reviewed #108/main d6f46cf, exact-main CI/full CodeQL and zero audits, protected publication [49420364758](https://github.com/openassistuk/openassist/actions/runs/49420364758) attempt 2, both independent signatures/all sixteen digests and all four public-install targets. The default installer selects v0.2.8; existing installations require an explicit update. Older signed assets remain immutable and live account/provider/channel certification remains separate.

The earlier signed [0.2.6 maintenance release](releases/v0.2.6.md) delivers dependency audit repairs, optional decoder compatibility and reliable release/startup tests. Its [maintenance plan](execplans/maintenance-0.2.6-2026-11-03.md) and [publication evidence](execplans/stable-0.2.6-release.md) separate local/PR checks, exact-main CI/full CodeQL, protected signing, independent signatures/digests and all four public-install targets. The default installer selected v0.2.6 until verified v0.2.7 publication; older signed packages remain immutable and existing installations need an explicit update. Live provider/account and replacement-host testing remain separate and unverified.

OpenAssist `0.2.5` adds manual `/compact` and the default-on `runtime.context.autoCompact` switch, with setup-wizard and status/doctor visibility. Manual compaction uses the provider; `/status` and `/memory` remain provider-independent. See the [context engine](architecture/context-engine.md), [control reference](configuration/config-reference.md#runtimecontext) and [implementation/verification plan](execplans/manual-compaction-2026-10-18.md).

Use this index by task, lifecycle stage, provider, channel, or config area.

Earlier signed [v0.2.5](releases/v0.2.5.md) introduced model-aware context admission and recovery, with budgets, migration and rollback guidance retained in v0.2.6. Its [release plan](execplans/stable-0.2.5-release.md) preserves dated PR #89/main `190727f` and publication `39160662895` evidence. Older tags/assets remain immutable.

Raw-source reads/digest verification use a finite allowance independent of a smaller prepared-request cap, so oversized stored results can reach bounded excerpt recovery. See the [context engine](architecture/context-engine.md), [configuration reference](configuration/config-reference.md#runtimecontext) and [test matrix](testing/test-matrix.md) for limits and explicit failure behavior.

The October 18 context repair reconciles orphan tool frames after bounded history reloads and during maintenance, preserving raw contiguous digests and complete current input. See the [context engine](architecture/context-engine.md) and [regression inventory](testing/test-matrix.md).

`0.2.5` context-review repairs cover large tool-result compaction, image-capability accounting, late cancellation and independent permanent-memory cursors. See the [context engine](architecture/context-engine.md), [rollout guidance](operations/config-rollout-and-rollback.md) and [test matrix](testing/test-matrix.md) for behavior, compatibility and regression evidence.

The follow-up also covers aggregate completed-turn source budgets, bounded recovery of oversized old image history and model-aware summary output. Historical excerpts disclose omissions; original records and the complete current turn remain intact. See [troubleshooting](operations/common-troubleshooting.md) for irreducible framing or incompatible output/thinking settings.

For packaged shell PATH setup, see the platform installation guides. For dedicated instance credentials, use [developer testing](operations/developer-testing.md); for conservative shell-profile cleanup, use [uninstall](operations/uninstall.md).

## Start Here

Recommended operator flow:

1. Start with the [README quickstart](../README.md#start-here) for installation and first reply. Detailed changes are in the [changelog](../CHANGELOG.md) and [release notes](releases/v0.2.8.md).
2. Run bare `openassist setup` and choose `First-time setup`.
3. Confirm `openassist doctor` and `openassist service health`.
4. Use `openassist setup wizard` only for advanced changes.
5. Use `openassist upgrade --dry-run` before every update.

Core entrypoints:

- Product landing page: [`README.md`](../README.md)
- Quickstart runbook: [`docs/operations/quickstart-linux-macos.md`](operations/quickstart-linux-macos.md)
- Common troubleshooting: [`docs/operations/common-troubleshooting.md`](operations/common-troubleshooting.md)
- Setup hub and wizard guide: [`docs/operations/setup-wizard.md`](operations/setup-wizard.md)

Linux and macOS are the first-class operator paths for lifecycle and service validation in this release. Windows stays in the required CI matrix, but it is not the service-manager parity target.

Fresh installs keep writable operator state outside the repo checkout by default:

- config: `~/.config/openassist/openassist.toml`
- overlays: `~/.config/openassist/config.d`
- env: `~/.config/openassist/openassistd.env`
- install state: `~/.config/openassist/install-state.json`
- runtime data: `~/.local/share/openassist/data`
- runtime logs: `~/.local/share/openassist/logs`
- managed skills: `~/.local/share/openassist/skills`
- managed helper tools: `~/.local/share/openassist/data/helper-tools`

Advanced developer note:

- branch and PR install tracks are supported through command-line flags only
- use `install.sh --ref <branch>` or `install.sh --pr <number>` when you need to test non-`main` code on a real host
- beginner lifecycle surfaces do not advertise those tracks
- PR installs require an explicit `openassist upgrade --pr <number>` or `--ref <target>` on later updates

## Providers

- OpenAI: [`docs/providers/openai.md`](providers/openai.md)
- Codex: [`docs/providers/codex.md`](providers/codex.md)
- Anthropic: [`docs/providers/anthropic.md`](providers/anthropic.md)
- Azure Foundry: [`docs/providers/azure-foundry.md`](providers/azure-foundry.md)
- OpenAI-compatible: [`docs/providers/openai-compatible.md`](providers/openai-compatible.md)
- Provider contract: [`docs/interfaces/provider-adapter.md`](interfaces/provider-adapter.md)
- Model recommendations and route-specific controls: [model compatibility](providers/model-compatibility.md)
- SDK, authentication and live-test evidence: [provider/channel readiness](operations/provider-channel-readiness.md)
- October 16 Anthropic SDK, Haiku 5.5 and durable tool replay work: [integration evidence](execplans/anthropic-integration-2026-10-16.md). Round-limit and interrupted-turn regressions cover safe continuation through database restart. Live API-credit testing remains deferred by the operator.

Provider truth that stays consistent across setup and docs:

- OpenAI is the public API-key route.
- Codex is the separate OpenAI account-login route.
- Codex is intentionally documented as Codex-only in this release.
- Fresh OpenAI and Codex setups suggest `gpt-6.2-sol` with `xhigh`. Try `gpt-6.3-astra` for demanding work or `gpt-6.1-terra` for speed. Existing model IDs and saved effort, including omission, are preserved. GPT-6.3 Astra accepts standard mode only in OpenAssist. GPT-6.2 Sol and Astra accept standard or pro. All three support low, medium, high, xhigh and max. GPT-6.1 Terra adds none for OpenAI and Azure. Codex uses the five fixed efforts on all four models and has no mode setting.
- Anthropic uses model-specific adaptive/manual/disabled thinking and effort controls, with explicit output limits. Manual budgets remain available only on compatible models. Multi-workspace keys can select `workspaceId` in setup.
- Azure Foundry is the Azure resource-style `/openai/v1/` route with API-key or Entra host auth and a required deployed Azure deployment name.

## Channels

- Telegram: [`docs/channels/telegram.md`](channels/telegram.md)
- Discord: [`docs/channels/discord.md`](channels/discord.md)
- WhatsApp MD: [`docs/channels/whatsapp-md.md`](channels/whatsapp-md.md)
- Channel contract: [`docs/interfaces/channel-adapter.md`](interfaces/channel-adapter.md)

First-class channel scope:

- Telegram: private chats, groups, forum topics
- Discord: guild text channels, threads, DMs
- WhatsApp MD: private chats, groups

Inbound images and supported text-like documents now flow through the runtime as durable attachment metadata. OpenAI, Codex, Anthropic, and Azure Foundry can inspect inbound images; OpenAI-compatible providers stay text-only and surface an explicit note when image understanding is unavailable.
Generated files can also be returned back through the active Telegram, Discord, or WhatsApp chat when the current session can call `channel.send`. Targeted operator notifications stay bounded to `channels[*].settings.operatorUserIds`, with Discord additionally requiring `allowedDmUserIds` overlap for DM delivery.

## Configuration

- Practical config guide: [`docs/configuration/config-file-guide.md`](configuration/config-file-guide.md)
- Schema-backed config reference: [`docs/configuration/config-reference.md`](configuration/config-reference.md)
- Config rollout and rollback: [`docs/operations/config-rollout-and-rollback.md`](operations/config-rollout-and-rollback.md)
- Root sample config: [`openassist.toml`](../openassist.toml)

Useful config commands:

- `openassist setup show`
- `openassist setup env`
- `openassist config validate`
- `openassist doctor`

## Operations

- Quickstart on Linux and macOS: [`docs/operations/quickstart-linux-macos.md`](operations/quickstart-linux-macos.md)
- Common troubleshooting: [`docs/operations/common-troubleshooting.md`](operations/common-troubleshooting.md)
- Linux install details: [`docs/operations/install-linux.md`](operations/install-linux.md)
- macOS install details: [`docs/operations/install-macos.md`](operations/install-macos.md)
- Setup quickstart and setup wizard: [`docs/operations/setup-wizard.md`](operations/setup-wizard.md)
- Upgrade and rollback: [`docs/operations/upgrade-and-rollback.md`](operations/upgrade-and-rollback.md)
- Restart and recovery: [`docs/operations/restart-recovery.md`](operations/restart-recovery.md)
- End-to-end autonomy validation: [`docs/operations/e2e-autonomy-validation.md`](operations/e2e-autonomy-validation.md)

The upgrade guide also covers fixed public catalogue discovery, local version/ref selection, bounded failures and repair of saved source tracks. The architecture and security guides explain discovery versus authenticated preparation and installed-client download destination restrictions.

Lifecycle surfaces now share one readiness model instead of each inventing their own wording. Human-readable lifecycle output is always rendered as:

- `Ready now`
- `Needs action`
- `Next command`

`openassist doctor --json` keeps the grouped lifecycle report for automation and is now `version: 4` with per-item `stage` metadata, installation method/version, activation verification, isolation and shared service-boundary context.

Recognized older installs that still use repo-local operator state (`openassist.toml`, `config.d`, and `.openassist` inside the install directory) are migrated into the home-state layout automatically when a setup flow runs and the target home paths are empty or compatible. The migration routine writes a timestamped backup bundle under `~/.local/share/openassist/migration-backups/` before it changes anything. `openassist doctor` and `openassist upgrade --dry-run` detect the same legacy layout and route the operator back to setup instead of migrating it in place.

## Architecture and Interfaces

- System overview: [`docs/architecture/overview.md`](architecture/overview.md)
- Context engine: [`docs/architecture/context-engine.md`](architecture/context-engine.md)
- Context-summary resource controls include linear fence parsing and a 128 KiB pre-parse UTF-8 limit; see the context engine above.
- Runtime modules: [`docs/architecture/runtime-and-modules.md`](architecture/runtime-and-modules.md)
- Tool-calling contract: [`docs/interfaces/tool-calling.md`](interfaces/tool-calling.md)
- Skills manifest and managed growth contract: [`docs/interfaces/skills-manifest.md`](interfaces/skills-manifest.md)
- Scheduler and time contract: [`docs/interfaces/scheduler-and-time.md`](interfaces/scheduler-and-time.md)

## Security and Testing

- Threat model: [`docs/security/threat-model.md`](security/threat-model.md)
- Policy profiles: [`docs/security/policy-profiles.md`](security/policy-profiles.md)
- Test matrix and quality gates: [`docs/testing/test-matrix.md`](testing/test-matrix.md)
- Chaos and soak scenarios: [`docs/testing/chaos-and-soak.md`](testing/chaos-and-soak.md)
- Changelog: [`CHANGELOG.md`](../CHANGELOG.md)

The test matrix is expected to match the on-disk suite inventory exactly, and the normal Node test gate validates all live docs except archived ExecPlans: local links and anchors, docs-index completeness, workflow statements, coverage-threshold references, coverage-scope references, and documented command examples must stay in sync with the real repo.

GitHub automation:

- `CI` runs on pushes to `main`, pull requests, manual dispatch, and a daily `04:30 UTC` schedule for workflow lint plus the `quality-and-coverage` matrix. The workflow lint leg also enforces the tracked action-version floors for `actions/checkout@v6`, `actions/setup-node@v6`, `actions/upload-artifact@v7`, and `github/codeql-action/*@v4`.
- `CodeQL` runs on pushes to `main`, pull requests to `main`, manual dispatch, and a weekly `Mon` at `05:15 UTC` schedule. In this public repo it runs `CodeQL preflight` plus `analyze (javascript-typescript)`.
- Release publication requires `publication-checks` for successful workflow lint, Linux/macOS/Windows CI and full CodeQL on the exact tagged main commit, rechecked before signing. Missing, pending, failed or skipped evidence blocks publication; PR artifact builds and `verify_published` skip this prerequisite.
- `.github/workflows/macos-live-launchd.yml` runs on `pull_request` targeting `main` and `workflow_dispatch`
- it provides required `launchd-live-smoke (macos-latest)` proof of live LaunchAgent install, health, status, stop/start recovery, restart, logs, and uninstall on hosted macOS

Supplemental smoke notes:

- `.github/workflows/service-smoke.yml` runs on `workflow_dispatch` and schedule (`Mon`/`Thu` at `06:00 UTC`)
- it is a supplemental lifecycle check, not a required per-push or per-PR gate
- `.github/workflows/lifecycle-e2e-smoke.yml` runs on `workflow_dispatch` and schedule (`Tue`/`Sat` at `07:00 UTC`)
- it is a stronger bootstrap or home-state lifecycle smoke, also supplemental and not a required per-push or per-PR gate

Coverage reporting stays intentionally targeted rather than pretending to be full-repo source coverage. Node coverage excludes `tests/**` from its totals, and the exact Vitest plus Node source lists are documented in `docs/testing/test-matrix.md`.

## Migration and Planning

- OpenClaw import guide: [`docs/migration/openclaw-import.md`](migration/openclaw-import.md)
- ExecPlan process: [`.agents/PLANS.md`](../.agents/PLANS.md)
- Model-aware context implementation and independent OpenClaw comparison: [plan and validation evidence](execplans/model-aware-context-2026-10-16.md).

Current housekeeping and release-evidence records:

- [Documentation reconciliation](execplans/documentation-readiness-2026-09.md)
- [Merged model, harness and auth refresh](execplans/current-provider-models-2026-09.md)
- [Completed Dependabot follow-up](execplans/dependabot-follow-up-2026-09.md)
- [PR #94 routine dependency review](execplans/dependabot-pr-94-2026-11-03.md): OpenAI SDK 7.47.0, Discord.js 14.28.0 and Inquirer prompts 8.7.5; preserved provider/channel/setup contracts, separate runner-capacity evidence and final-head validation. These source updates are outside immutable v0.2.6.
- [CI #391 and CodeQL #42 repair](execplans/ci-391-dependency-audit-2026-09-30.md): patched Undici `6.28.1` and brace-expansion `5.0.12`, account-link fixture allocation and path-only instance identity checks, with local and hosted verification evidence.
- [Post-release Axios audit repair](execplans/post-release-axios-audit-2026-09-30.md): Axios `1.20.0`, seven production dependency advisories, actual release-documentation merges and the boundary between source fixes and unchanged published packages.
- [v0.2.1 patch release evidence](execplans/stable-0.2.1-release.md): reviewed main/tag, shell-free Windows source commands, protected signing, four-target public installation and independent production-signature verification.
- [v0.2.2 stable release evidence](execplans/stable-0.2.2-release.md): model refresh, reviewed main/tag, exact-main CI/CodeQL, protected signing, independent production signatures/digests and four-target public installation; retain the initial Mac network failure and successful verification-only retry separately.
- [v0.2.3 patch release evidence](execplans/stable-0.2.3-release.md): merged PR #82/main, exact tag, successful main CI/full CodeQL, protected signing, independent production signatures/digests and four-target public installation in run 38076780488.
- [v0.2.4 publication evidence](execplans/stable-0.2.4-release.md): PR #86/main/tag 78b3e40, exact-main checks, protected signing, independent signatures/digests and all four public-install targets in run 38921925528; preserve the initial Apple Silicon setup cancellation and successful retry separately.
- [v0.2.5 publication evidence](execplans/stable-0.2.5-release.md): reviewed PR #89/main/tag `190727f`, exact-main checks, protected signing, independent signatures/digests and four-target public installation. Retain the initial main Windows timing timeout separately from the unchanged-code retry; release publication passes attempt 1. Live certification remains separate.
- [v0.2.6 publication evidence](execplans/stable-0.2.6-release.md): PR #93/main/tag `2d3c498`, exact-main checks and zero audits, protected signing, both independent signatures/all sixteen digests, and four public-install targets in run `41689000939` attempt 2. Preserve the initial unassigned Apple Silicon queue cancellation separately.
- [v0.2.7 publication evidence](execplans/stable-0.2.7-release.md): PR #100/main/tag b6ef8a7, exact-main checks/zero audits, protected publication 44787107926, both independent signatures/all sixteen digests and all four public-install targets.
- [Deterministic setup test and publication prerequisites](execplans/release-ci-gates-2026-10-01.md): scoped bind-probe isolation and automated exact-commit CI/CodeQL verification.
- [October 4 CI audit and workflow lint repair](execplans/ci-braces-workflow-lint-2026-10-04.md): remove unused development-only glob dependencies affected by an unpatched braces advisory, reject unmatched lint targets, enforce policy on actual glob matches, preserve native/Docker option operands and reconcile the exact documented coverage scope.
- [October 6 source-map tooling audit repair](execplans/ci-source-map-audit-2026-10-06.md): resolve development-only source-map-js to patched `1.2.2`, enforce its lockfile regression floor and retain unchanged audit/coverage gates with separate local and hosted evidence.
- [Dependency PR #80 preparation](execplans/dependabot-pr-80-2026-10-06.md): reconcile its automatic replacement of #78, retain the six SDK/type/test-tool updates plus Pino, preserve patched floors and validate provider/logger contracts and unchanged gates before reviewed merging.
- [October 10 WhatsApp media audit repair](execplans/ci-whatsapp-media-audit-2026-10-10.md): patch Sharp/librsvg and music-metadata on Baileys paths, verify normal media and bounded malformed parsing, and distinguish source checks from unchanged published assets.
- [`docs/execplans/modernization-readiness-2026-09.md`](execplans/modernization-readiness-2026-09.md)

Historical implementation plans (retain their original evidence and read any reconciliation notes):

- [`docs/execplans/access-mode-opt-in-and-beginner-copy.md`](execplans/access-mode-opt-in-and-beginner-copy.md)
- [`docs/execplans/actions-node24-runtime-cleanup.md`](execplans/actions-node24-runtime-cleanup.md)
- [`docs/execplans/bootstrap-setup-hub-regression.md`](execplans/bootstrap-setup-hub-regression.md)
- [`docs/execplans/branch-pr-install-tracks.md`](execplans/branch-pr-install-tracks.md)
- [`docs/execplans/channel-first-class-integrations.md`](execplans/channel-first-class-integrations.md)
- [`docs/execplans/codex-auth-completion-headless.md`](execplans/codex-auth-completion-headless.md)
- [`docs/execplans/codex-auth-device-code-realignment.md`](execplans/codex-auth-device-code-realignment.md)
- [`docs/execplans/codex-chat-instructions-contract.md`](execplans/codex-chat-instructions-contract.md)
- [`docs/execplans/codex-chat-request-contract-completion.md`](execplans/codex-chat-request-contract-completion.md)
- [`docs/execplans/codex-chat-request-shape.md`](execplans/codex-chat-request-shape.md)
- [`docs/execplans/codex-fresh-setup-auth-readiness.md`](execplans/codex-fresh-setup-auth-readiness.md)
- [`docs/execplans/codex-provider-route.md`](execplans/codex-provider-route.md)
- [`docs/execplans/context-compaction-and-memory.md`](execplans/context-compaction-and-memory.md)
- [`docs/execplans/filesystem-access-service-mode.md`](execplans/filesystem-access-service-mode.md)
- [`docs/execplans/general-purpose-assistant-identity-and-growth.md`](execplans/general-purpose-assistant-identity-and-growth.md)
- [`docs/execplans/github-landing-and-beginner-docs.md`](execplans/github-landing-and-beginner-docs.md)
- [`docs/execplans/lifecycle-hub-home-state.md`](execplans/lifecycle-hub-home-state.md)
- [`docs/execplans/lifecycle-readiness-guided-repair.md`](execplans/lifecycle-readiness-guided-repair.md)
- [`docs/execplans/lifecycle-ux-overhaul.md`](execplans/lifecycle-ux-overhaul.md)
- [`docs/execplans/native-web-tools.md`](execplans/native-web-tools.md)
- [`docs/execplans/open-source-secrets-hardening.md`](execplans/open-source-secrets-hardening.md)
- [`docs/execplans/openassist-v1.md`](execplans/openassist-v1.md)
- [`docs/execplans/outbound-channel-delivery.md`](execplans/outbound-channel-delivery.md)
- [`docs/execplans/pr36-review-fixes.md`](execplans/pr36-review-fixes.md)
- [`docs/execplans/protected-branch-docs-coverage-alignment.md`](execplans/protected-branch-docs-coverage-alignment.md)
- [`docs/execplans/provider-reasoning-controls.md`](execplans/provider-reasoning-controls.md)
- [`docs/execplans/provider-reasoning-ux.md`](execplans/provider-reasoning-ux.md)
- [`docs/execplans/public-release-codeql-hardening.md`](execplans/public-release-codeql-hardening.md)
- [`docs/execplans/ci-docs-coverage-hardening.md`](execplans/ci-docs-coverage-hardening.md)
- [`docs/execplans/repo-wide-docs-test-hardening.md`](execplans/repo-wide-docs-test-hardening.md)
- [`docs/execplans/repo-wide-docs-tests-ci-hardening-followup.md`](execplans/repo-wide-docs-tests-ci-hardening-followup.md)
- [`docs/execplans/runtime-self-awareness.md`](execplans/runtime-self-awareness.md)
- [`docs/execplans/runtime-self-knowledge-and-quickstart-identity.md`](execplans/runtime-self-knowledge-and-quickstart-identity.md)
- [`docs/execplans/runtime-self-knowledge-review-followups.md`](execplans/runtime-self-knowledge-review-followups.md)
- [`docs/execplans/setup-codex-auth-polish.md`](execplans/setup-codex-auth-polish.md)
- [`docs/execplans/setup-wizard-full-access-prompt.md`](execplans/setup-wizard-full-access-prompt.md)
- [`docs/execplans/status-tool-loop-followups.md`](execplans/status-tool-loop-followups.md)

Historical ExecPlans retain dated decisions, checks and unresolved certification evidence; they are not current operator instructions. The [documentation reconciliation](execplans/documentation-readiness-2026-09.md) records the current inventory and follow-up. Use the provider, configuration and lifecycle guides above for current behavior. A merged plan does not certify live accounts or an existing-install migration.

## Node 24 runtime migration

Setup readiness rejects malformed bind addresses before network probing; see [invalid bind address repair](operations/common-troubleshooting.md#invalid-bind-address). The [Dependabot follow-up ExecPlan](execplans/dependabot-follow-up-2026-09.md) tracks Node 24 type policy and post-modernization updates.

Current source builds require Node.js `>=24.24.0 <25`; packaged releases carry their own runtime. Existing source hosts on older Node versions must update both shell and service runtimes before using the new source release. Follow the [backup, service verification and rollback procedure](operations/upgrade-and-rollback.md#node-24-runtime-migration); saved configuration, model IDs, credentials and conversations are preserved.

pnpm 12.31.0 ships a native executable. Bootstrap and CI install it through npm with `--allow-scripts=pnpm`; Corepack is no longer used. Workspace build permissions remain explicitly listed in `pnpm-workspace.yaml` under `allowBuilds`. Dependency audits invoke the package-manager executable directly on Linux, macOS and Windows and retain both complete JSON reports under `coverage/audit`.

Current provider choices, route-specific reasoning modes, Claude output budgets and verified source dates are documented in [model compatibility](providers/model-compatibility.md). The [current-model ExecPlan](execplans/current-provider-models-2026-09.md) records the implementation and verification evidence.

Provider/authentication/channel maintenance: [current dependency and harness readiness](operations/provider-channel-readiness.md) records stable versions, auth compatibility, bounded reasoning replay and remaining live checks.

## Managed release lifecycle

- [Release maintenance](operations/release-maintenance.md): signed packaging, private runtime, publication prerequisites and four-platform verification.
- [v0.2.9 maintenance notes](releases/v0.2.9.md) and [verification plan](execplans/maintenance-0.2.9-2026-12-31.md) cover the source candidate and its publication gates.
- [v0.2.8 maintenance notes](releases/v0.2.8.md): current signed tar/runtime/dependency security maintenance, explicit updates and verified four-target public installation.
- [v0.2.7 maintenance notes](releases/v0.2.7.md): earlier signed Node security/SDK/tooling maintenance release, explicit update/rollback guidance and four-target public verification.
- [v0.2.6 maintenance notes](releases/v0.2.6.md): earlier signed dependency/decoder/CI maintenance release, retained context/auth/lifecycle contracts, explicit update/rollback guidance and four-target public verification.
- [v0.2.5 release notes](releases/v0.2.5.md): earlier immutable context release, manual `/compact`, automatic-compaction control, independent permanent-memory extraction and explicit compatibility/rollback limits; public installation passes all four targets.
- [v0.2.4 patch notes](releases/v0.2.4.md): earlier immutable Anthropic reliability/dependency patch, with dated four-target public installation and explicit update guidance. Live Anthropic account testing remains deferred.
- [v0.2.3 patch notes](releases/v0.2.3.md): earlier immutable media-security/maintenance patch with dated four-target public verification. v0.2.4 retains those repairs and adds Anthropic fixes; saved provider settings remain unchanged.
- [v0.2.2 stable notes](releases/v0.2.2.md): earlier immutable model-refresh release, full OpenAI/Anthropic catalogs, fresh setup recommendations, route-specific compatibility and dated four-target public-install evidence.
- [v0.2.1 security patch notes](releases/v0.2.1.md): the earlier immutable security patch, delivered Axios repair, stable-track update guidance, dated four-target verification and live-testing limits.
- [v0.2.0 release notes](releases/v0.2.0.md): the older immutable stable release, lifecycle/reminder fixes and dated verification; its packages retain affected Axios and should be updated to the current stable release.
- [v0.2.0-rc.1 release notes](releases/v0.2.0-rc.1.md): the older signed preview, selected explicitly with `--channel preview`; its immutable assets remain unchanged.
- [Developer testing](operations/developer-testing.md): main/branch/PR/local isolated tests and explicit primary-install switching.
- [Uninstall](operations/uninstall.md): owned application removal, retained state and explicit purge.

Normal installation uses verified releases; source builds require explicit selection. Install-state version 2 and lifecycle JSON version 4 distinguish the installation method. `.github/workflows/release.yml` runs on pull requests and manual dispatch, with protected publication only on explicit dispatch. Existing scheduled/manual smoke workflows and the required live macOS gate retain their trigger semantics.

Native release jobs include a separate signing contract check using ephemeral test keys. Scheduled/manual smoke workflows cover both source installation and packaged artifacts, including live Linux update/rollback/uninstall in lifecycle E2E.

## September 28 Ubuntu regression work

- [Live-test baseline](testing/2026-09-28-ubuntu-live-test-notes.md): dated observations from the destroyed Ubuntu host.
- [Eight-finding resolution matrix](testing/ubuntu-live-test-resolution.md): regression evidence and remaining release gates.
- [Native reminder interfaces](interfaces/scheduler-and-time.md#managed-one-shot-reminders): tools, CLI/API, ownership, persistence and delivery states.
- [Implementation ExecPlan](execplans/ubuntu-live-test-fixes.md): current work and verification status.

Stable v0.2.0 is published from merged preparation PR #69. The [release ExecPlan](execplans/stable-0.2.0-release.md) records exact-revision checks, signing/publication and four-target public-install evidence. Additional fresh-host provider/channel retesting remains unverified; baseline passes do not certify every integration.

Fresh Anthropic setups suggest `claude-opus-5-6`. Alternatives include `claude-sonnet-5-6`, `claude-fable-5-2` and `claude-haiku-5-5`. The catalog also recognizes `claude-mythos-5-2` for approved accounts. See [the conversational catalog](providers/model-compatibility.md) for verified aliases, context limits and dated retirement guidance. Generic setup requires the model ID actually served by its backend.
