/** Las jugadas del verano: surfear, los tragos, las tablas, las tareas y el torneo de colores. Corre también en el servidor. */
import { addCocos, addItems, type Game, gainPet, has, maxLife, rested, tally, waitOf } from './game.ts'
import { feastOf, partyNow } from './feasts.ts'
import { hasRelic } from './relics.ts'
import { weekOf } from './guild.ts'
import { boostOf } from './extras.ts'
import {
  BEACH, COLORS, countSun, isColorSip, isSip, isSummer, isTrick, SIPS, type SipId, sipKey, summerIn, type Summer, SUNS, sunsOf, sunsReady, SURF, SURFBOARDS, teamDue, TEAM_PRIZE, teamOf, trickChance,
  turtleReady, twoTricks, wavePay,
} from './summer.ts'

/** El verano en curso y sus cocos, o null fuera de fecha. */
export function summerOf(game: Game, now: number): { s: Summer; cocos: number } | null {
  const party = partyNow(now)
  return party && isSummer(party) ? { s: summerIn(game, party.year), cocos: feastOf(game, party).n } : null
}
/** Lo que sale algo en cocos: el equipo rosa paga 30% menos. */
export const inCocos = (game: Game, n: number, now: number) => (teamOf(game.summer, now) === 'rosa' ? Math.ceil(0.7 * n) : n)
const made = (s: Summer, what: keyof Summer['made'], n = 1): Summer => ({ ...s, made: { ...s.made, [what]: s.made[what] + n } })

/** Entra al agua: gasta la espera al empezar, y puede seguirse cuando sea. */
export function paddle(game: Game, now: number, random: () => number): { game: Game } | null {
  const it = summerOf(game, now)
  if (!it || it.s.surf || game.fight || waitOf(game, 'surf', now) > 0) return null
  return { game: rested({ ...game, summer: { ...it.s, surf: { round: 0, ways: twoTricks(random), cocos: 0, coins: 0 } } }, 'surf', now) }
}
/** Una ola: lo ganado se queda aunque se caiga en la siguiente. */
export function rideWave(game: Game, trick: unknown, now: number, random: () => number): { game: Game; wave: boolean; cocos: number; coins: number; over: boolean; mega: boolean } | null {
  const it = summerOf(game, now)
  const surf = it?.s.surf
  if (!it || !surf || !isTrick(trick) || !surf.ways.includes(trick)) return null
  if (random() >= trickChance(it.s, trick)) return { wave: false, cocos: 0, coins: 0, over: true, mega: false, game: { ...game, summer: { ...it.s, surf: null } } }
  const pay = wavePay(trick, surf.round, game.area)
  const cocos = pay.cocos * (teamOf(it.s, now) === 'verde' ? 2 : 1)
  const over = surf.round + 1 >= SURF.rounds
  const s = made({ ...it.s, palmas: it.s.palmas + 1, megas: it.s.megas + (over ? 1 : 0), surf: over ? null : { round: surf.round + 1, ways: twoTricks(random), cocos: surf.cocos + cocos, coins: surf.coins + pay.coins } }, 'olas')
  const next = addCocos({ ...game, summer: made(s, 'palmas'), coins: game.coins + pay.coins }, cocos, now)
  return { wave: true, cocos, coins: pay.coins, over, mega: over, game: over ? tally(next, 'surf') : next }
}
export const canSip = (game: Game, id: SipId, now: number) => {
  const it = summerOf(game, now)
  const { cocos, epic = 0, items = {} } = SIPS[id] as { cocos: number; epic?: number; items?: Record<string, number> }
  return !!it && !game.fight && it.cocos >= inCocos(game, cocos, now) && game.epic >= epic && has(game, items)
}
/** Lo deja en uso; tomar otro igual suma tiempo. */
const pour = (game: Game, id: SipId, now: number): Game => {
  const key = sipKey(id)
  return { ...game, brews: { ...game.brews, [key]: Math.max(now, game.brews[key] ?? 0) + SIPS[id].ms * (teamOf(game.summer, now) === 'azul' ? 2 : 1) } }
}
/** El primer trago de color de la semana elige el equipo. */
export function sip(game: Game, id: unknown, now: number): { game: Game; joined?: string } | null {
  if (!isSip(id) || !canSip(game, id, now)) return null
  const { s } = summerOf(game, now)!
  const { cocos, epic = 0, items = {} } = SIPS[id] as { cocos: number; epic?: number; items?: Record<string, number> }
  const price = inCocos(game, cocos, now)
  const paid = addCocos(addItems({ ...game, summer: s, epic: game.epic - epic }, Object.fromEntries(Object.entries(items).map(([item, n]) => [item, -n]))), -price, now)
  if (id === 'coco') return { game: pour({ ...paid, life: Math.max(paid.life, Math.min(maxLife(paid), paid.life + 5)) }, id, now) }
  if (!isColorSip(id)) return { game: pour(paid, id, now) }
  const joined = teamOf(s, now) ? '' : id
  const team = joined ? { ...s, teams: { ...s.teams, [weekOf(now)]: joined } } : s
  return { ...(joined ? { joined } : {}), game: pour({ ...paid, summer: made(team, 'tragos') }, id, now) }
}
export function buyTable(game: Game, id: unknown, now: number): Game | null {
  const it = summerOf(game, now)
  const table = typeof id === 'string' && Object.hasOwn(SURFBOARDS, id) ? SURFBOARDS[id]! : null
  if (!it || !table || it.s.tables.includes(id as string) || it.s.palmas < table.palmas || it.s.megas < table.megas) return null
  return { ...game, summer: { ...it.s, palmas: it.s.palmas - table.palmas, megas: it.s.megas - table.megas, tables: [...it.s.tables, id as string] } }
}
export const MEGA_BOX = { megas: 2, box: 'caja4' } as const
export function megaBox(game: Game, now: number): Game | null {
  const it = summerOf(game, now)
  return it && it.s.megas >= MEGA_BOX.megas ? addItems({ ...game, summer: { ...it.s, megas: it.s.megas - MEGA_BOX.megas } }, { [MEGA_BOX.box]: 1 }) : null
}
export function takeTurtle(game: Game, now: number): Game | null {
  const it = summerOf(game, now)
  return it && turtleReady(it.s) ? gainPet({ ...game, summer: { ...it.s, turtle: true } }, 'tortuga') : null
}
/** Cobra todas las tareas que estén listas. */
export function cashSuns(game: Game, now: number): { game: Game; cocos: number; megas: number } | null {
  const it = summerOf(game, now)
  const ready = it ? sunsReady(it.s, now) : []
  if (!it || !ready.length) return null
  const times = teamOf(it.s, now) === 'amarillo' ? 2 : 1
  const cocos = times * ready.reduce((sum, id) => sum + SUNS[id]!.cocos, 0)
  const megas = times * ready.reduce((sum, id) => sum + (SUNS[id]!.megas ?? 0), 0)
  const c = sunsOf(it.s, now)
  return { cocos, megas, game: addCocos({ ...game, summer: { ...it.s, megas: it.s.megas + megas, chores: { ...c, paid: [...c.paid, ...ready] } } }, cocos, now) }
}
/** El torneo de la semana pasada: `winner` lo pone el servidor. Se cobra aunque el verano ya haya terminado. */
export function cashTeam(game: Game, winner: unknown, now: number): { game: Game; won: boolean; megas: number; epic: number } | null {
  const due = teamDue(game.summer, now)
  if (!due) return null
  const won = due.team === winner
  const { megas, epic } = won ? TEAM_PRIZE.won : TEAM_PRIZE.lost
  const next = { ...game, epic: game.epic + epic, summer: { ...game.summer!, megas: game.summer!.megas + megas, paid: [...game.summer!.paid, due.week] } }
  return { won, megas, epic, game: won ? tally(next, 'colores') : next }
}
/** Armar una fiesta de playa se paga en cocos y palmeras. */
export function throwParty(game: Game, now: number): Game | null {
  const it = summerOf(game, now)
  const price = inCocos(game, BEACH.cocos, now)
  return it && it.cocos >= price && it.s.palmas >= BEACH.palmas ? addCocos({ ...game, summer: { ...it.s, palmas: it.s.palmas - BEACH.palmas } }, -price, now) : null
}

/** Lo que aparece jugando: `died`, si cayó. `baba` trae cocos y un trago gratis. */
export type Sun = { palmas: number; mega: boolean; baba: string; healed: boolean }
export function sunny(game: Game, act: string, args: Record<string, unknown>, now: number, random: () => number): { game: Game; sun?: Sun } | null {
  const it = summerOf(game, now)
  if (!it) return null
  let next: Game = { ...game, summer: countSun(it.s, act === 'trago' && !isColorSip(args.id) ? '' : act, now) }
  const sun: Sun = { palmas: 0, mega: false, baba: '', healed: false }
  if (act === 'trabajar' && (args.job === 'talar' || args.job === 'pescar') && random() < 0.5) {
    sun.palmas = Math.floor((1 + Math.floor(2 * random())) * (1 + boostOf(game, 'sun', now)) + random())
    sun.mega = random() < 0.02
    next.summer = made({ ...next.summer!, palmas: next.summer!.palmas + sun.palmas, megas: next.summer!.megas + (sun.mega ? 1 : 0) }, 'palmas', sun.palmas)
  }
  if (act === 'cazar' && random() < 0.02) {
    sun.baba = COLORS[Math.min(3, Math.floor(random() * 4))]!
    next = pour(addCocos(next, 5, now), sun.baba as SipId, now)
  }
  // los anteojos de sol, a veces, lo dejan como nuevo
  if ((act === 'cazar' || act === 'aventura') && hasRelic(game, 'anteojos') && next.life < maxLife(next) && random() < 0.05) {
    sun.healed = true
    next.life = maxLife(next)
  }
  return { game: next, ...(sun.palmas || sun.baba || sun.healed ? { sun } : {}) }
}
