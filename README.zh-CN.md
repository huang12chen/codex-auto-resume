# Codex 自动续跑助手 Windows 版

<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong></p>

**睡前安排好，等 Codex 的 5 小时额度恢复，自动在原聊天里发「继续」。**

比如你想让 Codex 接着修测试，就选中那条聊天，写下「继续修复失败的测试，修好后跑一遍完整测试」。到点后助手会先核对额度和聊天状态。周额度仍然用尽就继续等，送达结果不明确就停下，避免重复发送。

[下载 Windows x64 压缩包 · v1.0.4](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip) · [安装步骤](#windows-安装) · [AI 安装指令](#让-ai-帮你安装) · [定时发送](#定时发送) · [反馈问题](https://github.com/huang12chen/codex-auto-resume/issues)

请保持电脑唤醒且未锁屏，助手可以留在托盘运行。无需另填 API 密钥。

![在原聊天安排下一条指令，等额度恢复后发送](assets/codex-auto-resume-zh-CN.gif)

[下载 15 秒英文演示视频（MP4）](https://raw.githubusercontent.com/huang12chen/codex-auto-resume/main/assets/Codex-Auto-Resume.mp4) · 图中使用示例聊天，模拟了额度刷新和消息送达。

## Windows 安装

**适用于 Windows x64，解压即可使用。** 无需安装 Node.js 或填写 API 密钥。先登录 Codex 桌面应用，打开要继续的聊天。

1. [直接下载 v1.0.4 Windows x64 压缩包](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip)。也可以在[最新版发布页](https://github.com/huang12chen/codex-auto-resume/releases/latest)展开 **Assets**，选择以 `Windows-x64.zip` 结尾的文件。**Source code** 是开发用的源码包。
2. 右键点击下载的 ZIP，选择「全部解压」，解压到一个新文件夹。请保留文件夹里的全部内容。
3. 打开解压目录，双击 **`Codex定时助手.exe`**。首次启动时界面显示 **Codex Timer Assistant**，可在 **Settings → Language** 里选「简体中文」。程序尚未签名，若 Windows 拦截，请先查看具体提示。

### 让 AI 帮你安装

<details>
<summary>展开并复制安装指令，发给 Codex 或其他能操作本机文件的 AI 助手</summary>

需要 AI 助手能在这台 Windows 电脑上下载和解压文件。安装完成后，你可以先检查文件夹，再自行启动程序。

```text
请在我的 Windows x64 电脑上安装 Codex Auto Resume。
只从以下 GitHub 接口获取最新稳定版：
https://api.github.com/repos/huang12chen/codex-auto-resume/releases/latest
在 assets 里找到唯一以 Windows-x64.zip 结尾的文件，
通过该文件的 browser_download_url 下载，跳过源码包。
对照该附件的 digest 核验 SHA-256。缺少校验值或不一致时停止。
完整解压到 %LOCALAPPDATA%\Programs\CodexAutoResume 下以版本号命名的新文件夹。
不要覆盖已有目录，不要更改现有任务、设置或系统安全选项。
确认目录中有 Codex定时助手.exe 和 resources\app.asar，
告诉我版本号、核验过的哈希值和程序完整路径。未签名程序由我自行启动。
不要打开聊天、创建任务或发送消息。
```

</details>

### 确认连接

在「任务计划」看到「已连接本机 Codex」和剩余额度后，去「连接与设置」核对计划时区。先打开助手也可以，它会在后台继续搜索 Codex。点「检查连接」可立即重扫，自动查找失败时再手动选择 `codex.exe`。

助手使用本机 Codex 登录状态，不能增加额度或绕过限制。本项目由第三方独立开发，与 OpenAI 无隶属关系。

![首次消息已送达，下一条安排在额度刷新后两秒](assets/screenshot.png)

## 定时发送

点「新建任务 → 定时发送」，从本机选择聊天，也可以粘贴深度链接。任务按聊天 ID 绑定，改名、继续发言都能沿用原聊天。分支和新聊天有自己的 ID。

![按名称、项目或 ID 选择本机聊天](assets/guide-select.png)

**举个例子**，你想先让 Codex 修测试，估计一次额度不够，还想再续两次。使用 1.0.4 时可以这样设。

1. 点「使用额度刷新时间」，自动填入刷新时间加 2 秒，也可手动指定。
2. 写好首次发送内容，选择「额外 2 次」，按需修改续发内容，点「创建并启用」。
3. 每次确认送达后，助手会等 Codex 返回下一次 5 小时额度刷新时间。暂时没返回就继续查询，拿到后安排在该时间加 2 秒。聊天还在运行或周额度耗尽时会继续等待。

![首次任务和两次续发的设置](assets/guide-schedule.png)

**额外 2 次就是总共发 3 次。** 默认只发一次，额外次数可选 0 到 10 次。图片只随首次消息发送，最多 8 张，支持 PNG、JPEG 和 WebP。每项定时任务独立执行，避免在同一聊天重复安排。提前完成可以暂停，也可以开启「周额度刷新后自动取消任务」。

## 持续看守

希望收到 Codex 的明确完成标记后自动停止，就用「持续看守」，设置时长和继续工作的指令。看守无法独立判断成果质量。定次续发只计算送达次数。

![看守时长、周额度取消及启用设置](assets/guide-watch.png)

## 离开电脑前

- 电脑要保持开机、唤醒且未锁屏。关闭主窗口后助手仍在托盘运行，退出助手会停止调度。按 `Ctrl + Alt + Shift + S` 暂停全部任务。
- 到点先核对聊天和额度，实际发送可能稍晚。遇到权限请求或需本人回答的问题会等待人工处理。
- 新建定时消息可以接在更早的中断回合之后。设好任务后再按停止，助手仍会拦截。遇到旧版留下的中断提示，点「重新定时」选择新时间再保存。
- 发送结果不确定时不会自动重发。先打开原聊天核实，再点「确认已送达」。如有剩余续发次数，手动恢复后才会继续。
- 首次安装默认英文，时区跟随当时的电脑设置，已有偏好保留。悬浮球可以拖动，单击打开助手，右键隐藏。
- 在「全部任务」中点「清理已完成」，可批量移除已发送和已完成的任务，保留执行记录。还有续发安排的任务会留在列表中。
- 执行记录可筛选、导出、清空，默认保留最近 500 条。任务、图片和记录存放在 `%APPDATA%\CodexTimerAssistant`，备份可能保留旧记录。助手不保存 Codex 账户密码或令牌。

Codex 更新可能改变接口。图片送达、长时间看守和不同 Windows 环境仍需实际验证，建议先试一条简单的文字消息。

## 更新和卸载

先从系统托盘退出助手。更新时把新版 ZIP 完整解压到新文件夹，再打开新版程序。卸载时删除解压目录即可，任务和设置仍保存在 `%APPDATA%\CodexTimerAssistant`。

## 从源码运行

使用 Node.js 22.12 或更新版本。

```powershell
npm ci
npm test
npm start
```

[MIT 许可](LICENSE) · [第三方声明](THIRD-PARTY-NOTICES.md)
