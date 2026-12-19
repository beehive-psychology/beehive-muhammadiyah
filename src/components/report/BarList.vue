<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({ labels: { type: Array, required: true }, values: { type: Array, required: true } })

// Angka yang tampil berhitung dari nilai lama ke baru saat kelompok berganti (0,6 dtk, ease-out).
// Lebar bar bertransisi lewat CSS (motion.css). Tanpa animasi bila pengguna meminta gerak dikurangi.
const shown = ref(props.values.slice())
let raf = 0

watch(() => props.values, next => {
  cancelAnimationFrame(raf)
  const to = next.slice()
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || to.length !== shown.value.length) {
    shown.value = to
    return
  }
  const from = shown.value.slice(), t0 = performance.now()
  const tick = now => {
    const p = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - p, 3)
    shown.value = to.map((v, i) => Math.round(from[i] + (v - from[i]) * e))
    if (p < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div v-for="(label, i) in labels" :key="label" class="row">{{ label }}<div style="display:grid;grid-template-columns:1fr 46px;gap:12px"><div class="bar"><div :style="{ background: '#1c63be', width: values[i] + '%', height: '15px', borderRadius: '5px' }"></div></div>{{ shown[i] }}%</div></div>
</template>
