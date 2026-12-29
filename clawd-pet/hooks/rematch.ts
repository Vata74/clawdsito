/**
 * La revancha: la segunda pelea de la cima, de mecha contra mecha. Las dos primeras fases son las de Epic RPG;
 * las otras cuatro son propias, porque las suyas no están contadas en ningún lado. Corre también en el servidor.
 */
export const DUEL = { hp: 100, armor: 3, ms: 30 * 60_000, high: 7, wide: 5, lasers: 8, heat: 10, last: 0.6 } as const
/** Lo que cuesta armar el mecha: no se pierde al caer ni al viajar en el tiempo. */
export const MECHA = { voids: 5, energy: 3_000, items: { ultra: 15, chip: 60 } } as const
export const REMATCH_PAY = { first: 100, epic: 20 } as const
export type Act = 'arriba' | 'abajo' | 'izquierda' | 'derecha' | 'sable' | 'canon' | 'puno' | 'cubrirse' | 'listo' | 'cargar'
export const ACT_NAMES: Record<Act, string> = { arriba: 'Subir', abajo: 'Bajar', izquierda: 'Izquierda', derecha: 'Derecha', sable: 'Sable', canon: 'Cañón', puno: 'Puño', cubrirse: 'Cubrirse', listo: 'Ya la tengo', cargar: 'Cargar' }
export const isAct = (move: unknown): move is Act => typeof move === 'string' && Object.hasOwn(ACT_NAMES, move)
type Way = 'arriba' | 'abajo' | 'izquierda' | 'derecha'
const WAYS: readonly Way[] = ['arriba', 'abajo', 'izquierda', 'derecha']
export const ARROWS: Record<Way, string> = { arriba: '↑', abajo: '↓', izquierda: '←', derecha: '→' }
export const SHIELDS = ['rojo', 'azul', 'no'] as const
export type Shield = (typeof SHIELDS)[number]
/**
 * `armor`: los errores que aguanta. `me` y `foe`: alturas en la primera fase, y casilla propia en la segunda. `marks`: lo
 * que estalla al moverse; `burn`: lo que sigue ardiendo. `n`: láseres esquivados, pasos de la secuencia o carga del cañón.
 */
export type Rematch = { hp: number; armor: number; turn: number; until: number; trial: boolean; text: string; me: number; foe: number; marks: number[]; burn: number[]; n: number; shield: Shield; order: Way[]; shown: boolean; aims: boolean }
type Stage = { name: string; floor: number; rule: string }
export const STAGES: readonly Stage[] = [
  { name: 'En el aire', floor: 90, rule: 'Subir o bajar hasta quedar a su altura, y ahí usar el sable.' },
  { name: 'Los láseres', floor: 80, rule: 'Moverse sin pisar lo marcado ni lo que arde. Después de esquivar ocho, usar el cañón.' },
  { name: 'El escudo', floor: 60, rule: 'Escudo rojo: sable. Azul: cañón. Sin escudo: puño. En turno primo, siempre cubrirse.' },
  { name: 'La secuencia', floor: 35, rule: 'Aprenderse los pasos y repetirlos de memoria, en orden.' },
  { name: 'El cañón', floor: 10, rule: 'Cada carga suma de 2 a 4, y disparar saca eso. Si pasa de 10, explota. Se repara 1 por turno. Si apunta, cubrirse.' },
  { name: 'Sable contra sable', floor: 0, rule: 'Cada intento entra seis de cada diez veces. Fallar gasta blindaje.' },
]
export const stageOf = (hp: number) => STAGES.findIndex(s => hp > s.floor)
const isPrime = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true }
const die = (n: number, random: () => number) => Math.min(n - 1, Math.floor(random() * n))
const W = DUEL.wide
/** La casilla a la que lleva un paso, o -1 si se sale. */
export function stepTo(at: number, way: Way): number {
  const [x, y] = [at % W, Math.floor(at / W)]
  const [a, b] = way === 'arriba' ? [x, y - 1] : way === 'abajo' ? [x, y + 1] : way === 'izquierda' ? [x - 1, y] : [x + 1, y]
  return a < 0 || b < 0 || a >= W || b >= W ? -1 : b * W + a
}
const near = (at: number) => WAYS.map(way => stepTo(at, way)).filter(c => c >= 0)
/** Hay adónde ir ahora, y también desde ahí. */
const escapes = (at: number, marks: readonly number[], burn: readonly number[]) =>
  near(at).some(a => !marks.includes(a) && !burn.includes(a) && near(a).some(b => !marks.includes(b)))
/** Lo próximo que estalla: donde está parado, y una fila o columna entera que deje salida. */
function aim(at: number, burn: readonly number[], random: () => number): { marks: number[]; burn: number[] } {
  const first = die(2 * W, random)
  for (let i = 0; i < 2 * W; i++) {
    const k = (first + i) % (2 * W)
    const row = Array.from({ length: W }, (_, j) => (k < W ? k * W + j : j * W + k - W))
    const marks = [...new Set([at, ...row])]
    if (marks.some(c => c !== at && !burn.includes(c)) && escapes(at, marks, burn)) return { marks, burn: [...burn] }
  }
  return { marks: [at], burn: escapes(at, [at], burn) ? [...burn] : [] }
}
const LENGTHS = [3, 4, 4, 5, 6] as const
/** Prepara lo que se ve al entrar a una fase, o al empezar otro intento. */
function set(r: Rematch, random: () => number): Rematch {
  const at = stageOf(r.hp)
  if (at === 1) { const me = W * 2 + 2; return { ...r, me, n: 0, ...aim(me, [], random) } }
  if (at === 2) return { ...r, shield: SHIELDS[die(3, random)]! }
  if (at === 3) return { ...r, n: 0, shown: true, order: Array.from({ length: LENGTHS[Math.min(4, Math.floor((60 - r.hp) / 5))]! }, () => WAYS[die(4, random)]!) }
  if (at === 4) return { ...r, n: 0, aims: false }
  return r
}
/** A dónde salta el rival después de un golpe: de 1 a 4 más arriba o más abajo. */
const jumps = (foe: number, random: () => number) => {
  const to = [-4, -3, -2, -1, 1, 2, 3, 4].map(d => foe + d).filter(h => h >= 1 && h <= DUEL.high)
  return to[die(to.length, random)]!
}
export const newRematch = (now: number, trial: boolean, random: () => number): Rematch =>
  ({ hp: DUEL.hp, armor: DUEL.armor, turn: 1, until: now + DUEL.ms, trial, text: '', me: 4, foe: jumps(4, random), marks: [], burn: [], n: 0, shield: 'no', order: [], shown: false, aims: false })
/** Los botones de este turno. */
export function actsOf(r: Rematch): Act[] {
  const at = stageOf(r.hp)
  if (at === 0) return ['arriba', 'sable', 'abajo']
  if (at === 1) return r.n >= DUEL.lasers ? ['canon'] : WAYS.filter(way => stepTo(r.me, way) >= 0)
  if (at === 2) return ['sable', 'canon', 'puno', 'cubrirse']
  if (at === 3) return r.shown ? ['listo'] : [...WAYS]
  if (at === 4) return ['cargar', ...(r.n ? (['canon'] as const) : []), 'cubrirse']
  return at === 5 ? ['sable'] : []
}
/** Lo que pide el escudo. */
export const breaks = (r: Rematch): Act => (isPrime(r.turn) ? 'cubrirse' : r.shield === 'rojo' ? 'sable' : r.shield === 'azul' ? 'canon' : 'puno')
/** Un turno. Cada error gasta blindaje; sin blindaje, pierde. */
export function clashOn(r: Rematch, move: Act, random: () => number): { rematch: Rematch; end: 'sigue' | 'gana' | 'pierde' } | null {
  const at = stageOf(r.hp)
  if (!actsOf(r).includes(move)) return null
  const next = { ...r, turn: r.turn + 1 }
  const on = (rematch: Rematch) => ({ rematch, end: 'sigue' as const })
  const miss = (text: string, more: Partial<Rematch> = {}) => {
    const rematch = { ...next, ...more, armor: r.armor - 1, text }
    return rematch.armor > 0 ? on(rematch) : { rematch, end: 'pierde' as const }
  }
  const hit = (n: number, text: string, more: Partial<Rematch> = {}) => {
    const hp = Math.max(STAGES[at]!.floor, r.hp - n)
    const passed = stageOf(hp) !== at
    const rematch = { ...next, ...more, hp, text: `${text} sacó ${r.hp - hp}.${passed ? ' Cambió de fase.' : ''}` }
    return on(passed || at === 2 || at === 3 ? set(rematch, random) : rematch)
  }
  if (at === 0) {
    if (move === 'sable') return r.me === r.foe ? hit(2, 'El sable', { foe: jumps(r.foe, random) }) : miss('El sable pasó de largo: no estaban a la misma altura.')
    const me = Math.min(DUEL.high, Math.max(1, r.me + (move === 'arriba' ? 1 : -1)))
    return (move === 'arriba') === r.foe > r.me && r.foe !== r.me ? on({ ...next, me, text: me === r.foe ? 'Quedó a su altura.' : 'Se acercó.' }) : miss(r.foe === r.me ? 'Lo tenía al lado, y se alejó.' : 'Se fue para el otro lado.', { me })
  }
  if (at === 1) {
    if (move === 'canon') return hit(10, 'El cañón')
    const me = stepTo(r.me, move as Way)
    const struck = r.marks.includes(me) || r.burn.includes(me)
    const n = r.n + 1
    // quien se quema arranca limpio, para no quedar encerrado
    const ahead = n >= DUEL.lasers ? { marks: [], burn: [] } : aim(me, struck ? [] : r.marks, random)
    return struck ? miss('Le dio un láser.', { me, n, ...ahead }) : on({ ...next, me, n, ...ahead, text: n >= DUEL.lasers ? 'Se quedó sin láseres: ¡el cañón!' : 'Esquivó.' })
  }
  if (at === 2) {
    const right = breaks(r)
    const shield = SHIELDS[die(3, random)]!
    if (move !== right) return miss(isPrime(r.turn) ? `El turno ${r.turn} es primo: había que cubrirse.` : `Había que usar ${right === 'canon' ? 'el cañón' : right === 'sable' ? 'el sable' : right === 'puno' ? 'el puño' : 'el escudo'}.`, { shield })
    return move === 'cubrirse' ? on({ ...next, shield, text: 'Se cubrió.' }) : hit(4, move === 'canon' ? 'El cañón' : move === 'sable' ? 'El sable' : 'El puño')
  }
  if (at === 3) {
    if (move === 'listo') return on({ ...next, shown: false, text: 'Ahora, de memoria.' })
    if (move !== r.order[r.n]) { const out = miss('Ese no era el paso. Va otra secuencia.'); return { ...out, rematch: set(out.rematch, random) } }
    return r.n + 1 < r.order.length ? on({ ...next, n: r.n + 1, text: 'Bien.' }) : hit(5, 'La secuencia')
  }
  if (at === 4) {
    const aims = !r.aims && random() < 0.3
    const mended = Math.min(STAGES[3]!.floor, r.hp + 1)
    if (r.aims && move !== 'cubrirse') return miss('Estaba apuntando, y le dio.', { aims: false, hp: mended })
    if (move === 'cubrirse') return on({ ...next, hp: mended, aims, text: r.aims ? 'Se cubrió justo.' : 'Se cubrió.' })
    if (move === 'canon') return hit(r.n, 'El cañón', { n: 0, aims })
    const n = r.n + 2 + die(3, random)
    return n > DUEL.heat ? miss('Se pasó de carga y explotó.', { n: 0, aims, hp: mended }) : on({ ...next, n, aims, hp: mended, text: `Carga: ${n} de ${DUEL.heat}.` })
  }
  return random() < DUEL.last ? { end: 'gana', rematch: { ...next, hp: 0, text: '¡El sable entró!' } } : miss('Los sables chocaron.')
}
/** La chance de ganar el último cruce con el blindaje que queda. */
export const winChance = (armor: number) => 1 - (1 - DUEL.last) ** armor
export function asRematch(raw: any): Rematch | null {
  const n = (x: unknown, top: number, least = 0) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(top, Math.max(least, Math.floor(x))) : least)
  if (!raw || typeof raw !== 'object' || !n(raw.hp, 100) || !n(raw.until, 1e15) || !n(raw.armor, 9)) return null
  const cells = (x: unknown) => (Array.isArray(x) ? x.filter(c => Number.isInteger(c) && c >= 0 && c < W * W) : [])
  return {
    hp: n(raw.hp, DUEL.hp, 1), armor: n(raw.armor, DUEL.armor, 1), turn: n(raw.turn, 1e6, 1), until: n(raw.until, 1e15), trial: raw.trial === true, text: typeof raw.text === 'string' ? raw.text : '',
    me: n(raw.me, W * W - 1), foe: n(raw.foe, DUEL.high, 1), marks: cells(raw.marks), burn: cells(raw.burn), n: n(raw.n, 20), shield: SHIELDS.includes(raw.shield) ? raw.shield : 'no',
    order: Array.isArray(raw.order) ? raw.order.filter((w: Way) => WAYS.includes(w)).slice(0, 6) : [], shown: raw.shown === true, aims: raw.aims === true,
  }
}
