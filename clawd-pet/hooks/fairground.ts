/** Las jugadas de Los enamorados, Pascua y la Noche de brujas. Corre también en el servidor. */
import { addFair, addItems, type Game, gainPet, passed, rested, tally, waitOf } from './game.ts'
import { feastOf, partyNow } from './feasts.ts'
import { hasRelic } from './relics.ts'
import { dungeonOf } from './world.ts'
import {
  BAT, BLESSINGS, BOO, BROOM, BUNNY, bunnyChance, CHORES_OF, countTask, type Fair, fairIn, FOE_PAY, foeAt, FOES, GHOST, isFair, LOVE, NAP, newBunny, ORBS, questReady, REEL, ROUND_EGGS, SIDES, type Side, sideAt, spin,
  tameChance, tasksOf, tasksReady, TOKEN, UP_PRICE, type UpId, upKey, UPS, YOLKS,
} from './fairs.ts'

const dayOf = (now: number) => Math.floor((now - 3 * 3_600_000) / 86_400_000)
/** La fiesta en curso, lo suyo y sus fichas; null si no es una de estas tres. `only` la pide en particular. */
export function fairOf(game: Game, now: number, only?: Fair['id']): { f: Fair; tokens: number } | null {
  const party = partyNow(now)
  return party && isFair(party.id) && (!only || only === party.id) ? { f: fairIn(game, party.id, party.year), tokens: feastOf(game, party).n } : null
}
const give = (f: Fair, what: string, n = 1): Fair => ({ ...f, n: { ...f.n, [what]: Math.max(0, (f.n[what] ?? 0) + n) } })
const made = (f: Fair, what: string, n = 1): Fair => ({ ...f, made: { ...f.made, [what]: (f.made[what] ?? 0) + n } })
const own = (f: Fair, what: string) => f.n[what] ?? 0
const pour = (game: Game, id: UpId, now: number): Game => ({ ...game, brews: { ...game.brews, [upKey(id)]: Math.max(now, game.brews[upKey(id)] ?? 0) + UPS[id].ms } })
/** Con el artefacto de la fiesta, lo que se gana en su juego propio vale el doble. */
const twice = (game: Game, id: Fair['id']) => (hasRelic(game, id === 'amor' ? 'bombones' : id === 'pascua' ? 'mascara' : 'dientes') ? 2 : 1)

// --- para las tres ---
export function buyUp(game: Game, now: number): Game | null {
  const it = fairOf(game, now)
  return it && it.tokens >= UP_PRICE ? pour(addFair(game, -UP_PRICE, now), it.f.id, now) : null
}
export function cashTasks(game: Game, now: number, random: () => number): { game: Game; tokens: number; square: boolean } | null {
  const it = fairOf(game, now)
  const ready = it ? tasksReady(it.f, now) : []
  if (!it || !ready.length) return null
  const c = tasksOf(it.f, now)
  const tokens = ready.reduce((sum, id) => sum + CHORES_OF[it.f.id][id]!.pay, 0)
  // en Pascua, cada tarea del día puede traer un huevo cuadrado
  const square = it.f.id === 'pascua' && ready.some(id => CHORES_OF.pascua[id]!.span === 'd' && random() < 0.1)
  const f: Fair = { ...(square ? give(it.f, 'cuadrados') : it.f), chores: { ...c, paid: [...c.paid, ...ready] } }
  return { tokens, square, game: addFair({ ...game, fair: f }, tokens, now) }
}
export function takeFairPet(game: Game, now: number): Game | null {
  const it = fairOf(game, now)
  if (!it || !questReady(it.f)) return null
  const f: Fair = { ...it.f, pet: true }
  return gainPet({ ...game, fair: f.id === 'amor' ? give(f, 'ficha') : f }, partyNow(now)!.pet)
}
/** La máquina de Los enamorados y de Pascua. */
export function pullReel(game: Game, now: number, random: () => number): { game: Game; pay: number; best: boolean } | null {
  const it = fairOf(game, now)
  if (!it || it.f.id === 'brujas' || it.tokens < REEL.cost || waitOf(game, 'maquina', now) > 0) return null
  const { pay, best } = spin(random)
  const next = addFair({ ...addItems(game, best ? { caja3: 1 } : {}), fair: made(it.f, 'maquina') }, -REEL.cost, now)
  return { pay, best, game: rested(tally(pay ? addFair(next, pay, now) : next, 'maquina'), 'maquina', now) }
}
/** Le tira al jefe de todos lo que juntó. `total` lo pone el servidor: quien llega tarde no cobra las vueltas de antes. */
export function throwAll(game: Game, total: unknown, now: number): { game: Game; hit: number; what: string } | null {
  const it = fairOf(game, now)
  const foe = it && FOES[it.f.id]
  const hit = foe ? own(it.f, foe.shot) : 0
  if (!it || !foe || !hit || typeof total !== 'number') return null
  const f: Fair = it.f.made.tirar ? it.f : { ...it.f, foe: foeAt(foe.life, total).round }
  return { hit, what: foe.shot, game: { ...game, fair: made(give(f, foe.shot, -hit), 'tirar') } }
}
export const foeDue = (f: Fair, total: number) => (FOES[f.id] && f.made.tirar ? Math.max(0, foeAt(FOES[f.id]!.life, total).round - f.foe) : 0)
export function cashFoe(game: Game, total: unknown, now: number): { game: Game; tokens: number; epic: number; boxes: number } | null {
  const it = fairOf(game, now)
  const n = it && typeof total === 'number' ? foeDue(it.f, total) : 0
  if (!it || !n) return null
  const next = addItems({ ...game, epic: game.epic + n * FOE_PAY.epic, fair: { ...it.f, foe: it.f.foe + n } }, { [FOE_PAY.box]: n })
  return { tokens: n * FOE_PAY.tokens, epic: n * FOE_PAY.epic, boxes: n, game: tally(addFair(next, n * FOE_PAY.tokens, now), 'jefeFiesta') }
}

// --- Los enamorados ---
/** Pide una poción. `friend` y `wed` los pone el servidor. */
export function shareLove(game: Game, friend: boolean, wed: boolean, now: number): { game: Game; hearts: number } | null {
  const it = fairOf(game, now, 'amor')
  if (!it || !game.potions || waitOf(game, 'compartir', now) > 0) return null
  const hearts = (wed ? LOVE.spouse : friend ? LOVE.friend : LOVE.alone) * twice(game, 'amor')
  return { hearts, game: rested(tally(addFair({ ...game, potions: game.potions - 1, fair: made(it.f, 'compartir') }, hearts, now), 'compartir'), 'compartir', now) }
}
/** La ficha de la misión se abre con un amigo: paga, y deja listas la arena, el calabozo y el caballo. */
export function openToken(game: Game, friend: boolean, now: number): Game | null {
  const it = fairOf(game, now, 'amor')
  if (!it || !friend || !own(it.f, 'ficha')) return null
  return addItems({ ...game, epic: game.epic + TOKEN.epic, next: { ...game.next, arena: 0, calabozo: 0, criar: 0, carrera: 0 }, fair: give(it.f, 'ficha', -1) }, TOKEN.items)
}
/** Lo que se lleva la otra persona. */
export const lovedBack = (game: Game, token: boolean, now: number): Game =>
  token ? addItems({ ...game, epic: game.epic + TOKEN.friendEpic }, TOKEN.friendItems) : addFair(game, LOVE.other, now)
export const canFlirt = (game: Game, now: number) => { const it = fairOf(game, now, 'amor'); return !!it && it.tokens >= LOVE.flirt && !!game.fight && game.fight.dungeon < LOVE.flirtTop }
/** Coquetearle al dragón: si le gusta, lo deja pasar sin gastar la espera; si no, cae. */
export function flirt(game: Game, now: number, random: () => number) {
  if (!canFlirt(game, now)) return null
  const at = game.fight!.dungeon
  const paid = addFair(game, -LOVE.flirt, now)
  if (random() >= LOVE.flirtWins) return { end: 'pierde' as const, text: 'No le hizo ninguna gracia.', dungeon: at, coins: 0, hurt: true, game: { ...paid, life: 1, fight: null } }
  const [low, high] = dungeonOf(at)!.coins
  const coins = low + Math.floor(random() * (high - low + 1))
  return { end: 'gana' as const, text: 'Se puso colorado y lo dejó pasar.', dungeon: at, coins, hurt: false, game: tally(passed({ ...paid, coins: paid.coins + coins, fight: null, next: { ...paid.next, calabozo: 0 } }, at), 'coqueteo') }
}

// --- Pascua ---
/** Al conejo se le da de comer o se lo acaricia, y cuando está a gusto se prueba. */
export function handleBunny(game: Game, how: unknown, now: number, random: () => number): { game: Game; tamed?: boolean; tokens?: number; horn?: boolean } | null {
  const it = fairOf(game, now, 'pascua')
  const b = it?.f.bunny
  if (!it || !b) return null
  if (how === 'alimentar' || how === 'acariciar') {
    if (!b.left) return null
    const next = how === 'alimentar' ? { ...b, hunger: Math.max(0, b.hunger - 18 - Math.floor(5 * random())) } : { ...b, joy: Math.min(100, b.joy + 8 + Math.floor(5 * random())) }
    return { game: { ...game, fair: { ...it.f, bunny: { ...next, left: b.left - 1 } } } }
  }
  if (how !== 'domar') return null
  const gone: Fair = { ...it.f, bunny: null }
  if (random() >= tameChance(b)) return { tamed: false, game: { ...game, fair: gone } }
  const tokens = (BUNNY.pay + BUNNY.spare * b.left) * twice(game, 'pascua')
  // uno de cada tanto era un falso conejo dorado: deja un invocador, uno por día
  const horn = gone.horn !== dayOf(now) && random() < BUNNY.horn
  let f = countTask(made(made(give(give(gone, 'dorados'), 'rosas', 2), 'domar'), 'dorados'), 'domado', now)
  if (horn) f = { ...give(f, 'invocadores'), horn: dayOf(now) }
  return { tamed: true, tokens, horn, game: tally(addFair({ ...game, fair: f }, tokens, now), 'domar') }
}
/** El invocador llama al jefe conejo, para pelearlo con los amigos. */
export function blowHorn(game: Game, now: number): Game | null {
  const it = fairOf(game, now, 'pascua')
  return it && own(it.f, 'invocadores') ? { ...game, fair: give(it.f, 'invocadores', -1) } : null
}
export function askGod(game: Game, i: unknown, now: number): { game: Game } | null {
  const it = fairOf(game, now, 'pascua')
  const wish = typeof i === 'number' ? BLESSINGS[i] : undefined
  if (!it || !wish || own(it.f, 'redondos') < ROUND_EGGS.need) return null
  const { epic = 0, items = {}, wishes = 0 } = wish as { epic?: number; items?: Record<string, number>; wishes?: number }
  // la máscara le devuelve uno
  const paid = { ...game, epic: game.epic + epic, wishes: game.wishes + wishes, fair: give(it.f, 'redondos', (hasRelic(game, 'mascara') ? 1 : 0) - ROUND_EGGS.need) }
  return { game: tally(pour(addItems(paid, items), 'bendicion', now), 'diosConejo') }
}
export function eatSquare(game: Game, id: unknown, now: number): Game | null {
  const it = fairOf(game, now, 'pascua')
  const yolk = YOLKS.find(y => y === id)
  return it && yolk && own(it.f, 'cuadrados') ? pour({ ...game, fair: give(it.f, 'cuadrados', -1) }, yolk, now) : null
}

// --- la Noche de brujas ---
export function boo(game: Game, now: number, random: () => number): { game: Game; scared: boolean; tokens: number; potion: boolean; broom: boolean } | null {
  const it = fairOf(game, now, 'brujas')
  if (!it || waitOf(game, 'bu', now) > 0) return null
  const tired = rested({ ...game, fair: made(it.f, 'bu') }, 'bu', now)
  if (random() >= BOO.chance) return { scared: false, tokens: 0, potion: false, broom: false, game: tired }
  const tokens = Math.round((BOO.pay[0] + random() * (BOO.pay[1] - BOO.pay[0])) * (own(it.f, 'fantasma') ? BOO.ghost : 1)) * twice(game, 'brujas')
  const [potion, broom] = [random() < BOO.potion, random() < BOO.broom]
  let f = tired.fair!
  if (potion) f = give(f, 'dormilonas')
  if (broom) f = give(f, 'escobas')
  return { scared: true, tokens, potion, broom, game: tally(addFair({ ...tired, fair: f }, tokens, now), 'susto') }
}
/** Adelanta una hora todas las esperas, menos las de una vez por día o por semana. */
export function nap(game: Game, now: number): Game | null {
  const it = fairOf(game, now, 'brujas')
  if (!it || !own(it.f, 'dormilonas')) return null
  const next = Object.fromEntries(Object.entries(game.next).map(([what, at]) => [what, ['diario', 'semanal', 'mano'].includes(what) ? at : Math.max(0, at! - NAP)])) as Game['next']
  return { ...game, next, fair: give(it.f, 'dormilonas', -1) }
}
export const canRide = (game: Game) => !game.fight && !game.board && game.area < BROOM.top
/** La escoba lo pasa de área sin pelear con el dragón. */
export function rideBroom(game: Game, now: number, random: () => number): { game: Game; up: number } | null {
  const it = fairOf(game, now, 'brujas')
  if (!it || !own(it.f, 'escobas') || !canRide(game)) return null
  const at = random()
  const area = Math.min(BROOM.top, game.area + (at < BROOM.one ? 1 : at < BROOM.one + BROOM.two ? 2 : 0))
  return { up: area - game.area, game: { ...game, area, here: area > game.area ? area : game.here, fair: give(it.f, 'escobas', -1) } }
}
export function dressHorse(game: Game, now: number): Game | null {
  const it = fairOf(game, now, 'brujas')
  return it && game.horse && !own(it.f, 'fantasma') && it.tokens >= GHOST ? addFair({ ...game, fair: give(it.f, 'fantasma') }, -GHOST, now) : null
}
/** Leer un pergamino llama al murciélago; después, tres vuelos y a cada uno se le contesta. */
export function readScroll(game: Game, now: number, random: () => number): Game | null {
  const it = fairOf(game, now, 'brujas')
  if (!it || it.f.bat || own(it.f, 'orbes') < ORBS.need) return null
  return { ...game, fair: { ...made(give(it.f, 'orbes', -ORBS.need), 'pergamino'), bat: { step: 0, hits: 0, side: sideAt(random) } } }
}
export function answerBat(game: Game, reply: unknown, now: number, random: () => number): { game: Game; hit: boolean; over: boolean; hits: number; tokens: number; box: boolean } | null {
  const it = fairOf(game, now, 'brujas')
  const bat = it?.f.bat
  if (!it || !bat || !SIDES.includes(reply as Side)) return null
  const hit = reply === bat.side
  const hits = bat.hits + (hit ? 1 : 0)
  if (bat.step + 1 < BAT.rounds) return { hit, hits, over: false, tokens: 0, box: false, game: { ...game, fair: { ...it.f, bat: { step: bat.step + 1, hits, side: sideAt(random) } } } }
  const box = hits === BAT.rounds
  const tokens = BAT.pay[hits]! * twice(game, 'brujas')
  const next = addFair(addItems({ ...game, fair: { ...it.f, bat: null } }, { galletita: 5 * (hits + 1), ...(box ? { caja3: 1 } : {}) }), tokens, now)
  return { hit, hits, over: true, tokens, box, game: box ? tally(next, 'murcielago') : next }
}

/** Lo que aparece jugando, además de las fichas. */
export type Luck = { kind: 'loba' | 'conejo' | 'despierta' | 'redondo' | 'zanahoria' | 'rosa' | 'alma' | 'orbe' | 'campana'; tokens: number }
export function lucky(game: Game, act: string, args: Record<string, unknown>, now: number, random: () => number): { game: Game; luck?: Luck[] } | null {
  const it = fairOf(game, now)
  if (!it) return null
  let f = countTask(it.f, act, now)
  let more = 0
  const luck: Luck[] = []
  const found = (kind: Luck['kind'], pay = 0) => { luck.push({ kind, tokens: pay }); more += pay }
  const hunting = act === 'cazar'
  if (f.id === 'amor' && hunting && random() < LOVE.wolf) found('loba', LOVE.wolfPay * twice(game, 'amor'))
  if (f.id === 'pascua') {
    if (hunting && !f.bunny && random() < bunnyChance(f)) { f = { ...f, bunny: newBunny(random) }; found('conejo') }
    if (hunting && random() < ROUND_EGGS.chance) { f = give(f, 'redondos'); found('redondo') }
    if (act === 'cultivar' && own(f, 'zanahorias') < BUNNY.carrots && random() < 0.35) { f = give(f, 'zanahorias'); found('zanahoria') }
    if ((act === 'aventura' && random() < 0.5) || (act === 'contestar' && random() < 0.3)) { f = give(f, 'rosas'); found('rosa') }
  }
  if (f.id === 'brujas') {
    if (hunting && random() < 0.02) found('despierta', 10 * twice(game, 'brujas'))
    if (random() < (hunting ? 0.12 : act === 'contestar' ? 0.35 : act === 'trabajar' && args.job === 'pescar' ? 0.25 : 0)) { f = give(f, 'almas'); found('alma') }
    if (act === 'aventura' && random() < ORBS.chance + ORBS.bell * own(f, 'campanas') + (own(f, 'fantasma') ? ORBS.horse : 0)) { f = give(f, 'orbes'); found('orbe') }
    if (act === 'trabajar' && own(f, 'campanas') < ORBS.bells && random() < 0.08) { f = give(f, 'campanas'); found('campana') }
  }
  const next = f === game.fair ? game : { ...game, fair: f }
  return { game: more ? addFair(next, more, now) : next, ...(luck.length ? { luck } : {}) }
}
