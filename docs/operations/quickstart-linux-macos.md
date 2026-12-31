# Quickstart on Linux and macOS

For `0.2.5`, automatic compaction defaults on. Quickstart preserves existing `runtime.context.autoCompact`; change it in `openassist setup wizard` → **Context budgets and compaction**, then inspect doctor or `/status`. `/compact` explicitly uses the provider for one bounded older-history chunk even when auto is off. It does not publish a release, change access or bypass request limits.

Source context byte caps apply to prepared provider payloads. Raw history and digest verification use a separate finite allowance of at least 32 MiB, up to 64 MiB with a larger supported request cap, so a smaller payload cap still permits stored tool results to reach bounded excerpt recovery. No new quickstart prompt is added; see the [troubleshooting runbook](common-troubleshooting.md) for raw-source limits or incomplete maintenance failures.

`0.2.5` quickstart uses model-aware context defaults and preserves saved context/output/thinking settings without extra beginner prompts. Advanced cost caps, thresholds and verified serving-window overrides live in `openassist setup wizard`. `/status`, `/memory` and `openassist doctor` show context provenance and occupancy; unknown Codex/compatible/custom windows are labeled. See the [context engine](../architecture/context-engine.md).

Source recovery can compact oversized older image history in bounded chunks while preserving the full current request. Summary sources use aggregate historical excerpt budgets, and generation respects exact model output limits and compatible saved thinking settings. Repair irreducible budget failures through wizard and the [troubleshooting runbook](common-troubleshooting.md).

Signed [v0.2.9](../releases/v0.2.9.md) delivers private Node 24.24.0, tar 8.2.3 and dependency security repairs while preserving context controls, saved models and provider policy. The [release evidence](../execplans/maintenance-0.2.9-2026-12-31.md) records exact-main checks, protected signing, independent signatures/digests and successful public installation on all four targets. Live provider/account and replacement-host certification remain separate.

After packaged installation, open a new shell so its saved PATH block takes effect. If `openassist` is not yet found, run `~/.local/bin/openassist setup`; the installer also prints this fallback. Existing or edited shell-profile blocks are preserved rather than overwritten.

The signed [v0.2.7 stable release](https://github.com/openassistuk/openassist/releases/tag/v0.2.7) is published and public installation passed on all four supported targets. The default installer selects this maintenance release. Packaged installation includes private Node, and signing verification is automatic. An unavailable release fails clearly and never silently selects main. See [release maintenance](release-maintenance.md).

This is the canonical operator runbook for a public OpenAssist install.

The [v0.2.7 stable notes](../releases/v0.2.7.md) describe maintenance repairs, retained context/model/lifecycle behavior, explicit preview/source migration and matching-backup rollback. Existing installations need an explicit stable update to receive it; exact pins and saved provider settings remain intact until explicitly changed. Public-install success does not certify fresh provider/channel sessions.

If something goes wrong while following this runbook, use `docs/operations/common-troubleshooting.md` for the beginner/intermediate repair commands that map to the symptoms you see here.

Deeper references for the choices you make during quickstart:

- provider guides: [`docs/providers/openai.md`](../providers/openai.md), [`docs/providers/codex.md`](../providers/codex.md), [`docs/providers/anthropic.md`](../providers/anthropic.md), [`docs/providers/azure-foundry.md`](../providers/azure-foundry.md), [`docs/providers/openai-compatible.md`](../providers/openai-compatible.md)
- channel guides: [`docs/channels/telegram.md`](../channels/telegram.md), [`docs/channels/discord.md`](../channels/discord.md), [`docs/channels/whatsapp-md.md`](../channels/whatsapp-md.md)
- config docs: [`docs/configuration/config-file-guide.md`](../configuration/config-file-guide.md), [`docs/configuration/config-reference.md`](../configuration/config-reference.md)

The goal is one clean path:

1. install OpenAssist
2. complete `openassist setup`
3. confirm service health
4. send the first real chat reply
5. use the wizard only for advanced changes

If you hit trouble on any of those steps, keep `docs/operations/common-troubleshooting.md` open alongside this runbook.

## Before You Start

For Anthropic API credits, select `Anthropic (API Key)` in setup, save the key in the operator env file and optionally set the Console workspace ID. Fresh setup recommends Opus 5.6; setup also offers Haiku 5.5 with adaptive/medium defaults. For Haiku 5.5, wizard exposes output limits and disabled low/medium/high choices. Existing model IDs are preserved, and incompatible manual settings require explicit reset/model choice. See [the Anthropic guide](../providers/anthropic.md); live account testing remains an operator decision.

Packaged installation needs Bash, curl, OpenSSL, gzip and standard Unix utilities. It supports Linux glibc x64/arm64 and macOS Intel/Apple Silicon; see the [Linux](install-linux.md) and [macOS](install-macos.md) guides for minimum OS requirements.

Optional source-development prerequisites (packaged releases include Node):

- Node `>=24.24.0 <25`
- pnpm `12.31.0` (the repository-pinned version)
- Git

Platform notes:

- Linux and macOS are first-class supported operator paths
- Linux uses `systemd` (`systemd --user` for non-root, system-level `systemd` for root)
- macOS uses `launchd`
- Windows has CI coverage, but service lifecycle parity is not the operator target yet

## 1. Install OpenAssist

Install the published packaged stable release:

```bash
curl -fsSL https://raw.githubusercontent.com/openassistuk/openassist/main/install.sh | bash
```

To pin this release, use `bash -s -- --version 0.2.9` in the piped installer. For source development, explicitly build main instead:

```bash
curl -fsSL https://raw.githubusercontent.com/openassistuk/openassist/main/install.sh | bash -s -- --source --ref main
```

The default command follows stable releases. The older preview remains available with `--channel preview`; see the stable notes for explicit migration of an existing preview or source installation.

Non-interactive example:

```bash
curl -fsSL https://raw.githubusercontent.com/openassistuk/openassist/main/install.sh | bash -s -- --non-interactive --skip-service
```

Bootstrap behavior:

- uses a verified release under `~/.local/share/openassist/install` by default; explicit source installs default to `$HOME/openassist`
- is interactive on a TTY and non-interactive otherwise
- prints a lifecycle plan before it mutates anything
- writes install state to `~/.config/openassist/install-state.json`
- uses `~/.config/openassist/openassist.toml` as the default operator config path
- keeps runtime data, logs, skills, and helper tools under `~/.local/share/openassist`
- prints a short readiness summary with the exact next command when it stops early
- always ends with the same fixed summary sections:
  - `Ready now`
  - `Needs action`
  - `Next command`
- interactive bootstrap runs bare `openassist setup` after preparing the application
- non-interactive bootstrap does not run quickstart for you
- non-interactive bootstrap still installs the service unless you pass `--skip-service`
- OpenAssist pins a tested `pnpm` release for consistent installs, so a newer `pnpm` update notice does not block setup
- Telegram and Discord installs do not need extra build-script approval
- if `pnpm` still reports skipped WhatsApp/media build scripts on your host, approve them before using WhatsApp image or document features

If you are installing from a local checkout instead of GitHub:

```bash
bash scripts/install/bootstrap.sh --source --ref main
```

## 2. Verify the wrappers

```bash
openassist --help
openassistd --help
```

If the current shell does not see the wrappers yet:

```bash
export PATH="$HOME/.local/bin:$PATH"
$HOME/.local/bin/openassist --help
```

## 3. Complete first-run onboarding

If bootstrap already ran the lifecycle hub successfully, skip to the next section.

The default beginner entrypoint is:

```bash
openassist setup
```

On a TTY, that opens the lifecycle hub with these choices:

- first-time setup
- check and repair this install
- advanced configuration
- service and health actions
- safe update planning
- show file locations and lifecycle status
- exit

If you want the direct scripted first-reply path instead, run:

```bash
openassist setup quickstart \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env"
```

Quickstart is still the strict first-reply path. It is intentionally minimal.

What quickstart configures:

- runtime defaults for the first reply
- the main assistant name, persona, and ongoing objectives/preferences
- one primary provider from five first-class routes:
  - OpenAI (API Key)
  - Codex (OpenAI account login)
  - Anthropic (API Key)
  - Azure Foundry
  - OpenAI-compatible
- one primary channel
- first-class Telegram, Discord, or WhatsApp chat setup with readable replies and attachment ingest
- one access mode choice:
  - `Standard mode (recommended)`
  - `Full access for approved operators`
- timezone confirmation
- one required review step before save
- service install, restart, and health checks unless `--skip-service`
- disables the later first-chat identity reminder by default because onboarding already captured the main assistant identity

What quickstart does not try to do:

- advanced runtime path tuning
- extra providers or extra channels
- scheduler task authoring
- native web tuning
- advanced tools and security changes

Those belong to `openassist setup wizard`.

Canonical writable operator state for fresh installs:

- config: `~/.config/openassist/openassist.toml`
- overlays: `~/.config/openassist/config.d`
- env file: `~/.config/openassist/openassistd.env`
- install state: `~/.config/openassist/install-state.json`
- runtime data: `~/.local/share/openassist/data`
- runtime logs: `~/.local/share/openassist/logs`
- managed skills: `~/.local/share/openassist/skills`
- managed helper tools: `~/.local/share/openassist/data/helper-tools`

If you need a practical explanation of those files before editing them directly, use:

- [`docs/configuration/config-file-guide.md`](../configuration/config-file-guide.md)
- [`docs/configuration/config-reference.md`](../configuration/config-reference.md)

If OpenAssist detects the recognized old repo-local layout (`openassist.toml`, `config.d`, and `.openassist` inside the install directory) while `openassist setup`, `openassist setup quickstart`, or `openassist setup wizard` is running, it migrates that state automatically when the target home paths are empty or compatible. The migration routine writes a timestamped backup bundle under `~/.local/share/openassist/migration-backups/<timestamp>` before it changes anything. `openassist doctor` and `openassist upgrade --dry-run` detect the same legacy layout and send you back to setup instead of migrating it themselves.

Quickstart rules:

- strict validation blocks incomplete first-reply state by default
- `--allow-incomplete` adds an explicit degraded-save path
- prompts re-ask on invalid numeric, identifier, bind-address, and timezone input
- timezone onboarding stays guided as `country or region -> city`
- timezone confirmation now shows the selected zone and asks for a simple `Y/n` confirmation
- wildcard bind addresses still probe health through loopback fallbacks
- Linux service manager selection stays automatic: non-root uses `systemd --user`, root uses system-level `systemd`
- quickstart asks for approved operator IDs only if you opt into full access
- on Linux, quickstart also asks whether the daemon should keep the hardened systemd sandbox or use unrestricted systemd filesystem access when you opt into full access
- if you opt into full access before you know those IDs, quickstart offers a clear return path back to standard mode instead of failing
- if you add approved operator IDs later in `openassist setup wizard` while the install is still in standard mode, wizard now offers the matching `Full access for approved operators` switch and then the same Linux systemd filesystem choice instead of leaving the service boundary implicit
- the assistant identity captured here is the same global main-agent identity that `/profile` edits later

Review-before-save actions:

- `Save`
- `Edit runtime`
- `Edit assistant identity`
- `Edit provider`
- `Edit channel`
- `Edit timezone`
- `Abort`

If validation fails, quickstart now groups repair guidance by operator task:

- provider auth
- channel auth or routing
- timezone or time
- service or health
- access or operator IDs

Provider and channel guidance:

- OpenAI stays the standard API-key route.
- Codex stays the separate OpenAI account-login route.
- Codex does not ask for a custom base URL in normal quickstart or wizard flows.
- OpenAI and Codex fresh quickstart suggest GPT-6.2 Sol with `xhigh`; `Default` omits the reasoning parameter. Choices come from the exact route/model catalog. Older OpenAI Sol/Luna offer `none` through `max`; OpenAI GPT-6.2 Sol/Astra, GPT-6.3 Astra and Codex GPT-6 models exclude `none`. Saved IDs and effort, including omission, are retained. See [model compatibility](../providers/model-compatibility.md#gpt-6-settings-by-route).
- Leaving that quickstart choice on `Default` omits the effort parameter. It does not disable model-default reasoning, clear an independently saved execution mode, or disable opaque reasoning replay.
- If you choose Codex, quickstart guides the account-link flow after the daemon is healthy, prints the authorization URL, pauses so you can copy or open it on this host or another device, accepts either the full callback URL or a pasted code, and requires that linked account before the first reply can use the default provider.
- For Codex on a VPS or other remote host, quickstart now recommends the device-code flow first and keeps browser callback/manual paste as a fallback.
- After browser approval, the Codex flow now redirects to `http://localhost:1455/auth/callback`. If that localhost page cannot load on a VPS, copy the full URL from the browser address bar and paste it back into quickstart.
- A fresh quickstart that selects Codex now saves only the `codex-main` provider; it no longer keeps an unused seeded `openai-main` placeholder in the saved config.
- Codex account linking now only completes when OpenAssist has a chat-ready Codex/ChatGPT token auth handle. If the linked account is present but unusable for chat, quickstart keeps the issue in the account-linking flow instead of silently succeeding.
- Once the linked Codex auth is chat-ready and the daemon can confirm it, the final quickstart summary no longer keeps a stale pending account-link warning for the default provider.
- Once linked, Codex chat requests carry the OpenAssist runtime session id, account header, and top-level instructions payload expected by the upstream Codex backend, plus the upstream-aligned `/responses` fields that Codex currently requires such as `store=false`, `stream=true`, and a prompt-cache key derived from the session id. OpenAssist folds that upstream event stream back into the normal channel reply before Telegram or other channels see it. If `openassist auth status --provider codex-main` reports `Chat-ready auth: Yes` and chat still fails, treat that as a provider request issue rather than re-running setup blindly.
- Quickstart now also prints the exact host-side manual completion fallback:

```bash
openassist auth complete --provider codex-main --callback-url "<full callback URL>" --base-url http://127.0.0.1:3344
```

- If automatic browser launch is unavailable on a headless host, OpenAssist still prints the authorization URL and treats that as an account-linking step, not as a service failure.
- If completion still fails, quickstart now keeps the daemon/service result separate and reports a sanitized account-linking problem instead of a generic `status=500`.
- `openassist auth status --provider codex-main` now stays redacted while still showing whether the linked account is present, which auth method is active, whether the current auth is chat-ready, and the token expiry when known. The linked account state is stored encrypted in SQLite, and OpenAssist attempts automatic refresh before expiry and again on auth-style provider failures when a refresh token is available.
- If Codex auth is chat-ready and the daemon plus channel are healthy, remaining failures should now be investigated as upstream Codex request-contract problems rather than as login failures.
- Anthropic stays API-key-first for the fastest first reply; optional provider OAuth configuration still lives in `openassist setup wizard`.
- Azure Foundry quickstart asks for the Azure resource name, resource-host flavor, deployed deployment name, auth mode, and optional underlying model hint.
- Azure Foundry can use either an API key or Microsoft Entra host credentials. Entra uses `DefaultAzureCredential` on the host running `openassistd`; quickstart can also capture `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, and `AZURE_CLIENT_SECRET` when you want service-principal auth.
- Azure Foundry uses Azure resource-style `/openai/v1/` endpoints only and the Responses API only. If the deployment does not already exist or does not support Responses, chat fails as a deployment/model mismatch rather than as a generic login problem.
- OpenAI-compatible stays the custom API-compatible route.
- legacy `openai + oauth` configs still load, but new account-login installs should use `codex`.
- after provider OAuth is configured or when you want to re-link Codex later, use `openassist auth start --provider <provider-id> --device-code` on headless hosts or `--open-browser` as the fallback browser path
- Telegram defaults remain inline chat memory and inline responses unless you change them later
- Discord direct messages stay disabled unless you explicitly add `allowedDmUserIds`
- generated files can now be returned through the same Telegram, Discord, or WhatsApp chat when the active session can call `channel.send`
- targeted operator notifications stay bounded to `channels[*].settings.operatorUserIds`, and Discord also requires the same recipient in `allowedDmUserIds`
- OpenAI, Codex, Anthropic, and Azure Foundry can inspect inbound images; OpenAI-compatible providers will answer from text/captions only and tell you when image understanding is unavailable

Use the dedicated route pages when you need the detail behind any of those choices:

- OpenAI: [`docs/providers/openai.md`](../providers/openai.md)
- Codex: [`docs/providers/codex.md`](../providers/codex.md)
- Anthropic: [`docs/providers/anthropic.md`](../providers/anthropic.md)
- Azure Foundry: [`docs/providers/azure-foundry.md`](../providers/azure-foundry.md)
- OpenAI-compatible: [`docs/providers/openai-compatible.md`](../providers/openai-compatible.md)
- Telegram: [`docs/channels/telegram.md`](../channels/telegram.md)
- Discord: [`docs/channels/discord.md`](../channels/discord.md)
- WhatsApp MD: [`docs/channels/whatsapp-md.md`](../channels/whatsapp-md.md)

## 4. Validate lifecycle readiness

```bash
openassist doctor
openassist doctor --json
openassist service status
openassist service health
openassist channel status
openassist time status
```

`openassist doctor` reports:

- whether install state exists
- whether the install is repo-backed
- tracked ref and current commit
- config and env paths
- detected service manager
- configured access mode
- configured Linux systemd filesystem access when applicable
- whether enabled channels already have approved operator IDs
- whether in-chat `/access` switching is available yet
- the primary provider route, default model, and current reasoning/thinking state
- whether upgrade prerequisites are satisfied
- the next command you should run
- a healthy daemon already bound to the configured port is treated as success, not as a post-setup port-conflict warning

Text output is grouped as:

- `Ready now`
- `Needs action`
- `Next command`

`openassist doctor --json` keeps the grouped lifecycle structure for automation and now uses `version: 4` with per-item `stage` metadata, installation/activation details and the shared service-boundary context.

## 5. Send the first reply

After quickstart completes:

1. Open the configured Telegram, Discord, or WhatsApp destination.
2. Send a simple message.
3. Confirm the bot replies with readable formatting rather than one dense wall of text.
4. Send `/status` if you need local diagnostics without provider dependency.
5. Copy the `sender id` and `session id` from `/status` if you plan to configure approved operators or inspect actor-specific access later.

Channel-specific scope:

- Telegram supports private chats, groups, and forum topics
- Discord supports guild text channels, thread channels, and DMs
- WhatsApp MD supports private chats and groups
- supported documents in this release are text-like uploads such as `.txt`, `.md`, `.csv`, `.json`, `.yaml`, and `.log`

First-reply checklist:

- provider saved in config and API key saved in env file
- one enabled channel saved in config
- `openassist service health` succeeds, unless you intentionally skipped service checks
- `openassist doctor` reports upgrade-ready or tells you the next lifecycle fix to make
- if you chose full access, the right approved operator IDs are saved for that channel

Useful first-chat runtime commands:

- `/start` or `/help` for the general OpenAssist welcome and live machine-assistant summary
- `/capabilities` for the current provider/channel/tool boundary in this chat
- `/grow` for managed skills, helper tools, and durable extension guidance
- `/status` for local operational diagnostics without provider dependency
- `/status` now renders grouped sections so sender/session IDs, service boundary, tool-loop budget, and lifecycle guidance stay readable in chat

Access mode notes:

- standard mode keeps everyone at standard access until you deliberately elevate a listed operator
- full access still does not grant Unix `root`; it enables OpenAssist's `full-root` tool profile for approved operators
- on Linux, `Hardened systemd sandbox` is still the default service mode even when you choose full access, so package installs, `sudo`, and broader host writes may remain blocked until you explicitly choose `Unrestricted systemd filesystem access`
- `Unrestricted systemd filesystem access` only removes OpenAssist-added Linux systemd hardening; it does not fix broken hosts, read-only mounts, or missing passwordless `sudo`
- approved operators can use `/access full` or `/access standard` inside chat for their own current chat only
- `/status`, `/access`, `/capabilities`, and `openassist tools status` show both the access mode and the current service boundary so you can verify what the daemon can really do

If the bot does not reply:

```bash
openassist service logs --lines 200 --follow
openassist channel status
openassist auth status
```

WhatsApp only:

```bash
openassist channel qr --id whatsapp-main
```

If you want to inspect or extend durable growth from the host after the first reply:

```bash
openassist skills list
openassist growth status
```

## 6. Move to advanced configuration

Use the wizard when you need deeper changes:

```bash
openassist setup wizard \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env" \
  --install-dir "$HOME/openassist"
```

Wizard sections are labeled by operator task:

- basic runtime and defaults
- providers and model access
- channels and chat destinations
- scheduling and time
- advanced tools and security

Wizard runs post-save service and health checks by default. Use `--skip-post-checks` only when you intentionally want to defer validation.

## 7. Update safely

Start with a preview, then explicitly apply the update:

```bash
openassist update check
openassist update --dry-run
openassist update
```

The recorded installation method and track are preserved. Packaged installations use verified releases and their private runtimes; source installations build a separate candidate. An exact version stays pinned until explicitly changed. Source PR tracks require an explicit target on every update.

Preparation leaves the active service running. Activation stops the owned service, backs up config and persistent state, switches the application, and verifies build and instance identity. `--skip-restart` leaves activation unverified. Use `openassist update recover --dry-run` after interruption and `openassist rollback --dry-run` to inspect a compatible previous application. Rollback never restores an older conversation database automatically.

`openassist upgrade` remains a compatible alias. See [upgrade and rollback](upgrade-and-rollback.md) for recovery and [developer testing](developer-testing.md) for main, branch, PR and local workflows.

## Troubleshooting

For the central repair matrix, use `docs/operations/common-troubleshooting.md`.

Bootstrap stopped before quickstart:

```bash
openassist setup
```

Quickstart saved config but service checks were skipped or aborted:

```bash
openassist service install --install-dir "$HOME/openassist" --config "$HOME/.config/openassist/openassist.toml" --env-file "$HOME/.config/openassist/openassistd.env"
openassist service health
```

You want to inspect the install record before upgrading:

```bash
openassist doctor
```

Dry-run reports a detached checkout or missing build output:

```bash
bash scripts/install/bootstrap.sh --install-dir "$HOME/openassist"
```

## Source-Checkout Alternative

Installed commands are the primary operator path. For contributor workflows:

```bash
pnpm install
pnpm -r build
pnpm verify:all
pnpm --filter @openassist/openassist-cli dev -- setup quickstart --config openassist.toml --env-file ~/.config/openassist/openassistd.env --skip-service
```

Setup readiness rejects invalid bind addresses before network probing. If this blocks setup or repair, correct the address using the [invalid-bind-address guidance](common-troubleshooting.md#invalid-bind-address) and retry; valid addresses still receive normal port checks.

## Node 24 runtime migration

Current source builds require Node.js `>=24.24.0 <25`; packaged releases carry their own runtime. Existing source hosts on older Node versions must update both shell and service runtimes before using the new source release. Follow the [backup, service verification and rollback procedure](upgrade-and-rollback.md#node-24-runtime-migration); saved configuration, model IDs, credentials and conversations are preserved.


## Modernization compatibility

Fresh setup recommends Terra for OpenAI/Codex and Sonnet 5 for Anthropic, and prints named alternatives while accepting custom model IDs. OpenAI/Codex reasoning choices follow the selected model. Anthropic advanced thinking controls remain in wizard. Retired saved Codex models require an explicit edit; credentials and conversations are preserved.

Anthropic compatibility: the verified `claude-opus-4-5` alias retains manual `thinkingBudgetTokens` exactly like `claude-opus-4-5-20251101`. Quickstart preserves compatible saved thinking settings. If a selected model rejects them (for example, Sonnet 5 with an old manual budget), quickstart asks before resetting to provider defaults. The default answer is No, which returns to model selection so the operator can keep the previous model/settings. Saving remains subject to normal validation; wizard provides the full thinking editor.

Fresh OpenAI and Codex setups suggest `gpt-6.2-sol` with `xhigh`. Try `gpt-6.3-astra` for demanding work or `gpt-6.1-terra` for speed. Existing model IDs and saved effort, including omission, are preserved. Fresh Anthropic setups suggest `claude-opus-5-6`. Alternatives include `claude-sonnet-5-6`, `claude-fable-5-2` and `claude-haiku-5-5`. The catalog also recognizes `claude-mythos-5-2` for approved accounts. Use wizard for Astra/Luna, Opus 5.6/Fable 5.2, API/Azure Standard/Pro execution, or a new Claude output budget. Existing selections remain saved until explicitly changed. Check [model compatibility](../providers/model-compatibility.md) before carrying old thinking settings to a new model.

Anthropic onboarding asks for an optional Claude workspace ID (`wrkspc_...`). Enter it for a multi-workspace key; leave blank for a workspace-scoped key. Invalid IDs re-prompt. Existing Discord/Telegram bot tokens and WhatsApp pairing do not need replacement just because a model changes. See [provider/channel readiness](provider-channel-readiness.md).

## Ubuntu regression candidate

Fresh packaged onboarding now defaults to First-time setup using an explicit pending marker, and runs on the private Node without Git/npm/pnpm. A validated successful save clears pending onboarding. Post-start checks finalize activation only for the expected build and instance. Timezone confirmation immediately refreshes clock health. Generated service environments include the managed wrapper and selected Node directories.

See the [native reminder contract](../interfaces/scheduler-and-time.md#managed-one-shot-reminders) and [resolution matrix](../testing/ubuntu-live-test-resolution.md).

Model readiness also checks announced lifecycle dates. Deprecated models warn with a replacement/date; retired cataloged OpenAI, Claude and Codex selections block readiness until explicitly replaced. Saved IDs/settings are not rewritten, and compatible manual budgets remain intact. See the [full model catalog](../providers/model-compatibility.md).
