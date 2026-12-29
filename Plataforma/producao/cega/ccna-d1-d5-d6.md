## 1 (marque 1)
Um escritório tem 200 estações na mesma sub-rede e sofre com excesso de broadcast. O engenheiro divide a rede em duas sub-redes e precisa de um equipamento que encaminhe tráfego entre elas sem propagar os broadcasts. Qual função atende ao requisito?
A) Switch de camada 2 sem VLANs
B) Roteador ligado às duas sub-redes
C) Hub entre os dois segmentos
D) Ponto de acesso em modo bridge

## 2 (marque 1)
Um campus precisa rotear entre 12 VLANs com encaminhamento em hardware no próprio switch de distribuição, sem enviar o tráfego a um roteador externo. O que deve ser usado?
A) Switch de camada 2 com um IP de gerência
B) Switch de camada 2 com um trunk 802.1Q
C) Roteador com uma subinterface por VLAN
D) Switch multicamada com uma SVI por VLAN

## 3 (marque 1)
Uma empresa quer permitir o uso de uma rede social na porta TCP 443, mas bloquear apenas o recurso de jogos dentro dela. O firewall atual filtra só por endereço, porta e estado da conexão. Qual capacidade justifica a troca por um firewall de próxima geração?
A) Tradução de endereços de rede (NAT)
B) Visibilidade e controle de aplicações
C) Filtragem por porta de destino
D) Inspeção de estado das conexões TCP

## 4 (marque 1)
A equipe de segurança quer que pacotes que correspondam a uma assinatura de ataque sejam descartados antes de chegar ao servidor, e não apenas geradores de alerta. Qual solução atende?
A) IPS posicionado em linha com o tráfego
B) Switch com contadores de erro por porta
C) IDS que recebe uma cópia via porta SPAN
D) Servidor syslog com alertas por e-mail

## 5 (marque 1)
Qual é a função principal de um ponto de acesso sem fio em uma rede corporativa?
A) Interligar clientes 802.11 à rede Ethernet cabeada
B) Armazenar as contas usadas no login corporativo
C) Distribuir endereços IP aos clientes de cada SSID
D) Rotear pacotes entre as VLANs de cada SSID

## 6 (marque 2)
Uma rede com 150 pontos de acesso leves passa a usar uma controladora (WLC). Quais duas tarefas ficam centralizadas nela? Escolha duas.
A) Conversão do sinal de rádio em quadros no ar
B) Configuração das WLANs de todos os pontos de acesso
C) Ajuste de canal e potência dos rádios
D) Fornecimento de energia aos pontos de acesso
E) Eleição da bridge raiz da rede cabeada

## 7 (marque 2)
Em um inventário de rede, quais dois itens devem ser classificados como endpoints? Escolha duas.
A) Câmera de vigilância conectada por IP
B) Switch de acesso do andar
C) Controladora de LAN sem fio
D) Telefone IP de uma sala de reunião
E) Roteador de borda da filial

## 8 (marque 1)
Qual afirmação descreve corretamente o papel de um servidor em uma rede cliente-servidor?
A) Aprende endereços MAC para decidir a porta de saída
B) Fornece energia elétrica aos dispositivos pelo cabo de dados
C) Encaminha pacotes entre redes usando a tabela de rotas
D) Oferece um serviço e responde às requisições dos clientes

## 9 (marque 1)
Um novo ponto de acesso exige até 25 W no dispositivo e será alimentado pelo cabo de rede. Qual é o padrão PoE mínimo que a porta do switch deve suportar?
A) IEEE 802.3af (PoE)
B) IEEE 802.1X
C) IEEE 802.3at (PoE+)
D) IEEE 802.3bt Tipo 4

## 10 (marque 1)
Em um switch PoE, os primeiros 20 telefones IP ligam normalmente, mas o 21º não recebe energia, embora tenha link em outra porta com fonte própria. O `show power inline` mostra quase nada na coluna Remaining. Qual é a causa mais provável?
A) O orçamento de energia do switch se esgotou
B) O cabo do telefone passou do limite de MTU
C) A porta foi colocada em modo trunk
D) O telefone está na VLAN de voz incorreta

## 11 (marque 1)
Um switch de camada 2 sem VLANs adicionais tem oito PCs, um em cada porta, todos em full-duplex. Quantos domínios de colisão e de broadcast existem?
A) 8 de colisão e 1 de broadcast
B) 1 de colisão e 1 de broadcast
C) 1 de colisão e 8 de broadcast
D) 8 de colisão e 8 de broadcast

## 12 (marque 1)
Uma empresa de porte médio, em um único prédio, quer uma rede hierárquica, mas não tem escala nem orçamento para uma camada de núcleo dedicada. Qual arquitetura é a mais adequada?
A) Spine-leaf, com dois spines
B) Malha completa entre os switches de acesso
C) Três camadas, com núcleo dedicado
D) Duas camadas, com núcleo colapsado

## 13 (marque 2)
Em um campus de três camadas, quais duas funções são típicas da camada de distribuição? Escolha duas.
A) Aplicar políticas e roteamento entre VLANs
B) Agregar os enlaces dos switches de acesso
C) Alimentar telefones e câmeras por PoE
D) Interligar todos os blocos do campus em alta velocidade
E) Conectar diretamente os computadores dos usuários

## 14 (marque 2)
Um data center com tráfego intenso entre servidores precisa de latência previsível, com o mesmo número de saltos entre quaisquer racks. Quais duas características de conexão pertencem à arquitetura spine-leaf? Escolha duas.
A) Os servidores se conectam aos switches leaf
B) Cada leaf se conecta a todos os spines
C) Os servidores se conectam diretamente aos spines
D) Os switches leaf se conectam entre si em anel
E) Os spines formam uma malha completa entre si

## 15 (marque 1)
Uma empresa tem seis unidades e quer que cada uma tenha circuito WAN direto com todas as outras. Quantos circuitos ponto a ponto são necessários?
A) 30
B) 15
C) 5
D) 6

## 16 (marque 1)
Um consultório com cinco funcionários precisa de internet, Wi-Fi e algumas portas cabeadas, com o menor custo e sem equipe de TI. O que caracteriza a solução SOHO típica?
A) Um equipamento único com roteador, switch, firewall e AP
B) Um par de switches de núcleo com gateways redundantes
C) Uma WLC dedicada administrando pontos de acesso leves
D) Um fabric spine-leaf com enlaces ópticos entre os switches

## 17 (marque 1)
Uma loja virtual triplica o tráfego por três dias ao ano. A direção não quer comprar servidores que ficarão ociosos no restante do tempo. Qual vantagem da nuvem sobre a infraestrutura local atende a esse caso?
A) Fim da responsabilidade do cliente pela segurança
B) Eliminação da necessidade de conexão WAN
C) Controle físico total sobre os servidores
D) Elasticidade com pagamento conforme o uso

## 18 (marque 1)
Um backbone de 8 km entre dois prédios precisa operar a 10 Gbps. Qual meio físico deve ser escolhido?
A) Par trançado Cat 6A com portas 10GBASE-T
B) Fibra multimodo OM4 com ópticas 10GBASE-SR
C) Cabo twinax com conectores SFP+ integrados
D) Fibra monomodo com ópticas 10GBASE-LR

## 19 (marque 2)
Quais duas características pertencem à fibra monomodo, em comparação com a multimodo? Escolha duas.
A) Núcleo mais fino, próximo de 9 micrômetros
B) Vários caminhos de luz no mesmo núcleo
C) Transmissão de sinais elétricos
D) Núcleo de 50 ou 62,5 micrômetros
E) Alcance maior, de vários quilômetros

## 20 (marque 1)
Um PC a 130 metros do switch, ligado por cabo Cat 6 contínuo, apresenta link instável em 1000BASE-T. Qual é a causa mais provável?
A) O switch exige fibra para qualquer link de 1 Gbps
B) O cabo ultrapassa o limite de 100 metros do par trançado
C) O PC precisa de cabo cruzado para falar com o switch
D) O Cat 6 suporta apenas velocidades de até 100 Mbps

## 21 (marque 1)
Quatro estações estão ligadas a um hub Ethernet antigo. Como funciona o acesso ao meio nesse segmento?
A) Full-duplex, com passagem de token entre estações
B) Full-duplex, com um domínio de colisão por porta
C) Half-duplex, com CSMA/CD para lidar com colisões
D) Half-duplex, com CSMA/CA e quadros de confirmação

## 22 (marque 1)
Dois switches antigos, sem Auto-MDIX, serão interligados por portas 100BASE-TX. Qual cabo deve ser usado?
A) Cabo serial DTE/DCE
B) Cabo cruzado (crossover)
C) Cabo direto (straight-through)
D) Cabo de console (rollover)

## 23 (marque 1)
Um técnico compara um enlace Ethernet ponto a ponto entre switch e servidor com um segmento de meio compartilhado. Qual vantagem o enlace ponto a ponto oferece?
A) Transmitir e receber ao mesmo tempo, sem colisões
B) Impedir que quadros de broadcast sejam enviados
C) Ampliar o domínio de colisão para mais estações
D) Dispensar endereços MAC nos quadros enviados

## 24 (marque 1)
Um enlace de 100 Mbps funciona, mas está lento. Em um lado, `show interfaces` mostra Half-duplex e muitas late collisions; no outro, Full-duplex e erros de CRC. Qual é o problema?
A) Divergência de duplex entre as pontas
B) Divergência de velocidade entre as pontas
C) VLAN nativa diferente entre as pontas
D) Endereço IP duplicado entre as pontas

## 25 (marque 1)
Um administrador fixou `speed 100` e `duplex full` em um servidor, desativando a autonegociação. A porta do switch Cisco continua em automático. Qual resultado é esperado no switch?
A) Porta em estado err-disabled
B) 100 Mbps em half-duplex
C) 100 Mbps em full-duplex
D) 10 Mbps em half-duplex

## 26 (marque 1)
Uma porta mostra contadores de input errors e CRC crescendo, sem nenhuma colisão, com as duas pontas em full-duplex a 1 Gbps. O que deve ser investigado primeiro?
A) Excesso de estações no segmento
B) Escopo DHCP sem endereços
C) Cabo danificado ou interferência
D) Tabela de rotas incompleta

## 27 (marque 1)
Uma interface de switch está como `down/down (notconnect)`. O cabo é bom, uma ponta foi fixada em 100 Mbps e a outra em 1000 Mbps. O que resolve o problema?
A) Trocar o modo da porta de access para trunk
B) Executar `no shutdown` na interface do switch
C) Ajustar as duas pontas para a mesma velocidade
D) Aumentar o MTU para 9000 nas duas interfaces

## 28 (marque 1)
No `show interfaces` de uma porta, o que os contadores runts e giants indicam?
A) Quadros de broadcast e de multicast recebidos
B) Colisões precoces e colisões tardias no segmento
C) Quadros menores e maiores que o tamanho permitido
D) Pacotes perdidos e pacotes duplicados pelo roteador

## 29 (marque 2)
Quais duas funções são oferecidas pelo TCP, mas não pelo UDP? Escolha duas.
A) Verificação de erros por checksum
B) Controle de fluxo por janela deslizante
C) Retransmissão de segmentos perdidos
D) Identificação da aplicação por portas
E) Escolha do melhor caminho entre redes

## 30 (marque 1)
Uma aplicação de voz em tempo real tolera pequenas perdas, mas não atrasos causados por retransmissão. Qual protocolo de transporte é mais adequado?
A) ARP, por funcionar sem estabelecer sessão
B) UDP, por não retransmitir nem exigir conexão
C) ICMP, por usar mensagens curtas de controle
D) TCP, por garantir a entrega em ordem

## 31 (marque 1)
Uma captura mostra o cliente enviando um segmento SYN ao servidor na porta 443, que está aberta. Qual é a próxima mensagem esperada na abertura da conexão TCP?
A) SYN-ACK enviado pelo servidor
B) RST enviado pelo servidor
C) ACK enviado pelo cliente
D) FIN enviado pelo cliente

## 32 (marque 2)
Um administrador revisa regras de firewall e precisa identificar os serviços que dependem do TCP. Quais dois funcionam sobre TCP? Escolha duas.
A) Telnet, na porta 23
B) DHCP, nas portas 67 e 68
C) TFTP, na porta 69
D) SNMP, na porta 161
E) SSH, na porta 22

## 33 (marque 1)
Durante um download, o receptor passa a anunciar uma janela TCP cada vez menor, até zero. O que o emissor deve fazer?
A) Pausar o envio até a janela voltar a abrir
B) Trocar o transporte para UDP nessa sessão
C) Encerrar a sessão e abrir outra em nova porta
D) Reenviar todos os segmentos já confirmados

## 34 (marque 1)
Um host tem o endereço 172.16.45.130/21. Qual é o endereço de broadcast da sua sub-rede?
A) 172.16.47.255
B) 172.16.63.255
C) 172.16.45.255
D) 172.16.48.255

## 35 (marque 1)
Uma sub-rede deve comportar 500 hosts com o menor desperdício de endereços. Qual máscara usar?
A) 255.255.252.0
B) 255.255.255.128
C) 255.255.255.0
D) 255.255.254.0

## 36 (marque 1)
A rede 192.168.10.0/24 precisa ser dividida em seis sub-redes de mesmo tamanho, cada uma com pelo menos 25 hosts. Qual prefixo atende?
A) /29
B) /28
C) /26
D) /27

## 37 (marque 2)
Quais dois endereços podem ser atribuídos a hosts da sub-rede 172.20.8.0/22? Escolha duas.
A) 172.20.10.255
B) 172.20.9.0
C) 172.20.8.0
D) 172.20.12.1
E) 172.20.11.255

## 38 (marque 1)
Um provedor quer usar o mínimo de endereços IPv4 em enlaces roteados ponto a ponto entre roteadores Cisco que suportam a RFC 3021. Qual prefixo deve ser usado?
A) /29
B) /31
C) /32
D) /30

## 39 (marque 1)
Um técnico digita `ip address 192.168.5.96 255.255.255.224` em uma interface de roteador e recebe a mensagem `Bad mask /27 for address 192.168.5.96`. Por quê?
A) O comando exige a máscara em formato curinga
B) O endereço é o identificador da própria sub-rede
C) A máscara 255.255.255.224 não existe em IPv4
D) O endereço já está em uso por outro equipamento

## 40 (marque 1)
Um engenheiro aplica VLSM em 192.168.50.0/24, do início ao fim e da maior para a menor sub-rede: A com 100 hosts, B com 50 hosts e C com 20 hosts. Qual será a sub-rede C?
A) 192.168.50.192/27
B) 192.168.50.128/27
C) 192.168.50.192/28
D) 192.168.50.160/27

## 41 (marque 1)
O host A é 10.10.10.20/25, com gateway 10.10.10.1. O host B, na mesma VLAN, é 10.10.10.150/24. Como o host A tenta enviar um pacote para B?
A) Descarta o pacote sem transmitir
B) Faz ARP diretamente pelo IP de B
C) Envia o quadro como broadcast
D) Envia o quadro ao MAC do gateway

## 42 (marque 1)
A interface G0/0 de um roteador usa 10.1.1.1/16. Ao configurar 10.1.200.1/24 na G0/1, o IOS recusa o comando e informa sobreposição com a G0/0. Qual ajuste resolve, mantendo a G0/0 como está?
A) Usar 10.1.0.1/16 na G0/1
B) Usar 10.1.200.1/25 na G0/1
C) Usar 10.1.255.1/30 na G0/1
D) Usar 10.2.200.1/24 na G0/1

## 43 (marque 1)
Após configurar um endereço IPv4 correto na G0/1 de um roteador novo, `show ip interface brief` exibe o status `administratively down`. Qual comando falta na interface?
A) `no shutdown`
B) `switchport`
C) `ip routing`
D) `duplex full`

## 44 (marque 2)
Quais dois endereços são privados segundo a RFC 1918? Escolha duas.
A) 10.255.0.1
B) 172.31.200.5
C) 172.32.10.5
D) 192.169.1.1
E) 169.254.10.1

## 45 (marque 1)
Duas empresas diferentes usam internamente a rede 192.168.1.0/24 sem que isso cause conflito na internet. Por que isso é possível?
A) O DNS diferencia as duas redes pelo nome do domínio
B) Os roteadores da internet diferenciam pelo endereço MAC
C) Os provedores reservam um bloco privado por cliente
D) Endereços privados não são roteados na internet pública

## 46 (marque 1)
Duas empresas serão unidas por uma VPN, e ambas usam 10.0.0.0/24 em suas redes locais. Qual problema do endereçamento privado aparece aqui?
A) Bloqueio de endereços privados pela VPN
B) Sobreposição de endereços entre as redes
C) Expiração do bloco privado das empresas
D) Falta de endereços públicos para os hosts

## 47 (marque 1)
Um roteador tem endereços IPv6 nas duas interfaces e responde a ping, mas não encaminha pacotes IPv6 entre elas. Qual comando global está faltando?
A) `ip routing`
B) `ipv6 unicast-routing`
C) `ipv6 enable`
D) `ipv6 address autoconfig`

## 48 (marque 1)
Qual é a forma abreviada correta de 2001:0db8:0000:0000:0a00:0000:0000:0001?
A) 2001:db8::a00::1
B) 2001:db8:0:a00::1
C) 2001:db8::a00:0:0:1
D) 2001:db8::a:0:0:1

## 49 (marque 1)
Uma organização recebeu o prefixo 2001:db8:40::/48 e usará /64 em todas as LANs. Quantas sub-redes pode criar?
A) 256
B) 16
C) 65.536
D) 4.096

## 50 (marque 1)
Um enlace entre dois roteadores precisa apenas de comunicação IPv6 local, sem endereço global. Qual comando de interface gera somente o endereço link-local?
A) `ipv6 enable`
B) `ipv6 address dhcp`
C) `ipv6 address 2001:db8:1::1/64`
D) `ipv6 address autoconfig`

## 51 (marque 1)
Um administrador quer que a interface G0/0 forme a parte de host a partir do próprio MAC no prefixo 2001:db8:10:1::/64. Qual comando deve usar?
A) `ipv6 address 2001:db8:10:1::/64 eui-64`
B) `ipv6 address fe80::1 link-local`
C) `ipv6 address 2001:db8:10:1::/64 anycast`
D) `ipv6 address 2001:db8:10:1::1/64`

## 52 (marque 1)
Uma interface tem o MAC 5254.00AB.12CD. Qual será o identificador de interface gerado pelo EUI-64 modificado?
A) 5254:00ff:feab:12cd
B) 5054:00ff:feab:12cd
C) 5054:00ab:fffe:12cd
D) 5354:00ff:feab:12cd

## 53 (marque 1)
Uma empresa quer endereços IPv6 para sistemas internos que nunca devem ser acessados pela internet, mas que precisam ser roteados entre suas filiais. Qual tipo usar?
A) Unique local (fc00::/7)
B) Multicast (ff00::/8)
C) Link-local (fe80::/10)
D) Global unicast (2000::/3)

## 54 (marque 1)
Um engenheiro nota que as interfaces G0/0 e G0/1 do mesmo roteador usam o endereço fe80::1. Isso é um problema?
A) Não, pois o roteador ignora o link-local no encaminhamento
B) Não, pois o link-local só precisa ser único em cada enlace
C) Sim, pois todo IPv6 deve ser único no roteador inteiro
D) Sim, pois fe80::1 é reservado para a interface loopback

## 55 (marque 1)
Três servidores DNS em cidades diferentes anunciam o mesmo endereço IPv6. Cada cliente é atendido pelo mais próximo segundo o roteamento. Que tipo de endereçamento é esse?
A) Broadcast
B) Anycast
C) Multicast
D) Unique local

## 56 (marque 1)
Um host IPv6 envia uma solicitação de roteador (Router Solicitation) ao entrar na rede. Para qual endereço de destino?
A) ff02::2
B) ff02::1:2
C) ff02::5
D) ff02::1

## 57 (marque 2)
Quais duas afirmações sobre endereços IPv6 multicast estão corretas? Escolha duas.
A) Podem ser a origem de um pacote
B) Substituem as funções do broadcast
C) Entregam só ao nó mais próximo
D) Começam com o prefixo ff00::/8
E) Exigem um servidor DHCPv6 na rede

## 58 (marque 1)
O host A quer descobrir o MAC do vizinho 2001:db8:1::ab:cdef no mesmo enlace. Para qual tipo de endereço envia a Neighbor Solicitation?
A) Unicast global do gateway, 2001:db8:1::1
B) Multicast de nó solicitado, ff02::1:ffab:cdef
C) Broadcast de camada 3, 255.255.255.255
D) Multicast de todos os roteadores, ff02::2

## 59 (marque 1)
Um usuário do Windows não acessa sites pelo nome. O suporte quer ver, em um único comando, os servidores DNS, o servidor DHCP e o endereço MAC da placa. Qual comando usar?
A) `netstat -r`
B) `ipconfig`
C) `ipconfig /all`
D) `ipconfig /flushdns`

## 60 (marque 1)
Em uma distribuição Linux atual, sem o pacote net-tools, qual comando mostra os endereços IP e o estado das interfaces?
A) `ip route show`
B) `ip addr show`
C) `ifconfig -a`
D) `ipconfig /all`

## 61 (marque 1)
Um analista precisa descobrir o gateway padrão de um Mac pelo Terminal. Qual comando apresenta essa informação?
A) `route print`
B) `ifconfig en0`
C) `netstat -rn`
D) `ip route show`

## 62 (marque 1)
Um PC com Windows configurado para DHCP exibe o endereço 169.254.77.12, máscara 255.255.0.0 e nenhum gateway. O que isso indica?
A) O PC tem o mesmo IP de outro host da rede
B) O PC não recebeu resposta de um servidor DHCP
C) O PC recebeu um endereço privado da RFC 1918
D) O PC está sem servidor DNS na configuração

## 63 (marque 1)
Três pontos de acesso próximos usam a faixa de 2,4 GHz com canais de 20 MHz. Qual plano de canais evita sobreposição entre eles?
A) 1, 2 e 3
B) 1, 6 e 11
C) 1, 4 e 7
D) 6, 8 e 11

## 64 (marque 1)
Uma rede de alta densidade em um auditório sofre interferência em 2,4 GHz. Todos os notebooks suportam as duas faixas. Por que migrar para 5 GHz ajuda?
A) Os rádios de 5 GHz operam em full-duplex
B) O sinal de 5 GHz atravessa melhor as paredes
C) Há mais canais sem sobreposição para reutilizar
D) O sinal de 5 GHz alcança distâncias maiores

## 65 (marque 1)
O que é o SSID em uma rede sem fio?
A) O nome que identifica a WLAN para os usuários
B) O endereço MAC do rádio que atende a célula
C) O número do canal no qual o AP transmite
D) A chave usada para cifrar o tráfego dos clientes

## 66 (marque 1)
Para reduzir o risco, um gerente propõe apenas ocultar o SSID corporativo. O que o analista deve responder?
A) Ocultar basta, pois sem o nome não há como associar
B) Ocultar basta se o canal também for trocado sempre
C) Ocultar não protege; é preciso cifrar e autenticar
D) Ocultar só funciona junto de criptografia WEP ativa

## 67 (marque 1)
Um cliente recebe sinal de -60 dBm, e o ruído no local é de -85 dBm. Qual é a relação sinal-ruído (SNR)?
A) 145 dB
B) 25 dB
C) 1,4 dB
D) 85 dB

## 68 (marque 1)
Medidas de rádio mostram que duas redes Wi-Fi de 2,4 GHz usam o mesmo canal, no mesmo andar. Qual é o efeito para os clientes?
A) Recebem IPs duplicados dos dois pontos de acesso
B) Somam a banda dos dois APs automaticamente
C) Perdem a criptografia por compartilhar o canal
D) Disputam o mesmo tempo de transmissão no canal

## 69 (marque 1)
Um datacenter quer executar vários sistemas operacionais diferentes, isolados, no mesmo servidor físico, com o hipervisor instalado direto no hardware. O que atende?
A) Hipervisor tipo 2, com máquinas virtuais
B) Motor de contêineres em um host Linux
C) Hipervisor tipo 1, com máquinas virtuais
D) Instâncias de VRF em um roteador físico

## 70 (marque 1)
Por que contêineres costumam iniciar mais rápido e consumir menos recursos que máquinas virtuais?
A) Executam em hardware físico dedicado a cada um
B) Compartilham o kernel do sistema hospedeiro
C) Dispensam qualquer isolamento entre aplicações
D) Usam um hipervisor exclusivo por aplicação

## 71 (marque 1)
Um provedor atende dois clientes que usam a mesma rede 10.1.1.0/24 no mesmo roteador físico. Como manter os dois separados sem comprar outro equipamento?
A) Criar uma VLAN para cada cliente
B) Criar uma VRF para cada cliente
C) Criar uma ACL para cada cliente
D) Criar uma loopback para cada cliente

## 72 (marque 1)
Um servidor físico tem uma placa de rede ligada ao switch e hospeda VMs em três VLANs diferentes. Como a porta do switch físico normalmente deve ser configurada?
A) Acesso na VLAN de gerência
B) Porta roteada com um endereço IP
C) Acesso com a VLAN de voz ativada
D) Trunk 802.1Q com as três VLANs

## 73 (marque 2)
Quais dois benefícios a virtualização de servidores traz em relação a um servidor físico por aplicação? Escolha duas.
A) Eliminação do host como ponto de falha
B) Migração de cargas entre hosts físicos
C) Desempenho sempre acima do servidor físico
D) Melhor uso da CPU e da memória do hardware
E) Fim da necessidade de licenciar sistemas

## 74 (marque 1)
Um switch com a tabela MAC vazia recebe na porta 1 um quadro unicast do host A para o host B. O que ele faz?
A) Guarda o quadro e envia um ARP para descobrir a porta de B
B) Encaminha o quadro ao gateway padrão configurado no switch
C) Aprende o MAC de B na porta 1 e descarta o quadro original
D) Aprende o MAC de A na porta 1 e inunda as demais da VLAN

## 75 (marque 1)
O host C foi desligado há dez minutos, sem que a porta do switch caísse, pois há um hub no meio. O switch Catalyst usa os valores padrão. O que aconteceu com a entrada do MAC de C?
A) Foi removida após 300 segundos sem tráfego
B) Permanece por quatro horas, como no ARP
C) Permanece até que o switch seja reiniciado
D) Foi convertida em entrada estática na porta

## 76 (marque 1)
Um switch recebe na porta 3 um quadro com destino ao host D, e a tabela MAC indica que D também está na porta 3. Qual é a ação?
A) Desativar a porta 3 por violação
B) Filtrar o quadro, sem encaminhá-lo
C) Inundar o quadro nas outras portas
D) Reenviar o quadro pela porta 3

## 77 (marque 2)
Quais dois tipos de quadro um switch inunda por padrão em todas as portas da mesma VLAN, exceto a de entrada? Escolha duas.
A) Unicast com destino ausente da tabela MAC
B) Broadcast, com destino ffff.ffff.ffff
C) Unicast com destino já aprendido em outra porta
D) Quadro com erro detectado no campo FCS
E) Unicast com destino na própria porta de entrada

## 78 (marque 1)
Um servidor é trocado da porta G1/0/5 para a G1/0/9 do mesmo switch e logo envia tráfego. O que ocorre com a tabela de endereços MAC?
A) O servidor precisa trocar de IP para ser aprendido
B) A entrada passa a apontar para a G1/0/9
C) O MAC fica associado às duas portas na VLAN
D) A entrada antiga bloqueia o tráfego até expirar

## 79 (marque 1)
Um switch opera em modo store-and-forward. O que ele faz antes de encaminhar cada quadro?
A) Lê só o MAC de destino e já inicia o envio
B) Lê os primeiros 64 bytes e inicia o envio
C) Recebe o quadro inteiro e reduz o TTL em um
D) Recebe o quadro inteiro e verifica o FCS

## 80 (marque 1)
Um técnico conecta por engano um notebook comum a uma porta PoE de um switch Cisco em modo automático. Por que a placa de rede não é danificada?
A) O notebook devolve ao switch a energia que não utiliza
B) O switch só libera energia após detectar um dispositivo PoE
C) O switch entrega sempre a menor potência, de 4 watts
D) O cabo de par trançado bloqueia a tensão contínua do PoE

## 81 (marque 1)
Um roteador roda uma versão de IOS XE com uma falha conhecida no serviço web. Um pesquisador publica um script que aproveita essa falha para criar um usuário administrador. Na terminologia de segurança, como o script é classificado?
A) Ameaça
B) Exploit
C) Vulnerabilidade
D) Mitigação

## 82 (marque 1)
Um aviso de segurança informa uma falha crítica no servidor HTTP/HTTPS do IOS XE. A correção só poderá ser instalada em duas semanas, e a equipe administra os switches apenas por SSH. Qual ação reduz o risco de imediato com menor impacto?
A) Ativar `service password-encryption` em cada switch
B) Desativar os servidores HTTP e HTTPS nos switches
C) Desligar todos os switches até a janela de atualização
D) Trocar as senhas de todos os administradores locais

## 83 (marque 1)
Funcionários digitam corretamente o endereço do banco no navegador, mas chegam a uma página falsa porque as respostas de DNS foram adulteradas. Que tipo de ataque ocorreu?
A) Spear phishing
B) Vishing
C) Tailgating
D) Pharming

## 84 (marque 1)
O link de Internet de uma empresa satura com grandes respostas de DNS vindas de centenas de servidores públicos. Nenhum host interno fez essas consultas. O que explica o tráfego?
A) Consultas foram enviadas a esses servidores com o IP de origem falsificado da empresa
B) A tabela MAC do switch de acesso transbordou e ele passou a inundar quadros
C) Um atacante interno esgotou os endereços do pool de DHCP da rede local
D) Um invasor testa senhas em sequência contra o servidor DNS da empresa

## 85 (marque 1)
Um servidor web para de aceitar clientes. A análise mostra milhares de conexões TCP em estado SYN-RECEIVED, vindas de origens que nunca enviam o ACK final. Qual recurso o ataque está esgotando?
A) O número de tentativas de login permitido por conta de usuário
B) O conjunto de endereços IP disponíveis no servidor DHCP
C) A tabela de endereços MAC do switch em que o servidor está
D) A capacidade do servidor de manter conexões semiabertas

## 86 (marque 2)
Os logs de um roteador acessível pela Internet mostram milhares de tentativas de login por SSH, com senhas diferentes para o usuário `admin`. Quais medidas mitigam diretamente esse ataque de força bruta? Escolha duas.
A) Aumentar o tempo de inatividade das linhas VTY
B) Exibir um banner com o modelo do equipamento
C) Aceitar SSH somente a partir da rede de gerência
D) Ativar `service password-encryption` no roteador
E) Bloquear logins por um tempo após falhas seguidas

## 87 (marque 1)
Pessoas sem autorização têm entrado no datacenter logo atrás de funcionários que abrem a porta com crachá. Qual controle físico impede melhor essa prática?
A) Câmera com gravação apontada para a porta do datacenter
B) Crachá com senha mais longa cadastrada no leitor da porta
C) Antecâmara com duas portas intertravadas, uma pessoa por vez
D) Firewall entre a rede do datacenter e a rede dos usuários

## 88 (marque 1)
Uma empresa quer que TODOS os empregados reconheçam e denunciem phishing no dia a dia, por meio de cartazes, lembretes curtos e campanhas simuladas periódicas. Que elemento do programa de segurança isso representa?
A) Treinamento técnico por função
B) Controle de acesso físico
C) Contabilização de AAA
D) Conscientização dos usuários

## 89 (marque 1)
Um switch de acesso fica em um armário destrancado no corredor. Senhas fortes e SSH já estão configurados. Por que o risco continua alto?
A) O switch divulga sua configuração inteira por CDP a quem se conectar
B) As senhas fortes deixam de valer em portas de acesso configuradas sem tronco
C) O SSH transmite a senha em texto claro quando o usuário está no mesmo andar
D) Quem tem acesso físico pode usar a recuperação de senha pela console

## 90 (marque 1)
A configuração de um roteador contém `enable password Lab123` e `enable secret Forte#987`. O que ocorre quando um administrador digita `enable`?
A) Somente `Forte#987` é aceita
B) Somente `Lab123` é aceita
C) As duas são pedidas, uma após a outra
D) Qualquer uma das duas é aceita

## 91 (marque 1)
Um técnico aplicou `service password-encryption` e afirma que as senhas de linha agora estão protegidas mesmo que o arquivo de configuração vaze. Qual é a avaliação correta?
A) Ele está certo: as senhas de linha passam a ser hashes SHA-256 com salt
B) Ele está errado: o comando só cifra a senha do `enable secret`
C) Ele está certo, desde que o arquivo não seja copiado por TFTP
D) Ele está errado: o tipo 7 é reversível e só evita a leitura casual

## 92 (marque 1)
Um roteador tem `username ana secret S3nha!` e, em `line vty 0 4`, os comandos `password cisco` e `login`. Sem servidor AAA, a empresa quer que cada administrador entre com seu próprio usuário. O que deve mudar nas linhas VTY?
A) Trocar `login` por `no login`
B) Trocar `login` por `login local`
C) Acrescentar `password S3nha!` às linhas
D) Acrescentar `privilege level 15` às linhas

## 93 (marque 1)
Um administrador esqueceu uma sessão de console aberta e outra pessoa alterou o roteador horas depois. A linha tem `exec-timeout 0 0`. Que configuração encerra a sessão após 5 minutos sem atividade?
A) `no exec-timeout`
B) `exec-timeout 0 5`
C) `logging synchronous`
D) `exec-timeout 5 0`

## 94 (marque 1)
A política interna exige que o segredo do modo privilegiado seja guardado com scrypt (tipo 9) em um roteador IOS XE. Qual comando atende à exigência a partir da senha em texto claro?
A) `enable password 7 SENHA`
B) `enable algorithm-type sha256 secret SENHA`
C) `enable algorithm-type scrypt secret SENHA`
D) `enable secret 9 SENHA`

## 95 (marque 2)
Um switch usa `line vty 0 4` com `login local` e `transport input ssh`. As linhas VTY 5 a 15 ainda têm `login` com senha compartilhada e aceitam Telnet. Quais ações deixam TODAS as linhas remotas no padrão das cinco primeiras? Escolha duas.
A) Aplicar `transport input ssh` em `line vty 5 15`
B) Aplicar `login local` em `line vty 5 15`
C) Aplicar `transport output ssh` em `line vty 5 15`
D) Aplicar `service password-encryption` no modo global
E) Aplicar `login local` em `line console 0`

## 96 (marque 1)
João entra por SSH com seu usuário local e cai no prompt `R1>`. A política quer que ele chegue direto ao modo privilegiado, sem conhecer o `enable secret`. A linha usa `login local`. O que configurar?
A) `enable secret level 15 SENHA` no modo global
B) `username joao privilege 1 secret SENHA`
C) `username joao privilege 15 secret SENHA`
D) `no enable secret` no modo de configuração global

## 97 (marque 1)
Uma empresa vai exigir autenticação multifator na VPN. Qual combinação realmente atende ao conceito de MFA?
A) Token físico e PIN
B) Senha longa trocada a cada 30 dias
C) Senha e pergunta secreta
D) Impressão digital e reconhecimento facial

## 98 (marque 1)
Ao vencer o prazo, usuários trocam a senha por outra e, no mesmo dia, voltam à original. Que elemento da política de senhas corrige esse comportamento?
A) Exigência de maiúsculas, números e símbolos
B) Histórico de senhas aliado a uma idade mínima
C) Redução do prazo de expiração de 90 para 30 dias
D) Bloqueio da conta após cinco tentativas erradas

## 99 (marque 1)
Para substituir a senha compartilhada na autenticação de notebooks à rede, a equipe adotará certificados digitais. O que permite ao servidor confiar no certificado apresentado por um notebook?
A) A assinatura de uma autoridade certificadora em que o servidor confia
B) O envio da chave privada do notebook ao servidor durante a conexão
C) Uma senha idêntica gravada no certificado e na base do servidor
D) O endereço MAC do notebook registrado na tabela do switch de acesso

## 100 (marque 2)
Um gestor quer trocar senhas por leitura de impressão digital em salas técnicas. Quais limitações da biometria a equipe deve apresentar? Escolha duas.
A) O método só funciona para usuários remotos por VPN
B) Uma característica física vazada não pode ser trocada
C) O sensor pode aceitar ou recusar pessoas por engano
D) O usuário precisa memorizar um código longo
E) A digital conta como algo que a pessoa possui

## 101 (marque 1)
A política exige que toda nova senha local criada em um roteador IOS tenha pelo menos 12 caracteres, com o próprio equipamento recusando as menores. Qual comando global faz isso?
A) `enable secret level 12 SENHA`
B) `security passwords min-length 12`
C) `service password-encryption`
D) `login block-for 120 attempts 3 within 60`

## 102 (marque 1)
Vendedores trabalham em hotéis e residências e precisam acessar sistemas internos a partir do notebook, por redes que a empresa não controla. Qual solução é a mais adequada?
A) Circuito MPLS contratado para cada vendedor
B) VPN site a site entre a matriz e cada hotel visitado
C) VPN de acesso remoto com cliente no notebook
D) Túnel GRE do notebook até o roteador da matriz

## 103 (marque 1)
Um projeto de VPN IPsec exige que o conteúdo dos pacotes seja ilegível na Internet, além de íntegro e autenticado. Qual protocolo do IPsec deve ser usado?
A) IKE
B) GRE
C) ESP
D) AH

## 104 (marque 1)
Dois roteadores formam uma VPN IPsec site a site pela Internet. Os hosts usam endereços privados, e os cabeçalhos IP originais devem ficar ocultos. Qual modo do IPsec atende ao requisito?
A) Modo tronco, que marca os quadros com 802.1Q
B) Modo transporte, que cifra só a carga do pacote
C) Modo túnel, que cifra o pacote original inteiro
D) Modo agressivo, que usa menos mensagens na fase 1

## 105 (marque 1)
Matriz e filial precisam trocar rotas por OSPF, com vizinhança por multicast, através da Internet e com tráfego cifrado. Um túnel IPsec puro com crypto map não formou a adjacência. Qual abordagem clássica resolve?
A) IPsec com AH
B) GRE sem IPsec
C) VPN de acesso remoto
D) GRE sobre IPsec

## 106 (marque 2)
Quais afirmações descrevem corretamente uma VPN IPsec site a site entre dois escritórios? Escolha duas.
A) O provedor de Internet guarda as chaves usadas na cifragem
B) Os gateways de cada site cifram e decifram o tráfego
C) Cada usuário inicia o túnel ao abrir seu aplicativo de VPN
D) Os hosts internos não precisam de software de VPN
E) Os dois escritórios precisam contratar o mesmo provedor

## 107 (marque 1)
Um atacante captura pacotes IPsec válidos e os reenvia minutos depois, sem alterá-los. O gateway descarta as cópias. Que recurso do IPsec é responsável por isso?
A) Troca Diffie-Hellman feita no início da negociação
B) Proteção antirreplay com números de sequência
C) Verificação de integridade por HMAC em cada pacote
D) Cifragem AES aplicada à carga útil do pacote

## 108 (marque 1)
Uma técnica entra no switch com usuário e senha corretos, mas recebe recusa ao tentar `configure terminal`; os comandos `show` funcionam. Que componente de AAA determinou esse resultado?
A) Criptografia
B) Autorização
C) Autenticação
D) Contabilização

## 109 (marque 1)
Após uma indisponibilidade, a auditoria pede o registro de quem executou cada comando nos roteadores e em que horário. Que recurso atende ao pedido daqui para a frente?
A) Autenticação de login com MFA em todos os roteadores
B) Contabilização de comandos enviada a um servidor TACACS+
C) Senha única de `enable` guardada em um cofre digital
D) Autorização que limita os comandos de configuração

## 110 (marque 1)
Uma empresa mantém usuários locais em 200 roteadores e switches. Quando um administrador é desligado, a conta dele precisa ser removida equipamento por equipamento, e alguns são esquecidos. Que mudança resolve a causa do problema?
A) Guardar as senhas locais com hash scrypt em cada equipamento
B) Usar a mesma conta compartilhada em todos os equipamentos
C) Registrar em um servidor syslog os logins de cada equipamento
D) Autenticar os administradores em um servidor AAA central

## 111 (marque 1)
Um roteador usa `aaa authentication login default group tacacs+ local`. O servidor TACACS+ está no ar e rejeita a senha de Paulo, que também existe como usuário local com essa mesma senha. O que acontece?
A) O acesso é liberado, pois o roteador consulta a base local em seguida
B) O acesso é negado, pois o AAA desativa todos os usuários locais
C) O acesso é negado, pois o servidor respondeu com rejeição
D) O acesso é liberado, pois a base local é sempre consultada primeiro

## 112 (marque 2)
Quais características são do TACACS+ e o diferenciam do RADIUS tradicional? Escolha duas.
A) Autenticação e autorização na mesma resposta
B) Transporte por TCP na porta 49
C) Papel de servidor padrão para o 802.1X
D) Uso das portas UDP 1812 e 1813
E) Cifragem de todo o corpo do pacote

## 113 (marque 1)
Em uma rede cabeada com 802.1X, um notebook envia suas credenciais, o switch mantém a porta bloqueada e um servidor RADIUS decide o acesso. Qual é o papel do switch?
A) Suplicante
B) Servidor de autenticação
C) Autenticador
D) Autoridade certificadora

## 114 (marque 1)
A rede 10.1.1.0/24 não pode alcançar o servidor de RH em 10.9.9.0/24, mas deve acessar todo o resto. Por norma, só é permitido usar ACL padrão. Onde ela deve ser aplicada?
A) Nas linhas VTY do roteador que atende à rede 10.9.9.0/24
B) Perto da origem, na entrada do roteador vinda da rede 10.1.1.0/24
C) Na saída do roteador de borda voltada para a Internet
D) Perto do destino, na saída do roteador para a rede 10.9.9.0/24

## 115 (marque 1)
Uma ACL estendida vai bloquear o FTP das filiais para um servidor na matriz. Os links WAN são lentos e o demais tráfego deve seguir normal. Qual é a melhor posição para a ACL?
A) Na entrada da WAN no roteador da matriz
B) Na entrada da LAN de cada filial
C) Na saída da LAN do servidor na matriz
D) Na saída da LAN de cada filial

## 116 (marque 1)
Para bloquear um único host, foi criada `access-list 20 deny host 172.16.3.50` e aplicada na entrada da interface LAN. Agora nenhum usuário dessa LAN acessa nada. Qual é a causa?
A) Falta uma entrada `permit`, e a negação implícita descarta o restante
B) O número 20 indica ACL estendida, que exige informar o destino
C) A palavra `host` faz a regra valer para toda a sub-rede do endereço
D) A ACL de número 20 só pode ser aplicada na direção de saída

## 117 (marque 1)
Um administrador precisa de uma única entrada de ACL que corresponda exatamente às redes 192.168.16.0/24 até 192.168.31.0/24. Qual endereço e wildcard deve usar?
A) `192.168.16.0 0.0.15.255`
B) `192.168.16.0 255.255.240.0`
C) `192.168.16.0 0.0.31.255`
D) `192.168.16.0 0.0.16.255`

## 118 (marque 1)
A ACL nomeada FILTRO tem `10 permit ip 10.5.0.0 0.0.255.255 any` e `20 deny ip any any`. É preciso bloquear só o host 10.5.8.8, sem recriar a lista. O que fazer dentro da ACL?
A) Inserir `30 deny ip host 10.5.8.8 any`
B) Inserir `5 deny ip host 10.5.8.8 any`
C) Remover a linha 20 com `no 20`
D) Inserir `15 deny ip host 10.5.8.8 any`

## 119 (marque 1)
A ACL estendida será aplicada na entrada da LAN 10.1.1.0/24. Ela deve impedir que esses usuários acessem por HTTPS o servidor 172.16.5.10. Qual entrada está correta?
A) `deny tcp 10.1.1.0 0.0.0.255 host 172.16.5.10 eq 443`
B) `deny udp 10.1.1.0 0.0.0.255 host 172.16.5.10 eq 443`
C) `deny tcp 10.1.1.0 0.0.0.255 eq 443 host 172.16.5.10`
D) `deny tcp host 172.16.5.10 10.1.1.0 0.0.0.255 eq 443`

## 120 (marque 1)
Só a sub-rede 10.99.0.0/24 pode abrir sessões SSH para um roteador com várias interfaces. A ACL padrão 15 já permite essa sub-rede. Qual é a forma mais simples de aplicá-la?
A) `ip access-group 15 in` em cada interface
B) `ip access-group 15 in` nas linhas VTY
C) `access-class 15 in` nas linhas VTY
D) `access-class 15 out` nas linhas VTY

## 121 (marque 1)
Uma ACL na entrada da LAN tem só `permit tcp 10.2.2.0 0.0.0.255 any eq 443`. Os usuários abrem sites digitando o IP, mas não pelo nome. O servidor DNS fica em outra rede. Que entrada resolve com o menor acesso adicional?
A) `permit ip 10.2.2.0 0.0.0.255 any`
B) `permit udp 10.2.2.0 0.0.0.255 host IP_DO_DNS eq 67`
C) `permit udp 10.2.2.0 0.0.0.255 host IP_DO_DNS eq 53`
D) `permit udp host IP_DO_DNS eq 53 10.2.2.0 0.0.0.255`

## 122 (marque 1)
Em R1, uma ACL aplicada na saída da interface G0/1 nega todo o ICMP. Mesmo assim, um ping iniciado no próprio R1 sai por G0/1 e funciona. Qual é a explicação?
A) ACLs negam apenas as respostas de eco, e nunca os pedidos
B) ACLs de saída só passam a valer depois de reiniciar a interface
C) ACLs de saída não filtram pacotes gerados pelo próprio roteador
D) ACLs estendidas não conseguem identificar pacotes do tipo ICMP

## 123 (marque 2)
Quais números podem identificar uma ACL IPv4 estendida numerada no Cisco IOS? Escolha duas.
A) 1350
B) 50
C) 150
D) 2050
E) 750

## 124 (marque 1)
Um técnico precisa descobrir se há uma ACL IPv4 aplicada na interface G0/0 e em qual direção. Qual comando mostra isso diretamente?
A) `show ip interface brief`
B) `show interfaces GigabitEthernet0/0`
C) `show ip interface GigabitEthernet0/0`
D) `show ip access-lists`

## 125 (marque 1)
Logo após ativar DHCP snooping na VLAN 10, nenhum cliente recebe IP. O servidor DHCP está atrás do uplink G1/0/24, e as ofertas são descartadas nele. O que falta configurar?
A) `switchport port-security` na interface G1/0/24
B) `ip dhcp snooping trust` na interface G1/0/24
C) `ip dhcp snooping trust` nas portas dos clientes
D) `ip arp inspection trust` na interface G1/0/24

## 126 (marque 1)
Um switch recebeu apenas os comandos `ip dhcp snooping` e `ip dhcp snooping trust` no uplink. Um servidor DHCP falso em uma porta de usuário da VLAN 20 continua entregando endereços. Por quê?
A) O DHCP snooping só atua em conjunto com port security
B) A porta do usuário precisa ser marcada como não confiável
C) O uplink confiável libera mensagens de servidor nas demais portas
D) O recurso não foi habilitado para a VLAN 20

## 127 (marque 1)
Um switch L2 com DHCP snooping insere a option 82 nos pedidos. O roteador na mesma VLAN é o servidor DHCP (Cisco IOS) e descarta esses pedidos, pois chegam com option 82 e giaddr 0.0.0.0. As portas de confiança estão certas. Qual ajuste no switch resolve?
A) `no ip dhcp snooping verify mac-address`
B) `ip dhcp snooping limit rate 100`
C) `no ip dhcp snooping information option`
D) `ip dhcp snooping information option allow-untrusted`

## 128 (marque 1)
Um invasor na LAN envia ARP gratuito associando o IP do gateway ao seu próprio MAC para interceptar o tráfego dos colegas. A rede já usa DHCP snooping. Qual recurso do switch bloqueia essas mensagens?
A) Dynamic ARP Inspection
B) Storm control
C) BPDU Guard
D) Port security com limite de um MAC

## 129 (marque 1)
Depois de ativar Dynamic ARP Inspection na VLAN 30, uma impressora com IP fixo ficou inacessível, embora os clientes DHCP funcionem. Qual correção mantém a proteção na porta da impressora?
A) Marcar a porta da impressora com `ip arp inspection trust`
B) Desativar a inspeção com `no ip arp inspection vlan 30`
C) Criar uma ARP ACL com o IP e o MAC da impressora e aplicá-la à VLAN 30
D) Marcar a porta da impressora com `ip dhcp snooping trust`

## 130 (marque 1)
Com Dynamic ARP Inspection nos valores padrão, a porta de um usuário passa a err-disabled quando ele roda um programa que varre a sub-rede com centenas de ARPs por segundo. Por que a porta caiu?
A) O limite padrão de 15 pacotes ARP por segundo foi excedido
B) O número padrão de endereços MAC seguros da porta foi excedido
C) A tabela do DHCP snooping apaga o host após cada pedido de ARP
D) O switch desativa a porta ao primeiro ARP com destino desconhecido

## 131 (marque 1)
Em uma porta com port security, a equipe quer descartar quadros de MACs não autorizados, gerar log e contar as violações, mas sem derrubar a porta. Qual modo de violação usar?
A) `shutdown`
B) `shutdown vlan`
C) `protect`
D) `restrict`

## 132 (marque 1)
Portas com `switchport port-security mac-address sticky` aprenderam os MACs corretos. Após uma queda de energia, o switch aprendeu outros endereços do zero. O que deveria ter sido feito?
A) Salvar a configuração após o aprendizado dos endereços
B) Aumentar o número máximo de endereços MAC de cada porta
C) Definir o envelhecimento dos endereços como inatividade
D) Usar o modo de violação `protect` no lugar de `shutdown`

## 133 (marque 1)
Uma porta com port security está `Secure-shutdown` porque alguém ligou um roteador doméstico, que já foi retirado. A recuperação automática não está configurada. Como restabelecer o serviço com segurança?
A) Aplicar `shutdown` e depois `no shutdown` na interface
B) Reconectar o computador autorizado e aguardar cinco minutos
C) Aplicar `no switchport port-security` e deixar a porta assim
D) Aplicar somente `no shutdown` na interface afetada

## 134 (marque 2)
Um host malicioso esgota o pool DHCP enviando em massa pedidos DISCOVER com endereços MAC de origem falsos. Quais configurações na porta de acesso limitam esse ataque? Escolha duas.
A) Confiança da inspeção de ARP na porta
B) Port security com um máximo baixo de MACs
C) Confiança do DHCP snooping na porta
D) Aumento do tempo de concessão no servidor
E) Limite de taxa do DHCP snooping na porta

## 135 (marque 1)
Uma rede WPA2-Personal sofreu captura do handshake e quebra da senha fora do local por dicionário. A empresa quer continuar com senha única, sem servidor RADIUS, e barrar esse ataque offline. O que adotar?
A) WPA3-Personal, com SAE
B) WPA2-Enterprise, com 802.1X
C) WPA2-Personal, com SSID oculto
D) WPA-Personal, com TKIP

## 136 (marque 1)
O WPA original foi um avanço provisório sobre o WEP, e o WPA2 trouxe uma cifra mais forte e padronizada. Qual par associa corretamente cada versão ao seu protocolo típico de proteção de dados?
A) WPA com WEP de 40 bits e WPA2 com WEP de 104 bits
B) WPA com CCMP baseado em AES e WPA2 com TKIP
C) WPA com SAE e WPA2 com GCMP de 256 bits
D) WPA com TKIP e WPA2 com CCMP baseado em AES

## 137 (marque 2)
Uma empresa compara WPA2-Personal e WPA3-Personal. Quais benefícios fazem parte do WPA3-Personal? Escolha duas.
A) Compatibilidade com clientes que só têm WEP
B) Proteção obrigatória dos quadros de gerenciamento
C) Dispensa de senha para entrar na rede
D) Uso obrigatório de um servidor RADIUS
E) Sigilo futuro do tráfego já capturado

## 138 (marque 1)
Na GUI do controlador sem fio, a WLAN de visitantes foi criada com política WPA2 e cifra AES. Os clientes recebem pedido de usuário e senha, mas a intenção era usar uma chave compartilhada. O que corrigir em Security > Layer 2?
A) Desmarcar 802.1X e marcar PSK na gerência de chaves, informando a chave
B) Cadastrar um servidor RADIUS e manter 802.1X marcado
C) Trocar a cifra AES por TKIP e manter a gerência de chaves como está
D) Trocar a política WPA2 por WPA e manter 802.1X marcado

## 139 (marque 1)
Ao definir a chave de uma WLAN WPA2 PSK na GUI, com formato ASCII, o controlador recusa o valor `Lab2026`. Qual é o motivo?
A) A chave ASCII não pode misturar letras e números
B) A chave ASCII precisa ser igual ao nome do SSID
C) A chave ASCII precisa ter de 8 a 63 caracteres
D) A chave ASCII precisa ter 64 dígitos hexadecimais

## 140 (marque 1)
Uma nova WLAN WPA2 PSK foi criada na GUI do controlador com SSID, VLAN e chave corretos, e os pontos de acesso já transmitem outras redes. O novo SSID não aparece para ninguém, e a lista de WLANs a mostra como desabilitada. O que fazer?
A) Mudar o status da WLAN para habilitado e aplicar
B) Digitar de novo a chave PSK, agora em hexadecimal
C) Reiniciar o servidor DHCP que atende à VLAN da rede
D) Trocar a política WPA2 por rede aberta e reaplicar

## 141 (marque 1)
Uma equipe altera a lista de servidores NTP em 300 switches, um a um, por SSH, e sempre encontra alguns com erro de digitação. Qual é o principal ganho de automatizar essa tarefa?
A) Configurações consistentes em todos os equipamentos
B) Substituição dos protocolos de roteamento em uso
C) Aumento da banda disponível nos enlaces de dados
D) Eliminação da necessidade de testar as mudanças

## 142 (marque 1)
Mudanças manuais de emergência fizeram com que switches do mesmo modelo ficassem com configurações diferentes do padrão aprovado. Como se chama esse problema?
A) Instabilidade de interface (link flapping)
B) Sobrecarga de assinatura (oversubscription)
C) Desvio de configuração (configuration drift)
D) Convergência de roteamento (convergence)

## 143 (marque 2)
Um playbook com erro removeu a VLAN de gerência de 80 switches em dois minutos. Quais duas práticas reduzem o impacto desse risco da automação? Escolha duas.
A) Validar em laboratório e revisar o código antes
B) Guardar as senhas dentro do próprio playbook
C) Aplicar a mudança primeiro em um grupo piloto
D) Executar a mudança em todos ao mesmo tempo
E) Desativar os registros durante a execução

## 144 (marque 2)
Um gerente pergunta como a automação afeta a gestão da rede. Quais dois efeitos são esperados? Escolha duas.
A) Mudanças mais previsíveis e padronizadas
B) Garantia de que não haverá indisponibilidade
C) Menos tempo gasto em tarefas repetitivas
D) Troca obrigatória dos equipamentos físicos
E) Fim da necessidade de conhecer redes

## 145 (marque 1)
Uma equipe quer saber quem alterou a configuração da rede, quando e por quê, e poder voltar à versão anterior. Qual prática associada à automação oferece isso?
A) Manter as configurações como código em controle de versão
B) Aumentar o tamanho do buffer de log em cada equipamento
C) Compartilhar uma única conta de administrador na equipe
D) Copiar a configuração para um servidor TFTP uma vez por ano

## 146 (marque 1)
Um script coleta a saída de `show interfaces` e extrai dados com expressões regulares, mas falha após cada atualização do IOS XE. Qual abordagem é mais robusta?
A) Trocar o acesso de SSH para Telnet no script
B) Aumentar o intervalo entre as execuções do script
C) Ampliar a largura do terminal usada pelo script
D) Consultar dados estruturados por RESTCONF ou NETCONF

## 147 (marque 1)
Qual é a diferença central entre uma rede tradicional e uma rede baseada em controladora?
A) Na tradicional, a política é aplicada uma vez para toda a rede
B) Na tradicional, os equipamentos não possuem plano de dados próprio
C) Na tradicional, todos os equipamentos dependem de uma API central
D) Na tradicional, cada equipamento é gerido e decide isoladamente

## 148 (marque 1)
Uma empresa abre dez filiais por mês e quer que os switches novos recebam imagem e configuração sem um técnico especializado no local. Qual recurso do Cisco Catalyst Center atende?
A) Plug and Play (PnP)
B) Client 360
C) Command Runner
D) Path Trace

## 149 (marque 1)
Usuários relataram lentidão ontem, às 15h, mas agora tudo funciona. Qual vantagem da gestão com Cisco Catalyst Center ajuda a investigar, em comparação com a CLI de cada equipamento?
A) Histórico de saúde e telemetria correlacionado no Assurance
B) Gravação em vídeo das sessões de console dos equipamentos
C) Substituição da tabela de rotas local por uma na nuvem
D) Aumento automático da velocidade física das portas de acesso

## 150 (marque 1)
Uma equipe hesita em adotar uma controladora de campus, pois teme que a queda dela pare a rede. Em uma solução como o Cisco Catalyst Center, o que ocorre se a controladora ficar fora do ar?
A) O tráfego segue, mas a gestão central fica indisponível
B) O tráfego para, pois cada quadro passa pela controladora
C) Os switches apagam a configuração e reiniciam de fábrica
D) Os switches viram hubs e inundam todos os quadros

## 151 (marque 1)
O que melhor descreve a rede baseada em intenção (intent-based networking)?
A) O administrador declara o resultado, e a controladora o traduz em configuração
B) O administrador digita os mesmos comandos em cada equipamento da rede
C) O provedor de internet define as políticas internas da empresa contratante
D) O usuário final escolhe a VLAN em que deseja se conectar a cada acesso

## 152 (marque 1)
Em uma arquitetura definida por software, qual atividade pertence ao plano de controle?
A) Reescrever o MAC de cada pacote
B) Receber acessos SSH do operador
C) Encaminhar pacotes pelo hardware
D) Calcular rotas com o OSPF

## 153 (marque 2)
Quais duas ações são executadas no plano de dados de um switch ou roteador? Escolha duas.
A) Descartar um pacote que casa com uma ACL
B) Eleger a bridge raiz pelo Spanning Tree
C) Enviar mensagens syslog a um coletor
D) Trocar mensagens Hello do OSPF com vizinhos
E) Consultar a tabela CEF para enviar um pacote

## 154 (marque 1)
Um portal interno da empresa pede à controladora SDN a lista de equipamentos com falha. Qual interface ele utiliza?
A) Porta de console
B) Interface overlay
C) API northbound
D) API southbound

## 155 (marque 2)
Quais dois protocolos são exemplos típicos de interface southbound entre uma controladora e os equipamentos? Escolha duas.
A) RTP
B) OpenFlow
C) SMTP
D) NETCONF
E) DNS

## 156 (marque 1)
Em um fabric de campus, os túneis VXLAN transportam o tráfego dos usuários sobre enlaces roteados entre os switches. Como se chama a rede lógica formada pelos túneis?
A) Backplane
B) Underlay
C) Overlay
D) Southbound

## 157 (marque 1)
Em uma rede SD-Access, túneis entre dois switches de borda falham. O diagnóstico mostra que as loopbacks deles não se alcançam por IP. Onde está o problema?
A) No SSID, que associa os clientes sem fio ao fabric
B) Na API northbound, usada pelos portais da empresa
C) No underlay, que fornece a conectividade IP básica
D) No overlay, que define as sub-redes dos usuários

## 158 (marque 1)
No contexto de redes definidas por software, o que é o fabric?
A) O conjunto de overlay, underlay e equipamentos gerido como um só
B) O cabo de fibra que interliga os switches do mesmo rack
C) O software que substitui o sistema operacional dos switches
D) O banco de dados que guarda as senhas dos administradores

## 159 (marque 1)
No Cisco SD-Access, quais tecnologias formam, respectivamente, o plano de controle e o plano de dados do fabric?
A) VXLAN e LISP
B) STP e 802.1Q
C) SNMP e syslog
D) LISP e VXLAN

## 160 (marque 1)
Uma plataforma analisa meses de telemetria e avisa que um enlace deve saturar em três semanas. Que tipo de IA está sendo usada?
A) Reativa
B) Generativa
C) Preditiva
D) Baseada em limiar fixo

## 161 (marque 1)
Um engenheiro descreve em português a política desejada, e um assistente devolve um rascunho de ACL para revisão. Qual tecnologia melhor explica esse resultado?
A) IA preditiva
B) Descoberta por LLDP
C) IA generativa
D) Detecção de anomalias

## 162 (marque 1)
Uma ferramenta de aprendizado de máquina aprende o tempo normal de associação dos clientes Wi-Fi em cada prédio e alerta só quando há desvio. Qual vantagem isso tem sobre um limiar fixo para toda a rede?
A) Mais segurança, pois o modelo cifra as conexões dos clientes
B) Menos alarmes falsos, pois a referência se adapta ao local
C) Menos dados coletados, pois o histórico deixa de ser usado
D) Mais velocidade no Wi-Fi, pois o modelo aumenta a potência

## 163 (marque 1)
Um assistente de IA generativa sugeriu um comando de IOS que não existe na versão instalada. Qual conduta reduz esse risco antes de usar sugestões em produção?
A) Repetir a pergunta até receber duas respostas iguais
B) Aplicar direto e desfazer se algum usuário reclamar
C) Conferir na documentação e testar em laboratório
D) Fornecer ao assistente as senhas para ele validar sozinho

## 164 (marque 1)
Um modelo é treinado com fluxos de rede já rotulados como benignos ou maliciosos para classificar tráfego novo. Que abordagem de aprendizado de máquina é essa?
A) Não supervisionada
B) Por regras estáticas
C) Supervisionada
D) Por reforço

## 165 (marque 1)
Em uma API REST que segue a convenção usual, um script precisa criar um novo registro de VLAN sob a coleção `/vlans`. Qual verbo HTTP deve usar?
A) DELETE
B) GET
C) POST
D) PATCH

## 166 (marque 1)
Um recurso REST de interface tem descrição, MTU e VLAN. O script deve mudar só a descrição, sem enviar os outros campos nem apagá-los. Qual método é o mais indicado?
A) HEAD
B) GET
C) PUT
D) PATCH

## 167 (marque 1)
Uma chamada a uma API REST retorna o código 401. O que o desenvolvedor deve verificar primeiro?
A) Se o recurso foi criado com sucesso
B) Se o servidor teve uma falha interna
C) Se as credenciais ou o token são válidos
D) Se o caminho do recurso foi digitado certo

## 168 (marque 1)
Um script precisa autenticar-se na API do Cisco Catalyst Center. Como funciona o acesso às chamadas de consulta?
A) Abre uma sessão Telnet com a controladora e reutiliza a conexão
B) Dispensa credenciais quando a chamada usa somente o método GET
C) Obtém um token com usuário e senha e o envia no cabeçalho `X-Auth-Token`
D) Envia o usuário e a senha como parâmetros da URL em cada chamada

## 169 (marque 2)
Quais duas características definem uma API baseada em REST? Escolha duas.
A) Uso obrigatório de XML nos dados
B) Recursos identificados por URIs
C) Transporte exclusivo por UDP na porta 161
D) Sessão permanente guardada no servidor
E) Comunicação sem estado (stateless)

## 170 (marque 1)
Um cliente quer que a API devolva os dados em JSON, e não em XML. Qual cabeçalho HTTP expressa essa preferência na requisição?
A) `Accept: application/json`
B) `Content-Type: application/json`
C) `Host: application/json`
D) `Authorization: application/json`

## 171 (marque 1)
Uma empresa quer que um aplicativo de terceiros consulte a API da rede em nome do usuário, com escopo limitado e sem conhecer a senha dele. Qual método de autorização atende?
A) Acesso anônimo com HTTPS
B) OAuth 2.0
C) Chave de API única da empresa
D) Autenticação básica HTTP

## 172 (marque 1)
Uma equipe quer padronizar VLANs em switches Catalyst sem instalar nenhum software neles, usando arquivos YAML. Qual ferramenta atende?
A) Puppet
B) Terraform
C) Ansible
D) Wireshark

## 173 (marque 1)
Uma empresa quer criar e remover redes virtuais e gateways em provedores de nuvem de forma declarativa, prevendo as mudanças antes de aplicá-las e guardando o estado do que foi criado. Qual ferramenta foi feita para isso?
A) NetFlow
B) Syslog
C) Terraform
D) Postman

## 174 (marque 1)
No Ansible, qual arquivo define os equipamentos gerenciados e seus grupos, como acesso e núcleo?
A) Arquivo de estado
B) Inventário
C) Playbook
D) Módulo

## 175 (marque 1)
Um playbook que garante a existência da VLAN 20 é executado duas vezes. Na segunda, o Ansible informa que nada mudou. Qual propriedade isso demonstra?
A) Elasticidade
B) Redundância
C) Encapsulamento
D) Idempotência

## 176 (marque 1)
Qual comparação entre Ansible e Terraform está correta?
A) O Ansible usa a linguagem HCL; o Terraform usa playbooks em YAML
B) O Ansible foca configurar sistemas; o Terraform, provisionar infraestrutura
C) O Ansible exige agente nos nós; o Terraform funciona somente por SSH
D) O Ansible só atende à nuvem; o Terraform só atende a switches físicos

## 177 (marque 1)
Observe o JSON: `{"hostname": "SW1", "vlans": [10, 20], "ativo": true}`. Qual é o tipo do valor associado à chave `vlans`?
A) Array
B) Objeto
C) String
D) Booleano

## 178 (marque 1)
Um script rejeita o texto `{"nome": "R1", "interfaces": 4,}` como JSON inválido. Qual é o erro?
A) Há uma vírgula depois do último par
B) O nome R1 deveria usar aspas simples
C) As chaves deveriam ser colchetes
D) O número 4 deveria estar entre aspas

## 179 (marque 1)
Dado o JSON `{"device": {"name": "R1", "interfaces": [{"id": "G0/0"}, {"id": "G0/1"}]}}`, qual expressão em Python, com os dados na variável `d`, retorna `G0/1`?
A) `d["interfaces"][1]["id"]`
B) `d["device"]["interfaces"][1]["id"]`
C) `d["device"]["interfaces"]["id"][1]`
D) `d["device"]["interfaces"][2]["id"]`

## 180 (marque 2)
Quais duas afirmações sobre a sintaxe JSON estão corretas? Escolha duas.
A) Os valores aceitos são só textos e números
B) Comentários podem ser incluídos com o sinal `#`
C) Dois-pontos separam cada chave do seu valor
D) As chaves dos objetos são strings entre aspas duplas
E) A indentação define a hierarquia dos dados