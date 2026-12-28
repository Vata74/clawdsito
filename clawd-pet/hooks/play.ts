/**
 * Todas las jugadas, por nombre. Con cuenta las corre el servidor, con su reloj y su azar; sin cuenta,
 * esta computadora. Lo que llega en `args` puede venir de cualquiera: se revisa todo.
 */
import {
  buyBoost, buyBox, buyKey, buyPotions, buySeed, collect, cook, craft, daily, dealsOf, enchant, enter, farm, FOOD, heal, JOBS, join, learn, open, openPresent, quiz, sell, spend, split, strike,
  breed, buyHorse, callEvent, feedHorse, race, trainHorse, advance, cashQuest, dropQuest, questDone, takeQuest, buyXmas, calendar, cashTree, dressTree, festive, joinXmas, openXmas, swap, tally, train, trainXp, trip, turnXp, waitOf, weekly, work,
} from './game.ts'
import type { Game, Job } from './game.ts'
import { isCalled } from './events.ts'
import { dyeCost, HAT_LIST, isColor, isHat, ownsHat, SKIN } from './looks.ts'
import { BOOSTS, BOXES, ITEMS } from './world.ts'
import type { BoxId, Item, Move, Slot } from './world.ts'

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

const ACTS: Record<string, Act> = {
  cazar: outing('cazar'),
  aventura: outing('aventura'),
  trabajar(game, { job }, now, random) {
    if (typeof job !== 'string' || !Object.hasOwn(JOBS, job) || game.fight || waitOf(game, 'trabajo', now) > 0) return null
    const haul = work(job as Job, game.area, random)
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
    const xp = won ? trainXp(game.area, random) : 0
    const after = { ...game, quiz: null }
    return { game: won ? learn(tally(after, 'acierto'), xp) : after, won, xp, answer }
  },
  curar: (game, { what }) => some(heal(game, what === 'pan' ? 'pan' : 'pocion')),
  entrar: (game, _, now) => some(enter(game, now)),
  golpe(game, { move }, _, random) {
    const at = game.fight?.dungeon ?? 0
    const turn = strike(game, move as Move, random)
    return turn && { ...turn, dungeon: at }
  },
  fabricar: (game, { slot, id }) => (isSlot(slot) && typeof id === 'string' ? some(craft(game, slot, id)) : null),
  encantar: (game, { slot }, _, random) => (isSlot(slot) ? some(enchant(game, slot, random)) : null),
  cocinar: game => some(cook(game)),
  juntar: (game, { item, n }) => (isItem(item) && amount(n) ? some(join(game, item, amount(n))) : null),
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
  Object.hasOwn(ACTS, act) ? decorate(toward(ACTS[act]!(game, args, now, random), act, args), act, now, random) : null
/** Lo que la jugada le suma a la misión; `mission` avisa que con esta quedó lista. */
function toward(done: Done | null, act: string, args: Record<string, unknown>): Done | null {
  if (!done?.game.quest || done.died || (act === 'contestar' && !done.won)) return done
  const id = act === 'trabajar' ? args.job : act === 'juntar' ? args.item : done.foe?.id
  const game = advance(done.game, act === 'contestar' ? 'entrenar' : act === 'entrenar' ? '' : act, String(id ?? ''), act === 'juntar' ? Number(args.n) : 1)
  return { ...done, game, ...(questDone(game) && !questDone(done.game) ? { mission: true } : {}) }
}
/** En Navidad, lo que además se encontró; quien cae peleando no trae nada. */
function decorate(done: Done | null, act: string, now: number, random: () => number): Done | null {
  const more = done && !done.died ? festive(done.game, act, now, random) : null
  return more ? { ...done, ...more } : done
}
