import { describe, it, expect } from 'vitest'
import { fresh, pupils } from '../../src/data/demoPupils.js'
import { statusOf, countStatus, finishedCount, hasEnded, completionRate, stepOf, advance } from '../../src/lib/simulation.js'

describe('simulasi demo', () => {
  it('keadaan awal: 19 terdaftar, 8 selesai, 2 tidak mengikuti', () => {
    const s = fresh()
    expect(s.registered).toBe(19)
    expect(finishedCount(s)).toBe(8)
    expect(countStatus(s, 'Tidak mengikuti')).toBe(2)
    expect(completionRate(s)).toBe(42)
    expect(hasEnded(s)).toBe(false)
  })

  it('posisi pengerjaan memakai bagian dan nomor soal', () => {
    const s = fresh()
    expect(stepOf(s, 0)).toBe('Topologi · Soal 8/10')
    expect(stepOf(s, 1)).toBe('Matriks · Soal 2/13')
    expect(stepOf(s, 2)).toBe('Belum mulai')
    expect(statusOf(s, 4)).toBe('Tidak mengikuti')
  })

  it('berjalan sampai semua peserta selesai atau tidak mengikuti', () => {
    const s = fresh()
    for (let n = 0; n < 200 && !hasEnded(s); n++) advance(s)
    expect(hasEnded(s)).toBe(true)
    expect(finishedCount(s)).toBe(17)
    expect(pupils).toHaveLength(30)
  })
})
