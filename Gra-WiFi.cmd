@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Zainstaluj Node.js 22 lub nowszy z nodejs.org i uruchom plik ponownie. & pause & exit /b 1)
echo Otworz ponizszy adres na obu urzadzeniach w tej samej sieci Wi-Fi.
echo Zamknij okno po grze.
node lan.cjs
pause
