/** Dibuja en la página los árboles que devuelve el plugin (Box, Text, Svg, Button…), cambiando solo lo que cambió. */
export type Nodo = { type: string; props: Record<string, any>; key?: string; children: (Nodo | string)[] }
type Pieza = (props: any, surface: any) => any

export const COL = 8.4 // lo que mide una columna y una línea en la app de escritorio
export const LINEA = 20
const PASO: Record<string, number> = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 }
const LETRA: Record<string, string> = { caption: '11.5px', footnote: '13px', body: '15px', heading: '18px', title: '22px' }
const PESO: Record<string, string> = { regular: '400', medium: '500', semibold: '600', bold: '700' }

const plano = (list: any[], out: (Nodo | string)[] = []) => {
  for (const it of list) {
    if (it === null || it === undefined || it === false || it === true || it === '') continue
    if (Array.isArray(it)) plano(it, out)
    else out.push(typeof it === 'object' ? it : String(it))
  }
  return out
}
export function h(type: any, props: any, ...children: any[]): Nodo {
  const { key, children: own, ...rest } = props ?? {}
  return { type, props: rest, key, children: plano(children.length ? children : own === undefined ? [] : [own]) }
}
export const ELEMENTOS = Object.fromEntries(['Box', 'Text', 'Svg', 'Button', 'Input', 'Link', 'Client', 'Progress', 'Image', 'Raster'].map(n => [n, n]))

const tono = (c: string) => (/^[a-z]+$/i.test(c) ? `var(--${c})` : c)
const medida = (v: unknown, unit: number) => (typeof v === 'number' ? `${v * unit}px` : typeof v === 'string' ? (v in PASO ? `${PASO[v]}px` : v) : '')

/** Los dibujos van como imagen, así nada de lo que traen llega a la página. Los mismos se reusan. */
const fotos = new Map<string, string>()
function foto(source: string): string {
  let url = fotos.get(source)
  if (!url) {
    url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml' }))
    fotos.set(source, url)
    if (fotos.size > 600) {
      const [first, old] = fotos.entries().next().value!
      fotos.delete(first)
      setTimeout(() => URL.revokeObjectURL(old), 60_000)
    }
  } else { fotos.delete(source); fotos.set(source, url) }
  return url
}

type Vivo = { nodo: Nodo | string; el: HTMLElement | Text; hijos: Vivo[]; pieza?: Instancia }
let modulos: Record<string, Pieza> = {}
let avisar: (key: string, data: unknown) => void = () => {}
export function conectar(m: Record<string, Pieza>, post: typeof avisar) { modulos = m; avisar = post }

/** Una pieza que se mueve sola: guarda lo suyo y se vuelve a dibujar sin tocar el resto. */
class Instancia {
  estado: any
  raiz: Vivo[] = []
  relojes = new Set<ReturnType<typeof setInterval>>()
  puntero?: (e: any) => void
  teclas?: (e: any) => void
  pendiente = false
  viva = true
  dentro = false
  surface: any
  mira: ResizeObserver
  constructor(public el: HTMLElement, public key: string, public modulo: Pieza, public props: any) {
    const yo = this
    this.surface = {
      elements: ELEMENTOS,
      get state() { return yo.estado },
      setState(next: any) { yo.estado = next; yo.pedir() },
      get columns() { return yo.el.clientWidth / COL },
      get rows() { return yo.el.clientHeight / LINEA },
      beneath: [], isWindowFocused: true,
      get isMotionReduced() { return matchMedia('(prefers-reduced-motion: reduce)').matches },
      every(ms: number, fn: () => void) {
        const id = setInterval(() => { if (!document.hidden) fn() }, ms)
        yo.relojes.add(id)
        return () => { clearInterval(id); yo.relojes.delete(id) }
      },
      onPointer(fn: any) { yo.puntero = fn; return () => { yo.puntero = undefined } },
      onKey(fn: any) { yo.teclas = fn; if (!el.hasAttribute('tabindex')) el.tabIndex = 0; return () => { yo.teclas = undefined } },
      post: (data: unknown) => avisar(yo.key, data),
    }
    const pasar = (type: string) => (e: PointerEvent) => {
      if (!yo.puntero) return
      const r = el.getBoundingClientRect()
      const fine = { x: (e.clientX - r.left) / COL, y: (e.clientY - r.top) / LINEA }
      if (type === 'down') { el.setPointerCapture(e.pointerId); yo.dentro = true }
      if (type === 'up') { if (!yo.dentro) return; yo.dentro = false }
      if (yo.pendiente) yo.dibujar() // lo último que guardó tiene que estar a la vista de este toque
      yo.puntero({ type, x: Math.floor(fine.x), y: Math.floor(fine.y), fine, button: 'left' })
    }
    el.addEventListener('pointerdown', pasar('down'))
    el.addEventListener('pointermove', pasar('move'))
    el.addEventListener('pointerup', pasar('up'))
    el.addEventListener('pointercancel', pasar('up'))
    el.addEventListener('keydown', e => {
      const key = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key]
      if (yo.teclas && key) { e.preventDefault(); yo.teclas({ key, shift: e.shiftKey }) }
    })
    this.mira = new ResizeObserver(() => this.pedir())
    this.mira.observe(el)
    this.dibujar()
  }
  pedir() {
    if (this.pendiente || !this.viva) return
    this.pendiente = true
    requestAnimationFrame(() => { this.pendiente = false; if (this.viva) this.dibujar() })
  }
  dibujar() { this.raiz = poner(this.el, this.raiz, plano([this.modulo(this.props, this.surface)])) }
  cerrar() { this.viva = false; this.mira.disconnect(); this.relojes.forEach(clearInterval); this.raiz.forEach(soltar) }
}

/** El estilo de una caja, igual al que le da la app. */
function caja(p: Record<string, any>, s: Record<string, string>) {
  s.display = p.display === 'none' ? 'none' : 'flex'
  s.flexDirection = p.flexDirection ?? 'row'
  for (const k of ['alignItems', 'justifyContent', 'alignSelf', 'flexWrap', 'position', 'overflow']) if (p[k]) s[k] = p[k]
  for (const k of ['flexGrow', 'flexShrink']) if (p[k] !== undefined) s[k] = String(p[k])
  for (const k of ['width', 'minWidth', 'left', 'right']) if (p[k] !== undefined) s[k] = medida(p[k], COL)
  for (const k of ['height', 'minHeight', 'top', 'bottom']) if (p[k] !== undefined) s[k] = medida(p[k], LINEA)
  if (p.width === 0) s.flexBasis = '0'
  if (p.columnGap !== undefined) s.columnGap = medida(p.columnGap, COL)
  if (p.rowGap !== undefined) s.rowGap = medida(p.rowGap, LINEA * 0.8)
  const x = p.paddingX ?? p.padding
  const y = p.paddingY ?? p.padding
  if (x !== undefined) s.paddingInline = medida(x, COL)
  if (y !== undefined) s.paddingBlock = medida(y, LINEA)
  if (p.paddingLeft !== undefined) s.paddingLeft = medida(p.paddingLeft, COL)
  if (p.backgroundColor) s.backgroundColor = tono(p.backgroundColor)
  if (p.borderStyle) { s.border = `1px solid ${tono(p.borderColor ?? 'promptBorder')}`; s.borderRadius = '10px' }
}
function letra(p: Record<string, any>, s: Record<string, string>) {
  if (p.color) s.color = tono(p.color)
  else if (p.dimColor) s.color = 'var(--tenue)'
  if (p.size) { s.fontSize = LETRA[p.size]!; s.lineHeight = p.size === 'caption' ? '1.35' : '1.4' }
  if (p.weight || p.bold) s.fontWeight = PESO[p.weight] ?? '700'
  if (p.tabular) s.fontVariantNumeric = 'tabular-nums'
}

const ETIQUETA: Record<string, string> = { Text: 'span', Svg: 'img', Button: 'button', Input: 'form', Link: 'a' }
function vestir(v: Vivo, antes?: Nodo) {
  const n = v.nodo as Nodo
  const el = v.el as HTMLElement
  const p = n.props
  const s: Record<string, string> = {}
  const clases = [n.type.toLowerCase()]
  if (n.type === 'Box') {
    caja(p, s)
    if (p.hover?.scope && n.key) el.dataset.grupo = p.hover.scope
    if (p.hover?.display) { el.dataset.muestra = p.hover.scope; if (abierto === p.hover.scope) s.display = p.hover.display }
  } else if (n.type === 'Text') {
    letra(p, s)
    if (String(p.wrap ?? '').startsWith('truncate')) clases.push('corta')
  } else if (n.type === 'Svg') {
    const img = el as HTMLImageElement
    if (antes?.props.source !== p.source) img.src = foto(p.source)
    img.alt = p.alt ?? ''
    img.draggable = false
    if (p.width) s.width = `${p.width}px`
    if (p.height) s.height = `${p.height}px`
  } else if (n.type === 'Button') {
    const b = el as HTMLButtonElement
    b.type = 'button'
    if (n.key) b.dataset.clave = n.key
    if (p.plain) { clases.push('liso'); b.setAttribute('aria-label', p.label) }
    else { b.textContent = p.label; if (p.variant === 'primary') clases.push('fuerte') }
  } else if (n.type === 'Link') {
    const a = el as HTMLAnchorElement
    if (/^https:\/\//.test(p.href)) a.href = p.href
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.textContent = p.label ?? p.href
  } else if (n.type === 'Client') {
    clases.push(`pieza-${n.key?.split('-')[0]}`)
    if (p.width !== undefined) s.width = medida(p.width, COL)
    if (p.height !== undefined) s.height = medida(p.height, LINEA)
  } else if (n.type === 'Input' && !el.firstChild) {
    const label = document.createElement('label')
    const texto = document.createElement('span')
    const campo = document.createElement('input')
    const ok = document.createElement('button')
    texto.textContent = String(p.label ?? '').replace(/:\s*$/, '')
    campo.placeholder = p.placeholder ?? ''
    campo.autocomplete = 'off'
    campo.enterKeyHint = 'done'
    if (/cantidad|apuesta|monedas/i.test(p.label ?? '')) campo.inputMode = 'numeric'
    ok.type = 'submit'
    ok.className = 'button fuerte'
    ok.textContent = String(p.submitLabel ?? 'Listo').replace(/^./, c => c.toUpperCase())
    label.append(texto, campo)
    el.append(label, ok)
    el.addEventListener('submit', e => {
      e.preventDefault()
      const value = campo.value
      campo.value = ''
      campo.blur()
      void ((v.nodo as Nodo).props.onSubmit?.(value))
    })
  }
  const nombre = clases.join(' ')
  if (el.className !== nombre) el.className = nombre
  const viejo = (el as any).__s ?? {}
  for (const k in viejo) if (!(k in s)) (el.style as any)[k] = ''
  for (const k in s) if (viejo[k] !== s[k]) (el.style as any)[k] = s[k]
  ;(el as any).__s = s
}

const tipo = (n: Nodo | string) => (typeof n === 'string' ? '#' : n.type)
function crear(nodo: Nodo | string): Vivo {
  if (typeof nodo === 'string') return { nodo, el: document.createTextNode(nodo), hijos: [] }
  const el = document.createElement(ETIQUETA[nodo.type] ?? 'div')
  const v: Vivo = { nodo, el, hijos: [] }
  if (nodo.type === 'Button') el.addEventListener('click', () => { void (v.nodo as Nodo).props.onPress?.() })
  vestir(v)
  if (nodo.type === 'Box' || nodo.type === 'Text' || (nodo.type === 'Button' && nodo.props.plain)) v.hijos = poner(el, [], nodo.children)
  return v
}
function cambiar(v: Vivo, nodo: Nodo | string) {
  if (typeof nodo === 'string') { if (v.nodo !== nodo) (v.el as Text).data = nodo; v.nodo = nodo; return }
  const antes = v.nodo as Nodo
  v.nodo = nodo
  vestir(v, antes)
  if (nodo.type === 'Box' || nodo.type === 'Text' || (nodo.type === 'Button' && nodo.props.plain)) v.hijos = poner(v.el as HTMLElement, v.hijos, nodo.children)
  if (v.pieza && JSON.stringify(v.pieza.props) !== JSON.stringify(nodo.props.props)) { v.pieza.props = nodo.props.props; v.pieza.dibujar() }
}
function soltar(v: Vivo) { v.pieza?.cerrar(); v.hijos.forEach(soltar) }
/** Pone los hijos en su lugar: con la misma clave, o en el mismo orden y del mismo tipo, siguen siendo los mismos. */
export function poner(padre: HTMLElement, viejos: Vivo[], nuevos: (Nodo | string)[]): Vivo[] {
  const conClave = new Map<string, Vivo>()
  const sueltos = new Map<string, Vivo[]>()
  for (const v of viejos) {
    const k = typeof v.nodo === 'string' ? undefined : v.nodo.key
    if (k !== undefined) conClave.set(`${tipo(v.nodo)}:${k}`, v)
    else sueltos.set(tipo(v.nodo), [...(sueltos.get(tipo(v.nodo)) ?? []), v])
  }
  const usados = new Set<Vivo>()
  const lista = nuevos.map(n => {
    const k = typeof n === 'string' ? undefined : n.key
    const v = k !== undefined ? conClave.get(`${tipo(n)}:${k}`) : sueltos.get(tipo(n))?.shift()
    if (v && !usados.has(v)) { usados.add(v); cambiar(v, n); return v }
    return crear(n)
  })
  for (const v of viejos) if (!usados.has(v)) { soltar(v); v.el.remove() }
  lista.forEach((v, i) => { if (padre.childNodes[i] !== v.el) padre.insertBefore(v.el, padre.childNodes[i] ?? null) })
  // las piezas necesitan estar en la página para saber cuánto miden
  for (const v of lista) if (typeof v.nodo !== 'string' && v.nodo.type === 'Client' && !v.pieza) {
    const modulo = modulos[v.nodo.props.module]
    if (modulo) v.pieza = new Instancia(v.el as HTMLElement, v.nodo.key ?? '', modulo, v.nodo.props.props)
  }
  return lista
}

/** Lo que en la compu sale al pasar el mouse, en el celu sale al tocar. */
let abierto = ''
export function globos(redibujar: () => void) {
  const abrir = (g: string) => { if (g !== abierto) { abierto = g; redibujar() } }
  const de = (e: Event) => (e.target as HTMLElement).closest?.<HTMLElement>('[data-grupo]')?.dataset.grupo ?? ''
  document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') abrir(de(e)) })
  document.addEventListener('click', e => abrir(de(e)))
}
