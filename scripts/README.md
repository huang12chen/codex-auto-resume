# Desktop checks and troubleshooting

## Check the interface

From the repository root, run `npm ci` and then `npm run smoke`. The [UI check](ui-scene-smoke.cjs) uses Playwright with Microsoft Edge installed locally. It opens a headless browser, supplies sample chats and checks English and Chinese controls without sending messages to Codex.

Look in `artifacts/headless/` for screenshots and the test result.

## Recover a missing floating timer

Quit the assistant from the system tray. In the extracted Windows release, run [Try-Software-Rendering.cmd](Try-Software-Rendering.cmd) alongside the executable. It starts the app with GPU acceleration disabled for that launch. The script needs the full release folder.
