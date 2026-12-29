/**
 * El aspecto de Clawd: el color y los sombreros, qué cuestan y cómo se consiguen. Corre también en el
 * servidor. Los de logro no se guardan: salen de lo que la partida ya hizo. Los dibujos están en hats.ts
 * y wardrobe.ts.
 */
type Did = { level: number; area: number; done: Record<string, number>; hats: readonly string[]; dyed: number }
export type HatInfo = { label: string; price?: number; goal?: { what: string; n: number; text: string } }
const goal = (what: string, n: number, text: string) => ({ goal: { what, n, text } })
export const HAT_LIST: Record<string, HatInfo> = {
  ninja: { label: 'Vincha ninja', price: 0 },
  gorra: { label: 'Gorra', price: 500 },
  flor: { label: 'Flor', price: 1_000 },
  cowboy: { label: 'Sombrero de vaquero', price: 2_500 },
  auriculares: { label: 'Auriculares', price: 6_000 },
  chef: { label: 'Gorro de chef', price: 15_000 },
  tophat: { label: 'Galera', price: 40_000 },
  helice: { label: 'Gorrocóptero', price: 60_000 },
  pirata: { label: 'Sombrero pirata', price: 100_000 },
  wizard: { label: 'Sombrero de mago', price: 250_000 },
  astronaut: { label: 'Casco de astronauta', price: 750_000 },
  crown: { label: 'Corona', price: 3_000_000 },
  fiesta: { label: 'Gorro de fiesta', ...goal('diario', 7, 'Cobrar 7 premios del día') },
  lana: { label: 'Gorro de lana', ...goal('talar', 40, 'Talar 40 veces') },
  pescador: { label: 'Sombrero de pescador', ...goal('pescar', 40, 'Pescar 40 veces') },
  vikingo: { label: 'Casco vikingo', ...goal('calabozo1', 1, 'Vencer al primer dragón') },
  aureola: { label: 'Aureola', ...goal('caer', 3, 'Caer peleando 3 veces') },
  birrete: { label: 'Birrete', ...goal('acierto', 15, 'Contestar bien 15 preguntas') },
  mono: { label: 'Moño', ...goal('regalo', 5, 'Hacer 5 regalos a tus amigos') },
  gladiador: { label: 'Casco de gladiador', ...goal('dueloGanado', 10, 'Ganar 10 duelos') },
  caja: { label: 'Caja en la cabeza', ...goal('abrir', 25, 'Abrir 25 cajas') },
  paja: { label: 'Sombrero de paja', ...goal('cultivar', 20, 'Plantar 20 veces') },
  minero: { label: 'Casco de minero', ...goal('minar', 30, 'Minar 30 veces') },
  cuernos: { label: 'Cuernos de dragón', ...goal('calabozo5', 1, 'Vencer al quinto dragón') },
  navidad: { label: 'Gorro de Navidad', ...goal('arbol', 1, 'Completar el árbol de Navidad') },
  reno: { label: 'Cuernos de reno', ...goal('reno', 1, 'Canjear copos en Navidad') },
  llamas: { label: 'Corona de fuego', ...goal('calabozo9', 1, 'Vencer al noveno dragón') },
}
export const isHat = (id: unknown): id is string => typeof id === 'string' && Object.hasOwn(HAT_LIST, id)
export const progressOf = (game: Did, id: string) => Math.min(HAT_LIST[id]!.goal?.n ?? 0, game.done[HAT_LIST[id]!.goal?.what ?? ''] ?? 0)
export const ownsHat = (game: Did, id: string) => {
  const { price, goal: want } = HAT_LIST[id]!
  // uno de logro también puede venir regalado
  return game.hats.includes(id) || (want ? (game.done[want.what] ?? 0) >= want.n : price === 0)
}
const channels = (color: string) => [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
/** Un color escrito como #3fb27f. Los casi negros no valen: taparían los ojos. */
export const isColor = (color: unknown): color is string => typeof color === 'string' && /^#[0-9a-f]{6}$/.test(color) && channels(color).reduce((a, b) => a + b) >= 150
/** El primer color es gratis; volver al original, siempre. */
export const dyeCost = (game: Did) => (game.dyed === 0 ? 0 : 500 * game.area ** 2)
/** Los dos tonos de la piel de Clawd: el que se elige y el de la sombra. */
export const SKIN = '#d97757'
export const shadeOf = (color: string) => `#${channels(color).map(n => Math.round(n * 0.876).toString(16).padStart(2, '0')).join('')}`
export const SWATCHES = ['#d97757', '#e0484d', '#ef8fb1', '#b06be0', '#6a6fe0', '#4f9be8', '#3dbec4', '#3fb27f', '#8bc34a', '#efc84a', '#a9774a', '#e9e6dc', '#8d939e', '#4b4f5c'] as const
/** Un color con una de sus tres partes (rojo, verde, azul) cambiada. */
export const mixed = (color: string, part: number, value: number) => `#${[1, 3, 5].map((at, i) => (i === part ? Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0') : color.slice(at, at + 2))).join('')}`
