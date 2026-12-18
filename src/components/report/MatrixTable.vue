<script setup>
const props = defineProps({
  headers: { type: Array, required: true },
  rows: { type: Array, required: true },
  // Bila diisi, sel berakhiran "%" diberi warna latar sesuai nilainya terhadap batas ini.
  heatLimit: { type: Number, default: 0 }
})

const heat = cell => {
  const text = String(cell)
  if (!props.heatLimit || !text.endsWith('%')) return undefined
  return { backgroundColor: 'rgba(49,106,225,' + (.025 + .29 * parseInt(text) / props.heatLimit) + ')' }
}
</script>

<template>
  <div class="matrix" tabindex="0"><table><thead><tr><th v-for="h in headers" :key="h">{{ h }}</th></tr></thead><tbody><tr v-for="(row, r) in rows" :key="r"><td v-for="(cell, c) in row" :key="c" :style="heat(cell)">{{ cell }}</td></tr></tbody></table></div>
</template>
