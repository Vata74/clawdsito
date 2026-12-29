/** Los gremios: hasta diez amigos que suman puntos asaltando y cobran juntos cada semana. Corre también en el servidor. */
export const GUILD = { cost: 5_000, most: 10, area: 2 } as const
/** Los puntos por integrante que pide cada premio de la semana, y sus monedas épicas. */
export const GOALS = [{ each: 40, epic: 1 }, { each: 100, epic: 2 }, { each: 180, epic: 4 }] as const
/** La semana va de lunes a domingo, en hora argentina. */
export const weekOf = (now: number) => Math.floor(((now - 3 * 3_600_000) / 86_400_000 + 3) / 7)
export const weekEnds = (now: number) => ((weekOf(now) + 1) * 7 - 3) * 86_400_000 + 3 * 3_600_000
export const goalOf = (i: number, members: number) => GOALS[i]!.each * Math.max(1, members)
export const goalsMet = (points: number, members: number) => GOALS.filter((_, i) => points >= goalOf(i, members)).length
/** Los anillos que deja cada premio de la semana; asaltar o reforzar deja uno. */
export const RINGS = [2, 4, 6] as const
export const RING_SHOP = [
  { id: 'pociones', label: '5 pociones', icon: 'pocion', price: 3, about: 'Llenan la vida' },
  { id: 'cria', label: 'Establo libre', icon: 'caballo', price: 8, about: 'Se puede criar el caballo ya mismo' },
  { id: 'caja2', label: 'Caja muy rara', icon: 'caja2', price: 12, about: 'Sin límite de nivel ni espera' },
  { id: 'carta', label: 'Carta nueva', icon: 'carta', price: 15, about: 'Una que falte, de un área abierta' },
  { id: 'caja3', label: 'Caja épica', icon: 'caja3', price: 25, about: 'Sin límite de nivel ni espera' },
  { id: 'cepillo', label: 'Cepillo', icon: 'cepillo', price: 40, about: 'Para siempre: cada mimo a una mascota vale por dos' },
] as const
/** El sigilo, de 0 a 95: el porcentaje que el gremio se salva de perder cuando lo asaltan. */
export const SIGIL_TOP = 95
export const sigilGain = (sigil: number, random: () => number) => Math.min(SIGIL_TOP - sigil, 1 + Math.round((4 + 6 * random()) * (1 - sigil / SIGIL_TOP)))
/** Lo que pierde un gremio asaltado: hasta la mitad del golpe, y nunca un premio al que ya llegó. */
export function raidLoss(hit: number, points: number, members: number, sigil: number): number {
  const met = goalsMet(points, members)
  return Math.max(0, Math.min(Math.round((hit / 2) * (1 - sigil / 100)), points - (met ? goalOf(met - 1, members) : 0)))
}
export const guildLevel = (total: number) => Math.min(10, Math.floor(Math.sqrt(total / 150)))
/** `total`: los puntos de siempre, que le suben el nivel al gremio. */
export type GuildView = { id: number; name: string; owner: boolean; points: number; total: number; sigil: number; members: { id: number; nick: string; points: number }[]; invited: number[]; rivals: { name: string; points: number; mine: boolean }[] }
