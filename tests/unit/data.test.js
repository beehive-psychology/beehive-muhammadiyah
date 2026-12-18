import { describe, it, expect } from 'vitest'
import { schools, counts, tests, registered, iq, categories, levels, groupLevel } from '../../src/data/schools.js'
import { interests, riasecLabels } from '../../src/data/interests.js'
import { sdq, sdqLabels, sdqParticipants } from '../../src/data/sdq.js'
import { totalResults, totalByCategory, resultsByLevel, studentsTested, crossLevelStudents, groupTotal, topShare, socialTopGroups } from '../../src/data/summary.js'
import { persen, pad } from '../../src/lib/format.js'

describe('format', () => {
  it('persen memakai koma desimal dan satu angka di belakang koma', () => {
    expect(persen(909, 1638)).toBe('55,5')
    expect(persen(98, 1638)).toBe('6,0')
    expect(persen(1, 3)).toBe('33,3')
  })
  it('pad memberi nol di depan sampai dua digit', () => {
    expect(pad(3)).toBe('03')
    expect(pad(12)).toBe('12')
  })
})

describe('bentuk data', () => {
  it('7 kelompok dengan panjang larik yang sama', () => {
    for (const a of [schools, counts, tests, registered, iq, interests, groupLevel]) expect(a).toHaveLength(7)
    for (const row of counts) expect(row).toHaveLength(3)
    for (const row of interests) expect(row).toHaveLength(6)
    expect(riasecLabels).toHaveLength(6)
  })
  it('SDQ: 3 kelompok x 5 skala dan jumlah peserta', () => {
    expect(sdq).toHaveLength(3)
    for (const row of sdq) expect(row).toHaveLength(5)
    expect(sdqLabels).toHaveLength(5)
    expect(sdqParticipants).toEqual(['1.042', 47, 48])
  })
  it('label kategori dan jenjang', () => {
    expect(categories).toEqual(['Atas', 'Rata-rata', 'Bawah'])
    expect(levels).toEqual(['SD/MI', 'SMP', 'SMA', 'SMK'])
  })
})

describe('angka ringkasan laporan', () => {
  it('1.638 hasil asesmen', () => expect(totalResults).toBe(1638))
  it('hasil per kategori: 909 atas, 631 rata-rata, 98 bawah', () => expect(totalByCategory).toEqual([909, 631, 98]))
  it('kategori atas 55,5%', () => expect(topShare).toBe('55,5'))
  it('hasil per jenjang: SD/MI 1.219, SMP 282, SMA 91, SMK 46', () => expect(resultsByLevel).toEqual([1219, 282, 91, 46]))
  it('1.544 siswa = 1.638 hasil - 94 siswa yang tes di dua jenjang', () => {
    expect(crossLevelStudents).toBe(94)
    expect(studentsTested).toBe(1544)
  })
  it('SD Muhammadiyah Plus menyumbang 1.119 hasil', () => expect(groupTotal(0)).toBe(1119))
  it('tipe Social tertinggi di 6 dari 7 kelompok', () => expect(socialTopGroups).toBe(6))
})
