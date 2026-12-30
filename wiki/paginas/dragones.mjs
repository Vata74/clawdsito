import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { MOVES, DUNGEONS, dungeonOf, PARTY } = G.dragons
const { SOLO, HURT, RIDDLES, RULES, PET_RULES } = G.boards
const GRUPO = 'Dragones'

page('dragones', GRUPO, 'Dragones 1 al 9', 'dragon', 'volcan', () => anim('Fight_dragon3', { label: 'Clawd peleando con un dragón' }),
  'Cómo se pelean, qué golpe conviene y con qué ataque ir para no gastar la llave.',
  () => {
    const turns = (d, power) => Math.ceil(d.hp / power)
    return [
      p(`Cada área tiene un dragón. Vencerlo abre la siguiente. Se entra con una llave, que se compra en la Tienda y se gasta en cada pelea, y después hay que esperar ${time(G.game.WAITS.calabozo)}.`),
      h2('tabla', 'Todos los dragones'),
      table(['Dragón', '#Llave', '#Vida', '#Ataque', '#Nivel sugerido', '#Tu ataque', '#Tu defensa', '#Premio'], DUNGEONS.map((d, i) => [lb('dragon', `<b>${d.name}</b><br><small>área ${i + 1}</small>`), big(d.key), n(d.hp), n(d.at), d.level, n(d.attack), n(d.defense), range(d.coins)]), { note: 'Lo sugerido es para ganar con comodidad. Se puede entrar con menos: el juego no lo impide.' }),
      h2('turnos', 'Cómo es la pelea'),
      p('Vos elegís un golpe, el dragón pega, y así hasta que uno cae. En cada turno el dragón te saca su ataque menos tu defensa, con 10% de variación. A diferencia de cazar, acá tu ataque no te protege: solo sirve para terminar antes.'),
      '<p class="formula">te saca = (ataque del dragón − tu defensa) × entre 0,9 y 1,1</p>',
      p('Si tu defensa llega al ataque del dragón, no te lastima nada y la pelea está ganada desde antes de empezar.'),
      h2('golpes', 'Qué golpe conviene'),
      table(['Golpe', '#Pega', '#Precisión', '#Promedio', 'Cuándo usarlo'], [
        [MOVES.mordida.label, '120%', '100%', '120%', 'Para rematar. Nunca falla.'], [MOVES.estocada.label, '200%', '70%', '140%', 'Si te quedan pocos turnos y no podés arriesgar mucho.'], [MOVES.poder.label, '400%', '40%', '160%', 'El mejor en promedio. Para cuando aguantás cuatro turnos o más.'], [MOVES.pina.label, '4000%', '5%', '200%', 'Una de cada veinte. Solo si ya ibas a perder igual, o si no te lastima.'], [MOVES.cura.label, 'Cura 20%', '90%', '', 'Si el dragón te saca menos de 18% por turno, curarse gana tiempo.'], [MOVES.esquiva.label, '150%', '50%', '75%', 'Evita el golpe del dragón. Bueno contra los que pegan muy fuerte.'],
      ]),
      p('No todos los dragones dejan usar los seis:'),
      table(['Dragón', 'Golpes'], DUNGEONS.map(d => [d.name, d.moves.map(m => MOVES[m].label).join(', ')])),
      ex(`El ${DUNGEONS[2].name} tiene ${DUNGEONS[2].hp} de vida. Con ${DUNGEONS[2].attack} de ataque, a mordidas son ${turns(DUNGEONS[2], DUNGEONS[2].attack * 1.2)} turnos. Dos Poder que entren ya lo dejan con muy poco. Con ${DUNGEONS[2].defense} de defensa te saca unos ${DUNGEONS[2].at - DUNGEONS[2].defense} por turno.`),
      h2('antes', 'Antes de entrar'),
      ol('Vida llena. Un refuerzo A, B o C de la Tienda te deja con más vida que el máximo.', `Comé en la ${a('cocina', 'cocina')}, si ya estás en el área 5: suma de forma permanente hasta que viajes.`, `Encantá la armadura. Contra un dragón, la defensa vale más de lo que parece: se aplica en cada turno.`, `Una mascota de rango 10 o más con ${a('mascotas#habilidades', 'Luchadora')} a veces ayuda en cada golpe.`),
      h2('perder', 'Si perdés'),
      p('Perdés la llave y la espera, y quedás con 1 de vida. No bajás de nivel. Podés salir de la pelea y volver: queda guardada donde estaba.'),
      h2('raros', 'Lo que puede pasar a veces'),
      ul('3%: el dragón se levanta con una segunda fase, con 20% más de vida, y paga dos veces y media.', '1%: está dormido y se gana sin pelear.', '1%: se cura en medio de la pelea.', '1,5%: deja una manzana dorada y paga la mitad más.'),
      h2('grupo', 'Pelear en grupo'),
      p(`Los dragones 1 a 9 se pueden pelear de a dos a cuatro, desde Amigos o tocando el dragón. Cada integrante gasta su llave y su espera. Entre dos el dragón tiene la misma vida; con tres, una vez y media, y con cuatro, el doble.`),
      p(`Hay ${n(PARTY.minutes)} minutos para terminar. Todos cobran el premio entero, así que conviene siempre que alguien ande justo.`),
      tip('Entre dos el dragón no gana vida: es la forma más barata de pasar un área que te está costando.'),
    ].join('\n')
  })

const PLAN = ['debilitar', 'reforzar', 'reforzar', 'invulnerable', 'curar', ...Array(6).fill('proteger'), 'curar', ...Array(4).fill('proteger'), 'curar', ...Array(3).fill('proteger')]
{ // la receta de la página se prueba contra las reglas del juego
  let d = G.duo.newDuo()
  for (const move of PLAN) { d = G.duo.pickDuo(d, 'ataca', 'cargar'); d = G.duo.pickDuo(d, 'defiende', move) }
  d = G.duo.pickDuo(d, 'ataca', 'atacar'); d = G.duo.pickDuo(d, 'defiende', 'proteger')
  if (d.end !== 'gana') throw new Error('El plan del Dragón Extremo no gana')
}
page('dragon-extremo', GRUPO, 'Dragón 10, de a dos', 'espada', 'vacio', () => anim('Fight_dragon10', { label: 'Clawd contra el Dragón Extremo' }),
  'El Dragón Extremo se pelea con un amigo, cada uno con un papel. Acá está el orden que gana siempre.',
  () => [
    h2('entrar', 'Qué hace falta'),
    ul('Estar los dos en el área 10.', `Tener los dos la ${a('equipo', 'espada y la armadura extremas')}, o las alienígenas de la GALAXIA.`, `Una llave cada uno, de ${big(G.duo.DUO.key)} de monedas.`),
    p('El nivel, el ataque y la defensa no cuentan: acá la vida y los golpes son fijos, y gana quien se organiza.'),
    h2('papeles', 'Los dos papeles'),
    table(['Quien ataca', 'Qué hace'], Object.values(G.duo.DUO_MOVES.ataca).map(m => [m.label, Cap(m.about)])),
    table(['Quien defiende', 'Qué hace'], Object.values(G.duo.DUO_MOVES.defiende).map(m => [m.label, Cap(m.about)])),
    p(`Quien ataca tiene ${G.duo.DUO.life.ataca} de vida y quien defiende, ${G.duo.DUO.life.defiende}. El dragón saca ${G.duo.DUO.hit} por ronda a quien ataca, salvo que la otra persona se ponga adelante. La espada sube de a 5%, así que hacen falta 20 rondas para llevarla a 100% y una más para atacar.`),
    h2('orden', 'El orden que gana'),
    p('Quien ataca toca <b>Cargar</b> 20 veces seguidas y en la ronda 21, <b>Atacar</b>. Ni una carga más: pasarse de 100% rompe la espada y se pierde. Quien defiende hace esto:'),
    table(['Rondas', 'Quien defiende', 'Por qué'], [['1', 'Debilitar', 'Desde acá el dragón pega la mitad, 30'], ['2 y 3', 'Reforzar', 'Con dos refuerzos, proteger le cuesta 15 en vez de 30'], ['4', 'Invulnerable', 'Dos rondas sin daño para nadie'], ['5', 'Curar', 'Es una ronda gratis: cualquier cosa sirve'], ['6 a 11', 'Proteger', 'Baja de 100 a 10 de vida'], ['12', 'Curar', 'Sube a 70. Ese golpe lo recibe quien ataca'], ['13 a 16', 'Proteger', 'Baja a 10 otra vez'], ['17', 'Curar', 'Sube a 70'], ['18 a 20', 'Proteger', 'Llega con 25'], ['21', 'Cualquiera', 'Quien ataca pega y termina la pelea']]),
    tip('Pónganse de acuerdo en quién lleva la cuenta. El error más común no es la defensa: es cargar 19 o 21 veces.'),
    h2('premio', 'El premio'),
    p(`Entre ${range(G.duo.DUO.coins)} de monedas para cada uno, y el área 11, donde ya se puede ${a('viajes', 'viajar en el tiempo')}.`),
  ].join('\n'))

const LATE = [10, 11, 12, 13, 14].map(i => [i, dungeonOf(i), SOLO[i]])
const hurt = x => pc(x, 1)
/** El camino con menos daño en el tablero de las preguntas, probando todos. */
function shortest(room) {
  const open = [{ room, away: 5, cost: 0, steps: [] }], seen = new Set()
  while (open.length) {
    open.sort((x, y) => x.cost - y.cost || x.steps.length - y.steps.length)
    const at = open.shift()
    if (at.away <= 0) return at
    const key = `${at.room}/${at.away}`
    if (seen.has(key) || at.room > 200) continue
    seen.add(key)
    for (const kind of [0, 1, 2]) { const [r, d] = G.boards.roomAfter(at.room, at.away, kind); open.push({ room: r, away: Math.max(0, d), cost: at.cost + HURT.room * Math.max(0, d), steps: [...at.steps, kind] }) }
  }
}
page('tableros', GRUPO, 'Dragones 11 al 15', 'mapa', 'vacio', () => anim('Fight_dragon13', { label: 'Clawd contra un dragón' }),
  'Cinco dragones que no se pelean a golpes: cada uno es un tablero con sus reglas.',
  () => [
    p('Se juegan solo y sin poder curarse. Hay 20 minutos por pelea. Todos tienen un botón para <b>practicar</b>, que no gasta la llave ni la espera, así que conviene perder ahí todas las veces que haga falta.'),
    table(['Dragón', 'Tablero', '#Llave', '#Nivel', '#Ataque', '#Defensa', '#Premio'], LATE.map(([i, d, kind]) => [lb('dragon', `<b>${d.name}</b><br><small>área ${i + 1}</small>`), a(`tableros#${kind}`, { fuego: 'Lluvia de fuego', orbes: 'Orbes', preguntas: 'Preguntas', colores: 'Colores', mascotas: 'Mascotas' }[kind]), big(d.key), d.level, n(d.attack), n(d.defense), range(d.coins)])),
    p('Acá el daño es una parte de tu vida entera, así que tener más nivel no alcanza para pasar mal jugando. Tu ataque decide cuántas veces hay que llegar hasta el dragón.'),
    h2('fuego', 'Área 11: la lluvia de fuego'), p(...RULES.fuego),
    ul(`Pisar fuego saca ${hurt(HURT.fire)} de la vida. Quedarse quieto, ${hurt(HURT.wait)}.`, 'El fuego baja una fila después de tu paso. Por eso no mires la casilla a la que vas, sino <b>la de arriba de esa</b>: lo que haya ahí es lo que te va a caer.', `El dragón está arriba a la derecha y tiene ${n(G.boards.ARENA.dragon)} de vida. Cada golpe saca tu ataque: con ${n(Math.ceil(G.boards.ARENA.dragon / 2))} hay que llegar dos veces, y con ${n(G.boards.ARENA.dragon)}, una sola.`),
    h2('orbes', 'Área 12: los orbes'), p(...RULES.orbes),
    ul(`Los pinches sacan ${hurt(HURT.spike)} de la vida: dos veces y se terminó. Cada orbe que levantás saca ${hurt(HURT.orb)}.`, `Además, cada turno te cuesta ${hurt(HURT.turn)}, o el doble si vas con la mitad de la defensa sugerida. Diez orbes son por lo menos ${pc(10 * (HURT.turn + HURT.orb), 0)} de la vida: no hay margen para pasear.`, 'Lo que ves en la casilla de al lado es lo que vas a pisar. Lo que esté a dos pasos habrá girado una vez: si querés un orbe ahí, tiene que tener pinches ahora.', 'La casilla donde estás parado no gira. Al dejarla, sí.', 'Los corazones curan casi nada y sacan cinco orbes: pisalos solo si la otra opción son los pinches.', 'Con los diez orbes, buscá una espada y pegá. Es un solo golpe.'),
    h2('preguntas', 'Área 13: las preguntas'), p('Hay que llegar a la sala del dragón: que la distancia baje a cero. No siempre conviene contestar bien.'),
    table(['Respuesta', 'Dónde estás', 'Qué pasa'], [['Bien', 'Sala impar', 'Avanzás dos salas y el dragón se aleja 2'], ['Bien', 'Sala par', 'Vas a la mitad y se acerca 1'], ['Casi', 'Hasta la sala 8', 'Avanzás siete salas y se aleja 4'], ['Casi', 'Desde la sala 9', 'Volvés una sala y se acerca 1'], ['Mal', 'Está a más de 7', 'Volvés una sala y se acerca 2'], ['Mal', 'Está a menos de 4', 'Avanzás cuatro salas y se aleja 4'], ['Mal', 'Está entre 4 y 7', 'No cambia nada']]),
    p(`Empezás en la sala 1, 2 o 3, con el dragón a 5 de distancia, y cada turno te lastima según lo lejos que esté. Este es el camino que menos daño recibe desde cada una:`),
    table(['Empezás en', 'Contestá en este orden', '#Daño en total'], [1, 2, 3].map(room => { const way = shortest(room); return [`Sala ${room}`, way.steps.map(k => ['Bien', 'Casi', 'Mal'][k]).join(', '), hurt(way.cost)] })),
    h3('Las respuestas'),
    table(['Pregunta', 'Bien', 'Casi', 'Mal'], RIDDLES),
    h2('colores', 'Área 14: los colores'), p(RULES.colores[0], 'Todas las casillas cambian de color después de cada turno, siempre en el mismo orden: verde, violeta, marrón, rojo, azul, naranja, amarillo, y otra vez verde.'),
    table(['Color que pisás', 'Qué hace'], [['Verde', 'Cura el veneno. Es el mejor'], ['Amarillo', `Envenena poco: ${hurt(HURT.yellow)} de la vida por turno, tres turnos`], ['Naranja', `Envenena: ${hurt(HURT.orange)} por turno, tres turnos`], ['Rojo', `Quema: ${hurt(HURT.red)} de una vez`], ['Azul', 'Baja dos filas'], ['Marrón', 'Te manda a cualquier casilla de abajo'], ['Violeta', 'Te empuja hasta la última fila']]),
    ul('En la casilla de al lado vale el color que ves. En la que sigue, el color ya habrá cambiado una vez: para encontrar verde a dos pasos, buscá amarillo ahora.', 'Quedarte quieto también cuenta como pisar: te toca el color de tu casilla. Quedarse en verde es gratis si llegás con la defensa sugerida.', 'Si tenés que elegir entre rojo y violeta, elegí rojo: subir de nuevo todo el tablero sale más caro.', 'Con poca defensa, el dragón te saca un poco en cada turno.'),
    h2('mascotas', 'Área 15: las mascotas'), p(...RULES.mascotas),
    p('El gato, el perro y el dragoncito se mueven solos después de cada paso tuyo. Cómo se mueven depende de la fuerza que te queda, que empieza en 200:'),
    table(['Tu fuerza', 'Qué hacen'], PET_RULES.map((r, i) => [['Más de 130', '101 a 130', '61 a 100', '60 o menos'][i], r])),
    ul('Quedarte quieto cuesta 25 de fuerza además del paso. Casi nunca conviene.', 'La primera etapa es la más fácil de manejar: el gato va solo hacia el dragón y el dragoncito hace lo contrario que vos. Intentá cerrarlo ahí.', 'Las mascotas no se pisan: usá los bordes y al dragón para frenarlas donde te sirven.', 'Cambiar de lugar con una es la forma más rápida de cruzar el tablero.'),
    h2('saltear', 'Saltearse uno'), p(`La reliquia ${a('reliquias', 'Llave maestra')} deja pasar uno de los dragones 11 a 14 en cada viaje, si ya lo venciste antes.`),
    p(`Vencer al Dragón del Tiempo da 3 de ${a('onda', 'onda')} y una esencia del tiempo, que hace falta para la ${a('cima', 'cima')}.`),
  ].join('\n'))

page('cima', GRUPO, 'La cima', 'cima', 'noche', () => anim('Fight_dragon15', { label: 'Clawd en la cima' }),
  'El Dragón Épico, el jefe final. Son seis fases, y casi todo es saber si el número de turno es primo.',
  () => [
    h2('entrar', 'Qué hace falta'),
    ul('Haber vencido al Dragón del Tiempo, el del área 15.', `${G.summit.SUMMIT.essence} esencias del tiempo. El Dragón del Tiempo deja una cada vez.`, `${G.summit.SUMMIT.pets} ${a('mascotas', 'mascotas')} y un ${a('caballo', 'caballo')} de rango ${G.summit.SUMMIT.tier} o más.`, `Más de ${G.summit.SUMMIT.cool} de ${a('onda', 'onda')}. Con 100 justos, el último golpe no puede salir.`),
    p(`Hay ${time(G.summit.SUMMIT.ms)} para terminar. Vos y el dragón no cuentan vida como siempre: él tiene 100 y vos, en las primeras cuatro fases, perdés con un solo error.`),
    h2('primos', 'Los números primos'),
    p('Casi todas las reglas preguntan si el número de turno es primo, o sea, si solo se divide por 1 y por sí mismo. Hasta el 100 son estos:'),
    `<p class="primos">${Array.from({ length: 100 }, (_, i) => i + 1).filter(G.summit.isPrime).map(x => `<span>${x}</span>`).join('')}</p>`,
    p('El 1 no es primo. El 2 sí, y es el único par.'),
    h2('fases', 'Las seis fases'),
    table(['Fase', '#Vida del dragón', '#Cada golpe saca', 'Qué hacer'], G.summit.PHASES.map((f, i) => [f.name, `${i ? G.summit.PHASES[i - 1].floor : 100} a ${f.floor}`, f.hit, f.rule])),
    h3('En limpio'),
    ul('<b>A pie:</b> es al revés que todas las demás. En primo se golpea.', '<b>Montado:</b> en turno par, golpeá si viene por la izquierda. En impar, si viene por la derecha. Primo, esquivá.', '<b>Bolas de fuego:</b> contá las bolas. Para esquivar, esa misma cantidad de mascotas afuera; para devolver, una menos.', `<b>Herido:</b> acá equivocarse solo hace perder el turno, pero cada turno te saca ${pc(G.summit.SUMMIT.bleed)} de la vida. Tomá pociones a tiempo.`),
    h2('ultimo', 'El último golpe'),
    p('Queda un solo golpe, y que salga depende de tu onda. Si falla, se pierde todo.'),
    table(['Onda', '#Chance'], [110, 125, 150, 200, 300, 500, 1000].map(x => [n(x), pc(G.summit.lastChance(x), 0)])),
    tip('No vayas con menos de 200 de onda: es tirar tres esencias con una chance de 75% o menos. La mejor fuente es el ultraentrenamiento.'),
    h2('premio', 'El premio'),
    p('50 monedas épicas la primera vez y 10 las siguientes, 5 de onda, y un salto, que sirve para el vacío. Ganar dos veces abre la <b>ETERNIDAD</b>.'),
  ].join('\n'))

const deep = [0, 1, 2, 3, 4], VOID = G.extras.VOID
page('vacio', GRUPO, 'El vacío', 'vacio', 'vacio', () => anim('Fight_dragon21', { label: 'Clawd en el vacío' }),
  'Cinco áreas después de la 15. Se abren entre todos, duran unos días y cada una tiene sus contras.',
  () => [
    h2('abrir', 'Cómo se abre'),
    p('Cada vacío tiene un pozo donde todos los que juegan pueden aportar. Cuando se completa, se abre para todos por unos días, y después se cierra. Desde la segunda vez pide solo el 60%.'),
    table(['Vacío', 'Dura', 'Hay que juntar entre todos'], G.abyss.DEEP.map((d, i) => [`Vacío ${i + 1}`, `${d.days} días`, `<span class="cosas">${Object.entries(d.needs).map(([k, x]) => lb(G.abyss.GIFTS[k].icon, `${n(x)} de ${G.abyss.GIFTS[k].label.toLowerCase()}`)).join('')}</span>`])),
    p(`Para aportar hay que haber vencido al Dragón del Tiempo. Una caja del vacío cuenta como ${G.abyss.VOID_WORTH} extremas. Con dos esencias también se puede saltar solo, si la entrada está cerrada.`),
    h2('adentro', 'Qué hay adentro'),
    table(['Vacío', '#Fuerza de los monstruos', 'Contras'], VOID.map((z, i) => [`Vacío ${i + 1}`, range(z.power), `<ul>${G.abyss.DEEP[i].contras.map(c => `<li>${c}</li>`).join('')}</ul>`])),
    p(`Las monedas y la experiencia se cuentan como si fueran las áreas 16 a 20. Pelear ahí deja además ${lb('energia', 'energía oscura')}, que paga el equipo del vacío, y a veces monedas épicas.`),
    figures(VOID.map((z, i) => [anim(`Hunt_${z.hunt[0].id}`, { label: z.hunt[0].name }).replace('class="anim"', 'class="anim calma" tabindex="0"'), Cap(z.hunt[0].name), `Vacío ${i + 1}`])),
    h2('dragones', 'Los dragones del vacío'),
    table(['Dragón', '#Vida', '#Ataque', '#Nivel', '#Tu ataque', '#Tu defensa', '#Monedas épicas', '#Energía'], deep.map(i => { const d = dungeonOf(21 + i); return [lb('dragon', `<b>${d.name}</b><br><small>vacío ${i + 1}</small>`), n(d.hp), n(d.at), d.level, n(d.attack), n(d.defense), 5 * (i + 1), 20 * (i + 1)] })),
    p('Se pelean a golpes, como los primeros nueve. Cada uno deja además una esencia y un salto.'),
    h2('vale', 'Por qué vale la pena'),
    p('Cada dragón del vacío que venciste mejora para siempre los viajes en el tiempo: cada tantos viajes, sumás uno de regalo.'),
    table(['Dragones del vacío vencidos', '#Un viaje de regalo cada'], [1, 2, 3, 4, 5].map(k => [k, G.abyss.bonusEvery(k) === 1 ? 'Todos los viajes' : `${G.abyss.bonusEvery(k)} viajes`])),
    care('Antes de entrar al vacío 4, gastá los materiales que tengas: no hay gravedad, y a veces se pierde una parte de algo. Y en el 5 no se puede viajar en el tiempo.'),
  ].join('\n'))

page('revancha', GRUPO, 'La revancha', 'mecha', 'volcan', () => anim('Hunt_androide', { label: 'Clawd venciendo a un androide' }),
  'Clawd construye un mecha y vuelve a la cima. Seis fases distintas y solo tres errores.',
  () => [
    h2('mecha', 'El mecha'),
    p(`Se construye una sola vez, después de haber vencido a los cinco dragones del ${a('vacio', 'vacío')}. Lleva ${lb('energia', `${n(G.rematch.MECHA.energy)} de energía oscura`)} y:`), items(G.rematch.MECHA.items),
    p(`En la pelea hay ${time(G.rematch.DUEL.ms)}, el enemigo tiene 100 de vida y el mecha, ${G.rematch.DUEL.armor} de blindaje. Cada error gasta uno. Se puede practicar gratis.`),
    h2('fases', 'Las seis fases'),
    table(['Fase', '#Hasta', 'Qué hacer'], G.rematch.STAGES.map(s => [s.name, s.floor, s.rule])),
    h2('consejos', 'Cómo pasar cada una'),
    ul('<b>En el aire:</b> comparar las dos alturas y moverse hacia él. Usar el sable solo cuando son iguales.', '<b>Los láseres:</b> son ocho esquivas. Quedarse cerca del centro da más salidas.', '<b>El escudo:</b> primero mirar si el turno es primo, y recién después el color.', '<b>La secuencia:</b> no hay apuro. Se puede anotar antes de tocar «Ya la tengo».', '<b>El cañón:</b> cada carga suma de 2 a 4 y explota al pasar de 10. Con 6 o menos se puede cargar tranquilo; con 7 o más, disparar.', '<b>Sable contra sable:</b> 60% por intento, así que el blindaje que te quede es lo que decide.'),
    table(['Blindaje al llegar', '#Chance de ganar'], [3, 2, 1].map(x => [x, pc(G.rematch.winChance(x), 1)])),
    h2('premio', 'El premio'), p(`${G.rematch.REMATCH_PAY.first} monedas épicas la primera vez y ${G.rematch.REMATCH_PAY.epic} las siguientes, 5 de onda y la insignia Piloto.`),
  ].join('\n'))

const E = G.eternity
page('eternidad', GRUPO, 'La ETERNIDAD', 'llama', 'volcan', () => anim('Fight_dragon15', { label: 'Clawd contra un dragón eterno' }),
  'Cien dragones cada vez más fuertes y un equipo aparte, que se forja con llamas.',
  () => [
    p(`Se abre después de ganar ${E.ETERNAL_WINS} veces en la ${a('cima', 'cima')}. No usa tu equipo ni tu nivel: tiene su propia espada y su propia armadura, que empiezan en el primer escalón.`),
    h2('llamas', 'Las llamas'),
    ul('Cazar deja una llama 20% de las veces y la aventura, tres siempre.', 'Con la ETERNIDAD abierta, el doble.', 'Vencer a un dragón eterno deja cuatro, y una más por cada cuatro que ya venciste.'),
    h2('abrir', 'Abrirla'), p(`Cuesta 10 llamas, y dos más por cada dragón vencido. Queda abierta ${time(E.ETERNAL.open)}, y en ese tiempo se puede pelear cada ${time(G.game.WAITS.eterno)}.`),
    h2('dragones', 'Los dragones'),
    table(['Dragón', '#Vida', '#Golpe', '#Abrir cuesta'], [0, 9, 24, 49, 74, 99].map(i => [`Número ${i + 1}`, n(E.beast(i).hp), n(E.beast(i).hit), `${10 + 2 * i} llamas`])),
    table(['Golpe', '#Pega', '#Precisión', '#Promedio'], Object.values(E.BLOWS).map(b => [b.label, pc(b.times), pc(b.chance), pc(b.times * b.chance)])),
    p('Clavar y Aplastar rinden más que Morder. Potencia promedia menos que Aplastar: solo sirve si te queda un turno y con menos no alcanza.'),
    h2('forja', 'La forja'),
    p(`Cada pieza tiene ${E.ETERNAL.tiers} rangos de ${E.ETERNAL.levels} niveles. Cada intento cuesta en llamas el rango donde está. Subir es seguro en el primer nivel y se pone más difícil hacia el último; ahí también puede bajar uno.`),
    table(['Nivel dentro del rango', '#Sube', '#Baja'], [1, 5, 10, 15, 20].map(l => [l, pc(E.forgeOdds(l - 1).up), pc(E.forgeOdds(l - 1).down)])),
    p('Cada escalón de la espada suma 6 al golpe y cada uno de la armadura, 14 de vida.'),
    h2('premio', 'Qué deja'), ul('Por cada rango completo en las dos piezas, 2% más de monedas y experiencia en todo el juego.', '25 monedas épicas cada diez dragones.'),
    tip('Subí las dos piezas parejas: el premio cuenta el rango de la que va más atrás.'),
  ].join('\n'))
