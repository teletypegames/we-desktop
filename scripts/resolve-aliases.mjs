// The root alias in the compiled main process.
//
// The sources import each other from the root (`@/domain/…`, the `paths` of tsconfig.json),
// which TypeScript and esbuild understand but Node's `require` does not. tsc leaves the
// specifiers as they are, so after it this turns every `require("@/x")` in build/ into the
// relative path from that file to build/x. The preload and renderer bundles need nothing:
// esbuild reads the paths itself.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const outDir = join(root, 'build')
const ALIAS = /require\((["'])@\/([^"']+)\1\)/g

let files = 0
for (const entry of await readdir(outDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.js')) continue
  const file = join(entry.parentPath, entry.name)
  const text = await readFile(file, 'utf8')
  const resolved = text.replace(ALIAS, (_whole, quote, path) => {
    const target = relative(dirname(file), join(outDir, path)).split(sep).join('/')
    return `require(${quote}${target.startsWith('.') ? target : `./${target}`}${quote})`
  })
  if (resolved === text) continue
  await writeFile(file, resolved)
  files++
}
console.log(`resolved the root alias in ${files} files`)
