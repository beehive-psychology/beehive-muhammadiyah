// Mengekstrak aset base64 situs lama (legacy/laporan.js dan legacy/index.html) menjadi file di public/laporan/.
// Pakai: npm run legacy:prepare && node scripts/extract-report-assets.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

const OUT = 'public/laporan'
const sha = b => createHash('sha256').update(b).digest('hex')
const decode = uri => Buffer.from(uri.slice(uri.indexOf(',') + 1), 'base64')

// laporan.js: baris ` "NAMA.ext": "data:mime;base64,...",`
const js = readFileSync('legacy/laporan.js', 'utf8')
const assets = new Map()
for (const m of js.matchAll(/^\s*"([^"]+)":\s*"(data:[^"]+)"/gm)) assets.set(m[1], m[2])

// index.html: sampul dan tautan PDF yang ditanam langsung
const html = readFileSync('legacy/index.html', 'utf8')
const covers = [...html.matchAll(/<img src="(data:image\/webp;base64,[^"]+)" alt="([^"]+)"/g)]
const pdfLinks = [...html.matchAll(/download="([^"]+)" href="(data:application\/pdf;base64,[^"]+)"/g)]

const where = name => (name.startsWith('MHCU') ? 'mhcu' : 'sma')
rmSync(OUT, { recursive: true, force: true })
for (const d of ['sma', 'mhcu', 'cover']) mkdirSync(join(OUT, d), { recursive: true })

const manifest = {}
const write = (rel, buf) => { writeFileSync(join(OUT, rel), buf); manifest[rel] = { bytes: buf.length, sha256: sha(buf) } }

for (const [name, uri] of assets) write(`${where(name)}/${name}`, decode(uri))

// sampul: urutan di halaman = SMA-01 lalu MHCU
const coverNames = ['SMA-01', 'MHCU']
covers.forEach((c, i) => write(`cover/${coverNames[i]}.webp`, decode(c[1])))

// verifikasi: tiap PDF di index.html harus identik dengan PDF di laporan.js
const problems = []
for (const [file, uri] of pdfLinks.map(m => [m[1], m[2]])) {
  if (!assets.has(file)) problems.push(`PDF ${file} tidak ada di laporan.js`)
  else if (sha(decode(uri)) !== sha(decode(assets.get(file)))) problems.push(`PDF ${file} berbeda antara index.html dan laporan.js`)
}
// verifikasi: baca ulang dari disk lalu cocokkan dengan sumber base64
for (const [name, uri] of assets) {
  const disk = readFileSync(join(OUT, where(name), name))
  if (sha(disk) !== sha(decode(uri))) problems.push(`byte berbeda: ${name}`)
}
const expectedNames = ['MHCU-1.webp', 'MHCU-4.webp', 'MHCU.pdf', 'SMA-01-1.webp', 'SMA-24-5.webp', 'SMA-24.pdf']
for (const n of expectedNames) if (!assets.has(n)) problems.push(`aset yang diharapkan tidak ada: ${n}`)

writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n')
const total = Object.values(manifest).reduce((a, f) => a + f.bytes, 0)
console.log(`${assets.size} aset laporan.js, ${covers.length} sampul, ${pdfLinks.length} tautan PDF; ${(total / 1048576).toFixed(2)} MB total`)
if (problems.length) { console.error('MASALAH:\n' + problems.join('\n')); process.exit(1) }
console.log('verifikasi byte: lulus')
