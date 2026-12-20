/**
 * Builds one real HTML file per page:
 *   dist/index.html, dist/about/index.html, dist/contact/index.html, ... and dist/404.html
 * Each file already contains its page content, title and description, so every
 * page opens directly from its own URL on any host, and search engines read it fully.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render, seo, pageTitle, site } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const domain = (site.domain || '').replace(/\/$/, '')

function page(entry, url) {
  const title = pageTitle(entry)
  let head = `<title>${esc(title)}</title>\n    <meta name="description" content="${esc(entry.description)}" />\n` +
    `    <meta property="og:title" content="${esc(title)}" />\n    <meta property="og:description" content="${esc(entry.description)}" />\n    <meta property="og:type" content="website" />`
  if (domain && entry.path) head += `\n    <link rel="canonical" href="${domain}${entry.path.replace(/\/?$/, '/')}" />\n    <meta property="og:image" content="${domain}/brand/swarnyx-logo-full.png" />`
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, head)
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)
}

let count = 0
for (const [key, entry] of Object.entries(seo)) {
  if (!entry.path) continue
  const out = entry.path === '/' ? path.join(dist, 'index.html') : path.join(dist, entry.path.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page(entry, entry.path))
  console.log('  page  ', path.relative(root, out))
  count++
}
fs.writeFileSync(path.join(dist, '404.html'), page(seo.notFound, '/404'))
console.log('  page   dist/404.html')
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pre-rendered ${count + 1} pages.`)
