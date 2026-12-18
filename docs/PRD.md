# PRD: Migrasi Beehive Muhammadiyah ke Vue

Status: **draf untuk diskusi** · Tanggal: 2026-12-18 · Pemilik: tim Beehive Psikologi · Pelaksana: Claude Code (dengan persetujuan pengguna di tiap tahap)

## 1. Latar belakang
Situs Beehive Muhammadiyah adalah dua halaman statis: laporan "Potret Potensi Generasi Muhammadiyah" dan dashboard demo asesmen. Kodenya bekerja, tetapi sulit dirawat dan berat:
- Semua file di akar repo; JS memakai variabel global yang saling bergantung (`$`, `pad`, `popup`, `sampleSession` dipakai lintas file).
- `laporan.js` berukuran 12,5 MB karena 149 aset (webp + PDF) ditanam sebagai base64, dan dimuat di kedua halaman walau jarang dipakai. `index.html` (255 KB) menyalin sebagian aset yang sama.
- Angka ringkasan dan narasi ditulis manual di HTML dan `app.js`, terpisah dari `data.js`.
- `style.css` berisi tambalan berlapis (tema lama tertimpa tema baru).
- Tidak ada test, build, `.gitignore`, atau panduan deploy.

## 2. Tujuan
1. Struktur proyek rapi dan konsisten sehingga mudah dirawat dan dikembangkan.
2. Memakai **Vue 3 + Vite (JavaScript)** untuk komponen dan state yang jelas.
3. Transfer awal halaman turun dari >12 MB menjadi <1 MB (aset dimuat saat dibutuhkan).
4. **Isi, fitur, dan tampilan tetap sama persis** dengan versi sekarang, dibuktikan dengan tes paritas otomatis.
5. Hasil build siap diserahkan ke admin server (file statis) dengan panduan deploy.

## 3. Bukan tujuan
- Tidak ada redesign atau perubahan konten, angka, atau teks (desain ditunda; keputusan terpisah nanti).
- Tidak ada backend, database, autentikasi sungguhan, atau fitur baru.
- Tidak mengganti pustaka QR atau pembuat Excel selain memindahkannya ke modul.
- Tidak memakai TypeScript pada tahap ini.

## 4. Pengguna dan kebutuhan
| Pengguna | Kebutuhan |
|---|---|
| Kepala sekolah, guru, BK (pembaca) | Membaca laporan, mencetak PDF, membuka contoh laporan; mencoba demo. Tautan/QR lama tetap bekerja. |
| Tim Beehive (pengelola konten) | Mengubah data/narasi di satu tempat; build mudah; riwayat keputusan terdokumentasi. |
| Admin server (deploy) | Satu folder statis, tanpa runtime server; panduan konfigurasi dan HTTPS. |
| Kontributor/agen AI | Konvensi jelas, tes yang menjaga paritas ([AGENTS.md](AGENTS.md)). |

## 5. Ruang lingkup fungsional ("harus tetap sama")
Sumber: pembacaan seluruh kode situs lama. Daftar ini menjadi `docs/FEATURE-INVENTORY.md` dan checklist penerimaan.

**Halaman laporan (`index.html`)**
- Header dengan nav (Ringkasan, Kognitif, Analisis, Minat, SDQ, Tindak lanjut, Catatan), tautan "Dashboard demo", tombol Cetak PDF, bilah progres scroll, nav aktif mengikuti scroll.
- Hero: cincin radial 3 kategori (klik/tombol memilih kategori, angka persen dan jumlah hasil), angka ringkasan (1.544 siswa, 1.638 hasil).
- Distribusi jenjang (SD/MI, SMP, SMA, SMK): baris dapat diklik, memfilter bagian kognitif dan menggulir ke sana.
- Kognitif per sekolah: grafik batang bertumpuk / tabel, filter jenjang (5 opsi), legenda, tooltip, "Cara membaca kategori".
- Dari pemetaan menuju pengembangan; kesinambungan lintas jenjang dengan 3 bab (kelas SD, asal siswa kelas 7, SMA Saintek + bakat) dan grafik kolom.
- Minat RIASEC: matriks berwarna, pemilih 7 kelompok, profil, kotak "Makna bagi sekolah" dinamis.
- SDQ: matriks, pemilih 3 kelompok, skala, kotak makna dinamis.
- Temuan strategis, panduan 5 tahap, catatan data, kontak (WhatsApp, email, situs, QR).
- Contoh laporan fiktif SMA dan MHCU: pembaca halaman (maju/mundur, tombol panah, zoom 50-250%, cetak, unduh PDF).
- Rencana aksi 90 hari: 3 fokus (tab) dengan langkah dan keputusan sekolah; kotak "Makna bagi sekolah" di bab kognitif dan analisis.
- Layout cetak A4 (versi tabel penuh dicetak otomatis).

**Dashboard demo (`demo.html`)**
- Login simulasi (akun fiktif, tampil/sembunyi sandi), keluar; tema terang/gelap tersimpan.
- Daftar sesi (filter Semua/Berlangsung/Belum dimulai/Selesai): sesi CFIT interaktif, 2 sesi contoh SMA (akan datang, selesai), sesi MHCU.
- Simulasi sesi CFIT: mulai/jeda/lanjutkan, kecepatan 1x-2x-4x, ulangi, tur 6 langkah, progres per siswa, statistik status, tautan ke laporan siswa setelah 50 soal.
- Pantau siswa: cari, filter kelas/status, tabel progres; tab Belum daftar; tab Kehadiran (nomor peserta + tombol); tab Tautan pendaftaran (salin, bagikan, QR layar penuh, unduh poster PNG).
- Unduh Excel (.xlsx) dari pantauan, daftar peserta, dan hasil sesi.
- Laporan siswa (modal) dan pembaca laporan penuh; persiapan sesi dengan checklist; rekap MHCU.
- Alur pendaftaran `demo.html#daftar` dengan kartu peserta; sinkronisasi antar tab lewat `storage`; "Atur ulang demo".

## 6. Arsitektur dan keputusan
Keputusan terperinci dicatat di `docs/DECISIONS.md` (akan dibuat). Ringkasan:

| Keputusan | Pilihan | Alasan |
|---|---|---|
| Framework | Vue 3 + Vite, JavaScript | Dipilih pengguna; cocok untuk dashboard reaktif; hasil build statis |
| Halaman | **Dua entri HTML** (`index.html`, `demo.html`), tanpa Vue Router | QR dan tautan lama `demo.html#daftar` tetap berlaku; server tanpa aturan rewrite |
| State demo | Pinia + persist ke `localStorage` kunci `cfit-simulasi-v2` | Kunci dan format sama agar kompatibel dengan data tersimpan |
| Aset laporan | Diekstrak dari `laporan.js` ke `public/laporan/`, dimuat saat dibuka | Memangkas >12 MB |
| Data | `src/data/*`; angka ringkasan dihitung dari data | Satu sumber kebenaran |
| CSS | Dipecah ke `src/styles` tanpa mengubah tampilan | Merapikan tambalan lama |
| Backend | Tidak ada; tidak ada folder `frontend/` terpisah | Akar repo = aplikasi |

Struktur target:
```
beehive-muhammadiyah/
├─ public/            favicon, kontak.png, laporan/{sma,mhcu}/…
├─ src/
│  ├─ entries/        index.js, demo.js (mount dua aplikasi)
│  ├─ views/          ReportView.vue, demo/*.vue
│  ├─ components/     layout/ report/ demo/
│  ├─ composables/    useTheme, useSimulation, useReportReader, useScrollSpy
│  ├─ stores/         demo.js
│  ├─ data/           schools, interests, sdq, programs, narrative, demoPupils
│  ├─ lib/            format, excel, qr
│  └─ styles/         tokens, base, report, demo, print
├─ tests/             unit/ (Vitest) · parity/ (Playwright) · baseline/
├─ docs/              AGENTS.md PRD.md DECISIONS.md FEATURE-INVENTORY.md PARITY-REPORT.md DEPLOY.md log/
├─ deploy/            nginx.conf.example, .htaccess.example
├─ third-party/       qr-license.txt
├─ src/pages/         index.html  demo.html (root Vite; hasil build tetap dist/index.html dan dist/demo.html)
├─ vite.config.js  package.json  package-lock.json  .gitignore  .editorconfig  README.md
```

## 7. Kebutuhan non-fungsional
- **Paritas**: tampilan, teks, perilaku identik dengan `v1-legacy` (lihat bagian 8).
- **Performa**: transfer awal <1 MB per halaman; aset laporan dimuat lazy; file build ber-hash.
- **Responsif**: tervalidasi di 1440, 768, dan 390 px.
- **Cetak**: layout A4 laporan tidak berubah.
- **Aksesibilitas**: pertahankan atribut `aria-*`, fokus, dan kontras yang ada; tidak boleh menurun.
- **Kompatibilitas tautan**: `index.html`, `demo.html`, `demo.html#daftar`.
- **Privasi dan keamanan**: data fiktif saja; nilai dari URL di-escape; tanpa panggilan jaringan baru.
- **Deploy**: file statis di server mana pun (nginx/Apache/IIS); **HTTPS wajib** agar salin/bagikan tautan dan QR berfungsi; `base` Vite dapat diatur untuk subpath.

## 8. Strategi paritas (tingkat "Lengkap")
1. Versi lama dibekukan: tag `v1-legacy` dan salinan `legacy/` (hanya selama migrasi).
2. Baseline otomatis dari situs lama (Playwright, Chrome sistem): screenshot per bagian dan state pada 3 lebar, snapshot teks, hash unduhan (.xlsx, poster PNG), tangkapan cetak A4, cek galat konsol. Waktu dibekukan dengan clock palsu; animasi dimatikan.
3. Setelah porting, skrip yang sama dijalankan pada build baru (origin dan port sama agar QR identik) lalu dibandingkan.
4. Kriteria lulus: teks identik; selisih piksel <0,1% per gambar; isi Excel dan poster identik; alur demo menghasilkan state yang sama; nol galat konsol. Perbedaan disengaja dicatat dan disetujui pengguna.
5. Hasil dirangkum di `docs/PARITY-REPORT.md` (tabel fitur lulus/gagal + galeri lama vs baru).

## 9. Kriteria penerimaan
- Semua fitur di bagian 5 lulus pada `FEATURE-INVENTORY.md`.
- Tes unit data lulus: total 1.638 hasil, kategori atas 55,5%, 1.544 siswa (1.638 − 94 yang tes dua kali), "Social tertinggi di 6 dari 7 kelompok".
- Tes paritas bagian 8 hijau; `npm run build` bersih; `dist/` diuji lewat server statis pada root dan subpath.
- Transfer awal <1 MB; `laporan.js` 12,5 MB tidak ada lagi.
- `docs/DEPLOY.md` dan contoh konfigurasi server tersedia; README diperbarui.

## 10. Risiko dan asumsi
| Risiko / asumsi | Mitigasi |
|---|---|
| Selisih piksel kecil karena font, anti-aliasing, atau urutan CSS | Pertahankan DOM dan CSS dahulu, rapikan CSS belakangan; ambang 0,1%; cek per bagian |
| `visual.js` membaca teks DOM buatan `app.js` | Ganti dengan data, hasilkan keluaran identik, uji teks |
| Simulasi bergantung timer | Clock palsu di tes; logika `tick` dipindah apa adanya |
| Chromium Playwright tidak lengkap di mesin ini | Pakai Chrome sistem lewat `--chrome` |
| Aset diekstrak dari base64 berubah byte | Verifikasi hash/panjang tiap file terhadap dekode asli |
| Server admin belum diketahui | Dua halaman statis; sediakan contoh nginx dan Apache; tanya admin |
| Asumsi: tidak ada pengguna yang bergantung pada nama file `laporan.js`/`data.js` | Dicek bersama pengelola |

## 11. Pertanyaan terbuka (untuk diskusi)
1. Dua halaman tanpa router: setuju?
2. Perlu penunjuk `AGENTS.md`/`CLAUDE.md` di akar repo agar alat AI otomatis membacanya?
3. `legacy/`, `.claude/`, dan baseline tes (>14 MB) dikomit atau diabaikan lewat `.gitignore`?
4. Jenis server admin, domain/subpath akhir, ketersediaan HTTPS, dan siapa yang menjalankan build?
5. Cukupkah halaman statis tanpa SEO/meta tambahan (deskripsi, OG, favicon) atau ikut dikerjakan di tahap ini?

## 12. Rencana migrasi (dijeda)
| Fase | Isi | Status |
|---|---|---|
| 0 | Bukti paritas: tag, `legacy/`, inventaris fitur, skrip baseline | **Selesai** (2026-12-18): tag `v1-legacy`; `capture.mjs` + `compare.mjs`; baseline 132 teks, 13 unduhan, 67 gambar; dua run berurutan identik 100%; [FEATURE-INVENTORY.md](FEATURE-INVENTORY.md) dan [DECISIONS.md](DECISIONS.md) dibuat |
| 1 | Scaffold Vite + Vue + Pinia + Vitest, `.gitignore`, `.editorconfig` | **Selesai** (2026-12-18) |
| 2 | Ekstrak aset `laporan.js` ke `public/laporan/` (verifikasi hash) | **Selesai** (149 aset + 2 sampul, byte terverifikasi, 4 tes) |
| 3 | Data ke `src/data` + `lib/format.js`, tes data | **Selesai** (18 tes, termasuk perbandingan dengan `data.js` lama) |
| 4 | Porting halaman laporan per komponen + tes paritas | **Selesai**: teks 50/50, gambar 40/40, 0 galat; rincian di [PARITY-REPORT.md](PARITY-REPORT.md) |
| 5 | Porting dashboard demo (store, simulasi, dialog, Excel, QR) | Selesai |
| 6 | Rapikan CSS, pertahankan cetak | Ditunda (D-019) |
| 7 | `DEPLOY.md`, contoh konfigurasi, README, verifikasi akhir | Selesai |

Dokumen ini disepakati pengguna pada 2026-12-18 (pengguna meminta pengerjaan dilanjutkan); pertanyaan terbuka bagian 11 yang belum dijawab dicatat sebagai "Terbuka" di [DECISIONS.md](DECISIONS.md).
