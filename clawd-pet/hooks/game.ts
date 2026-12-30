// Las reglas del juego, sin dibujo ni reloj propio: quien llama trae la hora y el azar. Cada acción
// devuelve la partida que queda, o null si no se puede.
import { ANY_TOY, isToy, ownsToy, toyOf, TOYS } from './toys.ts'
import { BACKS, BADGES, DANCES, isBack, isDance, ownsBadge } from './flair.ts'
import { FEAST_SHOP, feastOf, FINDS, PARTIES, partyNow, type Feast } from './feasts.ts'
import { isOddity, ODDITIES, type Choice, type Oddity } from './odd.ts'
import { ALCHEMY, bankBoost, bankFill, boostOf, COOL_SHOP, coolBoost, HARD, monthOf, SCORE, type Supreme, SUPREME, type Swag, type TravelGift, VOID, VOID_EPIC, WAYS, type Waves, WED } from './extras.ts'
import { asMeals, type FoodId, FOODS, type Meals } from './kitchen.ts'
import { ALL_BOXES, cropOfSeed, DEEP_RATE, SEED_OF } from './world.ts'
import { AREAS, areaOf, BOOSTS, BOX_LOOT, BOXES, countOf, dungeonOf, ENCHANTS, GEAR, ITEMS, PARTS, priceOf, RATES, WEEKLY_BOX } from './world.ts'
import { asEternal, type Eternal, eternalBoost, eternalOf, flamesOf } from './eternity.ts'
import { addStuff, ALIEN, asGalaxy, brewed, fitted, FUEL, GALAXY, type Galaxy, isPlanet, newGalaxy, placeTimes, pointsTop, type Space, type Stuff, spacePrize, shipChance, worldAt } from './galaxy.ts'
import { DUO } from './duo.ts'
import { ABYSS, CANDY, clash, isAbyssal } from './dragons.ts'
import { type Abyss, asAbyss, DEEP, depthOf, energyOf, extraTravel, FADE, isUnsealed, JUMP, STEAL, STRAY, VOIDS, warp } from './abyss.ts'
import { asBoard, type Board, type BoardMove, isSolo, newBoard, stepBoard } from './boards.ts'
import { asRematch, type Rematch } from './rematch.ts'
import { asSummit, face, type Feat, newSummit, type Summit, SUMMIT } from './summit.ts'
import { isColor, isHat } from './looks.ts'
import { asSummer, isSummer, type Summer, summerIn } from './summer.ts'
import { asFair, type Fair, fairIn, isFair } from './fairs.ts'
import { asXmas, beatBoss, beatCandy, BELT_ODDS, BOSS, CANDY_KEY, CANDY_PRIZE, bossHit, cashChores, countChore, dress, findXmas, joinPresents, openDay, treeOf, unwrap, XMAS_SHOP, xmasOf } from './xmas.ts'
import type { Found, Xmas } from './xmas.ts'
import { asHorse, bredKind, breedHorse, epicChance, EPICNESS, type Horse, HORSE, horseBoost, levelCap, newHorse, otherKind, RACE_PRIZE, type Runner, runRace, trainCost } from './horse.ts'
import { type Career, CAREER_NAMES, pastTop, pastValue, perkOf, practice } from './careers.ts'
import { BACK_QUEST, BACK_SHOP, backDone, COMEBACK, COMEBACK_GIFTS, type Comeback, dayOf, isBack as isReturning, newComeback, FOE_UP, foeAt, waitTimes, WISH, WISHES, wishing, type Prize as Award } from './turns.ts'
import { ASCEND, asPets, asStray, befriendChance, contest, fuse, isFull, mightOf, newPet, newStray, PET, type Pet, petHaul, type PetKind, rollSkill, scoreOf, sendPets, type Skill, skillChance, soothe, special, type Stray, type Way } from './pets.ts'
import { type Hand, isQuick, ROUND } from './cards.ts'
import { addCard, cardBoost, hasArtifact, SETS } from './finds.ts'
import { barterAt, barterMost, feastRelic, givePart, hasRelic, RELIC, seek, watchCut } from './relics.ts'
export { clockText } from './clocktext.ts'
import { asLotto, type Draw, LOTTERY, type Lotto, roundOf, ticketsOf } from './lottery.ts'
import { type Deeds, GOALS, guildLevel, RING_SHOP, RINGS, startDeeds, TASK, type Task, weekOf } from './guild.ts'
import { asTable, type Table } from './bets.ts'
import { titleText } from './cups.ts'
import { type Called, type EventKind, eventPrize, isMeet, type Prize } from './events.ts'
import type { BoxId, Dungeon, Foe, Item, Items, Move, Piece, Range, Slot } from './world.ts'

const MIN = 60_000
const HOUR = 60 * MIN
/** Donde salía una caja extrema, cada cuánto sale una del vacío. */
const VOID_BOX = 0.01
/** Las esperas de cada cosa. */
export const WAITS = {
  cazar: MIN, aventura: HOUR, trabajo: 5 * MIN, cultivar: 10 * MIN, entrenar: 15 * MIN,
  caja: 3 * HOUR, calabozo: 12 * HOUR, diario: 24 * HOUR - 10 * MIN, semanal: 7 * 24 * HOUR, mision: 3 * HOUR,
  surf: 3 * HOUR, compartir: 30 * MIN, maquina: 15 * MIN, bu: 2 * HOUR, criar: 12 * HOUR, carrera: 2 * HOUR, minijefe: 12 * HOUR, arena: 24 * HOUR - 10 * MIN, galleta: 2 * HOUR, apuesta: 20_000,
  epica: 12 * HOUR, torneo: 12 * HOUR, asalto: 2 * HOUR, trueque: 3 * HOUR, santevil: HOUR, eterno: 2 * HOUR, modulo: 2 * HOUR, galaxia: 3 * HOUR, mano: 24 * HOUR - 10 * MIN,
} as const
export type Wait = keyof typeof WAITS

/** Los trabajos comparten la espera. `tiers`: el área que da cada herramienta mejor. */
export const JOBS = {
  talar: { label: 'Talar', clip: 'Chopping', doing: 'talando…', tiers: [1, 3, 6, 9], tools: ['Hacha chica', 'Hacha', 'Serrucho', 'Motosierra'] },
  pescar: { label: 'Pescar', clip: 'Fishing', doing: 'pescando…', tiers: [1, 3, 6, 9], tools: ['Caña', 'Red', 'Bote', 'Barco'] },
  recoger: { label: 'Recoger', clip: 'Picking', doing: 'juntando fruta…', tiers: [3, 4, 8, 11], tools: ['A mano', 'Escalera', 'Tractor', 'Invernadero'] },
  minar: { label: 'Minar', clip: 'Mining', doing: 'minando…', tiers: [5, 6, 10, 12], tools: ['Pico chico', 'Pico', 'Taladro', 'Dinamita'] },
} as const
export type Job = keyof typeof JOBS
export const JOB_NAMES = Object.keys(JOBS) as Job[]
export const tierOf = (job: Job, area: number) => JOBS[job].tiers.filter(from => from <= area).length - 1

export type Fight = { dungeon: number; hp: number; max: number; at: number; second: boolean; text: string }
/** `area`: la última abierta; `here`: donde caza. `life` puede pasar el máximo por un refuerzo. `next`: cuándo se puede volver a cada cosa. `juice`: los jugos que tomó. `duo`, `party`, `dueled` y `gifted`: lo último ya cobrado. `heard`: la última respuesta de Claude que sumó; `said`: cuántas valieron las de hoy. `dyed`: cuántas veces cambió de color. `hat` sin definir: el que tenía antes de que se guardara acá. */
/** Un regalo que llegó y todavía no se abrió. */
export type Present = { id: number; giver: number; what: GiftKind; n: number }
export type Game = {
  v: 2; coins: number; level: number; xp: number; life: number; area: number; here: number; potions: number; key: boolean
  items: Items; gear: Record<Slot, string>; enchant: Record<Slot, number>; next: Partial<Record<Wait, number>>
  done: Record<string, number>; juice: number; duo: number; party: number; dueled: number; gifted: number; fight: Fight | null
  quiz: Quiz | null; heard: number; said: { day: number; n: number }; name: string; color: string; hat?: string; hats: string[]; dyed: number; boxes: Present[]; xmas: Xmas | null
  quest: Quest | null; streak: number; event: number; horse: Horse | null
  /** La experiencia de cada oficio, las monedas épicas, los escalones de logros ya cobrados, el título puesto, hasta cuándo dura el mega refuerzo y la mano de veintiuno. */
  jobs: Record<string, number>; epic: number; won: Record<string, number>; title: string; mega: number; table: Table | null
  /** Las mascotas, la que está por decidirse, y la semana y los premios del gremio que ya cobró. */
  pets: Pet[]; stray: Stray | null; guild: { week: number; met: number }
  /** Las cartas y las piezas de artefactos que encontró, y cuántas veces viajó en el tiempo. */
  cards: Record<string, number>; parts: Record<string, number>; travels: number
  /** Los anillos del gremio, los boletos de la lotería y lo que ofrece el mercader. */
  rings: number; lotto: Lotto; offer: Offer | null
  /** El banco (null si no lo abrió), hasta cuándo dura cada poción de alquimia, la onda, la misión épica en curso, las áreas del vacío, si ascendió y lo que le trajo su pareja. */
  bank: number | null; brews: Record<string, number>; cool: number; waves: Waves | null; eternal: Eternal | null; galaxy: Galaxy | null; voids: number; ascended: boolean; shared: number
  /** El último encuentro con horario ya cobrado: se anuncian un día antes, así que no van en orden con `event`. */
  meet: number
  /** La insignia puesta, los fondos comprados y el que usa, las fiestas en las que ganó la insignia y las fichas de la de ahora. */
  badge: string; backs: string[]; back: string; dances: string[]; dance: string; toys: string[]; toy: string; parties: string[]; feast: Feast | null
  /** La rareza por resolver, los códigos ya usados, el cepillo y hasta cuándo dura cada mejora para todos: esas las pone el servidor. */
  /** Lo que le regalaron en el último día, para el tope. Lo lleva el servidor. */
  got: { id: string; at: number; n: number }[]
  odd: { kind: Oddity; until: number } | null; codes: number[]; brush: boolean; world: Record<string, number>
  /** Las bayas épicas, los deseos por pedir, la última jugada y la semana de bienvenida de quien volvió. */
  /** Fichas de caballo: cada una conserva el tipo en una cría. */
  passes: number
  berries: number; wishes: number; last: number; comeback: Comeback | null
  /** Las cartas ya gastadas en la baraja, la baraja, la mano del día en curso, las cartas redondas y hasta cuándo dura la usada. */
  spent: Record<string, number>; deck: number[]; hand: Hand | null; rounds: number; round: number
  /** Los frascos para la alquimia, y cuándo usó lo que un artefacto da por día o por viaje. */
  flasks: number; marks: Record<string, number>
  /** Lo que hizo esta semana para el gremio, el estilo para gastar y lo que eligió en el viaje supremo, que dura hasta el próximo viaje. */
  deeds: Deeds | null; swag: Swag | null; start: Start | null
  /** Lo que juntó para el vacío, y la pelea de la cima en curso. */
  abyss: Abyss; summit: Summit | null
  /** Si ya armó el mecha, y la revancha en curso. */
  mecha: boolean; rematch: Rematch | null
  /** Lo que suma lo que comió, hasta viajar. */
  meals: Meals
  /** El tablero del dragón 11 a 15 en curso. */
  board: Board | null
  /** Lo del verano: palmeras, tablas, el surf en curso, el equipo y las tareas. Los cocos van en `feast`. */
  summer: Summer | null
  /** Lo de Los enamorados, Pascua o la Noche de brujas; ver fairs.ts. Las fichas van en `feast`. */
  fair: Fair | null
  /** Las insignias que muestra además de la principal. */
  pins: string[]
}
export type Start = { life: number; attack: number; defense: number }
/** Un trueque que vale hasta `until`. */
export type Offer = { give: Item; n: number; get: Item; m: number; until: number }
export const newGame = (): Game => ({
  v: 2, coins: 250, level: 1, xp: 0, life: 100, area: 1, here: 1, potions: 0, key: false, items: {}, gear: { espada: '', armadura: '' },
  enchant: { espada: 0, armadura: 0 }, next: {}, done: {}, juice: 0, duo: 0, party: 0, dueled: 0, gifted: 0, fight: null, quiz: null, heard: 0, said: { day: 0, n: 0 }, name: '', color: '', hats: [], dyed: 0, boxes: [], xmas: null, quest: null, streak: 0, event: 0, horse: null,
  jobs: {}, epic: 0, won: {}, title: '', mega: 0, table: null, pets: [], stray: null, guild: { week: 0, met: 0 }, cards: {}, parts: {}, travels: 0,
  rings: 0, lotto: asLotto(null), offer: null, bank: null, brews: {}, cool: 0, waves: null, eternal: null, galaxy: null, voids: 0, ascended: false, shared: 0, meet: 0,
  badge: '', backs: [], back: '', dances: [], dance: '', toys: [], toy: '', parties: [], feast: null, summer: null, fair: null, pins: [], mecha: false, rematch: null, odd: null, got: [], codes: [], brush: false, world: {}, passes: 0, berries: 0, wishes: 0, last: 0, comeback: null, spent: {}, deck: [], hand: null, rounds: 0, round: 0, flasks: ALCHEMY.flasks, marks: {}, deeds: null, swag: null, start: null, abyss: asAbyss(null), summit: null, board: null, meals: { life: 0, force: 0 },
})

const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const counts = (raw: unknown) => {
  const out: Record<string, number> = {}
  for (const [id, n] of Object.entries((raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>)) if (count(n)) out[id] = count(n)
  return out
}
/** Cartas de póker sin repetir, de 0 a `top` sin incluirlo. */
const deckOf = (raw: unknown, top: number): number[] => [...new Set((Array.isArray(raw) ? raw : []).filter((n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < top))]
/** Lo guardado, o un juego nuevo; un campo roto se repara sin perder el resto y uno desconocido se conserva. */
export type GiftKind = Item | 'monedas'
export const isGift = (what: unknown): what is GiftKind => what === 'monedas' || ITEMS.includes(what as Item)
export function asGame(raw: unknown): Game {
  if (!raw || typeof raw !== 'object') return newGame()
  const g = raw as Record<string, any>
  const area = Math.min(AREAS.length, Math.max(1, count(g.area)))
  const voids = Math.min(VOID.length, count(g.voids))
  const slot = (s: Slot) => (GEAR[s].some(p => p.id === g.gear?.[s]) ? (g.gear[s] as string) : '')
  const f = g.fight
  const made: Game = {
    ...g, v: 2, coins: count(g.coins), level: Math.max(1, count(g.level)), xp: count(g.xp), life: 1, area,
    here: Math.min(area === AREAS.length ? area + voids : area, Math.max(1, count(g.here))), potions: count(g.potions), key: g.key === true, items: counts(g.items) as Items,
    gear: { espada: slot('espada'), armadura: slot('armadura') },
    enchant: { espada: Math.min(ENCHANTS.length, count(g.enchant?.espada)), armadura: Math.min(ENCHANTS.length, count(g.enchant?.armadura)) },
    next: counts(g.next), done: counts(g.done), juice: Math.min(JUICE.max, count(g.juice)), duo: count(g.duo), party: count(g.party), dueled: count(g.dueled), gifted: count(g.gifted),
    fight: f && count(f.hp) && dungeonOf(count(f.dungeon)) ? { dungeon: count(f.dungeon), hp: count(f.hp), max: Math.max(count(f.hp), count(f.max)), at: count(f.at), second: f.second === true, text: typeof f.text === 'string' ? f.text : '' } : null,
    quiz: g.quiz && typeof g.quiz.ask === 'string' && Array.isArray(g.quiz.options) && typeof g.quiz.answer === 'string' ? { ask: g.quiz.ask, ...(Array.isArray(g.quiz.show) ? { show: g.quiz.show.slice(0, 5).map(String) } : {}), ...(typeof g.quiz.words === 'string' ? { words: g.quiz.words } : {}), options: g.quiz.options.map(String), answer: g.quiz.answer } : null,
    heard: count(g.heard), said: { day: count(g.said?.day), n: count(g.said?.n) }, name: typeof g.name === 'string' ? [...g.name].slice(0, 12).join('') : '', color: isColor(g.color) ? g.color : '', hats: Array.isArray(g.hats) ? g.hats.filter(isHat) : [], dyed: count(g.dyed),
    boxes: Array.isArray(g.boxes) ? g.boxes.filter((b: any) => count(b?.id) && count(b.n) && isGift(b.what)).map((b: any) => ({ id: count(b.id), giver: count(b.giver), what: b.what, n: count(b.n) })) : [],
    xmas: asXmas(g.xmas), quest: asQuest(g.quest), streak: count(g.streak), event: count(g.event), horse: asHorse(g.horse, pastTop({ jobs: counts(g.jobs) }, 'cajero')),
    jobs: counts(g.jobs), epic: count(g.epic), won: counts(g.won), title: titleText(g.title) ? g.title : '', mega: count(g.mega), table: asTable(g.table),
    pets: asPets(g.pets), stray: asStray(g.stray), guild: { week: count(g.guild?.week), met: count(g.guild?.met) }, cards: counts(g.cards), parts: counts(g.parts), travels: count(g.travels),
    rings: count(g.rings), lotto: asLotto(g.lotto), offer: asOffer(g.offer),
    bank: typeof g.bank === 'number' ? count(g.bank) : null, brews: counts(g.brews), cool: count(g.cool), voids, ascended: g.ascended === true, shared: count(g.shared), meet: count(g.meet),
    eternal: asEternal(g.eternal), galaxy: asGalaxy(g.galaxy),
    waves: count(g.waves?.n) ? { n: count(g.waves.n), coins: count(g.waves.coins), xp: count(g.waves.xp), text: typeof g.waves.text === 'string' ? g.waves.text : '' } : null,
    badge: typeof g.badge === 'string' && Object.hasOwn(BADGES, g.badge) ? g.badge : '', backs: Array.isArray(g.backs) ? g.backs.filter(isBack) : [], back: isBack(g.back) ? g.back : '', dances: Array.isArray(g.dances) ? g.dances.filter(isDance) : [], dance: isDance(g.dance) ? g.dance : '', toys: Array.isArray(g.toys) ? g.toys.filter(isToy) : [], toy: g.toy === ANY_TOY || toyOf(g.toy) ? g.toy : '',
    parties: Array.isArray(g.parties) ? g.parties.filter((id: unknown) => typeof id === 'string' && Object.hasOwn(PARTIES, id)) : [],
    feast: g.feast && Object.hasOwn(PARTIES, String(g.feast.id)) ? { id: String(g.feast.id), year: count(g.feast.year), n: count(g.feast.n), got: counts(g.feast.got) } : null,
    flasks: g.flasks === undefined ? ALCHEMY.flasks : count(g.flasks), marks: counts(g.marks),
    odd: g.odd && isOddity(g.odd.kind) && count(g.odd.until) ? { kind: g.odd.kind, until: count(g.odd.until) } : null,
    got: Array.isArray(g.got) ? g.got.filter((x: any) => typeof x?.id === 'string' && count(x.at) && count(x.n)).map((x: any) => ({ id: x.id, at: count(x.at), n: count(x.n) })) : [],
    codes: Array.isArray(g.codes) ? g.codes.filter((n: unknown) => count(n)) : [], brush: g.brush === true, world: counts(g.world), passes: count(g.passes), berries: count(g.berries), wishes: count(g.wishes), last: count(g.last),
    comeback: count(g.comeback?.until) ? { until: count(g.comeback.until), day: count(g.comeback.day), got: count(g.comeback.got), coins: count(g.comeback.coins), all: count(g.comeback.all), bought: counts(g.comeback.bought), paid: g.comeback.paid === true } : null,
    deeds: count(g.deeds?.week) ? { week: count(g.deeds.week), from: counts(g.deeds.from), paid: Array.isArray(g.deeds.paid) ? g.deeds.paid.filter((id: unknown) => typeof id === 'string') : [] } : null,
    swag: count(g.swag?.month) ? { month: count(g.swag.month), n: count(g.swag.n) } : null,
    start: g.start && typeof g.start === 'object' ? { life: count(g.start.life), attack: count(g.start.attack), defense: count(g.start.defense) } : null,
    abyss: asAbyss(g.abyss, count(g.done?.calabozo15)), summit: asSummit(g.summit), mecha: g.mecha === true, rematch: asRematch(g.rematch), board: asBoard(g.board), summer: asSummer(g.summer), fair: asFair(g.fair), pins: Array.isArray(g.pins) ? g.pins.filter((id: unknown) => typeof id === 'string' && Object.hasOwn(BADGES, id)).slice(0, 4) : [], meals: asMeals(g.meals),
    spent: counts(g.spent), deck: deckOf(g.deck, 52), rounds: count(g.rounds), round: count(g.round),
    hand: g.hand && deckOf(g.hand.cards, 53).length >= 2 && deckOf(g.hand.cards, 53).length < 5 ? { cards: deckOf(g.hand.cards, 53), gone: deckOf(g.hand.gone, 53) } : null,
  }
  if (made.hat !== '' && !isHat(made.hat)) delete made.hat
  return { ...made, life: Math.max(1, count(g.life) || (g.life === undefined ? maxLife(made) : 1)) }
}

const asOffer = (o: any): Offer | null => (o && ITEMS.includes(o.give) && ITEMS.includes(o.get) && count(o.n) && count(o.m) && count(o.until) ? { give: o.give, n: count(o.n), get: o.get, m: count(o.m), until: count(o.until) } : null)

// lo que juntó en la primera versión del juego: lo que ya no existe se vende a lo que valía
const OLD_ITEMS: Record<string, Item> = { madera: 'tronco', manzana: 'manzana', sardina: 'pez', trucha: 'pez', dorado: 'dorado', gema: 'rubi' }
const OLD_PRICES: Record<string, number> = { piedra: 1, carbon: 3, hierro: 8, oro: 25, miel: 8, ambar: 25, hoja: 100, pulpo: 8, perla: 100, gel: 4, ala: 9, tinta: 18 }
/** Pasa una partida de la primera versión: conserva el nivel, las monedas, las pociones y los materiales. */
export function fromFirst(raw: unknown): Game {
  const fresh = newGame()
  if (!raw || typeof raw !== 'object') return fresh
  const g = raw as Record<string, any>
  let xp = count(g.xp)
  let level = 1
  for (let need = 50; xp >= need; need += 25) {
    xp -= need
    level++
  }
  const items: Items = {}
  let coins = fresh.coins + count(g.coins)
  for (const [id, n] of Object.entries(counts(g.items))) {
    const item = OLD_ITEMS[id]
    if (item) items[item] = (items[item] ?? 0) + n
    else coins += n * (OLD_PRICES[id] ?? 0)
  }
  return { ...fresh, coins, level, life: 100 + 5 * (level - 1), potions: count(g.potions), items }
}

// --- cuentas del personaje ---
/** El jugo de la casa, con tope. Las demás comidas están en kitchen.ts. */
export const JUICE = { stat: 5, max: 5, area: 5, items: FOODS.casa.items }
export const pieceOf = (game: Game, slot: Slot): Piece | null => GEAR[slot].find(p => p.id === game.gear[slot]) ?? null
/** Las pociones que suman ataque, defensa o vida se miran al momento de la última jugada, que se anota antes de cada una. */
/** En el vacío el nivel suma hasta un techo, y en el cuarto el caballo no ayuda. */
const levelHere = (game: Game) => Math.min(game.level, DEEP[depthOf(game.here) - 1]?.aura ?? game.level)
const stat = (game: Game, slot: Slot) => Math.round((1 + (depthOf(game.here) === 4 ? 0 : horseBoost(game.horse, slot === 'espada' ? 'fuerte' : 'defensor'))) * (levelHere(game) + JUICE.stat * game.juice + game.meals.force + (game.start?.[slot === 'espada' ? 'attack' : 'defense'] ?? 0) + brewed(game.galaxy)[slot] + boostOf(game, slot === 'espada' ? 'attack' : 'defense', game.last) + (pieceOf(game, slot)?.stat ?? 0)) * (1 + ((ENCHANTS[game.enchant[slot] - 1]?.[1] ?? 0) * (1 + horseBoost(game.horse, 'magico'))) / 100))
export const attackOf = (game: Game) => stat(game, 'espada')
export const defenseOf = (game: Game) => stat(game, 'armadura')
export const maxLife = (game: { level: number; horse?: Horse | null; galaxy?: Galaxy | null; brews?: Record<string, number>; last?: number; start?: Start | null; meals?: Meals }) => (game.start?.life ?? 0) + (game.meals?.life ?? 0) + Math.round((100 + 5 * (game.level - 1)) * (1 + horseBoost(game.horse, 'tanque'))) + brewed(game.galaxy).life + boostOf(game, 'life', game.last ?? 0)
export const needOf = (level: number) => 125 * level * level
export const waitOf = (game: Game, what: Wait, now: number) => Math.min(WAITS[what], Math.max(0, (game.next[what] ?? 0) - now))
const rest = (game: Game, what: Wait, now: number): Game => ({ ...game, next: { ...game.next, [what]: now + WAITS[what] * ((what === 'trabajo' && hasArtifact(game, 'cafetera')) || (what === 'aventura' && hasArtifact(game, 'brujula')) ? 0.8 : 1) * (what === 'cazar' && hasRelic(game, 'bombones') ? RELIC.hunt : 1) * (what === 'apuesta' ? 1 : 1 - watchCut(game) - boostOf(game, 'wait', now)) * waitTimes(what, now, game.comeback) * (depthOf(game.here) === 3 ? warp(what, game.world.vacio3 ?? 0) : depthOf(game.here) === 5 ? warp(what, now) : 1) * (game.round > now && isQuick(what) ? ROUND.waits : 1) } })
export const tally = (game: Game, what: string): Game => ({ ...game, done: { ...game.done, [what]: (game.done[what] ?? 0) + 1 } })

export const rested = rest
const between = ([min, max]: Range, random: () => number) => min + Math.floor(random() * (max - min + 1))
const pick = <T>(list: readonly T[], random: () => number): T => list[Math.min(list.length - 1, Math.floor(random() * list.length))]!
/** Uno de `[qué, chance]`; lo que falte para llegar a 1 es del primero. */
function roll<T>(odds: readonly (readonly [T, number])[], random: () => number): T {
  let at = random()
  for (const [what, chance] of odds.slice(1)) if ((at -= chance) < 0) return what
  return odds[0]![0]
}
const add = (items: Items, more: Items): Items => {
  const all = { ...items }
  for (const [item, n] of Object.entries(more) as [Item, number][]) if (!(all[item] = (all[item] ?? 0) + n)) delete all[item]
  return all
}
export const addItems = (game: Game, more: Items): Game => ({ ...game, items: add(game.items, more) })
const minus = (items: Items): Items => Object.fromEntries(Object.entries(items).map(([item, n]) => [item, -n]))
export const has = (game: Game, items: Items) => (Object.entries(items) as [Item, number][]).every(([item, n]) => (game.items[item] ?? 0) >= n)

/** Suma experiencia y sube los niveles que alcance; cada uno trae 5 de vida. */
export function learn(game: Game, xp: number): Game {
  let { level, life } = game
  let into = game.xp + xp
  while (into >= needOf(level)) {
    into -= needOf(level)
    level++
    life += 5
  }
  return { ...game, level, xp: into, life }
}
/** Lo que deja cada respuesta de Claude. */
export const turnXp = (game: Game) => 5 * game.area * game.area
/** Lo que vale una respuesta según lo que Claude escribió: cada `per` tokens cuenta como una, hasta `most`. `day` es el tope entre todas las de un día, porque el servidor no puede comprobar que hayan pasado. `gap`: entre dos de las chicas. */
export const SAID = { per: 2_000, most: 15, day: 400, gap: 20_000 } as const
export function hearClaude(game: Game, words: number, now: number): Game | null {
  const worth = Math.max(1, Math.min(SAID.most, words / SAID.per))
  if (worth === 1 && Math.abs(now - game.heard) < SAID.gap) return null
  const day = dayOf(now)
  const before = game.said.day === day ? game.said.n : 0
  const counts = Math.min(worth, SAID.day - before)
  return counts > 0 ? { ...learn(game, Math.round(turnXp(game) * counts)), heard: now, said: { day, n: Math.ceil(before + counts) } } : null
}

// --- trabajar ---
/** El que ascendió usa siempre las mejores herramientas. */
export const reachOf = (game: { area: number; ascended: boolean }) => (game.ascended ? AREAS.length : game.area)
export type Haul = { items: Items; best: string; coins: number }
const LOG_UNITS: Partial<Record<Item, readonly Range[]>> = { tronco: [[1, 2], [3, 6], [6, 10], [8, 15]], epico: [[1, 2], [2, 3], [3, 5], [4, 7]], super: [[1, 1], [2, 2], [2, 3], [3, 5]], mega: [[1, 1], [1, 1], [1, 2], [2, 2]] }
const FISH_UNITS: Partial<Record<Item, readonly Range[]>> = { pez: [[1, 3], [3, 7], [6, 11], [8, 16]], dorado: [[1, 2], [2, 4], [3, 7], [5, 9]] }
const FRUIT_UNITS: Partial<Record<Item, readonly Range[]>> = { manzana: [[1, 2], [2, 4], [3, 6], [5, 9]], banana: [[1, 1], [1, 2], [2, 3], [3, 5]] }
const MINE = [[1000, 0.0667], [5000, 0.1333], [7500, 0.2667], [10_000, 0.4]] as const

/** Un rato de trabajo en el área `area`, o null si ahí todavía no se puede. */
export function work(job: Job, area: number, random: () => number = Math.random, reach = area, rare = 1): Haul | null {
  const tier = tierOf(job, reach)
  if (tier < 0) return null
  if (job === 'minar') {
    const [coins, ruby] = MINE[tier]!
    if (random() < ruby * rare) return { items: { rubi: 1 }, best: 'rubi', coins: 0 }
    return { items: {}, best: 'moneda', coins: Math.round(coins * area * (0.7 + 0.6 * random())) }
  }
  const [units, odds] = job === 'talar'
    ? [LOG_UNITS, [['tronco', 0], ['epico', area < 2 ? 0.3 : 0.22], ['super', area < 2 ? 0 : area < 4 ? 0.08 : 0.07], ['mega', area < 4 ? 0 : area < 6 ? 0.01 : 0.007], ['hiper', area < 6 ? 0 : 0.003], ['ultra', area < 9 ? 0 : 0.0004], ['definitivo', area < 9 ? 0 : 0.00004]]] as const
    : job === 'pescar'
      ? [FISH_UNITS, [['pez', 0], ['dorado', 0.277], ['pezepico', area < 2 ? 0 : 0.003 * (tier + 1)], ['pezsuper', area < 11 ? 0 : 0.0005]]] as const
      : [FRUIT_UNITS, [['manzana', 0], ['banana', 0.25], ['sandia', area < 11 ? 0 : 0.02]]] as const
  const item = roll<Item>(odds.map(([what, chance]) => [what, chance * rare] as const), random)
  return { items: { [item]: between(units[item]?.[tier] ?? [1, 1], random) }, best: item, coins: 0 }
}
/** Un rato de trabajo con lo que suman las pociones y el pico brillante. */
export function labor(game: Game, job: Job, now: number, random: () => number): Haul | null {
  const haul = work(job, game.area, random, reachOf(game), 1 + boostOf(game, 'rare', now) + depthOf(game.here))
  const times = (1 + boostOf(game, 'work', now)) * (job === 'minar' && hasRelic(game, 'picota') ? RELIC.mine : 1)
  // lo que no llega a uno entero sale por suerte
  return !haul || times === 1 ? haul : { ...haul, coins: Math.round(haul.coins * times), items: Object.fromEntries(Object.entries(haul.items).map(([item, n]) => [item, Math.floor(n * times + random())])) }
}
export const collect = (game: Game, job: Job, haul: Haul, now: number): Game =>
  rest(tally({ ...game, coins: game.coins + haul.coins, items: add(game.items, haul.items) }, job), 'trabajo', now)

/** Planta una semilla: da dos o tres de un cultivo, y a veces semillas de ese cultivo, que dan de cinco a siete y casi siempre vuelven. */
export function farm(game: Game, now: number, random: () => number = Math.random, seed: unknown = 'semilla'): { game: Game; items: Items; best: Item } | null {
  const sure = cropOfSeed(seed)
  const from: Item = sure ? SEED_OF[sure] : 'semilla'
  if (game.area < 4 || !game.items[from]) return null
  const best = sure ?? pick(['papa', 'zanahoria', 'pan'] as const, random)
  const green = !!game.galaxy && worldAt(game.galaxy.at, now) === 'verde' ? 1 : 0
  const [more, seeds] = [boostOf(game, 'farm', now), boostOf(game, 'seeds', now)]
  const crop = between(sure ? [5, 7] : [2, 3], random) + green
  const items: Items = { [best]: more ? Math.floor(crop * (1 + more) + random()) : crop, ...(random() < (sure ? 0.75 : 0.04) * (1 + seeds) ? { [SEED_OF[best]]: between(sure ? [1, 2] : [4, 5], random) } : {}) }
  const planted = { ...game, items: add(add(game.items, { [from]: -1 }), items) }
  return { game: rest(tally(learn(planted, 20 * game.area ** 2), 'cultivar'), 'cultivar', now), items, best }
}

// --- cazar y salir de aventura ---
/** Con el mega refuerzo, pelear deja un cuarto más. */
export const megaOf = (game: Game, now: number) => (now > 0 && game.mega > now ? 1.25 : 1)
const zoneOf = (here: number) => AREAS[here - 1] ?? VOID[here - 1 - AREAS.length]!
/** Cuánto más da pelear, en veces. */
const coinTimes = (game: Game, now: number) => (1 + horseBoost(game.horse, 'dorado') + cardBoost(game) + coolBoost(game) + eternalBoost(game) + brewed(game.galaxy).coins) * placeTimes(game.galaxy, 'monedas', now) * megaOf(game, now) * (1 + boostOf(game, 'coins', now)) * worldTimes(game, 'monedas', now)
const xpTimes = (game: Game, now: number) => (1 + horseBoost(game.horse, 'sabio') + bankBoost(game) + eternalBoost(game)) * placeTimes(game.galaxy, 'experiencia', now) * megaOf(game, now) * travelXp(game) * (1 + boostOf(game, 'xp', now)) * worldTimes(game, 'experiencia', now)
/** El monstruo del día en esa área. */
export const foeOfDay = (here: number, now: number) => { const { hunt } = zoneOf(here); return hunt[foeAt(now, here, hunt.length)]! }
/** `hard`: el modo difícil. `mate`: la fuerza de la pareja, que la pone el servidor. */
export type Company = { hard?: boolean; mate?: { attack: number; defense: number } }
export const canHard = (game: Game, kind: 'cazar' | 'aventura') => game.area >= HARD[kind]
const helpOf = (mate: Company['mate']) => (mate ? Math.round(WED.help * (mate.attack + mate.defense)) : 0)
/** `energy`: la energía oscura que dejó; `stolen`: si en vez de dejar algo se lo llevó. */
export type Trip = { energy?: number; stolen?: boolean; game: Game; foe: Foe; lost: number; died: boolean; saved?: boolean; coins: number; xp: number; items: Items; epic?: number; flames?: number; fuel?: number; stuff?: Stuff }
// la chance de cada caja, de la común a la extrema
const BOX_ODDS = [0.62, 0.25, 0.09, 0.03, 0.01]
/**
 * Una pelea de caza o de aventura. Cada punto de ataque y de defensa saca uno de daño. El que cae
 * pierde un nivel y la experiencia que llevaba, y no trae nada.
 */
export function trip(before: Game, kind: 'cazar' | 'aventura', now: number, random: () => number = Math.random, { hard = false, mate }: Company = {}): Trip {
  // la carta redonda lo cura antes de cada pelea, y deja muchas más cosas
  const round = before.round > now
  const game = round ? { ...before, life: Math.max(before.life, maxLife(before)) } : before
  const zone = zoneOf(game.here)
  const hunting = kind === 'cazar'
  // en los planetas, algunos son de otro mundo
  const away = !!game.galaxy && isPlanet(worldAt(game.galaxy.at, now)) && random() < ALIEN.odds
  const deep = depthOf(game.here)
  // con el último vacío abierto, sus monstruos se escapan a las demás áreas
  const stray = hunting && !deep && !away && isUnsealed(game, VOIDS, now) && random() < STRAY.chance
  const foe: Foe = stray ? pick(VOID[VOIDS - 1]!.hunt, random) : pick(away ? ALIEN[kind] : zone[hunting ? 'hunt' : 'adventure'], random)
  const power = Math.round(between(zone.power, random) * (hard ? HARD.power : 1)) + (hunting ? 0 : Math.round(maxLife(game) * 0.35)) + (deep === 3 && random() < FADE.chance ? Math.round(FADE.part * (attackOf(game) + defenseOf(game))) : 0)
  const lost = Math.round(Math.max(0, power - attackOf(game) - defenseOf(game) - helpOf(mate)) * (1 - boostOf(game, 'armor', now)))
  const out = rest(tally(game, kind), kind, now)
  const none = { foe, lost, died: false, coins: 0, xp: 0, items: {} as Items }
  // el caballo de rango alto lo saca de ahí: queda con lo justo, sin premio y sin perder el nivel
  if (lost >= game.life && (game.horse?.tier ?? 0) >= HORSE.saves) return { ...none, died: true, saved: true, game: { ...tally(out, 'rescate'), life: 1 } }
  if (lost >= game.life) {
    const level = Math.max(1, game.level - 1)
    return { ...none, died: true, game: { ...tally(out, 'caer'), level, xp: 0, life: maxLife({ ...game, level }) } }
  }
  const star = hunting && foe.id === foeOfDay(game.here, now).id
  const size = game.here ** 2 * (hunting ? 1 : 9) * (hard ? HARD.prize : 1) * (mate ? WED.more : 1) * (star ? FOE_UP.prize : 1)
  const drops = travelDrops(game) * (hard ? HARD.drops : 1) * worldTimes(game, 'hallazgos', now) * placeTimes(game.galaxy, 'hallazgos', now) * (star ? FOE_UP.drops : 1) * (game.comeback && game.comeback.until > now ? COMEBACK.drops : 1) * (round ? ROUND.drops : 1)
  const coins = Math.round(between([14, 30], random) * size * coinTimes(game, now))
  const xp = Math.round(between([16, 32], random) * size * xpTimes(game, now))
  const [more, crates] = [(1 + boostOf(game, 'drops', now)) * (hasRelic(game, 'dientes') ? RELIC.drops : 1), (1 + boostOf(game, 'boxes', now)) * (hasRelic(game, 'cinturon') ? RELIC.boxes : 1)]
  const epic = game.here > AREAS.length && random() < VOID_EPIC * (1 + boostOf(game, 'voidEpic', now)) * (hunting ? 1 : 5) ? 1 : 0
  const items: Items = {}
  if (hunting && random() < (foe === zone.hunt[0] ? 0.07 : 0.035) * drops * more) items[zone.drop] = zone.drop === 'escama' ? 1 + boostOf(game, 'scales', now) : 1
  if (random() < (hunting ? 0.03 : 0.2) * drops * crates * (hasArtifact(game, 'lupa') ? 2 : 1)) items[BOXES[Math.min(BOXES.length - 1, roll(BOXES.map((_, i) => [i, BOX_ODDS[i]!] as const), random) + boostOf(game, 'boxUp', now))]!] = 1
  // en difícil, una extrema a veces es algo mejor
  if (hard && items.caja4) { const up = random(); if (up < 0.11) { delete items.caja4; items[up < 0.01 ? 'caja6' : 'caja5'] = 1 } }
  // la del vacío sale rarísimo, donde iba una extrema, y solo a quien ya viajó
  if (game.travels && items.caja4 && random() < VOID_BOX) { delete items.caja4; items.caja7 = 1 }
  // la sortija a veces trae todo dos veces, más cuanto más lleno está el banco
  if (hasRelic(game, 'sortija') && Object.keys(items).length && random() < RELIC.double * bankFill(game)) for (const item of Object.keys(items) as Item[]) items[item]! *= 2
  // en el tercer vacío a veces se lo llevan en vez de dejarlo; nunca más de lo que tiene
  const stolen = deep === 3 && Object.keys(items).length > 0 && random() < STEAL
  if (stolen) for (const item of Object.keys(items) as Item[]) { items[item] = -Math.min(items[item]!, game.items[item] ?? 0); if (!items[item]) delete items[item] }
  const energy = stray ? STRAY.energy : deep ? Math.floor(energyOf(deep, hunting, random) * (1 + boostOf(game, 'voidEpic', now))) : 0
  const back = hunting && hasArtifact(game, 'colmillo') ? Math.round(maxLife(game) * 0.05) : 0
  const eternal = eternalOf(game)
  const { galaxy } = game
  const fuel = galaxy && random() < FUEL[kind].chance ? Math.min(FUEL[kind].n * (hasRelic(game, 'tomo') ? 2 : 1), GALAXY.fuel - galaxy.fuel) : 0
  const stuff: Stuff | null = !away ? null : hunting ? { goo: 1 + Math.floor(2 * random()) } : { dung: 1 + Math.floor(2 * random()), ...(random() < ALIEN.box ? { boxes: 1 } : {}) }
  const flames = eternal ? flamesOf(eternal, kind, now, random) : 0
  // sin pasar del máximo, ni sacarle el refuerzo a quien lo tiene
  const left = Math.max(game.life - lost, Math.min(maxLife(game), game.life - lost + back))
  // con la poción de poción toma una sola cuando queda con menos de la mitad
  const sip = boostOf(game, 'auto', now) > 0 && game.potions > 0 && left < maxLife(game) / 2
  const life = sip ? maxLife(game) : left
  return { ...none, coins, xp, items, ...(energy ? { energy } : {}), ...(stolen ? { stolen } : {}), ...(epic ? { epic } : {}), ...(flames ? { flames } : {}), ...(fuel ? { fuel } : {}), ...(stuff ? { stuff } : {}), game: learn({ ...out, galaxy: galaxy && addStuff({ ...galaxy, fuel: galaxy.fuel + fuel }, stuff ?? {}), epic: game.epic + epic, abyss: { ...game.abyss, energy: game.abyss.energy + energy }, eternal: eternal && { ...eternal, flames: eternal.flames + flames }, life, potions: game.potions - (sip ? 1 : 0), coins: game.coins + coins, items: add(game.items, items) }, xp) }
}

/** Entre cuánto y cuánto saca y da una salida, con lo que tiene puesto ahora. */
export function tripRange(game: Game, kind: 'cazar' | 'aventura', now = 0, hard = false) {
  const extra = kind === 'cazar' ? 0 : Math.round(maxLife(game) * 0.35)
  const size = game.here ** 2 * (kind === 'cazar' ? 1 : 9) * (hard ? HARD.prize : 1)
  return {
    lost: zoneOf(game.here).power.map((p, i) => Math.round(Math.max(0, Math.round(p * (hard ? HARD.power : 1)) + extra + (i && depthOf(game.here) === 3 ? Math.round(FADE.part * (attackOf(game) + defenseOf(game))) : 0) - attackOf(game) - defenseOf(game)) * (1 - boostOf(game, 'armor', now)))) as [number, number],
    // la punta más alta es la del monstruo del día
    coins: [14, 30 * (kind === 'cazar' ? FOE_UP.prize : 1)].map(n => Math.round(n * size * coinTimes(game, now))) as [number, number],
  }
}

/** Una poción llena la vida; el pan también, y deja 5 de más. Con la vida llena no se gasta. */
export function heal(game: Game, what: 'pocion' | 'pan' = 'pocion'): Game | null {
  // en el primer vacío curarse llena la mitad de lo que falta
  const max = maxLife(game) - (depthOf(game.here) === 1 ? Math.floor((maxLife(game) - game.life) / 2) : 0)
  if (game.life >= max || game.fight || game.waves) return null
  if (what === 'pan') return game.items.pan ? { ...game, life: max + 5, items: add(game.items, { pan: -1 }) } : null
  return game.potions ? { ...game, life: max, potions: game.potions - 1 } : null
}

// --- entrenar ---
/** `show`: los dibujos que hay que reconocer; `words`: la misma pregunta sin dibujos, para la terminal. */
export type Quiz = { ask: string; show?: readonly string[]; words?: string; options: readonly string[]; answer: string }
const WORDS = ['MANZANA', 'BANANA']
export function quiz(game: Game, random: () => number = Math.random): Quiz {
  const kind = Math.floor(random() * (game.area >= 5 ? 5 : 4))
  if (kind === 0) {
    const all = { tronco: ['común', 'comunes'], epico: ['épico', 'épicos'], super: ['súper', 'súper'] } as const
    const kinds = Object.keys(all) as (keyof typeof all)[]
    const logs = Array.from({ length: 5 }, () => pick(kinds, random))
    const of = pick(kinds, random)
    const ask = `¿Cuántos troncos ${all[of][1]} hay?`
    return { ask, show: logs, words: `En el bosque hay: ${logs.map(l => all[l][0]).join(', ')}. ${ask}`, options: ['0', '1', '2', '3', '4', '5'], answer: String(logs.filter(l => l === of).length) }
  }
  if (kind === 1) {
    const word = pick(WORDS, random)
    const at = Math.floor(random() * 6)
    return { ask: `En el campo: ¿cuál es la letra ${at + 1} de ${word}?`, options: [...new Set(word)].sort(), answer: word[at]! }
  }
  if (kind === 2) {
    const all = [['pez', 'Pez'], ['dorado', 'Pez dorado'], ['pezepico', 'Pez épico']] as const
    const [fish, name] = pick(all, random)
    const about = { 'Pez': 'gris y vale 20 monedas', 'Pez dorado': 'amarillo y vale 200 monedas', 'Pez épico': 'rarísimo y vale 75.000 monedas' }[name]
    return { ask: '¿Qué pez es este?', show: [fish], words: `En el río pasa uno ${about}. ¿Cuál es?`, options: all.map(([, n]) => n), answer: name }
  }
  if (kind === 3) {
    const all = ['moneda', 'dado', 'copa', 'regalo', 'boleto'] as const
    const name = { moneda: 'una moneda', dado: 'un dado', copa: 'una copa', regalo: 'un regalo', boleto: 'un boleto' }
    const seen = pick(all, random)
    const said = random() < 0.5 ? seen : pick(all.filter(a => a !== seen), random)
    return { ask: `En el casino: ¿esto es ${name[said]}?`, show: [seen], words: `En el casino te muestran ${name[seen]} y te dicen que es ${name[said]}. ¿Es verdad?`, options: ['Sí', 'No'], answer: seen === said ? 'Sí' : 'No' }
  }
  const mine = game.items.rubi ?? 0
  const off = 1 + Math.floor(random() * 5)
  const n = random() < 0.5 && mine - off >= 0 ? mine - off : mine + off
  return { ask: `En la mina: ¿tenés más de ${n} rubíes?`, options: ['Sí', 'No'], answer: mine > n ? 'Sí' : 'No' }
}
export const trainXp = (area: number, random: () => number = Math.random) => Math.round((150 + 400 * (area - 2)) * (0.75 + 0.5 * random()))
export const train = (game: Game, now: number): Game | null => (game.area < 2 || waitOf(game, 'entrenar', now) > 0 ? null : rest(tally(game, 'entrenar'), 'entrenar', now))

// --- el calabozo ---
export type Turn = { game: Game; end: 'sigue' | 'gana' | 'pierde'; text: string; hurt: boolean; dungeon: Dungeon; coins: number }
/** El de la cima: más allá del último, para quien ya venció al Dragón del Tiempo. Se le gana con otras reglas (summit.ts). */
export const TOP = 15
export const canTop = (game: Game) => game.area === AREAS.length && !!game.done.calabozo15
/** En la semana de bienvenida, los dragones no piden llave ni la gastan. */
export const hasKey = (game: Game, now: number) => game.key || isReturning(game, now)
/** Si todavía tiene la llave con la que entró, para cobrar lo que ganó: una llave paga un solo dragón. Quien entró sin llave por la bienvenida la cobra hasta un día después de que se le termine. */
const keyHeld = (game: Game, now: number) => hasKey(game, now) || hasKey(game, now - 24 * 3_600_000)
const keyLeft = (game: Game, now: number) => game.key && isReturning(game, now)
/** Entrar gasta la llave. `deep`: al del vacío donde está parado, que no la pide. */
export function enter(game: Game, now: number, deep = false): Game | null {
  const at = deep ? ABYSS + depthOf(game.here) : game.area - 1
  const dungeon = !deep || depthOf(game.here) ? dungeonOf(at) : undefined
  if (!dungeon || (!deep && (isSolo(at) || !hasKey(game, now))) || game.fight || game.board || waitOf(game, 'calabozo', now) > 0) return null
  return { ...rest(game, 'calabozo', now), key: deep ? game.key : keyLeft(game, now), fight: { dungeon: at, hp: dungeon.hp, max: dungeon.hp, at: dungeon.at, second: false, text: '' } }
}
/** Venció al dragón `dungeon`: se abre el área que sigue. */
export const passed = (game: Game, dungeon: number): Game => {
  if (isAbyssal(dungeon)) {
    const k = dungeon - ABYSS
    return tally({ ...game, epic: game.epic + 5 * k, abyss: { ...game.abyss, energy: game.abyss.energy + 20 * k, essence: game.abyss.essence + 1, jumps: game.abyss.jumps + 1, won: Math.max(game.abyss.won, k) } }, `calabozo${dungeon + 1}`)
  }
  const area = Math.min(AREAS.length, Math.max(game.area, dungeon + 2))
  // la cima no abre nada, pero paga en monedas épicas: mucho la primera vez
  const epic = dungeon === TOP ? (game.done.calabozo16 ? 10 : 50) : 0
  // el del Tiempo deja una esencia cada vez, y el de la cima un salto
  const abyss = { ...game.abyss, essence: game.abyss.essence + (dungeon === AREAS.length - 1 ? 1 : 0), jumps: game.abyss.jumps + (dungeon === TOP ? 1 : 0) }
  return tally({ ...game, area, here: area, epic: game.epic + epic, abyss }, `calabozo${dungeon + 1}`)
}
// --- los tableros de los dragones 11 a 15 ---
/** Entrar gasta la llave y la espera. Practicar es gratis: no paga, no gasta y no saca vida. */
export function enterBoard(game: Game, now: number, trial: boolean, random: () => number): Game | null {
  const at = game.area - 1
  if (!isSolo(at) || game.fight || game.summit || game.board || game.waves || (!trial && (!hasKey(game, now) || waitOf(game, 'calabozo', now) > 0))) return null
  const max = maxLife(game)
  const board = newBoard(at, trial ? max : game.life, max, now, trial, random)
  return trial ? { ...game, board } : { ...rest(game, 'calabozo', now), key: keyLeft(game, now), board }
}
export function moveBoard(game: Game, move: BoardMove, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; text: string; coins: number; dungeon: number; trial: boolean } | null {
  const now = game.board
  const dungeon = now && dungeonOf(now.dungeon)!
  const got = now && stepBoard(now, move, { attack: attackOf(game), defense: defenseOf(game) }, dungeon!.defense, random)
  if (!got) return null
  const { board, end } = got
  const out = { end, text: board.text, coins: 0, dungeon: now.dungeon, trial: now.trial }
  if (end === 'sigue') return { ...out, game: { ...game, board } }
  if (now.trial) return { ...out, game: { ...game, board: null } }
  if (end === 'pierde') return { ...out, game: { ...game, life: 1, board: null } }
  const coins = between(dungeon!.coins, random)
  // el de las mascotas no se pelea con la vida
  const life = now.dungeon === AREAS.length - 1 ? game.life : board.hp
  return { ...out, coins, game: passed(flamed({ ...game, life, board: null, coins: game.coins + coins }, random), now.dungeon) }
}
/** Irse cuenta como perder, salvo de una práctica. */
export const leaveBoard = (game: Game): Game | null => (game.board ? { ...game, board: null, ...(game.board.trial ? {} : { life: 1 }) } : null)

// --- la pelea de la cima ---
/** Lo que pide, con lo que tiene: esencias, mascotas, caballo y onda suficiente para que el último golpe pueda entrar. */
export const summitNeeds = (game: Game) => ({ essence: game.abyss.essence >= SUMMIT.essence, pets: game.pets.length >= SUMMIT.pets, horse: (game.horse?.tier ?? 0) >= SUMMIT.tier, cool: game.cool > SUMMIT.cool })
export function climb(game: Game, now: number, random: () => number): Game | null {
  if (!canTop(game) || game.summit || game.board || game.fight || game.waves || waitOf(game, 'calabozo', now) > 0 || !Object.values(summitNeeds(game)).every(Boolean)) return null
  return { ...rest({ ...game, here: AREAS.length }, 'calabozo', now), abyss: { ...game.abyss, essence: game.abyss.essence - SUMMIT.essence }, summit: newSummit(now, random) }
}
export function faceTop(game: Game, move: Feat, out: number, random: () => number): { game: Game; end: 'sigue' | 'gana' | 'pierde'; text: string; coins: number; epic: number } | null {
  const got = game.summit && face(game.summit, move, out, game.cool, random)
  if (!got) return null
  const { summit, end } = got
  // herido, cada turno le saca vida
  const bleeds = game.summit!.hp <= 10 && end === 'sigue'
  const life = game.life - (bleeds ? Math.ceil(maxLife(game) * SUMMIT.bleed) : 0)
  if (end === 'pierde' || life <= 0) return { end: 'pierde', text: life <= 0 ? 'Se quedó sin vida.' : summit.text, coins: 0, epic: 0, game: { ...game, life: 1, summit: null } }
  if (end === 'sigue') return { end, text: summit.text, coins: 0, epic: 0, game: { ...game, life, summit } }
  const coins = between(dungeonOf(TOP)!.coins, random)
  const won = passed({ ...game, summit: null, coins: game.coins + coins }, TOP)
  return { end, text: summit.text, coins, epic: won.epic - game.epic, game: won }
}

// --- el vacío ---
/** Ir a pelear a otra área. Subir en el vacío gasta un salto y pide que esté abierta; bajar, no. */
export function goTo(game: Game, to: number, now: number): Game | null {
  const [k, from] = [depthOf(to), depthOf(game.here)]
  if (to < 1 || k > VOIDS) return null
  if (k <= from) return k || to <= game.area ? { ...game, here: to } : null
  if (k !== from + 1 || game.area < AREAS.length || !game.abyss.jumps || !isUnsealed(game, k, now)) return null
  return { ...game, here: to, voids: Math.max(game.voids, k), abyss: { ...game.abyss, jumps: game.abyss.jumps - 1 } }
}
/** Un salto épico, para quien ya ganó en la cima. */
export const buyJump = (game: Game): Game | null => (game.done.calabozo16 && game.abyss.essence >= JUMP ? { ...game, abyss: { ...game.abyss, essence: game.abyss.essence - JUMP, jumps: game.abyss.jumps + 1 } } : null)
/** La mascota luchadora a veces junta llamas del dragón vencido, si ya hay para qué. */
function flamed(game: Game, random: () => number): Game {
  const helper = Math.max(0, ...game.pets.map(p => p.skills.luchadora ?? 0))
  return helper && game.eternal && random() < 0.175 + 0.075 * helper ? { ...game, eternal: { ...game.eternal, flames: game.eternal.flames + between([1, 3], random) } } : game
}
/** Un turno: Clawd hace lo suyo y el dragón contesta con su ataque menos la defensa. */
export function strike(game: Game, move: Move, random: () => number = Math.random): Turn | null {
  const fight = game.fight
  const dungeon = fight && dungeonOf(fight.dungeon)
  if (!fight || !dungeon?.moves.includes(move)) return null
  const helper = Math.max(0, ...game.pets.map(p => p.skills.luchadora ?? 0))
  const helped = helper > 0 && random() < 0.04 * helper
  const { life, lost, dragon, text: told } = clash({ attack: Math.round(attackOf(game) * (helped ? 1.5 : 1)), defense: defenseOf(game), life: game.life, max: maxLife(game) }, fight, dungeon.name, move, random)
  const text = helped ? `${told} Su mascota ayudó.` : told
  if (dragon.hp === 0) {
    const coins = between(dungeon.coins, random)
    return { end: 'gana', text, hurt: false, dungeon, coins, game: passed(flamed({ ...game, life, coins: game.coins + coins, fight: null }, random), fight.dungeon) }
  }
  if (life <= 0) return { end: 'pierde', text, hurt: true, dungeon, coins: 0, game: { ...game, life: 1, fight: null } }
  return { end: 'sigue', text, hurt: lost > 0, dungeon, coins: 0, game: { ...game, life, fight: { ...dragon, text } } }
}

// --- taller ---
export const canCraft = (game: Game, p: Piece) => game.level >= p.level && game.travels >= (p.travels ?? 0) && game.voids >= (p.deep ?? 0) && game.abyss.energy >= (p.energy ?? 0) && game.coins >= p.coins && has(game, p.items)
/** Fabrica y se la pone. El encantamiento de la anterior se pierde. */
export function craft(game: Game, slot: Slot, id: string): Game | null {
  const p = GEAR[slot].find(g => g.id === id)
  if (!p || game.gear[slot] === id || !canCraft(game, p)) return null
  return tally({ ...game, coins: game.coins - p.coins, abyss: { ...game.abyss, energy: game.abyss.energy - (p.energy ?? 0) }, items: add(game.items, minus(p.items)), gear: { ...game.gear, [slot]: id }, enchant: { ...game.enchant, [slot]: 0 } }, 'fabricar')
}
export const canCook = (game: Game, id: FoodId) => game.area >= JUICE.area && (id !== 'casa' || game.juice < JUICE.max) && game.coins >= (FOODS[id].coins ?? 0) && has(game, FOODS[id].items)
export function cook(game: Game, id: FoodId = 'casa', random: () => number = Math.random): Game | null {
  if (!canCook(game, id)) return null
  const food = FOODS[id]
  const fed: Game = { ...game, coins: game.coins - (food.coins ?? 0), items: add(game.items, minus(food.items)) }
  if (id === 'casa') return { ...fed, juice: game.juice + 1 }
  const eaten: Game = { ...fed, level: game.level + (food.levels ?? 0), meals: { life: game.meals.life + (food.life ?? 0), force: game.meals.force + (food.force ?? 0) } }
  return food.career ? practice(eaten, food.career === 'azar' ? pick(CAREER_NAMES, random) : food.career, food.xp ?? 0).game : eaten
}
/** Junta materiales en uno mejor, o lo desarma y recupera el 80%. */
export function join(game: Game, item: Item, n = 1): Game | null {
  const part = PARTS[item]
  return part && n > 0 && game.area >= areaOf(item) && has(game, { [part.of]: part.n * n }) ? { ...game, items: add(add(game.items, { [part.of]: -part.n * n }), { [item]: n }) } : null
}
export function split(game: Game, item: Item, n = 1): Game | null {
  const part = PARTS[item]
  return part && n > 0 && has(game, { [item]: n }) ? { ...game, items: add(add(game.items, { [item]: -n }), { [part.of]: part.back * n }) } : null
}
export type Deal = { give: Item; giveN: number; get: Item; getN: number }
export function dealsOf(game: Game): Deal[] {
  const rates = depthOf(game.here) ? DEEP_RATE : RATES[game.area - 1]!
  return (['pez', 'manzana', 'rubi'] as const).flatMap((item, i) => (rates[i] ? [{ give: item, giveN: 1, get: 'tronco' as Item, getN: rates[i]! }, { give: 'tronco' as Item, giveN: rates[i]!, get: item, getN: 1 }] : []))
}
export const swap = (game: Game, { give, giveN, get, getN }: Deal, n = 1): Game | null =>
  n > 0 && has(game, { [give]: giveN * n }) ? { ...game, items: add(add(game.items, { [give]: -giveN * n }), { [get]: getN * n }) } : null

/** Encantar cuesta según el área; las formas mejores se abren más adelante. Sin decir cuál, como hacía antes: refinar desde el área 7. */
export const enchantCost = (game: Game, way = game.area >= 7 ? 1 : 0) => 1000 * game.area * WAYS[way]!.cost
export function enchant(game: Game, slot: Slot, random: () => number = Math.random, way = game.area >= 7 ? 1 : 0): Game | null {
  const how = WAYS[way]
  if (!how || game.area < how.area || !game.gear[slot] || game.coins < enchantCost(game, way)) return null
  const luck = boostOf(game, 'luck', game.last)
  const extra = luck ? Math.floor(luck + random()) : 0
  const tries = Array.from({ length: how.tries + extra }, () => roll(ENCHANTS.filter(([, , , travels = 0]) => game.travels >= travels).map(([, , chance], i) => [i + 1, chance] as const), random))
  return { ...game, coins: game.coins - enchantCost(game, way), enchant: { ...game.enchant, [slot]: Math.max(...tries) } }
}

// --- tienda ---
export const spend = (game: Game, coins: number): Game | null => (game.coins >= coins ? { ...game, coins: game.coins - coins } : null)
export const POTION = 25
export const SEED = 4_000
export const FOOD = { price: 15, amount: 30 }
export function buyPotions(game: Game, n: number): Game | null {
  const paid = spend(game, POTION * n)
  return paid && { ...paid, potions: paid.potions + n }
}
/** Cobra los duelos que terminaron y todavía no se anotaron. */
export function cashDuels(game: Game, duels: readonly { id: number; hit: number; back: number; xp: number; coins: number }[]): Game | null {
  const fresh = duels.filter(d => d.id > game.dueled)
  if (!fresh.length) return null
  return fresh.reduce((g, d) => {
    const paid = learn(tally({ ...g, dueled: Math.max(g.dueled, d.id), coins: g.coins + d.coins }, 'duelo'), d.xp)
    return d.hit > d.back ? tally(paid, 'dueloGanado') : paid
  }, game)
}
export const worthOf = (what: GiftKind, n: number) => (what === 'monedas' ? n : priceOf(what) * n)
const hand = (game: Game, what: GiftKind, n: number): Game => (what === 'monedas' ? { ...game, coins: game.coins + n } : { ...game, items: add(game.items, { [what]: n }) })
/** Lo que queda después de regalar, o null si no lo tiene. */
export const giveAway = (game: Game, what: GiftKind, n: number): Game | null =>
  !Number.isInteger(n) || n < 1 || (what === 'monedas' ? game.coins : (game.items[what] ?? 0)) < n ? null : tally(hand(game, what, -n), 'regalo')
/** Lo que ven los amigos, y lo que pesa en un duelo. */
export const profileOf = (raw: Game, now: number) => { const game = now > 0 ? { ...raw, last: now } : raw; return {
  level: game.level, area: game.area, here: game.here, deepCan: abyssReady(game, now), life: game.life, max: maxLife(game), attack: attackOf(game), defense: defenseOf(game), coins: game.coins,
  gear: (pieceOf(game, 'espada')?.stat ?? 0) + (pieceOf(game, 'armadura')?.stat ?? 0),
  enchant: (['espada', 'armadura'] as const).reduce((sum, slot) => sum + (ENCHANTS[game.enchant[slot] - 1]?.[1] ?? 0), 0),
  pins: game.pins, space: game.galaxy ? game.galaxy.level : -1, spaceCan: spaceReady(game, now), ready: duoReady(game, now), candy: candyReady(game, now), can: partyReady(game, now), key: hasKey(game, now), name: game.name, color: game.color, hat: game.hat ?? '', badge: ownsBadge(game, game.badge) ? game.badge : '', back: game.back, dance: game.dance, title: titleText(game.title), travels: game.travels, pet: bestPet(game)?.kind ?? '', petTier: bestPet(game)?.tier ?? 0, horse: game.horse?.tier ?? 0, horseLevel: game.horse?.level ?? 0, cups: Object.values(game.won).reduce((a, n) => a + n, 0),
} }
/** Los regalos nuevos quedan cerrados hasta que los abre. Las versiones viejas del plugin no saben abrirlos: con `closed` en falso van derecho a la mochila. */
export function takeGifts(game: Game, gifts: readonly { id: number; giver?: number; what: string; n: number }[], closed = true): Game | null {
  const fresh = gifts.filter(g => g.id > game.gifted)
  if (!fresh.length) return null
  return fresh.reduce((g, gift) => ({ ...(!isGift(gift.what) ? g : closed && g.boxes.length < 100 ? { ...g, boxes: [...g.boxes, { id: gift.id, giver: gift.giver ?? 0, what: gift.what, n: gift.n }] } : hand(g, gift.what, gift.n)), gifted: Math.max(g.gifted, gift.id) }), game)
}
export function openPresent(game: Game, id: unknown): { game: Game; present: Present } | null {
  const present = game.boxes.find(b => b.id === id)
  return present ? { game: hand({ ...game, boxes: game.boxes.filter(b => b !== present) }, present.what, present.n), present } : null
}
/** Lo que sale la llave del calabozo del área. */
export const keyOf = (game: Game) => dungeonOf(game.area - 1)?.key ?? DUO.key
/** Puede entrar al dragón de a dos: todo el equipo extremo, la llave y sin esperas. */
export const duoReady = (game: Game, now: number) =>
  game.area === 10 && (['espada', 'armadura'] as const).every(slot => game.gear[slot] === 'extrema' || !!game.galaxy?.made[slot]) && hasKey(game, now) && !game.fight && !game.summit && !game.rematch && waitOf(game, 'calabozo', now) === 0
/** Cobra una pelea de a dos que terminó, una sola vez aunque la vean varias sesiones. */
export function cashDuo(game: Game, id: number, won: boolean, now: number, random: () => number = Math.random): { game: Game; coins: number } | null {
  if (id <= game.duo) return null
  if (won && !keyHeld(game, now)) return { coins: 0, game: { ...game, duo: id } }
  const coins = won ? between(DUO.coins, random) : 0
  const after = { ...rest(game, 'calabozo', now), duo: id, key: keyLeft(game, now), coins: game.coins + coins, life: won ? game.life : 1 }
  return { coins, game: won ? passed(after, 9) : after }
}
/** Tiene la nave y puede entrar a un calabozo de la GALAXIA. */
export const spaceReady = (game: Game, now: number) => !!game.galaxy && !game.galaxy.run && waitOf(game, 'galaxia', now) === 0
/** El calabozo que toca entre los que van: el que sigue al del más atrasado. */
export const nextSpace = (levels: readonly number[]) => Math.min(GALAXY.most, Math.min(...levels) + 1)
/** El que toca solo: después del 20 siguen los cuánticos. En el Sol se puede repetir el 20. */
export function soloSpace(game: Game, now: number): number {
  const g = game.galaxy
  if (!g) return 1
  return g.level < GALAXY.most || worldAt(g.at, now) === 'sol' ? Math.min(GALAXY.most, g.level + 1) : Math.min(GALAXY.deep, g.level + 1)
}
/** Los calabozos están en los planetas; el 20, en el Sol, y del 21 en adelante, en el planeta cuántico. */
export function spaceHere(game: Game, level: number, now: number): boolean {
  const world = game.galaxy && worldAt(game.galaxy.at, now)
  return level > GALAXY.most ? world === 'cuantico' : level === GALAXY.most ? world === 'sol' : isPlanet(world)
}
export const spaceExtra = (game: Game) => (game.galaxy ? fitted(game.galaxy).life : 0)
/** Lo que deja un calabozo de la GALAXIA que terminó. */
export function endSpace(game: Game, { level, solo }: Space, won: boolean, now: number): { game: Game; capsules: number; gold: number; epic: number; pearls: number } {
  const g = game.galaxy ?? newGalaxy()
  const first = level === g.level + 1
  const prize = spacePrize(level, solo)
  const { capsules, gold, epic, pearls } = won ? { ...prize, epic: first ? prize.epic : Math.min(2, prize.epic) } : { capsules: 0, gold: 0, epic: 0, pearls: 0 }
  // repetir el último suma 2% al juntar
  const again = won && level === GALAXY.deep && !first ? 1 : 0
  const after = rest({ ...game, epic: game.epic + epic, galaxy: { ...g, run: null, capsules: g.capsules + capsules, gold: g.gold + gold, pearls: g.pearls + pearls, quanta: Math.min(25, g.quanta + again), level: won && first ? level : g.level } }, 'galaxia', now)
  // el tomo del vacío: una página cada cuatro calabozos; ganar cualquiera también da las que quedaron atrás
  const pages = won ? [0, 1, 2, 3, 4].filter(i => Math.max(level, g.level) >= 4 * (i + 1)) : []
  return { capsules, gold, epic, pearls, game: won ? pages.reduce((next, i) => givePart(next, 'tomo', i), tally(after, 'galaxia')) : after }
}
/** Cobra uno de a dos, una sola vez. Comparte la cuenta de `duo` con el Dragón Extremo: las peleas son de la misma tabla. */
export const cashSpace = (game: Game, id: number, state: Space, won: boolean, now: number) =>
  id <= game.duo || !game.galaxy ? null : endSpace({ ...game, duo: id }, state, won, now)
export type PastEvent = { id: number; kind: EventKind; people: number; luck: number; place?: number }
/** Cobra un evento que terminó, una sola vez. */
export function cashEvent(game: Game, past: PastEvent, now = 0): ({ game: Game } & Prize) | null {
  const mark = isMeet(past.kind) ? 'meet' : 'event'
  if (past.id <= game[mark]) return null
  const prize = eventPrize(past.kind, past.people, game.area, past.luck, past.place)
  const paid = { ...game, [mark]: past.id, coins: game.coins + prize.coins, epic: game.epic + (prize.epic ?? 0), items: add(game.items, prize.items) }
  const party = prize.eggs ? partyNow(now) : null
  const eggs = party?.id === 'pascua' ? fairIn(game, 'pascua', party.year) : null
  const sunned = addCocos({
    ...paid, ...(prize.surf ? { next: { ...paid.next, surf: 0 } } : {}),
    ...(eggs && prize.gold ? { fair: { ...eggs, n: { ...eggs.n, dorados: (eggs.n.dorados ?? 0) + prize.gold }, made: { ...eggs.made, dorados: (eggs.made.dorados ?? 0) + prize.gold } } } : {}),
    ...(prize.beach ? { brews: { ...paid.brews, 'sol-playa': Math.max(now, paid.brews['sol-playa'] ?? 0) + prize.beach * HOUR } } : {}),
  }, prize.cocos ?? 0, now)
  const hatched = eggs ? addFair(sunned, prize.eggs!, now) : sunned
  return { ...prize, game: tally(prize.levels ? learn(hatched, needOf(game.level)) : hatched, 'evento') }
}
/** Convocar un minijefe o la arena gasta su espera; el premio llega con el evento. */
export const callEvent = (game: Game, kind: Called, now: number): Game | null => (waitOf(game, kind, now) > 0 || game.fight ? null : rest(tally(game, kind), kind, now))

// --- el caballo ---
export function buyHorse(game: Game, random: () => number): Game | null {
  const paid = game.horse ? null : spend(game, HORSE.price)
  return paid && tally({ ...paid, horse: newHorse(random) }, 'caballo')
}
export const trainPrice = (game: Game) => (game.horse ? Math.round(trainCost(game.horse) * (1 - perkOf(game, 'cajero'))) : 0)
/** Un cajero con más de 100 niveles lo lleva más arriba. */
export const horseTop = (game: Game) => (game.horse ? levelCap(game.horse.tier) + pastTop(game, 'cajero') : 0)
export function trainHorse(game: Game): Game | null {
  const { horse } = game
  const paid = horse && horse.level < horseTop(game) ? spend(game, trainPrice(game)) : null
  return paid && tally({ ...paid, horse: { ...horse!, level: horse!.level + 1 } }, 'caballoNivel')
}
/** Con zanahorias cambia de tipo. */
export const buyPass = (game: Game): Game | null => (game.horse && game.epic >= HORSE.pass ? { ...game, epic: game.epic - HORSE.pass, passes: game.passes + 1 } : null)
export const feedHorse = (game: Game, random: () => number): Game | null =>
  game.horse && has(game, { zanahoria: HORSE.feed }) ? { ...game, horse: otherKind(game.horse, random), items: add(game.items, { zanahoria: -HORSE.feed }) } : null
/** `mate`: el rango del caballo del amigo, que tiene que ser igual o mejor. Lo pone el servidor. */
export function breed(game: Game, mate: number, now: number, random: () => number): { game: Game; won: boolean; up: number; berries: number; ship: boolean; kept: boolean } | null {
  if (!game.horse || mate < game.horse.tier || waitOf(game, 'criar', now) > 0) return null
  // en el rango más alto se cría solo por la epicidad
  const out = breedHorse(game.horse, random) ?? { horse: game.horse, won: false }
  const had = game.horse.epic ?? 0
  const up = random() < epicChance(game.horse, game.berries) ? Math.min(EPICNESS.top - had, between([1, 3], random)) : 0
  const got = up ? -Math.ceil(game.berries / 2) : between([2, 3], random)
  // como en Epic RPG, criar cambia el tipo al azar, salvo que gaste una ficha
  const kept = game.passes > 0
  const horse = { ...out.horse, ...(up ? { epic: had + up } : {}), kind: kept ? game.horse.kind : bredKind(random) }
  const ship = !game.galaxy && random() < shipChance(game.travels)
  return { won: out.won, up, berries: got, ship, kept, game: rest(tally({ ...game, horse, passes: game.passes - (kept ? 1 : 0), galaxy: ship ? newGalaxy() : game.galaxy, berries: game.berries + got }, out.won ? 'rango' : 'cria'), 'criar', now) }
}
export function race(game: Game, rivals: readonly Runner[], now: number, random: () => number): { game: Game; order: Runner[]; place: number; coins: number } | null {
  if (!game.horse || game.fight || waitOf(game, 'carrera', now) > 0) return null
  const { order, place } = runRace(game.horse, rivals, random)
  const coins = Math.round(RACE_PRIZE[place - 1]! * game.area ** 3 * (hasArtifact(game, 'herradura') ? 1.5 : 1))
  const after = rest(tally({ ...game, coins: game.coins + coins }, 'carrera'), 'carrera', now)
  return { order, place, coins, game: place === 1 ? tally(after, 'carreraGanada') : after }
}
// --- mascotas ---
export const bestPet = (game: Game): Pet | null => game.pets.reduce<Pet | null>((best, p) => (!best || scoreOf(p) > scoreOf(best) ? p : best), null)
/** La que compite, con lo que vale en un torneo. */
export const racerOf = (game: Game): { tier: number } | null => { const pet = bestPet(game); return pet && { tier: mightOf(pet) } }
/** Suma una de las especiales, que siempre entran. */
export const gainPet = (game: Game, kind: PetKind): Game => ({ ...game, pets: [...game.pets, special(game.pets, kind)] })
/** A veces aparece una después de entrenar. La primera llega seguro a la tercera respuesta correcta. */
export function meetStray(game: Game, random: () => number): Game | null {
  if (game.stray || isFull(game)) return null
  const first = !game.pets.length && !game.done.mascota && (game.done.acierto ?? 0) >= 3
  return first || random() < PET.chance * (1 + boostOf(game, 'pets', game.last)) * (hasRelic(game, 'mascara') ? RELIC.pets : 1) ? { ...game, stray: newStray(random, 0, game.pets) } : null
}
export const soothePet = (game: Game, how: 'acariciar' | 'alimentar', random: () => number): Game | null => {
  // con el cepillo, cada mimo vale por dos
  const once = game.stray && soothe(game.stray, how, random)
  const stray = once && game.brush ? { ...once, love: Math.min(100, 2 * once.love - game.stray!.love), food: Math.min(100, 2 * once.food - game.stray!.food) } : once
  return stray ? { ...game, stray } : null
}
export function befriend(game: Game, random: () => number): { game: Game; won: boolean; kind: PetKind; skills: Pet['skills'] } | null {
  const s = game.stray
  if (!s || isFull(game)) return null
  const won = random() < befriendChance(s)
  const skills = won && random() < skillChance(s.left) ? rollSkill(random) : {}
  return { won, kind: s.kind, skills, game: won ? tally({ ...game, stray: null, pets: [...game.pets, newPet(game.pets, s.kind, s.tier, skills)] }, 'mascota') : { ...game, stray: null } }
}
/** Salen todas las que están en casa, o solo la de `id`. */
export function walkPets(game: Game, now: number, way: Way, random: () => number, id = 0): Game | null {
  const pets = sendPets(game.pets, way, now, boostOf(game, 'trip', now), random, id)
  return pets && { ...game, pets }
}
type Lesson = { kind: PetKind; skill: Skill; n: number }
export function welcomePets(game: Game, now: number, random: () => number): { game: Game; coins: number; items: Items; pets: number; learned: Lesson[]; brought?: PetKind; joined?: number } | null {
  const home = game.pets.filter(p => p.back && p.back <= now)
  if (!home.length) return null
  let coins = 0
  let items: Items = {}
  const learned: Lesson[] = []
  let pets = game.pets.map((p): Pet => {
    if (!home.includes(p)) return p
    const haul = petHaul(p, game.area, game.pets, random)
    coins += haul.coins
    items = add(items, haul.items)
    if (haul.learned) learned.push({ kind: p.kind, ...haul.learned })
    const { way: _, ...rested } = p
    return { ...rested, back: 0, ...(haul.learned ? { skills: { ...p.skills, [haul.learned.skill]: haul.learned.n } } : {}) }
  })
  const bringer = !game.stray && !isFull(game) && home.find(p => p.up && random() < ASCEND.per * p.tier)
  const better = bringer ? Math.floor((bringer.skills.maestra ?? 0) / 3) : 0
  const stray = bringer ? newStray(random, better, game.pets) : game.stray
  // la perfecta a veces trae hasta dos más, que se quedan sin que haga falta mimarlas
  let joined = 0
  if (bringer && bringer.best) for (let i = 0; i < 2; i++) if (random() < 0.4 && !isFull({ ...game, pets })) {
    const extra = newStray(random, better)
    pets = [...pets, newPet(pets, extra.kind, extra.tier)]
    joined++
  }
  return { coins, items, pets: home.length, learned, ...(bringer ? { brought: bringer.kind } : {}), ...(joined ? { joined } : {}), game: tally({ ...game, stray, coins: game.coins + coins, items: add(game.items, items), pets }, 'paseo') }
}
/** Dos del mismo rango, las dos en casa. */
export function fusePets(game: Game, a: number, b: number, random: () => number): { game: Game; won: boolean; lost: Skill[]; pet: Pet } | null {
  const [one, two] = [a, b].map(id => game.pets.find(p => p.id === id))
  const out = one && two && fuse(one, two, game.travels, random)
  return out && { ...out, game: tally({ ...game, pets: game.pets.filter(p => p !== two).map(p => (p === one ? out.pet : p)) }, out.won ? 'fusion' : 'fusionFallida') }
}
/** Hace falta haber viajado en el tiempo, y una mascota de rango 5 con alguna habilidad, que se pierde. */
export const canAscendPet = (game: Game, p: Pet) => game.travels > 0 && p.tier >= ASCEND.tier && Object.keys(p.skills).length > 0 && !p.up && !p.back
export const ascendPet = (game: Game, id: number): Game | null => {
  const pet = game.pets.find(p => p.id === id)
  return pet && canAscendPet(game, pet) ? tally({ ...game, pets: asPets(game.pets.map(p => (p === pet ? { ...p, skills: {}, up: true } : p))) }, 'mascotaAscendida') : null
}
/** Las especiales que salen jugando: el perro en el vacío, el pingüino en los regalos y el panda viajando. */
export function foundPet(before: Game, game: Game, act: string, args: Record<string, unknown>, random: () => number): Game {
  const own = (kind: PetKind) => game.pets.filter(p => p.kind === kind).length
  if (act === 'aventura' && before.here > AREAS.length) return random() < (0.015 * (before.here - AREAS.length)) / (1 + own('perrovacio')) ? gainPet(game, 'perrovacio') : game
  if (act === 'viajeTiempo') return game.travels >= 10 && !game.done.panda ? tally(gainPet(game, 'panda'), 'panda') : game
  const x = game.xmas
  if (act !== 'abrirNavidad' || !x || x.pets.includes('pinguino') || Number(args.tier) < 2) return game
  const opened = (before.xmas?.gifts[Number(args.tier)] ?? 0) - x.gifts[Number(args.tier)]!
  return random() < 1 - (1 - (args.tier === 3 ? 0.2 : 0.03)) ** opened ? gainPet({ ...game, xmas: { ...x, pets: [...x.pets, 'pinguino'] } }, 'pinguino') : game
}
/** La bola de nieve viene con el árbol completo, una vez por Navidad. */
export function snowPet(game: Game, now: number): Game | null {
  const x = xmasOf(game, now)
  return x?.prize && !x.pets.includes('nieve') ? gainPet({ ...game, xmas: { ...x, pets: [...x.pets, 'nieve'] } }, 'nieve') : null
}
export const freePet = (game: Game, id: number): Game | null => (game.pets.some(p => p.id === id) ? { ...game, pets: game.pets.filter(p => p.id !== id) } : null)
export function petContest(game: Game, rivals: readonly { name: string; tier: number }[], now: number, random: () => number) {
  const pet = bestPet(game)
  if (!pet || waitOf(game, 'torneo', now) > 0) return null
  const { order, place } = contest(mightOf(pet), rivals, random)
  const coins = Math.round(1.5 * RACE_PRIZE[place - 1]! * game.area ** 3 * (hasArtifact(game, 'herradura') ? 1.5 : 1))
  const epic = place === 1 ? 1 : 0
  const after = rest(tally({ ...game, coins: game.coins + coins, epic: game.epic + epic }, 'torneo'), 'torneo', now)
  return { order, place, coins, epic, game: place === 1 ? tally(after, 'torneoGanado') : after }
}

// --- viaje en el tiempo ---
/** Las cuentas de Epic RPG: el primero suma 50% de experiencia y 25% de hallazgos, y cada uno un poco más. */
export const travelXp = (game: { travels: number }) => 1 + ((99 + game.travels) * game.travels) / 200
export const travelDrops = (game: { travels: number }) => 1 + ((49 + game.travels) * game.travels) / 200
export const TRAVEL_AREA = 11
/** Vuelve al nivel 1 y al área 1, sin equipo ni objetos. Lo demás se conserva: monedas, caballo, mascotas, oficios, logros y colección. */
export function timeTravel(game: Game, gift?: TravelGift, supreme?: Supreme, random: () => number = Math.random): Game | null {
  if (game.area < TRAVEL_AREA || game.fight || game.waves || (supreme && (!canTop(game) || supremeScore(game) < SUPREME[supreme].price))) return null
  const fresh = newGame()
  const again: Game = { ...game, level: 1, xp: 0, area: 1, here: 1, potions: 0, key: false, items: {}, gear: fresh.gear, enchant: fresh.enchant, juice: hasRelic(game, 'sarten') ? Math.min(1, game.juice) : 0, meals: { life: 0, force: 0 }, quest: null, quiz: null, offer: null, flasks: 0, brews: Object.fromEntries(Object.entries(game.brews).filter(([id]) => id !== 'pTiempo')), travels: game.travels + 1 + extraTravel(game.abyss.won, game.travels + 1), epic: game.epic + 10, start: null }
  const got = supreme ? headStart(again, supreme, game, random) : game.area < AREAS.length ? {}
    : gift === 'cajas' ? { items: { caja4: 3 } } : gift === 'pociones' ? { potions: 100 } : gift === 'jugos' ? { juice: game.juice, meals: game.meals } : gift === 'epicas' ? { epic: again.epic + 15 } : {}
  const keep = boostOf(game, 'keep', game.last)
  const kept = keep ? Object.fromEntries(Object.entries(game.items).map(([item, n]) => [item, Math.floor(n * keep)]).filter(([, n]) => n)) as Items : {}
  const next: Game = { ...again, ...got }
  const home = tally({ ...next, items: add(next.items, kept), life: maxLife(next) }, 'viaje')
  return supreme ? tally(home, 'supremo') : home
}
/** Lo que vale todo lo que deja: el nivel, y lo que junta de cada cosa. */
export const supremeScore = (game: Game) => Math.floor(game.level + (Object.entries(SCORE) as [Item, number][]).reduce((sum, [item, n]) => sum + (game.items[item] ?? 0) / n, 0))
const COMMON = ['gato', 'perro', 'conejo', 'loro'] as const
const withPet = (game: Game, tier: number, random: () => number, skills: Pet['skills'] = {}): Game => ({ ...game, pets: [...game.pets, newPet(game.pets, pick(COMMON, random), tier, skills)] })
function headStart(game: Game, id: Supreme, before: Game, random: () => number): Partial<Game> {
  const start = { life: 0, attack: 0, defense: 0 }
  if (id === 'vida60') return { start: { ...start, life: 60 } }
  if (id === 'ataque120') return { start: { ...start, attack: 120 } }
  if (id === 'defensa120') return { start: { ...start, defense: 120 } }
  if (id === 'pociones50') return { potions: 50 }
  if (id === 'conJugos') return { juice: before.juice, meals: before.meals }
  if (id === 'epicas30') return { epic: game.epic + 30 }
  if (id === 'trofeos') return { items: Object.fromEntries(DROPS.map(item => [item, 35])) }
  if (id === 'cajas10') return { items: { caja4: 10 } }
  if (id === 'ultras') return { items: { ultra: 10 } }
  if (id === 'area3' || id === 'area5') { const area = id === 'area3' ? 3 : 5; return { area, here: area } }
  return { pets: withPet(game, id === 'mascota3' ? 3 : 1, random, id === 'mascotaLista' ? rollSkill(random) : {}).pets }
}
/** Lo que dejan los monstruos, sin las escamas. */
const DROPS: readonly Item[] = ['piel', 'ojo', 'cuerno', 'pelo', 'chip']

// --- onda ---
/** Lo que se paga con estilo. Null si no alcanza o no serviría de nada. */
export function buyCool(game: Game, id: unknown, now: number, random: () => number): Game | null {
  const it = COOL_SHOP.find(x => x.id === id)
  if (!it || (game.swag?.n ?? 0) < it.price) return null
  const paid: Game = { ...game, swag: { ...game.swag!, n: game.swag!.n - it.price } }
  if (it.id === 'entrenar') return waitOf(game, 'entrenar', now) > 0 ? { ...paid, next: { ...game.next, entrenar: 0 } } : null
  if (it.id === 'cria') return game.horse && (waitOf(game, 'criar', now) > 0 || waitOf(game, 'carrera', now) > 0) ? { ...paid, next: { ...game.next, criar: 0, carrera: 0 } } : null
  if (it.id === 'silbato') return whistle(paid, now)
  if (it.id === 'frasco') return { ...paid, flasks: game.flasks + 1 }
  if (it.id === 'bayas') return { ...paid, berries: game.berries + 3 }
  if (it.id === 'onda') return { ...paid, cool: game.cool + 5 }
  if (it.id === 'cajas') return addItems(paid, { caja4: 3 })
  if (it.id === 'capsula') return { ...paid, travels: game.travels + 1 }
  return isFull(game) ? null : withPet(paid, it.id === 'mascota10' ? 10 : it.id === 'mascota5' ? 5 : 1, random)
}
/** Todas las que están de paseo vuelven ya. */
const whistle = (game: Game, now: number): Game | null => (game.pets.some(p => p.back > now) ? { ...game, pets: game.pets.map(p => (p.back > now ? { ...p, back: now } : p)) } : null)

// --- gremio ---
export function raid(game: Game, now: number, random: () => number): { game: Game; points: number } | null {
  if (waitOf(game, 'asalto', now) > 0) return null
  return { points: between([8, 20], random), game: advance(rest(tally({ ...game, rings: game.rings + 1 }, 'asalto'), 'asalto', now), 'asalto', '') }
}
/** Reforzar el sigilo gasta la misma espera que asaltar. */
export const fortify = (game: Game, now: number): Game | null =>
  waitOf(game, 'asalto', now) > 0 ? null : rest(tally({ ...game, rings: game.rings + 1 }, 'refuerzo'), 'asalto', now)
export function buyRing(game: Game, id: unknown, now: number, random: () => number): { game: Game; card?: string; epic?: number } | null {
  const it = RING_SHOP.find(x => x.id === id)
  if (!it || game.rings < it.price) return null
  const paid = { ...game, rings: game.rings - it.price }
  if (it.id === 'pociones') return { game: { ...paid, potions: game.potions + 5 } }
  if (it.id === 'cria') return game.horse && (waitOf(game, 'criar', now) > 0 || waitOf(game, 'carrera', now) > 0) ? { game: { ...paid, next: { ...game.next, criar: 0, carrera: 0 } } } : null
  if (it.id === 'frasco') return { game: { ...paid, flasks: game.flasks + 1 } }
  if (it.id === 'silbato') { const after = whistle(paid, now); return after && { game: after } }
  if (it.id === 'cepillo') return game.brush ? null : { game: { ...paid, brush: true } }
  if (it.id !== 'carta') return { game: { ...paid, items: add(game.items, { [it.id]: 1 }) } }
  const missing = SETS.slice(0, game.area).flat().filter(foe => !game.cards[foe])
  if (!missing.length) return null
  const card = pick(missing, random)
  return { card, ...addCard(paid, card) }
}

// --- lotería ---
export function buyTickets(game: Game, n: number, now: number): Game | null {
  const { lotto } = game
  // los de un sorteo anterior se resuelven antes
  if (n < 1 || (lotto.n > 0 && lotto.round !== roundOf(now)) || ticketsOf(lotto, now) + n > LOTTERY.most) return null
  const paid = spend(game, n * LOTTERY.price)
  return paid && tally({ ...paid, lotto: { ...lotto, round: roundOf(now), n: ticketsOf(lotto, now) + n } }, 'boleto')
}
/** El boleto que regala la rueda. Con el máximo comprado, o sin cobrar el sorteo anterior, no suma. */
export const freeTicket = (game: Game, now: number): Game =>
  buyTickets({ ...game, coins: game.coins + LOTTERY.price }, 1, now) ?? game
/** Cierra los boletos de un sorteo que ya salió. Si jugó una sola persona, recupera lo suyo. */
export function cashLotto(game: Game, draw: Draw, me: number): Game | null {
  const { lotto } = game
  if (!lotto.n || lotto.round !== draw.round) return null
  const won = draw.winner === me
  const prize = won ? draw.pot : 0
  const after = { ...game, lotto: { ...lotto, n: 0, last: draw.round, prize }, coins: game.coins + prize, epic: game.epic + (won && draw.people > 1 ? LOTTERY.epic : 0) }
  return won && draw.people > 1 ? tally(after, 'loteria') : after
}

// --- el mercader de paso ---
const OFFER_CHANCE = 0.03
/** A veces aparece mientras trabaja o pelea, y ofrece algo por más de lo que vale lo que pide. */
export function meetMerchant(game: Game, now: number, random: () => number): Game | null {
  if ((game.offer && game.offer.until > now) || waitOf(game, 'trueque', now) > 0 || random() >= OFFER_CHANCE) return null
  const goods = ITEMS.filter(item => priceOf(item) > 0 && item !== 'semilla' && item !== 'galletita' && !ALL_BOXES.includes(item as BoxId))
  const cap = 150 * game.area ** 3
  const mine = goods.filter(item => (game.items[item] ?? 0) > 0 && priceOf(item) <= cap)
  if (!mine.length) return null
  const give = pick(mine, random)
  const n = Math.max(1, Math.min(Math.ceil(game.items[give]! / 2), Math.floor(cap / priceOf(give))))
  const worth = 1.6 * n * priceOf(give)
  const theirs = goods.filter(item => item !== give && areaOf(item) <= game.area && priceOf(item) <= worth)
  if (!theirs.length) return null
  const get = pick(theirs, random)
  return rest({ ...game, offer: { give, n, get, m: Math.min(999, Math.floor(worth / priceOf(get))), until: now + HOUR } }, 'trueque', now)
}
export const offerOf = (game: Game, now: number) => (game.offer && game.offer.until > now ? game.offer : null)
export function takeOffer(game: Game, now: number): { game: Game; items: Items } | null {
  const o = offerOf(game, now)
  if (!o || !has(game, { [o.give]: o.n })) return null
  return { items: { [o.get]: o.m }, game: tally({ ...game, offer: null, items: add(game.items, { [o.give]: -o.n, [o.get]: o.m }) }, 'trueque') }
}
/** El trueque del día que abre la galera: cuántos quedan hoy. */
export const barterLeft = (game: Game, now: number) => (hasRelic(game, 'galera') ? barterMost(game.travels) - (game.marks.trueque === dayOf(now) ? game.marks.trueques ?? 0 : 0) : 0)
export function barter(game: Game, n: number, now: number): { game: Game; items: Items } | null {
  const it = barterAt(dayOf(now))
  const left = barterLeft(game, now)
  if (n < 1 || n > left || !has(game, { [it.give]: it.n * n })) return null
  const marks = { ...game.marks, trueque: dayOf(now), trueques: barterMost(game.travels) - left + n }
  return { items: { [it.get]: it.m * n }, game: { ...game, marks, items: add(game.items, { [it.give]: -it.n * n, [it.get]: it.m * n }) } }
}
/** La llave maestra: un dragón del 11 al 14 por viaje, que ya haya vencido en otro. No cobra sus monedas. */
export const canSkip = (game: Game) => hasRelic(game, 'maestra') && game.area >= 11 && game.area <= 14 && !game.fight && !game.waves && (game.done[`calabozo${game.area}`] ?? 0) > 0 && game.marks.salto !== game.travels + 1
export const skipDragon = (game: Game): Game | null => (canSkip(game) ? { ...game, area: game.area + 1, here: game.area + 1, marks: { ...game.marks, salto: game.travels + 1 } } : null)
/** Los premios de la semana que todavía no cobró. `met` y `total` los pone el servidor. */
export function cashGuild(game: Game, week: number, met: number, total: number): { game: Game; coins: number; epic: number; rings: number } | null {
  const from = game.guild.week === week ? game.guild.met : 0
  if (met <= from) return null
  const steps = GOALS.slice(from, met)
  const coins = Math.round(steps.length * 300 * game.area ** 3 * (1 + 0.05 * guildLevel(total)))
  const epic = steps.reduce((sum, g) => sum + g.epic, 0)
  const rings = RINGS.slice(from, met).reduce((a, b) => a + b, 0)
  return { coins, epic, rings, game: { ...game, rings: game.rings + rings, guild: { week, met }, coins: game.coins + coins, epic: game.epic + epic } }
}
/** Una tarea de la semana que el gremio ya completó: cada uno la cobra una vez, si ayudó. */
export function payTask(game: Game, id: Task, now: number): Game | null {
  const { deeds } = game
  return deeds?.week === weekOf(now) && !deeds.paid.includes(id) ? { ...game, rings: game.rings + TASK.rings, deeds: { ...deeds, paid: [...deeds.paid, id] } } : null
}
/** Puede ir a un dragón 1 a 9, solo o en grupo: con la llave y sin esperas. */
export const partyReady = (game: Game, now: number) => !!dungeonOf(game.area - 1) && !isSolo(game.area - 1) && hasKey(game, now) && !game.fight && !game.summit && !game.rematch && waitOf(game, 'calabozo', now) === 0
export const abyssReady = (game: Game, now: number) => depthOf(game.here) > 0 && !game.fight && !game.summit && !game.rematch && !game.board && waitOf(game, 'calabozo', now) === 0
/** Puede ir al Dragón de Caramelo: en Navidad y con su llave. No gasta la espera de los otros dragones. */
export const candyReady = (game: Game, now: number) => !!xmasOf(game, now)?.key && !game.fight && !game.summit && !game.rematch && !game.board
const candyCoins = (area: number) => 1000 * area ** 3
/** Al ganar: lo mismo que trae un regalo dorado, más lo del dragón. Así nunca conviene abrir el dorado en vez de pelear. */
function cashCandy(game: Game, past: PastParty, now: number, random: () => number): { game: Game; coins: number } | null {
  if (past.id <= game.party) return null
  const x = xmasOf(game, now)
  if (past.won && x && !x.key) return { coins: 0, game: { ...game, party: past.id } }
  const coins = past.won ? candyCoins(game.area) / (past.solo ? 2 : 1) : 0
  const after = { ...game, party: past.id, life: past.won ? Math.max(1, past.life) : 1, coins: game.coins + coins }
  if (!past.won) return { coins, game: after }
  const gold = x && openXmas({ ...after, xmas: { ...beatCandy(x, past.solo), gifts: [0, 0, 0, 1] } }, 3, 1, now, random)
  if (!x || !gold) return { coins, game: tally(after, 'caramelo') }
  const won = beatCandy(x, past.solo)
  const { part } = CANDY_PRIZE[past.solo ? 'solo' : 'group']
  // el servidor da un solo número por pelea: de ahí salen las suertes, cada una por su lado
  const luck = random()
  const key = (luck * 31) % 1 < CANDY_PRIZE.key
  const lucky = (luck * 131) % 1 < part
  // la segunda pieza, con la chance de un dorado abierto
  const opened = (luck * 577) % 1 < BELT_ODDS[3] ? givePart(gold.game, 'cinturon', 1) : gold.game
  const piece = givePart(opened, 'cinturon', 0)
  // a quien ya tiene la pieza le adelanta las esperas
  const sooner = lucky && piece === opened
  const paid = sooner ? hurried(opened) : lucky ? piece : opened
  const xmas = { ...gold.game.xmas!, gifts: won.gifts, key, candy: { id: past.id, copos: gold.game.xmas!.copos - x.copos, gifts: won.gifts[2]! - x.gifts[2]!, key, sooner } }
  return { coins: coins + gold.coins, game: tally({ ...paid, xmas }, 'caramelo') }
}
export type PastParty = { id: number; dungeon: number; won: boolean; life: number; text: string; solo?: boolean }
/** Cobra una pelea en grupo que terminó, una sola vez aunque la vean varias sesiones. */
export function cashParty(game: Game, past: PastParty, now: number, random: () => number = Math.random): { game: Game; coins: number } | null {
  if (past.dungeon === CANDY) return cashCandy(game, past, now, random)
  const dungeon = dungeonOf(past.dungeon)
  if (past.id <= game.party || !dungeon) return null
  if (past.won && !isAbyssal(past.dungeon) && !keyHeld(game, now)) return { coins: 0, game: { ...game, party: past.id } }
  const coins = past.won ? between(dungeon.coins, random) : 0
  const after = { ...rest(game, 'calabozo', now), party: past.id, key: isAbyssal(past.dungeon) ? game.key : keyLeft(game, now), coins: game.coins + coins, life: past.won ? Math.max(1, past.life) : 1 }
  return { coins, game: past.won ? seek(passed(after, past.dungeon), past.dungeon < 9 ? [['maestra', 0, 0.25]] : [], random) : after }
}
export function buyKey(game: Game): Game | null {
  const paid = !game.key && !game.fight ? spend(game, keyOf(game)) : null
  return paid && { ...paid, key: true }
}
export function buySeed(game: Game): Game | null {
  const paid = game.area >= 4 ? spend(game, SEED) : null
  return paid && { ...paid, items: add(paid.items, { semilla: 1 }) }
}
export function buyBox(game: Game, box: BoxId, now: number): Game | null {
  const paid = !BOX_LOOT[box].price || waitOf(game, 'caja', now) > 0 || game.level < BOX_LOOT[box].level ? null : spend(game, BOX_LOOT[box].price)
  return paid && rest({ ...paid, items: add(paid.items, { [box]: 1 }) }, 'caja', now)
}
/** Llena la vida y le suma un refuerzo, que se va perdiendo con los golpes. No se acumulan. */
export function buyBoost(game: Game, i: number): Game | null {
  const [, life, price] = BOOSTS[i]!
  const paid = game.fight || game.life >= maxLife(game) + life ? null : spend(game, price)
  return paid && { ...paid, life: maxLife(game) + life }
}
export function open(game: Game, box: BoxId, random: () => number = Math.random): { game: Game; items: Items } | null {
  if (!game.items[box]) return null
  const { units, loot } = BOX_LOOT[box]
  // madera y peces salen siempre; el resto, si ya llegó al área
  const lists = loot.map(list => list.filter(item => areaOf(item) <= game.area || PARTS[item]?.of === 'epico' || item === 'epico'))
  let items: Items = {}
  for (let n = between(units, random); n > 0; n--) {
    const list = lists[roll([[0, 0.66], [1, 0.27], [2, 0.07]] as const, random)]!
    items = add(items, { [pick(list.length ? list : lists[0]!, random)]: 1 })
  }
  return { items, game: tally({ ...game, items: add(add(game.items, { [box]: -1 }), items) }, 'abrir') }
}
export const saleOf = (game: Game, item: Item, n: number) => Math.round(n * priceOf(item) * (1 + perkOf(game, 'mercader') + boostOf(game, 'sell', game.last)))
export function sell(game: Game, item: Item, n: number): Game | null {
  const amount = Math.min(n, game.items[item] ?? 0)
  return amount > 0 ? { ...game, coins: game.coins + saleOf(game, item, amount), items: add(game.items, { [item]: -amount }) } : null
}
/** Las escamas que además recibe un mercader pasado el nivel 100 por lo de los monstruos. */
export const scalesOf = (game: Game, item: Item, n: number, random: () => number) =>
  DROPS.includes(item) && pastTop(game, 'mercader') ? Math.floor((pastValue(game, 'mercader') * Math.min(n, game.items[item] ?? 0) * priceOf(item)) / priceOf('escama') + random()) : 0

// --- tienda épica ---
export const EPIC_SHOP = [
  { id: 'galleta', label: 'Galleta del tiempo', icon: 'galleta', price: 2, about: 'Adelanta 15 minutos todas las esperas, una cada 2 horas' },
  { id: 'frasco', label: 'Frasco', icon: 'frasco', price: 3, about: 'Para preparar una poción en Alquimia' },
  { id: 'pociones', label: '25 pociones', icon: 'pocion', price: 3, about: 'Llenan la vida' },
  { id: 'caja3', label: 'Caja épica', icon: 'caja3', price: 8, about: 'Sin límite de nivel ni espera' },
  { id: 'mega', label: 'Mega refuerzo', icon: 'corazon', price: 15, about: 'Pelear da 25% más monedas y experiencia por 7 días' },
  { id: 'caja4', label: 'Caja extrema', icon: 'caja4', price: 20, about: 'Sin límite de nivel ni espera' },
] as const
/** Un evento a elección, para los amigos: lo que sale en monedas épicas. */
export const PROVOKE = { arbol: 6, megalodon: 6, lluvia: 12, caja: 14 } as const
export type Provoked = keyof typeof PROVOKE
export const isProvoked = (kind: unknown): kind is Provoked => typeof kind === 'string' && Object.hasOwn(PROVOKE, kind)
/** La fiesta de playa se paga con lo del verano; ver beach.ts. */
export const isBeachParty = (kind: unknown): kind is 'playa' => kind === 'playa'
export const provoke = (game: Game, kind: Provoked): Game | null => (game.epic >= PROVOKE[kind] ? { ...game, epic: game.epic - PROVOKE[kind] } : null)

// --- mejoras para todos los que juegan: las paga uno, y el servidor las anota ---
export const WORLD = {
  monedas: { label: 'Más monedas', icon: 'moneda', about: '25% más monedas al pelear' },
  experiencia: { label: 'Más experiencia', icon: 'estrella', about: '25% más experiencia al pelear' },
  hallazgos: { label: 'Más hallazgos', icon: 'caja2', about: '25% más objetos y cajas al pelear' },
} as const
export type Boon = keyof typeof WORLD
export const isBoon = (kind: unknown): kind is Boon => typeof kind === 'string' && Object.hasOwn(WORLD, kind)
export const BOON = { price: 10, ms: 2 * HOUR, most: 12 * HOUR } as const
const worldTimes = (game: Game, kind: Boon, now: number) => ((game.world[kind] ?? 0) > now ? 1.25 : 1)
export const payBoon = (game: Game): Game | null => (game.epic >= BOON.price ? { ...game, epic: game.epic - BOON.price } : null)

// --- rarezas, fondos y fiestas ---
/** Lo que elige frente a una rareza. Nunca lo deja sin vida. */
export function resolveOdd(game: Game, i: number, now: number, random: () => number) {
  const choice: Choice | undefined = game.odd && game.odd.until > now && !game.fight ? ODDITIES[game.odd.kind].choices[i] : undefined
  if (!choice) return null
  const won = random() < choice.chance
  const { text, coins = 0, xp = 0, epic = 0, life = 0, levels = 0, heart = 0, career, enchant: magic, some, ...rest } = won ? choice.good : choice.bad
  const items: Items = Object.fromEntries((Object.entries(rest.items ?? {}) as [Item, number][]).map(([item, n]) => [item, n * (rest.perTravel ? Math.max(1, game.travels) : 1)]))
  if (some) items[some[0]] = between([some[1], some[2]], random)
  const size = game.area ** 2
  const level = Math.max(1, game.level + levels)
  const meals = { ...game.meals, life: Math.max(0, game.meals.life + heart) }
  const hearts = meals.life - game.meals.life
  const top = maxLife({ ...game, level, meals })
  // con lo que ya tenía de más no se mete; con menos nivel o menos vida, no puede quedar por encima
  const left = Math.max(1, Math.min(game.life + Math.round(life * maxLife(game)), levels < 0 || hearts < 0 ? Math.max(top, game.life - maxLife(game) + top) : Infinity))
  const lost = Math.max(0, game.life - left)
  // la pieza menos encantada de las que tiene puestas; nunca le baja el encantamiento
  const slot = magic ? (['espada', 'armadura'] as const).filter(s => pieceOf(game, s)).sort((a, b) => game.enchant[a] - game.enchant[b])[0] : undefined
  const enchanted = slot && game.enchant[slot] < magic! ? slot : undefined
  const next: Game = {
    ...tally(game, 'raro'), odd: null, coins: game.coins + coins * size, epic: game.epic + epic, items: add(game.items, items), life: left, level, meals,
    ...(level < game.level ? { xp: 0 } : {}), ...(enchanted ? { enchant: { ...game.enchant, [enchanted]: magic! } } : {}),
  }
  const taught = career ? practice(next, career[0], career[1]).game : next
  return { game: xp ? learn(taught, xp * size) : taught, won, text, coins: coins * size, xp: xp * size, epic, items, lost, levels: level - game.level, hearts, ...(career ? { career: [career[0], career[1]] as [Career, number] } : {}), ...(enchanted ? { slot: enchanted, magic: ENCHANTS[magic! - 1]![0] } : {}) }
}
export function buyBack(game: Game, id: unknown): Game | null {
  if (!isBack(id) || game.backs.includes(id) || game.epic < BACKS[id]!.price) return null
  return { ...game, epic: game.epic - BACKS[id]!.price, backs: [...game.backs, id], back: id }
}
export function buyDance(game: Game, id: unknown): Game | null {
  if (!isDance(id) || game.dances.includes(id) || game.epic < DANCES[id]!.price) return null
  return { ...game, epic: game.epic - DANCES[id]!.price, dances: [...game.dances, id], dance: id }
}
/** Una pelota o un juguete para tirarle: se paga una vez y trae todos sus colores. */
export function buyToy(game: Game, id: unknown): Game | null {
  if (!isToy(id) || ownsToy(game, id)) return null
  const { coins = 0, epic = 0 } = TOYS[id]!
  if (game.coins < coins || game.epic < epic) return null
  return { ...game, coins: game.coins - coins, epic: game.epic - epic, toys: [...game.toys, id], toy: id }
}
/** Suma o gasta cocos; lo que se junta cuenta para la misión de la tortuga. */
export function addCocos(game: Game, n: number, now: number): Game {
  const party = partyNow(now)
  if (!party || !isSummer(party) || !n) return game
  const feast = feastOf(game, party)
  const s = summerIn(game, party.year)
  return { ...game, feast: { ...feast, n: Math.max(0, feast.n + n) }, summer: { ...s, made: { ...s.made, cocos: s.made.cocos + Math.max(0, n) } } }
}
/** Suma o gasta las fichas de una de las tres fiestas completas; lo que se junta cuenta para su misión. */
export function addFair(game: Game, n: number, now: number): Game {
  const party = partyNow(now)
  if (!party || !isFair(party.id) || !n) return game
  const feast = feastOf(game, party)
  const f = fairIn(game, party.id, party.year)
  return { ...game, feast: { ...feast, n: Math.max(0, feast.n + n) }, fair: { ...f, made: { ...f.made, fichas: (f.made.fichas ?? 0) + Math.max(0, n) } } }
}
/** Las fichas que trae una jugada mientras dura una fiesta. */
export function partying(game: Game, act: string, now: number, random: () => number): { game: Game; tokens: number } | null {
  const party = Object.hasOwn(FINDS, act) ? partyNow(now) : null
  const [chance, n] = party ? FINDS[act]! : [0, 0]
  if (!party || random() >= chance) return null
  const feast = feastOf(game, party)
  // el artefacto de cada fiesta trae el doble de sus fichas
  const relic = feastRelic(party.id)
  const tokens = Math.floor((relic && hasRelic(game, relic) ? 2 * n : n) * (1 + (isSummer(party) ? boostOf(game, 'sun', now) + random() : 0)))
  if (isSummer(party)) return { tokens, game: addCocos(game, tokens, now) }
  if (isFair(party.id)) return { tokens, game: addFair(game, tokens, now) }
  return { tokens, game: { ...game, feast: { ...feast, n: feast.n + tokens } } }
}
export const feastPrice = (game: Game, price: number, now: number) => (isSummer(partyNow(now)) && game.summer?.teams[weekOf(now)] === 'rosa' ? Math.ceil(0.7 * price) : price)
export function buyFeast(game: Game, id: unknown, now: number): Game | null {
  const party = partyNow(now)
  const it = FEAST_SHOP.find(x => x.id === id)
  if (!party || !it) return null
  const feast = feastOf(game, party)
  // la tortuga y las de las tres fiestas completas se ganan con su misión; el equipo rosa paga menos
  if ((isSummer(party) || isFair(party.id)) && it.pet) return null
  const price = feastPrice(game, it.price, now)
  if (feast.n < price || (feast.got[it.id] ?? 0) >= it.most || (it.badge && game.parties.includes(party.id))) return null
  return {
    ...(it.pet ? gainPet(game, party.pet) : game), epic: game.epic + (it.epic ?? 0), items: add(game.items, it.items ?? {}), ...(it.badge ? { parties: [...game.parties, party.id], badge: party.id } : {}),
    feast: { ...feast, n: feast.n - price, got: { ...feast.got, [it.id]: (feast.got[it.id] ?? 0) + 1 } },
  }
}
/** El premio de un código, una vez cada uno. */
export type CodePrize = { coins?: number; epic?: number; items?: Items }
export const cashCode = (game: Game, id: number, prize: CodePrize): Game | null =>
  game.codes.includes(id) ? null : { ...game, codes: [...game.codes, id], coins: game.coins + count(prize.coins), epic: game.epic + count(prize.epic), items: add(game.items, counts(prize.items) as Items) }
/** Lo que adelanta una galleta del tiempo. Los premios del día y de la semana llevan su propia cuenta. */
const hurried = (game: Game): Game => ({ ...game, next: Object.fromEntries(Object.entries(game.next).map(([what, at]) => [what, what === 'diario' || what === 'semanal' ? at : at - (hasArtifact(game, 'engranaje') ? 25 : 15) * MIN])) })
export function buyEpic(game: Game, id: unknown, now: number): Game | null {
  const it = EPIC_SHOP.find(x => x.id === id)
  if (!it || game.epic < it.price) return null
  const paid = { ...game, epic: game.epic - it.price }
  if (it.id === 'galleta') {
    if (waitOf(game, 'galleta', now) > 0) return null
    return rest(hurried(paid), 'galleta', now)
  }
  if (it.id === 'mega') return { ...paid, mega: Math.max(game.mega, now) + 7 * 24 * HOUR }
  if (it.id === 'frasco') return { ...paid, flasks: game.flasks + 1 }
  if (it.id === 'pociones') return { ...paid, potions: game.potions + 25 }
  return { ...paid, items: add(game.items, { [it.id]: 1 }) }
}

// --- misiones ---
/** `id`: el monstruo, el material o el trabajo que pide; vacío si da igual. */
export type Quest = { what: keyof typeof QUESTS; id: string; n: number; have: number }
/** Las de Epic RPG, con entrenar, trabajar y cultivar en lugar de la arena, las apuestas y el gremio. `gift`: lo que suma cada una. */
export const QUESTS = {
  cazar: { area: 1, gift: (_: number): Items => ({ caja0: 1 }) },
  aventura: { area: 1, gift: (area: number): Items => ({ tronco: 10 * area }) },
  juntar: { area: 1, gift: (area: number): Items => ({ pez: 10 * area }) },
  trabajar: { area: 1, gift: (area: number): Items => ({ epico: area }) },
  cambiar: { area: 1, gift: (area: number): Items => ({ dorado: area }) },
  entrenar: { area: 2, gift: (area: number): Items => ({ caja0: 1, tronco: 5 * area }) },
  cultivar: { area: 4, gift: (_: number): Items => ({ semilla: 2 }) },
  ganarApuesta: { area: 1, gift: (_: number): Items => ({ caja3: 1 }) },
  cocinar: { area: 5, gift: (area: number): Items => ({ banana: area }) },
  asalto: { area: 2, gift: (_: number): Items => ({ caja2: 1 }) },
  convocar: { area: 1, gift: (area: number): Items => ({ epico: 3 * area }) },
} as const
function asQuest(q: any): Quest | null {
  return q && Object.hasOwn(QUESTS, q.what) && typeof q.id === 'string' && count(q.n) ? { what: q.what, id: q.id, n: count(q.n), have: Math.min(count(q.n), count(q.have)) } : null
}
export const questDone = (game: Game) => !!game.quest && game.quest.have >= game.quest.n
export const questPay = (game: Game) => ({ xp: Math.round(needOf(game.level) * 0.14), coins: 75 * game.area ** 3 + 75, items: game.quest ? QUESTS[game.quest.what].gift(game.area) : {} })
/** Las que además piden algo: gremio o amigos con quienes pelear. */
const questFits = (game: Game, what: Quest['what'], now: number) =>
  what === 'asalto' ? (game.done.asalto ?? 0) + (game.done.refuerzo ?? 0) > 0
    : what === 'convocar' ? game.event > 0 && (waitOf(game, 'minijefe', now) <= 0 || waitOf(game, 'arena', now) <= 0)
      : true
/** Pide una misión de lo que ya se puede hacer. */
export function takeQuest(game: Game, now: number, random: () => number = Math.random): Game | null {
  if (game.quest || waitOf(game, 'mision', now) > 0) return null
  const what = pick((Object.keys(QUESTS) as Quest['what'][]).filter(q => QUESTS[q].area <= game.area && questFits(game, q, now)), random)
  const zone = AREAS[game.area - 1]!
  const [id, n]: readonly [string, number] = what === 'cazar' ? [pick(zone.hunt, random).id, 3]
    : what === 'aventura' ? [pick(zone.adventure, random).id, 1]
      : what === 'juntar' ? (pick([['epico', 3], ['dorado', 2]] as const, random))
        : what === 'trabajar' ? [pick(JOB_NAMES.filter(job => tierOf(job, game.area) >= 0), random), 4]
          : ['', what === 'entrenar' || what === 'cultivar' || what === 'ganarApuesta' ? 2 : 1]
  return { ...game, quest: { what, id, n, have: 0 } }
}
/** Dejarla cuesta una hora de espera. */
export const dropQuest = (game: Game, now: number): Game | null => (game.quest && !questDone(game) ? { ...game, quest: null, next: { ...game.next, mision: now + HOUR } } : null)
export function cashQuest(game: Game, now: number): ({ game: Game } & ReturnType<typeof questPay>) | null {
  if (!questDone(game)) return null
  const pay = questPay(game)
  return { ...pay, game: rest(tally(learn({ ...game, quest: null, coins: game.coins + pay.coins, items: add(game.items, pay.items) }, pay.xp), 'mision'), 'mision', now) }
}
/** Suma a la misión lo que se acaba de hacer. */
export function advance(game: Game, what: string, id: string, n = 1): Game {
  const q = game.quest
  return q && q.what === what && (!q.id || q.id === id) && q.have < q.n ? { ...game, quest: { ...q, have: Math.min(q.n, q.have + n) } } : game
}

// --- premios ---
/** La racha suma 10% por día hasta el séptimo, que además trae una caja. */
export const dailyOf = (area: number, streak = 1) => ({ coins: Math.round(175 * area ** 3 * (1 + 0.1 * ((Math.max(1, streak) - 1) % 7))), potions: 2 * area, box: streak > 0 && streak % 7 === 0 ? WEEKLY_BOX[area - 1]! : null })
/** La racha aguanta un fin de semana: se corta a los cuatro días del último premio. */
export const nextStreak = (game: Game, now: number) => (game.next.diario && now - (game.next.diario - WAITS.diario) < 96 * HOUR ? game.streak + 1 : 1)
export const weeklyOf = (area: number) => ({ coins: 750 * area ** 3, box: WEEKLY_BOX[area - 1]! })
export function daily(game: Game, now: number): Game | null {
  if (waitOf(game, 'diario', now) > 0) return null
  const streak = nextStreak(game, now)
  const { coins, potions, box } = dailyOf(game.area, streak)
  const { galaxy } = game
  return rest({ ...tally(game, 'diario'), streak, galaxy: galaxy && { ...galaxy, points: Math.min(pointsTop(galaxy), galaxy.points + GALAXY.daily + Math.floor(galaxy.level / 10)) }, coins: game.coins + coins, flasks: game.flasks + ALCHEMY.daily, potions: game.potions + potions, items: box ? add(game.items, { [box]: 1 }) : game.items, epic: game.epic + (box ? 1 : 0), wishes: game.wishes + (wishing(now) ? WISH.daily : 0) }, 'diario', now)
}
export function weekly(game: Game, now: number): Game | null {
  if (waitOf(game, 'semanal', now) > 0) return null
  const { coins, box } = weeklyOf(game.area)
  return rest({ ...game, coins: game.coins + coins, epic: game.epic + 2, flasks: game.flasks + ALCHEMY.weekly, items: add(game.items, { [box]: 1 }) }, 'semanal', now)
}

// --- volver y pedir deseos ---
const awarded = (game: Game, { items = {}, epic = 0, potions = 0 }: Award): Game => ({ ...game, items: add(game.items, items), epic: game.epic + epic, potions: game.potions + potions })
/** Anota la jugada; tras mucho sin jugar, abre la semana de bienvenida. */
export const arrive = (game: Game, now: number): Game => ({
  ...game, last: now,
  // un área del vacío que se cerró lo devuelve a la 15; y la pelea de la cima tiene su tiempo
  here: depthOf(game.here) && !isUnsealed(game, depthOf(game.here), now) ? AREAS.length : game.here,
  ...(game.summit && game.summit.until <= now ? { summit: null, life: 1 } : {}),
  ...(game.rematch && game.rematch.until <= now ? { rematch: null, ...(game.rematch.trial ? {} : { life: 1 }) } : {}),
  ...(game.board && game.board.until <= now ? { board: null, ...(game.board.trial ? {} : { life: 1 }) } : {}),
  deeds: game.deeds?.week === weekOf(now) ? game.deeds : startDeeds(game.done, now),
  swag: game.swag?.month === monthOf(now) || (!game.swag && !game.cool) ? game.swag : { month: monthOf(now), n: (game.swag?.n ?? 0) + game.cool },
  comeback: game.last && now - game.last > COMEBACK.after ? newComeback(now) : game.comeback && game.comeback.until > now ? game.comeback : null,
})
/** El regalo de hoy para quien volvió, o null si ya lo abrió. */
export const comebackGift = (game: Game, now: number) => (game.comeback && game.comeback.until > now && game.comeback.day < dayOf(now) ? COMEBACK_GIFTS[game.comeback.got] ?? null : null)
export function welcome(game: Game, now: number): { game: Game; text: string } | null {
  const it = comebackGift(game, now)
  return it && { text: it.label, game: { ...awarded(game, it.gift), comeback: { ...game.comeback!, day: dayOf(now), got: game.comeback!.got + 1 } } }
}
/** Lo que vale una monedita cambiada por monedas. */
export const smolWorth = (area: number) => 100 * area ** 2
export function buySmol(game: Game, id: unknown, now: number, random: () => number): { game: Game; text: string } | null {
  const it = BACK_SHOP.find(x => x.id === id)
  const { comeback } = game
  if (!it || !comeback || !isReturning(game, now) || comeback.coins < it.price || (comeback.bought[it.id] ?? 0) >= it.most) return null
  const paid: Game = { ...game, comeback: { ...comeback, coins: comeback.coins - it.price, bought: { ...comeback.bought, [it.id]: (comeback.bought[it.id] ?? 0) + 1 } } }
  if (it.id === 'monedas') return { text: `${num(smolWorth(game.area))} monedas`, game: { ...paid, coins: game.coins + smolWorth(game.area) } }
  if (it.id === 'caja3') return { text: '1 caja épica', game: addItems(paid, { caja3: 1 }) }
  if (it.id === 'pociones') return { text: '10 pociones', game: { ...paid, potions: game.potions + 10 } }
  if (it.id === 'calabozo') return waitOf(game, 'calabozo', now) > 0 ? { text: 'puede pelear con el dragón', game: { ...paid, next: { ...game.next, calabozo: 0 } } } : null
  return pick([
    { text: '25 monedas épicas', game: { ...paid, epic: game.epic + 25 } }, { text: '30 bayas épicas', game: { ...paid, berries: game.berries + 30 } },
    { text: '5 deseos', game: { ...paid, wishes: game.wishes + 5 } }, { text: '3 frascos', game: { ...paid, flasks: game.flasks + 3 } },
  ], random)
}
export function cashBack(game: Game, now: number): Game | null {
  const { comeback } = game
  if (!comeback || comeback.paid || !isReturning(game, now) || !backDone(comeback)) return null
  const { items, epic, rings, coins } = BACK_QUEST.prize
  return { ...awarded(game, { items, epic }), rings: game.rings + rings, comeback: { ...comeback, paid: true, coins: comeback.coins + coins } }
}
export function makeWish(game: Game, id: unknown, now: number, random: () => number): { game: Game; won: boolean; text: string } | null {
  const it = WISHES.find(w => w.id === id)
  if (!it || !game.wishes) return null
  const won = random() < it.chance
  const paid = tally({ ...game, wishes: game.wishes - 1 }, won ? 'deseo' : 'deseoPerdido')
  const { mega, berries = 0, rings = 0, ...prize } = it.prize
  const after = won ? { ...awarded(paid, prize), berries: paid.berries + berries, rings: paid.rings + rings, ...(mega ? { mega: Math.max(now, paid.mega) + 7 * 24 * HOUR } : {}) } : { ...paid, potions: paid.potions + WISH.potions }
  return { game: after, won, text: it.label }
}

// --- Navidad ---
/** Lo navideño que se encontró en una jugada que salió bien. */
export function festive(game: Game, act: string, now: number, random: () => number): { game: Game; found: Found } | null {
  const x = xmasOf(game, now)
  const out = x && findXmas(x, act, random)
  return out && { game: { ...game, xmas: out.xmas }, found: out.found }
}
export function openXmas(game: Game, tier: number, n: number, now: number, random: () => number): { game: Game; adornos: number; copos: number; coins: number; items: Items } | null {
  let x = xmasOf(game, now)
  if (!x) return null
  const got = { adornos: 0, copos: 0, coins: 0, items: {} as Items }
  let left = Math.min(n, 50, x.gifts[tier] ?? 0)
  if (!left) return null
  while (left-- > 0) {
    const one: ReturnType<typeof unwrap> = unwrap(x, tier, random)
    if (!one) break
    const twice = hasRelic(game, 'cinturon') ? 1 : 0
    x = { ...one.xmas, adornos: one.xmas.adornos + twice * one.adornos, copos: one.xmas.copos + twice * one.copos }
    got.adornos += (1 + twice) * one.adornos
    got.copos += (1 + twice) * one.copos
    got.coins += Math.round(one.size * 40 * game.area ** 2 * (0.75 + 0.5 * random()))
    if (tier === 0 ? random() < 0.3 : tier < 3) got.items = add(got.items, { [tier === 0 ? pick(['tronco', 'pez', 'epico'] as const, random) : BOXES[tier - 1]!]: 1 })
    else if (tier === 3) got.items = add(got.items, { caja3: 1 })
  }
  return { ...got, game: { ...game, xmas: x, coins: game.coins + got.coins, items: add(game.items, got.items) } }
}
/** Cuenta la jugada para las tareas del día y de la semana. */
export function chored(game: Game, act: string, now: number): Game {
  const x = xmasOf(game, now)
  const xmas = x && countChore(x, act, now)
  return xmas && xmas !== x ? { ...game, xmas } : game
}
export function claimChores(game: Game, now: number): { game: Game; copos: number; gifts: number[] } | null {
  const x = xmasOf(game, now)
  const out = x && cashChores(x, now)
  return out && { copos: out.copos, gifts: out.gifts, game: { ...game, xmas: out.xmas } }
}
/** Un golpe a Santevil; la vida que le queda la lleva el servidor. */
export function hitBoss(game: Game, now: number, random: () => number): { game: Game; damage: number } | null {
  if (!xmasOf(game, now) || game.fight || waitOf(game, 'santevil', now) > 0) return null
  return { damage: bossHit(random), game: chored(rest(tally(game, 'santevil'), 'santevil', now), 'santevil', now) }
}
export type PastBoss = { id: number; share: number }
/** Cobra un Santevil vencido, una sola vez. */
export function cashBoss(game: Game, past: PastBoss, now: number): { game: Game; copos: number; coins: number } | null {
  const x = xmasOf(game, now)
  if (!x || past.id <= x.boss) return null
  const { xmas, copos } = beatBoss(x, past.id, past.share)
  const coins = BOSS.coins * game.area ** 3
  return { copos, coins, game: tally({ ...game, xmas, coins: game.coins + coins }, 'santevilVencido') }
}
export function joinXmas(game: Game, tier: number, now: number): Game | null {
  const x = xmasOf(game, now)
  const xmas = x && joinPresents(x, tier)
  return xmas && { ...game, xmas }
}
export function calendar(game: Game, now: number) {
  const x = xmasOf(game, now)
  const out = x && openDay(x, now)
  return out && { game: { ...game, xmas: out.xmas }, copos: out.copos, gift: out.gift }
}
export function dressTree(game: Game, now: number) {
  const x = xmasOf(game, now)
  const out = x && dress(x, game.items.tronco ?? 0)
  return out && { adornos: out.adornos, troncos: out.troncos, game: { ...game, xmas: out.xmas, items: add(game.items, { tronco: -out.troncos }) } }
}
export const treePrize = (area: number) => ({ coins: 1500 * area ** 3, box: WEEKLY_BOX[area - 1]! })
/** El árbol completo: monedas, dos cajas y el gorro, una vez por Navidad. */
export function cashTree(game: Game, now: number): { game: Game; coins: number; items: Items } | null {
  const x = xmasOf(game, now)
  if (!x || x.prize || treeOf(x) < 100) return null
  const { coins, box } = treePrize(game.area)
  const paid = tally({ ...game, xmas: { ...x, prize: true }, coins: game.coins + coins, items: add(game.items, { [box]: 2 }) }, 'arbol')
  return { coins, items: { [box]: 2 }, game: snowPet(paid, now) ?? paid }
}
export function buyXmas(game: Game, id: unknown, now: number): Game | null {
  const x = xmasOf(game, now)
  if (id === CANDY_KEY.id) return x && !x.key && x.gifts[CANDY_KEY.tier] ? { ...game, xmas: { ...x, key: true, gifts: x.gifts.map((n, i) => (i === CANDY_KEY.tier ? n - 1 : n)) } } : null
  const it = XMAS_SHOP.find(s => s.id === id)
  if (!x || !it || x.copos < it.copos || (id === 'reno' && game.done.reno) || (id === 'muneco' && x.pets.includes('muneco'))) return null
  const paid = { ...game, xmas: { ...x, copos: x.copos - it.copos } }
  if (id === 'adornos') return { ...paid, xmas: { ...paid.xmas, adornos: x.adornos + 5 } }
  if (id === 'raro') return { ...paid, xmas: { ...paid.xmas, gifts: x.gifts.map((n, i) => (i === 1 ? n + 1 : n)) } }
  if (id === 'muneco') return gainPet({ ...paid, xmas: { ...paid.xmas, pets: [...x.pets, 'muneco'] } }, 'muneco')
  if (id === 'pocion') return { ...paid, potions: game.potions + 1 }
  return id === 'reno' ? tally(paid, 'reno') : { ...paid, items: add(game.items, { caja2: 1 }) }
}

// --- textos ---
export const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.')
export const listItems = (items: Items) => ITEMS.filter(i => items[i]).reverse().map(i => countOf(i, items[i]!, num(items[i]!))).join(', ')
