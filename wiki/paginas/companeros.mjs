import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { HORSES, HORSE, BREED, horseBoost, trainCost, levelCap, RACE_PRIZE, epicChance } = G.horse
const { PET, PETS, SKILLS, MARKS, fuseChance, isSpecial } = G.pets
const { CAREERS, careerNeed } = G.careers
const GRUPO = 'Compañeros'
const at = (kind, tier, level, ep = 0) => pc(horseBoost({ kind, tier, level, epic: ep }, kind), 1)

page('caballo', GRUPO, 'Caballo', 'caballo', 'desierto', () => anim('Running', { label: 'Clawd corriendo' }),
  'Se compra una vez, se entrena, se cría y no se pierde nunca. Según su tipo mejora una cosa distinta.',
  () => [
    p(`Cuesta ${n(HORSE.price)} monedas en la Tienda. Empieza en rango 1, nivel 1, con un tipo al azar.`),
    h2('tipos', 'Los tipos'),
    table(['Tipo', 'Qué mejora', '#Rango 1, nivel 20', '#Rango 5, nivel 60', '#Rango 10, nivel 110'], Object.entries(HORSES).map(([k, h]) => [h.label, Cap(h.gives), at(k, 1, 20), at(k, 5, 60), at(k, 10, 110)])),
    h3('Cuál conviene'),
    ul('<b>Al principio, Fuerte o Defensor:</b> pasar el próximo dragón es lo que más te hace avanzar.', '<b>Para juntar monedas, Dorado.</b> <b>Para subir de nivel, Sabio.</b>', '<b>Con un buen encantamiento, Mágico:</b> agranda lo que suman los dos, el de la espada y el de la armadura.', '<b>Especial y Superespecial</b> son raros: salen 8% y 4% de las veces, y sirven sobre todo para la misión épica. No los cambies por error.'),
    p(`Para cambiar de tipo a propósito, dale ${HORSE.feed} zanahorias: sale otro al azar.`),
    h2('entrenar', 'Entrenarlo'),
    p('Entrenar sube un nivel y se paga en monedas: 300 por el nivel al cubo. No tiene espera. El tope es 10 niveles más 10 por rango.'),
    table(['De nivel', '#Cuesta'], [1, 5, 10, 20, 30, 50, 80, 100].map(l => [`${l} a ${l + 1}`, big(trainCost({ level: l }))])),
    p(`El oficio de ${a('oficios', 'Cajero')} lo abarata hasta 40%.`),
    h2('criar', 'Criarlo'),
    p(`Criar es lo que sube el rango. Se hace cada ${time(G.game.WAITS.criar)} con el caballo de un amigo que tenga el mismo rango o más. El nivel queda, y el de tu amigo no pierde nada.`),
    table(['De rango', '#Chance', '#Seguro al intento'], BREED.map(([c, tries], i) => [`${i + 1} a ${i + 2}`, pc(c), tries])),
    care(`Al criar, el tipo cambia al azar aunque no suba de rango. Si te gusta el que tenés, comprá antes una ficha de cría por ${epic(HORSE.pass)}.`),
    h2('rangos', 'Qué abre cada rango'),
    ul(`<b>Rango ${HORSE.saves}:</b> te salva cuando caés peleando.`, `<b>Rango ${G.summit.SUMMIT.tier}:</b> es lo que pide la ${a('cima', 'cima')}.`, `<b>Rango ${G.extras.WAVES.tier}:</b> la ${a('mision-epica', 'misión épica')} llega a la oleada 100.`, '<b>Rango 10:</b> mostrás cinco insignias en vez de tres.'),
    h2('epicidad', 'La epicidad'),
    p('Las bayas épicas le suben la epicidad, de 0 a 100. Cada punto mejora 0,5% lo que da, y cada cinco puntos, su rango cuenta 4% más.'),
    p('Las bayas salen al recoger fruta (8%), al cazar (0,3%) y en la aventura (3%), si tenés caballo. Se usan solas al criar: cuantas más tengas guardadas, más chance de que suba. Si sube, son de 1 a 3 puntos y se gasta la mitad de las bayas. Si no sube, no se gasta ninguna y te llevás 2 o 3 más.'),
    table(['Bayas guardadas', '#Chance hasta 50', '#Chance después de 50'], [5, 10, 20, 40, 80].map(b => [b, pc(epicChance({ epic: 0 }, b), 0), pc(epicChance({ epic: 60 }, b), 0)])),
    h2('carreras', 'Carreras'), p(`Cada ${time(G.game.WAITS.carrera)}, contra los caballos de tus amigos. Cuentan el nivel, el rango y bastante la suerte. Pagan, por el área al cubo:`),
    table(['Puesto', '#Monedas'], RACE_PRIZE.map((x, i) => [`${i + 1}.º`, x])), ex(`En el área 5, salir primero son ${n(RACE_PRIZE[0] * 125)} monedas.`),
  ].join('\n'))

const special = Object.values(PETS).filter(x => x.gift), S = Object.values(SKILLS)
page('mascotas', GRUPO, 'Mascotas', 'huella', 'bosque', () => anim('Waving', { clip: 'wave', label: 'Clawd saludando' }),
  'Aparecen al entrenar. Salen de paseo, traen cosas, aprenden y se pueden juntar de a dos.',
  () => [
    h2('conseguir', 'Conseguir una'),
    p(`Al entrenar y contestar bien, ${pc(PET.chance)} de las veces aparece una. La primera es segura, en el tercer acierto. Puede ser un ${['gato', 'perro', 'conejo', 'loro'].map(k => PETS[k].label.toLowerCase()).join(', un ')} o, más raro, un dragoncito.`),
    p('Tenés cinco gestos para ganártela: acariciar sube el cariño y darle de comer baja el hambre. Cada uno suma entre 18 y 32. La chance de que se quede es el promedio de los dos, hasta 95%.'),
    tip('Repartí los gestos: mejorá siempre lo que esté más bajo. Si llegás a 90% antes del quinto, dejala: cada gesto que sobra suma 10% de chance de que venga con una habilidad.'),
    h2('lugar', 'Cuántas entran'), p(`${PET.room}, y una más por cada viaje en el tiempo, hasta ${PET.most}. La ${a('onda', 'onda')} suma lugar aparte. Las especiales no ocupan.`),
    h2('paseos', 'Los paseos'),
    p(`Cada paseo dura ${time(PET.trip)}. Las podés mandar todas juntas o, abriendo una con Ver, a cada una a lo suyo. Le pedís una cosa y ${pc(PET.aim)} de las veces la hace; si no, hace otra.`),
    table(['Pedido', 'Qué trae'], [['Cavar', '40 monedas por el área al cubo, y la mitad más por cada rango'], ['Buscar', 'Materiales de tu área, por un valor parecido'], ['Aprender', 'Sube una habilidad que ya tenga']]),
    p('En cualquiera de los tres puede volver además con una caja.'),
    h2('habilidades', 'Las habilidades'),
    p(`Van de ${MARKS[0]} a ${MARKS.at(-1)}: ${MARKS.join(', ')}. En la tabla están la primera nota y la última.`),
    table(['Habilidad', `Con ${MARKS[0]}`, `Con ${MARKS.at(-1)}`], S.map(s => [s.label, Cap(s.about(1).replace('1 rangos mejores', '1 rango mejor')), Cap(s.about(9))])),
    p('Luchadora aparece sola en el rango 10 y Maestra en el 15. Las otras salen al azar, y Veloz y Alegre son las más comunes.'),
    h2('fusionar', 'Fusionar'),
    p('Dos mascotas del mismo rango, las dos en casa, se juntan en una. Si sale bien, la que queda tiene un rango más. Si falla, te queda una sola del rango que tenían: se pierde una mascota.'),
    table(['Rango', '#Chance', '#Con Alegre SS+ y 10 viajes'], [1, 2, 3, 4, 5, 6, 8, 10, 14].map(t => [`${t} a ${t + 1}`, pc(fuseChance(t)), pc(fuseChance(t, .37))]), { note: `Alegre suma 3% por nivel, con la más alta de las dos. Cada viaje en el tiempo suma 1%, hasta 10. Nunca baja de ${pc(fuseChance(14))}.` }),
    h3('Qué habilidades quedan', 'heredar'),
    p('Se juntan las de las dos. Si ambas tienen la misma, cuenta la más alta, no se suman. Después cada una se sortea por separado, salga bien o mal la fusión:'),
    table(['La habilidad está en', '#Queda, en rango 1', '#Queda, en rango 5', '#Queda, en rango 10'], [1, 3, 5, 7, 9].map(k => [MARKS[k - 1], ...[1, 5, 10].map(t => pc(G.pets.keepChance(k, t), 0))])),
    p('Luchadora y Maestra no se pierden nunca. Y si ninguna de las dos tenía nada, 20% de las veces la nueva descubre una.'),
    h3('Quién queda'),
    p('Queda la que elegiste primero. Si una es especial, queda la especial. Dos especiales iguales se pueden juntar; dos distintas, no.'),
    h3('Cómo llegar alto', 'llegar-alto'),
    table(['Para tener una de rango', '#Mascotas de rango 1, si todo sale bien', '#En promedio, contando las que fallan'], [2, 3, 4, 5, 6, 8, 10].map(t => { let need = 1; for (let k = 1; k < t; k++) need *= 1 + 1 / fuseChance(k); return [t, n(2 ** (t - 1)), n(Math.ceil(need))] }), { note: 'Sin Alegre ni viajes. Al fallar se conserva una, y por eso cada intento nuevo pide solo una más.' }),
    ul('Fusioná entre sí las que no tienen habilidades: no hay nada que perder y a veces aparece una.', 'Antes de fusionar una con habilidades, mandala a Aprender. Una nota alta se conserva mucho más.', 'Si tenés una con Alegre, dejala para las fusiones difíciles, del rango 5 para arriba.', 'Los tres primeros rangos salen casi siempre. Desde ahí conviene tener una de repuesto antes de intentar.'),
    h2('ascender', 'Ascender una'), p(`Con un viaje en el tiempo y una mascota de rango ${G.pets.ASCEND.tier} o más con alguna habilidad, se puede ascender: pierde las habilidades y da 5 de onda. Desde ahí, cada vez que vuelve de un paseo tiene 10% por rango de traer otra mascota: con rango 5 es la mitad de las veces, y con rango 10, siempre.`),
    p(`Si fusionás una ascendida, la que queda también lo es. Fusionar dos ascendidas de rango ${G.pets.ASCEND.best} o más da una Perfecta, que puede traer varias a la vez.`),
    tip('Ascendé una que tenga una sola habilidad y floja: se pierden todas, y para ascender alcanza con una.'),
    h2('especiales', 'Las especiales'), p('No aparecen al entrenar: cada una sale de una fiesta o de un logro.'),
    table(['Mascota', 'Su don', 'Qué hace', 'De dónde sale'], Object.entries(PETS).filter(([, x]) => x.gift).map(([k, x]) => [lb(k, x.label), x.gift, Cap(x.gives), x.from])),
    h2('torneo', 'El torneo'), p(`Cada ${time(G.game.WAITS.torneo)}, tu mejor mascota contra las de tus amigos. El primer puesto da monedas y una épica. Cuentan el rango y las habilidades.`),
    h2('cepillo', 'El cepillo'), p(`En la tienda del ${a('gremio#anillos', 'gremio')}, por 40 anillos: cada gesto vale por dos, para siempre. Es de las mejores compras si te gustan las mascotas.`),
  ].join('\n'))

const past = { trabajador: 'Más chance de encontrar algo extra al trabajar, 4% por nivel', artesano: 'Recupera más del 10%', mercader: 'Escamas de dragón al vender lo de los monstruos', encantador: 'Chance de encantar gratis, hasta 25%, y cobrar lo que salía', cajero: 'El caballo llega un nivel más arriba por cada uno' }
page('oficios', GRUPO, 'Oficios', 'martillo', 'volcan', () => anim('Mining', { label: 'Clawd minando' }),
  'Cinco oficios que suben solos mientras jugás, y no se pierden al viajar.',
  () => [
    table(['Oficio', 'Cómo sube', 'Qué da en el nivel 100', 'Después del 100'], Object.entries(CAREERS).map(([k, c]) => [lb(c.icon, `<b>${c.label}</b>`), c.how, `${n(c.per * 100)}% ${c.gives}`, past[k]])),
    h2('cuanto', 'Cuánto suma cada cosa'),
    table(['Acción', 'Oficio', '#Puntos'], [['Trabajar', 'Trabajador', '12'], ['Plantar', 'Trabajador', '15'], ['Fabricar una pieza', 'Artesano', '60'], ['Juntar materiales', 'Artesano', '4 cada uno, hasta 100'], ['Vender', 'Mercader', 'Según lo que vale, hasta 150'], ['Encantar', 'Encantador', '25'], ['Abrir una caja', 'Cajero', '20 la común, 40 la rara, y así']]),
    p(`Cada nivel pide 25 puntos más 5 por nivel: el primero, ${careerNeed(0)}; el 50, ${careerNeed(49)}; el 100, ${careerNeed(99)}. Pasado el 100, cada nivel cuesta 100 más que el anterior.`),
    p(`Cada semana hay un oficio destacado que sube 10% más. Se ve con ${cmd('mejoras')}.`),
    h2('premios', 'Premios'), table(['Al llegar al nivel', '#Monedas épicas'], G.careers.MARKS.map(([l, e]) => [l, e])),
    h2('rapido', 'Cómo subirlos más rápido'),
    ul('<b>Trabajador:</b> sube solo. No hace falta pensarlo.', '<b>Artesano:</b> juntar de a 25 materiales llega al máximo por acción. Troncos épicos con troncos comunes es lo más barato.', '<b>Mercader:</b> lo que cuenta es el valor contra tu área. Conviene vender en tandas que lleguen justo al tope.', '<b>Encantador:</b> cuesta lo mismo en puntos en cualquier área, pero en monedas es mucho más barato en las primeras.', '<b>Cajero:</b> una caja extrema da 100. Guardarlas para después de viajar no cambia los puntos.', `La ${a('cocina', 'cocina')} da 100 de una vez.`),
    p(`Con los cinco en 100 se puede ${a('ascender', 'ascender')}.`),
  ].join('\n'))
