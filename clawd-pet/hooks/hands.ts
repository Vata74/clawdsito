/** Las jugadas de las cartas: la mano del día, la baraja y las cartas redondas. Corre también en el servidor. */
import { dealHand, forgeCard, handPrize, HAND, type HandId, HANDS, QUICK, ROUND, turnHand, type Won } from './cards.ts'
import { addItems, collect, type Game, type Job, labor, maxLife, rested, tally, trip, tripRange, type Wait, waitOf } from './game.ts'
import { hasRelic, RELIC } from './relics.ts'
import type { Item, Items } from './world.ts'

/** La mano del día gasta la espera al empezar; puede seguirse cuando sea. */
export function dealNow(game: Game, now: number, random: () => number): { game: Game } | null {
  return game.hand || waitOf(game, 'mano', now) > 0 ? null : { game: rested({ ...game, hand: dealHand(random) }, 'mano', now) }
}
/** Un trío o algo mejor trae también un frasco. */
export const FLASKED = new Set<HandId>(Object.keys(HANDS).slice(0, 1 + Object.keys(HANDS).indexOf('trio')) as HandId[])
export function turnNow(game: Game, i: number | null, random: () => number): { game: Game; cards: number[]; prize?: Won } | null {
  const next = game.hand && turnHand(game.hand, i, random)
  if (!next) return null
  if (next.cards.length < HAND.most) return { cards: next.cards, game: { ...game, hand: next } }
  const prize = handPrize(next.cards, game.deck, game.area, random, hasRelic(game, 'mazo') ? RELIC.hand : 1)
  const items: Items = { ...(prize.box3 ? { caja3: prize.box3 } : {}), ...(prize.box4 ? { caja4: prize.box4 } : {}) }
  return { cards: next.cards, prize, game: tally(addItems({ ...game, hand: null, coins: game.coins + prize.coins, rings: game.rings + prize.rings, epic: game.epic + prize.epic, rounds: game.rounds + prize.rounds, flasks: game.flasks + (FLASKED.has(prize.id) ? 1 : 0) }, items), 'mano') }
}
export function forgeNow(game: Game, rarity: number, random: () => number): { game: Game; made: number } | null {
  const out = forgeCard(game, rarity, random)
  return out && { made: out.made, game: tally(out.game, 'baraja') }
}
/** Lo que ya estaba esperando también se acorta. */
export function startRound(game: Game, now: number): Game | null {
  if (!game.rounds || game.fight || game.waves || game.galaxy?.run || game.hand) return null
  const next = { ...game.next }
  for (const what of QUICK) next[what] = now + waitOf(game, what as Wait, now) * ROUND.waits
  return { ...game, rounds: game.rounds - 1, round: now + ROUND.ms, next }
}
/** Si aguanta la peor aventura con la vida llena. */
export const canAuto = (game: Game, now: number) => tripRange(game, 'aventura', now).lost[1] < maxLife(game)
export type Auto = { game: Game; runs: number; coins: number; xp: number; items: Items; how: string }
/** Muchas jugadas de una: no gastan espera, y a cada una llega con la vida llena. */
export function autoRound(game: Game, how: Job | 'aventura', n: number, now: number, random: () => number): Auto | null {
  if (n > ROUND.most || n > game.rounds || game.fight || game.waves || game.hand || (how === 'aventura' && !canAuto(game, now))) return null
  const runs = n * (how === 'aventura' ? ROUND.auto.aventura : ROUND.auto.trabajo)
  let after: Game = { ...game, rounds: game.rounds - n }
  let coins = 0
  let xp = 0
  let items: Items = {}
  const more = (extra: Items) => { items = { ...items }; for (const [item, k] of Object.entries(extra) as [Item, number][]) items[item] = (items[item] ?? 0) + k }
  for (let i = 0; i < runs; i++) {
    if (how === 'aventura') {
      const out = trip({ ...after, life: maxLife(after) }, 'aventura', now, random)
      after = out.game; coins += out.coins; xp += out.xp; more(out.items)
    } else {
      const haul = labor(game, how, now, random)
      if (!haul) return null
      after = collect(after, how, haul, now); coins += haul.coins; more(haul.items)
    }
  }
  return { runs, coins, xp, items, how, game: { ...after, life: Math.max(game.life, maxLife(after)), next: game.next } }
}
