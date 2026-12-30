import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul } from '../base.mjs'
import { G } from '../juego.mjs'
const { AREAS, BOX_LOOT, ENCHANTS, GEAR, ITEMS, KINDS, PARTS, RATES, areaOf, nameOfItem, priceOf } = G.world
const { WAYS, BREWS, BREW_TIERS } = G.extras
const GRUPO = 'Juntar y fabricar'

const WHERE = {
  tronco: 'Talando', epico: 'Talando, o juntando 25 troncos', super: 'Talando desde el área 2, o juntando 10 épicos', mega: 'Talando desde el área 4, o juntando 10 súper', hiper: 'Talando desde el área 6, o juntando 10 mega', ultra: 'Talando desde el área 9, o juntando 10 híper', definitivo: 'Talando desde el área 9, o juntando 10 ultra. También en cajas divinas y del vacío',
  pez: 'Pescando', dorado: 'Pescando, o juntando 15 peces', pezepico: 'Pescando desde el área 2, o juntando 100 dorados', pezsuper: 'Pescando desde el área 11, rarísimo',
  manzana: 'Recogiendo desde el área 3, o por troncos', banana: 'Recogiendo, o juntando 15 manzanas', rubi: 'Minando desde el área 5, o por troncos desde la 4', sandia: 'Recogiendo desde el área 11',
  semilla: `Tienda, ${n(G.game.SEED)} monedas`, sempapa: 'A veces, al cultivar', semzanahoria: 'A veces, al cultivar', sempan: 'A veces, al cultivar', papa: 'Cultivando', zanahoria: 'Cultivando', pan: 'Cultivando',
  galletita: 'En la arena, en fiestas y en cajas ultra', escama: 'Cazando en las áreas 11 a 15 y en el vacío',
  caja0: 'Tienda, cazando y en aventura', caja1: 'Tienda, cazando y en aventura', caja2: 'Tienda, cazando y en aventura', caja3: 'Tienda, aventura, premios y fiestas', caja4: 'Tienda, aventura, premios y fiestas', caja5: 'En modo difícil, y como premio', caja6: 'En modo difícil, casi nunca', caja7: 'Donde iba una extrema, después del primer viaje',
}
for (const d of [...new Set(AREAS.map(z => z.drop))]) if (d !== 'escama') { const at = AREAS.map((z, i) => (z.drop === d ? i + 1 : 0)).filter(Boolean); WHERE[d] = `Cazando en las áreas ${at.join(' y ')}` }
const usesOf = id => {
  const out = []
  for (const [i, part] of Object.entries(PARTS)) if (part.of === id) out.push(a('taller#juntar', nameOfItem(i)))
  const g = ['espada', 'armadura'].flatMap(s => GEAR[s]).filter(x => x.items[id]).length
  if (g) out.push(a('equipo', `${g} ${g === 1 ? 'pieza' : 'piezas'} de equipo`))
  const f = Object.values(G.kitchen.FOODS).filter(x => x.items[id]).length
  if (f) out.push(a('cocina', `${f} ${f === 1 ? 'comida' : 'comidas'}`))
  const b = Object.values(BREWS).filter(x => x.cost.items?.[id]).length
  if (b) out.push(a('alquimia', `${b} ${b === 1 ? 'poción' : 'pociones'}`))
  if (id.startsWith('caja')) out.push(a('cajas', 'abrirla'))
  if (id.startsWith('sem')) out.push(a('huerta', 'plantarla'))
  if (id === 'pan') out.push('curarse')
  if (id === 'zanahoria') out.push(a('caballo', 'cambiar el tipo del caballo'))
  if (['caja4', 'caja7', 'ultra'].includes(id)) out.push(a('vacio', 'abrir el vacío'))
  if (['ultra', 'chip'].includes(id)) out.push(a('revancha', 'el mecha'))
  return Cap(out.join(', ')) || 'Vender, y el puntaje del viaje supremo'
}
page('objetos', GRUPO, 'Objetos', 'mochila', 'desierto', () => anim('Loot_rubi', { label: 'Clawd con un rubí' }),
  'Cada material del juego: de dónde sale, cuánto vale y en qué se usa.',
  () => [
    p('Antes de vender algo, mirá la última columna. Lo que sueltan los monstruos no se compra en ningún lado, y casi todo termina haciendo falta para una pieza de equipo más adelante.'),
    ...KINDS.map((k, i) => h2(`o${i}`, k.name) + table(['Objeto', 'De dónde sale', '#Se vende por', 'Para qué sirve'], k.items.map(id => [item(id), WHERE[id], big(priceOf(id)), usesOf(id)]))),
    h2('otras', 'Lo que no es un objeto'),
    p('Esto también se junta, pero no está en la mochila con los materiales ni se vende.'),
    table(['Qué', 'De dónde sale', 'Para qué sirve'], [
      [lb('moneda', 'Monedas'), 'De casi todo', 'Tienda, llaves, encantar y caballo'], [lb('epica', 'Monedas épicas'), `Logros, rachas, premios y dragones altos. ${a('epicas', 'Ver todo')}`, 'La tienda épica, fondos y animaciones'],
      [lb('pocion', 'Pociones'), 'Tienda y premio del día', 'Llenan la vida'], [lb('frasco', 'Frascos'), 'Premios del día y de la semana', a('alquimia', 'Alquimia')], [lb('cereza', 'Bayas épicas'), 'Recogiendo 8%, cazando 0,3% y en aventura 3%, si tenés caballo', a('caballo#epicidad', 'La epicidad del caballo')],
      [lb('anillo', 'Anillos'), 'Con el gremio', a('gremio#anillos', 'La tienda del gremio')], [lb('esencia', 'Esencia del tiempo'), 'Del Dragón del Tiempo y los del vacío', 'La cima y abrir el vacío'], [lb('energia', 'Energía oscura'), 'Peleando en el vacío', 'Abrir vacíos, equipo y el mecha'], [lb('llama', 'Llamas eternas'), 'Peleando, después de ganar dos veces en la cima', a('eternidad', 'La ETERNIDAD')],
    ]),
  ].join('\n'))

const TOOLS = G.game.JOBS
page('trabajos', GRUPO, 'Trabajos', 'hacha', 'bosque', () => anim('Fishing', { label: 'Clawd pescando' }),
  'Talar, pescar, recoger y minar: qué trae cada uno y cuál conviene en cada momento.',
  () => [
    p(`Los cuatro comparten la misma espera de ${time(G.game.WAITS.trabajo)}: cada vez elegís uno. La herramienta mejora sola al llegar al área que pide.`),
    figures([[anim('Chopping'), 'Talar', 'Desde el área 1'], [anim('Fishing'), 'Pescar', 'Desde el área 1'], [anim('Picking'), 'Recoger', 'Desde el área 3'], [anim('Mining'), 'Minar', 'Desde el área 5']]),
    h2('herramientas', 'Herramientas'),
    table(['Trabajo', 'Primera', 'Segunda', 'Tercera', 'Cuarta'], Object.values(TOOLS).map(j => [j.label, ...j.tools.map((t, i) => `${t}<br><small>área ${j.tiers[i]}</small>`)])),
    p(`Quien ${a('ascender', 'ascendió')} usa siempre la cuarta, aunque esté en el área 1.`),
    h2('talar', 'Talar'),
    table(['Sale', '#Chance', 'Cuántos, según la herramienta'], [[item('tronco'), 'El resto', '1 a 2, 3 a 6, 6 a 10, 8 a 15'], [item('epico'), '30%, y 22% desde el área 2', '1 a 2, 2 a 3, 3 a 5, 4 a 7'], [item('super'), '8% desde el área 2, 7% desde la 4', '1, 2, 2 a 3, 3 a 5'], [item('mega'), '1% desde el área 4, 0,7% desde la 6', '1, 1, 1 a 2, 2'], [item('hiper'), '0,3% desde el área 6', '1'], [item('ultra'), '0,04% desde el área 9', '1'], [item('definitivo'), '0,004% desde el área 9', '1']]),
    h2('pescar', 'Pescar'),
    table(['Sale', '#Chance', 'Cuántos, según la herramienta'], [[item('pez'), 'El resto', '1 a 3, 3 a 7, 6 a 11, 8 a 16'], [item('dorado'), '27,7%', '1 a 2, 2 a 4, 3 a 7, 5 a 9'], [item('pezepico'), 'Desde el área 2: 0,3%, 0,6%, 0,9% o 1,2%, según la herramienta', '1'], [item('pezsuper'), '0,05% desde el área 11', '1']]),
    h2('recoger', 'Recoger'),
    table(['Sale', '#Chance', 'Cuántos, según la herramienta'], [[item('manzana'), 'El resto', '1 a 2, 2 a 4, 3 a 6, 5 a 9'], [item('banana'), '25%', '1, 1 a 2, 2 a 3, 3 a 5'], [item('sandia'), '2% desde el área 11', '1']]),
    h2('minar', 'Minar'),
    p('O sale un rubí, o salen monedas. Las monedas son la base de la herramienta por el área, con hasta 30% para arriba o para abajo.'),
    table(['Herramienta', '#Monedas', '#Chance de rubí'], [[1000, .0667], [5000, .1333], [7500, .2667], [10000, .4]].map(([c, r], i) => [`${TOOLS.minar.tools[i]}, área ${TOOLS.minar.tiers[i]}`, `${n(c)} por área`, pc(r, 1)])),
    ex('Con el Pico en el área 6 salen unas 30.000 monedas, y una de cada siete u ocho veces, un rubí, que se vende por 50.000.'),
    h2('cual', 'Cuál conviene'),
    ul(
      '<b>Áreas 1 y 2:</b> talar. Casi todo el equipo pide madera, y el pez se cambia uno a uno.',
      '<b>Área 3 y 4:</b> recoger. Las frutas entran en casi todas las piezas que siguen, y son lo que mejor se vende.',
      '<b>Desde el área 5:</b> minar si te faltan monedas o rubíes; recoger si te falta algo para fabricar.',
      '<b>Desde el área 9:</b> la motosierra trae tantos troncos comunes que talar vuelve a rendir para juntar los de arriba.',
    ),
    tip(`Si te falta un material, fijate primero si se puede ${a('taller#cambiar', 'cambiar')} por otro que te sobre. Suele ser más rápido que ir a buscarlo.`),
    h2('suma', 'Lo que suma'),
    ul(`El oficio de ${a('oficios', 'Trabajador')}: hasta 50% de chance de traer el doble.`, `Pociones de fuerza, madera, peces y electrónica (${a('alquimia', 'alquimia')}).`, `La Cafetera eterna, que acorta la espera 20%, y el Pico brillante, que multiplica por 2,5 lo de minar.`, 'Trabajar en el vacío sube la chance de lo raro.'),
  ].join('\n'))

page('huerta', GRUPO, 'Huerta', 'semilla', 'bosque', () => anim('Planting', { label: 'Clawd plantando' }),
  'Plantar desde el área 4: papas, zanahorias y pan, para el equipo, la cocina y curarse.',
  () => [
    p(`Se planta cada ${time(G.game.WAITS.cultivar)} y no usa la espera de trabajar, así que nunca compite con talar o pescar. Hace falta una semilla, que se compra en la Tienda por ${n(G.game.SEED)} monedas.`),
    h2('semillas', 'Dos clases de semillas'),
    table(['Semilla', 'Qué sale', '#Cuántos', '#Vuelve una semilla'], [[item('semilla'), 'Papa, zanahoria o pan, al azar', '2 a 3', '4%: de 4 a 5 semillas de lo que salió'], [`${item('sempapa')}<br>${item('semzanahoria')}<br>${item('sempan')}`, 'Siempre lo suyo', '5 a 7', '75%: 1 o 2 iguales']]),
    tip('Las semillas con nombre son un tesoro: dan más del doble y casi siempre se reponen solas. Cuando consigas la primera, plantá solo esas hasta que se corte la racha.'),
    h2('para-que', 'Para qué sirve cada cosa'),
    ul(`${item('zanahoria')}: la Armadura de zanahorias, los jugos de la casa y ${a('caballo', 'cambiar el tipo del caballo')}.`, `${item('papa')}: pociones y las papas con zanahorias.`, `${item('pan')}: cura toda la vida y deja 5 de más. También entra en pociones y comidas.`),
    h2('mas', 'Para que dé más'),
    p('La Poción triple suma 20% y más semillas, la Poción electrónica 25%, los refuerzos de Pascua y de playa también, y con la nave en un planeta verde sale uno más siempre.'),
  ].join('\n'))

const trunk = i => { const [f, ap, r] = RATES[i]; return Math.max(25, ap ? 2000 / ap : 0, r ? 50000 / r : 0) }
const LOGS = ['epico', 'super', 'mega', 'hiper', 'ultra', 'definitivo']
const trunksIn = id => (id === 'tronco' ? 1 : PARTS[id].back * trunksIn(PARTS[id].of))
const needIn = id => (id === 'tronco' || id === 'pez' || id === 'manzana' ? 1 : PARTS[id].n * needIn(PARTS[id].of))
page('taller', GRUPO, 'Taller: juntar, separar y cambiar', 'taller', 'volcan', () => anim('Hula', { clip: 'hula' }),
  'Convertir unos materiales en otros. Acá están las cuentas hechas para saber cuándo conviene.',
  () => [
    h2('juntar', 'Juntar'),
    p('Varios materiales iguales hacen uno mejor. Se puede elegir cuántos fabricar de una vez.'),
    table(['Se hace', 'Con', '#Al separarlo vuelven', '#En total lleva'], Object.entries(PARTS).map(([id, x]) => [item(id), item(x.of, x.n), n(x.back), `${n(needIn(id))} ${LOGS.includes(id) ? 'troncos' : id === 'banana' ? 'manzanas' : 'peces'}`])),
    h2('separar', 'Separar'),
    p('Deshace uno y devuelve el 80%. Por eso no conviene juntar por juntar: cada vuelta completa pierde un quinto. Juntá cuando te lo pide una receta.'),
    p('Lo que sí conviene es separar lo que <b>encontraste</b> hecho, porque ahí no gastaste nada: un tronco súper que salió talando son 160 troncos comunes.'),
    h2('cambiar', 'Cambiar'),
    p('El tronco es la moneda de los cambios: todo se cambia por troncos y al revés. El precio depende del área donde esté Clawd, y es el mismo en las dos direcciones, así que no se pierde nada por ir y volver.'),
    table(['Área', '#1 pez son', '#1 manzana son', '#1 rubí son'], RATES.map(([f, ap, r], i) => [`Área ${i + 1}`, `${f} ${f === 1 ? 'tronco' : 'troncos'}`, ap ? `${ap} troncos` : 'No se cambia', r ? `${n(r)} troncos` : 'No se cambia']), { note: 'En el vacío: 1 pez son 2 troncos, 1 manzana 4 y 1 rubí 250.' }),
    h3('La jugada de los cambios'),
    p('Como los precios cambian con el área, lo que tenés puede valer más antes o después de pasar. Las que importan:'),
    ul(
      '<b>Antes de dejar el área 3:</b> la manzana está a solo 3 troncos. Si te sobran troncos, comprá manzanas acá: en el área 6 cada una vale 15.',
      '<b>Antes de dejar el área 5:</b> lo mismo con los rubíes y las manzanas. Rubí a 450 y manzana a 4, contra 675 y 15 en la 6.',
      '<b>En las áreas 6 y 7:</b> cambiá las manzanas que juntaste por troncos. Es cuando más valen.',
      '<b>En la 7, antes de pasar a la 8:</b> la manzana baja de 15 a 8 troncos. Dejá hechos los cambios.',
      '<b>En la 9:</b> el rubí llega a su mejor precio, 850 troncos.',
    ),
    ex('100 troncos en el área 3 son 33 manzanas. En el área 6, esas 33 manzanas son 495 troncos. Casi cinco veces más, solo por esperar.'),
    h2('vender', 'Vender bien'),
    p('Los troncos se venden baratísimo, a 25 monedas. Pero desde el área 3 se cambian por manzanas, que se venden a 2.000. Por eso <b>nunca vendas madera directamente</b>: cambiala primero.'),
    table(['Área', '#Un tronco vendido', '#Pasándolo por manzanas o rubíes', '#Veces más'], [2, 3, 4, 5, 7, 8, 9, 10, 11].map(i => [`Área ${i + 1}`, '25', n(Math.round(trunk(i))), `${n(Math.round(trunk(i) / 25))}`])),
    p('Con los troncos mejores pasa lo mismo: el juego paga por ellos menos de lo que valen los comunes que tienen adentro.'),
    table(['Lo que encontraste', '#Vendido así', '#Separado del todo', '#Y cambiado por manzanas en el área 5'], LOGS.slice(0, 5).map(id => [item(id), big(priceOf(id)), `${n(trunksIn(id))} troncos`, big(Math.round(trunksIn(id) * 500))]), { note: 'La última columna es para lo que te sobra. Si una pieza de equipo te pide ese tronco, guardalo.' }),
    p('Los peces dorados sí se pueden vender directo, y los épicos conviene venderlos enteros: separados valen menos.'),
    h2('mercader', 'El mercader de paso'),
    p('Mientras jugás, un 3% de las veces aparece alguien que te ofrece un cambio por algo que tenés. Paga 1,6 veces lo que vale y la oferta dura una hora. Casi siempre conviene, salvo que pida justo lo que estás guardando.'),
  ].join('\n'))

const gearTable = (slot, list, extra) => table([Cap(slot), '#Suma', '#Nivel', 'Lleva', extra], list.map(x => [lb(slot, `<b>${x.name}</b>`), n(x.stat), x.level, `${items(x.items)}${x.coins ? coins(x.coins) : ''}${x.energy ? lb('energia', n(x.energy)) : ''}`, x.deep ? `Vacío ${x.deep}${x.travels ? ` y ${x.travels} viajes` : ''}` : x.travels ? `${x.travels} ${x.travels === 1 ? 'viaje' : 'viajes'}` : `Área ${G.unlocks.gearArea(x)}`]))
page('equipo', GRUPO, 'Espadas y armaduras', 'espada', 'volcan', () => anim('Fight_dragon7', { label: 'Clawd peleando con un dragón' }),
  'Todas las piezas, con lo que llevan y desde cuándo se pueden hacer.',
  () => [
    p('Se fabrican en el Taller. La nueva reemplaza a la anterior, que no se recupera. Las piezas que van por área piden llegar a cierto nivel; las que van por viajes se pueden hacer desde el nivel 1.'),
    care('Fabricar una pieza borra el encantamiento de la que tenías puesta. El Taller te muestra cuánto suma la base y cuánto quedaría con el encantamiento, para que compares bien antes de cambiar.'),
    ex('Una espada de 32 con Mega (+40%) pega como una de 45. Si la siguiente es de 43 y sin encantar, al principio perdés un poco: hacela solo si te quedan monedas para encantarla.'),
    h2('comunes', 'Las de todos los días'),
    ...['espada', 'armadura'].map(s => h3(s === 'espada' ? 'Espadas' : 'Armaduras') + gearTable(s, GEAR[s].filter(x => !x.travels && !x.deep), 'Se puede desde')),
    h2('viajes', 'Las que piden viajes en el tiempo'),
    p('Son la gran ventaja de haber viajado: se hacen desde el nivel 1 y saltean varias piezas de las otras.'),
    ...['espada', 'armadura'].map(s => h3(s === 'espada' ? 'Espadas' : 'Armaduras') + gearTable(s, GEAR[s].filter(x => x.travels && !x.deep), 'Pide')),
    h2('vacio', 'Las del vacío'),
    p(`Piden energía oscura y haber llegado a ese ${a('vacio', 'vacío')}.`),
    ...['espada', 'armadura'].map(s => h3(s === 'espada' ? 'Espadas' : 'Armaduras') + gearTable(s, GEAR[s].filter(x => x.deep), 'Pide')),
    h2('orden', 'Qué hacer primero'),
    ul('<b>Al cazar da lo mismo</b> espada que armadura: los dos restan igual. Hacé la que sume más por lo que cuesta.', '<b>Contra un dragón no da lo mismo</b>: con ataque terminás antes, y con defensa aguantás más. Si te falta poco para dejarlo en cero de daño, hacé la armadura.', `Hay piezas que no conviene saltear: la extrema de las dos hace falta para el ${a('dragon-extremo', 'dragón del área 10')}.`),
  ].join('\n'))

const chances = t => ENCHANTS.filter(([, , , tr = 0]) => t >= tr)
const least = (k, tries, t) => 1 - (1 - chances(t).slice(k).reduce((s, x) => s + x[2], 0)) ** tries
const RISE = ['#8f9b94', '#6f9f63', '#3d8f6b', '#2f86a8', '#4a6fd0', '#7a5fd0', '#a04fc0', '#c24a94', '#d14f5c', '#dd7a2e', '#d99a1e', '#c9a800', '#e0b93a', '#6b4fb5', '#e0687a']
page('encantar', GRUPO, 'Encantamientos', 'estrella', 'vacio', () => anim('Spark', { clip: 'sparkCine' }),
  'Los quince, de menor a mayor, con la chance real de cada uno y cuánto cuesta llegar.',
  () => [
    p('Encantar le suma un porcentaje a la espada o a la armadura. Se abre en el área 2, en el Taller.'),
    h2('escalera', 'La escalera completa'),
    `<ol class="escalera">${ENCHANTS.map(([name, plus, chance, travels = 0], i) => `<li style="--v:${Math.max(4, (plus / 305) * 100).toFixed(1)}%;--c:${RISE[i]}"><span class="pos">${i + 1}</span><span class="nom">${name}</span><span class="bar"><i></i></span><span class="mas">+${plus}%</span><span class="cha">${pc(chance, 3)}${travels ? `<small>desde ${travels} ${travels === 1 ? 'viaje' : 'viajes'}</small>` : ''}</span></li>`).join('')}</ol>`,
    p('El porcentaje de la derecha es la chance en un solo intento.'),
    ul('<b>Sin viajar en el tiempo</b>, el más alto es <b>Ultraextremo</b>, que duplica la pieza.', '<b>Híper</b> es el sexto, y <b>Mega</b> el cuarto. Épico está entre los dos.', '<b>El más alto de todos</b> es <b>Eterno</b>, con 150 viajes. Vacío da casi lo mismo y pide 15.', 'Extremo y Ultraextremo se diferencian solo en 5 puntos: si te sale Extremo, no sigas.'),
    h2('reemplaza', 'Cada intento reemplaza al anterior'),
    p('Encantar borra el que tenías y pone el que salió, aunque sea peor. No hay forma de guardarlo. Por eso la pregunta no es «¿me saldrá algo mejor?» sino «¿me alcanza con lo que tengo?».'),
    h2('formas', 'Las cuatro formas'),
    p('Las formas caras hacen muchos intentos de una vez y se quedan con el mejor. Comparan entre sí los intentos de esa tirada, pero no con el que ya tenías.'),
    table(['Forma', 'Desde', '#Intentos', '#Cuesta', '#Por intento'], WAYS.map(w => [w.label, `Área ${w.area}`, w.tries, `${n(1000 * w.cost)} por área`, `${n(1000 * w.cost / w.tries)} por área`])),
    p('Refinar es la única forma cara que sale lo mismo por intento, y además te cuida de arruinar uno bueno a mitad de camino. Las otras dos cuestan más por intento: se pagan con lo que da un área alta, por comodidad y porque es la única forma sensata de llegar a los de arriba.'),
    h2('chances', 'Chance de sacar ese o uno mejor'),
    table(['Al menos', ...WAYS.map(w => `#${w.label}`)], [2, 3, 4, 5, 6, 7, 8, 9].map(k => [ENCHANTS[k][0], ...WAYS.map(w => pc(least(k, w.tries, 0), 1))]), { note: 'Sin viajes en el tiempo. Con viajes, los de arriba de Ultraextremo se suman a estas chances.' }),
    ex(`Para tener un Mega o mejor con Encantar hacen falta unos tres intentos. En el área 4 son 12.000 monedas. Para un Extremo o mejor, con una chance de ${pc(least(8, 1, 0), 1)}, son unos ${Math.round(1 / least(8, 1, 0))} intentos.`),
    h2('hasta-donde', 'Hasta dónde conviene insistir'),
    ul(
      '<b>Áreas 2 a 6:</b> plantate en Genial o Mega. Vas a cambiar la pieza pronto y el encantamiento se pierde.',
      '<b>Áreas 7 a 9:</b> Refinar da Épico o mejor casi en 9 de cada 10 tiradas. Buscá un Supremo solo si la pieza te va a durar.',
      '<b>Con el equipo extremo:</b> ahí sí, porque te acompaña del área 10 a la 15. Vale la pena llegar a Perfecto o más.',
      `<b>Antes de un dragón:</b> el encantamiento multiplica también tu nivel y tu comida, así que es la forma más rápida de llegar a lo que recomienda.`,
    ),
    h2('ayudas', 'Lo que ayuda'),
    ul(`El oficio de ${a('oficios', 'Encantador')}: hasta 50% de chance de un encantamiento extra, y queda el mejor de los dos. Pasado el nivel 100, a veces sale gratis.`, 'La Poción invertida (15% de suerte), la de pelo líquido (5%) y la del vacío, que suma tres intentos.', `El caballo ${a('caballo', 'Mágico')}, que agranda lo que suma el encantamiento que ya tenés.`, 'Una vez cada tanto, encantar abre una rareza que puede subirlo o romperlo.'),
  ].join('\n'))

page('cajas', GRUPO, 'Cajas', 'caja3', 'mar', () => anim('Loot_caja3', { label: 'Clawd con una caja' }),
  'Las ocho cajas, qué puede salir de cada una y cuáles comprar.',
  () => [
    table(['Caja', '#Precio', '#Nivel', '#Cosas adentro', '#Se vende por'], Object.entries(BOX_LOOT).map(([id, b]) => [item(id), b.price ? n(b.price) : 'No se compra', b.level || 'Ninguno', range(b.units), big(priceOf(id))])),
    p(`Se compra una cada ${time(G.game.WAITS.caja)}, de la que quieras, si tenés el nivel. Abrirlas no tiene espera.`),
    h2('adentro', 'Qué puede salir'),
    p('Cada cosa de adentro se sortea por separado: la mayoría sale del primer grupo, algunas del segundo y muy pocas del tercero: 66%, 27% y 7%. Lo que es de un área a la que no llegaste no sale, salvo la madera y los peces.'),
    ...Object.entries(BOX_LOOT).map(([id, b]) => h3(lb(id, nameOfItem(id), 28)) + table(['Común', 'Poco común', 'Raro'], [b.loot.map(g => `<span class="cosas">${g.map(x => item(x)).join('')}</span>`)])),
    h2('cual', 'Cuáles comprar'),
    ul('<b>La caja muy rara y la épica</b> traen frutas y objetos de monstruos que cuesta juntar de otra forma. Son la mejor compra para completar una receta.', '<b>La extrema</b> es la que más rinde en cuanto tenés el nivel 10, si las monedas no te hacen falta para la llave.', '<b>No las vendas:</b> se venden a mitad de precio, y también cuentan para el oficio de Cajero al abrirlas.'),
    h2('vacio', 'La caja del vacío'),
    p('Es la más rara. Aparece muy de vez en cuando en el lugar de una extrema, solo si ya viajaste en el tiempo. Trae cientos de cosas y una de cada diez veces, una cápsula del tiempo: un viaje completo sin empezar de nuevo. Entregada para abrir el vacío vale por 25 extremas.'),
  ].join('\n'))

page('tienda', GRUPO, 'Tienda', 'tienda', 'mar', () => anim('Loot_moneda', { label: 'Clawd con una moneda' }),
  'Qué se compra con monedas y en qué orden conviene gastarlas.',
  () => [
    table(['Qué', '#Precio', 'Para qué'], [
      [lb('pocion', 'Poción'), n(G.game.POTION), 'Llena la vida'], [item('semilla'), n(G.game.SEED), 'Plantar, desde el área 4'], ...Object.entries(BOX_LOOT).filter(([, b]) => b.price).map(([id, b]) => [item(id), n(b.price), `Desde el nivel ${b.level}, una cada ${time(G.game.WAITS.caja)}`]),
      ...G.world.BOOSTS.map(([k, life, price]) => [lb('corazon', `Refuerzo ${k}`), n(price), `Llena la vida y deja ${life} de más`]), [lb('llave', 'Llave del dragón'), `${n(5000)} a 100 millones`, 'Una pelea con el dragón del área'], [lb('caballo', 'Caballo'), n(G.horse.HORSE.price), a('caballo', 'Una vez')], [lb('boleto', 'Boleto de lotería'), n(G.lottery.LOTTERY.price), `Hasta ${G.lottery.LOTTERY.most} por día`],
    ]),
    h2('orden', 'En qué gastar primero'),
    ol('<b>Pociones.</b> Siempre. Son lo más barato y lo que evita perder niveles.', `<b>El caballo</b>, apenas tengas 500 monedas de sobra: suma desde el primer día y entrenarlo es barato al principio.`, '<b>La llave.</b> Pasar de área multiplica todo lo que ganás después, así que cada día que la demorás cuesta más que lo que ahorrás.', '<b>Encantar</b>, si te falta poco para lo que recomienda el dragón.', '<b>Cajas</b>, con lo que sobre.'),
    h2('sombreros', 'Sombreros'),
    p(`Doce se compran con monedas, de 0 a 3 millones. No cambian los números. Están en ${a('personalizar', 'Personalizar')}.`),
  ].join('\n'))

page('epicas', GRUPO, 'Monedas épicas', 'epica', 'noche', () => anim('Loot_epico', { label: 'Clawd con un tronco épico' }),
  'La moneda rara: de dónde sale y qué es lo mejor que se compra con ella.',
  () => [
    h2('de-donde', 'De dónde salen'),
    table(['Fuente', '#Cuántas'], [
      [a('logros', 'Logros'), 'De 1 a 5 cada uno, y son 430'], ['Racha diaria, cada séptimo día', '1'], ['Premio de la semana', '2'], [a('gremio', 'Premios del gremio'), 'Hasta 7 por semana'], [`${a('eventos#horarios', 'Arena grande')}, de lunes a viernes`, '1 a 10'], [`${a('eventos#horarios', 'Jefe grande')}, de lunes a viernes`, '2'], ['Ganar la lotería', String(G.lottery.LOTTERY.epic)], ['Ganar el torneo de mascotas', '1'], [a('cartas', 'La mano de cartas'), 'Hasta 100, con doble par o mejor'], ['Oficios en los niveles 5, 25, 50 y 100', G.careers.MARKS.map(m => m[1]).join(', ')], [a('cima', 'Vencer en la cima'), '50 la primera vez, 10 después'], [a('ascender', 'Ascender'), '50'], [a('galaxia', 'Calabozos de la GALAXIA'), '2, y 15 cada cinco'], ['Fiestas', 'En la tienda y las misiones de cada una'],
    ]),
    h2('tienda', 'La tienda épica'),
    table(['Qué', '#Precio', 'Qué hace'], G.game.EPIC_SHOP.map(x => [lb(x.icon, x.label), epic(x.price), x.about])),
    h2('otras-compras', 'Qué más se paga con épicas'),
    table(['Qué', '#Precio', 'Qué hace'], [
      [lb('banco', 'Abrir el banco'), epic(G.extras.BANK.price), a('banco', 'Suma experiencia para siempre')], [lb('caballo', 'Ficha de cría'), epic(G.horse.HORSE.pass), 'La próxima cría no cambia el tipo del caballo'],
      ...Object.values(G.game.WORLD).map(w => [lb(w.icon, w.label), epic(G.game.BOON.price), `${w.about}, para todos los que juegan, por ${time(G.game.BOON.ms)}`]),
      ...Object.entries(G.game.PROVOKE).map(([k, price]) => [lb(G.events.EVENTS[k].icon, `Provocar: ${G.events.EVENTS[k].label.toLowerCase()}`), epic(price), 'Empieza ese evento para vos y tus amigos']),
      ['Fondos', '3 a 12', a('personalizar#fondos', 'Los ven tus amigos')], ['Animaciones', '3 a 15', a('personalizar#animaciones', 'Las ven tus amigos')],
    ]),
    h2('en-que', 'En qué gastarlas'),
    ol('<b>El banco</b>, por 2. Es la única compra que rinde para siempre.', '<b>Cajas épicas</b>, por 8, si te falta una fruta o un objeto de monstruo para una pieza clave.', '<b>El Mega refuerzo</b>, por 15, si vas a jugar toda la semana: 25% más de monedas y experiencia en cada pelea.', '<b>Galletas del tiempo</b>, solo cuando tenés muchas esperas largas corriendo a la vez.', 'Lo que se ve, como fondos y animaciones, cuando ya no te falte nada de lo anterior.'),
  ].join('\n'))

page('banco', GRUPO, 'Banco', 'banco', 'mar', () => anim('Loot_moneda', { label: 'Clawd con una moneda' }),
  'Un lugar donde las monedas quietas te dan experiencia.',
  () => {
    const goal = x => 50000 * x * x
    return [
      p(`Abrirlo cuesta ${epic(2)} una sola vez. Desde ahí guardás y sacás lo que quieras, cuando quieras, sin costo.`),
      h2('cuanto', 'Cuánto suma'),
      p('Cuanto más lleno está, más experiencia dan las peleas, hasta 20%. Lo que hace falta para llenarlo depende de tu área: 50.000 por el área al cuadrado.'),
      table(['Área', '#Lleno (20%)', '#A la mitad (10%)'], [1, 3, 5, 8, 10, 15].map(x => [`Área ${x}`, n(goal(x)), n(goal(x) / 2)])),
      p('Al pasar de área la meta sube y el porcentaje baja, aunque no toques nada. Al volver al área 1 después de un viaje, pasa al revés: lo que tenías lo llena de sobra.'),
      tip('Guardar más que la meta no suma nada. Lo guardado tampoco se pierde al viajar en el tiempo, igual que las monedas que llevás encima.'),
      h2('sortija', 'Con la Sortija'),
      p(`La reliquia ${a('reliquias', 'Sortija de monedas')} sube el tope a 30% y le agrega hasta 10% de chance de que los hallazgos salgan dobles.`),
    ].join('\n')
  })

page('cocina', GRUPO, 'Cocina', 'jugo', 'desierto', () => anim('Excited', { clip: 'excitedPick' }),
  'Quince comidas que mejoran a Clawd hasta el próximo viaje en el tiempo.',
  () => {
    const rows = f => [lb(f.icon, `<b>${f.label}</b>`), f.gives, `${items(f.items)}${f.coins ? coins(f.coins) : ''}`]
    const all = Object.entries(G.kitchen.FOODS), of = test => all.filter(([id, f]) => test(id, f)).map(([, f]) => rows(f))
    return [
      p(`Se cocina en el Taller desde el área ${G.game.JUICE.area}. No tiene espera: el único límite son los materiales. Lo que suma dura hasta viajar en el tiempo.`),
      h2('casa', 'El jugo de la casa'),
      table(['Comida', 'Qué hace', 'Lleva'], of(id => id === 'casa')),
      p('Se puede tomar hasta cinco veces, y juntos suman 25 de ataque y 25 de defensa. Es la mejor mejora que hay en el área 5: hacé los cinco antes de ir al dragón.'),
      ex('Los cinco piden 300 manzanas, 25 bananas y 15 zanahorias. Si te sobran troncos, 300 manzanas son 1.200 troncos en el área 5.'),
      h2('fuerza', 'Vida, ataque y defensa'), p('Estas no tienen tope: se pueden repetir todas las veces que quieras.'), table(['Comida', 'Qué hace', 'Lleva'], of((id, f) => id !== 'casa' && (f.life || f.force))),
      h2('niveles', 'Niveles'), table(['Comida', 'Qué hace', 'Lleva'], of((_, f) => f.levels)), p('Rinden más cuanto más alto sea tu nivel, porque suben uno entero cueste lo que cueste.'),
      h2('oficios', 'Oficios'), table(['Comida', 'Qué hace', 'Lleva'], of((_, f) => f.career)), p(`Para quien está cerca de ${a('ascender', 'ascender')} y le falta un oficio.`),
    ].join('\n')
  })

const costOf = c => `${c.items ? items(c.items) : ''}${c.epic ? epic(c.epic) : ''}${c.coins ? coins(c.coins) : ''}${c.potions ? lb('pocion', `${c.potions} poción`) : ''}${c.berries ? lb('cereza', `${c.berries} baya`) : ''}${c.life ? lb('corazon', `${c.life} de vida`) : ''}${lb('frasco', `${c.flasks ?? 1}`)}`
page('alquimia', GRUPO, 'Alquimia', 'matraz', 'vacio', () => anim('Lightbulb', { clip: 'lightbulb' }),
  'Veinticinco pociones que mejoran a Clawd por unas horas.',
  () => [
    p(`Se abre en el área ${G.extras.ALCHEMY.area}. Cada una gasta sus ingredientes y un frasco. Se pueden tener varias distintas a la vez, y todas suman.`),
    h2('frascos', 'De dónde salen los frascos'),
    ul('1 en cada premio del día y 2 en cada premio de la semana.', `En la tienda épica, por ${epic(3)}.`, `En la tienda del ${a('gremio#anillos', 'gremio')} y en la de ${a('onda', 'onda')}.`),
    p('Con cinco premios del día y el de la semana son 7 por semana: alcanza para una poción por día de trabajo y sobra.'),
    ...BREW_TIERS.map((t, i) => h2(`t${i}`, t) + table(['Poción', 'Qué hace', 'Dura', 'Lleva'], Object.entries(BREWS).filter(([, b]) => b.tier === i).map(([id, b]) => [lb(b.icon, `<b>${b.label}</b>`), b.about, id === 'pTiempo' ? 'Hasta viajar' : time(Math.round(b.ms / 60000) * 60000), costOf(b.cost)]))),
    h2('cuales', 'Cuáles preparar'),
    ul('<b>Poción chiquita:</b> un tronco y un pez por 80% más de experiencia durante 2 horas. Nada rinde tanto por tan poco: el único gasto real es el frasco.', '<b>Poción de fuerza</b> al llegar: dura 6 horas y suma en cada trabajo del día.', '<b>Poción de hierro</b> cuando recién pasaste de área y los monstruos te lastiman mucho.', '<b>Poción de monedas épicas</b> si estás juntando para una llave: el doble de monedas y 20% más al vender.', '<b>Poción del tiempo</b> el día antes de viajar, nunca antes.'),
    p('Las del vacío solo se pueden preparar después de haber entrado ahí.'),
  ].join('\n'))
