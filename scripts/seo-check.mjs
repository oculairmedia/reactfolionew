// Reads every sitemap page the way a non-JavaScript crawler does and fails on pages it can't use.
//   node scripts/seo-check.mjs https://baken.ca            live site
//   node scripts/seo-check.mjs https://baken.ca --dist dist  built files, before deploy
// Options: --min-words N (default 60), --also /path,/path (pages missing from the sitemap)
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const decode = s => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"')
const attr = (tag, name) => decode(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag)?.slice(1).find(v => v !== undefined) ?? '')
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? []

export function words(html) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|noscript|template|svg|head)\b[\s\S]*?<\/\1>/gi, ' ')
  const main = /<main\b[\s\S]*<\/main>/i.exec(clean)?.[0] ?? clean
  const content = main.match(/<article\b[^>]*>[\s\S]*?<\/article>/gi)?.join(' ') ?? main
  return content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
}

export function inspect(url, html, { minWords = 60 } = {}) {
  const problems = []
  const title = decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '').trim()
  const metas = tags(html, 'meta')
  const description = metas.filter(t => attr(t, 'name').toLowerCase() === 'description').map(t => attr(t, 'content'))[0]?.trim() ?? ''
  const canonicals = tags(html, 'link').filter(t => attr(t, 'rel').toLowerCase() === 'canonical').map(t => attr(t, 'href'))
  const same = (a, b) => a.replace(/\/$/, '') === b.replace(/\/$/, '')
  const count = words(html)
  const h1 = tags(html.replace(/<!--[\s\S]*?-->/g, ''), 'h1').length
  if (!title) problems.push('no title')
  if (!description) problems.push('no description')
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`)
  else if (!same(canonicals[0], url)) problems.push(`canonical points to ${canonicals[0]}`)
  if (h1 !== 1) problems.push(`${h1} h1 headings`)
  if (count < minWords) problems.push(`only ${count} words without JavaScript`)
  if (metas.some(t => attr(t, 'name').toLowerCase() === 'robots' && /noindex/i.test(attr(t, 'content')))) problems.push('in sitemap but noindex')
  return { url, title, words: count, problems }
}

export function duplicates(pages) {
  const seen = new Map()
  for (const page of pages) {
    if (!page.title) continue
    const first = seen.get(page.title)
    if (first) page.problems.push(`same title as ${first}`)
    else seen.set(page.title, page.url)
  }
  return pages
}

async function run([base, ...args]) {
  const option = name => { const i = args.indexOf(name); return i < 0 ? undefined : args[i + 1] }
  if (!base) throw Error('Usage: seo-check.mjs <site url> [--dist dir] [--min-words N] [--also /a,/b]')
  const origin = new URL(base).origin
  const dist = option('--dist')
  const minWords = Number(option('--min-words') ?? 60)
  const load = async url => {
    if (dist) {
      const path = decodeURIComponent(new URL(url).pathname)
      return readFile(join(dist, path), 'utf8').catch(error => {
        if (error.code !== 'EISDIR') throw error
        return readFile(join(dist, path, 'index.html'), 'utf8')
      })
    }
    const res = await fetch(url, { headers: { 'User-Agent': 'OculairSeoCheck/1.0' }, signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw Error(`HTTP ${res.status}`)
    return res.text()
  }
  const sitemap = await load(`${origin}/sitemap.xml`)
  const urls = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => decode(m[1]))
  if (!urls.length) throw Error('Sitemap lists no pages')
  for (const path of (option('--also') ?? '').split(',').filter(Boolean)) urls.push(origin + path)
  const pages = []
  for (const url of new Set(urls)) {
    try { pages.push(inspect(url, await load(url), { minWords })) }
    catch (error) { pages.push({ url, title: '', words: 0, problems: [`unreadable: ${error.message}`] }) }
  }
  duplicates(pages)
  const failed = pages.filter(p => p.problems.length)
  for (const p of failed) console.log(`FAIL ${new URL(p.url).pathname}: ${p.problems.join('; ')}`)
  console.log(`${pages.length - failed.length}/${pages.length} pages pass on ${origin}${dist ? ' (built files)' : ''}`)
  if (failed.length) process.exitCode = 1
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1 })
}
