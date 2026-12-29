# JurnalAksara / Omahbuku

Repositori ini saat ini berisi prototipe statis **Omahbuku — Perpus Rumahan & Ladang Curhat**.

## Status yang benar-benar tersedia
- Halaman mobile-first statis dalam satu file `index.html`.
- Memuat daftar buku dan bank kata kunci/respons dari endpoint Google Apps Script melalui permintaan GET.
- Respons chat dicocokkan secara lokal berdasarkan kata kunci dan mengambil salah satu jawaban yang tersedia. **Ini belum memakai model AI/LLM.**
- Belum ada akun, autentikasi, penyimpanan jurnal pribadi, sinkronisasi, database pengguna, atau kontrol privasi untuk cerita yang diketik.
- Tombol Library dan Profile masih berupa placeholder.

## Catatan privasi
Jangan memasukkan rahasia, data pribadi sensitif, atau cerita yang tidak ingin diproses pihak lain. Sebelum produk dikembangkan menjadi jurnal pribadi, perlu dirancang autentikasi, penyimpanan privat, kebijakan retensi/penghapusan, dan kontrol akses. Jangan menganggap input saat ini tersimpan sebagai jurnal.

## Catatan keamanan
- Konten pengguna dan data buku dari endpoint eksternal harus ditampilkan sebagai teks, bukan HTML.
- Tautan buku hanya boleh membuka URL HTTP/HTTPS dan harus menggunakan `rel="noopener noreferrer"`.
- Endpoint Apps Script yang sudah ada tidak diubah oleh pembaruan ini.
