import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const pages = JSON.parse(readFileSync('content/pages.json', 'utf8'))
const routes = Object.fromEntries(pages.map(p => [p.id, p.slug + '.html']))
const home = readFileSync('content/accueil-moderne.html', 'utf8')
const linkedin = 'https://fr.linkedin.com/in/vincent-bressac-90223093'

rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })

for (const page of pages) {
  const body = readFileSync(`content/${page.slug}.html`, 'utf8')
  function link(slug, label) {
    const p = pages.find(item => item.slug === slug)
    return `<a href="${routes[p.id]}"${page === p ? ' aria-current="page"' : ''}>${label || p.label}</a>`
  }
  const menu = pages.map(p => link(p.slug)).join('\n')
  const group = (title, slugs) => `<details>
    <summary>${title}</summary><div>${slugs.map(s => link(s)).join('')}</div>
  </details>`
  const title = page.title ? `${page.title} – Vincent Bressac` : 'Vincent Bressac – Management par le sens'
  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="icon" href="assets/favicon.jpg">
  <script>
    try {
      if (localStorage.getItem('vb-version') === 'old') document.documentElement.className = 'old'
    } catch {}
  </script>
  <link rel="stylesheet" href="modern.css">
  <script defer src="site.js"></script>
  ${page.id === 0 ? `<script>
    const routes = ${JSON.stringify(routes)}
    const id = new URLSearchParams(location.search).get('page_id')
    if (Object.hasOwn(routes, id)) location.replace(routes[id] + location.hash)
  </script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Aller au contenu</a>
  <div class="mast">
    <a class="wordmark modern" href="index.html"><span aria-hidden="true">VB</span>Vincent Bressac</a>
    <nav class="modern navigation" aria-label="Navigation principale">
      <button hidden aria-expanded="false" aria-controls="sections" aria-label="Menu">☰</button>
      <div id="sections">
        ${link('index')}
        ${group('Expertises', ['consultant','formateur','coach','concepteur','formation'])}
        ${link('identite','Parcours')}
        ${link('temoignages','Témoignages')}
        ${group('Ressources', ['videos','liens'])}
        ${link('contact','Me contacter')}
      </div>
    </nav>
    <div class="version" role="group" aria-label="Version du site" hidden>
      <button data-view="old">Ancien</button>
      <button data-view="new">Nouveau</button>
    </div>
  </div>
  <header class="classic">
    <a class="brand" href="index.html">Vincent Bressac<span>Management par le sens</span></a>
    <nav aria-label="Navigation principale">
      <button hidden aria-expanded="false" aria-controls="links">Menu ☰</button>
      <div id="links">${menu}</div>
    </nav>
    <div class="social">
      <a href="${linkedin}"><img src="assets/2021-02-LI-In-Bug.png" alt="LinkedIn"></a>
    </div>
  </header>
  <main id="main">
    ${page.title ? `<h1 class="title">${page.title}</h1><article class="${page.slug}">${body}</article>` : `<div class="modern">${home}</div><div class="classic">${body}</div>`}
  </main>
  <footer class="classic">Thème original par <a href="https://www.thinkupthemes.com/">Think Up Themes Ltd</a></footer>
  <footer class="modern"><a href="index.html">Vincent Bressac</a><a href="contact.html">Contact</a><a href="${linkedin}">LinkedIn ↗</a></footer>
</body>
</html>`
  writeFileSync('dist/' + routes[page.id], html)
}
