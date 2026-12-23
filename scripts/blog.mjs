import { writeFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { loadEnv } from 'vite'

const { VITE_GHOST_URL, VITE_GHOST_KEY } = loadEnv('production', process.cwd())
if (!VITE_GHOST_URL || !VITE_GHOST_KEY) throw Error('Ghost Content API configuration required')
const url = new URL('/ghost/api/content/posts/', VITE_GHOST_URL)
url.search = new URLSearchParams({ key: VITE_GHOST_KEY, limit: 'all', include: 'tags,authors', filter: 'visibility:public' })
const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
if (!response.ok) throw Error(`Ghost returned ${response.status}`)
const { posts, meta } = await response.json()
if (!posts?.length || posts.length !== meta.pagination.total) throw Error('Incomplete Ghost response')

// Only serialize ordinary article markup. Never copy scripts, embeds, style or event attributes.
const allowed = new Set('p br hr a strong em i b s mark sub sup small blockquote ul ol li pre code span div figure figcaption img h2 h3 h4 h5 h6 table thead tbody tr th td'.split(' '))
const seen = new Set()
for (const post of posts) {
  if (!/^[a-z0-9-]+$/.test(post.slug) || seen.has(post.slug) || !post.title || !post.html) throw Error('Invalid Ghost post')
  seen.add(post.slug)
  const { document } = new JSDOM(post.html).window
  for (const heading of document.querySelectorAll('h1')) {
    const replacement = document.createElement('h2')
    replacement.textContent = heading.textContent
    heading.replaceWith(replacement)
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (!allowed.has(el.localName) || el.namespaceURI !== 'http://www.w3.org/1999/xhtml') {
      el.remove()
      continue
    }
    for (const {name, value} of [...el.attributes]) {
      if (['alt','title','class'].includes(name)) continue
      if (['href','src'].includes(name) && /^(https?:\/\/|\/(?!\/)|#)/i.test(value)) continue
      el.removeAttribute(name)
    }
  }
  post.headings = [...document.body.querySelectorAll('h2,h3,h4')].map((el, i) => {
    const text = el.textContent
    el.id = `heading-${i}-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`
    return { text, level: Number(el.tagName[1]), id: el.id }
  })
  if (!document.body.textContent.trim()) throw Error(`Empty article: ${post.slug}`)
  post.html = document.body.innerHTML
}
writeFileSync('src/pages/blog/posts.generated.json', JSON.stringify(posts))
