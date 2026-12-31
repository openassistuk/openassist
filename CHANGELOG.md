# Changelog

All notable changes to OpenAssist are documented in this file.

The format follows Keep a Changelog conventions. Release preparation and actual publication are recorded separately.

## [Unreleased]

## [0.2.9] - 2026-12-31

- Publish signed stable [v0.2.9](https://github.com/openassistuk/openassist/releases/tag/v0.2.9) from [#118](https://github.com/openassistuk/openassist/pull/118) at `6d5f003`. All four public installation targets passed in [verification-only run 52999397738](https://github.com/openassistuk/openassist/actions/runs/52999397738). Both signatures and the sizes and SHA-256 digests of all sixteen assets were verified independently.

- Fresh OpenAI and Codex setups suggest `gpt-6.2-sol` with `xhigh`. Try `gpt-6.3-astra` for demanding work or `gpt-6.1-terra` for speed. Existing model IDs and saved effort, including omission, are preserved. Fresh Anthropic setups suggest `claude-opus-5-6`. Alternatives include `claude-sonnet-5-6`, `claude-fable-5-2` and `claude-haiku-5-5`. The catalog also recognizes `claude-mythos-5-2` for approved accounts. Setup, status and validation enforce model-specific modes, effort and limits. New retirement notices guide explicit repairs and leave saved IDs intact.

- Update tar to 8.2.3 for archive symlink and Windows path handling. Keep signature verification and validate the full link graph before extraction. Update Axios to 1.23.0 for WhatsApp request handling, ws to 8.23.4 for frame and decompression limits, and semver to 7.8.6 for range parsing. Older signed packages require an explicit update.
- Update Vite to 8.4.6 for development server security and coverage tooling to glob 15.0.20, minimatch 11.0.31 and @isaacs/nonrecursive-glob-match 1.1.14 for filtering and resource limits. Retain the coverage scope, thresholds and all dependency audit checks.
- Refresh Inquirer prompts to 10.0.3, cron-parser to 5.12.1, Discord.js to 14.29.0, grammY to 1.48.1, OpenAI to 7.82.1 and Anthropic to 1.25.0. Preserve setup defaults, masked credentials, configured models, explicit Anthropic API version and tool permissions. Align source bootstrap and CI on pnpm 12.31.0 with TypeScript 7.1.2 and tsx 4.23.18.
- Run Windows Vitest files one at a time to bound competing real SQLite migrations/WAL writes during ordinary and coverage runs. Keep all persistence/restart fixtures, assertions, deadlines, audit gates and coverage scope/thresholds. This source CI follow-up follows signed v0.2.8 publication; its immutable packages and other platforms' file parallelism are unchanged.

## [0.2.8] - 2026-12-14

- Publish signed stable v0.2.8 at 2026-12-14T23:52:11Z from reviewed #108/main/tag d6f46cf with sixteen immutable assets. Exact-main CI/full CodeQL and fresh service/lifecycle checks pass attempt 1, including Windows without a retry. Protected publication 49420364758 passes attempt 2; preserve attempt 1's unassigned Apple Silicon job and skipped signing/publication separately. All four public-install targets pass on their first execution. Both production signatures/all sixteen digests independently verify; only exact v0.2.8 is added to the release environment, preserving reviewers, nine older policies and v0.2.7 tag/assets. All 44 original dependency alerts close through the repaired graph; no alert is dismissed. Optional Inquirer 9/OpenAI 7.73 feature upgrades are deliberately deferred.

- Prepare the 0.2.8 security maintenance candidate on December 12; synchronize root/CLI/daemon versions, source toolchain, release notes and operator migration guidance. During preparation signed v0.2.7 remained public stable. Existing signed assets are immutable; installed operators receive fixes only through an explicit update after protected publication and four-target public verification.
- Upgrade tar from 7.5.23 to 8.1.7 and migrate archive listing, extraction and native packaging to the explicit synchronous APIs. Retain bounded decompression, complete archive/link validation before output creation, traversal/cycle/hardlink rejection and valid internal package links. Add bounded malformed-PAX size/multiline-path regressions. This removes reported parser/extraction memory, framing and containment vulnerabilities without bypassing production signatures or weakening admission.
- Advance bundled/CI Node and the enforced source minimum to 24.24.0 for upstream HTTP/HTTP2/TLS/crypto security repairs. Reject older runtimes before loading application/provider/storage modules and synchronize bootstrap fallback, all workflows and source/service guidance. Source operators must update shell and service Node; signed 0.2.8 packages carry the private runtime. Older packages retain their shipped runtime.
- Repair production/full audits with ws 8.23.2, protobufjs 7.6.6, cross-spawn 7.1.2 and coverage-only glob 14.0.9/minimatch 11.0.12. Retain compatible transitive major lines, CommonJS coverage selection and resolved-version guards; remove only obsolete overrides with no affected copy remaining. No advisory dismissal, warning suppression or coverage reduction is used.
- Update OpenAI SDK to 7.72.0, exact Anthropic SDK to 1.20.0, grammY to 1.48.0, Inquirer prompts to 8.8.2, cron-parser to 5.10.7, Node 24 types to 24.19.5, paired Vitest/coverage-v8 to 5.1.2 and pnpm to 12.29.0. Preserve provider models/settings, explicit credentials/endpoints, Anthropic API version 2023-06-01, disabled SDK logging/tracing, bounded replay and runtime tool/access policy. New vendor API helpers remain unused.
- Replace deprecated pnpm peerDependencyRules with an exact Baileys 6.7.24 audio-decode peer override, retaining the tested @audio/decode 4.2.0 alias, version-specific waveform patch, optional dependency and existing build permissions. Frozen install and deployed codec/media checks must continue to verify this combination.

- Stabilize the Windows lifecycle malformed-source-selector regression without increasing its five-second timeout: replace twenty-eight matrix-body disk flushes with scoped install-state boundary spies, preserve all fourteen rejection/no-fetch/cache-contract combinations, and retain real saved-state/cache checks for both record formats in a separate case. Production durability, coverage/audit gates and immutable v0.2.7 assets are unchanged; document the test split and measured I/O evidence.

## [0.2.7] - 2026-11-20

- Publish signed stable v0.2.7 from maintainer-merged PR #100/main b6ef8a7 with sixteen immutable assets. Exact-main CI/full CodeQL and all platform audits pass. Protected publication 44787107926 attempt 1, native/candidate quality/live lifecycle/signing gates, both independent signatures/all sixteen digests and all four public stable/exact-version installs with data-preserving uninstall pass. Only the exact new tag is authorized; older policies/reviewers and v0.2.6 tag/assets remain unchanged. Existing installations must explicitly update; live account/provider certification remains separate.

- Advance bundled/CI Node and the enforced source minimum to 24.22.3 for upstream HTTP/TLS/parser/memory security fixes. Reject older patch levels before loading application/provider/storage modules; synchronize bootstrap fallback, runtime guards, workflow pins and migration guidance. Existing signed 0.2.6 assets remain unchanged and require an explicit update; source operators must update their shell/service runtime.

- Prepare 0.2.7 with OpenAI SDK 7.56.0, exact Anthropic SDK 1.6.0, Discord.js 14.28.1, Inquirer prompts 8.8.0, Commander 15.1.0, tar 7.5.23 and cron-parser 5.10.5. Preserve Anthropic API version 2023-06-01 for counting/inference and both auth kinds, configured credentials, disabled telemetry/logging, bounded replay and existing tool/channel policy. New vendor helpers remain unused; no schema, model-default or privilege changes.
- Pair Vitest/coverage-v8 at 5.1.0 and pin pnpm 12.21.0 across bootstrap, CI and current development docs; remove unnecessary hosted npm --force warnings and the obsolete Anthropic 0.135.0 age exception. Preserve dependency/coverage gates, security overrides, build permissions and codec patch/alias/peer wiring.
- Retain the November 18 withdrawn picomatch advisory and November 17 unassigned macOS runner failure as historical evidence, separate from fresh candidate checks. During preparation signed v0.2.6 remained public stable until independent protected publication and four-target installer verification; the publication entry above closes those gates and old tags/assets remain immutable.

- Restore the root README's product overview and setup path ahead of release history and context implementation details. Keep concise release/update pointers and link to the existing changelog, release notes and context architecture; contributor guidance now prevents per-change paragraphs from accumulating at the top.

- Update source OpenAI SDK `7.43.0` to `7.47.0` across OpenAI, Codex, Azure Foundry and compatible routes; Discord.js `14.27.0` to `14.28.0`; and Inquirer prompts `8.7.4` to `8.7.5` in PR #94. Bring in prompt startup-input and empty-password cursor fixes while preserving TTY validation, provider auth/request/replay contracts, shared model choices and Discord intents/DM/attachment policy. New upstream agent, automation, WebSocket and invite/permission helpers are not activated. Retain security overrides, build permissions and coverage/audit gates; these changes ship in signed v0.2.7 and do not alter immutable signed v0.2.6 assets.

## [0.2.6] - 2026-11-03

- Publish signed stable `v0.2.6` from maintainer-merged PR #93/main `2d3c498` with sixteen immutable assets. Exact-main CI/full CodeQL and all platform audits pass. Publication `41689000939` completes on attempt 2 after retaining an unassigned Apple Silicon queue cancellation; native/candidate/signing gates, normal protected approval and all four public stable/exact-version installation and data-preserving uninstall targets pass. Independently verify both production signatures, all asset digests and unchanged v0.2.5 identity/assets. Update availability guidance and exact pins only after public verification; existing installations must update explicitly, with saved provider/context/history behavior preserved and live-account testing separate.

- Prepare the `0.2.6` maintenance candidate; align root/CLI/daemon versions and release/operator/contributor notes. During preparation signed `v0.2.5` remained published stable, with exact-main verification, protected signing/publication and four-target public installation separate pending steps. The publication entry above closes those gates. Existing packages require an explicit update; older tags/assets remain immutable.
- Repair failing dependency audits with Undici `6.29.1`, follow-redirects `1.16.2`, Zod `4.6.7`, Azure Identity `4.14.1`/MSAL Node `7.1.2`, Vite `8.3.3`, and coverage-only glob `14.0.2`/minimatch `11.0.1`. Remove affected resolutions for credential disclosure, TLS validation, memory/CPU exhaustion and development-server/editor issues without suppressing advisories or reducing audit/coverage thresholds. Include the seven routine updates proposed in PR #92, keep Vitest/coverage-v8 paired at `5.0.5`, preserve Node 24 and provider/auth/tool contracts, and test coverage source selection under the scoped overrides.
- Make hosted Linux rollback smoke load the fixed signed `0.2.0-rc.1` manifest/signature directly through the existing restricted transport, avoiding the public catalogue HTTP 403 seen October 31. Preserve production-key signature, exact identity, artifact size/digest and old-updater verification; invalid signatures, wrong version/channel and download failures stay fatal. Replace a load-sensitive 500 ms startup assertion with pending-connector state, a finite deadline and unconditional cleanup so failed checks do not strand the runtime/database. Record the separate November 3 macOS runner-capacity failure without masking it as a product fix.
- Bound source-staging unit-test I/O with a small runtime fixture at the existing mocked process boundary, asserting the actual executable source and private-runtime destination. This repairs the October 26 five-second unit-test timeout without increasing its deadline; native hosted lifecycle smoke retains real binary copying and activation.
- Replace Baileys' deprecated optional audio-decode package with pinned `@audio/decode@4.2.0` through its existing import name, with an exact-version pnpm patch for raw channel arrays and a scoped peer compatibility rule. Preserve waveform bytes across buffer/file/stream inputs and malformed-audio degradation; exercise lazy MP3/FLAC/Opus/Vorbis WASM assets in source and portable production graphs. Keep the decoder optional, existing attachment/access bounds, build permissions and channel capabilities; no audio-upload feature or new host tool is enabled.

## [0.2.5] - 2026-10-18

- Publish signed stable `v0.2.5` from reviewed PR #89/main `190727f` with sixteen immutable assets. Exact-main CI/full CodeQL and zero audits pass; retain the initial Windows startup timing-assertion timeout separately from the unchanged-code full CI retry. Publication run `39160662895` passes on attempt 1, including native/candidate/signing gates, protected publication and all four public stable/exact-version installation and data-preserving uninstall targets. Both production signatures and all asset digests independently verify; older tags/assets, reviewer protection and live-testing limits remain unchanged. Update availability guidance for the shipped context engine and manual/automatic controls; existing installations must update explicitly.

- Add manual chat `/compact` and default-on `runtime.context.autoCompact` control in config/setup wizard. Explicit compaction uses the configured provider for one bounded older-history chunk without host tools, automatic background continuation or permanent-memory changes; busy chats ask the sender to wait. Auto-off stops foreground, overflow-repair and queued/restarted maintenance summaries, including late adoption after a toggle, while enforcing all byte/token bounds and preserving prior checkpoints/raw audits. Surface mode in help/capabilities, `/status`, `/memory`, health and doctor; add command/idempotency/scope, disabled-path, failure/cancellation/concurrency, reopen/hydration and wizard/config regressions.

- Prepare `0.2.5` for the model-aware context engine and bounded recovery fixes below. Align root/CLI/daemon versions, release notes, README/AGENTS, provider/config/channel/lifecycle/security guidance and release-doc regression checks. At preparation, published stable was `v0.2.4`; exact-main verification, protected signing/publication and four-target public installation were still separate pending steps. The publication entry above closes those gates. Offline/hosted checks do not certify live provider or replacement-host behavior.

- 2026-10-18: Fix a stored 120 KB tool result stranding context recovery under a valid 64 KiB payload cap. Separate finite raw-source hydration and digest-verification allowance from the smaller prepared-payload cap, consistently across chat, compaction and maintenance. Preserve original rows/digests and current input; maintenance checks both tokens and bytes and fails explicitly when incomplete history cannot advance. Add recovery/reopen, stale-digest, mandatory-input and raw-bound regressions without changing schema, durability, test deadlines or privileges.

- 2026-10-18: Fix bounded history reloads restoring orphan tool frames and blocking compaction of long chats. Share runtime reconciliation across hydrated admission, maintenance and summary-source selection; preserve valid call/result occurrences, complete current input and original rows in contiguous checkpoint digests. Add row/byte-bound foreground/maintenance regressions and repeated-ID controls. Excluded frames never prove action completion, trigger retries or grant privileges; no schema, durability or test-deadline changes.

- 2026-10-17: Fix three context-recovery findings: fit aggregate completed-turn summary sources using explicit historical excerpts with raw references/digests, recover older image backlogs before unsafe full-payload allocation, and cap summary generation/validation at exact catalog output maxima plus applicable Anthropic output settings. Keep current input complete, enforce strictly shrinking bounded checkpoint progress and final token/byte admission, preserve thinking budgets, and retain original audit rows. Historical excerpts can omit facts, remain untrusted and never grant approval or replay actions; irreducible framing and impossible thinking/output combinations fail with repair guidance. Add regression/control cases without new privileges or schema changes.

- 2026-10-16: Fix four context-review findings: summarize bounded excerpts of large completed tool results while retaining raw audit rows/digests; exclude omitted image binaries from text-only preparation guards; reject late shutdown/deadline/caller cancellation before checkpoint adoption; and initialize permanent-memory extraction independently of context/legacy summary progress. Saved extraction cursors remain intact; missing cursors may conservatively re-examine retained legacy history through bounded idempotent writes. Add foreground/maintenance, capability, late-cancellation and cursor regressions without new privileges or storage-schema changes.

- 2026-10-16: Fix CodeQL alert #43 in context-summary parsing: remove the polynomial closing-fence whitespace regex and enforce a 128 KiB raw UTF-8 bound before JSON parsing. Preserve supported plain/fenced forms within bounds, redaction and checkpoint failure semantics. Add whitespace/near-fence, Unicode-byte and no-adoption regressions to prevent provider-controlled text from blocking the event loop; existing published assets remain unchanged.

- 2026-10-16: Add model-aware context admission across all five provider routes, every tool continuation and sidecar. Retain coherent history beyond eight messages, account for prepared vendor payloads, expose dated limits/cost caps and preserve output/thinking controls. Add transactional checkpoints, bounded durable maintenance, explicit tool-output excerpts and one persisted overflow repair; failed/cancelled summaries preserve history and never repeat host actions. Add wizard/status/doctor controls, rollback guidance and continuity/failure tests. Permanent-memory extraction runs separately after replies. Published `v0.2.4` assets and live-provider certification are unchanged.

## [0.2.4] - 2026-10-16

- Publish signed stable `v0.2.4` from PR #86/main `78b3e40` with sixteen immutable assets. Exact-main CI/full CodeQL, native candidate quality/zero audits, protected signing, independent production signatures/digests and all four public stable/exact-version installation/uninstall targets pass in run 38921925528, attempt 2. Retain the initial cancelled Apple Silicon setup stall separately; no production signing/publication occurred before retry and no public asset was replaced. Existing installations must explicitly update for Anthropic tool/replay/Haiku fixes; saved settings and deferred live testing remain unchanged.

- Prepare stable `0.2.4`: align root/CLI/daemon versions and collect the Anthropic SDK/tool replay/Haiku controls and routine dependency updates below. Add candidate notes with post-publication stable/exact-version update commands, explicit SDK environment-isolation and replay rollback guidance. Public stable remains immutable `v0.2.3` until exact-main verification, authorized tagging, protected signing and four-target public installation pass; live Anthropic API-credit testing remains deferred.

- 2026-10-16: Fix Anthropic continuation after tool-round limits and interrupted multi-tool execution. Synthetic replies no longer inherit native tool-turn metadata; incomplete or duplicate replay falls back to reconciled completed history, preserving limit text and matching tool results without re-executing unfinished work. SDK/runtime regressions cover database restart and both signed-thinking/tool-only replay; no schema, privilege or published-asset change is required.
- 2026-10-16: Tighten the official Anthropic SDK integration on source builds with SDK `0.135.0` and verified Haiku 5.5 catalog/setup controls. Preserve API-safe deterministic tool names, complete multi-tool turns with or without thinking, grouped results and bounded provider/model-scoped replay through restart. Isolate configured endpoint/credentials/workspace from SDK environment overrides and disable SDK debug logging/automatic tracing to keep request content inside OpenAssist's logging boundary. Preserve existing access, manual-budget and tool-audit controls; live/account testing is deferred by the operator. These changes are not included in immutable published `v0.2.3` assets.
- 2026-10-16: Record merged Dependabot PR #84's source updates to OpenAI SDK `7.31.0`, Anthropic SDK `0.132.1` (subsequently advanced above), cron-parser `5.10.2` and Inquirer prompts `8.7.3`. Frozen installation, exact-main CI/full CodeQL and zero production/full audits pass. Published `v0.2.3` remains unchanged. Reconcile PR #83's actual merge/check evidence and refresh only the GitHub release description from its already reviewed published notes, retaining the tag and all sixteen asset identities/digests.

## [0.2.3] - 2026-10-10

- Publish signed stable `v0.2.3` from PR #82's main `cc29135` with all sixteen immutable assets. Exact-main CI/full CodeQL, native packages, Linux candidate quality/lifecycle checks, zero dependency audits, signing contracts and protected production signing pass. Independently verify both production signatures and signed asset digests; verify stable/exact-version public installation, update planning and data-preserving uninstall on all four Linux/macOS targets in run 38076780488. Update availability and exact-version guidance so installed operators can explicitly receive the Sharp/librsvg and music-metadata repairs; older assets remain unchanged, and live provider/channel sessions remain unverified.

- Prepare stable `0.2.3`: align root/CLI/daemon versions and collect the merged WhatsApp media-security repairs, workflow-lint fixes and routine SDK/logging/test-tool updates below. Add reviewed release notes with explicit stable/exact-version update guidance, retaining `v0.2.2` public availability during preparation until exact-main CI/full CodeQL, native candidate checks, protected signing and four-target public installation pass. Keep existing signed assets, saved settings and operator state unchanged during preparation; separate live provider/channel checks remain unverified.

- 2026-10-10: Repair scheduled CI audits by resolving WhatsApp/Baileys media dependencies to Sharp `0.35.5` and music-metadata `11.16.0`. Remove the affected versions behind one high SVG-decoder memory-safety report (GHSA-wq5f-xc86-pv6w) and five moderate metadata-parser reports. Add all-version security floors, native librsvg checks, normal thumbnail/audio compatibility and bounded malformed APEv2 regressions; preserve existing build permissions and audit/coverage gates. This repairs source builds without asserting an observed OpenAssist exploit; immutable published `v0.2.2` assets are unchanged.

- 2026-10-06: Refresh seven routine dependencies after the CI audit repair: OpenAI SDK `7.27.0`, Anthropic SDK `0.131.0`, paired Vitest/coverage-v8 `5.0.3`, Luxon types `3.7.6`, Node types `24.19.1` and Pino `10.4.0`. Retain Node 24 support, source-map-js `1.2.2` and existing security overrides. Validate provider/auth/replay contracts, real JSON logger output and configured credential redaction with unchanged coverage/audit gates; additional vendor SDK capabilities remain outside OpenAssist's advertised model/tool surfaces. Published `v0.2.2` assets are unchanged.

- 2026-10-06: Restore scheduled Linux/macOS/Windows full dependency audits by resolving development-only `source-map-js` to `1.2.2` through a scoped affected-version override. Address high-severity indexed source-map event-loop denial-of-service advisory GHSA-68fv-2mgg-jv7q on Vite/PostCSS and coverage-v8/magicast paths; add a lockfile regression floor and synchronize contributor/security/testing guidance. Preserve production dependencies, published packages and audit/coverage gates.

- 2026-10-05: Preserve native/Docker workflow-lint options such as `-ignore 'SC.*'` by excluding option operands from workflow matching and retaining default targets for options-only invocations. Cover literal forwarding, repeated/inline options, missing values and unchanged action-version enforcement in executable wrapper regressions.

- 2026-10-04: Restore scheduled Linux/macOS/Windows CI audits by removing the unused actionlint CLI fast-glob/micromatch/braces development dependency path affected by unpatched high-severity stack-exhaustion advisory GHSA-vfj7-8cjw-p6xm. Keep the bundled WASM syntax linter, runner-label checks, production dependencies and audit/coverage gates intact. Workflow lint now rejects unmatched targets, checks action-version policy on actual glob-selected files and accepts multiple targets without Docker fallback. Correct the documented Vitest coverage scope and reject extra scope claims in docs-truth validation; published packages remain unchanged.

## [0.2.2] - 2026-10-01

- Publish signed stable `v0.2.2` from reviewed main `2f8b2dc` with all 16 assets, successful exact-main CI/full CodeQL, native candidate quality/audits and protected signing. Independently verify production signatures and signed asset digests. Verify stable-channel/exact-version public installation and data-preserving uninstall on Linux/macOS x64/arm64 in verification-only run 36878438133 after the initial Apple Silicon download timeout; retain the failed run and unchanged assets. Update availability and explicit pin/update guidance while preserving saved provider settings and disclosing unverified live provider/channel sessions.

- Prepare stable `0.2.2`: align root/CLI/daemon versions, collect the model refresh and exact-commit publication safeguards below, and add release notes with explicit stable/exact-version update guidance. Preparation remains separate from reviewed-main CI/CodeQL, protected signing and four-platform public-install verification; public stable availability remained at `v0.2.1` during preparation until those gates passed. Saved model IDs and settings require explicit operator changes; live provider/channel and fresh-host testing remain unverified.

- 2026-10-01: Audit the full OpenAI/Anthropic conversational catalogs: add missing GPT-5.5/Pro, GPT-5.4 Nano/Pro, Responses-only Pro variants, GPT-5.6 alias and verified API pins, restricted Daybreak transport, Claude Fable/Mythos 5, Opus 4.7/4.8 and Mythos Preview. Correct legacy minimal effort, sampling, Opus 4.5 effort/budget and output limits. Surface route-specific deprecation dates and block retired requests/readiness without rewriting saved settings; do not apply OpenAI API retirement dates to Azure deployments. Synchronize catalog/docs and transport, onboarding and lifecycle regressions.

- 2026-10-01: Recommend GPT-6.1 Sol with xhigh for fresh OpenAI/Codex setup and Opus 5.5 for Anthropic, retaining saved IDs and tuning. Add exact GPT-6.1 Sol route controls (including Azure's separate none support) and Sonnet 5.5 adaptive/prefix-bound thinking replay. Keep Azure deployment/auth boundaries and generic backend model IDs explicit; GPT-6.1 Sol tools use Responses. Synchronize setup, status, migration warnings, docs/examples and transport/onboarding regression tests. Xhigh may increase reasoning-token cost and latency; no access, context or tool-loop limits change.

- Make the simulated quickstart wildcard-address health-URL test independent of host port availability while preserving real occupied-port validation and recovery coverage. Require successful CI on Linux/macOS/Windows and full main-branch CodeQL analysis for the exact release-tag commit before production signing/publication; recheck after protected approval and reject missing, pending, failed or skipped evidence without accepting an older green run. PR artifact builds and existing-publication verification retain their separate behavior; published assets remain unchanged.

## [0.2.1] - 2026-09-30

- Publish the signed stable security patch from reviewed main `a30ebc1` with all 16 assets. Pass native builds, unchanged quality/coverage/audit gates, production signing and stable-channel/exact-version public installation plus data-preserving uninstall on Linux/macOS x64/arm64. Independently verify both production signatures and asset digests; confirm Axios `1.20.0` in the downloaded Linux package. Existing `0.2.0`/rc.1 installations must explicitly update to receive the repair; exact pins do not advance automatically. Additional fresh-host provider/channel and second-account testing remain unverified.

- 2026-09-30: Repair the post-release production/full dependency-audit failure by raising the scoped WhatsApp/Baileys Axios resolution to `1.20.0`, covering five high and two moderate advisories affecting denial of service, polluted option handling and network controls. Strengthen resolved-version regressions without weakening audit/coverage gates. Correct stable migration guidance and reconcile actual PR #67/#68/#70 merges and later audit/scanner evidence. Published `v0.2.0` and `v0.2.0-rc.1` packages retain affected Axios `1.18.0`; the source repair requires a subsequent signed release for packaged delivery.

- Remove Windows Node DEP0190 warnings from source update prerequisite checks and captured/streaming pnpm commands by resolving known native/shim entrypoints and launching without a shell. Reject unsupported first shims and missing selected-PATH pnpm with explicit resolution failures, preventing a second lookup from running a later executable; readiness reports the prerequisite as unavailable. Preserve literal arguments, supplied PATH and truthful missing-tool guidance; Linux/macOS operator support and access boundaries are unchanged.
- Align root/CLI/daemon versions at `0.2.1` and add reviewed patch installation/update notes. Protected publication, production signatures and public-install checks remain separate gates; preparation does not claim published availability or fresh live provider/channel certification. The upstream optional `audio-decode` deprecation remains visible pending a validated decoder migration.

## [0.2.0] - 2026-09-30

- Publish the signed stable release from reviewed main `10c1c20` with all 16 assets, private Node runtimes and unchanged mandatory signature controls. Verify both production signatures independently and pass public stable-channel/exact-version installation plus data-preserving uninstall on Linux/macOS x64/arm64. Make stable the primary operator install path and retain explicit preview/source migration. Additional replacement-host provider/channel and second-account live testing remain unverified; no broader live certification is claimed.

- 2026-09-30: Prepare the first stable packaged release after merged PRs #67 and #68: align root/CLI/daemon versions at `0.2.0`, collect the development history below, and add reviewed stable installation, migration, security and testing notes at `docs/releases/v0.2.0.md`. The signed preview remains unchanged. Fresh-host candidate retesting, protected publication and post-publication public-install checks remain outstanding; this version bump does not claim that stable assets are published.

- 2026-09-30: Address CodeQL #42's misclassification of account-link test directory labels as password inputs to the runtime instance fingerprint. Constrain Node/Vitest fixture factories to fixed non-secret prefixes, document path-only instance identity, and add Windows/Unix fingerprint and credential-content independence checks. Preserve the existing SHA-256 path fingerprints, daemon health identity checks and authentication boundaries; verify with full branch CodeQL analysis without suppressing or dismissing the alert.

- 2026-09-30: Repair scheduled CI #391 dependency-audit failures with scoped Undici `6.28.1` and brace-expansion `5.0.12` resolutions. Address high-severity WebSocket-handshake and brace-recursion denial-of-service advisories on provider/Discord and coverage-tool dependency paths, plus the related moderate brace-rewriting advisory; strengthen lockfile regression floors and synchronize security/testing guidance. Preserve audit and coverage gates. The published `v0.2.0-rc.1` preview remains unchanged; fixes apply to subsequent builds.

- Follow-up artifact evidence: support macOS Bash 3 empty argument arrays in the piped handoff, and resolve the packaged release trust anchor above nested pnpm deployment workspace markers. Signature checks remain mandatory; no trust-anchor fallback or bypass is introduced.

- 2026-09-28 Ubuntu regression candidate: fix the piped installer stdin handoff, seeded first-time onboarding selection and private-runtime packaged setup without Git/npm/pnpm. Setup verifies build and instance before completing activation; recovery dry runs report pending verification. Timezone confirmation refreshes clock health, and systemd/launchd PATH includes the managed command and selected Node directories.
- Correct recurring `skip` scheduling so timely slots execute within max(1 second, twice the scheduler tick), while missed slots advance without dispatch. Keep bounded backfill and catch-up-once behavior across restart and DST.
- Add native one-shot text and tool-free prompt reminders through scheduler.create/list/cancel, CLI and daemon APIs. Persist original request deadlines, atomic deduplication, bounded execution/delivery state, prompt results and receipts. Restrict chat mutations/listing to approved full-root actors in the same chat and reauthorize execution/delivery. Explicit rejection may retry; ambiguous delivery never automatically resends. Cancellation cannot retract a send already in flight, but prevents remaining parts. No scheduled shell path or credential-reading fallback is introduced.
- Preserve additive SQLite compatibility with rc.1 and block managed rollback to builds without one-shot support while relevant work is active. Keep the 12-round default and surface bounded completed task mutation receipts at cutoff. Expand PTY, lifecycle, scheduling and packaged upgrade regressions. Stable v0.2.0 preparation/publication remains gated on a separate PR and fresh live candidate tests.

- Publish the signed `v0.2.0-rc.1` preview on 2026-09-27 and verify public channel/exact-version installation plus data-preserving uninstall on Linux/macOS x64/arm64. Put the working preview command first in README, quickstart and platform guides; keep source development explicit and state that stable publication is still pending.

- Add release-workflow verification of already published artifacts without rebuilding, signing or uploading them. Public-install failures now identify the stage and report bounded unauthenticated endpoint diagnostics; signature verification remains mandatory.

- Clarify README installation with an executable source path while the first signed release is pending, separate preview/stable commands, packaged prerequisites, setup and health checks, existing-install migration and application/data locations. Release signing is a maintainer responsibility, not an operator prerequisite.

- Prepare `v0.2.0-rc.1`: align root/CLI/daemon versions, pin the production RSA-4096 public key, add reviewed preview release notes and use per-tag notes in the publication workflow. Source CLI/daemon version output follows the workspace version when no immutable build metadata exists. Protected signing-secret configuration, publication approval and public-installer validation remain separate rollout steps; no private key is committed.

- Fix four lifecycle review findings: isolated daemons load dedicated env-file credentials without sharing them with builds; startup identity comes from the running application even before update commit; packaged bootstrap installs owned shell PATH blocks that uninstall removes only when unchanged; archive verification resolves link chains and rejects traversal, cycles and excessive indirection before extraction. Add regression and deployed-artifact coverage without changing release-signature requirements.

- Replace saved-selector update requests with bounded public release/ref catalogues and local selection. Preserve stable/preview/exact-release and branch/PR/tag/commit workflows, with explicit unavailable results for missing or over-limit catalogues. Notices remain advisory; signed preparation is unchanged. Restrict installed-client download routes, credentials, ports and every redirect, including approved GitHub artifact CDNs. This redesign supersedes the earlier reviewed file-to-network dismissal.

- Keep server-provided versions/commits out of persistent notification caches. Cache only local freshness/availability and explicit-target status; explicit update checks still show fresh target details. Ignore old unversioned caches without changing the installation record or operator state.

- Validate saved source update refs before network lookup or source preparation, rejecting malformed selectors without sending them to GitHub or running Git. Add request-boundary regressions and remove an ineffective CodeQL suppression; intentional public version/ref lookups are reviewed explicitly rather than described as a fixed vulnerability.

- 2026-09-27: Introduce signed packaged releases with private Node, staged update/upgrade, retained application rollback, durable recovery and version-aware health/state. Retain explicit main/branch/PR source installs and add foreground isolated developer instances. Add ownership-checked uninstall with data preservation by default, explicit purge and cached opt-out update notices. Release keys/publication remain maintainer rollout prerequisites; signature failures never bypass verification or silently select source. Synchronize lifecycle/configuration/security/test guidance and add four-target artifact validation.
- 2026-09-27: Preserve Linux service hardening while explicitly permitting the configured config/data/logs/skills directories, including paths with spaces. Keep unstarted candidates visibly unverified until expected-build health is confirmed. Add real-artifact signing checks with disposable keys, WAL-preservation and isolated-local-build integration tests, and release coverage in the supplemental smoke workflows.

This section records the development milestones since 0.1.0, including intermediate report-version and coverage transitions. The current operator defaults and controls are defined in the [configuration reference](docs/configuration/config-reference.md) and [model compatibility guide](docs/providers/model-compatibility.md); historical transitions below are not migration commands.

- Reconcile operator and contributor documentation with the merged model/auth refresh: correct route-specific reasoning choices, put execution mode, Claude output limits and workspace selection in primary references, and record merged verification separately from pending live certification. No runtime or operator-state changes.

- Preserve bounded, provider/model-scoped opaque Responses reasoning and message phases across tool turns/restarts for OpenAI, Codex and Azure, without duplicate tool calls or new tool privileges. Reuse concurrently refreshed OAuth credentials after delayed 401 responses.
- Support Anthropic multi-workspace keys through optional workspaceId in config/quickstart/wizard; select explicit API-key versus bearer auth without ambient credential mixing. Retain current stable channel SDKs, switch Discord readiness to clientReady, and update Vitest/coverage-v8 to 5.0.2.

- Refresh GPT-6 Sol/Luna/Astra across OpenAI, Codex and Azure OpenAI, with route-specific effort choices and explicit API/Azure Standard/Pro mode (Pro can increase cost). Fresh setup recommends GPT-6 Sol; saved models and deployment names remain unchanged.
- Add Claude Opus 5.5, Fable 5.1 and invitation-only Mythos 5.1 with mandatory adaptive thinking, correct default efforts, configurable output limits and internal streaming. Preserve signed thinking/tool results durably; opt into Anthropic binding controls to drop stale thinking after bounded-history or policy changes without exposing raw thinking or granting tools.


- Share exact model capabilities across setup, config validation, request mapping, and status; add model-filtered none/max reasoning and Anthropic adaptive thinking/effort. Preserve saved IDs and manual budgets on compatible models; block retired Codex selections with explicit repair guidance. Azure deployment names never imply tuning support. Keep token refresh, thinking replay, bounded tool execution, image gating, and operator state intact.


### Modernization

- Reject invalid setup bind addresses before attempting a network probe, avoiding hostname-resolution delays on macOS and misleading port errors. Keep Dependabot Node type updates on the supported 24.x series.

- Preserve manual thinking for saved `claude-opus-4-5` aliases. Quickstart now detects incompatible Anthropic thinking settings after a model change and offers an explicit reset or another model, avoiding an unrecoverable validation loop.

- Sanitize OpenAI/Anthropic OAuth exchange failures and validate token response fields so upstream echoed credentials cannot leak into operator errors. Add login/PKCE and config rejection regression coverage.
- Install native pnpm 12 through npm with a scoped script permission in bootstrap and CI; audit invocation supports native binaries on every quality-matrix platform.

- Modernize pnpm, TypeScript, Vitest, Zod, provider/channel SDKs, logging and CLI dependencies. Preserve nested config defaults with Zod prefaults. Retain strict supply-chain checks by resolving Baileys libsignal from its maintainer's registry release with a scoped override; verify encryption and persisted-session reload. Both dependency audits now run in the quality gate, retain reports, and fail on high/critical findings or registry errors.

- Require Node >=24.21.0 <25 for CLI, daemon, installers and CI. Early launchers reject unsupported runtimes before opening operator state. Existing Node 22 installs must back up state and update the service Node executable before upgrading; rollback guidance preserves the previous checkout and service definition.

### Added

- Azure Foundry provider route:
  - added a first-class `azure-foundry` provider route that targets Azure resource-style `/openai/v1/` endpoints
  - the route is Responses-only in this release
  - the route supports API-key auth and Microsoft Entra host credentials
  - runtime, auth-status, and tool-loop flows now treat Azure Foundry as a normal built-in provider route

- Azure Foundry setup, validation, and docs:
  - quickstart and setup wizard now guide Azure Foundry operators through resource name, endpoint flavor, deployment name, auth mode, optional underlying model hints, optional service-principal env capture, and Azure-specific validation warnings
  - added `packages/providers-azure-foundry`, Azure adapter tests, setup/runtime regression coverage, and the new `docs/providers/azure-foundry.md` guide
  - provider matrices, config docs, troubleshooting docs, migration notes, and contributor docs-sync surfaces now include Azure Foundry

- Rolling context compaction plus durable actor memory:
  - long chats now compact older transcript into a restart-safe rolling session summary stored in SQLite instead of writing `[state_snapshot_written]` markers into normal message history
  - OpenAssist now stores conservative actor-scoped permanent memory for stable preferences, durable facts, and ongoing goals using the `<channelId>:<senderId>` boundary
  - new operator-visible inspection surfaces:
    - in-chat `/memory`
    - daemon `GET /v1/memory/status`
    - CLI `openassist memory status [--session <id>] [--sender-id <id>] [--json]`
  - new `full-root`-only memory tools:
    - `memory.save`
    - `memory.search`
  - permanent actor memory is enabled by default through `runtime.memory.enabled = true`; setting it to `false` disables permanent-memory extraction, recall, inspection output, and `memory.*` tools while leaving rolling session summaries active

- Outbound channel delivery for generated files plus bounded operator notifications:
  - runtime-owned `channel.send` can now return staged files back through the active Telegram, Discord, or WhatsApp chat instead of only describing a local filesystem path
  - targeted notify delivery now stays bounded to `channels[*].settings.operatorUserIds`, and Discord additionally requires the same recipient in `allowedDmUserIds`
  - outbound delivery reuses the bounded runtime attachment limits, stages files under `runtime.paths.dataDir`, retries through the durable recovery queue, and cleans up staged files after success or terminal retry failure
  - `/status`, `/capabilities`, `GET /v1/tools/status`, and `openassist tools status` now surface outbound file-reply availability, targeted notify availability, and the delivery notes that explain any blocked path

- Advanced branch/PR install tracks for developer testing:
  - `install.sh`, `scripts/install/bootstrap.sh`, and `openassist upgrade` now accept `--pr <number>` alongside the existing `--ref <git-ref>`
  - `install.sh` now fetches the matching branch or PR bootstrap script so installer changes can be tested end to end before merge
  - branch installs remain first-class tracked-branch installs
  - PR installs record `refs/pull/<n>/head` and later `openassist upgrade` now requires an explicit `--pr <n>` or `--ref <target>` instead of silently falling back to `main`
  - lifecycle reporting now labels branch and PR update tracks clearly in bootstrap summaries, `openassist doctor`, and `openassist upgrade --dry-run`

- Separate Codex provider route:
  - added a fourth first-class provider type, `codex`, alongside `openai`, `anthropic`, and `openai-compatible`
  - `openai` now stays the public OpenAI API-key route in operator-facing setup and docs
  - `codex` now stays the public OpenAI account-login route in operator-facing setup and docs
  - quickstart and wizard now present all four provider routes directly instead of treating OpenAI account login as part of the normal `openai` route
  - `openassist auth start|complete|status|disconnect` now supports the separate Codex route cleanly
  - Codex linked-account state is restart-safe and refresh-capable without colliding with OpenAI API-key auth on the same provider instance

- Lifecycle hub and home-state operator layout:
  - bare `openassist setup` is now the primary interactive lifecycle hub for first-time setup, repair, service actions, update planning, and file-location/status review
  - fresh installs now default to home-state operator paths instead of repo-local writable state:
    - `~/.config/openassist/openassist.toml`
    - `~/.config/openassist/config.d`
    - `~/.config/openassist/openassistd.env`
    - `~/.config/openassist/install-state.json`
    - `~/.local/share/openassist/data`
    - `~/.local/share/openassist/logs`
    - `~/.local/share/openassist/skills`
    - `~/.local/share/openassist/data/helper-tools`
  - recognized older repo-local installs (`openassist.toml`, `config.d`, and `.openassist` inside the install directory) now migrate automatically into the canonical home-state layout when the target home paths are empty or compatible, with timestamped backups under `~/.local/share/openassist/migration-backups/`
  - lifecycle reporting is now `version: 2` in `openassist doctor --json`, preserving grouped sections while adding per-item `stage` metadata for shared rendering

- Provider-native reasoning controls:
  - `openassist setup quickstart` exposes `Default` plus catalog-filtered `reasoningEffort` choices for OpenAI and Codex, including `none` and `max` only where the route/model supports them
  - `openassist setup wizard` exposes provider-specific effort/mode controls, Anthropic adaptive thinking and compatible manual budgets; clearing a manual budget preserves the selected model's thinking semantics
  - built-in OpenAI adapters now send reasoning effort only on supported Responses API model families
  - built-in Codex adapters now send reasoning effort only on supported Codex Responses-model families
  - built-in Anthropic adapters now send thinking budgets only on supported thinking-capable Claude families
  - Anthropic tool turns now preserve provider replay metadata so thinking-enabled follow-up calls can reconstruct provider-native content blocks without leaking internal reasoning to channels
  - quickstart summaries, wizard summaries, and `openassist doctor` now surface the active primary provider route, model, and reasoning/thinking state

- General-purpose assistant identity and controlled growth:
  - `/start` and `/help` are now runtime-owned OpenAssist welcome surfaces that present OpenAssist as the broader assistant for the machine, not only a repo-maintenance bot
  - `/capabilities` now reports a live capability-domain inventory derived from the active access level, provider, channel, tools, scheduler state, and install context
  - `/grow` now reports the `extensions-first` growth policy, managed skill/helper counts, safe next actions, and update-safety guidance
  - runtime awareness snapshot version `3` now includes capability domains, managed growth state, active channel identity, and a broader machine-assistant grounding pack on every provider turn
  - new host-side growth surfaces:
    - `openassist skills list [--json]`
    - `openassist skills install --path <dir>`
    - `openassist growth status [--json]`
    - `openassist growth helper add --name <id> --root <path> --installer <kind> --summary <text>`
  - new daemon growth endpoints:
    - `GET /v1/skills`
    - `POST /v1/skills/install`
    - `GET /v1/growth/status`
    - `POST /v1/growth/helpers`
  - durable `managed_capabilities` storage now tracks managed skills and helper tools so runtime, CLI, doctor, and upgrade surfaces can distinguish update-safe growth assets from dirty repo edits

- Shared lifecycle readiness reporting:
  - new CLI lifecycle report builder now drives bootstrap summaries, quickstart summaries, wizard recovery wording, `openassist doctor`, and `openassist upgrade --dry-run`
  - `openassist doctor --json` now exposes the same grouped readiness report shape as the human-readable doctor output for scripting and automation

- Linux systemd filesystem access mode:
  - added `[service].systemdFilesystemAccess = "hardened" | "unrestricted"` with a safe default of `hardened`
  - Linux quickstart and wizard now expose the service mode separately from chat access mode and require an extra confirmation before saving unrestricted service access
  - `openassist service install` now reads the configured Linux service mode and rewrites the systemd unit accordingly
  - `/status`, `/access`, `/capabilities`, `GET /v1/tools/status`, `openassist tools status`, setup summaries, and `openassist doctor` now surface the configured and effective Linux service boundary separately from the `full-root` policy boundary
  - shared lifecycle readiness JSON is now `version: 3` because the report context includes Linux service filesystem access

### Changed

- Dependency security floors:
  - scoped `overrides` in `pnpm-workspace.yaml` pin patched transitive floors, including `lodash@4.18.1`, `picomatch@2.3.2`, and the affected dev-tooling `brace-expansion` range at `5.0.9`
  - the dependency lockfile no longer resolves the newly alerted vulnerable exact versions `lodash@4.17.23` and `picomatch@2.3.1`, it avoids the deprecated `lodash@4.18.0` release, and it also no longer resolves the audited dev-only `brace-expansion@5.0.3` path
  - this remediation stays intentionally narrow and does not broaden into direct dependency version churn

- macOS live launchd required gate:
  - the `launchd` adapter now uses one coherent `launchctl` model built around `print`, `bootstrap`, `enable`, `kickstart`, `bootout`, and `disable` instead of mixing those paths with legacy `load` or `unload`
  - macOS launchd install artifacts now keep the wrapper directory, wrapper script, log directory, and plist owner-only where appropriate while preserving existing env-file security checks
  - added `.github/workflows/macos-live-launchd.yml`, which runs on pull requests to `main` plus manual dispatch and provides the required `launchd-live-smoke (macos-latest)` proof of live service install, health, stop/start recovery, restart, logs, and uninstall on hosted macOS
  - workflow docs and docs-truth coverage now describe that new required macOS gate while keeping `service-smoke.yml` and `lifecycle-e2e-smoke.yml` explicitly supplemental

- macOS operator parity hardening:
  - shared lifecycle, architecture, testing, and contributor docs now treat Linux and macOS as first-class supported operator paths while keeping Linux-only `systemd` behavior explicit
  - docs-truth, bootstrap-contract, setup-summary, and setup-validation regression coverage now pin launchd-aware readiness behavior and prevent drift back to Linux-primary wording

- GitHub landing page and beginner docs expansion:
  - reworked `README.md` into a GitHub-first landing page with shorter setup, provider, channel, config, and docs-navigation sections
  - added dedicated beginner docs for each first-class provider under `docs/providers/`
  - added dedicated beginner docs for each first-class channel under `docs/channels/`
  - added practical and schema-backed config docs under `docs/configuration/`
  - linked quickstart, wizard, troubleshooting, and the sample `openassist.toml` into the new provider, channel, and config guides
  - extended contributor docs-sync rules so the new documentation families remain required update surfaces

- Repo-wide docs/test/CI hardening follow-up:
  - `docs/README.md` now indexes every live non-ExecPlan doc, including the context-engine, config-rollout, and OpenClaw import pages
  - repo-tracked docs now describe GitHub automation using tracked workflow truth, including the separate `CodeQL` workflow and the distinction between normal PR automation versus supplemental manual/scheduled smoke
  - docs-truth enforcement is now broader: it validates all live docs except archived ExecPlans, checks local links plus anchors, verifies docs-index completeness, verifies coverage-threshold wording against `vitest.config.ts` and `package.json`, and verifies workflow wording against `ci.yml`, `codeql.yml`, `service-smoke.yml`, and `lifecycle-e2e-smoke.yml`
  - the lifecycle E2E smoke workflow now checks the current `openassist doctor --json` report `version: 3` instead of the stale `version: 2` expectation that local tests no longer exercised

- CI, docs-truth, and coverage hardening:
  - repo-tracked workflows use `actions/checkout@v7`, `actions/setup-node@v7`, and `actions/upload-artifact@v7` where applicable; workflow lint retains minimum floors of checkout/setup-node v6, upload-artifact v7 and `github/codeql-action/*` v4
  - Node coverage totals now exclude `tests/**`, so the reported Node coverage reflects product code instead of mixed source-plus-test files
  - Vitest coverage now measures additional operator-relevant daemon, config, runtime, provider, and web-tool modules instead of leaving those already-tested files outside the reported scope
  - docs-truth now validates coverage-scope wording against `vitest.config.ts` and `package.json`, and the repo docs explain the targeted coverage model explicitly instead of implying full-repo source coverage

- Outbound channel delivery follow-up hardening:
  - runtime now blocks and audits provider tool calls that were not actually advertised for the active session, which closes the gap where a provider could force hidden delivery tools in `full-root`
  - `channel.send mode="reply"` now enforces the same outbound-file availability boundary surfaced in runtime awareness instead of relying only on schema exposure
  - Discord and WhatsApp outbound sends now turn missing staged attachments into explicit delivery notes, and WhatsApp now spills caption overflow into a follow-up text message instead of risking delivery failure

- Setup wizard operator-access follow-up:
  - adding approved operator IDs in `openassist setup wizard` while the install is still in standard mode now prompts to enable `Full access for approved operators` immediately instead of leaving filesystem tools workspace-only with no normal-flow warning
  - channel edits in wizard now preserve configured approved operator IDs while applying that prompt logic

- Codex quickstart warning, `/status`, and tool-loop follow-up:
  - quickstart and reachable `openassist doctor` now suppress the stale default-Codex pending account-link warning once the linked account is present and chat-ready, while unreachable-daemon validation stays conservative
  - `/status` now renders grouped sections for session, access boundaries, tools/growth, runtime health, and lifecycle guidance so chat diagnostics stay readable without dropping any existing facts
  - the autonomous tool loop now defaults to `12` rounds per inbound turn, can be tuned with `runtime.toolLoop.maxRoundsPerTurn` (`1..24`), surfaces that live budget through runtime awareness plus `GET /v1/tools/status` and `openassist tools status`, and returns a resumable limit-hit message that tells operators completed tool work is already in conversation history

- Bootstrap branch-track follow-up:
  - fixed a shell-conditional regression in `scripts/install/bootstrap.sh` so non-interactive bootstrap works again for scheduled lifecycle smoke and real installs on `main`
  - added bootstrap shell-syntax coverage so invalid bash conditionals are caught before merge

- Lifecycle smoke and bootstrap handoff follow-up:
  - non-interactive bootstrap summaries now print the setup handoff command in normal operator form (`openassist setup --install-dir ...`) instead of shell-escaped subcommand text
  - the supplemental lifecycle E2E smoke workflow now uses static workflow env declarations for its temporary HOME/install paths so local editor/schema validation stays aligned with the actual GitHub Actions runtime behavior

- Setup-hub and Codex account-linking UX follow-up:
  - bare `openassist setup` now uses a simple numbered menu instead of the re-rendering select UI that could duplicate or obscure the root lifecycle choices on some terminals
  - Codex quickstart account-linking now pauses after printing the authorization URL so headless VPS installs can copy it before continuing
  - skipping required Codex account linking during quickstart is now reported as an account-linking recovery step instead of a misleading service failure with daemon log spam
  - `openassist auth start --open-browser` now treats missing local browser launchers (for example `xdg-open` on headless hosts) as a non-fatal fallback and keeps the printed authorization URL usable
  - bare `openassist setup` and other non-growth CLI paths no longer print the Node `node:sqlite` experimental warning before the lifecycle hub appears
  - Codex no longer asks for a custom base URL in quickstart or wizard
  - provider setup labels are now harmonized as `OpenAI (API Key)`, `Codex (OpenAI account login)`, `Anthropic (API Key)`, and `OpenAI-compatible`
  - new Codex login starts now use the supported localhost callback `http://localhost:1455/auth/callback`, which fixes the previous browser-side `unknown_error` path caused by the unsupported daemon callback redirect
  - Codex account completion now accepts pasted localhost callback URLs through both quickstart and `openassist auth complete --callback-url ...`, including wrapped or multiline paste artifacts from remote browsers
  - daemon and CLI auth surfaces now report sanitized account-linking failures with safe upstream detail when available instead of collapsing Codex completion into a generic `status=500`
  - Codex and OpenAI reasoning controls now include `xhigh` alongside `low`, `medium`, and `high`

- Fresh Codex quickstart and auth-readiness fix:
  - a true first-run quickstart that selects Codex now replaces the seeded `openai-main` placeholder instead of saving both providers in the resulting config
  - Codex account completion and refresh now use the real Codex/ChatGPT token auth handle as the chat-ready success path; exchanging into a separate OpenAI API key is now optional auxiliary metadata instead of the definition of success
  - `openassist auth status` stays redacted but now surfaces linked-account presence, active auth kind, expiry when known, chat-readiness, and a redacted detail message for account-login routes
  - quickstart now keeps linked-but-unusable Codex auth in the account-linking recovery path instead of silently saving a provider that will fail on the first chat reply

- Codex account-login realignment and device-code support:
  - Codex now follows the current upstream account-login model instead of treating exchanged OpenAI API keys as mandatory for successful login
  - `openassist auth start --provider <provider-id> --device-code` is now the recommended headless/VPS Codex login path, with browser callback/manual paste kept as a fallback
  - runtime no longer consumes OAuth flow state before Codex callback completion actually succeeds, so transient failures can be retried with the same valid state until expiry
  - quickstart, wizard, README, troubleshooting docs, and `AGENTS.md` now describe Codex login as device-code-first for remote hosts and keep browser/manual completion as the fallback path

- Codex chat request-shape fix:
  - the Codex provider now sends the upstream conversation headers expected by the Codex backend, including `session_id` from the runtime session id and `ChatGPT-Account-ID` when account metadata is available
  - Codex no longer uses the generic OpenAI SDK chat-completions fallback path; it now sends direct Codex responses requests that match the account-login route more closely
  - blank-body Codex upstream `400` failures now surface as sanitized provider request errors with safe request ids when available instead of a useless bare `400 status code (no body)` message
  - docs and troubleshooting now make it explicit that linked Codex auth is stored encrypted in SQLite and refreshed automatically when possible, so a chat-ready auth handle plus a failing request should be diagnosed as a provider request issue rather than a missing-auth issue

- Codex chat instructions-contract fix:
  - the Codex provider now sends a required top-level `instructions` field on `/responses` requests instead of relying only on system-role messages inside the normal `input` array
  - those Codex instructions combine an OpenAssist-vendored Codex baseline with the bounded runtime guidance already prepared for the current turn
  - Codex system-role messages are now lifted into `instructions` and removed from the normal input payload so system intent is not duplicated across both surfaces
  - Codex upstream JSON errors that use `detail` now surface as sanitized provider request failures with safe request ids instead of generic provider/runtime wording

- Codex `/responses` contract completion fix:
  - the Codex provider now sends the remaining upstream-aligned `/responses` fields that the live backend requires, including `tool_choice="auto"`, `parallel_tool_calls=true`, `store=false`, and a prompt-cache key derived from the canonical runtime session id
  - Codex no longer sends generic OpenAI-style request extras such as `temperature`, `max_output_tokens`, or metadata fields that are not part of the current linked-account `/responses` contract
  - docs and troubleshooting now make it explicit that chat-ready Codex auth plus a failing chat request is a provider-request issue, not an auth lifecycle issue, while the auth state itself remains encrypted in SQLite and refreshable automatically when possible

- Codex streaming transport completion fix:
  - the Codex provider now keeps `stream=true` on the upstream `/responses` route and folds the returned event stream back into the normal bounded OpenAssist reply contract before channel delivery
  - provider tests now pin both sides of the live contract: required request fields and SSE response parsing, so future Codex drift is caught before merge

- Provider-route docs and samples now describe four equal public routes consistently:
  - OpenAI (API Key)
  - Codex (OpenAI account login)
  - Anthropic (API Key)
  - OpenAI-compatible
  - root `README.md`, root `AGENTS.md`, lifecycle runbooks, provider-interface docs, migration docs, and the sample `openassist.toml` now all treat Codex as Codex-only in this release instead of generic ChatGPT API auth
  - legacy `openai + oauth` configs remain compatibility-only and new account-login guidance now steers operators to `codex`

- Repo-wide docs and test hardening:
  - root `README.md` and root `AGENTS.md` were tightened again as the public/operator and contributor-discipline truth sources
  - added a central troubleshooting runbook at `docs/operations/common-troubleshooting.md` and linked it from the main lifecycle docs
  - `docs/testing/test-matrix.md` now matches the exact on-disk Node/Vitest suite inventory instead of a stale hand-maintained subset
  - normal verification now includes a docs-truth integration test that checks root-doc links, documented CLI command examples, workflow statements, and test-matrix inventory against the real repo
  - added a supplemental manual/scheduled `Lifecycle E2E Smoke` workflow for stronger bootstrap/home-state/doctor/upgrade dry-run validation on Linux and macOS
  - bare `openassist setup` non-TTY guidance now preserves explicit `--install-dir`, `--config`, and `--env-file` values in its printed fallback commands

- Bootstrap setup-hub handoff and installer hygiene:
  - interactive bootstrap no longer tries to pre-seed config through the stale `pnpm ... start -- init --config ...` path before opening the lifecycle hub
  - non-interactive bootstrap still creates a default config before service install, but now does it through the direct `openassist init --config ...` command path
  - bootstrap and install docs now explain the pinned `pnpm` release and WhatsApp/media build-script note in more operator-friendly language
  - the repo, bootstrap, and workflow pins use native `pnpm@12.5.1`

- Provider defaults use `gpt-6-sol` for fresh OpenAI/Codex setup and `claude-sonnet-5` for Anthropic; earlier unreleased GPT-5.4/Sonnet 4.6 recommendations are superseded. Existing saved IDs remain unchanged.

- Runtime self-knowledge and identity-restoration pass:
  - runtime awareness is now a richer bounded self-knowledge contract with explicit capabilities, curated local doc references, and repo-backed maintenance/install facts
  - provider turns and `/status` now surface local config path, env-file path, install dir, tracked ref, last known good commit when known, protected lifecycle paths, and safe self-maintenance guidance
  - runtime now carries a curated local docs map so the assistant can cite repo docs such as `README.md`, `docs/security/policy-profiles.md`, `docs/interfaces/tool-calling.md`, and `docs/operations/upgrade-and-rollback.md`
  - quickstart once again asks for the main assistant name, persona, and ongoing objectives/preferences before the first real chat
  - successful quickstart now disables the later first-chat identity reminder by default, while wizard and `/profile` remain the advanced edit paths
  - follow-up hardening now keeps full config/env/install filesystem paths in chat reserved for approved operators, splits protected filesystem paths from descriptive protected lifecycle surfaces, and bounds daemon git install-context probing with a timeout plus warning logs

- First-class channel attachment and presentation path:
  - `AttachmentRef` now carries durable media metadata (`kind`, `mimeType`, `name`, `sizeBytes`, `localPath`, optional `captionText`, optional `extractedText`)
  - `NormalizedMessage.attachments` now survives recent-message replay through durable `message_attachments` storage
  - runtime-owned attachment policy now persists inbound files under `runtime.paths.dataDir`, extracts bounded text from supported text-like documents, and emits visible notes for unsupported or oversized attachments
- First-class channel transport behavior:
  - Telegram now ingests photos and supported documents, keeps private chats/groups/forum topics first-class, and sends HTML-formatted replies
  - Discord now supports guild text channels, thread channels, and explicit DM allow-lists via `channels[*].settings.allowedDmUserIds`
  - WhatsApp MD now ingests images and supported documents, keeps private chats/groups first-class, and sends quoted replies when replying in chat
- First-class provider image capability contract:
  - `ProviderCapabilities.supportsImageInputs` now makes image-input support explicit
  - built-in OpenAI, Codex, and Anthropic adapters now map inbound images into provider-native request shapes
  - built-in OpenAI-compatible adapters stay text-only for images

- Actor-aware access-mode controls across setup, chat, CLI, API, and runtime:
  - `runtime.operatorAccessProfile` plus per-channel `channels[*].settings.operatorUserIds`
  - canonical session IDs now use `<channelId>:<conversationKey>` for new writes and operator examples
  - shared chats can resolve access per sender with source reporting (`default`, `channel-operator-default`, `session-override`, `actor-override`)
  - provider-independent `/access`, `/access full`, and `/access standard` commands let approved operators change only their own current chat access
  - `openassist policy-set`, `openassist policy-get`, `openassist tools status`, and `GET /v1/tools/status` now accept sender-aware lookup paths
- Layered runtime-awareness contract on every provider turn:
  - bounded awareness snapshot covers OpenAssist software identity, host summary, runtime/session state, session policy/autonomy state, configured vs callable tools, and native web status
  - normalized awareness snapshot is persisted in `session_bootstrap.systemProfile` and refreshed when session profile or runtime tool configuration changes
  - `/status` and `openassist tools status` now expose the same awareness boundary the model sees
- First-class native web tooling owned by the runtime:
  - new `packages/tools-web` package with `web.search`, `web.fetch`, and `web.run`
  - Brave Search API primary backend via `OPENASSIST_TOOLS_WEB_BRAVE_API_KEY`
  - DuckDuckGo HTML fallback in `tools.web.searchMode="hybrid"`
  - bounded HTTP-only extraction with redirect/byte/result/page limits, citations, and final-URL metadata
- Setup wizard native web onboarding:
  - edit `tools.web.enabled` and `tools.web.searchMode`
  - optional env-file capture for `OPENASSIST_TOOLS_WEB_BRAVE_API_KEY`
  - strict validation blocks `api-only` mode when Brave API credentials are absent
- Public governance baseline for open-source release readiness:
  - `SECURITY.md` (private vulnerability reporting workflow via GitHub Security Advisories)
  - `CONTRIBUTING.md` (PR-only contribution flow, verification gates, and engineering discipline)
  - `CODE_OF_CONDUCT.md` (Contributor Covenant v2.1 with maintainer-led enforcement path)
  - GitHub issue/PR templates under `.github/ISSUE_TEMPLATE/` and `.github/pull_request_template.md`
- Dedicated Linux/macOS quickstart runbook for operator and end-user onboarding: `docs/operations/quickstart-linux-macos.md`.
- README quickstart-first structure with explicit operator and end-user startup paths.
- Additional node integration coverage suite for timezone/setup prompt validation branches: `tests/node/cli-prompt-validation-coverage.test.ts`.
- Runtime hardening for autonomous tool loop: unsolicited provider tool calls are ignored when session autonomy is not enabled.
- Regression test coverage for non-`full-root` unsolicited tool-call behavior.
- Runtime tool schema exposure and status reporting now distinguish configured tool families from currently callable tools, which makes `operator`/`restricted` negative capability explicit for both host tools and native web tools.
- Provider requests now include a bounded runtime-awareness system message instead of the previous small host-profile dump.
- Setup-wizard post-save operational validation flow (`service restart` + daemon health + time status + scheduler status checks, with optional service install prompt).
- Bootstrap PATH profile integration for direct wrapper commands (`openassist`, `openassistd`) in shell startup files.
- Setup quickstart and setup wizard post-save recovery actions for failed service/health checks (`retry`, `skip`, `abort`) instead of hard-stop behavior.
- Bootstrap prerequisite recovery loop with interactive retry/manual-fix choices and platform-specific troubleshooting command output.
- Prompt-level setup validation helpers with re-prompt behavior for invalid numeric/timezone/identifier/bind-address inputs in quickstart and wizard flows.
- Setup timezone prompts now use a guided two-step picker (`country/region -> city`) and enforce DST-aware Country/City IANA timezones.
- In-channel runtime diagnostics path (`/status`) that returns local runtime/time/scheduler/channel profile status without provider dependency.
- Channel-visible operational diagnostic replies when provider/auth/runtime failures occur during inbound chat processing.
- Workspace build-script permissions use `allowBuilds` in `pnpm-workspace.yaml` for `@whiskeysockets/baileys`, `esbuild`, `protobufjs` and `sharp`, avoiding install-time approval prompts during bootstrap.
- Setup UX clarity pass:
  - staged quickstart headings with clearer intent text per phase
  - shorter API-key prompts with explicit env-var display to reduce terminal wrapping/truncation risk
  - explicit provider account-link guidance in quickstart/wizard for Codex and configured Anthropic providers while OpenAI stays the API-key route
  - strict numeric validation for Telegram allowed chat IDs and Discord allowed channel IDs
- Service failure diagnostics in quickstart:
  - automatic service-status and log snippets are printed on failed health checks before prompting retry/skip/abort.
- Assistant profile-memory bootstrap:
  - persistent global assistant memory (`name`, `persona`, `preferences`) for the main/master agent
  - per-session host profile snapshot and first-contact prompt state
  - provider-independent in-chat profile command (`/profile`, `/profile force=true; name=...; persona=...; prefs=...`)
  - optional first-contact prompt on `/start` and `/new` when enabled
- First-boot lock-in guard for global profile memory:
  - global profile updates are blocked by default unless explicit force confirmation is provided in-chat
  - forced updates are tracked with durable lock metadata (`assistant.globalProfileLock`)
- Telegram channel behavior controls:
  - `conversationMode` (`chat` default, optional `chat-thread`)
  - `responseMode` (`inline` default, optional `reply-threaded`)
- Bootstrap git-auth recovery flow:
  - GitHub HTTPS auth failures now offer interactive retry/credential-clear/abort choices instead of immediate hard exit

### Changed

- Runtime positioning and growth guidance:
  - provider grounding and `/status` now describe OpenAssist as the broader machine assistant for the host while staying truthful about live provider/channel/tool boundaries
  - runtime awareness, `/grow`, `openassist doctor`, and `openassist upgrade --dry-run` now surface managed growth state, growth directories, and the distinction between durable extensions and dirty repo mutation
  - direct repo/config/code edits remain available only in `full-root`, but runtime/docs now label that path as advanced or developer work rather than the default durable growth path
- Lifecycle readiness follow-up:
  - `openassist doctor` and the final bootstrap summary no longer report a false port-conflict readiness error after successful setup when the healthy daemon is already listening on the configured port

- Lifecycle hub and out-of-repo state follow-up:
  - interactive bootstrap now enters bare `openassist setup` instead of dropping straight into quickstart
  - bootstrap, quickstart, wizard post-save checks, `openassist doctor`, and `openassist upgrade --dry-run` now share one human-readable `Ready now` / `Needs action` / `Next command` shape
  - the repo checkout is now code-first by default, so normal operator config/runtime state no longer makes the install look dirty during upgrade checks
  - upgrade and doctor now distinguish real repo code changes from legacy repo-local operator state and route recognized legacy installs back through `openassist setup` for migration first

- Channel UX and beginner copy pass:
  - quickstart and wizard no longer describe WhatsApp as experimental on beginner paths
  - quickstart and wizard now describe Telegram, Discord, and WhatsApp as first-class channel choices with clearer guidance for groups, topics, DMs, QR login, and attachment support
  - Discord setup now includes explicit DM allow-list prompts instead of implying DMs are open automatically
  - chat replies, `/status`, and runtime diagnostics now pass through shared channel-aware rendering and chunking so channels receive readable sections instead of dense plain-text walls
- Installer and build-policy alignment for supported media paths:
  - `pnpm-workspace.yaml` now allows the supported WhatsApp/media build-script baseline (`@whiskeysockets/baileys`, `sharp`) alongside existing required build dependencies
  - bootstrap/install docs now explain skipped WhatsApp/media build scripts in supported-path language instead of calling them optional extras

- Beginner-facing access and lifecycle wording pass:
  - quickstart and wizard now present `Standard mode (recommended)` and `Full access for approved operators` instead of forcing raw policy jargon onto new operators
  - quickstart asks `Enable full access for approved operators? [y/N]` after the primary channel is configured and only asks for approved operator IDs on the opt-in path
  - quickstart blocks incomplete full-access setup and offers a clear path back to standard mode instead of failing with schema-style errors
  - `/status` now shows the exact sender ID, canonical session ID, effective access, and access source needed for later operator configuration and troubleshooting
  - bootstrap, doctor, setup summaries, and update output now use plainer operator language and explicitly explain expected `pnpm` notices / optional build-script warnings on normal Telegram and Discord installs
- Lifecycle UX overhaul for install, setup, and update:
  - bootstrap now prints an operator-first lifecycle plan and readiness summary instead of ending with a loose path dump
  - install-state persistence is now normalized across bootstrap, service install, and upgrade so tracked ref, repo metadata, config/env paths, service manager, and last known good commit do not drift
  - `openassist doctor` now reports lifecycle readiness, install-state presence, tracked ref, repo path details, service-manager state, and upgrade readiness in operator language
  - `openassist setup quickstart` now stays focused on first success: one provider, one channel, simple guided timezone confirmation, service health, and a first-reply checklist
  - quickstart now requires a review-before-save step and groups repair guidance by operator task (`provider auth`, `channel auth or routing`, `timezone or time`, `service or health`, `access or operator IDs`)
  - `openassist setup wizard` now presents clearer advanced sections for runtime defaults, providers, channels, scheduling, and advanced tools/security
  - `openassist upgrade --dry-run` and live upgrade now print the resolved target plan before mutation, including update method, restart behavior, and rollback target
  - bootstrap, doctor, quickstart, and upgrade now answer lifecycle questions in one consistent order: what is ready now, what still needs action, and which command to run next
  - lifecycle docs were rewritten around the canonical flow: install -> quickstart -> wizard -> upgrade
  - install and upgrade runbooks now explicitly cover repo-backed checkouts, tracked refs, detached-checkout guidance, first-reply checklists, service-manager behavior, and rerun-bootstrap cases for missing `.git` or missing build output
- CodeQL workflow actions upgraded from `github/codeql-action@v3` to `@v4` to remove deprecation risk while preserving existing required-check job names.
- Dev/test dependency hardening:
  - enforced patched `esbuild` resolution via pnpm override (`esbuild@<=0.24.2 -> 0.25.0`) to close the Vitest/Vite advisory path
  - retained stable Vitest 2 coverage toolchain to preserve existing coverage-gate behavior
- Root documentation flow now prioritizes install -> quickstart -> health checks before deep reference sections.
- Root README command reference was refreshed for first-contact public repo usability.
- Documentation alignment pass:
  - auth-status docs now match current redacted CLI behavior
  - upgrade runbook no longer mentions a non-existent dirty-tree override
  - test-matrix inventory now matches current on-disk test suites
- Security/interface/operations docs synchronized to reflect runtime-side unsolicited tool-call rejection semantics.
- Interface/security/operations docs now describe layered awareness snapshots, native web tool contracts, setup validation for web search mode, and `/status` capability reporting.
- Linux/macOS install and quickstart runbooks now describe automatic PATH profile updates and wizard post-save checks.
- Wizard post-save checks now skip cleanly (with explicit messaging) on unsupported service-manager platforms.
- Ubuntu/Debian bootstrap installs Node 24 via NodeSource instead of relying on distro `nodejs` versions that can be below minimum.
- Ubuntu/Debian bootstrap attempts `npm+n` (`n 24.21.0`) fallback if NodeSource/distro provisioning leaves Node outside the supported range.
- Setup command handling now reports saved-but-aborted post-save checks explicitly (non-zero exit on explicit abort path).
- Setup quickstart/wizard health checks now probe loopback fallback URLs when configured bind address is wildcard (`0.0.0.0`/`::`), reducing false `fetch failed` results.
- Linux service manager selection now supports root-friendly system mode:
  - non-root uses `systemd --user`
  - root uses system-level `systemd`
- Service templates now use the exact Node binary executing setup/bootstrap (`process.execPath`) instead of relying on `/usr/bin/env node`, preventing daemon start failures caused by PATH/version drift.
- Runtime channel startup is now application-wide non-blocking:
  - a slow/hung connector no longer blocks daemon startup or health endpoint availability
  - startup failures remain isolated to connector/module health (`openassist channel status`)
- `openassist auth status` CLI output is intentionally redacted (status endpoint reachability is reported without printing OAuth/API-key payload details).
- Coverage-gate baseline raised:
  - Vitest: lines/statements/functions `>=81`, branches `>=71`
  - Node integration: lines/statements `>=79`, functions `>=80`, branches `>=70`
- Setup quickstart/wizard secret prompts now use masked `*` input feedback and explicit long-value guidance for API keys/tokens.
- OpenAI provider adapter routes cataloged GPT-6/GPT-5/Codex Responses models through OpenAI Responses API and auto-falls back from chat-completions on endpoint/model mismatch errors.
- OpenAI-compatible setup accepts backend-defined model names; the shared OpenAI prompt seed is not a compatibility guarantee or a recommendation for arbitrary servers.
- Node integration coverage branch gate tightened from `>=67` to `>=69` (through `>=68`) while keeping lines/statements/functions gates unchanged.
- OpenAI/OpenAI-compatible provider adapters now encode tool names to provider-safe identifiers and decode them back, fixing runtime failures for dotted internal tool names (for example `exec.run`, `fs.read`) in autonomous sessions.
- Runtime now reconciles tool-call conversation context before each provider turn:
  - drops orphan assistant tool-call entries that no longer have matching tool-result messages
  - drops orphan tool-result rows without a matching tool call in context
  - prevents provider-side failures such as `No tool output found for function call ...` after long autonomous sessions
- Interactive bootstrap now distinguishes local-checkout sync (`Using existing local checkout ...`) from generic in-place updates to reduce first-install confusion when running inside a cloned repo.
- Bootstrap update flow now fetches once and fast-forwards from fetched refs (instead of a second network `git pull`), reducing repeated GitHub HTTPS credential prompts on private repositories.
- Secret backend support is now explicit and deterministic: `security.secretsBackend` accepts only `encrypted-file`; unsupported legacy values fail fast during config load/runtime startup.
- Setup quickstart/wizard and schema validation now reject plaintext secret-like channel settings and require `env:VAR_NAME` references.
- Provider OAuth `clientSecretEnv` now enforces env-var naming format validation.
- Tool invocation request/result payloads are now secret-redacted before persistence and on operator retrieval surfaces.
- macOS launchd service install now sets owner-only permissions on the OpenAssist config directory before env-file security checks, preventing false insecure-permission failures on Unix hosts.

### Security

- Dependabot alert remediation pass:
  - enforced patched `undici` resolution via pnpm override (`undici@<6.24.0 -> 6.24.0`) to clear GitHub alerts `#3` to `#7` on the Discord transitive path
  - enforced patched `file-type` resolution via pnpm override (`file-type@<21.3.2 -> 21.3.2`) to clear GitHub alert `#2` on the WhatsApp/Baileys transitive path
  - enforced patched `music-metadata` resolution via pnpm override (`music-metadata@<11.12.3 -> 11.12.3`) to clear GitHub alert `#8` on the WhatsApp/Baileys transitive path
  - added a lock-contract regression test so future dependency refreshes fail early if those vulnerable floors reappear in `package.json` or `pnpm-lock.yaml`
- Moderate advisory remediation pass:
  - enforced `undici` patched resolution via pnpm override for the Discord transitive dependency chain; that earlier floor has now been superseded by the `6.24.0` remediation noted above
  - removed vulnerable Vitest/Vite transitive `esbuild` audit path via targeted pnpm override (`esbuild@<=0.24.2 -> 0.25.0`)
- Dependency advisory remediation baseline:
  - pinned `@whiskeysockets/baileys` to `6.7.21` in WhatsApp channel package to avoid vulnerable transitive graph drift
  - enforced patched `minimatch` resolutions via pnpm overrides (`3.1.4`, `9.0.7`, `10.2.4`)
- CodeQL security hardening pass:
  - replaced shell-based browser launch path on Windows with validated non-shell URL dispatch
  - removed clear-text OAuth/API-key status logging paths from CLI quickstart/auth flows
  - hardened daemon HTTP error responses to avoid returning internal failure details for server errors
  - replaced regex-based output scrubbing paths with deterministic block stripping to avoid ReDoS risk
  - switched file write/create flows in fs/env/secrets helpers to descriptor-based and atomic create patterns
  - closed test-surface quality findings (anchored URL contract assertion and unused import cleanup)
- Removed weak `OPENASSIST_SECRET_KEY` passphrase fallback; key material now requires strict base64-encoded 32-byte secret input when supplied via environment.
- Added Unix owner-only permission enforcement for secret-bearing paths (env file, generated key file, runtime data/DB paths) with explicit diagnostics on hosts without Unix mode semantics.
- OAuth flow PKCE `code_verifier` values are now encrypted at rest with backward-compatible plaintext fallback read for legacy rows.
- Added centralized deep redaction helper and applied it to high-risk structured logs (`audit.exec`, `audit.pkg.install`, tool-call audit paths, send-retry error payloads) to reduce secret leakage risk while preserving audit lifecycle metadata.

## [0.1.0] - 2026-02-24

### Added

- Linux-first local AI gateway runtime with modular providers, channels, skills, and tools.
- CLI lifecycle surfaces: install/bootstrap, setup, service management, upgrade with rollback.
- Time reliability subsystem: clock health, timezone confirmation gate, scheduler with cron/interval and misfire policies.
- Chat-driven autonomous tool loop (V1.4) with policy gating and durable tool invocation audit.

### Security

- Policy profiles with explicit `full-root` activation for autonomous host-impacting actions.
- Guardrail-enabled command execution and audited tool lifecycle states.

### Quality

- Strict local/CI verification gates (`pnpm verify:all`) and enforced coverage thresholds.
- Cross-platform quality workflow matrix plus scheduled/manual service-smoke workflow.
