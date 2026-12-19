<script setup>
import { programs, stepDays, stepTitles } from '../../data/programs.js'
import { planIndex, planTouched, setPlan } from '../../composables/useActionPlan.js'
</script>

<template>
<section id="aksi"><h2>Dari asesmen menuju aksi</h2>
<p>Mulai dari satu kebutuhan yang juga terlihat di kelas. Pilih fokus untuk melihat contoh rencana 90 hari yang bisa dibahas kepala sekolah bersama guru dan tim BK.</p>
<div id="choices" aria-label="Fokus program"><button v-for="([name], i) in programs" :key="name" :aria-pressed="String(planIndex === i)" @click="setPlan(i)">{{ name }}</button></div><div id="plans" :class="{ touched: planTouched }" aria-live="polite"><div v-for="([, title, owner, a, b, c, d], j) in programs" :key="title" class="plan" :hidden="planIndex !== j"><h3>{{ title }}</h3><p>Penanggung jawab · {{ owner }}</p><div class="steps"><div v-for="(step, i) in [a, b, c]" :key="i" :style="{ '--i': i }"><small>HARI {{ stepDays[i] }}</small><b>{{ stepTitles[i] }}</b>{{ step }}</div></div><aside><b>Keputusan sekolah</b> · {{ d }}</aside></div></div>
<div class="support"><small>BEEHIVE PSIKOLOGI</small><h3>Lebih dari sekadar psikotes</h3><p>Melalui pembekalan guru, Beehive Psikologi membantu sekolah menggunakan laporan dalam pembelajaran dan pendampingan. Berikut contoh kegiatan yang dapat dirancang bersama. Bentuk layanan, jadwal, dan cakupannya disepakati bersama sekolah.</p>
<div class="outputs"><div><b>Forum interpretasi</b>Tim sekolah membawa contoh pekerjaan siswa dan pengamatan kelas. Bersama Beehive, tim menyusun peta kebutuhan satu halaman beserta pertanyaan yang masih perlu dijawab.</div><div><b>Lokakarya guru dan BK</b>Guru memilih satu kebutuhan dan menyusun rancangan kegiatan, pembagian peran, serta ukuran keberhasilan yang bisa diamati di kelas.</div><div><b>Evaluasi bersama</b>Tim meninjau bukti sebelum dan sesudah program. Hasil pertemuan berupa rekomendasi tertulis untuk melanjutkan, mengubah, atau menghentikan kegiatan.</div></div></div></section>
</template>
