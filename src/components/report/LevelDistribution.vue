<script setup>
import { levels } from '../../data/schools.js'
import { resultsByLevel, totalResults } from '../../data/summary.js'
import { angkaId, persen } from '../../lib/format.js'
import { level } from '../../composables/useCognitiveFilter.js'

function showLevel(i) {
  level.value = i + 1
  const section = document.querySelector('#kognitif')
  section.scrollIntoView()
  section.querySelector('#level').focus({ preventScroll: true })
}
</script>

<template>
<section id="cakupan"><h2>Distribusi asesmen berdasarkan jenjang</h2>
<p>Enam sekolah mencakup empat kelompok jenjang. Dua angkatan MIM Suruhkalang ditampilkan terpisah dalam analisis sehingga ada tujuh kelompok asesmen.</p>
<div id="jenjang"><button v-for="(name, i) in levels" :key="name" class="levelRow" :aria-label="'Lihat data kognitif ' + name + ', ' + resultsByLevel[i] + ' hasil'" @click="showLevel(i)"><b>{{ name }}</b><span class="bar"><span :style="{ width: 100 * resultsByLevel[i] / totalResults + '%' }"></span></span><span>{{ angkaId(resultsByLevel[i]) }} hasil</span><b>{{ persen(resultsByLevel[i], totalResults) }}% ↘</b></button></div>
<aside>SD/MI menyumbang hampir tiga perempat hasil. Untuk merencanakan program di sekolah, gunakan data jenjang yang sesuai dan periksa kembali kebutuhan di kelas.</aside></section>
</template>
