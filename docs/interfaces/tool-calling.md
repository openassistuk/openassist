# Tool Calling Interface

`/compact` is a runtime chat command, not a model tool: it uses one bounded, tool-free provider summary for older completed history in this chat and never executes/retries host actions. Busy in-flight provider/tool turns ask the sender to wait. `runtime.context.autoCompact = false` prevents automatic summaries and overflow repair/maintenance, but preserves tool-result projections, prior checkpoints, original audits and final admission guards. It grants no tools to restricted/operator sessions; explicit manual summaries remain available within ordinary admitted chat scope.

Stored results larger than a small prepared-payload cap can reach excerpting through a separate finite raw-source allowance of at least 32 MiB, up to 64 MiB with a larger supported request cap. Transactional verification uses that same allowance and hashes original rows, not excerpts. Results beyond the raw bound fail explicitly without skipping records or rerunning actions. Current input and final prepared byte/token admission remain intact.

Tool-frame reconciliation is shared by the normal runtime, bounded history reloads, maintenance and summary-source segmentation. An orphan restored by hydration cannot merge later completed turns into one unsettled segment. Matching remains occurrence-based for repeated call IDs. Exclusions affect model projections only; digests cover every original row in the selected contiguous range and evidence does not treat excluded frames as completed actions. Recovery never retries those actions.

`0.2.5`: every tool continuation passes model-aware admission after results settle. Compaction preserves whole call/result segments and cannot reset the 12-round default or grant tools. Large result projections carry explicit excerpts, receipts and audit references; original outputs remain durable and context repair never re-executes actions. When automatic compaction is enabled, provider overflow permits one persisted smaller-projection retry. See the [context engine](../architecture/context-engine.md).

Lifecycle modernization adds no tool schemas or privilege escalation. Runtime awareness identifies packaged/source/isolated installs and protects managed application directories. Use host-side lifecycle commands for update/recovery/uninstall; direct edits to retained release files are not a durable growth mechanism.

Foreground and maintenance compaction project large completed results into bounded summary-source excerpts with receipts and original audit references. Whole call/result segments and raw-source digests remain intact; projection never executes a tool or grants approval. Late cancellation during candidate preparation prevents checkpoint adoption.

Excerpt budgeting covers the aggregate completed segment, including multi-tool turns. Historical text/arguments may carry explicit omission notes; current input and original audit rows are not changed. Oversized old image history can advance through strictly shrinking bounded checkpoints before full preparation, but nothing is sent until final token/byte admission succeeds. Recovery retains the existing tool-round and durable-retry budgets.

Source of truth:

- `packages/core-types/src/common.ts`
- `packages/core-types/src/provider.ts`
- `packages/core-runtime/src/tool-registry.ts`
- `packages/core-runtime/src/tool-router.ts`

## Purpose

V1.4 adds a chat-driven autonomous tool loop:

1. provider returns tool calls
2. runtime executes tools
3. tool results are fed back to provider
4. provider returns final assistant output for channel delivery

Each provider turn also carries a bounded runtime self-knowledge system message so the model knows what OpenAssist is, which host/runtime boundary applies to the current session, which tools are configured, which tools are callable, which local docs define its behavior, which capability domains are currently available, and which kinds of self-maintenance or controlled growth are safe or blocked.

## Core Types

`ToolCall`:

- `id`
- `name`
- `argumentsJson`

`ToolResultMessage`:

- `toolCallId`
- `name`
- `content`
- `isError`

`NormalizedMessage` extensions:

- `toolCallId?`
- `toolName?`

`ChatResponse` extension:

- `toolCalls?: ToolCall[]`

## Runtime Autonomy Gate

Autonomous tool execution is enabled only when the effective sender access for that chat turn is `full-root`.

- `restricted` and `operator`: provider receives no tool schemas
- `full-root`: provider receives runtime tool schema list and may issue tool calls
- `channel.send` is the runtime-owned delivery tool for same-chat artifact replies and bounded targeted operator notifications
- same-chat file replies require a `full-root` session plus truthful outbound-file support on the active channel
- `channel.send mode="notify"` additionally requires an approved operator sender and a recipient listed in `channels[*].settings.operatorUserIds`; Discord also requires the same recipient in `allowedDmUserIds`
- Linux systemd service hardening can still narrow the live host-write boundary even in `full-root`; `/status` and `openassist tools status` report that service boundary separately
- if a provider still returns tool calls while schemas are absent, runtime ignores those calls and returns a safe non-executing assistant response
- if a provider returns a tool call that was not advertised for the current session, runtime blocks and audits that call instead of executing it
- if provider/auth/runtime errors occur during chat, runtime emits a sanitized operational diagnostic message to channel instead of dropping the request

Canonical session ID format:

- `<channelId>:<conversationKey>`
- example: `telegram-main:ops-room`

Access resolution order:

1. sender override for this chat
2. session override for the whole chat
3. configured approved-operator default for this sender on this channel
4. `runtime.defaultPolicyProfile`

Provider-independent chat command:

- `/start` and `/help` return the runtime-owned welcome and truthful capability primer for the current session
- `/capabilities` returns the live capability-domain inventory for the current session
- `/grow` returns managed growth policy, asset inventory, and safe next actions
- `/status` returns operational diagnostics without using the provider
- `/memory` returns rolling session summary plus actor-scoped durable-memory visibility without using the provider
- `/compact` explicitly uses the configured provider for one bounded checkpoint chunk of older completed history, with no model/host tools; it remains available when automatic compaction is off
- `/profile` returns or updates the global assistant identity without using the provider
- `/access` shows the current sender's access, source, and whether chat-side changes are allowed
- `/access full` sets `full-root` for that sender in the current chat only
- `/access standard` sets `operator` for that sender in the current chat only

## Tool Schema Registry (V1.4)

Current runtime-exposed tool names:

- `exec.run`
- `fs.read`
- `fs.write`
- `fs.delete`
- `memory.save`
- `memory.search`
- `pkg.install` (omitted from schema list when disabled in config)
- `web.search`
- `web.fetch`
- `web.run`

`memory.*` schemas are exposed only when all are true:

- effective access for the current sender/chat turn is `full-root`
- `runtime.memory.enabled=true`
- the runtime is advertising autonomous tools for that session at all

Normal `operator` or `restricted` chats still receive no tool schemas. Their durable-memory updates come from the bounded runtime-managed sidecar extraction pass instead of from model-visible memory tools.

`web.*` schemas are exposed only when both are true:

- effective access for the current sender/chat turn is `full-root`
- `tools.web.enabled=true`

`GET /v1/tools/status` and `openassist tools status` now report both configured tool families and currently callable tools, plus native web backend mode, service manager, configured and effective Linux systemd filesystem access, the configured `toolLoop.maxRoundsPerTurn` budget, and an awareness summary. Shared-chat lookups can include `senderId` so operator output matches the same actor-specific access boundary the runtime uses.

## Runtime Awareness Contract

Runtime persists a normalized awareness snapshot in the existing `session_bootstrap.systemProfile` payload and refreshes it whenever effective access, runtime tool enablement, or other key runtime state changes. `session_bootstrap` is the last-seen chat snapshot, not a permanent per-actor truth store.

The awareness snapshot includes:

- software identity (`OpenAssist`, local-first machine-assistant role)
- host summary (platform, release, arch, hostname, Node version, workspace root when known)
- runtime/session state (session ID, provider IDs, channel IDs, timezone, runtime modules)
- policy/autonomy state (effective profile, access source, callable tools, configured tools, max tool rounds per turn, negative capability text)
- native web state (`enabled`, `searchMode`, `searchStatus`, callable `web.*` tools)
- capability state for the current session (`canInspectLocalFiles`, `canRunLocalCommands`, `canEditConfig`, `canEditDocs`, `canEditCode`, `canControlService`, native web availability, blocked reasons)
- capability domains derived from the live session boundary (system tasks, files/docs, supported attachments, web work, automation, lifecycle help, controlled growth)
- curated local doc references (`README.md`, operations/security/interface docs, `openassist.toml`) with short purpose and when-to-use text
- maintenance/install context (repo-backed install status, install dir, config path, env path, tracked ref, last known good commit when known, service manager, configured and effective Linux systemd filesystem access, protected paths, protected surfaces, preferred lifecycle commands, safe-maintenance rules)
- growth context (`extensions-first` default mode, whether growth actions are available now, installed skill/helper counts, growth directories, update-safety note)
- memory context (`runtime.memory.enabled`, rolling session summary visibility, and whether actor-scoped durable memory is currently available for this sender/session query)

Chat-visible `/status` keeps the same high-level awareness boundary for every sender, including the current service boundary and active tool-loop budget, but full config/env/install paths are reserved for approved operators in chat. The runtime renders those diagnostics as grouped sections so channel-safe renderers preserve structure instead of falling back to one long wall of text. Unapproved senders should still receive the plain-language lifecycle summary plus guidance to use host-side commands such as `openassist doctor`.

Self-maintenance contract:

- `restricted` and `operator` sessions stay advisory-only for repo/config/docs maintenance
- only `full-root` sessions with callable tools may make bounded local config/docs/code changes
- updater-owned or generated paths remain protected and should be changed through lifecycle commands instead of ad-hoc edits
- durable growth defaults to managed skills and helper tools under runtime-owned directories; direct repo edits remain advanced and less update-safe

## Tool Loop Behavior

Loop defaults:

- max tool rounds per inbound turn: `12`
- configurable as `runtime.toolLoop.maxRoundsPerTurn` with bounds `1..24`
- deterministic sequential execution per provider turn

Per round:

1. runtime calls provider with current conversation and tools
2. if no `toolCalls`, loop exits and output is sent to channel
3. if `toolCalls` exist, runtime executes each call through `RuntimeToolRouter`
4. runtime appends assistant tool-call and tool-result messages and repeats

Before each provider turn, runtime reconciles tool context:

- orphan assistant tool-call messages (without matching tool-result messages) are removed
- orphan tool-result messages (without matching prior assistant tool calls) are removed

This protects long-lived sessions from provider hard-failures caused by mismatched historical tool-call context.

The active tool-loop budget is surfaced through runtime awareness, `/status`, `GET /v1/tools/status`, and `openassist tools status`.

If max rounds is exceeded, runtime returns safe operator-visible error text that names the configured cap, explains that completed tool results are already in conversation history, and asks the operator for a narrower or follow-up request before stopping the loop.

Synthetic limit/disabled replies do not inherit provider tool-turn metadata; that metadata belongs to the tool-call audit row. Anthropic native replay requires every call's result in the same retained turn, before normal conversation resumes. Incomplete turns after interruption/context reconciliation fall back to completed normalized calls/results, while earlier duplicate replay metadata on synthetic replies is ignored so their text survives. This never retries an unfinished side effect.

## Durability and Audit

Tool invocation audit table:

- `tool_invocations`

Fields include:

- session/conversation identity
- tool call ID and tool name
- actor identity
- request/result payload JSON (secret-redacted before persistence)
- status (`running|succeeded|failed|blocked`)
- error text
- start/finish timestamps and duration

Redaction contract:

- runtime redacts secret-like keys and token-like values before writing request/result payloads
- storage layer applies defense-in-depth redaction on write and read paths
- operator-facing retrieval (`/v1/tools/invocations`, `openassist tools invocations`) returns redacted payload content while preserving status metadata

Runtime audit event types:

- `tool.call.start`
- `tool.call.finish`
- `tool.call.blocked`

`memory.save` and `memory.search` use the same audited invocation lifecycle as the rest of the runtime-owned tools.

## API and CLI Surfaces

Daemon endpoints:

- `GET /v1/tools/status`
- `GET /v1/tools/invocations?sessionId=<id>&limit=<n>`
- `GET /v1/memory/status?sessionId=<id>&senderId=<id>`

CLI commands:

- `openassist tools status [--session <channelId>:<conversationKey>] [--sender-id <id>]`
- `openassist tools invocations [--session <channelId>:<conversationKey>] [--limit <n>]`
- `openassist memory status [--session <channelId>:<conversationKey>] [--sender-id <id>] [--json]`
- `openassist skills list [--json]`
- `openassist skills install --path <dir>`
- `openassist growth status [--json] [--session <channelId>:<conversationKey>] [--sender-id <id>]`
- `openassist growth helper add --name <id> --root <path> --installer <kind> --summary <text>`

## Guardrails

`exec.run` guardrails:

- mode: `minimal|off|strict`
- configurable `extraBlockedPatterns`
- blocked commands return structured error (not silent drop)

`pkg.install`:

- policy action: `pkg.install`
- manager detection + optional manager pin
- optional non-interactive elevation via `sudo -n` on Unix

`web.search` / `web.fetch` / `web.run`:

- policy actions: `web.search`, `web.fetch`, `web.run`
- exposed only in `full-root`
- HTTP-first only (`http` and `https`)
- redirect count, response bytes, result counts, and pages-per-run are bounded
- no browser automation and no JavaScript page execution in this release

## Modernization compatibility

Anthropic SDK `1.25.0` source integration (with API version `2023-06-01` explicitly retained) maps dotted, Unicode, overlong and reserved-prefix tool names to deterministic API-safe identifiers, then restores canonical runtime names for policy/execution/audit. Complete assistant turns survive even when no thinking block is returned; result blocks are grouped before follow-up text, and persisted replay suppresses duplicate tool placeholders. New replay is scoped to provider/model, bounded to 1 MiB/256 blocks and tagged with its wire-name encoding; legacy records remain readable. Unknown returned names still reach normal advertised-tool/policy validation and grant no capability. These adapter changes retain sequential execution, durable intent/results and the configured round limit. SDK agent runners, server tools and automatic tracing are not enabled. See [provider replay contract](provider-adapter.md).

Provider modernization preserves sequential runtime tool execution and the existing round budget. Adaptive Anthropic thinking blocks use the same durable replay path as manual thinking; raw thinking is never rendered to channels. Current model controls come from the shared configuration catalog.

Opus/Sonnet 5.6, Fable/Mythos 5.2 and Opus 5.5/Fable 5.1/Mythos 5.1 reject forced tool choice. OpenAssist leaves tool choice at the upstream automatic default, replays complete thinking/tool_use blocks and returns matching tool_result IDs. Internal streaming does not alter the sequential runtime loop or its durable invocation records.

Opaque Responses reasoning and message phases may accompany tool calls in durable metadata. Replay preserves item order and emits each function call once despite separate durable audit rows. The runtime still executes authorized tools sequentially; replay never grants tools or enlarges context policy.

## Ubuntu regression candidate

scheduler.create/list/cancel are runtime-owned and available only to approved full-root operators. The runtime derives actor and chat scope, anchors delays to persisted inbound receivedAt and rejects expired new deadlines. Prompt execution has tools: []. The 12-round default is unchanged; cutoff text appends at most eight sanitized completed scheduling mutation receipts containing IDs, state and original deadline, never action content.

See the [native reminder contract](../interfaces/scheduler-and-time.md#managed-one-shot-reminders) and [resolution matrix](../testing/ubuntu-live-test-resolution.md).
