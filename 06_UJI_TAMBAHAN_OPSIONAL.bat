@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Praktikum 07 - Pengujian Tambahan
set "NODE_EXTRA_CA_CERTS=%CD%\certs\localhost.crt"
call npm run testextra
pause
