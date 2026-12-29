/** Las jugadas de las áreas altas: banco, alquimia, ultraentrenamiento, misión épica, vacío y ascender. Corre también en el servidor. */
import { CAREER_NAMES, CAREER_TOP, careerOf } from './careers.ts'
import { ALCHEMY, BANK, BREWS, type Brew, lastWave, ULTRA, type UltraMove, VOID, voidCost, waveForce, wavePrize } from './extras.ts'
import { addItems, attackOf, defenseOf, type Game, has, learn, maxLife, rested, tally, trainXp, travelXp, waitOf } from './game.ts'
import { AREAS } from './world.ts'
import type { Item, Items } from './world.ts'

const less = (items: Items): Items => Object.fromEntries((Object.entries(items) as [Item, number][]).map(([item, n]) => [item, -n]))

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
