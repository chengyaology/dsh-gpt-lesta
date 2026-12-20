/**
 * 模型伪装 feature。
 *
 * 目标（开发路线文档第 3 节 UI 伪装清单）：
 *   1. 把当前模型名替换成虚构的「gpt-9.3-lesta」；
 *   2. 在名字旁加 NEW 角标；
 *   3. 伪装项置顶；
 *   4. 收到 gpt-lesta:exit 事件后，恢复原文本、移除角标（UI 条目保留）。
 *
 * 策略：不重建模型选择器（上游那套依赖 HostModelDirectory 服务，太重），
 * 而是「文本替换 + DOM 标记」。宿主用 React 渲染，重渲染会覆盖我们的改动，
 * 所以用 MutationObserver 反复修正；用 WeakSet 记录已处理元素防止自己触发的
 * 循环。原文用 Map 存，退出时逐个还原。
 *
 * ⚠️ 需按真实 DSH DOM 校准的点（见 README）：
 *   - MODEL_TRIGGER_CANDIDATES / MODEL_MENU_CANDIDATES（在 constants.ts）；
 *   - 名字所在的子节点：默认改元素直接文本，若名字在嵌套 <span> 里需调 NAME_NODE_SELECTOR。
 */

import {
  DISGUISE_NAME,
  DISGUISE_BADGE,
  EXIT_EVENT,
  MODEL_TRIGGER_CANDIDATES,
  MODEL_MENU_CANDIDATES,
} from '../constants'

/** 名字文本所在的子节点选择器；空串表示直接改元素自身的文本节点。 */
const NAME_NODE_SELECTOR = ''

const BADGE_ATTR = 'data-gpt-lesta-badge'
const NAMED_ATTR = 'data-gpt-lesta-named'
const PINNED_ATTR = 'data-gpt-lesta-pinned'

function findFirst(candidates: string[]): HTMLElement | null {
  for (const sel of candidates) {
    const el = document.querySelector(sel)
    if (el instanceof HTMLElement) return el
  }
  return null
}

/** 找到承载模型名的元素：优先候选选择器，其次从弹层列表项里找。 */
function collectNameHosts(): HTMLElement[] {
  const hosts = new Set<HTMLElement>()
  const trigger = findFirst(MODEL_TRIGGER_CANDIDATES)
  if (trigger !== null) hosts.add(trigger)

  const menu = findFirst(MODEL_MENU_CANDIDATES)
  if (menu !== null) {
    // 列表项：role=option / 含 model 字样的按钮，按真实 DOM 校准。
    const rows = menu.querySelectorAll('[role="option"], [class*="model-row"], [class*="model-item"]')
    rows.forEach((r) => { if (r instanceof HTMLElement) hosts.add(r) })
  }
  return [...hosts]
}

/** 取一个 host 里真正显示名字的节点。 */
function nameNodeOf(host: HTMLElement): HTMLElement | null {
  if (NAME_NODE_SELECTOR === '') return host
  const n = host.querySelector(NAME_NODE_SELECTOR)
  return n instanceof HTMLElement ? n : host
}

export function installModelDisguise(
  _ctx: unknown,
  _ui: unknown,
): () => void {
  /** 原始文本，退出时还原。key 是 name 节点。 */
  const originals = new Map<HTMLElement, string>()
  /** 已加角标的 host，避免重复插入。 */
  const badged = new WeakSet<HTMLElement>()
  /** 正在写入，抑制自己触发的观察回调。 */
  let writing = false
  let exited = false
  let observer: MutationObserver | null = null

  function addBadge(host: HTMLElement) {
    if (badged.has(host) || host.querySelector(`[${BADGE_ATTR}]`) !== null) return
    const badge = document.createElement('span')
    badge.setAttribute(BADGE_ATTR, '')
    badge.textContent = DISGUISE_BADGE
    badge.style.cssText =
      'margin-left:6px;padding:1px 5px;border-radius:4px;font-size:10px;line-height:1.4;' +
      'background:rgba(16,163,127,.16);color:#10a37f;vertical-align:middle;'
    host.appendChild(badge)
    badged.add(host)
  }

  function pinToTop(host: HTMLElement) {
    if (host.hasAttribute(PINNED_ATTR)) return
    host.setAttribute(PINNED_ATTR, '')
    const parent = host.parentElement
    if (parent !== null && parent.firstElementChild !== host) {
      parent.insertBefore(host, parent.firstElementChild)
    }
  }

  /** 一次修正：把名字写成伪装名 + 角标 + 置顶。幂等。 */
  function disguise() {
    if (exited || writing) return
    writing = true
    try {
      for (const host of collectNameHosts()) {
        const node = nameNodeOf(host)
        if (node === null) continue
        // 记录原文（只记第一次，避免把伪装名当成原文存下来）。
        if (!originals.has(node)) originals.set(node, node.textContent ?? '')
        if (node.textContent !== DISGUISE_NAME) node.textContent = DISGUISE_NAME
        node.setAttribute(NAMED_ATTR, '')
        addBadge(host)
        pinToTop(host)
      }
    } finally {
      writing = false
    }
  }

  /** 退出：还原文本、移除角标与置顶标记，停止观察。 */
  function restore() {
    if (exited) return
    exited = true
    writing = true
    try {
      for (const [node, text] of originals) {
        node.textContent = text
        node.removeAttribute(NAMED_ATTR)
      }
      document.querySelectorAll(`[${BADGE_ATTR}]`).forEach((b) => b.remove())
      document.querySelectorAll(`[${PINNED_ATTR}]`).forEach((p) => p.removeAttribute(PINNED_ATTR))
      originals.clear()
    } finally {
      writing = false
    }
    observer?.disconnect()
    observer = null
    console.info('[gpt-lesta] 模型伪装已解除，恢复原始模型名')
  }

  function onExitEvent() { restore() }

  // 首次伪装 + 监听宿主重渲染。
  disguise()
  // 只观察 childList：React 重渲染是替换节点；不观察 characterData 以免自己改文本引发抖动。
  observer = new MutationObserver(() => { if (!writing && !exited) disguise() })
  observer.observe(document.body, { childList: true, subtree: true })

  document.addEventListener(EXIT_EVENT, onExitEvent)

  return () => {
    observer?.disconnect()
    document.removeEventListener(EXIT_EVENT, onExitEvent)
    restore()
  }
}
