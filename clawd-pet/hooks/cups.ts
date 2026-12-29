/** Los logros, que se cobran en monedas épicas, y los títulos que dejan. Corre también en el servidor. */
import { CAREER_NAMES, careerOf } from './careers.ts'
import { cardsOf } from './finds.ts'
type Seen = { level: number; area: number; done: Record<string, number>; jobs: Record<string, number>; won: Record<string, number>; cards: Record<string, number>; parts: Record<string, number>; travels: number; horse: { tier: number; level: number; epic?: number } | null
  cool: number; bank: number | null; hats: string[]; parties: string[]; pets: readonly { tier: number }[]; abyss: { jumps: number }; eternal: { espada: number; armadura: number } | null }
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
  revancha: cup('Peleas', 'Ganar la revancha de la cima', 'mecha', 'Piloto de mecha', [1, 3, 8, 15, 30]),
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
  // los que se sumaron después van al final: los títulos y lo cobrado se guardan por clave
  nivelAlto: cup('Progreso', 'Pasar el nivel', 'estrella', 'Fuera de serie', [65, 80, 100, 125, 150], g => g.level),
  logros: cup('Progreso', 'Cobrar otros logros', 'medalla', 'Leyenda viva', [10, 25, 75, 125, 200], g => Object.entries(g.won).reduce((sum, [id, n]) => sum + (id === 'logros' ? 0 : n), 0)),
  onda: cup('Progreso', 'Juntar onda', 'cima', 'Canchero', [25, 50, 100, 200, 500], g => g.cool),
  banco: cup('Progreso', 'Guardar en el banco', 'moneda', 'Banquero', [10_000, 100_000, 1_000_000, 10_000_000, 100_000_000], g => g.bank ?? 0),
  oficios: cup('Progreso', 'Todos los oficios al nivel', 'martillo', 'Sabelotodo', [3, 10, 25, 50, 100], g => Math.min(...CAREER_NAMES.map(id => careerOf(g, id).level))),
  piezas: cup('Progreso', 'Juntar piezas de artefactos', 'galera', 'Arqueólogo', [1, 5, 10, 20, 35], g => Object.values(g.parts).reduce((sum, n) => sum + n, 0)),
  fiestas: cup('Progreso', 'Ganar insignias de fiestas', 'coco', 'Fiestero', [1, 2, 4, 6, 8], g => g.parties.length),
  saltos: cup('Progreso', 'Entrar al vacío', 'vacio', 'Sin miedo', [1, 3, 8, 15, 30], g => g.abyss.jumps),
  equipoEterno: cup('Progreso', 'Equipo eterno al nivel', 'llama', 'Forjado en fuego', [1, 10, 20, 30, 50], g => Math.max(g.eternal?.espada ?? 0, g.eternal?.armadura ?? 0)),
  dragonesTodos: cup('Peleas', 'Vencer dragones en total', 'dragon', 'Terror de dragones', [3, 10, 25, 60, 150], g => Object.entries(g.done).reduce((sum, [id, n]) => sum + (/^calabozo\d+$/.test(id) ? n : 0), 0)),
  ileso: cup('Peleas', 'Pelear sin perder vida', 'armadura', 'Intocable', [10, 50, 200, 600, 1500]),
  pelito: cup('Peleas', 'Zafar con menos de 10% de vida', 'corazon', 'Por un pelito', [1, 5, 15, 40, 100]),
  rescate: cup('Peleas', 'Que te salve el caballo', 'caballo', 'Salvado', [1, 3, 10, 25, 60]),
  minijefe: cup('Peleas', 'Llamar a un minijefe', 'minijefe', 'Retador', [1, 5, 20, 60, 150]),
  arena: cup('Peleas', 'Abrir la arena', 'copa', 'Gladiador', [1, 5, 20, 60, 150]),
  santevilVencido: cup('Peleas', 'Vencer a Santevil', 'santevil', 'Salvador de la Navidad', [1, 3, 8, 15, 30]),
  surf: cup('Peleas', 'Pasar las tres olas', 'ola', 'Surfista', [1, 3, 8, 15, 30]),
  raro: cup('Peleas', 'Resolver rarezas', 'ojo', 'Imán de rarezas', [1, 5, 15, 40, 100]),
  cocinar: cup('Trabajo', 'Cocinar', 'pan', 'Chef', [1, 10, 25, 60, 150]),
  alquimia: cup('Trabajo', 'Preparar pociones de alquimia', 'matraz', 'Alquimista', [1, 3, 10, 25, 100]),
  coctel: cup('Trabajo', 'Pociones de alquimia en uso a la vez', 'pocion', 'Bien preparado', [2, 3, 4, 6, 8]),
  encantar: cup('Trabajo', 'Encantar', 'esencia', 'Encantador', [5, 25, 100, 300, 1000]),
  encanto: cup('Trabajo', 'Lograr un encantamiento de', 'estrella', 'Toque divino', [60, 80, 95, 125, 200]),
  trueque: cup('Trabajo', 'Cambiar con el mercader', 'moneda', 'Comerciante', [1, 5, 15, 40, 100]),
  modulo: cup('Trabajo', 'Hacer módulos', 'nave', 'Ingeniero', [1, 10, 30, 80, 200]),
  duelo: cup('Amigos', 'Pelear duelos', 'pelea', 'Peleador', [1, 10, 40, 120, 300]),
  refuerzo: cup('Amigos', 'Reforzar el gremio', 'castillo', 'Guardián', [1, 10, 30, 80, 200]),
  aporte: cup('Amigos', 'Aportar para abrir el vacío', 'vacio', 'Abrevacíos', [1, 5, 15, 40, 100]),
  colores: cup('Amigos', 'Ganar el torneo de colores', 'tablamega', 'Rey de la playa', [1, 2, 3, 6, 9]),
  acierto: cup('Varios', 'Contestar bien al entrenar', 'reloj', 'Cerebrito', [5, 25, 100, 300, 800]),
  caballoNivel: cup('Varios', 'Caballo al nivel', 'caballo', 'Al galope', [10, 25, 40, 65, 95], g => g.horse?.level ?? 0),
  epicidad: cup('Varios', 'Caballo con epicidad', 'cereza', 'Pura sangre', [5, 15, 30, 50, 100], g => g.horse?.epic ?? 0),
  criador: cup('Varios', 'Criar el caballo', 'zanahoria', 'Criador', [1, 10, 30, 80, 200], g => (g.done.cria ?? 0) + (g.done.rango ?? 0)),
  mascotaRango: cup('Varios', 'Mascota de rango', 'perro', 'Entrenador', [3, 5, 8, 12, 15], g => Math.max(0, ...g.pets.map(p => p.tier))),
  mascotaAscendida: cup('Varios', 'Ascender mascotas', 'dragoncito', 'Maestro de mascotas', [1, 2, 4, 8, 15]),
  fusion: cup('Varios', 'Fusionar mascotas', 'gato', 'Mezclador', [1, 10, 30, 80, 200]),
  paseo: cup('Varios', 'Volver de un paseo', 'conejo', 'Paseador', [1, 10, 50, 150, 400]),
  sombreros: cup('Varios', 'Comprar sombreros', 'galera', 'Modelo', [1, 3, 6, 10, 15], g => g.hats.length),
  cajaAlta: cup('Varios', 'Abrir cajas ultra o divinas', 'caja5', 'Caja fuerte', [1, 3, 10, 25, 60]),
  mano: cup('Varios', 'Jugar la mano del día', 'carta', 'Crupier', [1, 10, 40, 100, 250]),
  baraja: cup('Varios', 'Armar cartas redondas', 'redonda', 'Tahúr', [1, 5, 15, 40, 100]),
  boleto: cup('Varios', 'Comprar boletos', 'boleto', 'Esperanzado', [1, 10, 50, 150, 400]),
  loteria: cup('Varios', 'Ganar la lotería', 'boleto', 'Tocado por la suerte', [1, 2, 3, 5, 10]),
  compartir: cup('Amigos', 'Compartir amor', 'corazon', 'Cupido', [1, 8, 20, 40, 80]),
  coqueteo: cup('Peleas', 'Enamorar dragones', 'corazon', 'Rompecorazones', [1, 2, 4, 6, 9]),
  maquina: cup('Varios', 'Jugar en la máquina de las fiestas', 'corazon', 'Mano pesada', [1, 10, 30, 80, 200]),
  domar: cup('Varios', 'Domar conejos de Pascua', 'conejo', 'Encantador de conejos', [1, 4, 10, 25, 60]),
  diosConejo: cup('Varios', 'Ver al dios conejo', 'huevoredondo', 'Bendecido', [1, 2, 3, 5, 8]),
  susto: cup('Peleas', 'Asustar en la Noche de brujas', 'calabaza', 'Fantasma', [1, 8, 20, 50, 100]),
  murcielago: cup('Peleas', 'Frenar los tres vuelos del murciélago', 'murcielago', 'Cazador nocturno', [1, 3, 8, 15, 30]),
  jefeFiesta: cup('Amigos', 'Vencer al jefe de una fiesta entre todos', 'calabazamadre', 'Uno para todos', [1, 3, 6, 12, 25]),
  deseo: cup('Varios', 'Cumplir deseos', 'florcita', 'Soñador', [1, 3, 10, 25, 50]),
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
  if (!cupsReady(game)) return null
  let epic = 0
  let cups = 0
  const won = { ...game.won }
  const titles: string[] = []
  // el que cuenta los otros va último, con lo que se acaba de cobrar
  for (const id of [...Object.keys(CUPS).filter(it => it !== 'logros'), 'logros']) {
    const to = stepsDone({ ...game, won }, id)
    for (let i = won[id] ?? 0; i < to; i++) { epic += CUP_PAY[i]!; cups++ }
    if (to === CUPS[id]!.steps.length && (won[id] ?? 0) < to) titles.push(CUPS[id]!.title)
    won[id] = Math.max(won[id] ?? 0, to)
  }
  return { epic, cups, titles, game: { ...game, won, epic: game.epic + epic } }
}
/** Un título se gana cobrando el último escalón de su logro. */
export const ownsTitle = (game: Seen, id: unknown): id is string => typeof id === 'string' && Object.hasOwn(CUPS, id) && (game.won[id] ?? 0) >= CUPS[id]!.steps.length
export const titleText = (id: unknown) => (typeof id === 'string' && Object.hasOwn(CUPS, id) ? CUPS[id]!.title : '')
