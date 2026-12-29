# How a scheduled message reaches Codex

1. [The main process](main.cjs) accepts requests from the desktop window through the [IPC guard](ipc-guard.cjs).
2. [Task validation](core/validation.mjs) checks the schedule and chat ID. [The store](core/store.mjs) persists the task and its delivery records.
3. [The scheduler](core/engine.mjs) checks the chat and quota before sending. [The Codex adapter](adapters/codex.mjs) connects to the local CLI and reads chat activity through the [history reader](adapters/rollout-reader.mjs).
4. After delivery, any remaining follow-ups wait for a new five-hour reset time. An uncertain delivery requires user confirmation.

Start with [quota recovery tests](../tests/quota.recovery.test.mjs) for reset timing and [engine tests](../tests/core.engine.test.mjs) for delivery and duplicate prevention.
