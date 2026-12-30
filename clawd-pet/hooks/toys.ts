/** Lo que aparece al hacer clic al lado de Clawd: pelotas y otros juguetes, con su dibujo, sus colores y cómo se mueven. */
type Tones = Record<string, string>
/** `fall`, `bounce`, `drag`: cómo cae, rebota y se frena. `power` y `lift`: cuánto la manda cada patada. `air`: al final se puede desinflar. */
export type Moves = { fall: number; bounce: number; drag: number; power: number; lift: number; air: boolean }
export type ToyKind = 'pelota' | 'globo' | 'avion' | 'galletita' | 'laser' | 'burbujas' | 'fuegos'
/** `side`: el lado en píxeles. `arts`: los dibujos, cuadrados; la galletita tiene uno por mordida; las burbujas y los fuegos, el suyo de menú y lo que cae al piso. `move`: lo que hace Clawd con él (tools/toy_moves.mjs). `glyph`: en la terminal. */
export type Toy = { label: string; about: string; kind: ToyKind; coins?: number; epic?: number; side: number; kicks: number; move: string; moves: Moves; arts: string[][]; looks: { label: string; tones: Tones }[]; glyph: string }

const BALL: Moves = { fall: 9, bounce: 0.6, drag: 0.88, power: 1, lift: 1, air: true }
const pelota = (move: string, label: string, about: string, coins: number, side: number, moves: Partial<Moves>, art: string[], looks: Toy['looks']): Toy =>
  ({ move, label, about, kind: 'pelota', coins, side, kicks: 4, moves: { ...BALL, ...moves }, arts: [art], looks, glyph: '●' })
const juguete = (kind: ToyKind, move: string, label: string, about: string, epic: number, side: number, kicks: number, arts: string[][], looks: Toy['looks'], glyph: string): Toy =>
  ({ move, label, about, kind, epic, side, kicks, moves: { ...BALL, air: false }, arts, looks, glyph })
const look = (label: string, tones: Tones) => ({ label, tones })

export const FIRST_TOY = 'clasica'
export const TOYS: Record<string, Toy> = {
  clasica: pelota('jueguito', 'Clásica', 'Jueguito y cabezazo', 0, 15, {},
    ['..rrww..', '.rrrwwb.', 'yrrrwbbb', 'yyrrwbbb', 'yyyWWbbB', 'yyWwrrBB', '.Wwwrrr.', '..wwrr..'], [
      look('De siempre', { r: '#e0484d', w: '#f7f4ea', W: '#d9d3c0', b: '#4f9be8', B: '#2f6fb5', y: '#efb154' }),
      look('Caramelo', { r: '#f27ba5', w: '#fff3f7', W: '#ecd3dd', b: '#a884e8', B: '#7e5cc4', y: '#7fd6c2' }),
      look('Bosque', { r: '#5fae5b', w: '#f7f4ea', W: '#d9d3c0', b: '#d98a3d', B: '#a9642a', y: '#e8cf5a' }),
    ]),
  futbol: pelota('patada', 'Fútbol', 'Patada con carrera', 1_000, 16, { power: 1.25, lift: 1.05 },
    ['...wssw...', '.wwwkkwww.', '.wwwwwwww.', 'swwwkkwwws', 'skwkkkkwks', 'swwkkkkwws', 'wwwwkkwwwW', '.wwwwwwwW.', '.wkkwwkkW.', '...swws...'], [
      look('Clásica', { w: '#f7f7f2', W: '#cfd0cc', k: '#33364a', s: '#9a9dac' }),
      look('Celeste', { w: '#f7f7f2', W: '#cfd9e2', k: '#4aa3df', s: '#86c2ea' }),
      look('Dorada', { w: '#ffe08a', W: '#d9a83f', k: '#8a5518', s: '#bb8a38' }),
      look('Fucsia', { w: '#fdf1f6', W: '#e3c6d3', k: '#d9357c', s: '#e87fad' }),
    ]),
  basquet: pelota('tiro', 'Básquet', 'La pica y tira en salto', 2_500, 17, { bounce: 0.76, power: 0.85, lift: 1.1 },
    ['..aakaa..', '.aaakaaa.', 'kaaakaaak', 'akaakaaka', 'kkkkkkkkk', 'akaakaakA', 'kaaakaAAk', '.aaakAAA.', '..aakAA..'], [
      look('Naranja', { a: '#ec8a3c', A: '#c9662a', k: '#7a3d1c' }),
      look('Violeta', { a: '#8d63d6', A: '#6a43b0', k: '#f3c64a' }),
      look('Verde', { a: '#3fa66a', A: '#2b7d4d', k: '#f4f1e4' }),
      look('Negra', { a: '#50546a', A: '#3a3d4e', k: '#ec8a3c' }),
    ]),
  voley: pelota('remate', 'Vóley', 'Se la levanta y la remata', 5_000, 16, { fall: 6.5, power: 0.9, lift: 1.05 },
    ['...bbyy...', '.wbbyyyyw.', '.bbyyywwb.', 'bbyyywwbbb', 'byyywwbbby', 'yyywwbbbyy', 'yywwbbbyyY', '.wwbbbyyY.', '.wbbbyyYw.', '...byyw...'], [
      look('Azul y amarilla', { b: '#2f62c9', y: '#f7cf3c', Y: '#d9a92a', w: '#f7f4ea' }),
      look('Roja y blanca', { b: '#d63f45', y: '#f7f4ea', Y: '#d5d0c0', w: '#2f4f8f' }),
      look('Verde y rosa', { b: '#2fa38a', y: '#f59ab8', Y: '#d6759a', w: '#fdf6ee' }),
      look('Violeta y celeste', { b: '#7046c2', y: '#8fdcf0', Y: '#63b6d1', w: '#f7f4ea' }),
    ]),
  tenis: pelota('raqueta', 'Tenis', 'Con raqueta', 5_000, 12, { bounce: 0.7, power: 1.4, air: false },
    ['..wgggw..', '.gwgggwg.', 'ggwgggwgg', 'gwgggggwg', 'wwgggggww', 'gwgggggwG', 'ggwgggwGG', '.gwggGwG.', '..wgGGw..'], [
      look('Amarilla', { g: '#d3e64a', G: '#a9bf2d', w: '#fbfbee' }),
      look('Naranja', { g: '#f59a4c', G: '#cf7430', w: '#fff5e8' }),
      look('Rosa', { g: '#f58bb4', G: '#d0628e', w: '#fff3f7' }),
    ]),
  playa: pelota('lanzar', 'Playa', 'Liviana, la lanza con los dos brazos', 10_000, 21, { fall: 3.4, bounce: 0.68, power: 0.8, lift: 0.72 },
    ['...rrww...', '.rrrrwwbb.', '.yrrrwwbb.', 'yyyrrwbbbb', 'yyyywwbbbb', 'wwyywwwwgg', 'wwwwoogggg', '.wwoooggG.', '.wooooogG.', '...oooo...'], [
      look('Arcoíris', { r: '#ec5a56', w: '#fbf8ef', b: '#3f9fe0', y: '#f7cb46', g: '#4fbf83', G: '#379c67', o: '#f28c3c' }),
      look('Sandía', { r: '#ef5f72', w: '#fff6ee', b: '#49b36d', y: '#ef5f72', g: '#ef5f72', G: '#cc4459', o: '#49b36d' }),
      look('Mar', { r: '#2f7fd1', w: '#fbf8ef', b: '#6fd0e0', y: '#6fd0e0', g: '#2f7fd1', G: '#2262a6', o: '#3fb7b0' }),
      look('Atardecer', { r: '#f2694e', w: '#fff1dc', b: '#a95bc4', y: '#f9b34c', g: '#e85a93', G: '#c0427a', o: '#7550c0' }),
    ]),
  ovillo: pelota('zarpazo', 'Ovillo de lana', 'Le da zarpazos, como un gato', 10_000, 16, { bounce: 0.3, drag: 0.93, power: 0.9, lift: 0.7, air: false },
    ['...pLpp...', '.pLppPpLp.', '.LppPpLpp.', 'pppPpLppPp', 'LpPpLppPpL', 'pPpLppPpLp', 'PpLppPpLpP', '.LppPpLpP.', '.ppPpLpPp.', '...pLpP...'], [
      look('Rosa', { p: '#ee86ad', L: '#fbc0d5', P: '#c65c86' }),
      look('Celeste', { p: '#6fb7e6', L: '#b5dcf5', P: '#4489bb' }),
      look('Verde', { p: '#7cc27a', L: '#bfe5b6', P: '#539652' }),
      look('Gris', { p: '#a2a6b4', L: '#d3d6df', P: '#777b8b' }),
    ]),
  boliche: pelota('bolos', 'Boliche', 'Pesada, la tira al ras del piso', 25_000, 17, { fall: 14, bounce: 0.14, drag: 0.97, power: 0.8, lift: 0.25, air: false },
    ['...bbbb...', '.bLLbbbbb.', '.LLbkbkbb.', 'bLbbbbbbbb', 'bbbbkbbbbb', 'bbbbbbbbbB', 'bbbbbbbbBB', '.bbbbbbBB.', '.bbbbbBBB.', '...bBBB...'], [
      look('Azul', { b: '#3553b8', B: '#223783', L: '#8fa8f0', k: '#141a38' }),
      look('Roja', { b: '#b8323f', B: '#83202b', L: '#f0949c', k: '#35101a' }),
      look('Galaxia', { b: '#4b2b7f', B: '#2b1750', L: '#e07fd0', k: '#120a26' }),
      look('Verde', { b: '#23805a', B: '#15573c', L: '#82d6b0', k: '#0a2a1c' }),
    ]),
  disco: pelota('disco', 'Bola de disco', 'Baila con la bola en alto', 60_000, 17, { bounce: 0.45, air: false },
    ['...asLa...', '.saLsasLs.', '.asasLasa.', 'LsasasasLs', 'sasLsasasa', 'asasasLsas', 'saLsasasaS', '.sasasLsS.', '.asLsasSa.', '...sasS...'], [
      look('Plateada', { a: '#c3c9da', s: '#8f97b0', S: '#666e88', L: '#ffffff' }),
      look('Dorada', { a: '#f0cc63', s: '#cf9a35', S: '#9a6d20', L: '#fff6cf' }),
      look('Fiesta', { a: '#f07fc0', s: '#6f8df0', S: '#4a5fc0', L: '#fff39a' }),
    ]),
  globo: juguete('globo', 'toque', 'Globo', 'Lo mantiene en el aire hasta que se vuela', 3, 22, 4,
    [['...rrrrr...', '..rLrrrrr..', '.rLLrrrrrr.', '.rLrrrrrrr.', '.rrrrrrrrR.', '.rrrrrrrRR.', '..rrrrrRR..', '...rrrRR...', '....rRR....', '.....R.....', '....R.R....']], [
      look('Rojo', { r: '#e8525a', L: '#ffb3b3', R: '#b9343f' }),
      look('Celeste', { r: '#57aee8', L: '#c6e6fb', R: '#3583b9' }),
      look('Amarillo', { r: '#f5c542', L: '#fff0b5', R: '#cc9722' }),
      look('Violeta', { r: '#9a6be0', L: '#dac6f8', R: '#7046b5' }),
    ], '♥'),
  avion: juguete('avion', 'avion', 'Avión de papel', 'Apunta y lo lanza', 4, 27, 4,
    [['.....................', '.....................', '.....................', '.....................', '.....................', '.ooooooo.............', 'owwaaawwooooooooooo..', '.owwaaawwwwwwwwwwwwo.', '..owwwaawwwwwwwwwkkso', '...owwwaawwwkkkkkkso.', '....owwwkkkkkkkkksso.', '.....okkkkkkkkkssso..', '.....okkkkkkkkssso...', '......okkkkkksssso...', '......okkkkksssso....', '......okkkoossso.....', '......okko..osso.....', '.......oo...oso......', '.............o.......', '.....................', '.....................'],
     ['.....................', '.....................', '.....................', '.....................', '..............ooooo..', '...........ooowwwkso.', '.......oooowwwwwkko..', '...oooowwwwwwwkkkso..', 'ooowawwwwwwwwkkksso..', 'wwwaaaawwwwkkkkksso..', 'owwwwwaaawkkkkksso...', '.ooowwwwkkkkkkssso...', '....ookkkkkkkkssso...', '......okkkkkksssso...', '.......okkkkosssso...', '.......okkkkoooso....', '........okko...o.....', '.........oko.........', '..........o..........', '.....................', '.....................'],
     ['.....................', '...o.................', '..owoo...............', '..owwwoo.............', '...owwawo............', '...owwaawoo..........', '....owwawwwoo........', '....owwaawwwwoo......', '.....owwawwwwwwoo....', '.....okkwwwwwwwwwoo..', '.....okkkkkkkkwwwwwo.', '.....okkkkkkkkkkkkkwo', '.....okkkkkkkkkkkksso', '....okkkkkkkkkssssoo.', '....okkkkkssssssso...', '....okoooosssssoo....', '.....o...osssso......', '.........ossoo.......', '..........oo.........', '.....................', '.....................']], [
      look('Rojo', { o: '#7c86a3', w: '#ffffff', s: '#dfe4ef', a: '#e8504f', k: '#b1b9ce' }),
      look('Azul', { o: '#6480ad', w: '#f7fbff', s: '#d3e4f5', a: '#3f86dd', k: '#a3bfdf' }),
      look('Dorado', { o: '#a87a2e', w: '#fff6d8', s: '#f5dea0', a: '#e2952f', k: '#dcb35e' }),
      look('Nocturno', { o: '#b6a4f0', w: '#5a4e90', s: '#463b74', a: '#f27fc2', k: '#332a59' }),
    ], '➤'),
  galletita: juguete('galletita', 'comer', 'Galletita', 'La agarra y se la come', 4, 15, 1, [
    ['..ccccc..', '.cckcccc.', 'ccccccckc', 'ckccccccc', 'ccccckccC', 'cckcccccC', 'cccccckCC', '.ccckcCC.', '..cCCCC..'],
    ['..ccc....', '.cckc....', 'cccccc...', 'ckcccc...', 'cccccktt.', 'cckcccccC', 'cccccckCC', '.ccckcCC.', '..cCCCC..'],
    ['.........', '.........', '.........', '.tt......', 'ccctt....', 'cckcctt..', 'cccccckC.', '.ccckcCC.', '..cCCCC..'],
  ], [
    look('Con chips', { c: '#d9a05b', C: '#b07a3c', k: '#4f2f1d', t: '#f0c98d' }),
    look('De chocolate', { c: '#7a4a30', C: '#58321f', k: '#f3e6cf', t: '#a06a48' }),
    look('Con confites', { c: '#f3a9c4', C: '#d17f9f', k: '#5fc7c0', t: '#fbd9e5' }),
  ], '●'),
  burbujas: juguete('burbujas', 'burbujas', 'Burbujas', 'Las sopla y las revienta', 6, 15, 1,
    [['..wbb..', '.w...b.', 'w.w...b', 'b.....b', 'b....bb', '.b..bb.', '..bbb..'],
     ['...kkk...', '...kkk...', '..bbbbb..', '..bwbbb..', '..bwbbb..', '..bbbbb..', '..bbbbb..', '..bbbbb..', '...bbb...']], [
      look('Jabón', { w: '#ffffff', b: '#8fd3f0', k: '#e8504f' }),
      look('Arcoíris', { w: '#fff1a8', b: '#e79be0', k: '#6f8df0' }),
      look('Menta', { w: '#f2fff6', b: '#7ddcae', k: '#f2a63c' }),
    ], '°'),
  laser: juguete('laser', 'acecho', 'Láser', 'Lo acecha, salta y se le escapa', 8, 9, 7,
    [['..hhh..', '.hrrrh.', 'hrrwrrh', 'hrwwwrh', 'hrrwrrh', '.hrrrh.', '..hhh..']], [
      look('Rojo', { r: '#ff3b3b', h: '#ff3b3b66', w: '#ffe1e1' }),
      look('Verde', { r: '#39e06a', h: '#39e06a66', w: '#e6ffe9' }),
      look('Violeta', { r: '#a65cff', h: '#a65cff66', w: '#f1e4ff' }),
    ], '•'),
  fuegos: juguete('fuegos', 'mecha', 'Fuegos artificiales', 'Prende la mecha y festeja', 10, 17, 1,
    [['....a....', '.b..a..c.', '..b...c..', '....w....', 'aa.www.bb', '....w....', '..c...a..', '.c..b..a.', '....b....'],
     ['.....a.....', '....aaa....', '....aaa....', '....www....', '....bbb....', '....www....', '....aaa....', '.....k.....', '.....k.....', '.....k.....', '.....k.....']], [
      look('De colores', { a: '#f7c948', b: '#f2617a', c: '#5cc3f0', w: '#fff8e0', k: '#a9753f' }),
      look('Dorados', { a: '#ffd766', b: '#f2a63c', c: '#fff0b0', w: '#ffffff', k: '#a9753f' }),
      look('Fríos', { a: '#7fe3d0', b: '#8a7bf0', c: '#6fc0ff', w: '#ffffff', k: '#a9753f' }),
    ], '*'),
}
/** Un juguete elegido se guarda como `voley:2`: cuál y con qué color. `azar`: uno distinto cada vez, de los que tiene. */
export const ANY_TOY = 'azar'
export function toyOf(id: unknown): { id: string; look: number; toy: Toy } | null {
  const [name = '', n = '0'] = typeof id === 'string' ? id.split(':') : []
  const toy = Object.hasOwn(TOYS, name) ? TOYS[name]! : null
  return toy && /^\d$/.test(n) && toy.looks[+n] ? { id: name, look: +n, toy } : null
}
export const isToy = (id: unknown): id is string => typeof id === 'string' && Object.hasOwn(TOYS, id)
export const ownsToy = (game: { toys: string[] }, id: string) => id === FIRST_TOY || game.toys.includes(id)
/** El dibujo suelto, para el menú y la wiki. */
export function toySvg(id: string): string {
  const it = toyOf(id) ?? toyOf(FIRST_TOY)!
  const art = it.toy.arts[0]!
  const tones = it.toy.looks[it.look]!.tones
  const dots = art.flatMap((r, y) => [...r].map((c, i) => (tones[c] ? `<rect x="${i}" y="${y}" width="1.02" height="1.02" fill="${tones[c]!.slice(0, 7)}"${tones[c]!.length > 7 ? ' opacity=".4"' : ''}/>` : '')))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${art.length} ${art.length}" shape-rendering="crispEdges">${dots.join('')}</svg>`
}
