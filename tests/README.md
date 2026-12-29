# Test scheduling and delivery

Run `npm ci` once from the repository root, then use `npm test` for the full suite.

| Scenario | Focused test |
| --- | --- |
| Follow-ups, paused tasks and uncertain delivery | `node --test tests/core.engine.test.mjs` |
| Five-hour and weekly quota recovery | `node --test tests/quota.recovery.test.mjs tests/weekly-cancel.test.mjs` |
| Finding Codex after startup | `node --test tests/adapter.integration.test.mjs` |
| Reading long chats | `node --test tests/rollout-reader.test.mjs` |

The tests simulate quota changes and delivery. They cannot establish that a real account will recover at a particular time. See the [headless UI checks](../scripts/README.md) to test the task editor.
