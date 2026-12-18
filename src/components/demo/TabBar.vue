<script setup>
defineProps({
  items: { type: Array, required: true },
  active: { type: Number, required: true },
  wide: { type: Boolean, default: false }
})
defineEmits(['pick'])
</script>

<template>
  <div class="tabs" :class="{ wide }"><button v-for="(item, i) in items" :key="i" :aria-pressed="String(i === active)" @click="$emit('pick', i)">{{ item.badge === undefined ? item.text : item.text + ' ' }}<span v-if="item.badge !== undefined" class="badge">{{ item.badge }}</span></button></div>
</template>
