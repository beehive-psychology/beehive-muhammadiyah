<script setup>
import { ref } from 'vue'
import { useDemoStore } from '../../../stores/demo.js'

const demo = useDemoStore()
const show = ref(false)
</script>

<template>
  <div class="split"><div><div class="tag">Beehive Psikologi　 /　 Simulasi</div><h1>Platform asesmen sekolah Muhammadiyah</h1><p>Pantau sesi, tandai kehadiran, dan lihat contoh laporan dari satu tempat.</p><a href="index.html">← Kembali ke laporan Muhammadiyah</a></div><div class="box"><h2>Masuk ke dashboard demo</h2><p>Akun simulasi sudah disiapkan. Semua peserta fiktif. Perubahan hanya tersimpan di browser ini.</p><label for="mail">Email demo</label><input id="mail" readonly value="guru@example.com"><label for="pass">Kata sandi demo</label><div class="pw"><input id="pass" :type="show ? 'text' : 'password'" readonly autocomplete="off" value="DemoCFIT"><button type="button" :aria-label="show ? 'Tutup kata sandi' : 'Lihat kata sandi'" :title="show ? 'Tutup kata sandi' : 'Lihat kata sandi'" :aria-pressed="String(show)" @click="show = !show"><svg v-if="!show" class="i" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><svg v-else class="i" viewBox="0 0 24 24"><path d="M9.9 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7c1.9 0 3.6-.5 5-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/></svg></button></div><button class="primary wide" @click="demo.enter()">Masuk demo →</button></div></div>
</template>
