@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Praktikum 07 - SERVER HTTPS (JANGAN DITUTUP)
echo Jalankan browser pada https://localhost:3543
echo Terminal ini harus tetap hidup selama mengambil screenshot.
echo.
call npm start
if errorlevel 1 (
 echo.
 echo [ERROR] Periksa persiapan, sertifikat, atau port 3543.
)
pause
