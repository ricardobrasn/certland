d2-a.json 17: nslookup -type=TXT _dmarc.DOMINIO   <<Veja o registro com `nslookup -type=TXT _dmarc.DOMINIO`.>>
d2-a.json 20: ss -tulpn   <<No Linux, liste as portas com `ss -tulpn`.>>
d2-a.json 20: sudo systemctl disable --now SERVICO   <<Desative o desnecessário com `sudo systemctl disable --now SERVICO`.>>
d2-b.json 8: Get-AuthenticodeSignature -FilePath CAMINHO_DO_ARQUIVO   <<No Windows, use `Get-AuthenticodeSignature -FilePath CAMINHO_DO_ARQUIVO` no PowerShell.>>
d2-b.json 23: Get-Service | Where-Object Status -eq 'Running'   <<Veja os serviços em execução com `Get-Service | Where-Object Status -eq 'Running'`.>>
d2-c.json 1: netstat -ano   <<Procure conexões de saída incomuns com `netstat -ano`.>>
d2-c.json 13: nslookup NOME_DO_SITE SERVIDOR_DNS   <<Compare respostas com `nslookup NOME_DO_SITE SERVIDOR_DNS` em dois servidores.>>
d2-c.json 13: ipconfig /flushdns   <<Limpe o cache local com `ipconfig /flushdns`.>>
d2-c.json 16: arp -a   <<Veja a tabela local com `arp -a`.>>
d2-c.json 18: dns.qry.name.len > 50   <<Filtre no Wireshark com `dns.qry.name.len > 50`.>>
d2-c.json 23: Get-LocalGroupMember -Group NOME_DO_GRUPO   <<No Windows, veja os membros com `Get-LocalGroupMember -Group NOME_DO_GRUPO`.>>
d2-d.json 1: openssl s_client -connect SERVIDOR:443 -tls1_2   <<Teste com `openssl s_client -connect SERVIDOR:443 -tls1_2`.>>
d2-d.json 2: Get-FileHash -Algorithm SHA256 -Path ARQUIVO   <<Calcule um resumo com `Get-FileHash -Algorithm SHA256 -Path ARQUIVO`.>>
d2-d.json 12: ps aux --sort=-%cpu   <<No Linux, ordene os processos com `ps aux --sort=-%cpu`.>>
d2-d.json 13: Test-NetConnection -ComputerName DESTINO -Port 443   <<Teste o bloqueio com `Test-NetConnection -ComputerName DESTINO -Port 443`.>>
d2-d.json 21: manage-bde -status   <<No Windows, veja o estado com `manage-bde -status` em um terminal de administrador.>>
d2-d.json 23: Get-NetFirewallProfile | Select-Object Name,Enabled,DefaultInboundAction   <<Verifique com `Get-NetFirewallProfile | Select-Object Name,Enabled,DefaultInboundAction`.>>
d2-d.json 24: winget list   <<Liste os pacotes com `winget list`.>>