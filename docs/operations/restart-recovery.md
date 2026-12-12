# Restart and Recovery

`runtime.context.autoCompact = false` makes queued/restarted context-maintenance work settle without provider calls; prior checkpoints and original history remain readable. Automatic candidates cannot adopt after the switch turns off. `/compact` is an explicit one-chunk operation with the same durable intent/adoption checks and cancellation; failure or interruption never implies completed work or silent background authorization. A hard process stop can leave pending intent: the existing bounded maintenance path may resume it on restart only when automatic compaction is enabled. Ordinary manual failures mark the intent failed and do not queue continuation. Retry explicitly after inspecting `/memory`; re-enable automatic mode through wizard if desired.

`0.2.5` context checkpoints persist contiguous message coverage, revision and source digest atomically. Restart reuses the validated checkpoint and original completed tool results; pending/failed summary generation cannot move the frontier or replay host actions. Durable context maintenance retries are bounded independently of chat/tool execution. Occupancy is marked stale until a new prepared request; inspect `/memory` for the durable frontier. See the [context engine](../architecture/context-engine.md).

Anthropic replay uses complete native tool turns only when every call has a retained result in the reconciled turn. After interrupted multi-tool execution, it falls back to completed normalized history without replaying unmatched calls or automatically executing unfinished work. Tool-limit explanations carry no tool-turn metadata, and older explanations with duplicate metadata retain their text on continuation. Durable audit rows and database compatibility remain unchanged.

During activation, daemon self-knowledge identifies the application actually running, even before the installation record is committed. The release track may briefly be unknown; later status snapshots read it from the matching successful record. Recovery must still use the lifecycle journal, not treat a candidate's startup identity as proof of successful activation.

Application updates now have a durable lifecycle journal separate from runtime message replay. `openassist update recover --dry-run` inspects interrupted activation. Rollback restores compatible application/runtime files without restoring an old database, so conversation and idempotency records remain current. See [upgrade/recovery](upgrade-and-rollback.md).

OpenAssist is designed so restart and reboot events do not silently lose durable intent.

Use `docs/operations/common-troubleshooting.md` when you want the operator-facing repair commands without reading the deeper restart model first.

The lifecycle commands in this repo now rely on the same persistent install and runtime state:

- bootstrap writes install state
- `openassist doctor` reads it to report readiness
- `openassist service install` refreshes service metadata and ownership without discarding operator data
- `openassist upgrade` updates the same record with the current known-good commit

## Durable Runtime State

OpenAssist persists the state needed for safe recovery:

- durable jobs and attempts
- idempotency keys
- scheduler cursors and run history
- tool invocation audit rows
- module and clock health records
- session bootstrap state used for runtime grounding, including the last-seen bounded self-knowledge snapshot for a chat

This is why restart safety is based on durable state, not in-memory retries.

## Startup Recovery Sequence

At daemon startup, OpenAssist restores runtime state and then brings services online in a restart-safe order.

High-level sequence:

1. load persisted runtime and auth state
2. verify security and path posture
3. run clock health checks
4. start channel adapters
5. start recovery and replay workers
6. start scheduler when the install is eligible to do so

Channel startup remains non-blocking for daemon health. A degraded connector can fail independently without taking the whole daemon health surface down.

## Setup and Service Recovery

Quickstart and wizard are intentionally recovery-first.

The beginner-facing repair entrypoint is now bare `openassist setup`, which opens the lifecycle hub on a TTY and lets the operator choose repair, advanced configuration, service actions, update planning, or file/status review without guessing the next lifecycle command.

Quickstart:

- strict mode offers retry or abort when service checks fail
- `--allow-incomplete` adds an explicit skip path
- wildcard bind addresses still probe through loopback URLs

Wizard:

- saves first, then runs post-save restart and health checks by default
- offers retry, skip, or abort on post-save failure
- can skip post-save checks only with `--skip-post-checks`

## Upgrade Recovery

`openassist upgrade` keeps recovery explicit:

- dry-run prints the full plan before mutation
- live upgrade records the rollback target
- live-upgrade failures after rollback-target capture trigger automatic rollback
- the command prints the next validation commands after both success and rollback

## Operator Verification

Lifecycle verification commands:

```bash
openassist doctor
openassist doctor --json
openassist service status
openassist service health
openassist time status
openassist scheduler status
```

`openassist doctor` now uses the same grouped lifecycle report as bootstrap, quickstart, wizard post-save checks, and upgrade dry-run. Use `openassist doctor --json` when you want the same readiness assessment in a machine-readable form.

The shared readiness output now also includes the Linux service boundary when applicable, so `openassist doctor` can warn when approved operators have full OpenAssist access but the daemon still runs inside the hardened systemd sandbox.

Human-readable lifecycle output now always uses:

- `Ready now`
- `Needs action`
- `Next command`

Chat-side diagnostics:

- send `/status` for local diagnostics without provider dependency
- `/status` shows the current sender ID, canonical session ID, effective access, current service boundary, local docs/config/install pointers, and self-maintenance limits
- approved operators can use `/access full` or `/access standard` for their own current chat only
- use `/profile` to inspect or update the same global assistant identity that quickstart now captures up front

## Incident Notes

Use `openassist doctor` when you are unsure whether the install is still coherent enough for setup changes or upgrade.

Use `openassist update --dry-run` to inspect the recorded method, track, restart behavior and retained application. A release installation does not require Git metadata. For an interrupted activation, first inspect `openassist update recover --dry-run`; preserve its operation journal and backup. For a damaged application or wrapper, follow [upgrade recovery](upgrade-and-rollback.md) before rerunning bootstrap over existing state.

Source checkouts with local changes must be preserved before migration. Source PR tracks require `--pr` or `--ref` on later updates. Broken source build output can require an explicit source bootstrap repair; this is separate from packaged-release recovery.

Setup readiness rejects invalid bind addresses before network probing. If this blocks setup or repair, correct the address using the [invalid-bind-address guidance](common-troubleshooting.md#invalid-bind-address) and retry; valid addresses still receive normal port checks.

## Node 24 runtime migration

Current source builds require Node.js `>=24.24.0 <25`; packaged releases carry their own runtime. Existing source hosts on older Node versions must update both shell and service runtimes before using the new source release. Follow the [backup, service verification and rollback procedure](upgrade-and-rollback.md#node-24-runtime-migration); saved configuration, model IDs, credentials and conversations are preserved.

When quickstart changes an Anthropic model, incompatible saved thinking settings now trigger an explicit reset-or-select-another-model prompt; compatible settings and saved Opus 4.5 aliases are preserved. See [quickstart](quickstart-linux-macos.md) for the guided repair flow.

## Ubuntu regression candidate

Restart recovers persisted one-shot intent once, with a visible original deadline when late. Saved prompt output survives retries. Recorded successful sends are not repeated; a crash during send becomes uncertain instead of being resent automatically. Generation retries are durable and bounded.

See the [native reminder contract](../interfaces/scheduler-and-time.md#managed-one-shot-reminders) and [resolution matrix](../testing/ubuntu-live-test-resolution.md).

Model recommendations: fresh OpenAI/Codex setup suggests GPT-6.1 Sol with xhigh; Anthropic suggests Opus 5.5. Updates and restarts preserve saved model IDs and tuning. Review [route-specific compatibility](../providers/model-compatibility.md) before explicitly changing models in `openassist setup wizard`; verify with `openassist doctor` and a real reply.

Model lifecycle checks preserve saved IDs while warning for announced deprecations and blocking retired cataloged models during readiness and requests. Choose a replacement explicitly through `openassist setup wizard`; service restart or credential relinking does not restore a retired model. Check the [route-specific model matrix](../providers/model-compatibility.md#other-endpoints-and-migration), including Codex GPT-5.5 on October 14 and Claude Sonnet 4.5 on November 30.
