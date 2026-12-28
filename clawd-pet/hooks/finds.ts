/** Lo que se colecciona: una carta por monstruo y seis artefactos que se arman con tres piezas. Corre también en el servidor. */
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
const NAMES = new Map(AREAS.flatMap(a => [...a.hunt, ...a.adventure]).map(f => [f.id, f.name] as const))
export const CARDS_ALL = NAMES.size
export const cardName = (id: string) => { const name = (NAMES.get(id) ?? '').replace(/^una? /, ''); return name.charAt(0).toUpperCase() + name.slice(1) }
export const cardsOf = (game: Kept) => [...NAMES.keys()].filter(id => game.cards[id]).length
export const setsOf = (game: Pick<Kept, 'cards'>) => SETS.filter(set => set.every(id => game.cards[id])).length
/** Cada área completa suma 2% de monedas al pelear. */
export const cardBoost = (game: Pick<Kept, 'cards'>) => 0.02 * setsOf(game)
export const FIND = { cazar: 0.04, aventura: 0.2, piece: { aventura: 0.05, mision: 0.08, dragon: 0.3 } } as const
export type Found = { card?: string; piece?: Artifact; built?: boolean; epic?: number }
/** Lo que se encuentra en una jugada que salió bien. Una carta que completa un área trae 2 monedas épicas. */
export function findThings<G extends Kept & { epic: number }>(game: G, from: 'cazar' | 'aventura' | 'mision' | 'dragon', foe: string, random: () => number): { game: G; finds: Found } | null {
  const finds: Found = {}
  let next = game
  if ((from === 'cazar' || from === 'aventura') && NAMES.has(foe) && random() < FIND[from]) {
    const before = setsOf(next)
    next = { ...next, cards: { ...next.cards, [foe]: (next.cards[foe] ?? 0) + 1 } }
    finds.card = foe
    if (setsOf(next) > before) { finds.epic = 2 * (setsOf(next) - before); next = { ...next, epic: next.epic + finds.epic } }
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
