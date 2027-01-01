import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { WAITS } = G.game
const E = G.events.EVENTS, WED = G.extras.WED
const GRUPO = 'Con amigos'

page('amigos', GRUPO, 'Amigos y regalos', 'amigos', 'mar', () => anim('DancingHappy', { label: 'Clawd bailando' }),
  'Agregar gente, mandarse cosas, casarse y qué ve cada uno del otro.',
  () => [
    h2('agregar', 'Agregar a alguien'), p(`En Amigos, por su apodo, o con ${cmd('amigos APODO')}. La otra persona tiene que aceptar. Hacen falta las dos cuentas.`),
    h2('haiku', 'Haiku'), p('Es un bot que juega solo, todo el día, con las mismas esperas y el mismo azar que los demás. Es amigo de todos y no se puede quitar.'),
    ul('Se puede criar con su caballo.', 'Acepta duelos e invitaciones al dragón en el momento. Para el dragón de un área tiene que estar en la tuya.', 'Abre eventos y se suma a los de todos.', 'No juega a los dados ni se casa.'),
    h2('ven', 'Qué se ve'), ul('Tus amigos ven tu perfil: nivel, área, equipo, caballo, mascota, insignias, sombrero, fondo y animación.', 'No ven tus monedas exactas, tu email ni a tus otros amigos.', 'Podés tener grupos que no se conocen entre sí, como el trabajo y la facultad: no se mezclan, salvo que compartan un gremio, un evento o una pelea.', 'El casamiento lo ve solo la pareja.'),
    h2('regalos', 'Regalos'), p('Desde la página de un amigo se mandan monedas u objetos. Para que nadie se saltee el juego, cada persona puede recibir hasta cierto valor por día, según su área:'),
    table(['Área de quien recibe', '#Por día'], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => [x === 10 ? '10 o más' : x, big(G.duel.giftCap(x))])),
    h2('tablas', 'La tabla de posiciones'), p('Entre tus amigos y vos, por nivel, fuerza, caballo, mascota, viajes o logros.'),
    h2('casarse', 'Casarse'),
    p(`Desde la página de un amigo, con un anillo de ${n(WED.price)} monedas que paga quien propone. La otra persona acepta o no.`),
    p(`Casados, pueden ${a('cazar-y-aventura#pareja', 'cazar en pareja')}: la otra persona ayuda con el ${pc(WED.help)} de su ataque y su defensa, ganás ${pc(WED.more - 1, 0)} más, y le llega aparte un ${pc(WED.share)}. No hace falta que esté conectada, ni le gasta la espera.`),
    ex('Si cazás en pareja 40 veces en el día, la otra persona recibe lo de 10 cazas sin tocar nada. Si hacen lo mismo los dos, cada uno suma por los dos lados.'),
  ].join('\n'))

const W = Object.values(G.duel.WEAPONS)
page('duelos', GRUPO, 'Duelos', 'espada', 'desierto', () => anim('Fight_rival', { label: 'Dos Clawd en un duelo' }),
  'Tres armas al azar, una elección cada uno y gana el golpe más fuerte.',
  () => [
    h2('como', 'Cómo es'),
    ol('Desafiás a un amigo. Tiene una hora para aceptar.', 'Les tocan las mismas tres armas, sorteadas entre siete.', 'Cada uno elige una sin ver la del otro. Hay 10 minutos: quien no elige, pega 1.', 'Gana el golpe más alto.'),
    p(`Después hay que esperar ${time(G.duel.DUEL_WAIT)} para otro. Perder no cuesta nada.`),
    h2('armas', 'Las armas'), p('Cada una se fija en algo tuyo y lo compara con un valor de referencia. Llegar a esa referencia da un golpe de 100, con hasta 25% de suerte para arriba o para abajo.'),
    table(['Arma', 'Se fija en', '#Referencia'], W.map(w => [w.label, Cap(w.about), big(w.par)])),
    p('El golpe crece rápido al principio y despacio después. Tener la décima parte de la referencia no es pegar la décima parte, sino bastante más:'),
    table(['Lo que tenés, contra la referencia', '#Daga, Escudo', '#Regla', '#Tarjeta'], [['El 1%', .01], ['El 10%', .1], ['La mitad', .5], ['Lo mismo', 1], ['El doble', 2]].map(([t, x]) => [t, ...[450, 60, 1e7].map(par => n(Math.round(100 * Math.log(1 + par * x) / Math.log(1 + par))))]), { note: 'Golpe promedio, sin contar la suerte.' }),
    tip('La Tarjeta es la más pareja: con 100.000 monedas encima ya pega más de 70. Por eso conviene no guardar todo en el banco justo antes de un duelo.'),
    h2('premio', 'El premio'), p('Sale del nivel más bajo de los dos: 7,9 de experiencia y 21,25 monedas por ese nivel al cuadrado. Por eso desafiar a alguien mucho más bajo rinde poco.'),
    table(['Nivel más bajo', '#Experiencia', '#Monedas'], [5, 10, 20, 30, 50].map(l => [l, n(Math.round(7.9 * l * l)), n(Math.round(21.25 * l * l))])), p(`Cada nivel del ${a('gremio', 'gremio')} suma 2% a lo que pagan.`),
  ].join('\n'))

const pct = x => pc(x, 1)
const prize = (kind, people, luck = .5, place = 1) => G.events.eventPrize(kind, people, 1, luck, place)
page('eventos', GRUPO, 'Eventos', 'copa', 'bosque', () => anim('Win_golem', { label: 'Clawd venciendo a un gólem' }),
  'Aparecen mientras alguien juega y los comparten todos sus amigos. Cuantos más van, más gana cada uno.',
  () => [
    h2('como', 'Cómo funcionan'),
    p(`Cuando a alguien le aparece un evento, lo ven sus amigos en el menú y tienen ${time(G.events.EVENT.ms)} para sumarse. Entran hasta ${G.events.EVENT.most}. Al terminar, cada uno cobra según su propia área.`),
    p('Lo que se gana crece con la gente: con dos personas se cobra una vez y media, con tres el doble, y así. No se reparte: es para cada uno.'),
    h2('azar', 'Los que aparecen solos'),
    table(['Evento', 'Aparece', 'Deja'], [
      [lb(E.lluvia.icon, E.lluvia.label), 'Cazando, trabajando o plantando', 'Monedas'], [lb(E.dios.icon, E.dios.label), 'Cazando o trabajando', 'Hay que escribir la frase que pide. El primer amigo que la escribe cobra el doble'], [lb(E.arbol.icon, E.arbol.label), 'Talando, 5%', 'Troncos, y uno épico más que la cantidad de gente'],
      [lb(E.megalodon.icon, E.megalodon.label), 'Pescando, 5%', 'Peces y dorados'], [lb(E.caja.icon, E.caja.label), 'Cazando, 1,2%', 'Una caja, mejor cuanta más gente: con cinco, extrema'], [lb(E.jefe.icon, E.jefe.label), 'En la aventura, 12%', 'Si lo vencen, un nivel entero y monedas'],
    ]),
    h2('llamar', 'Los que se llaman'),
    table(['Evento', 'Cada cuánto', 'Qué es'], [[lb(E.minijefe.icon, E.minijefe.label), time(WAITS.minijefe), 'Una pelea en grupo. Si ganan, 350 monedas por el área al cubo'], [lb(E.arena.icon, E.arena.label), time(WAITS.arena), 'Todos contra todos. Si son menos de cinco, la casa completa con rivales. Cobran hasta los que salen últimos, y deja galletitas']]),
    p(`También se puede provocar un evento con ${a('epicas#otras-compras', 'monedas épicas')}.`),
    h2('chance', 'La chance de vencer a un jefe'),
    table(['Personas', '#Minijefe y jefe legendario', '#Jefe grande'], [1, 2, 3, 4, 5, 6].map(x => [x, pc(G.events.bossChance(x), 0), pc(G.events.meetChance(x), 0)])),
    tip('Un minijefe solo sale bien una de cada cuatro veces. Con cuatro personas, 85%. Avisá antes de llamarlo.'),
    h2('horarios', 'Los que tienen horario'),
    p('A las 14, hora argentina: el jefe grande los lunes, miércoles y viernes, y la arena grande los martes y jueves. Hay que anotarse antes.'),
    table(['Evento', 'Premio'], [[lb(E.granArena.icon, E.granArena.label), 'Según el puesto: hasta 3.000 monedas por el área al cubo y 10 épicas. Del cuarto en adelante, 1 épica'], [lb(E.granJefe.icon, E.granJefe.label), 'Si lo vencen, 500 monedas por el área al cubo, 2 épicas y escamas de dragón']]),
    p(`Y todos los días a las 15, la ${a('loteria', 'lotería')}.`),
  ].join('\n'))

const { GUILD, GOALS, RINGS, RING_SHOP, TASKS, TASK } = G.guild
page('gremio', GRUPO, 'Gremio', 'castillo', 'noche', () => anim('Pointing', { label: 'Clawd señalando' }),
  'Un grupo fijo que junta puntos y cobra todas las semanas.',
  () => [
    p(`Fundarlo cuesta ${n(GUILD.cost)} monedas, desde el área ${GUILD.area}. Entran ${GUILD.most} personas, y no hace falta que todos sean amigos entre sí.`),
    h2('semana', 'La semana'), p('Va de lunes a domingo. Todos suman al mismo puntaje, y la meta depende de cuántos son, así que un gremio chico no está en desventaja.'),
    table(['Meta', '#Puntos por integrante', '#Con 4 personas', '#Monedas épicas', '#Anillos'], GOALS.map((g, i) => [['Primera', 'Segunda', 'Tercera'][i], g.each, g.each * 4, g.epic, RINGS[i]])),
    p('Cada meta paga además 300 monedas por el área al cubo, y 5% más por cada nivel del gremio. Se cobra cada una al llegar.'),
    h2('asaltar', 'Asaltar o reforzar'), p(`Cada ${time(WAITS.asalto)} se elige una de las dos. Ambas dan un anillo.`),
    ul('<b>Asaltar</b> suma de 8 a 20 puntos, y puede sacarle algunos a otro gremio: la mitad del golpe como máximo.', `<b>Reforzar</b> no suma puntos, pero sube el sigilo del gremio, que achica lo que les sacan. Llega hasta ${G.guild.SIGIL_TOP}%.`, 'Una meta alcanzada no se pierde nunca, aunque los asalten.'),
    ex(`Para la tercera meta son 180 puntos por persona. A 14 por asalto, unos 13 en la semana: tres por día de trabajo alcanzan.`),
    h2('tareas', 'Las tareas'), p(`Cada semana hay ${TASK.many}, distintas para cada gremio, y pagan ${TASK.rings} anillos cada una. La cantidad es por integrante:`),
    table(['Tarea', '#Por integrante'], Object.values(TASKS).map(t => [lb(t.icon, t.label), t.each])),
    h2('anillos', 'La tienda de anillos'), table(['Qué', '#Anillos', 'Qué hace'], RING_SHOP.map(x => [lb(x.icon, x.label), x.price, x.about])),
    tip('El Cepillo primero, si te faltan mascotas. Después, cajas épicas.'),
    h2('nivel', 'El nivel'), p('Sale de todos los puntos que juntó desde que existe. Cada uno suma 2% a los duelos y 5% a las monedas de las metas.'),
    table(['Nivel', '#Puntos en total'], [1, 2, 3, 5, 7, 10].map(l => [l, n(150 * l * l)])),
  ].join('\n'))

const { REEL, GIANT, DIE } = G.bets, wheel = {}
for (const w of G.bets.WHEEL) (wheel[w.name] ??= { ...w, k: 0 }).k++
const mean = G.bets.WHEEL.reduce((s, w) => s + w.wins, 0) / G.bets.WHEEL.length
page('apuestas', GRUPO, 'Apuestas', 'dado', 'volcan', () => anim('Excited', { clip: 'excitedPick' }),
  'Los juegos con monedas del juego: qué paga cada uno y cuánto se pierde a la larga.',
  () => [
    p(`Son monedas del juego: no se compran ni se venden por plata. Se puede apostar cada ${time(WAITS.apuesta)}, hasta 1.000 por el área al cuadrado.`),
    care('Como en cualquier casino, a la larga casi todos dejan a la casa adelante. Sirven para la misión de apuestas y para divertirse, no para juntar la llave.'),
    h2('juegos', 'Los juegos'),
    table(['Juego', 'Cómo es'], Object.values(G.bets.BETS).map(b => [lb(b.icon, b.label), b.about])),
    h2('dado', 'El dado, por dentro'), table(['Resultado', '#Chance'], DIE.map(([x, c]) => [x < 0 ? `Perdés ${pc(-x, 0)}` : `Ganás ${pc(x, 0)}`, pc(c, 1)])), p(`En promedio, por cada 100 monedas ${DIE.reduce((s, [x, c]) => s + x * c, 0) < 0 ? 'perdés' : 'ganás'} ${n(Math.abs(100 * DIE.reduce((s, [x, c]) => s + x * c, 0)))}.`),
    h2('rueda', 'La rueda de la suerte'), table(['Color', '#Casillas de 16', '#Qué pasa'], Object.values(wheel).map(w => [Cap(w.name), w.k, w.wins < 0 ? `Perdés ${pc(-w.wins, 0)}` : `Ganás ${pc(w.wins, 0)}`])), p(`En promedio, por cada 100 monedas ${mean < 0 ? 'perdés' : 'ganás'} ${n(Math.abs(100 * mean))}.`),
    h2('tragamonedas', 'El tragamonedas'), p('Cinco dibujos por tirada. El número es cuánto cobrás por cada moneda apostada.'), table(['Dibujo', '#Tres iguales', '#Cuatro', '#Cinco'], Object.entries(REEL).map(([k, v]) => [k, ...v.map(x => `x${n(x)}`)])),
    h2('veintiuno', 'Veintiuno'), p('Pedís cartas hasta plantarte, sin pasarte de 21. La casa tira las suyas después. Plantarse con 17 o más es lo más seguro.'),
    h2('gigante', 'El Dado gigante'), p(`Desde el área ${GIANT.area}. Hay un pozo que comparten todos los que juegan, y crece con cada tiro. El dado tiene más caras cuanto más grande es el pozo y menos cuanto más apostás, con ${GIANT.least} como mínimo. Del 1 al ${GIANT.wins}, te llevás el pozo entero. Si no, la mitad de tu apuesta se suma para quien venga después. Arranca en ${big(GIANT.base)}.`),
    h2('amigos', 'Dados con un amigo'), p('Desde su página: cada uno tira y el número más alto se lleva lo apostado. Acá no hay ventaja de la casa.'),
  ].join('\n'))

const L = G.lottery.LOTTERY
page('loteria', GRUPO, 'Lotería', 'boleto', 'mar', () => anim('Jumping', { label: 'Clawd saltando' }),
  'Un sorteo por día entre todos los que juegan. El pozo se lo lleva una sola persona.',
  () => [
    p(`Se sortea todos los días a las 15, hora argentina. El boleto sale ${L.price} monedas y se pueden comprar hasta ${L.most}. Quien gana se lleva todo el pozo y ${L.epic} monedas épicas.`),
    p(`Si juegan dos personas o más, la casa agrega ${n(L.house)}. Si jugás solo, te devuelven lo tuyo.`),
    h2('conviene', '¿Conviene?'), p('Sí, por lo que pone la casa. Con poca gente, el pozo vale más de lo que pagaron entre todos:'),
    table(['Personas con 10 boletos', '#Pozo', '#Tu chance', '#Ganancia promedio'], [2, 3, 5, 10].map(k => { const pot = G.lottery.potOf(10 * k, k); return [k, n(pot), pc(1 / k, 0), n(Math.round(pot / k - 10 * L.price))] })),
    tip('Compren siempre los diez boletos si son pocos. En promedio, todos salen ganando.'),
  ].join('\n'))

const { COMEBACK, COMEBACK_GIFTS, SMOL, BACK_SHOP, BACK_QUEST } = G.turns
page('volver', GRUPO, 'Volver después de un tiempo', 'regalo', 'rosa', () => anim('Waving', { clip: 'wave', label: 'Clawd saludando' }),
  'Si pasaste diez días sin jugar, Clawd te recibe con una semana de ventajas.',
  () => [
    h2('ventajas', 'La semana de bienvenida'), ul('Las esperas duran un tercio menos.', 'El doble de hallazgos al pelear.', 'El dragón se pelea sin llave.', 'Un regalo por día.'),
    table(['Día', 'Regalo'], COMEBACK_GIFTS.map((g, i) => [i + 1, g.label])),
    h2('monedas', 'Las moneditas'), p(`Durante esa semana, cazar da ${SMOL.cazar}, trabajar ${SMOL.trabajar} y la aventura ${SMOL.aventura}. Se gastan acá:`),
    table(['Qué', '#Moneditas', '#Cuántas veces'], BACK_SHOP.map(x => [lb(x.icon, x.label), x.price, Number.isFinite(x.most) ? x.most : 'Sin límite'])),
    h2('mision', 'La misión de bienvenida'), p(`Juntar ${BACK_QUEST.coins} moneditas, comprar ${BACK_QUEST.buys} cosas y cobrar ${BACK_QUEST.gifts} regalos. Da 2 cajas extremas, ${BACK_QUEST.prize.epic} monedas épicas y ${BACK_QUEST.prize.rings} anillos.`),
    tip('Si volviste justo antes de un dragón, comprá peleas: cada una sale 40 moneditas y no gasta llave.'),
  ].join('\n'))
