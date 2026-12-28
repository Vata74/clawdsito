/** Los oficios: suben solos con lo que Clawd hace, y cada uno mejora eso mismo. Corre también en el servidor. */
export const CAREERS = {
  trabajador: { label: 'Trabajador', icon: 'hacha', how: 'Trabajando y plantando', per: 0.5, gives: 'de chance de traer el doble' },
  artesano: { label: 'Artesano', icon: 'martillo', how: 'Fabricando y juntando materiales', per: 1, gives: 'de chance de recuperar el 10% de lo gastado' },
  mercader: { label: 'Mercader', icon: 'moneda', how: 'Vendiendo', per: 0.5, gives: 'más por cada venta' },
  encantador: { label: 'Encantador', icon: 'estrella', how: 'Encantando el equipo', per: 0.5, gives: 'de chance de un encanto extra, y queda el mejor' },
  cajero: { label: 'Cajero', icon: 'caja2', how: 'Abriendo cajas', per: 0.4, gives: 'menos al entrenar el caballo' },
} as const
export type Career = keyof typeof CAREERS
export const CAREER_NAMES = Object.keys(CAREERS) as Career[]
type Has = { jobs: Record<string, number> }
export const CAREER_TOP = 100
/** Lo que pide pasar del nivel `level` al siguiente. */
export const careerNeed = (level: number) => 25 + 5 * level
export function careerOf(game: Has, id: Career): { level: number; into: number; need: number } {
  let level = 0
  let into = game.jobs[id] ?? 0
  while (level < CAREER_TOP && into >= careerNeed(level)) into -= careerNeed(level++)
  return { level, into: level === CAREER_TOP ? 0 : into, need: careerNeed(level) }
}
/** Lo que mejora, en partes de uno. */
export const perkOf = (game: Has, id: Career) => (careerOf(game, id).level * CAREERS[id].per) / 100
/** Monedas épicas al llegar a estos niveles. */
export const MARKS: readonly (readonly [number, number])[] = [[5, 2], [25, 5], [50, 10], [100, 25]]
export const nextMark = (level: number) => MARKS.find(([at]) => at > level) ?? null
/** Suma experiencia de oficio; `rose` dice si subió y cuántas monedas épicas trajo. */
export function practice<G extends Has & { epic: number }>(game: G, id: Career, xp: number): { game: G; rose?: { id: Career; level: number; epic: number } } {
  if (!(xp >= 1)) return { game }
  const before = careerOf(game, id).level
  const after = { ...game, jobs: { ...game.jobs, [id]: (game.jobs[id] ?? 0) + Math.floor(xp) } }
  const { level } = careerOf(after, id)
  if (level === before) return { game: after }
  const epic = MARKS.reduce((sum, [at, n]) => (at > before && at <= level ? sum + n : sum), 0)
  return { game: { ...after, epic: after.epic + epic }, rose: { id, level, epic } }
}
