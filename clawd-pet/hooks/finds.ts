/** Lo que se colecciona: cartas de monstruos y de casi todo lo demás, y seis artefactos que se arman con tres piezas. Corre también en el servidor. */
import { AREAS } from './world.ts'
type Kept = { cards: Record<string, number>; parts: Record<string, number>; area: number }
export const ARTIFACTS = {
  cafetera: { label: 'Cafetera eterna', gives: 'Trabajar espera 20% menos' },
  brujula: { label: 'Brújula vieja', gives: 'La aventura espera 20% menos' },
  colmillo: { label: 'Colmillo', gives: 'Cazar devuelve 5% de la vida' },
  lupa: { label: 'Lupa', gives: 'El doble de cajas al pelear' },
  herradura: { label: 'Herradura', gives: 'Carreras y torneos pagan 50% más' },
  engranaje: { label: 'Engranaje', gives: 'La galleta del tiempo adelanta 25 minutos' },
} as const
export type Artifact = keyof typeof ARTIFACTS
export const ARTIFACT_NAMES = Object.keys(ARTIFACTS) as Artifact[]
export const PIECES = 3
export const hasArtifact = (game: { parts: Record<string, number> }, id: Artifact) => (game.parts[id] ?? 0) >= PIECES
/** Las cartas de cada área: sus tres monstruos y los dos de la aventura. */
export const SETS = AREAS.map(a => [...a.hunt, ...a.adventure].map(f => f.id))
/** Las que no son de un área: [id, nombre, rareza]. El `x-` las separa de los monstruos. */
export const EXTRAS: readonly { label: string; icon: string; how: string; cards: readonly (readonly [string, string, number])[] }[] = [
  { label: 'Trabajo', icon: 'hacha', how: 'Trabajando y en la huerta', cards: [
    ['x-tronco', 'Tronco', 0], ['x-pez', 'Pez', 0], ['x-manzana', 'Manzana', 0], ['x-moneda', 'Moneda', 0], ['x-epico', 'Tronco épico', 1], ['x-dorado', 'Pez dorado', 1], ['x-banana', 'Banana', 1],
    ['x-papa', 'Papa', 1], ['x-zanahoria', 'Zanahoria', 1], ['x-pan', 'Pan', 1], ['x-super', 'Tronco súper', 2], ['x-rubi', 'Rubí', 2], ['x-mega', 'Tronco mega', 3], ['x-pezepico', 'Pez épico', 3], ['x-hiper', 'Tronco híper', 4], ['x-ultra', 'Tronco ultra', 5],
  ] },
  { label: 'Alquimia', icon: 'matraz', how: 'Preparando cada poción', cards: [['x-oro', 'Poción de oro', 2], ['x-mente', 'Poción de sabiduría', 2], ['x-suerte', 'Poción de la suerte', 3], ['x-hierro', 'Poción de hierro', 3], ['x-obrero', 'Poción de fuerza', 3],
    ['x-pBanana', 'Poción de banana', 0], ['x-pTriple', 'Poción triple', 0], ['x-pInversa', 'Poción invertida', 0], ['x-pPocion', 'Poción de poción', 0], ['x-pMonstruo', 'Poción de monstruo', 1], ['x-pChiquita', 'Poción chiquita', 1],
    ['x-pPelo', 'Poción de pelo líquido', 1], ['x-pJugo', 'Poción de jugo', 1], ['x-pMadera', 'Poción de madera', 2], ['x-pPeces', 'Poción de peces', 2], ['x-pEpica', 'Poción de monedas épicas', 2], ['x-pFrasco', 'Poción de frasco', 2],
    ['x-pAliento', 'Aliento de dragón', 3], ['x-pGalleta', 'Poción de galletitas', 3], ['x-pCajas', 'Poción de cajas', 3], ['x-pElectrica', 'Poción electrónica', 3], ['x-pReal', 'Poción del rey', 5], ['x-pVacio', 'Poción del vacío', 5], ['x-pSalto', 'Poción saltarina', 5], ['x-pTiempo', 'Poción del tiempo', 5],
  ] },
  { label: 'Cajas', icon: 'caja2', how: 'Abriendo cada caja', cards: [['x-caja0', 'Caja común', 0], ['x-caja1', 'Caja rara', 1], ['x-caja2', 'Caja muy rara', 2], ['x-caja3', 'Caja épica', 3], ['x-caja4', 'Caja extrema', 4]] },
  { label: 'Mascotas', icon: 'gato', how: 'Adoptando', cards: [['x-gato', 'Gato', 1], ['x-perro', 'Perro', 1], ['x-conejo', 'Conejo', 1], ['x-loro', 'Loro', 2], ['x-dragoncito', 'Dragoncito', 3]] },
  { label: 'Otro mundo', icon: 'nave', how: 'Peleando con la nave en un planeta', cards: [['marciano', 'Marciano', 3], ['babosa', 'Baba de plutonio', 3], ['gris', 'Gris', 3], ['cefalopodo', 'Cefalópodo de Neptuno', 4], ['coloso', 'Coloso de antimateria', 5], ['araneon', 'Araña de Saturno', 4]] },
  { label: 'El vacío', icon: 'vacio', how: 'Peleando en cada área del vacío', cards: [['x-vacio1', 'Vacío 1', 6], ['x-vacio2', 'Vacío 2', 6], ['x-vacio3', 'Vacío 3', 6], ['x-vacio4', 'Vacío 4', 6]] },
  { label: 'Eternas', icon: 'llama', how: 'Venciendo dragones eternos y calabozos cuánticos', cards: [['x-eterno', 'Dragón eterno', 7], ['x-cuantico', 'Dragón cuántico', 7]] },
]
const FOES = new Map(AREAS.flatMap(a => [...a.hunt, ...a.adventure]).map(f => [f.id, f.name] as const))
const NAMES = new Map([...FOES, ...EXTRAS.flatMap(set => set.cards.map(([id, name]) => [id, name] as const))])
export const CARDS_ALL = NAMES.size
export const cardName = (id: string) => { const name = (NAMES.get(id) ?? '').replace(/^una? /, ''); return name.charAt(0).toUpperCase() + name.slice(1) }
export const cardsOf = (game: Pick<Kept, 'cards'>) => [...NAMES.keys()].filter(id => game.cards[id]).length
export const setsOf = (game: Pick<Kept, 'cards'>) => SETS.filter(set => set.every(id => game.cards[id])).length
/** Cada área completa suma 2% de monedas al pelear. */
export const cardBoost = (game: Pick<Kept, 'cards'>) => 0.02 * setsOf(game)
export const FIND = { cazar: 0.04, aventura: 0.2, piece: { aventura: 0.05, mision: 0.08, dragon: 0.3 } } as const
export type Found = { card?: string; piece?: Artifact; built?: boolean; epic?: number }
/** Guarda una carta. La que completa un área trae 2 monedas épicas. */
export function addCard<G extends Kept & { epic: number }>(game: G, foe: string): { game: G; epic: number } {
  const next = { ...game, cards: { ...game.cards, [foe]: (game.cards[foe] ?? 0) + 1 } }
  const epic = 2 * (setsOf(next) - setsOf(game))
  return { epic, game: epic ? { ...next, epic: next.epic + epic } : next }
}
/** La chance de la carta de cada jugada que no es una pelea. */
const CHANCES: Record<string, number> = { trabajar: 0.03, cultivar: 0.03, alquimia: 0.25, abrir: 0.1, adoptar: 0.35, golpeEterno: 0.3, pasoGalaxia: 0.35 }
/** La carta `x-…` que puede dejar una jugada, si salió. */
export function findExtra<G extends Kept & { epic: number }>(game: G, act: string, what: string, random: () => number): { game: G; finds: Found } | null {
  const id = `x-${what}`
  const chance = CHANCES[act]
  return chance && NAMES.has(id) && random() < chance ? { game: addCard(game, id).game, finds: { card: id } } : null
}
/** Lo que se encuentra en una jugada que salió bien. */
export function findThings<G extends Kept & { epic: number; here?: number }>(game: G, from: 'cazar' | 'aventura' | 'mision' | 'dragon', foe: string, random: () => number): { game: G; finds: Found } | null {
  const finds: Found = {}
  let next = game
  // en el vacío la carta es del área, no del monstruo
  const card = (game.here ?? 0) > AREAS.length ? `x-vacio${game.here! - AREAS.length}` : foe
  if ((from === 'cazar' || from === 'aventura') && NAMES.has(card) && random() < FIND[from]) {
    const got = addCard(next, card)
    next = got.game
    finds.card = card
    if (got.epic) finds.epic = got.epic
  }
  const open = ARTIFACT_NAMES.filter(id => !hasArtifact(next, id))
  if (from !== 'cazar' && open.length && random() < FIND.piece[from]) {
    const piece = open[Math.min(open.length - 1, Math.floor(random() * open.length))]!
    next = { ...next, parts: { ...next.parts, [piece]: (next.parts[piece] ?? 0) + 1 } }
    finds.piece = piece
    if (hasArtifact(next, piece)) finds.built = true
  }
  return finds.card || finds.piece ? { game: next, finds } : null
}
