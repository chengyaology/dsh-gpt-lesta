/**
 * 宿主半边入口（node 侧）。
 *
 * dsh-claude-style 的宿主半边做私有路由、设置、用量等一堆事；本框架只做 UI 皮肤，
 * 宿主侧留空即可——DSH 加载器需要这个入口存在，但不要求它导出能力。
 * 后续若要加「读取用户设置 / 私有路由」（比如退出开关持久化），在这里加 ctx 注册。
 */

export interface Config {}

export const name = 'dsh-gpt-lesta-skin'

export function apply(_ctx: unknown, _config: Config) {
  // 宿主侧暂无注册。扩展点：ctx.on(...)、ctx.router.get(...) 等。
}
