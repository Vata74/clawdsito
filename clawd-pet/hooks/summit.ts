/**
 * La pelea de la cima: 100 de vida, un número de turno y seis fases, cada una con su regla. En las primeras cuatro,
 * equivocarse es perder. Las reglas son las de Epic RPG, con menos turnos. Corre también en el servidor.
 */
export type Feat = 'golpe' | 'esquivar' | 'acelerar' | 'devolver'
export const FEATS: Record<Feat, string> = { golpe: 'Golpear', esquivar: 'Esquivar', acelerar: 'Acercarse', devolver: 'Devolver' }
export const isFeat = (move: unknown): move is Feat => typeof move === 'string' && Object.hasOwn(FEATS, move)
/** `left`: viene por la izquierda. `gap`: a cuántos pasos está. `fires`: las bolas de fuego que tira. */
export type Summit = { hp: number; turn: number; left: boolean; gap: number; fires: number; until: number; text: string }
export const SUMMIT = { hp: 100, essence: 3, pets: 4, tier: 5, ms: 30 * 60_000, bleed: 0.12, cool: 100 } as const
type Phase = { name: string; floor: number; hit: number; moves: readonly Feat[]; rule: string }
/** Cada fase llega hasta `floor` y cada golpe saca `hit`. */
export const PHASES: readonly Phase[] = [
  { name: 'A pie', floor: 90, hit: 3, moves: ['golpe', 'esquivar'], rule: 'Turno primo: golpear. Si no, esquivar.' },
  { name: 'Montado', floor: 65, hit: 5, moves: ['golpe', 'esquivar'], rule: 'Turno primo o múltiplo de 50: esquivar. Si no, golpear cuando viene por la izquierda en turno par o por la derecha en impar; en los demás, esquivar.' },
  { name: 'La persecución', floor: 30, hit: 9, moves: ['golpe', 'acelerar', 'esquivar'], rule: 'Turno primo o múltiplo de 50: esquivar. Si no, acercarse hasta tenerlo al lado, y ahí golpear.' },
  { name: 'Bolas de fuego', floor: 10, hit: 4, moves: ['devolver', 'esquivar'], rule: 'Turno primo o múltiplo de 50: esquivar, con tantas mascotas afuera como bolas de fuego. Si no, devolver, con una mascota menos.' },
  { name: 'Herido', floor: 1, hit: 5, moves: ['golpe', 'acelerar', 'esquivar'], rule: 'Pierde vida en cada turno: se puede curar. Turno par, primo o múltiplo de 50: esquivar. Si no, acercarse hasta tenerlo al lado, y ahí golpear.' },
  { name: 'El último golpe', floor: 0, hit: 1, moves: ['golpe'], rule: 'Queda un solo golpe, y sale según la onda.' },
]
export const phaseOf = (hp: number) => PHASES.findIndex(p => hp > p.floor)
export const isPrime = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true }
/** Lo que hay que hacer en este turno, y con cuántas mascotas afuera (null si da igual). */
export function answerOf(s: Summit): { move: Feat; out: number | null } {
  const { turn } = s
  const odd = turn % 2 === 1
  const special = isPrime(turn) || turn % 50 === 0
  const at = phaseOf(s.hp)
  const is = (move: Feat, out: number | null = null) => ({ move, out })
  if (at === 0) return is(isPrime(turn) ? 'golpe' : 'esquivar')
  if (at === 1) return is(!special && odd !== s.left ? 'golpe' : 'esquivar')
  if (at === 2) return is(special ? 'esquivar' : s.gap ? 'acelerar' : 'golpe')
  if (at === 3) return special ? is('esquivar', s.fires) : is('devolver', s.fires - 1)
  if (at === 4) return is(special || !odd ? 'esquivar' : s.gap ? 'acelerar' : 'golpe')
  return is('golpe')
}
/** La chance del último golpe, con la cuenta de Epic RPG pasada a la onda de acá. */
export const lastChance = (cool: number) => (cool <= SUMMIT.cool ? 0 : 1 - (SUMMIT.cool / cool) ** 2)
const die = (n: number, random: () => number) => Math.min(n - 1, Math.floor(random() * n))
const drawn = (s: Omit<Summit, 'left' | 'fires'>, random: () => number): Summit => ({ ...s, left: random() < 0.5, fires: 1 + die(4, random) })
export const newSummit = (now: number, random: () => number): Summit => drawn({ hp: SUMMIT.hp, turn: 1, gap: 2, until: now + SUMMIT.ms, text: '' }, random)
/** Un turno. `end` 'pierde' si se equivocó o si falló el último golpe. */
export function face(s: Summit, move: Feat, out: number, cool: number, random: () => number): { summit: Summit; end: 'sigue' | 'gana' | 'pierde' } | null {
  const at = phaseOf(s.hp)
  const phase = PHASES[at]
  if (!phase?.moves.includes(move)) return null
  const right = answerOf(s)
  if (at === 5) {
    const won = random() < lastChance(cool)
    return { end: won ? 'gana' : 'pierde', summit: { ...s, hp: won ? 0 : 1, text: won ? '¡El último golpe entró!' : 'El último golpe no entró.' } }
  }
  // herido ya no pega de una: equivocarse solo le hace perder el turno
  if (at === 4 && move !== right.move) return { end: 'sigue', summit: drawn({ ...s, turn: s.turn + 1, text: 'Ese no era el momento.' }, random) }
  if (move !== right.move || (right.out !== null && out !== right.out)) return { end: 'pierde', summit: { ...s, text: right.out !== null && move === right.move ? `Hacían falta ${right.out} mascotas afuera.` : `En el turno ${s.turn} había que ${FEATS[right.move].toLowerCase()}.` } }
  const hits = move === 'golpe' || move === 'devolver'
  const hp = hits ? Math.max(phase.floor, s.hp - phase.hit) : s.hp
  const text = move === 'acelerar' ? 'Se acercó.' : move === 'esquivar' ? 'Esquivó.' : `${move === 'golpe' ? 'El golpe' : 'La bola devuelta'} sacó ${s.hp - hp}.`
  return { end: 'sigue', summit: drawn({ ...s, hp, turn: s.turn + 1, gap: hits ? 1 + die(3, random) : Math.max(0, s.gap - (move === 'acelerar' ? 1 : 0)), text: hp !== s.hp && phaseOf(hp) !== at ? `${text} Cambió de fase.` : text }, random) }
}
export function asSummit(raw: any): Summit | null {
  const n = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0)
  return raw && n(raw.hp) && n(raw.turn) && n(raw.until) ? { hp: Math.min(SUMMIT.hp, n(raw.hp)), turn: n(raw.turn), left: raw.left === true, gap: Math.min(3, n(raw.gap)), fires: Math.min(4, Math.max(1, n(raw.fires))), until: n(raw.until), text: typeof raw.text === 'string' ? raw.text : '' } : null
}
