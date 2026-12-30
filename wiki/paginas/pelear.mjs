import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { AREAS, DUNGEONS, ENCHANTS, GEAR, RATES } = G.world
const { needOf, JOBS, QUESTS, dailyOf, weeklyOf, questPay } = G.game
const GRUPO = 'Pelear'

page('vida-y-ataque', GRUPO, 'Vida, ataque y nivel', 'corazon', 'desierto', () => anim('Win_caballero', { label: 'Clawd venciendo a un caballero' }),
  'Cómo se calcula cuánto te lastima un monstruo. Entender esta cuenta es entender el juego.',
  () => [
    h2('cuenta', 'La cuenta de cada pelea'),
    p('Cada monstruo tiene una <b>fuerza</b>, que es un número al azar dentro del rango de su área. Lo que perdés es:'),
    '<p class="formula">vida perdida = fuerza del monstruo − tu ataque − tu defensa</p>',
    p('Ataque y defensa valen lo mismo al cazar: un punto de cualquiera de los dos es un punto menos de daño. Si la suma supera la fuerza, el monstruo no te hace nada.'),
    ex(`En el área 3 la fuerza va de ${AREAS[2].power[0]} a ${AREAS[2].power[1]}. Con 40 de ataque y 35 de defensa restás 75, así que perdés entre ${Math.max(0, AREAS[2].power[0] - 75)} y ${Math.max(0, AREAS[2].power[1] - 75)} de vida.`),
    p(`En la <b>aventura</b> a la fuerza se le suma el 35% de tu vida máxima. Por eso subir de nivel no la vuelve gratis: siempre va a pegar en proporción a tu tamaño, y lo que la afloja es el equipo.`),
    h2('calculadora', 'Calculadora'),
    p('Poné lo tuyo y mirá cuánto vas a perder en cada pelea.'),
    `<form class="calcu" data-calcu='${JSON.stringify({ power: AREAS.map(x => x.power), ench: [['Sin encantar', 0], ...ENCHANTS.map(e => [e[0], e[1]])], espada: GEAR.espada.filter(x => !x.deep).map(x => [x.name, x.stat]), armadura: GEAR.armadura.filter(x => !x.deep).map(x => [x.name, x.stat]) }).replace(/'/g, '&#39;')}'>
<label>Área<select name="area">${AREAS.map((_, i) => `<option value="${i}">${i + 1}</option>`).join('')}</select></label>
<label>Nivel<input name="nivel" type="number" min="1" max="999" value="5" inputmode="numeric"></label>
<label>Espada<select name="espada"></select></label><label>Encantamiento<select name="ee"></select></label>
<label>Armadura<select name="armadura"></select></label><label>Encantamiento<select name="ea"></select></label>
<output aria-live="polite"></output></form>`,
    p('No cuenta el caballo, la comida, las pociones ni los jugos, así que en la realidad te puede ir algo mejor.'),
    h2('ataque', 'De dónde salen el ataque y la defensa'),
    p('Los dos se arman igual, cada uno con su pieza: la espada da ataque y la armadura, defensa.'),
    '<p class="formula">ataque = (nivel + espada + comida + pociones) × (1 + encantamiento) × (1 + caballo)</p>',
    ul(
      'Cada nivel suma 1 de ataque y 1 de defensa. Subir de nivel cuenta doble.',
      `El ${a('encantar', 'encantamiento')} multiplica todo lo anterior, también el nivel. Por eso rinde mucho más en una espada buena que en una mala.`,
      `Lo que suma la ${a('cocina', 'comida')} entra antes de multiplicar, así que el encantamiento también la agranda.`,
    ),
    ex('Nivel 20 con una espada de 60: 80 de ataque. Con un encantamiento Mega (+40%) son 112. Con Ultraextremo (+100%), 160.'),
    h2('vida', 'La vida'),
    p('Empezás con 100 y cada nivel suma 5. En el nivel 21 son 200. Se recupera con:'),
    ul(`${lb('pocion', '<b>Poción</b>')}: la llena entera, por ${G.game.POTION} monedas.`, `${lb('pan', '<b>Pan</b>')}: la llena y deja 5 más por encima del máximo. Sale de la ${a('huerta', 'huerta')}.`, `<b>Subir de nivel</b>: suma los 5 nuevos, pero no llena el resto.`, `${lb('corazon', '<b>Refuerzos</b>')} de la Tienda: llenan y dejan de más: ${G.world.BOOSTS.map(([, life, price]) => `${life} por ${n(price)}`).join(', ')}. Sirven para el dragón, no para cazar.`),
    h2('nivel', 'Subir de nivel'),
    p('Cada nivel pide 125 × nivel × nivel de experiencia. Los primeros vuelan; después, la diferencia la hace cambiar de área, porque lo que pagan los monstruos crece con el área al cuadrado.'),
    table(['Nivel', '#Experiencia para el siguiente', '#Vida'], [1, 5, 10, 20, 30, 50, 75, 100].map(l => [l, n(needOf(l)), n(100 + 5 * (l - 1))])),
    h3('Qué da experiencia'),
    ul(
      `<b>Cazar</b>: de 16 a 32, por el área al cuadrado. <b>Aventura</b>: nueve veces eso.`,
      `<b>Entrenar</b>: desde el área 2, unos 150 y 400 más por cada área que pasaste.`,
      `<b>Misiones</b>: 14% de lo que pide tu nivel. Son la forma más pareja de subir.`,
      `<b>Cultivar</b>: 20 por el área al cuadrado.`,
      `<b>Que Claude te conteste</b>: 5 por el área al cuadrado. Si la tarea es grande vale más: lo mismo otra vez por cada ${n(G.game.SAID.per)} tokens que Claude escriba, hasta ${G.game.SAID.most} veces. Por día suma como mucho ${G.game.SAID.day} de las chicas.`,
    ),
    h2('caer', 'Si Clawd cae'),
    p(`Pierde un nivel (nunca baja de 1), la experiencia que llevaba y lo de esa pelea. Se levanta con la vida llena. Con un ${a('caballo', 'caballo')} de rango ${G.horse.HORSE.saves} o más, el caballo lo saca: queda con 1 de vida y no pierde el nivel.`),
    tip('Mirá el número de arriba del rango antes de tocar Cazar. El menú te muestra entre cuánto y cuánto vas a perder, y pone un cartel cuando podés caer.'),
  ].join('\n'))

const NAMES = [...new Map(AREAS.flatMap(z => [...z.hunt.map(f => [f.id, [f, 'Hunt']]), ...z.adventure.map(f => [f.id, [f, 'Win']])])).entries()]
const TIPS = [
  'Quedate hasta tener la espada de madera y la armadura de pez o de lobo. No vale la pena encantar todavía: no se puede hasta el área 2.',
  'Se abre encantar: 2.000 monedas cada intento. Quedate con un Bueno o un Genial y guardá para la llave.',
  'Aparece la fruta y conviene juntarla: manzanas y bananas entran en casi todo lo que sigue. Un pez se cambia por un tronco y tres troncos por una manzana, así que lo que te sobre no se pierde.',
  'Se abren la huerta y los rubíes por trueque. Comprá una semilla y plantá siempre que esté listo.',
  'Se abren la mina, la cocina y la misión épica. Los jugos de la casa suman 5 de ataque y de defensa cada uno, hasta cinco: hacelos todos.',
  'La manzana pasa a valer 15 troncos. Es la mejor área, junto con la 7, para cambiar manzanas por madera.',
  'Se abren la alquimia y Refinar, que junta diez intentos en uno. Desde acá los encantamientos buenos son posibles.',
  'Bajó la manzana: cambiá las que quieras vender por troncos antes de llegar, no acá.',
  'La motosierra y el barco traen más, y aparecen troncos ultra al talar, muy de vez en cuando.',
  'Hace falta la espada y la armadura extremas, y otra persona. Es el freno más grande del juego: juntá para las dos piezas desde el área 8.',
  'Ya podés viajar en el tiempo. También se abren la sandía y los peces súper. Lee antes la página de viajes: conviene llegar con algunas cosas listas.',
  'Se abre el ultraentrenamiento, que da onda, y la dinamita en la mina.',
  'Se abren el modo difícil para cazar y Transmutar, que son 50 intentos juntos.',
  'Se abren la aventura difícil y el Dado gigante.',
  'Se abre Trascender, con 200 intentos. Después del dragón viene la cima.',
]
page('guia', GRUPO, 'Guía por área', 'mapa', 'bosque', () => anim('Win_mamut', { label: 'Clawd venciendo a un mamut' }),
  'Las 15 áreas: quién vive ahí, qué se abre, qué equipo hacer y con qué ir al dragón.',
  () => [
    p('Se pasa de área venciendo al dragón. Podés volver a pelear a un área anterior cuando quieras, y conviene hacerlo si te falta algo que solo suelta un monstruo de ahí.'),
    p('Lo que pagan los monstruos crece con el área al cuadrado: en el área 4 dan 16 veces lo de la 1. Pasar de área es la mejora más grande que hay.'),
    table(['Área', '#Fuerza de los monstruos', '#Monedas al cazar', '#Monedas en aventura', '#Llave del dragón'], AREAS.map((z, i) => [a(`guia#area-${i + 1}`, `Área ${i + 1}`), range(z.power), range([14 * (i + 1) ** 2, 30 * (i + 1) ** 2]), range([126 * (i + 1) ** 2, 270 * (i + 1) ** 2]), big(G.game.keyOf({ area: i + 1 }))])),
    ...AREAS.map((z, i) => {
      const at = i + 1, u = G.unlocks.unlocksOf(at), d = i === 9 ? null : G.world.dungeonOf(i), [fish, apple, ruby] = RATES[i]
      const gear = u.gear.filter(g => !g.piece.travels && !g.piece.deep && !g.piece.energy)
      return [
        h2(`area-${at}`, `Área ${at}`), p(TIPS[i]),
        figures([...z.hunt.map((f, k) => [anim(`Hunt_${f.id}`, { label: f.name }).replace('class="anim"', 'class="anim calma" tabindex="0"'), Cap(f.name.replace(/^una? /, '')), `Al cazar. ${pc(k ? .035 : .07)} de dejar su objeto`]), ...z.adventure.map(f => [anim(`Win_${f.id}`, { label: f.name }).replace('class="anim"', 'class="anim calma" tabindex="0"'), Cap(f.name.replace(/^una? /, '')), 'En la aventura'])]),
        `<dl class="datos"><div><dt>Fuerza</dt><dd>${range(z.power)}</dd></div><div><dt>Sueltan</dt><dd>${item(z.drop)}</dd></div>${u.ways.length ? `<div><dt>Se abre</dt><dd>${u.ways.map(w => `${lb(w.icon, w.label)}`).join('')}</dd></div>` : ''}<div><dt>Cambios</dt><dd>1 pez por ${n(fish)} ${fish === 1 ? 'tronco' : 'troncos'}${apple ? `, 1 manzana por ${n(apple)}` : ''}${ruby ? `, 1 rubí por ${n(ruby)}` : ''}</dd></div></dl>`,
        gear.length ? table(['Para fabricar acá', '#Suma', '#Nivel', 'Lleva'], gear.map(({ slot, piece }) => [lb(slot, piece.name), n(piece.stat), piece.level, `${items(piece.items)}${piece.coins ? coins(piece.coins) : ''}`])) : '',
        d ? p(`${ic('dragon', 24)} <b>${d.name}</b>: llave de ${big(d.key)}. Conviene ir con nivel ${d.level}, ${n(d.attack)} de ataque y ${n(d.defense)} de defensa. ${i < 9 ? a('dragones', 'Cómo pelearlo') : a('tableros', 'Cómo pelearlo')}.`) : p(`${ic('dragon', 24)} <b>Dragón Extremo</b>: se pelea de a dos y tiene sus propias reglas. ${a('dragon-extremo', 'Cómo pelearlo')}.`),
      ].join('\n')
    }),
  ].join('\n'))

page('cazar-y-aventura', GRUPO, 'Cazar y aventura', 'aventura', 'bosque', () => anim('Win_hidra', { label: 'Clawd venciendo a una hidra' }),
  'Las dos formas de pelear, qué deja cada una y cuándo conviene el modo difícil.',
  () => [
    h2('diferencia', 'En qué se diferencian'),
    table(['', 'Cazar', 'Aventura'], [
      ['Espera', time(G.game.WAITS.cazar), time(G.game.WAITS.aventura)], ['Monedas', '14 a 30, por el área al cuadrado', 'Nueve veces más'], ['Experiencia', '16 a 32, por el área al cuadrado', 'Nueve veces más'],
      ['Daño', 'La fuerza del área', 'La fuerza del área más el 35% de tu vida'], ['Cajas', pc(.03), pc(.2)], ['Objeto del monstruo', `${pc(.07)} el primero del área, ${pc(.035)} los otros`, 'No sueltan'],
      ['Cartas', pc(G.finds.FIND.cazar), pc(G.finds.FIND.aventura)], ['Piezas de artefacto', 'No', pc(G.finds.FIND.piece.aventura)],
    ]),
    tip('Una aventura vale lo que nueve cazas, y se puede una por hora. Llená la vida antes: es lo único que hace falta para que salga bien.'),
    h2('dia', 'El monstruo del día'),
    p(`Cada día uno de los tres monstruos de cada área paga ${pc(G.turns.FOE_UP.prize - 1)} más de monedas y experiencia y ${pc(G.turns.FOE_UP.drops - 1)} más de hallazgos. Se ve con ${cmd('mejoras')}. Te puede tocar o no: el que aparece al cazar es al azar.`),
    h2('objetos-de-monstruos', 'Lo que sueltan'),
    p('Cada par de áreas tiene su objeto, y es el mismo para los tres monstruos. Hacen falta para el equipo bueno y no se pueden comprar, así que no vendas los primeros que consigas.'),
    table(['Objeto', 'Áreas', '#Se vende por'], [...new Set(AREAS.map(z => z.drop))].map(d => { const at = AREAS.map((z, i) => (z.drop === d ? i + 1 : 0)).filter(Boolean); return [item(d), `${at[0]} a ${at.at(-1)}`, n(G.world.priceOf(d))] })),
    h2('cajas', 'Qué caja toca'),
    p('Cuando sale una caja, casi siempre es de las primeras:'),
    table(['Caja', '#Chance'], [.62, .25, .09, .03, .01].map((c, i) => [item(`caja${i}`), pc(c)])),
    p(`Lo que trae cada una está en ${a('cajas', 'Cajas')}.`),
    h2('dificil', 'Modo difícil'),
    p(`Se abre en el área ${G.extras.HARD.cazar} para cazar y en la ${G.extras.HARD.aventura} para la aventura. Los monstruos pegan 15% más fuerte y a cambio dan el doble de monedas y experiencia y 50% más de hallazgos. Una caja extrema, ahí, a veces sale ultra o divina.`),
    tip('Si tu ataque más tu defensa ya superan la fuerza máxima del área por ese 15%, difícil es gratis: usalo siempre.'),
    h2('pareja', 'Cazar en pareja'),
    p(`Con alguien con quien ${a('amigos#casarse', 'te casaste')}, podés salir de a dos: ayuda con el ${pc(G.extras.WED.help)} de su ataque y su defensa, ganás ${pc(G.extras.WED.more - 1)} más y la otra persona se lleva aparte un ${pc(G.extras.WED.share)} de lo que ganaste, sin gastar su espera. No te resta nada, así que siempre conviene.`),
    h2('mas', 'Qué suma a lo que ganás'),
    table(['Fuente', 'Qué mejora', 'Hasta'], [
      ['Caballo Dorado o Sabio', 'Monedas o experiencia', 'Según rango y nivel'], ['Colección de cartas', 'Monedas', '2% por área completa'], [a('onda', 'Onda'), 'Monedas', '20%'], [a('banco', 'Banco'), 'Experiencia', '20%, o 30% con la Sortija'],
      [a('viajes', 'Viajes en el tiempo'), 'Experiencia y hallazgos', 'Crece con cada viaje'], [a('alquimia', 'Pociones'), 'De todo', 'Mientras duran'], ['Mejoras de todos', 'Monedas, experiencia o hallazgos', '25% cada una'], ['Mega refuerzo', 'Monedas y experiencia', '25% por 7 días'],
    ]),
  ].join('\n'))

const QUEST_ROWS = [['cazar', 'Vencer a 3 de un monstruo de tu área'], ['aventura', 'Vencer a uno de los dos grandes de tu área'], ['juntar', 'Fabricar 3 troncos épicos o 2 peces dorados'], ['trabajar', 'Hacer 4 veces un trabajo'], ['cambiar', 'Hacer un cambio en el Taller'], ['entrenar', 'Contestar bien 2 veces'], ['cultivar', 'Plantar 2 veces'], ['ganarApuesta', 'Ganar 2 apuestas'], ['cocinar', 'Cocinar algo'], ['asalto', 'Asaltar con el gremio'], ['convocar', 'Llamar a un minijefe o a una arena']]
page('misiones', GRUPO, 'Misiones y premios', 'mision', 'desierto', () => anim('JumpingHappy', { clip: 'startHop' }),
  'Lo que se cobra por jugar seguido: la misión, el premio del día y el de la semana.',
  () => [
    h2('misiones', 'Misiones'),
    p(`Se piden en Jugar o con ${cmd('mision')}. Hay una por vez, sin límite de tiempo, y al cobrarla hay que esperar ${time(G.game.WAITS.mision)} para la siguiente. Si te toca una que no te gusta, dejarla cuesta una hora.`),
    p('Todas pagan el 14% de la experiencia que pide tu nivel y 75 monedas por el área al cubo, más un premio propio:'),
    table(['Misión', 'Desde', 'Además (en el área 5)'], QUEST_ROWS.map(([id, t]) => [t, `Área ${QUESTS[id].area}`, items(QUESTS[id].gift(5))]), { note: 'La del gremio y la de llamar amigos solo salen si ya usaste eso alguna vez. La de juntar pide fabricarlos en el Taller: los que encontrás hechos no cuentan.' }),
    tip('Siete misiones son casi un nivel entero, tengas el nivel que tengas. Ninguna otra cosa sube tan parejo cuando los niveles se ponen caros.'),
    h2('diario', 'Premio del día'),
    p('175 monedas por el área al cubo, dos pociones por área y un frasco para la alquimia. Cobrar días seguidos sube las monedas 10% por día, y el séptimo suma una caja y una moneda épica. Después la cuenta vuelve a empezar.'),
    table(['Área', '#Día 1', '#Día 7', 'Caja del día 7'], [1, 3, 5, 8, 11, 15].map(x => [`Área ${x}`, n(dailyOf(x, 1).coins), n(dailyOf(x, 7).coins), item(dailyOf(x, 7).box)])),
    p('La racha aguanta hasta cuatro días sin cobrar, así que un fin de semana largo no la corta.'),
    h2('semanal', 'Premio de la semana'),
    p('750 monedas por el área al cubo, una caja, 2 monedas épicas y 2 frascos. Conviene cobrarlo después de pasar un área, no antes: en el área 5 son 93.750 monedas y en la 6, 162.000.'),
    h2('codigos', 'Códigos'),
    p(`A veces hay un código de regalo. Se cobra con ${cmd('codigo CLAWD')}, una sola vez cada uno.`),
  ].join('\n'))
