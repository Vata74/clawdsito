/** The little ball Clawd chases along its lane: where it goes once thrown or kicked. Shared by the hooks module and the layer that draws it. */
export const BALL_STEP = 40
/** `x` in cells, `h` its height in parts of the lane, speeds per second; `n` tells one throw from the next. */
export type Throw = { n: number; x: number; h: number; vx: number; vy: number }
export type Spot = { x: number; h: number }
const FALL = 9
/** Every spot of a throw, one each BALL_STEP, until it lies still. `from` and `to` are the lane's ends. */
export function flight({ x, h, vx, vy }: Throw, from: number, to: number): Spot[] {
  const t = BALL_STEP / 1000
  const out: Spot[] = []
  for (let i = 0; i < 150; i++) {
    vy -= FALL * t
    h += vy * t
    x += vx * t
    if (h <= 0) { h = 0; vy = vy < -0.9 ? -0.6 * vy : 0; vx *= 0.88 }
    if (h > 1) { h = 1; vy = 0 }
    if (x < from) { x = from; vx = 0.7 * Math.abs(vx) }
    if (x > to) { x = to; vx = -0.7 * Math.abs(vx) }
    out.push({ x, h })
    if (h === 0 && vy === 0 && Math.abs(vx) < 0.8) break
  }
  return out
}
