// Rehace los dibujos de frames-hat/ donde la cabeza de Clawd no está para arriba (hooks/tumble.ts).
// Correrlo después de gen_hats.py: node tools/gen_tumble.mjs
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { HATS, HEADS } from '../hooks/hats.ts'
import { SPRITES } from '../hooks/sprites.ts'
import { TUMBLES, tumbled } from '../hooks/tumble.ts'

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname))
const [CW, CH, TOP, S] = [48, 40, 8, 4]
function framesOf(t) {
  const a = t.a0[2] > 0 ? t.a0 : [0, 0, t.w, t.h], ox = Math.round(20 - (a[0] + a[2] / 2)), oy = CH - (a[1] + a[3])
  const raw = [...t.base]
  const place = () => {
    const out = new Uint8Array(CW * CH).fill(255)
    raw.forEach((c, i) => { const x = i % t.w + ox, y = Math.floor(i / t.w) + oy; if (c !== '.' && x >= 0 && x < CW && y >= 0 && y < CH) out[y * CW + x] = parseInt(c, 36) })
    return out
  }
  return [place(), ...t.deltas.map(d => {
    for (const tok of d ? d.split(',') : []) { const [one, run] = tok.split('*'), at = parseInt(one.slice(0, -1), 36); raw.fill(one.at(-1), at, at + (run ? parseInt(run, 36) : 1)) }
    return place()
  })]
}
export function pixels(name, key, n) {
  const hat = HATS[key], letters = Object.keys(hat.colors), base = SPRITES[name].palette.length, tone = c => base + letters.indexOf(c)
  let f = framesOf(SPRITES[name])[n]
  const at = TUMBLES[name]?.[n] ?? HEADS[name][n]
  if (at?.length === 3) f = tumbled(f, CW, CH, hat, hat.art, at, tone)
  else if (at) {
    const left = Math.floor((at[0] - hat.art[0].length) / 2), top = hat.over ? at[1] - hat.art.length + (hat.drop ?? 0) : at[1]
    hat.art.forEach((row, j) => [...row].forEach((c, i) => { const x = left + i, y = top + j; if (c !== '.' && x >= 0 && x < CW && y >= 0 && y < CH && (f[y * CW + x] === 255 || !hat.over)) f[y * CW + x] = tone(c) }))
  }
  return { f, colors: [...SPRITES[name].palette, ...Object.values(hat.colors)] }
}
export function rgba({ f, colors }, mirror) {
  const [w, h] = [CW * S, (CH - TOP) * S], out = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const col = Math.floor(x / S), from = mirror ? CW - 1 - 8 - col : col
    const v = from < 0 ? 255 : f[(Math.floor(y / S) + TOP) * CW + from]
    if (v !== 255) out.writeUInt32BE(parseInt(colors[v].slice(1), 16) * 256 + 255, (y * w + x) * 4)
  }
  return { w, h, out }
}
function png({ w, h, out }) {
  const chunk = (type, data) => { const b = Buffer.concat([Buffer.from(type), data]), len = Buffer.alloc(4), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(zlib.crc32(b)); return Buffer.concat([len, b, crc]) }
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 6], 8)
  const raw = Buffer.concat(Array.from({ length: h }, (_, y) => Buffer.concat([Buffer.from([0]), out.subarray(y * w * 4, (y + 1) * w * 4)])))
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  let made = 0
  for (const [name, spots] of Object.entries(TUMBLES)) for (const n of Object.keys(spots)) for (const key of Object.keys(HATS)) {
    const worn = pixels(name, key, +n)
    for (const m of [false, true]) { fs.writeFileSync(`${ROOT}/frames-hat/${key}/${name}/${n}${m ? 'm' : ''}.png`, png(rgba(worn, m))); made++ }
  }
  console.log(`${made} dibujos`)
}
