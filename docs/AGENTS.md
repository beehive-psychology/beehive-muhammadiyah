# AGENTS.md: panduan untuk agen AI dan kontributor

Dokumen kerja untuk siapa pun (manusia atau agen AI) yang mengubah repo ini. Baca bersama [PRD.md](PRD.md). Bila ada konflik, PRD menentukan *apa* yang dibangun, dokumen ini menentukan *bagaimana* bekerja.

## 1. Ringkasan proyek
- **Beehive Muhammadiyah**: situs statis berisi (a) laporan "Potret Potensi Generasi Muhammadiyah" (`index.html`) dan (b) dashboard demo asesmen sekolah (`demo.html`).
- **Tanpa backend.** Tidak ada API, database, atau login sungguhan. Status demo disimpan di `localStorage`/`sessionStorage` browser.
- **Semua data peserta fiktif atau agregat kelompok.** Dilarang memasukkan nama, nomor, dokumen, atau kredensial siswa asli ke repo, tes, screenshot, atau log.
- Dideploy oleh admin pihak lain sebagai file statis (folder `dist/` hasil build).

## 2. Status saat ini (per 2026-12-18)
Migrasi dari HTML + JS global ke **Vue 3 + Vite (JavaScript)**. Fase 0-5 selesai (paritas, scaffold, aset, data, halaman laporan, dashboard demo); Fase 6 (rapikan CSS) berikutnya. Sudah ada:
- cabang `migrasi-vue`, tag `v1-legacy` (commit awal = situs lama);
- `legacy/` = salinan situs lama dari tag (**baca saja**, tidak dikomit, dibuat dengan `npm run legacy:prepare`);
- `tests/parity/` = `capture.mjs` (penangkap), `compare.mjs` (pembanding), `baseline/` (teks, hash, galat dikomit; gambar dibuat ulang);
- kedua halaman (laporan dan demo) sudah berupa komponen Vue dan lulus paritas; HTML-nya ada di `src/pages/`, hasil build tetap `dist/index.html` dan `dist/demo.html`. Status tiap fase ada di [PRD.md](PRD.md) bagian 12; hasil paritas di [PARITY-REPORT.md](PARITY-REPORT.md).

## 3. Peta repo
Saat ini (situs lama, di akar dan di `legacy/`):

| File | Peran |
|---|---|
| `data.js` | Sumber data: `schools`, `counts`, `tests`, `registered`, `iq`, `interests`, `sdq`, `persen()` |
| `app.js`, `visual.js`, `aksi.js` | Logika halaman laporan (grafik/tabel, cincin, RIASEC/SDQ, rencana 90 hari) |
| `demo.js` | Seluruh dashboard demo (state kunci `cfit-simulasi-v2`) |
| `laporan.js` | 149 aset base64 (webp + PDF) + pembaca laporan; 12,5 MB |
| `excel.js`, `qr.js` | Pembuat .xlsx tanpa dependensi; pustaka QR (Apache-2.0, lihat `qr-license.txt`) |
| `style.css`, `reports.css`, `demo.css` | Gaya |

Target (setelah migrasi): `public/` (aset), `src/{views,components,composables,stores,data,lib,styles}`, `tests/`, `docs/`, `deploy/`. Rinciannya ada di [PRD.md](PRD.md) bagian 6.

## 4. Perintah
Aplikasi: `npm run dev` (pengembangan), `npm run build` (menghasilkan `dist/`), `npm test` (Vitest). Paritas dan situs lama:

```bash
npm install                 # sekali; memasang playwright-core, pixelmatch, pngjs
npm run legacy:prepare      # isi legacy/ dari tag v1-legacy (aman diulang)
npm run legacy:serve        # situs lama di http://127.0.0.1:4173 (jalankan di terminal terpisah)

# Baseline dari situs lama (server legacy:serve harus hidup):
npm run parity:capture -- --out tests/parity/baseline

# Sesudah porting: hentikan server lama, jalankan `npm run serve:dist` (port yang sama), lalu
npm run parity:capture -- --out tests/parity/out
npm run parity:compare -- --a tests/parity/baseline --b tests/parity/out --report tests/parity/report
```
Port 4173 dipakai untuk lama **dan** baru agar tautan/QR identik. Hentikan hanya proses yang Anda mulai sendiri (cari PID: `netstat -ano | grep :4173`). Tambahkan `--only index` atau `--only demo` pada `capture`/`compare` untuk menangkap atau membandingkan satu halaman saja. `compare` keluar dengan kode 1 bila ada perbedaan; gambar selisih ada di `tests/parity/report/diff/`.

Catatan lingkungan: Chromium bawaan Playwright di mesin ini tidak lengkap; skrip memakai Chrome sistem (`C:\Program Files\Google\Chrome\Application\chrome.exe`, bisa diganti dengan `--chrome`).

## 5. Aturan kerja
1. **Desain tidak berubah.** Selama migrasi tampilan, teks, angka, dan perilaku harus identik dengan `v1-legacy`. Perbaikan yang terlihat pengguna hanya setelah disetujui dan dicatat di `DECISIONS.md`.
2. **Pertahankan `id`, kelas, dan struktur DOM** yang dipakai CSS, cetak, dan tes paritas. Jangan ganti nama sembarangan.
3. **Tautan lama harus tetap hidup**: `index.html`, `demo.html`, `demo.html#daftar` (QR yang sudah dibagikan). Dua halaman, tanpa router.
4. **Sumber kebenaran angka adalah data.** Angka ringkasan (1.638 hasil, 55,5%, 1.544 siswa, dst.) dihitung dari `src/data`, bukan diketik ulang. Jangan mengubah nilai data tanpa instruksi.
5. **Bahasa**: teks antarmuka dan dokumen berbahasa Indonesia; kode (identifier) bahasa Inggris atau istilah domain yang sudah ada.
6. **Konvensi**: komponen `PascalCase.vue`; composable `useXxx.js`; file data/lib `camelCase.js`; variabel CSS di `tokens.css`; tanpa komentar generik (jelaskan *kenapa*, bukan *apa*).
7. **Git**: komit kecil dengan awalan `feat|refactor|test|docs|chore:`. Jangan `push`, buka PR, atau deploy tanpa izin pengguna. Jangan komit `node_modules/`, `.env`, atau kredensial.
8. **Jangan menyentuh**: konten laporan dan angkanya, `legacy/`, lisensi QR (`qr-license.txt`/`third-party/`), data fiktif demo (kecuali dipindah apa adanya).
9. **Keamanan**: escape nilai yang berasal dari URL/pengguna sebelum masuk HTML; jangan menambah panggilan jaringan; jangan menambah dependensi tanpa alasan tercatat.
10. **Proses sendiri**: hanya hentikan proses yang Anda jalankan; sebut port dan PID di log.

## 6. Pencatatan (wajib, konsisten)
Setiap langkah ditutup dengan catatan, bukan di akhir proyek:
- `docs/log/YYYY-MM-DD.md`: apa dikerjakan, file yang berubah, hasil tes/perintah, masalah, keputusan. Entri baru ditambah di bawah, jangan menghapus yang lama.
- `docs/DECISIONS.md`: keputusan teknis/produk + alasan + tanggal.
- `docs/FEATURE-INVENTORY.md`: daftar fitur dan status lulus/gagal.
- `docs/PARITY-REPORT.md`: hasil perbandingan lama vs baru.
- `docs/DEPLOY.md`: panduan admin server.
Dokumen yang belum ada dibuat saat pertama dibutuhkan.

## 7. Alur dan skill
Urutan kerja: tulis tes/baseline lebih dulu, ubah kode, jalankan tes paritas, catat, komit.

| Situasi | Skill |
|---|---|
| Merinci tugas dari PRD | `superpowers:writing-plans` |
| Mengeksekusi rencana bertahap | `superpowers:executing-plans` / `superpowers:subagent-driven-development` |
| Menambah tes data/format/Excel | `superpowers:test-driven-development` |
| Cabang kerja terpisah | `superpowers:using-git-worktrees` |
| Selisih paritas / bug | `superpowers:systematic-debugging` |
| Sebelum menyatakan selesai | `superpowers:verification-before-completion` |
| Tinjau hasil tiap tahap | `superpowers:requesting-code-review`, `code-review` |
| Cek kontras/aksesibilitas | `antislop-human` (`contrast-check.py`) |

Skill desain (`ui-ux-pro-max`, `antislop-ui`, dst.) **tidak dipakai** sampai desain ulang disetujui.

## 8. Definisi selesai
Sebuah langkah selesai bila: (1) tes paritas/unit yang relevan hijau dengan bukti keluaran, (2) `npm run build` bersih tanpa error konsol, (3) tidak ada perbedaan tampilan yang belum disetujui, (4) log dan dokumen terkait diperbarui, (5) komit dibuat. Jangan menyatakan "beres" tanpa menjalankan perintah verifikasinya.
