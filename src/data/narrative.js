import { schools } from './schools.js'
import { riasecLabels, interests } from './interests.js'
import { sdq } from './sdq.js'
import { programs } from './programs.js'

// Bab 1: SD Muhammadiyah Plus per kelas (jumlah siswa dan persen kategori atas).
export const classBars = {
  students: [223, 192, 174, 155, 181, 194],
  topShare: [91, 93, 60, 42, 30, 22]
}

export const chapters = {
  sd: {
    title: 'SD Muhammadiyah Plus · Proporsi kategori atas per kelas',
    intro: 'Kelas 1–2 memakai CPM, kelas 3–6 memakai CFIT 2A. Perbedaan alat dan norma dapat menjelaskan selisih antarkelas. Angka ini tidak menunjukkan penurunan kemampuan anak.',
    aside: 'Enam kelas ini mencakup dua kelompok tes. Kategori atas mencapai 92% di kelas 1–2 dan 38% di kelas 3–6.'
  },
  smp: {
    title: 'SMP Muhammadiyah Plus · Selisih rata-rata IQ kedua kelompok sebesar 9,7 poin',
    paragraphs: [
      'Dalam tes CFIT 3B kelas 7, rata-rata IQ 94 lulusan SD Muhammadiyah Plus adalah 116,1 dan 58 siswa lainnya 106,4. Selang kepercayaan 95% untuk selisih ini sebesar 4,8–14,5 poin. Penyebabnya belum diketahui.',
      'Ke-94 lulusan juga tercatat saat kelas 6. Alat tes saat itu berbeda, sehingga perubahan skor belum menunjukkan perkembangan kemampuan. Pencocokan berdasarkan nama mungkin melewatkan sebagian lulusan.'
    ],
    origin: {
      headers: ['Asal siswa kelas 7', 'Peserta', 'Rata-rata IQ', 'Kategori atas'],
      rows: [['SD Muhammadiyah Plus', 94, '116,1', '64%'], ['Sekolah lain', 58, '106,4', '36%']]
    },
    aside: 'Pada kelompok 94 siswa, rata-rata IQ kelas 6 sebesar 104,6 memakai CFIT 2A. Di kelas 7 mereka memakai CFIT 3B. Seleksi masuk dan latar belakang keluarga juga dapat memengaruhi selisih antarkelompok.'
  },
  sma: {
    title: 'SMA Saintek Ahmad Dahlan · Rata-rata IQ naik 6,5 poin pada 41 peserta kedua tes',
    intro: 'Rata-rata IQ berubah dari 93,9 menjadi 100,4. Skor 27 siswa naik, 2 tetap dan 12 turun. Pengalaman mengerjakan soal serta kecenderungan skor ekstrem kembali ke tengah dapat memengaruhi hasil. Rerata seluruh 42 peserta Tes 2 adalah 100,5.',
    byTest: {
      headers: ['Seluruh peserta', 'Atas', 'Rata-rata', 'Bawah'],
      rows: [['Tes 1 · 42 siswa', '17%', '50%', '33%'], ['Tes 2 · 42 siswa', '24%', '55%', '21%']]
    },
    changeTitle: 'Perubahan berdasarkan kategori awal',
    change: {
      headers: ['Kategori Tes 1', 'Peserta', 'IQ Tes 1', 'IQ Tes 2', 'Selisih'],
      rows: [['Bawah', 14, '76,1', '91,7', '+15,6'], ['Rata-rata', 20, '98,4', '103,2', '+4,8'], ['Atas', 7, '116,6', '109,7', '−6,9']]
    },
    aside: 'Selang kepercayaan 95% untuk kenaikan rata-rata adalah 2,2–10,8 poin. Rekap awal tidak mencantumkan alat Tes 1 secara eksplisit. Skornya sesuai dengan norma CFIT 3B usia 14–16 tahun.',
    aptitudeTitle: 'Tes bakat · Rata-rata jawaban benar pada Tes 2',
    aptitude: { labels: ['Abstrak', 'Bahasa', 'Verbal', 'Ruang', 'Mekanik', 'Numerik'], values: [76, 66, 61, 57, 55, 41] },
    aptitudeNote: 'Jumlah soal tiap bidang diperkirakan dari total 54 soal dan format tes SMP Plus.'
  }
}

// Catatan "Makna bagi sekolah" statis: [meaning, action, indeks program].
export const readingNotes = {
  cognitive: ['Sebaran skor menunjukkan kebutuhan yang mungkin beragam dalam satu sekolah. Skor kelompok belum menjelaskan kesulitan belajar seorang anak.', 'Cocokkan dengan tugas kelas. Siapkan bantuan bertahap dan pengayaan untuk tujuan belajar yang sama tanpa membagi siswa secara permanen.', 0],
  sd: ['Selisih antara kelas 2 dan 3 bertepatan dengan pergantian alat tes. Membaca grafik ini sebagai penurunan kemampuan dapat mengarahkan program ke sasaran yang keliru.', 'Minta guru kelas 2 dan 3 meninjau contoh tugas transisi bersama. Tentukan keterampilan yang perlu dilatih berdasarkan pekerjaan siswa.', 0],
  smp: ['Selisih rerata kelas 7 belum menjelaskan pengaruh sekolah asal. Dua siswa dari kelompok yang sama pun bisa membutuhkan dukungan berbeda.', 'Gunakan tugas orientasi yang sama bagi seluruh siswa. Tawarkan klinik belajar dan proyek pengayaan berdasarkan hasil tugas tersebut.', 0],
  sma: ['Persentase jawaban benar pada soal numerik mencapai 41%, sedangkan soal abstrak 76%. Tingkat kesulitan tiap bidang bisa berbeda. Hasil ini memberi arah untuk meninjau soal yang menantang.', 'Guru dapat mencoba latihan membaca tabel dan menjelaskan langkah berhitung. Tinjau apakah hambatan muncul saat memahami soal, memilih operasi, atau menghitung.', 0]
}

const sdqInterpretLabels = ['emosi', 'perilaku', 'hiperaktivitas', 'hubungan teman sebaya', 'prososial']
const topLabels = (values, labels) => labels.filter((_, k) => values[k] === Math.max(...values)).join(', ')

export function interestNote(i) {
  const v = interests[i], max = Math.max(...v)
  return [
    schools[i] + ' · ' + topLabels(v, riasecLabels) + ' memiliki porsi terbesar dalam catatan minat (' + max + '%). Minat dapat berubah seiring pengalaman dan tidak menentukan pilihan karier siswa.',
    v[3] === max
      ? 'Padukan kegiatan sosial dengan eksplorasi ilmiah. Misalnya, siswa mewawancarai teman, mengolah hasilnya, lalu mengusulkan perbaikan lingkungan sekolah.'
      : 'Coba proyek pengelolaan perpustakaan. Ajak siswa bergiliran menata koleksi, mewawancarai pembaca, dan merancang kampanye membaca.',
    1
  ]
}

export function sdqNote(i) {
  const v = sdq[i], max = Math.max(...v)
  return [
    schools[i] + ' · Proporsi tertinggi pada kategori yang perlu diperhatikan terdapat pada aspek ' + topLabels(v, sdqInterpretLabels) + ' (' + max + '%). SDQ merupakan skrining awal. Angka ini tidak menetapkan diagnosis atau membuktikan perundungan.',
    i === 2
      ? 'Amati bagaimana siswa menyampaikan emosi, mengikuti kesepakatan kelas, dan bergabung dengan teman. Bahas kebutuhan dukungan secara pribadi bersama guru BK dan orang tua.'
      : 'Amati siapa yang mendapat kesempatan berpartisipasi dalam kerja kelompok. Dengarkan pengalaman siswa secara pribadi dan sediakan cara aman untuk meminta bantuan.',
    2
  ]
}

export function interestFootnote(i) {
  const scope = i < 3 ? 'Semua tipe berkategori tinggi dihitung.' : i === 3 ? 'Satu minat dominan per siswa.' : i === 4 ? 'Huruf pertama kode RIASEC per siswa.' : 'Semua skor tertinggi yang seri dihitung.'
  return scope + ' Pembulatan dapat membuat total berbeda dari 100%.'
}

export const programLinkLabel = i => 'Rencana 90 hari · ' + programs[i][0] + ' ↓'
