# Provider Adapter Interface

The raw-source read/digest allowance is separate from the prepared payload cap: `max(32 MiB, maxRequestBytes)`, bounded by the supported 64 MiB maximum. Large stored tool results can reach runtime excerpting before adapter mapping. Final prepared bytes/tokens and the twice-payload pre-mapping guard remain enforced; an oversized mandatory current request is not clipped. Maintenance checks prepared bytes as well as tokens and cannot silently succeed on incomplete history without progress.

Hydrated chat history and maintenance projections use the same occurrence-based tool reconciliation as the runtime before segmentation/mapping. Summary-source selection does too. Unmatched historical tool frames are excluded only from model projections; raw contiguous digest coverage and stored rows remain intact. Valid repeated call/result pairs and complete current input survive, and excluded calls are never retried or reported as completed actions.

`0.2.5`: bundled adapters implement `prepareChat(request)` returning `PreparedChatRequest` with fingerprinted `ContextAccounting`, optional native `countTokens(auth)`, effective output allowance and `send(auth)`. Mapping happens once; counting/sending use the same immutable payload. Credentials are not part of accounting. Every runtime provider call is admitted, including sidecars and tool continuations. Structured context rejection is surfaced as `OPENASSIST_CONTEXT_OVERFLOW`; rate/auth/byte/output failures retain their separate paths. Third-party adapters without preparation receive explicitly estimated normalized-request accounting. See the [context engine](../architecture/context-engine.md).

Packaged releases include the production provider dependency graph and are smoke-tested without a checkout or system package manager. Lifecycle health verifies local build identity without requiring live provider credentials. Provider auth, model controls and tool contracts remain unchanged.

Source of truth: `packages/core-types/src/provider.ts`.

The pre-mapping resource guard uses `capabilities().supportsImageInputs` to reserve binary image space. A text-only adapter must omit image binaries; their stored size does not consume its binary allowance. The final prepared payload remains subject to the normal byte/token admission limits. Compaction uses bounded tool excerpts with raw-source digests, and cancellation is rechecked after asynchronous mapping before checkpoint adoption.

Oversized historical projections reach bounded compaction before full mapping. Unsafe originals/intermediates are compared using a strictly decreasing conservative preparation estimate; they are not passed to adapters. Final inference still counts/sends the same fully admitted prepared payload. Summary sources may explicitly excerpt historical text/arguments across whole segments; output allowance and validation respect exact route/model ceilings and applicable Anthropic tuning.

Provider adapters convert normalized runtime chat requests into provider-specific API calls, including tool-call turns.

## Required Contract

Every adapter must implement:

- `id(): string`
- `capabilities(): ProviderCapabilities`
- `validateConfig(config: unknown): Promise<ValidationResult>`
- `chat(req: ChatRequest, auth: ProviderAuth): Promise<ChatResponse>`

Optional OAuth hooks:

- `startOAuthLogin(ctx: OAuthStartContext)`
- `completeOAuthLogin(ctx: OAuthCompleteContext)`
- `refreshOAuthAuth(auth: ProviderAuthHandle)`
- `startOAuthDeviceCodeLogin(ctx: OAuthDeviceCodeStartContext)`
- `completeOAuthDeviceCodeLogin(ctx: OAuthDeviceCodeCompleteContext)`

## Auth Expectations

Runtime resolves auth context and passes either:

- API-key auth material
- OAuth auth handle
- Entra host-credential auth material

Adapter implementations should fail explicitly for missing or invalid auth, rather than silently degrading.

Built-in public provider-route expectations:

- `openai`: API-key route in operator-facing setup and docs
- `codex`: OpenAI account-login route in operator-facing setup and docs
- `anthropic`: API-key route, with optional account-linking where configured
- `azure-foundry`: Azure resource-style `/openai/v1/` route with API-key or Entra host auth
- `openai-compatible`: API-compatible route

`codex` is intentionally a separate route so account-login auth does not collide with OpenAI API-key auth on the same provider ID. In this release it is Codex-only: fresh setup recommends `gpt-6.2-sol` with xhigh; saved retired models require explicit operator replacement.

Provider OAuth config requirements:

- OAuth client secret must be referenced by env name (`runtime.providers[].oauth.clientSecretEnv`), not inline plaintext.
- `clientSecretEnv` must match env-var format (`^[A-Za-z_][A-Za-z0-9_]*$`).
- Adapters must not log raw provider credentials, OAuth code verifiers, or bearer/access tokens.

## Chat Request Semantics

`ChatRequest` includes:

- session ID
- model ID
- normalized message list
- tool schemas
- generation parameters
- optional `maxTokens` (a request-level output limit; takes precedence over Anthropic's configured `maxOutputTokens`) and `temperature` (omitted by adapters when the model catalog forbids it)
- metadata map

Message semantics now include attachment-aware turns:

- `NormalizedMessage.content` stays the bounded text transcript, caption text, and extracted text surface
- `NormalizedMessage.attachments` carries durable attachment metadata
- only providers with `ProviderCapabilities.supportsImageInputs=true` may receive image binaries
- supported text-like documents stay provider-agnostic in this release: runtime injects extracted text into the normal user text context instead of using provider-specific file APIs

Runtime now prepends a bounded runtime self-knowledge system message on every provider turn. Adapters must preserve system-message order and content exactly; they must not collapse or drop the message because it tells the model what OpenAssist is, what host it is running on, what effective access is active for that sender/chat turn, which tools are callable right now, which capability domains are available or limited, which local docs/config/install surfaces define behavior, what the current service boundary is, and what kinds of self-maintenance or controlled growth are safe or blocked.
When rolling session summary or durable actor memory has been recalled for the turn, runtime injects those as additional system messages ahead of the bounded raw tail. Adapters must preserve that order too; they are part of the same provider budget contract as the normal system prompt.

The runtime-awareness payload is now actor-aware in shared chats. For the same chat, one sender may arrive with `full-root` access while another stays `operator`, and provider adapters must preserve that exact system-message boundary on every turn.

The runtime-owned commands `/start`, `/help`, `/capabilities`, `/grow`, `/status`, `/memory`, `/compact`, and `/profile` are handled before normal inference dispatch. `/compact` explicitly invokes an admitted, bounded, tool-free context summary and therefore requires the configured provider; diagnostics such as `/status` and `/memory` remain provider-independent. Adapters see mapped normal, summary/sidecar and scheduler requests and must not emulate command dispatch. `runtime.context.autoCompact = false` stops automatic summaries/overflow repair/maintenance while retaining admission and explicit manual requests.

Scheduler prompt actions use the same `chat()` path with metadata that identifies scheduler context (`source`, `taskId`, `scheduledFor`).
Context compaction uses the common prepared/admitted provider path under pressure, with no tools and bounded JSON output. Failed adoption preserves the previous frontier. Permanent-memory extraction is queued separately after visible replies and never changes context coverage.

Tool-calling request requirements:

- when runtime autonomy is enabled for the session (`full-root`), `req.tools` contains the authoritative tool schema list for host tools and enabled native web tools
- when `runtime.memory.enabled=true` and the session is `full-root`, `req.tools` may also include `memory.save` and `memory.search`
- the runtime-owned `channel.send` schema may appear in `req.tools` when same-chat artifact replies or bounded targeted operator notify are truthfully available for that session
- adapters must preserve assistant tool-call turns and tool-result turns in provider-native formats
- tool-result messages are represented as normalized `role="tool"` messages with `toolCallId`
- when `req.tools` is empty, adapters should not emit tool calls; runtime treats unsolicited tool calls as non-executable

## Chat Response Semantics

`ChatResponse` must provide:

- normalized output message
- usage metrics (`inputTokens`, `outputTokens`, `totalTokens`)
- optional raw provider response ID
- optional `finishReason`
- optional `toolCalls` array

Tool-turn contract:

- when the provider wants tool execution, adapter returns `toolCalls`
- for tool-turn responses, `output.content` is allowed to be empty
- after runtime executes tools and appends tool-result messages, adapter receives another `chat()` call
- final user-visible turns return no `toolCalls` and include assistant text in `output.content`

`toolCalls` item shape:

- `id`: provider/tool-call identifier
- `name`: normalized tool name (`exec.run`, `fs.read`, `fs.write`, `fs.delete`, `memory.save`, `memory.search`, `pkg.install`, `web.search`, `web.fetch`, `web.run`)
- `argumentsJson`: JSON string payload consumed by runtime tool router

## Failure Behavior

Adapters should return actionable failures for:

- auth setup errors
- OAuth exchange failures
- provider-side non-2xx responses
- malformed provider response payloads

Runtime converts provider/auth/runtime failures into sanitized channel diagnostics, so adapter error text should be operator-actionable and secret-safe.

## Current Implementations

- OpenAI: `packages/providers-openai/src/index.ts`
- Codex: `packages/providers-codex/src/index.ts`
- Anthropic: `packages/providers-anthropic/src/index.ts`
- Azure Foundry: `packages/providers-azure-foundry/src/index.ts`
- OpenAI-compatible: `packages/providers-openai-compatible/src/index.ts`

Current image-input rule:

- OpenAI, Codex, Anthropic, and Azure Foundry are first-class image-input providers in the built-in adapter set
- OpenAI-compatible providers remain text-only for images and must preserve the runtime note that image binaries were not inspected

Provider-native reasoning controls:

- `@openassist/config` exports the bounded exact-ID model catalog and tuning validation; core-types owns the interfaces.
- OpenAI, Codex, and Azure accept model-specific `none|minimal|low|medium|high|xhigh|max` reasoning effort on Responses requests. Minimal is limited to original GPT-5 on OpenAI/Azure. Default omits it. Unknown model IDs remain accepted but receive no inferred optional controls.
- Azure's `defaultModel` remains a deployment name. Reasoning uses only its cataloged `underlyingModel`; an overridden deployment has no inferred tuning.
- Anthropic accepts optional `thinkingMode` and `thinkingEffort`; budget-only configurations still mean manual thinking on compatible models. Adaptive/disabled plus a manual budget is invalid. Unsupported combinations fail config validation.
- Sonnet 5 and Opus 5 default to adaptive thinking. Unset fields omit request parameters. Sampling parameters are omitted where the catalog marks them unsupported, even when thinking is disabled.
- OpenAI-compatible keeps backend-supplied model names and no public reasoning/thinking controls.
- See [model compatibility](../providers/model-compatibility.md) for recommendations, retirement handling, and sources.

OpenAI adapter endpoint behavior:

- Chat-completions remains supported for chat-capable OpenAI models.
- Cataloged Responses models, including GPT-6 and supported GPT-5/Codex entries, are routed through the OpenAI Responses API; custom names do not imply capabilities.
- If chat-completions returns a model/endpoint mismatch (for example "not a chat model"), adapter falls back to Responses API automatically.
- Fresh OpenAI and Codex setups suggest `gpt-6.2-sol` with `xhigh`. Try `gpt-6.3-astra` for demanding work or `gpt-6.1-terra` for speed. Existing model IDs and saved effort, including omission, are preserved. GPT-6.3 Astra accepts standard mode only in OpenAssist. GPT-6.2 Sol and Astra accept standard or pro. All three support low, medium, high, xhigh and max. GPT-6.1 Terra adds none for OpenAI and Azure. Codex uses the five fixed efforts on all four models and has no mode setting.
- Sonnet 5.5 uses the existing adaptive thinking, bounded stream folding and prefix-binding replay path. Opus 5.6 is recommended and uses the same replay path as Sonnet 5.6 and Fable/Mythos 5.2; unsupported manual/disabled settings fail locally.
- `reasoningEffort` is only attached on the supported Responses API path. It is never sent on chat-completions requests.

Azure Foundry adapter endpoint behavior:

- The route targets Azure resource-style `/openai/v1/` endpoints only.
- Requests are Responses API only; there is no chat-completions fallback on this route.
- `defaultModel` is the Azure deployment name sent in the outgoing `model` field.
- `underlyingModel` is the optional catalog key for tuning, validation, sampling and replay scope. Deployment names never establish those capabilities, even if they resemble model IDs.
- `authMode="entra"` uses `DefaultAzureCredential` plus `getBearerTokenProvider`; it does not use linked-account storage or `openassist auth start/complete`.
- Error text must stay sanitized and distinguish auth problems from deployment or Responses-compatibility problems.

Codex adapter behavior:

- Codex account login uses a dedicated Codex/OpenAI PKCE flow with restart-safe linked-account storage in the existing OAuth tables.
- The adapter refreshes the linked account before expiry or when a provider call proves the stored account needs renewal.
- The current public route keeps one linked account per provider instance.
- The Codex route is account-login only in operator-facing setup and docs; it is not the generic OpenAI API-key route.
- The Codex route blocks known retired model IDs with explicit replacement guidance; custom IDs remain accepted without inferred optional capabilities.
- Codex uses the same `reasoningEffort` field with route-specific choices. Its GPT-6 models, including GPT-6.1 Sol, exclude `none`; it has no `reasoningMode`. Unknown model IDs receive no inferred effort, while known incompatible explicit values fail validation.
- Device code is the recommended Codex headless login path, while browser callback/manual paste remains a supported fallback.
- New Codex login flows default to `http://localhost:1455/auth/callback` instead of the daemon callback route because that matches the supported public account-login redirect shape.
- CLI and setup guidance must make the pasted callback path explicit on remote hosts: if the localhost page cannot load after browser approval, operators copy the full URL from the browser address bar and paste it back into OpenAssist.
- `openassist auth start --provider <provider-id> --device-code` is the recommended Codex auth entrypoint for VPS and remote hosts.
- The additive host-side completion path is `openassist auth complete --provider <provider-id> --callback-url "<full callback URL>" --base-url http://127.0.0.1:3344`; the older `--state` plus `--code` path remains for scripting and compatibility.
- Provider and daemon OAuth failures must stay sanitized and operator-actionable. Codex completion failures should classify invalid or expired codes, redirect mismatches, upstream token-exchange failures, and missing usable token fields without leaking raw token bodies.
- CLI and setup auth helpers must treat browser launch as best-effort only; missing local browser launchers on headless hosts must leave the printed authorization URL usable instead of crashing the account-link flow.
- Fresh quickstart installs that choose Codex must replace the seeded `openai-main` placeholder provider instead of persisting both routes in the saved config.
- A linked Codex account row is not sufficient on its own; completion and refresh only count as successful when the provider has a usable Codex/ChatGPT token auth handle loaded for chat.
- `openassist auth status` remains redacted, but it must surface route, linked-account presence, active auth kind, expiry when known, and whether the stored auth is chat-ready for the provider route.
- Lifecycle validation may stay conservative when the daemon is unreachable, but once the daemon can report linked-account readiness for the default Codex provider, quickstart and `openassist doctor` must stop surfacing the pending-link warning for a linked, chat-ready account.
- Codex chat transport uses the Codex responses route directly and must preserve the upstream conversation contract by sending `session_id` from `ChatRequest.sessionId` plus `ChatGPT-Account-ID` when account metadata is available.
- Codex chat transport must also send top-level `instructions` on every request. Those instructions are built from the vendored Codex baseline plus the bounded OpenAssist runtime/system guidance already prepared by the runtime for the current turn.
- When Codex lifts system guidance into top-level `instructions`, the adapter must not leave duplicate `system` role messages in the normal `input` array.
- Codex chat transport must keep the rest of the upstream `/responses` contract aligned too: `tool_choice = "auto"`, `parallel_tool_calls = true`, `store = false`, `stream = true`, and a prompt-cache key derived from the canonical runtime session id. OpenAI-specific request extras that Codex does not use, such as generic metadata or temperature fields, must not be sent by the Codex adapter.
- Codex response handling must consume the upstream event stream and fold it back into the normal OpenAssist `ChatResponse` shape so channels still receive a normal bounded reply contract.
- Codex request-shape failures must surface as provider request problems with safe request ids when available; they must not be collapsed into auth-failure wording when the linked account is chat-ready.

Anthropic thinking replay behavior:

- When Anthropic returns provider-native thinking blocks, the adapter stores reserved replay metadata on the normalized assistant output.
- Runtime persists that metadata on assistant messages during tool turns and final assistant messages.
- On later Anthropic follow-up calls, the adapter reconstructs the original assistant content blocks from replay metadata instead of relying only on synthetic tool-call placeholders.
- Internal thinking content remains provider-side replay state only. It must never appear in channel-visible output.

Anthropic source maintenance (December 31) uses exact official SDK `1.25.0`, retaining explicit API version `2023-06-01` for token counting and inference. Its client pins the configured/default endpoint and chosen API-key/bearer/workspace headers, with SDK logging and automatic OpenTelemetry disabled. User-defined tool names on the wire satisfy `^[a-zA-Z0-9_-]{1,128}$`: incompatible names and the reserved `oa__` namespace use a deterministic SHA-256 identifier. Request-local maps restore canonical runtime names; tool descriptions retain those names for model grounding. No provider tool runner or server tool is activated.

Persist the complete assistant content on tool turns even without thinking. Keep `providerReplayKind=anthropic-content-blocks`, with bounded `providerReplayJson`, provider/model `providerReplayScope` and `anthropicToolNameEncoding=sha256-v1`. New records retain wire blocks unchanged; old unscoped/unversioned records remain readable and translate legacy literal tool names. Unknown encoding, mismatched new scope, malformed/oversized JSON or more than 256 blocks fall back to normalized audited history. Group consecutive matching tool results into one user turn and skip replayed audit placeholders. Canonical IDs, execution order and access policy stay runtime-owned; this adds no schema migration or common ChatResponse field.

Haiku 5.5 uses adaptive prefix binding and internal stream folding by default. Explicit disabled thinking omits binding/beta fields and removes only opaque thinking/redacted-thinking from replay, retaining text/tool calls/results. Manual budgets and disabled xhigh/max fail before transport. See [Anthropic controls](../providers/model-compatibility.md#claude-settings-and-replay).

Anthropic replay admission also checks the reconciled turn: every native `tool_use` needs a matching retained result before the next normal message, and an already replayed ID cannot be restored again. An incomplete/duplicate turn falls back to normalized history without modifying signed blocks or durable audit records. Synthetic runtime limit/disabled replies never copy tool-turn metadata; older synthetic rows carrying it retain their ordinary text. Complete valid signed-thinking and tool-only turns still replay unchanged.

Legacy compatibility note:

- Existing `openai` provider configs that still carry OAuth settings may remain readable for compatibility.
- New account-login installs should use `codex` instead of creating a new mixed `openai + oauth` provider.

## Compatibility Rule

Changes to provider contract require synchronized updates across:

- `packages/core-types/src/provider.ts`
- runtime call sites
- all provider adapter packages
- this document

OpenAI and Anthropic OAuth token-exchange failures expose only a sanitized HTTP status or validation error. Upstream response bodies and status text are never included in these errors; malformed token fields are rejected before credentials are stored. Existing callback, PKCE, refresh-token and expiry metadata remain supported.

Current GPT-6 models use Responses; API/Azure optional reasoningMode is independently validated and mapped. Claude models with prefix-bound thinking, including Sonnet 5.5, stream internally to the existing ChatResponse contract and replay complete signed blocks with the binding-controls beta header. A larger configured maxOutputTokens also enables internal streaming on older Claude models. This does not expose streaming or thinking to channels.

Responses adapters preserve output items in `providerReplayKind=openai-responses-items`, `providerReplayScope` and `providerReplayJson`; scope includes route/provider/model (plus Azure model hint). Records are limited to 1 MiB/256 items. Replaying skips duplicate tool audit messages and falls back to normalized history for invalid/oversized/mismatched metadata. Explicit Anthropic auth selects exactly one SDK credential type and optionally sends workspaceId as a header.

## Ubuntu regression candidate

Managed one-shot prompt tasks use the existing scheduled provider request contract with tools: []. Saved text reminders make no provider call. Generation results persist before rendering/delivery retries, so a transport retry does not call the model again. Confirmations distinguish generation deadlines from delivery time.

See the [native reminder contract](../interfaces/scheduler-and-time.md#managed-one-shot-reminders) and [resolution matrix](../testing/ubuntu-live-test-resolution.md).

The shared catalog now includes the full audited conversational inventory, exact API aliases/snapshot pins and dated lifecycle records. Lifecycle validation is separate from schema parsing so old IDs remain readable. Retired OpenAI/Anthropic/Codex model requests fail before transport; readiness blocks them, and status/deprecation warnings show replacements and dates. Azure and generic route availability remains deployment/backend-specific. Manual Opus 4.5 effort composes with its budget; catalog output limits and sampling rules are applied per model, including the 4.7/4.8 and Fable/Mythos 5 generations. See the [full route/model matrices](../providers/model-compatibility.md).

Restricted Daybreak models declare reasoning replay independently of effort controls: Responses requests ask for encrypted reasoning content and retain it through the existing bounded, session/model-scoped replay path without exposing raw reasoning.
