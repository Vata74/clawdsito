import { BACKS } from './flair.ts'

/**
 * Los fondos dibujados: un paisaje en píxeles del tamaño que haga falta, el mismo detrás de Clawd en el menú y,
 * a lo largo, por donde pasea arriba del chat. Se arma por tramos de TILE columnas, siempre igual para el mismo tamaño.
 */
const TILE = 48
/** Un dibujo: en qué columna del tramo va, y a qué altura: desde arriba, o apoyado en el piso si `up` falta. `once`, una sola vez. */
type Stamp = { art: string[]; x: number; up?: number; once?: true }
type Scene = { key: Record<string, string>; low: string; hills?: string; stars?: string; specks: string; waves?: true; stamps: Stamp[] }

const CLOUD = ['..ww...', '.wwwww.', 'wwwwwww']
const SUN = ['.yyy.', 'yyyyy', 'yyyyy', 'yyyyy', '.yyy.']
const PINE = ['...a...', '..aab..', '..aab..', '.aaabb.', '..aab..', '.aaabb.', 'aaaabbb', '...c...', '...c...']
const SMALL_PINE = ['..a..', '.aab.', '.aab.', 'aaabb', '..c..']
const SCENES: Record<string, Scene> = {
  noche: {
    key: { w: '#f4ecc8', h: '#4a5794', a: '#1c2446' }, low: '#303c70', hills: '#1f2850', stars: '#cfd6f5', specks: '#28315c',
    stamps: [{ art: ['.www.', 'www..', 'ww...', 'www..', '.www.'], x: 3, up: 3, once: true }, { art: ['..a..', '.aaa.', 'aaaaa', '.aaa.', '..a..', '..a..'], x: 40 }],
  },
  bosque: {
    key: { a: '#245a45', b: '#1b4636', c: '#4b3a2a', w: '#6fa88f' }, low: '#3f7f68', hills: '#2a6350', specks: '#2f6b47',
    stamps: [{ art: PINE, x: 0 }, { art: SMALL_PINE, x: 27 }, { art: PINE, x: 34 }, { art: SMALL_PINE, x: 42 }, { art: CLOUD, x: 22, up: 3 }],
  },
  mar: {
    key: { w: '#eef9fd', y: '#ffe08a', b: '#a5603c', v: '#f7f3e6' }, low: '#a2d9ec', specks: '#7cc4e0', waves: true,
    stamps: [{ art: SUN, x: 2, up: 3, once: true }, { art: CLOUD, x: 23, up: 4 }, { art: ['..v..', '..vv.', '..vvv', '..b..', 'bbbbb', '.bbb.'], x: 38 }],
  },
  desierto: {
    key: { y: '#fff0bd', g: '#5f8f4e', G: '#4a7440' }, low: '#f7d9a4', hills: '#dda866', specks: '#dba662',
    stamps: [{ art: SUN, x: 24, up: 3, once: true }, { art: ['..g..', 'g.g..', 'g.gG.', 'gGg.g', '..gGg', '..gG.', '..gG.'], x: 1 }, { art: ['.g...', '.gG.g', '.gGGg', '.gG..'], x: 38 }],
  },
  rosa: {
    key: { w: '#fde6ef', r: '#e0608f', s: '#fff6fa', p: '#b98be0' }, low: '#f9cfe0', hills: '#e597b7', specks: '#f6d0df',
    stamps: [{ art: CLOUD, x: 23, up: 3 }, { art: ['.rrr.', 'rsssr', 'rsrsr', 'rssrr', '.rrr.', '..s..', '..s..', '..s..'], x: 1 }, { art: ['.pp.', 'pssp', 'pspp', '.pp.', '.s..', '.s..'], x: 38 }],
  },
  volcan: {
    key: { m: '#3d1715', M: '#2f1110', l: '#ff9a3d', L: '#ffd166', h: '#7a3a36' }, low: '#7a2f26', stars: '#ff9a3d', specks: '#ffb04d',
    stamps: [
      { art: ['....hh......', '...hh.......', '....LL......', '...mllM.....', '...mlmM.....', '..mmlmMM....', '..mmmlMM....', '.mmmmlMMM...', 'mmmmmmMMMM..'], x: 0 },
      { art: ['...m...', '..mmM..', '.mmmMM.', 'mmmmMMM'], x: 26 }, { art: ['...m..', '..mM..', '.mmMM.', 'mmmMMM'], x: 40 },
    ],
  },
  vacio: {
    key: { p: '#c78bf0', P: '#8f58c4', r: '#f0d9ff', c: '#5fe0d0', C: '#2f9c98' }, low: '#3a2160', stars: '#e6d3ff', specks: '#a77bdb',
    stamps: [{ art: ['...ppp...', '..pppPP..', '..ppPPPrr', 'rrrrrrrr.', '..PPPPP..', '...PPP...'], x: 1, up: 3, once: true }, { art: ['..c..', '.cC..', '.cCc.', 'cCcCC'], x: 27 }, { art: ['.c..', '.cC.', 'ccCC'], x: 41 }],
  },
}
/** Un número entre 0 y 1, siempre el mismo para el mismo lugar. */
const chance = (a: number, b: number) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n) }

/** Los colores del paisaje, fila por fila; `plain`, sin los puntitos sueltos. */
export function sceneryOf(id: string, width: number, height: number, plain = false): string[][] {
  const { sky, ground } = BACKS[id]!
  const s = SCENES[id]!
  const floor = Math.round(height * 0.78)
  const long = width > 2 * TILE
  const grid = Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => {
    if (y < floor) {
      if (s.hills && y >= floor - Math.round(3 + 1.8 * Math.sin(x / 6.5) + 1.2 * Math.sin(x / 2.9 + 1))) return s.hills
      if (!plain && s.stars && y < floor - 4 && chance(x, y) > (long ? 0.986 : 0.975)) return s.stars
      return y >= floor - Math.round(height * 0.26) ? s.low : sky
    }
    // las olas son rayitas corridas de fila en fila; el pasto y las piedras, puntos sueltos
    if (s.waves) return (y - floor) % 2 === 1 && (x + 5 * (y - floor)) % 11 < 4 ? s.specks : ground
    return !plain && chance(x + 7, y) > (long ? 0.95 : 0.9) ? s.specks : ground
  }))
  const tiles = Math.ceil(width / TILE)
  for (let t = 0; t < tiles; t++) s.stamps.forEach(({ art, x, up, once }, i) => {
    if (once ? t !== (long ? Math.floor(tiles * 0.6) : 0) : long && chance(t + 2, i * 3 + 1) < 0.35) return
    const left = t * TILE + x + (long ? Math.round(26 * chance(i + 1, t + 3)) - 8 : 0)
    const top = up !== undefined ? up + (long ? 4 : 0) : floor - art.length + (s.waves ? 1 : 0)
    art.forEach((row, j) => [...row].forEach((c, k) => { if (c !== '.' && grid[top + j]?.[left + k] !== undefined) grid[top + j]![left + k] = s.key[c]! }))
  })
  return grid
}

const drawn: Record<string, string> = {}
/** Ese paisaje como el interior de un SVG, una línea por cada tramo de un color. */
export function scenerySvg(id: string, width: number, height: number): string {
  const key = `${id}|${width}|${height}`
  if (drawn[key]) return drawn[key]!
  const lines: Record<string, string> = {}
  sceneryOf(id, width, height).forEach((row, y) => {
    for (let x = 0, end = 0; x < width; x = end) {
      while (end < width && row[end] === row[x]) end++
      lines[row[x]!] = `${lines[row[x]!] ?? ''}M${x} ${y}h${end - x}`
    }
  })
  return (drawn[key] = `<g transform="translate(0 .5)" stroke-width="1">${Object.entries(lines).map(([color, d]) => `<path stroke="${color}" d="${d}"/>`).join('')}</g>`)
}
