<script setup>
import { ref } from 'vue'
import { categories } from '../../data/schools.js'
import { totalByCategory, totalResults } from '../../data/summary.js'
import { persen } from '../../lib/format.js'

const palette = ['#67edce', '#91acff', '#ffb18c']
const selected = ref(0)

// Setiap kategori digambar sebagai deretan garis pendek yang diputar mengelilingi cincin.
let start = 0
const groups = totalByCategory.map((v, j) => {
  const angle = 360 * v / totalResults
  const ticks = Math.round(angle / 2)
  const gap = 3.6
  const rotations = Array.from({ length: ticks }, (_, i) => start + gap / 2 + i * (angle - gap) / (ticks - 1))
  start += angle
  return { j, rotations }
})
</script>

<template>
  <div class="visual"><div class="wheel"><svg viewBox="-164 -164 328 328" aria-hidden="true" id="radial"><circle r="151" stroke="#ffffff44" fill="none" stroke-dasharray="1 6" /><circle r="94" fill="none" stroke="#ffffff33" /><g v-for="g in groups" :key="g.j" stroke="currentColor" :data-id="g.j" :style="{ color: palette[g.j] }" :class="{ selected: selected === g.j }" @click="selected = g.j"><path v-for="(r, i) in g.rotations" :key="i" d="M0 -103V-139" stroke-width="2.7" stroke-linecap="round" :transform="'rotate(' + r + ')'" /></g></svg><div id="focus" aria-live="polite"><small>KOGNITIF</small><b>{{ persen(totalByCategory[selected], totalResults) }}%</b><div>Kategori {{ categories[selected].toLowerCase() }}</div><em>{{ totalByCategory[selected] }} hasil tes</em></div></div><div id="keys" aria-label="Kategori kognitif"><button v-for="(c, j) in categories" :key="c" :style="{ '--tone': palette[j] }" :aria-pressed="String(selected === j)" @click="selected = j"><span></span>{{ c }} <b>{{ persen(totalByCategory[j], totalResults) }}%</b></button></div></div>
</template>
