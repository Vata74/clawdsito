/**
 * Todas las jugadas, por nombre. Con cuenta las corre el servidor, con su reloj y su azar; sin cuenta,
 * esta computadora. Lo que llega en `args` puede venir de cualquiera: se revisa todo.
 */
import {
  buyBoost, buyBox, buyKey, buyPotions, buySeed, collect, cook, craft, daily, dealsOf, enchant, enter, farm, FOOD, heal, JOBS, join, learn, open, openPresent, quiz, sell, spend, split, strike,
  maxLife, buyRing, buyTickets, freeTicket, chored, claimChores, meetMerchant, takeOffer, timeTravel, travelXp, befriend, freePet, fusePets, meetStray, petContest, soothePet, walkPets, welcomePets, addItems, buyEpic, rested, breed, buyHorse, callEvent, feedHorse, buyPass, race, trainHorse, advance, cashQuest, dropQuest, questDone, takeQuest, buyXmas, calendar, cashTree, dressTree, festive, joinXmas, openXmas, swap, tally, train, trainXp, trip, hearClaude, waitOf, weekly,
} from './game.ts'
import { buyTable, cashSuns, cashTeam, megaBox, paddle, rideWave, sip, sunny, takeTurtle, throwParty } from './beach.ts'
import { isColorSip, isSummer } from './summer.ts'
import { ANY_TOY, ownsToy, toyOf } from './toys.ts'
import { buyBack, buyDance, buyToy, buyFeast, isBeachParty, isProvoked, partying, provoke, resolveOdd } from './game.ts'
import { BELT_ODDS } from './xmas.ts'
import { ownsBadge, pinRoom } from './flair.ts'
import { answerBat, askGod, blowHorn, boo, buyUp, cashFoe, cashTasks, dressHorse, eatSquare, flirt, handleBunny, lucky, nap, openToken, pullReel, readScroll, rideBroom, shareLove, takeFairPet, throwAll } from './fairground.ts'
import { horseBoost } from './horse.ts'
import { drawOddity, ODD_MS } from './odd.ts'
import type { Company, Game, Job } from './game.ts'
import { canHard } from './game.ts'
import { faceEternal, forgeEternal, openEternal, strikeEternal } from './deep.ts'
import { buyGold, cookSpace, enterSpace, flyTo, gatherHere, makeMod, openGalaxyBox, polishMod, pressWood, stepSpace, takeRig, useCapsules, useMod } from './deep.ts'
import { fitted, isGold, isPolish, isRecipe, isRigPart, isStep, worldAt } from './galaxy.ts'
import { isBlow } from './eternity.ts'
import { ascend, brew, moveBank, renew, openBank, payWaves, ultraTrain, wave, wear } from './deep.ts'
import { BANNED, depthOf } from './abyss.ts'
import { isBoardMove } from './boards.ts'
import { isFeat } from './summit.ts'
import { isAct } from './rematch.ts'
import { buildMecha, faceMecha, leaveMecha, startRematch } from './deep.ts'
import { buyJump, climb, enterBoard, leaveBoard, moveBoard, faceTop, goTo } from './game.ts'
import { boostOf, isBrew, isSupreme, isTravelGift, isUltra } from './extras.ts'
import { isCalled } from './events.ts'
import { betCap, GIANT, handOf, isBet, newTable, playBet, playTable } from './bets.ts'
import { pastTop, pastValue, perkOf, practice } from './careers.ts'
import { CAREER_UP, careerOfWeek, isBack as isReturning, SMOL } from './turns.ts'
import { isWay } from './pets.ts'
import { arrive, ascendPet, buyCool, buySmol, cashBack, scalesOf, barter, foundPet, snowPet, labor, makeWish, skipDragon, welcome } from './game.ts'
import { partyNow } from './feasts.ts'
import { type Chance, feastRelic, seek, SHINY } from './relics.ts'
import { findExtra, findThings } from './finds.ts'
import { type HandId, HANDS, ROUND, type Won } from './cards.ts'
import { autoRound, dealNow, forgeNow, startRound, turnNow } from './hands.ts'
import { cashCups, ownsTitle } from './cups.ts'
import { dyeCost, HAT_LIST, isColor, isHat, ownsHat, SKIN } from './looks.ts'
import { isFood } from './kitchen.ts'
import { ALL_BOXES, areaOf, BOOSTS, BOXES, ENCHANTS, GEAR, ITEMS, PARTS, priceOf } from './world.ts'
import type { BoxId, Item, Items, Move, Slot } from './world.ts'

export type Done = { game: Game } & Record<string, any>
type Act = (game: Game, args: Record<string, unknown>, now: number, random: () => number) => Done | null
const some = (game: Game | null): Done | null => game && { game }
const amount = (n: unknown): number => (typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 1e9 ? n : 0)
const isItem = (item: unknown): item is Item => ITEMS.includes(item as Item)
const isSlot = (slot: unknown): slot is Slot => slot === 'espada' || slot === 'armadura'
const isBox = (box: unknown): box is BoxId => ALL_BOXES.includes(box as BoxId)
export const cleanName = (raw: unknown) => (typeof raw === 'string' ? [...raw.replace(/[<>\p{C}]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 12).join('').trim() : '')
const outing = (kind: 'cazar' | 'aventura'): Act => (game, { hard }, now, random) => (game.fight || game.waves || waitOf(game, kind, now) > 0 || (hard === true && !canHard(game, kind)) ? null : trip(game, kind, now, random, { hard: hard === true }))

/** Lo otro que puede encontrar un trabajador pasado el nivel 100. */
const ASIDE: Record<Job, [Item, number]> = { talar: ['pez', 8], pescar: ['banana', 3], recoger: ['rubi', 1], minar: ['super', 1] }
/** Un artesano a veces recupera una parte de lo que gastó. */
function refund(before: Game, after: Game | null, spent: Items, random: () => number): Done | null {
  if (!after || !(perkOf(before, 'artesano') > random())) return some(after)
  const items = Object.fromEntries(Object.entries(spent).map(([item, n]) => [item, Math.floor(n * pastValue(before, 'artesano'))]).filter(([, n]) => n)) as Items
  return Object.keys(items).length ? { game: addItems(after, items), refund: items } : { game: after }
}
/** Una apuesta que terminó. `back` incluye lo apostado. */
const settled = (paid: Game, bet: number, back: number, text: string): Done => {
  const after = tally({ ...paid, coins: paid.coins + back }, 'apuesta')
  return { bet, back, text, game: back > bet ? advance(tally(after, 'apuestaGanada'), 'ganarApuesta', '') : after }
}
/** De qué es la carta que puede dejar una jugada que no es una pelea. */
function extraFrom(act: string, args: Record<string, unknown>, done: Done): string {
  if (act === 'trabajar' || act === 'cultivar') return String(done.best ?? '')
  if (act === 'alquimia') return String(args.id)
  if (act === 'abrir') return String(args.box)
  if (act === 'adoptar') return done.won ? String(done.kind) : ''
  return done.end !== 'gana' ? '' : act === 'golpeEterno' ? 'eterno' : act === 'pasoGalaxia' && done.level > 20 ? 'cuantico' : ''
}
/** Las cartas y las piezas que aparecen peleando, al cobrar una misión o al vencer un dragón. */
function gather(done: Done | null, act: string, args: Record<string, unknown>, random: () => number): Done | null {
  if (!done || done.died) return done
  const from = act === 'cazar' || act === 'aventura' ? act : act === 'cobrarMision' ? 'mision' : (act === 'golpe' || (act === 'paso' && !done.trial)) && done.end === 'gana' ? 'dragon' : null
  const more = from ? findThings(done.game, from, done.foe?.id ?? '', random) : findExtra(done.game, act, extraFrom(act, args, done), random)
  return more ? { ...done, ...more } : done
}
/** Un mercader puede cruzarse con el que trabaja o pelea. */
function visited(done: Done | null, act: string, now: number, random: () => number): Done | null {
  const met = done && !done.died && (act === 'cazar' || act === 'aventura' || act === 'trabajar') ? meetMerchant(done.game, now, random) : null
  return met ? { ...done, game: met, offer: true } : done
}
/** Una rareza puede aparecer si no hay otra sin resolver. */
function startled(done: Done | null, act: string, now: number, random: () => number): Done | null {
  if (!done || done.died || done.game.fight || (done.game.odd && done.game.odd.until > now)) return done
  const kind = drawOddity(act, done.game.area, random, 1 + boostOf(done.game, 'odd', now) + horseBoost(done.game.horse, 'festivo'))
  return kind ? { ...done, oddity: kind, game: { ...done.game, odd: { kind, until: now + ODD_MS } } } : done
}
/** La experiencia de oficio que deja cada jugada. */
function schooled(before: Game, done: Done | null, act: string, args: Record<string, unknown>, now: number): Done | null {
  if (!done) return null
  const n = amount(args.n)
  const [id, xp] = act === 'trabajar' ? ['trabajador', 12] as const
    : act === 'cultivar' ? ['trabajador', 15] as const
      : act === 'fabricar' ? ['artesano', 60] as const
        : act === 'juntar' ? ['artesano', Math.min(100, 4 * n)] as const
          // lo que se vende cuenta más cuanto más vale para el área
          : act === 'vender' ? ['mercader', Math.min(150, (Math.min(n, before.items[args.item as Item] ?? 0) * priceOf(args.item as Item)) / (40 * before.area ** 2))] as const
            : act === 'encantar' ? ['encantador', 25] as const
              : act === 'abrir' ? ['cajero', 20 * (1 + ALL_BOXES.indexOf(args.box as BoxId))] as const : ['cajero', 0] as const
  const { game, rose } = practice(done.game, id, (id === careerOfWeek(now) ? xp * CAREER_UP : xp) * (1 + boostOf(before, 'career', now)))
  return { ...done, game, ...(rose ? { rose } : {}) }
}

/** Paga una apuesta, si se puede apostar eso ahora. */
export const stake = (game: Game, bet: unknown, now: number): Game | null => {
  const paid = !game.table && amount(bet) && amount(bet) <= betCap(game.area) && waitOf(game, 'apuesta', now) <= 0 ? spend(game, amount(bet)) : null
  return paid && rested(paid, 'apuesta', now)
}
/** El Dado gigante: el pozo lo lleva el servidor, que después suma lo ganado. */
export const stakeGiant = (game: Game, bet: unknown, now: number): Game | null => {
  const paid = game.area >= GIANT.area ? stake(game, bet, now) : null
  return paid && tally(paid, 'apuesta')
}
export const winGiant = (game: Game, pot: number): Game => advance(tally({ ...game, coins: game.coins + pot }, 'apuestaGanada'), 'ganarApuesta', '')

const ACTS: Record<string, Act> = {
  cazar: outing('cazar'),
  aventura: outing('aventura'),
  /** Con la pareja: su fuerza la pone el servidor, que además le da su parte. */
  cazarJuntos(game, { mate, hard }, now, random) {
    if (!mate || game.fight || game.waves || waitOf(game, 'cazar', now) > 0 || (hard === true && !canHard(game, 'cazar'))) return null
    return trip(game, 'cazar', now, random, { hard: hard === true, mate: mate as Company['mate'] })
  },
  trabajar(game, { job }, now, random) {
    if (typeof job !== 'string' || !Object.hasOwn(JOBS, job) || game.fight || waitOf(game, 'trabajo', now) > 0) return null
    const found = labor(game, job as Job, now, random)
    const sum = game.galaxy ? fitted(game.galaxy) : null
    // el módulo obrero, muy de vez en cuando, trae cinco veces más
    const lots = !!found && !!sum && sum.work > 0 && random() < sum.work
    const [aside, extra] = ASIDE[job as Job]
    if (found && pastTop(game, 'trabajador') && areaOf(aside) <= game.area && random() < pastValue(game, 'trabajador')) found.items = { ...found.items, [aside]: (found.items[aside] ?? 0) + extra }
    const more = (lots ? 5 : 1) * (game.round > now ? ROUND.work : 1)
    const haul = found && more > 1 ? { ...found, ...(lots ? { lots } : {}), items: Object.fromEntries(Object.entries(found.items).map(([item, n]) => [item, more * n])), coins: more * found.coins } : found
    // un trabajador con experiencia a veces trae el doble
    const twice = perkOf(game, 'trabajador') + boostOf(game, 'double', now) + (game.ascended ? 0.1 : 0) + (game.galaxy && worldAt(game.galaxy.at, now) === 'acuatico' ? 0.2 : 0)
    if (haul && twice > 0 && random() < twice) {
      const items = Object.fromEntries(Object.entries(haul.items).map(([item, n]) => [item, 2 * n]))
      const load = { ...haul, items, coins: 2 * haul.coins }
      return { ...load, double: true, game: collect(game, job as Job, load, now) }
    }
    return haul && { ...haul, game: collect(game, job as Job, haul, now) }
  },
  cultivar: (game, { seed }, now, random) => (game.fight || waitOf(game, 'cultivar', now) > 0 ? null : farm(game, now, random, seed)),
  entrenar(game, _, now, random) {
    const next = game.quiz ? null : train(game, now)
    return next && { game: { ...next, quiz: quiz(next, random) } }
  },
  contestar(game, { option }, _, random) {
    if (!game.quiz) return null
    const { answer } = game.quiz
    const won = option === answer
    const xp = won ? Math.round(trainXp(game.area, random) * travelXp(game)) : 0
    const after = { ...game, quiz: null }
    const next = won ? learn(tally(after, 'acierto'), xp) : after
    const met = won ? meetStray(next, random) : null
    return { game: met ?? next, won, xp, answer, ...(met ? { stray: met.stray!.kind } : {}) }
  },
  curar: (game, { what }) => some(heal(game, what === 'pan' ? 'pan' : 'pocion')),
  entrar: (game, { deep }, now) => (game.waves ? null : some(enter(game, now, deep === true))),
  subir: (game, _, now, random) => some(climb(game, now, random)),
  cumbre: (game, { move, out }, _, random) => (isFeat(move) ? faceTop(game, move, typeof out === 'number' ? out : 0, random) : null),
  armarMecha: game => some(buildMecha(game)),
  revancha: (game, { trial }, now, random) => some(startRematch(game, now, trial === true, random)),
  mecha: (game, { move }, _, random) => (isAct(move) ? faceMecha(game, move, random) : null),
  dejarMecha: game => some(leaveMecha(game)),
  tablero: (game, { trial }, now, random) => some(enterBoard(game, now, trial === true, random)),
  paso: (game, { move }, _, random) => (isBoardMove(move) ? moveBoard(game, move, random) : null),
  dejarTablero: game => some(leaveBoard(game)),
  salto: game => some(buyJump(game)),
  golpe(game, { move }, _, random) {
    const at = game.fight?.dungeon ?? 0
    const turn = strike(game, move as Move, random)
    return turn && { ...turn, dungeon: at }
  },
  fabricar(game, { slot, id }, _, random) {
    if (!isSlot(slot) || typeof id !== 'string') return null
    return refund(game, craft(game, slot, id), GEAR[slot].find(p => p.id === id)?.items ?? {}, random)
  },
  encantar(game, { slot, way }, _, random) {
    const how = typeof way === 'number' ? way : undefined
    const after = isSlot(slot) ? enchant(game, slot, random, how) : null
    if (!after || !isSlot(slot)) return null
    const again = perkOf(game, 'encantador') > random() ? enchant(game, slot, random, how)! : after
    const best = again.enchant[slot] > after.enchant[slot] ? again : after
    if (!pastTop(game, 'encantador') || random() >= pastValue(game, 'encantador')) return { game: best }
    const back = game.coins - after.coins
    return { back, game: { ...best, coins: game.coins + back } }
  },
  cocinar: (game, { id }, _, random) => (id === undefined || isFood(id) ? some(cook(game, id, random)) : null),
  juntar(game, { item, n }, _, random) {
    const part = isItem(item) ? PARTS[item] : undefined
    return part && amount(n) ? refund(game, join(game, item as Item, amount(n)), { [part.of]: part.n * amount(n) }, random) : null
  },
  separar: (game, { item, n }) => (isItem(item) && amount(n) ? some(split(game, item, amount(n))) : null),
  cambiar(game, { give, get, n }) {
    const deal = dealsOf(game).find(d => d.give === give && d.get === get)
    return deal && amount(n) ? some(swap(game, deal, amount(n))) : null
  },
  vender(game, { item, n }, _, random) {
    const after = isItem(item) && amount(n) ? sell(game, item, amount(n)) : null
    const scales = after ? scalesOf(game, item as Item, amount(n), random) : 0
    return after && (scales ? { scales, game: addItems(after, { escama: scales }) } : { game: after })
  },
  abrir(game, { box }, _, random) {
    const got = isBox(box) ? open(game, box, random) : null
    // la del vacío a veces trae una cápsula del tiempo: un viaje sin empezar de nuevo
    return got && box === 'caja7' && random() < 0.1 ? { ...got, capsule: true, game: { ...got.game, travels: got.game.travels + 1 } } : got
  },
  abrirRegalo: (game, { id }) => openPresent(game, id),
  pociones: (game, { n }) => (amount(n) ? some(buyPotions(game, amount(n))) : null),
  llave: game => some(buyKey(game)),
  semilla: game => some(buySeed(game)),
  caja: (game, { box }, now) => (isBox(box) ? some(buyBox(game, box, now)) : null),
  refuerzo: (game, { i }) => (typeof i === 'number' && Object.hasOwn(BOOSTS, i) ? some(buyBoost(game, i)) : null),
  // ya no se vende: queda para los menús de antes de la 0.67
  comida: game => some(spend(game, FOOD.price)),
  viajar: (game, { area }, now) => some(goTo(game, amount(area), now)),
  diario: (game, _, now) => some(daily(game, now)),
  semanal: (game, _, now) => some(weekly(game, now)),
  respuesta: (game, { words }, now) => some(hearClaude(game, amount(words), now)),
  caballo: (game, _, __, random) => some(buyHorse(game, random)),
  entrenarCaballo: game => some(trainHorse(game)),
  fichaCaballo: game => some(buyPass(game)),
  zanahorias: (game, _, __, random) => some(feedHorse(game, random)),
  criar: (game, { mate }, now, random) => breed(game, amount(mate), now, random),
  carrera: (game, { rivals }, now, random) => race(game, Array.isArray(rivals) ? rivals : [], now, random),
  convocar: (game, { kind }, now) => (isCalled(kind) ? some(callEvent(game, kind, now)) : null),
  viajeTiempo: (game, { gift, supreme }, _, random) => (supreme !== undefined && !isSupreme(supreme) ? null : some(timeTravel(game, isTravelGift(gift) ? gift : undefined, supreme, random))),
  comprarOnda: (game, { id }, now, random) => some(buyCool(game, id, now, random)),
  comprarVuelta: (game, { id }, now, random) => buySmol(game, id, now, random),
  misionVuelta: (game, _, now) => some(cashBack(game, now)),
  abrirBanco: game => some(openBank(game)),
  banco: (game, { n }) => (typeof n === 'number' ? some(moveBank(game, n)) : null),
  alquimia: (game, { id }, now) => (isBrew(id) ? some(brew(game, id, now)) : null),
  renovar: (game, _, now) => some(renew(game, now)),
  truequeDia: (game, { n }, now) => barter(game, amount(n), now),
  saltear: game => some(skipDragon(game)),
  ultra: (game, { move }, now, random) => (isUltra(move) ? ultraTrain(game, move, now, random) : null),
  oleada: (game, _, now, random) => wave(game, now, random),
  retirarse: game => (game.waves ? payWaves(game) : null),
  volar: (game, { x, y }, _, random) => (typeof x === 'number' && typeof y === 'number' ? some(flyTo(game, x, y, random)) : null),
  juntarGalaxia: (game, _, now, random) => gatherHere(game, now, random),
  modulo: (game, _, now, random) => makeMod(game, now, random),
  ponerModulo: (game, { id, romper }) => some(useMod(game, amount(id), romper === true)),
  mejorarModulo: (game, { id, how }, _, random) => (isPolish(how) ? polishMod(game, amount(id), how, random) : null),
  recolectora: (game, { part }, now) => (isRigPart(part) ? some(takeRig(game, part, now)) : null),
  comprimir: game => some(pressWood(game)),
  cajaGalaxia: (game, _, __, random) => openGalaxyBox(game, random),
  recetaGalaxia: (game, { id }) => (isRecipe(id) ? cookSpace(game, id) : null),
  comprarOro: (game, { id }) => (isGold(id) ? some(buyGold(game, id)) : null),
  capsulas: game => some(useCapsules(game)),
  entrarGalaxia: (game, _, now) => some(enterSpace(game, now)),
  pasoGalaxia: (game, { step }, now, random) => (step === 'salir' || isStep(step) ? stepSpace(game, step, now, random) : null),
  abrirEterno: (game, _, now) => some(openEternal(game, now)),
  pelearEterno: (game, _, now) => some(faceEternal(game, now)),
  golpeEterno: (game, { move }, _, random) => (isBlow(move) ? strikeEternal(game, move, random) : null),
  forjar: (game, { slot, n }, _, random) => (slot === 'espada' || slot === 'armadura' ? forgeEternal(game, slot, Math.min(10, amount(n)), random) : null),
  mano: (game, _, now, random) => dealNow(game, now, random),
  turnoMano: (game, { i }, _, random) => turnNow(game, typeof i === 'number' ? i : null, random),
  baraja: (game, { rarity }, _, random) => (typeof rarity === 'number' ? forgeNow(game, rarity, random) : null),
  redonda: (game, { how, n }, now, random) => (how === 'aventura' || (typeof how === 'string' && Object.hasOwn(JOBS, how)) ? autoRound(game, how as Job | 'aventura', amount(n) || 1, now, random) : some(startRound(game, now))),
  ascender: game => some(ascend(game)),
  boletos: (game, { n }, now) => (amount(n) ? some(buyTickets(game, amount(n), now)) : null),
  trueque: (game, _, now) => takeOffer(game, now),
  comprarAnillo: (game, { id }, now, random) => buyRing(game, id, now, random),
  tareasNavidad: (game, _, now) => claimChores(game, now),
  mimar: (game, { how }, _, random) => (how === 'acariciar' || how === 'alimentar' ? some(soothePet(game, how, random)) : null),
  adoptar: (game, _, __, random) => befriend(game, random),
  // un pedido con un `id` que no sirve no manda a todas: no manda a ninguna
  pasear: (game, { way, id }, now, random) => (id !== undefined && !amount(id) ? null : some(walkPets(game, now, isWay(way) ? way : 'cavar', random, amount(id)))),
  mascotaArbol: (game, _, now) => some(snowPet(game, now)),
  recibir: (game, _, now, random) => welcomePets(game, now, random),
  ascenderMascota: (game, { id }) => some(ascendPet(game, amount(id))),
  bienvenida: (game, _, now) => welcome(game, now),
  desear: (game, { id }, now, random) => makeWish(game, id, now, random),
  fusionar: (game, { a, b }, _, random) => fusePets(game, amount(a), amount(b), random),
  soltar: (game, { id }) => some(freePet(game, amount(id))),
  torneo: (game, { rivals }, now, random) => petContest(game, Array.isArray(rivals) ? rivals : [], now, random),
  logros: game => cashCups(game),
  titulo: (game, { id }) => (id === '' || ownsTitle(game, id) ? { game: { ...game, title: id as string } } : null),
  comprarEpica: (game, { id }, now) => some(buyEpic(game, id, now)),
  apostar(game, { kind, bet, choice }, now, random) {
    const paid = isBet(kind) ? stake(game, bet, now) : null
    if (!paid || !isBet(kind)) return null
    const { back, text, spot, gift } = playBet(kind, amount(bet), choice === 1 || choice === 2 ? choice : 0, random)
    const done = settled(paid, amount(bet), back, text)
    return { ...done, spot, ...(gift && { game: gift === 'pocion' ? { ...done.game, potions: done.game.potions + 1 } : freeTicket(done.game, now) }) }
  },
  veintiuno(game, { bet }, now, random) {
    const paid = stake(game, bet, now)
    if (!paid) return null
    const table = newTable(amount(bet), random)
    return handOf(table.mine) === 21 ? { ...settled(paid, table.bet, 2 * table.bet, 'Veintiuno justo'), table } : { game: { ...paid, table } }
  },
  carta(game, { stand }, _, random) {
    if (!game.table) return null
    const { table, back, text } = playTable(game.table, stand === true, random)
    return back === null ? { game: { ...game, table } } : { ...settled({ ...game, table: null }, table.bet, back, text), table }
  },
  provocar: (game, { kind }, now) => some(kind === 'conejo' ? blowHorn(game, now) : isBeachParty(kind) ? throwParty(game, now) : isProvoked(kind) ? provoke(game, kind) : null),
  surfear: (game, _, now, random) => paddle(game, now, random),
  ola: (game, { trick }, now, random) => rideWave(game, trick, now, random),
  trago: (game, { id }, now) => sip(game, id, now),
  tabla: (game, { id }, now) => some(buyTable(game, id, now)),
  cajaVerano: (game, _, now) => some(megaBox(game, now)),
  tortuga: (game, _, now) => some(takeTurtle(game, now)),
  tareasVerano: (game, _, now) => cashSuns(game, now),
  colores: (game, { winner }, now) => cashTeam(game, winner, now),
  refuerzoFiesta: (game, _, now) => some(buyUp(game, now)),
  tareasFiesta: (game, _, now, random) => cashTasks(game, now, random),
  mascotaFiesta: (game, _, now) => some(takeFairPet(game, now)),
  maquina: (game, _, now, random) => pullReel(game, now, random),
  tirar: (game, { total }, now) => throwAll(game, total, now),
  cobrarJefe: (game, { total }, now) => cashFoe(game, total, now),
  // `friend` y `wed` los pone el servidor
  compartirAmor: (game, { friend, wed }, now) => shareLove(game, friend === true, wed === true, now),
  fichaAmor: (game, { friend }, now) => some(openToken(game, friend === true, now)),
  coquetear: (game, _, now, random) => flirt(game, now, random),
  conejo: (game, { how }, now, random) => handleBunny(game, how, now, random),
  dios: (game, { i }, now) => askGod(game, i, now),
  huevoCuadrado: (game, { id }, now) => some(eatSquare(game, id, now)),
  bu: (game, _, now, random) => boo(game, now, random),
  dormilona: (game, _, now) => some(nap(game, now)),
  escoba: (game, _, now, random) => rideBroom(game, now, random),
  disfrazCaballo: (game, _, now) => some(dressHorse(game, now)),
  pergamino: (game, _, now, random) => some(readScroll(game, now, random)),
  frenar: (game, { side }, now, random) => answerBat(game, side, now, random),
  elegir: (game, { i }, now, random) => (typeof i === 'number' ? resolveOdd(game, i, now, random) : null),
  /** Tocar una puesta la saca. La primera es la principal; las demás van al lado, mientras haya lugar. */
  insignia(game, { id }) {
    if (id === '') return { game: { ...game, badge: '', pins: [] } }
    if (!ownsBadge(game, id)) return null
    const worn = [game.badge, ...game.pins].filter(Boolean)
    const next = worn.includes(id) ? worn.filter(b => b !== id) : [...worn, id]
    return next.length > pinRoom(game) ? null : { game: { ...game, badge: next[0] ?? '', pins: next.slice(1) } }
  },
  comprarFondo: (game, { id }) => some(buyBack(game, id)),
  comprarAnimacion: (game, { id }) => some(buyDance(game, id)),
  comprarJuguete: (game, { id }) => some(buyToy(game, id)),
  juguete: (game, { id }) => ((id === ANY_TOY && game.toys.length > 0) || ownsToy(game, toyOf(id)?.id ?? ' ') ? { game: { ...game, toy: id as string } } : null),
  animacion: (game, { id }) => (id === '' || game.dances.includes(id as string) ? { game: { ...game, dance: id as string } } : null),
  fondo: (game, { id }) => (id === '' || game.backs.includes(id as string) ? { game: { ...game, back: id as string } } : null),
  fiesta: (game, { id }, now) => some(buyFeast(game, id, now)),
  mision: (game, _, now, random) => some(takeQuest(game, now, random)),
  dejarMision: (game, _, now) => some(dropQuest(game, now)),
  cobrarMision: (game, _, now) => cashQuest(game, now),
  calendario: (game, _, now) => calendar(game, now),
  abrirNavidad: (game, { tier, n }, now, random) => (typeof tier === 'number' && Number.isInteger(tier) && tier >= 0 && amount(n) ? openXmas(game, tier, amount(n), now, random) : null),
  armarNavidad: (game, { tier }, now) => (typeof tier === 'number' ? some(joinXmas(game, tier, now)) : null),
  adornar: (game, _, now) => dressTree(game, now),
  premioArbol: (game, _, now) => cashTree(game, now),
  comprarNavidad: (game, { id }, now) => some(buyXmas(game, id, now)),
  nombre: (game, { name }) => (cleanName(name) ? { game: { ...game, name: cleanName(name) } } : null),
  color(game, { color }) {
    if (color === SKIN || color === '') return { game: { ...game, color: '' } }
    if (!isColor(color) || color === game.color) return null
    const paid = spend(game, dyeCost(game))
    return paid && { game: { ...paid, color, dyed: game.dyed + 1 } }
  },
  sombrero(game, { hat }) {
    if (hat === '') return { game: { ...game, hat: '' } }
    return isHat(hat) && ownsHat(game, hat) ? { game: { ...game, hat } } : null
  },
  comprarSombrero(game, { hat }) {
    if (!isHat(hat) || ownsHat(game, hat) || HAT_LIST[hat]!.price === undefined) return null
    const paid = spend(game, HAT_LIST[hat]!.price!)
    return paid && { game: { ...paid, hat, hats: [...game.hats, hat] } }
  },
}
/** Dónde sale cada pieza de los artefactos, y con qué chance. */
function chancesOf(before: Game, done: Done, act: string, args: Record<string, unknown>, now: number): Chance[] {
  const out: Chance[] = []
  const { here } = before
  const fighting = act === 'cazar' || act === 'cazarJuntos' ? 'cazar' : act === 'aventura' ? 'aventura' : ''
  const party = partyNow(now)
  const relic = party && feastRelic(party.id)
  const sunset = isSummer(party)
  if (relic && sunset && act === 'ola' && done.over && done.wave) out.push([relic, 0, 0.35])
  if (relic && sunset && act === 'trago' && isColorSip(args.id)) out.push([relic, 1, 0.35])
  if (relic && act === 'compartirAmor') out.push([relic, 0, 0.15])
  if (relic && act === 'conejo' && done.tamed) out.push([relic, 0, 0.35])
  if (relic && act === 'bu' && done.scared) out.push([relic, 0, 0.25])
  if (relic && act === 'maquina') out.push([relic, 1, done.best ? 1 : done.pay ? 0.25 : 0.05])
  if (relic && act === 'frenar' && done.over) out.push([relic, 1, 0.15 + 0.15 * done.hits])
  if (relic && act === 'dios') out.push([relic, 2, 1])
  if (relic && !sunset && party.id !== 'pascua' && act === 'fiesta') out.push([relic, 2, 0.35])
  if (fighting && (here === 3 || here === 5)) out.push(fighting === 'cazar' ? ['galera', 0, 0.03] : ['galera', 1, 0.12])
  if (fighting === 'aventura' && here >= 11 && here <= 15) out.push(['maestra', 1, 0.06])
  if (fighting === 'aventura' && here > 15) out.push(['bolsillo', 4, 0.06])
  if (fighting === 'cazar') {
    const zone = Math.floor((here - 1) / 2)
    if (SHINY[zone] && done.foe?.id === SHINY[zone]) out.push(['picota', zone, 0.06])
  }
  if (act === 'cambiar') out.push(['galera', 2, 0.03])
  if (act === 'vender') out.push(['sortija', 0, Math.min(0.25, (done.game.coins - before.coins) / (4_000 * before.area ** 3))])
  if (act === 'apostar' && args.kind === 'rueda' && done.back > done.bet) out.push(['sortija', 1, 0.05 * Math.min(1, (4 * done.bet) / betCap(before.area))])
  if (act === 'caja') out.push(['sortija', 2, 0.12])
  if (act !== 'viajeTiempo' && done.game.level > before.level) out.push(['sarten', 0, 0.08])
  if (act === 'cocinar') out.push(['sarten', 1, 0.25])
  if (act === 'golpe' && done.end === 'gana' && done.dungeon < 9) out.push(['maestra', 0, 0.25])
  if (act === 'encantar') out.push(['maestra', 2, [0.01, 0.03, 0.1, 0.3][typeof args.way === 'number' ? args.way : before.area >= 7 ? 1 : 0] ?? 0])
  if (act === 'recibir') out.push(['bolsillo', 0, 0.08])
  if (act === 'viajeTiempo') out.push(['bolsillo', 1, Math.min(1, 0.2 + 0.1 * done.game.travels)])
  if (act === 'fabricar' && (GEAR[args.slot as Slot]?.find(p => p.id === args.id)?.level ?? 0) >= 20) out.push(['bolsillo', 2, 0.3])
  if (act === 'semanal') out.push(['bolsillo', 3, 0.35])
  if (act === 'turnoMano' && done.prize) {
    const { id, own } = done.prize as Won
    const rank = Object.keys(HANDS).indexOf(id)
    const upTo = (last: HandId) => rank <= Object.keys(HANDS).indexOf(last)
    if (own === 5) out.push(['mazo', 1, 0.5])
    if (upTo('escalera')) out.push(['mazo', 2, 0.5])
    if (upTo('par')) out.push(['mazo', 0, 0.1])
    out.push(['mazo', 3, 0.05])
  }
  if (act === 'abrirNavidad') out.push(['cinturon', 1, 1 - (1 - BELT_ODDS[Number(args.tier)]!) ** Math.min(50, amount(args.n), before.xmas?.gifts[Number(args.tier)] ?? 0)])
  return out
}
const relicked = (before: Game, done: Done | null, act: string, args: Record<string, unknown>, now: number, random: () => number): Done | null =>
  done && !done.died ? { ...done, game: foundPet(before, seek(done.game, chancesOf(before, done, act, args, now), random), act, args, random) } : done
/** Con una carta redonda en uso no hay calabozos, caballo ni cartas. */
const LOCKED = new Set(['entrar', 'revancha', 'tablero', 'saltear', 'entrarGalaxia', 'pelearEterno', 'criar', 'carrera', 'mano', 'turnoMano', 'baraja', 'redonda'])
/** En plena pelea de la cima solo se puede seguir, curarse y lo que no es jugar. */
const CLIMBING = new Set(['cumbre', 'curar', 'respuesta', 'nombre', 'color', 'sombrero', 'fondo', 'animacion', 'insignia', 'titulo', 'abrirRegalo'])
/** En un tablero tampoco se puede curar. */
const BOARDING = new Set(['paso', 'dejarTablero', ...[...CLIMBING].filter(act => act !== 'cumbre' && act !== 'curar')])
/** Y en la revancha, lo mismo. */
const CLASHING = new Set(['mecha', 'dejarMecha', ...[...BOARDING].filter(act => act !== 'paso' && act !== 'dejarTablero')])
/** La jugada, o null si no se puede. */
export function play(before: Game, act: string, args: Record<string, unknown>, now: number, random: () => number = Math.random): Done | null {
  if (!Object.hasOwn(ACTS, act) || (before.round > now && LOCKED.has(act))) return null
  const game = arrive(before, now)
  if ((game.rematch && !CLASHING.has(act)) || (game.summit && !CLIMBING.has(act)) || (game.board && !BOARDING.has(act)) || BANNED[depthOf(game.here)]?.includes(act)) return null
  // lo que viene después cuenta igual, sea solo o en pareja
  const as = likeOf(act)
  const out = startled(visited(gather(foraged(schooled(game, basked(decorate(toward(ACTS[act]!(game, args, now, random), as, args), as, now, random), as, args, now, random), as, args, now), act, args, random), as, args, random), as, now, random), as, now, random)
  const all = relicked(game, returned(vibing(out, act, args), as, now), act, args, now, random)
  return all && noted(wear(game, all, act, args, random), as, args, now)
}
/** Cuenta para los logros lo que ninguna jugada contaba. */
function noted(done: Done | null, act: string, args: Record<string, unknown>, now: number): Done | null {
  if (!done || done.died) return done
  let { game } = done
  const most = (what: string, n: number) => { if (n > (game.done[what] ?? 0)) game = { ...game, done: { ...game.done, [what]: n } } }
  if (act === 'cocinar' || act === 'alquimia' || act === 'encantar') game = tally(game, act)
  if (act === 'alquimia') most('coctel', Object.keys(game.brews).filter(id => isBrew(id) && game.brews[id]! > now).length)
  if (act === 'encantar') most('encanto', Math.max(...(['espada', 'armadura'] as const).map(slot => ENCHANTS[game.enchant[slot] - 1]?.[1] ?? 0)))
  if (act === 'abrir' && (args.box === 'caja5' || args.box === 'caja6' || args.box === 'caja7')) game = tally(game, 'cajaAlta')
  if (act === 'cazar' || act === 'aventura') {
    if (done.lost === 0) game = tally(game, 'ileso')
    if (game.life > 0 && game.life < 0.1 * maxLife(game)) game = tally(game, 'pelito')
  }
  return game === done.game ? done : { ...done, game }
}
/** Lo que da onda además de entrenar: lo que se cuenta con orgullo. */
function vibing(done: Done | null, act: string, args: Record<string, unknown>): Done | null {
  const vibe = !done || done.died ? 0 : act === 'ascenderMascota' ? 5 : act === 'golpe' && done.end === 'gana' && done.dungeon >= 14 ? 3 : act === 'paso' && done.end === 'gana' && done.dungeon === 14 && !done.trial ? 3 : (act === 'cumbre' || (act === 'mecha' && !done.trial)) && done.end === 'gana' ? 5 : act === 'oleada' && done.end === 'gana' ? 2
    : act === 'fabricar' && (GEAR[args.slot as Slot]?.find(p => p.id === args.id)?.stat ?? 0) >= 200 ? 5 : 0
  return vibe ? { ...done, vibe, game: { ...done!.game, cool: done!.game.cool + vibe } } : done
}
/** En la semana de bienvenida, pelear y trabajar dejan moneditas. */
function returned(done: Done | null, act: string, now: number): Done | null {
  const smol = done && !done.died ? (SMOL as Record<string, number>)[act] ?? 0 : 0
  const back = done?.game.comeback
  return smol && back && isReturning(done!.game, now) ? { ...done, smol, game: { ...done!.game, comeback: { ...back, coins: back.coins + smol, all: back.all + smol } } } : done
}
/** Las bayas épicas aparecen recogiendo y, muy de vez en cuando, peleando. */
function foraged(done: Done | null, act: string, args: Record<string, unknown>, random: () => number): Done | null {
  const chance = !done || done.died ? 0 : act === 'trabajar' && args.job === 'recoger' ? 0.08 : act === 'cazar' ? 0.003 : act === 'aventura' ? 0.03 : 0
  return done && chance && done.game.horse && random() < chance ? { ...done, berry: 1, game: { ...done.game, berries: done.game.berries + 1 } } : done
}
/** En verano: palmeras, babas, los anteojos y las tareas. En las otras fiestas completas, lo de cada una. */
function basked(done: Done | null, act: string, args: Record<string, unknown>, now: number, random: () => number): Done | null {
  const more = done && !done.died && (act !== 'contestar' || done.won) ? sunny(done.game, act, args, now, random) ?? lucky(done.game, act, args, now, random) : null
  return more ? { ...done, ...more } : done
}
export const likeOf = (act: string) => (act === 'cazarJuntos' ? 'cazar' : act)
/** Lo que la jugada le suma a la misión; `mission` avisa que con esta quedó lista. */
function toward(done: Done | null, act: string, args: Record<string, unknown>): Done | null {
  if (!done?.game.quest || done.died || ((act === 'contestar' || act === 'ultra') && !done.won)) return done
  const id = act === 'trabajar' ? args.job : act === 'juntar' ? args.item : done.foe?.id
  const game = advance(done.game, act === 'contestar' || act === 'ultra' ? 'entrenar' : act === 'entrenar' ? '' : act, String(id ?? ''), act === 'juntar' ? Number(args.n) : 1)
  return { ...done, game, ...(questDone(game) && !questDone(done.game) ? { mission: true } : {}) }
}
/** En Navidad, lo que además se encontró; quien cae peleando no trae nada. */
function decorate(raw: Done | null, act: string, now: number, random: () => number): Done | null {
  const done = raw && !raw.died && (act !== 'contestar' || raw.won) ? { ...raw, game: chored(raw.game, act, now) } : raw
  const more = done && !done.died ? festive(done.game, act, now, random) ?? (act !== 'contestar' || done.won ? partying(done.game, act, now, random) : null) : null
  return more ? { ...done, ...more } : done
}
