<script setup>
import { ref, watch, nextTick } from 'vue'
import { reader, lastPage, movePage, magnify, printSample, assetUrl } from '../../composables/useReportReader.js'

const dialog = ref(null)
const paper = ref(null)

// Membuka dialog setiap openReport() dipanggil, juga saat laporan yang sama dibuka lagi.
watch(() => reader.opened, async () => {
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
})
watch(() => reader.page, () => { if (paper.value) paper.value.scrollTop = 0 })

const onKey = e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    movePage(e.key === 'ArrowRight' ? 1 : -1)
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog id="reader" ref="dialog" aria-label="Pratinjau laporan simulasi" @keydown="onKey">
      <template v-if="reader.id">
        <div class="readerBar"><b>{{ reader.id === 'MHCU' ? 'MHCU' : 'Psikotes ' + reader.id }} · Simulasi</b><a :download="reader.id + '.pdf'" :href="assetUrl(reader.id)">Unduh PDF</a><button @click="printSample">Cetak</button><button aria-label="Tutup pratinjau" @click="dialog.close()">✕</button></div>
        <div ref="paper" class="paper"><img alt="Halaman laporan simulasi" :src="assetUrl(reader.id, reader.page)" :style="{ width: reader.zoom + '%' }"></div>
        <div class="readerBar"><button id="prevPg" aria-label="Halaman sebelumnya" :disabled="reader.page === 1" @click="movePage(-1)">←</button><span id="counter" aria-live="polite">{{ reader.page }} / {{ lastPage }}</span><button id="nextPg" aria-label="Halaman berikutnya" :disabled="reader.page === lastPage" @click="movePage(1)">→</button><button aria-label="Perkecil" @click="magnify(-25)">−</button><span id="zoomText">{{ reader.zoom }}%</span><button aria-label="Perbesar" @click="magnify(25)">+</button></div>
      </template>
    </dialog>
  </Teleport>
</template>
