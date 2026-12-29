/**
 * Los artefactos que se arman con piezas de lugares fijos, como en Epic RPG: ocho piden haber viajado en el tiempo y
 * cuatro salen en las fiestas. Los seis de `finds.ts` son los primeros. Corre también en el servidor.
 */
import type { Item } from './world.ts'

type Relic = { label: string; gives: string; feast?: string; parts: readonly string[] }
export const RELICS = {
  galera: { label: 'Galera', gives: 'Abre el trueque del día, en el Taller: vale el doble y crece con los viajes', parts: ['Cazando en las áreas 3 y 5', 'En la aventura, en las áreas 3 y 5', 'Cambiando en el Taller'] },
  sortija: { label: 'Sortija de monedas', gives: 'El banco suma hasta 30% de experiencia y hasta 10% de chance de hallazgos dobles', parts: ['Vendiendo, más cuanto más vale', 'Ganando en el tragamonedas', 'Comprando cajas en la Tienda'] },
  sarten: { label: 'Sartén de oro', gives: 'Conserva un jugo al viajar, y una vez por día renueva las pociones en uso', parts: ['Subiendo de nivel', 'Cocinando'] },
  maestra: { label: 'Llave maestra', gives: 'Saltea un dragón del 11 al 14 en cada viaje, si ya lo venció antes', parts: ['Venciendo dragones del 1 al 9', 'En la aventura, del área 11 a la 15', 'Encantando, más con las formas caras'] },
  bolsillo: { label: 'Reloj de bolsillo', gives: 'Las pociones duran el doble y las esperas bajan de 1% a 5%, según los viajes', parts: ['Recibiendo mascotas del paseo', 'Viajando en el tiempo', 'Fabricando equipo de nivel 20 o más', 'En el premio de la semana', 'En la aventura, en el vacío'] },
  tomo: { label: 'Tomo del vacío', gives: 'El doble de combustible, y lo que aporta al vacío vale 25% más', parts: ['Calabozo 4 de la GALAXIA', 'Calabozo 8 de la GALAXIA', 'Calabozo 12 de la GALAXIA', 'Calabozo 16 de la GALAXIA', 'Calabozo 20 de la GALAXIA'] },
  picota: { label: 'Pico brillante', gives: 'Minar trae 2,5 veces más', parts: ['Un lobo dorado, cazando en las áreas 1 y 2', 'Un zombi de rubí, en las áreas 3 y 4', 'Un unicornio de diamante, en las áreas 5 y 6', 'Una sirena de esmeralda, en las áreas 7 y 8', 'Un robot de zafiro, en las áreas 9 y 10'] },
  mazo: { label: 'Caja de naipes', gives: 'La mano del día paga 2,5 veces más', parts: ['Con un par o algo mejor en la mano del día', 'Con las cinco cartas de la mano en la baraja', 'Con una escalera o algo mejor', 'Terminando cualquier mano'] },
  dientes: { label: 'Dientes de vampiro', gives: '5% más de hallazgos al pelear, y el doble de calabazas', feast: 'brujas', parts: ['Peleando en la Noche de brujas', 'Trabajando en la Noche de brujas', 'Cambiando calabazas'] },
  cinturon: { label: 'Cinturón navideño', gives: '5% más de cajas al pelear, y el doble de copos y adornos en los regalos', feast: 'navidad', parts: ['Venciendo al Dragón de Caramelo', 'Abriendo regalos de Navidad, más con los mejores'] },
  anteojos: { label: 'Anteojos de sol', gives: '5% de chance de quedar como nuevo al pelear, y el doble de cocos', feast: 'verano', parts: ['Terminando las tres olas del surf', 'Tomando tragos de colores'] },
  bombones: { label: 'Caja de bombones', gives: 'Cazar espera 2% menos, y el doble de corazones', feast: 'amor', parts: ['Peleando en Los enamorados', 'Trabajando en Los enamorados', 'Cambiando corazones'] },
  mascara: { label: 'Máscara de conejo', gives: '10% más de chance de encontrar mascotas, y el doble de huevos', feast: 'pascua', parts: ['Peleando en Pascua', 'Trabajando en Pascua', 'Cambiando huevos'] },
} as const satisfies Record<string, Relic>
export type RelicId = keyof typeof RELICS
export const RELIC_NAMES = Object.keys(RELICS) as RelicId[]
type Holder = { parts?: Record<string, number> }
export const partKey = (id: RelicId, i: number) => `${id}-${i}`
export const partsOf = (game: Holder, id: RelicId) => RELICS[id].parts.filter((_, i) => game.parts?.[partKey(id, i)]).length
export const hasRelic = (game: Holder, id: RelicId) => partsOf(game, id) === RELICS[id].parts.length
export const feastRelic = (feast: string) => RELIC_NAMES.find(id => (RELICS[id] as Relic).feast === feast) ?? null
type Finder = { parts: Record<string, number>; travels: number }
/** Guarda la pieza si le falta. Las que no son de fiesta piden haber viajado en el tiempo. */
export function givePart<G extends Finder>(game: G, id: RelicId, i: number): G {
  const key = partKey(id, i)
  return game.parts[key] || (!(RELICS[id] as Relic).feast && !game.travels) ? game : { ...game, parts: { ...game.parts, [key]: 1 } }
}
/** Una pieza que puede salir: cuál y con qué chance. */
export type Chance = readonly [RelicId, number, number]
/** Prueba las que faltan, en orden, y deja a lo sumo una. Sin nada que buscar no gasta azar. */
export function seek<G extends Finder>(game: G, chances: readonly Chance[], random: () => number): G {
  for (const [id, i, chance] of chances) {
    const next = chance > 0 ? givePart(game, id, i) : game
    if (next !== game && random() < chance) return next
  }
  return game
}
/** Los que brillan, cada uno en sus dos áreas. */
export const SHINY = ['lobo', 'zombi', 'unicornio', 'sirena', 'robot'] as const
/** Las piezas que se tienen ahora y antes no. */
export const newParts = (before: Holder, now: Holder) => RELIC_NAMES.flatMap(id => RELICS[id].parts.flatMap((_, i) => (now.parts?.[partKey(id, i)] && !before.parts?.[partKey(id, i)] ? [{ id, i, built: hasRelic(now, id) }] : [])))

/** Lo que hace cada uno, en números. */
export const RELIC = { bank: 0.3, double: 0.1, offering: 1.25, mine: 2.5, hand: 2.5, drops: 1.05, boxes: 1.05, hunt: 0.98, pets: 1.1 } as const
/** Cuánto acorta las esperas el reloj de bolsillo: 1%, y 1% más cada dos viajes, hasta 5%. */
export const watchCut = (game: Holder & { travels: number }) => (hasRelic(game, 'bolsillo') ? Math.min(5, 1 + Math.floor(game.travels / 2)) / 100 : 0)

/** El trueque de cada día: seis que se turnan, y lo que da vale el doble. */
export const BARTERS: readonly { give: Item; n: number; get: Item; m: number }[] = [
  { give: 'manzana', n: 1, get: 'papa', m: 2 }, { give: 'dorado', n: 10, get: 'manzana', m: 2 }, { give: 'banana', n: 1, get: 'zanahoria', m: 8 },
  { give: 'papa', n: 5, get: 'banana', m: 2 }, { give: 'ojo', n: 15, get: 'cuerno', m: 8 }, { give: 'rubi', n: 1, get: 'banana', m: 10 },
]
export const barterAt = (day: number) => BARTERS[((day % BARTERS.length) + BARTERS.length) % BARTERS.length]!
export const barterMost = (travels: number) => 20 + 2 * travels
