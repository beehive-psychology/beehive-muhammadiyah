import { pad } from '../lib/format.js'

export const CODE = '20261216-71'
export const STORAGE_KEY = 'cfit-simulasi-v2'
export const THEME_KEY = 'demo-theme'
export const ACTIVE_KEY = 'demo-active'
export const PREP_KEY = 'prep'

export const sections = ['Seri', 'Klasifikasi', 'Matriks', 'Topologi']
export const sectionEnds = [13, 27, 40, 50]
export const sectionStarts = [0, 13, 27, 40]
export const sectionSizes = [13, 14, 13, 10]

export const pupils = Array.from({ length: 30 }, (_, i) => ({
  name: 'DEMO ' + pad(i + 1),
  id: CODE + '-0' + pad(i + 1),
  nisn: 'SIM-' + pad(i + 1),
  grade: ['X', 'XI', 'XII'][Math.floor(i / 10)]
}))

// Keadaan awal sesi CFIT. q: soal terjawab per siswa (-1 = tidak mengikuti, 50 = selesai).
export const fresh = () => ({
  registered: 19,
  here: [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  tick: 0,
  q: [47, 28, 0, 50, -1, 12, 18, 36, 6, 50, 50, 50, 50, 50, 50, 50, 0, 0, -1, ...Array(11).fill(0)]
})

// Sesi contoh: 2 = Minat dan Bakat (akan datang), 3 = Psikotes SMA (selesai).
export function sampleSession(t) {
  const future = t === 2, grade = future ? 'XI' : 'XII', n = future ? 20 : 24
  const id = future ? '20261221-72' : '20261210-70'
  return {
    future, grade, n, id,
    title: (future ? 'DEMO Minat dan Bakat' : 'DEMO Psikotes SMA') + ' · Kelas ' + grade,
    status: future ? 'Belum dimulai' : 'Selesai',
    date: future ? '21 Desember 2026 · 08.00 WIB' : '10 Desember 2026 · 09.00 WIB',
    rows: Array.from({ length: n }, (_, i) => ({ name: 'DEMO ' + grade + '-' + pad(i + 1), grade, id: id + '-0' + pad(i + 1), i }))
  }
}

export const tourSteps = [
  ['Sesi sekolah', 'Pilih sesi pada halaman Semua sesi. Persentase menunjukkan siswa yang selesai dari seluruh peserta terdaftar.'],
  ['Pantau siswa', 'Mulai simulasi. Di kolom progres, 47/50 berarti 47 soal sudah dijawab. Bagian dan nomor soal menunjukkan posisi berikutnya.'],
  ['Kenali status', 'Belum daftar berarti belum masuk sesi. Belum mulai berarti sudah terdaftar. Tidak mengikuti menandai peserta yang absen dalam contoh ini.'],
  ['Kehadiran', 'Buka tab Kehadiran dan masukkan nomor peserta. Menandai siswa yang absen sebagai hadir membuatnya siap memulai.'],
  ['Laporan siswa', 'Saat progres mencapai 100%, pilih Lihat laporan untuk membuka hasil fiktif. Pemantauan dijeda saat laporan dibuka.'],
  ['Unduh rekap', 'Gunakan filter kelas atau status, lalu pilih Unduh Excel. File berisi peserta yang tampil dan progres saat itu.']
]
