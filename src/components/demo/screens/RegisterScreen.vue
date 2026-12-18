<script setup>
import { useDemoStore } from '../../../stores/demo.js'
import { pupils } from '../../../data/demoPupils.js'

const demo = useDemoStore()
</script>

<template>
  <div v-if="demo.screen === 'daftar'" class="box report"><div class="tag">Demo CFIT · Pendaftaran simulasi</div><h1>{{ demo.state.registered === 30 ? 'Semua peserta terdaftar' : 'Daftar sebagai ' + pupils[demo.state.registered].name }}</h1><p>Gunakan identitas fiktif yang disediakan. Perubahan tersimpan di browser ini saja.</p><button v-if="demo.state.registered < 30" class="primary" @click="demo.enrol()">Daftar dan lihat kartu</button><p><a href="#">← Kembali ke dashboard demo</a></p></div>
  <div v-else class="box report"><div class="tag">Kartu peserta simulasi · CFIT</div><h1>{{ demo.enrolled.name }}</h1><h2>{{ demo.enrolled.id }}</h2><p>Kelas {{ demo.enrolled.grade }} · Berhasil terdaftar</p><a href="#">Kembali ke dashboard demo →</a></div>
</template>
