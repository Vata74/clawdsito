/** Las mascotas: aparecen al entrenar, se ganan con mimos, salen solas a buscar cosas, se fusionan y compiten. Corre también en el servidor. */
export const PETS = {
  gato: { label: 'Gato', one: 'un gato' }, perro: { label: 'Perro', one: 'un perro' }, conejo: { label: 'Conejo', one: 'un conejo' },
  loro: { label: 'Loro', one: 'un loro' }, dragoncito: { label: 'Dragoncito', one: 'un dragoncito' },
} as const
export type PetKind = keyof typeof PETS
export const SKILLS = { veloz: 'Veloz: tarda 3 horas en vez de 4', forzudo: 'Forzuda: trae 50% más monedas', olfato: 'Buen olfato: encuentra el doble de cajas' } as const
export type Skill = keyof typeof SKILLS | ''
/** `back`: cuándo vuelve del paseo, o 0 si está en casa. `up`: ascendida, a veces vuelve con otra. */
export type Pet = { id: number; kind: PetKind; tier: number; skill: Skill; back: number; up?: true }
/** Una que apareció: `left` son los mimos que quedan antes de decidir. */
export type Stray = { kind: PetKind; tier: number; love: number; food: number; left: number }
export const PET = { most: 6, top: 10, trip: 4 * 3_600_000, fast: 3 * 3_600_000, chance: 0.12 } as const
/** Ascender gasta la habilidad. Después, cada rango suma 10% de chance de que vuelva del paseo con otra mascota. */
export const ASCEND = { tier: 5, per: 0.1 } as const
const n0 = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)
const isKind = (k: unknown): k is PetKind => typeof k === 'string' && Object.hasOwn(PETS, k)
const isSkill = (k: unknown): k is Skill => k === '' || (typeof k === 'string' && Object.hasOwn(SKILLS, k))
const tierIn = (n: unknown) => Math.min(PET.top, Math.max(1, n0(n)))
export const asPets = (raw: unknown): Pet[] => (Array.isArray(raw) ? raw : []).filter(p => isKind(p?.kind) && n0(p.id))
  .map(p => ({ id: n0(p.id), kind: p.kind, tier: tierIn(p.tier), skill: isSkill(p.skill) ? p.skill : '' as Skill, back: n0(p.back), ...(p.up === true ? { up: true as const } : {}) })).slice(0, PET.most)
export const asStray = (s: any): Stray | null => (isKind(s?.kind) ? { kind: s.kind, tier: tierIn(s.tier), love: Math.min(100, n0(s.love)), food: Math.min(100, n0(s.food)), left: Math.min(5, n0(s.left)) } : null)
const int = (from: number, to: number, random: () => number) => from + Math.floor(random() * (to - from + 1))
export function newStray(random: () => number): Stray {
  const kinds = ['gato', 'perro', 'conejo', 'loro'] as const
  const kind = random() < 0.06 ? 'dragoncito' : kinds[Math.min(3, Math.floor(random() * 4))]!
  return { kind, tier: random() < 0.15 ? 2 : 1, love: int(10, 40, random), food: int(10, 40, random), left: 5 }
}
export const befriendChance = (s: Stray) => Math.min(0.95, (s.love + s.food) / 200)
export const soothe = (s: Stray, how: 'acariciar' | 'alimentar', random: () => number): Stray | null => {
  const what = how === 'acariciar' ? 'love' : 'food'
  return s.left > 0 && s[what] < 100 ? { ...s, left: s.left - 1, [what]: Math.min(100, s[what] + int(18, 32, random)) } : null
}
export function rollSkill(random: () => number): Skill {
  const at = random()
  return at < 0.45 ? '' : at < 0.65 ? 'veloz' : at < 0.85 ? 'forzudo' : 'olfato'
}
/** Lo que trae de un paseo: monedas y, a veces, una caja de la 0 a la 4. */
export const petHaul = (pet: Pet, area: number, random: () => number) => ({
  coins: Math.round(40 * area ** 3 * (1 + 0.5 * (pet.tier - 1)) * (pet.skill === 'forzudo' ? 1.5 : 1) * (0.8 + 0.4 * random())),
  box: random() < 0.1 * (pet.skill === 'olfato' ? 2 : 1) ? Math.min(4, Math.floor((pet.tier - 1) / 2)) : -1,
})
/** La chance de que la fusión suba un rango; si falla, queda la primera y la segunda se va. */
export const fuseChance = (tier: number) => Math.max(0.3, 1 - 0.1 * (tier - 1))
/** Un torneo de cinco. Devuelve el puesto, de 1 a 5. */
export function contest(tier: number, rivals: readonly { name: string; tier: number }[], random: () => number) {
  const field: { name: string; tier: number; mine?: boolean }[] = [{ name: '', tier, mine: true }, ...rivals.slice(0, 4)]
  const names = ['Michi', 'Firulais', 'Copito', 'Pepe']
  for (let i = 0; field.length < 5; i++) field.push({ name: names[i]!, tier: Math.max(1, tier + int(-1, 1, random)) })
  const order = field.map(r => ({ r, luck: (1 + 0.4 * r.tier) * (0.4 + random()) })).sort((a, b) => b.luck - a.luck).map(x => x.r)
  return { order, place: 1 + order.findIndex(r => r.mine) }
}
