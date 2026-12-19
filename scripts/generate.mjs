import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { cvFile, locales, pathFor, site, siteOrigin, projectPath } from '../src/data/site.ts'
import { projects, routes } from '../src/data/projects.ts'
import { profile } from '../src/data/profile.ts'
import { makeCV, plainCV, bold } from './cv.mjs'

const origin = siteOrigin()
const write = (path, data) => writeFile('public' + path, data)
await Promise.all(
  ['cv', 'social', 'images/thumbs'].map((folder) => mkdir('public/' + folder, { recursive: true })),
)

for (const { slug } of projects) {
  for (const width of [440, 760]) {
    await sharp('public/images/' + slug + '.webp')
      .resize(width)
      .webp({ quality: 84 })
      .toFile('public/images/thumbs/' + slug + '-' + width + '.webp')
  }
}
async function shareImage(lang) {
  const p = profile[lang]
  async function text(value, size, color, top) {
    const escaped = value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    const input = await sharp({
      text: {
        text: '<span foreground="' + color + '"><b>' + escaped + '</b></span>',
        font: 'Manrope ' + size,
        fontfile: bold,
        rgba: true,
      },
    })
      .png()
      .toBuffer()
    const { width } = await sharp(input).metadata()
    return {
      input: width > 680 ? await sharp(input).resize(680).png().toBuffer() : input,
      left: 72,
      top,
    }
  }
  const portrait = await sharp('public' + site.photo)
    .resize(320, 320)
    .png()
    .toBuffer()
  const mark = await sharp('public/apple-touch-icon.png').resize(66).png().toBuffer()
  const block = await sharp({ create: { width: 320, height: 320, channels: 3, background: '#563ddd' } })
    .png()
    .toBuffer()
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fbfaf7' } })
    .composite([
      { input: mark, left: 72, top: 74 },
      { input: block, left: 827, top: 172 },
      { input: portrait, left: 806, top: 151 },
      await text(p.name, 78, '#19191e', 226),
      await text(p.role, 47, '#563ddd', 323),
      await text(p.focus, 27, '#373644', 412),
      await text(new URL(origin).hostname, 24, '#52515d', 526),
    ])
    .jpeg({ quality: 89, mozjpeg: true })
    .toFile('public/social/' + lang + '.jpg')
}
for (const lang of locales) {
  await Promise.all([
    makeCV(lang, origin),
    write(cvFile(lang, 'txt'), plainCV(lang, origin)),
    shareImage(lang),
  ])
}
const urls = routes.map(({ path, page }) => {
  const alternatives = [...locales, 'x-default'].map(
    (l) =>
      '    <xhtml:link rel="alternate" hreflang="' +
      l +
      '" href="' +
      origin +
      pathFor(l === 'x-default' ? 'en' : l, page) +
      '"/>',
  )
  return ['  <url>', '    <loc>' + origin + path + '</loc>', ...alternatives, '  </url>'].join('\n')
})
await write(
  '/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'),
)
await write('/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')
const link = (name, url) => '- [' + name + '](' + url + ')'
await write(
  '/llms.txt',
  [
    '# ' + profile.en.name + ' — ' + profile.en.role,
    '',
    '> ' + profile.en.intro,
    '',
    '## Profile and CV',
    '',
    ...locales.flatMap((lang) => [
      link(profile[lang].name, origin + pathFor(lang)),
      link('CV (' + lang + ', text)', origin + cvFile(lang, 'txt')),
      link('CV (' + lang + ', PDF)', origin + cvFile(lang)),
      link(lang === 'en' ? 'About' : 'Обо мне', origin + pathFor(lang, 'about')),
    ]),
    link('LinkedIn', site.linkedin),
    '',
    '## Case studies',
    '',
    ...locales.flatMap((lang) =>
      projects.map(
        (project) =>
          link(project[lang].title, origin + pathFor(lang, projectPath(project.slug))) +
          ' — ' +
          project[lang].summary,
      ),
    ),
    '',
    '## Product history',
    '',
    'TheraNest was part of Therapy Brands. Acquisition figures describe the parent company. They are not individual performance metrics.',
    ...site.sources.map(([label, href]) => link(label, href)),
    '',
  ].join('\n'),
)
