<script setup>
import BarList from './BarList.vue'
import MatrixTable from './MatrixTable.vue'
import ReadingNote from './ReadingNote.vue'
import { chapters, classBars, readingNotes } from '../../data/narrative.js'

const classLabels = classBars.students.map((n, j) => 'Kelas ' + (j + 1) + ' · ' + n + ' siswa')
</script>

<template>
  <div><h3>{{ chapters.sd.title }}</h3><p>{{ chapters.sd.intro }}</p><BarList :labels="classLabels" :values="classBars.topShare" /><div class="columns"><div v-for="(share, j) in classBars.topShare" :key="j"><div :style="{ height: share + '%', flexShrink: 0 }"><b>{{ share }}%</b></div>Kelas {{ j + 1 }}<br>{{ classBars.students[j] }} siswa</div></div><aside>{{ chapters.sd.aside }}</aside><ReadingNote :note="readingNotes.sd" /></div>
  <div><h3>{{ chapters.smp.title }}</h3><p v-for="text in chapters.smp.paragraphs" :key="text">{{ text }}</p><MatrixTable :headers="chapters.smp.origin.headers" :rows="chapters.smp.origin.rows" /><aside>{{ chapters.smp.aside }}</aside><ReadingNote :note="readingNotes.smp" /></div>
  <div><h3>{{ chapters.sma.title }}</h3><p>{{ chapters.sma.intro }}</p><MatrixTable :headers="chapters.sma.byTest.headers" :rows="chapters.sma.byTest.rows" /><h3>{{ chapters.sma.changeTitle }}</h3><MatrixTable :headers="chapters.sma.change.headers" :rows="chapters.sma.change.rows" /><aside>{{ chapters.sma.aside }}</aside><h3>{{ chapters.sma.aptitudeTitle }}</h3><BarList :labels="chapters.sma.aptitude.labels" :values="chapters.sma.aptitude.values" /><em>{{ chapters.sma.aptitudeNote }}</em><ReadingNote :note="readingNotes.sma" /></div>
</template>
