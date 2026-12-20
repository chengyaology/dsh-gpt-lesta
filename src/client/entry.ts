/**
 * GPT-9.3 Lesta 皮肤 —— 浏览器半边入口。
 *
 * 生命周期照搬 dsh-claude-style 的 apply(ctx) 模式（MIT）：
 *   1. ctx.effect 最先注册清理函数（teardown 幂等）；
 *   2. own() 夺取页面所有权：打标记 + 挂载样式表；
 *   3. 逐个安装 feature，每个 feature 返回自己的 stop；
 *   4. 拆解时按安装倒序 stop，一个失败不挡住其余。
 *
 * 这里只做「改 UI + 隐藏退出按钮」；模型伪装 / 本地伪造回复是后续 feature，
 * 在 features/ 下按同样签名补即可，无需改本文件。
 */

import { PACKAGE_NAME, BODY_ATTR, STYLE_ID } from './constants'
import { installStylesheet } from './core/stylesheet'
import { installExitButton } from './features/exit-button'
import { installModelDisguise } from './features/model-disguise'

/** 页面级公共上下文，feature 只拿到自己需要的部分。 */
export interface Ui {
  /** 主动报废某个 feature（预留给调度器）。 */
  retire?: (id: string) => void
}

type Installed = { id: string; stop: () => void }

export function apply(ctx: { effect: (fn: () => void, label?: string) => void }) {
  const body = document.body
  const ui: Ui = {}
  let installed: Installed[] = []
  let disposed = false
  let stopStylesheet: (() => void) | null = null

  function reportError(id: string, error: unknown) {
    // 失败就抛出是上游约定；这里只记录，保证拆解不被单个 feature 卡住。
    console.error(`[${PACKAGE_NAME}] feature "${id}" 安装失败:`, error)
  }

  /** 卸载某一代安装的所有东西。幂等：effect 与 own 内部都可能调用。 */
  function teardown() {
    if (disposed) return
    disposed = true
    for (let i = installed.length - 1; i >= 0; i--) {
      try { installed[i].stop() } catch (error) { reportError(installed[i].id, error) }
    }
    installed = []
    if (stopStylesheet !== null) {
      try { stopStylesheet() } catch (error) { reportError('stylesheet', error) }
      stopStylesheet = null
    }
    body.removeAttribute(BODY_ATTR)
  }

  /** 安装单个 feature，失败即报废，不影响其余。 */
  function install(id: string, run: () => (() => void) | void) {
    try {
      const stop = run()
      if (typeof stop === 'function') installed.push({ id, stop })
    } catch (error) {
      reportError(id, error)
    }
  }

  /** 夺取页面：打标记 + 挂样式 + 装功能。 */
  function own() {
    body.setAttribute(BODY_ATTR, PACKAGE_NAME)
    if (stopStylesheet === null) stopStylesheet = installStylesheet()

    // 功能清单：后续新增功能在这里加一行 install(...) 即可。
    // 注意顺序：退出按钮先装（提供退出事件），模型伪装后装（监听该事件）。
    install('exit-button', () => installExitButton(ctx, ui))
    install('model-disguise', () => installModelDisguise(ctx, ui))
    // install('mock-reply', () => installMockReply(ctx, ui))           // 后续
  }

  // 必须在任何安装之前注册：中途抛错时宿主仍能调用 teardown 清理干净。
  ctx.effect(() => teardown, `${PACKAGE_NAME}: GPT-9.3 Lesta skin`)

  own()
}
