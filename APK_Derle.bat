@echo off
chcp 65001 >nul
title VHS Katalog - Android APK Derleyici
cd /d "%~dp0"
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"

echo 1/3 Web arayuzu derleniyor...
call npm run build
if errorlevel 1 goto err

echo 2/3 Capacitor Android senkronize ediliyor...
call npx cap sync android
if errorlevel 1 goto err

echo 3/3 Android APK paketleniyor...
cd android
call gradlew.bat assembleDebug --no-daemon
if errorlevel 1 goto err

copy /Y "app\build\outputs\apk\debug\app-debug.apk" "..\VHS_Katalog.apk" >nul
echo.
echo BASARILI! Yeni APK hazir: VHS_Katalog.apk
pause
exit /b 0

:err
echo.
echo Derleme sirasinda hata olustu.
pause
exit /b 1
