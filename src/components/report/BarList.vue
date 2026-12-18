<script setup>
defineProps({ labels: { type: Array, required: true }, values: { type: Array, required: true } })
</script>

<template>
  <div v-for="(label, i) in labels" :key="label" class="row">{{ label }}<div style="display:grid;grid-template-columns:1fr 46px;gap:12px"><div class="bar"><div :style="{ background: '#1c63be', width: values[i] + '%', height: '15px', borderRadius: '5px' }"></div></div>{{ values[i] }}%</div></div>
</template>
