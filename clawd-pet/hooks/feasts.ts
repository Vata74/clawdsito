/** Las fiestas del año, aparte de la Navidad: se juntan fichas jugando y se cambian por premios. Corre también en el servidor. */
import type { PetKind } from './pets.ts'
import type { Items } from './world.ts'
const DAY = 86_400_000
/** En hora de Argentina. */
const at = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day, 3)
/** El domingo de Pascua (cálculo gregoriano anónimo). */
export function easter(year: number): number {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return at(year, Math.floor(n / 31), (n % 31) + 1)
}
type Party = { label: string; token: readonly [string, string]; icon: string; pet: PetKind; when: (year: number) => readonly [number, number] }
export const PARTIES: Record<string, Party> = {
  verano: { label: 'El verano', token: ['coco', 'cocos'], icon: 'coco', pet: 'tortuga', when: y => [at(y, 1, 6), at(y, 1, 27)] },
  amor: { label: 'Los enamorados', token: ['corazón', 'corazones'], icon: 'corazon', pet: 'pezrosa', when: y => [at(y, 2, 10), at(y, 2, 18)] },
  aniversario: { label: 'El aniversario', token: ['vela', 'velas'], icon: 'torta', pet: 'hamster', when: y => [at(y, 3, 15), at(y, 3, 20)] },
  pascua: { label: 'Pascua', token: ['huevo', 'huevos'], icon: 'huevo', pet: 'conejito', when: y => [easter(y) - 6 * DAY, easter(y) + 3 * DAY] },
  amistad: { label: 'La amistad', token: ['mate', 'mates'], icon: 'mate', pet: 'carpincho', when: y => [at(y, 7, 16), at(y, 7, 24)] },
  caballos: { label: 'Festival del caballo', token: ['herradura', 'herraduras'], icon: 'herradura', pet: 'poni', when: y => [at(y, 8, 5), at(y, 8, 21)] },
  primavera: { label: 'La primavera', token: ['flor', 'flores'], icon: 'florcita', pet: 'abeja', when: y => [at(y, 9, 17), at(y, 9, 25)] },
  brujas: { label: 'Noche de brujas', token: ['calabaza', 'calabazas'], icon: 'calabaza', pet: 'murcielago', when: y => [at(y, 10, 25), at(y, 11, 3)] },
}
export type PartyNow = Party & { id: string; year: number; ends: number }
export function partyNow(now: number): PartyNow | null {
  const year = new Date(now - 3 * 3_600_000).getUTCFullYear()
  for (const [id, p] of Object.entries(PARTIES)) {
    const [from, to] = p.when(year)
    if (now >= from && now < to) return { ...p, id, year, ends: to }
  }
  return null
}
/** Las fichas de la fiesta en curso y lo que ya cambió. */
export type Feast = { id: string; year: number; n: number; got: Record<string, number> }
/** Con qué se encuentran: la chance y cuántas. */
export const FINDS: Record<string, readonly [number, number]> = { cazar: [0.3, 1], aventura: [1, 3], trabajar: [0.35, 1], cultivar: [0.5, 1], contestar: [1, 1], cobrarMision: [1, 4] }
/** `most`: cuántas veces en cada fiesta. */
export const FEAST_SHOP: readonly { id: string; label: string; icon: string; price: number; most: number; items?: Items; epic?: number; badge?: boolean; pet?: boolean }[] = [
  { id: 'insignia', label: 'La insignia de la fiesta', icon: 'medalla', price: 25, most: 1, badge: true },
  { id: 'mascota', label: 'La mascota de la fiesta', icon: 'huella', price: 60, most: 1, pet: true },
  { id: 'epicas', label: '5 monedas épicas', icon: 'epica', price: 15, most: 3, epic: 5 },
  { id: 'caja', label: 'Caja épica', icon: 'caja3', price: 20, most: 3, items: { caja3: 1 } },
  { id: 'extrema', label: 'Caja extrema', icon: 'caja4', price: 45, most: 1, items: { caja4: 1 } },
]
export const feastOf = (game: { feast: Feast | null }, p: PartyNow): Feast => (game.feast?.id === p.id && game.feast.year === p.year ? game.feast : { id: p.id, year: p.year, n: 0, got: {} })
