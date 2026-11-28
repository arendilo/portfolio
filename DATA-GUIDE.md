# Cara edit isi portofolio

Semua isi ada di `src/data/`, tidak perlu menyentuh App.tsx.

- `projects.ts`: daftar project. Tambah/hapus objek di array, jumlahnya bebas.
  - `category` menentukan filter di halaman Projects (filter baru muncul otomatis).
  - `featured: true` menampilkan project di Home. Tidak ada gambar? Kartu otomatis pakai tampilan tipografi.
  - Lagu: isi `audio` dan `lyrics`, player + lirik muncul di modal.
- `site.ts`: hero, about, kontak, pengalaman, skills, sertifikat.
- Gambar di `public/images/projects/`, sertifikat di `public/certificates/`, audio di `public/audio/`.
