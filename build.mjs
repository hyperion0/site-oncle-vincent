import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const pages = JSON.parse(readFileSync('content/pages.json', 'utf8'))
const routes = Object.fromEntries(pages.map(p => [p.id, p.slug + '.html']))

rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })

for (const page of pages) {
  const body = readFileSync(`content/${page.slug}.html`, 'utf8')
  const menu = pages.map(p =>
    `<a href="${routes[p.id]}"${page === p ? ' aria-current="page"' : ''}>${p.label}</a>`
  ).join('\n')
  const title = page.title ? `${page.title} – Vincent Bressac` : 'Vincent Bressac – Management par le sens'
  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="icon" href="assets/favicon.jpg">
  <link rel="stylesheet" href="style.css">
  <script defer src="site.js"></script>
  ${page.id === 0 ? `<script>
    const routes = ${JSON.stringify(routes)}
    const id = new URLSearchParams(location.search).get('page_id')
    if (Object.hasOwn(routes, id)) location.replace(routes[id] + location.hash)
  </script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Aller au contenu</a>
  <header>
    <a class="brand" href="index.html">Vincent Bressac<span>Management par le sens</span></a>
    <nav aria-label="Navigation principale">
      <button hidden aria-expanded="false" aria-controls="links">Menu ☰</button>
      <div id="links">${menu}</div>
    </nav>
    <div class="social">
      <a href="https://fr.linkedin.com/in/vincent-bressac-90223093"><img src="assets/2021-02-LI-In-Bug.png" alt="LinkedIn"></a>
    </div>
  </header>
  <main id="main">
    ${page.title ? `<h1 class="title">${page.title}</h1><article>${body}</article>` : body}
  </main>
  <footer>Thème original par <a href="https://www.thinkupthemes.com/">Think Up Themes Ltd</a></footer>
</body>
</html>`
  writeFileSync('dist/' + routes[page.id], html)
}
