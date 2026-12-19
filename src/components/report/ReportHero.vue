<script setup>
import HeroRing from './HeroRing.vue'
import { angkaId } from '../../lib/format.js'
import { studentsTested, totalResults, groupTotal, crossLevelStudents } from '../../data/summary.js'

const hariIni = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()
</script>

<template>
<article>
<div class="lead"><small class="st" style="--i:1"><span></span> EDISI 2025–2026　 ·　 {{ hariIni }}</small>
<h1 class="st" style="--i:2">Potret Potensi<br>Generasi<br><i>Muhammadiyah</i></h1>
<div class="numbers st" style="--i:3"><div><b>{{ angkaId(studentsTested) }}</b>Jumlah siswa</div><div><b>{{ angkaId(totalResults) }}</b>Hasil asesmen</div></div></div>
<HeroRing />
</article>
<div class="context st" style="--i:5"><b>Panduan untuk sekolah<br>Muhammadiyah se-Indonesia</b><p>Enam sekolah ini menjadi contoh untuk menyusun program sekolah. Hasilnya tidak mewakili seluruh Indonesia. SD Muhammadiyah Plus Salatiga menyumbang <strong>{{ angkaId(groupTotal(0)) }} dari {{ angkaId(totalResults) }} hasil</strong> sehingga sangat memengaruhi distribusi keseluruhan. Sebanyak {{ crossLevelStudents }} siswa mengikuti tes di dua jenjang, yaitu kelas 6 SD dan kelas 7 SMP.</p></div>
</template>
