<script setup>
import { useDemoStore } from '../../../stores/demo.js'
import ReportButtons from '../ReportButtons.vue'

const demo = useDemoStore()
const topics = [['Mengelola stres belajar', 14], ['Menghadapi kekhawatiran', 9], ['Membangun dukungan teman sebaya', 7]]
</script>

<template>
  <button class="back" @click="demo.home()">‹　Semua sesi</button><h1>Mental Health Check-Up</h1><p>SIM-MHCU-01 · Selesai · 30 dari 30 peserta simulasi</p>
  <div class="box"><h2>Rekap kebutuhan kelompok</h2><p>Contoh pilihan topik pendampingan setelah skrining. Setiap peserta fiktif memilih satu topik. Angka ini menunjukkan pilihan kegiatan, bukan jumlah kasus klinis.</p>
    <template v-for="[label, n] in topics" :key="label"><div class="line between"><b>{{ label }}</b><span>{{ n }} siswa</span></div><div class="track"><div :style="{ width: n / 30 * 100 + '%' }"></div></div></template>
    <p>Contoh tindak lanjut · Guru BK dapat memulai dengan sesi pengelolaan beban belajar, lalu mengumpulkan umpan balik anonim.</p></div>
  <div class="box" style="margin-top:20px"><h2>Contoh format laporan individual</h2><p>Profil rekaan ini terpisah dari 30 peserta. Dashboard sekolah hanya menampilkan rekap kelompok. Contoh mencakup aspek emosional, resiliensi, strategi menghadapi stres, dan tindak lanjut.</p><ReportButtons id="MHCU" /></div>
</template>
