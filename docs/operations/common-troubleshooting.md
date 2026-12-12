# Common Troubleshooting

When automatic compaction is off, context/byte overflows intentionally block without generating a summary or retrying inference. Inspect `/memory`, send `/compact` for an explicit provider-backed bounded step, narrow the current input, or re-enable `runtime.context.autoCompact` in wizard. `/compact` accepts no arguments; busy chats ask you to wait. No eligible history makes no provider call. A failed/nonshrinking/stale/cancelled manual summary never claims success or silently queues continuation. Several explicit commands may be needed for a large backlog, and raw-source/irreducible-input bounds still apply.

The context behavior below is part of the signed [v0.2.5 release](../releases/v0.2.5.md); existing `v0.2.4` packages retain their shipped behavior until explicitly updated.

A smaller `maxRequestBytes` caps the prepared provider payload; raw-source reads/digest verification separately allow at least 32 MiB, or a larger supported request cap up to 64 MiB. Stored results within that allowance can reach bounded excerpt recovery without raising a 64 KiB wire cap. A raw-source read-limit error means an individual stored row is still too large: inspect `/memory`, use wizard to increase the explicit byte setting within supported bounds if appropriate, or request operator-assisted history repair. Original rows are preserved. Incomplete maintenance without safe progress now reports failure through the finite durable retry path instead of silently reporting success.

On `0.2.5` with long interrupted chats, bounded history reloads and maintenance reconcile orphan tool frames before compaction. This does not replay unfinished actions or delete history; raw rows remain in checkpoint digests. If context remains blocked, inspect `/memory` and the normal budget diagnostics below rather than deleting messages or retrying an uncertain host action automatically.

For context pressure on `0.2.5`, inspect `/status`, `/memory` or `openassist doctor`: compare serving-window provenance, input cap, output reservation, measured/estimated tokens and bytes. Use `openassist setup wizard` to repair an incorrect serving override or adjust cost caps. An oversized current request must be narrowed; it is not silently clipped. Failed/cancelled summaries retain history and completed tools; bounded maintenance retries never repeat actions. Rate limits, output exhaustion and attachment byte limits are separate. See the [context engine](../architecture/context-engine.md).

Older image backlogs can compact before full preparation; bounded catch-up may temporarily block inference while checkpoints advance through the durable queue. If a completed turn's source references/framing exceed the summary budget, use wizard to increase `summarySourceTokens` or the input cap within verified model limits. If summary output cannot accommodate the configured thinking budget, repair the Anthropic output/thinking combination explicitly; tuning is not automatically reset. Current requests above the resource guard still need narrowing. Original records remain available even when historical summary excerpts omit text.

After an Anthropic tool-round limit, send a narrower follow-up to continue from completed results; the source replay repair preserves the limit explanation without duplicating tool calls. Following interruption, incomplete native turns fall back to reconciled completed history. Inspect the completed work before requesting any unfinished action; replay does not automatically retry it. This repair needs no database migration and also handles earlier synthetic limit replies carrying duplicate metadata.

Anthropic source integration: if Claude tool requests fail with invalid tool-name errors, use a build containing the October 16 SDK/adapter repair; it translates canonical runtime names to valid API identifiers and preserves multi-tool turns/results. For Haiku 5.5 thinking errors, use adaptive thinking or disabled with low/medium/high, remove any manual budget, and review the total output limit in `openassist setup wizard`. Check `openassist auth status --provider anthropic-main` and `openassist doctor` for the selected route/model and auth readiness. Verify API credits and workspace access separately in the Claude Console when you choose to run live tests. Explicit provider endpoint/auth/workspace configuration governs requests; SDK debug logs and automatic tracing are disabled. See [Anthropic setup](../providers/anthropic.md) and [source validation evidence](../execplans/anthropic-integration-2026-10-16.md).

If a fresh packaged install reports `openassist: command not found`, open a new terminal or run `~/.local/bin/openassist setup`. The installer adds marked PATH blocks for Bash/Zsh, but preserves existing markers and symlinked profiles; inspect its printed profile guidance when a block was preserved.

If a named developer instance cannot see newly configured credentials, stop it and rerun the printed `openassist dev test` command. Only its dedicated env file is loaded for the foreground daemon. Host credentials are not inherited and build subprocesses do not receive the instance's credentials.

For an unavailable update check, retry `openassist update check` after checking GitHub/network availability. Discovery uses bounded public catalogues and local target selection; a missing entry, ambiguous ref, catalogue limit or blocked redirect never means the app is current and never selects a different target. Use a fully qualified source ref for branch/tag ambiguity. See [upgrade and rollback](upgrade-and-rollback.md) for the exact limits and signed-preparation boundary; do not disable destination or signature checks to bypass a failure.

Preview discovery and update checks use GitHub's unauthenticated API. On shared networks, HTTP 403 can mean its rate allowance is exhausted; `x-ratelimit-remaining: 0` confirms that case. Retry after the `x-ratelimit-reset` time. Fresh installation of a known published version with `--version 0.2.0-rc.1` uses direct signed assets instead of preview discovery; it stays pinned, and later update discovery still needs API access. Do not disable signature checks or treat an unavailable update check as "up to date".

For packaged installation failures, verify release availability and production signing provisioning; never bypass signatures. Use `openassist update --dry-run`, `openassist update recover --dry-run`, and `openassist rollback --dry-run` before mutation. Unverified activation requires expected-build health before completion. See [release maintenance](release-maintenance.md), [upgrade/recovery](upgrade-and-rollback.md), and [uninstall](uninstall.md).

Use this page when install, setup, service, or upgrade behavior feels unclear and you want one place to start.

The quickest repair command is:

```bash
openassist doctor
```

That command uses the same lifecycle model as bootstrap, setup, and upgrade, and it always ends with:

- `Ready now`
- `Needs action`
- `Next command`

If you prefer the beginner lifecycle menu instead of remembering the exact repair command, run:

```bash
openassist setup
```

On a TTY, that opens the lifecycle hub and lets you choose repair, service actions, update planning, or file-location review from one menu.

Route-specific references:

- provider guides: [`docs/providers/openai.md`](../providers/openai.md), [`docs/providers/codex.md`](../providers/codex.md), [`docs/providers/anthropic.md`](../providers/anthropic.md), [`docs/providers/azure-foundry.md`](../providers/azure-foundry.md), [`docs/providers/openai-compatible.md`](../providers/openai-compatible.md)
- channel guides: [`docs/channels/telegram.md`](../channels/telegram.md), [`docs/channels/discord.md`](../channels/discord.md), [`docs/channels/whatsapp-md.md`](../channels/whatsapp-md.md)
- config docs: [`docs/configuration/config-file-guide.md`](../configuration/config-file-guide.md), [`docs/configuration/config-reference.md`](../configuration/config-reference.md)

## `openassist` or `openassistd` is not found

What it usually means:

- the shell has not picked up the wrapper path yet
- you are in a new non-login shell that has not read the PATH snippet bootstrap added

What to run:

```bash
export PATH="$HOME/.local/bin:$PATH"
openassist --help
openassistd --help
```

If that works, start a new shell session and try again. If it does not, use the fallback wrapper path shown by bootstrap:

```bash
$HOME/.local/bin/openassist --help
```

If wrappers are genuinely missing or broken, rerun bootstrap:

```bash
bash scripts/install/bootstrap.sh --install-dir "$HOME/openassist"
```

## Bootstrap finished but did not run onboarding

What it usually means:

- bootstrap stayed non-interactive
- you passed `--non-interactive`
- stdin/stdout were not attached to a TTY

What to run next:

```bash
openassist setup
```

If you want the direct strict first-reply path instead:

```bash
openassist setup quickstart \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env"
```

## Bare `openassist setup` says it requires TTY

What it means:

- the lifecycle hub is interactive by design
- non-TTY runs do not mutate anything

Use one of the scriptable paths instead:

```bash
openassist setup quickstart --install-dir "$HOME/openassist" --config "$HOME/.config/openassist/openassist.toml" --env-file "$HOME/.config/openassist/openassistd.env"
openassist setup wizard --install-dir "$HOME/openassist" --config "$HOME/.config/openassist/openassist.toml" --env-file "$HOME/.config/openassist/openassistd.env"
```

If you already know the config or env file lives somewhere else, keep those explicit paths in the command you run.

## Setup saved, but service or health checks failed

What it usually means:

- the service is not installed yet
- the daemon restarted but health is still failing
- the configured bind URL, channel auth, or provider auth still needs attention

What to run:

```bash
openassist service install --install-dir "$HOME/openassist" --config "$HOME/.config/openassist/openassist.toml" --env-file "$HOME/.config/openassist/openassistd.env"
openassist service restart
openassist service health
openassist doctor
```

If you need logs while the service is starting:

```bash
openassist service logs --lines 200 --follow
```

## The bot does not reply in chat

What it usually means:

- provider auth is missing or invalid
- Codex was selected as the default provider but its account login was not completed yet
- the service is unhealthy
- the channel is not configured for the chat you are testing
- WhatsApp still needs a QR link

What to run:

```bash
openassist service health
openassist channel status
openassist auth status
openassist doctor
```

WhatsApp only:

```bash
openassist channel qr --id whatsapp-main
```

In chat, use:

- `/status` for local diagnostics without depending on provider health
- `/capabilities` for the current provider/channel/tool boundary
- `/grow` for managed skills and helper-tool status

Deeper route docs:

- OpenAI: [`docs/providers/openai.md`](../providers/openai.md)
- Codex: [`docs/providers/codex.md`](../providers/codex.md)
- Anthropic: [`docs/providers/anthropic.md`](../providers/anthropic.md)
- Azure Foundry: [`docs/providers/azure-foundry.md`](../providers/azure-foundry.md)
- OpenAI-compatible: [`docs/providers/openai-compatible.md`](../providers/openai-compatible.md)
- Telegram: [`docs/channels/telegram.md`](../channels/telegram.md)
- Discord: [`docs/channels/discord.md`](../channels/discord.md)
- WhatsApp MD: [`docs/channels/whatsapp-md.md`](../channels/whatsapp-md.md)

## Azure Foundry auth or deployment keeps failing

What it usually means:

- the Azure resource name or endpoint flavor is wrong
- the deployment name in `defaultModel` does not exist on that resource
- the deployment is not Responses-compatible
- Entra host credentials are missing or incomplete on the machine running `openassistd`

What to run:

```bash
openassist auth status --provider azure-foundry-main
openassist setup show --config "$HOME/.config/openassist/openassist.toml"
openassist doctor
```

What to check:

- `auth status` shows `Active auth: API key` or `Active auth: Entra ID`
- the saved provider uses `type = "azure-foundry"`
- `resourceName`, `endpointFlavor`, and `defaultModel` match the real Azure resource host and deployed deployment name
- if you use Entra service-principal auth, either all of `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, and `AZURE_CLIENT_SECRET` are set, or none of them are set because you are relying on Azure CLI login or managed identity instead
- if the deployment name hides the model family, set `underlyingModel` so setup validation can give better reasoning and compatibility hints

Azure Foundry does not use linked-account storage or `openassist auth start/complete`. If auth is correct but chat still fails, treat that as a resource or deployment problem, not an account-link problem.

## Codex provider is configured but account login is not complete

What it usually means:

- quickstart or wizard saved a `codex` provider entry
- the linked OpenAI account was skipped or expired
- the provider route is correct, but the account-login step is not finished

What to run:

```bash
openassist auth start --provider codex-main --device-code
openassist auth status
openassist doctor
```

If you used a different provider ID, substitute that instead of `codex-main`.

On a VPS or other remote host, `--device-code` is the recommended Codex login path. `--open-browser` remains available as the fallback browser/manual path, and missing local browser launchers are no longer treated as fatal errors.

The normal Codex browser redirect is now:

```text
http://localhost:1455/auth/callback
```

On a VPS or other remote host, that localhost page may not load in the browser you used for approval. That is still fine: copy the full URL from the browser address bar and paste it back into quickstart, or complete the flow manually:

```bash
openassist auth complete --provider codex-main --callback-url "<full callback URL>" --base-url http://127.0.0.1:3344
```

Important:

- `codex` is the separate OpenAI account-login route
- `openai` remains the API-key route
- new account-login installs should use `codex`, not a new mixed `openai + oauth` provider

If you are scripting the completion step and already have the values split out, the older path still works:

```bash
openassist auth complete --provider codex-main --state <state> --code <code> --base-url http://127.0.0.1:3344
```

If the daemon is already healthy but the login still does not finish, treat that as an auth-completion problem, not a service failure. OpenAssist should now surface a sanitized account-linking error with safe upstream detail when available.

Codex-specific setup guide:

- [`docs/providers/codex.md`](../providers/codex.md)

`openassist auth status --provider codex-main` remains redacted, but it should now tell you:

- whether the linked account exists
- which auth method is active when a linked account is loaded
- whether the current auth handle is chat-ready
- the token expiry if OpenAssist knows it
- a redacted status detail when the account is stored but not usable for chat

That linked-account state is stored as encrypted OAuth material in SQLite rather than as a plain file, and OpenAssist attempts automatic refresh before expiry and again on auth-style provider failures when a refresh token is available.

If quickstart was truly fresh and you chose Codex, the saved config should contain only `codex-main`. If you still see a stray `openai-main` on a fresh first-run path, that is a setup bug rather than intended compatibility behavior.

If the linked account is present and `openassist auth status --provider codex-main` reports that the auth is chat-ready, the final quickstart summary and reachable `openassist doctor` output should no longer show the default Codex pending account-link warning. If that warning survives after a healthy daemon restart, treat it as stale lifecycle output or a mismatched binary rather than as proof that the login is incomplete.

## Codex auth is chat-ready, but chat still fails

What it usually means:

- account login is complete
- service and channel health are fine
- the Codex backend rejected the provider request itself

What to run:

```bash
openassist auth status --provider codex-main
openassist service health
openassist channel status
openassist service logs --lines 250
```

What to look for:

- `Chat-ready auth: Yes`
- healthy service and channel state
- a provider error mentioning a Codex upstream request failure or a safe upstream request id

If auth is chat-ready and the service is healthy, do not treat that as a missing-auth problem. It is a provider request issue, and relinking the account blindly is unlikely to help.

Current Codex request truth:

- linked-account auth is stored as encrypted OAuth state in SQLite
- OpenAssist attempts refresh automatically before expiry and again on auth-style failures when possible
- the Codex provider now sends the runtime session id, account header, top-level instructions payload, and the upstream-aligned `/responses` fields Codex currently requires, including `store=false`, `stream=true`, and a prompt-cache key derived from the session id
- OpenAssist folds the returned Codex event stream back into a normal channel reply, so a healthy auth status plus a failing chat request should still be treated as a provider transport/contract issue
- if the backend still rejects the request after auth is chat-ready, focus on the provider request failure detail and safe request id instead of restarting setup blindly

## I cannot tell which provider reasoning setting is active

What it usually means:

- reasoning effort was left on the safe default and nothing is being sent
- the current primary provider is different from the one you edited
- the configured model does not support the selected reasoning or thinking field, so OpenAssist is omitting it safely

What to run:

```bash
openassist doctor
openassist doctor --json
openassist setup wizard
```

What to look for:

- `Primary provider`
- `Provider model`
- `Provider tuning`

Current operator story:

- OpenAI quickstart and wizard both expose `reasoningEffort`
- Codex quickstart and wizard both expose `reasoningEffort`
- Azure Foundry quickstart and wizard both expose `reasoningEffort`
- OpenAI and Codex both support `low`, `medium`, `high`, and `xhigh`
- Azure Foundry supports `low`, `medium`, `high`, and `xhigh` when the underlying model family supports Responses reasoning
- Anthropic `thinkingMode`, `thinkingEffort`, and legacy `thinkingBudgetTokens` stay wizard-editable
- OpenAI-compatible stays provider-default only

## Full access is not working

What it usually means:

- the install is still in standard mode
- approved operator IDs were not configured for the current channel
- you are testing from a sender ID that is not listed
- on Linux, the daemon service is still using the hardened systemd sandbox
- the live service boundary is unknown because you are testing from a manual or dev run instead of the installed service

What to check:

1. In chat, run `/status` and copy the `sender id` and `session id`.
2. Run:

```bash
openassist policy-get --session <channelId>:<conversationKey> --sender-id <sender-id> --json
openassist tools status --session <channelId>:<conversationKey> --sender-id <sender-id>
openassist doctor
```

   Check the `service boundary` lines in `/status` or `openassist tools status`. If you need package installs, `sudo`, or broader host writes on Linux, `configured=hardened` or `effective=hardened` means the daemon is still running inside the default systemd sandbox even if the chat session is `full-root`.

3. If needed, return to:

```bash
openassist setup wizard
```

and update the channel's approved operator IDs or access mode. If you add approved operator IDs there while the install is still in standard mode, wizard now prompts to enable `Full access for approved operators` immediately instead of leaving filesystem access workspace-only silently.

4. If Linux full access is correct but package installs or wider host writes are still blocked, switch the Linux daemon to `Unrestricted systemd filesystem access` in wizard or set `[service].systemdFilesystemAccess = "unrestricted"` and then reinstall the service:

```bash
openassist service install \
  --config "$HOME/.config/openassist/openassist.toml" \
  --env-file "$HOME/.config/openassist/openassistd.env"
openassist service restart
openassist tools status --session <channelId>:<conversationKey> --sender-id <sender-id>
```

5. If the host itself is unhealthy, OpenAssist access changes will not fix it. Read-only mounts, broken package state, or missing passwordless `sudo` still need host-level repair.

## Legacy repo-local layout migration stopped

What it means:

- OpenAssist found the old default repo-local operator layout
- the target home-state paths were not empty or otherwise safe to merge automatically

What to do:

1. Run:

```bash
openassist doctor
```

2. Look for the `Legacy repo-local operator state` item under `Needs action`.
3. Move or back up the conflicting target files under:

```text
~/.config/openassist/
~/.local/share/openassist/
```

4. Re-run:

```bash
openassist setup
```

Automatic migration only handles the recognized old default layout:

- `<installDir>/openassist.toml`
- `<installDir>/config.d`
- `<installDir>/.openassist`

If your old layout used custom paths, keep using explicit `--config` and `--env-file` values or migrate it manually.

## `openassist upgrade --dry-run` says to fix something before updating

What it usually means:

- the checkout has real local code changes
- a source installation is damaged or missing its Git metadata (packaged releases do not require Git)
- the install still needs legacy-layout migration first
- required build output or helper binaries are missing

Start with:

```bash
openassist doctor
openassist update --dry-run
```

Interpret the result like this:

- `safe to continue`: run `openassist upgrade`
- `fix before updating`: resolve the reported blockers, then rerun dry-run
- `rerun bootstrap instead`: treat the install as damaged or incomplete and reinstall/repair via bootstrap

If the repo has local code changes and you want to keep them, commit or stash them first. If the checkout is no longer trustworthy, use bootstrap instead of forcing upgrade.

## A PR install says the next upgrade needs `--pr` or `--ref`

What it means:

- this install was created from a PR track such as `install.sh --pr 123` or `bootstrap.sh --pr 123`
- OpenAssist recorded `refs/pull/<n>/head` as the tracked ref
- later upgrades are intentionally explicit for PR tracks so they do not drift silently

What to run:

```bash
openassist doctor
openassist update --dry-run --pr 123
openassist upgrade --install-dir "$HOME/openassist" --pr 123
```

If you are done testing that PR and want to move the install back to the normal release track:

```bash
openassist update --dry-run --ref main
openassist upgrade --install-dir "$HOME/openassist" --ref main
```

Branch-track installs are different:

- `--ref feature/my-branch` continues following that branch normally
- only PR tracks force the next upgrade target to stay explicit

## You are unsure which files OpenAssist is using

Run:

```bash
openassist doctor
```

and:

```bash
openassist setup
```

Then choose `Show file locations and lifecycle status`.

Fresh installs now use the home-state layout by default:

- config: `~/.config/openassist/openassist.toml`
- overlays: `~/.config/openassist/config.d`
- env file: `~/.config/openassist/openassistd.env`
- install state: `~/.config/openassist/install-state.json`
- runtime data: `~/.local/share/openassist/data`
- runtime logs: `~/.local/share/openassist/logs`
- managed skills: `~/.local/share/openassist/skills`
- managed helper tools: `~/.local/share/openassist/data/helper-tools`

The repo-root `openassist.toml` file is a source-development sample, not the default installed config path.


## OpenAssist created a file but only mentioned a path instead of sending it back

What it usually means:

- the current chat session was not allowed to call `channel.send`
- the current channel adapter could not return outbound files
- the file path failed the current session file-read boundary before runtime could stage it

What to check:

```bash
openassist tools status --session <channelId:conversationKey> --sender-id <sender-id>
```

Look for:

- `outboundFileRepliesAvailable`
- `operatorNotifyAvailable`
- delivery notes explaining whether the active chat can return files or only normal text replies

If the issue is proactive notify instead of same-chat file reply, also verify:

- `channels[*].settings.operatorUserIds` contains the exact recipient ID
- on Discord, `allowedDmUserIds` also contains that same recipient ID

## Invalid bind address

If setup or doctor reports `runtime.bind_address_invalid`, enter a valid IP address or hostname, such as `127.0.0.1` or `localhost`. Invalid addresses are rejected before network probing, so they do not wait for DNS or produce a secondary port-availability error. Valid addresses still receive the normal bind/port check. Use `openassist setup` to repair the configuration, then run `openassist doctor`.


## Node 24 runtime migration

Current source builds require Node.js `>=24.24.0 <25`; packaged releases carry their own runtime. Existing source hosts on older Node versions must update both shell and service runtimes before using the new source release. Follow the [backup, service verification and rollback procedure](upgrade-and-rollback.md#node-24-runtime-migration); saved configuration, model IDs, credentials and conversations are preserved.


## Retired models and thinking validation

A linked Codex account can be chat-ready while its saved model is retired. `provider.codex_model_retired` blocks readiness for `gpt-5.4` (replacement `gpt-6.1-sol`) and `gpt-5.4-mini` (replacement `gpt-6-luna`). Run `openassist setup wizard`, edit the provider, explicitly enter the replacement, save, and verify `openassist doctor`. OpenAssist never silently substitutes a saved model.

For Sonnet 5 or Opus 5, remove `thinkingBudgetTokens` and choose adaptive thinking in wizard. Budget-only settings retain manual meaning on supported older models. If schema validation prevents opening wizard, back up the TOML, remove the conflicting fields directly, and run `openassist config validate` before restarting. Unknown/custom models omit unverified OpenAI reasoning effort; explicit unverified `reasoningMode` and unsupported Anthropic thinking settings fail validation. See [model compatibility](../providers/model-compatibility.md).

For a rejected GPT-6 reasoning choice, check the route as well as the model: OpenAI Astra and all Codex GPT-6 models exclude `none`; Azure Astra includes it with the correct underlying-model hint. Codex rejects `reasoningMode` entirely. Choose Default or a supported effort, and use Standard/Pro only on a cataloged OpenAI API or Azure model. Azure deployment names alone cannot enable these settings.

Anthropic compatibility: the verified `claude-opus-4-5` alias retains manual `thinkingBudgetTokens` exactly like `claude-opus-4-5-20251101`. Quickstart preserves compatible saved thinking settings. If a selected model rejects them (for example, Sonnet 5 with an old manual budget), quickstart asks before resetting to provider defaults. The default answer is No, which returns to model selection so the operator can keep the previous model/settings. Saving remains subject to normal validation; wizard provides the full thinking editor.

For Opus 5.5/Fable 5.1/Mythos 5.1, choose Default/adaptive and remove manual budgets or disabled thinking. If high-effort replies exhaust the output allowance, increase maxOutputTokens explicitly in wizard or reduce effort; thinking consumes that allowance too. Signed thinking is replayed unchanged with a provider-side stale-block drop policy. Custom Anthropic gateways must accept the documented binding-controls beta header for these models.

For Anthropic `anthropic-workspace-id is required`, set the provider workspaceId through setup or TOML using the workspace that the key may access. An expired key needs replacement; repeated account-link attempts will not renew it. GPT model updates alone do not require channel re-pairing. See [auth and channel readiness](provider-channel-readiness.md).

## September 28 installer and scheduling regressions

A fresh packaged install records pending onboarding and defaults to First-time setup even though a config skeleton exists. Successful validated setup clears it. Older unmarked installs use an exact untouched-default comparison; customized or invalid files lead to repair and are never overwritten by detection. Packaged setup needs its private Node, not Git/npm/pnpm; explicit source installation retains prerequisite installation.

The public pipe keeps stdin attached to the script until the file-backed bootstrap handoff. After service startup, setup verifies both expected build and runtime instance before finalizing activation. If doctor reports unverified activation on a reachable service, run `openassist update recover --yes`; if stopped, first run `openassist service start`. Recovery dry runs remain read-only and report pending verification.

Timezone confirmation refreshes the latest clock result immediately. A remaining degraded/unhealthy clock needs its underlying clock source repaired. Service units and launchd wrappers now include the managed command directory and selected Node directory in PATH; regenerate service configuration through setup/service commands if an older unit lacks them.

Use [native reminders](../interfaces/scheduler-and-time.md#managed-one-shot-reminders). An expired creation deadline requires an explicit new deadline. An uncertain send must be inspected in chat before rescheduling. A tool-round cutoff can include completed task IDs: list or cancel those tasks instead of creating duplicates.

For GPT-6.1 Sol, OpenAI/Codex reject reasoning effort none and OpenAI tools require Responses. Azure uses the underlying-model hint and its separate verified controls, not a model-like deployment name. Generic endpoints require the backend's own served model ID. Sonnet 5.5 rejects disabled/manual thinking; use adaptive or explicitly select another compatible model. Fresh Anthropic setup recommends Opus 5.5; changing model IDs never repairs missing credentials. See [model compatibility](../providers/model-compatibility.md).

Model retirement is separate from credential readiness. `openassist doctor`, setup readiness and status surface exact-route lifecycle notices; retired OpenAI/Claude/Codex IDs require an explicit model edit and provider requests stop before transport. Deprecated IDs warn until their announced date. GPT-5.5 retires from Codex October 14 but remains on the API; Claude Sonnet 4.5 retires November 30. Back up TOML, use `openassist setup wizard`, and explicitly reset incompatible thinking only after choosing a replacement. A schema-valid saved ID can still be retired. Check the [dated model matrix](../providers/model-compatibility.md#other-endpoints-and-migration); Azure/generic schedules are not inferred from direct-vendor schedules.
