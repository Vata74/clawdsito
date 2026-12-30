// Arma la wiki entera en dist/: node wiki/armar.mjs
import fs from 'node:fs'
import path from 'node:path'
import { G, ICONS } from './juego.mjs'
import { sheet } from './dibujos.mjs'
import { PAGES, used } from './base.mjs'

const HERE = import.meta.dirname, OUT = path.join(HERE, 'dist')
for (const file of ['empezar', 'pelear', 'cosas', 'dragones', 'despues', 'companeros', 'juntos', 'fiestas', 'coleccion']) await import(`./paginas/${file}.mjs`)
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(path.join(OUT, 'i'), { recursive: true })
fs.mkdirSync(path.join(OUT, 'a'))
fs.mkdirSync(path.join(OUT, 'f'))

const GROUPS = [...new Set(PAGES.map(p => p.group))]
const plain = html => html.replace(/<(script|style)[^]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim()
const version = JSON.parse(fs.readFileSync(path.join(HERE, '../clawd-pet/.claude-plugin/plugin.json'), 'utf8')).version
const css = fs.readFileSync(path.join(HERE, 'estilo.css'), 'utf8')
const js = fs.readFileSync(path.join(HERE, 'wiki.js'), 'utf8')
const icon = name => { used.icons.add(name); return `<img class="ic" src="i/${name}.svg" alt="" width="20" height="20">` }
const index = []
const slugs = new Set(PAGES.map(p => p.slug))
const anchors = {}

for (const [at, p] of PAGES.entries()) {
  const body = p.body()
  p.html = body
  anchors[p.slug] = new Set([...body.matchAll(/ id="([^"]+)"/g)].map(m => m[1]))
  const parts = body.split(/(?=<h2 )/)
  for (const part of parts) {
    const head = /^<h2 id="([^"]+)">([^]*?)<\/h2>/.exec(part)
    index.push([p.slug + (head ? `#${head[1]}` : ''), p.title, head ? plain(head[2]) : '', plain(part.replace(/^<h2[^]*?<\/h2>/, '')).slice(0, 6000)])
  }
  p.toc = [...body.matchAll(/<h2 id="([^"]+)">([^]*?)<\/h2>/g)].map(m => [m[1], plain(m[2])])
  p.at = at
}
for (const p of PAGES) for (const [, to] of p.html.matchAll(/href="([^"]+)"/g)) {
  if (/^(https?:|mailto:)/.test(to)) continue
  const [page, hash] = to.split('#')
  const slug = page.replace('.html', '') || p.slug
  if (!slugs.has(slug)) throw new Error(`${p.slug}: el enlace a ${to} no lleva a ninguna página`)
  if (hash && !anchors[slug].has(hash)) throw new Error(`${p.slug}: ${to} no tiene esa sección`)
}
const nav = now => GROUPS.map(g => `<section><h2>${g}</h2><ul>${PAGES.filter(p => p.group === g).map(p => `<li><a href="${p.slug}.html"${p === now ? ' aria-current="page"' : ''}>${icon(p.icon)}<span>${p.title}</span></a></li>`).join('')}</ul></section>`).join('')

for (const p of PAGES) {
  const [before, after] = [PAGES[p.at - 1], PAGES[p.at + 1]]
  used.scenes.add(p.scene)
  fs.writeFileSync(path.join(OUT, `${p.slug}.html`), `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.slug === 'index' ? 'Wiki de Clawdsito' : `${p.title} | Wiki de Clawdsito`}</title>
<meta name="description" content="${plain(p.lead).replace(/"/g, '&quot;')}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="i/clawd.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jersey+15&family=Rubik:ital,wght@0,400;0,500;0,600;1,400&display=swap">
<link rel="stylesheet" href="estilo.css">
<script>try{const t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}catch{}</script>
</head>
<body>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="barra">
<button class="hojas" aria-label="Índice" aria-expanded="false" aria-controls="indice"><svg viewBox="0 0 12 12" width="18" height="18" aria-hidden="true"><path d="M1 2.5h10M1 6h10M1 9.5h10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></button>
<a class="marca" href="index.html">${icon('clawd')}<span>Wiki de Clawdsito</span></a>
<div class="buscar"><input id="buscar" type="search" placeholder="Buscar: encantar, llave, caja…" aria-label="Buscar en la wiki" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="resultados"><div id="resultados" role="listbox" hidden></div></div>
<button class="tema" aria-label="Cambiar entre claro y oscuro"><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M8 1a7 7 0 1 0 0 14z" fill="currentColor"/><circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
</header>
<div class="cuerpo">
<nav id="indice" aria-label="Páginas">${nav(p)}</nav>
<main id="contenido">
<div class="franja" style="--paisaje:url(f/${p.scene}.svg);--piso:${G.flair.BACKS[p.scene].ground};--cielo:${G.flair.BACKS[p.scene].sky}">${p.stage()}</div>
<div class="texto">
<h1>${p.title}</h1>
<p class="entrada">${p.lead}</p>
${p.toc.length > 2 ? `<nav class="en-esta" aria-label="En esta página"><ul>${p.toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>` : ''}
${p.html}
<nav class="pasar" aria-label="Seguir leyendo">${before ? `<a href="${before.slug}.html" rel="prev"><small>Anterior</small>${before.title}</a>` : '<span></span>'}${after ? `<a href="${after.slug}.html" rel="next"><small>Siguiente</small>${after.title}</a>` : ''}</nav>
</div>
<footer><p>Los números salen del código del juego, versión ${version}. Si algo no coincide con lo que ves, puede que tengas una versión anterior.</p><p>Clawd y sus animaciones son de Anthropic. El juego está inspirado en Epic RPG, el bot de Discord, y no tiene relación con sus autores. <a href="https://github.com/Vata74/clawdsito">Código en GitHub</a></p></footer>
</main>
</div>
<script src="wiki.js" defer></script>
</body>
</html>
`)
}
for (const name of used.icons) {
  if (!ICONS[name]) throw new Error(`No existe el dibujo ${name}`)
  fs.writeFileSync(path.join(OUT, 'i', `${name}.svg`), ICONS[name])
}
for (const [file, [name, how]] of used.anims) fs.writeFileSync(path.join(OUT, 'a', `${file}.png`), sheet(name, how).png)
for (const scene of used.scenes) fs.writeFileSync(path.join(OUT, 'f', `${scene}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 46" width="336" height="46" shape-rendering="crispEdges">${G.scenery.scenerySvg(scene, 336, 46)}</svg>`)
fs.writeFileSync(path.join(OUT, 'estilo.css'), css)
fs.writeFileSync(path.join(OUT, 'wiki.js'), js)
fs.writeFileSync(path.join(OUT, 'buscar.js'), `window.INDICE=${JSON.stringify(index)}`)
fs.writeFileSync(path.join(OUT, '_headers'), '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/i/*\n  Cache-Control: public, max-age=86400\n/a/*\n  Cache-Control: public, max-age=86400\n')
const bad = PAGES.filter(p => /undefined|NaN|\[object|Infinity|—/.test(plain(p.html) + p.lead))
if (bad.length) throw new Error(`Hay algo sin dato o una raya en: ${bad.map(p => `${p.slug} (${/.{40}(undefined|NaN|\[object|Infinity|—).{20}/.exec(plain(p.html))?.[0]})`).join('; ')}`)
console.log(`${PAGES.length} páginas, ${used.icons.size} dibujos, ${used.anims.size} animaciones, ${index.length} secciones en el buscador`)
