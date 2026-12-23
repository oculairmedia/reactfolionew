import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { insertPage } from './insert-page.mjs'
import { words } from './seo-check.mjs'

test('surrounding navigation cannot inflate short articles', () => {
  const nav = `<nav>${'link '.repeat(80)}</nav>`
  assert.equal(words(`<main>${nav}<article>Two words</article>${nav}</main>`), 2)
  assert.equal(words(`${nav}<main>Regular page</main>`), 2)
})

test('Ghost snapshot preserves safe text and metadata but strips active content', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'blog-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  mkdirSync(join(cwd, 'src/pages/blog'), { recursive: true })
  const html = `<article><details><summary>Example</summary><section><p onclick="bad()">Text</p></section></details></article>
    <script>bad()</script><style>bad()</style><iframe></iframe><custom-widget></custom-widget>
    <pre data-filename="a.ts">code</pre><a href="tel:123">Call</a><a href="mailto:x@example.org">Email</a>
    <img src="tel:456"><a href="javascript:bad()">bad link</a><img src="data:text/html,bad">`
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', `
    global.fetch = async url => {
      if (url.pathname !== '/sub/ghost/api/content/posts/') throw Error('lost base path')
      return Response.json({posts:[{slug:'fixture',title:'Fixture',html:${JSON.stringify(html)}}],meta:{pagination:{total:1}}})
    }
    await import('${new URL('./blog.mjs', import.meta.url).href}')`], {
    cwd, encoding: 'utf8', env: { VITE_GHOST_URL:'https://example.org/sub', VITE_GHOST_KEY:'fixture' }
  })
  assert.equal(run.status, 0, run.stderr)
  const [post] = JSON.parse(readFileSync(join(cwd, 'src/pages/blog/posts.generated.json')))
  for (const value of ['Example<p>Text</p>', 'data-filename="a.ts"', 'href="tel:123"', 'href="mailto:x@example.org"']) assert.ok(post.html.includes(value))
  assert.doesNotMatch(post.html, /bad\(\)|tel:456|data:|javascript:|onclick|iframe|custom-widget/)
  for (const tag of ['iframe','custom-widget']) assert.ok(run.stderr.includes(`fixture: removed <${tag}>`))
})

test('template inserts both head and article literally', () => {
  const value = "$& $$ $` $' $1"
  assert.equal(insertPage('<!--head-tags-->|<!--app-html-->', value, value), `${value}|${value}`)
})
