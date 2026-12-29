# Codex Auto Resume

**English** · [Simplified Chinese](README.zh-CN.md)

Schedule a prompt to continue the same Codex chat after your 5-hour usage limit resets.

[Download](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip) · [Install](#install) · [15-second demo](https://raw.githubusercontent.com/huang12chen/codex-auto-resume/main/assets/Codex-Auto-Resume.mp4)

![Resume the same Codex chat after a quota reset. The demo uses sample data.](assets/codex-auto-resume.gif)

<a id="install-on-windows"></a>

## Install

[Windows x64 ZIP](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip) · v1.0.4 · Unsigned · No API key required

1. Sign in to the Codex desktop app.
2. Extract the entire ZIP into a new folder. Open the application starting with `Codex` next to the `resources` folder.
3. Look for **Connected to Codex** on **Tasks**. Check your time zone in **Settings**.

<a id="install-with-an-ai-agent"></a>

**Prefer an AI agent?** Copy this prompt.

```text
Verify and install the latest GitHub release of huang12chen/codex-auto-resume.
```

## Schedule a message

Choose **New task → Scheduled message**, pick a chat and click **Use reset time**. Write your prompt and click **Create and enable**.

**Running overnight?** Keep your computer awake and unlocked. The app checks quota and chat status before sending. If delivery is unclear, it pauses.

![A scheduled follow-up in the original chat](assets/screenshot-en.png)

<details>
<summary>Choose a chat and schedule follow-ups</summary>

Click **New task → Scheduled message**. Choose a local chat or paste its Codex deep link. The chat ID stays the same when you rename the chat or send another message. A fork or a new chat has its own ID.

![Pick a chat by name, project or ID](assets/guide-select-en.png)

To send two follow-ups after your first prompt, follow these steps.

1. Click **Use reset time** to fill in the reported reset plus two seconds, or enter a time yourself.
2. Write the first instruction. Choose **+2 more**, review the follow-up message and click **Create and enable**.
3. After each confirmed delivery the assistant waits for Codex to report the next five-hour reset. If the time arrives late, the assistant keeps checking. Each follow-up is scheduled two seconds after that reset. A busy chat or exhausted weekly limit delays sending.

![Choose two extra follow-ups and edit both messages](assets/guide-schedule-en.png)

**+2 more means three sends in total.** The default is one send. Choose up to ten extra follow-ups. Only the first send includes images (up to eight PNG, JPEG or WebP files). Each schedule is independent. Avoid scheduling the same follow-up twice. Pause the task if you finish early, or turn on cancellation at the weekly reset.

</details>

<details>
<summary>Watch a chat</summary>

Choose **Watch** if you want the assistant to stop on an explicit completion signal from Codex. Set the duration and continuation message. Watch cannot verify work quality. Fixed-count follow-ups do not check for completion.

![Watch options, weekly cancellation and activation](assets/guide-watch-en.png)

</details>

<details>
<summary>Overnight automation and troubleshooting</summary>

If Codex is offline, open **Settings → Check connection**. Select `codex.exe` only if automatic detection fails. If your weekly quota is exhausted, the scheduler waits for it to recover.


- Leave the computer awake and unlocked. Closing the window keeps the assistant in the tray. Quitting stops scheduling. Press `Ctrl + Alt + Shift + S` to pause all tasks.
- The assistant rechecks quota and chat state before sending. The scheduled time is the earliest check. It waits for a running turn to finish. Approvals and unanswered questions need you.
- If the previous turn was interrupted before you scheduled your message, the new message can start a fresh turn. A later stop still blocks sending. **Reschedule** lets you choose a new time for an unsent message.
- An uncertain delivery will not be retried automatically. Check the chat before choosing **Confirm delivered**. Resume the remaining follow-ups manually.
- New installations start in English and use the computer's time zone. Change either in **Settings**. Drag the floating timer to move it, click to open the window or right-click to hide it.
- In **All**, choose **Clear completed** to remove sent and completed tasks together. History is kept. Tasks waiting for follow-ups stay on the list.
- **History** keeps the latest 500 records by default. You can filter, export or clear them. Tasks, images and history are stored under `%APPDATA%\CodexTimerAssistant`. Backups may retain old entries. The assistant does not store your Codex password or token.

Codex updates can change the local interfaces. Image delivery, long sessions and Windows configurations vary. Try one short message before leaving a task unattended.

</details>

<details>
<summary>Updates, removal and source builds</summary>

## Update or uninstall

Quit the assistant from the system tray first. To update, extract the new ZIP into a separate folder and run the new executable. To uninstall, remove the extracted folder. Local tasks and settings remain in `%APPDATA%\CodexTimerAssistant`.

## Run from source

Use Node.js 22.12 or later.

```powershell
npm ci
npm test
npm start
```

</details>

Independent of OpenAI. The demo uses simulated quota and delivery data.

[MIT license](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.md) · [Report an issue](https://github.com/huang12chen/codex-auto-resume/issues)
