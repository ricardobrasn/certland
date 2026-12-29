@echo off
rem Gera hospedagem\certland-imagem.tar para enviar ao Portainer. Nao inclui a pasta privado.
cd /d "%~dp0.."
ferramentas\node.exe servidor\conferir-questoes.mjs || goto erro
%SystemRoot%\System32\tar.exe --format ustar -cf hospedagem\certland-imagem.tar -C hospedagem Dockerfile -C .. servidor publico conteudo || goto erro
echo.
echo Pronto: hospedagem\certland-imagem.tar
if not "%1"=="direto" pause
exit /b 0
:erro
echo Nao foi possivel gerar a imagem.
if not "%1"=="direto" pause
exit /b 1
