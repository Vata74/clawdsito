/** Lo que se muestra al lado del nombre: insignias ganadas y fondos comprados. Corre también en el servidor. */
import { cupsWon } from './cups.ts'
import { CARDS_ALL, cardsOf } from './finds.ts'
type Seen = { done: Record<string, number>; travels: number; ascended: boolean; bank: number | null; cards: Record<string, number>; parties: string[]; cool: number; won: Record<string, number>; horse: { tier: number } | null }
type Badge = { label: string; icon: string; how: string; has: (game: Seen) => boolean }
const count = (what: string, n: number) => (game: Seen) => (game.done[what] ?? 0) >= n
const feast = (id: string) => (game: Seen) => game.parties.includes(id)
export const BADGES: Record<string, Badge> = {
  dragones: { label: 'Cazadragones', icon: 'dragon', how: 'Vencer al quinto dragón', has: count('calabozo5', 1) },
  viajero: { label: 'Viajero', icon: 'reloj', how: 'Viajar en el tiempo', has: g => g.travels > 0 },
  cima: { label: 'En la cima', icon: 'cima', how: 'Vencer al Dragón Épico', has: count('calabozo16', 1) },
  mecha: { label: 'Piloto', icon: 'mecha', how: 'Ganar la revancha de la cima', has: count('revancha', 1) },
  galaxia: { label: 'Astronauta', icon: 'nave', how: 'Vencer 5 calabozos de la GALAXIA', has: count('galaxia', 5) },
  eterno: { label: 'Eterno', icon: 'llama', how: 'Vencer a 10 dragones eternos', has: count('eterno', 10) },
  ascendido: { label: 'Ascendido', icon: 'estrella', how: 'Ascender', has: g => g.ascended },
  duelista: { label: 'Duelista', icon: 'daga', how: 'Ganar 20 duelos', has: count('dueloGanado', 20) },
  capitan: { label: 'Del gremio', icon: 'castillo', how: 'Asaltar 40 veces', has: count('asalto', 40) },
  oleadas: { label: 'Imparable', icon: 'espada', how: 'Llegar a la oleada 15', has: count('oleada', 15) },
  banquero: { label: 'Banquero', icon: 'banco', how: 'Guardar un millón en el banco', has: g => (g.bank ?? 0) >= 1e6 },
  album: { label: 'Álbum lleno', icon: 'carta', how: 'Juntar todas las cartas', has: g => cardsOf(g) >= CARDS_ALL },
  curioso: { label: 'Curioso', icon: 'mision', how: 'Resolver 10 cosas raras', has: count('raro', 10) },
  amor: { label: 'Enamorado', icon: 'corazon', how: 'En la fiesta de los enamorados', has: feast('amor') },
  aniversario: { label: 'De aniversario', icon: 'torta', how: 'En la fiesta del aniversario', has: feast('aniversario') },
  caballos: { label: 'Jinete', icon: 'herradura', how: 'En el festival del caballo', has: feast('caballos') },
  pascua: { label: 'De Pascua', icon: 'huevo', how: 'En la fiesta de Pascua', has: feast('pascua') },
  amistad: { label: 'Buen amigo', icon: 'mate', how: 'En la fiesta de la amistad', has: feast('amistad') },
  verano: { label: 'Veraneante', icon: 'coco', how: 'En el verano', has: feast('verano') },
  reyplaya: { label: 'Rey de la playa', icon: 'tablamega', how: 'Ganar el torneo de colores del verano', has: count('colores', 1) },
  primavera: { label: 'Florecido', icon: 'florcita', how: 'En la fiesta de la primavera', has: feast('primavera') },
  brujas: { label: 'Embrujado', icon: 'calabaza', how: 'En la noche de brujas', has: feast('brujas') },
  ...Object.fromEntries([1, 100, 200, 500, 1_000, 2_000, 5_000, 10_000, 20_000].map(n => [`onda${n}`, { label: `Onda ${n.toLocaleString('es-AR')}`, icon: `onda${n}`, how: `Llegar a ${n.toLocaleString('es-AR')} de onda`, has: (g: Seen) => g.cool >= n }])),
  ...Object.fromEntries([10, 25, 75, 125, 175, 225, 275].map(n => [`logros${n}`, { label: `${n} logros`, icon: `logros${n}`, how: `Cobrar ${n} logros`, has: (g: Seen) => cupsWon(g as never) >= n }])),
}
export const ownsBadge = (game: Seen, id: unknown): id is string => typeof id === 'string' && Object.hasOwn(BADGES, id) && BADGES[id]!.has(game)

/** Cuántas insignias se pueden mostrar a la vez. */
export const pinRoom = (game: { horse: { tier: number } | null }) => ((game.horse?.tier ?? 0) >= 10 ? 5 : 3)

/** Los fondos van detrás de Clawd: el color del cielo y el del piso. */
export const BACKS: Record<string, { label: string; price: number; sky: string; ground: string }> = {
  noche: { label: 'Noche', price: 3, sky: '#26305c', ground: '#171d38' },
  bosque: { label: 'Bosque', price: 3, sky: '#2f6b57', ground: '#1f4a34' },
  mar: { label: 'Mar', price: 3, sky: '#7cc4e0', ground: '#2f7fae' },
  desierto: { label: 'Desierto', price: 5, sky: '#f2c98a', ground: '#c98f4a' },
  rosa: { label: 'Chicle', price: 5, sky: '#f3b6cf', ground: '#cf7fa3' },
  volcan: { label: 'Volcán', price: 8, sky: '#5a2320', ground: '#e0632f' },
  vacio: { label: 'Vacío', price: 12, sky: '#2b1744', ground: '#7a4fb0' },
}
/** Lo que hace Clawd en la lista de los amigos, en vez de quedarse quieto. */
export const DANCES: Record<string, { label: string; price: number; clip: string }> = {
  saludo: { label: 'Saludo', price: 3, clip: 'wave' },
  hula: { label: 'Hula hula', price: 3, clip: 'hula' },
  baile: { label: 'Baile', price: 5, clip: 'danceOnce' },
  saltos: { label: 'Saltos', price: 5, clip: 'startHop' },
  calma: { label: 'Meditación', price: 5, clip: 'meditate' },
  compu: { label: 'Con la compu', price: 8, clip: 'laptop' },
  breakdance: { label: 'Breakdance', price: 10, clip: 'breakSpin' },
  confeti: { label: 'Confeti', price: 12, clip: 'confettiCine' },
  brillo: { label: 'Brillo', price: 15, clip: 'sparkCine' },
}
export const isDance = (id: unknown): id is string => typeof id === 'string' && Object.hasOwn(DANCES, id)
export const isBack = (id: unknown): id is string => typeof id === 'string' && Object.hasOwn(BACKS, id)
