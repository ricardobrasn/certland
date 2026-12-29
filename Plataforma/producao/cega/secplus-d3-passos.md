d3-a.json 3: terraform init   <<Execute `terraform init` e depois `terraform plan`.>>
d3-a.json 3: terraform plan   <<Execute `terraform init` e depois `terraform plan`.>>
d3-a.json 6: ip link   <<Verifique as interfaces ativas de uma máquina de laboratório com `ip link`.>>
d3-a.json 8: sudo mn --test pingall   <<Em laboratório, experimente o emulador Mininet com `sudo mn --test pingall`.>>
d3-a.json 9: uname -r   <<Execute `uname -r` em um host Linux.>>
d3-a.json 9: docker run --rm alpine uname -r   <<Execute `docker run --rm alpine uname -r`.>>
d3-a.json 20: sudo ss -tulpn   <<Liste as portas em escuta com `sudo ss -tulpn`.>>
d3-a.json 20: sudo systemctl disable --now SERVICO   <<Desative os desnecessários com `sudo systemctl disable --now SERVICO`.>>
d3-a.json 22: sudo tcpdump -i INTERFACE   <<Conecte uma máquina e capture com `sudo tcpdump -i INTERFACE`.>>
d3-a.json 24: ssh -J USUARIO@SALTO USUARIO@DESTINO   <<Acesse o destino com `ssh -J USUARIO@SALTO USUARIO@DESTINO`.>>
d3-a.json 25: sudo tail -f /var/log/squid/access.log   <<Acompanhe os acessos com `sudo tail -f /var/log/squid/access.log`.>>
d3-a.json 26: sudo nginx -s reload   <<Recarregue a configuração com `sudo nginx -s reload`.>>
d3-b.json 5: sudo swanctl --list-sas   <<Verifique o estado com `sudo swanctl --list-sas`.>>
d3-b.json 7: nc -vz HOST 443   <<Teste a porta com `nc -vz HOST 443`.>>
d3-b.json 7: nc -vzu HOST 500   <<Compare com `nc -vzu HOST 500`, lembrando que UDP nem sempre confirma a resposta.>>
d3-b.json 11: ping HOST   <<Meça a latência com `ping HOST` sem o dispositivo.>>
d3-b.json 13: sudo iptables -L -n --line-numbers   <<Liste as regras com `sudo iptables -L -n --line-numbers`.>>
d3-b.json 13: nc -vz HOST 23   <<Reordene em laboratório e teste com `nc -vz HOST 23`.>>
d3-b.json 17: ss -tln | grep ':23 '   <<Verifique se o Telnet está ativo com `ss -tln | grep ':23 '`.>>
d3-b.json 17: sudo systemctl enable --now ssh   <<Ative o SSH com `sudo systemctl enable --now ssh` em sistemas Debian ou Ubuntu.>>
d3-b.json 17: ssh USUARIO@HOST   <<Desative o Telnet e teste com `ssh USUARIO@HOST`.>>
d3-b.json 21: echo TEXTO | base64   <<Codifique um texto com `echo TEXTO | base64`.>>
d3-b.json 21: echo CODIGO | base64 -d   <<Decodifique com `echo CODIGO | base64 -d`.>>
d3-b.json 23: openssl s_client -connect HOST:443 -brief   <<Verifique a versão do TLS com `openssl s_client -connect HOST:443 -brief`.>>
d3-b.json 23: curl -I http://HOST   <<Confirme que o acesso por HTTP é redirecionado para HTTPS com `curl -I http://HOST`.>>
d3-c.json 1: Get-FileHash ARQUIVO -Algorithm SHA256   <<No PowerShell, execute `Get-FileHash ARQUIVO -Algorithm SHA256`.>>
d3-c.json 1: sha256sum ARQUIVO   <<No Linux, use `sha256sum ARQUIVO`.>>
d3-c.json 3: icacls PASTA   <<No Windows, veja as permissões com `icacls PASTA`.>>
d3-c.json 21: VBoxManage snapshot NOME_DA_VM take antes-da-atualizacao   <<No VirtualBox, crie com `VBoxManage snapshot NOME_DA_VM take antes-da-atualizacao`.>>
d3-c.json 21: VBoxManage snapshot NOME_DA_VM restore antes-da-atualizacao   <<Volte com `VBoxManage snapshot NOME_DA_VM restore antes-da-atualizacao`.>>
d3-c.json 22: SELECT pg_current_wal_lsn();   <<No PostgreSQL, veja a posição atual com `SELECT pg_current_wal_lsn();`.>>