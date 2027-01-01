/**
 * Los eventos al azar: aparecen mientras alguien juega y sus amigos se pueden sumar. Cuantos más son, mejor
 * el premio, que es para todos. Este archivo corre también en el servidor.
 */
import type { Item, Items } from './world.ts'
import { BOXES } from './world.ts'
import { beachHours } from './summer.ts'

export type EventKind = keyof typeof EVENTS
/** `from`: con qué jugada aparece y con qué chance; `job`, si hace falta un trabajo en especial. */
export const EVENTS = {
  lluvia: { label: 'Lluvia de monedas', join: 'Juntar', icon: 'moneda', from: { cazar: 0.008, trabajar: 0.015, cultivar: 0.03 }, job: '' },
  arbol: { label: 'Árbol épico', join: 'Talar', icon: 'epico', from: { trabajar: 0.05 }, job: 'talar' },
  megalodon: { label: 'Megalodón', join: 'Pescar', icon: 'dorado', from: { trabajar: 0.05 }, job: 'pescar' },
  caja: { label: 'Caja misteriosa', join: 'Abrir', icon: 'caja2', from: { cazar: 0.012 }, job: '' },
  jefe: { label: 'Jefe legendario', join: 'Pelear', icon: 'dragon', from: { aventura: 0.12 }, job: '' },
  dios: { label: 'Un dios de paso', join: 'Decir', icon: 'dios', from: { cazar: 0.006, trabajar: 0.01 }, job: '' },
  minijefe: { label: 'Minijefe', join: 'Pelear', icon: 'minijefe', from: {}, job: '' },
  granArena: { label: 'Arena grande', join: 'Anotarme', icon: 'copa', from: {}, job: '' },
  granJefe: { label: 'Jefe grande', join: 'Anotarme', icon: 'minijefe', from: {}, job: '' },
  pelota: { label: 'Pelota de playa', join: 'Jugar', icon: 'pelota', from: { ola: 0.1 }, job: '' },
  playa: { label: 'Fiesta de playa', join: 'Ir', icon: 'sombrilla', from: {}, job: '' },
  conejo: { label: 'Jefe conejo', join: 'Pelear', icon: 'conejogigante', from: {}, job: '' },
  arena: { label: 'Arena', join: 'Entrar', icon: 'copa', from: {}, job: '' },
} as const
/** Lo que hay que escribirle al dios: la misma frase para todos los del evento. */
const PHRASES = ['Que nunca falte el mate', 'El build pasa a la primera', 'Hoy no se rompe producción', 'Gracias por tanta moneda', 'Un cangrejo vale por dos', 'Los viernes no se despliega', 'Que llueva pan y pociones', 'Mi espada corta hasta los lunes'] as const
export const phraseOf = (id: number) => PHRASES[id % PHRASES.length]!
const plain = (text: unknown) => (typeof text === 'string' ? text.normalize('NFD').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().toLowerCase() : '')
/** Sin mirar mayúsculas, tildes ni signos. */
export const saidRight = (id: number, text: unknown) => plain(text) === plain(phraseOf(id))
/** Los que tienen día y hora, abiertos a todos los que juegan: de lunes a viernes a las 14 de Argentina, con todos todavía trabajando. Desde qué área. */
export const MEETS = { granArena: 7, granJefe: 10 } as const
export type Meet = keyof typeof MEETS
export const isMeet = (kind: unknown): kind is Meet => typeof kind === 'string' && Object.hasOwn(MEETS, kind)
const MEET_HOUR = 17
/** El próximo: jefe los lunes, miércoles y viernes; arena los martes y jueves. */
export function nextMeet(now: number): { kind: Meet; at: number } {
  const day = new Date(now)
  let at = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), MEET_HOUR)
  while (at <= now || [0, 6].includes(new Date(at).getUTCDay())) at += 86_400_000
  return { kind: new Date(at).getUTCDay() % 2 ? 'granJefe' : 'granArena', at }
}
const MEET_PRIZE = { coins: [3_000, 2_000, 1_200, 800, 500], epic: [10, 5, 3] } as const
export const meetChance = (n: number) => Math.min(0.95, 0.5 + 0.1 * (n - 1))
/** Los que se convocan a mano, cada uno con su espera. */
export const CALLED = ['minijefe', 'arena'] as const
export type Called = (typeof CALLED)[number]
export const isCalled = (kind: unknown): kind is Called => CALLED.includes(kind as Called)
export const EVENT = { ms: 15 * 60_000, gap: 45 * 60_000, most: 10 } as const
export const isEvent = (kind: unknown): kind is EventKind => typeof kind === 'string' && Object.hasOwn(EVENTS, kind)
/** El evento que trae esta jugada; casi siempre, ninguno. */
export function drawEvent(act: string, job: unknown, random: () => number = Math.random): EventKind | null {
  let at = random()
  for (const [kind, it] of Object.entries(EVENTS) as [EventKind, { from: Record<string, number>; job: string }][]) {
    if (it.job && it.job !== job) continue
    if ((at -= it.from[act] ?? 0) < 0) return kind
  }
  return null
}
/** Al jefe se le gana más seguido con más gente. */
export const bossChance = (n: number) => Math.min(0.9, 0.25 + 0.2 * (n - 1))
/** En la arena pelean al menos cinco: los que faltan los pone la casa. `luckOf` da la suerte de cada uno. */
export const ARENA = { least: 5, prize: [700, 350, 180, 90, 45], cookies: [25, 18, 12, 8, 6] } as const
/** "entre 3 y 2 de la casa", para que el puesto se entienda cuando son menos de cinco. */
export const crowdOf = (people: number) => (people < ARENA.least ? `entre ${people} y ${ARENA.least - people} de la casa` : `entre ${people}`)
export function placeIn(id: number, players: readonly number[], luckOf: (who: number) => number): number {
  const all = [...players, ...Array.from({ length: Math.max(0, ARENA.least - players.length) }, (_, i) => 1e9 + i)]
  return 1 + all.map(who => ({ who, luck: luckOf(who) })).sort((a, b) => b.luck - a.luck || a.who - b.who).findIndex(p => p.who === id)
}
export type Prize = { won: boolean; coins: number; items: Items; levels: number; epic?: number; cocos?: number; surf?: true; beach?: number; eggs?: number; gold?: number }
/** Lo que se lleva cada uno. `luck` es el mismo número para todos los del evento. */
export function eventPrize(kind: EventKind, people: number, area: number, luck: number, place = 1): Prize {
  const n = Math.max(1, Math.min(EVENT.most, people))
  const more = 1 + 0.5 * (n - 1)
  const got = (coins: number, items: Partial<Record<Item, number>> = {}, levels = 0, won = true): Prize => ({ won, coins: Math.round(coins), items: items as Items, levels })
  switch (kind) {
    case 'lluvia': return got(60 * area ** 3 * more * (0.8 + 0.4 * luck))
    // el primer amigo que la escribe cobra el doble
    case 'dios': return got(90 * area ** 3 * more * (place === 2 ? 2 : 1))
    case 'arbol': return got(0, { tronco: Math.round(12 * more * (1 + luck)), epico: n + 1 })
    case 'megalodon': return got(0, { pez: Math.round(12 * more * (1 + luck)), dorado: n })
    case 'caja': return got(0, { [BOXES[Math.min(BOXES.length - 1, n - 1 + (luck > 0.8 ? 1 : 0))]!]: 1 })
    case 'minijefe': return luck < bossChance(n) ? got(350 * area ** 3, {}, luck < 0.08 ? 1 : 0) : got(0, {}, 0, false)
    case 'arena': return got((ARENA.prize[place - 1] ?? 20) * area ** 3 * (1 + 0.1 * (n - 1)), { galletita: ARENA.cookies[place - 1] ?? 5 }, 0, place === 1)
    case 'granArena': return { ...got((MEET_PRIZE.coins[place - 1] ?? 300) * area ** 3, { galletita: 2 * (ARENA.cookies[place - 1] ?? 5) }, 0, place === 1), epic: MEET_PRIZE.epic[place - 1] ?? 1 }
    case 'granJefe': return luck < meetChance(n) ? { ...got(500 * area ** 3, { escama: 2 + n }), epic: 2 } : got(0, {}, 0, false)
    case 'pelota': return { ...got(0, { [place === 1 ? 'caja3' : 'caja1']: 1 }, 0, place === 1), cocos: place === 1 ? 40 : 20, ...(place === 1 ? { surf: true as const } : {}) }
    case 'playa': return { ...got(0), beach: beachHours(n) }
    // más fácil que el legendario, y los que pierden igual se llevan algo
    case 'conejo': return luck < Math.min(0.95, bossChance(n) + 0.25) ? { ...got(0, { galletita: 15, [n > 2 ? 'caja4' : 'caja3']: 1 }), eggs: 15 + 5 * n, gold: n > 1 ? 2 : 1, epic: 3 } : { ...got(0, {}, 0, false), eggs: 8 }
    case 'jefe': return luck < bossChance(n) ? got(100 * area ** 3, {}, 1) : got(0, {}, 0, false)
  }
}
