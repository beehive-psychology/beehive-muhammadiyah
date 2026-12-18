<script setup>
import { schools } from '../../data/schools.js'
import { topShare, socialTopGroups } from '../../data/summary.js'
</script>

<template>
<section id="temuan"><h2>Temuan strategis pendidikan</h2>
<p>Kemampuan membantu guru memilih cara mengajar. Minat membantu sekolah memilih kegiatan yang layak dicoba. Berikut tiga arah pengembangan dari enam sekolah dalam laporan.</p>
<div class="steps"><div><small>PEMBELAJARAN ADAPTIF</small><b>{{ topShare }}% kategori atas</b>Siapkan pengayaan sekaligus dukungan bertahap. Gunakan pekerjaan siswa untuk menentukan bentuk bantuan yang sesuai.</div><div><small>MINAT DAN BAKAT</small><b>Social di {{ socialTopGroups }} dari {{ schools.length }} kelompok</b>Beri kesempatan bergiliran memimpin, bekerja sama, meneliti, dan menyampaikan temuan agar semua siswa dapat mencoba beragam peran.</div><div><small>ORIENTASI MASA DEPAN</small><b>Abstrak 76% dan numerik 41%</b>Di SMA Saintek, gunakan proyek pengenalan profesi yang memadukan penalaran pola dan latihan membaca data. Kedua angka menunjukkan rata-rata jawaban benar pada subtes berbeda.</div></div></section>
</template>
