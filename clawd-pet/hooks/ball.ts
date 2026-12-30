import { FIRST_TOY, TOYS, type Moves } from './toys.ts'

/** The little ball, or other toy, Clawd chases along its lane: where it goes once thrown or kicked. Shared by the hooks module and the layer that draws it. */
export const BALL_STEP = 40
/** `x` in cells, `h` its height in parts of the lane, speeds per second; `n` tells one throw from the next; `out`, how it leaves for good: by the lane's end, or losing its air where it stops, up and away. */
export type Throw = { n: number; x: number; h: number; vx: number; vy: number; out?: 'side' | 'air'; toy?: string; look?: number }
/** `size`: what is left of it as it loses its air, 1 when whole. `art`: which of its drawings. `bits`: the pieces of one that is many, instead of itself. */
export type Spot = { x: number; h: number; size?: number; art?: number; bits?: Bit[] }
/** `tone`: which colour of its look, for a spark; without one, the whole drawing. `size` in parts of the toy's side. */
export type Bit = { x: number; h: number; size: number; tone?: string }
/** Every spot of a throw, one each BALL_STEP, until it lies still or has left. `from` and `to` are the lane's ends. */
export const BALL_OUT = 2 // cells past the lane's end where nothing of it shows any more
export function flight(thrown: Throw, from: number, to: number): Spot[] {
  const toy = TOYS[thrown.toy ?? FIRST_TOY] ?? TOYS[FIRST_TOY]!
  switch (toy.kind) {
    case 'globo': return float(thrown, from, to)
    case 'avion': return glide(thrown, from, to)
    case 'galletita': return thrown.out ? eaten(thrown) : roll(thrown, from, to, toy.moves)
    case 'laser': return dart(thrown, from, to)
    case 'burbujas': return bubbles(thrown, from, to)
    case 'fuegos': return fireworks(thrown, from, to)
    default: return roll(thrown, from, to, toy.moves)
  }
}
function roll({ x, h, vx, vy, out: way }: Throw, from: number, to: number, moves: Moves): Spot[] {
  if (way === 'air') {
    // it flies and rolls like any other, and only once it lies still does it lose its air
    const path = roll({ n: 0, x, h, vx, vy }, from, to, moves)
    const { x: rest, h: low } = path.at(-1)!
    return [...path, ...Array.from({ length: 8 }, () => ({ x: rest, h: low })), ...deflate(rest, low, Math.sign(vx) || 1, from, to)]
  }
  const leaves = way === 'side'
  const t = BALL_STEP / 1000
  const out: Spot[] = []
  for (let i = 0; i < (leaves ? 400 : 150); i++) {
    vy -= moves.fall * t
    h += vy * t
    x += vx * t
    if (h <= 0) { h = 0; vy = vy < -0.9 ? -moves.bounce * vy : 0; if (!leaves) vx *= moves.drag }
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

const secs = (n: number) => Math.round((n * 1000) / BALL_STEP)
const between = (n: number, from: number, to: number) => Math.max(from, Math.min(to, n))
/** Past an end, it comes back as from a wall. */
const mirrored = (n: number, from: number, to: number) => between(n < from ? 2 * from - n : n > to ? 2 * to - n : n, from, to)

/** A balloon: a tap sends it up, it comes down slowly and swaying; at the end it goes off by the top. */
function float({ x, h, vx, vy, out: way }: Throw, from: number, to: number): Spot[] {
  const out: Spot[] = []
  const t = BALL_STEP / 1000
  if (way) {
    for (let i = 0; i <= secs(3); i++) {
      const p = i / secs(3)
      out.push({ x: between(x + Math.sign(vx) * 5 * p + 1.4 * Math.sin(5 * Math.PI * p) * p, from, to), h: h + 1.9 * p ** 1.4 })
    }
    return out
  }
  let speed = vy
  for (let i = 0; i < 150; i++) {
    speed += (-0.42 - speed) * 0.09
    h = Math.min(1, h + speed * t)
    vx *= 0.965
    x += vx * t
    if (x < from || x > to) { x = between(x, from, to); vx = -vx }
    if (h <= 0) { out.push({ x: out.at(-1)?.x ?? x, h: 0 }); break }
    out.push({ x: between(x + 0.7 * Math.sin(i / 9) * h, from, to), h })
  }
  return out
}
/** A paper plane: thrown, it climbs and comes down in waves; turns back at the ends, and at last leaves by one. */
function glide({ x, h, vx, vy, out: way }: Throw, from: number, to: number): Spot[] {
  const out: Spot[] = []
  const thrown = vy > 0
  if (way) {
    const side = Math.sign(vx) || 1
    for (let i = 0, at = x; at > from - BALL_OUT - 1 && at < to + BALL_OUT + 1 && i < 400; i++) {
      at = x + side * (13 * (i * BALL_STEP) / 1000 + 0.02 * i)
      const p = Math.min(1, i / secs(1.2))
      out.push({ x: at, h: h + (0.72 - h) * Math.sin((p * Math.PI) / 2) + 0.1 * Math.sin(i / 7) * p })
    }
    return out
  }
  const n = secs(thrown ? 2.6 : 1.4)
  const far = (Math.sign(vx) || 1) * (thrown ? 10 + Math.abs(vx) : 7)
  for (let i = 0; i <= n; i++) {
    const p = i / n
    const high = thrown ? (p < 0.25 ? h + (0.92 - h) * Math.sin((p / 0.25) * (Math.PI / 2)) : 0.92 * (1 - ((p - 0.25) / 0.75) ** 1.3)) : h * (1 - p ** 1.2)
    out.push({ x: mirrored(x + far * (1 - (1 - p) ** 1.6), from, to), h: i === n ? 0 : between(high + 0.12 * Math.sin(p * 5 * Math.PI) * (1 - p), 0, 1) })
  }
  return out
}
/** Three bites, and nothing left. */
function eaten({ x, h }: Throw): Spot[] {
  const of = (count: number, art: number): Spot[] => Array.from({ length: count }, () => ({ x, h, art }))
  return [...of(secs(0.35), 0), ...of(secs(0.45), 1), ...of(secs(0.45), 2)]
}
/** A dot of light: it darts off along the floor, trembles, and waits; at the end it goes out. */
function dart({ x, h, vx, out: way }: Throw, from: number, to: number): Spot[] {
  const out: Spot[] = []
  // cornered, it slips away to the other side
  const end = x + vx < from || x + vx > to ? between(x - vx, from, to) : x + vx
  for (let i = 1; i <= secs(0.55); i++) {
    const p = i / secs(0.55)
    out.push({ x: x + (end - x) * (1 - (1 - p) ** 3), h: h * (1 - p) ** 2 + 0.12 * Math.sin(p * Math.PI) })
  }
  for (let i = 1; i <= secs(0.7); i++) out.push({ x: between(end + 0.5 * Math.sin(i * 1.7) * (1 - i / secs(0.7)), from, to), h: 0, ...(way ? { size: Math.max(0.1, (i % 4 < 2 ? 1 : 0.6) * (1 - i / secs(0.7))) } : {}) })
  return out
}
/** Seven bubbles, one after the other, up and swaying until each one bursts. */
function bubbles({ x }: Throw, from: number, to: number): Spot[] {
  const sizes = [0.8, 0.5, 1, 0.65, 0.9, 0.45, 0.75]
  return Array.from({ length: secs(4.2) }, (_, i) => {
    const bits: Bit[] = []
    sizes.forEach((size, k) => {
      const age = (i * BALL_STEP) / 1000 - k * 0.3
      const life = 1.7 + 0.25 * ((k * 3) % 4)
      if (age < 0 || age > life) return
      // bursting, it swells for a moment
      bits.push({ x: between(x + (((k * 5) % 7) - 3) * (0.8 + 0.6 * age) + 0.5 * Math.sin(3 * age + k), from, to), h: 0.05 + age * (0.34 + 0.05 * (k % 3)), size: size * Math.min(1, 0.4 + 2 * age) * (life - age < 0.08 ? 1.35 : 1) })
    })
    return { x, h: 0, bits }
  })
}
/** Three rockets that go up from the floor and burst in sparks, each a little after the other. */
function fireworks({ x }: Throw, from: number, to: number): Spot[] {
  const rockets = [{ at: 0, x: 0, top: 0.72 }, { at: 0.55, x: -9, top: 0.55 }, { at: 1, x: 8, top: 0.66 }]
  return Array.from({ length: secs(2.9) }, (_, i) => {
    const bits: Bit[] = []
    rockets.forEach((r, k) => {
      const age = (i * BALL_STEP) / 1000 - r.at
      const [rise, burn] = [0.55, 1.2]
      const mid = between(x + r.x, from, to)
      if (age < 0 || age > rise + burn) return
      if (age < rise) {
        const h = r.top * Math.sin(((age / rise) * Math.PI) / 2)
        bits.push({ x: mid, h, size: 0.2, tone: 'w' }, { x: mid, h: Math.max(0, h - 0.09), size: 0.13, tone: 'a' })
        return
      }
      const p = (age - rise) / burn
      for (let s = 0; s < 14; s++) {
        const turn = (s / 14) * 2 * Math.PI + k
        const reach = (s % 2 ? 1 : 0.6) * (1 - (1 - p) ** 3)
        bits.push({ x: mid + 4.4 * reach * Math.cos(turn), h: r.top + 0.52 * reach * Math.sin(turn) - 0.3 * p * p, size: 0.24 * (1 - 0.75 * p), tone: 'abcw'[(s + k) % 4]! })
      }
    })
    return { x, h: 0, bits }
  })
}
