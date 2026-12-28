/** La lotería: un sorteo por día entre todos los que juegan. Se lleva el pozo uno solo. Corre también en el servidor. */
const DAY = 86_400_000
const SHIFT = 19 * 3_600_000 // las 16 en Argentina: cae en horario de trabajo
/** `house`: lo que pone la casa si juegan dos o más. */
export const LOTTERY = { price: 500, most: 10, house: 5_000, epic: 2 } as const
export const roundOf = (now: number) => Math.floor((now - SHIFT) / DAY)
export const roundEnds = (now: number) => (roundOf(now) + 1) * DAY + SHIFT
export const potOf = (tickets: number, people: number) => tickets * LOTTERY.price + (people > 1 ? LOTTERY.house : 0)
/** Los boletos del sorteo `round`; `last` y `prize`: el último que ya se resolvió y lo que dejó. */
export type Lotto = { round: number; n: number; last: number; prize: number }
export type Draw = { round: number; winner: number; pot: number; people: number }
/** `last`: el sorteo anterior; `nick` va vacío si lo ganó alguien que no es amigo. */
export type LotteryView = { pot: number; people: number; last: { round: number; pot: number; people: number; nick: string; mine: boolean } | null }
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
export const asLotto = (raw: any): Lotto => ({ round: count(raw?.round), n: Math.min(LOTTERY.most, count(raw?.n)), last: count(raw?.last), prize: count(raw?.prize) })
export const ticketsOf = (lotto: Lotto, now: number) => (lotto.round === roundOf(now) ? lotto.n : 0)
/** Quién gana: cada boleto pesa lo mismo. */
export function drawWinner(entries: readonly { id: number; n: number }[], random: () => number): number {
  let at = random() * entries.reduce((sum, e) => sum + e.n, 0)
  for (const { id, n } of entries) if ((at -= n) < 0) return id
  return entries.at(-1)?.id ?? 0
}
