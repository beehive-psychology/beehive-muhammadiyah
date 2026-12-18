import { pupils, sections, sectionEnds, sectionStarts, sectionSizes } from '../data/demoPupils.js'

// Semua fungsi menerima `state` sesi: { registered, here, tick, q }.
export const isDone = (state, i) => state.q[i] === 50

export const statusOf = (state, i) =>
  isDone(state, i) ? 'Selesai' : state.q[i] === -1 ? 'Tidak mengikuti' : state.q[i] ? 'Mengerjakan' : 'Belum mulai'

export const countStatus = (state, status) =>
  state.q.slice(0, state.registered).filter((_, i) => statusOf(state, i) === status).length

export const finishedCount = state => countStatus(state, 'Selesai')

export const hasEnded = state => finishedCount(state) + countStatus(state, 'Tidak mengikuti') === state.registered

export const completionRate = state => Math.round(100 * finishedCount(state) / state.registered)

// Posisi pengerjaan siswa, mis. "Matriks · Soal 7/13"; siswa yang belum/tidak mengerjakan memakai statusnya.
export function stepOf(state, i) {
  const q = state.q[i]
  if (q <= 0 || isDone(state, i)) return statusOf(state, i)
  const j = sectionEnds.findIndex(end => q < end)
  return sections[j] + ' · Soal ' + (q + 1 - sectionStarts[j]) + '/' + sectionSizes[j]
}

// Satu detak simulasi: menambah jawaban tiap siswa. Mengembalikan kalimat aktivitas untuk ditampilkan.
export function advance(state) {
  state.tick++
  const events = []
  for (let i = 0; i < state.registered; i++) {
    const q = state.q[i]
    if (q < 0 || q === 50) continue
    if (!q) {
      if (state.tick < 2 + i % 8) continue
      if (!state.here.includes(i)) state.here.push(i)
      events.push(pupils[i].name + ' mulai mengerjakan.')
    }
    state.q[i] = Math.min(50, q + 1 + (i + state.tick) % 3)
    if (isDone(state, i)) events.unshift(pupils[i].name + ' selesai. Laporan tersedia.')
  }
  return events
}
