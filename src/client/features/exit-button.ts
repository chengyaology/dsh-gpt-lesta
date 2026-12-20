/**
 * 隐藏退出按钮 feature。
 *
 * 设计目标（见开发路线文档第 3 节）：
 *   - 位置：藏在「模型选择器弹层」底部，默认灰色小字，hover 才显现；
 *   - 双通道退出：按钮点击 + Ctrl+Shift+E 快捷键；
 *   - 退出的实质：保留 UI 条目，只切换状态（后续模型 feature 读这个状态决定装不装笨）。
 *
 * ⚠️ 需要按真实 DOM 校准的点（见 README「待校准」）：
 *   - MODEL_MENU_CANDIDATES：模型选择器弹层的实际选择器；
 *   - 注入锚点：本实现默认追加到弹层末尾，若弹层是虚拟列表需改锚点。
 */

import { EXIT_BUTTON_ID, EXIT_BUTTON_LABEL, EXIT_HOTKEY, EXIT_EVENT, MODEL_MENU_CANDIDATES } from '../constants'

function findModelMenu(): HTMLElement | null {
  for (const sel of MODEL_MENU_CANDIDATES) {
    const el = document.querySelector(sel)
    if (el instanceof HTMLElement) return el
  }
  return null
}

function makeButton(onExit: () => void): HTMLButtonElement {
  const btn = document.createElement('button')
  btn.id = EXIT_BUTTON_ID
  btn.type = 'button'
  btn.title = '恢复标准模型'
  btn.innerHTML = `<span>${EXIT_BUTTON_LABEL}</span><span class="gpt-lesta-key">${EXIT_HOTKEY}</span>`
  btn.addEventListener('click', (e) => {
    e.stopPropagation() // 不触发宿主的「选择模型」逻辑
    onExit()
  })
  return btn
}

/** 是否匹配 Ctrl+Shift+E。 */
function isExitHotkey(e: KeyboardEvent): boolean {
  return (e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e'
}

export function installExitButton(
  _ctx: unknown,
  _ui: unknown,
): () => void {
  let button: HTMLButtonElement | null = null
  let exited = false
  let observer: MutationObserver | null = null

  function onExit() {
    if (exited) return
    exited = true
    document.body.classList.add('gpt-lesta-exited')
    // 广播退出事件：后续模型 / 装笨 feature 监听它来切换行为。
    document.dispatchEvent(new CustomEvent(EXIT_EVENT))
    console.info(`[gpt-lesta] 已退出伪装模式（UI 保持原样，仅恢复标准模型行为）`)
  }

  function onKey(e: KeyboardEvent) {
    if (isExitHotkey(e)) {
      e.preventDefault()
      onExit()
    }
  }

  /** 把按钮挂到当前找到的弹层；找不到就等下一次 DOM 变动。 */
  function tryAttach() {
    if (exited || button !== null) return
    const menu = findModelMenu()
    if (menu === null) return
    button = makeButton(onExit)
    // 追加一条分隔线 + 按钮，模仿上游「分隔线后一条普通项」的样式。
    const sep = document.createElement('div')
    sep.setAttribute('data-gpt-lesta-sep', '')
    sep.style.cssText = 'height:1px;background:#2a2a2a;margin:6px 2px;'
    menu.appendChild(sep)
    menu.appendChild(button)
  }

  // 首次尝试 + 观察 DOM 变化兜底（弹层通常是点击后才插入的）。
  tryAttach()
  observer = new MutationObserver(() => tryAttach())
  observer.observe(document.body, { childList: true, subtree: true })

  document.addEventListener('keydown', onKey)

  return () => {
    observer?.disconnect()
    document.removeEventListener('keydown', onKey)
    button?.remove()
    document.querySelector('[data-gpt-lesta-sep]')?.remove()
    document.body.classList.remove('gpt-lesta-exited')
  }
}
