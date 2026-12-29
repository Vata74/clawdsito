/**
 * La ETERNIDAD, lo que sigue después del vacío: se abre con llamas eternas, tiene sus propios dragones, uno más
 * fuerte que el otro, y un equipo que se mejora con las mismas llamas. Los números de Epic RPG son para miles de
 * viajes en el tiempo; acá son cien dragones y diez rangos de veinte niveles. Corre también en el servidor.
 */
/** Cada tantos dragones eternos vencidos, monedas épicas. */
export const MILESTONE = { each: 10, epic: 25 } as const
const HOUR = 3_600_000
export const ETERNAL = { top: 100, tiers: 10, levels: 20, open: 72 * HOUR, per: 0.02 } as const
/** Los golpes son los de Epic RPG: la chance y cuántas veces el ataque. */
export const BLOWS = {
  morder: { label: 'Morder', chance: 1, times: 1.2 }, clavar: { label: 'Clavar', chance: 0.7, times: 2 },
  aplastar: { label: 'Aplastar', chance: 0.4, times: 4 }, potencia: { label: 'Potencia', chance: 0.2, times: 5 },
} as const
export type Blow = keyof typeof BLOWS
export const isBlow = (b: unknown): b is Blow => typeof b === 'string' && Object.hasOwn(BLOWS, b)
export type Slot2 = 'espada' | 'armadura'
/** `n`: los dragones eternos vencidos. `until`: hasta cuándo está abierta. */
export type Eternal = { n: number; until: number; flames: number; espada: number; armadura: number; fight: { hp: number; life: number; text: string } | null }
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const STEPS = ETERNAL.tiers * ETERNAL.levels
/** El equipo se guarda en pasos: 0 es rango 1, nivel 1. */
export const tierOfStep = (step: number) => ({ tier: 1 + Math.floor(step / ETERNAL.levels), level: 1 + (step % ETERNAL.levels) })
export const newEternal = (): Eternal => ({ n: 0, until: 0, flames: 0, espada: 0, armadura: 0, fight: null })
export function asEternal(e: any): Eternal | null {
  if (!e || typeof e !== 'object') return null
  const step = (n: unknown) => Math.min(STEPS - 1, count(n))
  const f = e.fight
  return { n: Math.min(ETERNAL.top, count(e.n)), until: count(e.until), flames: count(e.flames), espada: step(e.espada), armadura: step(e.armadura), fight: count(f?.hp) && count(f.life) ? { hp: count(f.hp), life: count(f.life), text: typeof f.text === 'string' ? f.text : '' } : null }
}
/** Se llega al vencer dos veces al dragón de la cima, y no se pierde al viajar en el tiempo. */
export const ETERNAL_WINS = 2
export const eternalOf = (game: { eternal: Eternal | null; done: Record<string, number> }): Eternal | null =>
  game.eternal ?? ((game.done.calabozo16 ?? 0) >= ETERNAL_WINS ? newEternal() : null)
/** Las llamas que sueltan los monstruos: el doble con la ETERNIDAD abierta. */
export const FLAMES = { cazar: { chance: 0.2, n: 1 }, aventura: { chance: 1, n: 3 }, open: 2 } as const
export function flamesOf(e: Eternal, kind: 'cazar' | 'aventura', now: number, random: () => number) {
  const { chance, n } = FLAMES[kind]
  return random() < chance ? n * (e.until > now ? FLAMES.open : 1) : 0
}
export const openCost = (e: Eternal) => 10 + 2 * e.n
/** Cada dragón vencido suma; el que sigue es más duro. */
export const beast = (n: number) => ({ hp: 100 + 38 * n, hit: Math.round(18 + 8.5 * n) })
export const eternalHit = (e: Eternal) => 20 + 6 * e.espada
export const eternalLife = (e: Eternal) => 100 + 14 * e.armadura
/** Lo que mejora el conjunto: manda la pieza de menor rango. */
export const setTier = (e: Eternal | null) => (e ? Math.min(tierOfStep(e.espada).tier, tierOfStep(e.armadura).tier) : 0)
export const eternalBoost = (game: { eternal: Eternal | null }) => (game.eternal ? ETERNAL.per * setTier(game.eternal) : 0)
/** Mejorar una pieza: cuesta tantas llamas como su rango. Cuanto más nivel, menos chance de subir y más de bajar. */
export function forgeOdds(step: number) {
  const { level } = tierOfStep(step)
  return { up: Math.max(0.25, 1 - 0.04 * (level - 1)), down: level > 1 ? 0.01 * (level - 1) : 0 }
}
export const forgeCost = (step: number) => tierOfStep(step).tier
export const canForge = (step: number) => step < STEPS - 1
/** Hasta `times` intentos seguidos; para al cambiar de rango o sin llamas. */
export function forge(e: Eternal, slot: Slot2, times: number, random: () => number): { eternal: Eternal; tries: number; moved: number } | null {
  if (e.fight || !canForge(e[slot]) || e.flames < forgeCost(e[slot])) return null
  let { flames } = e
  let step = e[slot]
  let tries = 0
  const { tier } = tierOfStep(step)
  while (tries < times && canForge(step) && tierOfStep(step).tier === tier && flames >= tier) {
    flames -= tier; tries++
    const { up, down } = forgeOdds(step)
    const at = random()
    if (at < up) step++
    else if (at > 1 - down) step--
  }
  return { tries, moved: step - e[slot], eternal: { ...e, flames, [slot]: step } }
}
export function blow(e: Eternal, move: Blow, random: () => number): { eternal: Eternal; end: 'sigue' | 'gana' | 'pierde'; flames: number; hurt: boolean } | null {
  if (!e.fight || e.n >= ETERNAL.top) return null
  const { hit } = beast(e.n)
  const { label, chance, times } = BLOWS[move]
  const landed = random() < chance
  const dealt = landed ? Math.round(eternalHit(e) * times) : 0
  const hp = e.fight.hp - dealt
  if (hp <= 0) {
    const flames = 4 + Math.floor(e.n / 4)
    return { end: 'gana', flames, hurt: false, eternal: { ...e, n: e.n + 1, flames: e.flames + flames, fight: null } }
  }
  const taken = Math.round(hit * (0.8 + 0.4 * random()))
  const life = e.fight.life - taken
  if (life <= 0) return { end: 'pierde', flames: 0, hurt: true, eternal: { ...e, fight: null } }
  return { end: 'sigue', flames: 0, hurt: true, eternal: { ...e, fight: { hp, life, text: `${label}: ${landed ? `sacó ${dealt}` : 'falló'}. El dragón sacó ${taken}.` } } }
}
