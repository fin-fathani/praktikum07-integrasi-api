@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Praktikum 07 - Tes REST, GraphQL, Keamanan
if not exist "certs\localhost.crt" (
 echo [GAGAL] Sertifikat tidak ada. Jalankan persiapan.
 pause
 exit /b 1
)
set "NODE_EXTRA_CA_CERTS=%CD%\certs\localhost.crt"
echo =====================================================
echo  PENGUJIAN OTOMATIS - REST, GRAPHQL, KEAMANAN
 echo =====================================================
call npm run testapi
if errorlevel 1 (
 echo.
 echo [ERROR] Ada tes gagal. Pastikan server masih berjalan.
) else (
 echo.
 echo [OK] Pengujian utama selesai.
)
echo.
echo Ambil screenshot hasil yang menunjukkan HASIL: ... PASS.
pause
