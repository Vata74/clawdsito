// Arma la web en web/dist: node web/armar.mjs (antes, node wiki/armar.mjs, de donde salen Clawd y el paisaje).
// Usa esbuild: el de ESBUILD si está puesto, si no `npx esbuild`.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { deflateSync } from 'node:zlib'
import { ICONS } from '../clawd-pet/hooks/icons.ts'

const HERE = import.meta.dirname, OUT = path.join(HERE, 'dist'), WIKI = path.join(HERE, '../wiki/dist')
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'sounds'), { recursive: true })
const args = [path.join(HERE, 'app.ts'), '--bundle', '--minify', '--format=esm', '--target=es2022', '--jsx=transform', '--jsx-factory=h', `--inject:${path.join(HERE, 'h.ts')}`, '--loader:.ts=ts', '--charset=utf8', `--outfile=${path.join(OUT, 'app.js')}`, '--log-level=warning']
if (process.env.ESBUILD) execFileSync(process.env.ESBUILD, args, { stdio: ['ignore', 'inherit', 'inherit'] })
else execFileSync('npx', ['-y', 'esbuild', ...args], { stdio: ['ignore', 'inherit', 'inherit'] })
for (const f of ['estilo.css', 'manifest.webmanifest', '_headers', '_redirects']) fs.copyFileSync(path.join(HERE, f), path.join(OUT, f))
for (const f of fs.readdirSync(path.join(HERE, '../clawd-pet/sounds'))) fs.copyFileSync(path.join(HERE, '../clawd-pet/sounds', f), path.join(OUT, 'sounds', f))
fs.copyFileSync(path.join(WIKI, 'a/dancinghappy.png'), path.join(OUT, 'bailando.png'))
fs.copyFileSync(path.join(WIKI, 'f/noche.svg'), path.join(OUT, 'noche.svg'))
fs.writeFileSync(path.join(OUT, 'clawd.svg'), ICONS.clawd)
// el paquete lleva su huella: al cambiar, ningún celu se queda con el viejo
const stamp = Buffer.from(await crypto.subtle.digest('SHA-256', fs.readFileSync(path.join(OUT, 'app.js')))).toString('hex').slice(0, 10)
fs.renameSync(path.join(OUT, 'app.js'), path.join(OUT, `app-${stamp}.js`))
fs.writeFileSync(path.join(OUT, 'index.html'), fs.readFileSync(path.join(HERE, 'index.html'), 'utf8').replace('/app.js', `/app-${stamp}.js`).replace('/estilo.css', `/estilo.css?${stamp}`))

/** El ícono del celu: Clawd sobre la noche, en PNG. */
const crc = b => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)) } return ~c >>> 0 }
const chunk = (type, data) => { const body = Buffer.concat([Buffer.from(type), data]), out = Buffer.alloc(body.length + 8); out.writeUInt32BE(data.length); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4); return out }
const rects = [...ICONS.clawd.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#(\w{6})"/g)].map(m => [...m.slice(1, 5).map(Number), m[5]])
for (const size of [180, 192, 512]) {
  const unit = Math.floor(size / 18), wide = Math.max(...rects.map(r => r[0] + r[2])), low = Math.min(...rects.map(r => r[0])), tall = Math.max(...rects.map(r => r[1] + r[3])), top = Math.min(...rects.map(r => r[1]))
  const [dx, dy] = [Math.round((size - (wide - low) * unit) / 2) - low * unit, Math.round((size - (tall - top) * unit) / 2) - top * unit]
  const raw = Buffer.alloc((size * 3 + 1) * size)
  const put = (x, y, hex) => raw.set(Buffer.from(hex, 'hex'), y * (size * 3 + 1) + 1 + x * 3)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) put(x, y, '1c2446')
  for (const [x, y, w, h, hex] of rects) for (let b = 0; b < h * unit; b++) for (let a = 0; a < w * unit; a++) put(Math.round(dx + x * unit + a), Math.round(dy + y * unit + b), hex)
  const head = Buffer.alloc(13); head.writeUInt32BE(size); head.writeUInt32BE(size, 4); head.set([8, 2, 0, 0, 0], 8)
  fs.writeFileSync(path.join(OUT, `icono-${size}.png`), Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]))
}
console.log(`web/dist lista: ${Math.round(fs.statSync(path.join(OUT, `app-${stamp}.js`)).size / 1024)} KB de juego`)
