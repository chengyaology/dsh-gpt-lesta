# dsh-gpt-lesta

一个给 [DSH (DeepSeek Harness)](https://github.com/deepseek-ai/DeepSeek-Harness) 用的愚人节整活皮肤插件。

把界面里的模型名伪装成 **「gpt-9.3-lesta」**（配 NEW 角标），并按当前思考档位给模型注入一套"遥遥领先的内部安装包"人设——说半截话、绕晕重点、言之凿凿地答偏。纯属娱乐，别当真。

> 注：这是 Bundle 形态插件（host + client 两半），不是普通 npm 包。

## 功能

- **模型伪装**：模型选择器里的名字显示为 `gpt-9.3-lesta`，带 NEW 角标，并置顶
- **人设注入**：按 effort 档位（low / medium / high / xhigh / max / ultra）注入不同"装傻"剧本
- **安全底线**：涉及医疗、法律、转账、人身安全时自动收起整活，认真回答
- **一键还原**：派发 `gpt-lesta:exit` 事件即可恢复原始模型名、移除角标和样式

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
