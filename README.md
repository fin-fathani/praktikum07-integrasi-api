# Praktikum 07 — Web Service dengan Backend, Frontend, dan GraphQL

**Mata kuliah:** Web Service Engineering (TI24A)  
**Dosen:** Muhayat, M.IT  
**Mahasiswa:** Muhammad Alfin Fathani (NIM 240104040150)  
**Proyek:** `praktikum07-integrasi-api`

## Isi proyek

Proyek mandiri sesuai studi kasus modul Praktikum 07: **Katalog Perpustakaan Kampus**. Backend **Node.js 24, Express 5, dan GraphQL.js 16** menyajikan REST dan GraphQL melalui **service `src/books.cjs` yang sama**. Frontend HTML/CSS/JavaScript menggunakan HTTPS same-origin. Data dan sesi disimpan di memori proses (hilang saat restart server).

Akun `pembaca` (role `reader`) hanya dapat membaca data. Akun `admin` dapat GET/POST/PUT/DELETE lewat REST dan query/mutation lewat GraphQL. Password berasal dari `.env`; autentikasi menghasilkan Bearer token acak kedaluwarsa **15 menit**, di-hash dalam Map, password di-hash dengan `scrypt`, dan token hanya berada dalam memori tab browser. **Tidak untuk produksi.**

## Cara paling cepat di Windows (untuk screenshot)

1. **Ekstrak ZIP**, buka folder `praktikum07-integrasi-api` (misalnya di `%USERPROFILE%\WSE`).
2. Pasang **Node.js 24 LTS**, pastikan komputer terkoneksi internet saat pertama kali memasang paket npm.
3. Klik ganda **`01_PERSIAPAN_SEKALI.bat`**. Ini menjalankan `npm install`, membuat password acak berbeda dan sertifikat HTTPS localhost 7 hari, membuat spesifikasi OpenAPI, lalu memeriksa sintaks. `package-lock.json` otomatis dilengkapi saat `npm install` berhasil.
4. Klik ganda **`02_LIHAT_AKUN_LATIHAN.bat`** untuk membaca password `admin` dan `pembaca` yang tersimpan **hanya di komputermu**. Jangan kirim atau screenshot password.
5. Klik ganda **`03_JALANKAN_SERVER.bat`**. **Jangan tutup jendela server** selama praktikum.
6. Klik ganda **`04_BUKA_BROWSER.bat`** untuk membuka `https://localhost:3543`.
7. Untuk screenshot pengujian, klik ganda **`05_UJI_OTOMATIS.bat`**. Skrip memercayai sertifikat lokal khusus untuk proses Node ini lewat `NODE_EXTRA_CA_CERTS` — **bukan** menonaktifkan pemeriksaan TLS.

Sertifikat `self-signed` mungkin memunculkan peringatan browser. Gunakan metode trust sertifikat localhost **sesuai aturan lab**, dan cabut kepercayaan setelah selesai. Jangan menjadikan sertifikat latihan sebagai layanan publik.

## Cara manual (terminal VS Code / Command Prompt)

```bat
npm install
npm run setup
npm run docs
npm run check
npm start
```

Pada **terminal kedua** untuk tes (server tetap berjalan):

```bat
set NODE_EXTRA_CA_CERTS=%CD%\certs\localhost.crt
npm run testapi
```

Tes opsional: `npm run testextra` (setelah `NODE_EXTRA_CA_CERTS` pada terminal tersebut). Jika paket sudah dipasang dan `package-lock.json` lengkap, komputer lain boleh memakai `npm ci` untuk instalasi reproduktif.

## Alamat dan endpoint

| Metode | Endpoint | Peran | Kegunaan |
|---|---|---|---|
| GET | `/` | Publik | Frontend web |
| GET | `/health` | Publik | Status server |
| POST | `/auth/login` | Publik | Mendapat Bearer token |
| POST | `/auth/logout` | Reader/Admin | Cabut sesi |
| GET | `/api/buku` | Reader/Admin | Daftar/cari buku `?q=Kotlin` |
| GET | `/api/buku/:id` | Reader/Admin | Detail buku |
| POST | `/api/buku` | Admin | Tambah buku |
| PUT | `/api/buku/:id` | Admin | Ubah buku |
| DELETE | `/api/buku/:id` | Admin | Hapus buku |
| POST | `/graphql` | Reader/Admin | Query buku/detail dan mutation (admin) |
| GET | `/openapi.json` | Publik | OpenAPI REST 3.1.0 |
| GET | `/graphql-schema` | Publik | GraphQL Schema SDL |

### Kontrak data

Buku: `{ "id": 1, "judul": "Dasar Pemrograman Kotlin", "tersedia": true }`. `id` positif dan dibuat server, judul 1–120 karakter setelah `trim`, `tersedia` harus boolean. Dua buku awal: *Dasar Pemrograman Kotlin* (tersedia) dan *Dasar Web Service* (tidak tersedia).

Contoh query GraphQL:

```graphql
query Katalog($q: String) {
  buku(q: $q) { id judul tersedia }
}
```

Contoh mutation GraphQL untuk admin:

```graphql
mutation Tambah($input: BukuInput!) {
  tambahBuku(input: $input) { id judul tersedia }
}
```

Variabel JSON: `{ "input": { "judul": "Integrasi Frontend", "tersedia": true } }`. Gunakan POST `/graphql` dan header `Authorization: Bearer <TOKEN>` ketika melakukan uji langsung. Jangan memperlihatkan token saat screenshot.

## Dokumentasi dan bukti

- OpenAPI REST: `docs/openapi.json` atau `https://localhost:3543/openapi.json`.
- Schema GraphQL: `https://localhost:3543/graphql-schema` dan `docs/schema.graphql`.
- Diagram: `docs/diagram-arsitektur.svg` (bisa dibuka di browser).
- Tes inti: `npm run testapi`; tes tambahan: `npm run testextra`.
- **Panduan 12 screenshot:** `PANDUAN_SCREENSHOT_12_GAMBAR.md`.
- Jawaban analisis ringkas: `JAWABAN_ANALISIS_DAN_REFLEKSI.md`.

## Batas implementasi dan keamanan

HTTPS lokal memakai sertifikat self-signed; secret `.env` dan private key `certs/localhost.key` **tidak dimasukkan ZIP** dan masuk `.gitignore`. Token disimpan sementara dalam memori tab dan tidak pernah disimpan ke `localStorage`. Server memverifikasi role untuk REST maupun GraphQL (bukan hanya menyembunyikan tombol). Proteksi demo mencakup validasi input, header keamanan, batas 10 KB JSON, batas kompleksitas GraphQL, dan rate limit login sederhana. Data dan token **hilang saat server di-restart**.

Untuk produksi, butuh database persisten, pengguna dengan penyimpanan hash yang dikelola baik, audit logging, pengamanan sesi dan rate limiting terdistribusi, sertifikat TLS tepercaya, observabilitas, dan deployment aman. **Jangan publikasi server praktikum ini ke internet.**

## Struktur

```text
praktikum07-integrasi-api/
├── app.cjs, server.cjs
├── src/              (errors, books, auth, graphql)
├── public/           (index.html, style.css, app.js)
├── scripts/          (setup-local, generate-openapi, check-syntax)
├── tests/            (test-api dan test-extra)
├── docs/             (openapi.json, schema.graphql, diagram-arsitektur.svg)
├── certs/            (sertifikat/key dibuat lokal, tidak ikut ZIP)
├── .env.example, .gitignore
├── package.json, package-lock.json (diisi saat npm install)
├── 00_BACA_DULU.txt dan berkas .bat
└── PANDUAN_SCREENSHOT_12_GAMBAR.md
```
