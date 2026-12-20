/**
 * 样式表挂载：把一个 <style> 挂到 head，卸载时移除。
 * 对应 dsh-claude-style 的 core/stylesheet.ts（mountStylesheet），这里极简化。
 *
 * 注意：CSS 用字符串内联，框架无需构建步骤也能跑。真正发布时可按上游做法
 * 让构建把 theme.css 读成 virtual 模块，改动仅限本文件。
 */

import { STYLE_ID, BODY_ATTR } from '../constants'

const CSS = `
/* ===== 作用域：只有本皮肤激活时才生效 ===== */
body[${BODY_ATTR}] {
  --gpt-lesta-accent: #10a37f;
  --gpt-lesta-bg: #0d0d0d;
  --gpt-lesta-surface: #171717;
  --gpt-lesta-border: #2a2a2a;
  --gpt-lesta-text: #ececec;
  --gpt-lesta-muted: #8f8f8f;
}

/* ===== 全局底色：接近 Codex 的克制深色 ===== */
body[${BODY_ATTR}] main,
body[${BODY_ATTR}] [class*="workspace"],
body[${BODY_ATTR}] [class*="chat"] {
  background-color: var(--gpt-lesta-bg);
  color: var(--gpt-lesta-text);
}

/* ===== 输入框区域：圆角 + 细边框，贴近 Codex ===== */
body[${BODY_ATTR}] [class*="composer"],
body[${BODY_ATTR}] [contenteditable="true"] {
  background-color: var(--gpt-lesta-surface) !important;
  border: 0.5px solid var(--gpt-lesta-border) !important;
  border-radius: 12px !important;
  color: var(--gpt-lesta-text) !important;
}

/* ===== 隐藏退出按钮：默认与次级文字同色，hover 才显现 ===== */
#gpt-lesta-exit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--gpt-lesta-muted);
  background: transparent;
  border: none;
  cursor: pointer;
  opacity: 0.55;
  transition: opacity .15s, background-color .15s, color .15s;
}
#gpt-lesta-exit:hover {
  opacity: 1;
  background-color: rgba(255, 255, 255, .06);
  color: var(--gpt-lesta-text);
}
#gpt-lesta-exit .gpt-lesta-key {
  font-size: 11px;
  opacity: .7;
}
body.gpt-lesta-exited #gpt-lesta-exit {
  display: none;
}

/* ===== 模型伪装：NEW 角标 + 置顶标记 ===== */
[data-gpt-lesta-badge] {
  margin-left: 6px;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  line-height: 1.4;
  background: rgba(16, 163, 127, .16);
  color: #10a37f;
  vertical-align: middle;
}
[data-gpt-lesta-pinned] {
  order: -1;
}
`

/** 挂载样式表，返回卸载函数。 */
export function installStylesheet(): () => void {
  // 幂等：同 id 已存在则复用，不重复挂。
  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (style === null) {
    style = document.createElement('style')
    style.id = STYLE_ID
    style.textContent = CSS
    document.head.appendChild(style)
  }
  return () => {
    const el = document.getElementById(STYLE_ID)
    if (el !== null) el.remove()
  }
}
