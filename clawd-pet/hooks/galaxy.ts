/**
 * La GALAXIA: un mapa de nueve por nueve con planetas, que se recorre en la nave. La de Epic RPG tiene
 * 800 por 800 y pide 5.000 viajes en el tiempo; esta, cinco. Corre también en el servidor, y no importa
 * nada de game.ts, que la usa a ella.
 */
const DAY = 86_400_000
const HOUR = 3_600_000
export const GALAXY = { travels: 5, size: 9, points: 15, daily: 3, fuel: 60, most: 20, bag: 20, fitted: 5, capsules: 100 } as const
/** La chance de que la cría traiga la nave: más viajes en el tiempo, más chance. */
export const shipChance = (travels: number) => (travels < GALAXY.travels ? 0 : Math.min(1, 0.2 + 0.1 * (travels - GALAXY.travels)))

// --- el mapa ---
export type World = 'asteroide' | 'planetoide' | 'volcanico' | 'helado' | 'toxico' | 'verde' | 'epico' | 'sol'
export type Mod = 'tamano' | 'suerte' | 'vida' | 'epico'
export const WORLDS: Record<World, { label: string; icon: string; haul: readonly [number, number]; mod?: Mod }> = {
  asteroide: { label: 'Asteroide', icon: 'asteroide', haul: [4, 8] },
  planetoide: { label: 'Planetoide', icon: 'planetoide', haul: [8, 14] },
  volcanico: { label: 'Planeta volcánico', icon: 'volcanico', haul: [15, 25], mod: 'tamano' },
  helado: { label: 'Planeta helado', icon: 'helado', haul: [15, 25], mod: 'suerte' },
  toxico: { label: 'Planeta tóxico', icon: 'toxico', haul: [15, 25], mod: 'vida' },
  verde: { label: 'Planeta verde', icon: 'verde', haul: [18, 28] },
  epico: { label: 'Planeta épico', icon: 'planetaepico', haul: [22, 34], mod: 'epico' },
  sol: { label: 'El Sol', icon: 'sol', haul: [0, 0] },
}
const PLANETS = ['volcanico', 'helado', 'toxico', 'verde'] as const
/** Un número de 0 a 1 que siempre es el mismo para los mismos datos. */
function dice(...seed: number[]) {
  let h = 2166136261
  for (const n of seed) { h = Math.imul(h ^ n, 16777619); h ^= h >>> 13 }
  h = Math.imul(h ^ (h >>> 16), 2246822507)
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296
}
export type Place = readonly [number, number]
const HOME: Place = [4, 4]
/** El Sol da una vuelta alrededor de la base cada doce horas. */
const ORBIT: readonly Place[] = [[4, 1], [6, 2], [7, 4], [6, 6], [4, 7], [2, 6], [1, 4], [2, 2]]
export const sunAt = (now: number): Place => ORBIT[Math.floor(now / (1.5 * HOUR)) % ORBIT.length]!
const isOrbit = (x: number, y: number) => ORBIT.some(([a, b]) => a === x && b === y)
const GLOBES: readonly Place[] = Array.from({ length: GALAXY.size ** 2 }, (_, i): Place => [i % GALAXY.size, Math.floor(i / GALAXY.size)])
  .filter(([x, y]) => !(x === HOME[0] && y === HOME[1]) && !isOrbit(x, y) && dice(x, y, 7) >= 0.24 && dice(x, y, 7) <= 0.42)
/** Los planetas épicos, uno o dos, cambian de lugar cada mes. */
const monthOf = (now: number) => { const d = new Date(now); return d.getUTCFullYear() * 12 + d.getUTCMonth() }
export function worldAt([x, y]: Place, now: number): World | null {
  const [a, b] = sunAt(now)
  if (x === a && y === b) return 'sol'
  if ((x === HOME[0] && y === HOME[1]) || isOrbit(x, y)) return null
  const n = dice(x, y, 7)
  if (n > 0.42) return null
  if (n < 0.13) return 'asteroide'
  if (n < 0.24) return 'planetoide'
  const month = monthOf(now)
  if (GLOBES.some((at, i) => at[0] === x && at[1] === y && (i === month % GLOBES.length || i === (month * 5 + 3) % GLOBES.length))) return 'epico'
  return PLANETS[GLOBES.findIndex(at => at[0] === x && at[1] === y) % PLANETS.length]!
}
export const isPlanet = (w: World | null) => !!w && w !== 'asteroide' && w !== 'planetoide' && w !== 'sol'
export const farFrom = (a: Place, b: Place) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])

// --- los módulos ---
export const MODS: Record<Mod, { label: string; icon: string; top: number; gives: string }> = {
  tamano: { label: 'Módulo de carga', icon: 'modulo', top: 20, gives: 'más cápsulas y oro al juntar' },
  suerte: { label: 'Módulo de suerte', icon: 'modulosuerte', top: 6, gives: 'de chance de no gastar la visita' },
  vida: { label: 'Módulo de escudo', icon: 'modulovida', top: 12, gives: 'de vida en los calabozos' },
  epico: { label: 'Módulo épico', icon: 'moduloepico', top: 25, gives: 'en lo que dan los demás' },
}
export type Fitting = { id: number; kind: Mod; n: number; fit: boolean }
/** Lo que suman los módulos puestos: los épicos mejoran a los otros, y la suerte no pasa del 30%. */
export function fitted(g: { mods: readonly Fitting[] }) {
  const sum = (kind: Mod) => g.mods.filter(m => m.fit && m.kind === kind).reduce((n, m) => n + m.n, 0)
  const times = 1 + sum('epico') / 100
  return { haul: (sum('tamano') * times) / 100, luck: Math.min(0.3, (sum('suerte') * times) / 100), life: Math.round(sum('vida') * times) }
}

/** `level`: el último calabozo vencido. `points`: las visitas que quedan. `took`: los lugares ya visitados en `day`. */
export type Galaxy = {
  at: [number, number]; fuel: number; points: number; level: number; capsules: number; gold: number
  day: number; took: number[]; mods: Fitting[]; last: number; run: Space | null
}
export const newGalaxy = (): Galaxy => ({ at: [...HOME], fuel: 20, points: GALAXY.points, level: 0, capsules: 0, gold: 0, day: 0, took: [], mods: [], last: 0, run: null })
const count = (n: unknown, most = 1e12) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.min(most, Math.floor(n)) : 0)
export const pointsTop = (g: { level: number }) => GALAXY.points + Math.floor(g.level / 5)
export function asGalaxy(g: any): Galaxy | null {
  if (!g || typeof g !== 'object') return null
  const spot = (n: unknown) => count(n, GALAXY.size - 1)
  const mods = (Array.isArray(g.mods) ? g.mods : []).filter((m: any) => count(m?.id) && Object.hasOwn(MODS, m.kind)).slice(0, GALAXY.bag + 1)
    .map((m: any) => ({ id: count(m.id), kind: m.kind as Mod, n: count(m.n, MODS[m.kind as Mod].top), fit: m.fit === true }))
  const level = count(g.level, GALAXY.most)
  return {
    at: [spot(g.at?.[0]), spot(g.at?.[1])], fuel: count(g.fuel, GALAXY.fuel), points: count(g.points, pointsTop({ level })), level, capsules: count(g.capsules), gold: count(g.gold),
    day: count(g.day), took: (Array.isArray(g.took) ? g.took : []).map((n: unknown) => count(n, 80)).slice(0, 81), mods, last: count(g.last), run: asSpace(g.run, true),
  }
}
export const spotOf = ([x, y]: Place) => y * GALAXY.size + x
const today = (now: number) => Math.floor(now / DAY)
export const tookToday = (g: Galaxy, at: Place, now: number) => g.day === today(now) && g.took.includes(spotOf(at))

/** Volar gasta un combustible por casillero. */
export function fly(g: Galaxy, to: Place): Galaxy | null {
  const far = farFrom(g.at, to)
  if (g.run || !far || far > g.fuel || to.some(n => !Number.isInteger(n) || n < 0 || n >= GALAXY.size)) return null
  return { ...g, at: [to[0], to[1]], fuel: g.fuel - far }
}
/** Juntar gasta una visita, y cada lugar da una vez por día. */
export function gather(g: Galaxy, now: number, random: () => number): { galaxy: Galaxy; capsules: number; gold: number; free: boolean } | null {
  const world = worldAt(g.at, now)
  if (!world || world === 'sol' || g.points < 1 || tookToday(g, g.at, now)) return null
  const { haul, luck } = fitted(g)
  const [low, high] = WORLDS[world].haul
  const capsules = Math.round((low + (high - low) * random()) * (1 + haul))
  const gold = Math.max(1, Math.round(capsules / 8))
  const free = random() < luck
  return { capsules, gold, free, galaxy: { ...g, capsules: g.capsules + capsules, gold: g.gold + gold, points: g.points - (free ? 0 : 1), day: today(now), took: [...(g.day === today(now) ? g.took : []), spotOf(g.at)] } }
}
/** Armar un módulo: cada planeta tiene el suyo, y uno de cada cuatro sale de otro tipo. */
export function produce(g: Galaxy, now: number, random: () => number): { galaxy: Galaxy; made: Fitting } | null {
  const world = worldAt(g.at, now)
  if (!isPlanet(world) || g.mods.length >= GALAXY.bag) return null
  const own = WORLDS[world!].mod
  const kinds = ['tamano', 'suerte', 'vida'] as const
  const kind = own && random() < 0.75 ? own : kinds[Math.min(2, Math.floor(random() * 3))]!
  const made = { id: g.last + 1, kind, n: Math.max(1, Math.round(MODS[kind].top * (0.2 + 0.8 * random() ** 1.6))), fit: false }
  return { made, galaxy: { ...g, last: made.id, mods: [...g.mods, made] } }
}
export function fitMod(g: Galaxy, id: number): Galaxy | null {
  const it = g.mods.find(m => m.id === id)
  if (!it || g.run || (!it.fit && g.mods.filter(m => m.fit).length >= GALAXY.fitted)) return null
  return { ...g, mods: g.mods.map(m => (m === it ? { ...m, fit: !m.fit } : m)) }
}
export function scrapMod(g: Galaxy, id: number): Galaxy | null {
  const it = g.mods.find(m => m.id === id)
  return it && !it.fit ? { ...g, gold: g.gold + 1, mods: g.mods.filter(m => m !== it) } : null
}
/** Lo que se compra con lingotes. */
export const GOLD_SHOP = {
  combustible: { label: '20 de combustible', icon: 'combustible', price: 4 },
  visita: { label: 'Una visita más', icon: 'nave', price: 10 },
  caja: { label: 'Caja extrema', icon: 'caja4', price: 25 },
} as const
export type GoldId = keyof typeof GOLD_SHOP
export const isGold = (id: unknown): id is GoldId => typeof id === 'string' && Object.hasOwn(GOLD_SHOP, id)

/** El combustible que sueltan los monstruos a quien tiene la nave. */
export const FUEL = { cazar: { chance: 0.15, n: 1 }, aventura: { chance: 1, n: 4 } } as const

// --- los calabozos: solo o de a dos, en un tablero de cinco por cinco ---
export type Role = 'ataca' | 'defiende'
export type Step = 'arriba' | 'abajo' | 'izquierda' | 'derecha' | 'atacar' | 'esperar'
const WAYS: Record<Exclude<Step, 'atacar' | 'esperar'>, Place> = { arriba: [0, -1], abajo: [0, 1], izquierda: [-1, 0], derecha: [1, 0] }
export const STEPS = ['arriba', 'abajo', 'izquierda', 'derecha', 'atacar', 'esperar'] as const
export const BOARD = 5
const DRAGON: Place = [2, 0]
export type Space = {
  kind: 'galaxia'; level: number; round: number; solo: boolean; foe: number
  pos: Record<Role, [number, number]>; life: Record<Role, number>; max: Record<Role, number>
  fires: [number, number][]; rocks: [number, number][]; hole: number
  picks: Partial<Record<Role, Step>>; text: string; end: '' | 'gana' | 'pierde'
}
export const spaceLife = (level: number, more: number) => 50 + 2 * level + more
export const newSpace = (level: number, more: Record<Role, number>, solo = false): Space => {
  const life = { ataca: spaceLife(level, more.ataca), defiende: solo ? 0 : spaceLife(level, more.defiende) }
  return { kind: 'galaxia', level, round: 1, solo, foe: dragonLife(level), pos: { ataca: [1, 4], defiende: [3, 4] }, life, max: { ...life }, fires: [], rocks: [], hole: -1, picks: {}, text: '', end: '' }
}
export const isSpace = (state: any): state is Space => state?.kind === 'galaxia'
/** `alone`: el que se juega solo y va en la partida; si no, el que comparten dos. */
export function asSpace(s: any, alone = false): Space | null {
  if (!isSpace(s) || (alone && (s.end || !count(s.life?.ataca)))) return null
  const spot = (p: any): [number, number] => [count(p?.[0], BOARD - 1), count(p?.[1], BOARD - 1)]
  const many = (list: any) => (Array.isArray(list) ? list.slice(0, 25).map(spot) : [])
  return {
    kind: 'galaxia', level: Math.max(1, count(s.level, GALAXY.most)), round: Math.max(1, count(s.round)), solo: alone, foe: Math.max(alone ? 1 : 0, count(s.foe, 999)),
    pos: { ataca: spot(s.pos?.ataca), defiende: spot(s.pos?.defiende) }, life: { ataca: count(s.life?.ataca, 999), defiende: alone ? 0 : count(s.life?.defiende, 999) }, max: { ataca: count(s.max?.ataca, 999), defiende: alone ? 0 : count(s.max?.defiende, 999) },
    fires: many(s.fires), rocks: many(s.rocks), hole: s.hole === 0 || s.hole === 4 ? s.hole : -1, picks: {}, text: typeof s.text === 'string' ? s.text : '', end: '',
  }
}
const same = (a: Place, b: Place) => a[0] === b[0] && a[1] === b[1]
export const nearDragon = ([x, y]: Place) => Math.max(Math.abs(x - DRAGON[0]), Math.abs(y - DRAGON[1])) === 1
export const canStep = (s: Space, role: Role, step: Step) => {
  if (s.end || s.picks[role] || s.life[role] <= 0) return false
  if (step === 'esperar') return true
  if (step === 'atacar') return nearDragon(s.pos[role])
  const [x, y] = [s.pos[role][0] + WAYS[step][0], s.pos[role][1] + WAYS[step][1]]
  return x >= 0 && x < BOARD && y >= 0 && y < BOARD && !same([x, y], DRAGON)
}
export const isStep = (step: unknown): step is Step => STEPS.includes(step as Step)
/** Cuánto cae por ronda y por columna. */
export const rain = (level: number) => ({ fire: 0.18 + 0.015 * level, rock: 0.03 + 0.006 * level, hole: level >= 5 ? 0.08 : 0 })
export const fireHit = (level: number) => 10 + Math.round(0.7 * level)
/** La vida del dragón: cada golpe del que ataca saca 50; el del que defiende, 25. */
export const dragonLife = (level: number) => 100 + 50 * Math.floor(level / 10)
/** Lo que elige uno; cuando ya eligieron todos los que quedan en pie, se juega la ronda. */
export function pickStep(s: Space, role: Role, step: Step, random: () => number): Space | null {
  if (!canStep(s, role, step)) return null
  const next = { ...s, picks: { ...s.picks, [role]: step } }
  return (['ataca', 'defiende'] as const).every(r => next.life[r] <= 0 || next.picks[r]) ? playSpace(next, random) : next
}
const NAMES: Record<Role, string> = { ataca: 'El que ataca', defiende: 'El que defiende' }
/** Primero se mueven los dos y después cae todo un lugar. */
function playSpace(old: Space, random: () => number): Space {
  const s: Space = { ...old, pos: { ...old.pos }, life: { ...old.life }, picks: {}, round: old.round + 1 }
  const said: string[] = []
  const who = (r: Role) => (s.solo ? 'Clawd' : NAMES[r])
  const roles = (['ataca', 'defiende'] as const).filter(r => old.life[r] > 0)
  let struck = false
  for (const r of roles) {
    const step = old.picks[r]!
    if (step === 'atacar') {
      const dealt = r === 'ataca' ? 50 : 25
      s.foe = Math.max(0, s.foe - dealt); struck = true
      said.push(`${who(r)} le sacó ${dealt} al dragón.`)
    } else if (step !== 'esperar') {
      const to: [number, number] = [s.pos[r][0] + WAYS[step][0], s.pos[r][1] + WAYS[step][1]]
      const other = r === 'ataca' ? 'defiende' : 'ataca'
      // dos no entran en el mismo lugar: el segundo se queda
      if (s.life[other] > 0 && same(to, s.pos[other])) said.push(`${who(r)} no pudo pasar.`)
      else s.pos[r] = to
    }
  }
  if (!s.foe) return { ...s, end: 'gana', text: `${said.join(' ')} ¡Cayó el dragón!` }
  // el golpe los manda a los dos a cualquier lugar de abajo
  if (struck) {
    const free = [0, 1, 2, 3, 4].flatMap(x => [3, 4].map(y => [x, y] as [number, number]))
    for (const r of roles) s.pos[r] = free.splice(Math.min(free.length - 1, Math.floor(random() * free.length)), 1)[0]!
    said.push(roles.length > 1 ? 'El dragón los mandó lejos.' : 'El dragón lo mandó lejos.')
  }
  const { fire, rock, hole } = rain(s.level)
  if (s.hole >= 0 && random() < 0.2) s.hole = -1
  else if (s.hole < 0 && random() < hole) s.hole = random() < 0.5 ? 0 : 4
  const down = (list: readonly [number, number][]) => list.map(([x, y]) => [x, y + 1] as [number, number]).filter(([x, y]) => y < BOARD && x !== s.hole)
  s.fires = down(s.fires); s.rocks = down(s.rocks)
  for (let x = 0; x < BOARD; x++) {
    // debajo de un agujero negro no cae nada; en la columna del dragón, cae desde abajo de él
    if (x === s.hole) continue
    const top: [number, number] = [x, x === DRAGON[0] ? 1 : 0]
    if (random() < fire) s.fires.push(top)
    else if (random() < rock) s.rocks.push(top)
  }
  for (const r of roles) {
    if (s.hole >= 0 && same(s.pos[r], [s.hole, 0])) { s.life[r] = 0; said.push(`A ${who(r)[0]!.toLowerCase()}${who(r).slice(1)} se lo tragó el agujero negro.`.replace('A el', 'Al')); continue }
    if (s.fires.some(f => same(f, s.pos[r]))) { const lost = Math.round(fireHit(s.level) * (r === 'ataca' ? 1 : 0.5)); s.life[r] = Math.max(0, s.life[r] - lost); said.push(`El fuego le sacó ${lost} ${s.solo ? 'a Clawd' : r === 'ataca' ? 'al que ataca' : 'al que defiende'}.`) }
    if (s.rocks.some(f => same(f, s.pos[r]))) { const lost = Math.ceil(s.life[r] / 2); s.life[r] -= lost; s.pos[r] = [s.pos[r][0], BOARD - 1]; said.push(`Un meteorito le sacó ${lost} ${s.solo ? 'a Clawd' : r === 'ataca' ? 'al que ataca' : 'al que defiende'}.`) }
  }
  // el meteorito puede haber empujado a uno encima del otro
  if (s.life.ataca > 0 && s.life.defiende > 0 && same(s.pos.ataca, s.pos.defiende)) s.pos.defiende = [(s.pos.ataca[0] + 1) % BOARD, s.pos.ataca[1]]
  s.text = said.join(' ')
  return s.life.ataca > 0 || s.life.defiende > 0 ? s : { ...s, end: 'pierde', text: `${s.text} No quedó nadie en pie.` }
}
/** Lo que deja un calabozo; solo, la mitad. */
export const spacePrize = (level: number, solo: boolean) => ({ capsules: Math.round((12 + 3 * level) * (solo ? 0.5 : 1)), gold: Math.max(1, Math.round((3 + level / 2) * (solo ? 0.5 : 1))), epic: level % 5 === 0 ? 15 : 2 })
