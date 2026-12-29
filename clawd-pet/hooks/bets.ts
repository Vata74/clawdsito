/** Las apuestas, con monedas del juego. Corre también en el servidor, que pone el azar. */
export const BETS = {
  cara: { label: 'Cara o cruz', icon: 'moneda', about: 'Paga el doble', pick: ['Cara', 'Cruz'] },
  dados: { label: 'Dados', icon: 'dado', about: 'Dos dados contra dos: el mayor paga el doble', pick: ['Tirar'] },
  vasos: { label: 'Vasos', icon: 'vaso', about: 'La moneda está en uno de tres: paga 2,8 veces', pick: ['1', '2', '3'] },
  rueda: { label: 'Tragamonedas', icon: 'cereza', about: 'Tres iguales pagan 11 veces; dos devuelven la apuesta', pick: ['Girar'] },
  suerte: { label: 'Rueda de la suerte', icon: 'rueda', about: 'Para en uno de diez lugares y paga hasta 4 veces', pick: ['Girar'] },
} as const
/** Lo que paga cada lugar de la rueda. */
export const WHEEL = [0, 0.5, 0, 2, 0, 1, 0, 1.5, 0.5, 4] as const
export type Bet = keyof typeof BETS
export const isBet = (game: unknown): game is Bet => typeof game === 'string' && Object.hasOwn(BETS, game)
/** Lo más que se puede apostar de una vez. */
export const betCap = (area: number) => 1_000 * area ** 2
export const betSizes = (area: number) => [0.1, 0.5, 1].map(part => Math.round(betCap(area) * part))
export const REEL = ['Cereza', 'Rubí', 'Banana', 'Campana', 'Siete'] as const
const die = (random: () => number, sides: number) => Math.min(sides - 1, Math.floor(random() * sides))
/** `back`: lo que vuelve, con la apuesta incluida. `choice`: cuál de `pick`. */
export function playBet(kind: Bet, bet: number, choice: number, random: () => number): { back: number; text: string } {
  if (kind === 'cara') {
    const side = die(random, 2)
    return { back: side === choice ? 2 * bet : 0, text: `Salió ${BETS.cara.pick[side]!.toLowerCase()}` }
  }
  if (kind === 'dados') {
    const [a, b, c, d] = Array.from({ length: 4 }, () => 1 + die(random, 6)) as [number, number, number, number]
    return { back: a + b > c + d ? 2 * bet : a + b === c + d ? bet : 0, text: `${a} y ${b} contra ${c} y ${d}` }
  }
  if (kind === 'vasos') {
    const at = die(random, 3)
    return { back: at === choice ? Math.round(2.8 * bet) : 0, text: `Estaba en el vaso ${at + 1}` }
  }
  if (kind === 'suerte') {
    const pays = WHEEL[die(random, WHEEL.length)]!
    return { back: Math.round(pays * bet), text: pays ? `Paró en ${String(pays).replace('.', ',')} ${pays === 1 ? 'vez' : 'veces'} la apuesta` : 'Paró en nada' }
  }
  const reel = Array.from({ length: 3 }, () => REEL[die(random, REEL.length)]!)
  const kinds = new Set(reel).size
  return { back: kinds === 1 ? 11 * bet : kinds === 2 ? bet : 0, text: reel.join(', ') }
}
/** Dados contra un amigo: dos cada uno. Si empatan se vuelve a tirar. */
export function rollOff(random: () => number): [number[], number[]] {
  const two = () => [1 + die(random, 6), 1 + die(random, 6)]
  for (let i = 0; i < 20; i++) {
    const [a, b] = [two(), two()]
    if (a[0]! + a[1]! !== b[0]! + b[1]!) return [a, b]
  }
  return [[6, 6], [1, 1]]
}
/** Una mano de veintiuno a medias: las cartas de la casa se tiran recién cuando Clawd se planta. */
export type Table = { bet: number; mine: number[]; house: number[] }
/** 1 es un as; 11 a 13 valen diez. */
export const cardText = (card: number) => ({ 1: 'A', 11: 'J', 12: 'Q', 13: 'K' } as Record<number, string>)[card] ?? String(card)
export function handOf(cards: readonly number[]): number {
  const sum = cards.reduce((a, c) => a + Math.min(10, c), 0)
  return cards.includes(1) && sum <= 11 ? sum + 10 : sum
}
const deal = (random: () => number) => 1 + die(random, 13)
export const asTable = (t: any): Table | null => {
  const cards = (list: unknown): number[] => (Array.isArray(list) ? list.filter(c => Number.isInteger(c) && c >= 1 && c <= 13).slice(0, 12) : [])
  return t && Number.isInteger(t.bet) && t.bet > 0 && cards(t.mine).length > 1 && cards(t.house).length ? { bet: t.bet, mine: cards(t.mine), house: cards(t.house) } : null
}
export const newTable = (bet: number, random: () => number): Table => ({ bet, mine: [deal(random), deal(random)], house: [deal(random)] })
/** Pedir otra o plantarse; `back` es null si la mano sigue. */
export function playTable(table: Table, stand: boolean, random: () => number): { table: Table; back: number | null; text: string } {
  if (!stand) {
    const next = { ...table, mine: [...table.mine, deal(random)] }
    return { table: next, back: handOf(next.mine) > 21 ? 0 : null, text: `Se pasó con ${handOf(next.mine)}` }
  }
  const house = [...table.house]
  while (handOf(house) < 17) house.push(deal(random))
  const [a, b] = [handOf(table.mine), handOf(house)]
  return { table: { ...table, house }, back: b > 21 || a > b ? 2 * table.bet : a === b ? table.bet : 0, text: `${a} contra ${b}` }
}
