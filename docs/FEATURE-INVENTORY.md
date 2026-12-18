# Inventaris fitur (harus tetap sama setelah migrasi)

Sumber: pembacaan seluruh kode situs lama (`v1-legacy`). Kolom **Bukti baseline** menunjuk kunci di `tests/parity/baseline/texts.json` (teks), `hashes.json` (unduhan), dan nama gambar di `shots/` (dibuat ulang dengan `npm run parity:capture`). Kolom **Status** diisi saat porting: `-` belum diuji, `lulus`, `gagal`. Hasil paritas laporan: 50/50 teks identik, 40/40 gambar lolos (39 identik per piksel; `index-desktop-print` selisih 0,001%), 11 halaman cetak sama, 0 galat konsol.

## Halaman laporan (`index.html`)
| ID | Fitur | Bukti baseline | Status |
|---|---|---|---|
| R-01 | Header: nav 7 tautan, tautan Dashboard demo, tombol Cetak PDF | `index-*-nav`, `index-*-full` | lulus (paritas 2026-12-18) |
| R-02 | Nav aktif mengikuti scroll (termasuk di dasar halaman) | `index-desktop-nav-active` | lulus (paritas 2026-12-18) |
| R-03 | Bilah progres scroll | `index-desktop-progress` | lulus (paritas 2026-12-18) |
| R-04 | Cincin radial 3 kategori, klik/tombol memilih, angka persen + jumlah hasil | `index-desktop-ring-0..2` (png + teks) | lulus (paritas 2026-12-18) |
| R-05 | Angka ringkasan 1.544 siswa dan 1.638 hasil | `index-desktop-ring-0.png`, `index-desktop-main` | lulus (paritas 2026-12-18) |
| R-06 | Distribusi jenjang (4 baris); klik memilih filter dan menggulir ke Kognitif | `index-desktop-jenjang-click`, `index-desktop-jenjang-level` | lulus (paritas 2026-12-18) |
| R-07 | Grafik batang bertumpuk per sekolah dengan tooltip, legenda, filter jenjang (5 opsi) | `index-desktop-level-0..4` | lulus (paritas 2026-12-18) |
| R-08 | Tampilan Tabel (kolom Kelompok, Alat, Terdaftar, Dievaluasi, Atas, Rata-rata, Bawah, Rerata IQ) | `index-desktop-table` | lulus (paritas 2026-12-18) |
| R-09 | Kesinambungan lintas jenjang: 3 bab, grafik kolom kelas (hijau CPM, biru CFIT), tabel asal siswa, tabel Tes 1/Tes 2, bar bakat | `index-desktop-story`, `index-desktop-analisis` | lulus (paritas 2026-12-18) |
| R-10 | Matriks RIASEC berwarna (heatmap) + pemilih 7 kelompok + profil + kotak "Makna bagi sekolah" dinamis | `index-desktop-interest-0..6` | lulus (paritas 2026-12-18) |
| R-11 | Matriks SDQ + pemilih 3 kelompok + skala + kotak makna dinamis | `index-desktop-sdq-0..2` | lulus (paritas 2026-12-18) |
| R-12 | Rencana 90 hari: 3 fokus (tab), 3 langkah, keputusan sekolah | `index-desktop-plan-0..2` | lulus (paritas 2026-12-18) |
| R-13 | Kotak "Makna bagi sekolah" statis (Kognitif + 3 bab) dengan tautan ke rencana yang sesuai | `index-desktop-main` | lulus (paritas 2026-12-18) |
| R-14 | Contoh laporan SMA dan MHCU: kartu sampul, "Lihat laporan", "Unduh PDF" | `index-*-full` | lulus (paritas 2026-12-18) |
| R-15 | Pembaca laporan: halaman maju/mundur, tombol panah keyboard, zoom 50-250%, tutup, cetak | `index-*-reader-SMA-01-1..5`, `index-*-reader-MHCU-1..4`, `*-zoom`, `*-key` | lulus (paritas 2026-12-18) |
| R-16 | Panduan, temuan strategis, catatan data, penutup kontak (WhatsApp, email, situs, QR) | `index-desktop-main` | lulus (paritas 2026-12-18) |
| R-17 | Cetak A4: tabel penuh otomatis, 11 halaman | `index-desktop-print.png`, `index-pdf-pages` | lulus (paritas 2026-12-18) |
| R-18 | Responsif 1440, 768, 390 px | `index-desktop/tablet/mobile-full` | lulus (paritas 2026-12-18) |

## Dashboard demo (`demo.html`)
| ID | Fitur | Bukti baseline | Status |
|---|---|---|---|
| D-01 | Login simulasi, tampil/sembunyi sandi, masuk, keluar | `demo-*-login`, `demo-*-pass-type`, `demo-*-logout` | lulus (paritas 2026-12-18) |
| D-02 | Tema terang/gelap tersimpan | `demo-*-login-dark`, `demo-*-home-dark` | lulus (paritas 2026-12-18) |
| D-03 | Daftar sesi: filter Semua/Berlangsung/Belum dimulai/Selesai; 4 kartu sesi | `demo-*-home`, `demo-*-home-tab-1..3` | lulus (paritas 2026-12-18) |
| D-04 | Pantau siswa: cari, filter kelas dan status, tabel progres | `demo-*-detail`, `-search`, `-grade`, `-status` | lulus (paritas 2026-12-18) |
| D-05 | Simulasi: mulai, jeda, lanjutkan, kecepatan 1x-2x-4x, ulangi, selesai | `demo-*-sim-1..20`, `-paused`, `-speed`, `-sim-end` | lulus (paritas 2026-12-18) |
| D-06 | Tur dashboard 6 langkah | `demo-*-tour-0..5` | lulus (paritas 2026-12-18) |
| D-07 | Laporan siswa (modal) setelah selesai | `demo-*-report-modal` | lulus (paritas 2026-12-18) |
| D-08 | Tab Belum daftar | `demo-*-belum-daftar` | lulus (paritas 2026-12-18) |
| D-09 | Tab Kehadiran: nomor peserta, validasi, tombol hadir/batal | `demo-*-hadir-1`, `-hadir-bad`, `-hadir-2` | lulus (paritas 2026-12-18) |
| D-10 | Tab Tautan pendaftaran: salin, bagikan, QR, QR layar penuh, poster PNG | `demo-*-share`, `-share-link`, `-qr`, `-qr-full`, `-poster.png` | lulus (paritas 2026-12-18) |
| D-11 | Unduh Excel (4 jenis: pantauan awal/akhir, daftar peserta, hasil sesi) | `demo-*-roster-awal/akhir.xlsx`, `-future.xlsx`, `-past.xlsx` | lulus (paritas 2026-12-18) |
| D-12 | Sesi contoh "akan datang": checklist persiapan tersimpan di sesi | `demo-*-future`, `-prep` | lulus (paritas 2026-12-18) |
| D-13 | Sesi contoh "selesai": 24 siswa, laporan individual, pembaca laporan penuh | `demo-*-past`, `-school-report`, `-school-reader` | lulus (paritas 2026-12-18) |
| D-14 | Sesi MHCU: rekap kebutuhan kelompok + contoh laporan | `demo-*-mhcu` | lulus (paritas 2026-12-18) |
| D-15 | Atur ulang demo | `demo-*-reset` | lulus (paritas 2026-12-18) |
| D-16 | Pendaftaran `demo.html#daftar` + kartu peserta | `demo-*-daftar`, `demo-*-kartu` | lulus (paritas 2026-12-18) |
| D-17 | Sinkronisasi antar tab lewat `storage` | `demo-*-sync-b` | lulus (paritas 2026-12-18) |
| D-18 | Responsif 1440 dan 390 px | `demo-desktop/mobile-*` | lulus (paritas 2026-12-18) |

## Di luar cakupan bukti otomatis (cek manual saat porting)
- Tombol Bagikan (`navigator.share`) dan Salin tautan (`clipboard`) bergantung peramban dan HTTPS.
- Cetak ke PDF fisik dari dialog peramban; yang diuji hanya emulasi media cetak.
- Kekurangan yang sudah ada di versi lama (misalnya `favicon.ico` tidak ada) **tidak diperbaiki** selama migrasi kecuali disetujui di `DECISIONS.md`.
