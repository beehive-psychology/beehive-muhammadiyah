# Laporan paritas: situs lama (`v1-legacy`) vs build baru

Dibuat dengan `tests/parity/capture.mjs` dan `compare.mjs` (lihat [AGENTS.md](AGENTS.md) bagian 4). Kriteria lulus: teks identik, hash unduhan identik, selisih piksel per gambar di bawah 0,1%, tanpa galat konsol baru. Diperbarui tiap fase porting.

## Ringkasan

| Bagian | Teks | Unduhan | Gambar | Galat baru | Status |
|---|---|---|---|---|---|
| Laporan (`index.html`) | 50/50 identik | 1/1 (11 halaman cetak) | 40/40 lolos | 0 | **Lulus** (2026-12-18) |
| Demo (`demo.html`) | 82/82 identik | 12/12 identik | 27/27 lolos | 0 | **Lulus** (2026-12-18) |

## Laporan (`index.html`)

- **Gambar**: 39 dari 40 identik sampai ke piksel. `index-desktop-print` (layout cetak A4) selisih 0,001%, setara beberapa piksel anti-aliasing.
- **Cakupan** (3 lebar 1440/768/390 px): halaman penuh; cincin 3 kategori; filter jenjang 5 opsi; tampilan tabel; klik daftar jenjang; 7 pilihan RIASEC; 3 pilihan SDQ; 3 tab rencana 90 hari; bab kesinambungan; pembaca laporan (halaman 1-5 SMA-01, 1-4 MHCU, zoom, tombol panah); nav aktif saat scroll; progres scroll; cetak.
- **Aset**: PDF, sampul, dan `kontak.png` dilayani HTTP 200 dengan tipe yang benar.
- **Perubahan yang disengaja**: aset contoh laporan kini file nyata (dimuat saat dibuka) menggantikan base64; tautan "Unduh PDF" menunjuk file, bukan data URI. Tidak terlihat oleh pengguna.

## Demo (`demo.html`)

- **Teks**: 82 tangkapan identik (login, beranda dan 3 tab filter, detail, pencarian, filter kelas/status, 5 titik waktu simulasi, jeda, kecepatan, selesai, modal laporan, 6 langkah tur, belum daftar, kehadiran, tautan, sesi contoh, MHCU, reset, pendaftaran, sinkronisasi antar tab, keluar).
- **Unduhan**: 12 hash identik (Excel pantauan awal/akhir, daftar peserta, hasil sesi; poster QR; gambar QR) di desktop dan mobile.
- **Gambar**: 27/27 lolos; jam dibekukan sehingga simulasi deterministik.
- **Penyesuaian alat**: pemilih tombol laporan sekolah di `capture.mjs` diganti dari `[onclick^="schoolReport"]` ke `#sampleList button` (elemen yang sama di situs lama dan baru; atribut `onclick` tidak ada lagi di Vue). Teks dan gambar baseline tidak berubah.

## Hasil akhir (2026-12-18)

Build `dist/` melawan tag `v1-legacy`, dua halaman sekaligus: teks 132/132 identik, unduhan 13/13 identik, gambar 67/67 lolos, 0 galat baru. Dicek juga di subfolder (`/sub/`): tanpa respons gagal; transfer awal 0,26 MB (laporan) dan 0,13 MB (demo), dari lebih 12 MB di situs lama.

## Catatan metode
- Server yang sama (`127.0.0.1:4173`) dipakai untuk situs lama dan baru agar tautan dan QR identik.
- Waktu dibekukan di demo (clock palsu), animasi dimatikan, dan tangkapan menunggu scroll tenang (D-014).
- Gambar baseline tidak dikomit; dibuat ulang dari tag dengan `npm run legacy:prepare`, `npm run legacy:serve`, lalu `npm run parity:capture -- --out tests/parity/baseline`.
