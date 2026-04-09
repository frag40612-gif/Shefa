@echo off
chcp 65001 >nul
title Shefa - Frontend
cd /d "%~dp0frontend"
if not exist "package.json" (
  echo [خطأ] لم يُعثر على frontend\package.json
  echo تأكد أن هذا الملف داخل مجلد "Shefa_Project - demo"
  pause
  exit /b 1
)
echo تشغيل المشروع على http://localhost:5173
echo.
call npm run dev
pause
