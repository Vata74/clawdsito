/**
 * Todas las jugadas, por nombre. Con cuenta las corre el servidor, con su reloj y su azar; sin cuenta,
 * esta computadora. Lo que llega en `args` puede venir de cualquiera: se revisa todo.
 */
import {
  buyBoost, buyBox, buyKey, buyPotions, buySeed, collect, cook, craft, daily, dealsOf, enchant, enter, farm, FOOD, heal, JOBS, join, learn, open, openPresent, quiz, sell, spend, split, strike,
  buyRing, buyTickets, chored, claimChores, meetMerchant, takeOffer, timeTravel, travelXp, befriend, freePet, fusePets, meetStray, petContest, soothePet, walkPets, welcomePets, addItems, buyEpic, rested, breed, buyHorse, callEvent, feedHorse, race, trainHorse, advance, cashQuest, dropQuest, questDone, takeQuest, buyXmas, calendar, cashTree, dressTree, festive, joinXmas, openXmas, swap, tally, train, trainXp, trip, turnXp, waitOf, weekly, work,
} from './game.ts'
import type { Game, Job } from './game.ts'
import { isCalled } from './events.ts'
import { betCap, handOf, isBet, newTable, playBet, playTable } from './bets.ts'
import { perkOf, practice } from './careers.ts'
import { findThings } from './finds.ts'
import { cashCups, ownsTitle } from './cups.ts'
import { dyeCost, HAT_LIST, isColor, isHat, ownsHat, SKIN } from './looks.ts'
import { BOOSTS, BOXES, GEAR, ITEMS, PARTS, priceOf } from './world.ts'
import type { BoxId, Item, Items, Move, Slot } from './world.ts'

export type Done = { game: Game } & Record<string, any>
type Act = (game: Game, args: Record<string, unknown>, now: number, random: () => number) => Done | null
const some = (game: Game | null): Done | null => game && { game }
const amount = (n: unknown): number => (typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 1e9 ? n : 0)
const isItem = (item: unknown): item is Item => ITEMS.includes(item as Item)
const isSlot = (slot: unknown): slot is Slot => slot === 'espada' || slot === 'armadura'
const isBox = (box: unknown): box is BoxId => BOXES.includes(box as BoxId)
export const cleanName = (raw: unknown) => (typeof raw === 'string' ? [...raw.replace(/[<>\p{C}]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 12).join('').trim() : '')
const outing = (kind: 'cazar' | 'aventura'): Act => (game, _, now, random) => (game.fight || waitOf(game, kind, now) > 0 ? null : trip(game, kind, now, random))
/** Entre una respuesta de Claude y otra que cuente. */
const TURN_GAP = 20_000

/** Un artesano a veces recupera el 10% de lo que gastó. */
function refund(before: Game, after: Game | null, spent: Items, random: () => number): Done | null {
  if (!after || !(perkOf(before, 'artesano') > random())) return some(after)
  const items = Object.fromEntries(Object.entries(spent).map(([item, n]) => [item, Math.floor(n / 10)]).filter(([, n]) => n)) as Items
  return Object.keys(items).length ? { game: addItems(after, items), refund: items } : { game: after }
}
/** Una apuesta que terminó. `back` incluye lo apostado. */
const settled = (paid: Game, bet: number, back: number, text: string): Done => {
  const after = tally({ ...paid, coins: paid.coins + back }, 'apuesta')
  return { bet, back, text, game: back > bet ? tally(after, 'apuestaGanada') : after }
}
/** Las cartas y las piezas que aparecen peleando, al cobrar una misión o al vencer un dragón. */
function gather(done: Done | null, act: string, random: () => number): Done | null {
  if (!done || done.died) return done
  const from = act === 'cazar' || act === 'aventura' ? act : act === 'cobrarMision' ? 'mision' : act === 'golpe' && done.end === 'gana' ? 'dragon' : null
  const more = from && findThings(done.game, from, done.foe?.id ?? '', random)
  return more ? { ...done, ...more } : done
}
/** Un mercader puede cruzarse con el que trabaja o pelea. */
function visited(done: Done | null, act: string, now: number, random: () => number): Done | null {
  const met = done && !done.died && (act === 'cazar' || act === 'aventura' || act === 'trabajar') ? meetMerchant(done.game, now, random) : null
  return met ? { ...done, game: met, offer: true } : done
}
/** La experiencia de oficio que deja cada jugada. */
function schooled(before: Game, done: Done | null, act: string, args: Record<string, unknown>): Done | null {
  if (!done) return null
  const n = amount(args.n)
  const [id, xp] = act === 'trabajar' ? ['trabajador', 12] as const
    : act === 'cultivar' ? ['trabajador', 15] as const
      : act === 'fabricar' ? ['artesano', 60] as const
        : act === 'juntar' ? ['artesano', Math.min(100, 4 * n)] as const
          // lo que se vende cuenta más cuanto más vale para el área
          : act === 'vender' ? ['mercader', Math.min(150, (Math.min(n, before.items[args.item as Item] ?? 0) * priceOf(args.item as Item)) / (40 * before.area ** 2))] as const
            : act === 'encantar' ? ['encantador', 25] as const
              : act === 'abrir' ? ['cajero', 20 * (1 + BOXES.indexOf(args.box as BoxId))] as const : ['cajero', 0] as const
  const { game, rose } = practice(done.game, id, xp)
  return { ...done, game, ...(rose ? { rose } : {}) }
}

const ACTS: Record<string, Act> = {
  cazar: outing('cazar'),
  aventura: outing('aventura'),
  trabajar(game, { job }, now, random) {
    if (typeof job !== 'string' || !Object.hasOwn(JOBS, job) || game.fight || waitOf(game, 'trabajo', now) > 0) return null
    const haul = work(job as Job, game.area, random)
    // un trabajador con experiencia a veces trae el doble
    if (haul && perkOf(game, 'trabajador') > 0 && random() < perkOf(game, 'trabajador')) {
      const items = Object.fromEntries(Object.entries(haul.items).map(([item, n]) => [item, 2 * n]))
      const twice = { ...haul, items, coins: 2 * haul.coins }
      return { ...twice, double: true, game: collect(game, job as Job, twice, now) }
    }
    return haul && { ...haul, game: collect(game, job as Job, haul, now) }
  },
  cultivar: (game, _, now, random) => (game.fight || waitOf(game, 'cultivar', now) > 0 ? null : farm(game, now, random)),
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
  entrar: (game, _, now) => some(enter(game, now)),
  golpe(game, { move }, _, random) {
    const at = game.fight?.dungeon ?? 0
    const turn = strike(game, move as Move, random)
    return turn && { ...turn, dungeon: at }
  },
  fabricar(game, { slot, id }, _, random) {
    if (!isSlot(slot) || typeof id !== 'string') return null
    return refund(game, craft(game, slot, id), GEAR[slot].find(p => p.id === id)?.items ?? {}, random)
  },
  encantar(game, { slot }, _, random) {
    const after = isSlot(slot) ? enchant(game, slot, random) : null
    if (!after || !isSlot(slot) || !(perkOf(game, 'encantador') > random())) return some(after)
    const again = enchant(game, slot, random)!
    return { game: again.enchant[slot] > after.enchant[slot] ? again : after }
  },
  cocinar: game => some(cook(game)),
  juntar(game, { item, n }, _, random) {
    const part = isItem(item) ? PARTS[item] : undefined
    return part && amount(n) ? refund(game, join(game, item as Item, amount(n)), { [part.of]: part.n * amount(n) }, random) : null
  },
  separar: (game, { item, n }) => (isItem(item) && amount(n) ? some(split(game, item, amount(n))) : null),
  cambiar(game, { give, get, n }) {
    const deal = dealsOf(game).find(d => d.give === give && d.get === get)
    return deal && amount(n) ? some(swap(game, deal, amount(n))) : null
  },
  vender: (game, { item, n }) => (isItem(item) && amount(n) ? some(sell(game, item, amount(n))) : null),
  abrir: (game, { box }, _, random) => (isBox(box) ? open(game, box, random) : null),
  abrirRegalo: (game, { id }) => openPresent(game, id),
  pociones: (game, { n }) => (amount(n) ? some(buyPotions(game, amount(n))) : null),
  llave: game => some(buyKey(game)),
  semilla: game => some(buySeed(game)),
  caja: (game, { box }, now) => (isBox(box) ? some(buyBox(game, box, now)) : null),
  refuerzo: (game, { i }) => (typeof i === 'number' && Object.hasOwn(BOOSTS, i) ? some(buyBoost(game, i)) : null),
  comida: game => some(spend(game, FOOD.price)),
  viajar: (game, { area }) => (amount(area) && amount(area) <= game.area ? { game: { ...game, here: amount(area) } } : null),
  diario: (game, _, now) => some(daily(game, now)),
  semanal: (game, _, now) => some(weekly(game, now)),
  respuesta: (game, _, now) => (Math.abs(now - game.heard) < TURN_GAP ? null : { game: { ...learn(game, turnXp(game)), heard: now } }),
  caballo: (game, _, __, random) => some(buyHorse(game, random)),
  entrenarCaballo: game => some(trainHorse(game)),
  zanahorias: (game, _, __, random) => some(feedHorse(game, random)),
  criar: (game, { mate }, now, random) => breed(game, amount(mate), now, random),
  carrera: (game, { rivals }, now, random) => race(game, Array.isArray(rivals) ? rivals : [], now, random),
  convocar: (game, { kind }, now) => (isCalled(kind) ? some(callEvent(game, kind, now)) : null),
  viajeTiempo: game => some(timeTravel(game)),
  boletos: (game, { n }, now) => (amount(n) ? some(buyTickets(game, amount(n), now)) : null),
  trueque: (game, _, now) => takeOffer(game, now),
  comprarAnillo: (game, { id }, now, random) => buyRing(game, id, now, random),
  tareasNavidad: (game, _, now) => claimChores(game, now),
  mimar: (game, { how }, _, random) => (how === 'acariciar' || how === 'alimentar' ? some(soothePet(game, how, random)) : null),
  adoptar: (game, _, __, random) => befriend(game, random),
  pasear: (game, _, now) => some(walkPets(game, now)),
  recibir: (game, _, now, random) => welcomePets(game, now, random),
  fusionar: (game, { a, b }, _, random) => fusePets(game, amount(a), amount(b), random),
  soltar: (game, { id }) => some(freePet(game, amount(id))),
  torneo: (game, { rivals }, now, random) => petContest(game, Array.isArray(rivals) ? rivals : [], now, random),
  logros: game => cashCups(game),
  titulo: (game, { id }) => (id === '' || ownsTitle(game, id) ? { game: { ...game, title: id as string } } : null),
  comprarEpica: (game, { id }, now) => some(buyEpic(game, id, now)),
  apostar(game, { kind, bet, choice }, now, random) {
    const paid = isBet(kind) && !game.table && amount(bet) && amount(bet) <= betCap(game.area) && waitOf(game, 'apuesta', now) <= 0 ? spend(game, amount(bet)) : null
    if (!paid || !isBet(kind)) return null
    const { back, text } = playBet(kind, amount(bet), typeof choice === 'number' ? choice : 0, random)
    return settled(rested(paid, 'apuesta', now), amount(bet), back, text)
  },
  veintiuno(game, { bet }, now, random) {
    const paid = !game.table && amount(bet) && amount(bet) <= betCap(game.area) && waitOf(game, 'apuesta', now) <= 0 ? spend(game, amount(bet)) : null
    if (!paid) return null
    const table = newTable(amount(bet), random)
    return handOf(table.mine) === 21 ? { ...settled(rested(paid, 'apuesta', now), table.bet, Math.round(2.5 * table.bet), 'Veintiuno justo'), table } : { game: { ...rested(paid, 'apuesta', now), table } }
  },
  carta(game, { stand }, _, random) {
    if (!game.table) return null
    const { table, back, text } = playTable(game.table, stand === true, random)
    return back === null ? { game: { ...game, table } } : { ...settled({ ...game, table: null }, table.bet, back, text), table }
  },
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
/** La jugada, o null si no se puede. */
export const play = (game: Game, act: string, args: Record<string, unknown>, now: number, random: () => number = Math.random): Done | null =>
  Object.hasOwn(ACTS, act) ? visited(gather(schooled(game, decorate(toward(ACTS[act]!(game, args, now, random), act, args), act, now, random), act, args), act, random), act, now, random) : null
/** Lo que la jugada le suma a la misión; `mission` avisa que con esta quedó lista. */
function toward(done: Done | null, act: string, args: Record<string, unknown>): Done | null {
  if (!done?.game.quest || done.died || (act === 'contestar' && !done.won)) return done
  const id = act === 'trabajar' ? args.job : act === 'juntar' ? args.item : done.foe?.id
  const game = advance(done.game, act === 'contestar' ? 'entrenar' : act === 'entrenar' ? '' : act, String(id ?? ''), act === 'juntar' ? Number(args.n) : 1)
  return { ...done, game, ...(questDone(game) && !questDone(done.game) ? { mission: true } : {}) }
}
/** En Navidad, lo que además se encontró; quien cae peleando no trae nada. */
function decorate(raw: Done | null, act: string, now: number, random: () => number): Done | null {
  const done = raw && !raw.died && (act !== 'contestar' || raw.won) ? { ...raw, game: chored(raw.game, act, now) } : raw
  const more = done && !done.died ? festive(done.game, act, now, random) : null
  return more ? { ...done, ...more } : done
}
