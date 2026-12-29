/**
 * El vacío: cinco áreas más allá de la 15, cerradas hasta que entre todos se junta lo que piden, y entonces abiertas
 * unos días. Cada una tiene sus contras, su equipo y su dragón. Corre también en el servidor; no importa nada de game.ts.
 */
import type { Item } from './world.ts'

export const VOIDS = 5
/** Lo que se junta para el vacío. No se pierde al viajar en el tiempo. `won`: el dragón del vacío más alto que venció. */
export type Abyss = { energy: number; essence: number; jumps: number; won: number }
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
/** `past`: cuántas veces venció al Dragón del Tiempo antes de que dejara esencias. */
export const asAbyss = (raw: any, past = 0): Abyss => (raw && typeof raw === 'object' ? { energy: count(raw.energy), essence: count(raw.essence), jumps: count(raw.jumps), won: Math.min(VOIDS, count(raw.won)) } : { energy: 0, essence: Math.min(3, past), jumps: 0, won: 0 })

/** En qué vacío está parado, de 1 a 5; 0 en las áreas comunes. */
export const depthOf = (here: number) => Math.max(0, here - 15)
export const boonOf = (k: number) => `vacio${k}`
type Open = { world: Record<string, number> }
export const isUnsealed = (game: Open, k: number, now: number) => (game.world[boonOf(k)] ?? 0) > now

export type Gift = 'esencia' | 'energia' | Extract<Item, 'caja4' | 'caja7' | 'ultra'>
export const GIFTS: Record<Gift, { label: string; icon: string }> = {
  esencia: { label: 'Esencia del tiempo', icon: 'esencia' }, energia: { label: 'Energía oscura', icon: 'energia' }, caja4: { label: 'Caja extrema', icon: 'caja4' }, caja7: { label: 'Caja del vacío', icon: 'caja7' }, ultra: { label: 'Tronco ultra', icon: 'ultra' },
}
export const isGiven = (what: unknown): what is Gift => typeof what === 'string' && Object.hasOwn(GIFTS, what)
/** La caja del vacío no se pide nunca: vale por muchas extremas. */
export const VOID_WORTH = 25
/** Para qué cuenta lo que entrega, y cuánto suma cada una. */
export const countsAs = (what: Gift): [Gift, number] => (what === 'caja7' ? ['caja4', VOID_WORTH] : [what, 1])
type Needs = Partial<Record<Gift, number>>
export type Deep = { days: number; needs: Needs; aura: number; contras: readonly string[] }
/** Los días y las contras son los de Epic RPG; las cantidades están pasadas a unos diez jugadores. `aura`: hasta qué nivel suma fuerza. */
export const DEEP: readonly Deep[] = [
  { days: 21, needs: { esencia: 4, caja4: 10 }, aura: 60, contras: ['Cada cosa que hace le saca 1% de vida', 'Curarse llena solo la mitad de lo que falta', 'Las cajas no se abren acá'] },
  { days: 18, needs: { esencia: 8, energia: 300, caja4: 20, ultra: 3 }, aura: 75, contras: ['Cada cosa que hace le saca experiencia, y puede bajar de nivel', 'Fabricar, cocinar y preparar pociones a veces falla, y se pierde lo que lleva', 'Casi ninguna semilla crece'] },
  { days: 15, needs: { esencia: 12, energia: 1_000, caja4: 35, ultra: 8 }, aura: 90, contras: ['Los monstruos a veces roban en vez de dejar algo', 'El encantamiento falla de a ratos, y esa pelea lastima más', 'Las esperas cambian cada vez que se abre'] },
  { days: 12, needs: { esencia: 18, energia: 2_500, caja4: 50, ultra: 15 }, aura: 110, contras: ['No hay gravedad: a veces se le va algo de la mochila', 'No se puede trabajar, plantar ni apostar', 'El caballo no ayuda'] },
  { days: 9, needs: { esencia: 25, energia: 5_000, caja4: 80, ultra: 25 }, aura: 140, contras: ['Cada cosa que hace le saca experiencia a un oficio', 'El caballo puede perder niveles', 'No se puede viajar en el tiempo, y las esperas cambian solas'] },
]
const DAY = 86_400_000
export const openFor = (k: number) => DEEP[k - 1]!.days * DAY
/** Lo que falta juntar entre todos; desde la segunda vez pide poco más de la mitad. */
export const needsOf = (k: number, times: number): Needs => Object.fromEntries(Object.entries(DEEP[k - 1]!.needs).map(([what, n]) => [what, times ? Math.ceil(n * 0.6) : n]))
/** Lo aportado para cada vacío y cuántas veces se abrió (`veces`). */
export type Pool = Record<string, Record<string, number>>
export const isFull = (k: number, pool: Record<string, number>) => Object.entries(needsOf(k, pool.veces ?? 0)).every(([what, n]) => (pool[what] ?? 0) >= n!)
/** Puede aportar para el que sigue al más hondo que pisó. */
export const canGive = (game: { voids: number; done: Record<string, number> }, k: number) => !!game.done.calabozo15 && k >= 1 && k <= VOIDS && game.voids >= k - 1

/** Un salto épico sube un área del vacío; bajar no cuesta nada. */
export const JUMP = 2
/** Cada cuántos viajes en el tiempo sale uno de regalo, según el dragón más alto que venció. */
const BONUS = [0, 5, 4, 3, 2, 1] as const
export const bonusEvery = (won: number) => BONUS[won] ?? 0
export const extraTravel = (won: number, travels: number) => (bonusEvery(won) && travels % bonusEvery(won) === 0 ? 1 : 0)

/** Lo que deja pelear en el vacío `k`. */
export const energyOf = (k: number, hunting: boolean, random: () => number) => (hunting ? (random() < 0.45 ? 1 + Math.floor(random() * 2 * k) : 0) : 3 * k + Math.floor(random() * (3 * k + 1)))
/** Con el último abierto, uno de sus monstruos aparece cada tanto en cualquier área. */
export const STRAY = { chance: 0.002, energy: 5 } as const
export const STEAL = 0.3
export const FADE = { chance: 0.25, part: 0.08 } as const
/** Las jugadas que pagan las contras del lugar. */
export const TIRING = new Set(['cazar', 'cazarJuntos', 'aventura', 'trabajar', 'cultivar', 'contestar', 'ultra', 'fabricar', 'encantar', 'cocinar', 'juntar', 'separar', 'cambiar', 'vender', 'alquimia', 'apostar', 'veintiuno'])
/** Lo que no se puede hacer en cada uno. */
export const BANNED: Record<number, readonly string[]> = { 1: ['abrir'], 4: ['trabajar', 'cultivar', 'apostar', 'veintiuno'], 5: ['viajeTiempo'] }
/** La chance de que algo falle en el segundo, y se pierda lo que llevaba. */
export const FAILS: Record<string, number> = { fabricar: 0.15, juntar: 0.15, cocinar: 0.15, alquimia: 0.15, cultivar: 0.85 }
/** Las esperas del tercero, que cambian con cada apertura: de 0,6 a 1,6 veces. */
export function warp(wait: string, until: number): number {
  let n = until % 1_000_003
  for (const c of wait) n = (n * 31 + c.charCodeAt(0)) % 1_000_003
  return 0.6 + (n % 1_000) / 999
}
