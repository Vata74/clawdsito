/**
 * Los dragones 1 a 9 y cómo se les pega, solo o en grupo. Este archivo corre también en el servidor
 * (server/index.ts), que decide las peleas en grupo: por eso no importa nada.
 */
export type Move = 'mordida' | 'estocada' | 'poder' | 'pina' | 'cura' | 'esquiva'
/** `chance` de que salga y `hit`, el daño en veces el ataque. */
export const MOVES: Record<Move, { label: string; chance: number; hit: number; about: string }> = {
  mordida: { label: 'Mordida', chance: 1, hit: 1.2, about: 'pega 120%, 100% de precisión' },
  estocada: { label: 'Estocada', chance: 0.7, hit: 2, about: 'pega 200%, 70% de precisión' },
  poder: { label: 'Poder', chance: 0.4, hit: 4, about: 'pega 400%, 40% de precisión' },
  pina: { label: 'Piña épica', chance: 0.05, hit: 40, about: 'pega 4000%, 5% de precisión' },
  cura: { label: 'Hechizo', chance: 0.9, hit: 0, about: 'cura 20% de la vida, 90% de precisión' },
  esquiva: { label: 'Esquivar', chance: 0.5, hit: 1.5, about: 'evita el golpe y pega 150%, 50% de precisión' },
}
const BASIC: readonly Move[] = ['mordida', 'estocada', 'poder']
export type Dungeon = { name: string; key: number; hp: number; at: number; coins: readonly [number, number]; moves: readonly Move[]; level: number; attack: number; defense: number }
const dungeon = (name: string, key: number, hp: number, at: number, coins: readonly [number, number], extra: Move | null, level: number, attack: number, defense: number): Dungeon =>
  ({ name, key, hp, at, coins, moves: extra ? [...BASIC, extra] : BASIC, level, attack, defense })
/** Uno por área; vencerlo abre la que sigue. Los últimos tres números, con qué conviene entrar. */
export const DUNGEONS: readonly Dungeon[] = [
  dungeon('Dragón Abuelo', 5_000, 50, 37, [10_000, 45_000], null, 5, 9, 14),
  dungeon('Dragón Bisabuelo', 25_000, 225, 71, [30_000, 50_000], 'pina', 10, 37, 48),
  dungeon('Dragón Tatarabuelo', 60_000, 425, 109, [50_000, 70_000], 'pina', 15, 93, 91),
  dungeon('Dragón Violeta', 150_000, 625, 143, [75_000, 110_000], 'cura', 20, 101, 105),
  dungeon('Dragón Ni Idea', 350_000, 1_500, 179, [90_000, 150_000], 'cura', 30, 167, 130),
  dungeon('Dragón Risueño', 600_000, 2_500, 215, [120_000, 190_000], 'cura', 30, 214, 176),
  dungeon('Dragón Retro', 1_000_000, 4_000, 253, [140_000, 220_000], 'esquiva', 40, 257, 234),
  dungeon('Dragón Meme', 1_500_000, 6_000, 286, [170_000, 270_000], 'esquiva', 55, 282, 262),
  dungeon('Dragón Uwu', 2_500_000, 15_000, 283, [210_000, 310_000], 'esquiva', 55, 282, 459),
]

/** Los de las áreas 11 a 15. El 10 no está: se pelea de a dos, con otras reglas (duo.ts). */
const LATE: Record<number, Dungeon> = {
  10: dungeon('Dragón Cósmico', 15_000_000, 20_000, 610, [400_000, 600_000], 'cura', 70, 590, 590),
  11: dungeon('Dragón de Piedra', 25_000_000, 30_000, 622, [700_000, 1_000_000], 'cura', 75, 800, 600),
  12: dungeon('Dragón Fantasma', 40_000_000, 36_000, 828, [1_000_000, 1_500_000], 'esquiva', 80, 810, 810),
  13: dungeon('Dragón de Lava', 60_000_000, 50_000, 837, [1_500_000, 2_200_000], 'esquiva', 85, 1060, 820),
  14: dungeon('Dragón del Tiempo', 100_000_000, 52_000, 1_094, [2_500_000, 4_000_000], 'cura', 90, 1070, 1070),
  // la cima, para quien ya venció a todos
  15: dungeon('Dragón Épico', 100_000_000, 60_000, 1_180, [6_000_000, 9_000_000], 'cura', 100, 1180, 1180),
}
/** Los del vacío, uno por área: se pelean parado ahí, solo o en grupo, sin llave. */
export const ABYSS = 20
export const isAbyssal = (i: number) => i > ABYSS && i <= ABYSS + 5
Object.assign(LATE, {
  21: dungeon('Dragón Vacío', 0, 75_000, 1_464, [10_000_000, 14_000_000], 'cura', 80, 1_440, 1_440),
  22: dungeon('Dragón Abismal', 0, 100_000, 1_886, [16_000_000, 22_000_000], 'cura', 80, 1_860, 1_860),
  23: dungeon('Dragón Corrupto', 0, 130_000, 2_398, [25_000_000, 35_000_000], 'cura', 80, 2_370, 2_370),
  24: dungeon('Dragón Estelar', 0, 170_000, 3_120, [40_000_000, 55_000_000], 'cura', 80, 3_090, 3_090),
  25: dungeon('Dragón del Fin', 0, 225_000, 4_052, [65_000_000, 90_000_000], 'cura', 80, 4_020, 4_020),
})
/** El de Navidad se junta aparte: de 2 a 3, de cualquier área, y tienen que quedar todos en pie. Su fuerza sale de quienes pelean. */
export const CANDY = 20
const CANDY_DRAGON = dungeon('Dragón de Caramelo', 0, 0, 0, [0, 0], 'cura', 1, 0, 0)
export const dungeonOf = (i: number): Dungeon | undefined => (i === CANDY ? CANDY_DRAGON : (DUNGEONS[i] ?? LATE[i]))
export const mostIn = (i: number) => (i === CANDY ? 3 : PARTY.most)
/** A cada quien le saca parecido, según su propia defensa y vida: así se puede ir con alguien de mucho menos nivel. */
const candyAt = (m: Fighter) => m.defense + 0.2 * m.max
/** Tres vueltas de golpes por cabeza. `at` es el promedio; al pegar se ajusta a quien le toca. */
const candyOf = (members: readonly Fighter[]) => ({
  hp: Math.round(3.4 * members.reduce((sum, m) => sum + m.attack, 0)),
  at: Math.max(1, Math.round(members.reduce((sum, m) => sum + candyAt(m), 0) / members.length)),
})

export type Fighter = { attack: number; defense: number; life: number; max: number }
export type Dragon = { hp: number; max: number; at: number; second: boolean }
/** Un golpe y la respuesta del dragón, que pega su ataque menos la defensa del que le pegó. */
export function clash<D extends Dragon>(who: Fighter, dragon: D, name: string, move: Move, random: () => number = Math.random): { life: number; lost: number; dragon: D; text: string } {
  const { chance, hit } = MOVES[move]
  const lands = chance === 1 || random() < chance
  let { hp, at, second } = dragon
  let life = who.life
  let text = ''
  const dealt = lands ? Math.round(who.attack * hit) : 0
  hp -= dealt
  if (!lands) text = 'El golpe falló.'
  else if (move === 'cura') {
    const healed = Math.max(0, Math.min(who.max - life, Math.round(who.max * 0.2)))
    life += healed
    text = `Recuperó ${healed} de vida.`
  } else text = move === 'esquiva' ? `Esquivó, y su golpe sacó ${dealt}.` : `Su golpe sacó ${dealt}.`

  // cosas raras que pasan cada tanto
  const luck = random()
  if (hp <= 0 && !second && luck < 0.03) {
    second = true
    hp = Math.round(dragon.max * 1.2)
    at = Math.round(at * 2.5)
    text += ` ¡${name} pasó a la segunda fase!`
  } else if (hp > 0 && luck < 0.01) {
    hp = 0
    text += ` ¡${name} se quedó dormido!`
  } else if (hp > 0 && luck < 0.02) {
    hp = dragon.max
    text += ` ${name} tomó una poción y se llenó de vida.`
  } else if (hp > 0 && luck < 0.035) {
    at = Math.round(at * 1.5)
    text += ` ${name} se comió una manzana: ahora pega más.`
  }
  hp = Math.max(0, hp)
  const after = { ...dragon, hp, at, second }
  if (hp === 0) return { life, lost: 0, dragon: after, text }
  const dodged = move === 'esquiva' && lands
  const lost = dodged ? 0 : Math.max(0, Math.round((at - who.defense) * (0.9 + 0.2 * random())))
  if (!dodged) text += lost ? ` El de ${name} sacó ${lost}.` : ` ${name} no le hizo nada.`
  return { life: Math.max(0, life - lost), lost, dragon: after, text }
}

// --- en grupo: de 2 a 4 de la misma área, cada uno con su llave. Con 3 o 4 el dragón tiene más vida (wiki) ---
export const PARTY = { most: 4, hp: [1, 1, 1, 1.5, 2], minutes: 2.5, count: 60_000 } as const
/** Cuántos hacen falta: con el de Caramelo se puede ir solo. */
export const leastIn = (i: number) => (i === CANDY ? 1 : 2)
export type Member = Fighter & { id: number; nick: string; gone: boolean }
/** `dungeon`: cuál de los nueve. `turn`: a quién le toca. `step`: cuántos golpes van. `until`: cuándo se acaba el tiempo. */
export type Party = Dragon & { dungeon: number; members: Member[]; turn: number; step: number; until: number; text: string; end: '' | 'gana' | 'pierde' }
export function newParty(dungeon: number, members: Member[], now: number): Party {
  const { hp, at } = dungeon === CANDY ? candyOf(members) : dungeonOf(dungeon)!
  const max = Math.round(hp * (dungeon === CANDY ? 1 : PARTY.hp[members.length]!))
  return { dungeon, members, hp: max, max, at, second: false, turn: members[0]!.id, step: 0, until: now + members.length * PARTY.minutes * 60_000, text: '', end: '' }
}
/** Le pasa el turno al siguiente que siga en pie; si no queda nadie, perdieron. */
function pass(p: Party): Party {
  const at = p.members.findIndex(m => m.id === p.turn)
  const next = [...p.members.slice(at + 1), ...p.members.slice(0, at + 1)].find(m => m.life > 0 && !m.gone)
  return next ? { ...p, turn: next.id } : { ...p, end: 'pierde', text: `${p.text} No quedó nadie en pie.`.trim() }
}
/** Con cuánto le pega a esta persona. Lo que el de Caramelo pega de más por la segunda fase o la manzana vale para todos. */
export function hitsFor(p: Party, id: number): number {
  const me = p.members.find(m => m.id === id)
  return me && p.dungeon === CANDY ? Math.max(1, Math.round(candyAt(me) * p.at / candyOf(p.members).at)) : p.at
}
/** El golpe de quien tiene el turno; null si no le toca o no puede. */
export function hitParty(p: Party, id: number, step: number, move: Move, random: () => number = Math.random): Party | null {
  const me = p.members.find(m => m.id === id)
  const dungeon = dungeonOf(p.dungeon)!
  if (p.end || !me || p.turn !== id || p.step !== step || !dungeon.moves.includes(move)) return null
  const mine = hitsFor(p, id)
  const { life, dragon: hurt, text } = clash(me, { ...p, at: mine }, dungeon.name, move, random)
  const dragon = { ...hurt, at: hurt.at === mine ? p.at : Math.round(p.at * hurt.at / mine) }
  const next: Party = { ...dragon, step: step + 1, members: p.members.map(m => (m.id === id ? { ...m, life } : m)), text: `${me.nick}: ${text}${life ? '' : ` ${me.nick} cayó.`}` }
  if (p.dungeon === CANDY && !life) return { ...next, end: 'pierde', text: `${next.text} Tenían que quedar todos en pie.` }
  return next.hp === 0 ? { ...next, end: 'gana' } : pass(next)
}
/** Alguien se va en plena pelea: para esa persona es perder, y los demás siguen. */
export function leaveParty(p: Party, id: number): Party {
  const me = p.members.find(m => m.id === id)
  if (p.end || !me || me.gone) return p
  const next = { ...p, step: p.step + 1, members: p.members.map(m => (m.id === id ? { ...m, gone: true } : m)), text: `${me.nick} se fue de la pelea.` }
  if (p.dungeon === CANDY) return { ...next, end: 'pierde' }
  return p.turn === id || !next.members.some(m => m.life > 0 && !m.gone) ? pass(next) : next
}
/** Ganan todos los que se quedaron, también los que cayeron. */
export const partyWon = (p: Party, id: number) => p.end === 'gana' && p.members.some(m => m.id === id && !m.gone)
