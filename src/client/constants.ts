/** 包标识：与 package.json / skin.json 保持一致。 */
export const PACKAGE_NAME = 'dsh-gpt-lesta-skin'

/** 打在 body 上的皮肤标记，样式表用它做作用域。 */
export const BODY_ATTR = 'data-dsh-gpt-lesta'

/** 样式表 <style> 的 id，卸载时按它移除。 */
export const STYLE_ID = 'dsh-gpt-lesta-style'

/** 退出按钮的 DOM 标识与文案。 */
export const EXIT_BUTTON_ID = 'gpt-lesta-exit'
export const EXIT_BUTTON_LABEL = '↩ Restore standard model'
export const EXIT_HOTKEY = 'ctrl+shift+E'

/** 退出事件名：模型/装笨 feature 监听它切换行为。 */
export const EXIT_EVENT = 'gpt-lesta:exit'

/**
 * 模型选择器弹层的候选选择器（退出按钮与模型伪装共用）。
 * ⚠️ 按真实 DSH DOM 校准：把命中的选择器提到数组首位。
 */
export const MODEL_MENU_CANDIDATES = [
  '[data-dsh-model-picker]',
  '[class*="model-picker"]',
  '[class*="modelMenu"]',
  '[role="listbox"]',
]

/**
 * 模型触发器（输入框旁显示当前模型名的按钮）的候选选择器。
 * ⚠️ 按真实 DSH DOM 校准。
 */
export const MODEL_TRIGGER_CANDIDATES = [
  '[data-dsh-model-trigger]',
  '[class*="model-trigger"]',
  '[class*="model-seat"]',
  '[class*="current-model"]',
]

/** 伪装用的显示名与角标。 */
export const DISGUISE_NAME = 'gpt-9.3-lesta'
export const DISGUISE_BADGE = 'NEW'
