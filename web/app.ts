/** La web de clawdsito: corre el mismo plugin, con el navegador haciendo de Claude Code. */
import { register } from '../clawd-pet/hooks/register.tsx'
import { seenIn } from '../clawd-pet/hooks/crew.ts'
import { asGame } from '../clawd-pet/hooks/game.ts'
import { BUILD } from '../clawd-pet/hooks/version.ts'
import Clock from '../clawd-pet/hooks/clock.tsx'
import Mixer from '../clawd-pet/hooks/mixer.tsx'
import Roll from '../clawd-pet/hooks/roll.tsx'
import Touch from '../clawd-pet/hooks/touch.tsx'
import Wheel from '../clawd-pet/hooks/wheel.tsx'
import { COL, conectar, ELEMENTOS, globos, h, type Nodo, poner } from './dibujar.ts'

const API = '/api' // Netlify se lo pasa al servidor del juego
const GOOGLE = 'https://www.google.com/device'
const PANEL = 'clawd'
const $id = (id: string) => document.getElementById(id)!

// --- lo que el plugin guarda: en este navegador ---
const CLAVE = 'clawdsito:'
const guardado = {
  get: async (key: string) => { const it = localStorage.getItem(CLAVE + key); return it === null ? undefined : JSON.parse(it) },
  set: async (key: string, value: unknown) => { localStorage.setItem(CLAVE + key, JSON.stringify(value)) },
  delete: async (key: string) => { localStorage.removeItem(CLAVE + key) },
  keys: async () => Object.keys(localStorage).filter(k => k.startsWith(CLAVE)).map(k => k.slice(CLAVE.length)),
}

let nueva = 0 // el servidor ya anda con una versión más nueva: se carga al volver a la página

// --- lo que el plugin le pide a Claude Code ---
type Gancho = { event: string; matcher: Record<string, any>; hook: (...a: any[]) => any }
const ganchos: Gancho[] = []
const no = (what: string) => async () => { throw new Error(`${what}: no existe en la web`) }
let pedido = false
function invalidar() {
  if (pedido) return
  pedido = true
  requestAnimationFrame(() => { pedido = false; void dibujar() })
}
function aviso(text: string) {
  const el = document.createElement('p')
  el.textContent = text
  $id('avisos').append(el)
  setTimeout(() => el.remove(), 6_000)
}
async function correr(argv: string[]) {
  if (argv[0] === 'date') return { exitCode: 0, stdout: String(new Date().getHours()).padStart(2, '0'), stderr: '' }
  const url = argv.find(a => /^https:\/\//.test(a))
  if (url) { window.open(url, '_blank', 'noopener'); return { exitCode: 0, stdout: '', stderr: '' } }
  throw new Error('no se puede en la web')
}
const estados = new Map<string, unknown>()
const dollar: any = {
  ui: {
    invalidate: invalidar, resolve: () => ELEMENTOS, log: (t: string) => console.debug(t), toast: aviso, blit: async () => {},
    open: async () => { $id('panel').scrollIntoView({ block: 'nearest' }); invalidar(); return { isPlaced: true } },
    copy: ({ text }: { text: string }) => navigator.clipboard.writeText(text).then(() => ({ isCopied: true }), () => ({ isCopied: false })),
  },
  store: guardado,
  clock: {
    now: async () => Date.now(),
    after: (ms: number, fn: () => void) => { const id = setTimeout(fn, ms); return { cancel: () => clearTimeout(id) } },
  },
  http: {
    fetch: async (_url: string, init: RequestInit) => {
      if (document.hidden) await visible()
      const res = await fetch(API, init)
      const text = await res.text()
      // la web se actualiza sola al volver a entrar: el aviso de instalar la versión nueva es del plugin
      try { const got = JSON.parse(text); if (got.build > BUILD) { nueva = got.build; got.build = BUILD; return { status: res.status, text: JSON.stringify(got) } } } catch { /* que lo cuente quien pidió */ }
      return { status: res.status, text }
    },
  },
  state: {
    get: async (ref: any) => ({ value: estados.get(`${ref.plugin}/${ref.key}`), version: 0 }),
    set: async (ref: any, value: unknown) => { estados.set(`${ref.plugin}/${ref.key}`, value); return { isSet: true, version: 1 } },
  },
  env: { get: async (name: string) => (name === 'HOME' ? '/web' : undefined) },
  fs: {
    // los movimientos se aprenden usando Claude; en la web Clawd ya los sabe todos
    read: async (path: string) => { if (path.endsWith('stats-cache.json')) return JSON.stringify({ lastComputedDate: '2000-01-01', dailyModelTokens: [{ date: '2000-01-01', tokensByModel: { web: 1_100_000_000 } }] }); throw new Error('no existe') },
    exists: async () => false, list: async () => [], write: no('fs.write'),
  },
  process: { run: correr },
  audio: { play: async ({ asset }: { asset: string }, { gain = 1 } = {} as { gain?: number }) => { const a = new Audio(`/${asset}`); a.volume = gain; await a.play() } },
  plugin: { name: 'clawdsito', root: '' },
  command: { register: async () => {}, list: async () => [], run: async ({ command, args = '' }: { command: string; args?: string }) => disparar('command.run', { command, args }) },
}
const visible = () => new Promise<void>(ok => { const mirar = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', mirar); ok() } }; document.addEventListener('visibilitychange', mirar) })

async function disparar(event: string, e: Record<string, any>, last: unknown = null): Promise<any> {
  const list = ganchos.filter(g => g.event === event && Object.entries(g.matcher).every(([k, v]) => (Array.isArray(v) ? v.includes(e[k]) : e[k] === v)))
  const next = (i: number) => async (it: any): Promise<any> => (list[i] ? list[i]!.hook(dollar, it, next(i + 1)) : last)
  return next(0)(e)
}

// --- la página: arriba, Clawd paseando; abajo, el menú ---
let franja: any[] = []
let panel: any[] = []
let noticias: any[] = []
const FIJOS = /^(ver-(look|wiki|jugar|mochila|taller|tienda|amigos|historial))/
let extra = 40 // las columnas que ocupa el texto que en la app va al lado de Clawd
const hijos = (n: any) => (n && typeof n === 'object' ? (n.children as any[]) : [])
const buscar = (n: any, ok: (n: Nodo) => boolean): Nodo | null => {
  if (!n || typeof n !== 'object') return null
  if (ok(n)) return n
  for (const c of hijos(n)) { const it = buscar(c, ok); if (it) return it }
  return null
}
/** Las monedas, que en la app van al lado del nombre, acá quedan arriba, siempre a la vista. */
function sinBolsa(menu: any): [any, any] {
  const dentro = hijos(menu)[0]
  const cabeza = hijos(dentro)[0]
  if (cabeza?.props?.justifyContent !== 'space-between' || hijos(cabeza).length !== 2) return [menu, null]
  const [quien, bolsa] = hijos(cabeza)
  // el árbol se puede volver a usar: se copia, no se toca
  return [{ ...menu, children: [{ ...dentro, children: [{ ...cabeza, children: [quien] }, ...hijos(dentro).slice(1)] }, ...hijos(menu).slice(1)] }, bolsa]
}
/** Al entrar a otra sección se la ve desde arriba. Es otra cuando no quedó ningún botón de la anterior. */
let tocado = 0
let botones = new Set<string>()
function subir() {
  const ahora = new Set([...$id('panel').querySelectorAll<HTMLElement>('button[data-clave]')].map(b => b.dataset.clave!).filter(k => !FIJOS.test(k)))
  const otra = ahora.size > 0 && botones.size > 0 && ![...ahora].some(k => botones.has(k))
  if (otra && Date.now() - tocado < 1500) scrollTo({ top: 0 })
  if (ahora.size) botones = ahora
}
let dibujando = false
let otra = false
async function dibujar() {
  if (dibujando) { otra = true; return }
  dibujando = true
  try {
    const ancho = Math.floor($id('franja').clientWidth / COL)
    // en la app, Clawd y su texto van en un renglón; acá el texto va arriba y el paseo usa todo el ancho
    const banda = (total: number) => disparar('ui.render', { component: 'AbovePrompt', surface: 'desktop', requestId: 'banda', props: { bodyColumns: total, maxRows: 10, isWorking: false, hasSurvey: false } })
    const pista = (tree: any) => buscar(tree, n => n.type === 'Box' && n.props.position === 'relative' && !!buscar(n, c => c.type === 'Client' && c.key === 'touch'))
    let tree = await banda(ancho + extra)
    let calle = pista(tree)
    for (let i = 0; i < 3 && calle && Math.abs(calle.props.width - ancho) > 1; i++) {
      extra = Math.max(0, extra + ancho - calle.props.width)
      tree = await banda(ancho + extra)
      calle = pista(tree)
    }
    const texto = buscar(tree, n => n.type === 'Text' && n.props.wrap === 'truncate')
    const nuevas = tree?.children?.find((c: any) => c?.type === 'Box' && c.children.every((t: any) => t.props?.color === '#efb154'))
    const menu = await disparar('ui.render', { component: 'Pane', surface: 'desktop', requestId: PANEL, props: { bodyColumns: Math.floor($id('panel').clientWidth / COL) } })
    const [resto, bolsa] = sinBolsa(menu)
    franja = poner($id('franja'), franja, [
      h('Box', { key: 'texto', justifyContent: 'space-between', alignItems: 'center', columnGap: 2 }, texto ?? h('Box', {}), bolsa),
      calle && h('Box', { key: 'calle' }, calle),
    ].filter(Boolean) as Nodo[])
    noticias = poner($id('noticias'), noticias, (nuevas?.children ?? []).map((c: any, i: number) => ({ ...c, key: `noticia-${i}` })))
    panel = poner($id('panel'), panel, [resto].filter(Boolean))
    subir()
  } catch (err) { console.error(err) } finally {
    dibujando = false
    if (otra) { otra = false; invalidar() }
  }
}

// --- entrar con Google: un código que se escribe en su página, como en una tele ---
type Ingreso = { device: string; code: string; every: number; until: number }
const INGRESO = 'clawdsito-ingreso'
async function pedir(op: string, body: Record<string, unknown> = {}): Promise<any> {
  const res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, build: BUILD, ...body }) }).catch(() => null)
  const got = await res?.json().catch(() => null)
  if (!got) throw new Error('No hay conexión con el servidor. Probá de nuevo en un rato.')
  if (typeof got.error === 'string') throw new Error(got.error)
  return got
}
let esperando = 0
function pantalla(ingreso: Ingreso | null, error = '') {
  document.body.dataset.pantalla = 'entrar'
  $id('empezar').hidden = !!ingreso
  $id('codigo').hidden = !ingreso
  $id('error').textContent = error
  if (ingreso) $id('letras').textContent = ingreso.code
}
async function empezar() {
  const boton = $id('entrar') as HTMLButtonElement
  boton.disabled = true
  try {
    const got = await pedir('acceso')
    const it: Ingreso = { device: String(got.device), code: String(got.code).replace(/[^\w-]/g, '').slice(0, 20), every: Math.max(5, Number(got.every) || 5) * 1000, until: Date.now() + Math.min(1800, Number(got.left) || 900) * 1000 }
    sessionStorage.setItem(INGRESO, JSON.stringify(it))
    pantalla(it)
    esperar(it)
  } catch (err) { pantalla(null, (err as Error).message) } finally { boton.disabled = false }
}
/** Pregunta cada tanto si ya aceptó. Al volver de la página de Google, enseguida. */
function esperar(it: Ingreso) {
  const turno = ++esperando
  const mirar = async () => {
    if (turno !== esperando) return
    if (document.hidden) await visible()
    if (turno !== esperando) return
    if (Date.now() > it.until) return terminar('El código venció. Pedí otro.')
    try {
      const got = await pedir('esperar', { device: it.device })
      if (turno !== esperando) return
      if (got.secret) {
        sessionStorage.removeItem(INGRESO)
        await guardado.set('cuenta', { secret: got.secret })
        return jugar()
      }
      if (got.slow) it.every += 5_000
    } catch (err) {
      if (!/conexión/.test((err as Error).message)) return terminar((err as Error).message)
    }
    setTimeout(() => void mirar(), it.every)
  }
  setTimeout(() => void mirar(), it.every)
}
function terminar(error = '') { esperando++; sessionStorage.removeItem(INGRESO); pantalla(null, error) }

async function salir() {
  if (!confirm('¿Cerrar sesión en este dispositivo? Tu partida queda guardada.')) return
  const done = await disparar('command.run', { command: 'cuenta', args: 'salir' })
  // sin conexión, la clave seguiría sirviendo: se avisa y no se borra nada
  if ((await guardado.get('cuenta')) !== undefined) return aviso(done?.text ?? 'No se pudo cerrar la sesión. Probá de nuevo.')
  for (const key of await guardado.keys()) await guardado.delete(key)
  location.reload()
}

/** La primera vez en este navegador, todo lo que ya pasó en la cuenta cuenta como visto: si no, se lo contaría de nuevo desde el principio. */
async function alDia() {
  if (await guardado.get('al-dia')) return
  const { secret } = (await guardado.get('cuenta')) ?? {}
  const got = await pedir('ver', { secret }).catch(() => null)
  if (!got?.game) return
  const game = asGame(got.game)
  await guardado.set('partida-cuenta', game)
  await guardado.set('visto', seenIn(game))
  // lo que se llegó a repetir quedó anotado con la fecha de hoy
  const tales = await guardado.get('historial')
  if (Array.isArray(tales)) await guardado.set('historial', tales.filter(t => !/^(grupo|duo|duelo|evento|loteria|santevil|dados)-/.test(t?.id ?? '')))
  await guardado.set('al-dia', true)
}
let jugando = false
async function jugar() {
  if (jugando) return
  jugando = true
  await alDia()
  document.body.dataset.pantalla = 'jugar'
  await disparar('session.start', { source: 'startup' })
  await disparar('command.run', { command: 'menu', args: '' })
  invalidar()
  new ResizeObserver(invalidar).observe($id('franja'))
  document.addEventListener('visibilitychange', () => { 
    if (document.hidden) return
    if (nueva && sessionStorage.getItem('clawdsito-build') !== String(nueva)) { sessionStorage.setItem('clawdsito-build', String(nueva)); return location.reload() }
    invalidar()
  })
  // si la cuenta se desvinculó desde otro lado, se vuelve a entrar
  setInterval(() => { if (localStorage.getItem(`${CLAVE}cuenta`) === null) location.reload() }, 3_000)
}

register(((event: string, matcher: any, hook?: any) => { ganchos.push(hook ? { event, matcher, hook } : { event, matcher: {}, hook: matcher }) }) as any, {} as any)
conectar({ './clock.tsx': Clock, './mixer.tsx': Mixer, './roll.tsx': Roll, './touch.tsx': Touch, './wheel.tsx': Wheel } as any, (element, data) => { void disparar('ui.message', { element, data }).then(invalidar) })
globos(invalidar)
$id('panel').addEventListener('click', () => { tocado = Date.now() })
$id('entrar').addEventListener('click', () => void empezar())
$id('abrir').addEventListener('click', () => { void navigator.clipboard?.writeText($id('letras').textContent ?? '').catch(() => {}); window.open(GOOGLE, '_blank', 'noopener') })
$id('cancelar').addEventListener('click', () => terminar())
$id('salir').addEventListener('click', () => void salir())
if (localStorage.getItem(`${CLAVE}cuenta`) !== null) void jugar()
else {
  const pendiente = JSON.parse(sessionStorage.getItem(INGRESO) ?? 'null') as Ingreso | null
  if (pendiente && pendiente.until > Date.now()) { pantalla(pendiente); esperar(pendiente) } else pantalla(null)
}
