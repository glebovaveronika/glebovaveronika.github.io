import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, sep } from 'node:path'

const root = resolve('out')
const port = Number(process.env.PORT || 4173)
const types = {
  html: 'text/html; charset=utf-8',
  css: 'text/css',
  js: 'text/javascript',
  json: 'application/json',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
  woff2: 'font/woff2',
  txt: 'text/plain; charset=utf-8',
  xml: 'application/xml',
}
await stat(root + '/index.html')
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    if (path.includes('..') || path.startsWith('//')) throw new Error('Bad path')
    let file = resolve(root, '.' + path)
    if (file !== root && !file.startsWith(root + sep)) throw new Error('Bad path')
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/')) {
        res.writeHead(308, { Location: encodeURI(path + '/') })
        res.end()
        return
      }
      file += '/index.html'
    }
    const bytes = await readFile(file)
    res.writeHead(200, {
      'Content-Type': types[file.split('.').pop()] || 'application/octet-stream',
      'Content-Length': bytes.length,
    })
    res.end(bytes)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(await readFile(root + '/404.html').catch(() => 'Page not found'))
  }
}).listen(port, '127.0.0.1', () => console.log('Preview: http://127.0.0.1:' + port))
