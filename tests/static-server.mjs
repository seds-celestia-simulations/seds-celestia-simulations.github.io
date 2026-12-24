import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import zlib from 'node:zlib'

const root = path.resolve('out')
const port = Number(process.env.PORT || 4173)

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
}

async function resolveFile(urlPath) {
  let rel = decodeURIComponent(urlPath)
  if (rel.endsWith('/')) rel += 'index.html'
  const filePath = path.normalize(path.join(root, rel))
  if (!filePath.startsWith(root)) return null
  try {
    const s = await stat(filePath)
    if (s.isDirectory()) return path.join(filePath, 'index.html')
    return filePath
  } catch {
    return null
  }
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url || '/', 'http://localhost')
    let filePath = await resolveFile(url.pathname)
    let status = 200
    if (!filePath) {
      filePath = path.join(root, '404.html')
      status = 404
    }
    try {
      const data = await readFile(filePath)
      const ext = path.extname(filePath).toLowerCase()
      const type = mime[ext] || 'application/octet-stream'
      const headers = { 'Content-Type': type }
      const urlPath = url.pathname
      if (urlPath.startsWith('/_next/static/') || urlPath.startsWith('/fonts/') || urlPath.startsWith('/images/')) {
        headers['Cache-Control'] = 'public, max-age=31536000, immutable'
      } else {
        headers['Cache-Control'] = 'no-cache'
      }
      const compressible = /\.(html|css|js|txt|json|svg|xml)$/.test(ext)
      if (compressible && String(req.headers['accept-encoding'] || '').includes('gzip')) {
        headers['Content-Encoding'] = 'gzip'
        headers['Vary'] = 'Accept-Encoding'
        const gz = zlib.gzipSync(data)
        res.writeHead(status, headers)
        res.end(gz)
      } else {
        res.writeHead(status, headers)
        res.end(data)
      }
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' })
      res.end('Not found')
    }
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Static server on http://127.0.0.1:${port}`)
  })
