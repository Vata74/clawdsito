// El mundo del juego: áreas, objetos, recetas, calabozos y precios. Solo tablas; las reglas están en
// game.ts. Las cantidades siguen a las de Epic RPG (epic-rpg.fandom.com); los nombres y dibujos son propios.
export type Range = readonly [number, number]

// [nombre, precio de venta, área en la que aparece]
const THINGS = {
  tronco: ['Tronco', 25, 1], epico: ['Tronco épico', 100, 1], super: ['Tronco súper', 500, 2], mega: ['Tronco mega', 5_000, 4],
  hiper: ['Tronco híper', 50_000, 6], ultra: ['Tronco ultra', 500_000, 9],
  pez: ['Pez', 20, 1], dorado: ['Pez dorado', 200, 1], pezepico: ['Pez épico', 75_000, 2],
  manzana: ['Manzana', 2_000, 3], banana: ['Banana', 10_000, 3], rubi: ['Rubí', 50_000, 5],
  papa: ['Papa', 1_000, 4], zanahoria: ['Zanahoria', 1_000, 4], pan: ['Pan', 1_000, 4], semilla: ['Semilla', 2_000, 4],
  piel: ['Piel de lobo', 500, 1], ojo: ['Ojo de zombi', 2_000, 3], cuerno: ['Cuerno de unicornio', 7_500, 5], pelo: ['Pelo de sirena', 30_000, 7], chip: ['Chip', 100_000, 9],
  caja0: ['Caja común', 400, 1], caja1: ['Caja rara', 3_000, 1], caja2: ['Caja muy rara', 20_000, 1], caja3: ['Caja épica', 75_000, 1], caja4: ['Caja extrema', 210_000, 1],
} as const satisfies Record<string, readonly [string, number, number]>
export type Item = keyof typeof THINGS
export type Items = Partial<Record<Item, number>>
export const ITEMS = Object.keys(THINGS) as Item[]
export const nameOfItem = (item: Item) => THINGS[item][0]
/** "3 troncos épicos", "1 pez", "2 pieles de lobo". */
export const countOf = (item: Item, n: number, text = String(n)): string => {
  const [first, ...rest] = nameOfItem(item).toLowerCase().split(' de ')
  const many = (word: string) => /^(súper|mega|híper|ultra|muy)$/.test(word) ? word : word === 'chip' ? 'chips' : /z$/.test(word) ? `${word.slice(0, -1)}ces` : /[aeiouáéó]$/.test(word) ? `${word}s` : `${word}es`
  return [`${text} ${n === 1 ? first : first!.split(' ').map(many).join(' ')}`, ...rest].join(' de ')
}
export const priceOf = (item: Item): number => THINGS[item][1]
export const areaOf = (item: Item): number => THINGS[item][2]
export const BOXES = ['caja0', 'caja1', 'caja2', 'caja3', 'caja4'] as const
export type BoxId = (typeof BOXES)[number]
export const KINDS: readonly { name: string; items: readonly Item[] }[] = [
  { name: 'Cajas', items: BOXES },
  { name: 'Madera', items: ['tronco', 'epico', 'super', 'mega', 'hiper', 'ultra'] },
  { name: 'Peces', items: ['pez', 'dorado', 'pezepico'] },
  { name: 'Frutas y rubíes', items: ['manzana', 'banana', 'rubi'] },
  { name: 'Huerta', items: ['semilla', 'papa', 'zanahoria', 'pan'] },
  { name: 'De los monstruos', items: ['piel', 'ojo', 'cuerno', 'pelo', 'chip'] },
]

/** Lo que se fabrica de a partes: cuántos del anterior pide, y cuántos devuelve al desarmarlo (80%). */
export const PARTS: Partial<Record<Item, { of: Item; n: number; back: number }>> = {
  epico: { of: 'tronco', n: 25, back: 20 }, super: { of: 'epico', n: 10, back: 8 }, mega: { of: 'super', n: 10, back: 8 },
  hiper: { of: 'mega', n: 10, back: 8 }, ultra: { of: 'hiper', n: 10, back: 8 },
  dorado: { of: 'pez', n: 15, back: 12 }, pezepico: { of: 'dorado', n: 100, back: 80 }, banana: { of: 'manzana', n: 15, back: 12 },
}
/** Cuántos troncos vale un pez, una manzana y un rubí, según la última área abierta. */
export const RATES: readonly (readonly [number, number, number])[] = [[1, 0, 0], [1, 0, 0], [1, 3, 0], [2, 4, 450], [2, 4, 450], [3, 15, 675], [3, 15, 675], [3, 8, 675], [2, 12, 850], [3, 12, 500]]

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
]

export type Move = 'mordida' | 'estocada' | 'poder' | 'pina' | 'cura' | 'esquiva'
/** `chance` de que salga y `hit`, el daño en veces el ataque. */
export const MOVES: Record<Move, { label: string; chance: number; hit: number; about: string }> = {
  mordida: { label: 'Mordida', chance: 1, hit: 1.2, about: 'pega 120% y nunca falla' },
  estocada: { label: 'Estocada', chance: 0.7, hit: 2, about: 'pega 200%, acierta 70%' },
  poder: { label: 'Poder', chance: 0.4, hit: 4, about: 'pega 400%, acierta 40%' },
  pina: { label: 'Piña épica', chance: 0.05, hit: 40, about: 'pega 4000%, acierta 5%' },
  cura: { label: 'Hechizo', chance: 0.9, hit: 0, about: 'cura 20% de la vida, sale 90%' },
  esquiva: { label: 'Esquivar', chance: 0.5, hit: 1.5, about: 'evita el golpe y pega 150%, sale 50%' },
}
const BASIC: readonly Move[] = ['mordida', 'estocada', 'poder']
export type Dungeon = { name: string; key: number; hp: number; at: number; coins: Range; moves: readonly Move[]; level: number; attack: number; defense: number }
const dungeon = (name: string, key: number, hp: number, at: number, coins: Range, extra: Move | null, level: number, attack: number, defense: number): Dungeon =>
  ({ name, key, hp, at, coins, moves: extra ? [...BASIC, extra] : BASIC, level, attack, defense })
/** Uno por área; vencerlo abre la que sigue. Los últimos tres números, con qué conviene entrar. */
export const DUNGEONS: readonly Dungeon[] = [
  dungeon('Dragón Abuelo', 5_000, 50, 37, [10_000, 45_000], null, 5, 9, 14),
  dungeon('Dragón Bisabuelo', 25_000, 225, 71, [30_000, 50_000], 'pina', 10, 37, 48),
  dungeon('Dragón Tatarabuelo', 60_000, 425, 109, [50_000, 70_000], 'pina', 15, 93, 91),
  dungeon('Dragón Violeta', 150_000, 625, 143, [75_000, 110_000], 'cura', 20, 101, 105),
  dungeon('Dragón Ni Idea', 350_000, 1_500, 179, [90_000, 150_000], 'cura', 30, 167, 130),
  dungeon('Dragón Risueño', 600_000, 2_500, 215, [120_000, 190_000], 'cura', 30, 214, 176),
  dungeon('Dragón Retro', 1_000_000, 4_000, 253, [140_000, 220_000], 'esquiva', 40, 257, 234),
  dungeon('Dragón Meme', 1_500_000, 6_000, 286, [170_000, 270_000], 'esquiva', 55, 282, 262),
  dungeon('Dragón Uwu', 2_500_000, 15_000, 283, [210_000, 310_000], 'esquiva', 55, 282, 459),
]

export type Slot = 'espada' | 'armadura'
export type Piece = { id: string; name: string; stat: number; level: number; coins: number; items: Items }
const piece = (id: string, name: string, stat: number, level: number, items: Items, coins = 0): Piece => ({ id, name, stat, level, coins, items })
export const GEAR: Record<Slot, readonly Piece[]> = {
  espada: [
    piece('basica', 'Espada básica', 1, 1, {}, 150),
    piece('madera', 'Espada de madera', 4, 1, { tronco: 15, epico: 1 }),
    piece('pez', 'Espada de pez', 13, 2, { epico: 5, dorado: 20 }),
    piece('manzana', 'Espada de manzana', 32, 4, { manzana: 65, tronco: 40, super: 1 }),
    piece('zombi', 'Espada zombi', 43, 6, { tronco: 230, manzana: 50, super: 3, ojo: 1 }),
    piece('rubi', 'Espada de rubí', 63, 8, { rubi: 4, mega: 1, papa: 36 }),
    piece('unicornio', 'Espada de unicornio', 82, 11, { cuerno: 6, pez: 500, super: 8 }),
    piece('pelo', 'Espada de pelo', 89, 14, { pelo: 4, pan: 220 }),
    piece('moneda', 'Espada de monedas', 96, 17, { rubi: 4, hiper: 2 }, 1_234_567),
    piece('electronica', 'Espada electrónica', 100, 20, { chip: 8, mega: 1, papa: 140 }),
    piece('extrema', 'Espada extrema', 200, 50, { tronco: 1_000, ultra: 1 }),
  ],
  armadura: [
    piece('basica', 'Armadura básica', 2, 1, {}, 200),
    piece('pez', 'Armadura de pez', 9, 1, { pez: 20, tronco: 10 }),
    piece('lobo', 'Armadura de lobo', 20, 2, { tronco: 120, epico: 2, piel: 2 }),
    piece('ojo', 'Armadura de ojos', 26, 4, { ojo: 1, tronco: 180, super: 3 }),
    piece('banana', 'Armadura de bananas', 36, 6, { banana: 20, super: 4 }),
    piece('epica', 'Armadura épica', 42, 8, { epico: 125, pezepico: 1 }),
    piece('rubi', 'Armadura de rubí', 54, 11, { rubi: 7, cuerno: 4, papa: 120, mega: 2 }),
    piece('moneda', 'Armadura de monedas', 68, 14, { hiper: 1 }, 654_321),
    piece('sirena', 'Armadura de sirena', 83, 17, { pelo: 20, mega: 12, dorado: 200, pez: 150 }),
    piece('electronica', 'Armadura electrónica', 100, 20, { chip: 12, hiper: 1, pan: 180 }),
    piece('extrema', 'Armadura extrema', 200, 50, { piel: 50, ojo: 50, cuerno: 50, pelo: 35, chip: 15 }),
  ],
}
/** [nombre, cuánto suma en %, chance]; las chances no son públicas y acá están estimadas. */
export const ENCHANTS = [
  ['Común', 5, 0.24], ['Bueno', 15, 0.2], ['Genial', 25, 0.17], ['Mega', 40, 0.14], ['Épico', 60, 0.1], ['Híper', 70, 0.07],
  ['Supremo', 80, 0.043], ['Perfecto', 90, 0.022], ['Extremo', 95, 0.01], ['Ultraextremo', 100, 0.005],
] as const

/** Cada caja: [precio, nivel que pide, cuántas cosas trae, lo común, lo menos común, lo raro]. */
export const BOX_LOOT: Record<BoxId, { price: number; level: number; units: Range; loot: readonly (readonly Item[])[] }> = {
  caja0: { price: 800, level: 2, units: [1, 2], loot: [['tronco', 'pez'], ['epico', 'dorado'], ['piel']] },
  caja1: { price: 6_000, level: 4, units: [3, 5], loot: [['tronco', 'pez', 'epico', 'dorado'], ['piel'], ['ojo', 'super', 'caja0']] },
  caja2: { price: 40_000, level: 6, units: [7, 10], loot: [['tronco', 'pez', 'manzana', 'epico', 'dorado'], ['banana', 'piel', 'ojo'], ['super', 'cuerno', 'mega', 'caja1']] },
  caja3: { price: 150_000, level: 8, units: [12, 17], loot: [['manzana', 'epico', 'dorado', 'banana'], ['piel', 'ojo', 'cuerno', 'rubi', 'super'], ['pelo', 'mega', 'hiper', 'caja2']] },
  caja4: { price: 420_666, level: 10, units: [19, 26], loot: [['epico', 'dorado', 'banana', 'rubi'], ['piel', 'ojo', 'cuerno', 'pelo', 'chip', 'super', 'mega'], ['pezepico', 'hiper', 'ultra', 'caja3']] },
}
export const WEEKLY_BOX: readonly BoxId[] = ['caja0', 'caja0', 'caja1', 'caja1', 'caja2', 'caja2', 'caja3', 'caja3', 'caja4', 'caja4']
export const BOOSTS = [['A', 10, 10_000], ['B', 25, 100_000], ['C', 50, 1_000_000]] as const
