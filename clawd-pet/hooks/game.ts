// Las reglas del juego, sin dibujo ni reloj propio: qué se encuentra, cuánto se espera, qué se
// compra y cuánto falta para subir. Pensado para jornadas de unas 9 horas: ninguna espera cuenta
// con la noche.

/** Los trabajos comparten la espera: hay que elegir a cuál ir. Lo que dan, de lo común a lo más raro. */
export const JOBS = {
  minar: { label: 'Minar', clip: 'Mining', doing: 'minando…', tool: 'pico', items: ['piedra', 'carbon', 'hierro', 'oro', 'gema'] },
  talar: { label: 'Talar', clip: 'Chopping', doing: 'talando…', tool: 'hacha', items: ['madera', 'manzana', 'miel', 'ambar', 'hoja'] },
  pescar: { label: 'Pescar', clip: 'Fishing', doing: 'pescando…', tool: 'cana', items: ['sardina', 'trucha', 'pulpo', 'dorado', 'perla'] },
} as const
export type Job = keyof typeof JOBS
/** Lo que dejan los monstruos, uno por zona. */
export const DROPS = { gel: 4, ala: 9, tinta: 18 } as const // y lo que valen
export type Item = (typeof JOBS)[Job]['items'][number] | keyof typeof DROPS
export type Tool = (typeof JOBS)[Job]['tool']
export const JOB_NAMES = Object.keys(JOBS) as Job[]
export const DROP_NAMES = Object.keys(DROPS) as (keyof typeof DROPS)[]
export const ITEMS: readonly Item[] = [...JOB_NAMES.flatMap(job => [...JOBS[job].items]), ...DROP_NAMES]
export const ITEM_NAMES: Record<Item, string> = {
  piedra: 'Piedra', carbon: 'Carbón', hierro: 'Hierro', oro: 'Oro', gema: 'Gema',
  madera: 'Madera', manzana: 'Manzana', miel: 'Miel', ambar: 'Ámbar', hoja: 'Hoja mágica',
  sardina: 'Sardina', trucha: 'Trucha', pulpo: 'Pulpo', dorado: 'Pez dorado', perla: 'Perla',
  gel: 'Gelatina', ala: 'Ala', tinta: 'Tinta',
}
export type Gear = 'espada' | 'armadura'
export const TOOL_NAMES: Record<Tool | Gear, string> = { pico: 'Pico', hacha: 'Hacha', cana: 'Caña', espada: 'Espada', armadura: 'Armadura' }

type Items = Partial<Record<Item, number>>
/** La pelea en curso: `heavy`, el jefe prepara un golpe doble; `charged`, Clawd viene de cubrirse. */
export type Fight = { zone: number; hp: number; heavy: boolean; charged: boolean; text: string }
/**
 * `jobAt`, `huntAt`, `bossAt`: cuándo se puede volver a cada cosa, en milisegundos. `tools` y `gear`:
 * el nivel de cada herramienta y del equipo. `hurt`: la vida que faltaba en `hurtAt`. `zone`: dónde
 * caza; `open`: la última zona abierta. `beaten`: cuántas veces venció a cada jefe.
 */
export type Game = {
  v: 1; coins: number; xp: number; jobAt: number; done: Record<Job, number>; tools: Record<Tool, number>; items: Items
  gear: Record<Gear, number>; potions: number; hurt: number; hurtAt: number; huntAt: number; hunted: number
  zone: number; open: number; bossAt: number; beaten: Record<string, number>; fight: Fight | null
}
export type Haul = { job: Job; items: Items; best: Item; coins: number; xp: number }

export const JOB_MS = 5 * 60_000
export const TURN_XP = 2
export const newGame = (): Game => ({
  v: 1, coins: 0, xp: 0, jobAt: 0, done: { minar: 0, talar: 0, pescar: 0 }, tools: { pico: 0, hacha: 0, cana: 0 }, items: {},
  gear: { espada: 0, armadura: 0 }, potions: 0, hurt: 0, hurtAt: 0, huntAt: 0, hunted: 0, zone: 0, open: 0, bossAt: 0, beaten: {}, fight: null,
})

const LAST_ZONE = 2 // hay tres (ZONES en battle.ts)
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
/**
 * Lo guardado, o un juego nuevo si no hay nada; un campo roto vuelve a cero sin perder el resto, y
 * uno que esta versión no conoce se conserva. Entiende lo que guardaba la versión que solo minaba.
 */
export function asGame(raw: unknown): Game {
  const g = (raw && typeof raw === 'object' ? raw : {}) as Record<string, any>
  const { mined, mineAt, ...rest } = g
  const items: Record<string, number> = {}
  for (const [id, n] of Object.entries(g.items ?? {})) if (count(n)) items[id] = count(n)
  const beaten: Record<string, number> = {}
  for (const [boss, n] of Object.entries(g.beaten ?? {})) if (count(n)) beaten[boss] = count(n)
  const open = Math.min(LAST_ZONE, count(g.open))
  const f = g.fight
  return {
    ...rest, v: 1, coins: count(g.coins), xp: count(g.xp), jobAt: count(g.jobAt ?? mineAt),
    done: { minar: count(g.done?.minar ?? mined), talar: count(g.done?.talar), pescar: count(g.done?.pescar) },
    tools: { pico: Math.min(3, count(g.tools?.pico)), hacha: Math.min(3, count(g.tools?.hacha)), cana: Math.min(3, count(g.tools?.cana)) },
    items: items as Items,
    gear: { espada: Math.min(3, count(g.gear?.espada)), armadura: Math.min(3, count(g.gear?.armadura)) },
    potions: count(g.potions), hurt: count(g.hurt), hurtAt: count(g.hurtAt), huntAt: count(g.huntAt), hunted: count(g.hunted),
    zone: Math.min(open, count(g.zone)), open, bossAt: count(g.bossAt), beaten,
    fight: f && count(f.hp) ? { zone: Math.min(LAST_ZONE, count(f.zone)), hp: count(f.hp), heavy: f.heavy === true, charged: f.charged === true, text: typeof f.text === 'string' ? f.text : '' } : null,
  }
}

// [probabilidad, mínimo, máximo] por rareza; lo más común sale siempre
const ODDS = [[1, 2, 5], [0.45, 1, 3], [0.22, 1, 2], [0.08, 1, 1], [0.025, 1, 1]] as const
const PRICES = [1, 3, 8, 25, 100] as const
const rarity = (item: Item) => Math.max(...JOB_NAMES.map(job => (JOBS[job].items as readonly Item[]).indexOf(item)))
export const priceOf = (item: Item): number => (DROPS as Partial<Record<Item, number>>)[item] ?? PRICES[rarity(item)]!
const between = (min: number, max: number, random: () => number) => min + Math.floor(random() * (max - min + 1))

/** Un rato de trabajo. Cada nivel de la herramienta trae una unidad más de lo común y 25% más de chance de lo raro. */
export function work(job: Job, tier = 0, random: () => number = Math.random): Haul {
  const kinds = JOBS[job].items as readonly Item[]
  const items: Items = {}
  let best = kinds[0]!
  kinds.forEach((item, i) => {
    const [chance, min, max] = ODDS[i]!
    if (random() >= chance * (i ? 1 + 0.25 * tier : 1)) return
    items[item] = between(min, max, random) + (i ? 0 : tier)
    best = item
  })
  return { job, items, best, coins: between(10, 25, random), xp: between(8, 12, random) }
}

export function collect(game: Game, now: number, haul: Haul): Game {
  const items = { ...game.items }
  for (const [item, n] of Object.entries(haul.items) as [Item, number][]) items[item] = (items[item] ?? 0) + n
  return { ...game, items, coins: game.coins + coinsOf(game, haul), xp: game.xp + haul.xp, done: { ...game.done, [haul.job]: game.done[haul.job] + 1 }, jobAt: now + JOB_MS }
}

/** Lo que falta para trabajar. Un reloj atrasado no puede dejar una espera más larga que la normal. */
export const jobWait = (game: Game, now: number) => Math.min(JOB_MS, Math.max(0, game.jobAt - now))

// --- la tienda: cada compra devuelve la partida que queda, o null si no se puede ---
export const TIERS = ['de madera', 'de hierro', 'de oro', 'de gema'] as const
type Cost = { coins: number; items: Items }
// piden cosas de los tres trabajos, para que ninguno sobre
const COSTS: Cost[] = [
  { coins: 100, items: { piedra: 15, madera: 10, sardina: 5 } },
  { coins: 400, items: { hierro: 4, miel: 4, pulpo: 4 } },
  { coins: 1500, items: { oro: 2, ambar: 2, dorado: 2 } },
]
const GEAR_COSTS: Record<Gear, Cost[]> = {
  espada: [{ coins: 120, items: { hierro: 2, madera: 8, gel: 4 } }, { coins: 500, items: { oro: 1, hierro: 3, ala: 5 } }, { coins: 1500, items: { gema: 1, oro: 2, tinta: 6 } }],
  armadura: [{ coins: 120, items: { piedra: 10, carbon: 4, gel: 4 } }, { coins: 500, items: { ambar: 1, hierro: 3, ala: 5 } }, { coins: 1500, items: { hoja: 1, ambar: 2, tinta: 6 } }],
}
export const isGear = (what: Tool | Gear): what is Gear => what in GEAR_COSTS
export const tierOf = (game: Game, what: Tool | Gear) => (isGear(what) ? game.gear[what] : game.tools[what])
const CROWN: Record<Tool, Item> = { pico: 'gema', hacha: 'hoja', cana: 'perla' }
/** Lo que cuesta el próximo nivel de una herramienta, o null si ya es la mejor. */
export function costOf(game: Game, tool: Tool | Gear): Cost | null {
  const tier = tierOf(game, tool)
  if (isGear(tool)) return GEAR_COSTS[tool][tier] ?? null
  const cost = COSTS[tier]
  if (!cost) return null
  return tier === 2 ? { ...cost, items: { ...cost.items, [CROWN[tool]]: 1 } } : cost
}
export const canPay = (game: Game, cost: Cost) => game.coins >= cost.coins && (Object.entries(cost.items) as [Item, number][]).every(([item, n]) => (game.items[item] ?? 0) >= n)

function take(items: Items, item: Item, n: number): Items {
  const left = { ...items, [item]: (items[item] ?? 0) - n }
  if (!left[item]) delete left[item]
  return left
}
export function upgrade(game: Game, tool: Tool | Gear): Game | null {
  const cost = costOf(game, tool)
  if (!cost || !canPay(game, cost)) return null
  const items = (Object.entries(cost.items) as [Item, number][]).reduce((all, [item, n]) => take(all, item, n), game.items)
  const paid = { ...game, coins: game.coins - cost.coins, items }
  return isGear(tool) ? { ...paid, gear: { ...game.gear, [tool]: game.gear[tool] + 1 } } : { ...paid, tools: { ...game.tools, [tool]: game.tools[tool] + 1 } }
}
export function sell(game: Game, item: Item, n: number): Game | null {
  const amount = Math.min(n, game.items[item] ?? 0)
  return amount > 0 ? { ...game, coins: game.coins + amount * priceOf(item), items: take(game.items, item, amount) } : null
}
export const FOOD = { price: 15, amount: 30 }
export const COFFEE = { price: 60 }
export const spend = (game: Game, coins: number): Game | null => (game.coins >= coins ? { ...game, coins: game.coins - coins } : null)
/** El café corta el descanso; descansado, no se vende. */
export function drink(game: Game, now: number): Game | null {
  const paid = jobWait(game, now) > 0 ? spend(game, COFFEE.price) : null
  return paid && { ...paid, jobAt: 0 }
}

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

// Los rangos: cada uno trae más monedas por trabajo que el anterior
const RANKS = [[1, 'Novato', 0], [5, 'Aprendiz', 10], [10, 'Minero', 20], [20, 'Aventurero', 30], [35, 'Veterano', 45], [50, 'Maestro', 60], [75, 'Leyenda', 80], [100, 'Mítico', 100]] as const
type Rank = { level: number; name: string; bonus: number }
const asRank = ([level, name, bonus]: (typeof RANKS)[number]): Rank => ({ level, name, bonus })
export const rankOf = (level: number): Rank => asRank([...RANKS].reverse().find(([from]) => from <= level) ?? RANKS[0])
export const nextRank = (level: number): Rank | null => {
  const next = RANKS.find(([from]) => from > level)
  return next ? asRank(next) : null
}
export const coinsOf = (game: Game, haul: { coins: number }) => Math.round(haul.coins * (1 + rankOf(levelOf(game.xp).level).bonus / 100))

/** "1 gema, 3 piedra": lo más raro primero. */
export const listItems = (items: Items) =>
  ITEMS.filter(i => items[i]).sort((a, b) => rarity(b) - rarity(a)).map(i => `${items[i]} ${ITEM_NAMES[i].toLowerCase()}`).join(', ')
/** "4:09", o "2 h 15 min" si falta más de una hora. */
export const clockText = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  if (s >= 3600) return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
