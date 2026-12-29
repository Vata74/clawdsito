/** Los naipes, dibujados en pixeles como el resto de los íconos. */
import { JOKER, rankOf, suitOf } from './cards.ts'
const GLYPHS: Record<number, readonly string[]> = {
  0: ['##.', '..#', '.#.', '#..', '###'], 1: ['##.', '..#', '##.', '..#', '##.'], 2: ['#.#', '#.#', '###', '..#', '..#'], 3: ['###', '#..', '##.', '..#', '##.'], 4: ['.##', '#..', '###', '#.#', '###'],
  5: ['###', '..#', '.#.', '.#.', '.#.'], 6: ['###', '#.#', '###', '#.#', '###'], 7: ['###', '#.#', '###', '..#', '##.'], 8: ['#.###', '#.#.#', '#.#.#', '#.#.#', '#.###'], 9: ['..#', '..#', '..#', '#.#', '.#.'],
  10: ['.#..', '#.#.', '#.#.', '#.#.', '.###'], 11: ['#.#', '#.#', '##.', '#.#', '#.#'], 12: ['.#.', '#.#', '###', '#.#', '#.#'],
}
const SHAPES = [
  ['...#...', '..###..', '.#####.', '#######', '##.#.##', '...#...', '..###..'], ['.##.##.', '#######', '#######', '#######', '.#####.', '..###..', '...#...'],
  ['...#...', '..###..', '.#####.', '#######', '.#####.', '..###..', '...#...'], ['..###..', '..###..', '##.#.##', '#######', '##.#.##', '...#...', '..###..'],
]
const STAR = ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '#.....#']
const [WIDE, HIGH] = [13, 18]
const path = (rows: readonly string[], x: number, y: number) => rows.flatMap((row, j) => [...row].map((c, i) => (c === '#' ? `M${x + i} ${y + j}h1v1h-1z` : ''))).join('')
/** `own`: si está en la baraja propia; las demás van apagadas. Sin carta, el dorso. */
export function naipe(card: number | null, own = false): string {
  const paper = card === null ? '#8a5fb0' : own ? '#fbf6e6' : '#b9b6ad'
  const edge = card === null ? '#5a3b7a' : own ? '#efb154' : '#86867e'
  const ink = card === null ? '#c3a2dd' : card === JOKER ? '#8a5fb0' : suitOf(card) === 1 || suitOf(card) === 2 ? '#c8503f' : '#2b2b30'
  const marks = card === null ? [3, 6, 9].flatMap(x => [3, 6, 9, 12, 14].map(y => `M${x} ${y}h1v1h-1z`)).join('') : card === JOKER ? path(STAR, 3, 6) : path(GLYPHS[rankOf(card)]!, 2, 2) + path(SHAPES[suitOf(card)]!, 4, 9)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDE} ${HIGH}" shape-rendering="crispEdges"><path fill="${edge}" d="M1 0h11v1h1v16h-1v1h-11v-1h-1v-16h1z"/><path fill="${paper}" d="M1 1h11v16h-11z"/><path fill="${ink}" d="${marks}"/></svg>`
}
