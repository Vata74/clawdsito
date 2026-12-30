import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { PARTIES, FEAST_SHOP, FINDS } = G.feasts
const GRUPO = 'Fiestas'
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const day = ms => { const d = new Date(ms - 3 * 3600e3); return [d.getUTCDate(), MES[d.getUTCMonth()]] }
const dates = (id, year) => { const [from, to] = PARTIES[id].when(year), [d1, m1] = day(from), [d2, m2] = day(to - 1); return m1 === m2 ? `${d1} al ${d2} de ${m1}` : `${d1} de ${m1} al ${d2} de ${m2}` }
const faster = { verano: 'Trabajar, la mitad', amor: 'Cazar, 25% menos. Aventura, 10% menos', aniversario: 'Todo: la mitad el primer día, y cada día un poco menos', pascua: 'Todo, 10% menos', caballos: 'Criar, 35% menos', brujas: 'Dragón y minijefe, un tercio menos' }
const shopRows = FEAST_SHOP.map(x => [lb(x.icon, x.label), x.price, x.most])
const chores = list => table(['Tarea', 'Cuándo', '#Paga'], Object.values(list).map(t => [t.text, t.span === 'd' ? 'Cada día' : 'Cada semana', t.pay ?? t.cocos ?? t.copos]))
const find = Object.entries({ cazar: 'Cazar', aventura: 'Aventura', trabajar: 'Trabajar', cultivar: 'Cultivar', contestar: 'Entrenar y acertar', cobrarMision: 'Cobrar una misión' })
const pet = id => { const x = G.pets.PETS[PARTIES[id].pet]; return `${x.label}: ${x.gives}` }

page('calendario', GRUPO, 'Calendario', 'calendario', 'rosa', () => anim('Confetti', { hat: 'fiesta', label: 'Clawd de fiesta' }),
  'Todas las fiestas del año, qué acorta cada una y qué mascota deja.',
  () => [
    table(['Fiesta', 'Cuándo', 'Esperas más cortas', 'Su mascota'], [
      [lb('sol', a('verano', PARTIES.verano.label)), '6 al 26 de enero', faster.verano, pet('verano')],
      ...['amor', 'aniversario', 'pascua', 'amistad', 'caballos', 'primavera', 'brujas'].map(id => [lb(PARTIES[id].icon, ['amor', 'pascua', 'brujas'].includes(id) ? a({ amor: 'enamorados', pascua: 'pascua', brujas: 'brujas' }[id], PARTIES[id].label) : PARTIES[id].label), id === 'pascua' ? 'Seis días antes del domingo de Pascua, y hasta dos después' : dates(id, 2027), faster[id] ?? 'Ninguna', pet(id)]),
      [lb('regalo', a('navidad', 'Navidad')), '1 de diciembre al 5 de enero', 'Ninguna', `Bola de nieve: ${G.pets.PETS.nieve.gives}`],
    ], { note: `Pascua cambia de fecha: en 2027 va del ${dates('pascua', 2027)}, y en 2028, del ${dates('pascua', 2028)}. Los horarios son los de Argentina.` }),
    h2('como', 'Cómo funcionan todas'),
    p('Durante una fiesta aparecen sus fichas mientras jugás normalmente: no hay que hacer nada especial. Se cambian en la pantalla de la fiesta.'),
    table(['Haciendo esto', '#Chance', '#Fichas'], find.map(([k, t]) => [t, pc(FINDS[k][0]), FINDS[k][1]])),
    table(['En la tienda de cada fiesta', '#Fichas', '#Cuántas'], shopRows),
    p('En el verano, los enamorados, Pascua y brujas la mascota se gana cumpliendo una misión. Lo que no cambiaste al terminar se pierde.'),
    tip('Primero la insignia: sale una sola vez al año y es la única forma de tenerla. Después la mascota. Las monedas épicas, con lo que sobre.'),
    h2('sueltas', 'Las fiestas simples'),
    ul('<b>El aniversario:</b> la mejor semana para jugar mucho. El primer día todas las esperas duran la mitad. También hay deseos.', '<b>La amistad:</b> la mascota hace que las que aparezcan después ya lleguen contentas.', '<b>El festival del caballo:</b> la época para criar. Con 35% menos de espera entra una cría más por día.', '<b>La primavera:</b> la abeja hace que todas tus mascotas traigan 30% más. Es la más útil de todas.'),
    h2('deseos', 'Deseos'),
    p(`En el aniversario y del 28 de diciembre al 4 de enero. El premio del día da ${G.turns.WISH.daily} deseos. Cada uno se pide eligiendo qué querés, y puede cumplirse o no. Si no se cumple, quedan ${G.turns.WISH.potions} pociones.`),
    table(['Deseo', '#Chance', '#En promedio hacen falta'], G.turns.WISHES.map(w => [lb(w.icon, w.label), pc(w.chance, 1), `${Math.round(1 / w.chance)} deseos`])),
  ].join('\n'))

const X = G.xmas
page('navidad', GRUPO, 'Navidad', 'regalo', 'noche', () => anim('DancingHappy', { hat: 'navidad', label: 'Clawd en Navidad' }),
  'Cinco semanas de regalos, copos, un árbol para completar y un jefe para pegarle entre todos.',
  () => [
    p('Del 1 de diciembre al 5 de enero. Al pelear y trabajar aparecen copos y regalos.'),
    h2('regalos', 'Los regalos'),
    table(['Regalo', '#Adornos', '#Copos', '#Monedas (por área al cuadrado)', 'Además'], X.PRESENTS.map((name, i) => [name, ['1 a 2', '3 a 5', '10 a 15', '30 a 40'][i], ['1 a 3', '3 a 9', '10 a 30', '30 a 90'][i], n([1, 6, 35, 200][i] * 40), ['A veces, madera o peces', 'Una caja común', 'Una caja rara', 'Una caja épica'][i]])),
    p(`Cinco iguales y unos copos arman uno mejor: ${X.JOIN.copos.map((c, i) => `${c} copos para el ${X.PRESENTS[i + 1].toLowerCase()}`).join(', ')}.`),
    h3('¿Abrir o juntar?'), p('Cinco regalos comunes dan unos 7 adornos y 200 monedas de base. Uno raro da 4 adornos y 240, más una caja. Para completar el árbol conviene abrir; para lo demás, juntar.'),
    h2('arbol', 'El árbol'), p(`Se completa con ${X.TREE.adornos} adornos y ${X.TREE.troncos} troncos épicos. Paga 1.500 monedas por el área al cubo y una caja, y con él se desbloquean el Gorro de Navidad y la Bola de nieve.`),
    h2('calendario', 'El calendario'), p('Un regalo raro y copos cada día que entrás. Cada cinco días, un regalo épico. Los copos van de 25 a 100, y crecen con cada día que abriste.'),
    h2('santevil', 'Santevil'), p('El jefe de Navidad es uno solo para todos. Cada persona le pega una vez por hora, y cada golpe saca de 60 a 140. Cuando cae, cobran todos los que le pegaron, y vuelve una hora después.'),
    h2('caramelo', 'El Dragón de Caramelo'), p('Se pelea solo o de hasta tres personas. Su vida depende de la fuerza de quienes van, y a cada persona le pega según su propia vida y defensa: podés ir con alguien de mucho menos nivel. Si cae uno, pierden todos, así que conviene curarse al bajar de la mitad.'),
    p(`La llave de caramelo cuesta un regalo dorado, que se arma con ${X.JOIN.n} épicos y ${X.JOIN.copos[2]} copos. Se gasta solo al ganar: si pierden, queda, pero cada uno termina con 1 de vida.`),
    p('Al ganar, cada uno se lleva todo lo que trae un regalo dorado y, además:'),
    table(['', 'Solo', 'En grupo'], [
      ['Monedas (por área al cubo)', n(500), n(1000)],
      ['Copos', X.CANDY_PRIZE.solo.copos, X.CANDY_PRIZE.group.copos],
      ['Regalos épicos', X.CANDY_PRIZE.solo.gifts, X.CANDY_PRIZE.group.gifts],
      ['Primera pieza del Cinturón navideño', `${X.CANDY_PRIZE.solo.part * 100}%`, `${X.CANDY_PRIZE.group.part * 100}%`],
      ['Otra llave de caramelo', `${X.CANDY_PRIZE.key * 100}%`, `${X.CANDY_PRIZE.key * 100}%`],
    ]),
    tip('Si ya tenés esa pieza del cinturón, en su lugar se adelantan 15 minutos todas las esperas. Pelear siempre rinde más que abrir el dorado.'),
    h2('tareas', 'Las tareas'), chores(X.CHORES),
    h2('estrella', 'La estrella'), p('Cinco tareas para toda la Navidad:'), ul(X.TASKS.map(t => t.text)),
    h2('tienda', 'La tienda de copos'), table(['Qué', '#Copos'], X.XMAS_SHOP.map(x => [x.label, x.copos])),
    tip('La bola de nieve épica es una mascota que sale solo acá, y trae cajas. Juntá los 400 copos con el calendario y no los gastes antes.'),
  ].join('\n'))

const S = G.summer
page('verano', GRUPO, 'Verano', 'sol', 'mar', () => anim('Swaying', { hat: 'paja', label: 'Clawd en la playa' }),
  'Surf, tragos, tablas y un torneo de colores. Trabajar tarda la mitad.',
  () => [
    p('Del 6 al 26 de enero. Se juntan cocos con todo lo que hacés, y palmeras al talar, al pescar y surfeando.'),
    h2('surf', 'Surfear'), p(`Cada ${time(G.game.WAITS.surf)}, hasta ${S.SURF.rounds} olas seguidas. En cada una te dan dos maneras a elegir. Si te caés, se termina, pero lo ganado queda.`),
    table(['Manera', '#Sale', '#Cocos en la 1.ª, 2.ª y 3.ª ola', '#En promedio, la primera'], Object.values(S.STUNTS).map(t => [t.label, pc(t.chance, 0), [0, 1, 2].map(r => Math.round(2 * t.pay * (r + 1))).join(', '), n(2 * t.pay * t.chance)])),
    p('Las arriesgadas pagan más en promedio, pero caerse temprano cuesta las olas que siguen, que valen el doble y el triple. En la primera ola, la más segura de las dos. En la segunda da casi lo mismo. En la tercera ya no hay nada que perder: la más arriesgada. Pasar las tres deja una palmera MEGA.'),
    h2('tablas', 'Las tablas'), table(['Tabla', 'Mejora', '#Suma', '#Palmeras', '#MEGA'], Object.values(S.SURFBOARDS).map(t => [lb(t.icon, t.label), t.trick ? S.STUNTS[t.trick].label : 'Todas', pc(t.plus, 0), t.palmas, t.megas || ''])),
    h2('tragos', 'Los tragos'), table(['Trago', 'Qué hace', '#Dura', '#Cocos', 'Además lleva'], Object.values(S.SIPS).map(t => [lb(t.icon, t.label), t.about, time(t.ms), t.cocos, `${items(t.items ?? {})}${t.epic ? epic(t.epic) : ''}`])),
    h2('colores', 'El torneo de colores'), p('El primer trago de color de cada semana te mete en ese equipo. Gana el equipo que menos se cae surfeando.'),
    table(['Equipo', 'Ventaja toda la semana'], Object.entries(S.PERKS).map(([k, t]) => [Cap(k), Cap(t)])), p(`El que gana se lleva ${S.TEAM_PRIZE.won.epic} monedas épicas y ${S.TEAM_PRIZE.won.megas} palmeras MEGA. Los demás, ${S.TEAM_PRIZE.lost.epic} y ${S.TEAM_PRIZE.lost.megas}.`),
    h2('fiesta', 'La fiesta de playa'), p(`Cuesta ${S.BEACH.cocos} cocos y ${S.BEACH.palmas} palmeras. Quienes van tienen 10% más de cajas, hallazgos, trabajo y huerta por ${S.BEACH.hours.map((h, i) => `${h} horas si son ${i + 1}`).join(', ')} o más.`),
    h2('tareas', 'Las tareas'), chores(S.SUNS),
    h2('tortuga', 'La misión de la tortuga'), ul(Object.values(S.TURTLE).map(t => t.text)), p(`Al completar las cuatro te llevás la ${a('mascotas#especiales', 'tortuga')}, que a veces vuelve con un rubí.`),
  ].join('\n'))

const F = G.fairs
const mission = id => ul(Object.values(F.QUESTS[id]).map(t => t.text))
const up = id => p(`${lb(F.UPS[id].icon, `<b>${F.UPS[id].label}</b>`)}, por ${F.UP_PRICE} fichas y ${time(F.UPS[id].ms)}: ${F.UPS[id].about}.`)
const machine = word => p(`Cuesta ${F.REEL.cost} ${word}. ${pc(F.REEL.odds[0][0])} de las veces paga ${F.REEL.odds[0][1]}; ${pc(F.REEL.odds[1][0] - F.REEL.odds[0][0])}, ${F.REEL.odds[1][1]}, y ${pc(F.REEL.odds[2][0] - F.REEL.odds[1][0])}, ${F.REEL.odds[2][1]}. En promedio devuelve ${n(F.REEL.odds.reduce((t, [c, x], i) => t + (c - (F.REEL.odds[i - 1]?.[0] ?? 0)) * x, 0))}, un poco más de lo que cuesta.`)
page('enamorados', GRUPO, 'Los enamorados', 'corazon', 'rosa', () => anim('Swaying', { hat: 'flor', label: 'Clawd con una flor' }),
  'Compartir una poción, coquetearle al dragón y juntar corazones.',
  () => [
    p(`Del ${dates('amor', 2027)}. Cazar espera 25% menos y la aventura, 10% menos.`),
    h2('compartir', 'Compartir amor'), p(`Cada ${time(G.game.WAITS.compartir)} se comparte una poción. Solo da ${F.LOVE.alone} corazones, con un amigo ${F.LOVE.friend}, y con quien te casaste, ${F.LOVE.spouse}. La otra persona recibe ${F.LOVE.other}.`),
    h2('coquetear', 'Coquetearle al dragón'), p(`Dentro de la pelea, por ${F.LOVE.flirt} corazones. ${pc(F.LOVE.flirtWins)} de las veces el dragón lo deja pasar en el acto, con su premio, y no hay que esperar para el siguiente. Si no le gusta, se pierde la pelea y Clawd queda con 1 de vida. La llave se gasta igual. Sirve con los dragones 1 a ${F.LOVE.flirtTop}.`),
    tip('Es la mejor semana del año para pasar un dragón que te está costando. Diez corazones son dos rondas de compartir con un amigo: media hora.'),
    h2('maquina', 'La máquina'), machine('corazones'), h2('refuerzo', 'El refuerzo'), up('amor'),
    h2('mision', 'La misión'), mission('amor'), p(`Deja el pez rosa y una ficha. Abrirla con un amigo da ${F.TOKEN.epic} monedas épicas, ${F.TOKEN.items.caja4} cajas extremas y ${F.TOKEN.items.galletita} galletitas, y deja listas la arena, el dragón y el caballo.`),
    h2('tareas', 'Las tareas'), chores(F.CHORES_OF.amor),
  ].join('\n'))
page('pascua', GRUPO, 'Pascua', 'huevo', 'bosque', () => anim('Jumping', { label: 'Clawd saltando' }),
  'Conejos para domar, huevos de todos los colores y un jefe gigante.',
  () => [
    p('Empieza seis días antes del domingo de Pascua. Todas las esperas duran 10% menos.'),
    h2('conejos', 'Domar conejos'), p(`Al jugar, ${pc(F.BUNNY.chance)} de las veces aparece uno. Cada zanahoria que guardes suma 0,2%, hasta ${F.BUNNY.carrots}. Tenés ${F.BUNNY.turns} gestos: darle de comer le saca el hambre y acariciarlo lo pone contento. Cuando está contento y sin hambre se deja seguro.`),
    p(`Domarlo da huevos, y ${pc(F.BUNNY.horn)} de las veces un cuerno que llama al jefe conejo, para pelear con tus amigos.`),
    h2('redondos', 'Los huevos redondos'), p(`Aparecen poco. Con ${F.ROUND_EGGS.need} se llama al dios conejo, que da a elegir uno de sus regalos, además de una semana de bendición:`), ul(F.BLESSINGS.map(b => lb(b.icon, b.label))), up('bendicion').replace(/, por .*? fichas y/, ', durante'),
    h2('cuadrado', 'El huevo cuadrado'), p('Una de cada diez veces, al cobrar tareas del día. Tiene tres yemas y se elige una:'), ul(F.YOLKS.map(y => `<b>${F.UPS[y].label}:</b> ${F.UPS[y].about.toLowerCase()}, por ${time(F.UPS[y].ms)}.`)),
    h2('jefe', 'El Conejo Gigante'), p(`Todos le tiran huevos rosas, y cada ${F.FOES.pascua.life} cae y vuelve. Quienes participaron cobran ${F.FOE_PAY.tokens} huevos, ${F.FOE_PAY.epic} monedas épicas y una caja épica por cada vez.`),
    h2('maquina', 'La máquina'), machine('huevos'), h2('refuerzo', 'El refuerzo'), up('pascua'),
    h2('mision', 'La misión'), mission('pascua'), p('Deja el conejo dorado, que vuelve del paseo antes que cualquiera.'), h2('tareas', 'Las tareas'), chores(F.CHORES_OF.pascua),
  ].join('\n'))
page('brujas', GRUPO, 'Noche de brujas', 'calabaza', 'volcan', () => anim('Dizzy', { hat: 'wizard', label: 'Clawd con sombrero de mago' }),
  'Asustar, juntar calabazas y contestarle a un murciélago.',
  () => [
    p(`Del ${dates('brujas', 2027)}. El dragón y el minijefe esperan un tercio menos.`),
    h2('bu', '¡Bú!'), p(`Cada ${time(G.game.WAITS.bu)}. ${pc(F.BOO.chance)} de las veces asusta y da de ${range(F.BOO.pay)} calabazas. A veces deja una poción de sueño, que adelanta una hora casi todas las esperas, o una escoba.`),
    h2('escoba', 'La escoba'), p(`Pasa al área siguiente sin pelear con el dragón: ${pc(F.BROOM.one)} un área, ${pc(F.BROOM.two)} dos, y si no, ninguna. Sirve hasta el área ${F.BROOM.top}.`), tip('Guardala para el dragón cuya llave te salga más cara, no para el primero.'),
    h2('murcielago', 'El murciélago'), p(`Leer un pergamino lo llama. Vuela ${F.BAT.rounds} veces y hay que contestarle bien cada una:`), table(['Lo que hace', 'Contestá'], F.SIDES.map(s => [F.FROM_SIDE[s], F.REPLIES[s]])), table(['Aciertos', '#Calabazas'], F.BAT.pay.map((x, i) => [i, x])),
    h2('jefe', 'La Calabaza Madre'), p(`Se le tiran almas entre todos. Cae cada ${F.FOES.brujas.life}, y paga ${F.FOE_PAY.tokens} calabazas, ${F.FOE_PAY.epic} monedas épicas y una caja épica.`),
    h2('refuerzo', 'El refuerzo'), up('brujas'), h2('mision', 'La misión'), mission('brujas'), p('Deja el murciélago, que trae objetos de los monstruos.'), h2('tareas', 'Las tareas'), chores(F.CHORES_OF.brujas),
  ].join('\n'))
