/** Los logros, que se cobran en monedas épicas, y los títulos que dejan. Corre también en el servidor. */
import { CAREER_NAMES, careerOf } from './careers.ts'
import { cardsOf } from './finds.ts'
type Seen = { level: number; area: number; done: Record<string, number>; jobs: Record<string, number>; won: Record<string, number>; cards: Record<string, number>; parts: Record<string, number>; travels: number; horse: { tier: number; level: number } | null }
export const CUP_KINDS = ['Progreso', 'Peleas', 'Trabajo', 'Amigos', 'Varios'] as const
type Cup = { label: string; kind: (typeof CUP_KINDS)[number]; icon: string; steps: readonly number[]; title: string; of?: (game: Seen) => number }
const cup = (kind: Cup['kind'], label: string, icon: string, title: string, steps: readonly number[], of?: Cup['of']): Cup => ({ kind, label, icon, title, steps, ...(of ? { of } : {}) })
/** La clave es lo que cuenta en `done`, salvo que `of` lo saque de otro lado. `title`: el que deja el último escalón. */
export const CUPS: Record<string, Cup> = {
  nivel: cup('Progreso', 'Llegar al nivel', 'clawd', 'Leyenda', [5, 10, 20, 35, 50], g => g.level),
  area: cup('Progreso', 'Abrir el área', 'mapa', 'Explorador', [2, 3, 5, 10, 15], g => (g.travels ? Math.max(11, g.area) : g.area)),
  diario: cup('Progreso', 'Cobrar premios del día', 'regalo', 'Constante', [3, 7, 30, 90, 180]),
  mision: cup('Progreso', 'Cumplir misiones', 'mision', 'Cumplidor', [1, 10, 30, 80, 200]),
  viaje: cup('Progreso', 'Viajar en el tiempo', 'reloj', 'Viajero del tiempo', [1, 2, 5, 10, 25], g => g.travels),
  supremo: cup('Progreso', 'Hacer viajes supremos', 'capsula', 'Dueño del tiempo', [1, 2, 5, 10, 25]),
  cartas: cup('Progreso', 'Juntar cartas distintas', 'carta', 'Coleccionista', [5, 15, 30, 50, 70], cardsOf),
  oficio: cup('Progreso', 'Un oficio al nivel', 'martillo', 'Maestro', [5, 15, 30, 60, 100], g => Math.max(...CAREER_NAMES.map(id => careerOf(g, id).level))),
  cazar: cup('Peleas', 'Cazar', 'pelea', 'Cazador', [25, 100, 500, 1500, 5000]),
  aventura: cup('Peleas', 'Salir de aventura', 'aventura', 'Aventurero', [5, 25, 100, 300, 800]),
  caer: cup('Peleas', 'Caer peleando', 'corazon', 'Cabeza dura', [1, 5, 15, 40, 100]),
  dragones: cup('Peleas', 'Vencer dragones distintos', 'dragon', 'Matadragones', [1, 3, 5, 10, 15], g => Array.from({ length: 15 }, (_, i) => g.done[`calabozo${i + 1}`] ?? 0).filter(Boolean).length),
  cima: cup('Peleas', 'Vencer en la cima', 'copa', 'Rey de la cima', [1, 3, 10, 25, 50], g => g.done.calabozo16 ?? 0),
  galaxia: cup('Peleas', 'Vencer calabozos de la GALAXIA', 'nave', 'Astronauta', [1, 5, 15, 30, 60]),
  eterno: cup('Peleas', 'Vencer dragones eternos', 'llama', 'Eterno', [1, 10, 30, 60, 100]),
  oleada: cup('Peleas', 'Llegar a la oleada', 'espada', 'Imparable', [3, 6, 10, 15, 50]),
  talar: cup('Trabajo', 'Talar', 'tronco', 'Leñador', [10, 50, 200, 600, 1500]),
  pescar: cup('Trabajo', 'Pescar', 'pez', 'Pescador', [10, 50, 200, 600, 1500]),
  recoger: cup('Trabajo', 'Recoger fruta', 'manzana', 'Frutero', [10, 50, 200, 600, 1500]),
  minar: cup('Trabajo', 'Minar', 'pico', 'Minero', [10, 50, 200, 600, 1500]),
  cultivar: cup('Trabajo', 'Plantar', 'semilla', 'Huertero', [5, 25, 100, 300, 800]),
  fabricar: cup('Trabajo', 'Fabricar equipo', 'martillo', 'Herrero', [1, 4, 8, 14, 20]),
  dueloGanado: cup('Amigos', 'Ganar duelos', 'espada', 'Duelista', [1, 5, 20, 60, 150]),
  regalo: cup('Amigos', 'Hacer regalos', 'regalo', 'Generoso', [1, 10, 30, 80, 200]),
  evento: cup('Amigos', 'Estar en eventos', 'estrella', 'Presente', [1, 10, 30, 80, 200]),
  entrenar: cup('Varios', 'Entrenar', 'reloj', 'Aplicado', [5, 25, 100, 300, 800]),
  abrir: cup('Varios', 'Abrir cajas', 'caja0', 'Curioso', [5, 25, 100, 300, 800]),
  caballo: cup('Varios', 'Caballo de rango', 'caballo', 'Jinete', [1, 2, 3, 5, 8], g => g.horse?.tier ?? 0),
  mascota: cup('Varios', 'Adoptar mascotas', 'gato', 'Amigo fiel', [1, 3, 8, 20, 40]),
  torneoGanado: cup('Varios', 'Ganar torneos de mascotas', 'loro', 'Domador', [1, 3, 10, 30, 60]),
  asalto: cup('Amigos', 'Asaltar con el gremio', 'castillo', 'Capitán', [1, 10, 40, 120, 300]),
  carreraGanada: cup('Varios', 'Ganar carreras', 'copa', 'Veloz', [1, 5, 20, 60, 150]),
  apuestaGanada: cup('Varios', 'Ganar apuestas', 'dado', 'Suertudo', [1, 10, 50, 200, 600]),
}
/** Lo que paga cada escalón, en monedas épicas. */
export const CUP_PAY = [1, 1, 2, 3, 5] as const
export const cupAt = (game: Seen, id: string) => CUPS[id]!.of?.(game) ?? game.done[id] ?? 0
/** Cuántos escalones ya alcanzó. */
export const stepsDone = (game: Seen, id: string) => { const at = cupAt(game, id); return CUPS[id]!.steps.filter(n => at >= n).length }
export const cupsReady = (game: Seen) => Object.keys(CUPS).reduce((sum, id) => sum + Math.max(0, stepsDone(game, id) - (game.won[id] ?? 0)), 0)
export const cupsWon = (game: Seen) => Object.keys(CUPS).reduce((sum, id) => sum + Math.min(CUPS[id]!.steps.length, game.won[id] ?? 0), 0)
export const CUPS_ALL = Object.values(CUPS).reduce((sum, c) => sum + c.steps.length, 0)
export function cashCups<G extends Seen & { epic: number }>(game: G): { game: G; epic: number; cups: number; titles: string[] } | null {
  const cups = cupsReady(game)
  if (!cups) return null
  let epic = 0
  const won = { ...game.won }
  const titles: string[] = []
  for (const id of Object.keys(CUPS)) {
    const to = stepsDone(game, id)
    for (let i = won[id] ?? 0; i < to; i++) epic += CUP_PAY[i]!
    if (to === CUPS[id]!.steps.length && (won[id] ?? 0) < to) titles.push(CUPS[id]!.title)
    won[id] = Math.max(won[id] ?? 0, to)
  }
  return { epic, cups, titles, game: { ...game, won, epic: game.epic + epic } }
}
/** Un título se gana cobrando el último escalón de su logro. */
export const ownsTitle = (game: Seen, id: unknown): id is string => typeof id === 'string' && Object.hasOwn(CUPS, id) && (game.won[id] ?? 0) >= CUPS[id]!.steps.length
export const titleText = (id: unknown) => (typeof id === 'string' && Object.hasOwn(CUPS, id) ? CUPS[id]!.title : '')
