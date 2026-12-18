<script setup>
import { ref, computed } from 'vue'
import { useDemoStore } from '../../../stores/demo.js'
import { CODE } from '../../../data/demoPupils.js'
import TabBar from '../TabBar.vue'
import ShareBlock from '../ShareBlock.vue'

const demo = useDemoStore()
const t = computed(() => demo.current)
const number = ref('')
const tabs = computed(() => [
  { text: 'Pantau siswa', badge: demo.state.registered },
  { text: 'Belum daftar', badge: 30 - demo.state.registered },
  { text: 'Kehadiran' },
  { text: 'Tautan pendaftaran' }
])
const stats = computed(() => ['Terdaftar', 'Belum mulai', 'Mengerjakan', 'Selesai', 'Tidak mengikuti'].map((label, i) => ({ label, value: i ? demo.nStatus(label) : demo.state.registered })))
const headings = computed(() => t.value === 0 ? ['Siswa', 'Kelas', 'Status', 'Progres pengerjaan', 'Hadir', 'Laporan'] : ['Siswa', 'Kelas', t.value === 2 ? 'Kehadiran' : ''])
const summary = computed(() => t.value === 2
  ? demo.state.here.length + ' dari ' + demo.state.registered + ' siswa sudah hadir.'
  : t.value === 1 ? (30 - demo.state.registered) + ' dari 30 siswa belum mendaftar. · ' + demo.visible.length + ' ditampilkan.' : '')

const submit = () => { if (demo.submitAttendance(number.value)) number.value = '' }
</script>

<template>
  <button class="back" @click="demo.home()">‹　Semua sesi</button><div class="line between"><h1>DEMO CFIT · Demo CFIT</h1><div><b id="rate" class="big">{{ demo.rate }}%</b> selesai</div></div><code>{{ CODE }} · <span id="stage">{{ demo.ended ? 'Selesai' : 'Berlangsung' }}</span></code><p>Kemampuan Kognitif</p>
  <TabBar :items="tabs" :active="t" wide @pick="demo.detail($event)" />
  <div id="content">
    <ShareBlock v-if="t === 3" />
    <template v-else>
      <template v-if="t === 2"><p>Ketik nomor peserta dari kartu siswa atau pilih langsung pada daftar.</p><form class="tools" id="check" @submit.prevent="submit"><input id="number" v-model="number" required aria-label="Nomor peserta" :placeholder="'Nomor peserta, mis. ' + CODE + '-001'"><button class="primary">Tandai hadir</button></form></template>
      <template v-else>
        <p v-if="t">Siswa berikut belum terdaftar dalam sesi ini. Gunakan tab Tautan pendaftaran untuk mencoba proses daftar.</p>
        <template v-else><div class="box sim"><div class="line between"><b>Simulasi pemantauan</b><div class="buttons"><button class="primary" id="play" @click="demo.play()">{{ demo.playLabel }}</button><button id="speed" @click="demo.faster()">Kecepatan {{ demo.speed }}×</button><button @click="demo.restart()">↻ Ulangi</button><button @click="demo.tour(0)">Tur dashboard</button></div></div><small id="live" role="status">{{ demo.live }}</small></div><div class="stats" id="counts"><div v-for="s in stats" :key="s.label"><small>{{ s.label }}</small><b>{{ s.value }}</b></div></div></template>
        <div class="tools"><input v-model="demo.search" type="search" aria-label="Cari siswa" id="search" :placeholder="'Cari nama atau ' + (t ? 'NISN simulasi' : 'nomor peserta')"><select id="grade" v-model="demo.grade" aria-label="Kelas"><option value="">Semua kelas</option><option>X</option><option>XI</option><option>XII</option></select><template v-if="!t"><select id="status" v-model="demo.status" aria-label="Status"><option value="">Semua status</option><option>Belum mulai</option><option>Mengerjakan</option><option>Selesai</option><option>Tidak mengikuti</option></select><button @click="demo.downloadRows()">⇩　Unduh Excel</button></template></div>
      </template>
      <p id="summary">{{ summary }}</p><div class="box list" id="rows"><table v-if="demo.visible.length" :class="'view-' + t"><thead><tr><th v-for="(h, k) in headings" :key="k">{{ h }}</th></tr></thead><tbody><tr v-for="p in demo.visible" :key="p.i"><td><b>{{ p.name }}</b><br><code>{{ t === 1 ? 'NISN ' + p.nisn : p.id }}</code></td><td>{{ p.grade }}</td><td v-if="t === 1"></td><td v-else-if="t === 2"><button @click="demo.mark(p.i)">{{ demo.state.here.includes(p.i) ? '✓ Hadir · Batalkan' : 'Tandai hadir' }}</button></td><template v-else><td class="st" :data-s="demo.statusOf(p.i)">{{ demo.statusOf(p.i) }}</td><td><template v-if="demo.state.q[p.i] < 0">—</template><div v-else class="meter"><b>{{ demo.state.q[p.i] * 2 }}%</b> · {{ demo.state.q[p.i] }}/50 terjawab<div class="track"><div :style="{ width: demo.state.q[p.i] * 2 + '%' }"></div></div><small v-if="demo.state.q[p.i] > 0 && demo.state.q[p.i] < 50">{{ demo.step(p.i) }}</small></div></td><td>{{ demo.state.here.includes(p.i) ? 'Ya' : '–' }}</td><td><button v-if="demo.done(p.i)" :data-report="p.i" @click="demo.report(p.i)">Lihat laporan</button><template v-else>{{ demo.state.q[p.i] < 0 ? 'Tidak tersedia' : 'Belum selesai' }}</template></td></template></tr></tbody></table><div v-else class="center">Tidak ada siswa yang sesuai.</div></div>
    </template>
  </div>
</template>
