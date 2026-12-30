/**
 * El evento de Navidad, del 1 de diciembre al 5 de enero, como en Epic RPG pero a la escala de unos
 * pocos amigos: regalos que se juntan jugando, copos para gastar, el calendario, la estrella y el árbol.
 * Corre también en el servidor. No importa nada de game.ts, que lo usa a él.
 */
import { weekOf } from './guild.ts'
/** Lo hecho hoy y esta semana, y las tareas ya cobradas. */
export type Chores = { day: number; week: number; d: Record<string, number>; w: Record<string, number>; paid: string[] }
export type Xmas = {
  season: number; copos: number; gifts: number[]; adornos: number; opened: number; joined: number; babas: number
  days: number; day: number; tree: { adornos: number; troncos: number }; prize: boolean; key: boolean
  /** El último Santevil cobrado. */
  boss: number; chores: Chores
  /** Lo que dejó el último Dragón de Caramelo vencido, para contarlo. */
  candy: { id: number; copos: number; gifts: number; key: boolean; sooner: boolean } | null
  /** Las mascotas que ya dejó esta Navidad. */
  pets: string[]
}
const HOUR = 3_600_000
const DAY = 24 * HOUR
/** El día en Argentina, igual para el servidor y para todos. */
const local = (now: number) => new Date(now - 3 * HOUR)
const dayOf = (now: number) => Math.floor((now - 3 * HOUR) / DAY)
/** El año en que empezó la Navidad que está en curso, o 0. */
export function seasonOf(now: number): number {
  const d = local(now)
  return d.getUTCMonth() === 11 ? d.getUTCFullYear() : d.getUTCMonth() === 0 && d.getUTCDate() <= 5 ? d.getUTCFullYear() - 1 : 0
}
/** Cuántos días le quedan, contando el de hoy. */
export const daysLeft = (now: number) => dayOf(Date.UTC(seasonOf(now) + 1, 0, 6, 3)) - dayOf(now)
export const PRESENTS = ['Regalo', 'Regalo raro', 'Regalo épico', 'Regalo dorado'] as const
/** Cinco iguales y unos copos arman uno mejor. */
export const JOIN = { n: 5, copos: [2, 5, 10] } as const
export const TREE = { adornos: 100, troncos: 40 } as const
export const TASKS = [
  { what: 'opened', n: 30, text: 'Abrir 30 regalos' },
  { what: 'joined', n: 3, text: 'Armar 3 regalos mejores' },
  { what: 'babas', n: 3, text: 'Encontrar 3 babas navideñas al cazar' },
  { what: 'days', n: 3, text: 'Abrir 3 días del calendario' },
  { what: 'arbol', n: 60, text: 'Llegar al 60% del árbol' },
] as const
/** La llave de caramelo cuesta un regalo dorado, como en Epic RPG: así pelear no se paga solo. */
export const CANDY_KEY = { id: 'llaveDorada', tier: 3 } as const
export const XMAS_SHOP = [
  { id: 'adornos', label: '5 adornos', copos: 30 }, { id: 'pocion', label: 'Poción', copos: 10 },
  { id: 'raro', label: 'Regalo raro', copos: 60 }, { id: 'caja2', label: 'Caja muy rara', copos: 150 }, { id: 'reno', label: 'Cuernos de reno', copos: 500 },
  { id: 'muneco', label: 'Bola de nieve épica', copos: 400 },
] as const

const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const counts = (raw: any) => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {}).filter(([, n]) => count(n)).map(([id, n]) => [id, count(n)])) as Record<string, number>
const asChores = (raw: any): Chores => ({ day: count(raw?.day), week: count(raw?.week), d: counts(raw?.d), w: counts(raw?.w), paid: (Array.isArray(raw?.paid) ? raw.paid : []).filter((id: unknown) => typeof id === 'string' && Object.hasOwn(CHORES, id)) })
/** Las tareas de Navidad: `span` dice si se renuevan cada día o cada semana. */
export const CHORES: Record<string, { span: 'd' | 'w'; act: string; n: number; text: string; copos: number; gift: number | null }> = {
  cazarHoy: { span: 'd', act: 'cazar', n: 10, text: 'Cazar 10 veces', copos: 8, gift: null },
  trabajarHoy: { span: 'd', act: 'trabajar', n: 6, text: 'Trabajar 6 veces', copos: 8, gift: null },
  entrenarHoy: { span: 'd', act: 'contestar', n: 3, text: 'Entrenar y acertar 3 veces', copos: 8, gift: 0 },
  cazarSemana: { span: 'w', act: 'cazar', n: 60, text: 'Cazar 60 veces', copos: 25, gift: 1 },
  aventuraSemana: { span: 'w', act: 'aventura', n: 10, text: 'Salir 10 veces de aventura', copos: 25, gift: 1 },
  misionSemana: { span: 'w', act: 'cobrarMision', n: 4, text: 'Cumplir 4 misiones', copos: 25, gift: 1 },
  santevilSemana: { span: 'w', act: 'santevil', n: 8, text: 'Pegarle 8 veces a Santevil', copos: 30, gift: 2 },
}
/** Las tareas al día de hoy: lo de ayer o de la semana pasada ya no cuenta. */
export function choresOf(x: Xmas, now: number): Chores {
  const [day, week] = [dayOf(now), weekOf(now)]
  const { chores: c } = x
  const live = { d: c.day === day, w: c.week === week }
  return { day, week, d: live.d ? c.d : {}, w: live.w ? c.w : {}, paid: c.paid.filter(id => live[CHORES[id]!.span]) }
}
export function countChore(x: Xmas, act: string, now: number): Xmas {
  if (!Object.values(CHORES).some(c => c.act === act)) return x
  const c = choresOf(x, now)
  const more = (n: Record<string, number>) => ({ ...n, [act]: (n[act] ?? 0) + 1 })
  return { ...x, chores: { ...c, d: more(c.d), w: more(c.w) } }
}
export const choreAt = (c: Chores, id: string) => Math.min(CHORES[id]!.n, c[CHORES[id]!.span][CHORES[id]!.act] ?? 0)
export const choresReady = (x: Xmas, now: number) => { const c = choresOf(x, now); return Object.keys(CHORES).filter(id => !c.paid.includes(id) && choreAt(c, id) >= CHORES[id]!.n) }
/** Cobra todas las que estén listas. */
export function cashChores(x: Xmas, now: number): { xmas: Xmas; copos: number; gifts: number[] } | null {
  const ready = choresReady(x, now)
  if (!ready.length) return null
  const c = choresOf(x, now)
  const copos = ready.reduce((sum, id) => sum + CHORES[id]!.copos, 0)
  const gifts = ready.map(id => CHORES[id]!.gift).filter(g => g !== null) as number[]
  return { copos, gifts, xmas: { ...x, chores: { ...c, paid: [...c.paid, ...ready] }, copos: x.copos + copos, gifts: gifts.reduce((all, tier) => oneMore(all, tier), x.gifts) } }
}
// --- Santevil, el jefe de todos: una sola vida que bajan entre todos los que juegan ---
export const BOSS = { back: HOUR, coins: 500 } as const
/** Cada uno que cae vuelve con más vida, hasta cierto punto. */
export const bossLife = (n: number) => 500 + 150 * Math.min(12, n)
/** Pega parecido cualquiera, sea del nivel que sea. */
export const bossHit = (random: () => number) => between(60, 140, random)
/** `mine` es lo que sacó uno; `back`, cuánto falta para que vuelva si está vencido. */
export type BossView = { n: number; hp: number; max: number; mine: number; people: number; back: number }
/** Lo que se lleva cada uno de los que le pegaron. `share`: qué parte de la vida le sacó. */
export const beatBoss = (x: Xmas, id: number, share: number): { xmas: Xmas; copos: number } => {
  const copos = 30 + Math.round(40 * Math.min(1, share))
  return { copos, xmas: { ...x, boss: id, copos: x.copos + copos, gifts: oneMore(x.gifts, 2) } }
}
const fresh = (season: number): Xmas => ({ season, copos: 0, gifts: [0, 0, 0, 0], adornos: 0, opened: 0, joined: 0, babas: 0, days: 0, day: 0, tree: { adornos: 0, troncos: 0 }, prize: false, key: false, candy: null, boss: 0, chores: asChores(null), pets: [] })
export function asXmas(raw: any): Xmas | null {
  if (!raw || typeof raw !== 'object' || !count(raw.season)) return null
  return {
    season: count(raw.season), copos: count(raw.copos), gifts: PRESENTS.map((_, i) => count(raw.gifts?.[i])), adornos: count(raw.adornos),
    opened: count(raw.opened), joined: count(raw.joined), babas: count(raw.babas), days: count(raw.days), day: count(raw.day),
    tree: { adornos: Math.min(TREE.adornos, count(raw.tree?.adornos)), troncos: Math.min(TREE.troncos, count(raw.tree?.troncos)) }, prize: raw.prize === true, key: raw.key === true,
    candy: count(raw.candy?.id) ? { id: count(raw.candy.id), copos: count(raw.candy.copos), gifts: count(raw.candy.gifts), key: raw.candy.key === true, sooner: raw.candy.sooner === true } : null,
    boss: count(raw.boss), chores: asChores(raw.chores), pets: (Array.isArray(raw.pets) ? raw.pets : []).filter((id: unknown) => typeof id === 'string').slice(0, 9),
  }
}
/** La Navidad de esta partida, o null fuera de fecha. La de otro año no cuenta. */
export function xmasOf(game: { xmas: Xmas | null }, now: number): Xmas | null {
  const season = seasonOf(now)
  return season ? (game.xmas?.season === season ? game.xmas : fresh(season)) : null
}
/** Lo adornado, sin la estrella: hasta 80. */
const dressed = (x: Xmas) => Math.floor((60 * x.tree.adornos) / TREE.adornos + (20 * x.tree.troncos) / TREE.troncos)
export const taskDone = (x: Xmas, i: number) => Math.min(TASKS[i]!.n, TASKS[i]!.what === 'arbol' ? dressed(x) : x[TASKS[i]!.what as 'opened'])
/** Las puntas de la estrella: una por tarea. */
export const starOf = (x: Xmas) => TASKS.filter((t, i) => taskDone(x, i) >= t.n).length
export const treeOf = (x: Xmas) => dressed(x) + 4 * starOf(x)
export const calendarReady = (x: Xmas, now: number) => x.day !== dayOf(now)

const between = (min: number, max: number, random: () => number) => min + Math.floor(random() * (max - min + 1))
const oneMore = (gifts: number[], tier: number, n = 1) => gifts.map((have, i) => (i === tier ? have + n : have))
export type Found = { copos: number; gift: number | null; baba: boolean }
/** Lo navideño que aparece en cada jugada. */
export function findXmas(x: Xmas, act: string, random: () => number): { xmas: Xmas; found: Found } | null {
  const luck = ({ cazar: [0.3, 1, 2], aventura: [1, 5, 8], trabajar: [0.25, 1, 3], cultivar: [0.25, 1, 3], respuesta: [0, 1, 1] } as Record<string, readonly [number, number, number]>)[act]
  if (!luck) return null
  const copos = between(luck[1], luck[2], random)
  const baba = act === 'cazar' && random() < 0.06
  const at = random()
  const gift = baba ? 1 : random() < luck[0] ? (at < 0.01 ? 3 : at < 0.06 ? 2 : at < (act === 'aventura' ? 0.4 : 0.22) ? 1 : 0) : null
  return { found: { copos, gift, baba }, xmas: { ...x, copos: x.copos + copos, babas: x.babas + (baba ? 1 : 0), gifts: gift === null ? x.gifts : oneMore(x.gifts, gift) } }
}
/** Lo que trae cada regalo: adornos y copos acá; `size` es cuánto vale lo demás. */
export function unwrap(x: Xmas, tier: number, random: () => number): { xmas: Xmas; adornos: number; copos: number; size: number } | null {
  if (!x.gifts[tier]) return null
  const size = [1, 6, 35, 200][tier]!
  const [low, high] = ([[1, 2], [3, 5], [10, 15], [30, 40]] as const)[tier]!
  const adornos = between(low, high, random)
  const copos = between(1, 3, random) * [1, 3, 10, 30][tier]!
  return { adornos, copos, size, xmas: { ...x, gifts: oneMore(x.gifts, tier, -1), adornos: x.adornos + adornos, copos: x.copos + copos, opened: x.opened + 1 } }
}
export function joinPresents(x: Xmas, tier: number): Xmas | null {
  const price = JOIN.copos[tier]
  if (price === undefined || x.gifts[tier]! < JOIN.n || x.copos < price) return null
  return { ...x, copos: x.copos - price, joined: x.joined + 1, gifts: oneMore(oneMore(x.gifts, tier, -JOIN.n), tier + 1) }
}
/** El calendario: un premio por día, mejor cuantos más días lleva. */
export function openDay(x: Xmas, now: number): { xmas: Xmas; copos: number; gift: number } | null {
  if (!calendarReady(x, now)) return null
  const days = x.days + 1
  const gift = days % 5 === 0 ? 2 : 1
  const copos = 20 + 5 * Math.min(days, 16)
  return { copos, gift, xmas: { ...x, day: dayOf(now), days, copos: x.copos + copos, gifts: oneMore(x.gifts, gift) } }
}
/** Lo que deja el Dragón de Caramelo: la llave se gasta solo si le ganan. */
/** La chance de que un regalo traiga la segunda pieza del cinturón, según cuál. */
export const BELT_ODDS = [0.005, 0.02, 0.1, 0.5] as const
/** Lo que deja además de lo que trae un dorado. Nunca devuelve un dorado: con eso saldría otra llave y no terminaría más. `key`: a veces, otra llave. */
export const CANDY_PRIZE = { solo: { copos: 30, gifts: 1, part: 0.3 }, group: { copos: 60, gifts: 2, part: 0.5 }, key: 0.1 } as const
export const beatCandy = (x: Xmas, solo = false): Xmas => { const it = CANDY_PRIZE[solo ? 'solo' : 'group']; return { ...x, key: false, copos: x.copos + it.copos, gifts: oneMore(x.gifts, 2, it.gifts) } }
/** Pone en el árbol todo lo que entre. */
export function dress(x: Xmas, logs: number): { xmas: Xmas; adornos: number; troncos: number } | null {
  const adornos = Math.min(x.adornos, TREE.adornos - x.tree.adornos)
  const troncos = Math.min(logs, TREE.troncos - x.tree.troncos)
  return adornos + troncos === 0 ? null : { adornos, troncos, xmas: { ...x, adornos: x.adornos - adornos, tree: { adornos: x.tree.adornos + adornos, troncos: x.tree.troncos + troncos } } }
}

/** El árbol en píxeles, con tantos adornos como lleva puestos y la estrella al final. */
export function treeArt(x: Xmas): string {
  const rows = ['.........gg.........', '........lggd........', '.......lgggdd.......', '......lgggggdd......', '........lggd........', '......lggggddd......', '.....lggggggddd.....', '....lgggggggdddd....', '.......lgggdd.......', '.....lgggggggddd....', '....lggggggggdddd...', '..llgggggggggddddd..', '......lggggddd......', '....lgggggggggddd...', '..lggggggggggggddd..', '.llgggggggggggdddddd', '........tttT........', '........tttT........']
  const color: Record<string, string> = { l: '#7cb456', g: '#599036', d: '#3a6b1d', t: '#be8433', T: '#8c5f2a' }
  const balls: [number, number][] = [[9, 2], [7, 3], [11, 5], [8, 6], [13, 7], [5, 7], [9, 8], [7, 10], [12, 10], [15, 11], [4, 11], [9, 12], [6, 13], [13, 13], [10, 14], [3, 15], [16, 15], [8, 15]]
  const shine = ['#e0484d', '#efc84a', '#4f9be8', '#ef8fb1']
  const dot = (cx: number, cy: number, w: number, fill: string) => `<rect x="${cx}" y="${cy}" width="${w}" height="1" fill="${fill}"/>`
  // sin troncos es un arbolito gris; con ellos toma color
  const wood = x.tree.troncos > 0
  let out = ''
  rows.forEach((row, y) => [...row].forEach((c, i) => { if (c !== '.') out += dot(i, y + 3, 1, wood ? color[c]! : c === 'd' || c === 'T' ? '#5f5f59' : c === 'l' ? '#a9a89d' : '#86867e') }))
  balls.slice(0, Math.ceil((balls.length * x.tree.adornos) / TREE.adornos)).forEach(([cx, cy], i) => { out += dot(cx, cy + 3, 1, shine[i % shine.length]!) })
  const star = starOf(x)
  const tips = [[[9, 0, 2]], [[7, 2, 2]], [[11, 2, 2]], [[8, 3, 1]], [[11, 3, 1]]]
  if (star) out += dot(9, 1, 2, '#efc84a') + dot(9, 2, 2, '#efc84a')
  if (star) tips.forEach((tip, i) => tip.forEach(([cx, cy, w]) => { out += dot(cx!, cy!, w!, star === 5 ? '#f4db99' : i < star ? '#efb154' : '#8c5f2a') }))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 21" shape-rendering="crispEdges">${out}</svg>`
}
