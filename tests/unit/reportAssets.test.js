import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'

const DIR = 'public/laporan'
const manifest = JSON.parse(readFileSync(`${DIR}/manifest.json`, 'utf8'))
const names = Object.keys(manifest)

describe('aset contoh laporan', () => {
  it('berisi 149 aset laporan + 2 sampul', () => {
    expect(names.filter(n => !n.startsWith('cover/'))).toHaveLength(149)
    expect(names.filter(n => n.startsWith('cover/'))).toHaveLength(2)
  })

  it('tiap file ada dan cocok dengan ukuran dan hash di manifest', () => {
    for (const [rel, { bytes, sha256 }] of Object.entries(manifest)) {
      expect(existsSync(`${DIR}/${rel}`), rel).toBe(true)
      const buf = readFileSync(`${DIR}/${rel}`)
      expect(buf.length, rel).toBe(bytes)
      expect(createHash('sha256').update(buf).digest('hex'), rel).toBe(sha256)
    }
  })

  it('jumlah halaman sesuai pembaca: SMA 5 halaman x 24, MHCU 4 halaman', () => {
    for (let i = 1; i <= 24; i++) {
      const id = `SMA-${String(i).padStart(2, '0')}`
      for (let p = 1; p <= 5; p++) expect(manifest[`sma/${id}-${p}.webp`], `${id}-${p}`).toBeTruthy()
      expect(manifest[`sma/${id}.pdf`], `${id}.pdf`).toBeTruthy()
    }
    for (let p = 1; p <= 4; p++) expect(manifest[`mhcu/MHCU-${p}.webp`]).toBeTruthy()
    expect(manifest['mhcu/MHCU.pdf']).toBeTruthy()
  })

  it('PDF dan webp punya penanda format yang benar', () => {
    for (const rel of names) {
      const head = readFileSync(`${DIR}/${rel}`).subarray(0, 12).toString('latin1')
      if (rel.endsWith('.pdf')) expect(head.startsWith('%PDF'), rel).toBe(true)
      else expect(head.startsWith('RIFF') && head.endsWith('WEBP'), rel).toBe(true)
    }
  })
})
