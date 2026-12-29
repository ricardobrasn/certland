d4-a.json 1: gpupdate /force   <<Na estação, execute `gpupdate /force` e depois `gpresult /r` para confirmar a aplicação.>>
d4-a.json 1: gpresult /r   <<Na estação, execute `gpupdate /force` e depois `gpresult /r` para confirmar a aplicação.>>
d4-a.json 8: systemctl list-units --type=service --state=running   <<Em um Linux de teste, execute `systemctl list-units --type=service --state=running`.>>
d4-a.json 8: ss -tulpn   <<Verifique as portas abertas com `ss -tulpn`.>>
d4-a.json 8: sudo systemctl disable --now NOME_DO_SERVICO   <<Desative um serviço dispensável com `sudo systemctl disable --now NOME_DO_SERVICO`.>>
d4-a.json 20: Get-AuthenticodeSignature -FilePath CAMINHO_DO_ARQUIVO   <<No PowerShell, execute `Get-AuthenticodeSignature -FilePath CAMINHO_DO_ARQUIVO`.>>
d4-b.json 1: dpkg -l   <<Em um Debian ou Ubuntu de teste, liste os pacotes com `dpkg -l`.>>
d4-b.json 1: winget list   <<No Windows, execute `winget list`.>>
d4-b.json 2: nmap -sn 192.168.0.0/24   <<Em uma rede sua ou com autorização, execute `nmap -sn 192.168.0.0/24`, ajustando a faixa.>>
d4-b.json 9: npm audit   <<Em um projeto Node.js de teste, execute `npm audit`.>>
d4-b.json 11: whois SEU_DOMINIO   <<Consulte dados públicos de um domínio seu com `whois SEU_DOMINIO`.>>
d4-c.json 4: oscap info CAMINHO_DO_CONTEUDO_SCAP   <<Execute `oscap info CAMINHO_DO_CONTEUDO_SCAP` para ver os perfis disponíveis.>>
d4-c.json 10: w32tm /query /status   <<No Windows, execute `w32tm /query /status`.>>
d4-c.json 12: sudo ufw default deny incoming   <<Em um Ubuntu de teste com acesso ao console, execute `sudo ufw default deny incoming`.>>
d4-c.json 12: sudo ufw allow 443/tcp   <<Execute `sudo ufw allow 443/tcp` e `sudo ufw enable`.>>
d4-c.json 12: sudo ufw enable   <<Execute `sudo ufw allow 443/tcp` e `sudo ufw enable`.>>
d4-c.json 12: sudo ufw status verbose   <<Confirme com `sudo ufw status verbose`.>>
d4-c.json 19: whois SEU_DOMINIO   <<Consulte a data de registro com `whois SEU_DOMINIO`.>>
d4-c.json 20: ls -Z   <<Veja o contexto dos arquivos com `ls -Z`.>>
d4-c.json 21: sftp USUARIO@SERVIDOR   <<Repita com SFTP usando `sftp USUARIO@SERVIDOR`.>>
d4-c.json 23: nslookup -type=TXT DOMINIO   <<Execute `nslookup -type=TXT DOMINIO`.>>
d4-c.json 24: nslookup -type=TXT _dmarc.DOMINIO   <<Execute `nslookup -type=TXT _dmarc.DOMINIO`.>>
d4-d.json 0: nslookup -type=TXT SELETOR._domainkey.DOMINIO   <<Consulte a chave com `nslookup -type=TXT SELETOR._domainkey.DOMINIO`.>>
d4-d.json 1: sha256sum ARQUIVO > referencia.txt   <<No Linux, gere a referência com `sha256sum ARQUIVO > referencia.txt`.>>
d4-d.json 1: sha256sum -c referencia.txt   <<Execute `sha256sum -c referencia.txt` e observe a falha.>>
d4-d.json 7: nslookup -type=MX DOMINIO   <<Consulte o registro MX de um domínio com `nslookup -type=MX DOMINIO`.>>
d4-d.json 8: Disable-ADAccount -Identity USUARIO   <<Em um domínio de teste, execute `Disable-ADAccount -Identity USUARIO`.>>
d4-d.json 8: Get-ADUser -Identity USUARIO -Properties Enabled   <<Confirme com `Get-ADUser -Identity USUARIO -Properties Enabled`.>>
d4-d.json 9: Get-ADPrincipalGroupMembership -Identity USUARIO   <<Liste os grupos de uma conta de teste com `Get-ADPrincipalGroupMembership -Identity USUARI>>
d4-d.json 24: net help user   <<Em um Windows de teste, execute `net help user` e leia a opção `/times`.>>
d4-e.json 17: sha256sum ARQUIVO_DA_IMAGEM   <<Calcule o hash com `sha256sum ARQUIVO_DA_IMAGEM`.>>
d4-e.json 21: sudo tcpdump -i INTERFACE -w captura.pcap port 80   <<Capture tráfego seu com `sudo tcpdump -i INTERFACE -w captura.pcap port 80`.>>
d4-e.json 22: exiftool ARQUIVO   <<Em um sistema com ExifTool, execute `exiftool ARQUIVO`.>>
d4-e.json 23: sudo tail /var/log/nginx/access.log   <<No Nginx em Linux, veja `sudo tail /var/log/nginx/access.log`.>>