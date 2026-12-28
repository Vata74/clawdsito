// Las reglas del juego, sin dibujo ni reloj propio: qué se encuentra, cuánto se espera y cuánto
// falta para subir. Pensado para jornadas de unas 9 horas: ninguna espera cuenta con la noche.
export const ORES = ['piedra', 'carbon', 'hierro', 'oro', 'gema'] as const // de lo más común a lo más raro
export type Ore = (typeof ORES)[number]
export const ORE_NAMES: Record<Ore, string> = { piedra: 'Piedra', carbon: 'Carbón', hierro: 'Hierro', oro: 'Oro', gema: 'Gema' }
/** `mineAt`: cuándo se puede volver a minar, en milisegundos. */
export type Game = { v: 1; coins: number; xp: number; mined: number; mineAt: number; items: Partial<Record<Ore, number>> }
export type Haul = { items: Partial<Record<Ore, number>>; best: Ore; coins: number; xp: number }

export const MINE_MS = 5 * 60_000
export const TURN_XP = 2
export const newGame = (): Game => ({ v: 1, coins: 0, xp: 0, mined: 0, mineAt: 0, items: {} })

const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
/** Lo guardado, o un juego nuevo si no hay nada; un campo roto vuelve a cero sin perder el resto. */
export function asGame(raw: unknown): Game {
  const g = (raw && typeof raw === 'object' ? raw : {}) as Partial<Game>
  const items: Game['items'] = {}
  for (const ore of ORES) if (count(g.items?.[ore])) items[ore] = count(g.items?.[ore])
  return { v: 1, coins: count(g.coins), xp: count(g.xp), mined: count(g.mined), mineAt: count(g.mineAt), items }
}

// [mineral, probabilidad, mínimo, máximo]; piedra hay siempre
const VEINS: [Ore, number, number, number][] = [['piedra', 1, 2, 5], ['carbon', 0.45, 1, 3], ['hierro', 0.22, 1, 2], ['oro', 0.08, 1, 1], ['gema', 0.025, 1, 1]]
const between = (min: number, max: number, random: () => number) => min + Math.floor(random() * (max - min + 1))

export function dig(random: () => number = Math.random): Haul {
  const items: Haul['items'] = {}
  let best: Ore = 'piedra'
  for (const [ore, chance, min, max] of VEINS) if (random() < chance) {
    items[ore] = between(min, max, random)
    best = ore
  }
  return { items, best, coins: between(10, 25, random), xp: between(8, 12, random) }
}

export function mine(game: Game, now: number, haul: Haul): Game {
  const items = { ...game.items }
  for (const ore of ORES) if (haul.items[ore]) items[ore] = (items[ore] ?? 0) + haul.items[ore]!
  return { ...game, items, coins: game.coins + coinsOf(game, haul), xp: game.xp + haul.xp, mined: game.mined + 1, mineAt: now + MINE_MS }
}

/** Lo que falta para minar. Un reloj atrasado no puede dejar una espera más larga que la normal. */
export const mineWait = (game: Game, now: number) => Math.min(MINE_MS, Math.max(0, game.mineAt - now))

/** El nivel de aventura: el primero pide 50 de experiencia y cada uno, 25 más que el anterior. */
export function levelOf(xp: number): { level: number; into: number; need: number } {
  let level = 1
  let need = 50
  while (xp >= need) {
    xp -= need
    level++
    need += 25
  }
  return { level, into: xp, need }
}

// Los rangos: cada uno trae más monedas al minar que el anterior
const RANKS = [[1, 'Novato', 0], [5, 'Aprendiz', 10], [10, 'Minero', 20], [20, 'Aventurero', 30], [35, 'Veterano', 45], [50, 'Maestro', 60], [75, 'Leyenda', 80], [100, 'Mítico', 100]] as const
type Rank = { level: number; name: string; bonus: number }
const asRank = ([level, name, bonus]: (typeof RANKS)[number]): Rank => ({ level, name, bonus })
export const rankOf = (level: number): Rank => asRank([...RANKS].reverse().find(([from]) => from <= level) ?? RANKS[0])
export const nextRank = (level: number): Rank | null => {
  const next = RANKS.find(([from]) => from > level)
  return next ? asRank(next) : null
}
export const coinsOf = (game: Game, haul: Haul) => Math.round(haul.coins * (1 + rankOf(levelOf(game.xp).level).bonus / 100))

export const listItems = (items: Game['items']) =>
  ORES.filter(o => items[o]).reverse().map(o => `${items[o]} ${ORE_NAMES[o].toLowerCase()}`).join(', ')
export const clockText = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
