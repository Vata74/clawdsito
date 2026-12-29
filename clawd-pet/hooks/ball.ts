/** The little ball Clawd chases along its lane: where it goes once thrown or kicked. Shared by the hooks module and the layer that draws it. */
export const BALL_STEP = 40
/** `x` in cells, `h` its height in parts of the lane, speeds per second; `n` tells one throw from the next; `out`, how it leaves for good: by the lane's end, or losing its air where it stops, up and away. */
export type Throw = { n: number; x: number; h: number; vx: number; vy: number; out?: 'side' | 'air' }
/** `size`: what is left of it as it loses its air, 1 when whole. */
export type Spot = { x: number; h: number; size?: number }
const FALL = 9
/** Every spot of a throw, one each BALL_STEP, until it lies still or has left. `from` and `to` are the lane's ends. */
export const BALL_OUT = 2 // cells past the lane's end where nothing of it shows any more
export function flight({ x, h, vx, vy, out: way }: Throw, from: number, to: number): Spot[] {
  if (way === 'air') {
    // it flies and rolls like any other, and only once it lies still does it lose its air
    const path = flight({ n: 0, x, h, vx, vy }, from, to)
    const { x: rest, h: low } = path.at(-1)!
    return [...path, ...Array.from({ length: 8 }, () => ({ x: rest, h: low })), ...deflate(rest, low, Math.sign(vx) || 1, from, to)]
  }
  const leaves = way === 'side'
  const t = BALL_STEP / 1000
  const out: Spot[] = []
  for (let i = 0; i < (leaves ? 400 : 150); i++) {
    vy -= FALL * t
    h += vy * t
    x += vx * t
    if (h <= 0) { h = 0; vy = vy < -0.9 ? -0.6 * vy : 0; if (!leaves) vx *= 0.88 }
    if (h > 1) { h = 1; vy = 0 }
    if (leaves) {
      out.push({ x, h })
      if (x < from - BALL_OUT || x > to + BALL_OUT) break
      continue
    }
    if (x < from) { x = from; vx = 0.7 * Math.abs(vx) }
    if (x > to) { x = to; vx = -0.7 * Math.abs(vx) }
    out.push({ x, h })
    if (h === 0 && vy === 0 && Math.abs(vx) < 0.8) break
  }
  return out
}
/** Losing its air: it trembles where it lies, then darts up in wider and wider zigzags, smaller each time, and out by the top. */
function deflate(x: number, h: number, way: number, from: number, to: number): Spot[] {
  const out: Spot[] = []
  for (let i = 0; i < 12; i++) out.push({ x: x + (i % 2 ? 0.25 : -0.25), h, size: 1 - 0.012 * i })
  for (let i = 0; i <= 50; i++) {
    const p = i / 50
    const dart = way * (9 * p + (1.5 + 3.5 * p) * Math.sin(6 * Math.PI * p))
    out.push({ x: Math.max(from, Math.min(to, x + dart)), h: h + 1.9 * p * p + 0.35 * p * Math.sin(8 * Math.PI * p) ** 2, size: 0.86 - 0.5 * p })
  }
  return out
}
