/**
 * Los duelos y el tope de los regalos; los decide el servidor. De la wiki: las siete armas, en qué se
 * basa cada una, el ±25% de suerte, los premios y las 2 horas de espera. El peso de cada arma no es
 * público: acá se usa el logaritmo de cada número, para que un arma no le gane siempre a las demás.
 */
export const WEAPONS = {
  daga: { label: 'Daga', of: 'attack', about: 'tu ataque', par: 450 },
  escudo: { label: 'Escudo', of: 'defense', about: 'tu defensa', par: 450 },
  ancla: { label: 'Ancla', of: 'max', about: 'tu vida máxima', par: 400 },
  regla: { label: 'Regla', of: 'level', about: 'tu nivel', par: 60 },
  tarjeta: { label: 'Tarjeta', of: 'coins', about: 'tus monedas', par: 10_000_000 },
  herramientas: { label: 'Herramientas', of: 'gear', about: 'tu espada y tu armadura', par: 400 },
  iman: { label: 'Imán', of: 'enchant', about: 'tus encantamientos', par: 160 },
} as const
export type Weapon = keyof typeof WEAPONS
type Stats = Partial<Record<(typeof WEAPONS)[Weapon]['of'], number>>
export const WEAPON_NAMES = Object.keys(WEAPONS) as Weapon[]
export const DUEL_WAIT = 2 * 3_600_000
export const DUEL_PICK = 10 * 60_000 // para elegir el arma; después cuenta como 1 de daño
export const drawWeapons = (random: () => number = Math.random): Weapon[] => {
  const left = [...WEAPON_NAMES]
  return [0, 1, 2].map(() => left.splice(Math.floor(random() * left.length), 1)[0]!)
}
export const duelHit = (weapon: Weapon | undefined, stats: Stats, random: () => number = Math.random): number => {
  if (!weapon) return 1
  const { of, par } = WEAPONS[weapon]
  return Math.max(1, Math.round((100 * Math.log(1 + Math.max(0, stats[of] ?? 0)) / Math.log(1 + par)) * (0.75 + 0.5 * random())))
}
/** El premio del que gana, según el nivel más bajo de los dos. */
export const duelPrize = (level: number, random: () => number = Math.random) => ({
  xp: Math.round((0.8 + 0.4 * random()) * 7.9 * level ** 2), coins: Math.round((0.94 + 0.12 * random()) * 21.25 * level ** 2),
})
/** Lo más que se puede recibir por día, en monedas: lo que sale la llave del área. */
export const giftCap = (area: number) => [5_000, 25_000, 60_000, 150_000, 350_000, 600_000, 1_000_000, 1_500_000, 2_500_000, 10_000_000][Math.min(10, Math.max(1, area)) - 1]!
