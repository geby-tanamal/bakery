@echo off
title Toko Kue - server lokal
cd /d "%~dp0"
echo Folder yang dipakai: %cd%
echo Biarkan jendela ini terbuka. Tutup jendela ini untuk menghentikan toko.
start "" "http://localhost:8000/cek.html"
python -m http.server 8000 2>nul || py -m http.server 8000
pause
