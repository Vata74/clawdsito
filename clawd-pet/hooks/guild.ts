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
  { id: 'cria', label: 'Establo libre', icon: 'caballo', price: 8, about: 'Se puede criar y correr con el caballo ya mismo' },
  { id: 'frasco', label: 'Frasco', icon: 'frasco', price: 10, about: 'Para la alquimia' },
  { id: 'caja2', label: 'Caja muy rara', icon: 'caja2', price: 12, about: 'Sin límite de nivel ni espera' },
  { id: 'carta', label: 'Carta nueva', icon: 'carta', price: 15, about: 'Una que falte, de un área abierta' },
  { id: 'silbato', label: 'Silbato', icon: 'huella', price: 20, about: 'Todas las mascotas vuelven del paseo ya mismo' },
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

/** Las tareas de la semana: se suma lo que hace cada integrante, y cada uno cobra los anillos. */
type Did = Record<string, number>
const sum = (done: Did, ...keys: string[]) => keys.reduce((n, key) => n + (done[key] ?? 0), 0)
export const TASKS = {
  cazar: { label: 'Cazar', icon: 'pelea', each: 100, of: (d: Did) => sum(d, 'cazar') },
  aventura: { label: 'Salir de aventura', icon: 'aventura', each: 12, of: (d: Did) => sum(d, 'aventura') },
  trabajar: { label: 'Trabajar', icon: 'hacha', each: 60, of: (d: Did) => sum(d, 'talar', 'pescar', 'recoger', 'minar') },
  abrir: { label: 'Abrir cajas', icon: 'caja1', each: 8, of: (d: Did) => sum(d, 'abrir') },
  acierto: { label: 'Entrenar bien', icon: 'reloj', each: 20, of: (d: Did) => sum(d, 'acierto') },
  dueloGanado: { label: 'Ganar duelos', icon: 'espada', each: 3, of: (d: Did) => sum(d, 'dueloGanado') },
  mision: { label: 'Cumplir misiones', icon: 'mision', each: 4, of: (d: Did) => sum(d, 'mision') },
  cultivar: { label: 'Plantar', icon: 'semilla', each: 8, of: (d: Did) => sum(d, 'cultivar') },
  paseo: { label: 'Recibir mascotas del paseo', icon: 'huella', each: 5, of: (d: Did) => sum(d, 'paseo') },
  evento: { label: 'Estar en eventos', icon: 'estrella', each: 3, of: (d: Did) => sum(d, 'evento') },
  dragones: { label: 'Vencer dragones', icon: 'dragon', each: 1, of: (d: Did) => sum(d, ...Array.from({ length: 16 }, (_, i) => `calabozo${i + 1}`)) },
} as const
export type Task = keyof typeof TASKS
export const TASK = { many: 3, rings: 5, total: 20 } as const
const TASK_NAMES = Object.keys(TASKS) as Task[]
export const isTask = (id: unknown): id is Task => typeof id === 'string' && Object.hasOwn(TASKS, id)
/** Las tres de un gremio en una semana: siempre distintas entre sí. */
export const tasksOf = (guild: number, week: number): Task[] => Array.from({ length: TASK.many }, (_, i) => TASK_NAMES[(((week * 5 + guild * 3 + i * 4) % TASK_NAMES.length) + TASK_NAMES.length) % TASK_NAMES.length]!)
/** Lo que llevaba hecho al empezar la semana, y las tareas que ya cobró. */
export type Deeds = { week: number; from: Record<string, number>; paid: string[] }
export const startDeeds = (done: Did, now: number): Deeds => ({ week: weekOf(now), paid: [], from: Object.fromEntries(TASK_NAMES.map(id => [id, TASKS[id].of(done)]).filter(([, n]) => n)) })
export const deedOf = (game: { done: Did; deeds: Deeds | null }, id: Task, now: number) => (game.deeds?.week === weekOf(now) ? Math.max(0, TASKS[id].of(game.done) - (game.deeds.from[id] ?? 0)) : 0)
/** `total`: los puntos de siempre, que le suben el nivel al gremio. */
export type GuildView = { id: number; name: string; owner: boolean; points: number; total: number; sigil: number; tasks?: { id: Task; n: number; goal: number }[]; members: { id: number; nick: string; points: number }[]; invited: number[]; rivals: { name: string; points: number; mine: boolean }[] }
