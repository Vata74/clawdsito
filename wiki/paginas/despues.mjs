import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { travelXp, travelDrops, TRAVEL_AREA } = G.game
const { TRAVEL_GIFTS, SUPREME, SCORE, WAVES, lastWave, waveForce, wavePrize, ULTRA, COOL_SHOP, coolBoost } = G.extras
const GRUPO = 'Volver a empezar'

page('viajes', GRUPO, 'Viajes en el tiempo', 'reloj', 'vacio', () => anim('Turning', { label: 'Clawd girando' }),
  'Volver al nivel 1 a cambio de mejoras para siempre. Es el corazón del juego largo.',
  () => [
    p(`Desde el área ${TRAVEL_AREA} se puede viajar en el tiempo, en la pantalla Viajes. Parece que se pierde todo, pero lo que queda hace que la vuelta siguiente sea mucho más corta.`),
    h2('que-queda', 'Qué queda y qué se pierde'),
    table(['Queda', 'Se pierde'], [['Monedas y monedas épicas', 'Nivel y experiencia'], ['Lo guardado en el banco', 'Área: volvés a la 1'], ['Caballo y mascotas', 'Espada, armadura y encantamientos'], ['Oficios, logros y títulos', 'Todos los objetos y las pociones'], ['Cartas, artefactos y reliquias', 'Lo que comiste'], ['Sombreros, fondos y animaciones', 'Los frascos'], ['Gremio, amigos y casamiento', 'La misión a medias']]),
    h2('que-suma', 'Cuánto suma cada viaje'),
    table(['Viajes', '#Experiencia', '#Hallazgos'], [1, 2, 3, 5, 10, 15, 25, 50].map(t => [t, `+${pc(travelXp({ travels: t }) - 1, 0)}`, `+${pc(travelDrops({ travels: t }) - 1, 0)}`])),
    p(`Además se abren cosas nuevas: encantamientos más altos (${a('encantar#escalera', 'ver la escalera')}), ${a('equipo#viajes', 'piezas que se hacen desde el nivel 1')}, un lugar más para mascotas, ${a('ascender', 'ascender')} y, desde los 5 viajes, la ${a('galaxia', 'GALAXIA')}.`),
    h2('cuando', 'Cuándo viajar'),
    p('La primera vez, apenas llegues al área 11. El primer viaje es el que más se nota: 50% más de experiencia y piezas de equipo que ahorran horas.'),
    p('Después depende. Viajar en la 11 es más rápido; llegar hasta la 15 da un regalo y, venciendo al Dragón del Tiempo, abre el viaje supremo. Para la mayoría, los tres o cuatro primeros conviene hacerlos cortos.'),
    h2('antes', 'Antes de viajar'),
    ol('<b>Vendé todo.</b> Las monedas quedan y los objetos no. Cambiá primero los troncos por frutas.', `<b>Dejá monedas para las primeras llaves:</b> ${big(5000 + 25000 + 60000 + 150000 + 350000)} pagan las cinco primeras.`, '<b>Usá las pociones y frascos</b> que te queden.', `<b>Preparate una ${a('alquimia', 'Poción del tiempo')}</b>, si podés: conserva un 7,5% de los objetos.`, '<b>Cobrá la misión</b> si ya está lista.'),
    h2('regalo', 'El regalo del área 15'),
    p('Si viajás estando en el área 15, elegís uno:'), ul(Object.values(TRAVEL_GIFTS).map(g => lb(g.icon, g.label))),
    h2('supremo', 'El viaje supremo'),
    p('Después de vencer al Dragón del Tiempo, el viaje puede ser supremo: todo lo que dejás se convierte en puntos, y con esos puntos elegís con qué empezar.'),
    p('Los puntos son tu nivel, más lo que tengas en la mochila. Un punto sale de:'),
    `<span class="cosas">${Object.entries(SCORE).filter(([, x]) => x >= 1).map(([id, x]) => item(id, x)).join('')}</span>`,
    p(`Al revés, una caja ultra son ${1 / SCORE.caja5} puntos, una divina ${1 / SCORE.caja6} y una del vacío ${1 / SCORE.caja7}.`),
    table(['Con qué empezás', '#Puntos'], Object.values(SUPREME).sort((x, y) => x.price - y.price).map(s => [lb(s.icon, s.label), n(s.price)])),
    p('Se elige una sola, y lo que sobra no se guarda. Mirá tu puntaje antes de vender: para el viaje supremo, a veces conviene quedarse con las cajas y los objetos de monstruos.'),
    h2('capsulas', 'Viajes sin viajar'),
    p('Una cápsula del tiempo suma un viaje sin empezar de nuevo. Salen de:'),
    ul(`La tienda de ${a('onda', 'estilo')}, por 1.000.`, `La ${a('galaxia', 'GALAXIA')}, con 100 cápsulas chicas.`, `Una de cada diez ${a('cajas#vacio', 'cajas del vacío')}.`),
  ].join('\n'))

page('ascender', GRUPO, 'Ascender', 'estrella', 'rosa', () => anim('Confetti', { clip: 'confettiCine' }),
  'Llevar los cinco oficios al máximo, para tener las mejores herramientas desde el área 1.',
  () => [
    h2('que-pide', 'Qué pide'), ul('Los cinco oficios en el nivel 100.', 'Al menos un viaje en el tiempo.'),
    p('Se hace una sola vez, no se pierde nada, y queda para siempre.'),
    h2('que-da', 'Qué da'), ul('Las cuatro herramientas en su mejor versión, estés en el área que estés: motosierra, barco, invernadero y dinamita desde el área 1.', '50 monedas épicas.', 'La insignia Ascendido.'),
    p('Se nota sobre todo después de viajar: las primeras áreas, que antes se hacían con hacha y caña, pasan volando.'),
    h2('como', 'Cómo llegar'), p(`Llevar un oficio a 100 son unos ${big(Array.from({ length: 100 }, (_, i) => G.careers.careerNeed(i)).reduce((x, y) => x + y))} puntos. Los cinco suben haciendo cosas distintas: están explicados en ${a('oficios', 'Oficios')}. El que más se suele atrasar es el Encantador, y se arregla encantando barato en un área baja, después de viajar.`),
  ].join('\n'))

page('mision-epica', GRUPO, 'Misión épica', 'caballo', 'desierto', () => anim('Running', { label: 'Clawd corriendo' }),
  'Oleadas de monstruos cada vez más duros. Vos decidís cuándo parar.',
  () => [
    p(`Se abre en el área ${5} y hace falta un caballo. Se puede cada ${time(G.game.WAITS.epica)}.`),
    h2('como', 'Cómo funciona'),
    p('En cada oleada peleás una vez. Si la pasás, el premio se acumula y elegís: seguir o cobrar. Si caés, cobrás la mitad de lo juntado y quedás con 1 de vida.'),
    p('Entre oleadas podés curarte con pociones, así que lo que importa es que un solo golpe no te saque toda la vida.'),
    table(['Oleada', '#Fuerza, contra una caza normal', '#Monedas (por área al cuadrado)', '#Experiencia (por área al cuadrado)'], [1, 5, 10, 15, 30, 50, 100].map(w => [w, pc(waveForce(w), 0), n(wavePrize(w, 1).coins), n(wavePrize(w, 1).xp)])),
    ex(`Llegar a la 15 suma ${n(Array.from({ length: 15 }, (_, i) => wavePrize(i + 1, 1).coins).reduce((x, y) => x + y))} monedas por el área al cuadrado: lo de unas ${Math.round(Array.from({ length: 15 }, (_, i) => wavePrize(i + 1, 1).coins).reduce((x, y) => x + y) / 22)} cazas.`),
    h2('hasta', 'Hasta dónde llega'), p(`Termina en la oleada ${WAVES.most}. Con un caballo de rango ${WAVES.tier} o más, o uno Superespecial, sigue hasta la ${WAVES.long}. Desde la 15 el premio de cada una no crece, pero sí la fuerza.`),
    h2('suma', 'Qué suma'), ul('Los caballos Especial y Superespecial agrandan el premio de cada oleada.', 'Terminarla entera da 2 de onda.', 'La experiencia de los viajes en el tiempo también cuenta.'),
    tip('La primera mitad es más fácil que cazar. Si en tu área cazar te saca menos de un tercio de la vida, llegás a la 15 con unas pocas pociones.'),
  ].join('\n'))

page('onda', GRUPO, 'Onda y estilo', 'onda100', 'rosa', () => anim('Swaying', { label: 'Clawd con onda' }),
  'La fama de Clawd: suma monedas, abre la cima y se gasta en una tienda propia.',
  () => [
    h2('de-donde', 'De dónde sale'),
    table(['Qué', '#Onda'], [['Ultraentrenamiento', '1, 2 o 4'], ['Terminar la misión épica', '2'], ['Vencer al Dragón del Tiempo', '3'], ['Vencer a un dragón del vacío', '3'], ['Ganar en la cima o en la revancha', '5'], ['Ascender una mascota', '5']]),
    h2('ultra', 'El ultraentrenamiento'),
    p(`Desde el área ${ULTRA.area}, usa la misma espera que entrenar y da una vez y media la experiencia. No hay pregunta: se elige cuánto arriesgar.`),
    table(['Movimiento', '#Sale', '#Onda', '#En promedio'], Object.values(ULTRA.moves).map(m => [m.label, pc(m.chance, 0), m.cool, n(m.chance * m.cool)])),
    p('Lucirse es el que más onda da a la larga, pero falla dos de cada tres veces y ahí no hay experiencia. Ir a lo seguro es el mejor si lo que buscás es subir de nivel.'),
    h2('que-da', 'Qué da'),
    ul('Monedas al pelear: 1% cada 10 de onda, hasta 20% con 200.', `Lugar para más mascotas: ${G.pets.COOL_ROOM.slice(0, 4).map(([at, x]) => `${pc(x - 1, 0)} con ${n(at)}`).join(', ')}, y sigue hasta más del doble con ${n(G.pets.COOL_ROOM.at(-1)[0])}.`, `La chance del último golpe en la ${a('cima#ultimo', 'cima')}.`, `${a('insignias#onda', 'Nueve insignias')} de anteojos.`),
    h2('estilo', 'El estilo'),
    p('El primer día de cada mes recibís tanto estilo como onda tengas. El estilo se gasta y la onda no, así que comprar nunca te baja la onda. Lo que no gastaste se suma a lo del mes siguiente.'),
    table(['Qué', '#Estilo', 'Qué hace'], COOL_SHOP.map(c => [lb(c.icon, c.label), n(c.price), c.about])),
    tip('Los 5 de onda cuestan 90 y devuelven 5 de estilo por mes: recién se pagan en un año y medio. Comprálos por la cima o por el lugar para mascotas, no por el estilo.'),
  ].join('\n'))

const X = G.galaxy
page('galaxia', GRUPO, 'La GALAXIA', 'nave', 'noche', () => anim('Jumping', { hat: 'astronaut', label: 'Clawd astronauta' }),
  'Un mapa de planetas con su propia nave, sus módulos y treinta calabozos.',
  () => [
    h2('nave', 'Conseguir la nave'),
    p(`Hace falta tener ${X.GALAXY.travels} viajes en el tiempo. La nave aparece al criar el caballo: ${pc(X.shipChance(5))} con cinco viajes, y 10% más por cada uno, hasta ser segura con ${5 + 8}.`),
    h2('volar', 'Volar y juntar'),
    ul(`El mapa es de ${X.GALAXY.size} por ${X.GALAXY.size}. Moverse un lugar gasta combustible, que sale de cazar (${pc(X.FUEL.cazar.chance)}) y de la aventura (${X.FUEL.aventura.n} siempre). El tanque guarda ${X.GALAXY.fuel}.`, `Juntar en un planeta gasta una visita. Empezás con ${X.GALAXY.points}, y cada premio del día repone ${X.GALAXY.daily}.`, 'Cada lugar se puede juntar una vez por día.', 'El Sol y los planetas se mueven. Al Sol no se puede entrar.'),
    table(['Lugar', '#Cápsulas', 'Módulos', 'Estar ahí da'], Object.values(X.WORLDS).filter(w => w.haul[1]).map(w => [lb(w.icon, w.label), range(w.haul), (w.mods ?? []).map(m => X.MODS[m].label.replace('Módulo ', '').replace(/^de /, '')).map(Cap).join(', '), w.perk ?? ''])),
    p(`Cada visita deja además oro, uno por cada ocho cápsulas, y una de cada cinco veces, una perla. <b>Con ${X.GALAXY.capsules} cápsulas se arma un viaje en el tiempo</b> sin empezar de nuevo.`),
    p('El planeta cuántico aparece cada tres horas y dura media hora. Es el que más deja.'),
    tip('Dejá la nave parada en el planeta que más te sirva: lo que da se aplica a todo el juego mientras estés ahí.'),
    h2('modulos', 'Módulos'),
    p(`En los planetas se arma uno cada ${time(G.game.WAITS.modulo)}. Tres de cada cuatro veces sale uno de los propios de ese planeta. Entran ${X.GALAXY.fitted} puestos a la vez, y uno más cada diez calabozos.`),
    table(['Módulo', 'Qué da', '#Hasta'], Object.values(X.MODS).map(m => [lb(m.icon, m.label), Cap(m.gives), m.top])),
    h3('Mejorarlos con perlas'), ul('<b>Afinar</b>, 2 perlas y otro módulo igual: para los que ya están arriba del 80%. Llega hasta 10% por encima del máximo.', '<b>Rehacer</b>, 5 perlas: vuelve a sortear.', '<b>Ampliar</b>, de 1 a 8 perlas: agranda el efecto secundario.'),
    h2('recolectora', 'La recolectora'),
    p('Es la máquina de la nave, con cuatro partes. En algunos lugares hay una mejor abandonada y se puede cambiar.'),
    table(['Parte', 'Qué da', '#Hasta'], Object.values(X.RIG).map(r => [lb(r.icon, r.label), Cap(r.gives), r.top])), p(`Cada ${X.GALAXY.swaps} cambios cuestan una visita.`),
    h2('oro', 'La tienda del oro'), table(['Qué', '#Oro'], Object.values(X.GOLD_SHOP).map(x => [lb(x.icon, x.label), x.price])),
    h2('alien', 'Monstruos y recetas alienígenas'),
    p(`Con la nave fuera de casa, un tercio de lo que aparece al pelear es de otro planeta, y deja baba y estiércol alienígena. Con eso se hace:`),
    table(['Receta', 'Qué da', '#Hasta', 'La primera lleva'], Object.values(X.RECIPES).map(r => { const x = r.needs(0); return [lb(r.icon, r.label), Cap(r.gives), r.top > 1e6 ? 'Sin tope' : r.top, [x.goo && `${x.goo} de baba`, x.dung && `${x.dung} de estiércol`, x.press && `${x.press} ${x.press === 1 ? 'prensa' : 'prensas'}`].filter(Boolean).join(', ') + (x.items ? items(x.items) : '')] }), { note: 'La baba, las cápsulas, las perlas y las prensas también salen de las cajas galácticas.' }),
    p('La espada y la armadura alienígenas reemplazan a las extremas para entrar al dragón del área 10. Como no se pierden al viajar, ahorran la parte más larga de cada vuelta.'),
    h2('calabozos', 'Los calabozos'),
    p(`Son ${X.GALAXY.most}, y hasta ${X.GALAXY.deep} estando en el planeta cuántico. Se juegan en un tablero de ${X.BOARD} por ${X.BOARD}, solo o de a dos, cada ${time(G.game.WAITS.galaxia)}.`),
    ul('El dragón está arriba en el medio. Hay que ponerse al lado, también en diagonal, y pegarle. Quien ataca saca 50 y quien defiende, 25.', 'Cada golpe manda a todos de vuelta abajo.', 'Cae fuego, que lastima, y meteoritos, que sacan la mitad de la vida y tiran para abajo. Quien defiende recibe la mitad del fuego.', 'Desde el 5 pueden aparecer agujeros negros en las columnas de los costados. Estar arriba de todo en esa columna es perder en el acto.', 'Todo cae un lugar por turno: mirá qué hay encima de donde vas a pisar.'),
    table(['Calabozo', '#Vida del dragón', '#Daño del fuego', '#Cápsulas', '#Monedas épicas'], [1, 5, 10, 15, 20, 25, 30].map(l => { const z = X.spacePrize(l, false); return [l, X.dragonLife(l), X.fireHit(l), z.capsules, z.epic] }), { note: 'De a dos, lo cobra cada uno. Solo, las cápsulas y el oro son la mitad.' }),
  ].join('\n'))
