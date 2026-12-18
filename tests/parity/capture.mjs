// Menangkap bukti paritas (screenshot, teks, unduhan) dari sebuah situs Beehive.
// Pakai: node tests/parity/capture.mjs --base http://localhost:4173 --out tests/parity/baseline
import { chromium } from 'playwright-core'
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { homedir } from 'node:os'

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d }
const BASE = arg('base', 'http://localhost:4173')
const OUT = arg('out', 'tests/parity/out')
const INDEX = arg('index', '/index.html')
const DEMO = arg('demo', '/demo.html')
const ONLY = arg('only', '') // 'index' atau 'demo' untuk menangkap sebagian saja
const CHROME = arg('chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe')
const SHOTS = join(OUT, 'shots'), DL = join(OUT, 'downloads')
mkdirSync(SHOTS, { recursive: true }); mkdirSync(DL, { recursive: true })

const texts = {}, hashes = {}, errors = []
const VP = { desktop: [1440, 900], tablet: [768, 1024], mobile: [390, 844] }
const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;caret-color:transparent!important}'
const sha = b => createHash('sha256').update(b).digest('hex')

const browser = await chromium.launch({ executablePath: existsSync(CHROME) ? CHROME : undefined })

async function open(vp, path, { clock = false, storage } = {}) {
  const [width, height] = VP[vp]
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', acceptDownloads: true, locale: 'id-ID', timezoneId: 'Asia/Jakarta' })
  const page = await ctx.newPage()
  page.on('pageerror', e => errors.push(`${vp} ${path}: ${e.message}`))
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(`${vp} ${path}: console ${m.text()}`) })
  page.on('response', r => { if (r.status() >= 400) errors.push(`${vp} ${path}: HTTP ${r.status()} ${r.url().replace(BASE, '')}`) })
  if (clock) await page.clock.install({ time: new Date('2026-12-18T09:00:00+07:00') })
  await page.goto(BASE + path, { waitUntil: 'load' })
  await page.addStyleTag({ content: FREEZE })
  await page.waitForTimeout(150)
  return { ctx, page }
}
const clean = s => s.replace(/\s+/g, ' ').trim()
// Menunggu scroll dan penanganan event scroll selesai agar hasil tidak bergantung pada kecepatan halaman.
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 80)))))
async function shot(target, name) {
  await target.scrollIntoViewIfNeeded(); await settle(target.page())
  await target.screenshot({ path: join(SHOTS, name + '.png') })
}
async function full(page, name) { await settle(page); await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }) }
async function text(page, name, sel) { texts[name] = clean(await page.locator(sel).first().innerText()) }
async function download(page, trigger, name) {
  const [d] = await Promise.all([page.waitForEvent('download'), trigger()])
  const p = join(DL, name); await d.saveAs(p)
  hashes[name] = { file: d.suggestedFilename(), sha256: sha(readFileSync(p)) }
}

// ---------- LAPORAN (index) ----------
for (const vp of ONLY === 'demo' ? [] : Object.keys(VP)) {
  const { ctx, page } = await open(vp, INDEX)
  const p = `index-${vp}`
  await full(page, `${p}-full`)
  await text(page, `${p}-main`, 'main')
  await text(page, `${p}-nav`, 'header')
  if (vp === 'desktop') {
    for (let i = 0; i < 3; i++) { await page.locator('#keys button').nth(i).click(); await shot(page.locator('article').first(), `${p}-ring-${i}`); await text(page, `${p}-ring-${i}`, '#focus') }
    for (let i = 0; i < 5; i++) { await page.selectOption('#level', { index: i }); await shot(page.locator('#kognitif'), `${p}-level-${i}`); await text(page, `${p}-level-${i}`, '#chart') }
    await page.selectOption('#level', { index: 0 }); await page.click('#grid'); await shot(page.locator('#kognitif'), `${p}-table`); await text(page, `${p}-table`, '#chart'); await page.click('#graph')
    await page.locator('.levelRow').nth(1).click(); await text(page, `${p}-jenjang-click`, '#chart'); texts[`${p}-jenjang-level`] = String(await page.$eval('#level', e => e.selectedIndex))
    for (let i = 0; i < 7; i++) { await page.selectOption('#interest', { index: i }); await shot(page.locator('#minat'), `${p}-interest-${i}`); await text(page, `${p}-interest-${i}`, '#minat') }
    for (let i = 0; i < 3; i++) { await page.selectOption('#social', { index: i }); await shot(page.locator('#sdq'), `${p}-sdq-${i}`); await text(page, `${p}-sdq-${i}`, '#sdq') }
    for (let i = 0; i < 3; i++) { await page.locator('#choices button').nth(i).click(); await shot(page.locator('#aksi'), `${p}-plan-${i}`); await text(page, `${p}-plan-${i}`, '#aksi') }
    await text(page, `${p}-story`, '#story'); await shot(page.locator('#analisis'), `${p}-analisis`)
    // nav aktif saat scroll
    const active = []
    for (const y of [0, 1500, 3000, 4500, 6000, 99999]) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(80); active.push(await page.$eval('nav a.active', e => e.textContent)) }
    texts[`${p}-nav-active`] = active.join('|'); texts[`${p}-progress`] = String(await page.$eval('#progress', e => e.style.width))
    await page.evaluate(() => scrollTo(0, 0))
  }
  // pembaca laporan
  for (const [i, id, pages] of [[0, 'SMA-01', 5], [1, 'MHCU', 4]]) {
    await page.locator('.coverBtn').nth(i).click()
    for (let n = 1; n <= pages; n++) {
      if (vp !== 'desktop' && n > 1) break
      await shot(page.locator('#reader'), `${p}-reader-${id}-${n}`); await text(page, `${p}-reader-${id}-${n}`, '#counter')
      if (n < pages && vp === 'desktop') await page.click('#nextPg')
    }
    if (vp === 'desktop') {
      await page.click('[aria-label=Perbesar]'); texts[`${p}-reader-${id}-zoom`] = clean(await page.locator('#zoomText').innerText())
      await page.keyboard.press('ArrowLeft'); texts[`${p}-reader-${id}-key`] = clean(await page.locator('#counter').innerText())
    }
    await page.click('[aria-label="Tutup pratinjau"]')
  }
  // cetak (emulasi media print)
  if (vp === 'desktop') {
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
    await page.emulateMedia({ media: 'print' }); await page.setViewportSize({ width: 794, height: 1123 })
    await full(page, `${p}-print`)
    const pdf = await page.pdf({ format: 'A4', printBackground: true }); writeFileSync(join(DL, 'index.pdf'), pdf)
    hashes['index-pdf-pages'] = { pages: (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length }
  }
  await ctx.close()
}

// ---------- DEMO ----------
const num = s => s.replace(/\D+/g, ' ').trim()
for (const vp of ONLY === 'index' ? [] : ['desktop', 'mobile']) {
  const p = `demo-${vp}`
  const { ctx, page } = await open(vp, DEMO, { clock: true })
  const click = (name, o = {}) => page.getByRole('button', { name, ...o }).first().click()
  // login
  await full(page, `${p}-login`); await text(page, `${p}-login`, 'body')
  await click('Lihat'); texts[`${p}-pass-type`] = await page.$eval('#pass', e => e.type); await click('Tutup')
  await page.locator('.group button').nth(1).click(); await full(page, `${p}-login-dark`); await page.locator('.group button').nth(0).click()
  await click('Masuk demo'); await full(page, `${p}-home`); await text(page, `${p}-home`, 'main')
  await page.locator('.group button').nth(1).click(); await full(page, `${p}-home-dark`); await page.locator('.group button').nth(0).click()
  for (let i = 1; i < 4; i++) { await page.locator('.tabs button').nth(i).click(); texts[`${p}-home-tab-${i}`] = clean(await page.locator('main').innerText()) }
  await page.locator('.tabs button').nth(0).click()
  // detail: pantau
  await page.locator('.open').first().click(); await full(page, `${p}-detail`); await text(page, `${p}-detail`, 'main')
  await page.fill('#search', 'DEMO 05'); texts[`${p}-search`] = clean(await page.locator('#rows').innerText()); await page.fill('#search', '')
  await page.selectOption('#grade', 'XI'); texts[`${p}-grade`] = clean(await page.locator('#rows').innerText()); await page.selectOption('#grade', '')
  await page.selectOption('#status', 'Selesai'); texts[`${p}-status`] = clean(await page.locator('#rows').innerText()); await page.selectOption('#status', '')
  await download(page, () => click('Unduh Excel'), `${p}-roster-awal.xlsx`)
  // simulasi
  await click('Mulai simulasi'); const marks = [1, 3, 6, 12, 20]; let done = 0
  for (const m of marks) { await page.clock.runFor(2000 * (m - done)); done = m; texts[`${p}-sim-${m}`] = clean(await page.locator('#counts').innerText()) + ' | ' + clean(await page.locator('#live').innerText()); if (vp === 'desktop' && (m === 6 || m === 20)) await full(page, `${p}-sim-${m}`) }
  await click(/Jeda simulasi/); texts[`${p}-paused`] = clean(await page.locator('#live').innerText())
  await click(/Kecepatan/); texts[`${p}-speed`] = clean(await page.locator('#speed').innerText())
  await click(/Lanjutkan/); await page.clock.runFor(90000); texts[`${p}-sim-end`] = clean(await page.locator('main').innerText().then(t => t.slice(0, 600)))
  await download(page, () => click('Unduh Excel'), `${p}-roster-akhir.xlsx`)
  await page.locator('[data-report]').first().click(); await shot(page.locator('#modal'), `${p}-report-modal`); await text(page, `${p}-report-modal`, '#modal'); await page.locator('#modal .close').click()
  await click('Tur dashboard'); for (let n = 0; n < 6; n++) { await text(page, `${p}-tour-${n}`, '#modal'); if (n < 5) await click('Berikutnya'); } await click('Selesai')
  // tab lain
  await page.locator('.tabs.wide button').nth(1).click(); await text(page, `${p}-belum-daftar`, 'main'); if (vp === 'desktop') await full(page, `${p}-belum-daftar`)
  await page.locator('.tabs.wide button').nth(2).click(); await page.fill('#number', '20261216-71-0001'); await click('Tandai hadir', { exact: true }); texts[`${p}-hadir-1`] = clean(await page.locator('#summary').innerText())
  await page.fill('#number', '20261216-71-099'); await page.locator('#check button').click(); texts[`${p}-hadir-bad`] = clean(await page.locator('#toast').innerText())
  await page.locator('tbody button').nth(25).click().catch(() => {}); texts[`${p}-hadir-2`] = clean(await page.locator('#summary').innerText())
  await page.locator('.tabs.wide button').nth(3).click(); await text(page, `${p}-share`, 'main'); if (vp === 'desktop') await full(page, `${p}-share`)
  texts[`${p}-share-link`] = await page.$eval('.share input', e => e.value); hashes[`${p}-qr`] = { sha256: sha(Buffer.from(await page.$eval('.qr img', e => e.src))) }
  await download(page, () => click('Unduh poster QR'), `${p}-poster.png`)
  await click('Tampilkan QR layar penuh'); await shot(page.locator('#modal'), `${p}-qr-full`); await page.locator('#modal .close').click()
  await page.getByRole('button', { name: /Semua sesi/ }).first().click()
  // sesi contoh
  await page.locator('.open').nth(1).click(); await full(page, `${p}-future`); await text(page, `${p}-future`, 'main')
  await page.locator('.checks input').nth(0).check(); texts[`${p}-prep`] = clean(await page.locator('#prepCount').innerText())
  await download(page, () => click('Unduh daftar peserta'), `${p}-future.xlsx`)
  await click('Semua sesi'); await page.locator('.open').nth(2).click(); await text(page, `${p}-past`, 'main'); if (vp === 'desktop') await full(page, `${p}-past`)
  await download(page, () => click('Unduh Excel'), `${p}-past.xlsx`)
  await page.locator('[onclick^="schoolReport"]').first().click(); await shot(page.locator('#modal'), `${p}-school-report`); await text(page, `${p}-school-report`, '#modal')
  await page.locator('#modal a[download]').first().click({ trial: true }).catch(() => {}); await page.getByRole('button', { name: 'Lihat laporan lengkap' }).click(); await shot(page.locator('#reader'), `${p}-school-reader`); await page.click('[aria-label="Tutup pratinjau"]'); await page.locator('#modal .close').click().catch(() => {})
  await click('Semua sesi'); await page.locator('.open').nth(3).click(); await text(page, `${p}-mhcu`, 'main'); if (vp === 'desktop') await full(page, `${p}-mhcu`)
  await click('Semua sesi'); await click('Atur ulang demo'); texts[`${p}-reset`] = clean(await page.locator('#toast').innerText())
  // pendaftaran
  await page.goto(BASE + DEMO + '#daftar'); await text(page, `${p}-daftar`, 'main'); await click('Daftar dan lihat kartu'); await text(page, `${p}-kartu`, 'main'); if (vp === 'desktop') await full(page, `${p}-kartu`)
  const second = await ctx.newPage(); await second.goto(BASE + DEMO + '#daftar'); texts[`${p}-sync-b`] = clean(await second.locator('main').innerText())
  await page.getByRole('button', { name: 'Daftar dan lihat kartu' }).click().catch(() => {})
  await page.goto(BASE + DEMO); await click('Keluar'); await text(page, `${p}-logout`, 'main')
  await ctx.close()
}

writeFileSync(join(OUT, 'texts.json'), JSON.stringify(texts, null, 1))
writeFileSync(join(OUT, 'hashes.json'), JSON.stringify(hashes, null, 1))
writeFileSync(join(OUT, 'errors.json'), JSON.stringify(errors, null, 1))
await browser.close()
console.log(`selesai: ${Object.keys(texts).length} teks, ${Object.keys(hashes).length} hash, ${errors.length} error -> ${OUT}`)
