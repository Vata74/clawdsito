/**
 * Lo de las áreas altas, en números: el banco, la alquimia, el modo difícil, los encantos caros, la onda, las
 * oleadas, el vacío y los regalos del viaje. Corre también en el servidor. No importa nada de game.ts, que lo usa a él.
 */
import type { Area, Foe, Items } from './world.ts'

/** Guardar monedas suma experiencia al pelear: hasta `top`, con `per` por área al cuadrado. */
export const BANK = { price: 2, top: 0.2, per: 50_000 } as const
export const bankGoal = (area: number) => BANK.per * area ** 2
export const bankBoost = (game: { bank: number | null; area: number }) => BANK.top * Math.min(1, (game.bank ?? 0) / bankGoal(game.area))

/** Las pociones de alquimia duran dos horas; tomar otra igual suma tiempo. */
export const ALCHEMY = { area: 7, ms: 2 * 3_600_000 } as const
export type Brew = 'oro' | 'mente' | 'suerte' | 'hierro' | 'obrero'
export const BREWS: Record<Brew, { label: string; icon: string; about: string; items: Items }> = {
  oro: { label: 'Poción de oro', icon: 'moneda', about: '20% más monedas al pelear', items: { dorado: 20, banana: 10 } },
  mente: { label: 'Poción de sabiduría', icon: 'estrella', about: '20% más experiencia al pelear', items: { zanahoria: 15, papa: 15 } },
  suerte: { label: 'Poción de la suerte', icon: 'caja2', about: '50% más chances de objetos y cajas al pelear', items: { rubi: 3, manzana: 60 } },
  hierro: { label: 'Poción de hierro', icon: 'armadura', about: 'Pelear saca un 25% menos de vida', items: { pan: 10, piel: 2 } },
  obrero: { label: 'Poción de fuerza', icon: 'hacha', about: '25% de chance de traer el doble al trabajar', items: { tronco: 150, semilla: 2 } },
}
export const BREW_NAMES = Object.keys(BREWS) as Brew[]
export const isBrew = (id: unknown): id is Brew => typeof id === 'string' && Object.hasOwn(BREWS, id)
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
export const coolBoost = (game: { cool: number }) => Math.min(0.2, game.cool / 1_000)

/** La misión épica: oleadas cada vez más duras. Con un caballo de rango alto no terminan en la 15. */
export type Waves = { n: number; coins: number; xp: number; text: string }
export const WAVES = { most: 15, long: 100, tier: 9, coins: 15, xp: 10 } as const
export const lastWave = (tier: number) => (tier >= WAVES.tier ? WAVES.long : WAVES.most)
/** Cuánto más fuerte que un monstruo del área es el de la oleada `n`. */
export const waveForce = (n: number) => 0.65 + 0.02 * Math.min(n, WAVES.most) + 0.01 * Math.max(0, n - WAVES.most)
export const wavePrize = (n: number, area: number) => ({ coins: WAVES.coins * area ** 2 * Math.min(n, WAVES.most), xp: WAVES.xp * area ** 2 * Math.min(n, WAVES.most) })

/** El vacío: cinco áreas más allá de la 15. Cada una se abre con una ofrenda. */
const echo = (id: string, name: string): Foe => ({ id, name: `el eco de ${name}` })
const empty = (at: number, hunt: Foe[], adventure: Foe[]): Area => ({ hunt, adventure, power: [2_120 + 180 * at, 2_230 + 180 * at], drop: 'escama' })
export const VOID: readonly Area[] = [
  empty(0, [echo('lobo', 'un lobo'), echo('zombi', 'un zombi'), echo('sirena', 'una sirena')], [echo('ogro', 'un ogro'), echo('golem', 'un gólem')]),
  empty(1, [echo('unicornio', 'un unicornio'), echo('robot', 'un robot'), echo('bruja', 'una bruja')], [echo('mamut', 'un mamut'), echo('hidra', 'una hidra')]),
  empty(2, [echo('demonio', 'un demonio'), echo('medusa', 'una medusa'), echo('arpia', 'una arpía')], [echo('kraken', 'un kraken'), echo('quimera2', 'un grifo')]),
  empty(3, [echo('yeti', 'un yeti'), echo('momia', 'una momia'), echo('magma', 'una baba de magma')], [echo('golem5', 'una esfinge'), echo('ogro6', 'un titán')]),
  empty(4, [echo('androide', 'un androide'), echo('doble', 'un caballero del tiempo'), echo('paradoja', 'una medusa del vacío')], [echo('kraken3', 'un devorador de estrellas'), echo('ogro7', 'un coloso')]),
]
export const voidCost = (k: number): { coins: number; items: Items } => ({ coins: 50_000_000 * k, items: { ultra: k, escama: 20 * k } })
/** Pelear en el vacío a veces deja una moneda épica. */
export const VOID_EPIC = 0.02

/** Desde el área 15 el viaje en el tiempo trae además uno de estos. */
export const TRAVEL_GIFTS = {
  cajas: { label: '3 cajas extremas', icon: 'caja4' },
  pociones: { label: '100 pociones', icon: 'pocion' },
  jugos: { label: 'Conservar los jugos', icon: 'jugo' },
  epicas: { label: '15 monedas épicas más', icon: 'epica' },
} as const
export type TravelGift = keyof typeof TRAVEL_GIFTS
export const isTravelGift = (gift: unknown): gift is TravelGift => typeof gift === 'string' && Object.hasOwn(TRAVEL_GIFTS, gift)

/** Cazar en pareja: la pareja ayuda con parte de su fuerza y se lleva una parte de lo ganado. */
export const WED = { price: 100_000, help: 0.1, more: 1.1, share: 0.25 } as const
