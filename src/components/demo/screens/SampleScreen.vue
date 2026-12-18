<script setup>
import { computed } from 'vue'
import { useDemoStore } from '../../../stores/demo.js'
import { sampleSession } from '../../../data/demoPupils.js'

const demo = useDemoStore()
const s = computed(() => sampleSession(demo.sampleT))
const steps = ['Periksa daftar peserta', 'Pastikan perangkat siap', 'Sampaikan jadwal kepada siswa']
const subtitle = computed(() => s.value.future ? 'Eksplorasi minat dan bakat' : 'Pemetaan bakat dan potensi')

const onPrep = e => {
  const boxes = [...e.target.closest('.checks').querySelectorAll('input')]
  demo.savePrep(boxes.flatMap((b, i) => b.checked ? [i] : []))
}
</script>

<template>
  <button class="back" @click="demo.home()">‹　Semua sesi</button><div class="line between"><h1>{{ s.title }}</h1><b class="big">{{ s.future ? 0 : 100 }}%</b></div><code>{{ s.id }} · {{ s.status }}</code><p>{{ subtitle }} · {{ s.date }} · Jadwal simulasi</p>
  <div class="box"><h2>{{ s.future ? 'Persiapan sesi' : 'Hasil asesmen' }}</h2>
    <template v-if="s.future"><p>{{ s.n }} siswa terdaftar. Laporan tersedia setelah siswa menyelesaikan tes. Gunakan daftar ini untuk mencoba persiapan sesi.</p><div class="checks"><label v-for="(step, i) in steps" :key="i"><input type="checkbox" :checked="demo.prep.includes(i)" @change="onPrep">{{ step }}</label></div><small id="prepCount">{{ demo.prep.length }} dari 3 langkah siap</small></template>
    <template v-else><p>Seluruh {{ s.n }} siswa hadir dan menyelesaikan asesmen. Pilih nama peserta melalui pencarian, lalu buka contoh laporan individual.</p><button class="primary" @click="demo.sampleExport(3)">Unduh Excel</button></template></div>
  <div class="tools"><input v-model="demo.sampleSearch" type="search" id="sampleSearch" aria-label="Cari siswa" placeholder="Cari nama atau nomor peserta"><button v-if="s.future" @click="demo.sampleExport(2)">Unduh daftar peserta</button></div><div class="box list" id="sampleList"><table v-if="demo.sampleFiltered.length"><thead><tr><th>Siswa</th><th>Kelas</th><th>Status</th><th>Laporan</th></tr></thead><tbody><tr v-for="p in demo.sampleFiltered" :key="p.id"><td><b>{{ p.name }}</b><br><code>{{ p.id }}</code></td><td>{{ p.grade }}</td><td>{{ s.future ? 'Belum mulai' : 'Selesai · 100%' }}</td><td v-if="s.future">Belum tersedia</td><td v-else><button @click="demo.schoolReport(p.i)">Lihat laporan</button></td></tr></tbody></table><div v-else class="center">Tidak ada siswa yang sesuai.</div></div>
</template>
