<script setup>
import { useScrollSpy } from '../../composables/useScrollSpy.js'

const links = [['#awal', 'Ringkasan'], ['#kognitif', 'Kognitif'], ['#analisis', 'Analisis'], ['#minat', 'Minat'], ['#sdq', 'SDQ'], ['#aksi', 'Tindak lanjut'], ['#catatan', 'Catatan']]
const { active, progress } = useScrollSpy(links.map(l => l[0]))
const print = () => window.print()
</script>

<template>
<header class="st" style="--i:0"><div class="wrap flex"><strong><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#185bb2"/><path fill="#fff" d="M5 10l11 4v13L5 23m24-13-11 4v13l11-4"/><circle cx="17" cy="8" r="3" fill="#ffcf77"/></svg>Beehive Psikologi</strong><nav><a v-for="[hash, label] in links" :key="hash" :href="hash" :class="{ active: active === hash }">{{ label }}</a></nav><div class="entry"><a href="demo.html">Dashboard demo</a><button @click="print">Cetak PDF ↗</button></div></div><div id="progress" :style="{ width: progress }"></div></header>
</template>
