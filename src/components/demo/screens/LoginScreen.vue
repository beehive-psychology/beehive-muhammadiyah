<script setup>
import { ref } from 'vue'
import { useDemoStore } from '../../../stores/demo.js'

const demo = useDemoStore()
const show = ref(false)
</script>

<template>
  <div class="split"><div><div class="tag">Beehive Psikologi　 /　 Simulasi</div><h1>Platform asesmen sekolah Muhammadiyah</h1><p>Pantau sesi, tandai kehadiran, dan lihat contoh laporan dari satu tempat.</p><a href="index.html">← Kembali ke laporan Muhammadiyah</a></div><div class="box"><h2>Masuk ke dashboard demo</h2><p>Akun simulasi sudah disiapkan. Semua peserta fiktif. Perubahan hanya tersimpan di browser ini.</p><label for="mail">Email demo</label><input id="mail" readonly value="guru@example.com"><label for="pass">Kata sandi demo</label><div class="line"><input id="pass" :type="show ? 'text' : 'password'" readonly autocomplete="off" value="DemoCFIT"><button style="margin-bottom:8px" @click="show = !show">{{ show ? 'Tutup' : 'Lihat' }}</button></div><button class="primary wide" @click="demo.enter()">Masuk demo →</button></div></div>
</template>
