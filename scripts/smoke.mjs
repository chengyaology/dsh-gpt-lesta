// 冒烟测试：用 jsdom 模拟 DSH 页面，验证模型伪装 + 退出联动。
import { JSDOM } from 'jsdom'
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dom = new JSDOM(`<!doctype html><html><head></head><body>
  <div class="composer">
    <button class="model-trigger">deepseek-chat</button>
    <div class="model-picker">
      <div class="model-item" role="option">deepseek-chat</div>
      <div class="model-item" role="option">deepseek-reasoner</div>
    </div>
  </div>
</body></html>`, { url: 'http://localhost' })

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.MutationObserver = dom.window.MutationObserver
globalThis.CustomEvent = dom.window.CustomEvent
globalThis.KeyboardEvent = dom.window.KeyboardEvent
globalThis.HTMLElement = dom.window.HTMLElement

const { apply } = await import(pathToFileURL(resolve(root, 'lib/client.js')).href)

let effectFn = null
const ctx = { effect: (fn) => { effectFn = fn } }
apply(ctx)
const teardown = effectFn ? effectFn() : null

const trigger = document.querySelector('.model-trigger')
const items = [...document.querySelectorAll('.model-item')]
const badge = document.querySelector('[data-gpt-lesta-badge]')

const results = {
  '触发器名已伪装为 gpt-9.3-lesta': trigger.textContent.replace(/NEW$/,'').trim() === 'gpt-9.3-lesta',
  'NEW 角标已注入': badge !== null,
  '伪装项已置顶（列表第一项）': items[0].textContent.includes('gpt-9.3-lesta'),
  '样式表已挂载': document.getElementById('dsh-gpt-lesta-style') !== null,
  'body 标记已加': document.body.hasAttribute('data-dsh-gpt-lesta'),
}

// 派发退出事件，验证还原
document.dispatchEvent(new CustomEvent('gpt-lesta:exit'))
await new Promise(r => setTimeout(r, 0))

results['退出后触发器名还原'] = trigger.textContent.replace(/NEW$/,'').trim() === 'deepseek-chat'
results['退出后角标移除'] = document.querySelector('[data-gpt-lesta-badge]') === null

// 验证 teardown 可清理
if (teardown) teardown()
results['teardown 后样式表移除'] = document.getElementById('dsh-gpt-lesta-style') === null

let pass = true
for (const [name, ok] of Object.entries(results)) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`)
  if (!ok) pass = false
}
console.log('\n' + (pass ? '全部通过' : '存在失败项'))
process.exit(pass ? 0 : 1)
