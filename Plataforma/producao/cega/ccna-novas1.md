## 1 (marque 1)
Em R2, `show ip ospf neighbor` mostra R1 parado no estado `INIT`. Em R1, R2 nem aparece na lista de vizinhos. O OSPF não usa autenticação, e área, máscara e temporizadores são iguais. O que esse quadro indica?
A) R2 não está recebendo os hellos enviados por R1
B) As duas interfaces estão com valores de MTU diferentes
C) R1 perdeu a eleição e ficou como DROTHER no segmento
D) R1 não está recebendo os hellos enviados por R2

## 2 (marque 1)
No enlace `10.0.12.0/30`, R1 usa o .1 e R2 usa o .2. Em R1, o técnico digita `ip route 10.2.0.0 255.255.0.0 10.0.12.1` para alcançar a rede atrás de R2, e o IOS responde `%Invalid next hop address (it's this router)`. Qual é a correção?
A) Acrescentar a distância 5 ao fim do comando
B) Usar `10.0.12.2` como próximo salto
C) Usar a curinga `0.0.255.255` no comando
D) Usar `10.2.0.1` como próximo salto da rota

## 3 (marque 1)
Dois switches multicamada serão ligados por um enlace roteado simples, sem VLAN nem SVI. Na porta física Gi1/0/1, que está no modo padrão de camada 2, o IOS recusa o comando `ip address`. O que deve ser digitado antes na interface?
A) `switchport mode trunk`
B) `encapsulation dot1Q 1`
C) `no switchport`
D) `ip routing`

## 4 (marque 1)
Um switch marca a voz apenas com CoS 5 na tag 802.1Q. Depois que os pacotes passam por enlaces roteados sem tag, os roteadores seguintes já não reconhecem a voz. Que mudança mantém a classificação de ponta a ponta?
A) Aumentar o valor de CoS de 5 para 7
B) Marcar também o DSCP no cabeçalho IP
C) Trocar a VLAN nativa dos trunks do switch
D) Aplicar policing na entrada dos roteadores

## 5 (marque 1)
Uma auditoria exige que os roteadores aceitem apenas a versão 2 do SSH. Em um deles, `show ip ssh` exibe `SSH Enabled - version 1.99`. O que fazer?
A) Aplicar `transport input ssh`
B) Aplicar `ip ssh version 2`
C) Nada, pois 1.99 já é a versão 2
D) Atualizar o IOS para obter o SSH 2.0

## 6 (marque 2)
A console de um roteador não pede senha. Não há usuários locais nem AAA, e a equipe quer exigir ali apenas uma senha, sem nome de usuário. Quais comandos são necessários em `line console 0`? Escolha duas.
A) `password SENHA`
B) `login`
C) `login local`
D) `transport input ssh`
E) `exec-timeout 5 0`

## 7 (marque 1)
Uma única WLAN com chave compartilhada deve atender coletores antigos, que só aceitam WPA2, e notebooks novos, que devem usar SAE. O que escolher em Security > Layer 2 no Catalyst 9800?
A) WPA2, só com PSK, e PMF desativado
B) WPA3, só com SAE, e PMF obrigatório
C) WPA2 + WPA3, com 802.1X, e PMF obrigatório
D) WPA2 + WPA3, com PSK e SAE, e PMF opcional