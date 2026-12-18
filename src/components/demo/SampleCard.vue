<script setup>
import { useDemoStore } from '../../stores/demo.js'
import { sampleSession } from '../../data/demoPupils.js'

const props = defineProps({ t: { type: Number, required: true } })
const demo = useDemoStore()
const s = sampleSession(props.t)
</script>

<template>
  <div class="card box"><button class="open" @click="demo.sampleDetail(t)"><span class="line"><b style="font-size:19px">{{ s.title }}</b><code class="dot" :class="s.future ? 'upcoming' : 'closed'">{{ s.status }}　›</code></span><code>{{ s.id }}</code><br><br><span class="big">{{ s.future ? 0 : s.n }}</span> dari {{ s.n }} siswa selesai<div class="track"><div :style="{ width: (s.future ? 0 : 100) + '%' }"></div></div><p>{{ s.future ? '0% selesai' : '100% selesai' }} · {{ s.date }}</p><small>{{ s.future ? 'Eksplorasi minat dan bakat' : 'Pemetaan bakat dan potensi' }}</small></button><div class="foot"><button @click="demo.sampleDetail(t)">{{ s.future ? 'Lihat persiapan' : 'Lihat hasil asesmen' }} →</button></div></div>
</template>
