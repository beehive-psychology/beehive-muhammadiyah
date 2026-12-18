<script setup>
import { useDemoStore, shareLink } from '../../stores/demo.js'

const demo = useDemoStore()
</script>

<template>
  <div class="share"><div class="box"><h2>Bagikan ke siswa</h2><p>QR dan tautan ini membuka pendaftaran simulasi. Data hanya berubah di browser yang sama. Gunakan data simulasi saja.</p><div class="tools"><input readonly aria-label="Tautan simulasi" :value="shareLink"><button class="primary" @click="demo.copyLink()">Salin tautan</button></div><div class="buttons"><button @click="demo.shareViaSheet()">Bagikan</button><button @click="demo.openModal('qr')">Tampilkan QR layar penuh</button><button @click="demo.poster()">Unduh poster QR</button></div><a href="#daftar" @click="demo.closeModal()">Coba pendaftaran di browser ini ↗</a></div><div class="qr"><img :src="demo.qrImage" alt="QR pendaftaran simulasi"></div></div>
</template>
