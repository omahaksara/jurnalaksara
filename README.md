# JurnalAksara

Prototipe awal jurnal reflektif dan perpustakaan bacaan dengan antarmuka mobile-first.

## Status yang benar-benar tersedia

- Halaman statis berbasis HTML, CSS, dan JavaScript.
- Memuat daftar buku dan data respons dari endpoint Google Apps Script yang sudah tertanam pada halaman.
- Mencocokkan kata kunci dari pesan pengguna dengan kumpulan respons yang disediakan endpoint.
- Menampilkan respons berbasis aturan/kata kunci, bukan jawaban dari model AI.
- Tidak memiliki akun, autentikasi, database jurnal pribadi, sinkronisasi lintas perangkat, atau penyimpanan percakapan pribadi di aplikasi ini.

## Batas privasi dan keamanan

- Jangan gunakan prototipe ini untuk menulis jurnal sensitif atau menyimpan informasi pribadi.
- Endpoint Apps Script saat ini hanya dipanggil melalui GET publik dari browser. Perubahan pada proyek Apps Script atau sumber datanya harus diaudit dan dilakukan terpisah.
- Konten buku dan respons ditampilkan sebagai teks, bukan HTML, agar data dari endpoint maupun input pengguna tidak dapat menyisipkan markup aktif.
- Tautan buku hanya dibuka bila URL menggunakan HTTP atau HTTPS dan memakai `noopener noreferrer`.
- Tidak ada API AI, API key, atau layanan berbayar yang diaktifkan oleh prototipe ini.

## Pengembangan lokal

Buka `index.html` melalui server statis lokal atau GitHub Pages. Pemeriksaan statis dapat dijalankan dengan:

```bash
node scripts/check-static-safety.mjs
```

## Pekerjaan yang belum tersedia

Autentikasi pengguna, jurnal privat, penyimpanan aman per akun, ekspor/cadangan, pencarian buku, integrasi AI yang sesungguhnya, pengaturan retensi dan penghapusan data, serta pengujian privasi belum diimplementasikan. Jangan menganggap prototipe ini sebagai layanan jurnal pribadi siap produksi.


## Batas input dan aksesibilitas
- Pesan dibatasi hingga 2.000 karakter pada kontrol input.
- Area percakapan memakai `aria-live="polite"` dan indikator proses memakai `role="status"` agar pembaca layar mendapat pembaruan yang wajar.
- Pencocokan kata kunci menormalisasi huruf berdasarkan locale Indonesia; ini tetap pencocokan lokal, bukan AI.
- Konten pengguna dan data buku dirender sebagai teks DOM; tautan buku hanya memakai HTTP/HTTPS dengan `noopener noreferrer`.
