// Dibuja las animaciones propias del juego con las reglas de los sprites oficiales (cuerpo de
// 16x12, costado en sombra, ojos de 2x2, 12 cuadros por segundo) y escribe hooks/game-sprites.ts
// y las imágenes de frames/ y frames-hat/ (sin espejar: en un trabajo Clawd siempre mira a la derecha). Uso: node tools/gen_game.mjs [hoja.png] [qué animaciones]
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { stripTypeScriptTypes } from 'node:module'
import { fileURLToPath } from 'node:url'

import { toyMoves } from './toy_moves.mjs'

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
// cada color lleva su papel detrás de `~`: así dos parientes con otros colores tienen la misma forma
const art = (g, x, y, rows, key) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && dot(g, x + i, y + j, `${C[key[c]]}~${c}`)))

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
// lo que dejan los monstruos
const OLD = {
  gel: { art: ['...w...', '..wgg..', '.wggggG', 'wwggggG', 'ggggggG', '.gGGGG.'], key: { w: 'leafLight', g: 'leaf', G: 'leafDark' } },
  ala: { art: ['w......w.', 'gg....ggG', 'ggg..gggG', 'gGgggGggG', 'g.gGg.gG.', '...g...G.'], key: { w: 'octoLight', g: 'octo', G: 'octoDark' } },
  tinta: { art: ['..kkk..', '...w...', '..wgg..', '.wgggG.', 'wggggGG', 'ggggGGG', '.gGGGG.'], key: { w: 'waterLight', g: 'coal', G: 'coalDark', k: 'woodDark' } },
}
// los mismos dibujos con otros colores: una forma por familia
Object.assign(C, { orange: '#e08a3c', orangeDark: '#a85f22', sky: '#8fc0d8', skyDark: '#4a7f9e', plum: '#8a5fb0', plumDark: '#5a3b7a', plumLight: '#c3a2dd', bread: '#d9a45c' })
const LOG = WOODS.madera.art, tint = (w, g, G, more = {}) => ({ w, g, G, ...more })
const BOX = ['.wwwwwww.', 'wgggggggG', 'gggyyyggG', 'GGGyKyGGG', 'wggyyyggG', 'ggggggggG', 'ggggggggG', '.GGGGGGG.']
const box = (w, g, G) => ({ art: BOX, key: { w, g, G, y: 'spark', K: 'eye' } })
const SEEDS = ['...l.ll', '..lll..', '...l...', '.wgl...', 'wggG.wg', 'gggGwgG', '.GG..G.']
const THINGS = {
  tronco: WOODS.madera,
  epico: { art: LOG, key: tint('waterLight', 'water', 'waterDark', { y: 'gemLight' }) },
  super: { art: LOG, key: tint('leafLight', 'leaf', 'leafDark', { y: 'gemLight' }) },
  mega: { art: LOG, key: tint('redLight', 'red', 'redDark', { y: 'gemLight' }) },
  hiper: { art: LOG, key: tint('plumLight', 'plum', 'plumDark', { y: 'gemLight' }) },
  ultra: { art: LOG, key: tint('gemLight', 'spark', 'goldDark', { y: 'gemLight' }) },
  definitivo: { art: LOG, key: tint('gemLight', 'gem', 'gemDark', { y: 'redLight' }) },
  pez: FISHES.sardina, dorado: FISHES.dorado,
  pezsuper: { art: FISH, key: tint('gemLight', 'red', 'redDark', { k: 'gemLight' }) },
  sandia: { art: ['l.......l', 'lrrrrrrrl', 'lrkrrkrrl', '.lrrrrrl.', '.lrrkrrl.', '..lrrrl..', '...lll...'], key: { l: 'leaf', r: 'red', k: 'eye' } },
  galletita: { art: ['.www.', 'wggkG', 'wkggG', 'wggkG', '.GGG.'], key: { w: 'sparkLight', g: 'bread', G: 'wood', k: 'red' } },
  pezepico: { art: FISH, key: tint('gemLight', 'plum', 'plumDark', { k: 'gemLight' }) },
  manzana: WOODS.manzana,
  banana: { art: ['......k', '.....gg', '.....wg', '....wgg', 'k.wwggG', 'ggggGG.', '.GGG...'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark', k: 'woodDark' } },
  rubi: { art: ORES.gema.art, key: tint('redLight', 'red', 'redDark') },
  papa: { art: ['..www..', '.wgggg.', 'wgkgggG', 'ggggkgG', 'gkggGGG', '.GGGG..'], key: { w: 'sparkLight', g: 'trout', G: 'troutDark', k: 'woodDark' } },
  zanahoria: { art: ['l.l....', '.lll...', '.lwgl..', '..ggGg.', '..kggG.', '...ggGg', '.....GG'], key: { l: 'leafLight', w: 'sparkLight', g: 'orange', G: 'orangeDark', k: 'orangeDark' } },
  pan: { art: ['.wwwwww.', 'wgggggGG', 'wgGgGgGG', 'ggggggGG', '.kkkkkk.'], key: { w: 'sparkLight', g: 'bread', G: 'wood', k: 'woodDark' } },
  semilla: { art: ['...l.ll', '..lll..', '...l...', '.wgl...', 'wggG...', 'gggG...', '.GG....'], key: { l: 'leafLight', w: 'sparkLight', g: 'wood', G: 'woodDark' } },
  sempapa: { art: SEEDS, key: { l: 'leafLight', w: 'sparkLight', g: 'trout', G: 'troutDark' } },
  semzanahoria: { art: SEEDS, key: { l: 'leafLight', w: 'sparkLight', g: 'orange', G: 'orangeDark' } },
  sempan: { art: SEEDS, key: { l: 'leafLight', w: 'gemLight', g: 'bread', G: 'wood' } },
  piel: { art: ['gg...gg', 'wgggggG', '.wgggG.', '.wgggG.', 'wggggGG', 'gg.g.GG', '...G...'], key: tint('fishLight', 'rockLight', 'rockDark') },
  ojo: { art: ['..www..', '.wwwwG.', 'wwgggwG', 'wwgkgwG', 'wwgggGG', '.wwGGr.', '..rGr..'], key: { w: 'gemLight', g: 'leaf', G: 'pearlDark', k: 'eye', r: 'red' } },
  cuerno: { art: ['......w', '.....wg', '....wG.', '...wgg.', '..wGg..', '.wggG..', 'wGgG...', 'ggG....'], key: tint('gemLight', 'jellyLight', 'jelly') },
  pelo: { art: ['.wgg...', 'wggGg..', '.wgg.g.', '..wggG.', '.wgg.g.', 'wggG...', '.wggg..', '...gG..'], key: tint('gemLight', 'gem', 'gemDark') },
  escama: { art: ['...w...', '..wgg..', '.wgggG.', 'wggdgGG', 'ggdgdGG', 'ggggGGG', '.gggGG.', '..gGG..', '...G...'], key: { w: 'gemLight', g: 'gem', G: 'gemDark', d: 'gemDark' } },
  chip: { art: ['.y.y.y.', 'yggggGy', '.gkkkG.', 'ygkwkGy', '.gkkkG.', 'ygGGGGy', '.y.y.y.'], key: { y: 'spark', g: 'leaf', G: 'leafDark', k: 'coalDark', w: 'gem' } },
  caja0: box('sparkLight', 'wood', 'woodDark'), caja1: box('leafLight', 'leaf', 'leafDark'), caja2: box('waterLight', 'water', 'waterDark'),
  caja3: box('plumLight', 'plum', 'plumDark'), caja4: box('redLight', 'red', 'redDark'), caja5: box('gemLight', 'gem', 'gemDark'), caja6: box('gemLight', 'spark', 'goldDark'), caja7: box('plumLight', 'plumDark', 'coalDark'),
}
const ICONS = {
  mecha: { art: ['...y..y...', '...gggg...', '..gggggG..', '..gbbbbG..', '...gggG...', 'r.gggggG.r', 'rrggyygGrr', 'g..gggG..G', 'g..gGgG..G', '...g..G...', '..rr..RR..'], key: { g: 'metal', G: 'metalDark', b: 'sky', y: 'spark', r: 'orange', R: 'orangeDark' } },
  mecharival: { art: ['...y..y...', '...gggg...', '..gggggG..', '..gbbbbG..', '...gggG...', 'r.gggggG.r', 'rrggyygGrr', 'g..gggG..G', 'g..gGgG..G', '...g..G...', '..rr..RR..'], key: { g: 'coalLight', G: 'coal', b: 'red', y: 'red', r: 'plum', R: 'plumDark' } },
  llave: { art: ['.www....', 'wg.gG...', 'wg.gGggg', '.ggG.G.G'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  jugo: { art: ['.....rr', '....r..', 'llllrll', 'lwggrgl', 'lgggGGl', 'lgggGGl', '.lGGGl.'], key: { r: 'red', l: 'fishLight', w: 'sparkLight', g: 'orange', G: 'orangeDark' } },
  jugomanzana: { art: ['.....rr', '....r..', 'llllrll', 'lwggrgl', 'lgggGGl', 'lgggGGl', '.lGGGl.'], key: { r: 'leaf', l: 'fishLight', w: 'redLight', g: 'red', G: 'redDark' } },
  jugozanahoria: { art: ['..l....', '.lll...', 'mmmmmmm', 'mwgggGm', 'mgggGGm', 'mgggGGm', '.mmmmm.'], key: { l: 'leafLight', m: 'fishLight', w: 'sparkLight', g: 'orange', G: 'orangeDark' } },
  pescadoasado: { art: ['..m...m..', '...m...m.', '..m...m..', 'G..wgggw.', 'GGgkgkggk', 'G..GgGgG.', 'mmmmmmmmm'], key: { m: 'metal', w: 'sparkLight', g: 'bread', G: 'wood', k: 'woodDark' } },
  guiso: { art: ['..m..m...', '...m..m..', '.wgcggcw.', 'kkkkkkkkk', '.kKKKKKk.', '.kKKKKKk.', '..kkkkk..'], key: { m: 'metal', w: 'sparkLight', g: 'orange', c: 'jellyLight', k: 'metalDark', K: 'metal' } },
  ensalada: { art: ['..l.y.r..', '.rlyyrrl.', 'lrryylrrl', 'bbbbbbbbb', '.bBBBBBb.', '..bBBBb..', '...bbb...'], key: { l: 'leaf', y: 'spark', r: 'red', b: 'waterLight', B: 'water' } },
  pancito: { art: ['..wwwww..', '.wgggggG.', 'wgogggogG', 'wggogoggG', 'ggggogggG', '.kkkkkkk.'], key: { w: 'sparkLight', g: 'bread', G: 'wood', k: 'woodDark', o: 'orange' } },
  tarta: { art: ['....r....', '...rRr...', '.wwwwwww.', 'cwcwwcwcc', 'ccccccccC', 'wwwwwwwww', 'ccccccccC', '.mmmmmmm.'], key: { r: 'red', R: 'redDark', w: 'gemLight', c: 'wood', C: 'woodDark', m: 'metal' } },
  supergalleta: { art: ['s.wwwww.s', '.wgggggG.', 'wggrggggG', 'wgggbgrgG', 'wgpgggggG', 'wggggpgbG', 'wgrggbggG', '.gggggGG.', 's.GGGGG.s'], key: { s: 'spark', w: 'sparkLight', g: 'bread', G: 'wood', r: 'red', b: 'water', p: 'plum' } },
  picobanana: { art: ['..yyyyy..', '.yyYYYyy.', 'yyY.kkYyy', 'yY..kk..y', '....kk...', '....kk...', '....kk...', '....KK...'], key: { y: 'spark', Y: 'goldDark', k: 'wood', K: 'woodDark' } },
  manzanapesada: { art: ['....kl...', '.mmmkmmm.', 'mwmmmmmmM', 'mwmmmmmmM', 'mmmmmmmMM', 'mmmmmmmMM', '.mmmmMMM.', '..MM.MM..'], key: { k: 'woodDark', l: 'leafLight', m: 'metal', w: 'gemLight', M: 'metalDark' } },
  cajarellena: { art: ['..r.y.r..', '.rryyrrr.', 'wgggggggG', 'gggYYYggG', 'wggYYYggG', 'ggggggggG', '.GGGGGGG.'], key: { r: 'red', y: 'spark', w: 'waterLight', g: 'water', G: 'waterDark', Y: 'spark' } },
  sanguche: { art: ['..bbbbb..', '.bbbbbbb.', 'bbbbbbbbB', 'lylylylyl', '.yyyyyyy.', 'BBBBBBBBB', '.BBBBBBB.'], key: { b: 'bread', B: 'wood', l: 'leaf', y: 'spark' } },
  heladito: { art: ['..www...', '.wrrrw..', 'wrrrrrw.', 'yyyyyyy.', '.kKkKk..', '.KkKkK..', '..kKk...', '...k....'], key: { w: 'gemLight', r: 'redLight', y: 'spark', k: 'wood', K: 'woodDark' } },
  papas: { art: ['.y.o.y.o.', '.y.oyy.oy', 'oyyoyyoyy', 'rrrrrrrrr', 'rwwrwwrwr', '.rrrrrrR.', '.rrrrrRR.', '..RRRRR..'], key: { y: 'spark', o: 'orange', r: 'red', R: 'redDark', w: 'gemLight' } },
  cueva: { art: ['..wwww..', '.wggggG.', 'wggkkggG', 'wgkkkkgG', 'ggkkkkGG', 'ggkkkkGG'], key: { w: 'rockLight', g: 'rock', G: 'rockDark', k: 'eye' } },
  regalo: { art: ['..rr.rr..', '...rrr...', 'wgggrggGG', 'rrrrrrrrr', '.gggrggG.', '.gggrggG.', '.GGGrGGG.'], key: { r: 'spark', w: 'redLight', g: 'red', G: 'redDark' } },
  regalo0: { art: ['..rr.rr..', '...rrr...', 'wgggrggGG', 'rrrrrrrrr', '.gggrggG.', '.gggrggG.', '.GGGrGGG.'], key: { r: 'gemLight', w: 'redLight', g: 'red', G: 'redDark' } },
  regalo1: { art: ['..rr.rr..', '...rrr...', 'wgggrggGG', 'rrrrrrrrr', '.gggrggG.', '.gggrggG.', '.GGGrGGG.'], key: { r: 'gemLight', w: 'waterLight', g: 'water', G: 'waterDark' } },
  regalo2: { art: ['..rr.rr..', '...rrr...', 'wgggrggGG', 'rrrrrrrrr', '.gggrggG.', '.gggrggG.', '.GGGrGGG.'], key: { r: 'gemLight', w: 'plumLight', g: 'plum', G: 'plumDark' } },
  regalo3: { art: ['..rr.rr..', '...rrr...', 'wgggrggGG', 'rrrrrrrrr', '.gggrggG.', '.gggrggG.', '.GGGrGGG.'], key: { r: 'red', w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  mision: { art: ['.kkkkkkkk.', 'kwwwwwwwwk', 'kwggggggwk', 'kwwwwwwwwk', 'kwggggwwwk', 'kwwwwwwwwk', 'kwwwwrrwwk', 'kwwwwrRwwk', '.kkkkrRkk.', '.....r.R..'], key: { k: 'woodDark', w: 'gemLight', g: 'metalDark', r: 'red', R: 'redDark' } },
  caramelo: { art: ['.y.....y....', '.yy...yy....', '..rrwwr.....', '.rrwwrrr....', '.rwwkwrrw...', 'RrwrrrwwrrwR', 'RwwrrwwrrwkR', 'RrrwwrwgwgwR', 'RrwwRgggg...', '.wwrrwgwg...', '.RrrwwrrR...', '..RRRRRRR...'], key: { r: 'red', R: 'redDark', w: 'gemLight', y: 'spark', k: 'eye', g: 'gemDark' } },
  caballo: { art: ['.......k.k..', '......mggg..', '.....mggggg.', '.....mgegggg', '....mgggg.kk', 'm..mggggg...', 'mggggggGg...', 'm.gggggGG...', '..ggggggG...', '..gG...gG...', '..gG...gG...', '..kk...kk...'], key: { k: 'woodDark', m: 'woodDark', g: 'wood', G: 'woodDark', e: 'eye' } },
  gato: { art: ['g......g..', 'gg....gg..', 'gggggggg..', 'gegggegg..', 'ggprpggg.g', '.gggggg..g', '.gGggGgggg', '.g.gg.gGg.', '.k.kk.k.k.'], key: { g: 'orange', G: 'orangeDark', e: 'eye', p: 'gemLight', r: 'red', k: 'orangeDark' } },
  perro: { art: ['kk.....kk.', 'kggggggkk.', 'kgegegggk.', 'kgggggggk.', '.gwwkwwg.g', '..gwrwg..g', '.ggggggggg', '.gggggggg.', '.g.g..g.g.', '.k.k..k.k.'], key: { g: 'wood', k: 'woodDark', w: 'gemLight', e: 'eye', r: 'red' } },
  conejo: { art: ['.ww..ww...', '.wp..wp...', '.wp..wp...', '.wwwwww...', 'wewwwwew..', 'wwwppwww..', '.wwwwwwww.', '.wwwwwwwmw', '.wwwwwwwm.', '.mm..mmm..'], key: { w: 'gemLight', p: 'redLight', e: 'eye', m: 'metal' } },
  loro: { art: ['..gggg....', '.gggggg...', 'yggwegg...', 'yygggggg..', '.y.ggGbbg.', '...gGbbbG.', '...ggGbbG.', '....gggrr.', '....k.k.rr'], key: { g: 'leaf', G: 'leafDark', b: 'sky', y: 'spark', w: 'gemLight', e: 'eye', r: 'red', k: 'woodDark' } },
  dragoncito: { art: ['y..y......', 'gggg...w..', 'gegegg.ww.', 'gggggg.www', '.rrgGgwww.', '...gggggg.', '..yygggGgg', '..yyggGG.g', '...gg.gg.g', '...kk.kk..'], key: { g: 'plum', G: 'plumDark', w: 'plumLight', y: 'spark', e: 'eye', r: 'red', k: 'plumDark' } },
  castillo: { art: ['....r.....', '....rr....', 'm.m.m.m.m.', 'mmmmmmmmm.', '.mmMmMmm..', '.mmmmmmm..', '.mMmkkmMm.', '.mmkkkkmm.', '.mmkkkkmm.'], key: { m: 'metal', M: 'metalDark', k: 'woodDark', r: 'red' } },
  carta: { art: ['wwwwwww.', 'wggggwk.', 'wgyygwk.', 'wgyygwk.', 'wggggwk.', 'wwwwwwk.', 'wllllwk.', 'wlllwwk.', 'wwwwwwk.', '.kkkkkk.'], key: { w: 'gemLight', g: 'plum', y: 'spark', l: 'metal', k: 'metalDark' } },
  cafetera: { art: ['..w.w....', '...w.w...', '.mmmmmm..', '.rrrrrrgg', '.rwrrrr.g', '.rrrrrr.g', '.rrrrrrgg', '.RRRRRR..', 'mmmmmmmm.'], key: { w: 'metal', m: 'metalDark', r: 'red', R: 'redDark', g: 'redDark' } },
  brujula: { art: ['..ggggg..', '.gwwwwwG.', 'gwwwrwwwG', 'gwwrrwwwG', 'gwwwkwwwG', 'gwwwbbwwG', 'gwwwbwwwG', '.gwwwwwG.', '..GGGGG..'], key: { g: 'spark', G: 'goldDark', w: 'gemLight', r: 'red', b: 'water', k: 'eye' } },
  colmillo: { art: ['ggggggg', 'GGGGGGG', '.wwwwm.', '.wwwwm.', '.wwwm..', '..wwm..', '..wm...', '..w....'], key: { g: 'spark', G: 'goldDark', w: 'gemLight', m: 'metal' } },
  lupa: { art: ['..mmmm...', '.mbbbbm..', 'mbwbbbbm.', 'mbbbbbbm.', 'mbbbbbbm.', '.mbbbbm..', '..mmmmkk.', '......kkk', '.......kk'], key: { m: 'metalDark', b: 'sky', w: 'gemLight', k: 'wood' } },
  herradura: { art: ['.mm...mm.', 'mkm...mkm', 'mmm...mmm', 'mkm...mkm', 'mmm...mmm', 'mkmm.mmkm', '.mmmmmmm.', '..mMkMm..', '...MMM...'], key: { m: 'metal', M: 'metalDark', k: 'eye' } },
  engranaje: { art: ['...mm...', 'm.mmmm.m', '.mmmmmm.', 'mmm..mMm', 'mmm..mMm', '.mmmMMm.', 'm.mMMm.m', '...MM...'], key: { m: 'metal', M: 'metalDark' } },
  dios: { art: ['..yyyyy..', '.y.....y.', '..yyyyy..', '..wwwww..', '.wwkwkww.', '.wwwwwww.', 'wwwwwwwww', 'gwwwwwwwg', '.ggggggg.'], key: { y: 'spark', w: 'gemLight', k: 'eye', g: 'metal' } },
  boleto: { art: ['.yyyyyyyyy', 'yyyyGyyyyy', 'yyrryGyyyG', '.yrryyyyG.', 'yyyyyGyyyG', 'GyyyGyyyGG', '.GGGGGGGG.'], key: { y: 'spark', G: 'goldDark', r: 'red' } },
  anillo: { art: ['...bb...', '..bwbB..', '...BB...', '..gggg..', '.gw..gG.', '.g....G.', '.g....G.', '.gg..GG.', '..gGGG..'], key: { b: 'gem', w: 'gemLight', B: 'gemDark', g: 'spark', G: 'goldDark' } },
  escudo: { art: ['mmmmmmmm', 'mbbbbBBM', 'mbbwwBBM', 'mbbwwBBM', 'mbbbbBBM', '.mbbBBM.', '..mbBM..', '...MM...'], key: { m: 'metal', M: 'metalDark', b: 'water', B: 'waterDark', w: 'gemLight' } },
  mercader: { art: ['...rrrr..', '..rrrrRR.', '.wwwwwww.', '..skssk..', '..ssssss.', '..wwwww..', '.rrwwwRR.', 'brrrwrRRb', 'bbrrrRRbb', '.b.R.R.b.'], key: { r: 'plum', R: 'plumDark', w: 'gemLight', s: 'skin', k: 'eye', b: 'wood' } },
  santevil: { art: ['....rrr..', '...rrrrw.', '..rrrrR.w', '.wwwwwww.', '.gkggkgd.', '.ggggggd.', '.gwkwkwd.', '..wwwww..', '...www...'], key: { r: 'red', R: 'redDark', w: 'gemLight', g: 'leaf', d: 'leafDark', k: 'eye' } },
  redonda: { art: ['..pppppp..', '.pPPPPPPp.', 'pPPwwwwPPp', 'pPwrwwrwPp', 'pPwrrrrwPp', 'pPwwrrwwPp', 'pPPwwwwPPp', '.pPPPPPPp.', '..pppppp..'], key: { p: 'spark', P: 'goldDark', w: 'gemLight', r: 'red' } },
  dado: { art: ['.wwwwwwww.', 'wlllllllld', 'wlkllllkld', 'wlllllllld', 'wllllkllld', 'wlllllllld', 'wlkllllkld', 'wlllllllld', '.dddddddd.'], key: { w: 'gemLight', l: 'gemLight', d: 'metal', k: 'eye' } },
  vaso: { art: ['..wwwwww..', '..gggggG..', '.gggggggG.', '.rrrrrrrR.', '.gggggggG.', 'ggggggggGG', 'kkkkkkkkkk'], key: { w: 'plumLight', g: 'plum', G: 'plumDark', r: 'spark', R: 'goldDark', k: 'plumDark' } },
  cereza: { art: ['.....kll..', '....k.kl..', '...k...k..', '..k....k..', '.gg...gg..', 'gwgG.gwgG.', 'gggG.gggG.', '.GG...GG..'], key: { k: 'leafDark', l: 'leafLight', g: 'red', G: 'redDark', w: 'redLight' } },
  galleta: { art: ['..wwwww..', '.wgggggG.', 'wggkggggG', 'wggggkggG', 'wgkgggggG', 'wggggggkG', 'wggkggggG', '.gggggGG.', '..GGGGG..'], key: { w: 'sparkLight', g: 'bread', G: 'wood', k: 'woodDark' } },
  martillo: { art: ['.mmmmmm..', 'mmmmmmmM.', 'MMMMMMMM.', '...kw....', '...kw....', '...kw....', '...kw....', '...kw....'], key: { m: 'metal', M: 'metalDark', w: 'wood', k: 'woodDark' } },
  mapa: { art: ['bb.....bb', 'bwbbbbbwb', 'bbglbbbbb', 'bblggbrbb', 'bbbblrrrb', 'bskbbbrbb', 'bssbkbkbb', 'bwbbbbbwb', 'kk.....kk'], key: { b: 'sparkLight', w: 'spark', g: 'leaf', l: 'leafLight', r: 'red', s: 'sky', k: 'wood' } },
  medalla: { art: ['rr...ss', '.rr.ss.', '..rrs..', '.wggG..', 'wgwggG.', 'wggggG.', '.gGGG..'], key: { r: 'red', s: 'redDark', w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  copa: { art: ['.gggggggg.', 'gwggggggGg', 'g.wggggG.g', '.gwggggGg.', '..wgggG...', '...ggG....', '....G.....', '...ggG....', '..kkkkk...'], key: { g: 'spark', w: 'sparkLight', G: 'goldDark', k: 'woodDark' } },
  minijefe: { art: ['y........y.', 'yy.gggg.yy.', '.yggggggy..', '.gwggggGG..', '.gkeggkeG..', '.ggggggGG..', '.gwrwrwrG..', '..grrrrG...', '...GGGG....'], key: { y: 'gemLight', g: 'plum', G: 'plumDark', w: 'gemLight', k: 'eye', e: 'spark', r: 'red' } },
  copo: { art: ['....w....', '.w.wgw.w.', '..w.g.w..', '.w.wgw.w.', 'wgggwgggw', '.w.wgw.w.', '..w.g.w..', '.w.wgw.w.', '....w....'], key: { w: 'waterLight', g: 'water' } },
  adorno: { art: ['...yy...', '...yy...', '..gggg..', '.gwwggG.', 'ggwgggGG', 'gggggGGG', '.ggggGG.', '..GGGG..'], key: { y: 'spark', w: 'gemLight', g: 'red', G: 'redDark' } },
  estrella: { art: ['....w....', '....g....', '...wgg...', 'wggggggGG', '.wgggggG.', '..ggggG..', '..gggGG..', '.wgG.gGG.', '.gG...GG.'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  calendario: { art: ['..m....m..', 'rrrrrrrrrr', 'rrrrrrrrrr', 'wwwwwwwwww', 'wgwgwgwgww', 'wwwwwwwwww', 'wgwgwrrwww', 'wwwwwrrwww', 'wwwwwwwwww'], key: { m: 'metalDark', r: 'red', w: 'gemLight', g: 'metalDark' } },  ...THINGS,
  espada: { art: ['.......ww', '......wmM', '.....wmM.', '....wmM..', 'y..wmM...', '.ywmM....', '..yM.....', '.kkyy....', 'kk...y...'], key: { w: 'gemLight', m: 'metal', M: 'metalDark', y: 'spark', k: 'woodDark' } },
  armadura: { art: ['mm.....mM', 'mmmwwmmMM', 'mmwmmmmMM', '..wmmmM..', '..mmymM..', '..mmmmM..', '..mmmMM..', '..MMMMM..'], key: { w: 'gemLight', m: 'metal', M: 'metalDark', y: 'spark' } },
  pocion: { art: ['..kkk..', '..lgl..', '..l.l..', '.lwggG.', 'lwggggG', 'lggggGG', '.lGGGG.'], key: { k: 'woodDark', l: 'fishLight', w: 'redLight', g: 'red', G: 'redDark' } },
  corazon: { art: ['.gg.gg.', 'gwggggG', 'ggggggG', '.ggggG.', '..ggG..', '...G...'], key: { w: 'redLight', g: 'red', G: 'redDark' } },
  pico: { art: ['.mmmmm...', 'M..MMmm..', '....kwMm.', '...kw..Mm', '..kw....m', '.kw.....m', 'kw.......', 'k........'], key: { m: 'metal', M: 'metalDark', w: 'wood', k: 'woodDark' } },
  hacha: { art: ['...mm....', '..mmMkw..', '.mmmMwk..', 'mmmMwkM..', '.mm.wk...', '...wk....', '..wk.....', '.wk......', 'wk.......'], key: { m: 'metal', M: 'metalDark', w: 'wood', k: 'woodDark' } },
  cana: { art: ['......wwl', '.....wk.l', '....wk..l', '...wk...l', '..wk....r', '.Mk.....R', 'wMM......', 'k........'], key: { w: 'wood', k: 'woodDark', l: 'gemLight', r: 'red', R: 'gemLight', M: 'metalDark' } },
  cafe: { art: ['..l..l...', '...l..l..', '.wwwwww..', '.gkkkkgGG', '.gggggG.G', '.gggggGG.', '.gggggG..', '..GGGG...'], key: { w: 'gemLight', g: 'rockLight', G: 'rock', k: 'woodDark', l: 'rockDark' } },
  comida: { art: ['..wwww...', '.wggggG..', 'wgggggGG.', 'gggggGG..', '.ggGGG...', '..GG.bb..', '......bbb', '......bb.'], key: { w: 'redLight', g: 'wood', G: 'woodDark', b: 'gemLight' } },
  epica: { art: ['..www..', '.wgggG.', 'wggwggG', 'wgwGwgG', 'wggwggG', '.gggGG.', '..GGG..'], key: { w: 'plumLight', g: 'plum', G: 'plumDark' } },
  banco: { art: ['....w....', '..wgggG..', 'wgggygggG', 'GGGGGGGGG', '.w.w.w.w.', '.g.g.g.g.', '.g.g.g.g.', '.G.G.G.G.', 'wggggggGG'], key: { w: 'sparkLight', g: 'rockLight', G: 'rockDark', y: 'spark' } },
  matraz: { art: ['..kkk..', '..l.l..', '..l.l..', '..l.l..', '.l...l.', '.lggGl.', 'lgwggGl', 'lggggGl', '.lllll.'], key: { k: 'woodDark', l: 'fishLight', w: 'leafLight', g: 'leaf', G: 'leafDark' } },
  rueda: { art: ['..rrryy..', '.rrryyyy.', 'rrrryyyyg', 'lrrrkyggg', 'llllkgggg', 'lllpkrggg', 'llppprrrg', '.pppprrr.', '..ppprr..'], key: { r: 'red', y: 'spark', g: 'leaf', l: 'fishLight', p: 'plum', k: 'eye' } },
  cepillo: { art: ['.......kk', '......kk.', '.....kk..', '..kkkk...', '.kKKKk...', '.kkkkkk..', '.w.w.w.w.', '.w.w.w.w.'], key: { k: 'wood', K: 'woodDark', w: 'gemLight' } },
  huevo: { art: ['..ww..', '.wggG.', 'wrgrgr', 'gggggG', 'yyyyyy', 'gggggG', '.rgrG.', '..GG..'], key: { w: 'gemLight', g: 'sparkLight', G: 'spark', r: 'red', y: 'plumLight' } },
  mate: { art: ['.....m.', '....m..', '.ggm...', 'gGGGGg.', 'kKKKKk.', 'kkkkkk.', 'kkkkkk.', '.kkkk..', '..kk...'], key: { m: 'metal', g: 'leafLight', G: 'leaf', k: 'wood', K: 'woodDark' } },
  florcita: { art: ['.pp.pp.', 'pPppPp.', '.pyyp..', 'pPyyPp.', '.pp.pp.', '..l....', '..lLl..', '..lL...'], key: { p: 'plumLight', P: 'plum', y: 'spark', l: 'leaf', L: 'leafDark' } },
  calabaza: { art: ['....l....', '...l.....', '.ggggggg.', 'ggkgggkgg', 'gkkkgkkkG', 'ggggggggG', 'gkgkgkgkG', '.gkkkkkG.', '..GGGGG..'], key: { l: 'leafDark', g: 'skin', G: 'shade', k: 'eye' } },
  cima: { art: ['....rrr..', '....rr...', '....k....', '...www...', '..wwGww..', '..wgGgG..', '.gggGggG.', '.ggGGGgG.', 'gggGGGggG'], key: { r: 'red', k: 'woodDark', w: 'gemLight', g: 'rockLight', G: 'rockDark' } },
  esencia: { art: ['ggggggg', '.gwwwG.', '.gpppG.', '..gpG..', '...p...', '..gwG..', '.gwpwG.', '.gpppG.', 'ggggggg'], key: { g: 'spark', G: 'goldDark', w: 'gemLight', p: 'plumLight' } },
  energia: { art: ['...pp....', '..pPPp.p.', '.pPkkPp..', 'pPkkkkPp.', 'pPkwkkPp.', '.pPkkPPp.', 'p.pPPpp..', '...pp....'], key: { p: 'plumLight', P: 'plum', k: 'coalDark', w: 'gemLight' } },
  salto: { art: ['....g....', '...ggg...', '..ggwgg..', '.ggggggg.', '...gwg...', '...gwg...', '..p...p..', '...ppp...', '.pp...pp.'], key: { g: 'spark', w: 'sparkLight', p: 'plumLight' } },
  vacio: { art: ['..ggggG..', '.gkkkkkG.', 'gkkwkkkkG', 'gkkkkwkkG', 'gkwkkkkkG', 'gkkkkkwkG', 'gkkkwkkkG', '.gkkkkkG.', '..gGGGG..'], key: { g: 'plumLight', G: 'plum', k: 'coalDark', w: 'gemLight' } },
  torta: { art: ['....a....', '....y....', '...www...', '..wwwww..', '.wpwpwpw.', '.ppppppp.', '.bbbbbbb.', '.wwwwwww.', '.bbbbbbb.', 'ccccccccc'], key: { a: 'spark', y: 'fishLight', w: 'gemLight', p: 'plumLight', b: 'wood', c: 'metal' } },
  nave: { art: ['....r....', '...rrr...', '...www...', '..wbbww..', '..wbbwm..', '..wwwwm..', '.rwwwwmr.', 'rr.www.rr', '...yyy...', '....y....'], key: { r: 'red', w: 'gemLight', m: 'metal', b: 'sky', y: 'spark' } },
  sol: { art: ['....y....', '.y.www.y.', '..wyyyw..', '.wyyyyyg.', 'ywyyyyygy', '.wyyyygg.', '..wyygg..', '.y.ggg.y.', '....y....'], key: { y: 'spark', w: 'sparkLight', g: 'goldDark' } },
  asteroide: { art: ['...ggg..', '..gggGG.', '.ggGggGG', 'gggggGG.', 'gGgggGG.', '.ggGGG..', '..GGG...'], key: { g: 'rockLight', G: 'rockDark' } },
  planetoide: { art: ['..kkk..', '.kkkkK.', 'kKkkkKK', 'kkkKkKK', 'kkkkKKK', '.kkKKK.', '..KKK..'], key: { k: 'wood', K: 'woodDark' } },
  volcanico: { art: ['...rrr...', '.rryrrkk.', '.ryyrrkk.', 'rrryrrrkk', 'rkrrryrkk', 'rrrryyrkk', '.rkrrrkk.', '.rrrkkkk.', '...kkk...'], key: { r: 'red', y: 'spark', k: 'redDark' } },
  helado: { art: ['...www...', '.wwwwbbb.', '.wwbbbbb.', 'wbbbwwbbl', 'bbbwwbbll', 'bbbbbbbll', '.bwwbbll.', '.wwwwlll.', '...lll...'], key: { w: 'gemLight', b: 'sky', l: 'skyDark' } },
  toxico: { art: ['...ppp...', '.pplpppP.', '.plllppP.', 'ppplppPPP', 'ppppppPPP', 'plpppllPP', '.ppppllP.', '.pppPPPP.', '...PPP...'], key: { p: 'plumLight', P: 'plum', l: 'leafLight' } },
  verde: { art: ['...ggg...', '.ggbbggg.', '.gbbbbgG.', 'gggbbbbGG', 'ggggbbGGG', 'bbggggGGG', '.bbgggGG.', '.bbbgGGG.', '...bGG...'], key: { g: 'leaf', G: 'leafDark', b: 'sky' } },
  planetaepico: { art: ['...sss...', '.ssyyyyg.', '.syyyygg.', 'wwyyyyggw', 'ywwwwwwwg', 'yyyyyyggg', '.yyyyggg.', '.yyygggg.', '...ggg...'], key: { s: 'sparkLight', y: 'spark', g: 'goldDark', w: 'gemLight' } },
  acuatico: { art: ['...bbb...', '.bwwbbbb.', '.bbbbbwl.', 'bbbwwwbbl', 'bwwbbbbbl', 'bbbbbbwll', '.bbwwbbl.', '.bbbbbll.', '...lll...'], key: { b: 'water', w: 'waterLight', l: 'waterDark' } },
  cuantico: { art: ['...ppw...', '.pwpppPw.', '.pppwpPP.', 'wppywyppP', 'ppywwwypP', 'pppywyPPw', '.pwpppPP.', '.wppPPwP.', '...PwP...'], key: { p: 'plum', P: 'plumDark', w: 'gemLight', y: 'jelly' } },
  modulocopia: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'leafLight', G: 'leaf', w: 'gemLight', y: 'spark' } },
  modulotrabajo: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'water', G: 'waterDark', w: 'gemLight', y: 'spark' } },
  modulocalidad: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'orange', G: 'orangeDark', w: 'gemLight', y: 'spark' } },
  moduloahorro: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'jelly', G: 'jellyDark', w: 'gemLight', y: 'spark' } },
  perla: { art: ['..wwww..', '.wwwppp.', 'wwwppppP', 'wwpppppP', 'wpppppPP', 'ppppppPP', '.ppPPPP.', '..PPPP..'], key: { w: 'gemLight', p: 'jellyLight', P: 'plumLight' } },
  babaalien: { art: ['...ll....', '..lggg...', '..lggg.g.', '.lgwwgg..', '.gwkkwgd.', 'lgwkkwggd', 'ggdwwdggd', 'ggggggggd', '.ddddddd.'], key: { l: 'leafLight', g: 'leaf', d: 'leafDark', w: 'gemLight', k: 'eye' } },
  cacaalien: { art: ['....l....', '...ll....', '..lggg...', '..ggggd..', '.lgggggd.', '.ggggggd.', 'lgkggkggd', 'ggggggggd', '.ddddddd.'], key: { l: 'plumLight', g: 'plum', d: 'plumDark', k: 'gemLight' } },
  comprimido: { art: ['.wwwwwww.', 'wbbkbbkbB', 'bmmmmmmmB', 'bbkbbbkbB', 'kbbbkbbkB', 'bbkbbkbbB', 'bmmmmmmmB', 'bkbbkbbbB', '.BBBBBBB.'], key: { w: 'trout', b: 'wood', B: 'woodDark', k: 'woodDark', m: 'metal' } },
  cajagalactica: { art: ['.ppppppp.', 'pwppppwpP', 'ppppyppPP', 'kkkyyykkk', 'pppyyyppP', 'pwppypppP', 'ppppppwpP', 'pppwppppP', '.PPPPPPP.'], key: { p: 'plum', P: 'plumDark', k: 'coalDark', y: 'spark', w: 'gemLight' } },
  recolectora: { art: ['....r....', '..mmmmm..', '.mwbbbwM.', '.mbbbbbM.', 'kkkkkkkkk', '.mmyymmM.', '.m.mMm.M.', 'm..mMm..M', 'm..lll..M'], key: { r: 'red', m: 'metal', M: 'metalDark', w: 'gemLight', b: 'sky', k: 'metalDark', y: 'spark', l: 'leafLight' } },
  bananaradiactiva: { art: ['......kk.', '.....ggk.', '.....ggG.', '....lggG.', 'l..lggG..', 'glllggG..', '.ggggG..l', '..GGG..l.', 'l........'], key: { k: 'woodDark', g: 'leafLight', l: 'sparkLight', G: 'leaf' } },
  jugoacido: { art: ['...kk..', '...kk..', '..w..w.', '..w..w.', '.wllllw', 'wlgggGw', 'wgglgGw', 'wgggGGw', '.wwwww.'], key: { k: 'wood', w: 'gemLight', l: 'leafLight', g: 'leaf', G: 'leafDark' } },
  ladrillo: { art: ['..llllll.', '.llllllgG', 'ggggggggG', 'gkggggkgG', 'gggkkgggG', 'gkggggkG.', 'GGGGGGG..'], key: { l: 'leafLight', g: 'leaf', G: 'leafDark', k: 'plum' } },
  galletapesada: { art: ['..mmmm..', '.mwmmmM.', 'mmmkmmMM', 'mkmmmkmM', 'mmmmmmmM', 'mmkmmkMM', '.mmmmMM.', '..MMMM..'], key: { m: 'metal', M: 'metalDark', w: 'gemLight', k: 'plumDark' } },
  espadaalien: { art: ['.......ll', '......lwg', '.....lwg.', '....lwg..', '.p.lwg...', '..plg....', '..kpp....', '.kk..p...', 'kk.......'], key: { l: 'leafLight', w: 'gemLight', g: 'leaf', p: 'plum', k: 'plumDark' } },
  armaduraalien: { art: ['ll.....ll', 'lgg...ggG', 'lgggggggg', '.ggpwpgG.', '.ggwpwgG.', '.gggpggG.', '.gggggGG.', '..gggGG..', '...GGG...'], key: { l: 'leafLight', g: 'leaf', G: 'leafDark', p: 'plum', w: 'plumLight' } },
  capsula: { art: ['.mmmmm.', '..www..', '.w...w.', '.wyyyw.', '..wyw..', '.w.y.w.', '.wyyyw.', '..www..', '.mmmmm.'], key: { m: 'metal', w: 'sky', y: 'spark' } },
  lingote: { art: ['..wwwwww.', '.wyyyyyg.', 'wyyyyygg.', 'yyyyyyggg', 'yyyyyyggg', 'gggggggg.'], key: { w: 'sparkLight', y: 'spark', g: 'goldDark' } },
  combustible: { art: ['.kkk..k.', '.k.k.k..', 'rrrrrr..', 'rwrrwR..', 'rrwwrR..', 'rrwwrR..', 'rwrrwR..', 'rrrrrR..', 'RRRRRR..'], key: { r: 'red', R: 'redDark', w: 'gemLight', k: 'eye' } },
  fuego: { art: ['....r....', '...rr....', '...rrr.r.', '.r.ryrr..', '.rrryyrr.', 'rryywyyr.', 'ryywwwyrr', 'ryywwwyyr', '.ryywwyr.', '..rryrr..'], key: { r: 'red', y: 'spark', w: 'gemLight' } },
  meteorito: { art: ['......yr', '....yyr.', '..ggyr..', '.gGgggr.', 'ggggGgg.', 'gGggggG.', '.gggGG..', '..GGG...'], key: { y: 'spark', r: 'red', g: 'rockLight', G: 'rockDark' } },
  modulo: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'leaf', G: 'leafDark', w: 'gemLight', y: 'spark' } },
  modulosuerte: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'sky', G: 'skyDark', w: 'gemLight', y: 'spark' } },
  modulovida: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'red', G: 'redDark', w: 'gemLight', y: 'spark' } },
  moduloepico: { art: ['.m.m.m.', 'ggggggg', 'gwwggGg', 'gwyygGg', 'ggyygGg', 'gggggGg', 'GGGGGGG', '.m.m.m.'], key: { m: 'metal', g: 'plumLight', G: 'plum', w: 'gemLight', y: 'spark' } },
  llama: { art: ['....p....', '...pp....', '...ppp.p.', '.p.pPpp..', '.pppPPpp.', 'ppPPwPPp.', 'pPPwwwPpp', 'pPwwywwPp', '.pPwyyPp.', '..ppPpp..'], key: { p: 'plum', P: 'plumLight', w: 'gemLight', y: 'spark' } },
  moneda: { art: ['..www..', '.wgggG.', 'wggGggG', 'wgGgggG', 'wggGggG', '.gggGG.', '..GGG..'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } },
  mochila: {
    art: ['....kkkk....', '...kk..kk...', '..wggggggG..', '.wggggggggG.', '.gggggggggG.', '.GGGGyyGGGG.', 'kgggGyyGgggk', 'kgggggggggGk', 'kgwwwwwwwgGk', 'kgwggggggGGk', '.gwggggggGG.', '.gGGGGGGGGG.'],
    key: { w: 'ironLight', g: 'skin', G: 'shade', k: 'woodDark', y: 'spark' },
  },
  // los del menú: una pestaña, una acción o un arma cada uno
  clawd: { art: ['..gggggggg..', '..gkggggkg..', '..gkggggkg..', 'gggggggggggg', 'gggggggggggg', '..gggggggg..', '..gggggggg..', '..g.g..g.g..', '..g.g..g.g..'], key: { g: 'skin', k: 'eye' } },
  pelea: { art: ['ww........ww', 'wmM......Mmw', '.mmM....Mmm.', '..mmM..Mmm..', '...mmMMmm...', '....mmmm....', '....MmmM....', '.y.MmMMmM.y.', '..ymM..Mmy..', '..kyy..yyk..', '.kk..y.y.kk.', 'kk........kk'], key: { w: 'gemLight', m: 'metal', M: 'metalDark', y: 'spark', k: 'woodDark' } },
  aventura: { art: ['.....krr....', '.....krrrr..', '.....krr....', '.....k......', '....www.....', '...wwwgG....', '...wggGG....', '..wggggGG...', '..gggGgGGg..', '.wggGGggGGG.', '.ggggGgggGG.', 'gggGGGgggGGG'], key: { r: 'red', k: 'woodDark', w: 'gemLight', g: 'rock', G: 'rockDark' } },
  dragon: { art: ['.y.....y....', '.yy...yy....', '..ggggg.....', '.gwgggggg...', '.gggkygggg..', 'GggggggggggG', 'GgggggggggkG', 'GggggwgwgwG.', 'GgggGrrrr...', '.gggggwgwg..', '.GgggggggG..', '..GGGGGGG...'], key: { g: 'gem', G: 'gemDark', w: 'gemLight', y: 'spark', k: 'eye', r: 'red' } },
  taller: { art: ['..kkkk......', '.mmmmmw.....', '.MMMMMm.....', '...kk.......', '...kk.......', 'wwwwwwwwwwww', '.mmmmmmmmmM.', '...mmmmmM...', '....mmmM....', '....mmmM....', '..wmmmmmmM..', '..MMMMMMMM..'], key: { w: 'gemLight', m: 'metal', M: 'metalDark', k: 'wood' } },
  tienda: { art: ['rrwwrrwwrrww', 'rrwwrrwwrrww', 'rrwwrrwwrrww', 'RRmmRRmmRRmm', '.R.m.R.m.R..', '.kbbbbbbbbk.', '.kblllbkkbk.', '.kblllbkkbk.', '.kblllbkybk.', '.kbbbbbkkbk.', '.kkkkkkkkkk.'], key: { r: 'red', R: 'redDark', w: 'gemLight', m: 'metal', k: 'woodDark', b: 'wood', l: 'fishLight', y: 'spark' } },
  amigos: { art: ['......bbbbbb', '......bkbbkb', '.....bbbbbbb', 'gggggg.bbbbb', 'gkggkg.bbbbb', 'ggggggg.b..b', 'gggggg......', 'gggggg......', 'g.gg.g......'], key: { g: 'skin', b: 'water', k: 'eye' } },
  historial: { art: ['.wwwwwwwwg..', 'wGwwwwwwwwg.', 'wGwkkkkkwwg.', '.wwwwwwwwwg.', '..wrrrkkwwg.', '..wwwwwwwwg.', '..wyykkkwwg.', '..wwwwwwwwg.', '..wbbbbkwwg.', '..wwwwwwwwgg', '.GGGGGGGGwGg', '..gggggggggg'], key: { w: 'sparkLight', g: 'spark', G: 'goldDark', k: 'woodDark', r: 'red', y: 'orange', b: 'water' } },
  reloj: { art: ['...wwwww...', '..wlllllM..', '.wlllkllLM.', '.mlllkllLM.', '.mlllkllLM.', '.mlllkkkLM.', '.mllllllLM.', '.mlllllLLM.', '..MlLLLLM..', '...MMMMM...'], key: { w: 'sparkLight', m: 'spark', M: 'goldDark', l: 'gemLight', L: 'metal', k: 'eye' } },
  daga: { art: ['.......ww', '......wmM', '.....wmM.', '....wmM..', '.y.wmM...', '..ymM....', '..kyy....', '.kk..y...', 'kk.......'], key: { w: 'gemLight', m: 'metal', M: 'metalDark', y: 'red', k: 'woodDark' } },
  escudo: { art: ['wwwwwwwww', 'wmmmymmmM', 'wmmmymmmM', 'wmyyyyymM', 'wmmmymmmM', '.mmmymmM.', '.mmmymmM.', '..mmmmM..', '...mMM...', '....M....'], key: { w: 'gemLight', m: 'water', M: 'waterDark', y: 'spark' } },
  ancla: { art: ['....mm....', '...m..M...', '....mM....', '..wmmmmM..', '....mM....', '....mM....', 'm...mM...M', 'mm..mM..MM', '.mm.mM.MM.', '..mmmMMM..', '....MM....'], key: { w: 'gemLight', m: 'metal', M: 'metalDark' } },
  regla: { art: ['.......yy..', '......ykyy.', '.....yyykyy', '....ykyyyyG', '...yyykyyG.', '..ykyyyyG..', '.yyykyyG...', 'ykyyyyG....', 'yyykyG.....', '.yyyG......', '..yG.......'], key: { y: 'spark', k: 'woodDark', G: 'goldDark' } },
  tarjeta: { art: ['.wwwwwwwwww.', 'wbbbbbbbbbbB', 'kkkkkkkkkkkk', 'kkkkkkkkkkkk', 'bbbbbbbbbbbB', 'byybbbbbbbbB', 'byybblllllbB', '.BBBBBBBBBB.'], key: { w: 'fishLight', b: 'water', B: 'waterDark', k: 'eye', y: 'spark', l: 'gemLight' } },
  herramientas: { art: ['.mm......mm.', 'mm......mmmm', 'mm..m..mmmm.', 'mmmmm..kmm..', '.mmmmmkk....', '....mkk.....', '....kkmm....', '...kk.mmm...', '..kk...mmmm.', '.kk....mm.mm', 'kk.....mm.mm', 'k.......mmm.'], key: { m: 'metal', k: 'wood' } },
  iman: { art: ['..rrrrrrr..', '.rrrrrrrrR.', 'rrrrrrrrrRR', 'rrrR...rrRR', 'rrR.....rRR', 'rrR.....rRR', 'rrR.....rRR', 'rrR.....rRR', 'wwm.....wmm', 'wwm.....wmm'], key: { r: 'red', R: 'redDark', w: 'gemLight', m: 'metal' } },
}
// el verano
const potionLike = (w, g, G) => ({ art: ['..kkk..', '..l.l..', '.l...l.', 'lwgggGl', 'lggwgGl', '.lgGGl.', '..lll..'], key: { k: 'woodDark', l: 'fishLight', w, g, G } })
const DRINK = ['.....r.y.', '....r.yyy', 'lllrllly.', 'lwgggggl.', 'lgggggGl.', '.lgggGl..', '..lgGl...', '...ll....', '...ll....', '.llllll..']
const drink = (w, g, G) => ({ art: DRINK, key: { r: 'red', y: 'spark', l: 'fishLight', w, g, G } })
const BOARD = ['...w...', '..wgw..', '.wglgw.', '.wglgG.', 'wgglggG', 'wgglggG', 'wllllgG', 'wgglggG', 'wgglggG', '.wglgG.', '.wglgG.', '..GGG..']
const board = (w, g, G, l) => ({ art: BOARD, key: { w, g, G, l } })
Object.assign(ICONS, {
  tortuga: { art: ['...ggggg....', '..gGgggGg...', '.ggGGGGgg.ll', '.gGgggggGllll', 'gGGgggGGGlell', '.GGGGGGGG.lll', '.lll...lll...', '.ll.....ll...'], key: { g: 'leaf', G: 'leafDark', l: 'leafLight', e: 'eye' } },
  coco: { art: ['..kkkkk..', '.kbbbbbk.', 'kbwwwwwbk', 'kwwsssswk', 'kwssssswk', 'kbwwwwwbk', 'kbbbbbbkk', '.kkbbbkk.', '..kkkkk..'], key: { k: 'woodDark', b: 'wood', w: 'gemLight', s: 'waterLight' } },
  palmera: { art: ['.gg.ggg..', 'gGggGGgg.', 'g.gGgg.gg', '.gGkgGg.g', '.g.kk.g..', '....kw...', '....kw...', '...kww...', '...kw....', '.yyyyyyy.'], key: { g: 'leafLight', G: 'leaf', k: 'woodDark', w: 'wood', y: 'sparkLight' } },
  palmeramega: { art: ['.gg.ggg..', 'gGggGGgg.', 'g.gGgg.gg', '.gGkgGg.g', '.g.kk.g..', '....kw...', '....kw...', '...kww...', '...kw....', '.yyyyyyy.'], key: { g: 'spark', G: 'goldDark', k: 'plumDark', w: 'plum', y: 'plumLight' } },
  anteojos: { art: ['k.........k', 'kk.......kk', 'kkkkkkkkkkk', 'kbwbbkbwbbk', 'kbbbbkbbbbk', '.kbbk.kbbk.', '..kk...kk..'], key: { k: 'coalDark', b: 'plum', w: 'plumLight' } },
  ola: { art: ['....wwww...', '..wwbbbww..', '.wbbbwwbbw.', '.wbbw..wbw.', 'wbbbw...w..', 'wbbbbw.....', 'bbbbbbww..w', 'bBbbbbbbwwb', 'BBBbbbBBbbb', 'BBBBBBBBBBB'], key: { w: 'gemLight', b: 'water', B: 'waterDark' } },
  pelota: { art: ['..rrww..', '.rrrwwb.', 'yrrrwbbb', 'yyrrwbbb', 'yyywwbbB', 'yywwrrBB', '.wwwrrr.', '..wwrr..'], key: { r: 'red', w: 'gemLight', b: 'water', B: 'waterDark', y: 'spark' } },
  sombrilla: { art: ['....k....', '..rrwrr..', '.rrwwwrr.', 'rrrwwwrrr', 'r.rwkwr.r', '....k....', '....k....', '....k....', 'yyyykyyyy', '.yyyyyyy.'], key: { r: 'red', w: 'gemLight', k: 'woodDark', y: 'sparkLight' } },
  tragoazul: drink('waterLight', 'water', 'waterDark'), tragoverde: drink('sparkLight', 'leafLight', 'leaf'), tragorosa: drink('gemLight', 'octoLight', 'octo'), tragoamarillo: drink('sparkLight', 'spark', 'orange'),
  tablaazul: board('waterLight', 'water', 'waterDark', 'gemLight'), tablaverde: board('leafLight', 'leaf', 'leafDark', 'gemLight'), tablarosa: board('gemLight', 'octoLight', 'octo', 'redLight'),
  tablaamarilla: board('sparkLight', 'spark', 'orange', 'red'), tablamega: board('gemLight', 'plumLight', 'plum', 'spark'),
})
Object.assign(ICONS, { ficha: { art: ['..yyyyy..', '.yYYYYYy.', 'yYmmYmmYy', 'yYmYYYmYy', 'yYmYYYmYy', 'yYmmYmmYy', 'yYYmmmYYy', '.yYYYYYy.', '..yyyyy..'], key: { y: 'goldDark', Y: 'spark', m: 'metalDark' } } })
// Los enamorados, Pascua y la Noche de brujas
const EGG = ['..ww..', '.wggG.', 'wgggGG', 'gggggG', 'gggggG', 'ggggGG', '.gggG.', '..GG..']
Object.assign(ICONS, {
  huevoredondo: { art: ['..www..', '.wgggG.', 'wgyggyG', 'gyggygG', 'gggyggG', '.gyggG.', '..GGG..'], key: { w: 'gemLight', g: 'plumLight', G: 'plum', y: 'spark' } },
  huevocuadrado: { art: ['wwwwwww', 'wggggGG', 'wgyygGG', 'wgyygGG', 'wggggGG', 'wggggGG', 'GGGGGGG'], key: { w: 'gemLight', g: 'sparkLight', G: 'bread', y: 'orange' } },
  huevodorado: { art: EGG, key: { w: 'sparkLight', g: 'spark', G: 'goldDark' } }, huevorosa: { art: EGG, key: { w: 'gemLight', g: 'octoLight', G: 'octo' } },
  invocador: { art: ['.......www', '......wyyG', '.....wyyyG', '...wwyyyyG', '.wwyyyyyGG', 'wyyyyyGGG.', 'wyyGGG....', '.GG.......'], key: { w: 'sparkLight', y: 'spark', G: 'goldDark' } },
  arcoiris: { art: ['.....ll.', '....lLl.', '..rrrl..', '..ooor..', '.yyyy...', '.gggg...', 'bbb.....', 'pp......'], key: { l: 'leafLight', L: 'leaf', r: 'red', o: 'orange', y: 'spark', g: 'leaf', b: 'water', p: 'plum' } },
  conejogigante: { art: ['.gg.....gg.', '.gp.....pg.', '.gp.....pg.', '.ggg...ggg.', '..ggggggg..', '.ggggggggG.', 'gkrgggggrkG', 'ggggpppggGG', '.ggwgwgwGG.', '..gwwwwwG..', '...ggGGG...'], key: { g: 'metal', G: 'metalDark', p: 'octoLight', r: 'red', k: 'coalDark', w: 'gemLight' } },
  calabazamadre: { art: ['.....l.....', '....ll.....', '..ggggggg..', '.ggggggggG.', 'gkkgggggkkG', 'gkrkgggkrkG', 'ggkkkgkkkgG', 'ggggggggggG', 'gkwkwkwkwkG', '.gkwkwkwkG.', '..GGGGGGG..'], key: { l: 'leafDark', g: 'orange', G: 'orangeDark', k: 'coalDark', r: 'red', w: 'spark' } },
  alma: { art: ['..www..', '.wwwww.', 'wwkwkwm', 'wwkwkwm', 'wwwwwwm', 'wwwkwwm', 'wwwwwmm', 'w.wm.mm'], key: { w: 'gemLight', m: 'waterLight', k: 'coalDark' } },
  orbe: { art: ['..ppp..', '.pwppP.', 'pwpppPP', 'pppkppP', 'ppppPPP', '.ppPPP.', '..PPP..'], key: { p: 'plum', P: 'plumDark', w: 'plumLight', k: 'orange' } },
  pergamino: { art: ['wbbbbbbbw', 'wbkkbkkbw', '.bbbbbbb.', '.bkkkbkb.', '.bbbbbbb.', '.bkbkkkb.', '.bbbbbbb.', 'wbkkkbbbw', 'wbbbbbbbw'], key: { w: 'wood', b: 'sparkLight', k: 'woodDark' } },
  escoba: { art: ['.......kk', '......kk.', '.....kk..', '....kk...', '..rkk....', '.yyrr....', 'yyyYr....', 'yYyyY....', 'Yy.yY....'], key: { k: 'wood', r: 'red', y: 'spark', Y: 'bread' } },
  dormilona: potionLike('plumLight', 'skyDark', 'plumDark'), campana: { art: ['...r...', '..www..', '.wgggG.', '.wrrrG.', '.wgggG.', 'wggggGG', 'rrrrrrr', '...k...'], key: { w: 'gemLight', g: 'octoLight', G: 'octo', r: 'red', k: 'coalDark' } },
  maquina: { art: ['.rrrrrrr...', 'rrrrrrrrr.y', 'rkkkkkkkr.y', 'rkwkwkwkr.m', 'rkykrkykrmm', 'rkwkwkwkrm.', 'rkkkkkkkr..', 'rRRRRRRRR..', 'rRyyyyyRR..', 'RRRRRRRRR..'], key: { r: 'red', R: 'redDark', k: 'coalDark', w: 'gemLight', y: 'spark', m: 'metalDark' } },
  fichaamor: { art: ['..ppppp..', '.pwwwwwp.', 'pwrrwrrwp', 'pwrrrrrwp', 'pwrrrrrwp', 'pwwrrrwwp', 'pwwwrwwwp', '.pwwwwwp.', '..ppppp..'], key: { p: 'octo', w: 'octoLight', r: 'red' } },
})
// las mascotas especiales
Object.assign(ICONS, {
  pezrosa: { art: ['....ppp...', '...pppPP..', 'p.wppppPp.', 'pppppppepp', 'PpppPpppp.', 'P.PpPPpP..', '....PPP...'], key: { p: 'redLight', P: 'octo', w: 'octoLight', e: 'eye' } },
  hamster: { art: ['.gg....gg.', 'gpgggggpg.', '.gggggggg.', '.gegggegg.', 'pwwwkwwwp.', '.wwwwwwwg.', '.gwwwwwgg.', '.ggwwwggg.', '..kk..kk..'], key: { g: 'bread', p: 'redLight', w: 'gemLight', e: 'eye', k: 'woodDark' } },
  conejito: { art: ['.gg..gg...', '.gl..gl...', '.gl..gl...', '.gggggg...', 'gegggGeg..', 'ggglllgG..', '.gggggggG.', '.ggggggGwl', '.gggggGGw.', '.GG..GGG..'], key: { g: 'spark', G: 'goldDark', l: 'sparkLight', e: 'eye', w: 'gemLight' } },
  carpincho: { art: ['...o......', '..oo......', '.b...b....', 'gggggggg..', 'geggggggg.', 'kgggggggGg', 'kggggggggG', '.GgggggggG', '..gggggggG', '..k.k..k.k'], key: { g: 'wood', G: 'woodDark', b: 'woodDark', k: 'coalDark', e: 'eye', o: 'orange' } },
  poni: { art: ['.gg.p.....', 'ggggpp....', 'geggpp....', 'gggggpp...', 'kgg.gggggp', '....gggggp', '....gggggp', '....gGgGgp', '....g.g.g.', '....k.k.k.'], key: { g: 'bread', G: 'wood', p: 'plumLight', k: 'woodDark', e: 'eye' } },
  abeja: { art: ['...ww.ww..', '..wWwwWw..', '...wwww...', '.ykyykyy..', 'yyyykyykyk', 'yeyykyykyy', 'yyyykyykyk', '.ykyykyy..', '..k..k....'], key: { y: 'spark', k: 'coalDark', w: 'gemLight', W: 'waterLight', e: 'eye' } },
  murcielago: { art: ['.o......o.', '.oo....oo.', 'k.oooooo.k', 'kkoeooeokk', 'kkoooooOkk', 'kKowoowOKk', 'k.kooOOk.k', '...o..O...'], key: { o: 'orange', O: 'orangeDark', k: 'plum', K: 'plumDark', e: 'eye', w: 'gemLight' } },
  nieve: { art: ['...www....', '.wwwwwww..', '.wwwwwwwm.', 'wwewwwewm.', 'wwwwwwwwmm', 'wpwwkwwpmm', '.wwwwwwmm.', '.mwwwmmmm.', '...mmm....'], key: { w: 'gemLight', m: 'fishLight', e: 'eye', p: 'redLight', k: 'coal' } },
  muneco: { art: ['...kkkk...', '...kkkk...', '..rrrrrr..', '...wwww...', '..wewwew..', '..wwoowm..', '...rrrr...', '.bwwwwrmb.', '..wwkwrm..', '.wwwwwwmm.', '.wwwkwwmm.', '..wwwwmm..'], key: { k: 'coal', r: 'red', w: 'gemLight', m: 'fishLight', e: 'eye', o: 'orange', b: 'woodDark' } },
  pinguino: { art: ['...kkkk...', '..kkkkkk..', '..kwkkwk..', '..kewwek..', '..kwoowk..', '.kkwwwwkk.', 'k.wwwwww.k', 'k.wwwwww.k', '..wwwwwm..', '..oo..oo..'], key: { k: 'coal', w: 'gemLight', m: 'fishLight', e: 'eye', o: 'orange' } },
  perrovacio: { art: ['PP.....PP.', 'PpppppppPP', 'PpvpppvpP.', 'PppppppppP', '.pLLkLLp.p', '..pLLLp..p', '.ppppppppp', '.pPppPppp.', '.p.p..p.p.', '.P.P..P.P.'], key: { p: 'plum', P: 'plumDark', v: 'gemLight', L: 'plumLight', k: 'coalDark' } },
  panda: { art: ['.kk....kk.', '.kwwwwwwk.', '.wwwwwwww.', '.wkkwwkkw.', '.wkgwwgkw.', '.wwwkkwwm.', '..wwwwwm..', '.kkwwwwkk.', '.kkwwwmkk.', '..kk..kk..'], key: { k: 'coal', w: 'gemLight', m: 'fishLight', g: 'spark' } },
  huella: { art: ['..gg..gg..', '..gg..gg..', 'gg......gg', 'gg.gggg.gg', '..gggggg..', '.gggggggG.', '.ggggggGG.', '..gg..GG..'], key: { g: 'bread', G: 'wood' } },
})
// los frascos de alquimia: cuatro formas, y cada poción con su color y algo que flota
const FLASKS = {
  redondo: ['...kkk...', '...l.l...', '...l.l...', '..l...l..', '.lxggggl.', 'lwggxgGGl', 'lggxgggGl', '.lggggGl.', '..lllll..'],
  cono: ['...kkk...', '...l.l...', '...l.l...', '..l...l..', '..lxggl..', '.lwggxGl.', '.lgxggGl.', 'lgggggGGl', 'lllllllll'],
  alto: ['..kkkk..', '...ll...', '..l..l..', '..lxgl..', '..lwgl..', '..lggl..', '..lgxl..', '..lgGl..', '...ll...'],
  corazon: ['...kk....', '...ll....', '.ll..ll..', 'lxgllggl.', 'lwgggxGl.', 'lggxggGl.', '.lggGGl..', '..lgGl...', '...ll....'],
}
const potion = (shape, w, g, G, x = w) => ({ art: FLASKS[shape], key: { k: 'woodDark', l: 'fishLight', w, g, G, x } })
Object.assign(ICONS, {
  frasco: { art: FLASKS.redondo.map(r => r.replace(/[gGx]/g, '.')), key: { k: 'woodDark', l: 'fishLight', w: 'gemLight' } },
  pOro: potion('redondo', 'gemLight', 'spark', 'goldDark', 'sparkLight'), pMente: potion('alto', 'waterLight', 'sky', 'skyDark', 'gemLight'), pSuerte: potion('redondo', 'gemLight', 'leafLight', 'leaf', 'spark'),
  pHierro: potion('cono', 'sparkLight', 'metal', 'metalDark', 'gemLight'), pObrero: potion('cono', 'redLight', 'orange', 'orangeDark', 'spark'),
  pBanana: potion('alto', 'gemLight', 'sparkLight', 'spark', 'woodDark'), pTriple: potion('cono', 'bread', 'leaf', 'leafDark', 'orange'), pInversa: { art: [...FLASKS.redondo].reverse(), key: { k: 'woodDark', l: 'fishLight', w: 'gemLight', g: 'octo', G: 'octoDark', x: 'octoLight' } },
  pPocion: potion('redondo', 'redLight', 'red', 'redDark', 'gemLight'), pMonstruo: potion('redondo', 'leafLight', 'leafDark', 'coalDark', 'red'), pChiquita: { art: ['.kkk.', '.l.l.', 'lwggl', 'lgxGl', '.lll.'], key: { k: 'woodDark', l: 'fishLight', w: 'gemLight', g: 'plumLight', G: 'plum', x: 'gemLight' } },
  pPelo: potion('alto', 'octoLight', 'octo', 'octoDark', 'sparkLight'), pJugo: potion('cono', 'sparkLight', 'orange', 'red', 'redLight'), pMadera: potion('cono', 'spark', 'wood', 'woodDark', 'leafLight'), pPeces: potion('redondo', 'waterLight', 'water', 'waterDark', 'orange'),
  pEpica: potion('corazon', 'plumLight', 'plum', 'plumDark', 'spark'), pFrasco: { art: ['...kkk...', '...l.l...', '...l.l...', '..l...l..', '.l.kkk.l.', 'l..l.l..l', 'l.lwgGl.l', '.l.lll.l.', '..lllll..'], key: { k: 'woodDark', l: 'fishLight', w: 'gemLight', g: 'gem', G: 'gemDark' } },
  pAliento: potion('cono', 'spark', 'red', 'redDark', 'spark'), pGalleta: potion('redondo', 'sparkLight', 'bread', 'wood', 'woodDark'), pCajas: potion('cono', 'plumLight', 'wood', 'woodDark', 'plum'), pElectrica: potion('alto', 'gemLight', 'gem', 'gemDark', 'spark'),
  pReal: potion('corazon', 'gemLight', 'spark', 'goldDark', 'red'), pVacio: potion('redondo', 'plumLight', 'coalDark', 'plumDark', 'gemLight'), pSalto: potion('alto', 'leafLight', 'plum', 'plumDark', 'leafLight'), pTiempo: potion('corazon', 'waterLight', 'water', 'plumDark', 'gemLight'),
  // los artefactos de piezas
  galera: { art: ['..kkkkk..', '..kwkkk..', '..kwkkk..', '..kwkkk..', '..rrrrR..', '..kkkkk..', 'kkkkkkkkk', '.kkkkkkk.'], key: { k: 'coal', w: 'coalLight', r: 'red', R: 'redDark' } },
  sortija: { art: ['...ggg...', '..gwggG..', '..ggGgG..', '...GGG...', '..y...Y..', '.y.....Y.', '.y.....Y.', '.yy...YY.', '..yYYYY..'], key: { g: 'spark', w: 'gemLight', G: 'goldDark', y: 'sparkLight', Y: 'spark' } },
  sarten: { art: ['..ggggg...', '.gyyyyyG..', 'gyywwyyyG.', 'gyywwyyyGk', 'gyyyyyyyGkk', '.gyyyyyG..kk', '..GGGGG....k'], key: { g: 'spark', G: 'goldDark', y: 'orange', w: 'gemLight', k: 'woodDark' } },
  maestra: { art: ['.ggg.....', 'gpwpg....', 'gwpPg....', 'gpPpG....', '.gGgg....', '....gg...', '.....gg.g', '......ggG', '.....g.gG'], key: { g: 'spark', G: 'goldDark', p: 'plum', P: 'plumDark', w: 'plumLight' } },
  bolsillo: { art: ['...gg....', '..g..g...', '...gg....', '..ggggg..', '.gwwkwwG.', 'gwwwkwwwG', 'gwwwkkwwG', 'gwwwwwwwG', '.gwwwwwG.', '..GGGGG..'], key: { g: 'spark', G: 'goldDark', w: 'gemLight', k: 'coal' } },
  tomo: { art: ['.pppppppP', 'pppppppPP', 'pppwkwpPP', 'ppwkkkwPP', 'pppwkwpPP', 'pppppppPP', 'pyyyyyyP.', 'pPPPPPPP.'], key: { p: 'plum', P: 'plumDark', w: 'plumLight', k: 'coalDark', y: 'gemLight' } },
  picota: { art: ['.wgggg...', 'g..GGgg..', '....kwgG.', '...kw..gG', '..kw....g', '.kw.....G', 'kw.......', 'k........'], key: { w: 'gemLight', g: 'gem', G: 'gemDark', k: 'woodDark' } },
  mazo: { art: ['..wwwwww.', '.wwrwwww.', 'bbbbbbbbB', 'byyyyyybB', 'bbbbbbbbB', 'bbbrrbbbB', 'bbbrrbbbB', 'bbbbbbbbB', '.BBBBBBB.'], key: { w: 'gemLight', r: 'red', b: 'water', B: 'waterDark', y: 'spark' } },
  dientes: { art: ['.rrrrrrr.', 'rRRRRRRRr', 'rwwwwwwwr', 'rwwRRRwwr', '.wwR.Rww.', '.wm...wm.', '.w.....w.'], key: { r: 'red', R: 'redDark', w: 'gemLight', m: 'metal' } },
  cinturon: { art: ['kkkyyyykkk', 'kkyy..yykk', 'kkyk..kykk', 'kkyk..yykk', 'kkyy..yykk', 'KKKyyyyKKK'], key: { k: 'coal', K: 'coalDark', y: 'spark' } },
  bombones: { art: ['.rr...rr.', 'rkkr.rkkr', 'rkwkrkkkr', 'rkkkkkwkr', '.rkkkkkr.', '..rkwkr..', '...rkr...', '....r....'], key: { r: 'red', k: 'woodDark', w: 'octoLight' } },
  mascara: { art: ['.w.....w.', 'wpw...wpw', 'wpw...wpw', 'wpw...wpw', '.wwwwwww.', 'wwkwwwkww', 'wwwwpwwww', '.wwmwmww.', '..wwwww..'], key: { w: 'gemLight', p: 'octoLight', k: 'coal', m: 'metalDark' } },
})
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

// --- cazar: Clawd con espada contra un monstruo ---
Object.assign(C, { web: '#7d6a88', webDark: '#5a4a63', webLight: '#a593b0', jelly: '#c46685', jellyDark: '#8d4560', jellyLight: '#eab0c4' })
/**
 * Los monstruos, apoyados en el piso salvo los que vuelan (`up`). El segundo cuadro cambia las
 * patas (`step`, las últimas filas) y hunde un poco el cuerpo.
 */
const human = { b: 'skin' }
const SHAPES = {
  baba: { art: ['...llll.....', '..lggggg....', '.lggggggdd..', '.lgkggkggdd.', 'lggkggkgggd.', 'lgggggggggdd', 'gggggggggddd', '.ddddddddd..'], alt: ['............', '............', '...lllllg...', '.llgggggggd.', 'lgkggkggggdd', 'lgkggkgggggd', 'gggggggggddd', 'dddddddddddd'] },
  lobo: { art: ['.l..l........', 'lgg.gg......g', 'lgkggg.....gg', 'kggggggllllgd', '.wwgggggggggd', '...ggggggggd.', '...gggddggdd.', '...gd.g..gd.d', '...g..d..g..d'], step: ['....gd.g.gdd.', '....g..d..gd.'] },
  duende: { art: ['..gggg....', 'g.llggg.gg', 'ggkggkgggd', '.gkggkggd.', '..gwwggd..', '...bbbB...', '..bbbbBB..', '.gbbbbBBg.', '..kkkkkk..', '..gg..gd..'], step: ['...gg.gd..'] },
  esqueleto: { art: ['..wwww...', '.wwwwwd..', '.kkwkkd..', '.kkwkkd..', '..wwwd...', '...wd....', '.wwwwwd..', 'w.wwd.d..', '..wwwd...', '...wd....', '..w..d...', '..w..d...'], step: ['..w..d...', '.w....d..'] },
  zombi: { art: ['...hhhh...', '..hggggd..', '..gkggkd..', '..gkggkd..', '..ggrggd..', '...ggd....', 'gggbbbB...', 'ggbbbbB...', '...bbbB...', '...pppP...', '...pp.P...', '..gg.gg...'], step: ['...p.pP...', '...gg.gg..'] },
  fantasma: { up: 3, art: ['...wwww...', '..wwwwwg..', '.wwwwwwgg.', '.wkkwkkgg.', '.wkkwkkgg.', '.wwwwwwgg.', '.wwkkwwgg.', '.wwwwwggg.', 'wwwwwwgggg', 'w.ww.gg.gg', '...w..g..g'], step: ['wwwwwwgggg', '.ww.wg.gg.', '..w..g..g.'] },
  bruja: { art: ['.....hh....', '....hhH....', '...hhhHH...', '.hhhyyHHHH.', '..rggggr...', '..rkggkr...', '..rggggr...', '...bbbB..w.', '..bbbbBB.w.', '.gbbbbBBgw.', '..bbbbBB.k.', '.bbbbbBBBk.'], step: ['.bbbbbbBBk.'] },
  diablillo: { art: ['h.......h.', 'hh.....hh.', '.hggggghD.', '..gkggkd..', 'D.gkggkd.D', 'DDggwwgdDD', 'DDDgggdDDD', 'D..gggd..D', '...ggdd...', '...g..d..d', '..gg.dd...'], step: ['...g.d..d.', '...ggdd...'] },
  unicornio: { art: ['w...........', '.w..........', '..whh.......', '..wwwhh.....', '.wkwwwhh....', '.wwwwwhh...h', 'wwwwwwwwwwhh', '....wwwwwwdh', '....wwwwwwdh', '....wd..wd..', '....w...w...', '....k...k...'], step: ['.....wdwd...', '.....w.w....', '.....k.k....'] },
  escorpion: { art: ['........lgg.', '.......g..gg', '.......d...g', '..........gg', 'gg...lllggg.', 'g.g.lggggggd', '.ggggggggggd', 'gkgkgggggdd.', 'gg.d.d.d.d..', '...d.d.d.d..'], step: ['gg..d.d.d.d.', '...d.d.d.d..'] },
  robot: { art: ['.....y.....', '.....d.....', '..lggggggd.', '..grrgrrgd.', '..grrgrrgd.', '..ggggggdd.', '...dddd....', 'lgggggggddd', 'g.ggyygdd.d', 'k.gggggdd.k', '..gg..dd...', '..gg..dd...'], step: ['..gg..dd...', '.gg....dd..'] },
  sirena: { art: ['...hhhh....', '..hssssh...', '..hksskh...', '..hssssh...', '..hhssh....', '.sshggss...', '...sss.....', '...lgg.....', '..lgggd....', '..gggggd...', '...ggggd.g.', '....ggggggd', '........dd.'], step: ['....gggggd.', '........dgd'] },
  pirana: { up: 3, art: ['......lg......', '...llllgggg..g', '..lggggggggdgg', '.lgkkgggggggdg', '.ggkkggggggdd.', 'wgwggggggggdgg', '.r.gggggggd..g', 'wgwrrrrrdd....', '..rrrrrd......'], alt: ['......lg......', '...llllgggg...', '..lggggggggd.g', '.lgkkggggggdgg', '.ggkkgggggggdg', 'wwwgggggggggd.', 'wrwrgggggggdgg', '..rrrrrrddd..g', '...rrrrd......'] },
  cocodrilo: { art: ['....ll...........', '....kgl.l.l.l....', 'lgggggggggggggl..', 'wgwgwgggggggggggd', '.w.w.ggggggggggdd', 'gggggggbbbbbggd..', '.....gg....gd....', '....gg....gd.....'], step: ['......gg..gd.....', '.....gg....gd....'] },
  arpia: { up: 4, art: ['g...hhhh...g', 'gg.hssssh.gg', 'ggghksskhggg', 'dggghsshgggd', '.dggssssggd.', '..d.sggs.d..', '....gggd....', '....yy.y....', '...y..y.....'], alt: ['....hhhh....', '...hssssh...', '...hksskh...', '.ggghsshggg.', 'gggdssssdggg', 'gd..sggs..dg', 'd...gggd...d', '....yy.y....', '...y..y.....'] },
  caballero: { art: ['..l.k.k....', '.....k.....', '..mmmmmM...', '.mmbbbbMM.w', '.m.bbbbBM.w', 'm..mmmMMMmw', 'k..bbbbB.yy', '...mmmMM..k', '...mm.MM...', '...mm.MM...', '..kkk.kkk..'], step: ['...mm.MM...', '..mm...MM..', '..kkk..kkk.'] },
  medusa: { up: 4, art: ['...llll....', '..lggggg...', '.lggggggd..', 'lggkggkggd.', 'lggkggkggd.', 'gggggggggd.', 'd.g.d.g.d..', 'g..g.g..g..', '.g.d..g.d..', 'g...g..g...'], step: ['.d.g.d.g...', 'g..g..g..g.', 'd.g..g.d...', '..g.g...g..'] },
  marciano: { art: ['y........y', '.d......d.', '..lgggggd.', '.lggggggdd', '.gkkggkkgd', '.gkkkkkkgd', '.ggkkkkggd', '..gggggdd.', '...gwwgd..', '....bb....', '..gbbbbg..', '.g.bbbB.g.', '...g..g...', '..gg..gg..'], step: ['...g..g...', '...gg.gg..'] },
}
const kin = (shape, key) => ({ ...SHAPES[shape], key: { k: 'eye', ...key } })
const MONSTERS = {
  baba: kin('baba', { l: 'leafLight', g: 'leaf', d: 'leafDark' }),
  lobo: kin('lobo', { l: 'fishLight', g: 'fish', d: 'fishDark', w: 'gemLight' }),
  manticora: kin('lobo', { l: 'red', g: 'orange', d: 'redDark', w: 'gemLight' }),
  duende: kin('duende', { l: 'leafLight', g: 'leaf', d: 'leafDark', w: 'gemLight', b: 'wood', B: 'woodDark' }),
  ninfa: kin('sirena', { h: 'leaf', s: 'iron', l: 'leafLight', g: 'leaf', d: 'leafDark' }),
  sirena: kin('sirena', { h: 'red', s: 'ironLight', l: 'gemLight', g: 'gem', d: 'gemDark' }),
  nereida: kin('sirena', { h: 'plum', s: 'waterLight', l: 'waterLight', g: 'water', d: 'waterDark' }),
  esqueleto: kin('esqueleto', { w: 'gemLight', d: 'pearlDark' }),
  zombi: kin('zombi', { h: 'woodDark', g: 'leafLight', d: 'leafDark', r: 'redDark', b: 'water', B: 'waterDark', p: 'coalLight', P: 'coal' }),
  necrofago: kin('zombi', { h: 'fishDark', g: 'fishLight', d: 'fishDark', r: 'red', b: 'plum', B: 'plumDark', p: 'plumDark', P: 'coal' }),
  fantasma: kin('fantasma', { w: 'gemLight', g: 'fishLight' }),
  bruja: kin('bruja', { h: 'plum', H: 'plumDark', y: 'spark', r: 'orange', g: 'leafLight', b: 'plum', B: 'plumDark', w: 'wood' }),
  hechicero: kin('bruja', { h: 'water', H: 'waterDark', y: 'spark', r: 'gemLight', g: 'ironLight', b: 'water', B: 'waterDark', w: 'gem' }),
  bebe: kin('diablillo', { h: 'sparkLight', g: 'jellyLight', d: 'jelly', D: 'jellyDark', w: 'gemLight' }),
  diablillo: kin('diablillo', { h: 'gemLight', g: 'orange', d: 'orangeDark', D: 'redDark', w: 'gemLight' }),
  demonio: kin('diablillo', { h: 'gemLight', g: 'red', d: 'redDark', D: 'plumDark', w: 'spark' }),
  unicornio: kin('unicornio', { w: 'gemLight', h: 'jelly', d: 'pearlDark' }),
  escorpion: kin('escorpion', { l: 'orange', g: 'red', d: 'redDark' }),
  robotito: kin('robot', { y: 'spark', l: 'gemLight', g: 'waterLight', d: 'water', r: 'gemDark' }),
  robot: kin('robot', { y: 'red', l: 'metal', g: 'rockLight', d: 'rockDark', r: 'red' }),
  medusa: kin('medusa', { l: 'jellyLight', g: 'jelly', d: 'jellyDark' }),
  pirana: kin('pirana', { l: 'waterLight', g: 'water', d: 'waterDark', r: 'red', w: 'gemLight', k: 'eye' }),
  cocodrilo: kin('cocodrilo', { l: 'leafLight', g: 'leaf', d: 'leafDark', b: 'sparkLight', w: 'gemLight' }),
  arpia: kin('arpia', { h: 'woodDark', s: 'ironLight', g: 'plum', d: 'plumDark', y: 'spark' }),
  dullahan: kin('caballero', { l: 'plumLight', k: 'plum', m: 'coalLight', M: 'coal', b: 'plum', B: 'plumDark', w: 'gemLight', y: 'spark' }),
  pantera: kin('lobo', { l: 'plum', g: 'plumDark', d: 'coalDark', w: 'spark' }),
  espectro: kin('fantasma', { w: 'plumLight', g: 'plum' }),
  cobra: kin('cocodrilo', { l: 'gemLight', g: 'gem', d: 'gemDark', b: 'plumLight', w: 'gemLight' }),
  yeti: kin('zombi', { h: 'gemLight', g: 'waterLight', d: 'water', r: 'eye', b: 'gemLight', B: 'metal', p: 'gemLight', P: 'metal' }),
  banshee: kin('sirena', { h: 'gemLight', s: 'waterLight', l: 'gemLight', g: 'metal', d: 'metalDark' }),
  escarabajo: kin('escorpion', { l: 'gemLight', g: 'waterLight', d: 'water' }),
  momia: kin('zombi', { h: 'sparkLight', g: 'sparkLight', d: 'trout', r: 'red', b: 'gemLight', B: 'trout', p: 'sparkLight', P: 'trout' }),
  genio: kin('bruja', { h: 'spark', H: 'goldDark', y: 'red', r: 'coal', g: 'waterLight', b: 'spark', B: 'goldDark', w: 'goldDark' }),
  alacran: kin('escorpion', { l: 'sparkLight', g: 'spark', d: 'goldDark' }),
  salamandra: kin('cocodrilo', { l: 'spark', g: 'orange', d: 'red', b: 'sparkLight', w: 'gemLight' }),
  magma: kin('baba', { l: 'spark', g: 'red', d: 'redDark' }),
  cuervo: kin('arpia', { h: 'red', s: 'coalLight', g: 'coal', d: 'coalDark', y: 'orange' }),
  androide: kin('robot', { y: 'gem', l: 'gemLight', g: 'plumLight', d: 'plumDark', r: 'gem' }),
  paradoja: kin('medusa', { l: 'gemLight', g: 'coalLight', d: 'coalDark' }),
  marciano: kin('marciano', { y: 'red', l: 'leafLight', g: 'leaf', d: 'leafDark', w: 'redDark', b: 'plum', B: 'plumDark' }),
  gris: kin('marciano', { y: 'spark', l: 'gemLight', g: 'metal', d: 'metalDark', w: 'coal', b: 'water', B: 'waterDark' }),
  babosa: kin('baba', { l: 'gemLight', g: 'plumLight', d: 'plum' }),
  doble: kin('caballero', { l: 'gem', k: 'gemDark', m: 'spark', M: 'goldDark', b: 'gem', B: 'gemDark', w: 'gemLight', y: 'red' }),
}
const monster = name => (g, t) => {
  const m = MONSTERS[name], second = Math.floor(t / 3) % 2
  const rows = !second ? m.art : m.alt ?? [...m.art.slice(0, m.art.length - m.step.length), ...m.step]
  art(g, 47 - rows[0].length, CH - rows.length - (m.up ?? 0) - (m.up && second ? 1 : 0), rows, m.key)
}

const disc = (g, cx, cy, rx, ry, [light, mid, dark], keep = () => true) => {
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry
    if (u * u + v * v < 1 && keep(x, y)) dot(g, x, y, (u + .5) ** 2 + (v + .55) ** 2 < .16 ? light : (u - .35) * .8 + (v - .1) * .7 > .42 ? dark : mid)
  }
}
/** Los grandes y los dragones: ocupan de la columna 26 a la 47. Los colores vienen aparte para repetir la forma. */
const eyes = (g, y, xs, c = C.eye) => { for (const x of xs) { rect(g, x, y, 2, 3, c); dot(g, x, y, C.gemLight) } }
const BIG = {
  golem: (l, m, d, glow, glowDark) => (g, t) => {
    const b = Math.floor(t / 4) % 2
    for (const x of [31, 39]) { rect(g, x, 34, 5, 6, m); rect(g, x + 4, 34, 1, 6, d) }
    rect(g, 29, 20 + b, 17, 15 - b, m); rect(g, 43, 20 + b, 3, 15 - b, d); rect(g, 29, 20 + b, 14, 1, l)
    rect(g, 33, 12 + b, 9, 8, m); rect(g, 40, 12 + b, 2, 8, d); rect(g, 33, 12 + b, 7, 1, l)
    for (const x of [34, 37]) rect(g, x, 15 + b, 2, 2, glow)
    rect(g, 34, 25 + b, 4, 4, glowDark); rect(g, 35, 26 + b, 2, 2, C.gemLight)
    rect(g, 26, 21 + b, 4, 12, m); rect(g, 26, 21 + b, 4, 1, l); rect(g, 26, 31 + b, 4, 3, d)
    rect(g, 45, 22 + b, 3, 11, d)
    for (const [x, y] of [[40, 23], [41, 24], [40, 30], [32, 31], [33, 32], [39, 27]]) dot(g, x, y + b, d)
  },
  kraken: (l, m, d) => (g, t) => {
    for (const [i, x] of [27, 31, 35, 39, 43].entries()) for (let y = 27; y < 40; y++) {
      const w = Math.round(Math.sin((y + t * 1.3 + i * 2) / 2.6) * 1.2)
      rect(g, x + w, y, 3, 1, i % 2 ? d : m)
      if (y % 3 === 0 && i % 2 === 0) dot(g, x + w, y, l)
    }
    disc(g, 37, 20, 9.5, 11.5, [l, m, d])
    for (const x of [31, 37]) { rect(g, x, 20, 3, 4, C.gemLight); rect(g, x, 21, 2, 3, C.eye) }
    rect(g, 31, 18, 2, 1, d); rect(g, 38, 18, 2, 1, d); rect(g, 33, 27, 4, 1, d)
  },
  // de pie, con garrote; `one`, un solo ojo
  ogro: (l, m, d, cloth, clothDark, one = false) => (g, t) => {
    const b = Math.floor(t / 4) % 2
    for (const x of [31, 38]) { rect(g, x, 34, 5, 6, m); rect(g, x + 4, 34, 1, 6, d); rect(g, x - 1, 38, 1, 2, m) }
    disc(g, 37, 27 + b, 8.5, 9, [l, m, d], (x, y) => y < 36)
    rect(g, 29, 31 + b, 16, 4, cloth); rect(g, 41, 31 + b, 4, 4, clothDark)
    rect(g, 32, 12 + b, 10, 9, m); rect(g, 40, 12 + b, 2, 9, d); rect(g, 32, 12 + b, 8, 1, l)
    rect(g, 42, 15 + b, 2, 2, d)
    if (one) { rect(g, 33, 14 + b, 4, 4, C.gemLight); rect(g, 33, 15 + b, 2, 2, C.eye) } else for (const x of [33, 37]) rect(g, x, 15 + b, 2, 2, C.eye)
    rect(g, 33, 19 + b, 5, 1, d); dot(g, 33, 18 + b, C.gemLight); dot(g, 37, 18 + b, C.gemLight)
    rect(g, 27, 22 + b, 4, 8, m); rect(g, 27, 28 + b, 4, 2, d)
    rect(g, 27, 14 + b, 2, 9, C.wood); rect(g, 26, 9 + b, 4, 7, C.wood); rect(g, 29, 9 + b, 1, 7, C.woodDark)
  },
  // de ocho patas
  arana: (l, m, d, eye) => (g, t) => {
    const b = Math.floor(t / 3) % 2
    for (const [i, x] of [28, 32, 41, 45].entries()) {
      const out = i < 2 ? -1 : 1, up = (i + b) % 2
      rect(g, x, 25 - up, 2, 9, d); rect(g, x + out, 33 - up, 2, 7 + up, d); rect(g, Math.min(x, 37), 25 - up, Math.abs(37 - x), 1, d)
    }
    disc(g, 40, 25 + b, 7.5, 8, [l, m, d]); disc(g, 32, 29 + b, 5.5, 5, [l, m, d])
    for (const [x, y] of [[28, 27], [31, 27], [29, 30], [32, 30]]) rect(g, x, y + b, 2, 2, eye)
    rect(g, 28, 33 + b, 1, 2, C.gemLight); rect(g, 31, 33 + b, 1, 2, C.gemLight)
  },
  // en cuatro patas, con colmillos si hay `tusk`
  bestia: (l, m, d, tusk, mane) => (g, t) => {
    const b = Math.floor(t / 4) % 2
    for (const [i, x] of [33, 37, 41, 44].entries()) { const up = (i + b) % 2; rect(g, x, 32, 3, 8 - up, i % 2 ? d : m) }
    disc(g, 40, 27 + b, 8, 7.5, [l, m, d])
    if (mane) disc(g, 33, 23 + b, 7, 8, [mane, mane, d])
    disc(g, 32, 24 + b, 5.5, 6, [l, m, d])
    rect(g, 34, 16 + b, 2, 3, d); rect(g, 30, 17 + b, 2, 2, m)
    rect(g, 28, 22 + b, 2, 2, C.eye); rect(g, 32, 22 + b, 2, 2, C.eye)
    if (tusk) { rect(g, 27, 27 + b, 3, 9, m); rect(g, 29, 27 + b, 1, 9, d); rect(g, 25, 30 + b, 1, 4, C.gemLight); rect(g, 26, 33 + b, 2, 1, C.gemLight); rect(g, 31, 30 + b, 1, 4, C.gemLight) }
    else { rect(g, 26, 26 + b, 6, 3, m); rect(g, 26, 26 + b, 1, 1, C.eye); rect(g, 27, 29 + b, 1, 1, C.gemLight); rect(g, 30, 29 + b, 1, 1, C.gemLight) }
  },
  // tres cuellos de serpiente que salen del suelo
  hidra: (l, m, d) => (g, t) => {
    disc(g, 38, 38, 10, 6, [l, m, d], (x, y) => y < 40)
    for (const [i, [x, top]] of [[43, 18], [30, 21], [36, 13]].entries()) {
      for (let y = top; y < 36; y++) { const w = Math.round(Math.sin((y + t * 1.2 + i * 3) / 3) * 1.3); rect(g, x + w, y, 4, 1, m); dot(g, x + w + 3, y, d); if (y % 3 === 0) dot(g, x + w, y, l) }
      const w = Math.round(Math.sin((top + t * 1.2 + i * 3) / 3) * 1.3)
      rect(g, x - 3 + w, top - 3, 7, 5, m); rect(g, x - 3 + w, top - 3, 6, 1, l); rect(g, x - 3 + w, top + 1, 5, 1, d)
      rect(g, x - 1 + w, top - 2, 2, 2, C.eye); dot(g, x - 1 + w, top - 2, C.gemLight); dot(g, x - 3 + w, top + 2, C.gemLight)
    }
  },
  // el dragón: `size` 0 chico, 1 con cuernos, 2 además con púas y alas grandes
  dragon: (l, m, d, belly, size) => (g, t) => {
    const b = Math.floor(t / 4) % 2, flap = [0, 1, 2, 1][Math.floor(t / 2) % 4]
    // ala de atrás, cola, cuerpo, patas, cuello y cabeza
    const span = [7, 9, 11][size]
    for (let i = 0; i < span; i++) { const h = Math.round((span - i) * .9) + 2, y = 22 - i - flap + b; rect(g, Math.min(47, 37 + i), y, 1, h, i % 3 === 0 ? d : belly) }
    rect(g, 44, 34, 4, 3, m); rect(g, 46, 31, 2, 4, m); dot(g, 47, 30, d)
    disc(g, 39, 29 + b, 7.5, 7.5, [l, m, d])
    for (let y = 26; y < 35; y++) rect(g, 33, y + b, 3, 1, y % 2 ? belly : l)
    for (const x of [34, 41]) { rect(g, x, 34, 4, 6, m); rect(g, x + 3, 34, 1, 6, d); rect(g, x - 1, 38, 1, 2, C.gemLight) }
    rect(g, 32, 18 + b, 5, 10, m); rect(g, 36, 18 + b, 1, 9, d)
    rect(g, 28, 13 + b, 9, 7, m); rect(g, 28, 13 + b, 8, 1, l); rect(g, 26, 16 + b, 3, 4, m); rect(g, 26, 16 + b, 3, 1, l); dot(g, 26, 17 + b, C.eye)
    rect(g, 26, 19 + b, 9, 1, d); for (const x of [27, 30]) dot(g, x, 20 + b, C.gemLight)
    rect(g, 31, 15 + b, 2, 2, C.eye); dot(g, 31, 15 + b, C.gemLight)
    if (size > 0) { rect(g, 35, 10 + b, 2, 3, C.gemLight); rect(g, 37, 8 + b, 1, 3, C.gemLight) } else rect(g, 35, 11 + b, 2, 2, d)
    if (size > 1) { rect(g, 31, 10 + b, 2, 3, C.gemLight); for (const [x, y] of [[37, 16], [37, 20], [40, 21], [43, 22]]) rect(g, x, y + b, 2, 2, C.spark) }
  },
}
const O = (shape, names, ...more) => BIG[shape](...names.map((n, i) => `${C[n] ?? n}~${i}`), ...more)
const BEASTS = {
  arana: O('arana', ['webLight', 'web', 'webDark', 'red']), arana2: O('arana', ['redLight', 'red', 'redDark', 'gemLight']),
  ogro: O('ogro', ['leafLight', 'leaf', 'leafDark', 'wood', 'woodDark']), ogro2: O('ogro', ['sparkLight', 'trout', 'troutDark', 'red', 'redDark']),
  ogro3: O('ogro', ['ironLight', 'iron', 'ironDark', 'leaf', 'leafDark']), ogro4: O('ogro', ['waterLight', 'water', 'waterDark', 'wood', 'woodDark'], true),
  ogro5: O('ogro', ['sparkLight', 'spark', 'goldDark', 'gemLight', 'pearlDark']), caballero: O('golem', ['coalLight', 'coal', 'coalDark', 'red', 'redDark']),
  golem: O('golem', ['rockLight', 'rock', 'rockDark', 'gem', 'gemDark']), golem2: O('golem', ['leafLight', 'wood', 'woodDark', 'spark', 'leafDark']),
  golem3: O('golem', ['leafLight', 'leaf', 'leafDark', 'red', 'coalDark']),
  bestia: O('bestia', ['fishLight', 'fish', 'fishDark'], false, null), bestia2: O('bestia', ['sparkLight', 'spark', 'goldDark'], false, C.red),
  mamut: O('bestia', ['sparkLight', 'trout', 'troutDark'], true, null), mamut2: O('bestia', ['leafLight', 'leaf', 'leafDark'], false, null),
  hidra: O('hidra', ['gemLight', 'gem', 'gemDark']), hidra2: O('hidra', ['waterLight', 'water', 'waterDark']), hidra3: O('hidra', ['redLight', 'red', 'redDark']),
  kraken: O('kraken', ['octoLight', 'octo', 'octoDark']), kraken2: O('kraken', ['leafLight', 'gemDark', 'leafDark']),
  quimera2: O('bestia', ['gemLight', 'spark', 'orangeDark'], false, C.gem), golem4: O('golem', ['gemLight', 'gem', 'gemDark', 'plum', 'plumDark']),
  mamut3: O('bestia', ['gemLight', 'waterLight', 'water'], true, null), arana3: O('arana', ['gemLight', 'waterLight', 'water', 'plum']),
  golem5: O('golem', ['sparkLight', 'spark', 'goldDark', 'water', 'waterDark']), hidra4: O('hidra', ['sparkLight', 'trout', 'troutDark']),
  ogro6: O('ogro', ['spark', 'red', 'redDark', 'coal', 'coalDark']), bestia3: O('bestia', ['orange', 'coal', 'coalDark'], false, C.red),
  santevil: O('ogro', ['leafLight', 'leaf', 'leafDark', 'red', 'redDark']),
  cefalopodo: O('kraken', ['gemLight', 'sky', 'skyDark']), coloso: O('golem', ['jellyLight', 'plum', 'plumDark', 'leafLight', 'leaf']), araneon: O('arana', ['sparkLight', 'orange', 'orangeDark', 'plum']),
  kraken3: O('kraken', ['plumLight', 'plumDark', 'coalDark']), ogro7: O('ogro', ['gemLight', 'metal', 'metalDark', 'plum', 'plumDark'], true),
}
const DRAGONS = [
  O('dragon', ['leafLight', 'leaf', 'leafDark', 'sparkLight'], 0), O('dragon', ['waterLight', 'water', 'waterDark', 'gemLight'], 0), O('dragon', ['redLight', 'red', 'redDark', 'sparkLight'], 0),
  O('dragon', ['plumLight', 'plum', 'plumDark', 'jellyLight'], 1), O('dragon', ['sparkLight', 'spark', 'goldDark', 'redLight'], 1), O('dragon', ['gemLight', 'gem', 'gemDark', 'plumLight'], 1),
  O('dragon', ['fishLight', 'fishDark', 'coal', 'gem'], 2), O('dragon', ['redLight', 'orange', 'orangeDark', 'gemLight'], 2), O('dragon', ['gemLight', 'jelly', 'jellyDark', 'jellyLight'], 2),
  O('dragon', ['metal', 'coal', 'coalDark', 'red'], 2),
  O('dragon', ['plumLight', 'plumDark', 'coalDark', 'gem'], 2), O('dragon', ['rockLight', 'rock', 'rockDark', 'gem'], 2), O('dragon', ['gemLight', 'fishLight', 'fish', 'gemLight'], 2),
  O('dragon', ['spark', 'red', 'redDark', 'orange'], 2), O('dragon', ['gemLight', 'spark', 'goldDark', 'gem'], 2),
]
function sword(g, hx, hy, deg) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy, vy = ux
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const dx = x + .5 - hx, dy = y + .5 - hy, u = dx * ux + dy * uy, v = dx * vx + dy * vy
    if (u > 1 && u < 2.4 && Math.abs(v) < 2.6) dot(g, x, y, C.spark)
    else if (u >= 2.4 && u < 13 && Math.abs(v) < Math.min(1.3, (13.6 - u) * .8)) dot(g, x, y, v > .1 ? C.metal : v > -.6 ? C.gemLight : C.metalDark)
    else if (u > -2.5 && u <= 1 && Math.abs(v) < 1) dot(g, x, y, C.woodDark)
  }
}
const SLASH = [1, 2, 3, 6, 7, 8, 9, 10] // de los cuadros del golpe, sin las pausas largas
/** La estela del filo, un cuadro apenas. */
const trail = g => { for (let i = 0; i < 26; i++) { const a = (8 + i * 3) * Math.PI / 180; for (const k of [12, 13]) dot(g, Math.round(29 + k * Math.cos(a)), Math.round(27 - k * Math.sin(a)), i > 16 ? C.sparkLight : C.gemLight) } }
const burst = (g, x, y) => { rect(g, x, y, 3, 3, C.sparkLight); for (const [i, j] of [[-2, -2], [4, -2], [-2, 4], [4, 4], [1, -3], [1, 5]]) dot(g, x + i, y + j, C.spark) }
const PUFF = [[-5, -2], [0, -5], [5, -1], [-2, 3], [4, 4]]
const puff = (g, x, y, t) => PUFF.forEach(([i, j], n) => { const k = .5 + t * .35, w = 4 - t; if (w > 0) rect(g, Math.round(x + i * k), Math.round(y + j * k), w, w, n % 2 ? C.rockLight : C.gemLight) })
/** El rival corrido `dx`, `dy`; en blanco cuando recibe el golpe. */
function foe(g, draw, t, { dx = 0, dy = 0, flash = false } = {}) {
  const own = blank(); draw(own, t)
  own.forEach((row, y) => row.forEach((c, x) => c && y + dy < CH && dot(g, x + dx, y + dy, flash ? C.gemLight : c)))
}
/** Clawd en guardia, `back` columnas más atrás: con espada, o cubierto con el escudo. */
function hero(g, back, { deg = 60, hx = 29, hy = 27, lean = 0, top = 24, shut = false, shield = false, bare = false }) {
  const own = blank(), at = body(own, { lean, top, shut })
  if (bare) rect(own, 24 + lean, top + 6, 4, 4, C.skin)
  else if (!shield) { sword(own, hx, hy, deg); arm(own, { lean, top }, hx, hy) }
  else {
    rect(own, 24 + lean, 28, 4, 4, C.skin)
    art(own, 27 + lean, 23, ['.wwww..', 'wmmmmM.', 'wmyymMM', 'wmyyyMM', 'wmyyyMM', 'wmmymMM', 'wmmmmMM', 'wmmmmM.', '.mmmMM.', '..mMM..'], { w: 'gemLight', m: 'metal', M: 'metalDark', y: 'spark' })
  }
  own.forEach((row, y) => row.forEach((c, x) => c && dot(g, x - back, y, c)))
  return [at[0] - 2 * back, at[1]]
}
const swingPose = k => { const [deg, hx, hy, lean, top, shut] = SWING[k]; return { deg, hx, hy, lean, top, shut } }
function hunt(name) {
  const draw = monster(name), out = [], mid = [40, 34 - (MONSTERS[name].up ?? 0)]

  // gira mientras el monstruo entra a los saltos
  for (const [i, n] of [2, 3, 4, 5, 6].entries()) { const f = official('Turning', n), g = blank(); foe(g, draw, i, { dx: [15, 11, 7, 3, 0][i], dy: -[0, 3, 0, 3, 0][i] }); f.g.forEach((row, y) => row.forEach((c, x) => c && dot(g, x, y, c))); out.push({ ...f, g }) }
  const slash = last => SLASH.forEach((k, i) => {
    const g = blank(), hit = i - 4
    if (last && hit > 1) puff(g, ...mid, hit - 2)
    else foe(g, draw, i, { dx: hit >= 0 && hit < 3 ? 2 - (hit === 2 ? 1 : 0) : 0, flash: hit === 0 || (last && hit === 1) })
    const head = hero(g, 0, swingPose(k))
    if (hit === 0) { trail(g); burst(g, mid[0] - 2, mid[1] - 2) }
    out.push({ g, head })
  })
  // el monstruo contesta
  for (let i = 0; i < 6; i++) {
    const g = blank(), bump = i === 2 || i === 3
    foe(g, draw, i, { dx: [1, -3, -6, -5, -2, 0][i], dy: -[0, 3, 1, 0, 2, 0][i] })
    const head = hero(g, bump ? 2 : i === 4 ? 1 : 0, { lean: bump ? -1 : 0, shut: bump })
    if (i === 2) burst(g, 27, 29)
    out.push({ g, head })
  }
  slash(true)
  for (let t = 2; t < 5; t++) { const g = blank(); puff(g, ...mid, t); out.push({ g, head: hero(g, 0, { deg: 60 }) }) }
  return out
}
const BACK = 6 // contra un jefe, Clawd pelea más atrás para que entre entero
function round(draw, kind) {
  const out = []
  // dónde queda la cabeza del rival, para ponerle el sombrero de cada amigo: la misma cuenta que en `rival`
  const headOf = (t, { dx = 0, dy = 0 }) => [80 + 2 * dx, 24 + Math.floor(t / 4) % 2 + dy]
  const add = (t, boss, pose, back = BACK, after) => { const g = blank(); if (boss) foe(g, draw, t, boss); const head = hero(g, back, pose); after?.(g); out.push({ g, head, foe: boss && headOf(t, boss) }) }
  const guard = kind === 'Guard'
  for (let i = 0; i < 3; i++) add(i, { dx: [14, 6, 0][i] }, { shield: guard }, 2 * i + 2)
  if (!guard) SLASH.forEach((k, i) => {
    const hit = i - 4
    add(i + 3, { dx: hit === 0 ? 2 : hit === 1 ? -1 : hit === 2 ? 1 : 0, flash: hit === 0 }, swingPose(k), BACK, g => { if (hit === 0) { const own = blank(); trail(own); own.forEach((row, y) => row.forEach((c, x) => c && dot(g, x - BACK, y, c))); burst(g, 32, 26) } })
  })
  if (kind === 'Win') {
    // se tambalea, titila y se hunde entre nubes de polvo
    for (let i = 0; i < 14; i++) add(i, i < 12 ? { dx: i % 2 ? 1 : -1, dy: Math.max(0, i - 2) * 3, flash: i % 3 === 0 } : null, { deg: i < 6 ? 60 : 95, hy: i < 6 ? 27 : 24, hx: i < 6 ? 29 : 28 }, BACK, g => { if (i > 1) { puff(g, 31, 36, i % 4); puff(g, 42, 35, (i + 2) % 4) } })
    return out
  }
  // el jefe carga; con el escudo, Clawd apenas se corre
  for (let i = 0; i < 9; i++) {
    const bump = i >= 3 && i <= 5
    add(i, { dx: [1, 2, 0, -5, -5, -4, -2, -1, 0][i], dy: -[0, 1, 3, 0, 0, 0, 0, 0, 0][i] }, guard ? { shield: true, lean: bump ? -1 : 0, shut: i === 3 } : { deg: bump ? 80 : 60, lean: bump ? -1 : 0, shut: bump }, BACK + (bump ? (guard ? 1 : 4) : i === 6 && !guard ? 2 : 0), g => { if (i === 3) burst(g, 22, guard ? 26 : 28) })
  }
  return out
}

/** El Clawd de un amigo: el mismo cuerpo, mirando para el otro lado y con otro color. */
const rival = (g, t) => {
  const own = blank(), paint = { [C.skin]: C.water, [C.shade]: C.waterDark }
  hero(own, 0, { deg: 95, hx: 28, hy: 24, top: 24 + Math.floor(t / 4) % 2 })
  own.forEach((row, y) => row.forEach((c, x) => c && dot(g, 59 - x, y, paint[c] ?? c)))
}

/** El duelo perdido: el rival da dos espadazos, y con el segundo a Clawd se le vuela la espada. */
function beaten() {
  const out = [], paint = { [C.skin]: C.water, [C.shade]: C.waterDark }
  const add = (theirs, mine, { dx = 0, back = 0, flash = false, hit = false, flying = null } = {}) => {
    const g = blank(), own = blank(), foe = blank()
    const head = hero(own, BACK + back, mine), at = hero(foe, 0, theirs)
    own.forEach((row, y) => row.forEach((c, x) => c && dot(g, x, y, flash ? C.gemLight : c)))
    if (hit) trail(foe)
    foe.forEach((row, y) => row.forEach((c, x) => c && dot(g, 59 - x + dx, y, paint[c] ?? c)))
    if (hit) burst(g, 19, 27)
    if (flying) sword(g, ...flying)
    out.push({ g, head, foe: [120 - at[0] + 2 * dx, at[1]] })
  }
  const ready = { deg: 95, hx: 28, hy: 24 }
  for (const dx of [14, 6, 0]) add(ready, {}, { dx })
  // el primero lo corre; con el segundo cierra los ojos y suelta la espada, que sale girando
  SLASH.forEach((k, i) => {
    const after = i - 4
    add(swingPose(k), { deg: after >= 0 && after < 3 ? 85 : 60, lean: after >= 0 && after < 2 ? -1 : 0, shut: after >= 0 && after < 2 }, { back: [4, 4, 2, 1][after] ?? 0, flash: after === 0, hit: after === 0 })
  })
  const spin = [[17, 18, 120], [14, 11, 200], [11, 8, 280], [8, 10, 0], [5, 17, 80], [3, 27, 160]]
  SLASH.forEach((k, i) => {
    const after = i - 4
    add(swingPose(k), after < 0 ? {} : { bare: true, lean: -1, shut: true }, { back: [5, 5, 5, 5][after] ?? 0, flash: after === 0 || after === 2, hit: after === 0, flying: spin[after] })
  })
  for (let i = 0; i < 6; i++) add({ ...ready, top: 24 - (i % 4 === 1 ? 2 : 0), hy: 24 - (i % 4 === 1 ? 2 : 0) }, { bare: true, lean: i % 2 ? 0 : -1, shut: true }, { back: 5, flying: spin[i + 4] })
  return out
}

// --- cazar en pareja: uno a cada lado del monstruo. Cada capa va aparte y el mod las junta (`duet` en register.tsx) ---
const DUO_IDLE = 24 // cuadros del monstruo suelto; después vienen los cinco de su polvo
/** Los tiempos de la escena, ganen o pierdan. `foe` es [dx, dy, 0 | 1 si recibe el golpe | 2 y más: el polvo]. */
function duo(lose) {
  const me = [], mate = [], foe = []
  const rest = t => { const down = Math.floor(t / 4) % 2; return { top: 24 + down, hy: 27 + down } }
  const add = (f, mine, theirs) => {
    const t = foe.length, layer = ({ back = 0, trail: cut, burst: at, turn, ...pose } = {}, wait) => {
      const own = blank(), plain = !Object.keys(pose).length
      const f = turn ? official('Turning', turn) : { g: own, head: hero(own, back, plain ? rest(t + wait) : pose) }
      if (cut) { const line = blank(); trail(line); line.forEach((row, y) => row.forEach((c, x) => { if (c && !f.g[y][x]) f.g[y][x] = c })) }
      if (at) burst(f.g, ...at)
      return f
    }
    foe.push(f); me.push(layer(mine, 2)); mate.push(layer({ back: t < 7 ? 34 - 5 * t : 0, ...theirs }, 0))
  }
  for (let i = 0; i < 5; i++) add([[15, 11, 7, 3, 0][i], -[0, 3, 0, 3, 0][i], 0], { turn: i + 2 })
  // `to`: 1 si va contra uno, -1 si va contra la pareja, que está espejada
  const attack = to => { for (let i = 0; i < 6; i++) {
    const bump = i === 2 || i === 3, hurt = { back: bump ? 2 : i === 4 ? 1 : 0, ...(bump && { lean: -1, shut: true }), ...(i === 2 && { burst: [27, 29] }) }
    add([[1, -3, -6, -5, -2, 0][i] * to, -[0, 3, 1, 0, 2, 0][i], 0], to === 1 ? hurt : {}, to === 1 ? {} : hurt)
  } }
  attack(1)
  SLASH.forEach((k, i) => { const hit = i - 4; add([hit >= 0 && hit < 3 ? (hit === 2 ? -1 : -2) : 0, 0, hit === 0 ? 1 : 0], {}, { ...swingPose(k), ...(hit === 0 && { trail: true, burst: [38, 28] }) }) })
  if (lose) { attack(1); attack(-1); return { me, mate, foe } }
  SLASH.forEach((k, i) => { const hit = i - 4, both = { ...swingPose(k), trail: hit === 0 }; add([0, 0, hit > 1 ? hit : hit >= 0 ? 1 : 0], { ...both, ...(hit === 0 && { burst: [38, 28] }) }, both) })
  for (let t = 2; t < 5; t++) add([0, 0, 2 + t], {})
  return { me, mate, foe }
}
/** El monstruo solo, corrido 16 a la izquierda para que entre su polvo. */
function alone(name) {
  const draw = monster(name), at = [24, 34 - (MONSTERS[name].up ?? 0)]
  return Array.from({ length: DUO_IDLE + 5 }, (_, i) => { const g = blank(); if (i < DUO_IDLE) foe(g, draw, i, { dx: -16 }); else puff(g, ...at, i - DUO_IDLE); return { g } })
}
const DUO = { win: duo(false), lose: duo(true) }

/** Mareado después de perder: se bambolea con los ojos en cruz y dos signos de pregunta arriba. */
function lost() {
  const mark = (g, x, y, c) => art(g, x, y, ['.www.', 'ww.ww', '...ww', '..ww.', '.....', '..ww.'], { w: c })
  return Array.from({ length: 24 }, (_, i) => {
    const g = blank(), a = i / 24 * 2 * Math.PI, lean = Math.round(1.6 * Math.sin(a)), top = 24 + (i % 12 > 5 ? 1 : 0)
    const head = body(g, { lean, top })
    for (const x of [17, 25]) {
      rect(g, x + 1 + lean, top + 2, 2, 2, C.skin)
      for (const [j, k] of [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]]) dot(g, x + lean + j, top + 2 + k, C.eye)
    }
    for (const [n, c] of [[0, 'spark'], [1, 'sparkLight']]) mark(g, 13 + 9 * n + lean, Math.round(7 + 1.6 * Math.sin(2 * a + n * Math.PI)), c)
    return { g, head }
  })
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

const COMMON = new Set(['tronco', 'pez', 'manzana'])
const GROUND = {
  rocks: (g, i) => { if (i < 6) art(g, RX, 36, RUBBLE, ROCK_KEY); else if (i < 9) art(g, RX, 38, ['..o....x....', '..x...ox..o.'], ROCK_KEY) },
  stump: (g, i) => { if (i < 6) stump(g); else if (i < 9) rect(g, 38, 34 + (i - 5) * 2, 4, 6 - (i - 5) * 2, C.wood) },
  pond: (g, i) => { if (i < 9) pond(g, i, i < 6 ? 17 : 17 - (i - 5) * 4); if (i < 3) drops(g, 38, i + 1) },
}
// --- juntar fruta: Clawd salta, sacude el árbol y caen manzanas; y plantar: abre la tierra y riega ---
const APPLES = [[33, 20], [38, 16], [43, 21], [36, 25], [45, 17]]
const fruit = (g, x, y) => { rect(g, x, y, 2, 2, C.red); dot(g, x, y, C.redLight) }
function picking() {
  const start = tree(0); APPLES.forEach(([x, y]) => fruit(start, x, y))
  const out = intro(start, [0, 9, 20, 31, 31])
  for (let n = 0; n < 3; n++) for (const [i, [top, lean]] of [[25, 0], [22, 0], [19, 1], [18, 1], [21, 1], [25, 0]].entries()) {
    const g = blank(), own = tree(0), shake = i === 3 ? 1 : i === 4 ? -1 : 0
    paste(g, own, shake)
    APPLES.forEach(([x, y], k) => {
      const mine = k <= n * 2 && k >= n * 2 - 1, fell = k < n * 2 - 1
      if (fell) return fruit(g, 30 + k * 4, 38)
      const f = mine && i >= 3 ? (i - 2) * 6 : 0
      fruit(g, x + shake, Math.min(38, y + f))
    })
    const up = 25 - top
    const head = body(g, { lean, top: Math.min(24, top), shut: i === 3 })
    if (up > 2) { rect(g, 12, 35, 16, 5, null); for (const x of [13, 17, 21, 25]) rect(g, x, 35 - Math.round(up / 2), 2, 4, x === 13 ? C.shade : C.skin); for (let x = 28; x < 48; x++) for (let y = 35; y < 40; y++) if (own[y][x]) dot(g, x, y, own[y][x]) }
    rect(g, 25 + lean, Math.min(24, top) - (i >= 2 && i <= 3 ? 3 : -4), 4, 4, C.skin)
    out.push({ g, head })
  }
  return out
}
function planting() {
  const soil = (g, holes, grown) => {
    rect(g, 29, 38, 18, 2, C.woodDark); rect(g, 29, 38, 18, 1, C.wood)
    for (const [i, x] of [32, 38, 44].entries()) {
      if (i < holes) rect(g, x, 38, 2, 1, C.eye)
      const h = Math.min(6, Math.max(0, grown - i))
      if (h) { rect(g, x, 38 - h, 1, h, C.leafDark); if (h > 1) { dot(g, x - 1, 38 - h, C.leafLight); dot(g, x + 1, 38 - h + 1, C.leaf) } if (h > 4) { rect(g, x - 1, 32, 3, 2, C.spark) } }
    }
  }
  const out = intro(blank(), [0, 0, 0, 0, 0]).map(f => { soil(f.g, 0, 0); return f })
  for (let n = 0; n < 2; n++) for (const k of [2, 3, 6, 7, 8]) {
    const [deg, hx, hy, lean, top, shut] = SWING[k], g = blank()
    soil(g, n + (k > 6 ? 2 : n ? 1 : 0), 0)
    const head = body(g, { lean, top, shut }); pickaxe(g, hx, hy, deg); arm(g, { lean, top }, hx, hy)
    out.push({ g, head })
  }
  for (let i = 0; i < 12; i++) {
    const g = blank(); soil(g, 3, i * .8 - 1 | 0)
    const head = body(g, { lean: 0, top: 24 + (i >> 1) % 2 })
    rect(g, 26, 28, 4, 3, C.skin); rect(g, 30, 25, 6, 5, C.water); rect(g, 30, 25, 6, 1, C.waterLight); rect(g, 36, 26, 2, 1, C.waterDark); rect(g, 38, 25, 1, 3, C.waterDark)
    for (let k = 0; k < 5; k++) { const y = 28 + (i * 2 + k * 3) % 10; dot(g, 39 + k % 3 * 2, y, C.waterLight) }
    out.push({ g, head })
  }
  return out
}

const CLIPS = {
  Mining: { fps: 12, frames: mining() },
  Chopping: { fps: 12, frames: chopping() },
  Fishing: { fps: 12, frames: fishing() },
  Picking: { fps: 12, frames: picking() },
  Planting: { fps: 12, frames: planting() },
}
for (const name of Object.keys(MONSTERS)) CLIPS[`Hunt_${name}`] = { fps: 12, frames: hunt(name), blocks: true }
for (const [name, draw] of Object.entries(BEASTS)) CLIPS[`Win_${name}`] = { fps: 12, frames: round(draw, 'Win'), blocks: true }
DRAGONS.forEach((draw, i) => { for (const kind of ['Fight', 'Guard', 'Win']) CLIPS[`${kind}_dragon${i + 1}`] = { fps: 12, frames: round(draw, kind), blocks: true } })
// el de Navidad: 21, para que los de las áreas que falten sigan la cuenta
for (const kind of ['Fight', 'Guard', 'Win']) CLIPS[`${kind}_dragon21`] = { fps: 12, frames: round(O('dragon', ['gemLight', 'red', 'redDark', 'gemLight'], 1), kind), blocks: true }
// los del vacío: 22 a 26
const DEEPS = [['plumLight', 'plumDark', 'coalDark', 'gemLight'], ['water', 'waterDark', 'coalDark', 'gem'], ['jellyLight', 'jellyDark', 'coalDark', 'red'], ['gemLight', 'plum', 'plumDark', 'sparkLight'], ['spark', 'coal', 'coalDark', 'orange']]
DEEPS.forEach((look, i) => { for (const kind of ['Fight', 'Guard', 'Win']) CLIPS[`${kind}_dragon${22 + i}`] = { fps: 12, frames: round(O('dragon', look, 2), kind), blocks: true } })
// el mecha de la revancha
for (const kind of ['Fight', 'Guard', 'Win']) CLIPS[`${kind}_dragon27`] = { fps: 12, frames: round(O('golem', ['coalLight', 'coal', 'coalDark', 'red', 'plum']), kind), blocks: true }
for (const kind of ['Fight', 'Guard', 'Win']) CLIPS[`${kind}_rival`] = { fps: 12, frames: kind === 'Fight' ? beaten() : round(rival, kind), blocks: true }
for (const [end, parts] of Object.entries(DUO)) for (const who of ['me', 'mate']) CLIPS[`Duo_${who}_${end}`] = { fps: 12, frames: parts[who], blocks: true }
for (const name of Object.keys(MONSTERS)) CLIPS[`Foe_${name}`] = { fps: 12, frames: alone(name), blocks: true }
CLIPS.Lost = { fps: 12, frames: lost(), blocks: true }
const WHERE = { tronco: GROUND.stump, epico: GROUND.stump, super: GROUND.stump, mega: GROUND.stump, hiper: GROUND.stump, ultra: GROUND.stump, pez: GROUND.pond, dorado: GROUND.pond, pezepico: GROUND.pond, rubi: GROUND.rocks }
for (const [name, drawing] of Object.entries({ ...THINGS, moneda: ICONS.moneda })) CLIPS[`Loot_${name}`] = { fps: 12, frames: loot(name, drawing, WHERE[name] ?? (() => {})), blocks: true }

// lo que hace Clawd con cada juguete: aparte, para que ningún módulo pase de 1 MB
const TOYS = toyMoves({ blank, dot, rect, C, CW, CH })
for (const [name, { frames }] of Object.entries(TOYS)) CLIPS[`Toy_${name}`] = { fps: 12, frames, blocks: true }

// --- salida ---
const crcTable = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = b => { let c = ~0; for (const v of b) c = crcTable[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0 }
const chunk = (type, data) => {
  const b = Buffer.alloc(12 + data.length)
  b.writeUInt32BE(data.length); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length)
  return b
}
/** PNG RGBA de una grilla, cada pixel `s` veces. */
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

/** Lo que cambia de un cuadro al otro: posición y color, y `*largo` si se repite hacia la derecha. */
function runs(from, to, enc) {
  const out = []
  for (let i = 0; i < to.length; i++) {
    if (to[i] === from[i]) continue
    let end = i + 1, last = i
    while (end < to.length && to[end] === to[i]) { if (to[end] !== from[end]) last = end; end++ }
    out.push(i.toString(36) + enc(to[i]) + (last > i ? `*${(last - i + 1).toString(36)}` : ''))
    i = last
  }
  return out.join(',')
}
const sprites = {}, heads = {}, seen = {}
// las animaciones de antes que ya no existen, o que ahora van en bloques
for (const dir of ['frames', ...Object.keys(HATS).map(k => `frames-hat/${k}`)]) for (const name of fs.readdirSync(`${ROOT}/${dir}`))
  if (/^((Hunt|Fight|Guard|Win|Loot|Duo|Foe|Toy)_|Lost$)/.test(name)) fs.rmSync(`${ROOT}/${dir}/${name}`, { recursive: true, force: true })
for (const [name, { fps, frames, blocks }] of Object.entries(CLIPS)) {
  const flat = frames.map(f => f.g.flat())
  const palette = [...new Set(flat.flat().filter(Boolean))]
  if (palette.length > 36) throw new Error(`${name}: ${palette.length} colores`)
  const enc = c => c ? palette.indexOf(c).toString(36) : '.'
  sprites[name] = {
    w: CW, h: CH, fps, palette: palette.map(c => c.split('~')[0]), a0: [AX - 12, AY - 16, 24, 16], base: flat[0].map(enc).join(''),
    deltas: flat.slice(1).map((f, n) => runs(flat[n], f, enc)),
  }
  heads[name] = frames.map(f => f.head ?? null)
  // la misma forma con otros colores se guarda una sola vez
  const { palette: colors, ...shape } = sprites[name], id = JSON.stringify([shape, heads[name]])
  if (seen[id]) { sprites[name] = { of: seen[id], palette: colors }; delete heads[name] } else seen[id] = name
  if (blocks) { if (process.argv[2]) console.log(name, frames.length, 'cuadros'); continue }
  for (const [dir, hat] of [['frames', null], ...Object.entries(HATS).map(([k, h]) => [`frames-hat/${k}`, h])]) {
    const to = `${ROOT}/${dir}/${name}`
    fs.rmSync(to, { recursive: true, force: true })
    fs.mkdirSync(to, { recursive: true })
    frames.forEach((f, i) => {
      const rows = (hat ? wear(f.g, hat, heads[name][i]) : f.g).slice(CH - PIC_PX)
      fs.writeFileSync(`${to}/${i}.png`, png(rows, 4))
    })
  }
  if (process.argv[2]) console.log(name, frames.length, 'cuadros,', (frames.length / fps).toFixed(1), 's')
}
// lo de la 0.77: las moneditas de quien vuelve y el estilo
Object.assign(ICONS, {
  monedita: { art: ['.www.', 'wgggG', 'wgcgG', 'wgggG', '.GGG.'], key: { w: 'orange', g: 'wood', G: 'woodDark', c: 'orange' } },
  estilo: { art: ['kk.......kk', 'k.........k', 'kkkkk.kkkkk', 'kwppkkkwppk', 'kppPk.kppPk', 'kpPPk.kpPPk', '.kkk...kkk.'], key: { k: 'coalDark', w: 'gemLight', p: 'plum', P: 'plumDark' } },
})
// las insignias de onda y de logros: una forma por nivel, para reconocerlas de un vistazo
Object.assign(ICONS, {
  onda1: { art: ['.kkk...kkk.', 'k.w.k.k.w.k', 'kw..kkkw..k', 'k...k.k...k', '.kkk...kkk.'], key: { k: 'coal', w: 'waterLight' } },
  onda100: { art: ['kkkkk.kkkkk', 'kwbbkkkwbbk', 'kbbbk.kbbbk', 'kbbBk.kbbBk', 'kkkkk.kkkkk'], key: { k: 'leafDark', w: 'gemLight', b: 'leafLight', B: 'leaf' } },
  onda200: { art: ['yyyyyyyyyyy', 'ybwbyyybwby', 'ybbby.ybbby', '.ybBy.ybBy.', '..yy...yy..'], key: { y: 'goldDark', w: 'gemLight', b: 'water', B: 'waterDark' } },
  onda500: { art: ['r.........r', 'rrr.....rrr', 'rwbrrrrrwbr', '.rbbr.rbbr.', '..rr...rr..'], key: { r: 'red', w: 'redLight', b: 'redDark' } },
  onda1000: { art: ['.pp.pp.pp.pp.', 'pwpppppwppppp', 'ppppppppppppp', '.pppP...pppP.', '..pP.....pP..'], key: { p: 'octoLight', w: 'gemLight', P: 'octo' } },
  onda2000: { art: ['...g.....g...', '..gwg...gwg..', 'gwgggggggwggg', '.gggg...gggG.', '.gGgG...gGgG.', '.G..G...G..G.'], key: { g: 'spark', w: 'sparkLight', G: 'goldDark' } },
  onda5000: { art: ['wwwwwwwwwww', 'wrrrwwwbbbw', 'wrRrw.wbBbw', 'wrrrw.wbbbw', 'wwwww.wwwww'], key: { w: 'pearl', r: 'red', R: 'redLight', b: 'water', B: 'waterLight' } },
  onda10000: { art: ['kkkkkkkkkkkkk', 'k.kkkkk.kkkkk', '..kwkkk.kwkk.', '..kkwkk.kkwk.', '...kkk...kkk.'], key: { k: 'plum', w: 'plumLight' } },
  onda20000: { art: ['..y..y..y..', '..yy.y.yy..', '..yyyyyyy..', 'GGGGGGGGGGG', 'GroylgsbpwG', 'GroylgsbppG', '.GGGG.GGGG.'], key: { y: 'spark', G: 'goldDark', r: 'red', o: 'orange', l: 'leafLight', g: 'gem', s: 'water', b: 'waterDark', p: 'plum', w: 'plumLight' } },
  logros10: { art: ['rrrrrrr', '.rrrrr.', '..www..', '.wgggG.', 'wggGggG', 'wgGGGgG', 'wggGggG', '.gggGG.', '..GGG..'], key: { r: 'leaf', w: 'ironLight', g: 'iron', G: 'ironDark' } },
  logros25: { art: ['bb...bb', 'bbb.bbb', '.bbbbb.', '..www..', '.wgggG.', 'wggwggG', 'wgwwwgG', '.gggGG.', '..GGG..'], key: { b: 'water', w: 'gemLight', g: 'metal', G: 'metalDark' } },
  logros75: { art: ['..ggggg..', '.gwwgggG.', 'gwggkgggG', 'gggkkkggG', 'ggggkgggG', '.gggggGG.', '..rrGrr..', '.rrr.rrr.', '.rr...rr.'], key: { g: 'spark', w: 'sparkLight', G: 'goldDark', k: 'redDark', r: 'red' } },
  logros125: { art: ['wgggggG', 'wgrrrgG', 'wgrrrgG', 'wggrggG', '.wgggG.', '.wgggG.', '..wgG..', '...G...'], key: { w: 'plumLight', g: 'plum', G: 'plumDark', r: 'spark' } },
  logros175: { art: ['gggggggggg', 'g.wgggGG.g', 'g.wgggGG.g', '.gwgggGgg.', '...wgGG...', '....gG....', '...wgGG...', '..kkkkkk..'], key: { g: 'spark', w: 'sparkLight', G: 'goldDark', k: 'redDark' } },
  logros225: { art: ['g...g...g', 'gg.ggg.gg', 'gggggggGG', 'grggbgglG', 'gggggggGG', 'wGGGGGGGG'], key: { g: 'spark', w: 'sparkLight', G: 'goldDark', r: 'red', b: 'water', l: 'leafLight' } },
  logros275: { art: ['..wwwwwww..', '.wbwwwwwbB.', 'wbbbwwwbbbB', 'bwwwwwwwbBB', '.bbwwwbbBB.', '..bbwwbBB..', '...bbbBB...', '....bBB....', '.....B.....'], key: { w: 'gemLight', b: 'waterLight', B: 'water' } },
})
const only = (all, toys) => Object.fromEntries(Object.entries(all).filter(([name]) => name.startsWith('Toy_') === toys))
fs.writeFileSync(`${ROOT}/hooks/toy-sprites.ts`, `// Generado por tools/gen_game.mjs: lo que hace Clawd con cada pelota y juguete. No editar a mano.
import type { Sprite } from './sprites'
export const TOY_SPRITES: Record<string, Sprite> = ${JSON.stringify(only(sprites, true))}
export const TOY_HEADS: Record<string, ([number, number] | null)[]> = ${JSON.stringify(only(heads, true))}
`)
fs.writeFileSync(`${ROOT}/hooks/toy-tracks.ts`, `// Generado por tools/gen_game.mjs. No editar a mano.
/** Por dónde va el juguete mientras Clawd lo tiene: su centro en el lienzo de Clawd (48 por 40, mirando a la derecha) en cada cuadro, y cuál de sus dibujos. Después lo suelta. */
export const TRACKS: Record<string, readonly (readonly number[] | null)[]> = ${JSON.stringify(Object.fromEntries(Object.entries(TOYS).map(([name, t]) => [name, t.at])))}
`)
fs.writeFileSync(`${ROOT}/hooks/game-sprites.ts`, `// Generado por tools/gen_game.mjs: las animaciones propias del juego. No editar a mano.
import type { Sprite } from './sprites'
import { TOY_HEADS, TOY_SPRITES } from './toy-sprites.ts'
type Kin = { of: string; palette: string[] }
const DRAWN: Record<string, Sprite | Kin> = { ...TOY_SPRITES, ...${JSON.stringify(only(sprites, false))} }
export const GAME_HEADS: Record<string, ([number, number] | null)[]> = { ...TOY_HEADS, ...${JSON.stringify(only(heads, false))} }
/** La cabeza del rival en cada cuadro de los duelos, como en GAME_HEADS. */
export const RIVAL_HEADS: Record<string, ([number, number] | null)[]> = ${JSON.stringify(Object.fromEntries(['Fight', 'Guard', 'Win'].map(kind => [`${kind}_rival`, CLIPS[`${kind}_rival`].frames.map(f => f.foe)])))}
/** Lo que hace el monstruo cuando se caza en pareja, cuadro por cuadro: cuánto se corre, y 1 si recibe el golpe o 2 y más si ya es polvo. */
export const DUO_FOE: Record<'win' | 'lose', readonly (readonly [number, number, number])[]> = ${JSON.stringify(Object.fromEntries(Object.entries(DUO).map(([end, p]) => [end, p.foe])))}
export const DUO_IDLE = ${DUO_IDLE}
/** Las que comparten forma apuntan a la primera y traen sus colores. */
export const GAME_SPRITES: Record<string, Sprite> = Object.fromEntries(Object.entries(DRAWN).map(([name, s]) => {
  if (!('of' in s)) return [name, s]
  GAME_HEADS[name] = GAME_HEADS[s.of]!
  return [name, { ...(DRAWN[s.of] as Sprite), palette: s.palette }]
}))
/** Las que tienen imágenes en frames/; las demás van en bloques en la terminal. */
export const PICTURED: ReadonlySet<string> = new Set(${JSON.stringify(Object.entries(CLIPS).filter(([, c]) => !c.blocks).map(([n]) => n))})
export { ICONS } from './icons.ts'
`)
// aparte: ningún módulo puede pasar de 1 MB
fs.writeFileSync(`${ROOT}/hooks/icons.ts`, `// Generado por tools/gen_game.mjs. No editar a mano.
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
