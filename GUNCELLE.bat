@echo off
title Stuck On Me
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0guncelle.ps1" -Kaydet
echo.
echo Bundan sonra oyundaki "Guncelle" dugmesi yeter. Bu pencereyi kapatabilirsin.
pause >nul
