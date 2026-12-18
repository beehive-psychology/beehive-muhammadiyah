import { counts, categories, levels, groupLevel } from './schools.js'
import { interests } from './interests.js'
import { persen } from '../lib/format.js'

const sum = list => list.reduce((a, b) => a + b, 0)

export const groupTotal = i => sum(counts[i])

export const totalResults = sum(counts.map(sum))

export const totalByCategory = categories.map((_, j) => sum(counts.map(row => row[j])))

export const topShare = persen(totalByCategory[0], totalResults)

export const resultsByLevel = levels.map((_, level) =>
  sum(counts.filter((_, i) => groupLevel[i] === level).map(sum)))

// Siswa yang mengikuti tes di dua jenjang (kelas 6 SD lalu kelas 7 SMP) dihitung dua kali pada hasil.
export const crossLevelStudents = 94

export const studentsTested = totalResults - crossLevelStudents

// Jumlah kelompok yang tipe Social-nya (indeks 3) menjadi proporsi terbesar.
export const socialTopGroups = interests.filter(row => row[3] === Math.max(...row)).length
