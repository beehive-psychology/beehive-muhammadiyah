# Beehive Muhammadiyah

Laporan "Potret Potensi Generasi Muhammadiyah" (`index.html`) dan dashboard demo asesmen sekolah (`demo.html`). Situs statis berbasis Vue 3 + Vite, tanpa backend. Semua data demo fiktif: jangan memasukkan data siswa, dokumen, atau kredensial asli.

## Menjalankan

```
npm install
npm run dev        # pengembangan, http://localhost:5173
npm test           # tes unit
npm run build      # menghasilkan dist/
npm run preview    # mencoba hasil build
```

## Struktur

```
src/pages/              index.html dan demo.html (pintu masuk dua halaman)
src/entries/            titik mulai tiap halaman
src/views/              ReportView, DemoView
src/components/         layout/, report/, demo/, shared/
src/composables/        logika yang dipakai komponen laporan
src/stores/demo.js      state dashboard demo (Pinia)
src/lib/                simulasi, Excel, QR, format angka
src/data/               data sekolah, minat, SDQ, narasi, peserta demo
src/styles/             CSS
public/                 aset statis (contoh laporan, kontak.png)
tests/unit/             tes unit; tests/parity/ perbandingan dengan situs lama
docs/                   AGENTS, PRD, keputusan, log, laporan paritas, DEPLOY
deploy/                 contoh konfigurasi Nginx dan Apache
```

## Dokumentasi

- Deploy: [docs/DEPLOY.md](docs/DEPLOY.md)
- Panduan kontributor dan agen AI: [docs/AGENTS.md](docs/AGENTS.md)
- Kebutuhan produk: [docs/PRD.md](docs/PRD.md)
- Bukti bahwa isi dan fitur tidak berubah: [docs/PARITY-REPORT.md](docs/PARITY-REPORT.md)

Pustaka QR berlisensi Apache-2.0 (`third-party/qr-license.txt`).
