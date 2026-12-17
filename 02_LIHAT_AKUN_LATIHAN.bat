@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Praktikum 07 - Password Lokal
if not exist ".env" (
 echo [GAGAL] .env belum ada. Jalankan 01_PERSIAPAN_SEKALI.bat.
 pause
 exit /b 1
)
echo =====================================================
echo  AKUN LOKAL - JANGAN DIFOTO / DIKIRIM
 echo =====================================================
node -e "const fs=require('fs');const e=fs.readFileSync('.env','utf8');for(const k of ['ADMIN_PASSWORD','READER_PASSWORD']){const r=new RegExp('^'+k+'=(.*)$','m').exec(e);console.log((k==='ADMIN_PASSWORD'?'admin':'pembaca')+' = '+(r?r[1]:'TIDAK ADA'))}"
echo.
echo Jangan sertakan password dan file .env dalam screenshot atau ZIP.
pause
