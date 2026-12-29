/**
 * Los dragones 11 a 15: no se pelean a golpes, cada uno es un tablero en solitario con sus reglas. Son las de
 * Epic RPG; lo que saca cada cosa va en partes de la vida, para que valga con la de acá. Corre también en el
 * servidor y no importa nada de game.ts, que lo usa a él.
 */
export type BoardKind = 'fuego' | 'orbes' | 'preguntas' | 'colores' | 'mascotas'
/** Por número de dragón, contando desde cero. */
export const SOLO: Readonly<Record<number, BoardKind>> = { 10: 'fuego', 11: 'orbes', 12: 'preguntas', 13: 'colores', 14: 'mascotas' }
export const isSolo = (dungeon: number) => Object.hasOwn(SOLO, dungeon)
export const STEPS = {
  arriba: 'Arriba', izquierda: 'Izquierda', derecha: 'Derecha', abajo: 'Abajo', quedarse: 'Quedarse', golpe: 'Atacar',
  cambiar: 'Cambiar', perro: 'Al lugar del perro', gato: 'Al lugar del gato', dragoncito: 'Al lugar del dragoncito', a: 'A', b: 'B', c: 'C',
} as const
export type BoardMove = keyof typeof STEPS
export const isBoardMove = (move: unknown): move is BoardMove => typeof move === 'string' && Object.hasOwn(STEPS, move)
/**
 * `at`: dónde está Clawd (en las preguntas, la sala). `cells`: las casillas. `n`: la vida del dragón, los orbes, la
 * distancia, el veneno o lo que lleva en la mano, según el tablero. `trial`: es una práctica, que no gasta ni paga nada.
 */
export type Board = { dungeon: number; hp: number; max: number; at: number; cells: number[]; n: number; turn: number; until: number; trial: boolean; text: string }
export const ARENA = { ms: 20 * 60_000, dragon: 1_180, orbs: 10, points: 200 } as const
/** Lo que saca cada cosa, en partes de la vida entera. */
export const HURT = { fire: 0.137, wait: 0.014, spike: 0.55, orb: 0.028, turn: 0.034, room: 0.006, red: 0.105, orange: 0.038, yellow: 0.015, heal: 0.006 } as const
type Might = { attack: number; defense: number }
type Rand = () => number
const die = (n: number, random: Rand) => Math.min(n - 1, Math.floor(random() * n))
const WAY: Partial<Record<BoardMove, readonly [number, number]>> = { arriba: [0, -1], abajo: [0, 1], izquierda: [-1, 0], derecha: [1, 0] }
/** A dónde llega desde `at` con ese paso, o -1 si se sale. */
export function walk(at: number, move: BoardMove, wide: number, tall: number, far = 1): number {
  const way = WAY[move]
  if (!way) return -1
  const [x, y] = [(at % wide) + way[0] * far, Math.floor(at / wide) + way[1] * far]
  return x < 0 || y < 0 || x >= wide || y >= tall ? -1 : y * wide + x
}
const beside = (a: number, b: number, wide: number) => Math.abs((a % wide) - (b % wide)) + Math.abs(Math.floor(a / wide) - Math.floor(b / wide)) === 1

// --- 11: la lluvia de fuego ---
const FIRE = 0.4
/** El dragón está arriba a la derecha. */
export const LAIR = 7
const fireRow = (random: Rand) => Array.from({ length: 8 }, () => (random() < FIRE ? 1 : 0))
const cornerOf = (random: Rand) => (6 + die(2, random)) * 8 + die(3, random)

// --- 12: los orbes. 0 cura, 1 pincha, 2 da un orbe, 3 deja atacar ---
export const TILES = ['cura', 'pincha', 'orbe', 'ataque'] as const

// --- 13: las preguntas. Bien, casi y mal, en ese orden ---
export const RIDDLES: readonly (readonly [string, string, string, string])[] = [
  ['¿Cuántas áreas hay antes del vacío?', '15', '10', 'Ninguna, es todo una'],
  ['¿Con cuántas monedas se empieza?', '250', '500', '0'],
  ['¿Dónde sale un pez épico?', 'Desde el área 2', 'En el río', 'En la huerta'],
  ['¿Cuántos troncos lleva uno épico?', '25', '15', '1'],
  ['¿Qué animal es Clawd?', 'Un cangrejo', 'Un bicho', 'Un perro'],
  ['¿Qué suelta un lobo?', 'Piel', 'Un hueso', 'Lana'],
  ['¿Qué número estoy pensando?', 'Más de 200.000', 'Menos de 200.000', 'Menos de 10'],
  ['¿Cuánto vale un rubí?', '50.000', '25.000', 'Nada, es de vidrio'],
  ['Hola', '¡¡Holaaa!!', 'Hola, todo bien', 'Hola.'],
  ['¿Desde qué área hay gremios?', 'La 2', 'La 4', 'La 15'],
  ['¿Es este el mejor tablero?', 'Sí', 'No, el de los orbes', 'No, el del fuego'],
  ['¿Cuántas mascotas hacen falta para fusionar?', 'Dos', 'Tres', 'Una con espejo'],
  ['¿Qué se pierde al caer peleando?', 'Un nivel', 'La vergüenza', 'La cuenta'],
  ['¿Cuántos rangos tiene un caballo?', '10', '9', '4, uno por pata'],
  ['¿Cuánto hace que empezó esta pelea?', 'Lo justo', 'Un ratito', 'Una eternidad'],
]
const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]] as const
/** Las tres respuestas de ahora, en el orden en que se ven; `kind`: 0 bien, 1 casi, 2 mal. */
export const answersOf = (b: Board) => ORDERS[b.cells[1]! % 6]!.map(kind => ({ kind, text: RIDDLES[b.cells[0]!]![kind + 1]! }))
const askNext = (random: Rand, not = -1) => { const i = die(RIDDLES.length - (not < 0 ? 0 : 1), random); return [not >= 0 && i >= not ? i + 1 : i, die(6, random)] }
/** Cómo cambian la sala y la distancia con cada respuesta. */
export function roomAfter(room: number, away: number, kind: number): [number, number] {
  if (kind === 0) return room % 2 ? [room + 2, away + 2] : [room / 2, away - 1]
  if (kind === 1) return room < 9 ? [room + 7, away + 4] : [room - 1, away - 1]
  return away > 7 ? [Math.max(1, room - 1), away - 2] : away < 4 ? [room + 4, away + 4] : [room, away]
}

// --- 14: los colores. Cambian todos juntos, en este orden ---
export const COLORS = ['verde', 'violeta', 'marron', 'rojo', 'azul', 'naranja', 'amarillo'] as const
const poisons = (n: number) => [n % 10, Math.floor(n / 10)] as const

// --- 15: las mascotas ---
const PHASE = [130, 100, 60, -1] as const
export const petPhase = (hp: number) => PHASE.findIndex(floor => hp > floor)
/** El color de una casilla: 0 amarillo, 1 verde, 2 rojo, 3 azul. Corren un lugar por turno. */
export const tintOf = (at: number, turn: number) => ((Math.floor(at / 8) % 2) * 2 + (at % 2) + turn) % 4
/** Para dónde corre el perro, según el color de la primera casilla y el de la suya. */
const DOG: readonly (readonly BoardMove[])[] = [['abajo', 'arriba', 'derecha', 'izquierda'], ['abajo', 'derecha', 'izquierda', 'arriba'], ['izquierda', 'derecha', 'arriba', 'abajo'], ['derecha', 'abajo', 'arriba', 'izquierda']]
export const OPPOSITE: Partial<Record<BoardMove, BoardMove>> = { arriba: 'abajo', abajo: 'arriba', izquierda: 'derecha', derecha: 'izquierda' }
export const dogWay = (b: Board): BoardMove => DOG[tintOf(0, b.turn)]![tintOf(b.cells[0]!, b.turn)]!
/** Para dónde va el gato: hacia el dragón, o al revés si `away`. */
export function catWay(b: Board, away = false): BoardMove | null {
  const [cat, boss] = [b.cells[1]!, b.cells[3]!]
  const [dx, dy] = [(boss % 8) - (cat % 8), Math.floor(boss / 8) - Math.floor(cat / 8)]
  if (!away && Math.abs(dx) + Math.abs(dy) === 1) return null
  const way: BoardMove = Math.abs(dy) >= Math.abs(dx) ? (dy > 0 ? 'abajo' : 'arriba') : dx > 0 ? 'derecha' : 'izquierda'
  return away ? OPPOSITE[way]! : way
}
/** Las cuatro casillas pegadas al dragón, ocupadas. */
export const surrounded = (b: Board) => [b.at, ...b.cells.slice(0, 3)].every(at => beside(at, b.cells[3]!, 8))
/** Se mueven las tres. `moved`: el paso que dio Clawd, que el dragoncito copia al revés. */
function herd(b: Board, moved: BoardMove | null, far: number): number[] {
  let [dog, cat, small] = b.cells as [number, number, number]
  const boss = b.cells[3]!
  const free = (to: number) => to >= 0 && ![dog, cat, small, boss, b.at].includes(to)
  const go = (from: number, way: BoardMove | null, n: number) => { const to = way ? walk(from, way, 8, 8, n) : -1; return free(to) ? to : from }
  const phase = petPhase(b.hp)
  if (phase === 0) {
    cat = go(cat, catWay(b), 1)
    const way = dogWay(b)
    const first = go(dog, way, 5)
    dog = first === dog ? go(dog, OPPOSITE[way]!, 2) : first
    if (moved) small = go(small, OPPOSITE[moved]!, far)
  } else if (phase === 1) {
    cat = go(cat, 'abajo', 3);
    [dog, cat] = [cat, dog]
  } else if (phase === 2) {
    cat = go(cat, catWay(b, true), 1)
    dog = go(dog, 'arriba', 3)
    if (free(63 - small)) small = 63 - small
  } else {
    cat = go(cat, 'derecha', 3);
    [dog, small] = [small, dog]
    small = go(small, 'izquierda', 3)
  }
  return [dog, cat, small, boss]
}

export function newBoard(dungeon: number, life: number, max: number, now: number, trial: boolean, random: Rand): Board | null {
  const kind = SOLO[dungeon]
  if (!kind) return null
  const board: Board = { dungeon, hp: life, max, at: 0, cells: [], n: 0, turn: 1, until: now + ARENA.ms, trial, text: '' }
  if (kind === 'fuego') return { ...board, at: cornerOf(random), n: ARENA.dragon, cells: [...Array.from({ length: 5 }, () => fireRow(random)).flat(), ...Array(24).fill(0)] }
  if (kind === 'orbes') return { ...board, at: 4, cells: Array.from({ length: 9 }, (_, i) => (i === 4 ? 3 : die(4, random))) }
  if (kind === 'preguntas') return { ...board, at: 1 + die(3, random), n: 5, cells: askNext(random) }
  if (kind === 'colores') {
    const at = 48 + die(8, random)
    return { ...board, at, cells: Array.from({ length: 56 }, (_, i) => (i === at ? 0 : die(7, random))) }
  }
  const boss = 16 + 2 + die(4, random)
  const taken = [boss]
  const place = (from: number, many: number) => { let at = from + die(many, random); while (taken.includes(at)) at = from + ((at - from + 1) % many); taken.push(at); return at }
  const [dog, cat, small, at] = [place(0, 16), place(24, 16), place(48, 16), place(40, 8)]
  return { ...board, hp: ARENA.points, max: ARENA.points, at, cells: [dog, cat, small, boss] }
}
/** Lo que se puede hacer en este turno. */
export function movesOf(b: Board): BoardMove[] {
  const kind = SOLO[b.dungeon]
  const ways = ['arriba', 'izquierda', 'derecha', 'abajo'] as const
  if (kind === 'preguntas') return b.n > 0 ? ['a', 'b', 'c'] : ['golpe']
  if (kind === 'orbes') return [...ways.filter(way => walk(b.at, way, 3, 3) >= 0), ...(b.n >= ARENA.orbs && b.cells[b.at] === 3 ? ['golpe' as const] : [])]
  if (kind === 'colores') return b.at < 8 ? ['golpe', ...ways.filter(way => walk(b.at, way, 8, 7) >= 0), 'quedarse'] : [...ways.filter(way => walk(b.at, way, 8, 7) >= 0), 'quedarse']
  if (kind === 'fuego') return [...(beside(b.at, LAIR, 8) ? ['golpe' as const] : []), ...ways.filter(way => { const to = walk(b.at, way, 8, 8); return to >= 0 && to !== LAIR }), 'quedarse']
  const far = b.n ? 1 : 2
  return [...(surrounded(b) ? ['golpe' as const] : []), ...ways.filter(way => { const to = walk(b.at, way, 8, 8, far); return to >= 0 && !b.cells.includes(to) }), 'perro', 'gato', 'dragoncito', 'cambiar', 'quedarse']
}
export type BoardTurn = { board: Board; end: 'sigue' | 'gana' | 'pierde' }
/** Un turno; null si no se puede. */
export function stepBoard(b: Board, move: BoardMove, { attack, defense }: Might, need: number, random: Rand): BoardTurn | null {
  if (!movesOf(b).includes(move)) return null
  const kind = SOLO[b.dungeon]!
  const next: Board = { ...b, cells: [...b.cells], turn: b.turn + 1, text: '' }
  const said: string[] = []
  const hurt = (part: number, why: string) => { const lost = Math.max(1, Math.round(part * b.max)); next.hp -= lost; said.push(`${why}: −${lost}.`) }
  const won = (text: string): BoardTurn => ({ board: { ...next, text }, end: 'gana' })
  const over = (): BoardTurn => ({ board: { ...next, hp: Math.max(0, next.hp), text: said.join(' ') }, end: next.hp > 0 ? 'sigue' : 'pierde' })

  if (kind === 'fuego') {
    if (move === 'golpe') {
      next.n = Math.max(0, b.n - attack)
      if (!next.n) return won('El golpe lo terminó.')
      said.push(`El golpe sacó ${attack} y lo mandó de vuelta abajo.`)
      next.at = cornerOf(random)
    } else if (move === 'quedarse') hurt(HURT.wait, 'Se quedó')
    else next.at = walk(b.at, move, 8, 8)
    next.cells = [...fireRow(random), ...b.cells.slice(0, 56)]
    if (next.cells[next.at]) hurt(HURT.fire, 'Lo agarró el fuego')
    return over()
  }
  if (kind === 'orbes') {
    if (move === 'golpe') return won('Con los diez orbes, un golpe alcanzó.')
    const to = walk(b.at, move, 3, 3)
    const tile = b.cells[to]!
    next.at = to
    next.cells = b.cells.map((t, i) => (i === to ? t : (t + 1) % 4))
    if (tile === 0) { next.hp = Math.min(Math.max(b.max, b.hp), b.hp + Math.round(HURT.heal * b.max)); next.n = Math.max(0, b.n - 5); said.push('Se curó un poco y perdió 5 orbes.') }
    if (tile === 1) hurt(HURT.spike, 'Pisó los pinches')
    if (tile === 2) { next.n = b.n + 1; hurt(HURT.orb, 'Juntó un orbe') }
    // con la defensa que conviene saca lo mínimo; con la mitad o menos, el doble
    hurt(HURT.turn * (1 + Math.min(1, Math.max(0, 2 * (1 - defense / need)))), 'El dragón')
    return over()
  }
  if (kind === 'preguntas') {
    if (move === 'golpe') return won('Llegó a la sala del dragón y le ganó la discusión.')
    const { kind: how } = answersOf(b)['abc'.indexOf(move)]!
    const [room, away] = roomAfter(b.at, b.n, how)
    next.at = room
    next.n = Math.max(0, away)
    next.cells = askNext(random, b.cells[0])
    said.push(`${['Bien', 'Casi', 'Mal'][how]}: ${away < b.n ? 'se acercó' : away > b.n ? 'se alejó' : 'sigue a la misma distancia'}.`)
    if (next.n) hurt(HURT.room * next.n, 'El dragón')
    return over()
  }
  if (kind === 'colores') {
    if (move === 'golpe') return won('Llegó arriba y le pegó.')
    const to = move === 'quedarse' ? b.at : walk(b.at, move, 8, 7)
    const color = COLORS[b.cells[to]!]!
    let [mild, strong] = poisons(b.n)
    // lo que cambia por pisar se ve recién después de que giran los colores
    const paint: [number, number][] = []
    next.at = to
    if (color === 'verde') { if (mild || strong) said.push('Se curó del veneno.'); mild = strong = 0 }
    if (color === 'violeta') { next.at = 48 + (to % 8); paint.push([to, 2], [next.at, 2]); said.push('Lo empujó hasta abajo.') }
    if (color === 'marron') { next.at = 32 + die(24, random); paint.push([to, 3], [next.at, 3]); said.push('Lo mandó a otra casilla de abajo.') }
    if (color === 'rojo') hurt(HURT.red, 'Pisó rojo')
    if (color === 'azul') { next.at = to < 40 ? to + 16 : 48 + (to % 8); paint.push([to, 0], [next.at, 5]); said.push('Lo bajó dos filas.') }
    if (color === 'amarillo') mild = 3
    if (color === 'naranja') strong = 3
    next.cells = b.cells.map(c => (c + 1) % 7)
    for (const [at, c] of paint) next.cells[at] = c
    if (mild) { mild--; hurt(HURT.yellow, 'Veneno') }
    if (strong) { strong--; hurt(HURT.orange, 'Veneno fuerte') }
    if (defense < need) hurt(HURT.yellow * Math.min(2, 4 * (1 - defense / need)), 'El dragón')
    next.n = mild + 10 * strong
    return over()
  }
  if (move === 'golpe') return won('Lo rodearon entre los cuatro.')
  const far = b.n ? 1 : 2
  const swap = ['perro', 'gato', 'dragoncito'].indexOf(move)
  const moved = WAY[move] ? move : null
  if (moved) next.at = walk(b.at, move, 8, 8, far)
  if (swap >= 0) { next.at = b.cells[swap]!; next.cells[swap] = b.at }
  if (move === 'cambiar') next.n = b.n ? 0 : 1
  next.cells = herd({ ...next, turn: b.turn }, moved, far)
  const lost = (next.n ? 2 : 4) + (move === 'quedarse' ? 25 : 0)
  next.hp -= lost
  said.push(`−${lost} de fuerza.`)
  return over()
}
export function asBoard(raw: any): Board | null {
  const n = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0)
  const kind = SOLO[n(raw?.dungeon)]
  if (!kind || !n(raw.hp) || !n(raw.max) || !n(raw.until) || !Array.isArray(raw.cells)) return null
  const [size, top, last] = ({ fuego: [64, 1, 63], orbes: [9, 3, 8], preguntas: [2, RIDDLES.length - 1, 1e6], colores: [56, 6, 55], mascotas: [4, 63, 63] } as const)[kind]
  if (raw.cells.length !== size) return null
  return { dungeon: n(raw.dungeon), hp: n(raw.hp), max: n(raw.max), at: Math.min(last, n(raw.at)), cells: raw.cells.map((c: unknown) => Math.min(top, n(c))), n: n(raw.n), turn: Math.max(1, n(raw.turn)), until: n(raw.until), trial: raw.trial === true, text: typeof raw.text === 'string' ? raw.text : '' }
}

/** Cómo se juega cada uno, en pocas líneas. */
export const RULES: Record<BoardKind, readonly string[]> = {
  fuego: ['Llegá al lado del dragón y pegale. Si no cae, te manda de vuelta abajo.', 'Después de cada paso, el fuego baja una fila. Donde hay fuego podés pisar, pero quema.'],
  orbes: ['Juntá diez orbes y pegale parado en una espada.', 'Las casillas giran en cada turno: corazón, pinches, orbe, espada. La tuya queda quieta. El corazón cura, pero te saca cinco orbes.'],
  preguntas: ['Llegá a su sala: que la distancia baje a cero.', 'Bien: en sala impar, dos salas más y se aleja 2; en sala par, la mitad y se acerca 1.', 'Casi: hasta la sala 8, siete más y se aleja 4; desde la 9, una menos y se acerca 1.', 'Mal: si está a más de 7, se acerca 2; a menos de 4, se aleja 4.'],
  colores: ['Llegá a la fila de arriba y pegale.', 'Los colores giran en cada turno: verde, violeta, marrón, rojo, azul, naranja, amarillo.', 'Verde cura el veneno. Violeta empuja hasta abajo, marrón manda a cualquier casilla de abajo y azul baja dos filas. Rojo quema; naranja y amarillo envenenan.'],
  mascotas: ['Rodealo por los cuatro lados: Clawd, el perro, el gato y el dragoncito. Ahí se ataca.', 'Con la espada das pasos de dos casillas y perdés 4 de fuerza; con la armadura, de una y perdés 2. También podés cambiar de lugar con una mascota.'],
}
/** Lo que hacen las mascotas en cada fase. */
export const PET_RULES = [
  'El gato se acerca de a una casilla, el perro corre cinco y el dragoncito hace tu paso al revés.',
  'El gato baja tres y cambia de lugar con el perro. El dragoncito no se mueve.',
  'El gato se aleja de a una casilla, el perro sube tres y el dragoncito salta al lado opuesto del tablero.',
  'El perro y el dragoncito cambian de lugar. El gato va tres a la derecha y el dragoncito, tres a la izquierda.',
] as const
