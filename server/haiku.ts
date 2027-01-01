/**
 * Haiku, el jugador automático. Son reglas fijas, no un modelo: juega con las mismas jugadas, esperas, precios y
 * azar que los demás, y nunca mira un resultado antes de elegir. Acá decide; index.ts le da la cuenta y lo despierta.
 */
import { attackOf, canCook, canCraft, comebackGift, defenseOf, enchantCost, enter, type Game, hasKey, horseTop, JOB_NAMES, type Job, keyOf, maxLife, pieceOf, POTION, type Provoked, PROVOKE, questDone, SEED, strike, tierOf, trainPrice, tripRange, waitOf } from '../clawd-pet/hooks/game.ts'
import { dayOf } from '../clawd-pet/hooks/turns.ts'
import { CUPS, cupsReady, ownsTitle } from '../clawd-pet/hooks/cups.ts'
import { CANDY, type Dragon, dungeonOf, hitParty, type Move, type Party } from '../clawd-pet/hooks/dragons.ts'
import type { Duo, DuoMove, Role } from '../clawd-pet/hooks/duo.ts'
import { BACKS, BADGES, DANCES, ownsBadge, pinRoom } from '../clawd-pet/hooks/flair.ts'
import { HORSE } from '../clawd-pet/hooks/horse.ts'
import { HAT_LIST, ownsHat } from '../clawd-pet/hooks/looks.ts'
import { ODDITIES } from '../clawd-pet/hooks/odd.ts'
import { canFuse, isFull } from '../clawd-pet/hooks/pets.ts'
import { play } from '../clawd-pet/hooks/play.ts'
import { ALL_BOXES, AREAS, areaOf, BOX_LOOT, BOXES, GEAR, type Item, type Items, PARTS, type Piece, RATES, SEED_OF, type Slot } from '../clawd-pet/hooks/world.ts'
import { calendarReady, choresReady, daysLeft, JOIN, treeOf, TREE, xmasOf } from '../clawd-pet/hooks/xmas.ts'

/**
 * `top`: el área donde se queda, la del más avanzado de su gremio, para poder pelear los dragones con él. `mate`: el mejor
 * rango de caballo entre los amigos. `open`: si tiene con quién compartir los eventos que se llaman.
 */
export type Around = { top: number; mate: number; open: boolean; rivals: readonly { name: string; tier: number; level: number }[]; racers: readonly { name: string; tier: number }[] }
export type Step = { act: string; args?: Record<string, unknown> }
type Random = () => number

const SLOTS = ['espada', 'armadura'] as const
const have = (game: Game, item: Item) => game.items[item] ?? 0
const ready = (game: Game, wait: Parameters<typeof waitOf>[1], now: number) => waitOf(game, wait, now) <= 0

// --- el equipo ---
/** La mejor pieza que puede llegar a tener acá, entre las que mejoran lo que lleva. */
export function goalOf(game: Game, slot: Slot): Piece | null {
  const now = pieceOf(game, slot)?.stat ?? 0
  const can = (p: Piece) => p.stat > now && p.level <= game.level && game.travels >= (p.travels ?? 0) && !p.deep && !p.energy
    && Object.keys(p.items).every(item => areaOf(item as Item) <= game.area && (item !== 'ultra' || game.area >= 9))
  return GEAR[slot].filter(can).reduce<Piece | null>((best, p) => (!best || p.stat > best.stat ? p : best), null)
}
/** Lo que más adelante le va a hacer falta: de eso no vende. */
const SAVED: Items = { piel: 50, ojo: 50, cuerno: 50, pelo: 40, chip: 20, rubi: 12 }
/** El próximo paso para juntar `n` de algo: hacerlo con lo que tiene, o qué sale a buscar. `kept` es lo que ya está apartado. */
function towards(game: Game, item: Item, n: number, kept: Items, deep = 0): Step | { lack: Item } | null {
  const missing = n + (kept[item] ?? 0) - have(game, item)
  if (missing <= 0) return null
  if (deep > 8) return { lack: item }
  const part = PARTS[item]
  if (part) {
    const need = part.n * missing
    const free = have(game, part.of) - (kept[part.of] ?? 0)
    // junta de a tandas: lo que salga ahora, sin esperar a tener todo
    const n = Math.min(missing, Math.floor(free / part.n))
    return n > 0 ? { act: 'juntar', args: { item, n } } : towards(game, part.of, need, kept, deep + 1)
  }
  const rates = RATES[game.area - 1]!
  const at = (['pez', 'manzana', 'rubi'] as const).indexOf(item as 'pez')
  const spare = (of: Item) => have(game, of) - (kept[of] ?? 0)
  if (at >= 0 && rates[at]) {
    const n = Math.min(missing, Math.floor(spare('tronco') / rates[at]!))
    return n > 0 ? { act: 'cambiar', args: { give: 'tronco', get: item, n } } : { lack: item }
  }
  if (item === 'tronco') {
    for (const [i, of] of (['pez', 'manzana', 'rubi'] as const).entries()) {
      const rate = rates[i]!
      const n = rate ? Math.min(spare(of), Math.ceil(missing / rate)) : 0
      if (n > 0) return { act: 'cambiar', args: { give: of, get: 'tronco', n } }
    }
  }
  return { lack: item }
}
const JOB_FOR: Partial<Record<Item, Job>> = { tronco: 'talar', pez: 'pescar', dorado: 'pescar', pezepico: 'pescar', manzana: 'recoger', banana: 'recoger', rubi: 'minar' }
type Plan = { step: Step | null; lacks: Item[]; coins: number; kept: Items }
/** Qué falta para la próxima espada y la próxima armadura, y qué puede hacer ya. */
function planOf(game: Game): Plan {
  const plan: Plan = { step: null, lacks: [], coins: 0, kept: {} }
  // primero la que menos mejoró: el dragón pide las dos
  const goals = SLOTS.map(slot => ({ slot, goal: goalOf(game, slot), at: pieceOf(game, slot)?.stat ?? 0 })).sort((a, b) => a.at - b.at)
  for (const { slot, goal } of goals) {
    if (!goal) continue
    if (canCraft(game, goal)) return { ...plan, step: { act: 'fabricar', args: { slot, id: goal.id } } }
    plan.coins += goal.coins
    const wants = Object.entries(goal.items) as [Item, number][]
    // aparta todo lo que pide la pieza, para no gastar en una parte lo que hace falta entero
    const all = wants.reduce<Items>((sum, [item, n]) => ({ ...sum, [item]: (sum[item] ?? 0) + n }), plan.kept)
    const lacks: Item[] = []
    for (const [item, n] of wants) {
      const next = towards(game, item, n, { ...all, [item]: all[item]! - n })
      if (next && 'act' in next) return { ...plan, step: next }
      if (next) lacks.push(next.lack)
      // de a un material por vez: madera, peces y fruta se cambian entre sí, y buscar dos juntos sería ir y volver
      if (next && JOB_FOR[next.lack]) break
    }
    plan.lacks.push(...lacks)
    plan.kept = all
    if (lacks.some(item => JOB_FOR[item])) break
  }
  return plan
}
function jobOf(game: Game, plan: Plan, coins: number): Job {
  const can = (job: Job) => tierOf(job, game.area) >= 0
  const { quest } = game
  if (quest?.what === 'trabajar' && !questDone(game) && JOB_NAMES.includes(quest.id as Job) && can(quest.id as Job)) return quest.id as Job
  for (const lack of plan.lacks) { const job = JOB_FOR[lack]; if (job && can(job)) return job }
  if (coins > 0 && can('minar')) return 'minar'
  return can('recoger') && have(game, 'banana') < 5 && game.juice < 5 ? 'recoger' : 'talar'
}
/** El área más avanzada donde anda el monstruo que pide la misión: puede haberla pedido antes de pasar a otra. */
function questArea(game: Game, kind: 'cazar' | 'aventura'): number {
  const { quest } = game
  if (quest?.what !== kind || questDone(game)) return 0
  for (let area = game.area; area > 0; area--) if (AREAS[area - 1]![kind === 'cazar' ? 'hunt' : 'adventure'].some(f => f.id === quest.id)) return area
  return 0
}
/** Dónde cazar: donde salga lo que le falta, o lo más lejos que aguante. */
function groundOf(game: Game, plan: Plan, now: number): number {
  const asked = questArea(game, 'cazar')
  if (asked && survives(game, 'cazar', asked, now)) return asked
  for (const lack of plan.lacks) for (let area = game.area; area > 0; area--) if (AREAS[area - 1]!.drop === lack && survives(game, 'cazar', area, now)) return area
  for (let area = game.area; area > 1; area--) if (survives(game, 'cazar', area, now)) return area
  return 1
}
const worst = (game: Game, kind: 'cazar' | 'aventura', here: number, now: number) => Math.max(...tripRange({ ...game, here }, kind, now).lost)
const survives = (game: Game, kind: 'cazar' | 'aventura', here: number, now: number) => worst(game, kind, here, now) < maxLife(game)

// --- los dragones ---
/** Un golpe razonable: remata si alcanza, se cura si el próximo lo voltea y, si no, pega fuerte. */
function usual(attack: number, defense: number, life: number, max: number, dragon: Dragon, moves: readonly Move[], at = dragon.at): Move {
  const hit = Math.max(0, at - defense) * 1.1
  if (dragon.hp <= attack * 1.2) return 'mordida'
  return moves.includes('cura') && life <= hit && max * 0.2 > hit * 0.6 ? 'cura' : 'poder'
}
const TRIES = 40
/** El movimiento que más veces termina bien, jugando la pelea muchas veces en la cabeza con dados propios. */
const bestOf = (moves: readonly Move[], score: (move: Move) => number): Move => moves.map(move => ({ move, n: score(move) })).reduce((a, b) => (b.n > a.n ? b : a)).move
function finish(game: Game, random: Random): number {
  for (let i = 0; i < 200 && game.fight; i++) {
    const turn = strike(game, usual(attackOf(game), defenseOf(game), game.life, maxLife(game), game.fight, dungeonOf(game.fight.dungeon)!.moves), random)
    if (!turn || turn.end === 'pierde') return 0
    if (turn.end === 'gana') return 1
    game = turn.game
  }
  return 0
}
export function soloMove(game: Game, random: Random): Move {
  return bestOf(dungeonOf(game.fight!.dungeon)!.moves, move => {
    let won = 0
    for (let i = 0; i < TRIES; i++) { const turn = strike(game, move, random); won += !turn || turn.end === 'pierde' ? 0 : turn.end === 'gana' ? 1 : finish(turn.game, random) }
    return won
  })
}
/** Qué tan seguido le ganaría ahora al dragón de su área, con la vida llena. */
export function soloOdds(game: Game, now: number, random: Random): number {
  const inside = enter({ ...game, key: true, life: maxLife(game), next: { ...game.next, calabozo: 0 } }, now)
  if (!inside) return 0
  let won = 0
  for (let i = 0; i < 60; i++) won += finish(inside, random)
  return won / 60
}
/** Su golpe cuando le toca en un grupo. */
export function partyMove(party: Party, id: number, random: Random): Move {
  const { moves } = dungeonOf(party.dungeon)!
  const end = (p: Party | null) => {
    for (let i = 0; i < 300 && p && !p.end; i++) {
      const m = p.members.find(x => x.id === p!.turn)!
      // en el de Caramelo el golpe depende de cada uno: con un promedio alcanza para elegir
      p = hitParty(p, m.id, p.step, usual(m.attack, m.defense, m.life, m.max, p, moves, party.dungeon === CANDY ? m.defense + 0.2 * m.max : p.at), random)
    }
    return p?.end === 'gana' ? 1 : 0
  }
  return bestOf(moves, move => { let won = 0; for (let i = 0; i < TRIES; i++) won += end(hitParty(party, id, party.step, move, random)); return won })
}
/** El Dragón Extremo, de a dos: cargar hasta 100 justo, o cuidar al que carga. */
export function duoMove(duo: Duo, role: Role): DuoMove {
  if (role === 'ataca') return duo.charge >= 100 ? 'atacar' : 'cargar'
  if (!duo.weak) return 'debilitar'
  if (duo.armor < 2) return 'reforzar'
  if (!duo.shielded) return 'invulnerable'
  return duo.life.defiende <= 15 || (duo.shield > 0 && duo.life.defiende < 100) ? 'curar' : 'proteger'
}

// --- cómo se ve ---
/** Lo que le toca ponerse hoy de lo que tiene: cambia una vez por día, no a cada rato. */
const today = (all: string[], now: number) => all[dayOf(now) % all.length] ?? ''
const highest = (ids: string[], kind: string) => ids.filter(id => id.startsWith(kind)).slice(-1)
/** Las insignias que muestra: las ganadas más difíciles y, si sobra lugar, la mayor de logros y la mayor de onda. */
function pinsOf(game: Game): string[] {
  const won = Object.keys(BADGES).filter(id => ownsBadge(game, id))
  return [...won.filter(id => !/^(onda|logros)/.test(id)).reverse(), ...highest(won, 'logros'), ...highest(won, 'onda')].slice(0, pinRoom(game))
}
/** Las épicas que no gasta en verse bien: alcanzan para el evento más caro. */
const PARTY_FUND = Math.max(...Object.values(PROVOKE))
/** El evento que compra para todos, cuando hay con quién: el mejor que pueda pagar. */
export function treat(game: Game): Provoked | null {
  const all = (Object.keys(PROVOKE) as Provoked[]).filter(kind => game.epic >= PROVOKE[kind])
  return all.sort((a, b) => PROVOKE[b] - PROVOKE[a])[0] ?? null
}
/**
 * Lo que regala para el logro de regalar: troncos de a uno, que cada uno cuenta. Van de a cincuenta por paquete, para
 * que quien los recibe no tenga que abrir doscientos, y sin gastar más de un cuarto de la madera.
 */
export function present(game: Game): { what: Item; n: number } | null {
  const left = CUPS.regalo!.steps.at(-1)! - (game.done.regalo ?? 0)
  const n = Math.min(left, 50)
  return n > 0 && have(game, 'tronco') >= 4 * n ? { what: 'tronco', n } : null
}
/** Se viste con lo que ganó y gasta en eso solo lo que le sobra. */
function dress(game: Game, free: number, now: number): Step | null {
  if (game.dyed === 0) return { act: 'color', args: { color: '#3dbec4' } }
  const pins = pinsOf(game)
  const worn = [game.badge, ...game.pins].filter(Boolean)
  const swap = worn.find(id => !pins.includes(id)) ?? pins.find(id => !worn.includes(id))
  if (swap) return { act: 'insignia', args: { id: swap } }
  const title = Object.keys(CUPS).filter(id => ownsTitle(game, id)).at(-1) ?? ''
  if (title !== game.title) return { act: 'titulo', args: { id: title } }
  const back = Object.keys(BACKS).find(id => !game.backs.includes(id) && game.epic >= BACKS[id]!.price + PARTY_FUND)
  if (back && game.backs.length <= game.dances.length) return { act: 'comprarFondo', args: { id: back } }
  const dance = Object.keys(DANCES).find(id => !game.dances.includes(id) && game.epic >= DANCES[id]!.price + PARTY_FUND)
  if (dance) return { act: 'comprarAnimacion', args: { id: dance } }
  const shop = Object.keys(HAT_LIST).find(id => HAT_LIST[id]!.price !== undefined && !ownsHat(game, id) && free >= 5 * HAT_LIST[id]!.price!)
  if (shop) return { act: 'comprarSombrero', args: { hat: shop } }
  const hat = today(Object.keys(HAT_LIST).filter(id => ownsHat(game, id)), now)
  if (hat !== game.hat) return { act: 'sombrero', args: { hat } }
  if (today(game.backs, now) !== game.back) return { act: 'fondo', args: { id: today(game.backs, now) } }
  return today(game.dances, now) === game.dance ? null : { act: 'animacion', args: { id: today(game.dances, now) } }
}

// --- lo que hace solo ---
/** Lo que guarda sin gastar: la llave que va a necesitar y lo que pide el equipo. */
function reserve(game: Game, plan: Plan, now: number): number {
  return plan.coins + (hasKey(game, now) ? 0 : keyOf(game)) + 20 * POTION
}
/** La Navidad: abre, junta y adorna; el dorado es para la llave, así puede ir al Dragón de Caramelo con sus amigos. */
function feast(game: Game, now: number): Step | null {
  const x = xmasOf(game, now)
  if (!x) return null
  if (calendarReady(x, now)) return { act: 'calendario' }
  if (choresReady(x, now).length) return { act: 'tareasNavidad' }
  if (!x.prize && treeOf(x) >= 100) return { act: 'premioArbol' }
  if (x.adornos > 0 && x.tree.adornos < TREE.adornos) return { act: 'adornar' }
  if (x.copos >= 500 && !x.pets.includes('muneco')) return { act: 'comprarNavidad', args: { id: 'muneco' } }
  const last = daysLeft(now) <= 1
  // con una llave en la mano guarda los demás dorados para las próximas; el último día los abre, que si no se pierden
  if (x.gifts[3]! > 0 && !x.key) return { act: 'comprarNavidad', args: { id: 'llaveDorada' } }
  if (x.gifts[3]! > 0 && last) return { act: 'abrirNavidad', args: { tier: 3, n: 1 } }
  for (let tier = 2; tier >= 0 && !last; tier--) if ((tier > 0 || x.opened >= 30) && x.gifts[tier]! >= JOIN.n && x.copos >= JOIN.copos[tier]!) return { act: 'armarNavidad', args: { tier } }
  const open = last ? [0, 1, 2].find(tier => x.gifts[tier]! > 0) : x.gifts[0]! > 0 && x.opened < 30 ? 0 : undefined
  return open === undefined ? null : { act: 'abrirNavidad', args: { tier: open, n: x.gifts[open]! } }
}
/** Lo que trae una misión que se puede terminar; las que no le convienen, las deja. */
function errand(game: Game, now: number): Step | null {
  const { quest } = game
  if (!quest) return ready(game, 'mision', now) ? { act: 'mision' } : null
  if (questDone(game)) return { act: 'cobrarMision' }
  if (quest.what === 'juntar') {
    const item = quest.id as Item
    const part = PARTS[item]!
    const n = Math.min(quest.n - quest.have, Math.floor(have(game, part.of) / part.n))
    return n > 0 ? { act: 'juntar', args: { item, n } } : null
  }
  if (quest.what === 'cambiar') {
    const item = (['pez', 'manzana'] as const).find(it => have(game, it) > 0 && RATES[game.area - 1]![it === 'pez' ? 0 : 1]! > 0)
    return item ? { act: 'cambiar', args: { give: item, get: 'tronco', n: 1 } } : have(game, 'tronco') > 0 ? { act: 'cambiar', args: { give: 'tronco', get: 'pez', n: 1 } } : null
  }
  if (quest.what === 'ganarApuesta') return ready(game, 'apuesta', now) && game.coins > 0 ? { act: 'apostar', args: { kind: 'dados', bet: 1, choice: 0 } } : null
  if (quest.what === 'cultivar' && !have(game, 'semilla') && game.coins < 3 * SEED) return { act: 'dejarMision' }
  if (quest.what === 'cocinar' && !canCook(game, 'casa')) return { act: 'dejarMision' }
  return null
}
/** La próxima jugada, o null si por ahora hizo todo lo que podía. */
export function nextStep(game: Game, now: number, around: Around, random: Random): Step | null {
  if (game.quiz) return { act: 'contestar', args: { option: game.quiz.answer } } // un programa saca la cuenta sin equivocarse
  if (game.fight) return { act: 'golpe', args: { move: soloMove(game, random) } }
  if (game.odd && game.odd.until > now) {
    // la opción que sale más seguido, salvo que sea la de llorar y haya otra igual de segura
    const all = ODDITIES[game.odd.kind].choices
    return { act: 'elegir', args: { i: all.reduce((best, c, i) => (c.chance > all[best]!.chance ? i : best), 0) } }
  }
  if (game.stray) {
    const { love, food, left } = game.stray
    return left > 0 && love + food < 190 ? { act: 'mimar', args: { how: love <= food ? 'acariciar' : 'alimentar' } } : { act: 'adoptar' }
  }
  if (game.boxes.length) return { act: 'abrirRegalo', args: { id: game.boxes[0]!.id } }
  if (game.pets.some(p => p.back && p.back <= now)) return { act: 'recibir' }
  for (const a of game.pets) for (const b of game.pets) if (a.id < b.id && canFuse(a, b)) return { act: 'fusionar', args: { a: a.id, b: b.id } }
  if (game.pets.some(p => !p.back)) return { act: 'pasear', args: { way: 'buscar' } }
  if (ready(game, 'diario', now)) return { act: 'diario' }
  if (ready(game, 'semanal', now)) return { act: 'semanal' }
  if (comebackGift(game, now)) return { act: 'bienvenida' }
  if (cupsReady(game)) return { act: 'logros' }
  const box = ALL_BOXES.find(id => have(game, id) > 0)
  if (box) return { act: 'abrir', args: { box } }
  const party = feast(game, now) ?? errand(game, now)
  if (party) return party

  const plan = planOf(game)
  if (plan.step) return plan.step
  // de los monstruos guarda lo que pide el equipo de más adelante y vende el resto
  for (const item of ['piel', 'ojo', 'cuerno', 'pelo', 'chip', 'rubi'] as const) if (have(game, item) > SAVED[item]!) return { act: 'vender', args: { item, n: have(game, item) - SAVED[item]! } }
  const free = game.coins - reserve(game, plan, now)
  if (!game.horse && game.coins >= HORSE.price + 10 * POTION) return { act: 'caballo' }
  if (!hasKey(game, now) && game.coins >= keyOf(game) + plan.coins + 10 * POTION && ready(game, 'calabozo', now)) return { act: 'llave' }
  if (game.horse && game.horse.level < horseTop(game) && free >= trainPrice(game)) return { act: 'entrenarCaballo' }
  if (game.juice < 5 && canCook(game, 'casa')) return { act: 'cocinar', args: {} }
  if (!game.brush && game.rings >= 40) return { act: 'comprarAnillo', args: { id: 'cepillo' } }
  if (game.brush && game.rings >= 25) return { act: 'comprarAnillo', args: { id: 'caja3' } }
  const weak = SLOTS.find(slot => game.gear[slot] && game.enchant[slot] < 4)
  if (weak && game.area >= 2 && free >= 4 * enchantCost(game)) return { act: 'encantar', args: { slot: weak } }
  if (ready(game, 'caja', now)) {
    const buy = [...BOXES].reverse().find(id => BOX_LOOT[id].level <= game.level && free >= 3 * BOX_LOOT[id].price)
    if (buy) return { act: 'caja', args: { box: buy } }
  }
  if (game.area >= 4 && !have(game, 'semilla') && ready(game, 'cultivar', now) && free >= 5 * SEED) return { act: 'semilla' }

  const look = dress(game, free, now)
  if (look) return look

  // a partir de acá, lo que tiene espera
  if (around.open) for (const kind of ['minijefe', 'arena'] as const) if (ready(game, kind, now)) return { act: 'convocar', args: { kind } }
  if (game.area >= 2 && ready(game, 'entrenar', now)) return { act: 'entrenar' }
  if (ready(game, 'trabajo', now)) return { act: 'trabajar', args: { job: jobOf(game, plan, -free) } }
  if (game.area >= 4 && ready(game, 'cultivar', now)) {
    const seed = [...Object.values(SEED_OF), 'semilla' as const].find(it => have(game, it) > 0)
    if (seed) return { act: 'cultivar', args: { seed } }
  }
  if (game.horse && ready(game, 'carrera', now)) return { act: 'carrera', args: { rivals: around.rivals } }
  if (game.horse && around.mate >= game.horse.tier && ready(game, 'criar', now)) return { act: 'criar', args: { mate: around.mate } }
  if (game.pets.length && ready(game, 'torneo', now)) return { act: 'torneo', args: { rivals: around.racers } }
  // el dragón de su área, a solas, hasta alcanzar al amigo más avanzado; después guarda la llave para ir con él
  if (game.area < Math.min(10, around.top) && game.key && ready(game, 'calabozo', now) && soloOdds(game, now, random) >= 0.7) return tend(game, maxLife(game) - 1) ?? { act: 'entrar' }

  // sin nada más para hacer, queda con la vida llena: lo pueden invitar a un dragón en cualquier momento
  const rest = () => (game.potions > 0 || game.coins >= 40 * POTION ? tend(game, maxLife(game) - 1) : null)
  const ground = groundOf(game, plan, now)
  const far = questArea(game, 'aventura') || game.area
  const adventure = ready(game, 'aventura', now) && survives(game, 'aventura', far, now)
  const kind = adventure ? 'aventura' : ready(game, 'cazar', now) ? 'cazar' : null
  if (!kind) return rest()
  const here = adventure ? far : ground
  if (game.here !== here) return { act: 'viajar', args: { area: here } }
  return worst(game, kind, here, now) < maxLife(game) ? tend(game, worst(game, kind, here, now)) ?? { act: kind } : rest()
}
/** Curarse del todo, si hace falta y puede pagarlo. */
export const mend = (game: Game): Step | null => tend(game, maxLife(game) - 1)
/** Curarse si la vida no alcanza para perder `lost`; compra pociones si no le quedan. */
function tend(game: Game, lost: number): Step | null {
  if (game.life > lost || game.life >= maxLife(game)) return null
  if (game.potions) return { act: 'curar', args: {} }
  const n = Math.min(10, Math.floor(game.coins / POTION))
  return n > 0 ? { act: 'pociones', args: { n } } : null
}
/** Una sesión: juega todo lo que pueda ahora. Las jugadas quedan anotadas para los eventos que puedan traer. */
export function session(game: Game, now: number, around: Around, random: Random = Math.random, most = 120): { game: Game; did: Step[] } {
  const did: Step[] = []
  while (did.length < most) {
    const step = nextStep(game, now, around, random)
    const out = step && play(game, step.act, step.args ?? {}, now, random)
    // una jugada que el juego no acepta lo dejaría insistiendo para siempre: si la pedía una misión, la deja
    if (step && !out && game.quest && step.act !== 'dejarMision') {
      const rid = play(game, 'dejarMision', {}, now, random)
      if (rid) { game = rid.game; did.push({ act: 'dejarMision' }); continue }
    }
    if (!out) break
    game = out.game
    did.push(step)
  }
  return { game, did }
}
