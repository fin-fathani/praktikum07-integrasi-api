@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Praktikum 07 - Persiapan
 echo ======================================================
 echo  PRAKTIKUM 07 - PERSIAPAN SATU KALI
 echo ======================================================
where node >nul 2>&1
if errorlevel 1 (
  echo [GAGAL] Node.js belum terpasang. Instal Node.js 24 LTS.
  echo https://nodejs.org/en/download
  goto :fail
)
where npm >nul 2>&1
if errorlevel 1 (
  echo [GAGAL] npm tidak ditemukan. Instal Node.js 24 LTS.
  goto :fail
)
echo [1/4] Memeriksa versi...
node --version
npm --version
echo [2/4] Memasang Express 5 dan GraphQL 16. Memerlukan internet...
call npm install
if errorlevel 1 goto :fail
echo [3/4] Membuat password acak serta sertifikat localhost...
call npm run setup
if errorlevel 1 goto :fail
echo [4/4] Membuat dokumentasi dan mengecek sintaks...
call npm run docs
if errorlevel 1 goto :fail
call npm run check
if errorlevel 1 goto :fail
echo.
echo [BERHASIL] Persiapan selesai. Jalankan 02_LIHAT_AKUN_LATIHAN.bat
echo            lalu 03_JALANKAN_SERVER.bat.
pause
exit /b 0
:fail
echo.
echo [GAGAL] Baca pesan error di atas. Jangan tutup sebelum dicatat.
pause
exit /b 1
