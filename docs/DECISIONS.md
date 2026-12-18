# Catatan keputusan

Format: ID, tanggal, keputusan, alasan, status. Keputusan baru ditambah di bawah; yang berubah ditandai "digantikan oleh".

| ID | Tanggal | Keputusan | Alasan | Status |
|---|---|---|---|---|
| D-001 | 2026-12-18 | Framework **Vue 3 + Vite**, JavaScript (bukan TypeScript) | Dipilih pengguna; cocok untuk dashboard reaktif; build statis | Disetujui pengguna |
| D-002 | 2026-12-18 | Tidak ada backend; akar repo = aplikasi, tanpa folder `frontend/` | Proyek murni statis (tanpa API/database) | Disetujui pengguna |
| D-003 | 2026-12-18 | **Desain tidak berubah** selama migrasi; redesign ditunda | Pengguna ingin yakin isi dan fitur sama persis | Disetujui pengguna |
| D-004 | 2026-12-18 | Bukti paritas tingkat **Lengkap** (otomatis lama vs baru) | Pilihan pengguna | Disetujui pengguna |
| D-005 | 2026-12-18 | Dua halaman (`index.html`, `demo.html`) tanpa Vue Router | QR/tautan `demo.html#daftar` yang sudah dibagikan tetap berlaku; server tanpa aturan rewrite | Diterima (pengguna melanjutkan setelah membaca PRD) |
| D-006 | 2026-12-18 | Baseline paritas **dibuat ulang dari tag `v1-legacy`**, bukan dikomit sebagai gambar. Yang dikomit: skrip, `texts.json`, `hashes.json`, `errors.json`. `legacy/` dan gambar di `.gitignore` | Gambar 15 MB menggembungkan riwayat git; hasil terbukti deterministik (dua run identik 132/132 teks, 13/13 unduhan, 67/67 gambar) | Diterapkan |
| D-007 | 2026-12-18 | Tes paritas memakai **Chrome sistem** (`--chrome` untuk mengganti) | Chromium bawaan Playwright di mesin ini tidak lengkap | Diterapkan |
| D-008 | 2026-12-18 | Server statis `scripts/serve-static.mjs` (tanpa dependensi), port 4173 untuk lama **dan** baru | Origin sama membuat tautan/QR identik saat dibandingkan | Diterapkan |
| D-009 | 2026-12-18 | `.claude/` diabaikan git sementara | Alat lokal; pengguna belum memutuskan | **Terbuka** (PRD bagian 11 no. 3) |
| D-010 | 2026-12-18 | Tidak ada penunjuk `AGENTS.md`/`CLAUDE.md` di akar repo dulu; dokumen ada di `docs/AGENTS.md` sesuai permintaan | Menunggu keputusan pengguna | **Terbuka** (PRD bagian 11 no. 2) |
| D-011 | 2026-12-18 | `favicon.ico` yang tidak ada di situs lama **tidak** diperbaiki selama migrasi | Menjaga paritas; ditinjau di tahap meta/SEO | Ditunda |
| D-012 | 2026-12-18 | `base: './'` di Vite (path relatif) | Hasil build berjalan di akar domain maupun subfolder tanpa mengubah konfigurasi; mengurangi pekerjaan admin | Diterapkan |
| D-013 | 2026-12-18 | Situs lama dihapus dari akar; sumber lama hanya di tag `v1-legacy` dan `legacy/` (tidak dikomit) | Akar repo hanya berisi aplikasi baru; riwayat tetap utuh | Diterapkan |
| D-014 | 2026-12-18 | Tangkapan paritas menunggu scroll tenang (`settle`) sebelum memotret; baseline dibuat ulang dengan skrip yang sama | Header sticky dan nav aktif membuat hasil bergantung kecepatan halaman; tanpa ini halaman yang lebih cepat tampak "berbeda" padahal sama | Diterapkan |
| D-015 | 2026-12-18 | Aset publik di komponen dirujuk lewat `import.meta.env.BASE_URL`, bukan path absolut | `/kontak.png` rusak di subfolder; `kontak.png` polos dibaca Vue sebagai impor modul | Diterapkan |
| D-016 | 2026-12-18 | `#full` (tabel lengkap untuk cetak) selalu ada di DOM (disembunyikan CSS di layar) alih-alih diisi saat `beforeprint`; filter dikembalikan ke semua jenjang saat cetak | Vue memperbarui DOM sebelum layout cetak; hasil cetak identik | Diterapkan |
| D-017 | 2026-12-18 | Vitest memakai `pool: 'forks'` | Pool `threads` bawaan gagal di Node 26 (`Cannot read properties of undefined (reading 'config')`) pada semua suite | Diterapkan |
| D-018 | 2026-12-18 | State demo di Pinia (`stores/demo.js`) dengan logika murni di `lib/simulation.js`; teks `#live` dipertahankan terpisah dari `activity` | Meniru perilaku lama: `#live` hanya berubah saat `refresh()`, dan `pause()` mengisi teks "dijeda" | Diterapkan |
| D-019 | 2026-12-18 | Fase 6 (perapian CSS) ditunda; CSS tetap apa adanya di `src/styles/` | CSS lama dipindah verbatim sehingga paritas terbukti; memecahnya sekarang menambah risiko tanpa manfaat bagi pengguna. Lebih tepat dikerjakan bersama perubahan desain yang sudah ditunda | Diterapkan |
| D-020 | 2026-12-18 | `index.html` dan `demo.html` dipindah ke `src/pages/`; Vite `root` diarahkan ke sana dengan `publicDir` dan `outDir` tetap di akar | Akar repo lebih rapi (hanya berkas konfigurasi). Alamat hasil build tidak berubah; berkas hasil build bernama hash sama persis dengan sebelumnya | Diterapkan |
| D-021 | 2026-12-18 | 126 gambar webp contoh laporan dikompres ulang: kualitas 70, effort 6, ukuran piksel tetap 1071x1516 (8,26 MB menjadi 5,66 MB, hemat 31,6%); PDF tidak disentuh; `manifest.json` diperbarui | Permintaan user agar situs lebih ringan. Teks tetap tajam (selisih sekitar 41 dB, dicek visual); paritas penuh tetap lulus. Berkas asli tetap ada di riwayat git | Diterapkan |
| D-022 | 2026-12-18 | Skrip di `src/pages/*.html` memakai `/entries/...` dengan alias Vite ke `src/entries`, bukan `../entries/...` | Perbaikan D-020: `../entries/` lolos di build tetapi 404 di mode dev (browser menyelesaikannya dari `/index.html` menjadi `/entries/index.js`), sehingga halaman kosong di `npm run dev` dan lewat ngrok. Diuji di browser nyata: kedua halaman tampil di dev; hash build tidak berubah | Diterapkan |
