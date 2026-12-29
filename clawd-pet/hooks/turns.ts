/** Lo que cambia con el calendario: el oficio de la semana, el monstruo del día, la bienvenida a quien vuelve y los deseos. Corre también en el servidor. */
import { CAREER_NAMES, type Career } from './careers.ts'
import { partyNow } from './feasts.ts'
import { weekOf } from './guild.ts'
import type { Items } from './world.ts'
const DAY = 86_400_000
/** El día, en hora argentina. */
export const dayOf = (now: number) => Math.floor((now - 3 * 3_600_000) / DAY)

/** El oficio de la semana aprende 10% más. */
export const CAREER_UP = 1.1
export const careerOfWeek = (now: number): Career => CAREER_NAMES[(((weekOf(now) * 3) % CAREER_NAMES.length) + CAREER_NAMES.length) % CAREER_NAMES.length]!
/** Cazar al monstruo del día da 25% más de monedas y experiencia, y 10% más de hallazgos. Hay uno en cada área. */
export const FOE_UP = { prize: 1.25, drops: 1.1 } as const
export const foeAt = (now: number, area: number, many: number) => (dayOf(now) * 7 + area) % many

/** Quien pasa `after` sin jugar tiene una semana con esperas más cortas, el doble de hallazgos y un regalo por día. */
export const COMEBACK = { after: 10 * DAY, ms: 7 * DAY, waits: 2 / 3, drops: 2 } as const
/** `coins`: las moneditas que tiene; `all`: las que juntó; `bought`: lo que compró; `paid`: si ya cobró la misión. */
export type Comeback = { until: number; day: number; got: number; coins: number; all: number; bought: Record<string, number>; paid: boolean }
export const newComeback = (now: number): Comeback => ({ until: now + COMEBACK.ms, day: 0, got: 0, coins: 0, all: 0, bought: {}, paid: false })
export const isBack = (game: { comeback: Comeback | null }, now: number) => !!game.comeback && game.comeback.until > now
/** Las moneditas que deja cada cosa. */
export const SMOL = { cazar: 1, trabajar: 2, aventura: 5 } as const
export const BACK_SHOP: readonly { id: string; label: string; icon: string; price: number; most: number; about?: string }[] = [
  { id: 'monedas', label: 'Monedas', icon: 'moneda', price: 1, most: Infinity },
  { id: 'caja3', label: 'Caja épica', icon: 'caja3', price: 5, most: 10 },
  { id: 'pociones', label: '10 pociones', icon: 'pocion', price: 5, most: 10 },
  { id: 'calabozo', label: 'Otra pelea', icon: 'dragon', price: 40, most: 5, about: 'Termina la espera del dragón' },
  { id: 'sorpresa', label: 'Sorpresa épica', icon: 'regalo', price: 75, most: 3, about: '25 épicas, 30 bayas, 5 deseos o 3 frascos' },
]
/** La misión de quien volvió, y lo que deja. */
export const BACK_QUEST = { coins: 40, buys: 10, gifts: 3, prize: { items: { caja4: 2 } as Items, epic: 25, rings: 10, coins: 100 } } as const
export const buysOf = (c: Comeback) => Object.values(c.bought).reduce((a, b) => a + b, 0)
export const backDone = (c: Comeback) => c.all >= BACK_QUEST.coins && buysOf(c) >= BACK_QUEST.buys && c.got >= BACK_QUEST.gifts
export type Prize = { items?: Items; epic?: number; potions?: number }
export const COMEBACK_GIFTS: readonly { label: string; gift: Prize }[] = [
  { label: '1 caja extrema', gift: { items: { caja4: 1 } } }, { label: '2 cajas épicas', gift: { items: { caja3: 2 } } },
  { label: '20 pociones', gift: { potions: 20 } }, { label: '3 monedas épicas', gift: { epic: 3 } }, { label: '2 cajas raras', gift: { items: { caja2: 2 } } },
  { label: '2 cajas épicas', gift: { items: { caja3: 2 } } }, { label: '6 monedas épicas', gift: { epic: 6 } },
]

/** Los deseos: fichas que da el premio diario en el aniversario y en Año Nuevo. Cada una es un intento; si no sale, dos pociones. */
export const WISH = { daily: 3, potions: 2 } as const
export const WISHES: readonly { id: string; label: string; icon: string; chance: number; prize: Prize & { mega?: true; berries?: number; rings?: number } }[] = [
  { id: 'anillos', label: '10 anillos del gremio', icon: 'anillo', chance: 0.2, prize: { rings: 10 } },
  { id: 'cajas', label: '3 cajas épicas', icon: 'caja3', chance: 0.15, prize: { items: { caja3: 3 } } },
  { id: 'bayas', label: '30 bayas épicas', icon: 'cereza', chance: 0.1, prize: { berries: 30 } },
  { id: 'epicas', label: '25 monedas épicas', icon: 'epica', chance: 0.05, prize: { epic: 25 } },
  { id: 'mega', label: 'Mega refuerzo', icon: 'corazon', chance: 0.035, prize: { mega: true } },
  { id: 'extremas', label: '5 cajas extremas', icon: 'caja4', chance: 0.03, prize: { items: { caja4: 5 } } },
]
/** Los días en que el premio diario trae deseos. */
export function wishing(now: number): boolean {
  const d = new Date(now - 3 * 3_600_000)
  const [month, day] = [d.getUTCMonth() + 1, d.getUTCDate()]
  return partyNow(now)?.id === 'aniversario' || (month === 12 && day >= 28) || (month === 1 && day <= 4)
}
/** Lo que se acorta en cada fiesta completa. */
const FASTER: Record<string, Record<string, number>> = { amor: { cazar: 0.75, aventura: 0.9 }, pascua: { todo: 0.9 }, brujas: { calabozo: 0.67, minijefe: 0.67 } }
/** Cuánto dura una espera, en partes de uno: menos al volver, en el aniversario (la mitad el primer día) y, para la cría, en el festival del caballo. */
export function waitTimes(what: string, now: number, comeback: Comeback | null): number {
  if (what === 'diario' || what === 'semanal' || what === 'apuesta' || what === 'galleta' || what === 'mano') return 1
  const party = partyNow(now)
  const birthday = party?.id === 'aniversario' ? Math.min(1, 1 - 0.1 * Math.ceil((party.ends - now) / DAY)) : 1
  return Math.min(comeback && comeback.until > now ? COMEBACK.waits : 1, birthday, party?.id === 'caballos' && what === 'criar' ? 0.65 : party?.id === 'verano' && what === 'trabajo' ? 0.5 : party ? FASTER[party.id]?.[what] ?? FASTER[party.id]?.todo ?? 1 : 1)
}
