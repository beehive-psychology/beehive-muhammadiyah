// Membandingkan dua hasil capture.mjs (mis. baseline lama vs build baru).
// Pakai: node tests/parity/compare.mjs --a tests/parity/baseline --b tests/parity/out --report tests/parity/report [--max-diff 0.001]
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d }
const A = arg('a', 'tests/parity/baseline'), B = arg('b', 'tests/parity/out'), REPORT = arg('report', 'tests/parity/report')
const MAX = parseFloat(arg('max-diff', '0.001'))
const ONLY = arg('only', '') // awalan kunci/berkas yang dibandingkan, mis. 'index' atau 'demo'
const keep = k => !ONLY || k.startsWith(ONLY)
mkdirSync(join(REPORT, 'diff'), { recursive: true })

const json = (d, f) => JSON.parse(readFileSync(join(d, f), 'utf8'))
const result = { texts: [], hashes: [], errors: [], shots: [], summary: {} }

// teks
// Tanggal di hero/footer laporan kini mengikuti hari buka halaman, jadi dinormalkan agar tidak dianggap beda.
const normTgl = s => typeof s === 'string' ? s.replace(/(EDISI 2025–2026\s*·\s*)[^\n]*?\d{4}/i, '$1<TGL>').replace(/(Rekap asesmen Muhammadiyah\s*·\s*)\d{1,2} \p{L}+ \d{4}/u, '$1<TGL>') : s
const pick = o => Object.fromEntries(Object.entries(o).filter(([k]) => keep(k)).map(([k, v]) => [k, normTgl(v)]))
const ta = pick(json(A, 'texts.json')), tb = pick(json(B, 'texts.json'))
for (const k of new Set([...Object.keys(ta), ...Object.keys(tb)])) {
  if (!(k in tb)) result.texts.push({ key: k, issue: 'hilang di baru' })
  else if (!(k in ta)) result.texts.push({ key: k, issue: 'tambahan di baru' })
  else if (ta[k] !== tb[k]) result.texts.push({ key: k, issue: 'beda', lama: ta[k].slice(0, 300), baru: tb[k].slice(0, 300) })
}
// hash unduhan
const ha = pick(json(A, 'hashes.json')), hb = pick(json(B, 'hashes.json'))
for (const k of new Set([...Object.keys(ha), ...Object.keys(hb)])) {
  if (JSON.stringify(ha[k]) !== JSON.stringify(hb[k])) result.hashes.push({ key: k, lama: ha[k], baru: hb[k] })
}
// galat
const inScope = e => !ONLY || e.includes(ONLY === 'index' ? '/index.html' : '/demo.html')
const ea = json(A, 'errors.json').filter(inScope), eb = json(B, 'errors.json').filter(inScope)
result.errors = eb.filter(e => !ea.includes(e))

// piksel
const dirA = join(A, 'shots'), dirB = join(B, 'shots')
const files = new Set([...readdirSync(dirA), ...readdirSync(dirB)].filter(keep))
for (const f of [...files].sort()) {
  if (!existsSync(join(dirB, f))) { result.shots.push({ file: f, issue: 'hilang di baru' }); continue }
  if (!existsSync(join(dirA, f))) { result.shots.push({ file: f, issue: 'tambahan di baru' }); continue }
  const a = PNG.sync.read(readFileSync(join(dirA, f))), b = PNG.sync.read(readFileSync(join(dirB, f)))
  if (a.width !== b.width || a.height !== b.height) { result.shots.push({ file: f, issue: `ukuran beda ${a.width}x${a.height} vs ${b.width}x${b.height}` }); continue }
  const diff = new PNG({ width: a.width, height: a.height })
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 })
  const ratio = n / (a.width * a.height)
  if (ratio > MAX) { result.shots.push({ file: f, issue: 'piksel beda', ratio: +(ratio * 100).toFixed(3) + '%' }); writeFileSync(join(REPORT, 'diff', f), PNG.sync.write(diff)) }
}

const total = { texts: Object.keys(ta).length, hashes: Object.keys(ha).length, shots: files.size }
result.summary = {
  teks: `${total.texts - result.texts.length}/${total.texts} identik`,
  unduhan: `${total.hashes - result.hashes.length}/${total.hashes} identik`,
  gambar: `${total.shots - result.shots.length}/${total.shots} lolos (ambang ${MAX * 100}%)`,
  galatBaru: result.errors.length
}
writeFileSync(join(REPORT, 'result.json'), JSON.stringify(result, null, 1))
console.log(JSON.stringify(result.summary, null, 1))
for (const k of ['texts', 'hashes', 'errors', 'shots']) for (const r of result[k].slice(0, 25)) console.log(k, JSON.stringify(r).slice(0, 260))
process.exit(result.texts.length + result.hashes.length + result.errors.length + result.shots.length ? 1 : 0)
