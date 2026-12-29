/**
 * Lo de las áreas altas, en números: el banco, la alquimia, el modo difícil, los encantos caros, la onda, las
 * oleadas, el vacío y los regalos del viaje. Corre también en el servidor. No importa nada de game.ts, que lo usa a él.
 */
import { hasRelic, RELIC } from './relics.ts'
import { sipBoost } from './summer.ts'
import { upBoost } from './fairs.ts'
import type { Area, Foe, Items } from './world.ts'

/** Guardar monedas suma experiencia al pelear: hasta `top`, con `per` por área al cuadrado. */
export const BANK = { price: 2, top: 0.2, per: 50_000 } as const
export const bankGoal = (area: number) => BANK.per * area ** 2
type Banked = { bank: number | null; area: number; parts?: Record<string, number> }
export const bankFill = (game: Banked) => Math.min(1, (game.bank ?? 0) / bankGoal(game.area))
export const bankTop = (game: Banked) => (hasRelic(game, 'sortija') ? RELIC.bank : BANK.top)
export const bankBoost = (game: Banked) => bankTop(game) * bankFill(game)

/** Cada poción gasta frascos, que salen de los premios, la mano del día y la tienda épica. Tomar otra igual suma tiempo. */
export const ALCHEMY = { area: 7, flasks: 2, daily: 1, weekly: 2 } as const
/** Lo que cambia una poción, en partes de uno; ataque, defensa, vida y cajas mejores van en puntos. */
export type Boost = 'coins' | 'xp' | 'drops' | 'boxes' | 'boxUp' | 'armor' | 'double' | 'work' | 'rare' | 'farm' | 'seeds' | 'luck' | 'odd' | 'attack' | 'defense' | 'life' | 'sell' | 'trip' | 'pets' | 'career' | 'wait' | 'offering' | 'voidEpic' | 'scales' | 'auto' | 'keep' | 'sun'
const HOURS = 3_600_000
/** Lo que pide además del frasco. `life` es la vida que saca al prepararla. */
export type BrewCost = { items?: Items; coins?: number; epic?: number; potions?: number; berries?: number; life?: number; flasks?: number }
type Recipe = { label: string; icon: string; tier: number; ms: number; about: string; cost: BrewCost; gives: Partial<Record<Boost, number>>; voids?: true }
const recipe = (tier: number, label: string, hours: number, about: string, gives: Recipe['gives'], cost: BrewCost, icon: string, more: { voids?: true } = {}): Recipe => ({ label, icon, tier, ms: Math.round(hours * HOURS), about, cost, gives, ...more })
export const BREW_TIERS = ['Primeras', 'Simples', 'Avanzadas', 'Supremas'] as const
/** Los efectos y lo que duran son los de Epic RPG; las cantidades que piden están pasadas a lo que se junta acá. Cinco son propias. */
export const BREWS = {
  oro: recipe(0, 'Poción de oro', 6, '20% más monedas al pelear', { coins: 0.2 }, { items: { dorado: 20, banana: 10 } }, 'pOro'),
  mente: recipe(0, 'Poción de sabiduría', 6, '20% más experiencia al pelear', { xp: 0.2 }, { items: { zanahoria: 15, papa: 15 } }, 'pMente'),
  suerte: recipe(0, 'Poción de la suerte', 6, '50% más objetos y cajas al pelear', { drops: 0.5, boxes: 0.5 }, { items: { rubi: 3, manzana: 60 } }, 'pSuerte'),
  hierro: recipe(0, 'Poción de hierro', 6, 'Pelear saca 25% menos de vida', { armor: 0.25 }, { items: { pan: 10, piel: 2 } }, 'pHierro'),
  obrero: recipe(0, 'Poción de fuerza', 6, '25% de chance de traer el doble al trabajar', { double: 0.25 }, { items: { tronco: 150, semilla: 2 } }, 'pObrero'),
  pBanana: recipe(0, 'Poción de banana', 6, '30% más experiencia al pelear y 15% más al trabajar', { xp: 0.3, work: 0.15 }, { items: { banana: 5 } }, 'pBanana'),
  pTriple: recipe(0, 'Poción triple', 10, 'La huerta da 20% más, y 30% más semillas', { farm: 0.2, seeds: 0.3 }, { items: { pan: 15, zanahoria: 15, papa: 15 }, flasks: 3 }, 'pTriple'),
  pInversa: recipe(0, 'Poción invertida', 40_271 / 3_600, '15% más de suerte al encantar y 40% más rarezas', { luck: 0.15, odd: 0.4 }, { items: { papa: 1, cuerno: 1, manzana: 12 } }, 'pInversa'),
  pPocion: recipe(0, 'Poción de poción', 20, '60 más de vida, y se cura solo al quedar con menos de la mitad', { life: 60, auto: 1 }, { potions: 1 }, 'pPocion'),
  pMonstruo: recipe(0, 'Poción de monstruo', 7, 'Al pelear, 30% más objetos y 10% más cajas, monedas y experiencia', { drops: 0.3, boxes: 0.1, coins: 0.1, xp: 0.1 }, { items: { ojo: 2, piel: 6, cuerno: 1 } }, 'pMonstruo'),
  pChiquita: recipe(0, 'Poción chiquita', 2, '80% más experiencia al pelear', { xp: 0.8 }, { items: { tronco: 1, pez: 1 } }, 'pChiquita'),
  pPelo: recipe(1, 'Poción de pelo líquido', 5, 'Las mascotas vuelven 10% antes y 5% más de suerte al encantar', { trip: 0.1, luck: 0.05 }, { items: { pelo: 6 } }, 'pPelo'),
  pJugo: recipe(1, 'Poción de jugo', 30, '25 más de vida, y 10 más de ataque y defensa', { life: 25, attack: 10, defense: 10 }, { items: { manzana: 45, zanahoria: 20 }, berries: 1 }, 'pJugo'),
  pMadera: recipe(1, 'Poción de madera', 24, 'Al trabajar, 30% más cosas raras y 10% más de todo. Los oficios aprenden 10% más', { rare: 0.3, work: 0.1, career: 0.1 }, { items: { mega: 3, hiper: 1 } }, 'pMadera'),
  pPeces: recipe(1, 'Poción de peces', 24, 'Al trabajar, 10% más cosas raras y 30% más de todo. Los oficios aprenden 15% más', { rare: 0.1, work: 0.3, career: 0.15 }, { items: { pezepico: 3 } }, 'pPeces'),
  pEpica: recipe(1, 'Poción de monedas épicas', 10, 'El doble de monedas al pelear, 20% más al vender, 35 más de vida y 15 más de ataque y defensa', { coins: 1, sell: 0.2, life: 35, attack: 15, defense: 15 }, { epic: 6, items: { semilla: 2 } }, 'pEpica'),
  pFrasco: recipe(1, 'Poción de frasco', 12, 'Las esperas duran 0,01% menos. Sí, eso solo', { wait: 0.0001 }, { flasks: 2 }, 'pFrasco'),
  pAliento: recipe(2, 'Aliento de dragón', 14, '60 más de ataque, el doble de escamas, 30% más experiencia y 5% más objetos', { attack: 60, scales: 1, xp: 0.3, drops: 0.05 }, { items: { escama: 10 }, life: 300 }, 'pAliento'),
  pGalleta: recipe(2, 'Poción de galletitas', 10, '55% más experiencia al pelear y 20% más mascotas al entrenar', { xp: 0.55, pets: 0.2 }, { items: { pan: 60 } }, 'pGalleta'),
  pCajas: recipe(2, 'Poción de cajas', 8, '35% más cajas al pelear, y cada una sale un nivel mejor', { boxes: 0.35, boxUp: 1 }, { items: { caja0: 1, caja1: 1, caja2: 1, caja3: 1, caja4: 1 } }, 'pCajas'),
  pElectrica: recipe(2, 'Poción electrónica', 24, 'De todo: 30% más monedas y experiencia, 20% más objetos y cajas, 25% más al trabajar y en la huerta, 35% más rarezas, y las mascotas vuelven 30% antes', { trip: 0.3, xp: 0.3, coins: 0.3, boxes: 0.2, drops: 0.2, work: 0.25, farm: 0.25, rare: 0.05, odd: 0.35 }, { items: { chip: 30 } }, 'pElectrica'),
  pReal: recipe(3, 'Poción del rey', 8, '250% más monedas al pelear, 35% más al vender y 50% más rarezas', { coins: 2.5, sell: 0.35, odd: 0.5 }, { coins: 5_000_000, items: { rubi: 60 } }, 'pReal'),
  pVacio: recipe(3, 'Poción del vacío', 36, '50% más objetos, cajas dos niveles mejores, tres intentos más al encantar, y lo que aporta al vacío vale 10% más', { offering: 0.1, boxUp: 2, luck: 3, drops: 0.5 }, { items: { ultra: 1, pezepico: 1, chip: 10 } }, 'pVacio', { voids: true }),
  pSalto: recipe(3, 'Poción saltarina', 48, '50% más monedas épicas y energía oscura al pelear en el vacío', { voidEpic: 0.5 }, { epic: 10 }, 'pSalto', { voids: true }),
  // en Epic RPG dura 42 años: hasta viajar en el tiempo
  pTiempo: recipe(3, 'Poción del tiempo', 42 * 365 * 24, 'Hasta el próximo viaje en el tiempo, que conserva 7,5% de los objetos', { keep: 0.075 }, { epic: 8 }, 'pTiempo'),
} as const satisfies Record<string, Recipe>
export type Brew = keyof typeof BREWS
export const BREW_NAMES = Object.keys(BREWS) as Brew[]
export const isBrew = (id: unknown): id is Brew => typeof id === 'string' && Object.hasOwn(BREWS, id)
/** Cuánto suman las que están en uso. */
export function boostOf(game: { brews?: Record<string, number> }, kind: Boost, now: number): number {
  let sum = 0
  if (now > 0) for (const id in game.brews) if (game.brews[id]! > now) sum += isBrew(id) ? (BREWS[id] as Recipe).gives[kind] ?? 0 : sipBoost(id, kind) + upBoost(id, kind)
  return sum
}
export const flasksFor = (id: Brew) => (BREWS[id].cost as BrewCost).flasks ?? 1
export const brewOn = (game: { brews: Record<string, number> }, id: Brew, now: number) => now > 0 && (game.brews[id] ?? 0) > now

/** El modo difícil: desde qué área se puede, cuánto más pegan y cuánto más dan. */
export const HARD = { cazar: 13, aventura: 14, power: 1.15, prize: 2, drops: 1.5 } as const

/** Las cuatro formas de encantar: cada una cuesta más y se queda con lo mejor de más intentos. */
export const WAYS = [
  { label: 'Encantar', area: 2, tries: 1, cost: 1 },
  { label: 'Refinar', area: 7, tries: 10, cost: 10 },
  { label: 'Transmutar', area: 13, tries: 50, cost: 100 },
  { label: 'Trascender', area: 15, tries: 200, cost: 1_000 },
] as const

/** El ultraentrenamiento da onda: cada 10, un 1% más de monedas al pelear, hasta el 20%. */
export const ULTRA = { area: 12, xp: 1.5, moves: {
  firme: { label: 'Ir a lo seguro', chance: 0.85, cool: 1 },
  fuerte: { label: 'Ir fuerte', chance: 0.6, cool: 2 },
  lucido: { label: 'Lucirse', chance: 0.35, cool: 4 },
} } as const
export type UltraMove = keyof typeof ULTRA.moves
export const isUltra = (move: unknown): move is UltraMove => typeof move === 'string' && Object.hasOwn(ULTRA.moves, move)
/** El primer día de cada mes, la onda que tiene se le da en estilo, para gastar acá. */
export type Swag = { month: number; n: number }
export const monthOf = (now: number) => { const d = new Date(now - 3 * 3_600_000); return 12 * d.getUTCFullYear() + d.getUTCMonth() }
export const COOL_SHOP = [
  { id: 'entrenar', label: 'Entrenar ya', icon: 'reloj', price: 10, about: 'Termina la espera' },
  { id: 'frasco', label: 'Frasco', icon: 'frasco', price: 15, about: 'Para la alquimia' },
  { id: 'bayas', label: '3 bayas épicas', icon: 'cereza', price: 20, about: 'Para el caballo' },
  { id: 'mascota1', label: 'Mascota de rango 1', icon: 'gato', price: 30, about: 'Cualquiera de las comunes' },
  { id: 'cria', label: 'Establo libre', icon: 'caballo', price: 60, about: 'Se puede criar y correr con el caballo ya mismo' },
  { id: 'onda', label: '5 de onda', icon: 'cafe', price: 90, about: 'Una inversión' },
  { id: 'silbato', label: 'Silbato', icon: 'huella', price: 120, about: 'Todas las mascotas vuelven del paseo' },
  { id: 'mascota5', label: 'Mascota de rango 5', icon: 'perro', price: 175, about: 'Cualquiera de las comunes' },
  { id: 'cajas', label: '3 cajas extremas', icon: 'caja4', price: 200, about: 'Para abrir cuando quieras' },
  { id: 'mascota10', label: 'Mascota de rango 10', icon: 'dragoncito', price: 500, about: 'Ya viene luchadora' },
  { id: 'capsula', label: 'Cápsula del tiempo', icon: 'capsula', price: 1_000, about: 'Suma un viaje sin empezar de nuevo' },
] as const
export const coolBoost = (game: { cool: number }) => Math.min(0.2, game.cool / 1_000)

/** La misión épica: oleadas cada vez más duras. Con un caballo de rango alto no terminan en la 15. */
export type Waves = { n: number; coins: number; xp: number; text: string }
export const WAVES = { most: 15, long: 100, tier: 9, coins: 15, xp: 10 } as const
/** El superespecial llega a la última con cualquier rango. */
export const lastWave = (tier: number, kind = '') => (tier >= WAVES.tier || kind === 'superespecial' ? WAVES.long : WAVES.most)
/** Cuánto más fuerte que un monstruo del área es el de la oleada `n`. */
export const waveForce = (n: number) => 0.65 + 0.02 * Math.min(n, WAVES.most) + 0.01 * Math.max(0, n - WAVES.most)
export const wavePrize = (n: number, area: number) => ({ coins: WAVES.coins * area ** 2 * Math.min(n, WAVES.most), xp: WAVES.xp * area ** 2 * Math.min(n, WAVES.most) })

/** El vacío: cinco áreas más allá de la 15. Cada una se abre con una ofrenda. */
const echo = (id: string, name: string): Foe => ({ id, name: `el eco de ${name}` })
/** Cada una pide el equipo de la anterior: se llega al techo de fuerza y lo demás lo pone la espada (abyss.ts). */
const VOID_POWER = [[2_150, 2_260], [2_950, 3_070], [3_850, 3_980], [4_900, 5_050], [6_350, 6_530]] as const
const empty = (at: number, hunt: Foe[], adventure: Foe[]): Area => ({ hunt, adventure, power: VOID_POWER[at]!, drop: 'escama' })
export const VOID: readonly Area[] = [
  empty(0, [echo('lobo', 'un lobo'), echo('zombi', 'un zombi'), echo('sirena', 'una sirena')], [echo('ogro', 'un ogro'), echo('golem', 'un gólem')]),
  empty(1, [echo('unicornio', 'un unicornio'), echo('robot', 'un robot'), echo('bruja', 'una bruja')], [echo('mamut', 'un mamut'), echo('hidra', 'una hidra')]),
  empty(2, [echo('demonio', 'un demonio'), echo('medusa', 'una medusa'), echo('arpia', 'una arpía')], [echo('kraken', 'un kraken'), echo('quimera2', 'un grifo')]),
  empty(3, [echo('yeti', 'un yeti'), echo('momia', 'una momia'), echo('magma', 'una baba de magma')], [echo('golem5', 'una esfinge'), echo('ogro6', 'un titán')]),
  empty(4, [echo('androide', 'un androide'), echo('doble', 'un caballero del tiempo'), echo('paradoja', 'una medusa del vacío')], [echo('kraken3', 'un devorador de estrellas'), echo('ogro7', 'un coloso')]),
]
/** Pelear en el vacío a veces deja una moneda épica. */
export const VOID_EPIC = 0.02

/** Desde el área 15 el viaje en el tiempo trae además uno de estos. */
export const TRAVEL_GIFTS = {
  cajas: { label: '3 cajas extremas', icon: 'caja4' },
  pociones: { label: '100 pociones', icon: 'pocion' },
  jugos: { label: 'Conservar lo que comió', icon: 'jugo' },
  epicas: { label: '15 monedas épicas más', icon: 'epica' },
} as const
/** El viaje supremo, para quien venció al Dragón del Tiempo: lo que deja se vuelve puntaje, y con eso se elige una sola cosa para empezar. */
export const SUPREME = {
  pociones50: { label: '50 pociones', icon: 'pocion', price: 20 },
  vida60: { label: '+60 de vida', icon: 'corazon', price: 50 },
  conJugos: { label: 'Guardar lo que comió', icon: 'jugo', price: 100 },
  ataque120: { label: '+120 de ataque', icon: 'espada', price: 200 },
  defensa120: { label: '+120 de defensa', icon: 'escudo', price: 200 },
  mascota1: { label: 'Mascota rango 1', icon: 'gato', price: 120 },
  epicas30: { label: '30 monedas épicas', icon: 'epica', price: 150 },
  trofeos: { label: '35 de cada trofeo', icon: 'cuerno', price: 250 },
  cajas10: { label: '10 cajas extremas', icon: 'caja4', price: 400 },
  mascota3: { label: 'Mascota rango 3', icon: 'perro', price: 300 },
  mascotaLista: { label: 'Mascota hábil', icon: 'dragoncito', price: 500 },
  ultras: { label: '10 troncos ultra', icon: 'ultra', price: 700 },
  area3: { label: 'Ir al área 3', icon: 'mapa', price: 900 },
  area5: { label: 'Ir al área 5', icon: 'mapa', price: 2_000 },
} as const
export type Supreme = keyof typeof SUPREME
export const isSupreme = (id: unknown): id is Supreme => typeof id === 'string' && Object.hasOwn(SUPREME, id)
/** Cuántos de cada cosa hacen un punto, como en Epic RPG. Lo que no está no suma. */
export const SCORE: Items = { rubi: 25, escama: 2, chip: 4, pelo: 5, cuerno: 7, ojo: 10, piel: 20, pan: 25, zanahoria: 30, papa: 35, semilla: 2_500, caja0: 20, caja1: 10, caja2: 7, caja3: 5, caja4: 4, caja5: 1 / 5, caja6: 1 / 50, caja7: 1 / 200 }
export type TravelGift = keyof typeof TRAVEL_GIFTS
export const isTravelGift = (gift: unknown): gift is TravelGift => typeof gift === 'string' && Object.hasOwn(TRAVEL_GIFTS, gift)

/** Cazar en pareja: la pareja ayuda con parte de su fuerza y se lleva una parte de lo ganado. */
export const WED = { price: 100_000, help: 0.1, more: 1.1, share: 0.25 } as const
