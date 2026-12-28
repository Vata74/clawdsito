// Dibuja las animaciones propias del juego con las reglas de los sprites oficiales (cuerpo de
// 16x12, costado en sombra, ojos de 2x2, 12 cuadros por segundo) y escribe hooks/game-sprites.ts
// y las imágenes de frames/ y frames-hat/. Uso: node tools/gen_game.mjs [hoja.png] [qué animaciones]
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { stripTypeScriptTypes } from 'node:module'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const CW = 48, CH = 40, AX = 20, AY = 40, PIC_PX = 32
const load = async f => import('data:text/javascript;base64,' + Buffer.from(stripTypeScriptTypes(fs.readFileSync(`${ROOT}/hooks/${f}`, 'utf8'), { mode: 'transform' })).toString('base64'))
const { SPRITES } = await load('sprites.ts')
const { HATS, HEADS } = await load('hats.ts')

// Los tonos salen de los sprites oficiales; solo el marrón oscuro y el gris oscuro son nuevos.
const C = {
  skin: '#d97757', shade: '#be684d', eye: '#141413',
  wood: '#be8433', woodDark: '#8c5f2a', metal: '#c1c0b5', metalDark: '#86867e',
  rock: '#86867e', rockLight: '#a9a89d', rockDark: '#5f5f59',
  gem: '#77c3ab', gemDark: '#378f75', gemLight: '#faf7e5', spark: '#efb154', sparkLight: '#f4db99',
}

// --- lienzo: filas de colores, null es transparente ---
const blank = () => Array.from({ length: CH }, () => Array(CW).fill(null))
const dot = (g, x, y, c) => { if (x >= 0 && x < CW && y >= 0 && y < CH) g[y][x] = c }
const rect = (g, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(g, x + i, y + j, c) }
const art = (g, x, y, rows, key) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && dot(g, x + i, y + j, C[key[c]])))

/** Un cuadro oficial sobre el lienzo, con los pies en el mismo lugar que en el plugin. */
function official(name, n) {
  const t = SPRITES[name], a = t.a0[2] > 0 ? t.a0 : [0, 0, t.w, t.h]
  const ox = Math.round(AX - (a[0] + a[2] / 2)), oy = AY - (a[1] + a[3])
  const raw = [...t.base]
  for (const d of t.deltas.slice(0, n)) if (d) for (const k of d.split(',')) raw[parseInt(k.slice(0, -1), 36)] = k.at(-1)
  const g = blank()
  raw.forEach((c, i) => c !== '.' && dot(g, i % t.w + ox, Math.floor(i / t.w) + oy, t.palette[parseInt(c, 36)]))
  return { g, head: HEADS[name][n] }
}

/** Clawd de costado, mirando a la derecha: `lean` corre el torso, `top` es la fila de la cabeza. */
function body(g, { lean = 0, top = 24, shut = false }) {
  for (const [i, x] of [12, 16, 20, 24].entries()) rect(g, x + 1, 35, 2, 5, i === 0 ? C.shade : C.skin)
  const x = 12 + lean
  rect(g, x, top, 16, 36 - top, C.skin)
  rect(g, x, top, 3, 36 - top, C.shade)
  for (const ex of [6, 14]) shut ? rect(g, x + ex - 1, top + 4, 3, 1, C.eye) : rect(g, x + ex, top + 2, 2, 2, C.eye)
  return [2 * x + 16, top]
}

/** El pico, con la mano en (hx, hy) y el mango apuntando a `deg` (0 derecha, 90 arriba). */
function pickaxe(g, hx, hy, deg) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy, vy = ux
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const dx = x + .5 - hx, dy = y + .5 - hy
    const u = dx * ux + dy * uy, v = dx * vx + dy * vy
    const mid = 10.5 - v * v / 16, thick = 1.7 - Math.abs(v) / 9
    if (Math.abs(v) < 6.6 && Math.abs(u - mid) < thick) dot(g, x, y, u > mid + .1 ? C.metal : C.metalDark)
    else if (u > -2.5 && u < 9.5 && Math.abs(v) < 1) dot(g, x, y, v > 0 ? C.woodDark : C.wood)
  }
}

const ROCK_KEY = { '#': 'rock', 'o': 'rockLight', 'x': 'rockDark', 'g': 'sparkLight', 'G': 'spark' }
const ROCKS = [
  ['...ooooo....', '..oo####x...', '.oo######x..', '.o#######xx.', 'oo########x.', 'o#########xx', '#########xxx', '.##xxxxxxxx.'],
  ['...ooxoo....', '..oo#x##x...', '.oo##xx##x..', '.o####x##xx.', 'oo########x.', 'o#########xx', '#########xxx', '.##xxxxxxxx.'],
  ['...ooxoo....', '..oo#x##x...', '.oo##xx##x..', '.o#x##x##xx.', 'oo#xx#xgx#x.', 'o###x##Gg#xx', '#########xxx', '.##xxxxxxxx.'],
]
const RUBBLE = ['............', '.oo.....ox..', 'o##x.ox.##x.', '.xx..xx..x..']
const NUGGET = ['..wgg..', '.wgggG.', 'wggggGG', 'gggggGG', '.gGGGG.']
// lo que se encuentra, de lo más común a lo más raro; el mismo dibujo es su ícono en la mochila
Object.assign(C, { coal: '#4a4a52', coalDark: '#34343c', coalLight: '#75757f', iron: '#c79a86', ironDark: '#9a6b58', ironLight: '#ead2c6', goldDark: '#be8433' })
const ORES = {
  piedra: { art: NUGGET, key: { w: 'rockLight', g: 'rock', G: 'rockDark' } },
  carbon: { art: NUGGET, key: { w: 'coalLight', g: 'coal', G: 'coalDark' } },
  hierro: { art: NUGGET, key: { w: 'ironLight', g: 'iron', G: 'ironDark' } },
  oro: { art: NUGGET, key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  gema: { art: ['..www..', '.wgggG.', 'wgggGGG', '.ggGGG.', '..gGG..', '...G...'], key: { w: 'gemLight', g: 'gem', G: 'gemDark' } },
}
// lo que da el bosque y lo que da el agua
Object.assign(C, {
  leaf: '#599036', leafDark: '#3a6b1d', leafLight: '#7cb456', red: '#c8503f', redDark: '#93362b', redLight: '#ec8a73',
  water: '#699acb', waterDark: '#4a76a3', waterLight: '#b9d3ea', fish: '#93a9b8', fishDark: '#647a8a', fishLight: '#d3dee5',
  trout: '#a98a5c', troutDark: '#7c6340', octo: '#b0719c', octoDark: '#7f4d70', octoLight: '#d9a5c8', pearl: '#ece6ee', pearlDark: '#b7a9c4',
})
const FISH = ['.....www..', 'G..wgggggw.', 'GGgggggkgg', 'G..GggggG.', '.....GG...'].map(r => r.slice(0, 10))
const WOODS = {
  madera: { art: ['.wwwwww..', 'wggggggyy', 'ggGgggyGy', 'GGGGGGyyy', '.GGGGGGy.'], key: { w: 'spark', g: 'wood', G: 'woodDark', y: 'sparkLight' } },
  manzana: { art: ['...kl..', '.ggkgg.', 'gwggggG', 'gwggggG', 'gggggGG', '.ggGGG.'], key: { w: 'redLight', g: 'red', G: 'redDark', k: 'woodDark', l: 'leafLight' } },
  miel: { art: ['.kkkkk.', '..www..', '.wgggG.', 'wgllggG', 'wgllggG', '.gggGG.'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark', k: 'woodDark', l: 'gemLight' } },
  ambar: { art: ['..wgg..', '.wggGG.', 'wggkgGG', 'ggkkkGG', '.ggkGG.', '..gGG..'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark', k: 'woodDark' } },
  hoja: { art: ['....wg.', '..wwggg', '.wwgkgG', '.wgkggG', '.gkggG.', 'k.GGG..'], key: { w: 'gemLight', g: 'gem', G: 'gemDark', k: 'gemDark' } },
}
const FISHES = {
  sardina: { art: FISH, key: { w: 'fishLight', g: 'fish', G: 'fishDark', k: 'eye' } },
  trucha: { art: FISH, key: { w: 'sparkLight', g: 'trout', G: 'troutDark', k: 'eye' } },
  pulpo: { art: ['..www..', '.wgggG.', '.gkgkG.', '.ggggG.', 'gGgGgGg', 'G.g.G.g'], key: { w: 'octoLight', g: 'octo', G: 'octoDark', k: 'eye' } },
  dorado: { art: FISH, key: { w: 'gemLight', g: 'spark', G: 'goldDark', k: 'eye' } },
  perla: { art: ['.PPPPP.', 'PpPpPpP', '..www..', '.wwwgG.', 'P.wgG.P', '.PPPPP.'], key: { P: 'skin', p: 'shade', w: 'gemLight', g: 'pearl', G: 'pearlDark' } },
}
const ICONS = {
  ...ORES, ...WOODS, ...FISHES,
  pico: { art: ['.mmmmm...', 'M..MMmm..', '....kwMm.', '...kw..Mm', '..kw....m', '.kw.....m', 'kw.......', 'k........'], key: { m: 'metal', M: 'metalDark', w: 'wood', k: 'woodDark' } },
  hacha: { art: ['...mm....', '..mmMkw..', '.mmmMwk..', 'mmmMwkM..', '.mm.wk...', '...wk....', '..wk.....', '.wk......', 'wk.......'], key: { m: 'metal', M: 'metalDark', w: 'wood', k: 'woodDark' } },
  cana: { art: ['......wwl', '.....wk.l', '....wk..l', '...wk...l', '..wk....r', '.Mk.....R', 'wMM......', 'k........'], key: { w: 'wood', k: 'woodDark', l: 'gemLight', r: 'red', R: 'gemLight', M: 'metalDark' } },
  cafe: { art: ['..l..l...', '...l..l..', '.wwwwww..', '.gkkkkgGG', '.gggggG.G', '.gggggGG.', '.gggggG..', '..GGGG...'], key: { w: 'gemLight', g: 'rockLight', G: 'rock', k: 'woodDark', l: 'rockDark' } },
  comida: { art: ['..wwww...', '.wggggG..', 'wgggggGG.', 'gggggGG..', '.ggGGG...', '..GG.bb..', '......bbb', '......bb.'], key: { w: 'redLight', g: 'wood', G: 'woodDark', b: 'gemLight' } },
  moneda: { art: ['..www..', '.wgggG.', 'wggGggG', 'wgGgggG', 'wggGggG', '.gggGG.', '..GGG..'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  mochila: {
    art: ['....kkkk....', '...kk..kk...', '..wggggggG..', '.wggggggggG.', '.gggggggggG.', '.GGGGyyGGGG.', 'kgggGyyGgggk', 'kgggggggggGk', 'kgwwwwwwwgGk', 'kgwggggggGGk', '.gwggggggGG.', '.gGGGGGGGGG.'],
    key: { w: 'ironLight', g: 'skin', G: 'shade', k: 'woodDark', y: 'spark' },
  },
}
const RX = 34, RY = 32

/** Pedacitos que saltan del golpe: [vx, vy, color, tamaño], con gravedad. */
const CHIPS = [[-1.5, -2.6, C.rockLight, 2], [1.3, -3, C.rock, 2], [.4, -3.6, C.spark, 1], [-.7, -3.3, C.sparkLight, 1], [2, -1.9, C.rockDark, 1], [-2.2, -1.5, C.spark, 1]]
const chips = (g, t, more = 1) => CHIPS.forEach(([vx, vy, c, s]) => {
  const y = Math.round(31 + vy * more * t + .55 * t * t)
  if (y < 39) rect(g, Math.round(39 + vx * more * t), y, s, s, c)
})
const sparkle = (g, x, y, big) => {
  dot(g, x, y, C.gemLight)
  if (big) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dot(g, x + i, y + j, C.sparkLight)
}

// Un golpe: levanta, se estira, baja en dos cuadros, pega (ojos apretados) y rebota.
// [ángulo del pico, mano x, mano y, torso, cabeza, ojos cerrados, tiempo desde el golpe]
const SWING = [
  [40, 29, 28, 0, 24, false, 4], [75, 28, 25, 0, 24, false, 5], [108, 27, 23, -1, 23, false, 6], [126, 26, 22, -1, 23, false, -1],
  [130, 26, 22, -1, 23, false, -1], [130, 26, 22, -1, 23, false, -1], [70, 29, 24, 1, 24, true, -1], [-4, 31, 27, 2, 26, true, 0],
  [-6, 31, 27, 2, 26, true, 1], [4, 31, 27, 1, 25, false, 2], [18, 30, 28, 0, 24, false, 3],
]
function swing(n, k) {
  const [deg, hx, hy, lean, top, shut, since] = SWING[k]
  const g = blank()
  const hit = since >= 0 && k >= 7
  const stage = hit ? n + 1 : n
  const shake = k === 7 ? 1 : 0
  if (stage < 3) art(g, RX + shake, RY, ROCKS[stage], ROCK_KEY)
  else art(g, RX, 36, RUBBLE, ROCK_KEY)
  const head = body(g, { lean, top, shut })
  pickaxe(g, hx, hy, deg)
  // el brazo llega hasta la mano; en alto, su base va en sombra como en el saludo oficial
  const shoulder = 24 + lean
  if (hy <= top + 1) { rect(g, hx - 2, hy - 1, 4, top - hy + 1, C.skin); rect(g, hx - 2, top - 1, 4, 1, C.shade) }
  else { rect(g, shoulder, hy, hx + 2 - shoulder, 4, C.skin); rect(g, shoulder, hy, 1, 4, C.shade); rect(g, shoulder, hy + 3, 4, 1, C.shade) }
  if (hit) chips(g, since, stage === 3 ? 1.25 : 1)
  else if (since > 0 && n > 0) chips(g, since)
  if (k === 7) { rect(g, 38, 29, 3, 3, C.sparkLight); for (const [x, y] of [[36, 28], [42, 28], [39, 26], [35, 31], [44, 31]]) dot(g, x, y, C.spark) }
  return { g, head }
}

function mining() {
  const out = []
  // gira con sus cuadros oficiales mientras la piedra brota del piso
  for (const [i, n] of [2, 3, 4, 5, 6].entries()) {
    const f = official('Turning', n)
    const up = [0, 2, 5, 9, 8][i]
    art(f.g, RX, 40 - up, ROCKS[0].slice(0, up), ROCK_KEY)
    out.push(f)
  }
  for (let n = 0; n < 3; n++) for (let k = 0; k < SWING.length; k++) out.push(swing(n, k))
  return out
}

// --- talar ---
const CROWN = ['.....lll.....', '...lllggg....', '..llgggggg...', '.llggggggdg..', '.lgggdggggd..', 'lgggggggdggg.', 'lggdgggggggdg', 'gggggggdggggd', '.gggdgggggdd.', 'gggggggggdggd', '.dggggdggddd.', '..ddggdddd...', '....dddd.....']
const LEAF_KEY = { l: 'leafLight', g: 'leaf', d: 'leafDark' }
const TX = 34 // la copa; el tronco va en el medio, entre las columnas 38 y 41
/** El árbol entero en su propio lienzo, con `cut` columnas de tajo en el tronco. */
function tree(cut) {
  const g = blank()
  rect(g, 38, 20, 4, 20, C.wood); rect(g, 41, 20, 1, 20, C.woodDark); rect(g, 37, 39, 6, 1, C.woodDark)
  dot(g, 39, 25, C.woodDark); dot(g, 40, 34, C.woodDark); dot(g, 39, 36, C.woodDark)
  if (cut) { rect(g, 38, 30, cut, 2, C.sparkLight); dot(g, 38 + cut, 31, C.woodDark) }
  art(g, TX, 9, CROWN, LEAF_KEY)
  return g
}
const stump = g => { rect(g, 38, 34, 4, 6, C.wood); rect(g, 41, 34, 1, 6, C.woodDark); rect(g, 38, 33, 4, 1, C.sparkLight); rect(g, 37, 39, 6, 1, C.woodDark) }
/** Pinta un lienzo sobre otro; `deg` lo inclina a la derecha desde el pie del tronco. */
function paste(g, from, dx = 0, deg = 0) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const u = x - dx + .5 - 41, v = y + .5 - 33
    const sx = Math.floor(41 + u * c + v * s), sy = Math.floor(33 - u * s + v * c)
    const v2 = from[sy]?.[sx]
    if (v2 && (!deg || sy < 33)) dot(g, x, y, v2)
  }
}
function axe(g, hx, hy, deg) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy, vy = ux
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const dx = x + .5 - hx, dy = y + .5 - hy, u = dx * ux + dy * uy, v = dx * vx + dy * vy
    // la hoja se abre hacia el filo
    if (v > -1.4 && v < 5 && Math.abs(u - 8.3) < 1.5 + Math.max(0, v) * .3) dot(g, x, y, v > 4.1 ? C.gemLight : v > 1 ? C.metal : C.metalDark)
    else if (u > -2.5 && u < 11 && Math.abs(v) < 1) dot(g, x, y, v > 0 ? C.woodDark : C.wood)
  }
}
const arm = (g, { lean, top }, hx, hy) => {
  const shoulder = 24 + lean
  if (hy <= top + 1) { rect(g, hx - 2, hy - 1, 4, top - hy + 1, C.skin); rect(g, hx - 2, top - 1, 4, 1, C.shade) }
  else { rect(g, shoulder, hy, hx + 2 - shoulder, 4, C.skin); rect(g, shoulder, hy, 1, 4, C.shade); rect(g, shoulder, hy + 3, 4, 1, C.shade) }
}
const LEAVES = [[35, 21, 0], [44, 19, 2], [37, 23, 4], [46, 22, 1], [33, 18, 3]]
const leaves = (g, t) => LEAVES.forEach(([x, y, d], i) => { const f = t - d * .4; if (f > 0 && y + f * 2 < 39) rect(g, x + (Math.floor(f) % 2 ? 1 : 0), Math.round(y + f * 2), i % 2 ? 1 : 2, 1, i % 2 ? C.leafLight : C.leaf) })
const SPLINTERS = [[-1.6, -2.2, C.sparkLight, 1], [-.8, -3, C.spark, 1], [.6, -2.8, C.wood, 2], [-2.3, -1.2, C.wood, 1], [1.3, -1.8, C.sparkLight, 1]]
const splinters = (g, t) => SPLINTERS.forEach(([vx, vy, c, s]) => { const y = Math.round(30 + vy * t + .55 * t * t); if (y < 39) rect(g, Math.round(38 + vx * t), y, s, 1, c) })
function chop(n, k) {
  const [deg, hx, hy, lean, top, shut, since] = SWING[k]
  const g = blank(), hit = k >= 7
  if (hit && n === 2) { stump(g); paste(g, tree(3), 0, [10, 34, 62, 84][since]) }
  else paste(g, tree(hit ? n + 1 : n), k === 7 ? 1 : k === 8 ? -1 : 0)
  const head = body(g, { lean, top, shut })
  axe(g, hx, hy, deg)
  arm(g, { lean, top }, hx, hy)
  if (since >= 0 && (hit || n > 0)) { splinters(g, since); leaves(g, since + 1) }
  if (k === 7) for (const [x, y] of [[36, 28], [36, 33], [43, 28], [44, 32]]) dot(g, x, y, C.sparkLight)
  return { g, head }
}
/** Gira con sus cuadros oficiales mientras `rows` brota del piso. */
const intro = (from, steps) => [2, 3, 4, 5, 6].map((n, i) => {
  const f = official('Turning', n), up = steps[i], g = blank()
  for (let y = CH - up; y < CH; y++) for (let x = 0; x < CW; x++) if (from[y - CH + up + 9]?.[x]) g[y][x] = from[y - CH + up + 9][x]
  f.g.forEach((row, y) => row.forEach((c, x) => c && dot(g, x, y, c)))
  return { ...f, g }
})
function chopping() {
  const out = intro(tree(0), [0, 9, 20, 31, 31])
  for (let n = 0; n < 3; n++) for (let k = 0; k < SWING.length; k++) out.push(chop(n, k))
  return out
}

// --- pescar ---
function pond(g, t, w = 17) {
  const x = 47 - w
  rect(g, x + 1, 37, w - 1, 1, C.water); rect(g, x, 38, w + 1, 2, C.water); rect(g, x + 1, 39, w, 1, C.waterDark)
  for (const i of [2, 8, 13]) if (i < w - 2) rect(g, x + i + (Math.floor(t / 3) + i) % 3, 38, 2, 1, C.waterLight)
}
/** La caña desde la mano, curvada por `bend`; devuelve la punta. */
function rod(g, hx, hy, deg, bend = 0) {
  let x = hx, y = hy, a = deg
  for (let i = -3; i < 0; i++) { const b = deg * Math.PI / 180; rect(g, Math.round(hx + i * Math.cos(b)), Math.round(hy - i * Math.sin(b)), 2, 2, C.woodDark) }
  for (let i = 0; i < 30; i++) {
    const b = a * Math.PI / 180
    x += .5 * Math.cos(b); y -= .5 * Math.sin(b)
    rect(g, Math.floor(x), Math.floor(y), 1, i < 14 ? 2 : 1, i < 14 && i % 4 === 3 ? C.woodDark : C.wood)
    if (i > 10) a -= bend
  }
  return [Math.floor(x), Math.floor(y)]
}
/** El hilo, con la panza que le da `sag`, y el corcho en la punta. */
function line(g, [x0, y0], [x1, y1], sag = 0, cork = true) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)
  for (let i = 1; i <= n; i++) { const t = i / n; dot(g, Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)), C.fishLight) }
  if (cork) { rect(g, x1, y1, 2, 1, C.red); rect(g, x1, y1 + 1, 2, 1, C.gemLight) }
}
const drops = (g, x, t) => [[-1.6, -2.4], [1.4, -2.6], [-.6, -3.2], [.7, -2], [2.2, -1.5]].forEach(([vx, vy], i) => { const y = Math.round(36 + vy * t + .55 * t * t); if (y < 38) rect(g, Math.round(x + vx * t), y, 1, i % 2 ? 1 : 2, i % 2 ? C.waterLight : C.water) })
const ripple = (g, x, r) => { dot(g, x - r, 37, C.waterLight); dot(g, x + 1 + r, 37, C.waterLight) }
const BX = 41
// [ángulo, curva, mano x, mano y, torso, cabeza, ojos cerrados, corcho x, corcho y, panza del hilo]
const CAST = [[60, 0, 29, 27, 0, 24, false], [95, 0, 28, 24, 0, 24, false], [125, 0, 26, 22, -1, 23, false], [125, 0, 26, 22, -1, 23, false], [70, -1, 29, 25, 1, 24, false], [35, 0, 30, 27, 1, 25, false], [38, 0, 30, 27, 0, 24, false]]
const FLOAT = [null, null, null, null, [36, 17], [40, 25], [BX, 36]]
function fishing() {
  const water = blank(); pond(water, 0)
  // el agua se abre de a poco
  const out = [2, 3, 4, 5, 6].map((n, i) => { const f = official('Turning', n), g = blank(); if (i) pond(g, i, [0, 4, 9, 14, 17][i]); f.g.forEach((row, y) => row.forEach((c, x) => c && dot(g, x, y, c))); return { ...f, g } })
  const pose = (t, [deg, bend, hx, hy, lean, top, shut], after) => {
    const g = blank(); pond(g, t)
    const head = body(g, { lean, top, shut }), tip = rod(g, hx, hy, deg, bend)
    after?.(g, tip)
    arm(g, { lean, top }, hx, hy)
    out.push({ g, head })
  }
  CAST.forEach((p, k) => pose(k, p, (g, tip) => {
    if (FLOAT[k]) line(g, tip, FLOAT[k], k === 6 ? 1 : -2)
    else line(g, tip, [tip[0] - (k > 1 ? 1 : 0), Math.min(33, tip[1] + 5)])
    if (k === 6) { drops(g, BX, 1); ripple(g, BX, 2) }
  }))
  // espera: el corcho sube y baja, y Clawd parpadea
  const HOLD = [38, 0, 30, 27, 0, 24, false]
  for (let t = 0; t < 14; t++) pose(t, HOLD.with(6, t === 6 || t === 7), (g, tip) => { line(g, tip, [BX, t % 6 < 3 ? 36 : 35], 1); if (t < 5) ripple(g, BX, 3 + Math.floor(t / 2)) })
  // pica: el corcho se hunde y salta el aviso
  for (let t = 0; t < 4; t++) pose(t, [34, 1.2, 30, 27, 1, 24, false], (g, tip) => {
    line(g, tip, [BX, 37], 0, false); ripple(g, BX, 1 + t); drops(g, BX, t + 1)
    rect(g, 20, 14, 2, 4, C.spark); rect(g, 20, 19, 2, 2, C.spark)
  })
  // tira hacia atrás con la caña doblada
  for (let t = 0; t < 8; t++) pose(t, t < 6 ? [72 + (t % 2) * 5, 4.6, 28, 25, -1 - (t % 2), 25, true] : [105, .5, 27, 23, -1, 23, false], (g, tip) => {
    if (t < 6) { line(g, tip, [BX - (t % 3), 37], 0, false); drops(g, BX, 1 + t % 3); ripple(g, BX, 1 + t % 3) }
    else { drops(g, BX, t - 4); drops(g, BX - 2, t - 3); line(g, tip, [38, 30 - (t - 6) * 6], 0, false) }
  })
  return out
}

/** Lo encontrado salta de los escombros por arriba de Clawd, que lo ataja con su salto oficial. */
function loot(ore, { art: drawing, key }, ground) {
  return Array.from({ length: 16 }, (_, i) => {
    const f = official('JumpingHappy', i + 3)
    // el salto va más bajo que el oficial, para que lo que ataja entre en el cuadro
    const down = f.head ? Math.max(0, 20 - f.head[1]) : 0
    if (down) { f.g = [...blank().slice(0, down), ...f.g.slice(0, CH - down)]; f.head = [f.head[0], f.head[1] + down] }
    ground(f.g, i)
    if (i < 10) {
      const t = Math.min(1, i / 4), top = f.head?.[1] ?? 24
      const x = Math.round(37 - 20.5 * t) - Math.floor((drawing[0].length - 7) / 2), y = i < 4 ? Math.round(31 - 62 * t + 40 * t * t) : Math.max(8, top - 10)
      art(f.g, x, Math.max(8, y), drawing, key)
      if (i >= 3 && !COMMON.has(ore)) { sparkle(f.g, x - 3, y + 2, i % 2 === 0); sparkle(f.g, x + drawing[0].length + 2, y + 1, i % 2 === 1) }
    }
    return f
  })
}

const COMMON = new Set(['piedra', 'madera', 'sardina'])
const GROUND = {
  rocks: (g, i) => { if (i < 6) art(g, RX, 36, RUBBLE, ROCK_KEY); else if (i < 9) art(g, RX, 38, ['..o....x....', '..x...ox..o.'], ROCK_KEY) },
  stump: (g, i) => { if (i < 6) stump(g); else if (i < 9) rect(g, 38, 34 + (i - 5) * 2, 4, 6 - (i - 5) * 2, C.wood) },
  pond: (g, i) => { if (i < 9) pond(g, i, i < 6 ? 17 : 17 - (i - 5) * 4); if (i < 3) drops(g, 38, i + 1) },
}
const CLIPS = {
  Mining: { fps: 12, frames: mining() },
  Chopping: { fps: 12, frames: chopping() },
  Fishing: { fps: 12, frames: fishing() },
}
for (const [found, ground] of [[ORES, GROUND.rocks], [WOODS, GROUND.stump], [FISHES, GROUND.pond]])
  for (const [name, drawing] of Object.entries(found)) CLIPS[`Loot_${name}`] = { fps: 12, frames: loot(name, drawing, ground) }

// --- salida ---
const crcTable = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = b => { let c = ~0; for (const v of b) c = crcTable[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0 }
const chunk = (type, data) => {
  const b = Buffer.alloc(12 + data.length)
  b.writeUInt32BE(data.length); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length)
  return b
}
/** PNG RGBA de una grilla, cada pixel `s` veces; `x0` corre la imagen (la espejada lo usa). */
function png(rows, s, bg = null) {
  const h = rows.length * s, w = rows[0].length * s
  const raw = Buffer.alloc(h * (w * 4 + 1))
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = rows[Math.floor(y / s)][Math.floor(x / s)] ?? bg
    if (c) { const o = y * (w * 4 + 1) + 1 + x * 4; raw.writeUInt32BE((parseInt(c.slice(1), 16) * 256 + 255) >>> 0, o) }
  }
  const head = Buffer.alloc(13)
  head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 6
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}
// espejado alrededor del cuerpo: 8 columnas a la izquierda, como hace gen_hats.py
const mirror = rows => rows.map(r => { const m = [...r].reverse(); return [...m.slice(8), ...Array(8).fill(null)] })
function wear(g, hat, at) {
  const out = g.map(r => [...r])
  if (!at) return out
  const left = Math.floor((at[0] - hat.art[0].length) / 2), top = hat.over ? at[1] - hat.art.length + (hat.drop ?? 0) : at[1]
  hat.art.forEach((row, j) => [...row].forEach((c, i) => { const y = top + j, x = left + i; if (c !== '.' && x >= 0 && x < CW && y >= 0 && y < CH && (!out[y][x] || !hat.over)) out[y][x] = hat.colors[c] }))
  return out
}

function svg({ art: rows, key }) {
  const w = rows[0].length, h = rows.length, side = Math.max(w, h)
  const cells = rows.flatMap((r, y) => [...r].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1" height="1" fill="${C[key[c]]}"/>`)).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(w - side) / 2} ${(h - side) / 2} ${side} ${side}" shape-rendering="crispEdges">${cells}</svg>`
}

const sprites = {}, heads = {}
for (const [name, { fps, frames }] of Object.entries(CLIPS)) {
  const flat = frames.map(f => f.g.flat())
  const palette = [...new Set(flat.flat().filter(Boolean))]
  const enc = c => c ? palette.indexOf(c).toString(36) : '.'
  sprites[name] = {
    w: CW, h: CH, fps, palette, a0: [AX - 12, AY - 16, 24, 16], base: flat[0].map(enc).join(''),
    deltas: flat.slice(1).map((f, n) => f.flatMap((c, i) => c === flat[n][i] ? [] : [i.toString(36) + enc(c)]).join(',')),
  }
  heads[name] = frames.map(f => f.head ?? null)
  for (const [dir, hat] of [['frames', null], ...Object.entries(HATS).map(([k, h]) => [`frames-hat/${k}`, h])]) {
    const to = `${ROOT}/${dir}/${name}`
    fs.rmSync(to, { recursive: true, force: true })
    fs.mkdirSync(to, { recursive: true })
    frames.forEach((f, i) => {
      const rows = (hat ? wear(f.g, hat, heads[name][i]) : f.g).slice(CH - PIC_PX)
      fs.writeFileSync(`${to}/${i}.png`, png(rows, 4))
      fs.writeFileSync(`${to}/${i}m.png`, png(mirror(rows), 4))
    })
  }
  if (process.argv[2]) console.log(name, frames.length, 'cuadros,', (frames.length / fps).toFixed(1), 's')
}
fs.writeFileSync(`${ROOT}/hooks/game-sprites.ts`, `// Generado por tools/gen_game.mjs: las animaciones propias del juego. No editar a mano.
import type { Sprite } from './sprites'
export const GAME_SPRITES: Record<string, Sprite> = ${JSON.stringify(sprites)}
export const GAME_HEADS: Record<string, ([number, number] | null)[]> = ${JSON.stringify(heads)}
/** Los íconos de la mochila, el mismo dibujo que en la animación. */
export const ICONS: Record<string, string> = ${JSON.stringify(Object.fromEntries(Object.entries(ICONS).map(([k, v]) => [k, svg(v)])))}
`)
if (process.argv[2]) {
  const all = Object.entries(CLIPS).filter(([name]) => !process.argv[3] || new RegExp(process.argv[3]).test(name)).flatMap(([, c]) => c.frames.map(f => f.g)), cols = 9
  const sheet = []
  for (let r = 0; r < all.length; r += cols) for (let y = 0; y < CH + 1; y++)
    sheet.push(Array.from({ length: cols }, (_, i) => y < CH && all[r + i] ? [...all[r + i][y], '#45424b'] : Array(CW + 1).fill(y < CH ? null : '#45424b')).flat())
  fs.writeFileSync(process.argv[2], png(sheet, 3, '#201f24'))
}
