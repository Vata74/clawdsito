import zlib from 'node:zlib'
import { G, GAME_SPRITES, SPRITES } from './juego.mjs'

const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = buf => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4)
  return out
}
/** Un PNG de paleta: el color 0 es transparente. */
export function png(w, h, at, colors) {
  const head = Buffer.alloc(13)
  head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 3
  const raw = Buffer.alloc((w + 1) * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw[y * (w + 1) + x + 1] = at(x, y)
  const plte = Buffer.from(['#000000', ...colors].flatMap(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))))
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', plte), chunk('tRNS', Buffer.from([0])), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

/** Todos los cuadros de una animación, como listas de colores (0, transparente). */
function framesOf(s) {
  const raw = [...s.base].map(c => (c === '.' ? 0 : parseInt(c, 36) + 1)), out = [[...raw]]
  for (const d of s.deltas) {
    for (const k of d ? d.split(',') : []) {
      const [spot, run = '1'] = k.split('*')
      const at = parseInt(spot.slice(0, -1), 36), c = spot.at(-1)
      raw.fill(c === '.' ? 0 : parseInt(c, 36) + 1, at, at + parseInt(run, 36))
    }
    out.push([...raw])
  }
  return out
}
function wear(frames, w, h, colors, hat, heads, turns = {}) {
  const keys = Object.keys(hat.colors), base = colors.length + 1, wide = hat.art[0].length
  colors.push(...Object.values(hat.colors))
  frames.forEach((f, n) => {
    const at = turns[n] ?? heads[n]
    if (!at) return
    const left = Math.floor((at[0] - wide) / 2), top = hat.over ? at[1] - hat.art.length + (hat.drop ?? 0) : at[1]
    const art = hat.more ? [hat.art, ...hat.more][Math.floor(n / 2) % (hat.more.length + 1)] : hat.art
    if (at.length === 3) {
      // acá el vacío es 0; en el juego, 255
      const worn = G.tumble.tumbled(f.map(c => (c ? c : 255)), w, h, hat, art, at, c => base + keys.indexOf(c))
      frames[n] = Array.from(worn, c => (c === 255 ? 0 : c))
      return
    }
    art.forEach((row, j) => [...row].forEach((c, i) => {
      const x = left + i, y = top + j
      if (c !== '.' && x >= 0 && x < w && y >= 0 && y < h && (!hat.over || !f[y * w + x])) f[y * w + x] = base + keys.indexOf(c)
    }))
  })
}
/** Una animación en un lienzo de 48×40, con los pies abajo y al medio. `cut`: qué cuadros. */
export function sheet(name, { hat = '', cut = null } = {}) {
  const s = GAME_SPRITES[name] ?? SPRITES[name]
  if (!s) throw new Error(`No existe la animación ${name}`)
  const own = !GAME_SPRITES[name], [W, H] = [48, 40]
  const colors = [...s.palette], a = own ? (s.a0[2] > 0 ? s.a0 : [0, 0, s.w, s.h]) : [0, 0, 48, 40]
  const ox = own ? Math.round(20 - (a[0] + a[2] / 2)) : 0, oy = own ? 40 - (a[1] + a[3]) : 0
  let frames = framesOf(s).map(raw => {
    const f = new Array(W * H).fill(0)
    raw.forEach((c, i) => { const x = i % s.w + ox, y = Math.floor(i / s.w) + oy; if (c && x >= 0 && x < W && y >= 0 && y < H) f[y * W + x] = c })
    return f
  })
  if (hat) wear(frames, W, H, colors, G.wardrobe.WARDROBE[hat] ?? G.hats.HATS[hat], own ? G.hats.HEADS[name] : [], G.tumble.TUMBLES[name])
  if (cut) frames = frames.slice(cut[0], cut[1])
  return { n: frames.length, fps: s.fps, png: png(W * frames.length, H, (x, y) => frames[Math.floor(x / W)][y * W + x % W], colors) }
}
