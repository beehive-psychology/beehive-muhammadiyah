<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import ReadingNote from './ReadingNote.vue'
import { schools, counts, tests, registered, iq, categories, groupLevel } from '../../data/schools.js'
import { groupTotal } from '../../data/summary.js'
import { readingNotes } from '../../data/narrative.js'
import { angkaId, persen } from '../../lib/format.js'
import { level, tableMode } from '../../composables/useCognitiveFilter.js'

// Bila gerak dikurangi, baris keluar dilepas seketika (tanpa menunggu transisi).
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches
const segDelay = (r, j) => r * 80 + 150 + j * 170
const colors = ['#1c63be', '#dedfe2', '#cd383d']
const levelOptions = ['Semua jenjang', 'SD / MI', 'SMP', 'SMA', 'SMK']
const allGroups = counts.map((_, i) => i)
const total = i => groupTotal(i)
const visible = computed(() => allGroups.filter(i => !level.value || groupLevel[i] + 1 === level.value))
const tableCells = i => [schools[i], tests[i], registered[i], total(i), ...counts[i], iq[i]]
// --s: urutan segmen untuk jeda sapuan (lihat motion.css); delay hitung-naik mengikuti jeda yang sama.
const barStyle = (n, j) => '--s:' + j + ';flex:' + n + ';min-width:0;font-size:clamp(11px,1vw,13px);background:' + colors[j] + ';color:' + (j === 1 ? '#192539' : 'white')

// Persen berhitung dari 0 ke nilai akhir selaras dengan sapuan segmen (satu desimal, ease-out).
// Menunggu kelas `in` dari useReveal bila bagian belum tampil; baris yang masuk karena filter langsung mulai.
// Tanpa animasi bila gerak dikurangi, dan teks akhir dipulihkan sebelum cetak.
const vCountup = {
  mounted(el, { value: delay }) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const final = el.textContent, target = parseFloat(final.replace(',', '.'))
    const section = el.closest('.rv')
    const waiting = section && !section.classList.contains('in')
    el.textContent = '0,0%'
    let timer = 0, raf = 0
    const finish = () => { clearTimeout(timer); cancelAnimationFrame(raf); el.textContent = final }
    const run = () => {
      timer = setTimeout(() => {
        const t0 = performance.now()
        const tick = now => {
          const p = Math.min(1, (now - t0) / 550)
          el.textContent = p < 1 ? (target * (1 - Math.pow(1 - p, 3))).toFixed(1).replace('.', ',') + '%' : final
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      }, delay)
    }
    if (waiting) section.addEventListener('reveal', run, { once: true }); else run()
    el._countupStop = () => { section?.removeEventListener('reveal', run); finish() }
    addEventListener('beforeprint', finish)
    el._countupPrint = finish
  },
  beforeUnmount(el) {
    el._countupStop?.()
    removeEventListener('beforeprint', el._countupPrint)
  }
}

// Saat dicetak, tabel lengkap (#full) ikut tampil dan filter dikembalikan ke semua jenjang; dipulihkan setelah cetak.
let previous
const beforePrint = () => { previous = [level.value, tableMode.value]; level.value = 0; tableMode.value = false }
const afterPrint = () => { if (previous) [level.value, tableMode.value] = previous }
onMounted(() => { addEventListener('beforeprint', beforePrint); addEventListener('afterprint', afterPrint) })
onBeforeUnmount(() => { removeEventListener('beforeprint', beforePrint); removeEventListener('afterprint', afterPrint) })
</script>

<template>
<section id=kognitif><div class=flex><h2>Tingkat kognitif per sekolah</h2><div class="tabs"><button id="graph" :aria-pressed="String(!tableMode)" @click="tableMode = false">Grafik</button><button id="grid" :aria-pressed="String(tableMode)" @click="tableMode = true">Tabel</button></div></div>
<p>Alat tes dan norma berbeda antarjenjang. Baca distribusi tiap kelompok tanpa memeringkat sekolah.</p>
<div class="flex tools"><select id="level" aria-label="Filter jenjang" @change="level = $event.target.selectedIndex"><option v-for="(name, i) in levelOptions" :key="name" :value="i === 0 ? '' : undefined" :selected="level === i">{{ name }}</option></select><div id="legend" :style="{ display: tableMode ? 'none' : 'flex' }"><div v-for="(name, i) in categories" :key="name"><i :style="{ background: colors[i] }"></i>{{ name }}</div></div></div><div id="chart"><table v-if="tableMode"><tbody><tr><th scope="col">Kelompok</th><th scope="col">Alat</th><th scope="col">Terdaftar</th><th scope="col">Dievaluasi</th><th scope="col">Atas</th><th scope="col">Rata-rata</th><th scope="col">Bawah</th><th scope="col">Rerata IQ</th></tr><tr v-for="i in visible" :key="i"><td v-for="(cell, c) in tableCells(i)" :key="c">{{ cell }}</td></tr></tbody></table><TransitionGroup v-else tag="div" name="cg" class="cg" :css="!reduceMotion"><div v-for="(i, r) in visible" :key="i" class="row" :style="{ '--r': r }"><div>{{ schools[i] }}<em>{{ angkaId(total(i)) }} hasil · {{ tests[i] }}</em></div><div class="bar"><template v-for="(n, j) in counts[i]" :key="j"><span v-if="n" :title="categories[j] + ' · ' + n + ' hasil · ' + persen(n, total(i)) + '%'" :style="barStyle(n, j)" :aria-label="categories[j] + ' ' + persen(n, total(i)) + '%'"><b v-countup="segDelay(r, j)">{{ persen(n, total(i)) }}%</b></span></template></div></div></TransitionGroup></div><div id="full"><table><tbody><tr><th scope="col">Kelompok</th><th scope="col">Alat</th><th scope="col">Terdaftar</th><th scope="col">Dievaluasi</th><th scope="col">Atas</th><th scope="col">Rata-rata</th><th scope="col">Bawah</th><th scope="col">Rerata IQ</th></tr><tr v-for="i in allGroups" :key="i"><td v-for="(cell, c) in tableCells(i)" :key="c">{{ cell }}</td></tr></tbody></table></div>
<details><summary>Cara membaca kategori kognitif</summary>Atas mencakup IQ ≥ 110 atau CPM Grade I–II. Rata-rata mencakup IQ 90–109 atau Grade III. Bawah mencakup IQ di bawah 90 atau Grade IV–V. Persentase dibulatkan. SD Muhammadiyah Plus menyumbang {{ angkaId(groupTotal(0)) }} hasil sehingga sangat memengaruhi angka keseluruhan.</details><ReadingNote :note="readingNotes.cognitive" /></section>
</template>
