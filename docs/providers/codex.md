# Codex Provider

`0.2.5` context controls include manual `/compact` and `[runtime.context].autoCompact` (default true). Manual compaction uses this configured route/model for one bounded, tool-free older-history summary, preserving existing output/thinking settings and admission limits. Off disables automatic summaries/overflow repair/background maintenance; manual compaction remains available. See the [controls](../configuration/config-reference.md#runtimecontext).

`0.2.5` context admission prepares the full Codex baseline, lifted instructions, tools and admitted replay before accounting. OpenAI API capacities are not inherited by this account-login route. Without verified serving limits it uses a labeled 24,000-token fallback; configure provider `contextWindowTokens` only from known account/serving limits. Inspect `/status` or `openassist doctor`; use wizard for input cost caps. Existing Codex upstream/auth fields remain intact. See the [context engine](../architecture/context-engine.md).

Use the Codex route when you want the separate OpenAI account-login path in OpenAssist.

Source summary recovery budgets aggregate historical excerpts and retains raw audit references and complete current input. It does not inherit OpenAI API output ceilings or add unsupported Codex upstream parameters. Bounded catch-up must finish full prepared admission before sending.

This route is intentionally Codex-only in the current release. It is not documented as generic ChatGPT API auth for arbitrary OpenAI models.

## What This Route Does

- Auth model: linked OpenAI account login
- Provider type in config: `codex`
- Supports tools: yes
- Supports inbound image understanding: yes
- Optional tuning: `reasoningEffort` for supported Codex Responses-model families

Codex setup success means OpenAssist has a chat-ready Codex/ChatGPT auth handle. Exchanging into a separate OpenAI API key is optional auxiliary metadata, not the definition of success.

## Choose Codex When

- you want the account-login route instead of managing an API key
- you are specifically using Codex-family or supported OpenAI/Codex models on this route
- you are comfortable completing a device-code or browser callback flow

Use [OpenAI](openai.md) instead when you want the standard OpenAI API-key route.

## Quickstart Path

The beginner path is:

```bash
openassist setup
```

Choose `First-time setup`, then select `Codex (OpenAI account login)`.

Quickstart behavior:

- saves a `codex` provider entry
- does not ask for a custom Codex base URL in normal flows
- recommends device code for VPS or remote hosts
- keeps browser callback/manual paste available as the fallback path
- only treats setup as complete when the linked account is chat-ready

Direct quickstart path:

```bash
openassist setup quickstart \
  --install-dir "$HOME/openassist" \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env"
```

Quickstart offers `Default` plus the efforts supported by the selected Codex model. GPT-6.3 Astra, GPT-6.2 Sol/Astra, GPT-6.1 Sol/Terra and GPT-6 Astra/Sol/Luna offer `low`, `medium`, `high`, `xhigh`, and `max`; they do not offer `none`. Default omits the parameter. These choices differ from the OpenAI API route; use the [route-specific matrix](model-compatibility.md#gpt-6-settings-by-route). Codex has no `reasoningMode` field.

## Manual TOML Setup

Provider entry:

```toml
[[runtime.providers]]
id = "codex-main"
type = "codex"
defaultModel = "gpt-6.2-sol"
# Optional for supported Codex Responses-model families:
reasoningEffort = "xhigh"
```

There is no API-key env entry required for the normal Codex route. Instead, link the account after the daemon is healthy:

```bash
openassist auth start --provider codex-main --device-code
```

Browser/manual fallback:

```bash
openassist auth start --provider codex-main --account default --open-browser
```

Manual completion fallback:

```bash
openassist auth complete --provider codex-main --callback-url "<full callback URL>" --base-url http://127.0.0.1:3344
```

The older split-state path remains supported:

```bash
openassist auth complete --provider codex-main --state <state> --code <code> --base-url http://127.0.0.1:3344
```

## Relevant Config Fields

Schema-backed provider fields:

- `id`
- `type = "codex"`
- `defaultModel`
- `baseUrl` (optional, advanced/manual only)
- `reasoningEffort` (optional, `none|low|medium|high|xhigh|max`, filtered by the exact model and route)
- `metadata` (optional)

Normal operator setup should not prompt for a custom base URL. The built-in route uses the supported Codex login and chat endpoints.

## Headless and Remote-Host Guidance

Recommended path for VPS or remote hosts:

```bash
openassist auth start --provider codex-main --device-code
```

Important details:

- device code is the recommended path for headless hosts
- the default browser redirect is `http://localhost:1455/auth/callback`
- if that localhost page does not load on the machine where you approved the login, copy the full URL from the browser address bar and paste it back into quickstart or `openassist auth complete`
- missing local browser launchers are a fallback condition, not a fatal setup failure

## Verify the Route

```bash
openassist auth status --provider codex-main
openassist service health
openassist channel status
openassist doctor
```

What to look for:

- `auth status` shows the linked account is present
- `auth status` reports the current auth as chat-ready
- `doctor` shows the Codex route as the active primary provider

`openassist auth status` stays redacted, but it should still show:

- route
- linked-account presence
- active auth kind or method
- token expiry when known
- whether auth is chat-ready

## Upstream Request Contract Notes

Once linked, Codex chat requests preserve the upstream linked-account contract:

- top-level `instructions` built from the vendored Codex baseline plus bounded runtime guidance
- per-turn `session_id`
- `ChatGPT-Account-ID` when available
- upstream-aligned `/responses` fields such as `tool_choice="auto"`, `parallel_tool_calls=true`, `store=false`, and `stream=true`

OpenAssist consumes the upstream event stream and folds it back into the normal non-streaming chat contract before replies reach the channel.

That means a linked, chat-ready account plus a failing chat request should be treated as a provider request problem, not as missing auth.

## Common Problems

Linked account missing or incomplete:

```bash
openassist auth start --provider codex-main --device-code
openassist auth status --provider codex-main
openassist doctor
```

Auth is chat-ready but chat still fails:

```bash
openassist auth status --provider codex-main
openassist service health
openassist channel status
openassist service logs --lines 250
```

If `auth status` says the route is chat-ready and service/channel health are fine, remaining failures are likely upstream request-contract or provider-side failures, not login failures.

Start with:

- [`docs/operations/common-troubleshooting.md`](../operations/common-troubleshooting.md)

## Modernization compatibility

Fresh setup recommends `gpt-6.2-sol` with `xhigh` effort; GPT-6.3 Astra, GPT-6.1 Terra, Luna and earlier GPT-6 models are alternatives. Codex has transitioned most accounts away from GPT-5.6 Sol/Terra. OpenAssist warns and allows explicit repair because some workspaces retain access. Account/workspace rollout can limit availability; retain an available saved model until explicitly changing it. Saved `gpt-5.4` and `gpt-5.4-mini` selections are preserved but block readiness with explicit replacement guidance. Use `openassist setup wizard` to choose GPT-6.2 Sol or Luna respectively. Login and token refresh do not repair a retired model selection.

GPT-6.3 Astra, GPT-6.2 Sol/Astra, GPT-6.1 Sol/Terra and GPT-6 Astra/Sol/Luna expose the documented account-login efforts low, medium, high, xhigh and max. API/Azure reasoningMode and API-only none are not exposed for these Codex selections. Ultra is client orchestration, not a supported wire effort here. Existing account headers, streaming, token refresh and bounded sequential tools remain unchanged. Availability depends on the signed-in account.

Default effort also requests opaque reasoning for cataloged Codex models. Bounded Responses replay preserves reasoning, message phase and tool items through local persistence. A delayed 401 reuses credentials already refreshed by a concurrent turn. Browser/device authentication remains unchanged; new enterprise access-token flows are not enabled. See [harness/auth readiness](../operations/provider-channel-readiness.md).

## Related Docs

Claude API credits use the [Anthropic API-key route](anthropic.md), configured with its own provider ID and optional workspace. The shared setup catalog now offers Haiku 5.5 alongside the Opus 5.6 recommendation, with model-specific thinking and output controls.

- [OpenAI Provider](openai.md)
- [Azure Foundry Provider](azure-foundry.md)
- [Quickstart on Linux and macOS](../operations/quickstart-linux-macos.md)
- [Setup Quickstart and Setup Wizard](../operations/setup-wizard.md)
- [Common Troubleshooting](../operations/common-troubleshooting.md)

Installation note: packaged releases include the runtime and adapter dependencies; existing provider/channel configuration stays in operator state across updates. For isolated developer testing, use dedicated test credentials and enable channels explicitly. See [developer testing](../operations/developer-testing.md) and [upgrade/recovery](../operations/upgrade-and-rollback.md).

Account-login lifecycle dates differ from the API. GPT-5.3-Codex-Spark retired September 14; GPT-5.4/Mini retired August 31; GPT-5.5 retires October 14 while remaining available on the OpenAI API. Readiness/status warn for upcoming retirement and require an explicit wizard edit after retirement. Saved model IDs are preserved. Deprecated GPT-5.2/GPT-5.3-Codex remain labeled without an invented shutdown date. No `minimal` effort or standalone API Pro-model support is inferred for account login. See the [route-specific lifecycle matrix](model-compatibility.md#other-endpoints-and-migration).
