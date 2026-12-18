// Server statis kecil tanpa dependensi untuk menyajikan situs lama (legacy/) atau hasil build (dist/).
// Pakai: node scripts/serve-static.mjs --dir legacy --port 4173
import { createServer } from 'node:http'
import { createReadStream, statSync, existsSync } from 'node:fs'
import { extname, join, normalize, resolve, sep } from 'node:path'

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d }
const ROOT = resolve(arg('dir', 'dist')), PORT = Number(arg('port', 4173)), HOST = arg('host', '127.0.0.1')
if (!existsSync(ROOT)) { console.error(`Folder tidak ada: ${ROOT}`); process.exit(1) }

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon'
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  let file = normalize(join(ROOT, path))
  if (file !== ROOT && !file.startsWith(ROOT + sep)) { res.writeHead(403).end('Forbidden'); return }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) { res.writeHead(404).end('Not found'); return }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' })
  createReadStream(file).pipe(res)
}).listen(PORT, HOST, () => console.log(`Menyajikan ${ROOT} di http://${HOST}:${PORT}`))
