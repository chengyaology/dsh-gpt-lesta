// 构建脚本：把 client / host 源码打成 lib/ 产物，供 DSH 加载器读取。
// 对应上游 scripts/build/build.mjs，这里极简化，用 esbuild 一把梭。
import { build } from 'esbuild'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const watch = process.argv.includes('--watch')

const common = {
  bundle: true,
  format: 'esm',
  target: 'es2022',
  logLevel: 'info',
}

mkdirSync(resolve(root, 'lib/host'), { recursive: true })

await Promise.all([
  build({
    ...common,
    entryPoints: [resolve(root, 'src/client/entry.ts')],
    outfile: resolve(root, 'lib/client.js'),
  }),
  build({
    ...common,
    platform: 'node',
    entryPoints: [resolve(root, 'src/host/index.ts')],
    outfile: resolve(root, 'lib/host/index.js'),
  }),
])

if (watch) {
  console.log('watch 模式：源码变动后需重新运行 npm run build（极简版未接增量监听）')
}
