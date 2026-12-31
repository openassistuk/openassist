# Azure Foundry Provider

`0.2.5` context controls include manual `/compact` and `[runtime.context].autoCompact` (default true). Manual compaction uses this configured route/model for one bounded, tool-free older-history summary, preserving existing output/thinking settings and admission limits. Off disables automatic summaries/overflow repair/background maintenance; manual compaction remains available. See the [controls](../configuration/config-reference.md#runtimecontext).

`0.2.5` context limits use only an explicit, exact cataloged `underlyingModel` on a recognized Azure endpoint. Deployment names never imply capacity. Recent 1,050,000-token models have a separate 922,000-token input ceiling and 128,000 output maximum. Requests use estimated prepared-payload accounting; native counting is not assumed available on Azure. Unknown/custom serving limits use the labeled fallback or verified `contextWindowTokens`. See the [context engine](../architecture/context-engine.md).

Use the Azure Foundry route when you want Azure resource-style `/openai/v1/` endpoints in OpenAssist.

Source summaries use output ceilings only from an exact cataloged `underlyingModel` on this route. Deployment names and unverified hints cannot inherit another route's maximum. Aggregate historical excerpts and bounded image-backlog recovery retain original records; nothing is sent before final prepared admission.

This route is Responses-only in the current release and expects a model deployment that already exists on your Azure resource.

## What This Route Does

- Auth model: API key or Microsoft Entra host credentials
- Provider type in config: `azure-foundry`
- Supports tools: yes
- Supports inbound image understanding: yes
- Optional tuning: `reasoningEffort` and independent `reasoningMode` for cataloged underlying models
- Optional compatibility hint: `underlyingModel`

## Choose Azure Foundry When

- you already have an Azure OpenAI or Azure Foundry resource that exposes `/openai/v1/`
- you know the Azure deployment name you want OpenAssist to send in the outgoing `model` field
- you want either API-key auth or host-side Entra auth via `DefaultAzureCredential`
- you want OpenAssist setup and lifecycle output to treat Azure as a first-class provider route instead of a generic compatible backend

## Quickstart Path

Beginner path:

```bash
openassist setup
```

Choose `First-time setup`, then select `Azure Foundry`.

Quickstart asks for:

- Azure resource name
- endpoint flavor:
  - `openai-resource` for `https://<resource>.openai.azure.com/openai/v1/`
  - `foundry-resource` for `https://<resource>.services.ai.azure.com/openai/v1/`
- deployment name
- auth mode:
  - `API key`
  - `Microsoft Entra ID`
- optional underlying model hint
- optional reasoning effort

If you choose Entra auth, quickstart can also capture:

- `AZURE_TENANT_ID`
- `AZURE_CLIENT_ID`
- `AZURE_CLIENT_SECRET`

Leave those unset when the host should rely on Azure CLI login or managed identity instead.

Direct quickstart path:

```bash
openassist setup quickstart \
  --install-dir "$HOME/openassist" \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env"
```

## Manual TOML Setup

API-key example:

```toml
[[runtime.providers]]
id = "azure-foundry-main"
type = "azure-foundry"
defaultModel = "gpt-5-deployment"
authMode = "api-key"
resourceName = "your-resource-name"
endpointFlavor = "openai-resource"
underlyingModel = "gpt-6.2-sol"
# reasoningEffort = "xhigh"
```

Env file:

```text
OPENASSIST_PROVIDER_AZURE_FOUNDRY_MAIN_API_KEY=replace-me
```

Entra example:

```toml
[[runtime.providers]]
id = "azure-foundry-main"
type = "azure-foundry"
defaultModel = "gpt-5-deployment"
authMode = "entra"
resourceName = "your-resource-name"
endpointFlavor = "foundry-resource"
underlyingModel = "gpt-6.2-sol"
# reasoningEffort = "xhigh"
```

Optional service-principal env vars:

```text
AZURE_TENANT_ID=replace-me
AZURE_CLIENT_ID=replace-me
AZURE_CLIENT_SECRET=replace-me
```

## Relevant Config Fields

Schema-backed provider fields:

- `id`
- `type = "azure-foundry"`
- `defaultModel`
- `authMode = "api-key" | "entra"`
- `resourceName`
- `endpointFlavor = "openai-resource" | "foundry-resource"`
- `underlyingModel` (optional)
- `reasoningEffort` (optional, `none|low|medium|high|xhigh|max`, filtered by the exact model and route)
- `reasoningMode` (optional, `standard|pro`, requires a cataloged supporting `underlyingModel`; wizard exposes this independently of effort)
- `baseUrl` (optional advanced override)
- `metadata` (optional)

Important semantics:

- `defaultModel` is the Azure deployment name sent in the outgoing `model` field
- `underlyingModel` is optional; it controls model-specific tuning, validation, sampling and replay scope without changing the deployment sent to Azure
- this route uses Azure resource-style endpoints only
- this route uses the Responses API only

## Verify the Route

```bash
openassist config validate --config "$HOME/.config/openassist/openassist.toml"
openassist setup show --config "$HOME/.config/openassist/openassist.toml"
openassist auth status --provider azure-foundry-main
openassist doctor
```

What to look for:

- the provider appears with route `Azure Foundry`
- `auth status` reports `API key` or `Entra ID`
- `doctor` shows the deployment name as the primary model plus the saved tuning state

## Deployment, Image, and Reasoning Notes

- Azure Foundry can inspect inbound image attachments on this route.
- `reasoningEffort` is only sent on supported Responses-model families.
- Set `underlyingModel` to the actual cataloged model to enable supported tuning, even if the deployment name resembles a model ID. Without a verified hint, effort is omitted and explicit `reasoningMode` fails validation.
- If the deployment does not exist on the selected resource, chat fails as a deployment problem rather than as a generic auth problem.

## Common Problems

Auth looks wrong:

```bash
openassist auth status --provider azure-foundry-main
openassist doctor
```

Check:

- API-key mode has `OPENASSIST_PROVIDER_<ID>_API_KEY`
- Entra mode shows `Active auth: Entra ID`
- service-principal auth has either all three Azure env vars set or none of them set

Deployment or model mismatch:

- confirm the deployment exists on the selected Azure resource
- confirm the endpoint flavor matches the real host
- confirm the deployment supports the Responses API
- set `underlyingModel` to the actual model when enabling model-specific tuning; never use a deployment name as capability evidence

Start with:

- [`docs/operations/common-troubleshooting.md`](../operations/common-troubleshooting.md)

## Modernization compatibility

A deployment name never establishes model capabilities, even if it resembles a model ID. Optional reasoning is sent only when `underlyingModel` is a cataloged model and the request uses that configured deployment. API-key and Entra authentication remain separate from linked accounts.

GPT-6.1 Sol and GPT-6 Astra/older Sol/Luna hints are cataloged for this Responses route. Azure documents none through max for all four, including Astra and GPT-6.1 Sol; this differs from the OpenAI API catalog. Optional reasoningMode selects standard/pro, with Default omitting mode and Pro potentially increasing cost. Wizard exposes it only for known hints. No hint means no inferred effort; explicit mode without a verified hint fails validation. Region, deployment version and quota still determine availability. Claude on Microsoft Foundry uses a Messages endpoint and is not supported by this Azure OpenAI Responses adapter.

The source lockfile now uses Azure Identity 4.13.3 and OpenAI SDK 7.31.0; the September 27 verification above is historical. Entra scope stays `https://ai.azure.com/.default`. Responses replay is bounded and scoped to this provider, deployment and underlying-model hint, preserving opaque reasoning alongside tool results. See [authentication/harness readiness](../operations/provider-channel-readiness.md).

Enter a verified underlying model ID such as `gpt-6.2-sol` to enable hints. Only that exact hint recommends xhigh on new setups. The request still uses your deployment name. GPT-6.3 Astra accepts standard mode only in OpenAssist. GPT-6.2 Sol and Astra accept standard or pro. All three support low, medium, high, xhigh and max. GPT-6.1 Terra adds none for OpenAI and Azure. Codex uses the five fixed efforts on all four models and has no mode setting. See [model compatibility](model-compatibility.md).

## Related Docs

Direct Claude API-credit usage belongs to the [Anthropic route](anthropic.md), with its native Claude model IDs, explicit API key and optional workspace. Its model controls and replay contract are verified separately from Azure deployment hints and host credentials.

- [OpenAI Provider](openai.md)
- [Configuration Reference](../configuration/config-reference.md)
- [Quickstart on Linux and macOS](../operations/quickstart-linux-macos.md)
- [Setup Quickstart and Setup Wizard](../operations/setup-wizard.md)

Installation note: packaged releases include the runtime and adapter dependencies; existing provider/channel configuration stays in operator state across updates. For isolated developer testing, use dedicated test credentials and enable channels explicitly. See [developer testing](../operations/developer-testing.md) and [upgrade/recovery](../operations/upgrade-and-rollback.md).

The updated Azure hint catalog includes GPT-5.5, GPT-5.4 Nano/Pro, GPT-5 Pro, o3-pro and verified legacy Codex deployments alongside GPT-6/6.1 and GPT-5.6. These hints choose the documented Responses controls while the outgoing model remains the deployment name. Standalone API-only GPT-5.5 Pro/GPT-5.2 Pro, OpenAI aliases/snapshot pins and restricted research aliases are not assumed to exist on Azure. OpenAI API retirement schedules do not automatically retire Azure deployments; verify availability on the resource. See the [complete route matrix](model-compatibility.md#full-conversational-catalog).
