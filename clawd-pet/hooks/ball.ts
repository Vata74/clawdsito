import { TRACKS } from './toy-tracks.ts'
import { FIRST_TOY, TOYS, type Moves } from './toys.ts'

/** The little ball, or other toy, Clawd chases along its lane: where it goes once thrown or kicked. Shared by the hooks module and the layer that draws it. */
export const BALL_STEP = 40
/** `x` in cells, `h` its height in parts of the lane, speeds per second; `n` tells one throw from the next; `out`, how it leaves for good: by the lane's end, or losing its air where it stops, up and away. */
export type Throw = { n: number; x: number; h: number; vx: number; vy: number; out?: 'side' | 'air'; toy?: string; look?: number; held?: Held }
/** Clawd has it first, as its move goes: `x`, the column of the middle of Clawd's canvas; `k`, cells for each pixel of it, less than 0 when it faces left; `px`, how big one is on screen; `tall`, the lane's height there. */
export type Held = { x: number; k: number; px: number; tall: number }
/** `size`: what is left of it as it loses its air, 1 when whole. `art`: which of its drawings. `bits`: the pieces of one that is many, instead of itself. */
/** `back`: it looks to the left, where the way it goes does not say so. */
export type Spot = { x: number; h: number; size?: number; art?: number; back?: boolean; bits?: Bit[] }
/** `tone`: which colour of its look, for a spark; without one, the whole drawing. `size` in parts of the toy's side. */
export type Bit = { x: number; h: number; size: number; tone?: string }
/** Every spot of a throw, one each BALL_STEP, until it lies still or has left. `from` and `to` are the lane's ends. */
export const BALL_OUT = 2 // cells past the lane's end where nothing of it shows any more
export function flight(thrown: Throw, from: number, to: number): Spot[] {
  const toy = TOYS[thrown.toy ?? FIRST_TOY] ?? TOYS[FIRST_TOY]!
  const { held } = thrown
  const many = toy.kind === 'burbujas' || toy.kind === 'fuegos'
  if (many && !thrown.out) return roll(thrown, from, to, toy.moves).map(s => ({ ...s, art: 1 }))
  const place = (at: readonly number[]) => (held
    ? { x: held.x + (at[0]! - 20) * held.k, h: ((40 - at[1]!) * held.px - toy.side / 2) / (held.tall - toy.side) }
    : { x: thrown.x + (at[0]! - 36) * 0.16, h: (34 - at[1]!) / 38 })
  if (!held) {
    if (many) return toy.kind === 'burbujas' ? bubbles(place, from, to) : fireworks(place([37, 40]).x, 1, from, to)
    return letGo(thrown, from, to)
  }
  const track = TRACKS[toy.move]!
  const slip = thrown.x - place(track[0]!).x // where it lay is not always right by the hand
  const steps = Math.ceil((track.length * 1000) / FPS / BALL_STEP)
  const before: Spot[] = Array.from({ length: steps }, (_, i) => {
    const n = Math.min(track.length - 1, Math.floor((i * BALL_STEP * FPS) / 1000))
    const at = track[n]
    if (!at) return { ...place(track[0]!), h: 0, bits: [] }
    const { x, h } = place(at)
    return { x: x + slip * Math.max(0, 1 - n / 4), h: Math.max(0, h), back: held.k < 0, ...(many ? { art: 1 } : at[2] ? { art: at[2] } : {}) }
  })
  if (toy.kind === 'galletita') return before
  if (toy.kind === 'burbujas') return [...before, ...bubbles(place, from, to)]
  if (toy.kind === 'fuegos') return [...before, ...fireworks(before.at(-1)!.x, Math.sign(held.k), from, to)]
  const { x, h } = before.at(-1)!
  // let go from up high, it needs less of a push
  return [...before, ...letGo({ ...thrown, x: between(x, from, to), h, vy: thrown.vy * (1 - 0.8 * Math.min(1, h)) }, from, to)]
}
const FPS = 12 // of Clawd's moves
function letGo(thrown: Throw, from: number, to: number): Spot[] {
  const toy = TOYS[thrown.toy ?? FIRST_TOY] ?? TOYS[FIRST_TOY]!
  switch (toy.kind) {
    case 'globo': return float(thrown, from, to)
    case 'avion': return nosed(glide(thrown, from, to))
    case 'galletita': return thrown.out ? crumbled(thrown) : roll(thrown, from, to, toy.moves)
    case 'laser': return dart(thrown, from, to)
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
  const roof = Math.max(1, h)
  const t = BALL_STEP / 1000
  const out: Spot[] = []
  for (let i = 0; i < (leaves ? 400 : 150); i++) {
    vy -= moves.fall * t
    h += vy * t
    x += vx * t
    if (h <= 0) { h = 0; vy = vy < -0.9 ? -moves.bounce * vy : 0; if (!leaves) vx *= moves.drag }
    if (h > roof) { h = roof; vy = 0 }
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
  const roof = Math.max(1, h)
  for (let i = 0; i < 150; i++) {
    speed += (-0.42 - speed) * 0.09
    h = Math.min(roof, h + speed * t)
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
    out.push({ x: mirrored(x + far * (1 - (1 - p) ** 1.6), from, to), h: i === n ? 0 : between(high + 0.12 * Math.sin(p * 5 * Math.PI) * (1 - p), 0, Math.max(1, h)) })
  }
  return out
}
/** The plane points where it goes: its second drawing climbs, the third comes down. */
const nosed = (path: Spot[]) => path.map((s, i) => {
  const [a, b] = [path[Math.max(0, i - 2)]!, path[Math.min(path.length - 1, i + 2)]!]
  const slope = (b.h - a.h) * 60 / Math.max(0.5, Math.abs(b.x - a.x) * 8)
  return i > path.length - 4 ? s : { ...s, art: slope > 0.3 ? 1 : slope < -0.3 ? 2 : 0 }
})
/** Nobody came for it: it goes little by little. */
const crumbled = ({ x, h }: Throw): Spot[] => [0, 1, 2].flatMap(art => Array.from({ length: secs(0.4) }, () => ({ x, h, art })))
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
type Place = (at: readonly number[]) => { x: number; h: number }
/** Bubbles out of the ring Clawd blows through. Three go where it will burst them, at the frame its hand gets there (tools/toy_moves.mjs); the rest, up and away. Times in frames since the first. */
const BURST = [{ from: 1, to: 16, at: [38, 14] }, { from: 4, to: 21, at: [28, 7] }, { from: 7, to: 27, at: [43, 25] }]
const LOOSE = [[0, 0.5, 34, 20], [2.5, 0.75, 52, 27], [4.5, 0.4, 16, 34], [6, 0.65, 66, 17], [8.5, 0.5, 42, 35], [10.5, 0.8, 58, 30]] as const
function bubbles(place: Place, from: number, to: number): Spot[] {
  const ring = [38, 29]
  return Array.from({ length: secs(3.6) }, (_, i) => {
    const now = (i * BALL_STEP * FPS) / 1000
    const bits: Bit[] = []
    const add = (at: number[], size: number) => { const { x, h } = place(at); bits.push({ x: between(x, from, to), h, size }) }
    for (const b of BURST) {
      const p = (now - b.from) / (b.to - b.from)
      if (p < 0 || p > 1) continue
      const ease = 1 - (1 - p) ** 2
      add([ring[0]! + (b.at[0]! - ring[0]!) * ease + 5 * Math.sin(p * Math.PI), ring[1]! + (b.at[1]! - ring[1]!) * p + 1.2 * Math.sin(p * 9)], 0.35 + 0.6 * Math.min(1, p * 4))
    }
    for (const [start, size, reach, up] of LOOSE) {
      const age = (now - start) / 26
      if (age < 0 || age > 1) continue
      add([ring[0]! + reach * (1 - (1 - age) ** 2) + 1.5 * Math.sin(8 * age + start), ring[1]! - up * age ** 1.15], size * Math.min(1, 0.4 + 6 * age) * (age > 0.96 ? 1.35 : 1))
    }
    return { x: 0, h: 0, bits }
  })
}
/** Three rockets: the one Clawd lit and two more ahead of it. Each goes up from the floor and bursts in sparks, a little after the other. */
function fireworks(x: number, way: number, from: number, to: number): Spot[] {
  const rockets = [{ at: 0, x: 0, top: 0.72 }, { at: 0.6, x: 12 * way, top: 0.56 }, { at: 1.15, x: 5 * way, top: 0.7 }]
  return Array.from({ length: secs(3) }, (_, i) => {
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
    return { x: 0, h: 0, bits }
  })
}

/** One stretch of going after a toy: wait until a moment (ms from now), or go to a column. */
export type Leg = { until: number } | { to: number; fast: boolean }
const LATE = Math.round(240 / BALL_STEP) // it takes Clawd this long to see what the toy does
const LOSES = 4 // cells it lets the toy get away before going after it again
/**
 * How Clawd goes after a toy on its way: always to where it sees it, never to where it will land, which it cannot know.
 * So it overruns when the toy turns back, and stops under one that hangs in the air. `gone`: how much of the way the toy
 * has done, in steps. `beside`: where Clawd stands to have a toy at hand. `turn`: what it takes to look the other way.
 */
export function pursue(path: readonly Spot[], gone: number, me: { x: number; facing: number; walk: number; run: number; turn: number }, beside: (toy: number, x: number) => number): Leg[] {
  const legs: Leg[] = []
  const last = path.length - 1
  let { x, facing } = me
  let going: { way: number; fast: boolean } | null = null
  let busy = 0
  for (let i = 0; ; i++) {
    const at = Math.max(0, gone + i - LATE)
    const goal = beside(path[Math.min(at, last)]!.x, x)
    const off = goal - x
    if (i < busy || gone + i < LATE) continue
    if (going) {
      x += going.way * Math.min((going.fast ? me.run : me.walk) * BALL_STEP, Math.max(0, off * going.way))
      const left = (goal - x) * going.way
      if (left > 0.01 && (going.fast || left <= 2 * LOSES)) continue
      legs.push({ to: x, fast: going.fast })
      going = null
    }
    const far = goal - x
    if (at >= last) return Math.abs(far) > 0.01 ? [...legs, { to: goal, fast: Math.abs(far) > 2 * LOSES }] : legs
    if (Math.abs(far) <= LOSES) continue
    const way = Math.sign(far)
    const pace = Math.abs(path[Math.min(at, last)]!.x - path[Math.max(0, Math.min(at, last) - 5)]!.x) / (5 * BALL_STEP)
    going = { way, fast: Math.abs(far) > 2 * LOSES || pace > me.walk }
    legs.push({ until: i * BALL_STEP })
    if (way !== facing) busy = i + Math.ceil(me.turn / BALL_STEP)
    facing = way
  }
}
