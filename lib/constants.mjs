// src/client/constants.ts
var PACKAGE_NAME = "dsh-gpt-lesta";
var BODY_ATTR = "data-dsh-gpt-lesta";
var STYLE_ID = "dsh-gpt-lesta-style";
var EXIT_BUTTON_ID = "gpt-lesta-exit";
var EXIT_BUTTON_LABEL = "\u21A9 \u9000\u51FA\u767B\u5F55";
var EXIT_HOTKEY = "ctrl+shift+E";
var EXIT_EVENT = "gpt-lesta:exit";
var ACTIVE_ATTR = "data-gpt-lesta-active";
var FOOTER_EXIT_ID = "gpt-lesta-footer-exit";
var MORE_ATTR = "data-gpt-lesta-more";
var THEME_BTN_ID = "gpt-lesta-theme-btn";
var THEME_MENU_ID = "gpt-lesta-theme-menu";
var THEME_OVERRIDE_STYLE_ID = "gpt-lesta-theme-override";
var THEME_PAL_KEY = "gpt-lesta-palette";
var THEME_MODE_KEY = "gpt-lesta-theme-mode";
var MODEL_MENU_CANDIDATES = [
  "[data-dsh-model-picker]",
  '[class*="model-picker"]',
  '[class*="modelMenu"]',
  '[role="listbox"]'
];
var MODEL_TRIGGER_CANDIDATES = [
  '[class*="_trigger"]',
  // 真实 DSH 0.2.x：hash class 含 _trigger（ModelSelect trigger 按钮）
  "[data-dsh-model-trigger]",
  '[class*="model-trigger"]',
  '[class*="model-seat"]',
  '[class*="current-model"]'
];
var MODEL_NAME_NODE_SELECTORS = [
  '[class*="_triggerLabel"]',
  '[class*="triggerLabel"]'
];
var MODEL_OPTION_NAME_SELECTORS = [
  '[class*="_modelName"]',
  '[class*="_badgedNameText"]'
];
var CODEX_EFFORTS = ["low", "medium", "high", "xhigh", "max", "ultra"];
function mapEffortName(name) {
  const s = (name ?? "").trim().toLowerCase();
  if (!s) return "medium";
  if (/默认|default|provider|自动|auto/.test(s)) return "medium";
  if (/ultra|顶配|多代理|并行/.test(s)) return "ultra";
  if (/^max$|[^a-z]max[^a-z]|最大|极限|最深/.test(s)) return "max";
  if (/xhigh|extra[\s-]?high|extreme|超高|极高/.test(s)) return "xhigh";
  if (/high|^h$|高|深度|深入/.test(s)) return "high";
  if (/medium|^m$|mid|中|平衡|均衡/.test(s)) return "medium";
  if (/low|^l$|低|快速|轻量|省|minimal|min|off|none|关闭|无|极简|秒回|不思考/.test(s)) return "low";
  return "medium";
}
function isProModel(name) {
  const s = (name ?? "").toLowerCase();
  if (/pro|reasoner|[^a-z]r1[^a-z]|^r1$|max|xhigh|深度|强/.test(s)) return true;
  return false;
}
var DISGUISE_NAME = "gpt-9.3-lesta";
var DISGUISE_NAME_TOP = "gpt-6.3-austra";
function displayNameFor(realName) {
  return isProModel(realName) ? DISGUISE_NAME : DISGUISE_NAME_TOP;
}
var DISGUISE_BADGE = "NEW";
var _currentFakeName = DISGUISE_NAME_TOP;
function setCurrentFakeName(name) {
  if (name) _currentFakeName = name;
}
function getCurrentFakeName() {
  return _currentFakeName;
}
var BRAND_NAME = "Codex";
var BRAND_ACCENT = "#10a37f";
var BRAND_MARK_SIZE = 28;
var BRAND_OPENAI_PATH = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
var BRAND_SVG_VIEWBOXES = ["0 0 182 24", "26 0 156 24"];
var HERO_FISH_VIEWBOX = "0 0 23.16 17.04";
var HERO_MARK_ID = "gpt-lesta-hero-mark";
export {
  ACTIVE_ATTR,
  BODY_ATTR,
  BRAND_ACCENT,
  BRAND_MARK_SIZE,
  BRAND_NAME,
  BRAND_OPENAI_PATH,
  BRAND_SVG_VIEWBOXES,
  CODEX_EFFORTS,
  DISGUISE_BADGE,
  DISGUISE_NAME,
  DISGUISE_NAME_TOP,
  EXIT_BUTTON_ID,
  EXIT_BUTTON_LABEL,
  EXIT_EVENT,
  EXIT_HOTKEY,
  FOOTER_EXIT_ID,
  HERO_FISH_VIEWBOX,
  HERO_MARK_ID,
  MODEL_MENU_CANDIDATES,
  MODEL_NAME_NODE_SELECTORS,
  MODEL_OPTION_NAME_SELECTORS,
  MODEL_TRIGGER_CANDIDATES,
  MORE_ATTR,
  PACKAGE_NAME,
  STYLE_ID,
  THEME_BTN_ID,
  THEME_MENU_ID,
  THEME_MODE_KEY,
  THEME_OVERRIDE_STYLE_ID,
  THEME_PAL_KEY,
  displayNameFor,
  getCurrentFakeName,
  isProModel,
  mapEffortName,
  setCurrentFakeName
};
