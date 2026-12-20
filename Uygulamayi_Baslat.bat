@echo off
chcp 65001 >nul
title VHS Katalog Mobil Uygulaması
cd /d "%~dp0"
echo ============================================================
echo   VHS (Part of Yale) Mobil Ürün Kataloğu Başlatılıyor...
echo ============================================================
echo.
echo   Bilgisayarda açmak için: http://localhost:5173
echo   Telefondan açmak için:   Aşağıda görünen "Network" adresini
echo                            telefonunuzun tarayıcısına yazın
echo                            ve "Ana Ekrana Ekle" ile kurun!
echo.
start "" "http://localhost:5173"
npm run dev
pause
