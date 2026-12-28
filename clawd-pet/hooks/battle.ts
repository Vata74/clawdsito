// La aventura: vida, caza y jefes. Todo son cuentas sobre la partida; quien llama trae la hora y el azar.
import { coinsOf, levelOf } from './game'
import type { Game, Haul, Item } from './game'

export type Range = readonly [number, number]
export type Zone = {
  name: string
  monsters: readonly { id: string; name: string }[]
  hit: Range; coins: Range; xp: Range; drop: Item
  boss: { id: string; name: string; hp: number; hit: number; coins: number; xp: number; level: number; gear: number } // `level` y `gear`: con qué conviene ir
}
export const ZONES: readonly Zone[] = [
  {
    name: 'Bosque', monsters: [{ id: 'baba', name: 'una baba' }, { id: 'hongo', name: 'un hongo' }],
    hit: [8, 18], coins: [3, 8], xp: [3, 5], drop: 'gel',
    boss: { id: 'rey', name: 'Rey Baba', hp: 120, hit: 16, coins: 150, xp: 60, level: 4, gear: 0 },
  },
  {
    name: 'Cueva', monsters: [{ id: 'murcielago', name: 'un murciélago' }, { id: 'arana', name: 'una araña' }],
    hit: [22, 38], coins: [8, 16], xp: [6, 9], drop: 'ala',
    boss: { id: 'golem', name: 'Gólem', hp: 300, hit: 34, coins: 500, xp: 150, level: 9, gear: 1 },
  },
  {
    name: 'Costa', monsters: [{ id: 'medusa', name: 'una medusa' }, { id: 'erizo', name: 'un erizo' }],
    hit: [40, 62], coins: [15, 28], xp: [10, 14], drop: 'tinta',
    boss: { id: 'kraken', name: 'Kraken', hp: 600, hit: 58, coins: 1500, xp: 300, level: 15, gear: 3 },
  },
]
export const HUNT_MS = 60_000
export const BOSS_MS = 3 * 3_600_000 // unas tres peleas por jornada de 9 horas
export const RETRY_MS = 3_600_000 // después de perder o huir
export const HEAL = { price: 25, pocion: 50, manzana: 15 }
const REGEN_MS = 60_000 // cada tanto vuelve un 2% de la vida

const between = ([min, max]: Range, random: () => number) => min + Math.floor(random() * (max - min + 1))
const levelNow = (game: Game) => levelOf(game.xp).level
export const maxLife = (game: Game) => 100 + 5 * (levelNow(game) - 1)
export const attackOf = (game: Game) => 10 + 2 * (levelNow(game) - 1) + 12 * game.gear.espada
export const defenseOf = (game: Game) => levelNow(game) - 1 + 10 * game.gear.armadura

/** La vida de ahora: vuelve sola de a poco, salvo en medio de una pelea. */
export function lifeOf(game: Game, now: number): number {
  const max = maxLife(game)
  const rests = game.fight ? 0 : Math.floor(Math.max(0, now - game.hurtAt) / REGEN_MS)
  return Math.max(1, Math.min(max, max - game.hurt + Math.ceil(max * 0.02) * rests))
}
/** Deja la vida en `life` y arranca de ahí la recuperación. */
const withLife = (game: Game, life: number, now: number): Game => ({ ...game, hurt: Math.max(0, maxLife(game) - life), hurtAt: now })

export const zoneOf = (game: Game) => ZONES[Math.min(game.zone, game.open)]!
export const huntWait = (game: Game, now: number) => Math.min(HUNT_MS, Math.max(0, game.huntAt - now))
export const bossWait = (game: Game, now: number) => Math.min(BOSS_MS, Math.max(0, game.bossAt - now))

const gain = (game: Game, coins: number, xp: number, items: Haul['items']): Game => {
  const all = { ...game.items }
  for (const [item, n] of Object.entries(items) as [Item, number][]) all[item] = (all[item] ?? 0) + n
  return { ...game, coins: game.coins + coins, xp: game.xp + xp, items: all }
}

export type Hunt = { game: Game; monster: Zone['monsters'][number]; lost: number; fell: boolean; coins: number; xp: number; items: Haul['items'] }
/** Una salida de caza. Si la vida no alcanza, Clawd vuelve con un cuarto y sin nada; no pierde nivel ni cosas. */
export function hunt(game: Game, now: number, random: () => number = Math.random): Hunt {
  const zone = zoneOf(game)
  const monster = zone.monsters[Math.floor(random() * zone.monsters.length)]!
  const lost = Math.max(1, between(zone.hit, random) - defenseOf(game))
  const life = lifeOf(game, now) - lost
  const next = { ...game, huntAt: now + HUNT_MS }
  if (life <= 0) return { game: withLife(next, Math.ceil(maxLife(game) / 4), now), monster, lost, fell: true, coins: 0, xp: 0, items: {} }
  const items: Haul['items'] = random() < 0.35 ? { [zone.drop]: 1 } : {}
  const coins = coinsOf(game, { coins: between(zone.coins, random) })
  const xp = between(zone.xp, random)
  return { game: gain({ ...withLife(next, life, now), hunted: game.hunted + 1 }, coins, xp, items), monster, lost, fell: false, coins, xp, items }
}

export function heal(game: Game, now: number, what: 'pocion' | 'manzana'): Game | null {
  if (lifeOf(game, now) >= maxLife(game)) return null
  const items = { ...game.items }
  if (what === 'pocion' ? game.potions < 1 : !items.manzana) return null
  if (what === 'manzana' && !(items.manzana! -= 1)) delete items.manzana
  return withLife({ ...game, items, potions: game.potions - (what === 'pocion' ? 1 : 0) }, lifeOf(game, now) + HEAL[what], now)
}

// --- el jefe, por turnos ---
export type Move = 'golpe' | 'fuerte' | 'defensa' | 'pocion' | 'huir'
export type Turn = { game: Game; end: 'sigue' | 'gana' | 'pierde' | 'huye'; text: string; zone: Zone; coins: number }

export const startFight = (game: Game, now: number): Game | null =>
  game.fight || bossWait(game, now) > 0
    ? null
    : { ...withLife(game, lifeOf(game, now), now), bossAt: now + BOSS_MS, fight: { zone: ZONES.indexOf(zoneOf(game)), hp: zoneOf(game).boss.hp, heavy: false, charged: false, text: '' } }

/** Un turno: Clawd hace lo suyo y el jefe contesta. Avisa un turno antes cuando prepara un golpe doble. */
export function fightTurn(game: Game, move: Move, now: number, random: () => number = Math.random): Turn | null {
  const fight = game.fight
  if (!fight || (move === 'pocion' && game.potions < 1)) return null
  const zone = ZONES[fight.zone]!
  const { boss } = zone
  const spread = () => 0.85 + 0.3 * random()
  if (move === 'huir') return { game: { ...game, fight: null, hurtAt: now, bossAt: now + RETRY_MS }, end: 'huye', text: `Se escapó de ${boss.name}.`, zone, coins: 0 }

  let next = game
  let { hp, charged } = fight
  let text = ''
  if (move === 'golpe' || move === 'fuerte') {
    const lands = move === 'golpe' || random() < 0.6
    const dealt = lands ? Math.round(attackOf(game) * spread() * (move === 'fuerte' ? 2 : 1) * (charged ? 1.5 : 1)) : 0
    hp -= dealt
    charged = false
    text = lands ? `Le sacó ${dealt}.` : 'Erró el golpe.'
  } else if (move === 'defensa') {
    charged = true
    text = 'Se cubrió: su próximo golpe pega 50% más.'
  } else {
    next = withLife({ ...game, potions: game.potions - 1 }, Math.min(maxLife(game), lifeOf(game, now) + HEAL.pocion), now)
    text = 'Tomó una poción.'
  }
  if (hp <= 0) {
    const coins = coinsOf(game, boss)
    const won = gain({ ...next, fight: null, hurtAt: now, open: Math.max(game.open, Math.min(ZONES.length - 1, fight.zone + 1)), beaten: { ...game.beaten, [boss.id]: (game.beaten[boss.id] ?? 0) + 1 } }, coins, boss.xp, { [zone.drop]: 3 })
    return { game: won, end: 'gana', text: `¡Venció a ${boss.name}!`, zone, coins }
  }
  const raw = Math.max(1, Math.round(boss.hit * spread() * (fight.heavy ? 2 : 1)) - defenseOf(game))
  const lost = move === 'defensa' ? Math.ceil(raw / 3) : raw
  const life = lifeOf(next, now) - lost
  text += ` ${boss.name} le sacó ${lost}.`
  if (life <= 0) {
    const down = withLife({ ...next, fight: null, bossAt: now + RETRY_MS }, Math.ceil(maxLife(game) / 4), now)
    return { game: down, end: 'pierde', text: `${boss.name} fue demasiado.`, zone, coins: 0 }
  }
  const heavy = !fight.heavy && random() < 0.35
  return { game: { ...withLife(next, life, now), fight: { ...fight, hp, charged, heavy, text } }, end: 'sigue', text, zone, coins: 0 }
}
