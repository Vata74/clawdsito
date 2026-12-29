/**
 * Las apuestas, con monedas del juego. Corre también en el servidor, que pone el azar. Los premios y las chances
 * son los de Epic RPG, y se cuentan como allá: lo que se gana, sin sumar la apuesta que vuelve.
 */
export const BETS = {
  cara: { label: 'Cara o cruz', icon: 'moneda', about: 'Acertar gana lo apostado. Si cae de canto, 5 veces eso', pick: ['Cara', 'Cruz'] },
  dados: { label: 'Dado', icon: 'dado', about: 'Del 1 al 3 se pierde, del 4 al 6 se gana. El 7 gana 10 veces lo apostado', pick: ['Tirar'] },
  vasos: { label: 'Vasos', icon: 'vaso', about: 'La moneda está en uno de tres. Acertar gana 1,75 veces lo apostado', pick: ['1', '2', '3'] },
  rueda: { label: 'Tragamonedas', icon: 'cereza', about: 'Tres iguales de cinco ganan hasta 2 veces lo apostado; las cinco, hasta 20', pick: ['Girar'] },
  suerte: { label: 'Rueda de la suerte', icon: 'rueda', about: 'El verde gana lo apostado y el violeta, 10 veces eso', pick: ['Girar'] },
} as const
/** Los dieciséis lugares de la rueda. `wins`: lo que se gana o se pierde, en apuestas. */
const TILES = {
  azul: { name: 'azul', color: '#4f9be8', wins: -1 },
  marron: { name: 'marrón', color: '#8a5a3a', wins: -0.9 },
  naranja: { name: 'naranja', color: '#ef8f3a', wins: -0.75 },
  rojo: { name: 'rojo, con una poción de regalo', color: '#e0484d', wins: -1, gift: 'pocion' },
  amarillo: { name: 'amarillo, con un boleto de regalo', color: '#efc84a', wins: -1, gift: 'boleto' },
  verde: { name: 'verde', color: '#3fb27f', wins: 1 },
  violeta: { name: 'violeta', color: '#b06be0', wins: 10 },
} as const
export type Gift = 'pocion' | 'boleto'
export const WHEEL: readonly { name: string; color: string; wins: number; gift?: Gift }[] = [
  'azul', 'marron', 'naranja', 'verde', 'azul', 'marron', 'naranja', 'rojo', 'azul', 'marron', 'naranja', 'violeta', 'azul', 'marron', 'naranja', 'amarillo',
].map(id => TILES[id as keyof typeof TILES])
export type Bet = keyof typeof BETS
export const isBet = (game: unknown): game is Bet => typeof game === 'string' && Object.hasOwn(BETS, game)
/** Lo más que se puede apostar de una vez. */
export const betCap = (area: number) => 1_000 * area ** 2
export const betSizes = (area: number) => [0.1, 0.5, 1].map(part => Math.round(betCap(area) * part))
/** Lo que gana cada figura del tragamonedas con tres, cuatro y cinco iguales. */
export const REEL = { Siete: [2, 5.5, 20], Rubí: [1.75, 4.8125, 17.5], Campana: [1.5, 4.125, 15], Cereza: [1.25, 3.4375, 12.5], Banana: [1, 2.75, 10] } as const
/** Lo que gana cada cara del dado, y cada cuánto sale: Epic RPG no dice sus chances, estas son propias. */
export const DIE = [[-1, 0.2], [-0.5, 0.17], [-0.25, 0.17], [0.25, 0.16], [0.5, 0.15], [1, 0.148], [10, 0.002]] as const
const die = (random: () => number, sides: number) => Math.min(sides - 1, Math.floor(random() * sides))
/** `back`: lo que vuelve, con la apuesta incluida. `choice`: cuál de `pick`. `spot`: dónde paró la rueda. */
export function playBet(kind: Bet, bet: number, choice: number, random: () => number): { back: number; text: string; spot?: number; gift?: Gift } {
  const backFor = (wins: number) => bet + Math.floor(wins * bet)
  if (kind === 'cara') {
    const luck = random()
    if (luck >= 0.99) return { back: backFor(5), text: 'Cayó de canto' }
    const side = luck < 0.45 ? choice : 1 - choice
    return { back: side === choice ? backFor(1) : 0, text: `Salió ${BETS.cara.pick[side === 0 ? 0 : 1].toLowerCase()}` }
  }
  if (kind === 'dados') {
    let luck = random()
    const face = DIE.findIndex(([, odds]) => (luck -= odds) < 0)
    const at = face < 0 ? 0 : face
    return { back: backFor(DIE[at]![0]), text: `Salió un ${at + 1}` }
  }
  if (kind === 'vasos') {
    const at = die(random, 3)
    return { back: at === choice ? backFor(1.75) : 0, text: `Estaba en el vaso ${at + 1}` }
  }
  if (kind === 'suerte') {
    const spot = die(random, WHEEL.length)
    const { name, wins, gift } = WHEEL[spot]!
    return { back: backFor(wins), text: `Paró en ${name}`, spot, ...(gift && { gift }) }
  }
  const names = Object.keys(REEL) as (keyof typeof REEL)[]
  const reel = Array.from({ length: 5 }, () => names[die(random, names.length)]!)
  const best = names.map(name => ({ name, n: reel.filter(r => r === name).length })).find(({ n }) => n >= 3)
  return { back: best ? backFor(REEL[best.name][best.n - 3]!) : 0, text: reel.join(', ') }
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
/**
 * El Dado gigante, con un pozo de todos: del 1 al 6 se lo lleva, y si no, la mitad de la apuesta se suma. Epic RPG
 * no dice cuántas caras tiene, solo que son menos con más apuesta y más con más pozo; acá, las que dejan lo mismo
 * que las otras apuestas: en promedio vuelve el 90%.
 */
export const GIANT = { area: 14, base: 1_000_000, wins: 6, least: 12 } as const
export const giantSides = (pot: number, bet: number) => Math.max(GIANT.least, Math.ceil((GIANT.wins * pot) / (0.9 * bet)))
export const rollGiant = (pot: number, bet: number, random: () => number) => {
  const sides = giantSides(pot, bet)
  const face = 1 + die(random, sides)
  return { sides, face, won: face <= GIANT.wins }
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
    if (handOf(next.mine) <= 21 && next.mine.length >= 7) return { table: next, back: 2 * table.bet, text: 'Siete cartas sin pasarse' }
    return { table: next, back: handOf(next.mine) > 21 ? 0 : null, text: `Se pasó con ${handOf(next.mine)}` }
  }
  const house = [...table.house]
  while (handOf(house) < 17) house.push(deal(random))
  const [a, b] = [handOf(table.mine), handOf(house)]
  return { table: { ...table, house }, back: b > 21 || a > b ? 2 * table.bet : a === b ? table.bet : 0, text: `${a} contra ${b}` }
}
