# Codex Auto Resume for Windows

<p align="center"><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a></p>

**Resume a Codex chat after your 5-hour limit resets.** Pick a chat before bed and write the next prompt. When your quota resets, the app checks that Codex can accept work and sends your prompt to the same chat.

For example, queue *“Continue fixing the failing tests, then run the full suite.”* If the weekly limit is still exhausted, the app waits. If delivery is unclear, it stops so you can check before sending again.

[Download for Windows x64](https://github.com/huang12chen/codex-auto-resume/releases/latest) · [Schedule a message](#schedule-a-message) · [Report an issue](https://github.com/huang12chen/codex-auto-resume/issues)

Keep your PC awake and unlocked with the assistant running in the system tray. No separate API key is required.

![Choose a Codex chat and schedule a follow-up for the next quota reset](assets/codex-auto-resume.gif)

[Download the 15-second demo (MP4)](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Auto-Resume.mp4) · Sample chat with a simulated quota reset and delivery.

## Start here

1. Install the Codex desktop app, sign in and open the chat you want to use.
2. Extract the **entire Windows ZIP** and run `Codex定时助手.exe`. The executable is unsigned. Use the release from this repository or build it yourself.
3. Open **Settings** and verify the connection and time zone. If the timer opens first, it keeps looking for Codex in the background. Click **Check connection** to scan now. Select `codex.exe` manually only if automatic detection fails.

The assistant uses your local Codex sign-in and cannot increase your limits. This is an independent project, unaffiliated with OpenAI.

![One of three scheduled messages delivered, with the next send two seconds after the reset](assets/screenshot-en.png)

## Schedule a message

Click **New task → Scheduled message**. Choose a local chat or paste its Codex deep link. The chat ID stays the same when you rename the chat or send another message. A fork or a new chat has its own ID.

![Pick a chat by name, project or ID](assets/guide-select-en.png)

**To schedule two more follow-ups** after the first prompt, follow these steps.

1. Click **Use reset time** to fill in the reported reset plus two seconds, or enter a time yourself.
2. Write the first instruction. Choose **+2 more**, review the follow-up message and click **Create and enable**.
3. After each confirmed delivery the assistant waits for Codex to report the next five-hour reset. If the time arrives late, the assistant keeps checking. Each follow-up is scheduled two seconds after that reset. A busy chat or exhausted weekly limit delays sending.

![Choose two extra follow-ups and edit both messages](assets/guide-schedule-en.png)

**+2 more means three sends in total.** The default is one send. Choose up to ten extra follow-ups. Only the first send includes images (up to eight PNG, JPEG or WebP files). Each schedule is independent. Avoid scheduling the same follow-up twice. Pause the task if you finish early, or turn on cancellation at the weekly reset.

## Watch a chat

Choose **Watch** if you want the assistant to stop on an explicit completion signal from Codex. Set the duration and continuation message. Watch cannot verify work quality. Fixed-count follow-ups do not check for completion.

![Watch options, weekly cancellation and activation](assets/guide-watch-en.png)

## What happens while you’re away?

- Leave the computer awake and unlocked. Closing the window keeps the assistant in the tray. Quitting stops scheduling. Press `Ctrl + Alt + Shift + S` to pause all tasks.
- The assistant rechecks quota and chat state before sending. The scheduled time is the earliest check. It waits for a running turn to finish. Approvals and unanswered questions need you.
- If the previous turn was interrupted before you scheduled your message, the new message can start a fresh turn. A later stop still blocks sending. **Reschedule** lets you choose a new time for an unsent message.
- An uncertain delivery will not be retried automatically. Check the chat before choosing **Confirm delivered**. Resume the remaining follow-ups manually.
- New installations start in English and use the computer's time zone. Change either in **Settings**. Drag the floating timer to move it, click to open the window or right-click to hide it.
- In **All**, choose **Clear completed** to remove sent and completed tasks together. History is kept. Tasks waiting for follow-ups stay on the list.
- **History** keeps the latest 500 records by default. You can filter, export or clear them. Tasks, images and history are stored under `%APPDATA%\CodexTimerAssistant`. Backups may retain old entries. The assistant does not store your Codex password or token.

Codex updates can change the local interfaces. Image delivery, long sessions and Windows configurations vary. Try one short message before leaving a task unattended.

## Update or uninstall

Quit the assistant from the system tray first. To update, extract the new ZIP into a separate folder and run the new executable. To uninstall, remove the extracted folder. Local tasks and settings remain in `%APPDATA%\CodexTimerAssistant`.

## Run from source

Use Node.js 22.12 or later.

```powershell
npm ci
npm test
npm start
```

[MIT license](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.md)
