<script setup>
import { ref } from 'vue'
import BarList from './BarList.vue'
import MatrixTable from './MatrixTable.vue'
import ReadingNote from './ReadingNote.vue'
import { schools } from '../../data/schools.js'
import { sdq, sdqLabels, sdqParticipants } from '../../data/sdq.js'
import { sdqNote } from '../../data/narrative.js'

const group = ref(0)
const groups = schools.slice(0, sdq.length)
const pct = values => values.map(x => x + '%')
</script>

<template>
<section id=sdq><h2>Sosial dan emosional · SDQ</h2><p>Persentase anak dengan hasil “Kurang Baik” atau “Tidak Baik” pada setiap skala. Setiap skala dibaca terpisah.</p><div id="sq"><MatrixTable :headers="['Sekolah / angkatan', 'Anak', 'Emosi', 'Perilaku', 'Hiperaktif', 'Teman sebaya', 'Prososial']" :rows="sdq.map((v, i) => [schools[i], sdqParticipants[i], ...pct(v)])" :heat-limit="25" /><h3>Rincian SDQ per kelompok</h3></div><select id="social" aria-label="Kelompok SDQ" @change="group = $event.target.selectedIndex"><option v-for="name in groups" :key="name" :selected="schools[group] === name">{{ name }}</option></select><div id="scales"><BarList :labels="sdqLabels" :values="sdq[group]" /><p :key="'f' + group" class="swap">Jumlah peserta SDQ · {{ sdqParticipants[group] }} anak</p><ReadingNote :key="'n' + group" class="swap" :note="sdqNote(group)" /></div></section>
</template>
