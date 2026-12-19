<script setup>
const base = import.meta.env.BASE_URL
const hariIni = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
<div class="support ending" id="kontak"><div><small>BEEHIVE PSIKOLOGI　 ·　 MUHAMMADIYAH</small><h3>Bersama Menumbuhkan Generasi</h3>
<p>Kenali potensinya. Dampingi perjalanannya. Tumbuhkan masa depannya.</p><p>Ingin membahas tindak lanjut di sekolah Anda? Hubungi Beehive untuk mendiskusikan kebutuhan guru dan program sekolah. Hindari mengirim identitas atau hasil asesmen pribadi siswa melalui kontak awal.</p>
<a class="wa" href="https://wa.me/6282123768468">Hubungi via WhatsApp ↗</a>
<a href="mailto:beehive.psikologi@gmail.com">beehive.psikologi@gmail.com</a>
<a href="https://app.psikologibeehive.com">app.psikologibeehive.com ↗</a></div>
<div><img :src="base + 'kontak.png'" alt="Kode QR WhatsApp Beehive Psikologi" width="150" height="150"><br>Pindai untuk WhatsApp</div></div><footer>Rekap asesmen Muhammadiyah · {{ hariIni }} <a href="#awal">Kembali ke atas ↑</a></footer>
</template>
