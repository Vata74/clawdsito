import { DUEL, type Rematch, stageOf } from './rematch.ts'
import { ARENA, LAIR, SOLO, tintOf, TILES, type Board } from './boards.ts'
/** El tablero de un dragón 11 a 15, entero en una sola imagen. */
const PX = 30
const GAP = 2
const COLOR_FILL = ['#5fae7f', '#9b7bd4', '#8a6242', '#d65f52', '#5b8fd1', '#e39a45', '#e3c94f'] as const
const TINT_FILL = ['#e3c94f', '#5fae7f', '#d65f52', '#5b8fd1'] as const
const TILE_ICON = { cura: 'corazon', pincha: 'colmillo', orbe: 'energia', ataque: 'espada' } as const
export type Look = { fill: string; soft: number; icon?: string; mine?: boolean }
/** Lo que hay en cada casilla. */
export function looksOf(b: Board): { wide: number; cells: Look[] } {
  const kind = SOLO[b.dungeon]
  const plain: Look = { fill: '#8a8a92', soft: 0.14 }
  const cells = (kind === 'orbes' ? b.cells : kind === 'colores' ? b.cells : Array.from({ length: 64 }, (_, i) => (kind === 'fuego' ? b.cells[i]! : 0))).map((c, i): Look => {
    if (kind === 'fuego') return i === LAIR ? { ...plain, icon: 'dragon' } : c ? { fill: '#e06c5a', soft: 0.22, icon: 'fuego' } : plain
    if (kind === 'orbes') return { ...plain, icon: TILE_ICON[TILES[c]!] }
    if (kind === 'colores') return { fill: COLOR_FILL[c]!, soft: 0.85 }
    const pet = b.cells.indexOf(i)
    return { fill: TINT_FILL[tintOf(i, b.turn)]!, soft: 0.2, ...(pet >= 0 ? { icon: ['perro', 'gato', 'dragoncito', 'dragon'][pet]! } : {}) }
  })
  if (cells[b.at]) cells[b.at] = { ...cells[b.at]!, mine: true }
  return { wide: kind === 'orbes' ? 3 : 8, cells }
}
const sized = (source: string, id: string, size: number) => source.replace('<svg ', `<svg id="${id}" width="${size}" height="${size}" `)
export const boardSvg = (b: Board, me: string, tint: string, icons: Readonly<Record<string, string>>) => cellsSvg(looksOf(b), me, tint, icons)
export function cellsSvg({ wide, cells }: { wide: number; cells: readonly Look[] }, me: string, tint: string, icons: Readonly<Record<string, string>>): { source: string; ratio: number } {
  const tall = cells.length / wide
  const [w, h] = [wide * (PX + GAP) + GAP, tall * (PX + GAP) + GAP]
  const used = [...new Set(cells.flatMap(c => (c.icon ? [c.icon] : [])))]
  const body = cells.map((c, i) => {
    const [x, y] = [GAP + (i % wide) * (PX + GAP), GAP + Math.floor(i / wide) * (PX + GAP)]
    const box = `<rect x="${x}" y="${y}" width="${PX}" height="${PX}" rx="6" fill="${c.fill}" fill-opacity="${c.soft}"${c.mine ? ` stroke="${tint}" stroke-width="2.5"` : ''}/>`
    return box + (c.mine ? `<use href="#yo" x="${x + 2}" y="${y + 2}"/>` : c.icon ? `<use href="#${c.icon}" x="${x + 5}" y="${y + 5}"/>` : '')
  }).join('')
  const defs = [sized(me, 'yo', PX - 4), ...used.map(name => sized(icons[name]!, name, PX - 10))].join('')
  return { source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`, ratio: h / w }
}
const LETTERS: Readonly<Record<string, string>> = { dragon: '██', fuego: '^^', corazon: '+ ', colmillo: '!!', energia: 'o ', espada: '/ ', perro: 'Pe', gato: 'Ga', dragoncito: 'Dr' }
const COLOR_TEXT = ['ve', 'vi', 'ma', 'ro', 'az', 'na', 'am'] as const
/** Para la terminal, renglón por renglón. */
export function boardText(b: Board): string[] {
  const { wide, cells } = looksOf(b)
  return Array.from({ length: cells.length / wide }, (_, y) => cells.slice(y * wide, (y + 1) * wide).map((c, x) => (c.mine ? 'Yo' : c.icon ? LETTERS[c.icon]! : SOLO[b.dungeon] === 'colores' ? COLOR_TEXT[b.cells[y * wide + x]!]! : '· ')).join(' '))
}
/** Cuánto falta en este tablero, para la barra de arriba. */
export const goalOfBoard = (b: Board, attack: number): { label: string; value: number; max: number } | null => {
  const kind = SOLO[b.dungeon]
  if (kind === 'fuego') return { label: `Vida del dragón: ${Math.ceil(b.n / Math.max(1, attack))} ${Math.ceil(b.n / Math.max(1, attack)) === 1 ? 'golpe' : 'golpes'}`, value: b.n, max: ARENA.dragon }
  if (kind === 'orbes') return { label: 'Orbes', value: Math.min(ARENA.orbs, b.n), max: ARENA.orbs }
  return null
}

/** El campo de la revancha en las tres primeras fases; las demás no tienen. */
export function rematchLooks(r: Rematch): { wide: number; cells: Look[] } | null {
  const plain: Look = { fill: '#8a8a92', soft: 0.14 }
  const at = stageOf(r.hp)
  if (at === 0) return { wide: 5, cells: Array.from({ length: 5 * DUEL.high }, (_, i): Look => {
    const [x, high] = [i % 5, DUEL.high - Math.floor(i / 5)]
    return x === 1 && high === r.me ? { ...plain, mine: true } : x === 3 && high === r.foe ? { fill: '#d65f52', soft: 0.22, icon: 'mecharival' } : plain
  }) }
  if (at === 1) return { wide: DUEL.wide, cells: Array.from({ length: DUEL.wide ** 2 }, (_, i): Look => ({
    ...(r.burn.includes(i) ? { fill: '#d65f52', soft: 0.6, icon: 'fuego' } : r.marks.includes(i) ? { fill: '#efb154', soft: 0.4 } : plain), ...(i === r.me ? { mine: true } : {}),
  })) }
  if (at === 2) return { wide: 3, cells: [{ ...plain, mine: true }, plain, { ...(r.shield === 'rojo' ? { fill: '#d65f52', soft: 0.75 } : r.shield === 'azul' ? { fill: '#5b8fd1', soft: 0.75 } : plain), icon: 'mecharival' }] }
  return null
}
export const rematchText = (r: Rematch): string[] => {
  const looks = rematchLooks(r)
  if (!looks) return []
  const { wide, cells } = looks
  return Array.from({ length: cells.length / wide }, (_, y) => cells.slice(y * wide, (y + 1) * wide).map((c, x) => (c.mine ? 'Yo' : c.icon === 'mecharival' ? 'Él' : c.icon ? '^^' : r.marks.includes(y * wide + x) && stageOf(r.hp) === 1 ? '!!' : '· ')).join(' '))
}
