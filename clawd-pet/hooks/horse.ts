/**
 * El caballo: se compra, se entrena con monedas, se cría con el de un amigo para subir de rango y corre
 * carreras. Corre también en el servidor. No importa nada de game.ts, que lo usa a él.
 */
/** `epic`: la epicidad, de 0 a 100, que sube criando con bayas épicas. */
export type Horse = { tier: number; level: number; kind: HorseKind; tries: number; epic?: number }
export type HorseKind = keyof typeof HORSES
/** Qué mejora cada tipo; `scale`, cuánto de la mejora entera le toca. */
export const HORSES = {
  dorado: { label: 'Dorado', gives: 'monedas al pelear', scale: 1 },
  sabio: { label: 'Sabio', gives: 'experiencia al pelear', scale: 0.8 },
  fuerte: { label: 'Fuerte', gives: 'ataque', scale: 0.5 },
  defensor: { label: 'Defensor', gives: 'defensa', scale: 0.5 },
  tanque: { label: 'Tanque', gives: 'vida', scale: 0.5 },
  magico: { label: 'Mágico', gives: 'lo que suman los encantamientos', scale: 0.5 },
  festivo: { label: 'Festivo', gives: 'chance de eventos al azar', scale: 1 },
  especial: { label: 'Especial', gives: 'monedas y experiencia en la misión épica', scale: 0.5 },
  superespecial: { label: 'Superespecial', gives: 'monedas y experiencia en la misión épica', scale: 0.5 },
} as const
const KINDS = Object.keys(HORSES) as HorseKind[]
/** Los dos especiales no salen al comprar ni con zanahorias: solo criando, y menos seguido. */
const RARE: readonly HorseKind[] = ['especial', 'superespecial']
export const RARE_ODDS = { especial: 0.08, superespecial: 0.04 } as const
export const HORSE = { price: 500, top: 10, feed: 5, saves: 4, pass: 4 } as const
/** La chance de subir a cada rango, desde el segundo, y en qué intento sale seguro. */
export const BREED = [[1, 1], [0.6, 3], [0.3, 5], [0.15, 8], [0.1, 12], [0.06, 18], [0.04, 25], [0.03, 35], [0.02, 50]] as const
/** Como en Epic RPG: cada punto mejora 0,5% lo que da el caballo, y cada 5 puntos, 4% lo que suma su rango. Pasados los 50 cuesta mucho más. */
export const EPICNESS = { top: 100, soft: 50, half: 40 } as const
export const epicChance = (horse: Horse, berries: number) => ((horse.epic ?? 0) >= EPICNESS.top ? 0 : (berries / (berries + EPICNESS.half)) * ((horse.epic ?? 0) >= EPICNESS.soft ? 0.2 : 1))
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
export const levelCap = (tier: number) => 10 + 10 * tier
/** `more`: los niveles que suma ser cajero pasado el 100. */
export function asHorse(raw: any, more = 0): Horse | null {
  const tier = Math.min(HORSE.top, count(raw?.tier))
  return tier && Object.hasOwn(HORSES, raw.kind) ? { tier, kind: raw.kind, level: Math.min(levelCap(tier) + more, Math.max(1, count(raw.level))), tries: count(raw.tries), ...(count(raw.epic) ? { epic: Math.min(EPICNESS.top, count(raw.epic)) } : {}) } : null
}
/** Cuánto suma, en partes de uno, para lo que mejora ese tipo. */
export const horseBoost = (horse: Horse | null | undefined, kind: HorseKind) => (horse?.kind === kind ? (horse.level * (1.5 + 0.2 * horse.tier * (1 + 0.04 * Math.floor((horse.epic ?? 0) / 5))) * (1 + 0.005 * (horse.epic ?? 0)) * HORSES[kind].scale) / 100 : 0)
export const horseText = (horse: Horse) => `+${(100 * horseBoost(horse, horse.kind)).toFixed(1).replace('.', ',').replace(',0', '')}% de ${HORSES[horse.kind].gives}`
export const trainCost = (horse: Horse) => 300 * horse.level ** 3
const kindFor = (random: () => number, not?: HorseKind) => { const all = KINDS.filter(k => k !== not && !RARE.includes(k)); return all[Math.min(all.length - 1, Math.floor(random() * all.length))]! }
export const newHorse = (random: () => number): Horse => ({ tier: 1, level: 1, kind: kindFor(random), tries: 0 })
export const otherKind = (horse: Horse, random: () => number): Horse => ({ ...horse, kind: kindFor(random, horse.kind) })
/** El tipo con el que sale de una cría, si no se usó una ficha. */
export function bredKind(random: () => number): HorseKind {
  const luck = 1 - random()
  return luck <= RARE_ODDS.superespecial ? 'superespecial' : luck <= RARE_ODDS.superespecial + RARE_ODDS.especial ? 'especial' : kindFor(random)
}
/** La cría: si sale, sube de rango y conserva el nivel; si no, la próxima está más cerca. */
export function breedHorse(horse: Horse, random: () => number): { horse: Horse; won: boolean } | null {
  const odds = BREED[horse.tier - 1]
  if (!odds) return null
  const won = horse.tries + 1 >= odds[1] || random() < odds[0]
  return { won, horse: won ? { ...horse, tier: horse.tier + 1, tries: 0 } : { ...horse, tries: horse.tries + 1 } }
}

export type Runner = { name: string; tier: number; level: number; mine?: boolean }
const NAMES = ['Trueno', 'Canela', 'Relincho', 'Pampero'] as const
/** Una carrera de cinco: el caballo propio, los de los amigos y, si faltan, otros parecidos. */
export function runRace(horse: Horse, rivals: readonly Runner[], random: () => number): { order: Runner[]; place: number } {
  const field: Runner[] = [{ name: '', tier: horse.tier, level: horse.level, mine: true }, ...rivals.slice(0, 4)]
  for (let i = 0; field.length < 5; i++) field.push({ name: NAMES[i]!, tier: horse.tier, level: Math.max(1, Math.round(horse.level * (0.7 + 0.5 * random()))) })
  const order = field.map(r => ({ r, pace: (4 + r.level) * (1 + 0.3 * r.tier) * (0.5 + random()) })).sort((a, b) => b.pace - a.pace).map(({ r }) => r)
  return { order, place: 1 + order.findIndex(r => r.mine) }
}
export const RACE_PRIZE = [300, 180, 110, 60, 30] as const
