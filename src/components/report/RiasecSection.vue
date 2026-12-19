<script setup>
import { ref } from 'vue'
import BarList from './BarList.vue'
import MatrixTable from './MatrixTable.vue'
import ReadingNote from './ReadingNote.vue'
import { schools } from '../../data/schools.js'
import { interests, riasecLabels } from '../../data/interests.js'
import { socialTopGroups } from '../../data/summary.js'
import { interestNote, interestFootnote } from '../../data/narrative.js'

const group = ref(0)
const pct = values => values.map(x => x + '%')
</script>

<template>
<section id=minat><h2>Profil minat RIASEC</h2><p>Angka menunjukkan proporsi tiap tipe dari seluruh minat yang tercatat dalam satu kelompok. Cara pencatatan berbeda antarsekolah.</p><aside><b>Minat Social memiliki proporsi tertinggi di {{ socialTopGroups }} dari {{ schools.length }} kelompok.</b> Pada kelompok seleksi MIM Suruhkalang 2026, proporsi tertinggi adalah Conventional (21%). Perhitungan ini memberi setiap kelompok bobot yang sama, terlepas dari jumlah siswanya.</aside><div id="ri"><MatrixTable :headers="['Sekolah / angkatan', ...riasecLabels]" :rows="interests.map((v, i) => [schools[i], ...pct(v)])" :heat-limit="50" /><aside>SD dan MI menghitung semua tipe berkategori tinggi. SMP memakai satu minat dominan, SMA Saintek memakai huruf pertama kode RIASEC, dan kedua sekolah di Andong menghitung semua skor tertinggi yang seri.</aside><h3>Rincian minat per kelompok</h3></div><select id="interest" aria-label="Kelompok minat" @change="group = $event.target.selectedIndex"><option v-for="name in schools" :key="name" :selected="schools[group] === name">{{ name }}</option></select><div id="profile"><BarList :labels="riasecLabels" :values="interests[group]" /><p :key="'f' + group" class="swap">{{ interestFootnote(group) }}</p><ReadingNote :key="'n' + group" class="swap" :note="interestNote(group)" /></div></section>
</template>
