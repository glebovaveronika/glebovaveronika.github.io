import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { routes, studyFor } from '../src/data/projects.ts'
import { profile } from '../src/data/profile.ts'
import { siteOrigin, locales, pathFor, cvFile, site } from '../src/data/site.ts'

const origin = siteOrigin()
const file = (path) => 'out' + path + (path.endsWith('/') ? 'index.html' : '')
const read = (path) => readFileSync(file(path), 'utf8')
const sitemap = read('/sitemap.xml')
const titles = new Set()
for (const { lang, page, path } of routes) {
  test('Static HTML, metadata and links ' + path, () => {
    const html = read(path)
    const title = html.match(/<title[^>]*>(.*?)<\/title>/)?.[1]
    assert.ok(title && !titles.has(title), title)
    titles.add(title)
    assert.ok(html.includes('<html lang="' + lang + '">'))
    assert.ok(html.includes(profile[lang].name))
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.doesNotMatch(html, /<script[^>]+src=|\/en\//i)
    assert.match(html, /<meta name="description" content="[^"]+"/)
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'))
    assert.ok(html.includes('property="og:image" content="' + origin + '/social/' + lang + '.jpg"'))
    assert.ok(sitemap.includes('<loc>' + origin + path + '</loc>'))
    for (const locale of [...locales, 'x-default']) {
      const href = origin + pathFor(locale === 'x-default' ? 'en' : locale, page)
      assert.ok(html.toLowerCase().includes('hreflang="' + locale + '" href="' + href + '"'))
    }
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1],
    )['@graph']
    assert.ok(graph.some((x) => x['@type'] === 'Person' && x.name === profile[lang].name))
    const schema = graph.find((x) => x['@id'] === origin + path + '#page')
    assert.equal(schema.inLanguage, lang)
    if (studyFor(page)) assert.equal(schema['@type'], 'Article')
    for (const [, value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const url = new URL(value, origin + path)
      if (url.origin !== origin) continue
      assert.ok(existsSync(file(url.pathname)), value)
      if (url.hash) assert.ok(read(url.pathname).includes('id="' + url.hash.slice(1) + '"'), value)
    }
    for (const [, set] of html.matchAll(/srcset="([^"]+)"/gi)) {
      for (const candidate of set.split(',')) {
        const src = candidate.trim().split(' ')[0]
        assert.ok(existsSync(file(src)), src)
      }
    }
  })
}
test('Publishing assets and crawler entry points', () => {
  assert.ok(read('/robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.equal(sitemap.match(/<loc>/g).length, routes.length)
  assert.match(read('/404.html'), /noindex/)
  assert.equal(existsSync('out/en'), false)
  assert.equal(existsSync('out/CNAME'), false)
  for (const lang of locales) {
    assert.ok(existsSync(file('/social/' + lang + '.jpg')))
    assert.ok(read('/llms.txt').includes(origin + cvFile(lang, 'txt')))
    assert.ok(read(cvFile(lang, 'txt')).includes(profile[lang].name))
    assert.ok(read(cvFile(lang, 'txt')).includes(site.linkedin))
    assert.ok(read(cvFile(lang, 'txt')).includes('TheraNest'))
    assert.equal(
      readFileSync(file(cvFile(lang)))
        .subarray(0, 5)
        .toString(),
      '%PDF-',
    )
  }
})
