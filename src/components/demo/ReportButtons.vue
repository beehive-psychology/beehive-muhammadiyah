<script setup>
import { assetUrl, openReport } from '../../composables/useReportReader.js'

defineProps({ id: { type: String, required: true } })
</script>

<template>
  <div class="reportBtns"><button class="primary" @click="openReport(id)">Lihat laporan lengkap</button><a :download="id + '.pdf'" :href="assetUrl(id)">Unduh PDF ↓</a></div>
</template>
