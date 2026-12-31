// Generate real directory URLs for GitHub Pages, including subdirectory previews.
import { mkdirSync, writeFileSync } from 'node:fs'
import topics from '../assets/js/help-topics.js'

const routes = new Set()
function generate(topic, article) {
  const parts = ['help']
  if (topic) parts.push('topics', topic.id)
  if (article) parts.push(article.id)
  const route = parts.join('/') + '/'
  if (parts.some(id => !/^[a-z0-9-]+$/.test(id)) || routes.has(route)) {
    throw new Error('Invalid or duplicate Help path ' + route)
  }
  routes.add(route)
  const folder = new URL('../' + route, import.meta.url)
  const leaf = article || topic
  const title = (leaf ? leaf.title + ' | ' : '') + 'Help | Pinnacle SMP'
  const description = topic?.desc || 'Browse Pinnacle SMP topics, plugin guides and frequently asked questions.'
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  const ids = (topic ? ' data-topic="' + topic.id + '"' : '') +
    (article ? ' data-article="' + article.id + '"' : '')
  mkdirSync(folder, { recursive: true })
  writeFileSync(new URL('index.html', folder), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <base href="${'../'.repeat(parts.length)}">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escape(description)}">
    <meta name="theme-color" content="#10151f">
    <title>${escape(title)}</title>
    <script src="assets/branding.js"></script>
    <link rel="stylesheet" href="assets/theme.css">
    <link rel="stylesheet" href="assets/help.css">
    <script>try{document.documentElement.dataset.theme=localStorage.getItem('ps-theme')||'dark'}catch{}</script>
  </head>
  <body data-page="help"${ids}>
    <a class="skip" id="skip" href="${route}#main">Skip navigation</a>
    <header></header>
    <main id="main" tabindex="-1">
      <noscript>Enable JavaScript to browse Help, or <a href="join.html">contact staff</a>.</noscript>
    </main>
    <div id="site-footer"></div>
    <div id="notice" role="status"></div>
    <script src="assets/js/items.js"></script>
    <script src="assets/theme.js"></script>
    <script src="assets/js/help-icons.js"></script>
    <script src="assets/js/help-topics.js"></script>
    <script src="assets/js/help.js"></script>
  </body>
</html>
`)
}

generate()
for (const topic of topics) {
  generate(topic)
  for (const article of topic.articles) generate(topic, article)
}
console.log('Generated', routes.size, 'Help pages')
