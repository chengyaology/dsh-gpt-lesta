# dsh-gpt-lesta

一个给 [DSH (DeepSeek Harness)](https://github.com/deepseek-ai/DeepSeek-Harness) 用的愚人节整活插件——**不止是皮肤**：界面伪装 + 窗口身份伪装 + 系统提示词人设注入 + 一键还原，一整套「GPT-9.3 Lesta 遥遥领先内部安装包」。

装上后，DSH 看起来、说出来的都像另一个"遥遥领先的自研模型"：界面里的模型名变成 **「gpt-9.3-lesta」**（带 NEW 角标），窗口标题变成 `Codex`，模型还会按思考档位"认真地"答偏——说半截话、绕晕重点、言之凿凿。纯属娱乐，别当真。

> 注：这是 Bundle 形态插件（host + client 两半），不是普通 npm 包。

## 功能

- **模型伪装（UI）**：模型选择器里的名字显示为 `gpt-9.3-lesta`，带 NEW 角标，并置顶（MutationObserver 持续修正 React 重渲染）
- **窗口身份伪装**：把 Electron 窗口标题改成 `Codex`，并尝试设置窗口图标
- **人设注入**：通过 `systemPrompt` 注入——按模型（dumb / doubao）和 effort 档位（low / medium / high / xhigh / max / ultra）给出不同"装傻"剧本
- **安全底线**：涉及医疗、法律、转账、人身安全时自动收起整活，认真回答
- **主题调色**：绿色主题皮肤样式
- **一键还原**：隐藏退出按钮（Ctrl+Shift+E）或派发 `gpt-lesta:exit` 事件，恢复原始模型名、移除角标和样式

## 安装

要求 DSH `>=0.2.2-rc.3`（developer preview，API 可能变动）。

```bash
dsh plugin --profile add github:chengyaology/dsh-gpt-lesta
```

`lib/` 是完整预构建产物，已随仓库分发，装完直接生效，**无需安装时构建**。

## 目录说明

- `lib/`：DSH 实际加载的完整产物（client.js 为 `window.__ModuleLoader__` 平台格式，host/index.js 含人设注入）。**这是权威产物，不要手改、不要重构建。**
- `src/`、`scripts/`：早期精简版源码与构建/测试脚本，与 `lib/` 的成品不是同一套。`npm run build` 会把 `lib/` 覆盖成功能残缺的简化版，`npm run smoke` 也只针对简化版、无法验证完整产物。要改功能请直接改 `lib/`，别碰 build。

## 许可证

MIT
