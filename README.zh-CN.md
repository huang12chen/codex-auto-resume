# Codex 自动续跑

[English](README.md) · **简体中文**

提前写好下一条指令。等额度恢复、聊天空闲，助手就会把它发到原来的 Codex 对话里。

[下载](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip) · [安装](#安装) · [15 秒英文演示](https://raw.githubusercontent.com/huang12chen/codex-auto-resume/main/assets/Codex-Auto-Resume.mp4)

![在原聊天中自动续发。演示使用模拟数据。](assets/codex-auto-resume-zh-CN.gif)

<a id="windows-安装"></a>

## 安装

[Windows x64 压缩包](https://github.com/huang12chen/codex-auto-resume/releases/download/v1.0.4/Codex-Timer-Assistant-1.0.4-Windows-x64.zip) · v1.0.4 · 暂未签名 · 无需 API 密钥

1. 登录 Codex 桌面应用。
2. 将压缩包完整解压到新文件夹，双击 `Codex定时助手.exe`。
3. 在 **Settings → Language** 选择简体中文，核对时区，确认任务页显示「已连接本机 Codex」。

<a id="让-ai-帮你安装"></a>

**也可以复制这句话给 AI 安装。**

```text
请校验并安装 GitHub 上 huang12chen/codex-auto-resume 的最新稳定版。
```

## 定时发送

点「新建任务 → 定时发送」，选好聊天，点「使用额度刷新时间」。写好指令，点「创建并启用」。

**夜间续跑**时，请保持电脑唤醒且未锁屏。周额度用尽时助手会继续等，送达不明确时会暂停，避免重复发送。

![原聊天的下一次发送计划](assets/screenshot.png)

<details>
<summary>选择聊天和设置续发</summary>

点「新建任务 → 定时发送」，从本机选择聊天，也可以粘贴深度链接。任务按聊天 ID 绑定，改名、继续发言都能沿用原聊天。分支和新聊天有自己的 ID。

![按名称、项目或 ID 选择本机聊天](assets/guide-select.png)

**示例**　首次发送后，再续发两次。

1. 点「使用额度刷新时间」，自动填入刷新时间加 2 秒，也可手动指定。
2. 写好首次发送内容，选择「额外 2 次」，按需修改续发内容，点「创建并启用」。
3. 每次确认送达后，助手会等 Codex 返回下一次 5 小时额度刷新时间。暂时没返回就继续查询，拿到后安排在该时间加 2 秒。聊天还在运行或周额度耗尽时会继续等待。

![首次任务和两次续发的设置](assets/guide-schedule.png)

**额外 2 次就是总共发 3 次。** 默认只发一次，额外次数可选 0 到 10 次。图片只随首次消息发送，最多 8 张，支持 PNG、JPEG 和 WebP。每项定时任务独立执行，避免在同一聊天重复安排。提前完成可以暂停，也可以开启「周额度刷新后自动取消任务」。

</details>

<details>
<summary>持续看守</summary>

希望收到 Codex 的明确完成标记后自动停止，就用「持续看守」，设置时长和继续工作的指令。看守无法独立判断成果质量。定次续发只计算送达次数。

![看守时长、周额度取消及启用设置](assets/guide-watch.png)

</details>

<details>
<summary>夜间续跑与常见问题</summary>

连接失败时，点「连接与设置 → 检查连接」。自动查找失败后再手动选择 `codex.exe`。


- 电脑要保持开机、唤醒且未锁屏。关闭主窗口后助手仍在托盘运行，退出助手会停止调度。按 `Ctrl + Alt + Shift + S` 暂停全部任务。
- 到点先核对聊天和额度，实际发送可能稍晚。遇到权限请求或需本人回答的问题会等待人工处理。
- 新建定时消息可以接在更早的中断回合之后。设好任务后再按停止，助手仍会拦截。遇到旧版留下的中断提示，点「重新定时」选择新时间再保存。
- 发送结果不确定时不会自动重发。先打开原聊天核实，再点「确认已送达」。如有剩余续发次数，手动恢复后才会继续。
- 首次安装默认英文，时区跟随当时的电脑设置，已有偏好保留。悬浮球可以拖动，单击打开助手，右键隐藏。
- 在「全部任务」中点「清理已完成」，可批量移除已发送和已完成的任务，保留执行记录。还有续发安排的任务会留在列表中。
- 执行记录可筛选、导出、清空，默认保留最近 500 条。任务、图片和记录存放在 `%APPDATA%\CodexTimerAssistant`，备份可能保留旧记录。助手不保存 Codex 账户密码或令牌。

Codex 更新可能改变接口。图片送达、长时间看守和不同 Windows 环境仍需实际验证，建议先试一条简单的文字消息。

</details>

<details>
<summary>更新、卸载与源码运行</summary>

## 更新和卸载

先从系统托盘退出助手。更新时把新版 ZIP 完整解压到新文件夹，再打开新版程序。卸载时删除解压目录即可，任务和设置仍保存在 `%APPDATA%\CodexTimerAssistant`。

## 从源码运行

使用 Node.js 22.12 或更新版本。

```powershell
npm ci
npm test
npm start
```

</details>

独立开源项目，使用你现有的 Codex 额度。演示中的额度刷新和送达为模拟。

[MIT 许可](LICENSE) · [第三方声明](THIRD-PARTY-NOTICES.md) · [反馈问题](https://github.com/huang12chen/codex-auto-resume/issues)
