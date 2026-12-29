/** Lo que abre cada área. Casi todo sale de las tablas del juego, para que no se desactualice. */
import { GIANT } from './bets.ts'
import { WAVES_AREA } from './deep.ts'
import { ALCHEMY, HARD, ULTRA, WAYS } from './extras.ts'
import { JOB_NAMES, JOBS, JUICE, type Slot, TRAVEL_AREA } from './game.ts'
import { GUILD } from './guild.ts'
import { AREAS, areaOf, GEAR, type Item, ITEMS, nameOfItem, PARTS, type Piece } from './world.ts'

export type Unlock = { icon: string; label: string; note: string }
const JOB_ICONS = { talar: 'tronco', pescar: 'pez', recoger: 'manzana', minar: 'pico' } as const
const FEATURES: readonly (Unlock & { area: number })[] = [
  { area: 1, icon: 'espada', label: 'Cazar', note: 'Y las aventuras' },
  { area: 2, icon: 'reloj', label: 'Entrenar', note: 'Aparecen mascotas' },
  { area: GUILD.area, icon: 'castillo', label: 'Gremio', note: 'Con tus amigos' },
  { area: 4, icon: 'semilla', label: 'Huerta', note: 'Para plantar' },
  { area: JUICE.area, icon: 'banana', label: 'Cocina', note: 'Comidas que dan fuerza' },
  { area: WAVES_AREA, icon: 'caballo', label: 'Oleadas', note: 'Hace falta un caballo' },
  { area: ALCHEMY.area, icon: 'matraz', label: 'Alquimia', note: 'Pociones' },
  { area: TRAVEL_AREA, icon: 'reloj', label: 'Viajar en el tiempo', note: 'Empezar mejor' },
  { area: ULTRA.area, icon: 'cima', label: 'Ultraentrenar', note: 'En Retos' },
  { area: HARD.cazar, icon: 'espada', label: 'Caza difícil', note: 'El doble de premio' },
  { area: HARD.aventura, icon: 'espada', label: 'Aventura difícil', note: 'El doble de premio' },
  { area: GIANT.area, icon: 'dado', label: 'Dado gigante', note: 'En Apuestas' },
]
/** La primera área en la que se junta todo lo que pide una pieza. */
export const gearArea = (piece: Piece) => Math.max(1, piece.deep ? AREAS.length + piece.deep : 1, ...(Object.keys(piece.items) as Item[]).map(areaOf))
const from = (item: Item): string => {
  const part = PARTS[item]
  if (AREAS.some(a => a.drop === item)) return 'Cazando'
  if (item === 'rubi') return 'Minando'
  if (item === 'manzana' || item === 'banana') return 'Recogiendo'
  if (part) return `Con ${part.n} ${nameOfItem(part.of).toLowerCase().replace(/^(\S+)(.*)$/, (_, a: string, b: string) => `${a}${a.endsWith('z') ? '' : 's'}${b}`).replace('pez', 'peces').replace(/épico$/, 'épicos').replace(/dorado$/, 'dorados')}`
  if (item === 'pan' || item === 'papa' || item === 'zanahoria') return 'En la huerta'
  return item === 'semilla' ? 'En la tienda' : item === 'tronco' ? 'Talando' : 'Pescando'
}
export function unlocksOf(area: number, travels = Infinity): { ways: Unlock[]; things: Unlock[]; gear: { slot: Slot; piece: Piece }[] } {
  const ways = FEATURES.filter(f => f.area === area).map(({ area: _, ...it }) => it)
  for (const way of WAYS) if (way.area === area) ways.push({ icon: 'estrella', label: way.label, note: 'En el Taller' })
  for (const job of JOB_NAMES) JOBS[job].tiers.forEach((at, i) => { if (at === area) ways.push({ icon: JOB_ICONS[job], label: i ? JOBS[job].tools[i]! : JOBS[job].label, note: i ? `Para ${JOBS[job].label.toLowerCase()} más` : 'Trabajo nuevo' }) })
  const things = ITEMS.filter(item => !item.startsWith('caja') && areaOf(item) === area).map(item => ({ icon: item, label: nameOfItem(item), note: from(item) }))
  const gear = (['espada', 'armadura'] as const).flatMap(slot => GEAR[slot].filter(piece => gearArea(piece) === area && (piece.travels ?? 0) <= travels).map(piece => ({ slot, piece })))
  return { ways, things, gear }
}
