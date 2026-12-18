<script setup>
import { computed } from 'vue'
import { useDemoStore } from '../../../stores/demo.js'
import { CODE } from '../../../data/demoPupils.js'
import TabBar from '../TabBar.vue'
import SampleCard from '../SampleCard.vue'
import MentalCard from '../MentalCard.vue'

const demo = useDemoStore()
const f = computed(() => demo.filter)
const showCfit = computed(() => f.value === 0 || f.value === (demo.ended ? 3 : 1))
const pct = computed(() => 100 * demo.finished / demo.state.registered)
const startCfit = () => { demo.detail(0); demo.play() }
const tabs = ['Semua', 'Berlangsung', 'Belum dimulai', 'Selesai'].map(text => ({ text }))
</script>

<template>
  <h1>Sesi asesmen sekolah</h1><p>Sesi yang disiapkan Beehive untuk Demo CFIT. Buka sesi untuk memantau siswa, menandai kehadiran, dan membaca laporan.</p>
  <TabBar :items="tabs" :active="f" @pick="demo.home($event)" />
  <div class="sessions"><div v-if="showCfit" class="card box"><button class="open" @click="demo.detail(0)"><span class="line"><b style="font-size:19px">DEMO CFIT · Demo CFIT</b><code class="dot">{{ demo.ended ? 'Selesai' : 'Berlangsung' }}　›</code></span><code>{{ CODE }}</code><br><br><span class="big">{{ demo.finished }}</span> dari {{ demo.state.registered }} siswa selesai<div class="track"><div :style="{ width: pct + '%' }"></div></div><p>{{ Math.round(pct) }}% selesai</p><small>Kemampuan Kognitif</small></button><div class="foot buttons" style="margin:0"><button class="primary" @click="startCfit">{{ demo.ended ? 'Ulangi' : 'Mulai' }} simulasi</button><button @click="demo.openModal('share')">▦　QR & tautan pendaftaran</button></div></div><div v-else-if="f === 1" class="box center"><h2>Simulasi sudah selesai</h2><button @click="startCfit">Ulangi simulasi</button></div><SampleCard v-if="f === 0 || f === 2" :t="2" /><SampleCard v-if="f === 0 || f === 3" :t="3" /><MentalCard v-if="f === 0 || f === 3" /></div>
  <div class="buttons"><a href="index.html">← Laporan Muhammadiyah</a><button @click="demo.reset()">Atur ulang demo</button></div>
</template>
