/** Las mascotas: aparecen al entrenar, se ganan con mimos, salen a buscar cosas o a aprender, se fusionan y compiten. Corre también en el servidor. */
import { areaOf, type Item, type Items, priceOf } from './world.ts'

/** Las habilidades comunes, de menos a más rara. `score` es lo que pesa cada nivel en el puntaje; `per`, lo que suma cada nivel. */
export const SKILLS = {
  veloz: { label: 'Veloz', score: 2, odds: 24, about: (n: number) => `vuelve ${Math.round(9.6 * n)} minutos antes` },
  alegre: { label: 'Alegre', score: 4, odds: 20, about: (n: number) => `${3 * n}% más de chance al fusionar` },
  lista: { label: 'Lista', score: 6, odds: 18, about: (n: number) => `aprende ${6 * n}% más seguido` },
  forzudo: { label: 'Forzuda', score: 8, odds: 14, about: (n: number) => `trae ${12 * n}% más monedas` },
  olfato: { label: 'Buen olfato', score: 10, odds: 11, about: (n: number) => `cosas mejores y ${20 * n}% más cajas` },
  viajera: { label: 'Viajera', score: 12, odds: 8, about: (n: number) => `${4 * n}% de volver en el acto` },
  epica: { label: 'Épica', score: 14, odds: 5, about: (n: number) => `todas traen ${4 * n}% más cosas` },
  luchadora: { label: 'Luchadora', score: 16, odds: 0, about: (n: number) => `${4 * n}% de ayudar en cada golpe a un dragón` },
  maestra: { label: 'Maestra', score: 18, odds: 0, about: (n: number) => `ascendida, trae amigas hasta ${1 + Math.floor(n / 3)} rangos mejores` },
} as const
export type Skill = keyof typeof SKILLS
export const SKILL_NAMES = Object.keys(SKILLS) as Skill[]
export const MARKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SS+'] as const
type Kind = { label: string; one: string; gift?: string; gives?: string; from?: string }
/** `gift`: lo que solo sabe hacer esa. `from`: de dónde sale. */
export const PETS = {
  gato: { label: 'Gato', one: 'un gato' }, perro: { label: 'Perro', one: 'un perro' }, conejo: { label: 'Conejo', one: 'un conejo' },
  loro: { label: 'Loro', one: 'un loro' }, dragoncito: { label: 'Dragoncito', one: 'un dragoncito' },
  tortuga: { label: 'Tortuga', one: 'una tortuga', gift: 'Buceadora', gives: 'a veces vuelve con un rubí', from: 'La misión del verano, en enero' },
  pezrosa: { label: 'Pez rosa', one: 'un pez rosa', gift: 'Pescadora', gives: 'trae el triple de peces', from: 'La misión de Los enamorados, en febrero' },
  hamster: { label: 'Hámster', one: 'un hámster', gift: 'Potenciadora', gives: 'todas suelen aprender dos niveles de una', from: 'El aniversario, en marzo' },
  conejito: { label: 'Conejo dorado', one: 'un conejo dorado', gift: 'Rapidísima', gives: 'el doble de lo que ahorra Veloz', from: 'La misión de Pascua' },
  carpincho: { label: 'Carpincho', one: 'un carpincho', gift: 'Compañera', gives: 'las que aparecen ya llegan contentas', from: 'La amistad, en julio' },
  poni: { label: 'Poni', one: 'un poni', gift: 'Granjera', gives: 'trae semillas', from: 'El festival del caballo, en agosto' },
  abeja: { label: 'Abeja', one: 'una abeja', gift: 'Líder', gives: 'todas traen 30% más cosas', from: 'La primavera, en septiembre' },
  murcielago: { label: 'Murciélago', one: 'un murciélago', gift: 'Cazamonstruos', gives: 'trae cosas de los monstruos', from: 'La misión de la Noche de brujas, en octubre' },
  nieve: { label: 'Bola de nieve', one: 'una bola de nieve', gift: 'Regalona', gives: 'a veces trae cajas', from: 'El árbol de Navidad completo' },
  muneco: { label: 'Muñeco de nieve', one: 'un muñeco de nieve', gift: 'Regalona', gives: 'a veces trae cajas de las mejores', from: 'La bola de nieve épica, en Navidad' },
  pinguino: { label: 'Pingüino', one: 'un pingüino', gift: 'Antártica', gives: 'si trae peces, son épicos', from: 'Los regalos épicos y dorados de Navidad' },
  perrovacio: { label: 'Perro del vacío', one: 'un perro del vacío', gift: 'Reseteadora', gives: 'a veces todas vuelven en el acto', from: 'La aventura en el vacío' },
  panda: { label: 'Panda épico', one: 'un panda épico', gift: 'Competitiva', gives: 'un rango más en los torneos', from: 'Diez viajes en el tiempo' },
} as const satisfies Record<string, Kind>
export type PetKind = keyof typeof PETS
export const PET_KINDS = Object.keys(PETS) as PetKind[]
export const infoOf = (kind: PetKind): Kind => PETS[kind]
export const isSpecial = (kind: PetKind) => 'gift' in PETS[kind]
export const SPECIALS = PET_KINDS.filter(isSpecial)

/** A qué salen: a cavar por monedas, a buscar cosas o a aprender. No siempre les sale. */
export const TRIPS = { cavar: 'Cavar', buscar: 'Buscar', aprender: 'Aprender' } as const
export type Way = keyof typeof TRIPS
export const isWay = (way: unknown): way is Way => typeof way === 'string' && Object.hasOwn(TRIPS, way)
/** `back`: cuándo vuelve del paseo, o 0 si está en casa. `up`: ascendida, a veces vuelve con otra. `best`: perfecta, a veces con varias. */
export type Pet = { id: number; kind: PetKind; tier: number; skills: Partial<Record<Skill, number>>; back: number; way?: Way; up?: true; best?: true }
/** Una que apareció: `left` son los mimos que quedan antes de decidir. */
export type Stray = { kind: PetKind; tier: number; love: number; food: number; left: number }
export const PET = { room: 6, most: 20, top: 15, trip: 4 * 3_600_000, step: 576_000, chance: 0.12, aim: 0.7, fighter: 10, master: 15 } as const
/** Ascender gasta las habilidades. Después, cada rango suma 10% de chance de que vuelva del paseo con otra mascota. Dos ascendidas de rango 10 hacen una perfecta. */
export const ASCEND = { tier: 5, per: 0.1, best: 10 } as const
const n0 = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const isKind = (k: unknown): k is PetKind => typeof k === 'string' && Object.hasOwn(PETS, k)
const tierIn = (n: unknown) => Math.min(PET.top, Math.max(1, n0(n)))
/** Las que se aprenden solas al llegar a cierto rango. */
const grown = (tier: number, skills: Pet['skills']): Pet['skills'] =>
  ({ ...skills, ...(tier >= PET.fighter && !skills.luchadora ? { luchadora: 1 } : {}), ...(tier >= PET.master && !skills.maestra ? { maestra: 1 } : {}) })
/** Las de antes tenían una sola, sin nivel: queda en B. */
const skillsIn = (p: any): Pet['skills'] => {
  const raw = p.skills && typeof p.skills === 'object' ? p.skills : typeof p.skill === 'string' ? { [p.skill]: 5 } : {}
  return Object.fromEntries(SKILL_NAMES.filter(id => n0(raw[id])).map(id => [id, Math.min(MARKS.length, n0(raw[id]))]))
}
export const asPets = (raw: unknown): Pet[] => (Array.isArray(raw) ? raw : []).filter(p => isKind(p?.kind) && n0(p.id))
  .map(p => ({ id: n0(p.id), kind: p.kind, tier: tierIn(p.tier), skills: grown(tierIn(p.tier), skillsIn(p)), back: n0(p.back), ...(isWay(p.way) ? { way: p.way } : {}), ...(p.up === true ? { up: true as const } : {}), ...(p.best === true ? { best: true as const } : {}) })).slice(0, 120)
export const asStray = (s: any): Stray | null => (isKind(s?.kind) ? { kind: s.kind, tier: tierIn(s.tier), love: Math.min(100, n0(s.love)), food: Math.min(100, n0(s.food)), left: Math.min(5, n0(s.left)) } : null)
const int = (from: number, to: number, random: () => number) => from + Math.floor(random() * (to - from + 1))
const has = (pets: readonly Pet[], kind: PetKind) => pets.some(p => p.kind === kind)
const bestAt = (pets: readonly Pet[], skill: Skill) => Math.max(0, ...pets.map(p => p.skills[skill] ?? 0))

/** El lugar: seis y uno más por viaje en el tiempo. Las especiales no ocupan. */
export const roomOf = (game: { travels: number; cool?: number }) => Math.floor(Math.min(PET.most, PET.room + game.travels) * coolRoom(game.cool ?? 0))
/** La onda agranda la casa. */
export const COOL_ROOM = [[10, 1.15], [100, 1.3], [350, 1.45], [1_000, 1.6], [1_400, 1.75], [2_000, 1.9], [2_800, 2.05], [4_000, 2.2]] as const
export const coolRoom = (cool: number) => COOL_ROOM.reduce<number>((times, [from, more]) => (cool >= from ? more : times), 1)
export const isFull = (game: { travels: number; cool?: number; pets: readonly Pet[] }) => game.pets.filter(p => !isSpecial(p.kind)).length >= roomOf(game)
/** `better`: cuántos rangos mejor puede venir. `pets`: las de casa, por si alguna ayuda. */
export function newStray(random: () => number, better = 0, pets: readonly Pet[] = []): Stray {
  const kinds = ['gato', 'perro', 'conejo', 'loro'] as const
  const kind = random() < 0.06 ? 'dragoncito' : kinds[Math.min(3, Math.floor(random() * 4))]!
  const glad = has(pets, 'carpincho') ? 25 : 0
  return { kind, tier: (random() < 0.15 ? 2 : 1) + (better ? int(0, better, random) : 0), love: glad + int(10, 40, random), food: glad + int(10, 40, random), left: 5 }
}
export const befriendChance = (s: Stray) => Math.min(0.95, (s.love + s.food) / 200)
export const soothe = (s: Stray, how: 'acariciar' | 'alimentar', random: () => number): Stray | null => {
  const what = how === 'acariciar' ? 'love' : 'food'
  return s.left > 0 && s[what] < 100 ? { ...s, left: s.left - 1, [what]: Math.min(100, s[what] + int(18, 32, random)) } : null
}
/** Una habilidad al azar, en el primer nivel: las raras salen menos. */
export function rollSkill(random: () => number): Pet['skills'] {
  let at = random() * SKILL_NAMES.reduce((sum, id) => sum + SKILLS[id].odds, 0)
  return { [SKILL_NAMES.find(id => (at -= SKILLS[id].odds) < 0) ?? 'veloz']: 1 }
}
/** Cuantos menos mimos hicieron falta, más seguido viene con una habilidad. */
export const skillChance = (left: number) => 0.25 + 0.1 * left
export const newPet = (pets: readonly Pet[], kind: PetKind, tier: number, skills: Pet['skills'] = {}): Pet => ({ id: 1 + Math.max(0, ...pets.map(p => p.id)), kind, tier, skills: grown(tier, skills), back: 0 })
/** Una especial: llega de rango 3. El conejo dorado ya sabe apurarse, o lo suyo no serviría. */
export const special = (pets: readonly Pet[], kind: PetKind): Pet => newPet(pets, kind, 3, kind === 'conejito' ? { veloz: 1 } : {})

export const tripMs = (p: Pet) => PET.trip - PET.step * (p.skills.veloz ?? 0) * (p.kind === 'conejito' ? 2 : 1)
/** Salen todas las que están en casa, o solo la de `id`. Alguna puede volver en el acto. */
export function sendPets(pets: readonly Pet[], way: Way, now: number, shorter: number, random: () => number, id = 0): Pet[] | null {
  const stays = (p: Pet) => p.back > 0 || (id > 0 && p.id !== id)
  if (pets.every(stays)) return null
  const all = has(pets, 'perrovacio') && random() < 0.1
  return pets.map(p => (stays(p) ? p : { ...p, way, back: all || (p.skills.viajera && random() < 0.04 * p.skills.viajera) ? now : now + Math.round(tripMs(p) * (1 - shorter)) }))
}
export type Haul = { coins: number; items: Items; learned: { skill: Skill; n: number } | null }
const FISH: readonly Item[] = ['pez', 'dorado']
const STUFF: readonly Item[] = ['tronco', 'epico', 'super', 'pez', 'dorado', 'manzana', 'banana', 'rubi']
const TROPHIES: readonly Item[] = ['piel', 'ojo', 'cuerno', 'pelo', 'chip', 'escama']
/** La chance de que lo que sale a aprender le quede. */
export const learnChance = (p: Pet, skill: Skill) => Math.min(0.95, (0.95 - 0.09 * (p.skills[skill] ?? 0)) * (1 + 0.06 * (p.skills.lista ?? 0)) + 0.02 * p.tier)
/** Lo que trae una del paseo. A veces vuelve con otra cosa que la que fue a buscar. `pets`: todas, que algunas ayudan. */
export function petHaul(p: Pet, area: number, pets: readonly Pet[], random: () => number): Haul {
  const one = <T>(list: readonly T[]) => list[Math.min(list.length - 1, Math.floor(random() * list.length))]!
  const wanted = p.way ?? 'cavar'
  const others = (Object.keys(TRIPS) as Way[]).filter(w => w !== wanted)
  let way = random() < PET.aim ? wanted : one(others)
  const can = SKILL_NAMES.filter(id => p.skills[id] && p.skills[id]! < MARKS.length)
  let learned: Haul['learned'] = null
  if (way === 'aprender') {
    const skill = can.length ? one(can) : null
    if (skill && random() < learnChance(p, skill)) learned = { skill, n: Math.min(MARKS.length, p.skills[skill]! + (has(pets, 'hamster') && random() < 0.6 ? 2 : 1)) }
    else way = random() < 0.5 ? 'cavar' : 'buscar'
  }
  const worth = 40 * area ** 3 * (1 + 0.5 * (p.tier - 1)) * (0.8 + 0.4 * random())
  const more = (1 + 0.04 * bestAt(pets, 'epica')) * (has(pets, 'abeja') ? 1.3 : 1)
  const items: Items = {}
  const put = (item: Item, n: number) => { items[item] = (items[item] ?? 0) + Math.max(1, Math.round(n)) }
  if (way === 'buscar') {
    const pool = STUFF.filter(item => areaOf(item) <= area && priceOf(item) <= 1.5 * worth)
    const nose = p.skills.olfato && random() < 0.08 * p.skills.olfato ? one(pool) : null
    const first = one(pool)
    const item = nose && priceOf(nose) > priceOf(first) ? nose : first
    const n = Math.min(500, (0.8 * worth * more) / priceOf(item))
    if (!FISH.includes(item)) put(item, n)
    else if (p.kind === 'pinguino') put('pezepico', (0.8 * worth * more) / priceOf('pezepico'))
    else put(item, n * (p.kind === 'pezrosa' ? 3 : 1))
  }
  if (p.kind === 'tortuga' && random() < 0.15) put('rubi', 1)
  if (p.kind === 'poni' && random() < 0.6) put('semilla', int(1, 3, random) * more)
  if (p.kind === 'murcielago' && random() < 0.5) put(one(TROPHIES.filter(item => areaOf(item) <= area)), int(1, 1 + Math.floor(p.tier / 3), random) * more)
  if (random() < 0.1 * (1 + 0.2 * (p.skills.olfato ?? 0))) put(`caja${Math.min(4, Math.floor((p.tier - 1) / 2))}` as Item, 1)
  if (p.kind === 'nieve' && random() < 0.35) put(`caja${Math.min(2, Math.floor(p.tier / 3))}` as Item, 1)
  if (p.kind === 'muneco' && random() < 0.45) put(`caja${Math.min(4, 1 + Math.floor(p.tier / 3))}` as Item, 1)
  return { learned, items, coins: way === 'cavar' ? Math.round(worth * (1 + 0.12 * (p.skills.forzudo ?? 0))) : 0 }
}

/** La chance de que la fusión suba un rango. Si falla, queda una del mismo. */
export const fuseChance = (tier: number, more = 0) => Math.min(1, Math.max(0.3, 1 - 0.1 * (tier - 1)) + more)
export const fuseBonus = (a: Pet, b: Pet, travels: number) => 0.03 * bestAt([a, b], 'alegre') + 0.01 * Math.min(10, travels)
/** Qué tan seguido pasa una habilidad a la que queda: más cuanto más nivel y rango. */
export const keepChance = (n: number, tier: number) => Math.min(1, 0.5 + 0.055 * n + 0.02 * tier)
/** Las dos en casa, del mismo rango y sin mezclar especiales distintas. */
export const canFuse = (a: Pet, b: Pet) => a.id !== b.id && !a.back && !b.back && a.tier === b.tier && a.tier < PET.top && !(isSpecial(a.kind) && isSpecial(b.kind) && a.kind !== b.kind)
export function fuse(a: Pet, b: Pet, travels: number, random: () => number): { pet: Pet; won: boolean; lost: Skill[] } | null {
  if (!canFuse(a, b)) return null
  const won = random() < fuseChance(a.tier, fuseBonus(a, b, travels))
  const both = SKILL_NAMES.map(id => [id, Math.max(a.skills[id] ?? 0, b.skills[id] ?? 0)] as const).filter(([, n]) => n)
  const kept = both.filter(([id, n]) => !SKILLS[id].odds || random() < keepChance(n, a.tier))
  // dos sin nada a veces descubren una
  const skills = both.length || random() >= 0.2 ? Object.fromEntries(kept) : rollSkill(random)
  const tier = a.tier + (won ? 1 : 0)
  const up = a.up || b.up
  const best = a.best || b.best || (a.up && b.up && a.tier >= ASCEND.best)
  return { won, lost: both.filter(it => !kept.includes(it)).map(([id]) => id), pet: { id: a.id, kind: isSpecial(b.kind) ? b.kind : a.kind, tier, skills: grown(tier, skills), back: 0, ...(up ? { up: true as const } : {}), ...(best ? { best: true as const } : {}) } }
}
/** El de Epic RPG: el rango por el rango más lo que pesa cada habilidad en su nivel. */
export const scoreOf = (p: Pet) => p.tier * (p.tier + SKILL_NAMES.reduce((sum, id) => sum + SKILLS[id].score * (p.skills[id] ?? 0), 0) + (p.up ? 50 : 0) + (p.best ? 50 : 0))
/** Lo que vale en un torneo: sin habilidades, su rango. */
export const mightOf = (p: Pet) => Math.round(10 * (Math.sqrt(scoreOf(p)) + (p.kind === 'panda' ? 1 : 0))) / 10
/** Un torneo de cinco. Devuelve el puesto, de 1 a 5. */
export function contest(tier: number, rivals: readonly { name: string; tier: number }[], random: () => number) {
  const field: { name: string; tier: number; mine?: boolean }[] = [{ name: '', tier, mine: true }, ...rivals.slice(0, 4)]
  const names = ['Michi', 'Firulais', 'Copito', 'Pepe']
  for (let i = 0; field.length < 5; i++) field.push({ name: names[i]!, tier: Math.max(1, Math.round(tier) + int(-1, 1, random)) })
  const order = field.map(r => ({ r, luck: (1 + 0.4 * r.tier) * (0.4 + random()) })).sort((a, b) => b.luck - a.luck).map(x => x.r)
  return { order, place: 1 + order.findIndex(r => r.mine) }
}
