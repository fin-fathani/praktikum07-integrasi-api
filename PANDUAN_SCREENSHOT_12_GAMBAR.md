# 12 Screenshot Inti Praktikum 07 (tanpa berulang-ulang)

**Misi:** Siapkan aplikasi dari ZIP, buka browser di `https://localhost:3543`, dan kumpulkan **12 screenshot** berikut untuk laporan. Nama file persis seperti contoh agar mudah disusun.

> **Jangan pernah screenshot password `.env`, password akun yang sedang tampil, Bearer token, atau private key.** Setelah login, kolom password dibersihkan otomatis. Saat mengambil screenshot, zoom browser 80–100% agar satu halaman terlihat utuh; jangan menampilkan hasil yang identik dua kali.

| No. | Nama screenshot yang disarankan | Yang harus ditampilkan | Caranya |
|---|---|---|---|
| 01 | `01_Struktur_Proyek_dan_Server.png` | VS Code Explorer folder `src/public/tests/scripts/docs` + terminal `Frontend + API: https://localhost:3543` | Buka folder di VS Code ketika server aktif; atur lebar Explorer agar nama file terlihat. |
| 02 | `02_Reader_REST_Dua_Buku.png` | Akun **pembaca** (reader), mode **REST**, dua buku awal | Login pembaca; mode REST; kosongkan pencarian; klik Muat katalog. |
| 03 | `03_Pencarian_REST_Kotlin.png` | REST + pencarian **Kotlin**, tampil **satu** buku | Ketik `Kotlin` lalu Muat katalog. |
| 04 | `04_Reader_GraphQL_Dua_Buku.png` | Reader + mode **GraphQL** menampilkan dua buku | Kosongkan pencarian, ganti mode GraphQL. |
| 05 | `05_GraphQL_Pencarian_Tidak_Ada.png` | GraphQL + `tidakada` + pesan **Tidak ada buku yang cocok** | Ketik `tidakada` lalu Muat katalog. |
| 06 | `06_Admin_Dan_Form_Tambah.png` | Login **admin**, panel Tambah Buku muncul | Logout, pilih admin, masukkan password lokal, login; hapus kata pencarian bila masih ada. |
| 07 | `07_Admin_Tambah_via_REST.png` | Buku baru muncul setelah **ditambah melalui REST** | Pilih REST, isi `Pemrograman Backend Modern`, klik Tambah buku; tampil status sukses. |
| 08 | `08_GraphQL_Membaca_Hasil_REST.png` | Buku hasil REST **tetap ada** saat mode diganti GraphQL | Ubah mode menjadi GraphQL; semua buku muncul. |
| 09 | `09_Admin_Tambah_via_GraphQL.png` | Buku baru kedua ditambah lewat **GraphQL** | Dalam mode GraphQL, isi `Pengantar Keamanan API`, klik Tambah buku. |
| 10 | `10_REST_Membaca_Hasil_GraphQL.png` | REST menampilkan kedua buku baru + dua buku awal | Ubah mode GraphQL → REST; pastikan total 4 buku. |
| 11 | `11_Hasil_Pengujian_PASS.png` | Terminal tes dengan **REST 401/403, GraphQL FORBIDDEN, data bersama, dan HASIL 17/17 PASS** | Biarkan server aktif; jalankan `05_UJI_OTOMATIS.bat`, kecilkan font terminal jika perlu agar baris PASS dan hasil akhir muat. |
| 12 | `12_Dokumentasi_API.png` | Browser menampilkan `/openapi.json` **serta** `/graphql-schema` dalam satu bukti | Tampilkan dua jendela browser berdampingan pada desktop dan screenshot satu kali; teks `openapi: 3.1.0` dan tipe `Query/Mutation` terbaca. |

## Penting soal urutan screenshot

1. Screenshot **02–05** ambil dalam sesi pembaca **sebelum admin menambah buku**, agar dua buku awal tampak konsisten.
2. Untuk **06** pastikan pencarian kosong agar daftar terlihat.
3. **07–10** ambil **tanpa restart server**, karena data disimpan di array memori. Mode REST/GraphQL boleh diganti tanpa login ulang.
4. **11** menjalankan tes otomatis yang melakukan tambah-hapus buku uji sendiri, sehingga tidak menghapus dua buku yang dibuat melalui browser.
5. Ketika server direstart atau browser di-refresh, **token login hilang**; perubahan buku hilang setelah **server** restart.

## Bukti tambahan (hanya jika diminta dosen)

- `13_Diagram_Arsitektur.png`: buka `docs/diagram-arsitektur.svg` melalui browser.
- `14_Test_Validasi_Tambahan.png`: jalankan `06_UJI_TAMBAHAN_OPSIONAL.bat`, screenshot output jika perlu.
- `15_Logout_Tanpa_Akses.png`: logout, terlihat tombol Muat katalog nonaktif dan panel admin hilang.
- `16_HTTP_401_Tanpa_Token.png`: di browser buka `https://localhost:3543/api/buku` tanpa token; terlihat kode `TOKEN_REQUIRED`, **jangan menampilkan token**.

**Cukup 12 screenshot utama untuk laporan**: sudah mencakup persiapan, backend, frontend, REST, GraphQL, operasi admin, integrasi data bersama, keamanan (hasil tes), serta dokumentasi. Jika dosen memberi jumlah tertentu, sesuaikan.
