// Lo que hace Clawd con cada pelota y cada juguete. Cada movimiento da sus cuadros y por dónde va
// el juguete en cada uno (el centro, en píxeles del lienzo; un tercer número es cuál de sus dibujos);
// lo suelta en el primero que no lo dice. El juguete no se dibuja acá: lo pinta touch.tsx, con el color elegido.
export function toyMoves({ blank, dot, rect, C, CW, CH }) {
  const R = Math.round
  const ARM = 3 // de ancho; las patas, 2
  /** Un brazo o una pata: cuadrados de lado `w` de un punto al otro. */
  const limb = (g, [x0, y0], [x1, y1], w, c) => {
    const n = Math.max(1, R(Math.hypot(x1 - x0, y1 - y0)))
    for (let i = 0; i <= n; i++) rect(g, R(x0 + (x1 - x0) * i / n - w / 2), R(y0 + (y1 - y0) * i / n - w / 2), w, w, c)
  }
  /** Hacia `to`, pero no más lejos que `far`: los brazos y las patas de Clawd son cortitos. */
  const short = ([x, y], to, far) => { const d = Math.hypot(to[0] - x, to[1] - y); return d <= far ? to : [x + (to[0] - x) * far / d, y + (to[1] - y) * far / d] }
  /** Clawd mirando a la derecha. `up`: cuánto salta. `arm`, `back`: dónde están las manos de adelante y de atrás. `kick`, `heel`: dónde está el pie de adelante o el de atrás, si no está en el piso. */
  const pose = ({ lean = 0, top = 24, up = 0, shut = false, wide = false, arm, back, kick, heel, chew = false, high = false }, more = () => {}) => {
    const g = blank(), x = 12 + lean, y = top - up, low = 36 - up
    if (back) {
      const over = back[1] < y, from = over ? [Math.max(x + 3, Math.min(x + 9, back[0])), y + 3] : [back[0] < x + 8 ? x + 2 : x + 13, y + 7]
      limb(g, from, short(from, back, over ? 10 : 6), ARM, C.shade)
    }
    const feet = [12, 16, 20, 24]
    feet.forEach((fx, i) => {
      if (i === 0 && heel) return limb(g, [14 + lean, low - 1], short([14 + lean, low - 1], heel, 6), 2, C.shade)
      if (i === 3 && kick) return limb(g, [25 + lean, low - 1], short([25 + lean, low - 1], kick, 9), 2, C.skin)
      const tuck = up > 3 ? 1 : 0
      rect(g, Math.max(x + [0, 4, 8, 12][i], Math.min(x + [2, 6, 10, 14][i], fx + 1 + (up ? lean : 0))) + (wide ? [-2, -1, 1, 2][i] : 0), low - 1, 2, 5 - tuck, i === 0 ? C.shade : C.skin)
    })
    rect(g, x, y, 16, low - y, C.skin)
    rect(g, x, y, 3, low - y, C.shade)
    if (arm) {
      const over = arm[1] < y + 1, from = over ? [Math.max(x + 5, Math.min(x + 14, arm[0])), y + 2] : [x + 15, Math.max(y + 5, Math.min(low - 3, arm[1]))]
      limb(g, from, short(from, arm, over ? 13 : 9), ARM, C.skin)
      if (over) rect(g, R(from[0] - ARM / 2), y - 1, ARM, 1, C.shade)
      else rect(g, x + 16, R(from[1] - ARM / 2), 1, ARM, C.shade)
    }
    for (const ex of [6, 14]) shut ? rect(g, x + ex - 1, y + 4, 3, 1, C.eye) : rect(g, x + ex, y + (high ? 1 : 2), 2, 2, C.eye)
    if (chew) rect(g, x + 13, y + 7, 3, chew === 'open' ? 3 : 1, C.eye)
    more(g)
    return { g, head: [2 * x + 16, y] }
  }
  const star = (x, y, big = true) => g => { rect(g, x - 1, y - 1, 2, 2, C.gemLight); for (const [i, j] of big ? [[-4, 0], [3, 0], [0, -4], [0, 3], [-3, -3], [2, 2], [2, -3], [-3, 2]] : [[-3, 0], [2, 0], [0, -3], [0, 2]]) dot(g, x + i, y + j, C.spark) }
  const crumbs = (x, y, t) => g => [[-1, -1], [1, -1.6], [2, -.6], [-1.8, -.4], [.3, -2]].forEach(([vx, vy], i) => { const cy = R(y + vy * t + .5 * t * t); if (cy < 40) dot(g, R(x + vx * t), cy, i % 2 ? C.wood : C.sparkLight) })
  const glint = (x, y) => g => { dot(g, x, y, C.gemLight); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dot(g, x + i, y + j, C.sparkLight) }
  const both = (...all) => g => all.forEach(f => f?.(g))
  /** Una lista de [postura, dónde va el juguete, adornos, cuántos cuadros dura]. */
  const play = steps => {
    const frames = [], at = []
    for (const [p, where, more, times = 1] of steps) for (let i = 0; i < times; i++) { frames.push(pose(p, more)); at.push(where) }
    const go = at.indexOf(undefined) // `null` es que ya no se ve, pero todavía no terminó
    return { frames, at: at.slice(0, go) }
  }
  const rest = [[{ lean: 1 }], [{ top: 25 }], [{}], [{}]]

  /** La raqueta, con la mano en (hx, hy), apuntando a `deg` (0 adelante, 90 arriba). */
  const racket = (hx, hy, deg) => g => {
    const a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a)
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const dx = x + .5 - hx, dy = y + .5 - hy, u = dx * ux + dy * uy, v = dy * ux - dx * uy
      const oval = ((u - 11) / 5.5) ** 2 + (v / 4.3) ** 2
      if (oval <= 1) dot(g, x, y, oval > .5 ? C.red : (x + y) % 2 ? C.gemLight : C.metal)
      else if (u > -1.5 && u < 6 && Math.abs(v) < 1) dot(g, x, y, C.woodDark)
    }
  }
  const wand = (hx, hy) => g => { rect(g, hx, hy - 1, 5, 1, C.gemDark); for (const [i, j] of [[5, -3], [6, -4], [7, -4], [8, -3], [8, -2], [8, -1], [7, 0], [6, 0], [5, -1]]) dot(g, hx + i, hy + j, C.gem) }

  const MOVES = {
    // la clásica: la levanta con el pie, la cabecea y la manda de un cabezazo
    jueguito: play([
      [{}, [36, 34]], [{ kick: [31, 38] }, [36, 34]], [{ lean: -1, kick: [34, 35] }, [36, 30]], [{ lean: -1, kick: [35, 32], high: true }, [33, 21]], [{ kick: [31, 36], high: true }, [28, 13]],
      [{ high: true }, [23, 10]], [{ high: true, top: 25 }, [20, 14]], [{ top: 27, shut: true }, [20, 21]], [{ top: 23, up: 1, high: true }, [20, 12]], [{ high: true }, [20, 8]], [{ high: true }, [20, 9]], [{ high: true, top: 25 }, [20, 14]],
      [{ top: 28, lean: -2, shut: true }, [19, 22]], [{ top: 26, lean: -2 }, [20, 19]], [{ top: 23, lean: 2, up: 2, shut: true }, [28, 16]], [{ top: 24, lean: 4, up: 2, shut: true }, , star(33, 18)], [{ lean: 3, top: 25 }], ...rest]),
    // fútbol: toma carrera, estira la pierna atrás y le pega
    patada: play([
      [{}, [37, 34]], [{ lean: -2 }, [37, 34]], [{ lean: -3, back: [6, 26] }, [37, 34]], [{ lean: -1, heel: [9, 36], arm: [30, 27] }, [37, 34]], [{ lean: 1, heel: [6, 33], arm: [32, 24], back: [8, 28] }, [37, 34], , 2],
      [{ lean: 0, kick: [27, 38], back: [7, 24] }, [37, 34]], [{ lean: -2, kick: [34, 35], back: [5, 22], shut: true }, [38, 33], star(36, 31)],
      [{ lean: -3, kick: [37, 29], back: [5, 20], shut: true }, , star(37, 27, false)], [{ lean: -3, kick: [37, 27], back: [5, 21] }], [{ lean: -3, kick: [36, 28], back: [6, 22] }], [{ lean: -2, kick: [33, 33] }], [{ lean: -1, kick: [29, 38] }], ...rest]),
    // básquet: la pica dos veces, se agacha y tira en salto
    tiro: play([
      [{ top: 26, arm: [33, 31] }, [36, 34]], [{ arm: [33, 24] }, [35, 30]], [{ arm: [33, 21] }, [36, 27]], [{ arm: [33, 24] }, [36, 30]], [{ top: 25, arm: [33, 27] }, [36, 34]], [{ arm: [33, 24] }, [36, 30]], [{ arm: [33, 20] }, [36, 26]], [{ arm: [33, 21] }, [36, 27]], [{ arm: [33, 24] }, [36, 30]], [{ top: 25, arm: [33, 27] }, [36, 34]], [{ arm: [33, 24] }, [36, 29]],
      [{ arm: [33, 26] }, [35, 25]], [{ top: 26, arm: [31, 24], high: true }, [32, 18]], [{ top: 28, arm: [28, 23], back: [18, 22], high: true }, [25, 16]], [{ top: 28, arm: [28, 23], back: [18, 22], high: true }, [25, 16]],
      [{ top: 24, up: 3, arm: [28, 15], back: [20, 16], high: true }, [25, 9]], [{ top: 23, up: 6, arm: [28, 11], back: [21, 13], high: true }, [26, 5]], [{ top: 23, up: 8, arm: [29, 9], high: true }, [27, 3], , 2], [{ top: 23, up: 8, arm: [32, 8], high: true }, [32, 1]],
      [{ top: 23, up: 7, arm: [34, 9], high: true }], [{ top: 23, up: 4, arm: [34, 12], high: true }], [{ top: 26, arm: [33, 19], high: true }, , , 2], [{ arm: [32, 24], high: true }], ...rest]),
    // vóley: se la tira a sí mismo, salta y la remata
    remate: play([
      [{ top: 27, lean: 1, arm: [33, 33] }, [36, 34]], [{ top: 26, arm: [33, 30] }, [35, 27]], [{ arm: [32, 24], high: true }, [34, 18]], [{ top: 23, arm: [31, 18], high: true }, [33, 11]], [{ arm: [30, 20], high: true }, [33, 5]], [{ top: 25, high: true, back: [8, 28] }, [33, 1]], [{ top: 28, high: true, back: [6, 29], arm: [30, 30] }, [33, -1], , 2],
      [{ top: 26, high: true, up: 2, back: [7, 26], arm: [31, 20] }, [33, 0]], [{ top: 23, high: true, up: 6, arm: [12, 10], back: [6, 22], lean: -1 }, [33, 2]], [{ top: 23, up: 9, arm: [10, 8], back: [28, 16], lean: -2, high: true }, [33, 5]], [{ top: 23, up: 10, arm: [10, 7], lean: -2, high: true }, [33, 7]], [{ top: 23, up: 10, arm: [19, 4], lean: 0 }, [33, 8]], [{ top: 23, up: 10, arm: [29, 6], lean: 2, shut: true }, [34, 9], star(32, 8)], [{ top: 23, up: 9, arm: [32, 10], lean: 3, shut: true }, [37, 10]],
      [{ top: 23, up: 7, arm: [32, 20], lean: 3 }], [{ top: 24, up: 3, arm: [30, 28], lean: 2 }], [{ top: 27, arm: [30, 34], lean: 1, wide: true }], [{ top: 26, lean: 1 }], ...rest]),
    // tenis: la pica, lleva la raqueta atrás y le pega de lleno
    raqueta: play([
      [{ arm: [31, 29] }, [38, 34], racket(31, 29, 60)], [{ arm: [30, 31] }, [38, 34], racket(30, 31, 15)], [{ top: 25, arm: [30, 33] }, [39, 34], racket(30, 33, -5)], [{ arm: [30, 28] }, [40, 26], racket(30, 28, 20)], [{ arm: [31, 25] }, [41, 19], racket(31, 25, 50)], [{ lean: -1, arm: [27, 22], high: true }, [41, 14], racket(27, 21, 90)], [{ lean: -2, arm: [21, 18], high: true }, [41, 11], racket(21, 18, 108)], [{ lean: -3, top: 25, arm: [16, 19], high: true }, [41, 11], racket(16, 19, 128), 2], [{ lean: -3, top: 25, arm: [16, 19] }, [41, 14], racket(16, 19, 132)], [{ lean: -3, top: 25, arm: [16, 19] }, [41, 18], racket(16, 19, 128)],
      [{ lean: 0, arm: [24, 18] }, [41, 23], racket(24, 17, 95)], [{ lean: 1, arm: [30, 24], shut: true }, [42, 25], racket(30, 24, 25)], [{ lean: 1, arm: [30, 27], shut: true }, [43, 26], both(racket(30, 27, 0), star(42, 26))],
      [{ lean: 2, arm: [30, 29] }, , racket(30, 29, -25)], [{ lean: 3, arm: [29, 28], top: 25 }, , racket(29, 27, 50), 2], [{ lean: 1, arm: [30, 27] }, , racket(30, 26, 70)], [{ arm: [30, 28] }, , racket(30, 28, 75), 3]]),
    // playa: la alza con los dos brazos, se hamaca y la lanza
    lanzar: play([
      [{ top: 27, lean: 1, arm: [32, 34] }, [36, 32]], [{ top: 26, lean: 1, arm: [32, 31], back: [28, 34] }, [35, 28]], [{ arm: [32, 24], back: [27, 27] }, [33, 19]], [{ top: 23, arm: [27, 18], back: [16, 18], high: true }, [24, 11]], [{ top: 23, arm: [26, 17], back: [14, 17], high: true }, [20, 9], , 2],
      [{ lean: 1, top: 24, arm: [28, 17], back: [16, 17], high: true }, [22, 10], , 2], [{ lean: -1, top: 24, arm: [25, 17], back: [13, 17], high: true }, [18, 10], , 2], [{ lean: -3, top: 26, arm: [22, 19], back: [9, 19], high: true }, [14, 12], , 2],
      [{ lean: 0, top: 23, up: 2, arm: [27, 14], back: [17, 14] }, [22, 6]], [{ lean: 3, top: 23, up: 3, arm: [32, 12], back: [24, 11], shut: true }, [30, 6]],
      [{ lean: 4, top: 23, up: 2, arm: [35, 17], back: [30, 14], shut: true }], [{ lean: 4, top: 25, arm: [35, 22], back: [32, 21] }], [{ lean: 2, top: 25, arm: [33, 25] }], ...rest]),
    // el ovillo: le da zarpazos, como un gato
    zarpazo: play([
      [{ top: 27, lean: 1 }, [36, 34]], [{ top: 28, lean: 1, arm: [31, 25] }, [36, 34]], [{ top: 28, lean: 1, arm: [32, 22] }, [36, 34]], [{ top: 28, lean: 2, arm: [35, 28] }, [37, 34]], [{ top: 28, lean: 2, arm: [36, 32] }, [38, 34]], [{ top: 28, lean: 1, arm: [32, 25] }, [36, 34]], [{ top: 28, lean: 1, arm: [32, 22] }, [35, 34]], [{ top: 28, lean: 2, arm: [35, 28] }, [36, 34]], [{ top: 28, lean: 2, arm: [36, 32] }, [38, 34]],
      ...[-1, 1, -1, 1].map(w => [{ top: 29, lean: w - 1, arm: [29 + w, 35] }, [37, 34]]), [{ top: 27, lean: -1, arm: [26, 19] }, [37, 34]], [{ top: 27, lean: 0, arm: [30, 20] }, [37, 34]], [{ top: 28, lean: 3, arm: [37, 27], shut: true }, [37, 34]], [{ top: 28, lean: 4, arm: [39, 33], shut: true }, [40, 33], star(37, 30, false)],
      [{ top: 28, lean: 4, arm: [38, 35] }, , , 2], [{ top: 27, lean: 2, arm: [33, 34] }], ...rest]),
    // boliche: la lleva bien atrás y la suelta rozando el piso
    bolos: play([
      [{ top: 27, lean: 2, arm: [34, 33] }, [36, 34]], [{ top: 27, lean: 2, arm: [34, 33] }, [36, 34]], [{ top: 25, arm: [32, 28] }, [35, 28]], [{ arm: [31, 25] }, [35, 24], , 3], [{ lean: 0, arm: [28, 30] }, [32, 30]], [{ lean: 1, top: 25, arm: [22, 34] }, [22, 34]], [{ lean: 2, top: 26, arm: [12, 32] }, [10, 31]], [{ lean: 3, top: 26, arm: [8, 26] }, [5, 25], , 2],
      [{ lean: 3, top: 27, arm: [12, 32] }, [9, 31]], [{ lean: 4, top: 28, arm: [22, 35], heel: [7, 37] }, [21, 34]], [{ lean: 5, top: 29, arm: [32, 35], heel: [5, 37], shut: true }, [32, 34]], [{ lean: 5, top: 29, arm: [37, 34], heel: [4, 36] }, [39, 34]],
      [{ lean: 5, top: 28, arm: [38, 28], heel: [4, 35] }], [{ lean: 5, top: 28, arm: [38, 23], heel: [4, 35] }, , , 3], [{ lean: 3, top: 27, arm: [34, 25], heel: [9, 38] }], ...rest]),
    // la bola de disco: la alza en una mano y baila debajo
    disco: play([
      [{ top: 27, lean: 1, arm: [33, 33] }, [36, 34]], [{ top: 25, arm: [32, 26] }, [34, 22]], [{ arm: [29, 18], high: true }, [29, 11]],
      ...Array.from({ length: 18 }, (_, i) => { const s = [2, 2, 1, -2, -2, -1][i % 6], d = i % 3 === 1; return [{ lean: s, top: d ? 26 : 24, arm: [24 + s, 17], back: i % 6 < 3 ? [5, 24] : [7, 31], high: true, wide: d }, [24 + s, d ? 11 : 10], i % 2 ? glint(...[[6, 10], [40, 14], [10, 4], [43, 5], [4, 18], [38, 22]][(i >> 1) % 6]) : undefined] }),
      [{ lean: -2, top: 26, arm: [18, 18], high: true }, [16, 12]], [{ lean: 1, top: 23, up: 2, arm: [28, 13] }, [28, 7]], [{ lean: 3, top: 23, up: 3, arm: [34, 13], shut: true }, [36, 9]],
      [{ lean: 3, top: 24, up: 1, arm: [36, 20] }], [{ lean: 3, top: 25, arm: [35, 25] }], ...rest]),
    // el globo: lo levanta despacito y lo empuja para arriba
    toque: play([
      [{ top: 27, lean: 2, arm: [33, 34] }, [36, 31]], [{ top: 26, lean: 1, arm: [33, 32], high: true }, [35, 27]], [{ arm: [32, 26], high: true }, [34, 20]], [{ top: 25, arm: [31, 24], high: true }, [33, 17]], [{ top: 28, arm: [31, 26], back: [20, 26], high: true }, [32, 18], , 2], [{ top: 23, up: 3, arm: [32, 16], high: true }, [32, 9]], [{ top: 23, up: 6, arm: [32, 10], high: true }, [32, 3]], [{ top: 23, up: 7, arm: [32, 7], high: true }, [32, 0], star(32, 7, false)],
      [{ top: 23, up: 6, arm: [32, 9], high: true }], [{ top: 23, up: 3, arm: [32, 14], high: true }], [{ top: 26, arm: [31, 20], high: true }], [{ arm: [30, 22], high: true }], [{ high: true }, , , 3]]),
    // el avión: lo levanta, apunta dos veces y lo lanza
    avion: play([
      [{ top: 28, lean: 2, arm: [34, 36] }, [37, 36]], [{ top: 27, lean: 2, arm: [34, 34] }, [37, 33]], [{ arm: [32, 26] }, [36, 24], , 2], [{ arm: [30, 19] }, [33, 16]], [{ arm: [28, 18], lean: -1 }, [31, 15]],
      ...[-2, -3, -3, -1, 0, 0, -2, -3].map(s => [{ lean: s, arm: [26 + s, 18], back: [34 + s, 26] }, [29 + s, 14]]), [{ lean: -4, top: 25, arm: [18, 17], heel: [9, 38] }, [20, 13], , 2],
      [{ lean: 0, top: 23, arm: [27, 15] }, [30, 11]], [{ lean: 3, top: 23, up: 1, arm: [35, 17], heel: [9, 35] }, [40, 13]],
      [{ lean: 4, top: 24, arm: [38, 20], heel: [7, 34] }, , , 2], [{ lean: 4, top: 24, arm: [38, 23], heel: [8, 35], high: true }, , , 2], [{ lean: 2, arm: [33, 26], high: true }], [{ high: true, lean: 1 }, , , 2], [{}]]),
    // la galletita: la levanta, se la lleva a la boca y la termina en tres mordiscos
    comer: play([
      [{ top: 28, lean: 2, arm: [33, 34] }, [36, 34]], [{ top: 27, lean: 1, arm: [33, 32], back: [30, 34] }, [35, 30]], [{ arm: [32, 28] }, [34, 25]], [{ arm: [32, 28], back: [28, 31], high: true }, [33, 24], glint(39, 19), 2], [{ arm: [32, 28], high: true }, [33, 24], glint(40, 27), 2],
      ...[0, 1, 2].flatMap(n => [
        [{ arm: [31, 31], chew: 'open', top: 23 }, [32 - n, 28, n]], [{ arm: [31, 31], chew: 'open', top: 23, lean: 1 }, [31 - n, 29, n]],
        ...(n < 2 ? [[{ arm: [32, 32], chew: true, top: 25, shut: true }, [33, 30, n + 1], crumbs(31, 30, 1)], [{ arm: [32, 32], chew: true, top: 24, shut: true }, [33, 29, n + 1], crumbs(31, 30, 2)], [{ arm: [32, 32], chew: true, top: 25, shut: true }, [33, 30, n + 1], crumbs(31, 30, 3)], [{ arm: [32, 32], top: 24, chew: true }, [33, 29, n + 1], crumbs(31, 30, 4)]] : []),
      ]),
      ...[1, 2, 3, 4, 5, 6, 7, 8].map(t => [{ chew: true, shut: true, top: 24 + t % 2, arm: t < 5 ? [29, 31] : undefined }, null, crumbs(29, 31, t)]),
      [{ top: 23, up: 2, shut: true, arm: [31, 16], back: [9, 16] }], [{ top: 23, up: 4, shut: true, arm: [32, 13], back: [8, 14] }], [{ top: 23, up: 2, shut: true, arm: [31, 16], back: [9, 16] }], [{ top: 25, shut: true }],
      [{ shut: true, arm: [27, 32] }, , , 2], [{ shut: true, top: 25, arm: [24, 32] }, , , 2], [{ shut: true, arm: [27, 32] }, , , 2], [{}, , , 2]]),
    // las burbujas: sopla por el aro y después las revienta de a una
    burbujas: play([
      [{ top: 28, lean: 2, arm: [33, 34] }, [36, 34]], [{ top: 26, lean: 1, arm: [33, 31] }, [35, 29]], [{ arm: [32, 28] }, [35, 25], , 2], [{ arm: [31, 30], top: 25 }, [34, 28], wand(30, 25)], [{ arm: [30, 29], top: 23, lean: -1 }, [34, 28], wand(29, 26)], [{ arm: [30, 29], top: 23, lean: -2 }, [34, 28], wand(28, 27), 2],
      ...Array.from({ length: 12 }, (_, i) => [{ arm: [31, 30], lean: 1, top: 24 + (i >> 1) % 2, shut: true, chew: true }, , wand(31, 31)]), [{ high: true }, , , 3],
      [{ top: 27, high: true, arm: [30, 27] }], [{ top: 23, lean: 2, arm: [35, 18], up: 2, high: true }, , star(37, 15)], [{ top: 23, lean: 2, arm: [35, 18], up: 1, high: true }, , star(37, 15, false)], [{ high: true, top: 25 }, , , 2],
      [{ top: 28, high: true, arm: [28, 26] }], [{ top: 23, up: 5, arm: [27, 10], high: true }, , star(28, 8)], [{ top: 23, up: 6, arm: [27, 10], high: true }, , star(28, 8, false)], [{ top: 23, up: 3, high: true }], [{ top: 26 }, , , 2],
      [{ lean: -2, top: 26, arm: [24, 22] }], [{ lean: 4, top: 25, arm: [39, 26], heel: [8, 36] }, , star(42, 25)], [{ lean: 4, top: 25, arm: [39, 26], heel: [8, 36] }, , star(42, 25, false)], [{ lean: 2, top: 25 }], [{ shut: true, top: 23, up: 2 }], [{ shut: true, top: 23, up: 3 }], [{ shut: true, top: 25 }], [{}, , , 2]]),
    // el láser: se agazapa, menea la cola y salta; cuando cae, ya no está
    acecho: play([
      [{ top: 26, lean: 1 }, [37, 38]], [{ top: 28, lean: 1 }, [37, 38]], ...[-1, 0, 1, 0, -1, 0, 1, 0].map(w => [{ top: 30, lean: w - 1, arm: [29 + w, 36] }, [37, 38]]), [{ top: 30, lean: -3, arm: [26, 36] }, [37, 38]],
      [{ top: 25, lean: 1, up: 5, arm: [33, 20], back: [28, 22], heel: [6, 32] }, [37, 38]], [{ top: 25, lean: 4, up: 6, arm: [38, 24], back: [34, 25], heel: [8, 31] }, [37, 38]],
      [{ top: 29, lean: 5, arm: [38, 36], back: [35, 37], heel: [6, 38], shut: true }, , star(40, 35)], [{ top: 29, lean: 5, arm: [38, 36], heel: [6, 38] }, , , 3], [{ top: 28, lean: 4, arm: [36, 33], high: true }], [{ top: 26, lean: 1 }], [{ lean: -1 }], [{}]]),
    // los fuegos: prende la mecha, se aleja y festeja cada explosión
    mecha: play([
      [{ top: 25 }, [37, 33]], [{ top: 27, lean: 1, arm: [31, 34] }, [37, 33], glint(34, 33)], ...[0, 1, 2, 3, 4].map(i => [{ top: 28, lean: 2, arm: [33, 36] }, [37, 33], i % 2 ? star(37, 38, false) : glint(36, 38)]),
      [{ top: 26, lean: -1 }, [37, 33], glint(37, 38)], [{ top: 25, lean: -4, up: 2 }, [37, 33], star(37, 38, false)], [{ top: 27, lean: -5, arm: [24, 24], back: [6, 24], shut: true }, [37, 33], glint(37, 38), 3], [{ top: 28, lean: -5, arm: [24, 25], back: [6, 25], shut: true }, [37, 33], star(37, 38), 3],
      [{ top: 27, lean: -5, high: true, arm: [24, 25] }, , , 3], [{ top: 25, lean: -4, high: true }, , , 3],
      ...Array.from({ length: 24 }, (_, i) => { const t = i % 6, up = [0, 3, 5, 5, 3, 0][t]; return [{ lean: -4, top: t === 0 || t === 5 ? 26 : 23, up, arm: [25, 21 - up], back: [6, 21 - up], high: true, shut: i % 12 > 8 }] }), [{ lean: -2 }], [{}]]),
  }
  return MOVES
}
