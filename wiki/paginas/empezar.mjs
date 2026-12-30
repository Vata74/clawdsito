import { a, anim, big, care, cmd, coins, Cap, ex, figures, h2, h3, ic, lb, n, ol, p, page, PAGES, pc, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { WAITS } = G.game
const GRUPO = 'Para empezar'

page('index', GRUPO, 'Wiki de Clawdsito', 'clawd', 'bosque', () => anim('Hunt_lobo', { label: 'Clawd cazando un lobo' }),
  'Todo lo que hace Clawd, con los números exactos del juego y para qué sirve cada cosa.',
  () => [
    `<div class="puertas">${[
      ['primeros-pasos', 'pelea', 'Recién empiezo', 'Instalarlo y qué hacer en la primera hora.'],
      ['guia', 'mapa', '¿Qué hago en mi área?', 'Monstruos, equipo y dragón de cada una.'],
      ['encantar', 'estrella', '¿Cuál es el mejor encantamiento?', 'La escalera completa y la chance de cada uno.'],
      ['taller', 'taller', '¿Conviene cambiar o separar?', 'Las cuentas hechas para cada material.'],
      ['dragones', 'dragon', '¿Cómo le gano al dragón?', 'Qué golpe usar y con qué ataque ir.'],
      ['calendario', 'calendario', '¿Qué fiesta viene?', 'Fechas de todo el año y qué deja cada una.'],
    ].map(([to, icon, t, d]) => `<a href="${to}.html">${ic(icon, 32)}<span><b>${t}</b>${d}</span></a>`).join('')}</div>`,
    h2('en-dos-minutos', 'El juego en dos minutos'),
    p(`Clawd vive arriba del chat de Claude Code. Mientras trabajás, lo mandás a hacer algo, vuelve con lo que consiguió y tiene que esperar un rato para repetirlo. ${a('esperas', 'Cada acción tiene su propia espera')}, así que jugar bien es ir tocando lo que ya está listo.`),
    ol(
      `<b>Pelear</b> da monedas y experiencia, y ${a('trabajos', 'trabajar')} da materiales.`,
      `Con los materiales se fabrica una espada y una armadura en el ${a('equipo', 'Taller')}. Con mejor equipo, los monstruos lastiman menos.`,
      `Con las monedas se compra la llave del ${a('dragones', 'dragón')}. Vencerlo abre el área siguiente, donde todo paga más.`,
      `Al llegar al área ${G.game.TRAVEL_AREA} se puede ${a('viajes', 'viajar en el tiempo')}: se empieza de nuevo, con mejoras que quedan para siempre.`,
    ),
    p('Son 15 áreas. Después vienen la cima, el vacío, la revancha, la eternidad y la GALAXIA, que son para quien ya tiene varios viajes encima.'),
    h2('todas', 'Todas las páginas'),
    [...new Set(PAGES.map(x => x.group))].map(g => h3(g) + `<ul class="mapa">${PAGES.filter(x => x.group === g && x.slug !== 'index').map(x => `<li><a href="${x.slug}.html">${ic(x.icon, 24)}<span><b>${x.title}</b> ${x.lead}</span></a></li>`).join('')}</ul>`).join(''),
  ].join('\n'))

page('primeros-pasos', GRUPO, 'Primeros pasos', 'pelea', 'bosque', () => anim('Chopping', { label: 'Clawd talando' }),
  'De instalarlo a vencer al primer dragón, en orden.',
  () => [
    h2('instalar', 'Instalarlo'),
    p('En Claude Code, escribí esto en el chat:'),
    '<pre><code>/plugin install clawdsito --marketplace Vata74/clawdsito</code></pre>',
    p('Si tu versión no lo acepta, son dos pasos: <code>/plugin marketplace add Vata74/clawdsito</code> y después <code>/plugin install clawdsito@clawdsito</code>.'),
    p('Clawd aparece arriba del cuadro donde escribís. El botón <b>Menú</b>, a su derecha, abre todo lo demás.'),
    h3('Que se actualice solo'),
    p('Una única vez: <code>/plugin</code>, Marketplaces, clawdsito, Enable auto-update. Si te quedás con una versión vieja, el menú te avisa y trae un botón para actualizar.'),
    h2('cuenta', '¿Hace falta una cuenta?'),
    p(`Para jugar solo, no: la partida queda guardada en esa computadora. Con cuenta tenés la misma partida en todas tus computadoras y podés jugar con ${a('amigos', 'amigos')}.`),
    p('Se crea en Menú, Amigos, <b>Entrar con Google</b>: se abre la página de Google, pegás el código que ya quedó copiado y elegís tu apodo. El juego no recibe tu nombre ni tu email.'),
    h2('primera-hora', 'La primera hora'),
    p('Empezás en el nivel 1, con 250 monedas y sin equipo. Este orden evita quedarse trabado:'),
    ol(
      `<b>Comprá pociones.</b> Salen ${G.game.POTION} monedas y llenan toda la vida. Tené siempre tres o cuatro.`,
      `<b>Comprá la espada y la armadura básicas</b> en el Taller. No son buenas, pero cada punto de defensa y de ataque es un punto menos de daño en cada pelea.`,
      `<b>Cazá</b> cada vez que se pueda (${time(WAITS.cazar)}) y curate antes de quedarte con poca vida.`,
      `<b>Talá y pescá</b> cada ${time(WAITS.trabajo)}. La primera meta es la Espada de madera: 15 troncos y uno épico.`,
      `<b>Cobrá el premio del día</b> y pedí una ${a('misiones', 'misión')}. Las dos cosas pagan mucho más que cazar.`,
      `<b>Dejá la aventura para después.</b> Paga nueve veces más que cazar, pero pega mucho más fuerte: esperá a tener algo de equipo.`,
    ),
    care(`Si Clawd cae peleando, pierde un nivel y la experiencia que llevaba, y no trae nada de esa pelea. No pierde monedas ni objetos. Con poca vida, una poción de ${G.game.POTION} monedas sale siempre más barata que caer.`),
    h2('primer-dragon', 'El primer dragón'),
    p(`Se abre con una llave de ${n(G.world.DUNGEONS[0].key)} monedas. Conviene ir con nivel ${G.world.DUNGEONS[0].level}, ${G.world.DUNGEONS[0].attack} de ataque y ${G.world.DUNGEONS[0].defense} de defensa, con la vida llena. Al ganar se abre el área 2 y te llevás entre 10.000 y 45.000 monedas.`),
    tip(`Guardá las monedas de ese dragón para la llave del segundo (${n(G.world.DUNGEONS[1].key)}) y para encantar. La ${a('guia', 'guía por área')} dice qué fabricar en cada paso.`),
    h2('rutina', 'Una rutina que rinde'),
    p('El juego está pensado para una jornada de nueve horas, sin estar pendiente. Esto alcanza para avanzar bien:'),
    table(['Cuándo', 'Qué hacer'], [
      ['Al llegar', 'Premio del día, mano de cartas, boletos de la lotería, mandar a pasear a las mascotas'],
      ['Cada vez que mirás', 'Cazar, trabajar y plantar'],
      ['Cada 15 minutos', 'Entrenar, que además es como aparecen las mascotas'],
      ['Cada hora', 'Aventura, con la vida llena'],
      ['Cada 3 horas', 'Comprar una caja, pedir otra misión, asaltar con el gremio'],
      ['Dos veces por día', 'Dragón, minijefe, criar el caballo, misión épica y torneo de mascotas'],
      ['Una vez por semana', 'Premio de la semana y premios del gremio'],
    ]),
  ].join('\n'))

const waitRows = [
  ['cazar', 'Cazar', 'Desde el principio'], ['trabajo', 'Trabajar', 'Un solo reloj para talar, pescar, recoger y minar'], ['cultivar', 'Cultivar', 'Área 4'], ['entrenar', 'Entrenar', 'Área 2. El ultraentrenamiento usa la misma espera'], ['aventura', 'Aventura', 'Desde el principio'],
  ['caja', 'Comprar una caja', 'Según el nivel'], ['mision', 'Pedir otra misión', 'Desde que cobrás la anterior. Dejarla cuesta 1 hora'], ['asalto', 'Asaltar o reforzar', 'Con gremio'], ['carrera', 'Carrera de caballos', 'Con caballo'], ['galleta', 'Galleta del tiempo', 'Se compra con épicas'],
  ['calabozo', 'Dragón del área', 'Con la llave'], ['criar', 'Criar el caballo', 'Con el caballo de un amigo'], ['minijefe', 'Llamar a un minijefe', 'Con cuenta'], ['epica', 'Misión épica', 'Área 5, con caballo'], ['torneo', 'Torneo de mascotas', 'Con una mascota'],
  ['arena', 'Arena', 'Con cuenta'], ['diario', 'Premio del día', 'Desde el principio'], ['mano', 'Mano de cartas', 'Desde el principio'], ['semanal', 'Premio de la semana', 'Desde el principio'], ['trueque', 'Mercader de paso', 'Aparece solo'],
  ['eterno', 'Dragón eterno', 'Con la ETERNIDAD abierta'], ['modulo', 'Armar un módulo', 'En la GALAXIA'], ['galaxia', 'Calabozo de la GALAXIA', 'Con la nave'], ['apuesta', 'Apostar', 'Desde el principio'],
]
page('esperas', GRUPO, 'Esperas', 'reloj', 'noche', () => anim('Waving', { clip: 'wave' }),
  'Cuánto tarda en volver cada acción, y todo lo que las acorta.',
  () => [
    h2('todas', 'Todas las esperas'),
    table(['Acción', 'Espera', 'Desde cuándo'], waitRows.map(([id, name, from]) => [name, time(WAITS[id]), from]), { note: 'El premio del día tarda 23 horas y 50 minutos, no 24, para que no se te vaya corriendo cada día un poco más tarde.' }),
    p(`En el juego, ${cmd('esperas')} muestra qué está listo y cuánto falta para el resto.`),
    h2('acortar', 'Cómo acortarlas'),
    table(['Qué', 'Cuánto', 'Dónde'], [
      ['Galleta del tiempo', 'Adelanta 15 minutos todas (25 con el artefacto Engranaje)', a('epicas#tienda', '2 épicas')],
      ['Cafetera eterna', 'Trabajar espera 20% menos', a('artefactos', 'Artefacto')],
      ['Brújula vieja', 'La aventura espera 20% menos', a('artefactos', 'Artefacto')],
      ['Reloj de bolsillo', 'De 1% a 5% menos en todas, según los viajes', a('reliquias', 'Reliquia')],
      ['Caja de bombones', 'Cazar espera 2% menos', a('reliquias', 'Reliquia')],
      ['Volver después de 10 días', 'Un tercio menos durante una semana', a('volver', 'Bienvenida')],
      ['Fiestas', 'Aniversario, Pascua, enamorados, verano y brujas acortan algunas', a('calendario', 'Calendario')],
    ]),
    tip('Las esperas no se acumulan: si cazar está listo hace una hora, seguís teniendo una sola caza. Por eso rinde más tocar seguido lo corto que dejar todo para el final del día.'),
  ].join('\n'))

const CMDS = [
  ['Pelear y curarse', [['cazar', 'Sale a cazar'], ['aventura', 'Pelea con algo grande'], ['curar', 'Toma una poción'], ['calabozo', 'El dragón del área'], ['duelo APODO', 'Desafía a un amigo'], ['minijefe', 'Llama a tus amigos contra un minijefe'], ['arena', 'Abre una arena'], ['evento', 'Se suma al evento de un amigo'], ['retos', 'Misión épica, ultraentrenamiento, cima y vacío']]],
  ['Juntar', [['talar', 'Trae madera'], ['pescar', 'Trae peces'], ['recoger', 'Junta fruta, desde el área 3'], ['minar', 'Monedas y rubíes, desde el área 5'], ['cultivar', 'Planta una semilla, desde el área 4'], ['entrenar', 'Una pregunta por experiencia']]],
  ['Premios', [['diario', 'El premio del día'], ['semanal', 'El de la semana'], ['mision', 'Pide una misión, muestra cómo va o la cobra'], ['mano', 'La mano de cartas del día'], ['loteria 3', 'Compra boletos'], ['codigo CLAWD', 'Cobra un código de regalo']]],
  ['Menú', [['menu', 'Abre el panel'], ['mochila', 'Lo que tenés'], ['taller', 'Fabricar, encantar y cambiar'], ['tienda', 'Comprar'], ['historial', 'Lo último que pasó'], ['perfil', 'Nivel, vida, ataque y equipo'], ['areas', 'Lo que abre cada área'], ['esperas', 'Qué está listo'], ['personalizar', 'Color, sombrero, fondo e insignias'], ['wiki', 'Abre esta wiki']]],
  ['Compañeros y oficios', [['caballo', 'Entrenar, criar y correr'], ['mascotas', 'Pasear, fusionar y competir'], ['oficios', 'Cómo van los cinco'], ['logros', 'Lo que hay para cobrar'], ['coleccion', 'Cartas, baraja y artefactos']]],
  ['Más adelante', [['banco', 'Guardar y sacar monedas'], ['alquimia', 'Preparar pociones'], ['vacio', 'Las cinco áreas después de la 15'], ['eternidad', 'Los dragones eternos'], ['galaxia', 'El mapa de planetas'], ['estilo', 'La tienda de la onda']]],
  ['Con amigos', [['cuenta', 'Entra con Google'], ['amigos APODO', 'Agrega a un amigo'], ['grupo APODO', 'Lo invita a pelear con el dragón'], ['regalar APODO 500', 'Le manda monedas'], ['gremio', 'Tu gremio'], ['apuestas', 'Los juegos con monedas'], ['mejoras', 'Las que paga uno y aprovechan todos']]],
  ['Fiestas y otras', [['fiesta', 'La fiesta del momento y los deseos'], ['navidad', 'Regalos, árbol y calendario'], ['santevil', 'Le pega al jefe de Navidad'], ['pelota', 'Le tira una pelota a Clawd'], ['nombre Bruno', 'Le cambia el nombre'], ['clawdsito help', 'Todos los comandos']]],
]
page('comandos', GRUPO, 'Comandos', 'mision', 'noche', () => anim('Laptop', { clip: 'laptop' }),
  'Todo se puede hacer desde el Menú. Los comandos son el atajo para quien prefiere escribir.',
  () => [
    p('Se escriben en el chat de Claude Code, como cualquier otro comando. No gastan nada de tu uso de Claude: los contesta el juego.'),
    ...CMDS.map(([name, list], i) => h2(`c${i}`, name) + table(['Comando', 'Qué hace'], list.map(([c, d]) => [cmd(c), d]))),
  ].join('\n'))

page('preguntas', GRUPO, 'Preguntas frecuentes', 'historial', 'rosa', () => anim('Thinking', { clip: 'thinking' }),
  'Las dudas que aparecen siempre, contestadas en corto.',
  () => [
    ...[
      ['mejor-encanto', '¿Cuál es el encantamiento más alto?', `Sin haber viajado en el tiempo, <b>Ultraextremo</b> (+100%). Con viajes se abren cinco más, y el máximo es <b>Eterno</b> (+305%). Híper es el sexto de quince. Está todo en ${a('encantar', 'Encantamientos')}.`],
      ['encanto-peor', 'Encanté y me salió uno peor. ¿Es un error?', `No. Encantar siempre reemplaza al que tenías, aunque sea mejor. Si ya tenés uno bueno, no toques esa pieza hasta que la cambies.`],
      ['pierdo', '¿Qué pierdo si Clawd cae?', `Un nivel y la experiencia que llevaba hacia el siguiente. Las monedas, los objetos y el equipo quedan. Con un caballo de rango ${G.horse.HORSE.saves} o más te salvás de perder el nivel. Con un dragón no se pierde nivel: quedás con 1 de vida y gastás la llave.`],
      ['llave', '¿La llave se gasta?', `Sí, en cada pelea con el dragón, se gane o se pierda. En la ${a('volver', 'semana de bienvenida')} no hace falta.`],
      ['solo', '¿Se puede jugar solo?', `Casi todo. Lo que pide otra persona es el ${a('dragon-extremo', 'dragón del área 10')}, criar el caballo, los duelos, casarse y los eventos.`],
      ['dos-computadoras', '¿Puedo seguir en otra computadora?', 'Sí, entrando con la misma cuenta de Google. La partida la guarda el servidor.'],
      ['trampa', '¿Se puede hacer trampa cambiando la hora o los archivos?', 'Con cuenta, no: cada jugada la decide el servidor con su propio reloj.'],
      ['ven', '¿Quién me ve?', 'Solo los amigos que agregaste y te aceptaron. Ellos no ven a tus otros amigos, salvo en un grupo de dragón, en los eventos o en un gremio compartido.'],
      ['uso', '¿Jugar gasta mi uso de Claude?', 'No. Clawd reacciona a lo que hace Claude, pero sus jugadas las resuelve el juego.'],
      ['terminal', 'No veo dibujos, solo bloques o texto', 'En la terminal algunos programas no muestran imágenes y Clawd se dibuja con bloques. En la aplicación de escritorio se ve completo.'],
      ['cosas-epicas', '¿Qué hago con las monedas épicas?', `Al principio, guardarlas. Lo que más rinde está en ${a('epicas#en-que', 'En qué gastarlas')}.`],
      ['bug', 'Encontré algo que no anda', '<a href="https://github.com/Vata74/clawdsito/issues">Contalo en GitHub</a>, con lo que hiciste y lo que esperabas ver.'],
    ].map(([id, q, r]) => h2(id, q) + p(r)),
  ].join('\n'))
