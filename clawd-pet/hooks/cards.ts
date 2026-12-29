/**
 * La baraja y la mano de cartas de cada día, con las manos, las chances de premio y las cartas redondas de
 * Epic RPG. Los premios están pasados a lo que hay en este juego. Corre también en el servidor, que pone el azar.
 */
import { EXTRAS, SETS } from './finds.ts'

// --- rarezas ---
export const RARITIES = [
  { id: 'comun', label: 'Común', many: 'comunes', color: '#a9a89d' }, { id: 'poco', label: 'Poco común', many: 'poco comunes', color: '#77c36b' },
  { id: 'rara', label: 'Rara', many: 'raras', color: '#4f9be8' }, { id: 'epica', label: 'Épica', many: 'épicas', color: '#b06be0' },
  { id: 'omega', label: 'Omega', many: 'omega', color: '#ef8f3a' }, { id: 'divina', label: 'Divina', many: 'divinas', color: '#efc84a' },
  { id: 'vacio', label: 'Del vacío', many: 'del vacío', color: '#8c6fc9' }, { id: 'eterna', label: 'Eterna', many: 'eternas', color: '#e0687a' },
] as const
/** Más arriba el área, más rara la carta. */
const areaRarity = (i: number) => (i < 2 ? 0 : i < 5 ? 1 : i < 8 ? 2 : i < 11 ? 3 : i < 14 ? 4 : 5)
const RARITY = new Map<string, number>([
  ...SETS.flatMap((set, i) => set.map(id => [id, areaRarity(i)] as const)), ...EXTRAS.flatMap(set => set.cards.map(([id, , rarity]) => [id, rarity] as const)),
])
export const rarityOf = (id: string) => RARITY.get(id) ?? 0
type Held = { cards: Record<string, number>; spent: Record<string, number>; deck: number[] }
/** Lo que queda de una carta para armar la baraja: en el álbum no se pierde. */
export const looseOf = (game: Pick<Held, 'cards' | 'spent'>, id: string) => Math.max(0, (game.cards[id] ?? 0) - (game.spent[id] ?? 0))
export const looseBy = (game: Pick<Held, 'cards' | 'spent'>) => {
  const out = RARITIES.map(() => 0)
  for (const id of Object.keys(game.cards)) if (RARITY.has(id)) out[rarityOf(id)]! += looseOf(game, id)
  return out
}

// --- la baraja: 0 a 51, el número por cuatro más el palo; 52 es el comodín ---
export const JOKER = 52
export const SUITS = ['♠', '♥', '♦', '♣'] as const
export const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'] as const
export const rankOf = (card: number) => Math.floor(card / 4)
export const suitOf = (card: number) => card % 4
export const pokerText = (card: number) => (card === JOKER ? 'Comodín' : `${RANKS[rankOf(card)]}${SUITS[suitOf(card)]}`)
export const FORGE = 3
const at = <T>(list: readonly T[], random: () => number): T => list[Math.min(list.length - 1, Math.floor(random() * list.length))]!
/** Tres cartas de la misma rareza hacen una de la baraja que falte; cuanto más raras, más alta suele ser. */
export function forgeCard<G extends Held>(game: G, rarity: number, random: () => number): { game: G; made: number } | null {
  if (!RARITIES[rarity] || looseBy(game)[rarity]! < FORGE || game.deck.length >= 52) return null
  const spent = { ...game.spent }
  // primero se van las más repetidas
  for (let i = 0; i < FORGE; i++) {
    const [id] = Object.keys(game.cards).filter(x => RARITY.has(x) && rarityOf(x) === rarity).sort((a, b) => looseOf({ ...game, spent }, b) - looseOf({ ...game, spent }, a))
    spent[id!] = (spent[id!] ?? 0) + 1
  }
  const center = (12 * rarity) / (RARITIES.length - 1)
  const left = Array.from({ length: 52 }, (_, card) => card).filter(card => !game.deck.includes(card)).map(card => [card, 1 / (1 + ((rankOf(card) - center) / 2) ** 2)] as const)
  let luck = random() * left.reduce((sum, [, w]) => sum + w, 0)
  const made = (left.find(([, w]) => (luck -= w) < 0) ?? left.at(-1)!)[0]
  return { made, game: { ...game, spent, deck: [...game.deck, made].sort((a, b) => a - b) } }
}

// --- la mano ---
export const HAND = { start: 2, most: 5, base: 0.15, each: 0.17, coins: 400 } as const
export type Hand = { cards: number[]; gone: number[] }
const draw = (out: readonly number[], random: () => number) => at(Array.from({ length: 53 }, (_, card) => card).filter(card => !out.includes(card)), random)
export function dealHand(random: () => number): Hand {
  const first = draw([], random)
  return { cards: [first, draw([first], random)], gone: [] }
}
/** Un turno: cambia la carta `i`, o ninguna, y siempre llega una más. Las cambiadas no vuelven. */
export function turnHand({ cards, gone }: Hand, i: number | null, random: () => number): Hand | null {
  if (cards.length >= HAND.most || (i !== null && cards[i] === undefined)) return null
  const next = [...cards]
  const out = i === null ? gone : [...gone, cards[i]!]
  if (i !== null) next[i] = draw([...cards, ...out], random)
  return { cards: [...next, draw([...next, ...out], random)], gone: out }
}
type Prize = { coins: number; rings?: number; box3?: number; box4?: number; epic?: number; rounds?: number }
/** Lo que paga cada mano entera, de la mejor a la peor. `coins`: por 400 y por el área al cuadrado. Las redondas de las tres de abajo son propias: si no, casi no se verían. */
export const HANDS = {
  ases: { label: 'Ases y comodín', how: 'Los cuatro ases y el comodín', prize: { coins: 500, box4: 10, epic: 100, rounds: 20 } },
  realRoja: { label: 'Escalera real de corazones', how: '10, J, Q, K y A de corazones', prize: { coins: 300, box4: 6, epic: 50, rounds: 15 } },
  real: { label: 'Escalera real', how: '10, J, Q, K y A del mismo palo', prize: { coins: 200, box4: 4, epic: 30, rounds: 10 } },
  gala: { label: 'Gala de ases', how: 'Los cuatro ases', prize: { coins: 120, box4: 3, epic: 20, rounds: 5 } },
  color: { label: 'Escalera de color', how: 'Cinco seguidas del mismo palo', prize: { coins: 100, box4: 2, box3: 3, epic: 15, rounds: 5 } },
  poker: { label: 'Póker', how: 'Cuatro iguales', prize: { coins: 60, box3: 3, epic: 8, rounds: 3 } },
  full: { label: 'Full', how: 'Tres iguales y un par', prize: { coins: 40, box3: 2, epic: 5, rounds: 3 } },
  reyes: { label: 'Juego de reyes', how: 'Par de K y par de Q', prize: { coins: 36, box3: 2, epic: 5, rounds: 2 } },
  palo: { label: 'Color', how: 'Cinco del mismo palo', prize: { coins: 30, box3: 1, epic: 4, rounds: 2 } },
  fortaleza: { label: 'Fortaleza', how: 'A, 2, 3, 4 y 5', prize: { coins: 24, rings: 20, epic: 3, rounds: 1 } },
  escalera: { label: 'Escalera', how: 'Cinco seguidas', prize: { coins: 20, rings: 18, epic: 3, rounds: 1 } },
  trio: { label: 'Trío', how: 'Tres iguales', prize: { coins: 12, rings: 12, epic: 2, rounds: 1 } },
  dobles: { label: 'Doble par', how: 'Dos pares', prize: { coins: 8, rings: 8, epic: 1, rounds: 0.6 } },
  par: { label: 'Par', how: 'Dos iguales', prize: { coins: 4, rings: 4, rounds: 0.3 } },
  nada: { label: 'Nada', how: 'Cualquier otra', prize: { coins: 1, rings: 1 } },
} as const satisfies Record<string, { label: string; how: string; prize: Prize }>
export type HandId = keyof typeof HANDS
/** Lo que suma el número de las cartas que se repiten: de 10% con los 2 a 70% con los ases. */
const rankBonus = (rank: number) => 0.1 + 0.05 * rank
export function judge(cards: readonly number[]): { id: HandId; bonus: number } {
  const plain = cards.filter(card => card !== JOKER)
  const groups = new Map<number, number>()
  for (const card of plain) groups.set(rankOf(card), (groups.get(rankOf(card)) ?? 0) + 1)
  const same = [...groups].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1])
  const weight = same.reduce((sum, [, n]) => sum + n - 1, 0)
  const bonus = weight ? same.reduce((sum, [rank, n]) => sum + rankBonus(rank) * (n - 1), 0) / weight : 0
  const [most = 1, next = 1] = same.map(([, n]) => n)
  const ranks = [...groups.keys()].sort((a, b) => a - b)
  const suited = plain.length === 5 && plain.every(card => suitOf(card) === suitOf(plain[0]!))
  const low = ranks.join() === '0,1,2,3,12'
  const run = ranks.length === 5 && (low || ranks[4]! - ranks[0]! === 4)
  if (most === 4) return { bonus, id: same[0]![0] !== 12 ? 'poker' : cards.includes(JOKER) ? 'ases' : 'gala' }
  if (suited && run) return { bonus: 0, id: ranks[0] !== 8 ? 'color' : suitOf(plain[0]!) === 1 ? 'realRoja' : 'real' }
  if (most === 3) return { bonus, id: next === 2 ? 'full' : 'trio' }
  if (suited) return { bonus: 0, id: 'palo' }
  if (run) return { bonus: 0, id: low ? 'fortaleza' : 'escalera' }
  if (most === 2 && next === 2) return { bonus, id: groups.get(11) === 2 && groups.get(10) === 2 ? 'reyes' : 'dobles' }
  return { bonus, id: most === 2 ? 'par' : 'nada' }
}
/** Qué parte del premio entero toca: cada carta propia en la mano suma. */
export const shareOf = (own: number, bonus: number) => (HAND.base + HAND.each * own) * (1 + bonus)
export const ownIn = (cards: readonly number[], deck: readonly number[]) => cards.filter(card => deck.includes(card)).length
export type Won = { id: HandId; own: number; share: number; coins: number; rings: number; box3: number; box4: number; epic: number; rounds: number }
/** El premio. Lo que no llega a uno entero sale por suerte: 0,4 cajas son 40% de chance de una. */
export function handPrize(cards: readonly number[], deck: readonly number[], area: number, random: () => number, times = 1): Won {
  const { id, bonus } = judge(cards)
  const own = ownIn(cards, deck)
  const share = shareOf(own, bonus)
  const prize: Prize = HANDS[id].prize
  const some = (n = 0) => (n ? Math.floor(n * share * times + random()) : 0)
  return { id, own, share, coins: Math.round(prize.coins * HAND.coins * area ** 2 * share * times), rings: some(prize.rings), box3: some(prize.box3), box4: some(prize.box4), epic: some(prize.epic), rounds: some(prize.rounds) }
}

// --- cartas redondas ---
/** A mano: cinco minutos con casi nada de espera. O muchas jugadas de una sola cosa. */
export const ROUND = { ms: 5 * 60_000, waits: 0.1, boxes: 4.5, drops: 4.5, work: 6, most: 12, auto: { aventura: 10, trabajo: 60 } } as const
/** Las esperas que acorta. */
export const QUICK = ['cazar', 'aventura', 'trabajo', 'cultivar', 'entrenar'] as const
export const isQuick = (what: string) => (QUICK as readonly string[]).includes(what)
