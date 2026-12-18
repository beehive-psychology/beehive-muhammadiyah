<script setup>
import { useDemoStore } from '../../stores/demo.js'

const demo = useDemoStore()
</script>

<template>
  <div class="card box"><button class="open" @click="demo.mentalSession()"><span class="line"><b style="font-size:19px">DEMO MHCU · Kelompok SMA</b><code class="dot closed">Selesai　›</code></span><code>SIM-MHCU-01</code><br><br><span class="big">30</span> dari 30 siswa selesai<div class="track"><div style="width:100%"></div></div><p>100% selesai · 11 Desember 2026 · 09.00 WIB</p><small>Mental Health Check-Up</small></button><div class="foot"><button @click="demo.mentalSession()">Lihat rekap kelompok →</button></div></div>
</template>
