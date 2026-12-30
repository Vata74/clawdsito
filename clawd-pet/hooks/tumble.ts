import type { Hat } from './hats.ts'

/**
 * Where Clawd's head is not up, in the breakdance: [where along it the hat goes, doubled; the head's edge; the turn].
 * 1: the head points right, and the hat hangs on there. 2: upside down, and Clawd spins on its hat, squashed under it.
 */
export type Turned = readonly [number, number, 1 | 2]
const spots = (list: [number, number, Turned][]) => Object.fromEntries(list.flatMap(([from, to, at]) => Array.from({ length: to - from + 1 }, (_, i) => [from + i, at])))
export const TUMBLES: Record<string, Record<number, Turned | readonly [number, number]>> = {
  BreakDancing: { ...spots([[33, 33, [58, 32, 1]], [34, 36, [56, 34, 1]], [37, 41, [56, 35, 1]], [42, 43, [56, 34, 1]], [44, 45, [58, 32, 1]], [48, 49, [47, 39, 2]], [50, 51, [37, 39, 2]], [52, 55, [39, 39, 2]], [56, 57, [35, 39, 2]], [58, 63, [39, 39, 2]], [64, 65, [35, 39, 2]], [66, 67, [39, 39, 2]]]), 68: [40, 26], 69: [40, 26] },
}
const SQUASHED = 6 // rows
/** The frame with that art on a head that is not up; `tone` gives each letter its number in the palette. */
export function tumbled(frame: ArrayLike<number>, w: number, h: number, hat: Pick<Hat, 'over' | 'drop'>, art: string[], [along, edge, turn]: Turned, tone: (letter: string) => number): Uint8Array {
  const above = hat.over ? art.length - (hat.drop ?? 0) : 0
  const thick = turn === 2 ? Math.min(above, SQUASHED) : above
  const lift = turn === 2 ? thick : 0
  const out = new Uint8Array(w * h).fill(255)
  for (let i = lift * w; i < w * h; i++) out[i - lift * w] = frame[i]!
  const start = Math.floor((along - art[0]!.length) / 2)
  // from the brim out, and then what comes down round the head
  const row = (r: number) => art[r > 0 ? above - 1 - Math.round(((r - 1) * (above - 1)) / Math.max(1, thick - 1)) : above - r]!
  for (let r = thick; r > above - art.length; r--) [...row(r)].forEach((letter, i) => {
    if (letter === '.') return
    const [x, y] = turn === 1 ? [edge + r, start + i] : [start + art[0]!.length - 1 - i, edge - lift + r]
    if (x < 0 || x >= w || y < 0 || y >= h) return
    if (out[y * w + x] === 255 || !hat.over) out[y * w + x] = tone(letter)
  })
  return out
}
