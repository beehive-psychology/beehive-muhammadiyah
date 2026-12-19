<script setup>
import BarList from './BarList.vue'
import MatrixTable from './MatrixTable.vue'
import ReadingNote from './ReadingNote.vue'
import { chapters, classBars, readingNotes } from '../../data/narrative.js'

// Persen berhitung dari 0 ke nilai akhir ketika grafik `.columns` pertama kali tampil (event `reveal` dari
// useReveal.js), selaras dengan jeda batang di motion.css. Bila grafik tidak dianimasikan (gerak dikurangi,
// sudah terlewat), teks akhir tetap. Teks akhir juga dipulihkan sebelum cetak.
const vCountup = {
  mounted(el, { value: target }) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const final = el.textContent
    const chart = el.closest('.columns')
    const i = +el.closest('.columns>div').style.getPropertyValue('--i')
    const delay = i * 90 + 700
    let timer = 0, raf = 0
    const finish = () => { clearTimeout(timer); cancelAnimationFrame(raf); el.textContent = final }
    const run = () => {
      timer = setTimeout(() => {
        const t0 = performance.now()
        const tick = now => {
          const p = Math.min(1, (now - t0) / 800)
          el.textContent = p < 1 ? Math.round(target * (1 - Math.pow(1 - p, 3))) + '%' : final
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      }, delay)
    }
    el.textContent = '0%'
    // useReveal memasang `rv` setelah komponen terpasang, jadi keputusan diambil sesudahnya.
    setTimeout(() => {
      if (chart.classList.contains('rv') && !chart.classList.contains('in')) chart.addEventListener('reveal', run, { once: true })
      else finish()
    })
    el._countupStop = () => { chart.removeEventListener('reveal', run); finish() }
    addEventListener('beforeprint', finish)
    el._countupPrint = finish
  },
  beforeUnmount(el) {
    el._countupStop?.()
    removeEventListener('beforeprint', el._countupPrint)
  }
}

const classLabels =classBars.students.map((n, j) => 'Kelas ' + (j + 1) + ' · ' + n + ' siswa')
</script>

<template>
  <div><h3>{{ chapters.sd.title }}</h3><p>{{ chapters.sd.intro }}</p><BarList :labels="classLabels" :values="classBars.topShare" /><div class="columns"><div v-for="(share, j) in classBars.topShare" :key="j" :style="{ '--i': j }"><div :style="{ height: share + '%', flexShrink: 0 }"><b v-countup="share">{{ share }}%</b></div><span class="lbl">Kelas {{ j + 1 }}<br>{{ classBars.students[j] }} siswa</span></div></div><aside>{{ chapters.sd.aside }}</aside><ReadingNote :note="readingNotes.sd" /></div>
  <div><h3>{{ chapters.smp.title }}</h3><p v-for="text in chapters.smp.paragraphs" :key="text">{{ text }}</p><MatrixTable :headers="chapters.smp.origin.headers" :rows="chapters.smp.origin.rows" /><aside>{{ chapters.smp.aside }}</aside><ReadingNote :note="readingNotes.smp" /></div>
  <div><h3>{{ chapters.sma.title }}</h3><p>{{ chapters.sma.intro }}</p><MatrixTable :headers="chapters.sma.byTest.headers" :rows="chapters.sma.byTest.rows" /><h3>{{ chapters.sma.changeTitle }}</h3><MatrixTable :headers="chapters.sma.change.headers" :rows="chapters.sma.change.rows" /><aside>{{ chapters.sma.aside }}</aside><h3>{{ chapters.sma.aptitudeTitle }}</h3><BarList :labels="chapters.sma.aptitude.labels" :values="chapters.sma.aptitude.values" /><em>{{ chapters.sma.aptitudeNote }}</em><ReadingNote :note="readingNotes.sma" /></div>
</template>
