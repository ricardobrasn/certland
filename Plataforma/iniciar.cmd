@echo off
rem Liga a Certland e abre o endereco publico. Feche as duas janelas para tirar do ar.
cd /d "%~dp0"
start "Certland - servidor" ferramentas\node.exe servidor\servidor.mjs
timeout /t 3 >nul
start "Certland - endereco publico" cmd /k ferramentas\cloudflared.exe tunnel --no-autoupdate --url http://localhost:8770 --http-host-header localhost:8770
