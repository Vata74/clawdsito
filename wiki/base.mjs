import { CLIPS, G, GAME_SPRITES, SPRITES } from './juego.mjs'
import { sheet } from './dibujos.mjs'

export const PAGES = []
export const used = { icons: new Set(), anims: new Map(), scenes: new Set() }

// --- números ---
export const n = x => (Math.round(x * 100) / 100).toLocaleString('es-AR', { useGrouping: 'always', maximumFractionDigits: 2 })
export const pc = (x, digits = 2) => `${(x * 100).toLocaleString('es-AR', { maximumFractionDigits: digits })}%`
export const big = x => (x >= 1e6 ? `${n(x / 1e6)} ${x === 1e6 ? 'millón' : 'millones'}` : n(x))
export const time = ms => {
  const m = Math.round(ms / 60000)
  if (ms < 60000) return `${ms / 1000} segundos`
  if (m >= 2880 && m % 1440 === 0) return `${m / 1440} días`
  const [h, r] = [Math.floor(m / 60), m % 60]
  return [h && `${h} ${h === 1 ? 'hora' : 'horas'}`, r && `${r} ${r === 1 ? 'minuto' : 'minutos'}`].filter(Boolean).join(' y ')
}
export const range = ([a, b]) => (a === b ? n(a) : `${n(a)} a ${n(b)}`)

// --- piezas de página ---
export const ic = (name, size = 24) => { used.icons.add(name); return `<img class="ic" src="i/${name}.svg" alt="" width="${size}" height="${size}" loading="lazy">` }
export const lb = (name, text, size) => `<span class="lb">${ic(name, size)}<span>${text}</span></span>`
const { nameOfItem } = G.world
const cap = s => s.charAt(0).toUpperCase() + s.slice(1)
export const Cap = cap
export const item = (id, count) => lb(id, count === undefined ? cap(nameOfItem(id)) : G.world.countOf(id, count, n(count)))
export const items = list => `<span class="cosas">${Object.entries(list).map(([id, c]) => item(id, c)).join('')}</span>`
export const coins = c => lb('moneda', big(c), 20)
export const epic = c => lb('epica', n(c), 20)
export const a = (to, text) => { const [slug, hash] = to.split('#'); return `<a href="${slug ? `${slug}.html` : ''}${hash ? `#${hash}` : ''}">${text}</a>` }
export const cmd = text => `<code>/${text}</code>`
export const p = (...text) => text.map(t => `<p>${t}</p>`).join('\n')
export const ul = (...list) => `<ul>${list.flat().filter(Boolean).map(t => `<li>${t}</li>`).join('')}</ul>`
export const ol = (...list) => `<ol>${list.flat().map(t => `<li>${t}</li>`).join('')}</ol>`
export const h2 = (id, text) => `<h2 id="${id}">${text}</h2>`
export const h3 = (text, id) => `<h3${id ? ` id="${id}"` : ''}>${text}</h3>`
export const tip = (...text) => `<aside class="consejo"><strong>Consejo</strong>${p(...text)}</aside>`
export const ex = (...text) => `<aside class="ejemplo"><strong>Ejemplo</strong>${p(...text)}</aside>`
export const care = (...text) => `<aside class="ojo"><strong>Atención</strong>${p(...text)}</aside>`
/** `heads` que empiezan con # van a la derecha, como números. */
export const table = (heads, rows, { note = '', cls = '' } = {}) => {
  const right = heads.map(h => h.startsWith('#'))
  const r = i => (right[i] ? ' class="num"' : '')
  return `<div class="tabla${cls ? ` ${cls}` : ''}" tabindex="0"><table><thead><tr>${heads.map((h, i) => `<th scope="col"${r(i)}>${h.replace(/^#/, '')}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((c, i) => (i ? `<td${r(i)}>${c ?? ''}</td>` : `<th scope="row"${r(i)}>${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>${note ? `<p class="nota">${note}</p>` : ''}`
}
/** Una animación del juego, en movimiento. `scale`: cuántas pantallas mide cada cuadradito. */
export function anim(name, { scale = 3, hat = '', label = '', still = false, clip = '' } = {}) {
  const how = clip ? CLIPS[clip] : null
  const id = how ? how.sp : name
  const total = (GAME_SPRITES[id] ?? SPRITES[id]).deltas.length + 1
  const cut = still ? [0, 1] : how ? [how.start, how.end ?? total] : null
  const file = [id.toLowerCase(), clip, hat, still && 'q'].filter(Boolean).join('-')
  used.anims.set(file, [id, { hat, cut }])
  const count = cut ? cut[1] - cut[0] : total
  const fps = how?.fps ?? (GAME_SPRITES[id] ?? SPRITES[id]).fps
  return `<span class="anim" style="--n:${count};--s:${scale};--t:${(count / fps).toFixed(2)}s;background-image:url(a/${file}.png)" role="img" aria-label="${label || 'Clawd'}"></span>`
}
export const figures = list => `<div class="figuras">${list.map(([pic, name, more]) => `<figure>${pic}<figcaption><b>${name}</b>${more ? `<span>${more}</span>` : ''}</figcaption></figure>`).join('')}</div>`
export const backdrop = (scene, pic) => { used.scenes.add(scene); return `<span class="cuadro" style="background-image:url(f/${scene}.svg)">${pic}</span>` }

/** `stage`: quién aparece en la franja de arriba. */
export const page = (slug, group, title, icon, scene, stage, lead, body) => PAGES.push({ slug, group, title, icon, scene, lead, body, stage: () => stage().replaceAll('--s:3', '--s:4') })
