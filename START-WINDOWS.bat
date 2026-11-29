@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel% equ 0 (
  start "Mermaid Studio" cmd /c "py -m http.server 4173 --directory dist"
  start "" http://localhost:4173
) else (
  echo Install Python from python.org.
  echo Then run this file again.
  pause
)
