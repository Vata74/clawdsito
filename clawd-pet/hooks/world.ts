// El mundo del juego: áreas, objetos, recetas, calabozos y precios. Solo tablas; las reglas están en
// game.ts. Las cantidades siguen a las de Epic RPG (epic-rpg.fandom.com); los nombres y dibujos son propios.
export type Range = readonly [number, number]

// [nombre, precio de venta, área en la que aparece]
const THINGS = {
  tronco: ['Tronco', 25, 1], epico: ['Tronco épico', 100, 1], super: ['Tronco súper', 500, 2], mega: ['Tronco mega', 5_000, 4],
  hiper: ['Tronco híper', 50_000, 6], ultra: ['Tronco ultra', 500_000, 9], definitivo: ['Tronco definitivo', 5_000_000, 9],
  pez: ['Pez', 20, 1], dorado: ['Pez dorado', 200, 1], pezepico: ['Pez épico', 75_000, 2], pezsuper: ['Pez súper', 500_000, 11],
  manzana: ['Manzana', 2_000, 3], banana: ['Banana', 10_000, 3], rubi: ['Rubí', 50_000, 5], sandia: ['Sandía', 80_000, 11],
  papa: ['Papa', 2_000, 4], zanahoria: ['Zanahoria', 2_500, 4], pan: ['Pan', 3_000, 4], semilla: ['Semilla', 2_000, 4],
  sempapa: ['Semilla de papa', 4_000, 4], semzanahoria: ['Semilla de zanahoria', 4_000, 4], sempan: ['Semilla de pan', 4_000, 4], galletita: ['Galletita de arena', 10, 1],
  piel: ['Piel de lobo', 500, 1], ojo: ['Ojo de zombi', 2_000, 3], cuerno: ['Cuerno de unicornio', 7_500, 5], pelo: ['Pelo de sirena', 30_000, 7], chip: ['Chip', 100_000, 9], escama: ['Escama de dragón', 250_000, 11],
  caja0: ['Caja común', 400, 1], caja1: ['Caja rara', 3_000, 1], caja2: ['Caja muy rara', 20_000, 1], caja3: ['Caja épica', 75_000, 1], caja4: ['Caja extrema', 210_000, 1], caja5: ['Caja ultra', 2_500_000, 1], caja6: ['Caja divina', 40_000_000, 1], caja7: ['Caja del vacío', 100_000_000, 1],
} as const satisfies Record<string, readonly [string, number, number]>
export type Item = keyof typeof THINGS
export type Items = Partial<Record<Item, number>>
export const ITEMS = Object.keys(THINGS) as Item[]
export const nameOfItem = (item: Item) => THINGS[item][0]
/** "3 troncos épicos", "1 pez", "2 pieles de lobo". */
export const countOf = (item: Item, n: number, text = String(n)): string => {
  const [first, ...rest] = nameOfItem(item).toLowerCase().split(' de ')
  const many = (word: string) => /^(súper|mega|híper|ultra|muy)$/.test(word) ? word : word === 'chip' ? 'chips' : word === 'común' ? 'comunes' : /z$/.test(word) ? `${word.slice(0, -1)}ces` : /[aeiouáéó]$/.test(word) ? `${word}s` : `${word}es`
  return [`${text} ${n === 1 ? first : first!.split(' ').map(many).join(' ')}`, ...rest].join(' de ')
}
export const priceOf = (item: Item): number => THINGS[item][1]
export const areaOf = (item: Item): number => THINGS[item][2]
export const BOXES = ['caja0', 'caja1', 'caja2', 'caja3', 'caja4'] as const
/** Las que no se venden: salen de las otras, muy de vez en cuando. */
export const ALL_BOXES = [...BOXES, 'caja5', 'caja6', 'caja7'] as const
export type BoxId = (typeof ALL_BOXES)[number]
/** La semilla que da solo ese cultivo. */
export const SEED_OF = { papa: 'sempapa', zanahoria: 'semzanahoria', pan: 'sempan' } as const
export const cropOfSeed = (seed: unknown) => (Object.keys(SEED_OF) as (keyof typeof SEED_OF)[]).find(crop => SEED_OF[crop] === seed)
export const KINDS: readonly { name: string; items: readonly Item[] }[] = [
  { name: 'Cajas', items: ALL_BOXES },
  { name: 'Madera', items: ['tronco', 'epico', 'super', 'mega', 'hiper', 'ultra', 'definitivo'] },
  { name: 'Peces', items: ['pez', 'dorado', 'pezepico', 'pezsuper'] },
  { name: 'Frutas y rubíes', items: ['manzana', 'banana', 'rubi', 'sandia'] },
  { name: 'Huerta', items: ['semilla', 'sempapa', 'semzanahoria', 'sempan', 'papa', 'zanahoria', 'pan'] },
  { name: 'De los monstruos', items: ['piel', 'ojo', 'cuerno', 'pelo', 'chip', 'escama'] },
  { name: 'De la arena', items: ['galletita'] },
]

/** Lo que se fabrica de a partes: cuántos del anterior pide, y cuántos devuelve al desarmarlo (80%). */
export const PARTS: Partial<Record<Item, { of: Item; n: number; back: number }>> = {
  epico: { of: 'tronco', n: 25, back: 20 }, super: { of: 'epico', n: 10, back: 8 }, mega: { of: 'super', n: 10, back: 8 },
  hiper: { of: 'mega', n: 10, back: 8 }, ultra: { of: 'hiper', n: 10, back: 8 }, definitivo: { of: 'ultra', n: 10, back: 8 },
  dorado: { of: 'pez', n: 15, back: 12 }, pezepico: { of: 'dorado', n: 100, back: 80 }, banana: { of: 'manzana', n: 15, back: 12 },
}
/** Cuántos troncos vale un pez, una manzana y un rubí, según la última área abierta. En el vacío, DEEP_RATE. */
export const DEEP_RATE = [2, 4, 250] as const
export const RATES: readonly (readonly [number, number, number])[] = [[1, 0, 0], [1, 0, 0], [1, 3, 0], [2, 4, 450], [2, 4, 450], [3, 15, 675], [3, 15, 675], [3, 8, 675], [2, 12, 850], [3, 12, 500], [3, 8, 500], ...Array.from({ length: 4 }, () => [3, 8, 350] as const)]

export type Foe = { id: string; name: string }
const foe = (id: string, name: string): Foe => ({ id, name })
/** `power`: lo que pega antes de restarle ataque y defensa. El primero de `hunt` deja `drop` más seguido. */
export type Area = { hunt: readonly Foe[]; adventure: readonly Foe[]; power: Range; drop: Item }
export const AREAS: readonly Area[] = [
  { hunt: [foe('lobo', 'un lobo'), foe('baba', 'una baba'), foe('duende', 'un duende')], adventure: [foe('arana', 'una araña gigante'), foe('ogro', 'un ogro joven')], power: [18, 28], drop: 'piel' },
  { hunt: [foe('lobo', 'un lobo'), foe('ninfa', 'una ninfa'), foe('esqueleto', 'un esqueleto')], adventure: [foe('ogro2', 'un ogro'), foe('caballero', 'un caballero oscuro')], power: [38, 58], drop: 'piel' },
  { hunt: [foe('zombi', 'un zombi'), foe('fantasma', 'un fantasma'), foe('bebe', 'un bebé demonio')], adventure: [foe('bestia', 'un hombre lobo'), foe('ogro3', 'un centauro')], power: [100, 130], drop: 'ojo' },
  { hunt: [foe('zombi', 'un zombi'), foe('bruja', 'una bruja'), foe('diablillo', 'un diablillo')], adventure: [foe('bestia2', 'una quimera'), foe('golem', 'un gólem')], power: [198, 232], drop: 'ojo' },
  { hunt: [foe('unicornio', 'un unicornio'), foe('necrofago', 'un necrófago'), foe('escorpion', 'un escorpión gigante')], adventure: [foe('mamut', 'un mamut'), foe('golem2', 'un ent')], power: [225, 268], drop: 'cuerno' },
  { hunt: [foe('unicornio', 'un unicornio'), foe('hechicero', 'un hechicero'), foe('robotito', 'un bebé robot')], adventure: [foe('mamut2', 'un dinosaurio'), foe('ogro4', 'un cíclope')], power: [318, 362], drop: 'cuerno' },
  { hunt: [foe('sirena', 'una sirena'), foe('medusa', 'una medusa'), foe('pirana', 'una piraña gigante')], adventure: [foe('hidra', 'una hidra'), foe('arana2', 'una araña de mar')], power: [408, 455], drop: 'pelo' },
  { hunt: [foe('sirena', 'una sirena'), foe('nereida', 'una nereida'), foe('cocodrilo', 'un cocodrilo gigante')], adventure: [foe('kraken', 'un kraken'), foe('hidra2', 'un leviatán')], power: [508, 560], drop: 'pelo' },
  { hunt: [foe('robot', 'un robot asesino'), foe('demonio', 'un demonio'), foe('arpia', 'una arpía')], adventure: [foe('golem3', 'un tanque de guerra'), foe('hidra3', 'una sierpe')], power: [565, 640], drop: 'chip' },
  { hunt: [foe('robot', 'un robot asesino'), foe('manticora', 'una mantícora'), foe('dullahan', 'un jinete sin cabeza')], adventure: [foe('ogro5', 'un titán'), foe('kraken2', 'un tifón')], power: [755, 835], drop: 'chip' },
  { hunt: [foe('pantera', 'una pantera de sombra'), foe('espectro', 'un espectro'), foe('cobra', 'una cobra de cristal')], adventure: [foe('quimera2', 'un grifo'), foe('golem4', 'un gólem de cristal')], power: [1180, 1260], drop: 'escama' },
  { hunt: [foe('yeti', 'un yeti'), foe('banshee', 'una banshee'), foe('escarabajo', 'un escarabajo de hielo')], adventure: [foe('mamut3', 'un mamut de hielo'), foe('arana3', 'una araña de hielo')], power: [1300, 1390], drop: 'escama' },
  { hunt: [foe('momia', 'una momia'), foe('genio', 'un genio'), foe('alacran', 'un alacrán dorado')], adventure: [foe('golem5', 'una esfinge'), foe('hidra4', 'una serpiente de arena')], power: [1480, 1580], drop: 'escama' },
  { hunt: [foe('salamandra', 'una salamandra'), foe('magma', 'una baba de magma'), foe('cuervo', 'un cuervo de ceniza')], adventure: [foe('ogro6', 'un titán de lava'), foe('bestia3', 'un cerbero')], power: [1700, 1800], drop: 'escama' },
  { hunt: [foe('androide', 'un androide'), foe('paradoja', 'una medusa del vacío'), foe('doble', 'un caballero del tiempo')], adventure: [foe('kraken3', 'un devorador de estrellas'), foe('ogro7', 'un coloso')], power: [1950, 2060], drop: 'escama' },
]

export { dungeonOf, DUNGEONS, MOVES } from './dragons.ts'
export type { Dungeon, Move } from './dragons.ts'

export type Slot = 'espada' | 'armadura'
/** `travels`: cuántos viajes en el tiempo hay que llevar para poder hacerla. `deep`: hasta qué área del vacío hay que haber llegado, y `energy`, la energía oscura que lleva. */
export type Piece = { id: string; name: string; stat: number; level: number; coins: number; items: Items; travels?: number; deep?: number; energy?: number }
const piece = (id: string, name: string, stat: number, level: number, items: Items, coins = 0): Piece => ({ id, name, stat, level, coins, items })
const veteran = (travels: number, id: string, name: string, stat: number, items: Items, coins = 0): Piece => ({ ...piece(id, name, stat, 1, items, coins), travels })
const abyssal = (deep: number, id: string, name: string, stat: number, energy: number, items: Items, more: { coins?: number; travels?: number } = {}): Piece => ({ ...piece(id, name, stat, 80, items, more.coins), deep, energy, ...(more.travels ? { travels: more.travels } : {}) })
export const GEAR: Record<Slot, readonly Piece[]> = {
  espada: [
    piece('basica', 'Espada básica', 1, 1, {}, 150),
    piece('madera', 'Espada de madera', 4, 1, { tronco: 15, epico: 1 }),
    piece('pez', 'Espada de pez', 13, 2, { epico: 5, dorado: 20 }),
    veteran(1, 'banana', 'Espada de banana', 19, { epico: 1, banana: 1 }),
    piece('manzana', 'Espada de manzana', 32, 4, { manzana: 65, tronco: 40, super: 1 }),
    piece('zombi', 'Espada zombi', 43, 6, { tronco: 230, manzana: 50, super: 3, ojo: 1 }),
    veteran(3, 'escamada', 'Espada escamada', 61, { escama: 3 }),
    piece('rubi', 'Espada de rubí', 63, 8, { rubi: 4, mega: 1, papa: 36 }),
    piece('unicornio', 'Espada de unicornio', 82, 11, { cuerno: 6, pez: 500, super: 8 }),
    piece('pelo', 'Espada de pelo', 89, 14, { pelo: 4, pan: 220 }),
    piece('moneda', 'Espada de monedas', 96, 17, { rubi: 4, hiper: 2 }, 1_234_567),
    veteran(7, 'dorada', 'Espada dorada', 99, { dorado: 300, rubi: 10 }),
    piece('electronica', 'Espada electrónica', 100, 20, { chip: 8, mega: 1, papa: 140 }),
    veteran(12, 'epica', 'Espada épica', 130, { pezepico: 2, epico: 300 }),
    veteran(16, 'suerte', 'Espada de la suerte', 186, { ultra: 1 }, 777_777),
    piece('extrema', 'Espada extrema', 200, 50, { tronco: 1_000, ultra: 1 }),
    piece('ultra', 'Espada ultra', 300, 70, { ultra: 2, escama: 6, chip: 20 }),
    piece('divina', 'Espada divina', 420, 82, { ultra: 5, escama: 20, pezepico: 5 }, 50_000_000),
    abyssal(1, 'vacio', 'Espada del vacío', 650, 60, { ultra: 5 }),
    abyssal(2, 'abismo', 'Espada del abismo', 850, 200, { chip: 40, caja4: 6 }),
    abyssal(3, 'corrupta', 'Espada corrupta', 1_100, 500, { caja3: 80 }),
    abyssal(4, 'espacial', 'Espada espacial', 1_450, 1_000, { banana: 600, cuerno: 60 }),
    abyssal(5, 'temporal', 'Espada temporal', 1_900, 2_500, { caja4: 15, ultra: 10 }, { travels: 5 }),
  ],
  armadura: [
    piece('basica', 'Armadura básica', 2, 1, {}, 200),
    piece('pez', 'Armadura de pez', 9, 1, { pez: 20, tronco: 10 }),
    piece('lobo', 'Armadura de lobo', 20, 2, { tronco: 120, epico: 2, piel: 2 }),
    veteran(1, 'escamada', 'Armadura escamada', 23, { escama: 2 }),
    piece('ojo', 'Armadura de ojos', 26, 4, { ojo: 1, tronco: 180, super: 3 }),
    piece('banana', 'Armadura de bananas', 36, 6, { banana: 20, super: 4 }),
    veteran(3, 'zanahoria', 'Armadura de zanahorias', 40, { zanahoria: 30, super: 2 }),
    piece('epica', 'Armadura épica', 42, 8, { epico: 125, pezepico: 1 }),
    piece('rubi', 'Armadura de rubí', 54, 11, { rubi: 7, cuerno: 4, papa: 120, mega: 2 }),
    piece('moneda', 'Armadura de monedas', 68, 14, { hiper: 1 }, 654_321),
    piece('sirena', 'Armadura de sirena', 83, 17, { pelo: 20, mega: 12, dorado: 200, pez: 150 }),
    veteran(7, 'super', 'Armadura súper', 86, { super: 30 }),
    piece('electronica', 'Armadura electrónica', 100, 20, { chip: 12, hiper: 1, pan: 180 }),
    veteran(12, 'cajas', 'Armadura de cajas', 124, { caja0: 6, caja1: 5, caja2: 4, caja3: 2, caja4: 1 }),
    veteran(16, 'maciza', 'Armadura maciza', 177, { ultra: 1, tronco: 500 }),
    piece('extrema', 'Armadura extrema', 200, 50, { piel: 50, ojo: 50, cuerno: 50, pelo: 35, chip: 15 }),
    piece('ultra', 'Armadura ultra', 300, 75, { escama: 10, rubi: 60, hiper: 10 }),
    piece('divina', 'Armadura divina', 420, 86, { escama: 30, chip: 60, pelo: 100 }, 50_000_000),
    abyssal(1, 'vacio', 'Armadura del vacío', 650, 90, { pezepico: 15 }),
    abyssal(2, 'abismo', 'Armadura del abismo', 850, 300, { ultra: 6 }),
    abyssal(3, 'corrupta', 'Armadura corrupta', 1_100, 650, { pezepico: 40 }),
    abyssal(4, 'espacial', 'Armadura espacial', 1_450, 1_000, { ultra: 12, caja4: 5 }, { coins: 500_000_000 }),
    abyssal(5, 'temporal', 'Armadura temporal', 1_900, 2_500, { ultra: 25 }, { travels: 5 }),
  ],
}
/** [nombre, cuánto suma en %, chance]; las chances no son públicas y acá están estimadas. */
export const ENCHANTS = [
  ['Común', 5, 0.24], ['Bueno', 15, 0.2], ['Genial', 25, 0.17], ['Mega', 40, 0.14], ['Épico', 60, 0.1], ['Híper', 70, 0.07],
  ['Supremo', 80, 0.043], ['Perfecto', 90, 0.022], ['Extremo', 95, 0.01], ['Ultraextremo', 100, 0.005],
  // estos salen solo después de tantos viajes en el tiempo
  ['Omega', 125, 0.002, 1], ['Ultraomega', 150, 0.0008, 3], ['Divino', 200, 0.0003, 5], ['Vacío', 300, 0.0001, 15], ['Eterno', 305, 0.00005, 150],
] as const satisfies readonly (readonly [string, number, number, number?])[]

/** Cada caja: [precio, nivel que pide, cuántas cosas trae, lo común, lo menos común, lo raro]. */
export const BOX_LOOT: Record<BoxId, { price: number; level: number; units: Range; loot: readonly (readonly Item[])[] }> = {
  caja0: { price: 800, level: 2, units: [1, 2], loot: [['tronco', 'pez'], ['epico', 'dorado'], ['piel']] },
  caja1: { price: 6_000, level: 4, units: [3, 5], loot: [['tronco', 'pez', 'epico', 'dorado'], ['piel'], ['ojo', 'super', 'caja0']] },
  caja2: { price: 40_000, level: 6, units: [7, 10], loot: [['tronco', 'pez', 'manzana', 'epico', 'dorado'], ['banana', 'piel', 'ojo'], ['super', 'cuerno', 'mega', 'caja1']] },
  caja3: { price: 150_000, level: 8, units: [12, 17], loot: [['manzana', 'epico', 'dorado', 'banana'], ['piel', 'ojo', 'cuerno', 'rubi', 'super'], ['pelo', 'mega', 'hiper', 'caja2']] },
  caja4: { price: 420_666, level: 10, units: [19, 26], loot: [['epico', 'dorado', 'banana', 'rubi'], ['piel', 'ojo', 'cuerno', 'pelo', 'chip', 'super', 'mega'], ['pezepico', 'hiper', 'ultra', 'caja3']] },
  caja5: { price: 0, level: 0, units: [31, 44], loot: [['mega', 'pezepico', 'rubi'], ['hiper', 'escama', 'chip', 'galletita'], ['ultra', 'caja3', 'caja4']] },
  caja6: { price: 0, level: 0, units: [500, 800], loot: [['galletita', 'mega', 'rubi'], ['hiper', 'escama', 'chip', 'pezepico'], ['ultra', 'definitivo', 'caja4']] },
  caja7: { price: 0, level: 0, units: [900, 1_400], loot: [['mega', 'rubi', 'hiper'], ['escama', 'chip', 'pezepico', 'ultra'], ['definitivo', 'caja4', 'caja5']] },
}
export const WEEKLY_BOX: readonly BoxId[] = ['caja0', 'caja0', 'caja1', 'caja1', 'caja2', 'caja2', 'caja3', 'caja3', 'caja4', 'caja4', 'caja4', 'caja4', 'caja4', 'caja4', 'caja4']
export const BOOSTS = [['A', 10, 10_000], ['B', 25, 100_000], ['C', 50, 1_000_000]] as const
