d1-a.json 3: sha256sum ARQUIVO   <<Compare o hash do arquivo restaurado com o original usando `sha256sum ARQUIVO`.>>
d1-a.json 4: sudo journalctl -u ssh   <<No Linux, consulte tentativas de login com `sudo journalctl -u ssh`.>>
d1-a.json 7: sha256sum ARQUIVO   <<Crie um arquivo e gere o hash com `sha256sum ARQUIVO`.>>
d1-a.json 8: openssl genpkey -algorithm RSA -out priv.pem   <<Gere uma chave com `openssl genpkey -algorithm RSA -out priv.pem`.>>
d1-a.json 8: openssl pkey -in priv.pem -pubout -out pub.pem   <<Extraia a chave pública com `openssl pkey -in priv.pem -pubout -out pub.pem`.>>
d1-a.json 8: openssl dgst -sha256 -sign priv.pem -out doc.sig DOCUMENTO   <<Assine com `openssl dgst -sha256 -sign priv.pem -out doc.sig DOCUMENTO`.>>
d1-a.json 8: openssl dgst -sha256 -verify pub.pem -signature doc.sig DOCUMENTO   <<Verifique com `openssl dgst -sha256 -verify pub.pem -signature doc.sig DOCUMENTO`.>>
d1-a.json 10: chmod 600 ARQUIVO   <<No Linux, crie um arquivo e restrinja o acesso com `chmod 600 ARQUIVO`.>>
d1-a.json 10: cat ARQUIVO   <<Entre com outro usuário e tente lê-lo com `cat ARQUIVO`.>>
d1-b.json 3: ss -tnp   <<No Linux, veja as conexões ativas com `ss -tnp`.>>
d1-b.json 4: nmap -sn REDE/PREFIXO   <<Compare o diagrama com o resultado de uma varredura autorizada, como `nmap -sn REDE/PREFIX>>
d1-b.json 5: git init   <<Crie um repositório com `git init`.>>
d1-b.json 5: git add ARQUIVO   <<Registre o arquivo com `git add ARQUIVO` e `git commit -m MENSAGEM`.>>
d1-b.json 5: git commit -m MENSAGEM   <<Registre o arquivo com `git add ARQUIVO` e `git commit -m MENSAGEM`.>>
d1-b.json 5: git log -p ARQUIVO   <<Veja o histórico com `git log -p ARQUIVO`.>>
d1-b.json 6: Get-FileHash ARQUIVO   <<No PowerShell, gere o hash com `Get-FileHash ARQUIVO`.>>
d1-b.json 9: gpg --full-generate-key   <<Gere um par de chaves com `gpg --full-generate-key`.>>
d1-b.json 9: gpg --encrypt --recipient DESTINATARIO ARQUIVO   <<Cifre com `gpg --encrypt --recipient DESTINATARIO ARQUIVO`.>>
d1-b.json 9: gpg --decrypt ARQUIVO.gpg   <<Decifre com `gpg --decrypt ARQUIVO.gpg`.>>
d1-b.json 10: openssl speed -evp aes-256-cbc   <<Meça o desempenho com `openssl speed -evp aes-256-cbc`.>>
d1-b.json 10: openssl speed rsa2048   <<Compare com `openssl speed rsa2048`.>>
d1-b.json 11: openssl s_client -connect HOST:443   <<Conecte-se a um site com `openssl s_client -connect HOST:443`.>>
d1-b.json 12: manage-bde -status   <<No Windows, verifique o estado com `manage-bde -status` em um prompt de administrador.>>
d1-b.json 12: lsblk -f   <<No Linux, procure volumes do tipo crypt com `lsblk -f`.>>
d1-b.json 17: steghide embed -cf IMAGEM.jpg -ef TEXTO.txt   <<Oculte um texto com `steghide embed -cf IMAGEM.jpg -ef TEXTO.txt`.>>
d1-b.json 17: steghide extract -sf IMAGEM.jpg   <<Recupere-o com `steghide extract -sf IMAGEM.jpg`.>>
d1-b.json 18: openssl passwd -6 SENHA_DE_TESTE   <<Gere dois hashes da mesma senha com `openssl passwd -6 SENHA_DE_TESTE`.>>
d1-b.json 18: openssl passwd -6 -salt SALT SENHA_DE_TESTE   <<Repita fixando o salt com `openssl passwd -6 -salt SALT SENHA_DE_TESTE` e veja que o resul>>
d1-b.json 19: openssl enc -aes-256-cbc -pbkdf2 -iter 100000 -in ARQUIVO -out ARQUIVO.enc   <<Gere uma derivação com `openssl enc -aes-256-cbc -pbkdf2 -iter 100000 -in ARQUIVO -out ARQ>>
d1-b.json 19: -iter 5000000   <<Repita com `-iter 5000000`.>>
d1-b.json 20: openssl s_client -connect HOST:443   <<Instale o novo certificado e confira com `openssl s_client -connect HOST:443`.>>
d1-b.json 21: openssl x509 -in CERT.pem -noout -ocsp_uri   <<Obtenha o endereço OCSP com `openssl x509 -in CERT.pem -noout -ocsp_uri`.>>
d1-b.json 21: openssl ocsp -issuer EMISSOR.pem -cert CERT.pem -url URL_OCSP   <<Consulte com `openssl ocsp -issuer EMISSOR.pem -cert CERT.pem -url URL_OCSP`.>>
d1-b.json 23: openssl req -new -newkey rsa:2048 -nodes -keyout servidor.key -out servidor.csr   <<Gere chave e pedido com `openssl req -new -newkey rsa:2048 -nodes -keyout servidor.key -ou>>
d1-b.json 23: openssl req -in servidor.csr -noout -text   <<Confira o conteúdo com `openssl req -in servidor.csr -noout -text`.>>
d1-b.json 24: openssl req -x509 -newkey rsa:2048 -nodes -keyout teste.key -out teste.crt -days 30   <<Gere um certificado com `openssl req -x509 -newkey rsa:2048 -nodes -keyout teste.key -out >>
d1-b.json 24: openssl x509 -in teste.crt -noout -issuer -subject   <<Compare emissor e titular com `openssl x509 -in teste.crt -noout -issuer -subject`.>>