/**
 * Las tres fiestas que se juegan enteras, además del verano y la Navidad: Los enamorados, Pascua y la Noche de brujas,
 * como en Epic RPG pero a la escala de unos pocos amigos. Acá van las reglas y los números; las jugadas, en
 * fairground.ts. Corre también en el servidor. No importa nada de game.ts, que lo usa a él.
 */
import { weekOf } from './guild.ts'
import type { Items } from './world.ts'

const HOUR = 3_600_000
const dayOf = (now: number) => Math.floor((now - 3 * HOUR) / (24 * HOUR))
export const FAIRS = ['amor', 'pascua', 'brujas'] as const
export type FairId = (typeof FAIRS)[number]
export const isFair = (id: unknown): id is FairId => FAIRS.includes(id as FairId)

// --- las mejoras, que quedan en uso junto a las pociones de alquimia ---
type Up = { label: string; icon: string; ms: number; about: string; gives: Partial<Record<string, number>> }
export const UPS = {
  amor: { label: 'Refuerzo de amor', icon: 'corazon', ms: 2 * HOUR, about: '15% más experiencia, 10% más al trabajar, 5% más en los oficios y 50 más de vida', gives: { xp: 0.15, work: 0.1, career: 0.05, life: 50 } },
  pascua: { label: 'Refuerzo de Pascua', icon: 'huevo', ms: 2 * HOUR, about: '40 más de defensa, 40% más de la huerta y 15% más experiencia', gives: { defense: 40, farm: 0.4, xp: 0.15 } },
  brujas: { label: 'Refuerzo de brujas', icon: 'calabaza', ms: 4 * HOUR, about: '35% más hallazgos, 25% más experiencia y cajas, y 10% más en los oficios', gives: { drops: 0.35, xp: 0.25, boxes: 0.25, career: 0.1 } },
  bendicion: { label: 'Bendición del conejo', icon: 'huevoredondo', ms: 7 * 24 * HOUR, about: '60% más monedas y experiencia, y 35% más cajas y hallazgos', gives: { coins: 0.6, xp: 0.6, boxes: 0.35, drops: 0.35 } },
  pelea: { label: 'Yema picante', icon: 'espada', ms: 2 * HOUR, about: 'El doble de monedas y experiencia al pelear', gives: { coins: 1, xp: 1 } },
  huerta: { label: 'Yema verde', icon: 'zanahoria', ms: 4 * HOUR, about: '75% más al trabajar y en la huerta', gives: { work: 0.75, farm: 0.75 } },
  cajas: { label: 'Yema dulce', icon: 'caja3', ms: 3 * HOUR, about: 'El doble de cajas y hallazgos al pelear', gives: { boxes: 1, drops: 1 } },
} as const satisfies Record<string, Up>
export type UpId = keyof typeof UPS
export const UP_PRICE = 20
/** Las tres del huevo cuadrado: se elige una. */
export const YOLKS = ['pelea', 'huerta', 'cajas'] as const
export const upKey = (id: UpId) => `feria-${id}`
export const upBoost = (key: string, kind: string): number =>
  key.startsWith('feria-') && Object.hasOwn(UPS, key.slice(6)) ? ((UPS[key.slice(6) as UpId].gives as Record<string, number>)[kind] ?? 0) : 0

// --- lo que se guarda ---
export type Side = (typeof SIDES)[number]
export type Bunny = { hunger: number; joy: number; left: number }
/** `n`: lo que tiene. `made`: lo que hizo, para la misión. `foe`: hasta qué vuelta del jefe de todos cobró. */
export type Fair = {
  id: FairId; year: number; n: Record<string, number>; made: Record<string, number>; pet: boolean; foe: number; horn: number
  chores: { day: number; week: number; d: Record<string, number>; w: Record<string, number>; paid: string[] }
  bunny: Bunny | null; bat: { step: number; hits: number; side: Side } | null
}
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const counts = (raw: any) => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {}).filter(([, n]) => count(n)).map(([id, n]) => [id, count(n)])) as Record<string, number>
const fresh = (id: FairId, year: number): Fair => ({ id, year, n: {}, made: {}, pet: false, foe: 0, horn: 0, chores: { day: 0, week: 0, d: {}, w: {}, paid: [] }, bunny: null, bat: null })
export function asFair(raw: any): Fair | null {
  if (!raw || typeof raw !== 'object' || !isFair(raw.id) || !count(raw.year)) return null
  const known = CHORES_OF[raw.id as FairId]
  return {
    id: raw.id, year: count(raw.year), n: counts(raw.n), made: counts(raw.made), pet: raw.pet === true, foe: count(raw.foe), horn: count(raw.horn),
    chores: { day: count(raw.chores?.day), week: count(raw.chores?.week), d: counts(raw.chores?.d), w: counts(raw.chores?.w), paid: (Array.isArray(raw.chores?.paid) ? raw.chores.paid : []).filter((id: unknown) => typeof id === 'string' && Object.hasOwn(known, id)) },
    bunny: raw.bunny && typeof raw.bunny === 'object' ? { hunger: Math.min(100, count(raw.bunny.hunger)), joy: Math.min(100, count(raw.bunny.joy)), left: Math.min(BUNNY.turns, count(raw.bunny.left)) } : null,
    bat: raw.bat && SIDES.includes(raw.bat.side) ? { step: Math.min(BAT.rounds - 1, count(raw.bat.step)), hits: Math.min(BAT.rounds, count(raw.bat.hits)), side: raw.bat.side } : null,
  }
}
/** La de este año; la de otra fiesta o de otro año no cuenta. */
export const fairIn = (game: { fair: Fair | null }, id: FairId, year: number): Fair => (game.fair?.id === id && game.fair.year === year ? game.fair : fresh(id, year))

// --- la misión, que da la mascota ---
export const QUESTS: Record<FairId, Record<string, { n: number; text: string }>> = {
  amor: { compartir: { n: 8, text: 'Compartir amor 8 veces' }, fichas: { n: 120, text: 'Juntar 120 corazones' }, maquina: { n: 4, text: 'Jugar 4 veces en la máquina' } },
  pascua: { domar: { n: 4, text: 'Domar 4 conejos' }, dorados: { n: 6, text: 'Juntar 6 huevos dorados' }, fichas: { n: 120, text: 'Juntar 120 huevos' } },
  brujas: { bu: { n: 8, text: 'Asustar 8 veces' }, pergamino: { n: 3, text: 'Leer 3 pergaminos' }, fichas: { n: 120, text: 'Juntar 120 calabazas' } },
}
export const questReady = (f: Fair) => !f.pet && Object.entries(QUESTS[f.id]).every(([what, it]) => (f.made[what] ?? 0) >= it.n)

// --- las tareas ---
export type Task = { span: 'd' | 'w'; act: string; n: number; text: string; pay: number }
const common: Record<string, Task> = {
  cazarHoy: { span: 'd', act: 'cazar', n: 10, text: 'Cazar 10 veces', pay: 6 },
  trabajarHoy: { span: 'd', act: 'trabajar', n: 8, text: 'Trabajar 8 veces', pay: 6 },
  aventuraSemana: { span: 'w', act: 'aventura', n: 10, text: 'Salir 10 veces de aventura', pay: 20 },
  misionSemana: { span: 'w', act: 'cobrarMision', n: 4, text: 'Cumplir 4 misiones', pay: 20 },
}
export const CHORES_OF: Record<FairId, Record<string, Task>> = {
  amor: { ...common, propiaHoy: { span: 'd', act: 'compartirAmor', n: 3, text: 'Compartir amor 3 veces', pay: 8 }, propiaSemana: { span: 'w', act: 'compartirAmor', n: 12, text: 'Compartir amor 12 veces', pay: 25 } },
  pascua: { ...common, propiaHoy: { span: 'd', act: 'cultivar', n: 4, text: 'Cultivar 4 veces', pay: 8 }, propiaSemana: { span: 'w', act: 'domado', n: 4, text: 'Domar 4 conejos', pay: 25 } },
  brujas: { ...common, propiaHoy: { span: 'd', act: 'bu', n: 2, text: 'Asustar 2 veces', pay: 8 }, propiaSemana: { span: 'w', act: 'bu', n: 8, text: 'Asustar 8 veces', pay: 25 } },
}
/** Las tareas al día de hoy: lo de ayer o de la semana pasada ya no cuenta. */
export function tasksOf(f: Fair, now: number): Fair['chores'] {
  const [day, week, { chores: c }] = [dayOf(now), weekOf(now), f]
  const live = { d: c.day === day, w: c.week === week }
  return { day, week, d: live.d ? c.d : {}, w: live.w ? c.w : {}, paid: c.paid.filter(id => live[CHORES_OF[f.id][id]!.span]) }
}
export function countTask(f: Fair, act: string, now: number): Fair {
  if (!Object.values(CHORES_OF[f.id]).some(t => t.act === act)) return f
  const c = tasksOf(f, now)
  const more = (n: Record<string, number>) => ({ ...n, [act]: (n[act] ?? 0) + 1 })
  return { ...f, chores: { ...c, d: more(c.d), w: more(c.w) } }
}
export const taskAt = (c: Fair['chores'], t: Task) => Math.min(t.n, c[t.span][t.act] ?? 0)
export const tasksReady = (f: Fair, now: number) => { const c = tasksOf(f, now); return Object.entries(CHORES_OF[f.id]).filter(([id, t]) => !c.paid.includes(id) && taskAt(c, t) >= t.n).map(([id]) => id) }

// --- Los enamorados ---
/** Compartir solo da poco; con un amigo, más, y con la pareja, más todavía. La otra persona también se lleva. */
export const LOVE = { alone: 2, friend: 5, spouse: 8, other: 3, wolf: 0.02, wolfPay: 10, flirt: 10, flirtWins: 0.7, flirtTop: 9 } as const
export const TOKEN = { epic: 15, items: { galletita: 80, caja4: 3 } as Items, friendEpic: 5, friendItems: { galletita: 20 } as Items } as const
// --- la máquina, en Los enamorados y en Pascua ---
export const REEL = { cost: 5, odds: [[0.04, 60], [0.14, 15], [0.38, 6]] } as const
/** Los tres dibujos y lo que paga: tres iguales, lo grande; dos iguales, algo. */
export function spin(random: () => number): { pay: number; best: boolean } {
  const at = random()
  const pay = REEL.odds.find(([chance]) => at < chance)?.[1] ?? 0
  return { pay, best: pay === REEL.odds[0][1] }
}

// --- Pascua ---
export const BUNNY = { chance: 0.05, carrot: 0.002, carrots: 30, turns: 6, pay: 6, spare: 2, horn: 0.35 } as const
export const bunnyChance = (f: Fair) => BUNNY.chance + BUNNY.carrot * Math.min(BUNNY.carrots, f.n.zanahorias ?? 0)
export const newBunny = (random: () => number): Bunny => ({ hunger: 40 + Math.floor(41 * random()), joy: 10 + Math.floor(31 * random()), left: BUNNY.turns })
/** Contento y sin hambre, se deja seguro. */
export const tameChance = (b: Bunny) => Math.max(0.05, Math.min(1, (b.joy - b.hunger + 15) / 100))
export const ROUND_EGGS = { need: 7, chance: 0.025 } as const
export const BLESSINGS = [
  { label: '25 monedas épicas', icon: 'epica', epic: 25 },
  { label: '2 cajas ultra', icon: 'caja5', items: { caja5: 2 } as Items },
  { label: '3 deseos', icon: 'estrella', wishes: 3 },
] as const satisfies readonly { label: string; icon: string; epic?: number; items?: Items; wishes?: number }[]

// --- la Noche de brujas ---
export const BOO = { chance: 0.7, pay: [8, 14], ghost: 1.3, potion: 0.35, broom: 0.12 } as const
export const ORBS = { need: 4, chance: 0.3, bell: 0.01, bells: 20, horse: 0.05 } as const
export const GHOST = 30
export const SIDES = ['adelante', 'izquierda', 'derecha', 'atras'] as const
/** Con qué se frena según de dónde viene. */
export const REPLIES = { adelante: 'Bazuca', izquierda: 'Calabaza', derecha: 'Atacar', atras: 'Esquivar' } as const satisfies Record<Side, string>
export const FROM_SIDE = { adelante: 'Viene de frente', izquierda: 'Aletea por la izquierda', derecha: 'Se tira por la derecha', atras: 'Lo oye a sus espaldas' } as const satisfies Record<Side, string>
export const BAT = { rounds: 3, pay: [5, 15, 30, 50] } as const
export const sideAt = (random: () => number): Side => SIDES[Math.min(3, Math.floor(4 * random()))]!
/** La escoba: casi siempre lo lleva a la próxima área, sin pasar por el dragón. Hasta el área 10. */
export const BROOM = { one: 0.7, two: 0.15, top: 10 } as const
export const NAP = HOUR

// --- el jefe de todos: lo que tira cada uno se suma en el servidor, y cada vuelta que cae le paga a los que tiraron ---
export const FOES: Partial<Record<FairId, { label: string; icon: string; shot: string; ammo: readonly [string, string]; life: number }>> = {
  pascua: { label: 'El Conejo Gigante', icon: 'conejogigante', shot: 'rosas', ammo: ['huevo rosa', 'huevos rosas'], life: 80 },
  brujas: { label: 'La Calabaza Madre', icon: 'calabazamadre', shot: 'almas', ammo: ['alma', 'almas'], life: 80 },
}
export const FOE_PAY = { tokens: 20, epic: 3, box: 'caja3' } as const
export const foeAt = (life: number, total: number) => ({ round: Math.floor(total / life), hp: life - (total % life) })
/** Dónde lleva la cuenta el servidor: en la tabla de los vacíos, con el lugar en negativo y lejos de las semanas. */
export const foePool = (id: FairId, year: number) => -(10 * year + FAIRS.indexOf(id))
