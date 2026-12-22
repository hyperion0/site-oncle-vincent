import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync, openSync, readSync, closeSync, readdirSync } from 'node:fs'

const pages = JSON.parse(readFileSync('content/pages.json', 'utf8'))

test('routes have unique IDs and names', () => {
  for (const key of ['id', 'slug']) {
    assert.equal(new Set(pages.map(p => p[key])).size, pages.length)
  }
  assert.ok(pages.some(p => p.slug === 'index'))
})

for (const { slug } of pages) {
  test(slug + ' has working local references and valid embeds', () => {
    const html = readFileSync('dist/' + slug + '.html', 'utf8')
    assert.equal(html.match(/aria-current="page"/g)?.length, 1)
    assert.doesNotMatch(html, /vincentbressac\.com\/|wp-content\//i)
    for (const [, link] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
      if (/^(https?:|mailto:|tel:|#)/.test(link)) continue
      assert.doesNotMatch(link, /^\//)
      assert.ok(statSync('dist/' + link).isFile(), link)
    }
    for (const [tag] of html.matchAll(/<youtube-video[^>]*>[^<]*/g)) {
      assert.match(tag, /^<youtube-video video-id="[\w-]{11}">\s*\S/)
    }
  })
}

test('downloaded media have the expected file signatures', () => {
  const signatures = { jpg: 'ffd8ff', png: '89504e47', pdf: '25504446', mp4: '66747970' }
  for (const file of readdirSync('dist/assets')) {
    const ext = file.split('.').pop()
    if (!Object.hasOwn(signatures, ext)) continue
    const header = Buffer.alloc(4)
    const fd = openSync('dist/assets/' + file, 'r')
    readSync(fd, header, 0, 4, ext === 'mp4' ? 4 : 0)
    closeSync(fd)
    assert.ok(header.toString('hex').startsWith(signatures[ext]), file)
  }
})
