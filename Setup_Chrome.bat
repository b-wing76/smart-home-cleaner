@echo off
cd /d "%~dp0"
echo Smart Home Cleaner - Installation in Chrome
echo.
echo 1. Entwicklermodus aktivieren.
echo 2. Entpackte Erweiterung laden anklicken.
echo 3. Diesen Ordner waehlen:
echo    %~dp0extension
echo.
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "chrome://extensions/"
) else if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "chrome://extensions/"
) else if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" (
  start "" "%LocalAppData%\Google\Chrome\Application\chrome.exe" "chrome://extensions/"
) else (
  echo Chrome konnte nicht gefunden werden. chrome://extensions/ manuell aufrufen.
)
explorer "%~dp0extension"
pause
