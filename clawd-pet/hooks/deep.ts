/** Las jugadas de las áreas altas: banco, alquimia, ultraentrenamiento, misión épica, vacío y ascender. Corre también en el servidor. */
import { CAREER_NAMES, CAREER_TOP, careerOf } from './careers.ts'
import { ALCHEMY, BANK, BREWS, type Brew, lastWave, ULTRA, type UltraMove, VOID, voidCost, waveForce, wavePrize } from './extras.ts'
import { addItems, attackOf, defenseOf, type Game, has, learn, maxLife, rested, tally, endSpace, nextSpace, spaceExtra, spaceHere, spaceReady, trainXp, travelXp, waitOf } from './game.ts'
import { type Blow, blow, beast, ETERNAL, eternalLife, eternalOf, forge, MILESTONE, openCost, type Slot2 } from './eternity.ts'
import { fitMod, fly, GALAXY, gather, GOLD_SHOP, type GoldId, newSpace, pickStep, pointsTop, produce, scrapMod, type Step } from './galaxy.ts'
import { AREAS } from './world.ts'
import type { Item, Items } from './world.ts'

const less = (items: Items): Items => Object.fromEntries((Object.entries(items) as [Item, number][]).map(([item, n]) => [item, -n]))

// --- la GALAXIA ---
const inSpace = (game: Game, galaxy: Game['galaxy']): Game | null => galaxy && { ...game, galaxy }
export const flyTo = (game: Game, x: number, y: number): Game | null => game.galaxy && inSpace(game, fly(game.galaxy, [x, y]))
export function gatherHere(game: Game, now: number, random: () => number) {
  const out = game.galaxy && gather(game.galaxy, now, random)
  return out && { capsules: out.capsules, gold: out.gold, free: out.free, game: tally({ ...game, galaxy: out.galaxy }, 'juntar') }
}
export function makeMod(game: Game, now: number, random: () => number) {
  const out = game.galaxy && waitOf(game, 'modulo', now) <= 0 ? produce(game.galaxy, now, random) : null
  return out && { made: out.made, game: rested(tally({ ...game, galaxy: out.galaxy }, 'modulo'), 'modulo', now) }
}
export const useMod = (game: Game, id: number, scrap: boolean): Game | null => game.galaxy && inSpace(game, (scrap ? scrapMod : fitMod)(game.galaxy, id))
export function buyGold(game: Game, id: GoldId): Game | null {
  const g = game.galaxy
  const { price } = GOLD_SHOP[id]
  if (!g || g.gold < price) return null
  const paid = { ...g, gold: g.gold - price }
  if (id === 'combustible') return g.fuel >= GALAXY.fuel ? null : { ...game, galaxy: { ...paid, fuel: Math.min(GALAXY.fuel, g.fuel + 20) } }
  if (id === 'visita') return g.points >= pointsTop(g) ? null : { ...game, galaxy: { ...paid, points: g.points + 1 } }
  return addItems({ ...game, galaxy: paid }, { caja4: 1 })
}
/** Cien cápsulas valen un viaje en el tiempo, sin empezar de nuevo. */
export function useCapsules(game: Game): Game | null {
  const g = game.galaxy
  return g && g.capsules >= GALAXY.capsules ? { ...game, travels: game.travels + 1, galaxy: { ...g, capsules: g.capsules - GALAXY.capsules } } : null
}
export function enterSpace(game: Game, now: number): Game | null {
  const g = game.galaxy
  if (!g || !spaceReady(game, now)) return null
  const level = nextSpace([g.level])
  return spaceHere(game, level, now) ? { ...game, galaxy: { ...g, run: newSpace(level, { ataca: spaceExtra(game), defiende: 0 }, true) } } : null
}
export function stepSpace(game: Game, step: Step | 'salir', now: number, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; level: number; capsules: number; gold: number; epic: number } | null {
  const run = game.galaxy?.run
  if (!run) return null
  const next = step === 'salir' ? { ...run, end: 'pierde' as const } : pickStep(run, 'ataca', step, random)
  if (!next) return null
  if (!next.end) return { end: 'sigue', level: run.level, capsules: 0, gold: 0, epic: 0, game: { ...game, galaxy: { ...game.galaxy!, run: next } } }
  return { end: next.end, level: run.level, ...endSpace(game, next, next.end === 'gana', now) }
}

export const openBank = (game: Game): Game | null => (game.bank === null && game.epic >= BANK.price ? { ...game, epic: game.epic - BANK.price, bank: 0 } : null)
/** Guarda `n` monedas; con `n` negativo, las saca. */
export function moveBank(game: Game, n: number): Game | null {
  if (game.bank === null || !Number.isSafeInteger(n) || !n || n > game.coins || -n > game.bank) return null
  return { ...game, coins: game.coins - n, bank: game.bank + n }
}
export function brew(game: Game, id: Brew, now: number): Game | null {
  if (game.area < ALCHEMY.area || !has(game, BREWS[id].items)) return null
  return tally({ ...addItems(game, less(BREWS[id].items)), brews: { ...game.brews, [id]: Math.max(now, game.brews[id] ?? 0) + ALCHEMY.ms } }, 'pocima')
}
/** Comparte la espera con el entrenamiento común. */
export function ultraTrain(game: Game, move: UltraMove, now: number, random: () => number): { game: Game; won: boolean; xp: number; cool: number } | null {
  if (game.area < ULTRA.area || game.quiz || game.fight || waitOf(game, 'entrenar', now) > 0) return null
  const { chance, cool } = ULTRA.moves[move]
  const won = random() < chance
  const xp = won ? Math.round(ULTRA.xp * trainXp(game.area, random) * travelXp(game)) : 0
  const after = rested(tally(game, 'entrenar'), 'entrenar', now)
  return { won, xp, cool: won ? cool : 0, game: won ? learn(tally({ ...after, cool: game.cool + cool }, 'acierto'), xp) : after }
}

export const WAVES_AREA = 5
/** Una oleada de la misión épica. Empezar gasta la espera; el que cae cobra la mitad y queda con 1 de vida. */
export function wave(game: Game, now: number, random: () => number): { game: Game; end: 'sigue' | 'pierde' | 'gana'; lost: number; coins: number; xp: number; n: number } | null {
  if (game.fight || !game.horse || game.area < WAVES_AREA || (!game.waves && waitOf(game, 'epica', now) > 0)) return null
  const run = game.waves ?? { n: 0, coins: 0, xp: 0, text: '' }
  const n = run.n + 1
  const [low, high] = AREAS[game.area - 1]!.power
  const force = (low + (high - low) * random()) * waveForce(n)
  // siempre cansa algo, aunque el equipo sobre
  const lost = Math.max(Math.round(maxLife(game) * (0.02 + 0.03 * random())), Math.round(force - attackOf(game) - defenseOf(game)))
  const begun = game.waves ? game : rested(game, 'epica', now)
  if (lost >= game.life) return { ...payWaves({ ...begun, life: 1, waves: run }, 0.5), end: 'pierde', lost, n }
  const prize = wavePrize(n, game.area)
  const next = { ...begun, life: game.life - lost, waves: { n, coins: run.coins + prize.coins, xp: run.xp + prize.xp, text: `Oleada ${n}: perdió ${lost} de vida.` } }
  if (n >= lastWave(game.horse.tier)) return { ...payWaves(next, 1), end: 'gana', lost, n }
  return { game: next, end: 'sigue', lost, coins: prize.coins, xp: prize.xp, n }
}
/** Se retira con lo que juntó. */
export function payWaves(game: Game, part = 1): { game: Game; coins: number; xp: number } {
  const { n, coins, xp } = game.waves!
  const [money, wisdom] = [Math.round(coins * part), Math.round(xp * part * travelXp(game))]
  const paid = learn({ ...game, waves: null, coins: game.coins + money }, wisdom)
  return { coins: money, xp: wisdom, game: { ...paid, done: { ...paid.done, oleada: Math.max(paid.done.oleada ?? 0, n) } } }
}

/** Abre la próxima área del vacío. Hace falta haber vencido al Dragón del Tiempo. */
export function openVoid(game: Game): Game | null {
  const k = game.voids + 1
  const { coins, items } = voidCost(k)
  if (game.area < AREAS.length || !game.done.calabozo15 || k > VOID.length || game.coins < coins || !has(game, items)) return null
  return tally({ ...addItems(game, less(items)), coins: game.coins - coins, voids: k, here: AREAS.length + k }, 'vacio')
}
/** Los que le faltan llevar al máximo para ascender. */
export const leftToAscend = (game: Game) => CAREER_NAMES.filter(id => careerOf(game, id).level < CAREER_TOP)
export const ascend = (game: Game): Game | null => (!game.ascended && game.travels > 0 && !leftToAscend(game).length ? { ...game, ascended: true, epic: game.epic + 50 } : null)

// --- la ETERNIDAD ---
export function openEternal(game: Game, now: number): Game | null {
  const e = eternalOf(game)
  if (!e || e.until > now || e.flames < openCost(e)) return null
  return tally({ ...game, eternal: { ...e, flames: e.flames - openCost(e), until: now + ETERNAL.open } }, 'eternidad')
}
/** Empezar una pelea gasta la espera, se gane o no. */
export function faceEternal(game: Game, now: number): Game | null {
  const e = eternalOf(game)
  if (!e || e.fight || e.until <= now || e.n >= ETERNAL.top || waitOf(game, 'eterno', now) > 0) return null
  return rested({ ...game, eternal: { ...e, fight: { hp: beast(e.n).hp, life: eternalLife(e), text: '' } } }, 'eterno', now)
}
export function strikeEternal(game: Game, move: Blow, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; flames: number; epic: number } | null {
  const out = game.eternal && blow(game.eternal, move, random)
  if (!out) return null
  const epic = out.end === 'gana' && out.eternal.n % MILESTONE.each === 0 ? MILESTONE.epic : 0
  const next = { ...game, epic: game.epic + epic, eternal: out.eternal }
  return { end: out.end, flames: out.flames, epic, game: out.end === 'gana' ? tally(next, 'eterno') : next }
}
export function forgeEternal(game: Game, slot: Slot2, times: number, random: () => number): { game: Game; tries: number; moved: number } | null {
  const e = eternalOf(game)
  const out = e && forge(e, slot, times, random)
  return out && { tries: out.tries, moved: out.moved, game: { ...game, eternal: out.eternal } }
}
