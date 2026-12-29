/**
 * El verano, desde el 6 de enero y por tres semanas, como en Epic RPG pero a la escala de unos pocos amigos: cocos,
 * palmeras, surf, tablas, tragos, la tortuga y el torneo de colores. Corre también en el servidor. No importa nada
 * de game.ts, que lo usa a él.
 */
import { weekOf } from './guild.ts'
import type { Items } from './world.ts'

const HOUR = 3_600_000
const dayOf = (now: number) => Math.floor((now - 3 * HOUR) / (24 * HOUR))
export const isSummer = (party: { id: string } | null) => party?.id === 'verano'

// --- los tragos ---
type SipBoost = 'coins' | 'xp' | 'work' | 'boxes' | 'career' | 'sun' | 'drops' | 'farm'
type Sip = { label: string; icon: string; ms: number; about: string; cocos: number; epic?: number; items?: Items; gives: Partial<Record<SipBoost, number>> }
export const COLORS = ['azul', 'verde', 'rosa', 'amarillo'] as const
export type Color = (typeof COLORS)[number]
/** Los cuatro de colores, y los que no eligen equipo. Los efectos y lo que duran son los de Epic RPG. */
export const SIPS = {
  azul: { label: 'Trago azul', icon: 'tragoazul', ms: 2 * HOUR, about: '30% más cocos y palmeras', cocos: 3, items: { pez: 2 }, gives: { sun: 0.3 } },
  verde: { label: 'Trago verde', icon: 'tragoverde', ms: 2 * HOUR, about: '25% más al trabajar', cocos: 3, items: { epico: 1, pez: 1 }, gives: { work: 0.25 } },
  rosa: { label: 'Trago rosa', icon: 'tragorosa', ms: 2 * HOUR, about: '20% más cajas al pelear', cocos: 3, items: { caja1: 1 }, gives: { boxes: 0.2 } },
  amarillo: { label: 'Trago amarillo', icon: 'tragoamarillo', ms: 2 * HOUR, about: '50% más monedas y experiencia al pelear', cocos: 3, epic: 1, items: { manzana: 3 }, gives: { coins: 0.5, xp: 0.5 } },
  coco: { label: 'Coco cortado', icon: 'coco', ms: 2 * 60_000, about: 'Cura 5 de vida, y por 2 minutos da 5% más monedas y experiencia', cocos: 1, gives: { coins: 0.05, xp: 0.05 } },
  refuerzo: { label: 'Refuerzo de verano', icon: 'sol', ms: 4 * HOUR, about: '40% más al trabajar, 25% más experiencia y 15% más en los oficios', cocos: 25, gives: { work: 0.4, xp: 0.25, career: 0.15 } },
} as const satisfies Record<string, Sip>
export type SipId = keyof typeof SIPS
export const SIP_NAMES = Object.keys(SIPS) as SipId[]
export const isSip = (id: unknown): id is SipId => typeof id === 'string' && Object.hasOwn(SIPS, id)
export const isColorSip = (id: unknown): id is Color => COLORS.includes(id as Color)
/** La clave con la que queda en uso, junto a las pociones de alquimia. */
export const sipKey = (id: string) => `sol-${id}`
/** La fiesta de playa: 10% de todo, más horas cuanta más gente. */
export const BEACH = { cocos: 3, palmas: 10, hours: [2, 6, 12, 24], gives: { boxes: 0.1, drops: 0.1, work: 0.1, farm: 0.1 } } as const
export const beachHours = (people: number) => BEACH.hours[Math.max(0, Math.min(BEACH.hours.length, people) - 1)]!
export const sipBoost = (key: string, kind: string): number =>
  ((key === 'sol-playa' ? BEACH.gives : isSip(key.slice(4)) && key.startsWith('sol-') ? SIPS[key.slice(4) as SipId].gives : {}) as Record<string, number>)[kind] ?? 0

// --- el surf ---
/** Tres olas, cada una con dos maneras de correrla: la más arriesgada paga más. */
export const STUNTS = {
  logica: { label: 'Esperar la ola justa', chance: 0.8, pay: 1 },
  defensiva: { label: 'Remar bajito', chance: 0.7, pay: 1.5 },
  iniciativa: { label: 'Meterse de una', chance: 0.55, pay: 2.3 },
  creativa: { label: 'Probar una pirueta', chance: 0.4, pay: 3.5 },
} as const
export type Trick = keyof typeof STUNTS
const TRICK_NAMES = Object.keys(STUNTS) as Trick[]
export const isTrick = (id: unknown): id is Trick => typeof id === 'string' && Object.hasOwn(STUNTS, id)
export const SURF = { rounds: 3, coins: 40, top: 0.95 } as const
export const SURFBOARDS: Record<string, { label: string; icon: string; trick: Trick | ''; plus: number; palmas: number; megas: number }> = {
  verde: { label: 'Tabla verde', icon: 'tablaverde', trick: 'logica', plus: 0.2, palmas: 12, megas: 0 },
  azul: { label: 'Tabla azul', icon: 'tablaazul', trick: 'defensiva', plus: 0.2, palmas: 12, megas: 0 },
  amarilla: { label: 'Tabla amarilla', icon: 'tablaamarilla', trick: 'iniciativa', plus: 0.2, palmas: 12, megas: 0 },
  rosa: { label: 'Tabla rosa', icon: 'tablarosa', trick: 'creativa', plus: 0.2, palmas: 12, megas: 0 },
  mega: { label: 'Tabla MEGA', icon: 'tablamega', trick: '', plus: 0.15, palmas: 20, megas: 3 },
}
export type Surf = { round: number; ways: [Trick, Trick]; cocos: number; coins: number }
export type Summer = {
  year: number; palmas: number; megas: number; tables: string[]; surf: Surf | null
  /** El equipo de cada semana, y las semanas del torneo ya cobradas. */
  teams: Record<string, string>; paid: number[]
  chores: { day: number; week: number; d: Record<string, number>; w: Record<string, number>; paid: string[] }
  made: Record<Goal, number>; turtle: boolean
}
export const TURTLE = { olas: { n: 15, text: 'Pasar 15 olas' }, tragos: { n: 6, text: 'Tomar 6 tragos' }, palmas: { n: 40, text: 'Juntar 40 palmeras' }, cocos: { n: 150, text: 'Juntar 150 cocos' } } as const
export type Goal = keyof typeof TURTLE
export const GOAL_NAMES = Object.keys(TURTLE) as Goal[]
export const turtleReady = (s: Summer) => !s.turtle && GOAL_NAMES.every(id => s.made[id] >= TURTLE[id].n)
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const counts = (raw: any) => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {}).filter(([, n]) => count(n)).map(([id, n]) => [id, count(n)])) as Record<string, number>
const fresh = (year: number): Summer => ({ year, palmas: 0, megas: 0, tables: [], surf: null, teams: {}, paid: [], chores: { day: 0, week: 0, d: {}, w: {}, paid: [] }, made: { olas: 0, tragos: 0, palmas: 0, cocos: 0 }, turtle: false })
export function asSummer(raw: any): Summer | null {
  if (!raw || typeof raw !== 'object' || !count(raw.year)) return null
  const f = raw.surf
  return {
    year: count(raw.year), palmas: count(raw.palmas), megas: count(raw.megas), tables: Object.keys(SURFBOARDS).filter(id => Array.isArray(raw.tables) && raw.tables.includes(id)),
    surf: f && Array.isArray(f.ways) && f.ways.length === 2 && f.ways.every(isTrick) ? { round: Math.min(SURF.rounds - 1, count(f.round)), ways: [f.ways[0], f.ways[1]], cocos: count(f.cocos), coins: count(f.coins) } : null,
    teams: Object.fromEntries(Object.entries(raw.teams && typeof raw.teams === 'object' ? raw.teams : {}).filter(([, id]) => isColorSip(id))) as Record<string, string>,
    paid: (Array.isArray(raw.paid) ? raw.paid : []).filter((n: unknown) => count(n)),
    chores: { day: count(raw.chores?.day), week: count(raw.chores?.week), d: counts(raw.chores?.d), w: counts(raw.chores?.w), paid: (Array.isArray(raw.chores?.paid) ? raw.chores.paid : []).filter((id: unknown) => typeof id === 'string' && Object.hasOwn(SUNS, id)) },
    made: Object.fromEntries(GOAL_NAMES.map(id => [id, count(raw.made?.[id])])) as Summer['made'], turtle: raw.turtle === true,
  }
}
/** El verano de este año; el de otro no cuenta. */
export const summerIn = (game: { summer: Summer | null }, year: number): Summer => (game.summer?.year === year ? game.summer : fresh(year))
export const teamOf = (s: Summer | null, now: number) => s?.teams[weekOf(now)] ?? ''
export const trickChance = (s: Summer, id: Trick) => Math.min(SURF.top, STUNTS[id].chance + s.tables.reduce((sum, t) => sum + (SURFBOARDS[t]!.trick === id || !SURFBOARDS[t]!.trick ? SURFBOARDS[t]!.plus : 0), 0))
export function twoTricks(random: () => number): [Trick, Trick] {
  const first = Math.min(3, Math.floor(random() * 4))
  return [TRICK_NAMES[first]!, TRICK_NAMES[(first + 1 + Math.min(2, Math.floor(random() * 3))) % 4]!]
}
/** Lo que deja una ola pasada; la última vale el triple que la primera. */
export const wavePay = (id: Trick, round: number, area: number) => ({ cocos: Math.round(2 * STUNTS[id].pay * (round + 1)), coins: Math.round(SURF.coins * area ** 3 * STUNTS[id].pay) })

// --- las tareas ---
export const SUNS: Record<string, { span: 'd' | 'w'; act: string; n: number; text: string; cocos: number; megas?: number }> = {
  cazarHoy: { span: 'd', act: 'cazar', n: 10, text: 'Cazar 10 veces', cocos: 6 },
  trabajarHoy: { span: 'd', act: 'trabajar', n: 8, text: 'Trabajar 8 veces', cocos: 6 },
  surfHoy: { span: 'd', act: 'surfear', n: 2, text: 'Surfear 2 veces', cocos: 8 },
  surfSemana: { span: 'w', act: 'surfear', n: 8, text: 'Surfear 8 veces', cocos: 20, megas: 1 },
  tragoSemana: { span: 'w', act: 'trago', n: 4, text: 'Tomar 4 tragos', cocos: 15 },
  aventuraSemana: { span: 'w', act: 'aventura', n: 10, text: 'Salir 10 veces de aventura', cocos: 20 },
  misionSemana: { span: 'w', act: 'cobrarMision', n: 4, text: 'Cumplir 4 misiones', cocos: 20 },
}
/** Las tareas al día de hoy: lo de ayer o de la semana pasada ya no cuenta. */
export function sunsOf(s: Summer, now: number): Summer['chores'] {
  const [day, week] = [dayOf(now), weekOf(now)]
  const { chores: c } = s
  const live = { d: c.day === day, w: c.week === week }
  return { day, week, d: live.d ? c.d : {}, w: live.w ? c.w : {}, paid: c.paid.filter(id => live[SUNS[id]!.span]) }
}
export function countSun(s: Summer, act: string, now: number): Summer {
  if (!Object.values(SUNS).some(c => c.act === act)) return s
  const c = sunsOf(s, now)
  const more = (n: Record<string, number>) => ({ ...n, [act]: (n[act] ?? 0) + 1 })
  return { ...s, chores: { ...c, d: more(c.d), w: more(c.w) } }
}
export const sunAt = (c: Summer['chores'], id: string) => Math.min(SUNS[id]!.n, c[SUNS[id]!.span][SUNS[id]!.act] ?? 0)
export const sunsReady = (s: Summer, now: number) => { const c = sunsOf(s, now); return Object.keys(SUNS).filter(id => !c.paid.includes(id) && sunAt(c, id) >= SUNS[id]!.n) }

// --- el torneo de colores ---
/** Olas pasadas y caídas de cada equipo en la semana. Gana el que menos se cae; hacen falta dos equipos. */
export type Tides = Partial<Record<Color, { olas: number; caidas: number }>>
export function bestTeam(tides: Tides): Color | '' {
  const teams = COLORS.filter(id => (tides[id]?.olas ?? 0) + (tides[id]?.caidas ?? 0) > 0)
  if (teams.length < 2) return ''
  const falls = (id: Color) => tides[id]!.caidas / (tides[id]!.olas + tides[id]!.caidas)
  return teams.sort((a, b) => falls(a) - falls(b) || tides[b]!.olas - tides[a]!.olas)[0]!
}
export const TEAM_PRIZE = { won: { megas: 3, epic: 10 }, lost: { megas: 1, epic: 2 } } as const
/** Lo que da ser de cada equipo esa semana. */
export const PERKS: Record<Color, string> = { azul: 'los tragos duran el doble', verde: 'el surf da el doble de cocos', rosa: 'todo sale 30% menos cocos', amarillo: 'las tareas dan el doble' }
/** La semana pasada, si jugó y no la cobró. */
export const teamDue = (s: Summer | null, now: number) => { const week = weekOf(now) - 1; return s && s.teams[week] && !s.paid.includes(week) ? { week, team: s.teams[week] as Color } : null }
