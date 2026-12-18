# Panduan deploy

Situs ini statis: tidak ada backend, basis data, atau variabel lingkungan. Yang dideploy hanyalah isi folder `dist/`.

## Membuat paket

Dikerjakan sekali oleh pengelola (perlu Node.js 20 atau lebih baru):

```
npm ci
npm test
npm run build
```

Hasilnya folder `dist/` (sekitar 9,7 MB, termasuk contoh laporan). Kirim isi folder itu ke admin server.

## Memasang di server

1. Salin **isi** `dist/` (bukan foldernya) ke folder web, misalnya `/var/www/beehive-muhammadiyah/`.
2. Pakai contoh konfigurasi: `deploy/nginx.conf.example` (Nginx) atau `deploy/htaccess.example` (Apache).
3. Pakai HTTPS. Tombol Salin tautan dan Bagikan di demo memerlukan HTTPS.
4. Buka `/index.html` (laporan) dan `/demo.html` (demo), lalu cek bahwa contoh laporan terbuka dan unduhan PDF jalan.

Tidak perlu aturan penulisan ulang URL (rewrite). Ada dua halaman nyata, `index.html` dan `demo.html`, sehingga tautan lama seperti `demo.html#daftar` dan QR yang sudah dicetak tetap berlaku.

## Domain atau subfolder

Semua alamat aset relatif, jadi paket yang sama jalan di akar domain (`https://domain/`) maupun subfolder (`https://domain/muhammadiyah/`). Tidak perlu membangun ulang per lokasi.

Tautan di QR demo mengikuti alamat tempat halaman dibuka. Bila dibuka lewat `file://`, tautan memakai alamat bawaan `https://muhammadiyah.psikologibeehive.com/demo.html#daftar`.

## Memperbarui

Bangun ulang, lalu timpa isi folder web. File di `assets/` bernama hash, jadi aman di-cache lama; halaman HTML sebaiknya tidak di-cache (sudah diatur di contoh).

## Yang perlu dikonfirmasi dengan admin

- Jenis server (Nginx/Apache) dan domain akhir.
- Siapa yang menjalankan build (pengelola atau admin).
- Sertifikat HTTPS.
