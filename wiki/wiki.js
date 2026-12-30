const $ = s => document.querySelector(s)
// --- índice en el celular ---
const menu = $('.hojas'), index = $('#indice')
const openMenu = on => { index.classList.toggle('abierto', on); menu.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' }
menu.onclick = () => openMenu(!index.classList.contains('abierto'))
const here = index.querySelector('[aria-current]')
if (here && index.scrollHeight > index.clientHeight) index.scrollTop = here.offsetTop - index.clientHeight / 2
// --- claro u oscuro ---
$('.tema').onclick = () => {
  const root = document.documentElement
  const dark = root.dataset.tema ? root.dataset.tema === 'oscuro' : matchMedia('(prefers-color-scheme: dark)').matches
  root.dataset.tema = dark ? 'claro' : 'oscuro'
  try { localStorage.setItem('tema', root.dataset.tema) } catch {}
}
// --- buscador ---
const box = $('#buscar'), out = $('#resultados')
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
let pages, loading, at = 0
const load = () => loading ??= new Promise(done => {
  const s = document.createElement('script')
  s.src = 'buscar.js'
  s.onload = () => { pages = INDICE.map(([url, page, part, text]) => ({ url, page, part, text, fp: flat(page), fs: flat(part), ft: flat(text) })); done() }
  s.onerror = () => { loading = null }
  document.head.append(s)
})
const stem = w => (w.length > 5 ? w.replace(/(ciones|cion|ando|iendo|ar|er|ir|es|os|as|o|a|s)$/, '') : w)
const close = () => { out.hidden = true; box.setAttribute('aria-expanded', 'false'); box.removeAttribute('aria-activedescendant') }
const mark = i => {
  const all = [...out.querySelectorAll('a')]
  if (!all.length) return
  at = (i + all.length) % all.length
  all.forEach((a, k) => a.setAttribute('aria-selected', k === at))
  box.setAttribute('aria-activedescendant', all[at].id)
  all[at].scrollIntoView({ block: 'nearest' })
}
async function search() {
  const words = flat(box.value).split(/[^a-z0-9]+/).filter(Boolean).map(stem)
  if (!words.length || (words.length === 1 && words[0].length < 2)) return close()
  await load()
  const start = words.map(w => new RegExp(`(^|[^a-z0-9])${w}`))
  const found = pages.map(p => {
    let points = 0
    for (const re of start) {
      const hit = (re.test(p.fp) ? (p.part ? 6 : 14) : 0) + (re.test(p.fs) ? 9 : 0) + (re.test(p.ft) ? 2 : 0)
      if (!hit) return null
      points += hit
    }
    return { p, points }
  }).filter(Boolean).sort((x, y) => y.points - x.points).slice(0, 9)
  out.innerHTML = found.length ? found.map(({ p }, i) => {
    const hit = Math.max(0, start[0].exec(p.ft)?.index ?? 0), from = hit < 50 ? 0 : p.text.indexOf(' ', hit - 40) + 1
    const part = safe(p.text.slice(from, from + 120))
    return `<a role="option" id="r${i}" href="${p.url.replace(/(#|$)/, '.html$1')}"><b>${safe(p.part || p.page)}</b>${p.part ? ` <span>en ${safe(p.page)}</span>` : ''}<small>${from ? '…' : ''}${part}…</small></a>`
  }).join('') : '<p>No hay nada con eso. Probá con una sola palabra.</p>'
  out.hidden = false
  box.setAttribute('aria-expanded', 'true')
  mark(0)
}
box.onfocus = () => { load(); if (box.value) search() }
box.oninput = search
box.onkeydown = e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)) }
  else if (e.key === 'Enter') out.querySelectorAll('a')[at]?.click()
  else if (e.key === 'Escape') { close(); box.blur() }
}
out.onclick = close
document.addEventListener('click', e => { if (!e.target.closest('.buscar')) close() })
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); box.focus() }
  if (e.key === 'Escape') openMenu(false)
})
// --- calculadora de vida ---
const calc = $('.calcu')
if (calc) {
  const d = JSON.parse(calc.dataset.calcu), f = calc.elements, num = x => Math.round(x).toLocaleString('es-AR')
  const fill = (el, list, tail) => { el.innerHTML = list.map(([name, x], i) => `<option value="${i}">${name}${x ? ` (+${x}${tail})` : ''}</option>`).join('') }
  fill(f.espada, d.espada, ''); fill(f.armadura, d.armadura, ''); fill(f.ee, d.ench, '%'); fill(f.ea, d.ench, '%')
  const span = ([a, b]) => (b <= 0 ? 'nada' : a === b ? num(a) : `entre ${num(a)} y ${num(b)}`)
  const show = () => {
    const level = Math.max(1, Math.min(9999, Number(f.nivel.value) || 1)), life = 100 + 5 * (level - 1)
    const attack = Math.round((level + d.espada[f.espada.value][1]) * (1 + d.ench[f.ee.value][1] / 100))
    const defense = Math.round((level + d.armadura[f.armadura.value][1]) * (1 + d.ench[f.ea.value][1] / 100))
    const lose = more => d.power[f.area.value].map(x => Math.max(0, Math.round(x + more - attack - defense)))
    const hunt = lose(0), trip = lose(.35 * life)
    calc.querySelector('output').innerHTML = `<b>${num(attack)}</b> de ataque, <b>${num(defense)}</b> de defensa, <b>${num(life)}</b> de vida.<br>Cazar te saca <b>${span(hunt)}</b>${hunt[1] >= life ? ', y puede hacerte caer' : hunt[1] ? `: aguantás ${num(Math.floor((life - 1) / hunt[1]))} ${Math.floor((life - 1) / hunt[1]) === 1 ? 'caza' : 'cazas'} sin curarte` : ''}.<br>La aventura te saca <b>${span(trip)}</b>${trip[1] >= life ? ', y puede hacerte caer' : ''}.`
  }
  calc.addEventListener('input', show)
  calc.addEventListener('submit', e => e.preventDefault())
  show()
}
