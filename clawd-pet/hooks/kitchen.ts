/** La cocina: las comidas de Epic RPG. Se comen al hacerlas; lo que suman dura hasta viajar en el tiempo. Corre también en el servidor. */
import type { Career } from './careers.ts'
import type { Items } from './world.ts'
/** Lo que ya comió: vida de más, y ataque y defensa de más. */
export type Meals = { life: number; force: number }
export type FoodId = 'casa' | 'pescado' | 'guiso' | 'ensalada' | 'jugoManzana' | 'jugoNaranja' | 'panDulce' | 'tarta' | 'superGalleta' | 'pico' | 'manzanaPesada' | 'cajaRellena' | 'sanguche' | 'helado' | 'papas'
type Food = { label: string; icon: string; gives: string; items: Items; coins?: number; life?: number; force?: number; levels?: number; career?: Career | 'azar'; xp?: number }
/** `casa` es el de siempre, con tope aparte. */
export const FOODS: Readonly<Record<FoodId, Food>> = {
  casa: { label: 'Jugo de la casa', icon: 'jugo', gives: 'Suma 5 de ataque y de defensa', items: { manzana: 60, banana: 5, zanahoria: 3 } },
  pescado: { label: 'Pescado asado', icon: 'pescadoasado', gives: 'Suma 5 de vida', items: { dorado: 12, pezepico: 1, epico: 12 }, life: 5 },
  guiso: { label: 'Guiso de cuerno', icon: 'guiso', gives: 'Suma 1 de ataque y de defensa', items: { cuerno: 1, pelo: 2 }, force: 1 },
  ensalada: { label: 'Ensalada de frutas', icon: 'ensalada', gives: 'Suma 1 de vida', items: { manzana: 25, banana: 6 }, life: 1 },
  jugoManzana: { label: 'Jugo de manzana', icon: 'jugomanzana', gives: 'Suma 2 de ataque y de defensa', items: { manzana: 8, hiper: 1 }, force: 2 },
  jugoNaranja: { label: 'Jugo de zanahoria', icon: 'jugozanahoria', gives: 'Suma 3 de ataque y de defensa', items: { zanahoria: 320 }, force: 3 },
  panDulce: { label: 'Pan de zanahoria', icon: 'pancito', gives: 'Sube un nivel', items: { pan: 1, zanahoria: 160 }, levels: 1 },
  tarta: { label: 'Tarta de chocolate', icon: 'tarta', gives: 'Suma 10 de vida', items: { caja1: 3, epico: 20, rubi: 1 }, life: 10 },
  superGalleta: { label: 'Súper galleta', icon: 'supergalleta', gives: 'Sube 10 niveles', items: { galletita: 250 }, levels: 10 },
  pico: { label: 'Pico de banana', icon: 'picobanana', gives: '100 de experiencia de trabajador', items: { mega: 6, banana: 1 }, career: 'trabajador', xp: 100 },
  manzanaPesada: { label: 'Manzana pesada', icon: 'manzanapesada', gives: '100 de experiencia de artesano', items: { rubi: 35, manzana: 1 }, career: 'artesano', xp: 100 },
  cajaRellena: { label: 'Caja rellena', icon: 'cajarellena', gives: '100 de experiencia de cajero', items: { caja2: 1, manzana: 12, banana: 8, galletita: 25 }, career: 'cajero', xp: 100 },
  sanguche: { label: 'Sánguche de monedas', icon: 'sanguche', gives: '100 de experiencia de mercader', items: { pez: 12, banana: 2, pezepico: 1 }, coins: 2, career: 'mercader', xp: 100 },
  helado: { label: 'Helado de madera', icon: 'heladito', gives: '100 de experiencia de encantador', items: { super: 1, manzana: 2, banana: 1 }, career: 'encantador', xp: 100 },
  papas: { label: 'Papas y zanahorias', icon: 'papas', gives: '25 de experiencia de un oficio al azar', items: { papa: 80, zanahoria: 80 }, career: 'azar', xp: 25 },
}
export const FOOD_NAMES = Object.keys(FOODS) as FoodId[]
export const isFood = (id: unknown): id is FoodId => typeof id === 'string' && Object.hasOwn(FOODS, id)
export const asMeals = (raw: any): Meals => {
  const n = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0)
  return { life: n(raw?.life), force: n(raw?.force) }
}
