/** Las jugadas de las áreas altas: banco, alquimia, ultraentrenamiento, misión épica, vacío y ascender. Corre también en el servidor. */
import { CAREER_NAMES, CAREER_TOP, careerOf, practice } from './careers.ts'
import { horseBoost } from './horse.ts'
import { ALCHEMY, BANK, boostOf, BREWS, type Brew, type BrewCost, flasksFor, lastWave, ULTRA, type UltraMove, waveForce, wavePrize } from './extras.ts'
import { addItems, attackOf, defenseOf, type Game, has, learn, maxLife, needOf, rested, tally, endSpace, soloSpace, spaceExtra, spaceHere, spaceReady, trainXp, travelXp, waitOf } from './game.ts'
import { type Blow, blow, beast, ETERNAL, eternalLife, eternalOf, forge, MILESTONE, openCost, type Slot2 } from './eternity.ts'
import { fitMod, fly, GALAXY, gather, GOLD_SHOP, type GoldId, newSpace, openGalactic, pickStep, pointsTop, type Polish, polish, produce, type Recipe, RECIPES, type RigPart, scrapMod, type Step, swapRig } from './galaxy.ts'
import { canGive, countsAs, DEEP, depthOf, FAILS, type Gift, isUnsealed, TIRING } from './abyss.ts'
import { hasRelic, RELIC } from './relics.ts'
import { dayOf } from './turns.ts'
import { canTop, TOP } from './game.ts'
import { dungeonOf } from './dragons.ts'
import { type Act, clashOn, MECHA, newRematch, REMATCH_PAY } from './rematch.ts'
import { AREAS } from './world.ts'
import type { Item, Items } from './world.ts'

const less = (items: Items): Items => Object.fromEntries((Object.entries(items) as [Item, number][]).map(([item, n]) => [item, -n]))

// --- la revancha de la cima ---
/** Lo que pide el mecha, con lo que tiene. */
export const mechaNeeds = (game: Game) => ({ top: !!game.done.calabozo16, voids: game.voids >= MECHA.voids, energy: game.abyss.energy >= MECHA.energy, items: has(game, MECHA.items) })
export function buildMecha(game: Game): Game | null {
  if (game.mecha || !Object.values(mechaNeeds(game)).every(Boolean)) return null
  return tally({ ...addItems(game, less(MECHA.items)), mecha: true, abyss: { ...game.abyss, energy: game.abyss.energy - MECHA.energy } }, 'fabricar')
}
/** Practicar es gratis y sin mecha: no paga, no gasta y no saca vida. */
export function startRematch(game: Game, now: number, trial: boolean, random: () => number): Game | null {
  if (!canTop(game) || game.fight || game.waves || game.hand || game.galaxy?.run || (!trial && (!game.mecha || waitOf(game, 'calabozo', now) > 0))) return null
  return { ...(trial ? game : rested({ ...game, here: AREAS.length }, 'calabozo', now)), rematch: newRematch(now, trial, random) }
}
export function faceMecha(game: Game, move: Act, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; text: string; coins: number; epic: number; trial: boolean; first: boolean } | null {
  const got = game.rematch && clashOn(game.rematch, move, random)
  if (!got) return null
  const { rematch, end } = got
  const out = { end, text: rematch.text, coins: 0, epic: 0, trial: rematch.trial, first: false }
  if (end === 'sigue') return { ...out, game: { ...game, rematch } }
  if (rematch.trial) return { ...out, game: { ...game, rematch: null } }
  if (end === 'pierde') return { ...out, game: { ...game, life: 1, rematch: null } }
  const first = !game.done.revancha
  const epic = first ? REMATCH_PAY.first : REMATCH_PAY.epic
  const [least, most] = dungeonOf(TOP)!.coins
  const coins = 2 * (least + Math.floor(random() * (most - least + 1)))
  const won = { ...game, rematch: null, coins: game.coins + coins, epic: game.epic + epic, abyss: { ...game.abyss, jumps: game.abyss.jumps + 1 } }
  return { ...out, coins, epic, first, game: tally(addItems(won, { [first ? 'caja7' : 'caja5']: 1 }), 'revancha') }
}
/** Irse cuenta como perder, salvo de una práctica. */
export const leaveMecha = (game: Game): Game | null => (game.rematch ? { ...game, rematch: null, ...(game.rematch.trial ? {} : { life: 1 }) } : null)

// --- la GALAXIA ---
const inSpace = (game: Game, galaxy: Game['galaxy']): Game | null => galaxy && { ...game, galaxy }
export const flyTo = (game: Game, x: number, y: number, random: () => number): Game | null => game.galaxy && inSpace(game, fly(game.galaxy, [x, y], random))
export function gatherHere(game: Game, now: number, random: () => number) {
  const out = game.galaxy && gather(game.galaxy, now, random)
  return out && { capsules: out.capsules, gold: out.gold, free: out.free, pearls: out.pearls, game: tally({ ...game, galaxy: out.galaxy }, 'juntar') }
}
export function makeMod(game: Game, now: number, random: () => number) {
  const out = game.galaxy && waitOf(game, 'modulo', now) <= 0 ? produce(game.galaxy, now, random) : null
  return out && { made: out.made, twin: out.twin, game: rested(tally({ ...game, galaxy: out.galaxy }, 'modulo'), 'modulo', now) }
}
export const useMod = (game: Game, id: number, scrap: boolean): Game | null => game.galaxy && inSpace(game, (scrap ? scrapMod : fitMod)(game.galaxy, id))
export function polishMod(game: Game, id: number, how: Polish, random: () => number) {
  const out = game.galaxy && polish(game.galaxy, id, how, random)
  return out && { module: out.now, game: { ...game, galaxy: out.galaxy } }
}
export const takeRig = (game: Game, which: RigPart, now: number): Game | null => game.galaxy && inSpace(game, swapRig(game.galaxy, which, now))
/** Una madera hiper se aprieta en un material comprimido. */
export const PRESS = { hiper: 1 } as Items
export const pressWood = (game: Game): Game | null => (game.galaxy && has(game, PRESS) ? { ...addItems(game, less(PRESS)), galaxy: { ...game.galaxy, press: game.galaxy.press + 1 } } : null)
export function openGalaxyBox(game: Game, random: () => number) {
  const out = game.galaxy && openGalactic(game.galaxy, random)
  return out && { got: out.got, game: { ...game, galaxy: out.galaxy } }
}
export function canCookSpace(game: Game, id: Recipe): boolean {
  const g = game.galaxy
  if (!g || g.made[id] >= RECIPES[id].top) return false
  const { goo = 0, dung = 0, press = 0, items = {} } = RECIPES[id].needs(g.made[id])
  return g.goo >= goo && g.dung >= dung && g.press >= press && has(game, items) && (id !== 'galleta' || leftToAscend(game).length > 0)
}
/** Lo que se hace con las recetas dura para siempre, también al viajar en el tiempo. */
export function cookSpace(game: Game, id: Recipe) {
  const g = game.galaxy
  if (!g || !canCookSpace(game, id)) return null
  const { goo = 0, dung = 0, press = 0, items = {} } = RECIPES[id].needs(g.made[id])
  const next: Game = { ...addItems(game, less(items)), galaxy: { ...g, goo: g.goo - goo, dung: g.dung - dung, press: g.press - press, made: { ...g.made, [id]: g.made[id] + 1 } } }
  if (id !== 'galleta') return { game: tally(next, 'recetaGalaxia') }
  const late = [...leftToAscend(game)].sort((a, b) => careerOf(game, a).level - careerOf(game, b).level)[0]!
  return { career: late, ...practice(tally(next, 'recetaGalaxia'), late, 200) }
}
export function buyGold(game: Game, id: GoldId): Game | null {
  const g = game.galaxy
  const { price } = GOLD_SHOP[id]
  if (!g || g.gold < price) return null
  const paid = { ...g, gold: g.gold - price }
  if (id === 'combustible') return g.fuel >= GALAXY.fuel ? null : { ...game, galaxy: { ...paid, fuel: Math.min(GALAXY.fuel, g.fuel + 20) } }
  if (id === 'visita') return g.points >= pointsTop(g) ? null : { ...game, galaxy: { ...paid, points: g.points + 1 } }
  return id === 'galactica' ? { ...game, galaxy: { ...paid, boxes: g.boxes + 1 } } : addItems({ ...game, galaxy: paid }, { caja4: 1 })
}
/** Cien cápsulas valen un viaje en el tiempo, sin empezar de nuevo. */
export function useCapsules(game: Game): Game | null {
  const g = game.galaxy
  return g && g.capsules >= GALAXY.capsules ? { ...game, travels: game.travels + 1, galaxy: { ...g, capsules: g.capsules - GALAXY.capsules } } : null
}
export function enterSpace(game: Game, now: number): Game | null {
  const g = game.galaxy
  if (!g || !spaceReady(game, now)) return null
  const level = soloSpace(game, now)
  return spaceHere(game, level, now) ? { ...game, galaxy: { ...g, run: newSpace(level, { ataca: spaceExtra(game), defiende: 0 }, true) } } : null
}
export function stepSpace(game: Game, step: Step | 'salir', now: number, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; level: number; capsules: number; gold: number; epic: number; pearls: number } | null {
  const run = game.galaxy?.run
  if (!run) return null
  const next = step === 'salir' ? { ...run, end: 'pierde' as const } : pickStep(run, 'ataca', step, random)
  if (!next) return null
  if (!next.end) return { end: 'sigue', level: run.level, capsules: 0, gold: 0, epic: 0, pearls: 0, game: { ...game, galaxy: { ...game.galaxy!, run: next } } }
  return { end: next.end, level: run.level, ...endSpace(game, next, next.end === 'gana', now) }
}

export const openBank = (game: Game): Game | null => (game.bank === null && game.epic >= BANK.price ? { ...game, epic: game.epic - BANK.price, bank: 0 } : null)
/** Guarda `n` monedas; con `n` negativo, las saca. */
export function moveBank(game: Game, n: number): Game | null {
  if (game.bank === null || !Number.isSafeInteger(n) || !n || n > game.coins || -n > game.bank) return null
  return { ...game, coins: game.coins - n, bank: game.bank + n }
}
/** Cuánto dura lo que prepare, en milisegundos. */
export const brewTime = (game: Game, id: Brew) => BREWS[id].ms * (hasRelic(game, 'bolsillo') ? 2 : 1)
/** Tiene todo lo que pide, y está en el área. Las del vacío, además, piden haberlo abierto; la del tiempo no se repite. */
export function canBrew(game: Game, id: Brew): boolean {
  const { items = {}, coins = 0, epic = 0, potions = 0, berries = 0, life = 0 }: BrewCost = BREWS[id].cost
  return game.area >= ALCHEMY.area && !game.fight && !game.waves && !('voids' in BREWS[id] && !game.voids) && !(id === 'pTiempo' && game.brews.pTiempo) && game.flasks >= flasksFor(id)
    && has(game, items) && game.coins >= coins && game.epic >= epic && game.potions >= potions && game.berries >= berries && (!life || game.life > life)
}
export function brew(game: Game, id: Brew, now: number): Game | null {
  if (!canBrew(game, id)) return null
  const { items = {}, coins = 0, epic = 0, potions = 0, berries = 0, life = 0 }: BrewCost = BREWS[id].cost
  const more = (game.brews[id] ?? 0) > now ? 0 : boostOf({ brews: { [id]: now + 1 } }, 'life', now)
  return tally({
    ...addItems(game, less(items)), flasks: game.flasks - flasksFor(id), coins: game.coins - coins, epic: game.epic - epic, potions: game.potions - potions, berries: game.berries - berries, life: game.life - life + more,
    brews: { ...game.brews, [id]: Math.max(now, game.brews[id] ?? 0) + brewTime(game, id) },
  }, 'pocima')
}
/** La sartén de oro: una vez por día, las que están en uso vuelven a durar lo del principio. */
export const canRenew = (game: Game, now: number) => hasRelic(game, 'sarten') && game.marks.renovar !== dayOf(now) && Object.keys(BREWS).some(id => id !== 'pTiempo' && (game.brews[id] ?? 0) > now)
export function renew(game: Game, now: number): Game | null {
  if (!canRenew(game, now)) return null
  const brews = Object.fromEntries(Object.entries(game.brews).map(([id, until]) => [id, until > now && Object.hasOwn(BREWS, id) ? Math.max(until, now + brewTime(game, id as Brew)) : until]))
  return { ...game, brews, marks: { ...game.marks, renovar: dayOf(now) } }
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
  if (n >= lastWave(game.horse.tier, game.horse.kind)) return { ...payWaves(next, 1), end: 'gana', lost, n }
  return { game: next, end: 'sigue', lost, coins: prize.coins, xp: prize.xp, n }
}
/** Se retira con lo que juntó. */
export function payWaves(game: Game, part = 1): { game: Game; coins: number; xp: number } {
  const { n, coins, xp } = game.waves!
  const times = part * (1 + horseBoost(game.horse, 'especial') + horseBoost(game.horse, 'superespecial'))
  const [money, wisdom] = [Math.round(coins * times), Math.round(xp * times * travelXp(game))]
  const paid = learn({ ...game, waves: null, coins: game.coins + money }, wisdom)
  return { coins: money, xp: wisdom, game: { ...paid, done: { ...paid.done, oleada: Math.max(paid.done.oleada ?? 0, n) } } }
}

// --- el vacío, entre todos ---
/** Cuánto suma lo que entrega: el tomo y la poción del vacío lo hacen valer más. */
export const worthGiven = (game: Game, n: number) => Math.round(n * (hasRelic(game, 'tomo') ? RELIC.offering : 1) * (1 + boostOf(game, 'offering', game.last)))
export const ownGift = (game: Game, what: Gift) => (what === 'esencia' ? game.abyss.essence : what === 'energia' ? game.abyss.energy : (game.items[what] ?? 0))
/** Entrega algo suyo para abrir el vacío `k`. Lo juntado entre todos lo lleva el servidor. */
export function giveVoid(game: Game, k: number, what: Gift, n: number, now: number): Game | null {
  if (!canGive(game, k) || isUnsealed(game, k, now) || !Number.isSafeInteger(n) || n < 1 || ownGift(game, what) < n || !(countsAs(what)[0] in DEEP[k - 1]!.needs)) return null
  const paid = what === 'esencia' ? { ...game, abyss: { ...game.abyss, essence: game.abyss.essence - n } } : what === 'energia' ? { ...game, abyss: { ...game.abyss, energy: game.abyss.energy - n } } : addItems(game, { [what]: -n })
  return tally(paid, 'aporte')
}
/** Las contras del vacío donde está parado, después de cada jugada. `failed`: se perdió lo que llevaba. */
export function wear<T extends { game: Game; died?: boolean }>(before: Game, done: T, act: string, args: Record<string, unknown>, random: () => number): T & { failed?: boolean; floated?: [Item, number] } {
  const k = depthOf(before.here)
  if (!k || done.died || !TIRING.has(act)) return done
  let game = done.game
  let failed = false
  if (k === 1) game = { ...game, life: Math.max(1, game.life - Math.max(1, Math.round(maxLife(game) / 100))) }
  if (k === 2) {
    failed = act in FAILS && random() < FAILS[act]!
    // se queda sin lo hecho, y sin lo que puso
    // lo que iba a comer se arruina, con lo que daba
    if (failed && act === 'cocinar') game = { ...before, items: game.items, coins: game.coins, done: game.done }
    if (failed) game = { ...game, gear: before.gear, enchant: before.enchant, juice: before.juice, brews: before.brews, items: Object.fromEntries((Object.entries(game.items) as [Item, number][]).map(([item, n]) => [item, Math.min(n, before.items[item] ?? 0)]).filter(([, n]) => n)) }
    const xp = game.xp - Math.round(needOf(game.level) / 100)
    game = xp >= 0 ? { ...game, xp } : game.level > 1 ? { ...game, level: game.level - 1, xp: needOf(game.level - 1) + xp } : { ...game, xp: 0 }
  }
  let floated: [Item, number] | undefined
  if (k === 4 && random() < 0.08) {
    const all = Object.entries(game.items) as [Item, number][]
    const it = all[Math.floor(random() * all.length)]
    if (it) { floated = [it[0], Math.max(1, Math.round(it[1] * 0.02))]; game = addItems(game, { [floated[0]]: -floated[1] }) }
  }
  if (k === 5) {
    const id = CAREER_NAMES[Math.floor(random() * CAREER_NAMES.length)]!
    game = { ...game, jobs: { ...game.jobs, [id]: Math.max(0, (game.jobs[id] ?? 0) - 50) } }
    if (game.horse && game.horse.level > 1 && random() < 0.03) game = { ...game, horse: { ...game.horse, level: game.horse.level - 1 } }
  }
  return { ...done, game, ...(failed ? { failed } : {}), ...(floated ? { floated } : {}) }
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
