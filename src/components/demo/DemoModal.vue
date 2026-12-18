<script setup>
import { ref, watch, nextTick } from 'vue'
import { useDemoStore } from '../../stores/demo.js'
import { CODE, pupils, tourSteps, sampleSession } from '../../data/demoPupils.js'
import { pad } from '../../lib/format.js'
import ShareBlock from './ShareBlock.vue'
import ReportButtons from './ReportButtons.vue'

const demo = useDemoStore()
const dialog = ref(null)

// Dialog dibuka/ditutup mengikuti demo.modal.open; Esc dan tombol tutup menyinkronkannya lewat event close.
watch(() => demo.modal.open, async open => {
  await nextTick()
  if (open && !dialog.value.open) dialog.value.showModal()
  if (!open && dialog.value.open) dialog.value.close()
})

const labels = ['Seri', 'Klasifikasi', 'Matriks', 'Topologi']
const score = (i, j) => 45 + (i * 7 + j * 13) % 50
const fields = [['Kemampuan kognitif', ['Di atas rata-rata', 'Rata-rata', 'Di atas rata-rata']], ['Minat dominan', ['Realistic', 'Social', 'Artistic']], ['Bakat menonjol', ['Penalaran abstrak', 'Verbal', 'Relasi ruang']], ['Preferensi belajar', ['Visual', 'Diskusi', 'Praktik']], ['Arah eksplorasi', ['IPA', 'Ilmu sosial', 'Seni dan desain']]]
const printPage = () => window.print()
const schoolPupil = i => sampleSession(3).rows[i]
</script>

<template>
  <dialog id="modal" ref="dialog" @close="demo.modal.open = false">
    <button aria-label="Tutup" class="close" @click="demo.closeModal()">×</button>
    <div v-if="demo.modal.kind === 'result'" class="report"><div class="tag">Beehive · Laporan simulasi</div><h1>{{ pupils[demo.modal.arg].name }} · Kelas {{ pupils[demo.modal.arg].grade }}</h1><code>{{ pupils[demo.modal.arg].id }}</code><p>Contoh tampilan hasil kemampuan kognitif. Semua angka fiktif dan tidak dapat digunakan untuk keputusan pendidikan.</p><h2>Contoh hasil per bagian</h2><template v-for="(l, j) in labels" :key="j">{{ l }} · {{ score(demo.modal.arg, j) }}%<div class="track"><div :style="{ width: score(demo.modal.arg, j) + '%' }"></div></div></template><p>Contoh tindak lanjut · Ajak siswa menjelaskan cara menemukan pola dan mencoba strategi lain dengan bantuan gambar.</p><button class="primary" @click="printPage">Cetak laporan demo</button></div>
    <template v-else-if="demo.modal.kind === 'share'"><h2>DEMO CFIT · Demo CFIT</h2><p>{{ CODE }}</p><ShareBlock /></template>
    <img v-else-if="demo.modal.kind === 'qr'" class="giant" :src="demo.qrImage" alt="QR">
    <div v-else-if="demo.modal.kind === 'tour'" class="report"><div class="tag">Tur dashboard · {{ demo.modal.arg + 1 }} / 6</div><h2>{{ tourSteps[demo.modal.arg][0] }}</h2><p>{{ tourSteps[demo.modal.arg][1] }}</p><div class="buttons"><button v-if="demo.modal.arg" @click="demo.tour(demo.modal.arg - 1)">Kembali</button><button class="primary" @click="demo.modal.arg === 5 ? demo.closeModal() : demo.tour(demo.modal.arg + 1)">{{ demo.modal.arg === 5 ? 'Selesai' : 'Berikutnya →' }}</button></div></div>
    <div v-else-if="demo.modal.kind === 'school'" class="report"><div class="tag">Psikotes SMA · Data simulasi</div><h1>{{ schoolPupil(demo.modal.arg).name }}</h1><p>Kelas XII · {{ schoolPupil(demo.modal.arg).id }} · Selesai</p><div class="box list"><table><tbody><tr v-for="[k, v] in fields" :key="k"><td>{{ k }}</td><td><b>{{ v[demo.modal.arg % 3] }}</b></td></tr></tbody></table></div><p>Contoh hasil fiktif untuk demonstrasi. Buka laporan lengkap untuk melihat profil, saran eksplorasi dan batas interpretasi.</p><ReportButtons :id="'SMA-' + pad(demo.modal.arg + 1)" /></div>
    <div role="status" id="message">{{ demo.message }}</div>
  </dialog>
</template>
