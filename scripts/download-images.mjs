// Бүх зургийг public/images/ руу татаж, сайтыг локал файл ашиглахаар тохируулна.
// Ажиллуулах: npm run images   (дараа нь npm run build)
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const src = await readFile(new URL('../src/data/images.ts', import.meta.url), 'utf8')
const list = []
for (const m of src.matchAll(/\bu\('(\w+)', '([\w-]+)'/g)) list.push([m[1], `https://images.unsplash.com/photo-${m[2]}?auto=format&fit=crop&q=80&w=2000`])
for (const m of src.matchAll(/\bw\('(\w+)', '([^']+)'/g)) list.push([m[1], `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(m[2])}?width=1600`])

await mkdir(new URL('../public/images/', import.meta.url), { recursive: true })
const manifest = {}
const failed = []
for (const [key, url] of list) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'khugjiltei-demo/1.0' } })
    if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(String(res.status))
    await writeFile(new URL(`../public/images/${key}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()))
    manifest[key] = `./images/${key}.jpg`
    console.log('OK  ', key)
  } catch (e) {
    failed.push(key)
    console.log('FAIL', key, e.message)
  }
}
await writeFile(new URL('../src/data/local-images.json', import.meta.url), JSON.stringify(manifest, null, 2))
console.log(`\n${list.length - failed.length}/${list.length} зураг татагдлаа.${failed.length ? ' Амжилтгүй: ' + failed.join(', ') : ''}`)
