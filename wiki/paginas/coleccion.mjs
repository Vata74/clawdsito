import { a, anim, big, Cap, care, cmd, coins, epic, ex, figures, h2, h3, ic, item, items, lb, n, ol, p, page, pc, range, table, time, tip, ul, backdrop } from '../base.mjs'
import { CLIPS, G } from '../juego.mjs'
const GRUPO = 'Colección'
const { CUPS, CUP_KINDS, CUP_PAY, CUPS_ALL } = G.cups

page('logros', GRUPO, 'Logros y títulos', 'copa', 'desierto', () => anim('Confetti', { clip: 'confettiCine', hat: 'crown', label: 'Clawd festejando' }),
  'Ochenta y seis metas de cinco escalones. Son la mayor fuente de monedas épicas.',
  () => [
    p(`Hay ${CUPS_ALL} logros en total. Se cobran en Colección, y cada escalón paga más que el anterior: ${CUP_PAY.join(', ')} monedas épicas. Cobrarlos todos son ${n(Object.keys(CUPS).length * CUP_PAY.reduce((x, y) => x + y))}.`),
    p('Terminar los cinco escalones da además un título para mostrar debajo de tu nombre.'),
    tip('Los tres primeros escalones de casi todo salen solos en las primeras semanas. Pasá a cobrarlos cada tanto: no se acreditan hasta que los tocás.'),
    ...CUP_KINDS.map((k, i) => h2(`l${i}`, k) + table(['Logro', 'Escalones', 'Título'], Object.values(CUPS).filter(c => c.kind === k).map(c => [lb(c.icon, c.label), c.steps.map(s => big(s)).join(', '), c.title]))),
    h2('insignias', 'Las insignias de logros'), p(`Cobrar muchos da ${a('insignias#de-logros', 'insignias')} propias.`),
  ].join('\n'))

const B = Object.entries(G.flair.BADGES)
const badges = test => `<div class="insignias">${B.filter(([id]) => test(id)).map(([, b]) => `<div>${ic(b.icon, 40)}<b>${b.label}</b><span>${b.how}</span></div>`).join('')}</div>`
page('insignias', GRUPO, 'Insignias', 'medalla', 'noche', () => anim('Pointing', { label: 'Clawd señalando' }),
  'Los dibujitos al lado de tu nombre. Qué significa cada uno y cómo se consigue.',
  () => [
    p(`Se eligen en ${a('personalizar', 'Personalizar')} y las ven tus amigos. Se muestran tres a la vez, o cinco con un caballo de rango 10. En el juego, pasando el mouse por encima de la de un amigo, dice cuál es.`),
    h2('de-juego', 'Por jugar'), badges(id => !/^(onda|logros)\d/.test(id) && !['amor', 'aniversario', 'caballos', 'pascua', 'amistad', 'verano', 'reyplaya', 'primavera', 'brujas'].includes(id)),
    h2('de-logros', 'Por logros cobrados'), p('Van subiendo: cintas, roseta, escudo, trofeo, corona y diamante.'), badges(id => /^logros\d/.test(id)),
    h2('onda', 'Por onda'), p(`Son anteojos, cada vez más llamativos. La ${a('onda', 'onda')} no se gasta, así que una vez conseguidas quedan.`), badges(id => /^onda\d/.test(id)),
    h2('de-fiestas', 'De las fiestas'), p(`Cada una se consigue solo durante su ${a('calendario', 'fiesta')}.`), badges(id => ['amor', 'aniversario', 'caballos', 'pascua', 'amistad', 'verano', 'reyplaya', 'primavera', 'brujas'].includes(id)),
  ].join('\n'))

const toyPic = id => G.toys.toySvg(id).replace('<svg ', '<svg width="26" height="26" aria-hidden="true" ')
const hats = Object.entries(G.looks.HAT_LIST)
const hatPic = id => anim('Waving', { clip: 'wave', hat: id, still: true, label: G.looks.HAT_LIST[id].label })
page('personalizar', GRUPO, 'Sombreros, fondos y animaciones', 'corazon', 'rosa', () => anim('DancingHappy', { hat: 'tophat', label: 'Clawd con galera' }),
  'Todo lo que cambia cómo se ve Clawd. No cambia los números, y lo ven tus amigos.',
  () => [
    h2('comprar', 'Sombreros que se compran'), figures(hats.filter(([, h]) => h.price !== undefined).map(([id, h]) => [hatPic(id), h.label, h.price ? `${n(h.price)} monedas` : 'Gratis'])),
    h2('ganar', 'Sombreros que se ganan'), figures(hats.filter(([, h]) => h.goal).map(([id, h]) => [hatPic(id), h.label, h.goal.text])),
    h2('fondos', 'Fondos'), p('Se ven detrás de Clawd en tu perfil y, más suaves, arriba del chat.'),
    figures(Object.entries(G.flair.BACKS).map(([id, b]) => [backdrop(id, anim('Waving', { clip: 'wave', still: true, label: b.label })), b.label, `${b.price} épicas`])),
    h2('animaciones', 'Animaciones'), p('La que ven tus amigos cuando abren tu perfil.'),
    figures(Object.values(G.flair.DANCES).map(d => [CLIPS[d.clip] ? anim('', { clip: d.clip, label: d.label }) : anim('BreakDancing', { label: d.label }), d.label, `${d.price} épicas`])),
    h2('juguetes', 'Pelotas y juguetes'), p('Lo que sale al hacer clic al lado de Clawd, o con /pelota. Cada uno se compra una vez y trae todos sus colores. En el menú, Probar tira uno sin comprarlo.'),
    figures(Object.entries(G.toys.TOYS).map(([id, t]) => [t.looks.map((_, i) => toyPic(`${id}:${i}`)).join(' '), t.label, `${t.epic ? `${t.epic} épicas` : t.coins ? `${n(t.coins)} monedas` : 'Gratis'}. ${t.about}`])),
    h2('color', 'El color'), p('El primer cambio es gratis. Después cuesta 500 monedas por el área al cuadrado. Se puede elegir cualquiera que no sea demasiado oscuro.'),
    `<div class="colores">${G.looks.SWATCHES.map(c => `<span style="background:${c}" title="${c}"></span>`).join('')}</div>`,
  ].join('\n'))

const C = G.cards, FD = G.finds
page('cartas', GRUPO, 'Cartas, baraja y mano del día', 'carta', 'mar', () => anim('Pointing', { label: 'Clawd mostrando una carta' }),
  'El álbum de monstruos, la baraja que se arma con las repetidas y una mano de póker por día.',
  () => [
    h2('album', 'El álbum'), p(`Son ${FD.CARDS_ALL} cartas. Cada monstruo que vencés puede dejar la suya: ${pc(FD.FIND.cazar)} al cazar y ${pc(FD.FIND.aventura)} en la aventura. <b>Completar las cinco de un área suma 2% de monedas al pelear</b>, para siempre. Con las quince son 30%.`),
    table(['Las otras series', 'De dónde salen', '#Cartas'], FD.EXTRAS.map(s => [lb(s.icon, s.label), s.how, s.cards.length])),
    p(`Si te falta una sola de un área, está en la tienda del ${a('gremio#anillos', 'gremio')}, por 15 anillos.`),
    h2('rarezas', 'Las rarezas'), `<p class="rarezas">${C.RARITIES.map(r => `<span style="--c:${r.color}">${r.label}</span>`).join('')}</p>`,
    h2('baraja', 'La baraja'), p(`Las repetidas no sobran: ${C.FORGE} de la misma rareza hacen una carta de póker. Cuanto más rara, más alta suele ser. La baraja completa tiene 52.`),
    h2('mano', 'La mano del día'), p('Una por día. Empezás con dos cartas y en cada turno llega otra, hasta cinco. Antes de cada una podés cambiar una de las que tenés.'),
    p(`Lo que cobrás depende de cuántas de esas cinco estén en tu baraja: ${[0, 1, 2, 3, 4, 5].map(k => `${pc(C.shareOf(k, 0), 0)} con ${k}`).join(', ')}.`),
    table(['Mano', 'Qué es', '#Monedas (por área al cuadrado)', '#Épicas', 'Cajas y anillos', '#Cartas redondas'], Object.values(C.HANDS).map(h => [h.label, h.how, n(h.prize.coins * C.HAND.coins), h.prize.epic ?? '', `<span class="cosas">${h.prize.box4 ? item('caja4', h.prize.box4) : ''}${h.prize.box3 ? item('caja3', h.prize.box3) : ''}${h.prize.rings ? lb('anillo', String(h.prize.rings)) : ''}</span>`, h.prize.rounds < 1 ? pc(h.prize.rounds) : h.prize.rounds ?? ''])),
    tip('Con pocas cartas en la baraja, buscá pares y tríos. Cambiar para perseguir una escalera casi nunca sale: hacen falta cinco cartas exactas y se pueden cambiar solo tres.'),
    h2('redondas', 'Las cartas redondas'), p(`Usar una da ${time(C.ROUND.ms)} en los que cazar, la aventura, trabajar, plantar y entrenar casi no esperan, y hay cuatro veces y media más cajas y hallazgos. Mientras dura no se puede pelear con dragones, usar el caballo ni jugar cartas.`),
    p(`También se puede gastar de una vez en ${C.ROUND.auto.aventura} aventuras o ${C.ROUND.auto.trabajo} trabajos.`),
  ].join('\n'))

page('artefactos', GRUPO, 'Artefactos', 'engranaje', 'volcan', () => anim('Lightbulb', { clip: 'lightbulb' }),
  'Seis objetos que mejoran algo para siempre. Cada uno se arma con tres piezas.',
  () => [
    table(['Artefacto', 'Qué da'], Object.entries(FD.ARTIFACTS).map(([, x]) => [`<b>${x.label}</b>`, x.gives])),
    h2('piezas', 'De dónde salen las piezas'), table(['Haciendo esto', '#Chance'], [['Aventura', pc(FD.FIND.piece.aventura)], ['Cobrar una misión', pc(FD.FIND.piece.mision)], ['Vencer a un dragón', pc(FD.FIND.piece.dragon)]]),
    p(`La pieza es de cualquiera de los que te faltan. Son ${FD.PIECES * FD.ARTIFACT_NAMES.length} en total, y no se pierden al viajar en el tiempo.`),
    ex('Con cuatro aventuras y dos misiones por día sale, en promedio, una pieza cada tres días. Los seis artefactos llevan unas siete semanas.'),
  ].join('\n'))

page('reliquias', GRUPO, 'Reliquias', 'anteojos', 'vacio', () => anim('Thinking', { clip: 'thinking' }),
  'Trece piezas únicas, más difíciles que los artefactos. Cada parte sale de un lugar distinto.',
  () => [
    p('En el juego se ve qué partes te faltan, pero no de dónde salen. Acá está todo.'),
    ...Object.entries(G.relics.RELICS).filter(([, r]) => !r.feast).map(([id, r]) => h2(id, r.label) + p(`<b>${r.gives}.</b>`) + ul(r.parts)),
    h2('de-fiesta', 'Las de fiesta'), p('Solo se pueden buscar durante su fiesta, pero lo que juntaste queda para el año siguiente.'),
    table(['Reliquia', 'Fiesta', 'Qué da', 'Sus partes'], Object.values(G.relics.RELICS).filter(r => r.feast).map(r => [r.label, { brujas: 'Brujas', navidad: 'Navidad', verano: 'Verano', amor: 'Enamorados', pascua: 'Pascua' }[r.feast], r.gives, `<ul>${r.parts.map(x => `<li>${x}</li>`).join('')}</ul>`])),
    h2('trueque', 'El trueque del día'), p(`Lo abre la Galera, en el Taller. Hay uno distinto cada día, y se puede hacer ${G.relics.barterMost(0)} veces, más 2 por cada viaje.`),
    table(['Das', 'Te dan'], G.relics.BARTERS.map(b => [item(b.give, b.n), item(b.get, b.m)])),
    h2('chances', 'Las más fáciles y las más difíciles'), ul('<b>Galera y Sartén de oro</b> salen jugando normal, sin buscarlas.', '<b>Llave maestra:</b> la parte de encantar sale mucho más con las formas caras: 3% al Refinar, 10% al Transmutar y 30% al Trascender.', '<b>Pico brillante:</b> cada monstruo brillante aparece 6% de las veces que cazás al primero de su par de áreas. Podés volver a las áreas anteriores a buscarlo.', '<b>Tomo del vacío:</b> es la más larga, porque pide llegar al calabozo 20 de la GALAXIA.'),
  ].join('\n'))

const out = r => [r.text, r.levels && (Math.abs(r.levels) === 1 ? (r.levels > 0 ? 'Sube un nivel.' : 'Pierde un nivel.') : `Sube ${r.levels} niveles.`), r.life && (r.life <= -1 ? 'Queda con 1 de vida.' : `Pierde ${pc(-r.life)} de la vida.`), r.enchant && `La pieza queda con ${G.world.ENCHANTS[r.enchant - 1][0]}.`, r.heart && `${r.heart > 0 ? 'Suma' : 'Pierde'} ${Math.abs(r.heart)} de vida.`, r.some && `De ${r.some[1]} a ${r.some[2]}: ${G.world.nameOfItem(r.some[0]).toLowerCase()}.`, r.items && items(r.items), r.perTravel && 'Más cantidad con cada viaje.', r.career && `${r.career[1]} puntos de ${G.careers.CAREERS[r.career[0]].label}.`].filter(Boolean).join(' ')
page('rarezas', GRUPO, 'Cosas raras', 'mision', 'vacio', () => anim('Dizzy', { label: 'Clawd mareado' }),
  'Muy de vez en cuando pasa algo inesperado, y hay que elegir. Estas son todas y qué conviene.',
  () => [
    p(`Aparecen solas mientras jugás. Hay ${time(G.odd.ODD_MS)} para contestar, y si no, no pasa nada.`),
    ...Object.entries(G.odd.ODDITIES).map(([id, o]) => h2(id, o.label) + p(`<i>${o.text}</i> Desde el área ${o.area}, ${({ cazar: 'al cazar', abrir: 'al abrir cajas', curar: 'al curarse', encantar: 'al encantar', cultivar: 'al plantar', trabajar: 'al trabajar' })[o.from]}: ${pc(o.chance)}.`)
      + table(['Elegir', '#Sale bien', 'Si sale bien', 'Si no'], o.choices.map(c => [c.label, pc(c.chance, 0), out(c.good), c.chance < 1 ? out(c.bad) : ''])) + p(`<b>Conviene:</b> ${{ horda: 'pelear, si tenés más de la mitad de la vida. Un nivel vale más que unos ojos, salvo que te falten para una receta.', trabada: 'pelear. Son 400 puntos de Cajero, lo que darían cuatro cajas extremas. Si ya lo tenés en 100, llorar.', pocima: 'llorar. Pelear es ganar o perder un nivel con la misma chance, y perderlo borra además la experiencia que llevabas.', brillo: 'encantar de nuevo. Si falla solo perdés vida, que se arregla con una poción. Si sale, es el encantamiento más alto que hay sin viajar, y normalmente cuesta doscientos intentos.', brote: 'pelear. Si pierde te quedás igual con la semilla, y una de cada veinte son veinte niveles.', cofre: 'pelear. Sale siempre, y da cinco veces más rubíes que dormir al lado.' }[id]}`)),
  ].join('\n'))
