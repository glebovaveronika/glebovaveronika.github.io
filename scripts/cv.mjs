import { createWriteStream } from 'node:fs'
import { finished } from 'node:stream/promises'
import PDFDocument from 'pdfkit'
import { site, cvFile, pathFor, projectPath } from '../src/data/site.ts'
import { projects } from '../src/data/projects.ts'
import { labels } from '../src/data/labels.ts'
import { profile } from '../src/data/profile.ts'

export const regular = 'assets/fonts/Manrope-450.ttf'
export const bold = 'assets/fonts/Manrope-750.ttf'

export function plainCV(lang, origin) {
  const p = profile[lang],
    t = labels[lang]
  return [
    p.name,
    p.role,
    p.focus,
    origin + pathFor(lang),
    site.linkedin,
    '',
    p.intro,
    '',
    t.experience.toUpperCase(),
    ...p.experience.flatMap((job) => [
      job.role + ' | ' + job.context,
      ...job.points.map((point) => '- ' + point),
      '',
    ]),
    t.expertise.toUpperCase(),
    ...p.skills.map((row) => row.join(' — ')),
    '',
    t.education.toUpperCase(),
    p.education,
    '',
    t.cases.toUpperCase(),
    ...projects.flatMap((project) => [
      project[lang].title,
      project[lang].summary,
      origin + pathFor(lang, projectPath(project.slug)),
      '',
    ]),
    t.other.toUpperCase(),
    ...p.other.map((row) => row.join(' — ')),
    '',
  ].join('\n')
}

export async function makeCV(lang, origin) {
  const p = profile[lang],
    t = labels[lang],
    margin = 38
  const doc = new PDFDocument({
    size: 'A4',
    margin,
    lang,
    bufferPages: true,
    info: { Title: p.name + ' | ' + p.role, Author: p.name, Subject: p.focus },
  })
  const stream = doc.pipe(createWriteStream('public' + cvFile(lang)))
  doc.registerFont('Regular', regular).registerFont('Bold', bold)
  const ink = '#19191e',
    purple = '#5136ce',
    muted = '#363547'
  const width = doc.page.width - 2 * margin
  function line(value, size, weight = 'Regular', color = ink, options = {}) {
    doc
      .font(weight)
      .fontSize(size)
      .fillColor(color)
      .text(value, margin, doc.y, { width, lineGap: 1.35, ...options })
  }
  function section(title) {
    doc.y += 10
    line(title, 13, 'Bold', purple)
    doc
      .moveTo(margin, doc.y + 3)
      .lineTo(margin + width, doc.y + 3)
      .lineWidth(0.65)
      .stroke('#d7d4e4')
    doc.y += 10
  }
  line(p.name, 28, 'Bold')
  line(p.role, 16, 'Bold', purple)
  doc.y += 4
  line(p.focus, 11.3, 'Bold')
  doc.y += 7
  for (const url of [site.linkedin, origin + pathFor(lang)])
    line(url, 10.5, 'Regular', purple, { link: url })
  section(t.experience)
  for (const job of p.experience) {
    line(job.role + '  /  ' + job.context, 11.8, 'Bold')
    doc.y += 3
    for (const point of job.points) {
      line('•  ' + point, 10.7, 'Regular', muted, { indent: 0 })
      doc.y += 2
    }
    doc.y += 4
  }
  section(t.expertise)
  for (const [name, value] of p.skills) {
    line(name + ' — ' + value, 10.6, 'Regular', muted)
    doc.y += 2.5
  }
  section(t.education)
  line(p.education, 10.7, 'Regular', muted)
  section(t.cases)
  for (const project of projects) {
    const url = origin + pathFor(lang, projectPath(project.slug))
    line(project[lang].name + '  /  ' + url.replace('https://', ''), 10.4, 'Regular', purple, {
      link: url,
    })
    doc.y += 1.5
  }
  const count = doc.bufferedPageRange().count
  console.log(lang + ' CV: ' + count + ' page(s), bottom ' + Math.round(doc.y) + 'pt')
  doc.end()
  await finished(stream)
  if (count !== 1) throw new Error('Review ' + lang + ' CV: text longer than one page.')
}
