# Composer screenshot · 聊天框截图

A DeepSeek Harness (DSH) plugin that adds region and full-screen screenshot capture to the composer, inserting the result into the current session draft as a lossless PNG.

为 DeepSeek Harness（DSH）输入框增加截图功能，支持选取区域与全屏，并把结果以无损 PNG 加入当前会话草稿。

## Features · 功能

- **Capture from the composer** — click the viewfinder button in the composer toolbar, then choose **Select region** or **Full screen**.
- **Lossless PNG drafts** — the capture is attached to the current draft immediately and can be removed before sending.
- **Drag to other apps** — drag the draft thumbnail into apps such as QQ.
- **Custom shortcuts** — defaults are `Ctrl+S` for a region and `Ctrl+D` for full screen. Choose **Customize shortcuts…** in the menu to change or reset them.
- **Windows global shortcuts** — optionally enable system-wide shortcuts (default `Ctrl+Alt+S` / `Ctrl+Alt+D`). While DSH is in the background, capture adds the image to the draft and brings the composer forward. This mode is available on Windows only.

## Install · 安装

Install from the GitHub repository:

```sh
dsh plugin --profile desktop add github:Caelumvryne/dsh-plugin-composer-screenshot
```

Use your profile name in place of `desktop` when needed. You can also download the prebuilt tarball from the [GitHub Releases](https://github.com/Caelumvryne/dsh-plugin-composer-screenshot/releases) page and install it from its archive link. After installation, open a new session and look for the viewfinder button in the composer toolbar.

## Usage · 使用

1. Open a session and click the viewfinder button in the composer toolbar.
2. Choose **Select region** and drag over the area to capture, or choose **Full screen**.
3. The capture appears as a draft image. Send it normally, or drag its thumbnail into another app.

### Global shortcuts on Windows · Windows 全局快捷键

Open the viewfinder menu and enable the global shortcuts option. The defaults are `Ctrl+Alt+S` (region) and `Ctrl+Alt+D` (full screen); both can be changed in the same menu. If another program already owns the combination, choose a different one or disable the option. Global shortcuts require DSH to remain running.

## Requirements and limitations · 要求与限制

- DSH `0.3.0-rc.4` or a compatible `0.3.x` release (declared as `engines.dsh: ^0.3.0-rc.4`).
- Screen capture is supported on Windows (bundled `bin/win32/hotkeys.exe` helper) and macOS (`screencapture`). Global shortcuts are Windows-only.
- The plugin does not upload screenshots anywhere. Images stay in the DSH session draft and are sent only when you send the message.
- The packaged `bin/win32/hotkeys.exe` is built from the C# sources under `src/`.

## Privacy · 隐私

Screenshot data is captured locally on the machine running DSH and returned to the DSH client over an owner-authenticated local route. The plugin contains no telemetry, analytics, or third-party network calls.

截图在本机完成，并通过仅限所有者访问的本地 DSH 路由返回客户端。插件不含遥测、统计或第三方网络请求，也不会主动上传截图。

## Source layout · 源码结构

| Path | Purpose |
| --- | --- |
| `index.js` | Packaged Host entry (minified). |
| `client.js` | Packaged Web client entry (minified). |
| `src/index.source.js` | Readable Host source. |
| `src/client.source.js` | Readable Web client source. |
| `src/capture.cs` | Single-capture Windows helper source. |
| `src/hotkeys.cs` | Windows global-hotkey and capture helper source. |
| `bin/win32/hotkeys.exe` | Compiled Windows helper. |

## License

MIT. See [LICENSE](LICENSE).
