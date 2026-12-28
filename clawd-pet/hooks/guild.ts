/** Los gremios: hasta diez amigos que suman puntos asaltando y cobran juntos cada semana. Corre también en el servidor. */
export const GUILD = { cost: 5_000, most: 10, area: 2 } as const
/** Los puntos por integrante que pide cada premio de la semana, y sus monedas épicas. */
export const GOALS = [{ each: 40, epic: 1 }, { each: 100, epic: 2 }, { each: 180, epic: 4 }] as const
/** La semana va de lunes a domingo, en hora argentina. */
export const weekOf = (now: number) => Math.floor(((now - 3 * 3_600_000) / 86_400_000 + 3) / 7)
export const weekEnds = (now: number) => ((weekOf(now) + 1) * 7 - 3) * 86_400_000 + 3 * 3_600_000
export const goalOf = (i: number, members: number) => GOALS[i]!.each * Math.max(1, members)
export const goalsMet = (points: number, members: number) => GOALS.filter((_, i) => points >= goalOf(i, members)).length
export const guildLevel = (total: number) => Math.min(10, Math.floor(Math.sqrt(total / 150)))
/** `total`: los puntos de siempre, que le suben el nivel al gremio. */
export type GuildView = { id: number; name: string; owner: boolean; points: number; total: number; members: { id: number; nick: string; points: number }[]; invited: number[]; rivals: { name: string; points: number; mine: boolean }[] }
