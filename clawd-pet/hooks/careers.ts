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
/** Hasta acá sube fácil y alcanza para ascender. Después sigue, mucho más despacio, y cada oficio suma algo nuevo. */
export const CAREER_TOP = 100
export const CAREER_MOST = 999
/** Lo que pide pasar del nivel `level` al siguiente. */
export const careerNeed = (level: number) => 25 + 5 * level + 100 * Math.max(0, level - CAREER_TOP + 1)
export function careerOf(game: Has, id: Career): { level: number; into: number; need: number } {
  let level = 0
  let into = game.jobs[id] ?? 0
  while (level < CAREER_MOST && into >= careerNeed(level)) into -= careerNeed(level++)
  return { level, into: level === CAREER_MOST ? 0 : into, need: careerNeed(level) }
}
/** Lo que mejora, en partes de uno. */
export function perkOf(game: Has, id: Career): number {
  const { level } = careerOf(game, id)
  const part = ((Math.min(level, CAREER_TOP) + Math.max(0, level - CAREER_TOP) / 4) * CAREERS[id].per) / 100
  return Math.min(id === 'cajero' ? 0.6 : 1, part)
}
/** Los niveles por encima de 100. */
export const pastTop = (game: Has, id: Career) => Math.max(0, careerOf(game, id).level - CAREER_TOP)
/** Lo que suma cada oficio pasado el 100, con las cuentas de Epic RPG. */
export const PAST = {
  trabajador: { value: (n: number) => Math.min(1, 0.04 * n), text: (v: number) => `${percent(v)} de encontrar algo más al trabajar` },
  artesano: { value: (n: number) => 0.1 + (n && (225 * n) ** 0.2 / 100), text: (v: number) => `recupera el ${percent(v)} en vez del 10%` },
  mercader: { value: (n: number) => Math.min(1, 0.03 * n), text: (v: number) => `escamas de dragón al vender lo de los monstruos, hasta ${percent(v)} de lo que valen` },
  encantador: { value: (n: number) => (n ? Math.min(0.25, 0.02 * (1 + Math.log(n))) : 0), text: (v: number) => `${percent(v)} de encantar gratis y cobrar lo que salía` },
  cajero: { value: (n: number) => n, text: (v: number) => `el caballo llega ${v} ${v === 1 ? 'nivel' : 'niveles'} más arriba` },
} as const satisfies Record<Career, { value: (n: number) => number; text: (v: number) => string }>
const percent = (v: number) => `${String(Math.round(1000 * v) / 10).replace('.', ',')}%`
export const pastValue = (game: Has, id: Career) => PAST[id].value(pastTop(game, id))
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
