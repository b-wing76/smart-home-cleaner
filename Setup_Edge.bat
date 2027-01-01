@echo off
cd /d "%~dp0"
echo Smart Home Cleaner - Installation in Edge
echo.
echo 1. Entwicklermodus aktivieren.
echo 2. Entpackt laden anklicken.
echo 3. Diesen Ordner waehlen:
echo    %~dp0extension
echo.
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "edge://extensions/"
) else if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "edge://extensions/"
) else (
  start "" msedge.exe "edge://extensions/"
)
explorer "%~dp0extension"
pause
