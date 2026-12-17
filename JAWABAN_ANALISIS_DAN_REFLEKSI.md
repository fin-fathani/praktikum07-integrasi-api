# Jawaban Analisis dan Refleksi — Praktikum 07

**Mata kuliah:** Web Service Engineering — **Mahasiswa:** Muhammad Alfin Fathani (240104040150)

## 19. Mengapa REST dan GraphQL menggunakan fungsi `books.cjs` yang sama?

Karena keduanya harus memproses data dengan aturan bisnis yang sama. Fungsi `list`, `detail`, `create`, `update`, dan `remove` menjadi satu sumber kebenaran. Jika satu buku ditambahkan lewat REST, GraphQL langsung dapat membacanya tanpa perlu menyalin data atau menulis logika penyimpanan kedua kali. Cara ini mencegah perbedaan hasil dan mempermudah pemeliharaan kode.

## 20. Apa perbedaan URL, body, dan respons REST GET dibanding GraphQL query?

REST menggunakan GET `/api/buku?q=Kotlin`; parameter pencarian ada dalam URL dan body tidak diperlukan. Respons disusun dengan pembungkus `success` dan `data`. GraphQL menggunakan POST `/graphql` dengan body JSON yang berisi dokumen `query` dan objek `variables`. Responsnya memiliki `data.buku` dan dapat menyertakan `errors`. Dalam GraphQL, client dapat memilih field seperti `id`, `judul`, atau `tersedia`.

## 21. Apakah GraphQL otomatis lebih cepat atau aman daripada REST?

Tidak. GraphQL membantu memilih field sesuai kebutuhan, tetapi permintaan bisa rumit dan membebani server. REST juga bisa efisien jika endpoint dan caching dirancang tepat. Keamanan keduanya tetap bergantung pada HTTPS, validasi input, autentikasi, dan otorisasi di backend. Dalam proyek ini, keduanya memakai Bearer token dan service yang sama, sehingga keamanan tidak muncul otomatis hanya karena memilih GraphQL.

## 22. Mengapa menyembunyikan form admin di frontend belum cukup?

Frontend berjalan di perangkat pengguna dan dapat dimodifikasi melalui Developer Tools atau dilewati dengan HTTP client lain. Pengguna reader masih dapat mengirim request langsung ke `/api/buku` atau `/graphql`. Karena itu, server harus memeriksa role setiap kali menerima operasi tulis. Dalam praktik ini, REST menggunakan `adminOnly`, sedangkan resolver mutation menggunakan pemeriksaan `onlyAdmin`.

## 23. Mengapa API key dalam JavaScript frontend tidak bisa menjadi rahasia?

Kode JavaScript frontend dikirim ke browser sehingga dapat dibaca oleh siapa pun yang membuka aplikasi. Walaupun variabel disamarkan atau disembunyikan pada tampilan, key tetap bisa ditemukan dari source code atau request jaringan. Kunci rahasia semestinya disimpan dan digunakan di sisi server. Proyek ini mengandalkan login dan Bearer token yang diberikan untuk sesi tertentu, bukan menanamkan API key tetap di `app.js`.

## 24. Apa perbedaan HTTP 401 dan GraphQL error FORBIDDEN?

HTTP **401 Unauthorized** menyatakan permintaan belum memiliki kredensial yang sah, misalnya Bearer token tidak ada atau sudah kedaluwarsa. Sementara itu, GraphQL `FORBIDDEN` pada contoh ini berarti identitas pengguna sudah dikenali, tetapi tidak berhak menjalankan mutation, misalnya role reader mencoba menambah buku. Server mengembalikan HTTP 200 untuk kesalahan pelaksanaan resolver disertai `errors[].extensions.code = FORBIDDEN`, sesuai keputusan implementasi dalam modul.

## 25. Mengapa `textContent` lebih aman untuk menampilkan judul buku?

`textContent` menempatkan judul sebagai teks biasa, bukan perintah HTML. Misalnya, jika judul berisi tanda tag HTML atau JavaScript berbahaya, browser tidak mengeksekusinya sebagai elemen atau script. Penggunaan `innerHTML` tanpa sanitasi dapat membuka peluang XSS. Karena judul berasal dari data API yang dapat berubah, frontend menggunakan `textContent` saat membuat elemen daftar buku.

## 26. Apa akibat menyimpan array dan sesi dalam memori ketika server restart?

Ketika server dimatikan atau di-restart, array buku kembali ke dua data awal dan semua token sesi yang pernah dibuat tidak berlaku. Perubahan katalog tidak bertahan karena tidak ditulis ke database atau file. Penyimpanan ini memudahkan latihan, tetapi kurang sesuai untuk aplikasi yang membutuhkan data permanen atau banyak server. Dalam pengembangan produksi, data perlu disimpan di database dan sesi ditangani secara lebih andal.

## 27. Apa manfaat frontend dan backend berada pada origin yang sama?

Origin yang sama berarti skema, host, dan port sesuai, yaitu `https://localhost:3543`. Browser dapat meminta API menggunakan path relatif tanpa mengatur CORS lintas origin, sehingga integrasi lebih sederhana. Cookie atau kebijakan keamanan browser juga lebih mudah diatur dalam satu asal layanan. Namun, same-origin tidak menggantikan autentikasi atau pemeriksaan hak akses di server.

## 28. Bagaimana mengembangkan proyek menjadi backend dengan database dan autentikasi produksi?

Pengembangan dapat dimulai dengan mengganti array `books.cjs` menjadi repository yang menggunakan PostgreSQL atau database lain, menambahkan migration serta transaksi, dan menguji pemulihan data. Akun tidak lagi berasal dari `.env` tetapi dikelola dalam database dengan hash password dan kebijakan perubahan kredensial yang baik. Tambahkan TLS tepercaya, pembatasan login terdistribusi, audit log, pemantauan, pengelolaan sesi atau token yang aman, pemeriksaan keamanan, dan mekanisme backup agar siap digunakan banyak pengguna.

## Kesimpulan praktikum

Praktikum ini memperlihatkan bahwa REST dan GraphQL dapat menjadi dua pintu menuju layanan bisnis dan data yang sama. Fitur yang berhasil ditampilkan di antarmuka harus dibuktikan oleh respons server dan pengujian otorisasi. Autentikasi, validasi, serta dokumentasi diperlukan agar sistem dapat dipahami dan diuji, sementara pendekatan memori sementara dan sertifikat self-signed hanya memadai untuk pembelajaran lokal.
