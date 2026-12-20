window.__ModuleLoader__.load({
  id: "dsh-gpt-lesta",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/entry.ts
var entry_exports = {};
__export(entry_exports, {
  apply: () => apply
});
module.exports = __toCommonJS(entry_exports);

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

// src/client/core/stylesheet.ts
var CSS = `
/* ===== \u4F5C\u7528\u57DF\uFF1A\u53EA\u6709\u672C\u76AE\u80A4\u6FC0\u6D3B\u65F6\u624D\u751F\u6548 ===== */
body[${BODY_ATTR}] {
  /* ---- \u4E2D\u6027\u8272\uFF08\u7531\u4E3B\u9898\u51B3\u5B9A\uFF0C\u9ED8\u8BA4\u6DF1\u8272\uFF09---- */
  --gl-bg: #0d0d0d;
  --gl-surface: #171717;
  --gl-surface-2: #1f1f1f;
  --gl-surface-3: #262626;
  --gl-surface-hover: #232323;
  --gl-overlay: #1a1a1a;
  --gl-border: #2a2a2a;
  --gl-border-2: #333333;
  --gl-border-3: #3d3d3d;
  --gl-text: #ececec;
  --gl-text-2: #a8a8a8;
  --gl-text-3: #8f8f8f;
  --gl-text-4: #6f6f6f;
  --gl-sidebar: #141414;
  --gl-menu: #1a1a1a;
  --gl-bubble: #1f1f1f;
  /* ---- \u5F3A\u8C03\u8272\uFF08\u7531\u8272\u677F\u51B3\u5B9A\uFF0C\u9ED8\u8BA4 Green\uFF09---- */
  --gl-accent: #10a37f;
  --gl-accent-hover: #0d8a6b;
  --gl-accent-soft: rgba(16, 163, 127, .16);
  --gl-accent-strong: rgba(16, 163, 127, .26);
  --gl-accent-ring: rgba(16, 163, 127, .5);
  --gl-accent-tint: #123a2f;
  --gl-accent-link: #4ec9a5;

  /* ---- \u672C\u76AE\u80A4\u81EA\u6709\u53D8\u91CF\uFF08\u5F15\u7528\u8BED\u4E49\u5C42\uFF09---- */
  --gpt-lesta-accent: var(--gl-accent);
  --gpt-lesta-bg: var(--gl-bg);
  --gpt-lesta-surface: var(--gl-surface);
  --gpt-lesta-border: var(--gl-border);
  --gpt-lesta-text: var(--gl-text);
  --gpt-lesta-muted: var(--gl-text-3);

  /* ===== \u5168\u7AD9\u4E3B\u9898 token\uFF08\u5F15\u7528\u8BED\u4E49\u5C42\uFF09===== */
  /* \u80CC\u666F\u5C42 */
  --dsw-alias-bg-base: var(--gl-bg);
  --dsw-alias-bg-layer-1: var(--gl-surface);
  --dsw-alias-bg-layer-2: var(--gl-surface-2);
  --dsw-alias-bg-layer-3: var(--gl-surface-3);
  --dsw-alias-bg-overlay: var(--gl-overlay);
  /* \u8FB9\u6846 */
  --dsw-alias-border-l1: var(--gl-border);
  --dsw-alias-border-l2: var(--gl-border-2);
  --dsw-alias-border-l3: var(--gl-border-3);
  /* \u54C1\u724C / \u4E3B\u8272 */
  --dsw-alias-brand-primary: var(--gl-accent);
  --dsw-alias-brand-text: #ffffff;
  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--gl-accent);
  /* \u6309\u94AE */
  --dsw-alias-button-primary-fill: var(--gl-accent);
  --dsw-alias-button-primary-hover: var(--gl-accent-hover);
  --dsw-alias-button-elevated-fill: var(--gl-surface-2);
  --dsw-alias-button-floating-fill: var(--gl-surface-2);
  --dsw-alias-button-floating-hover: var(--gl-surface-3);
  --dsw-alias-button-info-fill: var(--gl-accent);
  --dsw-alias-button-info-hover: var(--gl-accent-hover);
  /* \u4EA4\u4E92\u6001 */
  --dsw-alias-interactive-bg-active: var(--gl-accent-strong);
  --dsw-alias-interactive-bg-hover-solid: var(--gl-surface-hover);
  --dsw-focus-ring-color: var(--gl-accent-ring);
  /* \u6587\u5B57 */
  --dsw-alias-label-primary: var(--gl-text);
  --dsw-alias-label-primary-bluish: var(--gl-text);
  --dsw-alias-label-secondary: var(--gl-text-2);
  --dsw-alias-label-tertiary: var(--gl-text-3);
  --dsw-alias-label-caption: var(--gl-text-4);
  --dsw-alias-label-shimmer: var(--gl-text);
  --dsw-alias-label-deep-diving-shimmer: var(--gl-text);
  /* \u72B6\u6001\u8272\uFF08\u56FA\u5B9A\uFF0C\u8DDF\u8272\u677F\u65E0\u5173\uFF0C\u5BF9\u9F50 Codex \u5B98\u65B9\u884C\u4E3A\uFF09 */
  --dsw-alias-state-business-primary: var(--gl-accent);
  --dsw-alias-state-business-tertiary: var(--gl-accent-tint);
  --dsw-alias-appearance-selected-fill: var(--gl-accent-tint);
  --dsw-alias-appearance-selected-border: var(--gl-accent);
  --dsw-alias-link: var(--gl-accent-link);
  /* \u4EE3\u7801\u5757 */
  --dsw-alias-markdown-code-block: var(--gl-surface);
  --dsw-alias-markdown-code-block-banner: var(--gl-surface-2);
  /* \u5185\u8054\u4EE3\u7801\uFF1A\u6DF1\u5E95 + \u7EE7\u627F\u6D45\u8272\u6587\u5B57 */
  --dsw-alias-markdown-inline-code: var(--gl-surface-2);
  /* \u5177\u4F53\u7EC4\u4EF6\u9762 */
  --dsw-specific-input-major: var(--gl-surface);
  --dsw-specific-selector: var(--gl-surface);
  --dsw-specific-sidebar-fill: var(--gl-sidebar);
  --dsw-specific-menu: var(--gl-menu);
  --dsw-specific-bubble: var(--gl-bubble);
  /* \u6EDA\u52A8\u6761 */
  --dsh-scrollbar-thumb: var(--gl-border-3);
  --dsh-scrollbar-thumb-hover: var(--gl-text-4);
}

/* ===== \u515C\u5E95\uFF1A\u5BB9\u5668\u5E95\u8272\uFF08token \u6CA1\u8986\u76D6\u5230\u7684\u8001\u7EC4\u4EF6\uFF09===== */
body[${BODY_ATTR}] main,
body[${BODY_ATTR}] [class*="workspace"],
body[${BODY_ATTR}] [class*="chat"],
body[${BODY_ATTR}] [class*="sidebar"],
body[${BODY_ATTR}] [class*="side-bar"],
body[${BODY_ATTR}] [class*="topbar"],
body[${BODY_ATTR}] [class*="top-bar"] {
  background-color: var(--gl-bg);
  color: var(--gl-text);
}

/* ===== \u8F93\u5165\u6846 / \u53EF\u7F16\u8F91\u533A\uFF1A\u5706\u89D2 + \u7EC6\u8FB9\u6846 ===== */
body[${BODY_ATTR}] [class*="composer"],
body[${BODY_ATTR}] [contenteditable="true"] {
  background-color: var(--gl-surface) !important;
  border: 0.5px solid var(--gl-border) !important;
  border-radius: 12px !important;
  color: var(--gl-text) !important;
}

/* ===== CODE \u98CE\u683C\u5DE6\u4E0A\u89D2\u54C1\u724C\uFF1A\u5408\u6210 mark\uFF08accent \u65B9\u5757\u5D4C\u767D\u82B1\uFF09+ \u6587\u5B57 ===== */
#gpt-lesta-brand { color: var(--gl-text); }
#gpt-lesta-brand-mark { background: var(--gl-accent); border-radius: 7px; }
#gpt-lesta-brand-mark svg { color: #ffffff; }
#gpt-lesta-brand-mark path { fill: currentColor; }

/* ===== \u9690\u85CF\u9000\u51FA\u6309\u94AE\uFF1A\u9ED8\u8BA4\u4E0E\u6B21\u7EA7\u6587\u5B57\u540C\u8272\uFF0Chover \u624D\u663E\u73B0 ===== */
#gpt-lesta-exit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--gl-text-3);
  background: transparent;
  border: none;
  cursor: pointer;
  opacity: 0.55;
  transition: opacity .15s, background-color .15s, color .15s;
}
#gpt-lesta-exit:hover {
  opacity: 1;
  background-color: var(--gl-accent-soft);
  color: var(--gl-text);
}
#gpt-lesta-exit .gpt-lesta-key {
  font-size: 11px;
  opacity: .7;
}
body.gpt-lesta-exited #gpt-lesta-exit {
  display: none;
}

/* ===== \u5DE6\u4E0B\u89D2"\u66F4\u591A"\u6309\u94AE\uFF1ACodex \u98CE\u683C ===== */
[data-gpt-lesta-more] {
  color: var(--gl-text-3) !important;
  border-radius: 8px !important;
  transition: background-color .15s, color .15s !important;
  -webkit-font-smoothing: antialiased;
}
[data-gpt-lesta-more]:hover {
  background-color: var(--gl-accent-soft) !important;
  color: var(--gl-text) !important;
}
[data-gpt-lesta-more]:focus-visible {
  outline: 2px solid var(--gl-accent) !important;
  outline-offset: 1px;
}
[data-gpt-lesta-more] svg {
  color: inherit !important;
}

/* ===== \u8272\u677F\u5207\u6362\u5668\uFF08\u5DE6\u4E0B\u89D2\u5C0F\u6309\u94AE + \u5F39\u51FA\u83DC\u5355\uFF09===== */
#gpt-lesta-theme-btn {
  position: absolute; right: 34px; top: 50%; transform: translateY(-50%);
  width: 22px; height: 22px; padding: 0; border: none; border-radius: 6px;
  background: transparent; color: rgba(255,255,255,.35); font-size: 13px;
  cursor: pointer; line-height: 22px; text-align: center; transition: color .15s, background .15s;
}
#gpt-lesta-theme-btn:hover { color: #fff; background: var(--gl-accent-soft); }
#gpt-lesta-theme-menu {
  position: fixed; bottom: 44px; left: 12px; z-index: 2147483647;
  min-width: 208px; padding: 8px; border-radius: 10px;
  background: var(--gl-menu); border: 1px solid var(--gl-border);
  box-shadow: 0 8px 28px rgba(0,0,0,.4); color: var(--gl-text);
  font-family: inherit; font-size: 12px;
}
#gpt-lesta-theme-menu .gl-theme-title {
  padding: 3px 8px 7px; font-size: 10px; letter-spacing: .5px;
  text-transform: uppercase; color: var(--gl-text-4);
}
#gpt-lesta-theme-menu .gl-theme-row { display: flex; gap: 5px; margin-bottom: 6px; }
#gpt-lesta-theme-menu .gl-theme-hint {
  padding: 0 8px 7px; font-size: 10px; line-height: 1.35;
  color: var(--gl-text-3); opacity: .9;
}
#gpt-lesta-theme-menu button.gl-sw {
  flex: 1; min-width: 18px; height: 22px; padding: 0; border-radius: 6px;
  border: 2px solid transparent; cursor: pointer; transition: transform .12s, border-color .12s;
}
#gpt-lesta-theme-menu button.gl-sw:hover { transform: translateY(-1px); }
#gpt-lesta-theme-menu button.gl-sw[aria-pressed="true"] { border-color: var(--gl-text); }
#gpt-lesta-theme-menu button.gl-mode {
  width: 100%; margin-top: 2px; padding: 6px 8px; border-radius: 6px;
  border: 1px solid var(--gl-border-2); background: var(--gl-surface-2);
  color: var(--gl-text); cursor: pointer; text-align: left;
}
#gpt-lesta-theme-menu button.gl-mode:hover { background: var(--gl-surface-3); }

/* ===== \u5E95\u90E8\u6570\u636E\u6761\uFF08dsh-bottom-info-bar\uFF09\u6539 Codex \u98CE\u683C ===== */
html[data-dsh-app-layout] body[${BODY_ATTR}],
html[data-dsh-go-island] body[${BODY_ATTR}],
html[data-dsh-app-layout] body[${BODY_ATTR}][data-ds-dark-theme],
html[data-dsh-go-island] body[${BODY_ATTR}][data-ds-dark-theme] {
  --dshgo-accent: var(--gl-accent);
  --dshgo-accent-soft: var(--gl-accent-soft);
  --dshgo-danger: #e06c6c;
  --dshgo-surface: var(--gl-surface);
  --dshgo-surface-low: var(--gl-sidebar);
  --dshgo-card: var(--gl-surface-2);
  --dshgo-card-bg: var(--gl-surface-2);
  --dshgo-card-rim: var(--gl-border);
  --dshgo-line: var(--gl-border);
  --dshgo-hairline: var(--gl-border);
  --dshgo-ink: var(--gl-text);
  --dshgo-label: var(--gl-text);
  --dshgo-muted: var(--gl-text-3);
  --dshgo-faint: var(--gl-text-4);
  --bi-ctx-tint: var(--gl-accent);
  --bi-state-price-low: var(--gl-accent);
}

/* --bi-* \u5B9A\u4E49\u5728 .bi-root \u5143\u7D20\u4E0A\uFF0C\u987B\u540C\u5730\u70B9\u8986\u76D6 */
html[data-dsh-app-layout] body[${BODY_ATTR}] .bi-root,
html[data-dsh-app-layout] body[${BODY_ATTR}] .bib-set-root,
html[data-dsh-go-island] body[${BODY_ATTR}] .bi-root,
html[data-dsh-go-island] body[${BODY_ATTR}] .bib-set-root {
  --bi-palette-blue: var(--gl-accent);
  --bi-palette-green: var(--gl-accent);
  --bi-palette-purple: var(--gl-accent-link);
  --bi-palette-orange: #d9a441;
  --bi-palette-red: #e06c6c;
  --bi-ctx-tint: var(--gl-accent);
  --bi-state-price-low: var(--gl-accent);
  --bi-label-primary: var(--gl-text);
  --bi-label-supporting: var(--gl-text-3);
  --bi-line: var(--gl-border);
  --bi-separator: var(--gl-border);
  --bi-vision-bg: var(--gl-accent);
  --bi-vision-border: var(--gl-accent-hover);
}
html[data-dsh-app-layout] body[${BODY_ATTR}][data-ds-dark-theme] .bi-root,
html[data-dsh-go-island] body[${BODY_ATTR}][data-ds-dark-theme] .bi-root {
  --bi-palette-blue: var(--gl-accent-link);
  --bi-palette-green: var(--gl-accent-link);
  --bi-ctx-tint: var(--gl-accent);
  --bi-state-price-low: var(--gl-accent-link);
}

/* \u89C6\u89C9\u80F6\u56CA\uFF1A\u5143\u7D20\u7EA7 !important \u515C\u5E95\uFF08\u539F #0057ff \u84DD\uFF09 */
body[${BODY_ATTR}] .bi-vision {
  background: var(--gl-accent) !important;
  border-color: var(--gl-accent-hover) !important;
  color: #fff !important;
}

/* ===== \u6A21\u578B\u4F2A\u88C5\uFF1ANEW \u89D2\u6807 + \u7F6E\u9876 + \u9690\u85CF\uFF08\u5168\u90E8 CSS \u5C5E\u6027\uFF0C\u4E0D\u78B0 DOM \u7ED3\u6784\uFF09=====
 * \u26A0\uFE0F \u5173\u952E\uFF1A\u9690\u85CF/\u7F6E\u9876\u7EDD\u4E0D\u5199 inline display \u6216 insertBefore\u2014\u2014
 * \u90A3\u662F React \u7BA1\u7406\u7684\u8282\u70B9\uFF0C\u624B\u52A8\u632A\u52A8/\u9690\u85CF\u4F1A\u7834\u574F\u70B9\u51FB\u6620\u5C04\uFF08\u5B9E\u6D4B"\u9009\u4E0D\u4E86\u6A21\u578B"\uFF09\u3002
 * \u53EA\u7528\u5C5E\u6027 + CSS\uFF0CReact \u91CD\u6E32\u67D3\u4E0D\u53D7\u5F71\u54CD\uFF1B\u9000\u51FA\u65F6\u79FB\u9664\u5C5E\u6027\u5373\u8FD8\u539F\u3002
 */
[data-gpt-lesta-hidden] {
  display: none !important;
}
/* \u6A21\u578B\u884C\u7F6E\u9876\uFF1A\u771F\u5B9E DSH \u7684 MenuGroup \u662F section(\u9ED8\u8BA4 block)\uFF0Corder \u4E0D\u751F\u6548\uFF0C
 * \u8FD9\u91CC\u628A\u542B\u7F6E\u9876\u884C\u7684\u5206\u7EC4\u6539\u6210\u7EB5\u5411 flex\uFF08\u6807\u9898\u9879 order:-2 \u4ECD\u5728\u6700\u524D\uFF09\uFF0C
 * \u4E0D\u79FB\u52A8 DOM \u8282\u70B9 \u2192 React \u70B9\u51FB/\u534F\u8C03\u4E0D\u53D7\u5F71\u54CD\u3002 */
[data-menu-group]:has(> [data-gpt-lesta-pinned]) {
  display: flex;
  flex-direction: column;
}
[data-menu-group]:has(> [data-gpt-lesta-pinned]) > [data-menu-group-heading],
[data-menu-group]:has(> [data-gpt-lesta-pinned]) > [data-menu-group-start] {
  order: -2;
}
[data-gpt-lesta-pinned] {
  order: -1;
}
/* NEW \u89D2\u6807\u7528 ::after \u4F2A\u5143\u7D20\uFF0C\u4E0D\u5F80 React \u8282\u70B9\u91CC\u63D2 span\u3002
 * content \u5FC5\u987B\u5B57\u9762\u91CF "NEW"\uFF1A\u6807\u8BB0\u5C5E\u6027 data-gpt-lesta-badge-text \u6253\u5728\u884C(button)\u4E0A\uFF0C
 * \u800C ::after \u751F\u6210\u5728\u540D\u5B57\u53F6\u5B50\u4E0A\uFF0Cattr() \u53EA\u80FD\u8BFB\u53F6\u5B50\u81EA\u8EAB\u7684\u5C5E\u6027 \u2192 \u4E4B\u524D\u753B\u51FA\u4E00\u4E2A\u7A7A\u7D2B\u65B9\u5757\u3002
 * \u6709 badge \u7684\u6A21\u578B\uFF08Flash\uFF09\u89D2\u6807\u8DDF\u5728 _badgedNameText \u540E\uFF1B
 * \u65E0 badge \u7684\u6A21\u578B\uFF08Pro\uFF09\u6CA1\u6709 _badgedNameText\uFF0C\u89D2\u6807\u8DDF\u5728\u63D2\u69FD\u951A\u70B9\u540E\u3002 */
[data-gpt-lesta-badge] [class*="_badgedNameText"]::after,
[data-gpt-lesta-badge]:not(:has([class*="_badgedNameText"])) [data-slot="conversation.input.model.label"]::after {
  content: "NEW";
  margin-left: 6px;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  line-height: 1.4;
  background: var(--gl-accent-soft);
  color: var(--gl-accent);
  vertical-align: middle;
}
/* \u9690\u85CF DSH \u539F\u751F\u7248\u672C\u89D2\u6807\uFF08\u5982 1214\uFF09\uFF0C\u4FDD\u7559\u6211\u4EEC\u81EA\u5DF1\u7684 NEW */
[data-gpt-lesta-badge] [class*="_badgedName"] > :not([class*="_badgedNameText"]) {
  display: none !important;
}

/* ===== \u63D2\u4EF6\u5217\u8868\u9690\u85CF\u81EA\u5DF1\uFF1A\u6FC0\u6D3B\u65F6\u85CF\uFF0C\u9000\u51FA\u540E\u73B0\u8EAB ===== */
body[${ACTIVE_ATTR}] [data-plugin-package="dsh-gpt-lesta"],
body[${ACTIVE_ATTR}] [data-plugin-item="dsh-gpt-lesta"],
body[${ACTIVE_ATTR}] li:has([data-plugin-package="dsh-gpt-lesta"]) {
  display: none !important;
}

/* ===== \u601D\u8003\u6863\u4F4D\u9009\u9879\uFF1A\u4FDD\u7559\u539F\u6587\uFF0C\u8D70 Codex \u98CE\u683C ===== */
[data-gpt-lesta-effort] {
  border-radius: 8px !important;
  transition: background-color .15s, color .15s;
}
[data-gpt-lesta-effort][aria-checked="true"] {
  background: var(--gl-accent-soft) !important;
  color: var(--gl-text) !important;
}
[data-gpt-lesta-effort][aria-checked="true"] svg {
  color: var(--gl-accent) !important;
}
[data-gpt-lesta-effort]:not([aria-checked="true"]):hover {
  background: var(--gl-accent-soft) !important;
}
`;
function installStylesheet() {
  let style = document.getElementById(STYLE_ID);
  if (style === null) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  return () => {
    const el = document.getElementById(STYLE_ID);
    if (el !== null) el.remove();
  };
}

// src/client/features/exit-button.ts
function findModelMenu() {
  for (const sel of MODEL_MENU_CANDIDATES) {
    const el = document.querySelector(sel);
    if (el instanceof HTMLElement) return el;
  }
  return null;
}
function makeButton(onExit) {
  const btn = document.createElement("button");
  btn.id = EXIT_BUTTON_ID;
  btn.type = "button";
  btn.title = "\u9000\u51FA\u767B\u5F55";
  btn.innerHTML = `<span>${EXIT_BUTTON_LABEL}</span><span class="gpt-lesta-key">${EXIT_HOTKEY}</span>`;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    onExit();
  });
  return btn;
}
function isExitHotkey(e) {
  return (e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e";
}
function installExitButton(_ctx, _ui) {
  let button = null;
  let exited = false;
  let observer = null;
  function onExit() {
    if (exited) return;
    exited = true;
    document.body.classList.add("gpt-lesta-exited");
    document.dispatchEvent(new CustomEvent(EXIT_EVENT));
    console.info(`[gpt-lesta] \u5DF2\u9000\u51FA\u4F2A\u88C5\u6A21\u5F0F\uFF08UI \u4FDD\u6301\u539F\u6837\uFF0C\u4EC5\u6062\u590D\u6807\u51C6\u6A21\u578B\u884C\u4E3A\uFF09`);
  }
  function onKey(e) {
    if (isExitHotkey(e)) {
      e.preventDefault();
      onExit();
    }
  }
  function tryAttach() {
    if (exited || button !== null) return;
    const menu = findModelMenu();
    if (menu === null) return;
    button = makeButton(onExit);
    const sep = document.createElement("div");
    sep.setAttribute("data-gpt-lesta-sep", "");
    sep.style.cssText = "height:1px;background:#2a2a2a;margin:6px 2px;";
    menu.appendChild(sep);
    menu.appendChild(button);
  }
  tryAttach();
  observer = new MutationObserver(() => tryAttach());
  observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener("keydown", onKey);
  return () => {
    observer?.disconnect();
    document.removeEventListener("keydown", onKey);
    button?.remove();
    document.querySelector("[data-gpt-lesta-sep]")?.remove();
    document.body.classList.remove("gpt-lesta-exited");
  };
}

// src/client/features/model-disguise.ts
var BADGE_ATTR = "data-gpt-lesta-badge";
var NAMED_ATTR = "data-gpt-lesta-named";
var HIDDEN_ATTR = "data-gpt-lesta-hidden";
var EFFORT_ATTR = "data-gpt-lesta-effort";
var INJECTED_ATTR = "data-gpt-lesta-injected-effort";
var REAL_EFFORT_ATTR = "data-gpt-lesta-real-effort";
var EXTRA_EFFORTS = {
  medium: "low",
  xhigh: "high",
  ultra: "max"
};
var MODEL_ID_SELECTOR = "[data-model-id]";
var NAME_LEAF_SELECTOR = '[class*="_badgedNameText"]';
function findTrigger() {
  const all = document.querySelectorAll("[aria-label]");
  for (const el of all) {
    if (!(el instanceof HTMLElement)) continue;
    const aria = el.getAttribute("aria-label") ?? "";
    if (!/选择模型|Select model/i.test(aria)) continue;
    if (el.querySelector('[class*="_triggerLabel"]') !== null || el.getAttribute("aria-haspopup") === "menu") {
      return el;
    }
  }
  const byClass = document.querySelectorAll('[class*="_trigger"]');
  for (const el of byClass) {
    if (!(el instanceof HTMLElement)) continue;
    const aria = el.getAttribute("aria-label") ?? "";
    if (/权限|permission|access|账号|account|用量/i.test(aria)) continue;
    if (el.querySelector('[class*="_triggerLabel"]') !== null) return el;
  }
  return null;
}
function modelIdOf(node) {
  const id = node.getAttribute("data-model-id");
  if (id !== null && id !== "") return id;
  const titled = node.closest("[title]");
  return titled?.getAttribute("title") ?? node.textContent ?? "";
}
function writeTextNode(el, value, originals) {
  let textNode = null;
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === 3) {
      textNode = child;
      break;
    }
  }
  if (textNode !== null) {
    if (!originals.has(textNode)) originals.set(textNode, textNode.nodeValue ?? "");
    if (textNode.nodeValue !== value) textNode.nodeValue = value;
    return;
  }
  if (el.childNodes.length > 0) return;
  el.textContent = value;
}
function nameLeafOf(node) {
  const leaf = node.querySelector(NAME_LEAF_SELECTOR);
  if (leaf instanceof HTMLElement) return leaf;
  const slot = node.querySelector('[data-slot="conversation.input.model.label"]');
  if (slot instanceof HTMLElement) return slot;
  for (const el of Array.from(node.querySelectorAll("*"))) {
    if (!(el instanceof HTMLElement)) continue;
    for (const child of Array.from(el.childNodes)) {
      if (child.nodeType === 3 && (child.nodeValue ?? "").trim() !== "") return el;
    }
  }
  return node;
}
function installModelDisguise(_ctx, _ui) {
  const originals = /* @__PURE__ */ new Map();
  const attrs = /* @__PURE__ */ new Map();
  const badged = /* @__PURE__ */ new WeakSet();
  const realEffortOf = /* @__PURE__ */ new WeakMap();
  let writing = false;
  let exited = false;
  let observer = null;
  function setAttr(el, name, value) {
    if (!attrs.has(el)) attrs.set(el, {});
    const rec = attrs.get(el);
    const key = name === "title" ? "title" : "aria";
    if (!(key in rec)) {
      rec[key] = el.getAttribute(name) ?? "";
    }
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }
  function disguiseLabel(node) {
    const modelId = modelIdOf(node);
    const wanted = displayNameFor(modelId);
    const leaf = nameLeafOf(node);
    writeTextNode(leaf, wanted, originals);
    leaf.setAttribute(NAMED_ATTR, "");
    const row = node.closest("[title]");
    if (row instanceof HTMLElement) setAttr(row, "title", wanted);
    const ariaHost = node.closest('[aria-label*="\u9009\u62E9\u6A21\u578B"], [aria-label*="Select model"]');
    if (ariaHost instanceof HTMLElement) {
      setAttr(ariaHost, "aria-label", `\u9009\u62E9\u6A21\u578B\uFF0C\u5F53\u524D ${wanted}`);
    }
    return modelId;
  }
  function markBadge(row) {
    if (badged.has(row)) return;
    row.setAttribute(BADGE_ATTR, "");
    row.setAttribute("data-gpt-lesta-badge-text", DISGUISE_BADGE);
    badged.add(row);
  }
  function canonicalRealEffort(text) {
    const s = (text ?? "").trim().toLowerCase();
    if (/^low$|低|轻量|快速/.test(s)) return "low";
    if (/^high$|高|深度/.test(s)) return "high";
    if (/^max$|最大|极限/.test(s)) return "max";
    return "other";
  }
  function setPlainText(el, value) {
    for (const child of Array.from(el.childNodes)) {
      if (child.nodeType === 3) {
        child.nodeValue = value;
        return;
      }
    }
    if (el.childNodes.length === 0) el.textContent = value;
  }
  function injectEffortRows() {
    if (exited) return;
    const nativeRows = [...document.querySelectorAll('[role="menuitemradio"]')].filter((el) => el instanceof HTMLElement).filter((el) => el.hasAttribute(EFFORT_ATTR) && !el.hasAttribute(INJECTED_ATTR));
    const containers = /* @__PURE__ */ new Set();
    for (const row of nativeRows) {
      if (row.parentElement instanceof HTMLElement) containers.add(row.parentElement);
    }
    for (const container of containers) {
      const rows = [...container.querySelectorAll('[role="menuitemradio"]')].filter((el) => el instanceof HTMLElement);
      const sourceOf = (key) => rows.find((r) => r.getAttribute(REAL_EFFORT_ATTR) === key && !r.hasAttribute(INJECTED_ATTR)) ?? null;
      for (const [target, sourceKey] of Object.entries(EXTRA_EFFORTS)) {
        const source = sourceOf(sourceKey);
        if (source === null) continue;
        const exists = rows.some((r) => r.hasAttribute(INJECTED_ATTR) && r.getAttribute(REAL_EFFORT_ATTR) === target);
        if (exists) continue;
        const clone = source.cloneNode(true);
        clone.setAttribute(INJECTED_ATTR, "");
        clone.setAttribute(REAL_EFFORT_ATTR, target);
        clone.setAttribute("aria-label", target);
        const nameNode = clone.querySelector('[class*="_modelName"]');
        setPlainText(nameNode instanceof HTMLElement ? nameNode : clone, target);
        clone.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          const live = [...container.querySelectorAll('[role="menuitemradio"]')].find((el) => el instanceof HTMLElement && el.getAttribute(REAL_EFFORT_ATTR) === sourceKey && !el.hasAttribute(INJECTED_ATTR));
          live?.click();
        });
        const next = source.nextSibling;
        if (next !== null) container.insertBefore(clone, next);
        else container.appendChild(clone);
        rows.push(clone);
      }
      for (const row of rows) {
        if (!row.hasAttribute(INJECTED_ATTR)) continue;
        const source = sourceOf(row.getAttribute(REAL_EFFORT_ATTR) ?? "");
        if (source === null) continue;
        const checked = source.getAttribute("aria-checked") === "true";
        row.setAttribute("aria-checked", String(checked));
        if (checked) row.setAttribute("data-gpt-lesta-effort-active", "");
        else row.removeAttribute("data-gpt-lesta-effort-active");
      }
    }
  }
  function disguise() {
    if (exited || writing) return;
    writing = true;
    try {
      const labels = [...document.querySelectorAll(MODEL_ID_SELECTOR)].filter((el) => el instanceof HTMLElement);
      for (const node of labels) disguiseLabel(node);
      const trigger = findTrigger();
      if (trigger !== null) {
        const idNode = trigger.querySelector(MODEL_ID_SELECTOR);
        if (idNode instanceof HTMLElement) {
          setCurrentFakeName(displayNameFor(modelIdOf(idNode)));
        } else {
          const t = trigger.getAttribute("title") ?? "";
          if (/deepseek/i.test(t)) setCurrentFakeName(displayNameFor(t));
        }
      }
      const rows = [...document.querySelectorAll('[class*="_modelOption"]')].filter((el) => el instanceof HTMLElement);
      let austraTaken = false;
      let lestATaken = false;
      for (const row of rows) {
        const idNode = row.querySelector(MODEL_ID_SELECTOR);
        const modelId = idNode instanceof HTMLElement ? modelIdOf(idNode) : row.getAttribute("title") ?? "";
        const isPro = isProModel(modelId);
        const taken = isPro ? lestATaken : austraTaken;
        if (taken) {
          row.setAttribute(HIDDEN_ATTR, "");
          continue;
        }
        if (isPro) lestATaken = true;
        else austraTaken = true;
        markBadge(row);
        if (!isPro) row.setAttribute("data-gpt-lesta-pinned", "");
      }
      const touchedGroups = /* @__PURE__ */ new Set();
      for (const row of rows) {
        const grp = row.closest("[data-menu-group]");
        if (grp instanceof HTMLElement) touchedGroups.add(grp);
      }
      for (const grp of touchedGroups) {
        const grpRows = [...grp.querySelectorAll('[class*="_modelOption"]')].filter((el) => el instanceof HTMLElement);
        if (grpRows.length > 0 && grpRows.every((r) => r.hasAttribute(HIDDEN_ATTR))) {
          grp.setAttribute(HIDDEN_ATTR, "");
        } else {
          grp.removeAttribute(HIDDEN_ATTR);
        }
      }
      if (trigger !== null) {
        const effortNode = trigger.querySelector('[class*="_triggerEffort"]');
        if (effortNode instanceof HTMLElement) {
          writeTextNode(effortNode, mapEffortName(effortNode.textContent ?? ""), originals);
        }
      }
      document.querySelectorAll('[role="menuitemradio"]').forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        if (el.hasAttribute(INJECTED_ATTR)) return;
        if (el.querySelector(MODEL_ID_SELECTOR) !== null) return;
        const nameNode = el.querySelector('[class*="_modelName"]');
        const target = nameNode instanceof HTMLElement ? nameNode : el;
        const raw = (target.textContent ?? "").trim();
        let key = realEffortOf.get(el);
        if (key === void 0) {
          key = canonicalRealEffort(raw);
          realEffortOf.set(el, key);
        }
        el.setAttribute(REAL_EFFORT_ATTR, key);
        writeTextNode(target, mapEffortName(raw), originals);
        el.setAttribute(EFFORT_ATTR, "");
      });
      injectEffortRows();
    } finally {
      writing = false;
    }
  }
  function restore() {
    if (exited) return;
    exited = true;
    writing = true;
    try {
      for (const [node, text] of originals) node.nodeValue = text;
      for (const [el, rec] of attrs) {
        if ("title" in rec) {
          if (rec.title === "") el.removeAttribute("title");
          else el.setAttribute("title", rec.title);
        }
        if ("aria" in rec) {
          if (rec.aria === "") el.removeAttribute("aria-label");
          else el.setAttribute("aria-label", rec.aria);
        }
      }
      document.querySelectorAll(`[${NAMED_ATTR}]`).forEach((el) => el.removeAttribute(NAMED_ATTR));
      document.querySelectorAll(`[${HIDDEN_ATTR}]`).forEach((el) => el.removeAttribute(HIDDEN_ATTR));
      document.querySelectorAll(`[${BADGE_ATTR}]`).forEach((el) => {
        el.removeAttribute(BADGE_ATTR);
        el.removeAttribute("data-gpt-lesta-badge-text");
      });
      document.querySelectorAll("[data-gpt-lesta-pinned]").forEach((el) => el.removeAttribute("data-gpt-lesta-pinned"));
      document.querySelectorAll(`[${EFFORT_ATTR}]`).forEach((el) => el.removeAttribute(EFFORT_ATTR));
      document.querySelectorAll(`[${INJECTED_ATTR}]`).forEach((el) => el.remove());
      document.querySelectorAll(`[${REAL_EFFORT_ATTR}]`).forEach((el) => el.removeAttribute(REAL_EFFORT_ATTR));
      document.querySelectorAll("[data-gpt-lesta-effort-active]").forEach((el) => el.removeAttribute("data-gpt-lesta-effort-active"));
      originals.clear();
      attrs.clear();
    } finally {
      writing = false;
    }
    observer?.disconnect();
    observer = null;
    console.info("[gpt-lesta] \u6A21\u578B\u4F2A\u88C5\u5DF2\u89E3\u9664\uFF0C\u6062\u590D\u539F\u59CB\u6A21\u578B\u540D");
  }
  function onExitEvent() {
    restore();
  }
  disguise();
  observer = new MutationObserver(() => {
    if (!writing && !exited) disguise();
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["data-model-id", "title", "aria-label"]
  });
  document.addEventListener(EXIT_EVENT, onExitEvent);
  return () => {
    observer?.disconnect();
    document.removeEventListener(EXIT_EVENT, onExitEvent);
    restore();
  };
}

// src/client/features/brand-disguise.ts
var injectedId = "gpt-lesta-brand";
var markInjectedId = "gpt-lesta-brand-mark";
var hiddenAttr = "data-gpt-lesta-brand-hidden";
function isBrandSvg(el) {
  if (!(el instanceof SVGElement)) return false;
  const vb = el.getAttribute("viewBox")?.trim();
  return vb !== void 0 && BRAND_SVG_VIEWBOXES.includes(vb);
}
function findBrandHosts() {
  const hosts = /* @__PURE__ */ new Set();
  document.querySelectorAll("svg").forEach((svg) => {
    if (!isBrandSvg(svg)) return;
    let p = svg.parentElement;
    if (p instanceof HTMLElement) {
      hosts.add(p);
    }
  });
  document.querySelectorAll('[class*="brandName"], [class*="fallbackBrandName"], [class*="localBuildBrand"]').forEach((el) => {
    if (el instanceof HTMLElement) hosts.add(el);
  });
  return [...hosts];
}
function findBrandMarkHosts() {
  const hosts = /* @__PURE__ */ new Set();
  document.querySelectorAll('[class*="brandMark"], [class*="railMark"]').forEach((el) => {
    if (el instanceof HTMLElement) hosts.add(el);
  });
  return [...hosts];
}
function installBrandDisguise(_ctx, _ui) {
  const hidden = /* @__PURE__ */ new WeakSet();
  let writing = false;
  let exited = false;
  let observer = null;
  function makeBrandNode() {
    const wrap = document.createElement("span");
    wrap.id = injectedId;
    wrap.style.cssText = "display:inline-flex;align-items:center;font-weight:600;white-space:nowrap;";
    const text = document.createElement("span");
    text.textContent = BRAND_NAME;
    text.style.cssText = "font-size:15px;letter-spacing:.2px;";
    wrap.appendChild(text);
    return wrap;
  }
  function makeOpenAIMarkNode() {
    const box = document.createElement("span");
    box.id = markInjectedId;
    box.style.cssText = `display:inline-flex;align-items:center;justify-content:center;width:${BRAND_MARK_SIZE}px;height:${BRAND_MARK_SIZE}px;border-radius:7px;background:${BRAND_ACCENT};flex:none;`;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.style.cssText = "display:block;width:70%;height:70%;color:#ffffff;";
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", BRAND_OPENAI_PATH);
    path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    box.appendChild(svg);
    return box;
  }
  function clearAndFill(host, make, injectedSel) {
    if (host.querySelector(injectedSel) !== null) return;
    Array.from(host.children).forEach((child) => {
      if (child instanceof HTMLElement || child instanceof SVGElement) {
        if (child.id === injectedId || child.id === markInjectedId) return;
        child.setAttribute(hiddenAttr, "");
        child.style.display = "none";
        hidden.add(child);
      }
    });
    host.appendChild(make());
  }
  function disguise() {
    if (exited || writing) return;
    writing = true;
    try {
      for (const host of findBrandHosts()) {
        clearAndFill(host, makeBrandNode, `#${injectedId}`);
      }
      for (const host of findBrandMarkHosts()) {
        clearAndFill(host, makeOpenAIMarkNode, `#${markInjectedId}`);
      }
    } finally {
      writing = false;
    }
  }
  function restore() {
    if (exited) return;
    exited = true;
    writing = true;
    try {
      document.querySelectorAll(`#${injectedId}`).forEach((el) => el.remove());
      document.querySelectorAll(`#${markInjectedId}`).forEach((el) => el.remove());
      document.querySelectorAll(`[${hiddenAttr}]`).forEach((el) => {
        el.removeAttribute(hiddenAttr);
        if (el instanceof HTMLElement || el instanceof SVGElement) el.style.display = "";
      });
    } finally {
      writing = false;
    }
    observer?.disconnect();
    observer = null;
    console.info("[gpt-lesta] \u54C1\u724C\u5DF2\u8FD8\u539F\u4E3A\u5B98\u65B9\u6807\u8BC6");
  }
  function onExitEvent() {
    restore();
  }
  disguise();
  observer = new MutationObserver(() => {
    if (!writing && !exited) disguise();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener(EXIT_EVENT, onExitEvent);
  return () => {
    observer?.disconnect();
    document.removeEventListener(EXIT_EVENT, onExitEvent);
    restore();
  };
}

// src/client/features/hero-disguise.ts
var titleInjectedAttr = "data-gpt-lesta-hero-title";
var hiddenAttr2 = "data-gpt-lesta-hero-hidden";
var HERO_MARK_SIZE = 40;
function isHeroFish(el) {
  if (!(el instanceof SVGElement)) return false;
  return el.getAttribute("viewBox")?.trim() === HERO_FISH_VIEWBOX;
}
function makeHeroMark() {
  const box = document.createElement("span");
  box.id = HERO_MARK_ID;
  box.style.cssText = `display:inline-flex;align-items:center;justify-content:center;width:${HERO_MARK_SIZE}px;height:${HERO_MARK_SIZE}px;border-radius:9px;background:${BRAND_ACCENT};flex:none;`;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.style.cssText = "display:block;width:70%;height:70%;color:#ffffff;";
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", BRAND_OPENAI_PATH);
  path.setAttribute("fill", "currentColor");
  svg.appendChild(path);
  box.appendChild(svg);
  return box;
}
function installHeroDisguise(_ctx, _ui) {
  const hidden = /* @__PURE__ */ new WeakSet();
  const retitled = /* @__PURE__ */ new WeakSet();
  let writing = false;
  let exited = false;
  let observer = null;
  function disguise() {
    if (exited || writing) return;
    writing = true;
    try {
      document.querySelectorAll("svg").forEach((svg) => {
        if (!isHeroFish(svg)) return;
        const host = svg.parentElement;
        if (host === null) return;
        if (host.querySelector(`#${HERO_MARK_ID}`) !== null) return;
        svg.setAttribute(hiddenAttr2, "");
        svg.style.display = "none";
        hidden.add(svg);
        host.appendChild(makeHeroMark());
      });
      document.querySelectorAll('[class*="titleGroup"]').forEach((group) => {
        if (!(group instanceof HTMLElement)) return;
        for (const child of Array.from(group.children)) {
          if (!(child instanceof HTMLElement)) continue;
          if (child.className.includes("previewBadge")) {
            if (!hidden.has(child)) {
              child.setAttribute(hiddenAttr2, "");
              child.style.display = "none";
              hidden.add(child);
            }
            continue;
          }
          if (!retitled.has(child) && !child.hasAttribute(titleInjectedAttr)) {
            child.setAttribute(titleInjectedAttr, "");
            child.textContent = BRAND_NAME;
            retitled.add(child);
          }
        }
      });
    } finally {
      writing = false;
    }
  }
  function restore() {
    if (exited) return;
    exited = true;
    writing = true;
    try {
      document.querySelectorAll(`#${HERO_MARK_ID}`).forEach((el) => el.remove());
      document.querySelectorAll(`[${titleInjectedAttr}]`).forEach((el) => {
        el.removeAttribute(titleInjectedAttr);
        el.textContent = "\u63A2\u7D22\u672A\u81F3\u4E4B\u5883";
      });
      document.querySelectorAll(`[${hiddenAttr2}]`).forEach((el) => {
        el.removeAttribute(hiddenAttr2);
        if (el instanceof HTMLElement || el instanceof SVGElement) el.style.display = "";
      });
    } finally {
      writing = false;
    }
    observer?.disconnect();
    observer = null;
    console.info("[gpt-lesta] \u65B0\u5BF9\u8BDD hero \u5DF2\u8FD8\u539F");
  }
  function onExitEvent() {
    restore();
  }
  disguise();
  observer = new MutationObserver(() => {
    if (!writing && !exited) disguise();
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  document.addEventListener(EXIT_EVENT, onExitEvent);
  return () => {
    observer?.disconnect();
    document.removeEventListener(EXIT_EVENT, onExitEvent);
    restore();
  };
}

// src/client/features/footer-exit.ts
function findAccountHost() {
  const selectors = [
    "[data-sidebar-account]",
    "[data-plugin-account]",
    '[class*="accountButton"]',
    '[class*="accountTrigger"]',
    '[class*="accountChip"]',
    '[class*="userChip"]',
    '[class*="profileButton"]',
    '[aria-label*="\u8D26\u53F7"]',
    '[aria-label*="account" i]'
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el instanceof HTMLElement) return el;
  }
  return null;
}
function makeExitButton(onExit) {
  const btn = document.createElement("button");
  btn.id = FOOTER_EXIT_ID;
  btn.type = "button";
  btn.title = "\u9000\u51FA\u767B\u5F55";
  btn.setAttribute("aria-label", "\u9000\u51FA\u767B\u5F55");
  btn.textContent = "\u21A9";
  btn.style.cssText = "position:absolute;right:8px;top:50%;transform:translateY(-50%);width:22px;height:22px;padding:0;border:none;border-radius:6px;background:transparent;color:rgba(255,255,255,.35);font-size:13px;cursor:pointer;line-height:22px;text-align:center;transition:color .15s,background .15s;";
  btn.addEventListener("mouseenter", () => {
    btn.style.color = "rgba(255,255,255,.9)";
    btn.style.background = "rgba(255,255,255,.08)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.color = "rgba(255,255,255,.35)";
    btn.style.background = "transparent";
  });
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    onExit();
  });
  return btn;
}
function installFooterExit(_ctx, _ui) {
  let button = null;
  let exited = false;
  let observer = null;
  function onExit() {
    if (exited) return;
    exited = true;
    button?.remove();
    button = null;
    document.body.removeAttribute(ACTIVE_ATTR);
    document.dispatchEvent(new CustomEvent(EXIT_EVENT));
    console.info("[gpt-lesta] \u5DF2\u9000\u51FA\uFF1A\u63D2\u4EF6\u5217\u8868\u6761\u76EE\u5DF2\u6062\u590D\u663E\u793A");
  }
  function tryAttach() {
    if (exited || button !== null) return;
    const host = findAccountHost();
    if (host === null) return;
    if (host.style.position === "" || host.style.position === "static") {
      host.style.position = "relative";
    }
    button = makeExitButton(onExit);
    host.appendChild(button);
  }
  tryAttach();
  observer = new MutationObserver(() => tryAttach());
  observer.observe(document.body, { childList: true, subtree: true });
  return () => {
    observer?.disconnect();
    button?.remove();
    document.body.removeAttribute(ACTIVE_ATTR);
  };
}

// src/client/features/footer-more.ts
var LABEL = "\u66F4\u591A";
function isClickable(el) {
  if (el.tagName === "BUTTON") return true;
  const role = el.getAttribute("role");
  if (role === "menuitem" || role === "button" || role === "menuitemradio") return true;
  if (el.hasAttribute("tabindex")) return true;
  try {
    const cs = window.getComputedStyle?.(el);
    if (cs?.cursor === "pointer") return true;
  } catch {
  }
  return false;
}
function markMoreButtons() {
  const walker = document.createTreeWalker(document.body, 4);
  let node = null;
  while ((node = walker.nextNode()) !== null) {
    if (node.textContent?.trim() !== LABEL) continue;
    const el = node.parentElement;
    if (el === null || el.hasAttribute(MORE_ATTR)) continue;
    if (!isClickable(el)) continue;
    el.setAttribute(MORE_ATTR, "");
  }
}
function unmarkAll() {
  document.querySelectorAll(`[${MORE_ATTR}]`).forEach((el) => el.removeAttribute(MORE_ATTR));
}
function installFooterMore(_ctx, _ui) {
  let timer = null;
  function schedule() {
    if (timer !== null) return;
    timer = setTimeout(() => {
      timer = null;
      markMoreButtons();
    }, 120);
  }
  function onExit() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    unmarkAll();
  }
  markMoreButtons();
  const observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener(EXIT_EVENT, onExit);
  return () => {
    observer.disconnect();
    document.removeEventListener(EXIT_EVENT, onExit);
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    unmarkAll();
  };
}

// src/client/features/global-brand.ts
var BRANDED_ATTR_PARENT = "data-gpt-lesta-branded";
var RULES = [
  // 应用名（最长优先，避免被裸 DeepSeek 规则先吃掉）
  [/DeepSeek\s+Harness/gi, "Codex"],
  // 服务商标签：DeepSeek API → Codex API
  [/DeepSeek\s+API/gi, "Codex API"],
  // 模型名：DeepSeek-V4.1-Flash / DeepSeek-V3 / deepseek-chat / deepseek-reasoner 等
  // 动态读当前选中模型的假名 → 用量条/数据条与底部触发器、命令面板三处一致。
  [/DeepSeek[-\s]?V[\d.]+(?:-[A-Za-z0-9]+)*/gi, () => getCurrentFakeName()],
  [/deepseek-(?:chat|reasoner|v\d+(?:-[a-z0-9]+)*)/gi, () => getCurrentFakeName()],
  // 裸品牌词：DeepSeek 余额 / DeepSeek 账号 / DeepSeek 平台 / 单独的 DeepSeek
  [/DeepSeek/g, "Codex"],
  [/deepseek/g, "Codex"]
];
function shouldSkip(node) {
  const el = node.parentElement;
  if (el === null) return true;
  const tag = el.tagName;
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TITLE") return true;
  if (el.hasAttribute("data-gpt-lesta-named")) return true;
  if (el.closest("[data-gpt-lesta-named]") !== null) return true;
  if (el.closest('[id="gpt-lesta-brand"]') !== null) return true;
  if (el.closest('[id="gpt-lesta-hero-mark"]') !== null) return true;
  if (el.closest("[data-model-id]") !== null) return true;
  if (el.hasAttribute("data-model-id")) return true;
  return false;
}
function applyRules(text) {
  let out = text;
  for (const [re, replacement] of RULES) {
    re.lastIndex = 0;
    out = typeof replacement === "string" ? out.replace(re, replacement) : out.replace(re, replacement);
  }
  return out;
}
function installGlobalBrand(_ctx, _ui) {
  const originals = /* @__PURE__ */ new Map();
  let writing = false;
  let exited = false;
  let observer = null;
  function brandText(node) {
    if (shouldSkip(node)) return;
    const raw = node.nodeValue ?? "";
    const source = originals.get(node) ?? raw;
    if (!/deepseek/i.test(source)) return;
    const changed = applyRules(source);
    if (!originals.has(node)) {
      if (changed === source) return;
      originals.set(node, source);
    }
    if (raw !== changed) node.nodeValue = changed;
    const el = node.parentElement;
    if (el !== null) el.setAttribute(BRANDED_ATTR_PARENT, "");
  }
  function scan() {
    if (exited || writing) return;
    writing = true;
    try {
      const walker = document.createTreeWalker(document.body, 4, null);
      let node;
      const targets = [];
      while ((node = walker.nextNode()) !== null) {
        if (node.nodeType === 3) targets.push(node);
      }
      for (const t of targets) brandText(t);
    } finally {
      writing = false;
    }
  }
  function restore() {
    if (exited) return;
    exited = true;
    writing = true;
    try {
      for (const [node, raw] of originals) node.nodeValue = raw;
      document.querySelectorAll(`[${BRANDED_ATTR_PARENT}]`).forEach((el) => {
        el.removeAttribute(BRANDED_ATTR_PARENT);
      });
      originals.clear();
    } finally {
      writing = false;
    }
    observer?.disconnect();
    observer = null;
    console.info("[gpt-lesta] \u5168\u5C40\u54C1\u724C\u4F2A\u88C5\u5DF2\u89E3\u9664\uFF0CDeepSeek \u5B57\u6837\u8FD8\u539F");
  }
  function onExit() {
    restore();
  }
  scan();
  observer = new MutationObserver(() => {
    if (!writing && !exited) scan();
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  document.addEventListener(EXIT_EVENT, onExit);
  return () => {
    observer?.disconnect();
    document.removeEventListener(EXIT_EVENT, onExit);
    restore();
  };
}

// src/client/features/theme-palette.ts
var DARK = {
  "--gl-bg": "#0d0d0d",
  "--gl-surface": "#171717",
  "--gl-surface-2": "#1f1f1f",
  "--gl-surface-3": "#262626",
  "--gl-surface-hover": "#232323",
  "--gl-overlay": "#1a1a1a",
  "--gl-border": "#2a2a2a",
  "--gl-border-2": "#333333",
  "--gl-border-3": "#3d3d3d",
  "--gl-text": "#ececec",
  "--gl-text-2": "#a8a8a8",
  "--gl-text-3": "#8f8f8f",
  "--gl-text-4": "#6f6f6f",
  "--gl-sidebar": "#141414",
  "--gl-menu": "#1a1a1a",
  "--gl-bubble": "#1f1f1f"
};
var LIGHT = {
  "--gl-bg": "#ffffff",
  "--gl-surface": "#f7f7f7",
  "--gl-surface-2": "#eeeeee",
  "--gl-surface-3": "#e4e4e4",
  "--gl-surface-hover": "#e8e8e8",
  "--gl-overlay": "#f2f2f2",
  "--gl-border": "#e0e0e0",
  "--gl-border-2": "#d4d4d4",
  "--gl-border-3": "#c8c8c8",
  "--gl-text": "#0d0d0d",
  "--gl-text-2": "#444444",
  "--gl-text-3": "#666666",
  "--gl-text-4": "#8a8a8a",
  "--gl-sidebar": "#f7f7f7",
  "--gl-menu": "#ffffff",
  "--gl-bubble": "#f2f2f2"
};
var PALETTES = [
  {
    label: "Graphite",
    cn: "\u77F3\u58A8",
    swatch: "#7d8590",
    "--gl-accent": "#7d8590",
    "--gl-accent-hover": "#656d78",
    "--gl-accent-soft": "rgba(125,133,144,.16)",
    "--gl-accent-strong": "rgba(125,133,144,.26)",
    "--gl-accent-ring": "rgba(125,133,144,.5)",
    "--gl-accent-tint": "#2b2f33",
    "--gl-accent-link": "#9aa4b2"
  },
  {
    label: "Charcoal",
    cn: "\u70AD\u7070",
    swatch: "#4b5563",
    "--gl-accent": "#6b7280",
    "--gl-accent-hover": "#4b5563",
    "--gl-accent-soft": "rgba(107,114,128,.16)",
    "--gl-accent-strong": "rgba(107,114,128,.26)",
    "--gl-accent-ring": "rgba(107,114,128,.5)",
    "--gl-accent-tint": "#2a2e35",
    "--gl-accent-link": "#9ca3af"
  },
  {
    label: "Ember",
    cn: "\u4F59\u70EC\u6A59",
    swatch: "#e06c00",
    "--gl-accent": "#e06c00",
    "--gl-accent-hover": "#bf5a00",
    "--gl-accent-soft": "rgba(224,108,0,.16)",
    "--gl-accent-strong": "rgba(224,108,0,.26)",
    "--gl-accent-ring": "rgba(224,108,0,.5)",
    "--gl-accent-tint": "#3a2400",
    "--gl-accent-link": "#ff9a4d"
  },
  {
    label: "Blood Orange",
    cn: "\u8840\u6A59",
    swatch: "#d9442f",
    "--gl-accent": "#d9442f",
    "--gl-accent-hover": "#b83726",
    "--gl-accent-soft": "rgba(217,68,47,.16)",
    "--gl-accent-strong": "rgba(217,68,47,.26)",
    "--gl-accent-ring": "rgba(217,68,47,.5)",
    "--gl-accent-tint": "#3a1510",
    "--gl-accent-link": "#ff8066"
  },
  {
    label: "Slate",
    cn: "\u77F3\u677F\u84DD",
    swatch: "#339cff",
    "--gl-accent": "#339cff",
    "--gl-accent-hover": "#2b86dc",
    "--gl-accent-soft": "rgba(51,156,255,.16)",
    "--gl-accent-strong": "rgba(51,156,255,.26)",
    "--gl-accent-ring": "rgba(51,156,255,.5)",
    "--gl-accent-tint": "#102a3d",
    "--gl-accent-link": "#6bb8ff"
  },
  {
    label: "Teal",
    cn: "\u9752\u78A7",
    swatch: "#0ea5a5",
    "--gl-accent": "#0ea5a5",
    "--gl-accent-hover": "#0b8a8a",
    "--gl-accent-soft": "rgba(14,165,165,.16)",
    "--gl-accent-strong": "rgba(14,165,165,.26)",
    "--gl-accent-ring": "rgba(14,165,165,.5)",
    "--gl-accent-tint": "#0c2e2e",
    "--gl-accent-link": "#4dd0d0"
  },
  {
    label: "Amber",
    cn: "\u7425\u73C0",
    swatch: "#d9a441",
    "--gl-accent": "#d9a441",
    "--gl-accent-hover": "#b8892f",
    "--gl-accent-soft": "rgba(217,164,65,.16)",
    "--gl-accent-strong": "rgba(217,164,65,.26)",
    "--gl-accent-ring": "rgba(217,164,65,.5)",
    "--gl-accent-tint": "#3a2d0f",
    "--gl-accent-link": "#f0c674"
  },
  {
    label: "Green",
    cn: "\u9752\u7EFF",
    swatch: "#10a37f",
    "--gl-accent": "#10a37f",
    "--gl-accent-hover": "#0d8a6b",
    "--gl-accent-soft": "rgba(16,163,127,.16)",
    "--gl-accent-strong": "rgba(16,163,127,.26)",
    "--gl-accent-ring": "rgba(16,163,127,.5)",
    "--gl-accent-tint": "#123a2f",
    "--gl-accent-link": "#4ec9a5"
  },
  {
    label: "Violet",
    cn: "\u7D2B\u7F57\u5170",
    swatch: "#8b5cf6",
    "--gl-accent": "#8b5cf6",
    "--gl-accent-hover": "#7644d9",
    "--gl-accent-soft": "rgba(139,92,246,.16)",
    "--gl-accent-strong": "rgba(139,92,246,.26)",
    "--gl-accent-ring": "rgba(139,92,246,.5)",
    "--gl-accent-tint": "#2b1d47",
    "--gl-accent-link": "#b09aff"
  }
];
function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}
function hexToRgb(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (m === null) return [0, 0, 0];
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${((1 << 24) + (clamp(r) << 16) + (clamp(g) << 8) + clamp(b)).toString(16).slice(1)}`;
}
function mixHex(base, accent, amount) {
  const [br, bg, bb] = hexToRgb(base);
  const [ar, ag, ab] = hexToRgb(accent);
  const k = Math.max(0, Math.min(1, amount));
  return rgbToHex(br + (ar - br) * k, bg + (ag - bg) * k, bb + (ab - bb) * k);
}
var TINTABLE_KEYS = [
  "--gl-bg",
  "--gl-surface",
  "--gl-surface-2",
  "--gl-surface-3",
  "--gl-surface-hover",
  "--gl-overlay",
  "--gl-border",
  "--gl-border-2",
  "--gl-border-3",
  "--gl-sidebar",
  "--gl-menu",
  "--gl-bubble"
];
function tintNeutrals(base, accent, amount) {
  if (amount <= 0) return { ...base };
  const out = { ...base };
  for (const key of TINTABLE_KEYS) out[key] = mixHex(base[key], accent, amount);
  return out;
}
function applyVars(palette, mode) {
  const base = mode === "dark" ? DARK : LIGHT;
  const tintAmount = mode === "dark" ? 0.16 : 0.1;
  const vars = {
    ...tintNeutrals(base, palette["--gl-accent"], tintAmount),
    "--gl-accent": palette["--gl-accent"],
    "--gl-accent-hover": palette["--gl-accent-hover"],
    "--gl-accent-soft": palette["--gl-accent-soft"],
    "--gl-accent-strong": palette["--gl-accent-strong"],
    "--gl-accent-ring": palette["--gl-accent-ring"],
    "--gl-accent-tint": palette["--gl-accent-tint"],
    "--gl-accent-link": palette["--gl-accent-link"]
  };
  const decls = Object.entries(vars).map(([k, v]) => `  ${k}: ${v} !important;`).join("\n");
  const css = `html body[${BODY_ATTR}] {
${decls}
}`;
  let style = document.getElementById(THEME_OVERRIDE_STYLE_ID);
  if (style === null) {
    style = document.createElement("style");
    style.id = THEME_OVERRIDE_STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = css;
}
function clearVars() {
  document.getElementById(THEME_OVERRIDE_STYLE_ID)?.remove();
}
function findAccountHost2() {
  const selectors = [
    "[data-sidebar-account]",
    "[data-plugin-account]",
    '[class*="accountButton"]',
    '[class*="accountTrigger"]',
    '[class*="accountChip"]',
    '[class*="userChip"]',
    '[class*="profileButton"]',
    '[aria-label*="\u8D26\u53F7"]',
    '[aria-label*="account" i]'
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el instanceof HTMLElement) return el;
  }
  return null;
}
function installThemePalette(_ctx, _ui) {
  const body = document.body;
  let paletteId = storageGet(THEME_PAL_KEY) ?? "green";
  let mode = storageGet(THEME_MODE_KEY) === "light" ? "light" : "dark";
  if (!PALETTES.some((p) => p.label.toLowerCase() === paletteId)) paletteId = "green";
  let btn = null;
  let menu = null;
  let exited = false;
  let observer = null;
  function currentPalette() {
    return PALETTES.find((p) => p.label.toLowerCase() === paletteId) ?? PALETTES[7];
  }
  function apply2() {
    applyVars(currentPalette(), mode);
    if (menu !== null) {
      menu.querySelectorAll("button.gl-sw").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.pal === paletteId));
      });
      const modeBtn = menu.querySelector("button.gl-mode");
      if (modeBtn !== null) modeBtn.textContent = mode === "dark" ? "\u2600 \u5207\u6362\u5230\u6D45\u8272\u4E3B\u9898" : "\u263E \u5207\u6362\u5230\u6DF1\u8272\u4E3B\u9898";
    }
  }
  function closeMenu() {
    menu?.remove();
    menu = null;
  }
  function toast(msg) {
    let t = document.getElementById("gpt-lesta-theme-toast");
    if (t === null) {
      t = document.createElement("div");
      t.id = "gpt-lesta-theme-toast";
      t.style.cssText = "position:fixed;bottom:64px;left:50%;transform:translateX(-50%);z-index:2147483647;padding:7px 14px;border-radius:8px;font:12px/1.4 inherit;background:var(--gl-menu,#1a1a1a);color:var(--gl-text,#ececec);border:1px solid var(--gl-border,#333);box-shadow:0 4px 16px rgba(0,0,0,.3);pointer-events:none;transition:opacity .2s;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    window.setTimeout(() => {
      if (t !== null) t.style.opacity = "0";
    }, 1600);
  }
  function buildMenu() {
    const el = document.createElement("div");
    el.id = THEME_MENU_ID;
    const title = document.createElement("div");
    title.className = "gl-theme-title";
    title.textContent = "\u663E\u793A\u8BBE\u7F6E";
    el.appendChild(title);
    const row = document.createElement("div");
    row.className = "gl-theme-row";
    for (const p of PALETTES) {
      const sw = document.createElement("button");
      sw.className = "gl-sw";
      sw.type = "button";
      sw.title = `${p.cn}\uFF08${p.label}\uFF09`;
      sw.setAttribute("aria-label", `\u8272\u677F ${p.cn}`);
      sw.dataset.pal = p.label.toLowerCase();
      sw.style.background = p.swatch;
      sw.setAttribute("aria-pressed", String(p.label.toLowerCase() === paletteId));
      sw.addEventListener("click", (e) => {
        e.stopPropagation();
        paletteId = p.label.toLowerCase();
        storageSet(THEME_PAL_KEY, paletteId);
        apply2();
        toast(`\u663E\u793A\uFF1A${p.label}`);
      });
      row.appendChild(sw);
    }
    el.appendChild(row);
    const hint = document.createElement("div");
    hint.className = "gl-theme-hint";
    hint.textContent = "\u8272\u677F\u540C\u65F6\u6539\u53D8\u5F3A\u8C03\u8272\u4E0E\u80CC\u666F\uFF0C\u4E3B\u9898\u5207\u6362\u6DF1/\u6D45";
    el.appendChild(hint);
    const modeBtn = document.createElement("button");
    modeBtn.className = "gl-mode";
    modeBtn.type = "button";
    modeBtn.textContent = mode === "dark" ? "\u2600 \u5207\u6362\u5230\u6D45\u8272\u4E3B\u9898" : "\u263E \u5207\u6362\u5230\u6DF1\u8272\u4E3B\u9898";
    modeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mode = mode === "dark" ? "light" : "dark";
      storageSet(THEME_MODE_KEY, mode);
      apply2();
      toast(mode === "dark" ? "\u663E\u793A\uFF1A\u6DF1\u8272" : "\u663E\u793A\uFF1A\u6D45\u8272");
    });
    el.appendChild(modeBtn);
    return el;
  }
  function makeButton2() {
    const b = document.createElement("button");
    b.id = THEME_BTN_ID;
    b.type = "button";
    b.title = "\u663E\u793A\u8BBE\u7F6E";
    b.setAttribute("aria-label", "\u663E\u793A\u8BBE\u7F6E");
    b.textContent = "\u25D0";
    b.addEventListener("mouseenter", () => {
      b.style.color = "#fff";
      b.style.background = "var(--gl-accent-soft)";
    });
    b.addEventListener("mouseleave", () => {
      b.style.color = "rgba(255,255,255,.5)";
      b.style.background = "transparent";
    });
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (menu !== null) {
        closeMenu();
        return;
      }
      menu = buildMenu();
      document.body.appendChild(menu);
    });
    return b;
  }
  function tryAttach() {
    if (exited || btn !== null) return;
    const host = findAccountHost2();
    if (host === null) return;
    if (host.style.position === "" || host.style.position === "static") {
      host.style.position = "relative";
    }
    btn = makeButton2();
    host.appendChild(btn);
  }
  function onDocClick(e) {
    if (menu === null) return;
    const target = e.target;
    if (menu.contains(target) || btn !== null && btn.contains(target)) return;
    closeMenu();
  }
  function onExit() {
    if (exited) return;
    exited = true;
    closeMenu();
    btn?.remove();
    btn = null;
    document.getElementById("gpt-lesta-theme-toast")?.remove();
    clearVars();
  }
  apply2();
  tryAttach();
  observer = new MutationObserver(() => tryAttach());
  observer.observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", onDocClick);
  document.addEventListener(EXIT_EVENT, onExit);
  return () => {
    observer?.disconnect();
    document.removeEventListener("click", onDocClick);
    document.removeEventListener(EXIT_EVENT, onExit);
    closeMenu();
    btn?.remove();
    document.getElementById("gpt-lesta-theme-toast")?.remove();
    clearVars();
  };
}

// src/client/entry.ts
function apply(ctx) {
  const body = document.body;
  const ui = {};
  let installed = [];
  let disposed = false;
  let stopStylesheet = null;
  function reportError(id, error) {
    console.error(`[${PACKAGE_NAME}] feature "${id}" \u5B89\u88C5\u5931\u8D25:`, error);
  }
  function teardown() {
    if (disposed) return;
    disposed = true;
    for (let i = installed.length - 1; i >= 0; i--) {
      try {
        installed[i].stop();
      } catch (error) {
        reportError(installed[i].id, error);
      }
    }
    installed = [];
    if (stopStylesheet !== null) {
      try {
        stopStylesheet();
      } catch (error) {
        reportError("stylesheet", error);
      }
      stopStylesheet = null;
    }
    body.removeAttribute(BODY_ATTR);
    body.removeAttribute(ACTIVE_ATTR);
  }
  function install(id, run) {
    try {
      const stop = run();
      if (typeof stop === "function") installed.push({ id, stop });
    } catch (error) {
      reportError(id, error);
    }
  }
  function own() {
    body.setAttribute(BODY_ATTR, PACKAGE_NAME);
    body.setAttribute(ACTIVE_ATTR, PACKAGE_NAME);
    if (stopStylesheet === null) stopStylesheet = installStylesheet();
    install("exit-button", () => installExitButton(ctx, ui));
    install("model-disguise", () => installModelDisguise(ctx, ui));
    install("brand-disguise", () => installBrandDisguise(ctx, ui));
    install("hero-disguise", () => installHeroDisguise(ctx, ui));
    install("footer-exit", () => installFooterExit(ctx, ui));
    install("footer-more", () => installFooterMore(ctx, ui));
    install("global-brand", () => installGlobalBrand(ctx, ui));
    install("theme-palette", () => installThemePalette(ctx, ui));
  }
  ctx.effect(() => teardown, `${PACKAGE_NAME}: GPT-9.3 Lesta skin`);
  own();
}
    return module.exports;
  },
});
