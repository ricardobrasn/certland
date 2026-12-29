## 1 (marque 1)
Em um switch Catalyst em modo VTP transparente existem apenas as VLANs padrão. O técnico entra na interface Gi1/0/7 e digita `switchport mode access` e `switchport access vlan 30`. O que acontece?
A) O IOS recusa o comando e mantém a porta na VLAN 1
B) A porta é desativada em err-disabled até a VLAN ser criada
C) A porta vira trunk e passa a marcar os quadros com a VLAN 30
D) O IOS cria a VLAN 30 e atribui a porta a ela

## 2 (marque 1)
Um administrador executou `no vlan 25` em um switch sem mover antes as portas de acesso dessa VLAN. Os usuários dessas portas ficaram sem rede, e as portas sumiram de `show vlan brief`. Qual é a explicação?
A) As portas foram convertidas em trunk pelo DTP
B) As portas voltaram para a VLAN 1, que não tem servidor DHCP
C) As portas continuam associadas à VLAN 25 e ficam inativas
D) As portas entraram em err-disabled por violação de segurança

## 3 (marque 1)
Um telefone IP Cisco será ligado à porta Gi1/0/12, e o computador do usuário será ligado ao telefone. O computador deve ficar na VLAN 10, e a voz, na VLAN 110. Qual configuração da porta atende ao requisito?
A) `switchport trunk native vlan 110` e `switchport voice vlan 10`
B) `switchport access vlan 10` e `switchport voice vlan 110`
C) `switchport access vlan 10` e `switchport access vlan 110`
D) `switchport access vlan 110` e `switchport voice vlan 10`

## 4 (marque 1)
Uma porta tem `switchport access vlan 20` e `switchport voice vlan 120`. Nela há um telefone IP Cisco com um computador ligado atrás. Como os quadros chegam ao switch na configuração padrão?
A) Voz marcada com a VLAN 120 e dados sem marcação
B) Voz e dados sem marcação, separados pelo endereço MAC
C) Voz sem marcação e dados marcados com a VLAN 20
D) Voz e dados marcados, cada um com a sua VLAN

## 5 (marque 1)
Uma auditoria pede a remoção da VLAN 1 de todos os switches Catalyst da empresa. Qual resposta técnica é correta?
A) Ela só pode ser excluída em switches no modo VTP transparente
B) Ela pode ser excluída com `no vlan 1`, desde que não haja portas atribuídas
C) Ela é removida automaticamente quando a VLAN nativa dos trunks é alterada
D) Ela não pode ser excluída, mas as portas podem ser movidas para outras VLANs

## 6 (marque 1)
Em um switch de 24 portas, `show vlan brief` lista 23 portas distribuídas entre as VLANs. A porta Gi1/0/24 está ativa e transmite tráfego, mas não aparece em nenhuma linha. Qual é a causa mais provável?
A) A porta está operando como trunk
B) A porta está em blocking no spanning tree
C) A porta está na VLAN nativa e, por isso, é omitida
D) A porta está com o CDP desativado

## 7 (marque 1)
Um roteador fará o roteamento entre as VLANs 10 e 20 por um único enlace trunk com o switch. Qual configuração da subinterface G0/0.20 está correta para a rede `192.168.20.0/24`?
A) `ip address 192.168.20.1 255.255.255.0`, pois o número .20 já define a VLAN
B) `switchport trunk allowed vlan 20` e `ip address 192.168.20.1 255.255.255.0`
C) `encapsulation dot1Q 20` e `ip address 192.168.20.1 255.255.255.0`
D) `switchport access vlan 20` e `ip address 192.168.20.1 255.255.255.0`

## 8 (marque 1)
Em um switch de camada 3, `interface vlan 40` tem IP e `no shutdown`. O comando `show ip interface brief` mostra Vlan40 com status up e protocolo down. A VLAN 40 existe e está ativa. O que falta?
A) O comando `switchport access vlan 40` dentro da SVI
B) Uma rota estática que aponte para a rede da VLAN 40
C) Ao menos uma porta ativa que transporte a VLAN 40
D) Um endereço de `ip default-gateway` na mesma sub-rede

## 9 (marque 1)
Um switch multicamada tem SVIs up/up para as VLANs 10 e 20. Cada computador usa a SVI da sua VLAN como gateway e consegue fazer ping nela, mas as VLANs não se comunicam. Não há ACLs. Qual comando resolve?
A) `ip default-gateway 10.0.10.1`
B) `ip routing`
C) `switchport mode trunk`
D) `no switchport`

## 10 (marque 2)
Uma empresa padronizou o uso apenas de VLANs da faixa normal. Quais IDs podem ser criados pelo administrador para usuários Ethernet dentro dessa regra? Escolha duas.
A) VLAN 2
B) VLAN 1003
C) VLAN 4095
D) VLAN 1001
E) VLAN 1006

## 11 (marque 1)
Dois computadores estão no mesmo switch de camada 2, com IPs `172.16.5.10/24` e `172.16.5.20/24`. O primeiro está na VLAN 5 e o segundo, na VLAN 6. O ping entre eles falha. Por quê?
A) O switch exige um trunk entre duas portas do mesmo equipamento
B) As requisições ARP ficam restritas à VLAN de origem
C) Os endereços estão em sub-redes diferentes e exigem um gateway
D) O switch descarta os quadros porque as duas VLANs têm o mesmo MAC

## 12 (marque 1)
SW1, SW2 e SW3 estão ligados em série por trunks que permitem todas as VLANs, com VTP transparente. A VLAN 60 existe em SW1 e SW3, onde estão os usuários, mas eles não se comunicam. Qual é a correção?
A) Criar uma SVI da VLAN 60 em SW2
B) Criar a VLAN 60 também em SW2
C) Definir a VLAN 60 como nativa nos trunks de SW2
D) Atribuir uma porta de acesso à VLAN 60 em SW2

## 13 (marque 1)
Um técnico precisa confirmar, em uma única saída, a VLAN de acesso, a VLAN de voz e o modo operacional da porta Gi1/0/5. Qual comando ele deve usar?
A) `show ip interface Gi1/0/5`
B) `show interfaces Gi1/0/5 switchport`
C) `show interfaces Gi1/0/5 status`
D) `show interfaces Gi1/0/5 trunk`

## 14 (marque 1)
Um router-on-a-stick foi configurado com as subinterfaces G0/1.10 e G0/1.20, com encapsulamento e IP corretos. As duas aparecem como administratively down. O trunk do switch está certo. O que fazer?
A) Usar `switchport mode trunk` na interface G0/1
B) Usar `no shutdown` na interface física G0/1
C) Atribuir um endereço IP à interface física G0/1
D) Usar `ip routing` na configuração global

## 15 (marque 2)
Entre dois switches Catalyst, com o mesmo domínio VTP, quais combinações de modo nas duas pontas do enlace resultam em trunk? Escolha duas.
A) `dynamic desirable` e `dynamic auto`
B) `access` e `dynamic desirable`
C) `dynamic auto` e `dynamic auto`
D) `trunk` e `dynamic auto`
E) `access` e `dynamic auto`

## 16 (marque 1)
Dois switches foram interligados, e as portas das duas pontas estão em `dynamic auto`. O enlace está up/up, mas só a VLAN 1 passa por ele. Qual é o estado das portas?
A) Estão em err-disabled por conflito de modo DTP
B) Operam como acesso, pois nenhum lado iniciou a negociação
C) Operam como trunk, com as demais VLANs bloqueadas pelo VTP
D) Operam como trunk ISL, que só transporta a VLAN nativa

## 17 (marque 1)
Um trunk em produção permite as VLANs 10, 20 e 30. É preciso liberar também a VLAN 50, sem interromper as demais. Qual comando usar na interface?
A) `switchport trunk native vlan 50`
B) `switchport trunk allowed vlan except 50`
C) `switchport trunk allowed vlan add 50`
D) `switchport trunk allowed vlan 50`

## 18 (marque 1)
O console de um switch repete a mensagem `%CDP-4-NATIVE_VLAN_MISMATCH` para a porta Gi1/0/48, ligada a outro switch por trunk 802.1Q. Qual é o risco dessa situação?
A) Quadros sem marcação enviados em uma VLAN são tratados como de outra
B) O CDP é desativado nas duas pontas e os vizinhos deixam de ser vistos
C) Quadros marcados de todas as VLANs passam a ser descartados pelo vizinho
D) O enlace negocia half-duplex e acumula colisões tardias

## 19 (marque 1)
Durante uma captura de pacotes em um trunk, um analista vê quadros com a marcação 802.1Q. Qual afirmação descreve essa marcação?
A) Encapsula o quadro inteiro em novo cabeçalho de 26 bytes, com novo FCS no fim
B) Insere 4 bytes no cabeçalho, com 12 bits para o ID da VLAN
C) Substitui o endereço MAC de origem pelo ID da VLAN
D) Acrescenta 8 bytes ao cabeçalho IP, com 24 bits para o ID do segmento

## 20 (marque 1)
Um trunk tem VLAN nativa 99 e permite as VLANs 10, 20 e 99. Um quadro chega por ele sem marcação 802.1Q. O que o switch faz?
A) Descarta o quadro, porque trunks só aceitam quadros marcados
B) Trata o quadro como pertencente à VLAN 99
C) Trata o quadro como pertencente à VLAN 1
D) Replica o quadro nas VLANs 10, 20 e 99

## 21 (marque 1)
Um trunk liga um switch Catalyst ao switch de outro fabricante, que não entende DTP. A equipe quer trunk fixo e nenhum quadro DTP enviado. Qual configuração usar no Catalyst?
A) `switchport mode trunk` e `switchport nonegotiate`
B) `switchport mode access` e `switchport nonegotiate`
C) `switchport mode dynamic desirable` e `switchport nonegotiate`
D) `switchport mode trunk` e `no cdp enable`

## 22 (marque 1)
Em `show interfaces trunk`, a VLAN 40 aparece em Vlans allowed on trunk, mas não em Vlans allowed and active in management domain. O que isso indica no switch local?
A) A VLAN 40 não existe ou está desativada
B) A VLAN 40 é a nativa do trunk
C) A VLAN 40 foi retirada da lista de permitidas
D) A VLAN 40 está bloqueada pelo spanning tree no trunk

## 23 (marque 1)
Em um switch que aceita ISL e 802.1Q, o comando `switchport mode trunk` é rejeitado com o aviso de que o encapsulamento do trunk está em Auto. Qual comando deve vir antes?
A) `encapsulation dot1Q 1 native`
B) `switchport trunk encapsulation dot1q`
C) `switchport trunk native vlan 1`
D) `switchport nonegotiate`

## 24 (marque 1)
Uma equipe quer reduzir o risco de VLAN hopping por dupla marcação nos trunks. As portas de usuários já são de acesso. Qual medida é adequada?
A) Usar como nativa a mesma VLAN dos usuários do switch
B) Usar como nativa uma VLAN dedicada e sem usuários
C) Trocar a VLAN nativa em apenas uma das pontas de cada trunk
D) Permitir todas as VLANs nos trunks e manter a nativa na VLAN 1

## 25 (marque 1)
Um trunk 802.1Q acaba de ser criado só com `switchport mode trunk`. Sem outros comandos, como ele trata as VLANs?
A) Permite só a VLAN 1, até que outras sejam adicionadas
B) Permite todas as VLANs e usa a VLAN 1 como nativa
C) Permite as VLANs da faixa normal e bloqueia as da faixa estendida
D) Permite todas as VLANs e marca também a VLAN nativa

## 26 (marque 1)
A política de segurança exige que nenhum quadro trafegue sem marcação nos trunks, nem mesmo os da VLAN nativa. Qual comando global do Catalyst atende a isso?
A) `no switchport trunk native vlan`
B) `vtp mode transparent`
C) `spanning-tree extend system-id`
D) `vlan dot1q tag native`

## 27 (marque 2)
Um enlace entre dois Catalyst usa `dynamic desirable` nas duas pontas, mas não vira trunk. O log informa que a negociação falhou por divergência de domínio. Que opções resolvem o problema? Escolha duas.
A) Configurar o mesmo valor de `ip domain-name` nos dois switches
B) Configurar o mesmo nome de domínio VTP nos dois switches
C) Configurar `switchport mode trunk` nas duas pontas
D) Trocar uma das pontas para `switchport mode access`
E) Trocar uma das pontas para `switchport mode dynamic auto`

## 28 (marque 1)
Uma rede mistura switches Catalyst e switches de outros fabricantes. A equipe quer que todos descubram os vizinhos com um protocolo padronizado. O que configurar nos Catalyst em que ele está desativado?
A) `lldp enable` em cada interface
B) `lldp run` em configuração global
C) `cdp advertise-v2` em configuração global
D) `cdp run` em configuração global

## 29 (marque 1)
A porta Gi0/0 de um roteador liga a empresa ao provedor. A política proíbe enviar dados do equipamento por essa porta, mas o CDP deve continuar nas interfaces internas. Qual comando usar?
A) `no cdp enable` na interface Gi0/0
B) `cdp timer 254` em configuração global
C) `no cdp run` em configuração global
D) `no cdp run` na interface Gi0/0

## 30 (marque 1)
Um switch com LLDP ativo deve aprender quem está ligado na porta Gi1/0/9, mas não pode anunciar nada por ela. Qual comando de interface atende?
A) `no lldp transmit`
B) `lldp holdtime 10`
C) `no lldp run`
D) `no lldp receive`

## 31 (marque 1)
Um técnico acessou um switch e precisa descobrir o endereço IP de gerência e a versão do IOS do switch vizinho, sem entrar nele. Qual comando traz as duas informações?
A) `show cdp neighbors`
B) `show cdp interface`
C) `show ip arp`
D) `show cdp neighbors detail`

## 32 (marque 1)
Com temporizadores LLDP padrão no Cisco IOS, um vizinho foi desligado, mas a interface local continua up, porque há um conversor de mídia no meio. Em quanto tempo a entrada some da tabela?
A) Em até 60 segundos
B) Em até 300 segundos
C) Em até 180 segundos
D) Em até 120 segundos

## 33 (marque 1)
Em SW1, `show cdp neighbors` traz a linha: Device ID SW2, Local Intrfce Gig 1/0/1, Holdtme 150, Capability S I, Port ID Gig 1/0/24. Como interpretar?
A) A Gi1/0/24 de SW1 está ligada à Gi1/0/1 de SW2
B) SW2 enviou o último anúncio há 150 segundos pela porta Gi1/0/1
C) SW2 é um roteador, e o enlace usa a porta Gi1/0/24 de SW1
D) A Gi1/0/1 de SW1 está ligada à Gi1/0/24 de SW2

## 34 (marque 2)
Um equipamento novo foi ligado a um switch Catalyst e ainda não tem endereço IP. Que afirmações sobre o uso do CDP nesse caso estão corretas? Escolha duas.
A) O CDP só mostra equipamentos diretamente conectados
B) O CDP precisa de uma rota até o equipamento vizinho
C) O CDP só funciona depois de ativado com `cdp run`, pois vem desligado no Catalyst
D) O CDP funciona, pois opera na camada 2
E) O CDP precisa que os dois lados estejam na mesma VLAN de acesso

## 35 (marque 1)
SW1 tem as portas de um EtherChannel com `channel-group 1 mode passive`. O agregado deve usar LACP. Qual modo em SW2 forma o canal?
A) `passive`
B) `active`
C) `on`
D) `desirable`

## 36 (marque 1)
Um switch foi configurado com `channel-group 5 mode on`, e o vizinho, com `channel-group 5 mode active`. As interfaces têm a mesma velocidade e a mesma configuração de trunk. O que ocorre?
A) O canal não se forma corretamente, pois só um lado negocia
B) O canal se forma com LACP, pois o modo on aceita qualquer protocolo
C) O canal se forma, mas só com uma interface ativa e as outras em hot-standby
D) O canal se forma com PAgP, protocolo padrão dos switches Catalyst

## 37 (marque 1)
A saída de `show etherchannel summary` traz `Po1(SU) LACP Gi1/0/1(P) Gi1/0/2(P)`. O que ela indica?
A) Canal de camada 3 em uso, com as duas portas agregadas
B) Canal de camada 2 em uso, com as duas portas agregadas
C) Canal de camada 2 ativo, com as duas portas em espera
D) Canal suspenso, com as duas portas em modo passivo

## 38 (marque 2)
Duas portas de um mesmo switch serão agrupadas em um EtherChannel de camada 2 em trunk. Que parâmetros precisam ser iguais nelas para que o canal se forme? Escolha duas.
A) Módulo ou número de porta contíguo
B) Velocidade e duplex
C) Endereço MAC da interface
D) VLANs permitidas e VLAN nativa
E) Descrição da interface

## 39 (marque 1)
Dois switches de camada 3 serão ligados por um EtherChannel roteado com a rede `10.1.1.0/30`. Onde deve ficar o endereço IP?
A) Em uma das interfaces físicas, a de menor número
B) Em cada interface física, com IPs diferentes da mesma sub-rede
C) Na interface port-channel, com `no switchport`
D) Na interface port-channel, com `switchport mode trunk`

## 40 (marque 1)
Um EtherChannel em trunk está em produção. É preciso permitir a VLAN 70 em todo o agregado, sem risco de deixar portas membros com configurações diferentes. Onde aplicar o comando?
A) Na VLAN 70, em modo de configuração de VLAN
B) Em cada membro, um por vez, com o canal ativo
C) Em um dos membros, que a propaga aos outros
D) Na interface port-channel

## 41 (marque 1)
Um Catalyst será ligado por quatro cabos a um switch de outro fabricante. A equipe quer agregação com negociação, para detectar erros de cabeamento. Qual opção usar?
A) DTP, com `mode dynamic desirable`
B) Agregação estática, com `mode on`
C) PAgP, com `mode desirable`
D) LACP, com `mode active`

## 42 (marque 1)
Um EtherChannel de quatro portas liga um switch a um roteador. Todo o tráfego que o switch envia ao roteador vem de vários clientes para vários destinos IP, mas uma porta fica saturada. O balanceamento usa só o MAC de destino. O que fazer?
A) Aumentar o `lacp port-priority` da porta saturada
B) Usar `port-channel load-balance dst-mac`
C) Usar `port-channel load-balance src-dst-ip`
D) Trocar o modo LACP de `active` para `on`

## 43 (marque 1)
Entre dois switches há quatro enlaces de 1 Gbit/s sem agregação, e só um encaminha tráfego. Depois de agrupá-los em EtherChannel, os quatro passam a transportar dados. Por que o spanning tree não bloqueia três deles?
A) O STP trata o canal como uma única porta lógica
B) O LACP divide as VLANs entre as quatro portas
C) O STP é desativado nas portas que participam de um canal
D) O LACP ativa o PortFast nas portas agregadas

## 44 (marque 1)
Doze portas compatíveis foram colocadas no mesmo EtherChannel LACP entre dois Catalyst. A saída mostra oito com a letra P e quatro com a letra H. Qual é a explicação?
A) Quatro portas foram bloqueadas pelo spanning tree no vizinho
B) Quatro portas usam PAgP e aguardam a troca para LACP
C) Quatro portas estão em half-duplex e foram retiradas do canal
D) Quatro portas estão em reserva e assumem se uma ativa falhar

## 45 (marque 1)
Quatro switches participam da eleição de root da VLAN 1. SW1: prioridade 32769, MAC 0011.aaaa.0001. SW2: 32769, MAC 0009.bbbb.0002. SW3: 36865, MAC 0001.cccc.0003. SW4: 32769, MAC 001a.dddd.0004. Qual será o root?
A) SW3
B) SW2
C) SW1
D) SW4

## 46 (marque 1)
Em `show spanning-tree vlan 20`, o Bridge ID de um switch mostra prioridade 24596. Que valor foi configurado com `spanning-tree vlan 20 priority`?
A) 24576
B) 32768
C) 24596
D) 28672

## 47 (marque 1)
SW3 alcança o root por dois caminhos: um enlace direto de 100 Mbit/s, ou dois enlaces de 1 Gbit/s em série, passando por SW2. Com custos STP padrão no modo curto, qual será a porta raiz de SW3?
A) A porta direta, por passar por menos switches
B) As duas portas, com balanceamento de carga entre os caminhos
C) A porta para SW2, com custo total 8
D) A porta direta, com custo total 19

## 48 (marque 1)
SW2 tem dois enlaces de 1 Gbit/s ligados diretamente ao root, SW1: Gi1/0/1 de SW2 vai à Gi1/0/8 de SW1, e Gi1/0/2 de SW2 vai à Gi1/0/5 de SW1. Todas as prioridades são padrão. Qual será a porta raiz de SW2?
A) Gi1/0/1, porque tem o menor número entre as portas locais
B) Gi1/0/1, porque está ligada à porta de maior ID em SW1
C) Gi1/0/2, porque recebe BPDUs da porta de menor ID em SW1
D) Nenhuma, porque o empate bloqueia as duas portas

## 49 (marque 2)
Uma rede migrou do 802.1D para Rapid PVST+. Quais estados do 802.1D passaram a ser representados pelo estado discarding? Escolha duas.
A) Learning
B) Blocking
C) Forwarding
D) Listening
E) Err-disabled

## 50 (marque 1)
Em um switch de acesso com Rapid PVST+, uma porta aparece com papel Altn e status BLK. Qual é a função dela?
A) Oferecer outro caminho até o root se a porta raiz falhar
B) Substituir a porta designada no mesmo segmento compartilhado
C) Receber estações de usuário sem passar pela espera do STP
D) Encaminhar apenas o tráfego de gerência durante a convergência

## 51 (marque 1)
Todos os switches estão com prioridade STP padrão. O administrador executa `spanning-tree vlan 10 root primary` em DSW1 e `spanning-tree vlan 10 root secondary` em DSW2. Que prioridades base são gravadas em DSW1 e DSW2?
A) 24576 e 28672
B) 28672 e 32768
C) 4096 e 8192
D) 0 e 4096

## 52 (marque 1)
Computadores ligados a um switch perdem o primeiro pedido DHCP, porque a porta leva cerca de 30 segundos para encaminhar após o link subir. Qual recurso resolve, sem desligar o STP?
A) PortFast nas portas dos computadores
B) PortFast nos enlaces trunk entre os switches
C) Loop guard nas portas dos computadores
D) BPDU filter nas portas dos computadores

## 53 (marque 1)
Um usuário ligou um switch não autorizado a uma tomada de rede. A porta entrou em err-disabled assim que recebeu uma BPDU. Qual recurso provocou isso?
A) BPDU guard
B) Root guard
C) BPDU filter
D) Loop guard

## 54 (marque 1)
Um switch tem `spanning-tree portfast bpdufilter default` e PortFast ativo na porta Gi1/0/14. Alguém liga um switch nessa porta, e uma BPDU é recebida. O que acontece?
A) A porta descarta a BPDU e segue encaminhando, sem participar do STP
B) A porta perde o PortFast e volta a participar normalmente do STP
C) A porta entra em root-inconsistent até as BPDUs cessarem
D) A porta entra em err-disabled e exige intervenção do administrador

## 55 (marque 1)
O núcleo da rede deve ser sempre o root. Um enlace leva a switches administrados por um parceiro, e o tráfego dele deve continuar, a menos que um desses switches tente virar root. O que configurar na porta do enlace?
A) `spanning-tree bpduguard enable`
B) `spanning-tree bpdufilter enable`
C) `spanning-tree guard root`
D) `spanning-tree guard loop`

## 56 (marque 1)
Uma porta alternate parou de receber BPDUs, porque uma das fibras do par se rompeu e o enlace ficou unidirecional. A equipe quer evitar que a porta passe a designated e crie um laço. Qual recurso usar?
A) BPDU guard
B) Root guard
C) Loop guard
D) PortFast

## 57 (marque 1)
Um técnico configurou `spanning-tree bpdufilter enable` diretamente em duas portas de acesso. Um usuário ligou essas duas portas entre si por um cabo. Qual é o resultado mais provável?
A) Uma das portas assume o papel de backup e fica bloqueada
B) Um laço de camada 2, pois o STP não detecta a ligação
C) As portas negociam um EtherChannel e evitam o laço
D) As duas portas entram em err-disabled ao receberem BPDUs

## 58 (marque 1)
O comando `spanning-tree vlan 10 priority 5000` foi recusado por um Catalyst. Que valor é aceito e torna o switch mais preferido que um root com prioridade base 8192?
A) 6000
B) 4096
C) 8191
D) 12288

## 59 (marque 1)
Switches de acesso têm um uplink para DSW1 e outro para DSW2, com Rapid PVST+. Hoje um dos uplinks fica ocioso em todas as VLANs. Como usar os dois sem criar laços nem trocar equipamentos?
A) Tornar DSW1 e DSW2 root de todas as VLANs ao mesmo tempo
B) Agrupar os dois uplinks em um EtherChannel comum
C) Tornar DSW1 root de metade das VLANs e DSW2 root da outra metade
D) Ativar PortFast nos dois uplinks de cada switch de acesso

## 60 (marque 1)
Após uma mudança planejada para Rapid PVST+, `show spanning-tree vlan 10` ainda mostra a linha Spanning tree enabled protocol ieee. O que isso indica, e qual é a correção?
A) O switch ainda usa PVST+; aplicar `spanning-tree mode rapid-pvst`
B) O STP está desligado; aplicar `spanning-tree vlan 10`
C) O switch usa MST; aplicar `spanning-tree mode pvst`
D) O switch já usa Rapid PVST+; nenhuma ação é necessária

## 61 (marque 2)
Uma rede usa APs leves em modo local com um WLC, na arquitetura split-MAC. Que funções ficam no AP? Escolha duas.
A) Associação de clientes e controle de roaming
B) Criptografia e descriptografia dos quadros 802.11
C) Envio de beacons e respostas a probes
D) Gerência de RF, com escolha de canais e potência
E) Autenticação dos clientes na rede

## 62 (marque 1)
Um firewall fica entre os APs leves e o WLC. Os APs não conseguem se registrar. Que portas devem ser liberadas para o CAPWAP?
A) TCP 5246 e 5247
B) UDP 12222 e 12223
C) UDP 5246 e 5247
D) UDP 1812 e 1813

## 63 (marque 1)
Uma filial tem três APs controlados pelo WLC da matriz por um enlace WAN. Se a WAN cair, os clientes precisam continuar acessando a impressora e os servidores locais. Qual modo de AP usar?
A) Monitor, com varredura dos canais da filial
B) Local, com túnel CAPWAP até a matriz
C) FlexConnect, com comutação local
D) Bridge, com enlace mesh até a matriz

## 64 (marque 1)
Um engenheiro quer capturar os quadros 802.11 de um canal específico e enviá-los a um computador com Wireshark, usando um AP leve já instalado. Qual modo de AP ele deve configurar?
A) SE-Connect
B) Rogue detector
C) Monitor
D) Sniffer

## 65 (marque 1)
Um pátio externo precisa de Wi-Fi em cinco pontos, mas só um deles tem cabo de rede. Todos têm energia. Qual solução com APs leves atende ao requisito?
A) Modo monitor nos quatro APs que não têm cabo
B) Modo bridge, com malha sem fio entre os APs
C) Modo FlexConnect, com comutação local nos cinco APs
D) Modo local, com os quatro APs sem cabo ligados por PoE

## 66 (marque 1)
Uma empresa de pequeno porte terá oito APs em um único prédio. Quer gerência central, sem comprar um WLC dedicado nem depender de nuvem. Qual arquitetura atende melhor?
A) WLC centralizado, instalado no núcleo da rede
B) Controlador embutido, executado em um dos APs
C) APs leves, sem nenhum controlador na rede
D) APs autônomos, configurados pela interface de cada um

## 67 (marque 1)
APs leves em modo local atendem três SSIDs, cada um em uma VLAN diferente, com comutação central no WLC. Como configurar a porta do switch em que cada AP é ligado?
A) Trunk com as três VLANs dos SSIDs e PortFast desativado
B) Porta de acesso na VLAN de gerência dos APs
C) Trunk com as três VLANs dos SSIDs permitidas
D) Porta de acesso na VLAN do SSID mais usado

## 68 (marque 1)
Um AP em FlexConnect fará comutação local de dois SSIDs, nas VLANs 21 e 22. A gerência do AP usa a VLAN 20. Qual configuração da porta do switch é adequada?
A) Acesso na VLAN 20, com a 21 e a 22 dentro do CAPWAP
B) Trunk com nativa 21 e somente as VLANs 21 e 22 permitidas
C) Acesso na VLAN 21, com `switchport voice vlan 22`
D) Trunk com nativa 20 e VLANs 20, 21 e 22 permitidas

## 69 (marque 1)
As portas de um WLC com AireOS serão agrupadas em LAG e ligadas a um único switch Catalyst. Qual comando usar nas portas do switch?
A) `channel-group 10 mode on`
B) `channel-group 10 mode active`
C) `channel-group 10 mode passive`
D) `channel-group 10 mode desirable`

## 70 (marque 1)
Um WLC com comutação central tem três SSIDs, mapeados para as VLANs 101, 102 e 103. A gerência usa a VLAN 100. O que a ligação do WLC com o switch precisa ter?
A) Uma porta roteada com IP na rede dos APs
B) Um trunk 802.1Q com as VLANs 100 a 103
C) Uma porta de acesso na VLAN 100
D) Uma porta de acesso para cada SSID, em cabos separados

## 71 (marque 1)
Um switch novo, sem nenhuma configuração, acaba de ser retirado da caixa e não há Plug and Play na rede. Como fazer o primeiro acesso à linha de comando?
A) Por HTTPS, com o usuário padrão do fabricante
B) Por Telnet, a partir de um computador na mesma VLAN
C) Pela porta de console, com um emulador de terminal
D) Por SSH, no endereço IP padrão de fábrica

## 72 (marque 2)
Uma auditoria exige que senhas e comandos de gerência não possam ser lidos por quem capturar o tráfego da rede. Que protocolos de acesso atendem à exigência? Escolha duas.
A) TFTP
B) SSH
C) Telnet
D) HTTPS
E) HTTP

## 73 (marque 1)
Uma equipe precisa autorizar individualmente cada comando que os técnicos executam nos roteadores e registrar tudo em um servidor AAA. Qual protocolo é o mais indicado?
A) RADIUS
B) LDAP
C) TACACS+
D) 802.1X

## 74 (marque 1)
Um servidor RADIUS autentica os usuários do Wi-Fi corporativo. Um analista capturou uma solicitação entre o WLC e o servidor. Que característica do RADIUS ele deve encontrar?
A) Transporte por UDP 5246, com sessão DTLS obrigatória
B) Transporte por TCP 49, com todo o corpo da mensagem cifrado
C) Transporte por UDP, com só a senha ocultada na mensagem
D) Transporte por TCP 389, com consulta a um diretório

## 75 (marque 1)
Uma rede de lojas usa switches e APs gerenciados pela nuvem, como os da Cisco Meraki. Um gerente teme que as vendas parem se a internet de uma loja cair. O que acontece com a rede local da loja?
A) Continua encaminhando dados só nas portas de gerência
B) Continua encaminhando dados, sem gerência pela nuvem até a conexão voltar
C) Para de encaminhar dados, porque todo o tráfego passa pela nuvem
D) Volta à configuração de fábrica até reencontrar o painel

## 76 (marque 1)
Na interface gráfica do WLC, uma WLAN exclusiva para telefones Wi-Fi está com o perfil de QoS Silver. As chamadas falham quando a rede está cheia. Qual perfil escolher?
A) Bronze
B) Silver
C) Platinum
D) Gold

## 77 (marque 1)
Uma WLAN de visitantes deve impedir que os dispositivos conectados a ela se comuniquem diretamente entre si. Qual opção da aba Advanced da WLAN atende a isso?
A) P2P Blocking Action em Disabled
B) P2P Blocking Action em Drop
C) Session Timeout com valor de 1800 segundos
D) Client Exclusion com tempo de 60 segundos

## 78 (marque 2)
Uma WLAN corporativa deve autenticar cada funcionário com a própria conta do diretório, em vez de uma senha única. Que itens precisam ser definidos na configuração de segurança da WLAN? Escolha duas.
A) Filtro de MAC com a lista de dispositivos
B) Gerência de chaves 802.1X, com WPA2 ou WPA3
C) Um servidor RADIUS para a autenticação
D) Uma chave PSK com no mínimo 20 caracteres
E) Autenticação aberta com SSID oculto

## 79 (marque 2)
Um administrador criou uma WLAN no WLC e a associou aos APs corretos, mas o nome da rede não aparece na lista dos dispositivos dos usuários. Que configurações da WLAN podem causar isso? Escolha duas.
A) Broadcast SSID em Disabled
B) Perfil de QoS em Bronze
C) Session Timeout em 1800 segundos
D) Status da WLAN em Disabled
E) Client Exclusion ativado

## 80 (marque 2)
Um switch multicamada já roteia entre várias VLANs. A nova VLAN 80, com a rede `10.80.0.0/24`, precisa se comunicar com as demais por ele. O que é necessário configurar nesse switch? Escolha duas.
A) Uma subinterface com `encapsulation dot1Q 80`
B) Uma rota estática para `10.80.0.0/24`
C) A VLAN 80 na base de VLANs
D) O comando `no switchport` nos trunks
E) Uma SVI da VLAN 80 com endereço IP

## 81 (marque 1)
Na tabela de rotas de R1 aparece a linha `O E2 172.20.0.0/16 [110/20] via 10.0.12.2, 00:14:07, GigabitEthernet0/1`. O que o código `O E2` informa sobre essa rota?
A) Ela é a segunda melhor rota e está em espera
B) Ela foi redistribuída no OSPF a partir de outra origem
C) Ela foi aprendida pelo EIGRP e tem origem externa
D) Ela pertence a outra área do mesmo domínio OSPF

## 82 (marque 1)
Um técnico lê em R3 a rota `O 10.50.8.0/22 [110/65] via 10.0.23.1, 02:10:44, Serial0/1/0`. O que representa o número 65?
A) A quantidade de saltos até a rede de destino
B) O número de segundos desde a última atualização
C) A distância administrativa atribuída ao OSPF
D) O custo OSPF acumulado até a rede de destino

## 83 (marque 1)
A saída de `show ip route` em um roteador começa com `Gateway of last resort is not set`. O roteador recebe um pacote para `198.51.100.25`, e nenhuma rota da tabela cobre esse endereço. O que acontece?
A) O pacote é enviado em broadcast por todas as interfaces, exceto a de entrada
B) O pacote é descartado e a origem pode receber um ICMP de destino inalcançável
C) O pacote fica em uma fila até que um protocolo de roteamento aprenda a rede
D) O pacote é enviado ao vizinho que tem a menor distância administrativa

## 84 (marque 1)
Um roteador de filial exibe a linha `S* 0.0.0.0/0 [1/0] via 203.0.113.1`. Qual é o significado do asterisco?
A) A rota é candidata a rota padrão do roteador
B) A rota foi digitada, mas ainda não foi salva
C) A rota tem dois próximos saltos equivalentes
D) A rota é flutuante e só será usada em falhas

## 85 (marque 2)
A interface GigabitEthernet0/0 recebeu o endereço `192.168.70.1/26` e está up/up. Quais entradas o roteador cria sozinho na tabela de rotas? Escolha duas.
A) `S 192.168.70.0/26`
B) `L 192.168.70.63/32`
C) `L 192.168.70.1/32`
D) `C 192.168.70.0/26`
E) `C 192.168.70.0/24`

## 86 (marque 1)
Um engenheiro configura `ipv6 address 2001:db8:30:7::1/64` em uma interface ativa. Que rota de código `L` relativa a esse endereço aparece em `show ipv6 route`?
A) `2001:DB8:30:7::1/128`
B) `2001:DB8:30:7::1/64`
C) `2001:DB8:30:7::/64`
D) `2001:DB8:30::/48`

## 87 (marque 1)
Em um roteador, a tabela traz o cabeçalho `10.0.0.0/8 is variably subnetted, 6 subnets, 3 masks`, seguido de várias linhas recuadas. Como interpretar esse cabeçalho?
A) Há seis rotas dentro de `10.0.0.0/8`, com três tamanhos de máscara
B) Há uma rota para `10.0.0.0/8`, que serve a qualquer endereço da rede 10
C) Há três interfaces do roteador conectadas a sub-redes da rede 10
D) Há seis roteadores vizinhos anunciando sub-redes da rede 10

## 88 (marque 1)
A tabela de R2 mostra `O 10.9.0.0/16 [110/3] via 10.0.24.4, 00:08:11, Gi0/2` e, na linha seguinte, `[110/3] via 10.0.23.3, 00:08:11, Gi0/1`. Como R2 trata o tráfego para `10.9.0.0/16`?
A) Usa Gi0/2 e mantém Gi0/1 como reserva
B) Envia uma cópia de cada pacote por Gi0/1 e Gi0/2
C) Usa Gi0/1, que tem o próximo salto de menor IP
D) Distribui o tráfego entre Gi0/1 e Gi0/2

## 89 (marque 1)
Na rota `O 10.77.0.0/24 [110/12] via 10.0.15.5, 3d04h, GigabitEthernet0/3`, a que se refere o valor `3d04h`?
A) Ao tempo desde que a rota foi aprendida ou atualizada
B) Ao tempo total em que o roteador está ligado
C) Ao tempo desde a última troca de hello com o vizinho
D) Ao tempo que falta para a rota expirar da tabela

## 90 (marque 1)
Um analista recebe a saída `D EX 192.0.2.0/24 [170/284160] via 10.1.1.2, 00:31:20, Gi0/0`. De onde veio essa rota?
A) Do EIGRP, com origem fora do sistema autônomo EIGRP
B) Do BGP, com origem em um provedor vizinho direto
C) Do EIGRP, com origem dentro do sistema autônomo EIGRP
D) Do OSPF, com origem em outro processo de roteamento

## 91 (marque 1)
Em R1, a tabela contém `S 10.6.0.0/16 is directly connected, Serial0/0/0`. Um colega afirma que a distância administrativa dessa rota é 0, igual à de uma rede conectada. Qual é o valor padrão correto?
A) 0, porque a rota aponta para uma interface local
B) 1, porque o código `S` indica uma rota estática
C) 110, porque a interface serial não é Ethernet
D) 5, porque a rota resume várias sub-redes menores

## 92 (marque 1)
A tabela de um roteador tem a rota `172.16.40.0/21`. Qual destes destinos é coberto por ela?
A) `172.16.48.10`
B) `172.16.39.254`
C) `172.16.56.40`
D) `172.16.47.200`

## 93 (marque 1)
Um documento de rede pede a máscara, em notação decimal, da rota exibida como `10.128.96.0/19`. Qual é ela?
A) `255.255.192.0`
B) `255.255.224.0`
C) `255.255.240.0`
D) `255.255.248.0`

## 94 (marque 1)
A rede `192.168.90.0/24` sumiu da tabela de R4, embora a interface Gi0/2 continue com o endereço `192.168.90.1/24`. O comando `show ip interface brief` mostra Gi0/2 como `up` em Status e `down` em Protocol. Por que a rota sumiu?
A) A rota conectada expira se a rede ficar sem tráfego
B) A rota conectada só existe quando a interface está up/up
C) A rota conectada depende de um protocolo como o OSPF
D) A rota conectada precisa ser recriada com `ip route`

## 95 (marque 2)
Considere a rota `O 10.20.30.0/27 [110/3] via 10.0.0.2, 1d02h, GigabitEthernet0/1`. Quais afirmações são verdadeiras? Escolha duas.
A) O próximo salto é `10.0.0.2`, alcançado por Gi0/1
B) O host `10.20.30.25` pertence ao prefixo da rota
C) O host `10.20.30.40` pertence ao prefixo da rota
D) A distância administrativa da rota é igual a 3
E) O destino está a exatamente três roteadores

## 96 (marque 1)
Um roteador exibe `Gateway of last resort is 203.0.113.1 to network 0.0.0.0` e tem ainda as rotas `10.0.0.0/8` e `172.16.0.0/12`. Para qual destino o tráfego seguirá pelo gateway of last resort?
A) `172.20.5.9`
B) `172.31.5.9`
C) `172.32.5.9`
D) `10.255.8.1`

## 97 (marque 1)
Durante um diagnóstico, o técnico quer saber quais protocolos de roteamento estão ativos no roteador, que redes cada um anuncia e a distância administrativa usada. Qual comando reúne essas informações?
A) `show ip protocols`
B) `show ip route summary`
C) `show ip interface brief`
D) `show ip cef summary`

## 98 (marque 1)
Um roteador tem uma rota EIGRP e uma rota OSPF para prefixos diferentes. O gerente pergunta por que a rota EIGRP tem métrica 30720 e a OSPF, métrica 20, e conclui que a segunda é melhor. Qual é a avaliação correta?
A) As métricas de protocolos diferentes não são comparáveis
B) A rota OSPF é melhor, pois a métrica menor sempre vence
C) A rota EIGRP é melhor, pois a métrica maior indica mais banda
D) As métricas devem ser igualadas para o roteador usar as duas

## 99 (marque 1)
A tabela de R1 tem quatro rotas: `10.0.0.0/8` via A; `10.1.0.0/16` via B; `10.1.1.0/24` via C; `10.1.1.128/26` via D. Por onde sai um pacote destinado a `10.1.1.200`?
A) Via C
B) Via A
C) Via B
D) Via D

## 100 (marque 1)
Um roteador possui as rotas `192.168.16.0/20` via Gi0/0, `192.168.24.0/21` via Gi0/1, `192.168.28.0/23` via Gi0/2 e `0.0.0.0/0` via Gi0/3. Qual interface é usada para `192.168.30.15`?
A) Gi0/3
B) Gi0/1
C) Gi0/0
D) Gi0/2

## 101 (marque 1)
R5 tem uma rota estática para `172.18.4.0/24` via Gi0/1 e uma rota OSPF para `172.18.4.64/26` via Gi0/2. Chega um pacote para `172.18.4.100`. Que saída R5 usa e por quê?
A) Gi0/1, porque a estática tem distância menor
B) Gi0/2, porque o prefixo /26 é mais longo
C) Gi0/1, porque o /24 cobre mais endereços
D) Gi0/2, porque o OSPF tem distância maior

## 102 (marque 1)
Um roteador aprende `10.40.0.0/16` por três origens: RIP com métrica 2, OSPF com métrica 30 e EIGRP interno com métrica 158720. Todos os valores de distância são os padrões. Qual rota entra na tabela?
A) A do RIP, com métrica 2
B) As três, com balanceamento
C) A do EIGRP, com distância 90
D) A do OSPF, com distância 110

## 103 (marque 2)
Um roteador recebe quatro rotas: `10.8.0.0/16` por OSPF, `10.8.0.0/16` por EIGRP interno, `10.8.0.0/20` por RIP e `10.8.0.0/16` por iBGP. Com as distâncias padrão, quais rotas são instaladas na tabela? Escolha duas.
A) `10.8.0.0/16` por OSPF e iBGP
B) `10.8.0.0/16` por EIGRP
C) `10.8.0.0/16` por OSPF
D) `10.8.0.0/16` por iBGP
E) `10.8.0.0/20` por RIP

## 104 (marque 1)
O OSPF de R1 conhece dois caminhos para `10.60.0.0/24`: por R2, com custo total 14, e por R3, com custo total 11. O próximo salto R2 tem IP menor e o enlace com R2 é mais antigo. Qual caminho aparece na tabela?
A) Somente por R3, com métrica 11
B) Somente por R2, com métrica 14
C) Por R2 e R3, com a métrica média
D) Por R2 e R3, com métricas 14 e 11

## 105 (marque 1)
Um servidor tem o IP `10.3.3.77`. O roteador possui as rotas `10.3.3.0/24` por OSPF via Gi0/0, `10.3.3.64/27` por OSPF via Gi0/1 e `10.3.3.77/32` estática com distância 200 via Gi0/2. Por onde sai o tráfego para o servidor?
A) Gi0/1 e Gi0/0, em balanceamento
B) Gi0/0, pela rota /24
C) Gi0/2, pela rota de host
D) Gi0/1, pela rota /27

## 106 (marque 1)
A tabela IPv6 de um roteador tem as rotas `2001:db8::/32` via A, `2001:db8:a::/48` via B, `2001:db8:a:10::/60` via C e `::/0` via D. Para onde vai um pacote destinado a `2001:db8:a:1f::5`?
A) Via A
B) Via C
C) Via B
D) Via D

## 107 (marque 1)
Um roteador de borda aprende `198.18.0.0/16` por eBGP, de um provedor, e também por OSPF, da rede interna. As distâncias são as padrões. Qual rota ele instala?
A) A do OSPF, cuja distância é 110
B) A do eBGP, cuja distância é 20
C) A do eBGP, cuja distância é 200
D) A do OSPF, por ser um protocolo interno

## 108 (marque 1)
Uma empresa usa IS-IS em parte da rede e OSPF em outra. Um roteador que participa dos dois aprende `10.100.0.0/16` por ambos, com distâncias padrão. Qual rota é usada?
A) As duas, porque ambos usam estado de enlace
B) A do OSPF, porque 110 é menor que 115
C) A do IS-IS, porque 100 é menor que 110
D) A do OSPF, porque 90 é menor que 115

## 109 (marque 2)
Um PC envia um pacote a um servidor em outra sub-rede, atravessando o roteador R1, sem NAT. O que R1 altera ao encaminhar o tráfego por uma interface Ethernet? Escolha duas.
A) Os endereços MAC de origem e de destino do quadro
B) O campo TTL do cabeçalho IPv4, que diminui em 1
C) As portas TCP, renumeradas para a nova sub-rede
D) O endereço IP de origem, trocado pelo da interface
E) O endereço IP de destino, trocado pelo do próximo salto

## 110 (marque 2)
Em `show ipv6 route` aparece `S 2001:DB8:9::/48 [5/0] via FE80::1, GigabitEthernet0/0`. O que se pode afirmar sobre essa rota? Escolha duas.
A) Foi configurada com distância administrativa 5
B) Usa como próximo salto um endereço link-local
C) Cobre o endereço `2001:DB8:90::1`
D) Foi aprendida de um vizinho por OSPFv3
E) É uma rota de host, para um só endereço

## 111 (marque 1)
O mesmo prefixo `10.71.0.0/24` chega a R1 por RIP, com 1 salto, e por OSPF, com custo 900. Um estagiário espera ver a rota RIP na tabela, mas encontra a do OSPF. Qual é a explicação?
A) O custo 900 é maior que 1, e a maior métrica é a preferida
B) O RIP só instala rotas para redes com máscara de classe
C) O RIP anuncia a rede apenas para roteadores sem OSPF
D) A distância do OSPF, 110, é menor que a do RIP, 120

## 112 (marque 1)
Um laboratório configura `ip route 10.88.0.0 255.255.0.0 10.0.0.9 255`. O próximo salto está acessível e não há outra rota para esse prefixo. O que aparece na tabela?
A) A rota `[254/0]`, que é o maior valor aceito na tabela
B) Nenhuma rota, pois a distância 255 nunca é instalada
C) A rota `[1/0]`, pois 255 é trocado pelo valor padrão
D) A rota `[255/0]`, usada por ser a única disponível

## 113 (marque 1)
Um roteador com CEF tem duas rotas de mesmo custo para a rede de um servidor. Ao transferir um único arquivo grande, o analista nota que só um dos enlaces é usado. Não há falha. Qual é a causa?
A) O CEF usa o segundo enlace apenas quando o primeiro está saturado
B) O roteador precisa de EtherChannel para usar as duas rotas
C) O CEF distribui por fluxo, então uma conversa usa um só enlace
D) O roteador só balanceia quando as rotas são estáticas

## 114 (marque 1)
R1 aprende `10.15.0.0/16` por EIGRP interno e por OSPF, e a rota EIGRP está em uso. A vizinhança EIGRP cai, e a OSPF continua estável. O que acontece com o tráfego para `10.15.0.0/16`?
A) Segue pela rota EIGRP até que o roteador seja reiniciado
B) É descartado até que a vizinhança EIGRP volte a funcionar
C) Depende de o administrador limpar a tabela com `clear`
D) Passa a usar a rota OSPF, instalada no lugar da anterior

## 115 (marque 1)
Um roteador tem `ip route 10.32.0.0 255.255.240.0 Null0` e aprende `10.32.4.0/24` por OSPF. O que ele faz com um pacote para `10.32.9.1`?
A) Devolve pela interface de entrada
B) Descarta o pacote
C) Encaminha pela rota OSPF
D) Encaminha pela rota padrão

## 116 (marque 2)
Um roteador de uma rede com OSPF e EIGRP recebe `10.55.0.0/16` das origens abaixo, todas com distância padrão. Quais delas perdem para uma rota OSPF do mesmo prefixo? Escolha duas.
A) BGP interno (iBGP)
B) EIGRP externo
C) BGP externo (eBGP)
D) Rota estática
E) EIGRP interno

## 117 (marque 1)
Uma filial tem um único enlace com o provedor, cujo roteador é `203.0.113.5`. O técnico deve enviar todo o tráfego sem rota específica para o provedor. Qual comando usar?
A) `ip route 0.0.0.0 255.255.255.255 203.0.113.5`
B) `ip default-gateway 203.0.113.5`
C) `ip route 255.255.255.255 0.0.0.0 203.0.113.5`
D) `ip route 0.0.0.0 0.0.0.0 203.0.113.5`

## 118 (marque 1)
O enlace com o provedor agora tem IPv6, e o próximo salto é `2001:db8:ff::1`. Qual comando cria a rota padrão IPv6?
A) `ipv6 route 0.0.0.0/0 2001:db8:ff::1`
B) `ipv6 route ::/0 2001:db8:ff::1`
C) `ip route ::/0 2001:db8:ff::1`
D) `ipv6 route ::/128 2001:db8:ff::1`

## 119 (marque 1)
A rota principal para `10.200.0.0/16` é aprendida por OSPF. O gerente quer uma rota estática pelo enlace de reserva, `10.0.99.2`, usada somente se a rota OSPF desaparecer. Qual comando atende?
A) `ip route 10.200.0.0 255.255.0.0 10.0.99.2 90`
B) `ip route 10.200.0.0 255.255.0.0 10.0.99.2 120`
C) `ip route 10.200.0.0 255.255.0.0 10.0.99.2`
D) `ip route 10.200.0.0 255.255.0.0 10.0.99.2 255`

## 120 (marque 1)
Um roteador recebe a rota padrão do provedor principal por eBGP. A empresa quer uma rota padrão estática pelo segundo provedor, só para contingência. Qual é a menor distância que atende?
A) 2
B) 201
C) 21
D) 20

## 121 (marque 1)
Só o servidor `10.12.5.40` deve ser alcançado pelo enlace dedicado, cujo próximo salto é `10.0.7.2`. O restante de `10.12.5.0/24` continua pelo caminho atual. Qual comando usar?
A) `ip route 10.12.5.40 255.255.255.255 10.0.7.2`
B) `ip route 10.12.5.40 0.0.0.0 10.0.7.2`
C) `ip route 10.12.5.0 255.255.255.0 10.0.7.2`
D) `ip route 10.12.5.40 255.255.255.0 10.0.7.2`

## 122 (marque 1)
É preciso criar em R1 uma rota de host IPv6 para o coletor de logs `2001:db8:44::514`, pelo próximo salto `2001:db8:12::2`. Qual comando está correto?
A) `ipv6 route 2001:db8:44::514/32 2001:db8:12::2`
B) `ipv6 route 2001:db8:44::/64 2001:db8:12::2`
C) `ipv6 host 2001:db8:44::514/128 2001:db8:12::2`
D) `ipv6 route 2001:db8:44::514/128 2001:db8:12::2`

## 123 (marque 1)
Um técnico digita `ipv6 route 2001:db8:80::/64 fe80::2` e o IOS recusa o comando. O próximo salto fica no enlace de GigabitEthernet0/1. O que falta?
A) Trocar o prefixo de destino por um link-local
B) Informar a distância administrativa no fim do comando
C) Habilitar um protocolo de roteamento na interface
D) Informar a interface de saída antes do próximo salto

## 124 (marque 1)
R1 tem endereços IPv6 em duas interfaces ativas e faz ping para os PCs das duas redes. Um PC da primeira rede, com gateway correto, não alcança os PCs da segunda. Não há ACL. Qual é a causa mais provável em R1?
A) As interfaces não receberam endereços IPv4 adicionais
B) O comando `ipv6 enable` não foi digitado nas interfaces
C) O comando `ipv6 unicast-routing` não foi configurado
D) As rotas estáticas entre as duas redes não foram criadas

## 125 (marque 1)
O comando `ip route 10.44.0.0 255.255.0.0 10.0.5.2` aparece na configuração, mas a rota não está em `show ip route`. Não existe outra rota para esse prefixo, e a tabela não tem rota padrão. O que explica a ausência?
A) A rota precisa de uma distância administrativa explícita
B) A rota foi criada sem o parâmetro `permanent` no fim
C) O próximo salto não respondeu a um ping feito pelo roteador
D) Não há rota ativa até `10.0.5.2`, por exemplo por interface down

## 126 (marque 1)
Em R1, a rota padrão foi criada como `ip route 0.0.0.0 0.0.0.0 GigabitEthernet0/0`, sem próximo salto. O acesso à internet só funciona porque o roteador do provedor usa proxy ARP, e a tabela ARP de R1 está enorme. Qual correção resolve a causa?
A) Recriar a rota com o IP do próximo salto
B) Reduzir o tempo de vida das entradas ARP
C) Trocar a rota padrão por várias rotas de host
D) Aumentar a distância administrativa da rota

## 127 (marque 2)
R1 (LAN `10.1.0.0/24`) e R2 (LAN `10.2.0.0/24`) estão ligados por `10.0.12.0/30`, sem roteamento dinâmico; R1 usa o .1 e R2, o .2. Quais comandos são necessários para que as duas LANs se comuniquem? Escolha duas.
A) Em R1: `ip route 10.2.0.0 255.255.255.0 10.0.12.2`
B) Em R1: `ip route 10.1.0.0 255.255.255.0 10.0.12.2`
C) Em R2: `ip route 10.1.0.0 255.255.255.0 10.0.12.2`
D) Em R2: `ip route 10.1.0.0 255.255.255.0 10.0.12.1`
E) Em R1: `ip route 10.0.12.0 255.255.255.252 10.0.12.2`

## 128 (marque 1)
A filial usa `10.4.0.0/24`, `10.4.1.0/24`, `10.4.2.0/24` e `10.4.3.0/24`. Na matriz, uma única rota estática via `10.0.8.2` deve cobrir exatamente essas redes. Qual comando usar?
A) `ip route 10.4.3.0 255.255.252.0 10.0.8.2`
B) `ip route 10.4.0.0 255.255.248.0 10.0.8.2`
C) `ip route 10.4.0.0 255.255.252.0 10.0.8.2`
D) `ip route 10.4.0.0 255.255.254.0 10.0.8.2`

## 129 (marque 1)
Um roteador tem `ip route 0.0.0.0 0.0.0.0 198.51.100.1` e, para contingência por um enlace lento, `ip route 0.0.0.0 0.0.0.0 192.0.2.1`. Os usuários reclamam de lentidão intermitente mesmo com o enlace principal ativo. O que está acontecendo?
A) A primeira rota fica em espera até a segunda cair
B) A segunda rota apagou a primeira da configuração
C) O roteador escolhe o próximo salto de menor IP
D) As duas rotas têm distância 1 e dividem o tráfego

## 130 (marque 1)
O host `172.16.37.90/20` fica em uma rede remota acessível por `10.0.3.1`. Qual comando cria a rota estática para a sub-rede desse host?
A) `ip route 172.16.32.0 255.255.240.0 10.0.3.1`
B) `ip route 172.16.48.0 255.255.240.0 10.0.3.1`
C) `ip route 172.16.32.0 255.255.248.0 10.0.3.1`
D) `ip route 172.16.36.0 255.255.240.0 10.0.3.1`

## 131 (marque 2)
Uma rota estática flutuante com distância 130 foi criada para `10.66.0.0/16`, que também é aprendida por OSPF. O enlace principal está saudável. Quais afirmações descrevem a situação? Escolha duas.
A) A rota OSPF aparece em `show ip route`
B) A rota estática aparece em `show ip route` como reserva
C) A rota OSPF só volta após reiniciar o roteador
D) A rota estática aparece em `show running-config`
E) As duas rotas dividem o tráfego por igual

## 132 (marque 1)
Um engenheiro quer uma rota estática para `10.90.0.0/16` que indique, ao mesmo tempo, a interface Gi0/1 e o próximo salto `10.0.19.2`, evitando a consulta recursiva. Qual é o nome desse tipo de rota?
A) Totalmente especificada
B) Diretamente conectada
C) Recursiva
D) Flutuante

## 133 (marque 1)
Um provedor encaminha `198.51.100.0/24` para um cliente. O cliente só usa `198.51.100.0/26` e tem rota padrão para o provedor. Pacotes para `198.51.100.200` ficam circulando entre os dois até o TTL acabar. O que configurar no roteador do cliente?
A) Uma rota estática de `198.51.100.0/24` para Null0
B) Uma segunda rota padrão com distância maior para o provedor
C) Uma rota estática de `198.51.100.0/26` para o provedor
D) Uma rota de host para `198.51.100.200` via provedor

## 134 (marque 1)
Qual comando cria uma rota estática IPv6 para `2001:db8:50::/64`, via `2001:db8:12::2`, que só entre em uso se a rota OSPFv3 para o mesmo prefixo sumir?
A) `ipv6 route 2001:db8:50::/64 2001:db8:12::2 100`
B) `ipv6 route 2001:db8:50::/64 2001:db8:12::2 tag 130`
C) `ipv6 route 2001:db8:50::/64 2001:db8:12::2 130`
D) `ipv6 route 2001:db8:50::/64 2001:db8:12::2 name R130`

## 135 (marque 1)
A topologia é PC1 - R1 - R2 - R3 - PC2, só com rotas estáticas. R1 tem rota padrão para R2, e R3 tem rota padrão para R2. Os enlaces entre roteadores estão ativos, mas PC1 não alcança PC2. Onde está a falha mais provável?
A) R1 não tem uma rota específica para a rede de PC2
B) R2 não tem rotas para as redes de PC1 e PC2
C) R3 não tem uma rota específica para a rede de PC1
D) R2 não tem uma rota padrão que aponte para R1

## 136 (marque 1)
Um switch de camada 2 precisa ser gerenciado por SSH a partir de outra sub-rede. A VLAN de gerência já tem o IP `10.0.50.10/24` e o roteador é `10.0.50.1`. Qual comando completa a configuração no switch?
A) `default-router 10.0.50.1`
B) `ip route 0.0.0.0 0.0.0.0 10.0.50.10`
C) `ip default-gateway 10.0.50.1`
D) `ip helper-address 10.0.50.1`

## 137 (marque 1)
Um switch multicamada recebeu IPs em duas SVIs, VLAN 10 e VLAN 20, ambas up/up. Os hosts usam as SVIs como gateway, mas não se comunicam entre as VLANs. Não há ACL. Qual comando global está faltando?
A) `router ospf 1`
B) `no switchport`
C) `ip default-gateway`
D) `ip routing`

## 138 (marque 1)
R1 tem `S 10.99.0.0/16 [1/0] via 10.0.40.2` e `C 10.0.40.0/24 is directly connected, GigabitEthernet0/2`. Como R1 descobre a interface de saída para `10.99.1.1`?
A) Usa a interface de menor número que estiver ativa
B) Envia um pedido ARP por `10.99.1.1` em todas as interfaces
C) Consulta a tabela de novo, agora buscando `10.0.40.2`
D) Pergunta ao vizinho `10.0.40.2` qual interface deve usar

## 139 (marque 1)
Uma interface WAN está com `ip address dhcp`. Na tabela aparece `S* 0.0.0.0/0 [254/0] via 100.64.0.1`, mas ninguém digitou uma rota estática. De onde ela veio?
A) De um anúncio eBGP recebido do roteador do provedor
B) Do gateway recebido pelo DHCP, instalado com distância 254
C) De um vizinho OSPF que anunciou uma rota padrão externa
D) De uma rota flutuante padrão que todo roteador IOS já traz

## 140 (marque 1)
O provedor trocou o próximo salto de `203.0.113.1` para `203.0.113.9`. O técnico só digitou `ip route 0.0.0.0 0.0.0.0 203.0.113.9`, e parte das conexões falha. O IP antigo ainda pertence à rede conectada, mas ninguém responde nele. Qual é a correção?
A) Remover a rota antiga com `no ip route`
B) Elevar a distância da rota nova para 5
C) Reiniciar o roteador para limpar a tabela
D) Limpar as entradas com `clear ip route *`

## 141 (marque 1)
R1 e R2 estão na mesma sub-rede Ethernet e na área 0, mas não aparecem como vizinhos OSPF. Em R1, `show ip ospf interface` mostra `Hello 10, Dead 40`; em R2, `Hello 5, Dead 20`. O que fazer?
A) Igualar o custo OSPF nas duas interfaces
B) Igualar o ID de processo nos dois roteadores
C) Igualar os temporizadores nas duas interfaces
D) Igualar a prioridade OSPF nas duas interfaces

## 142 (marque 1)
Depois da troca de um equipamento, dois vizinhos OSPF ficam parados em `EXSTART`. O ping comum entre eles funciona, e os IDs de roteador são diferentes. Qual é a causa mais provável?
A) Área diferente nas duas interfaces
B) MTU diferente nas duas interfaces
C) Prioridade diferente nas duas interfaces
D) Dead interval diferente nas duas interfaces

## 143 (marque 1)
R1 registra no log uma mensagem de `mismatched area ID` vinda da interface ligada a R2. R1 usa `network 10.0.12.0 0.0.0.3 area 0`, e R2 usa `network 10.0.12.0 0.0.0.3 area 1`. O projeto prevê uma única área, a 0. O que corrigir?
A) A área em R2, que deve ser 0
B) A curinga em R2, que deve ser 0.0.0.255
C) O ID de roteador em R2, que deve ser igual ao de R1
D) O ID de processo em R2, que deve ser igual ao de R1

## 144 (marque 1)
Cinco roteadores compartilham um segmento Ethernet com OSPF. Em R4, que não é DR nem BDR, `show ip ospf neighbor` mostra dois vizinhos em `FULL` e dois em `2WAY/DROTHER`. O que isso indica?
A) Eleição de DR ainda em andamento na rede
B) Funcionamento normal em rede broadcast
C) MTU incompatível com dois dos vizinhos
D) Falta de rotas para dois dos vizinhos

## 145 (marque 1)
Um roteador tem Loopback0 `10.255.0.7`, Loopback1 `10.255.0.3` e GigabitEthernet0/0 `192.168.200.1`, todas up/up. O OSPF é iniciado sem o comando `router-id`. Qual é o ID do roteador?
A) `192.168.200.1`
B) `10.255.0.7`
C) `0.0.0.1`
D) `10.255.0.3`

## 146 (marque 1)
Em um roteador com OSPF ativo e vizinhos em FULL, o administrador digita `router-id 1.1.1.1`. O comando `show ip ospf` continua mostrando o ID antigo. O que falta fazer, com o menor impacto?
A) Desligar e religar as interfaces OSPF com `shutdown`
B) Reiniciar o processo com `clear ip ospf process`
C) Salvar a configuração com `copy running-config startup-config`
D) Limpar a tabela de rotas com `clear ip route *`

## 147 (marque 1)
Dois roteadores novos foram configurados com o mesmo modelo, que contém `router-id 5.5.5.5`. Eles estão diretamente ligados, com mesma área, sub-rede e temporizadores, mas não formam vizinhança. Qual é a correção?
A) Definir um ID de roteador único em cada um
B) Usar um ID de processo OSPF diferente em cada um
C) Aumentar a prioridade OSPF em um dos roteadores
D) Ativar `ip ospf mtu-ignore` nas interfaces dos dois

## 148 (marque 1)
Quatro roteadores são ligados ao mesmo tempo em um segmento Ethernet. Prioridade e ID: R1, 1 e `4.4.4.4`; R2, 50 e `1.1.1.1`; R3, 50 e `2.2.2.2`; R4, 0 e `9.9.9.9`. Quem será o DR e quem será o BDR?
A) DR R3 e BDR R1
B) DR R2 e BDR R3
C) DR R4 e BDR R1
D) DR R3 e BDR R2

## 149 (marque 1)
Um segmento OSPF já tem DR e BDR eleitos, ambos com prioridade 1. O administrador liga um novo roteador com prioridade 200 no mesmo segmento. O que acontece?
A) Ele assume como BDR, e o DR atual permanece
B) Ele assume como DR, e o antigo DR passa a ser BDR
C) Ele fica sem vizinhos até que a eleição seja refeita
D) Ele entra como DROTHER, e DR e BDR não mudam

## 150 (marque 1)
R7 é um roteador modesto, ligado a um segmento Ethernet com vários vizinhos OSPF. Ele deve trocar rotas normalmente, mas nunca pode se tornar DR nem BDR. Qual configuração usar na interface?
A) `ip ospf priority 255`
B) `ip ospf priority 0`
C) `ip ospf cost 65535`
D) `ip ospf priority 1`

## 151 (marque 1)
Dois roteadores estão ligados por um cabo Ethernet direto, sem outros equipamentos no enlace. O administrador quer eliminar a eleição de DR/BDR. O que configurar nas duas interfaces?
A) `ip ospf network non-broadcast`
B) `ip ospf network broadcast`
C) `ip ospf network point-to-point`
D) `ip ospf priority 0`

## 152 (marque 1)
Em R1, a interface para R2 foi mudada para `ip ospf network point-to-point`; em R2, ela continua como broadcast. Os dois mostram o vizinho em `FULL`, mas as rotas OSPF aprendidas pelo enlace sumiram. Qual é a solução?
A) Usar o mesmo tipo de rede OSPF nos dois lados
B) Definir R2 como DR com prioridade 255
C) Aumentar o dead interval nos dois lados
D) Criar rotas estáticas para as redes que sumiram

## 153 (marque 1)
A interface de R1 tem o endereço `192.168.5.97/27`. Qual comando, dentro de `router ospf 1`, ativa o OSPF exatamente para essa sub-rede?
A) `network 192.168.5.96 0.0.0.63 area 0`
B) `network 192.168.5.64 0.0.0.31 area 0`
C) `network 192.168.5.96 0.0.0.31 area 0`
D) `network 192.168.5.96 0.0.0.15 area 0`

## 154 (marque 2)
Um roteador tem interfaces com os IPs `10.10.1.1/24`, `10.10.3.1/24`, `10.10.4.1/24` e `10.11.0.1/24`. O OSPF contém apenas `network 10.10.0.0 0.0.3.255 area 0`. Em quais interfaces o OSPF é ativado? Escolha duas.
A) Na que tem o IP `10.11.0.1`
B) Na que tem o IP `10.10.4.1`
C) Na que tem o IP `10.10.1.1`
D) Em nenhuma, pois as máscaras são /24
E) Na que tem o IP `10.10.3.1`

## 155 (marque 1)
A rede de usuários em Gi0/1 deve continuar anunciada pelo OSPF, mas a auditoria exige que nenhum hello seja enviado nela nem vizinhos sejam aceitos. Qual configuração atende?
A) `no network REDE CURINGA area 0` no processo OSPF
B) `ip ospf priority 0` na interface GigabitEthernet0/1
C) `passive-interface GigabitEthernet0/1` no processo OSPF
D) `shutdown` na interface GigabitEthernet0/1 do roteador

## 156 (marque 1)
Ao aplicar `passive-interface default` no processo OSPF de R1, todos os vizinhos caíram. O enlace com R2 fica em Gi0/0. Qual comando restabelece essa vizinhança e mantém passivas as demais interfaces?
A) `clear ip ospf process`
B) `ip ospf hello-interval 10`
C) `no passive-interface default`
D) `no passive-interface GigabitEthernet0/0`

## 157 (marque 1)
O roteador de borda R1 tem uma rota padrão estática ativa para o provedor. Os demais roteadores da área 0 devem aprender essa rota pelo OSPF. Qual comando aplicar no processo OSPF de R1?
A) `redistribute static subnets`
B) `default-information originate`
C) `passive-interface default`
D) `network 0.0.0.0 255.255.255.255 area 0`

## 158 (marque 1)
Com a banda de referência padrão do OSPF, um enlace FastEthernet e um GigabitEthernet têm custo 1. A equipe quer que o Gigabit seja preferido e que haja distinção até 10 Gb/s, com uma única mudança por roteador. O que fazer?
A) Configurar `maximum-paths 1` no OSPF de todos
B) Configurar `auto-cost reference-bandwidth 10000` em todos
C) Configurar `auto-cost reference-bandwidth 100` em todos
D) Configurar `auto-cost reference-bandwidth 1000` em todos

## 159 (marque 1)
De R1 até a LAN de R4 há dois caminhos OSPF. Por R2, os custos das interfaces de saída são 10 (R1), 10 (R2) e 1 (LAN em R4). Por R3, são 1 (R1), 15 (R3) e 1 (LAN em R4). O que mostra a tabela de R1?
A) Uma rota via R3, com `[110/17]`
B) Duas rotas, com `[110/21]` e `[110/17]`
C) Uma rota via R2, com `[110/21]`
D) Uma rota via R3, com `[110/16]`

## 160 (marque 1)
R1 tem dois enlaces Gigabit com custo 10 até R2: Gi0/0, por fibra própria, e Gi0/1, alugado. O tráfego se divide entre eles, mas o alugado deve ser usado só em contingência. O OSPF deve continuar ativo nos dois. O que configurar em Gi0/1?
A) `ip ospf cost 100`
B) `ip ospf hello-interval 30`
C) `ip ospf cost 5`
D) `ip ospf priority 0`

## 161 (marque 1)
A Loopback10 de R1 tem o endereço `10.33.0.1/24` e simula uma LAN. Os outros roteadores recebem `10.33.0.1/32` pelo OSPF. O que configurar na loopback para que o /24 seja anunciado?
A) `ip ospf network point-to-point`
B) `ip ospf network broadcast`
C) `ip ospf mtu-ignore`
D) `ip ospf prefix-suppression`

## 162 (marque 1)
Um padrão interno proíbe o comando `network` e pede que o OSPF seja ativado diretamente em cada interface. Qual comando, em modo de interface, coloca Gi0/0 no processo 1, área 0?
A) `ip ospf 1 area 0`
B) `ospf enable 1 area 0`
C) `router ospf 1 area 0`
D) `ip ospf area 0 process 1`

## 163 (marque 1)
R1 usa `router ospf 10` e R2 usa `router ospf 20`. Mesma sub-rede, mesma área, mesmos temporizadores e MTU, e IDs de roteador diferentes. Qual será o resultado?
A) A vizinhança para em 2WAY nos dois lados
B) A vizinhança só se forma após igualar os processos
C) A vizinhança chega a FULL normalmente
D) A vizinhança se forma, mas sem troca de rotas

## 164 (marque 2)
Uma ACL de entrada em uma interface Ethernet precisa liberar os pacotes OSPFv2 enviados em multicast pelos vizinhos. Quais endereços de destino devem ser permitidos? Escolha duas.
A) `224.0.0.10`
B) `224.0.0.18`
C) `224.0.0.6`
D) `224.0.0.5`
E) `224.0.0.9`

## 165 (marque 1)
Em uma interface Ethernet com OSPF, o administrador digita apenas `ip ospf hello-interval 15`. Nada mais é alterado nesse lado. Qual passa a ser o dead interval da interface?
A) 60 segundos
B) 15 segundos
C) 40 segundos
D) 45 segundos

## 166 (marque 1)
R1 tem `10.0.80.1/24`, e R2 tem `10.0.80.2/25`, no mesmo segmento Ethernet e na área 0. Eles respondem ao ping um do outro, mas não formam vizinhança OSPF. Qual é o motivo?
A) O primeiro IP da rede não pode ser usado no OSPF
B) O ping usa ICMP, que o OSPF bloqueia na interface
C) O OSPF exige máscara /30 entre dois roteadores
D) As máscaras são diferentes nas duas interfaces

## 167 (marque 1)
Em R6, `show ip ospf neighbor` traz: Neighbor ID `10.255.0.2`, Pri `1`, State `FULL/BDR`, Dead Time `00:00:35`, Address `10.0.70.2`, Interface `Gi0/1`. O que essa linha informa?
A) R6 é o BDR do segmento, com adjacência completa
B) O vizinho é o BDR do segmento, com adjacência completa
C) O endereço da interface do vizinho neste enlace é `10.255.0.2`
D) O vizinho será declarado inativo em 35 segundos, sem recurso

## 168 (marque 2)
Um analista prepara uma lista do que deve ser IGUAL nas interfaces de dois roteadores para que formem vizinhança OSPFv2 em Ethernet. Quais itens entram na lista? Escolha duas.
A) Custo da interface
B) ID do roteador
C) Número da área
D) Intervalos hello e dead
E) ID do processo

## 169 (marque 1)
Uma LAN tem dois roteadores, mas os PCs só aceitam um gateway padrão. Se o roteador configurado neles falhar, os usuários ficam sem acesso até alguém trocar o gateway. Como um protocolo de redundância de primeiro salto resolve isso?
A) Os roteadores enviam aos PCs uma tabela com rotas alternativas
B) Os roteadores compartilham um IP virtual, usado como gateway
C) Os roteadores alteram o gateway dos PCs por meio do DHCP
D) Os roteadores formam uma pilha e passam a ser um só equipamento

## 170 (marque 1)
Dois roteadores são iniciados juntos no grupo HSRP 5. R1 tem IP `10.5.0.2` e prioridade 100; R2 tem IP `10.5.0.3` e prioridade 100. Os dois se enxergam na LAN. Qual se torna o ativo?
A) Nenhum, porque falta definir as prioridades
B) R1, porque tem o menor IP na interface
C) R2, porque tem o maior IP na interface
D) R1 e R2, porque as prioridades empatam

## 171 (marque 1)
R1 (prioridade 120) era o ativo do HSRP e falhou; R2 (prioridade 100) assumiu. R1 voltou há uma hora, mas continua como standby. A equipe quer que R1 retome o papel sempre que voltar. O que configurar?
A) `standby 1 preempt` em R2
B) `standby 1 timers 1 3` em R1
C) `standby 1 preempt` em R1
D) `standby 1 priority 200` em R1

## 172 (marque 1)
Uma empresa vai usar, na mesma LAN, um roteador Cisco e um de outro fabricante como gateways redundantes. Qual protocolo escolher?
A) HSRP
B) GLBP
C) LACP
D) VRRP

## 173 (marque 1)
Uma empresa com roteadores Cisco quer que vários gateways encaminhem tráfego ao mesmo tempo para os hosts de uma única sub-rede, todos com o mesmo gateway configurado. Qual protocolo faz isso com um só grupo?
A) RSTP
B) GLBP
C) HSRP
D) VRRP

## 174 (marque 1)
Durante a troca do roteador ativo do HSRP, um analista percebe que a entrada ARP do gateway nos PCs não mudou e, mesmo assim, o tráfego passou para o novo ativo. Como isso é possível?
A) O novo ativo recebe os quadros porque os PCs os enviam em broadcast
B) O novo ativo redireciona os PCs com ICMP para o seu próprio IP
C) O novo ativo assume o mesmo MAC virtual e avisa os switches
D) O novo ativo usa o MAC físico do roteador que falhou

## 175 (marque 1)
No HSRP, R1 tem prioridade 120 e R2, 105, ambos com preempção. R1 monitora o enlace WAN com `standby 1 track 1 decrement VALOR`. Qual valor faz R2 assumir quando a WAN de R1 cair?
A) 12
B) 20
C) 5
D) 10

## 176 (marque 2)
Dois switches multicamada atendem as VLANs 10 e 20 com HSRP, um grupo por VLAN. Hoje SW1 é o ativo nos dois grupos e SW2 fica ocioso. O objetivo é dividir a carga e manter a redundância. Quais ajustes atendem? Escolha duas.
A) Remover o HSRP da VLAN 20 e usar só SW2 como gateway
B) Manter SW1 com a maior prioridade na VLAN 10
C) Igualar as prioridades nos dois grupos dos dois switches
D) Usar o mesmo IP virtual nas VLANs 10 e 20
E) Dar a SW2 a maior prioridade na VLAN 20, com preempção

## 177 (marque 1)
Na tabela ARP dos PCs, o gateway aparece com o MAC `0000.0c07.ac0a`. O que esse endereço revela?
A) O gateway usa HSRP versão 1, no grupo 10
B) O gateway usa VRRP, no grupo 10
C) O gateway usa HSRP versão 2, no grupo 10
D) O gateway usa HSRP versão 1, no grupo 100

## 178 (marque 1)
Em uma LAN, `show standby brief` mostra R1 como `Active` e R2 também como `Active` para o mesmo grupo e o mesmo IP virtual. Em ambos, o campo Standby aparece como `unknown`. Qual é a causa mais provável?
A) Os hellos do HSRP não chegam de um roteador ao outro
B) Os dois roteadores têm exatamente a mesma prioridade
C) Os dois roteadores estão com a preempção habilitada
D) Os dois roteadores têm rotas padrão para provedores distintos

## 179 (marque 2)
Um técnico acostumado ao HSRP vai operar o VRRP em roteadores Cisco. Quais características do VRRP ele deve ter em mente? Escolha duas.
A) O IP virtual pode ser o IP real de um dos roteadores
B) A preempção já vem habilitada por padrão
C) Os papéis se chamam ativo e standby
D) Um grupo aceita no máximo dois roteadores
E) Os anúncios vão para o multicast `224.0.0.102`

## 180 (marque 1)
R1 (`10.8.0.2`) e R2 (`10.8.0.3`) usam HSRP com IP virtual `10.8.0.1`. R1, o ativo, foi desligado, e R2 virou ativo corretamente. Só alguns PCs perderam o acesso à internet. O que deve ser verificado nesses PCs?
A) Se o gateway configurado é `10.8.0.2`
B) Se o gateway configurado é `10.8.0.1`
C) Se o MAC do gateway é o MAC físico de R2
D) Se o HSRP está habilitado na placa de rede

## 181 (marque 1)
Um servidor interno com IP `10.1.1.10` precisa ser acessado da internet sempre pelo endereço público `203.0.113.10`. As interfaces já estão marcadas como inside e outside. Qual comando usar?
A) `ip nat inside source static 203.0.113.10 10.1.1.10`
B) `ip nat inside source list 10 interface Gi0/0 overload`
C) `ip nat pool SERVIDOR 203.0.113.10 203.0.113.10 netmask 255.255.255.252`
D) `ip nat inside source static 10.1.1.10 203.0.113.10`

## 182 (marque 1)
Um roteador usa `ip nat inside source list 1 pool PUB`, e o pool tem cinco endereços. Os cinco primeiros usuários navegam, e os demais não. Qual mudança atende a todos sem comprar mais endereços?
A) Criar um NAT estático para cada usuário restante
B) Acrescentar `overload` ao comando
C) Reduzir a máscara do pool para `255.255.255.255`
D) Trocar a ACL 1 por uma ACL estendida nomeada

## 183 (marque 1)
Uma filial tem um único endereço público, recebido por DHCP do provedor na interface Gi0/0. Toda a rede `192.168.1.0/24`, permitida na ACL 1, deve navegar. Qual comando usar?
A) `ip nat inside source list 1 pool Gi0/0`
B) `ip nat inside source list 1 interface Gi0/0 overload`
C) `ip nat outside source list 1 interface Gi0/0 overload`
D) `ip nat inside source static 192.168.1.0 interface Gi0/0`

## 184 (marque 1)
O host `10.0.0.5` acessa o servidor web `198.51.100.80`. O roteador traduz a origem para `203.0.113.2`. Na terminologia da Cisco, o que é `203.0.113.2`?
A) Outside local
B) Inside global
C) Inside local
D) Outside global

## 185 (marque 1)
A regra de PAT e a ACL estão corretas, mas `show ip nat translations` segue vazio enquanto os usuários tentam navegar. A rota padrão existe. O que falta verificar primeiro?
A) Se o provedor tem rota de volta para a rede privada
B) Se o `ip nat pool` tem a mesma máscara da rede interna
C) Se o serviço de DHCP está ativo na interface externa do roteador
D) Se as interfaces têm `ip nat inside` e `ip nat outside`

## 186 (marque 1)
Uma empresa com um só endereço público precisa publicar um servidor web interno, `192.168.10.20`, apenas na porta 443, e manter o PAT dos usuários. O endereço da interface externa é `203.0.113.6`. Qual comando adicionar?
A) `ip nat inside source static tcp 203.0.113.6 443 192.168.10.20 443`
B) `ip nat inside source static 192.168.10.20 203.0.113.6`
C) `ip nat inside source static tcp 192.168.10.20 443 203.0.113.6 443`
D) `ip nat inside source static udp 192.168.10.20 443 203.0.113.6 443`

## 187 (marque 2)
Sobre um pool de NAT dinâmico sem overload, criado para a rede interna, quais afirmações estão corretas? Escolha duas.
A) A tradução é criada quando um host interno inicia tráfego
B) Vários hosts dividem um endereço com portas diferentes
C) Cada host interno recebe sempre o mesmo endereço público
D) Cada tradução ocupa um endereço do pool por inteiro
E) Hosts externos podem iniciar conexões a qualquer momento

## 188 (marque 1)
Um administrador tenta alterar um pool de NAT em uso, e o IOS responde que ele está em uso e não pode ser destruído. Em janela de manutenção, o que fazer antes de repetir a alteração?
A) Executar `clear ip nat translation *`
B) Executar `clear ip route *`
C) Executar `clear ip nat statistics`
D) Executar `clear arp-cache`

## 189 (marque 1)
Um roteador deve obter a hora de `10.10.10.1`, um servidor NTP de estrato 3. Após o comando `ntp server 10.10.10.1` e a sincronização, qual será o estrato do roteador?
A) 8
B) 2
C) 4
D) 3

## 190 (marque 1)
Uma rede isolada, sem internet, precisa que todos os equipamentos tenham a mesma hora. R1 deve ser a fonte, mesmo sem um servidor externo. Qual comando usar em R1?
A) `ntp peer 10.0.0.2`
B) `clock timezone BRT -3`
C) `ntp server 127.0.0.1`
D) `ntp master 5`

## 191 (marque 1)
Um roteador tem dois servidores NTP. Em `show ntp associations`, a linha de `10.1.1.1` começa com `*`, e a de `10.1.1.2`, com `+`. O que isso significa?
A) O roteador calcula a média simples dos dois, sem fonte principal
B) O roteador sincroniza com `10.1.1.1`, e `10.1.1.2` é candidato
C) O roteador sincroniza com `10.1.1.2`, e `10.1.1.1` foi descartado
D) O roteador é servidor de `10.1.1.1` e cliente de `10.1.1.2`

## 192 (marque 1)
Um roteador com `ntp server 172.16.0.10` nunca sincroniza. O ping para o servidor funciona, e os outros clientes usam esse servidor sem problemas. Há uma ACL de entrada na interface do roteador. Que tráfego ela precisa permitir?
A) UDP na porta 161
B) UDP na porta 123
C) TCP na porta 123
D) UDP na porta 514

## 193 (marque 1)
Um computador recém-ligado obtém endereço por DHCP pela primeira vez. Qual é a sequência correta das mensagens?
A) Request, Acknowledgment, Discover, Offer
B) Discover, Offer, Request, Acknowledgment
C) Discover, Request, Offer, Acknowledgment
D) Request, Offer, Discover, Acknowledgment

## 194 (marque 1)
Um usuário acessa sistemas pelo endereço IP, mas não pelo nome. O computador recebeu IP, máscara e gateway corretos por DHCP. Qual item do escopo DHCP deve ser verificado?
A) O gateway padrão
B) O servidor DNS
C) O tempo de concessão
D) A máscara de sub-rede

## 195 (marque 1)
Um servidor DHCP em Cisco IOS atende a rede `10.5.5.0/24`. Os endereços de `10.5.5.1` a `10.5.5.20` são fixos e não podem ser entregues. Qual configuração evita conflitos?
A) `network 10.5.5.21 255.255.255.0` dentro do pool
B) `ip dhcp excluded-address 10.5.5.1 10.5.5.20` em modo global
C) `default-router 10.5.5.1 10.5.5.20` dentro do pool
D) `ip dhcp excluded-address 10.5.5.1 10.5.5.20` dentro do pool

## 196 (marque 1)
Um administrador quer que `portal.empresa.example` seja apenas outro nome para `web01.empresa.example`, de modo que mudanças de IP sejam feitas em um só registro. Que tipo de registro DNS criar para `portal`?
A) PTR
B) MX
C) A
D) CNAME

## 197 (marque 2)
Em relação ao papel do DHCP e do DNS em uma rede corporativa, quais afirmações estão corretas? Escolha duas.
A) O DHCP associa endereços IP a endereços MAC no quadro
B) O DNS converte nomes de host em endereços IP
C) O DHCP distribui endereço, máscara, gateway e servidor DNS
D) O DNS entrega aos clientes o endereço do gateway padrão
E) O DHCP precisa do DNS para conceder um endereço ao cliente

## 198 (marque 1)
A equipe de operações quer que os roteadores avisem o servidor de monitoramento sobre quedas de interface e repitam o aviso até receber confirmação. Qual recurso do SNMP atende?
A) Inform
B) Trap
C) Set
D) GetNext

## 199 (marque 1)
Uma norma interna exige que o monitoramento por SNMP autentique o usuário e cifre os dados. Qual configuração cumpre a norma?
A) SNMPv3 no nível `noauth`
B) SNMPv3 no nível `auth`
C) SNMPv3 no nível `priv`
D) SNMPv2c com comunidade longa e restrita por ACL

## 200 (marque 1)
Um gerente SNMP pede o valor de uso de CPU a um switch. Que componente define a estrutura e os identificadores (OIDs) das variáveis que podem ser consultadas?
A) A NMS
B) A MIB
C) O agente SNMP
D) A string de comunidade

## 201 (marque 1)
Uma ferramenta de monitoramento só precisa ler contadores de um roteador por SNMPv2c. O acesso deve ser limitado ao servidor `10.0.0.9`, permitido na ACL 9. Qual comando usar?
A) `snmp-server host 10.0.0.9 version 2c LEITURA`
B) `snmp-server community LEITURA ro`
C) `snmp-server community LEITURA rw 9`
D) `snmp-server community LEITURA ro 9`

## 202 (marque 1)
Um roteador tem `logging host 10.0.0.8` e `logging trap warnings`. Que mensagens são enviadas ao servidor syslog?
A) Somente as de severidade 4
B) As de severidade 0 a 3
C) As de severidade 0 a 4
D) As de severidade 4 a 7

## 203 (marque 1)
O log de um roteador mostra `%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/1, changed state to down`. O que o número 5 representa?
A) A quantidade de vezes que o evento ocorreu
B) A facility que gerou a mensagem, nível local5
C) A severidade da mensagem, nível notification
D) O número da interface que mudou de estado

## 204 (marque 1)
Conectado por SSH, um técnico ativa um debug, mas nada aparece na tela dele. As mensagens são exibidas no console do equipamento. Qual comando executar na sessão SSH?
A) `logging console debugging`
B) `logging host 10.0.0.8`
C) `terminal monitor`
D) `service timestamps debug datetime`

## 205 (marque 1)
Um servidor syslog recebe mensagens de roteadores e de outros sistemas e as separa em arquivos conforme a facility. Os roteadores Cisco devem usar local4. Qual comando aplicar neles?
A) `logging trap 4`
B) `logging buffered 4`
C) `logging facility local4`
D) `logging origin-id string local4`

## 206 (marque 1)
Os clientes da VLAN 30 usam a SVI `10.30.0.1` de um switch de camada 3. O servidor DHCP está em `10.99.0.5`, em outra rede, com rota nos dois sentidos. Onde aplicar `ip helper-address 10.99.0.5`?
A) Na interface VLAN 30
B) Na interface voltada ao servidor
C) No modo de configuração global
D) Em cada porta de acesso da VLAN 30

## 207 (marque 1)
Um único servidor DHCP atende dez VLANs por meio de relay. Como ele sabe de qual escopo deve oferecer um endereço?
A) Pela tag 802.1Q, que o relay mantém no pacote até chegar ao servidor
B) Pelo TTL do pacote, que indica a distância até a VLAN do cliente
C) Pelo campo giaddr, preenchido pelo relay com o IP da interface do cliente
D) Pelo endereço MAC do cliente, que identifica a VLAN de origem

## 208 (marque 1)
O provedor entrega o endereço público por DHCP na interface Gi0/0 de um roteador Cisco. Qual comando faz a interface obter esse endereço?
A) `service dhcp`
B) `ip address dhcp`
C) `ip dhcp pool WAN`
D) `ip helper-address dhcp`

## 209 (marque 1)
Um computador com Windows configurado para DHCP mostra o endereço `169.254.33.7`, com máscara `255.255.0.0`. O cabo está ligado e o link, ativo. O que isso indica?
A) O servidor DNS não resolveu o nome do computador
B) O servidor DHCP entregou um endereço da faixa pública de testes
C) Nenhum servidor DHCP respondeu ao computador
D) O gateway padrão está desligado, mas o DHCP funcionou

## 210 (marque 1)
Um provedor limita o tráfego de um cliente a 50 Mbit/s e descarta de imediato o que passar disso, sem armazenar pacotes. Qual mecanismo de QoS é esse?
A) Shaping
B) Policing
C) Classification
D) Queuing

## 211 (marque 1)
Uma interface de 1 Gbit/s leva a um circuito contratado de 100 Mbit/s, e o provedor descarta o excedente. A empresa quer reduzir as perdas de tráfego TCP na saída do seu roteador. O que aplicar?
A) Shaping na saída, a 100 Mbit/s
B) Policing na saída, a 100 Mbit/s
C) Shaping na entrada, a 1 Gbit/s
D) Marcação EF em todo o tráfego de saída

## 212 (marque 1)
Um roteador precisa dar à voz atraso mínimo durante congestionamentos, sem deixar que ela impeça as outras classes de transmitir. Qual mecanismo de fila atende?
A) CBWFQ, com banda garantida por classe
B) FIFO, com uma única fila maior
C) LLQ, com fila de prioridade limitada
D) WRED, com descarte antecipado de pacotes

## 213 (marque 1)
Pacotes de voz devem ser marcados na camada 3 com o valor DSCP recomendado para esse tráfego. Qual é ele?
A) CoS 5, valor 5
B) EF, valor 46
C) CS0, valor 0
D) AF41, valor 34

## 214 (marque 1)
Um telefone IP e o computador ligado a ele chegam à mesma porta do switch de acesso. A empresa quer aceitar as marcações do telefone, mas não as do computador. Como se chama o ponto em que a rede passa a aceitar as marcações?
A) Domínio de colisão
B) Fila de prioridade
C) Fronteira de confiança
D) Ponto de presença

## 215 (marque 1)
Filas cheias em um roteador causam descarte de muitos fluxos TCP ao mesmo tempo, que reduzem e retomam a taxa juntos. Qual ferramenta evita isso, com descartes antecipados e seletivos?
A) LLQ
B) WRED
C) NBAR
D) Tail drop

## 216 (marque 2)
Um roteador novo ainda tem o nome padrão Router e nenhum domínio. O administrador quer gerar as chaves RSA para o SSH com `crypto key generate rsa`, sem informar um rótulo. Que comandos precisam vir antes? Escolha duas.
A) `hostname R1`
B) `enable secret SENHA`
C) `ip domain-name empresa.example`
D) `service password-encryption`
E) `ip ssh version 2`

## 217 (marque 1)
Um switch tem chaves RSA e o usuário local `admin`. As linhas VTY devem aceitar somente SSH e autenticar com esse usuário. Qual configuração das linhas atende?
A) `transport input ssh` e `login local`
B) `transport input ssh` e `login`
C) `transport output ssh` e `login local`
D) `transport input all` e `login local`

## 218 (marque 1)
Um switch de camada 2 aceita SSH a partir da própria VLAN de gerência, mas não de outras redes. A SVI de gerência tem IP e está up/up, e não há ACL. O que falta no switch?
A) O comando `ip default-gateway`
B) O comando `ip ssh version 2`
C) Um IP em cada VLAN de usuários do switch
D) Novas chaves RSA, com módulo de 4096 bits

## 219 (marque 1)
Uma equipe vai copiar imagens grandes do IOS por um servidor de arquivos e exige autenticação por usuário e transporte confiável. Entre TFTP e FTP, qual escolher e por quê?
A) FTP, que usa UDP e cifra as credenciais
B) FTP, que usa TCP e pede usuário e senha
C) TFTP, que usa UDP e cifra os arquivos
D) TFTP, que usa TCP e pede usuário e senha

## 220 (marque 1)
Um técnico quer guardar a configuração em execução de um roteador em um servidor simples, que não tem autenticação e atende na porta UDP 69. Qual comando usar?
A) `copy running-config tftp:`
B) `copy running-config ftp:`
C) `copy startup-config tftp:`
D) `copy tftp: running-config`