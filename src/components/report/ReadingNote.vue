<script setup>
import { programs } from '../../data/programs.js'
import { setPlan } from '../../composables/useActionPlan.js'

// note: [makna, langkah pertama, indeks program]
defineProps({ note: { type: Array, required: true } })
</script>

<template>
  <div class="reading"><div><b>Makna bagi sekolah</b>{{ note[0] }}</div><div><b>Langkah pertama</b>{{ note[1] }}<a href="#aksi" @click="setPlan(note[2])">Rencana 90 hari · {{ programs[note[2]][0] }} ↓</a></div></div>
</template>
