## 1 (marque 1)
Um equipamento recebe um quadro, consulta sua tabela de endereços MAC e o encaminha somente pela porta em que o destino foi aprendido. Em qual camada do modelo OSI essa decisão acontece?
A) Camada 1, física
B) Camada 4, transporte
C) Camada 2, enlace
D) Camada 3, rede

## 2 (marque 1)
Um cordão de fibra ficou prensado pela porta do rack, e a luz chega fraca ao outro lado. O switch passa a registrar quadros corrompidos. Em qual camada do modelo OSI está a causa?
A) Enlace
B) Rede
C) Sessão
D) Física

## 3 (marque 1)
Um pacote sai de um computador, atravessa três roteadores sem NAT e chega ao servidor. O que cada roteador troca ao encaminhar esse pacote por enlaces Ethernet?
A) Os endereços IP de origem e de destino do pacote
B) Os endereços MAC de origem e de destino do quadro
C) Os números de sequência usados pela sessão TCP
D) As portas TCP de origem e de destino do segmento

## 4 (marque 1)
Dois sistemas trocam arquivos, mas um usa EBCDIC e o outro usa ASCII. Qual camada do modelo OSI é responsável por converter a representação dos dados entre eles?
A) Apresentação
B) Transporte
C) Aplicação
D) Sessão

## 5 (marque 1)
Uma aplicação precisa abrir um diálogo com outra, marcar pontos de sincronização e retomar a conversa do último ponto após uma falha. Qual camada do modelo OSI descreve essa função?
A) Transporte
B) Sessão
C) Apresentação
D) Enlace

## 6 (marque 1)
Um navegador envia uma requisição usando TCP em uma rede Ethernet. Em que ordem os dados são encapsulados no computador de origem?
A) Dados, pacote, segmento, quadro, bits
B) Bits, quadro, pacote, segmento, dados
C) Dados, segmento, quadro, pacote, bits
D) Dados, segmento, pacote, quadro, bits

## 7 (marque 1)
Um site responde ao ping e aceita conexões TCP na porta 443, com certificado válido. Mesmo assim, devolve a resposta HTTP 500. Em qual camada do modelo OSI o problema deve ser investigado primeiro?
A) Camada 3
B) Camada 7
C) Camada 2
D) Camada 4

## 8 (marque 1)
Um único servidor com um só endereço IP atende, ao mesmo tempo, consultas web e sessões SSH. Qual camada do modelo OSI permite entregar cada fluxo ao serviço correto?
A) Rede
B) Transporte
C) Enlace
D) Física

## 9 (marque 1)
Uma empresa quer que o firewall permita automaticamente o tráfego de retorno das conexões iniciadas pela rede interna, sem criar uma regra específica para cada resposta. Qual característica o firewall deve ter?
A) Espelhamento de porta (SPAN)
B) Tradução de porta (PAT)
C) Inspeção com estado (stateful)
D) Filtragem sem estado (stateless)

## 10 (marque 1)
A equipe de segurança quer que o próprio equipamento interrompa, em tempo real, tráfego que corresponda a uma assinatura de ataque conhecida. Qual solução atende ao requisito?
A) Servidor syslog centralizado
B) IPS instalado em linha
C) IDS ligado a uma porta espelhada
D) Switch com VLANs separadas

## 11 (marque 1)
Um portal roda em quatro servidores web iguais. A empresa quer distribuir os acessos entre eles e parar de enviar usuários a um servidor que deixe de responder. Qual equipamento deve ser usado?
A) Sistema de detecção (IDS)
B) Balanceador de carga
C) Controladora sem fio
D) Proxy direto (forward proxy)

## 12 (marque 1)
Uma escola quer que os computadores dos alunos acessem a web por um intermediário que aplique filtro de URL, guarde páginas em cache e oculte dos sites os endereços dos clientes. O que ela deve implantar?
A) Um concentrador de VPN de acesso remoto
B) Uma rede de armazenamento (SAN)
C) Um proxy reverso (reverse proxy)
D) Um proxy direto (forward proxy)

## 13 (marque 1)
Um escritório pequeno precisa de um equipamento ligado à LAN que ofereça pastas compartilhadas por SMB e NFS a vários computadores, com pouca administração. Qual opção é a mais adequada?
A) CDN
B) SAN
C) NAS
D) DAS

## 14 (marque 1)
Um cluster de virtualização precisa enxergar volumes remotos como se fossem discos locais, formatá-los com seu próprio sistema de arquivos e usar uma rede dedicada de alto desempenho. Qual tecnologia atende?
A) Uma CDN com cache de borda
B) Um NAS com pastas SMB
C) Um servidor de arquivos FTP
D) Uma SAN com Fibre Channel

## 15 (marque 1)
Uma universidade tem 180 pontos de acesso Wi-Fi configurados um a um. A equipe quer aplicar SSIDs, canais e atualizações de firmware a todos a partir de um só lugar. O que deve ser adotado?
A) Um balanceador de carga
B) Uma controladora sem fio
C) Um switch com portas PoE
D) Um repetidor em cada andar

## 16 (marque 1)
Um portal de notícias hospedado em São Paulo recebe leitores de vários continentes, que reclamam da demora para carregar imagens e vídeos. Qual solução reduz a latência mantendo a origem no mesmo local?
A) TTL maior nos pacotes enviados pelo servidor
B) QoS no roteador de borda da empresa
C) VPN entre a origem e cada um dos leitores
D) CDN com pontos de presença globais

## 17 (marque 1)
O link de internet de um escritório fica cheio durante backups, e as chamadas de voz passam a falhar. Não há verba para aumentar o link. Qual recurso deve ser aplicado?
A) IPS em modo de bloqueio
B) CDN para os arquivos de voz
C) QoS com prioridade para voz
D) VLAN exclusiva para o backup

## 18 (marque 1)
Por erro de configuração, dois roteadores enviam o mesmo pacote IPv4 um para o outro repetidamente. O que impede que esse pacote circule para sempre?
A) O número de sequência do TCP, que expira
B) O TTL, reduzido a cada roteador até chegar a zero
C) O STP, que bloqueia as portas redundantes
D) O FCS, recalculado em cada um dos enlaces

## 19 (marque 1)
Uma empresa vai ligar uma filial à matriz pela internet pública e precisa de confidencialidade, sem instalar programas em cada computador. Qual função deve ser configurada nos equipamentos de borda?
A) QoS de ponta a ponta
B) Proxy reverso na matriz
C) VPN de acesso remoto
D) VPN site a site

## 20 (marque 1)
Uma operadora quer substituir roteadores e firewalls físicos por versões em software, executadas em máquinas virtuais sobre servidores comuns. Qual conceito descreve essa mudança?
A) NFV
B) SDN
C) VPC
D) CDN

## 21 (marque 1)
Em uma nuvem pública, uma equipe precisa de uma rede logicamente isolada, na qual ela mesma defina faixas de IP, sub-redes e tabelas de rotas. O que deve ser criado?
A) Uma VPC
B) Um grupo de segurança
C) Uma nuvem privada local
D) Uma conexão dedicada

## 22 (marque 1)
Em uma nuvem que oferece listas de segurança por sub-rede e grupos de segurança de rede por interface, duas máquinas da mesma sub-rede precisam de regras de entrada diferentes. Qual é a opção mais adequada?
A) Usar um grupo de segurança de rede para cada função
B) Usar uma lista de segurança comum às duas máquinas
C) Usar um gateway NAT dedicado para cada máquina
D) Usar uma tabela de rotas para cada máquina

## 23 (marque 2)
Uma rede em nuvem tem servidores web que precisam receber acessos da internet e servidores de aplicação privados que só podem iniciar conexões IPv4 de saída para baixar atualizações. Quais componentes atendem a esses dois requisitos? Escolha duas.
A) Gateway de internet para a sub-rede dos servidores web
B) Gateway NAT para a sub-rede dos servidores de aplicação
C) Conexão dedicada para os servidores de aplicação
D) Lista de segurança que libere toda a entrada nos servidores
E) Gateway de VPN para a sub-rede dos servidores web

## 24 (marque 1)
Uma empresa replica diariamente grandes volumes entre seu data center e a nuvem. O contrato exige latência previsível e tráfego fora da internet pública. O prazo de instalação e o custo mais alto são aceitáveis. Qual conexão usar?
A) VPN de acesso remoto no servidor de cópias
B) VPN site a site pela internet
C) Acesso por gateway de internet com HTTPS
D) Conexão dedicada, como o Direct Connect

## 25 (marque 2)
Uma empresa compara uma VPN site a site com um circuito dedicado para ligar o escritório à nuvem. Quais afirmações sobre a VPN estão corretas? Escolha duas.
A) Dispensa equipamento ou software de VPN no escritório
B) Garante latência fixa, por usar caminho exclusivo
C) Exige porta física do provedor em um ponto de presença
D) Costuma ser ativada mais rápido que o circuito dedicado
E) Usa a internet pública, com o tráfego criptografado

## 26 (marque 1)
Um hospital mantém prontuários em infraestrutura própria por exigência regulatória, mas usa a nuvem pública, integrada a ela, para o portal de agendamento. Qual é o modelo de implantação?
A) Comunitário
B) Híbrido
C) Público
D) Privado

## 27 (marque 1)
Uma equipe quer publicar o código de um aplicativo web sem administrar sistema operacional, atualizações nem o ambiente de execução. Ela continuará responsável pela aplicação e pelos dados. Qual modelo de serviço atende?
A) NFV
B) SaaS
C) PaaS
D) IaaS

## 28 (marque 1)
Uma empresa substitui o servidor de e-mail próprio por um serviço de e-mail acessado pelo navegador, com assinatura mensal por usuário. Qual modelo de serviço de nuvem foi adotado?
A) Plataforma como serviço (PaaS)
B) Infraestrutura como serviço (IaaS)
C) Infraestrutura como código (IaC)
D) Software como serviço (SaaS)

## 29 (marque 2)
Uma empresa migra um sistema para máquinas virtuais em IaaS. Quais tarefas continuam sob responsabilidade dela? Escolha duas.
A) Substituir discos físicos com defeito no provedor
B) Aplicar correções no sistema operacional convidado
C) Controlar o acesso físico aos racks do provedor
D) Atualizar o hipervisor que executa as máquinas
E) Configurar as regras de firewall das máquinas

## 30 (marque 1)
Uma loja virtual quer acrescentar servidores automaticamente quando a demanda sobe em uma promoção e removê-los quando ela cai, pagando só pelo que usa. Qual característica da nuvem descreve isso?
A) Elasticidade
B) Portabilidade
C) Alta disponibilidade
D) Multilocação

## 31 (marque 1)
Um banco de dados em nuvem atingirá o limite de memória no próximo ano por crescimento constante. A aplicação só funciona com um único servidor. Como aumentar a capacidade?
A) Escalar verticalmente, com uma instância maior
B) Contratar um circuito dedicado até o provedor
C) Mover o servidor para uma nuvem privada
D) Escalar horizontalmente, com mais instâncias

## 32 (marque 1)
Um provedor de nuvem atende clientes concorrentes no mesmo servidor físico, com isolamento lógico entre eles. Uma auditoria pergunta o nome dessa característica. Qual é?
A) Multilocação (multitenancy)
B) Nuvem privada dedicada
C) Escalabilidade horizontal
D) Redundância geográfica

## 33 (marque 1)
Um parceiro envia arquivos por FTP nas portas 20 e 21. A auditoria exige credenciais e dados criptografados, com abertura de uma única porta no firewall. Qual alternativa atende?
A) TFTP na porta 69
B) SFTP na porta 22
C) SMB na porta 445
D) FTP passivo na porta 21

## 34 (marque 1)
Uma varredura interna encontrou um equipamento antigo com a porta TCP 23 aberta. Qual serviço provavelmente está ativo e por que ele preocupa?
A) RDP, que expõe a área de trabalho gráfica do Windows
B) SSH, que aceita sessões remotas de linha de comando
C) SMTP, que pode retransmitir mensagens de terceiros
D) Telnet, que transmite as credenciais em texto claro

## 35 (marque 1)
As consultas DNS comuns funcionam, mas a transferência de zona do servidor primário para o secundário falha desde a criação de uma regra que só libera UDP 53. O que falta liberar?
A) TCP 67
B) TCP 389
C) TCP 53
D) UDP 123

## 36 (marque 1)
Um administrador escreve a regra de firewall para clientes que pedem endereço a um servidor DHCP. Qual combinação de protocolo e portas está correta?
A) TCP, servidor na porta 67 e cliente na 68
B) UDP, servidor na porta 161 e cliente na 162
C) UDP, servidor na porta 67 e cliente na 68
D) UDP, servidor na porta 68 e cliente na 67

## 37 (marque 1)
Telefones IP baixam o arquivo de configuração na inicialização usando um protocolo simples, sobre UDP e sem autenticação. Qual protocolo e porta devem ser liberados na VLAN dos telefones?
A) SFTP, porta 22
B) TFTP, porta 69
C) FTP, porta 21
D) HTTP, porta 80

## 38 (marque 1)
Ao investigar um incidente, a equipe não consegue ordenar os eventos porque os relógios dos servidores divergem em vários minutos. Os equipamentos já apontam para um servidor de horário interno, mas o firewall bloqueia o acesso. Qual porta liberar?
A) UDP 161
B) UDP 514
C) UDP 69
D) UDP 123

## 39 (marque 1)
Um servidor de monitoramento novo vai ler periodicamente os contadores das interfaces dos switches por SNMP. Qual porta de destino, nos switches, o firewall deve liberar para essas consultas?
A) UDP 162
B) UDP 161
C) UDP 514
D) TCP 636

## 40 (marque 2)
Uma aplicação precisa acessar arquivos em um servidor Windows e consultar o diretório corporativo por LDAP protegido por TLS desde o início da conexão. Quais portas de destino devem ser liberadas? Escolha duas.
A) TCP 22
B) TCP 636
C) TCP 587
D) TCP 389
E) TCP 445

## 41 (marque 1)
Roteadores e switches devem enviar suas mensagens de eventos a um servidor central para retenção e pesquisa. Qual protocolo e porta padrão são usados para isso?
A) Syslog, UDP 514
B) SIP, UDP 5060
C) SNMP, UDP 161
D) NTP, UDP 123

## 42 (marque 1)
Um provedor bloqueia a saída pela porta 25. Os usuários precisam enviar mensagens do cliente de e-mail ao servidor da empresa com autenticação e TLS. Qual porta deve ser configurada para o envio?
A) 445
B) 587
C) 389
D) 514

## 43 (marque 2)
Um servidor Windows de aplicação precisa ser administrado pela área de trabalho remota e deve se conectar a um Microsoft SQL Server em instância padrão. Quais portas TCP de destino atendem a essas necessidades? Escolha duas.
A) 3389
B) 1433
C) 143
D) 23
E) 5061

## 44 (marque 1)
Uma central telefônica IP registra ramais e inicia chamadas. A política exige que a sinalização seja protegida por TLS. Qual protocolo e porta padrão devem ser usados na sinalização?
A) SIP na porta 5061
B) RDP na porta 3389
C) SNMP na porta 162
D) SIP na porta 5060

## 45 (marque 2)
Um site deve atender por HTTPS e redirecionar para ele quem digitar o endereço com HTTP. Quais portas TCP o firewall precisa liberar para o servidor web? Escolha duas.
A) 53
B) 25
C) 443
D) 21
E) 80

## 46 (marque 1)
Um desenvolvedor cria um sistema de voz ao vivo. Um pacote atrasado já não serve, e esperar a retransmissão causa pausas na conversa. Qual protocolo de transporte é mais adequado ao áudio?
A) UDP, por não esperar retransmissões
B) TCP, por garantir a ordem de entrega
C) ARP, por funcionar sem conexão prévia
D) ICMP, por ter cabeçalho muito pequeno

## 47 (marque 1)
Um roteador descarta um pacote por não ter rota até o destino e informa a origem sobre o ocorrido. Qual protocolo carrega esse aviso?
A) ICMP
B) IGMP
C) GRE
D) SNMP

## 48 (marque 1)
Dois roteadores precisam trocar rotas por OSPF, que usa multicast, através da internet. O túnel IPsec atual só aceita tráfego unicast. Qual protocolo deve encapsular o tráfego antes do IPsec?
A) GRE
B) ICMP
C) TFTP
D) SMB

## 49 (marque 2)
Um túnel IPsec precisa negociar chaves automaticamente entre os dois lados e criptografar o conteúdo dos pacotes. Quais componentes cumprem essas duas funções? Escolha duas.
A) GRE
B) IKE
C) ESP
D) AH
E) TTL

## 50 (marque 1)
Uma TV corporativa transmite o mesmo vídeo ao vivo a 300 estações espalhadas por várias sub-redes. Só as estações inscritas devem recebê-lo, e a origem deve enviar um único fluxo. Qual tipo de tráfego usar?
A) Broadcast, com endereço de destino da sub-rede local
B) Anycast, com o mesmo endereço em todas as estações
C) Multicast, com endereço de destino da faixa classe D
D) Unicast, com um endereço de destino por estação

## 51 (marque 1)
Um serviço de DNS anuncia o mesmo endereço IP a partir de data centers em cinco países, e cada consulta chega ao local mais próximo segundo o roteamento. Que tipo de endereçamento é esse?
A) Unicast
B) Broadcast
C) Anycast
D) Multicast

## 52 (marque 1)
Um computador envia uma requisição ARP para descobrir o MAC do gateway. O quadro vai para o endereço `ff:ff:ff:ff:ff:ff`. Quem o recebe?
A) Todos os hosts da empresa
B) Todos os hosts da mesma VLAN
C) Somente o gateway da sub-rede
D) Os hosts inscritos no grupo

## 53 (marque 1)
Uma empresa vai comprar pontos de acesso que operem também na banda de 6 GHz. Qual é o padrão 802.11 mais antigo que oferece suporte a essa banda?
A) 802.11ac
B) 802.11be
C) 802.11ax
D) 802.11n

## 54 (marque 1)
Uma loja no centro de uma cidade precisa de um link de contingência que não dependa de cabos entrando no prédio e tenha latência baixa o bastante para chamadas de voz. Qual meio é o mais indicado?
A) Rede celular 4G ou 5G
B) Cabo coaxial da operadora
C) Fibra por outro trajeto
D) Satélite geoestacionário

## 55 (marque 1)
Uma embarcação usa internet por satélite geoestacionário. O download é rápido, mas toda sessão interativa responde com atraso acima de meio segundo. Qual é a causa mais provável?
A) A classe do endereço IPv4 da embarcação
B) A distância até o satélite em órbita alta
C) O uso de fibra multimodo no trecho interno
D) A interferência de canais Wi-Fi vizinhos

## 56 (marque 2)
Dois prédios a 9 km um do outro serão ligados a 10 Gbps por um transceptor SFP+ do tipo 10GBASE-LR. Quais itens de cabeamento são compatíveis com essa ligação? Escolha duas.
A) Conector LC duplex
B) Fibra monomodo
C) Cabo twinaxial passivo
D) Conector RJ45 blindado
E) Fibra multimodo OM4

## 57 (marque 1)
Um servidor será ligado a 10 Gbps ao switch do topo do mesmo rack, a 2 metros. A equipe quer a opção de menor custo e consumo que encaixe diretamente nas portas SFP+. Qual usar?
A) Cabo Cat 5e com RJ45
B) Cabo coaxial com BNC
C) Par de módulos SFP+ LR
D) Cabo DAC twinaxial

## 58 (marque 1)
Cabos de rede passarão pelo espaço acima do forro, que também serve de retorno de ar do sistema de climatização. A norma de incêndio exige baixa emissão de fumaça. Que tipo de cabo deve ser usado?
A) Cabo com capa de PVC comum
B) Cabo com blindagem de alumínio
C) Cabo de categoria superior
D) Cabo com capa plenum

## 59 (marque 1)
Uma empresa quer 10 Gbps em par trançado de cobre (10GBASE-T, do padrão 802.3) em lances de até 100 metros. Qual é a menor categoria de cabo que atende a toda essa distância?
A) Cat 6a
B) Cat 6
C) Cat 8
D) Cat 5e

## 60 (marque 1)
Um switch tem portas de uplink de 100 Gbps que combinam quatro canais em um único módulo. Qual formato de transceptor encaixa nessas portas?
A) SFP28
B) XFP
C) SFP+
D) QSFP28

## 61 (marque 1)
Um técnico recebeu dois módulos SFP+ com aparência idêntica. Um funciona no switch Ethernet, e o outro só estabelece link no switch da SAN, a 8 Gbps. O que explica a diferença?
A) O segundo módulo foi feito para conector RJ11
B) O segundo módulo usa o formato físico QSFP
C) O segundo módulo só aceita endereços IPv6
D) O segundo módulo é para o protocolo Fibre Channel

## 62 (marque 1)
Um data center usará transceptores que transmitem em várias fibras paralelas ao mesmo tempo. Cada ponta precisa de um só conector que reúna 12 fibras. Qual conector atende?
A) ST
B) MPO
C) LC
D) SC

## 63 (marque 1)
Uma residência recebe internet por cabo coaxial da operadora de TV. Qual conector rosqueado liga esse cabo ao modem?
A) RJ45
B) BNC
C) Tipo F
D) SC

## 64 (marque 1)
Um modem DSL precisa ser ligado à tomada da linha telefônica analógica. Qual conector é usado normalmente nesse cabo?
A) RJ45
B) RJ11
C) MPO
D) LC

## 65 (marque 2)
Ao inventariar um prédio antigo, um técnico encontra conectores com trava de baioneta, que encaixam e giram: alguns em fibra e outros em cabo coaxial. Quais são eles? Escolha duas.
A) SC
B) ST
C) Tipo F
D) BNC
E) LC

## 66 (marque 1)
Seis filiais serão ligadas em malha completa (full mesh), com um link direto entre cada par. Quantos links serão necessários?
A) 15
B) 6
C) 30
D) 5

## 67 (marque 1)
Uma rede de 40 lojas acessa sistemas que ficam só na matriz. Quase não há tráfego entre lojas, e a prioridade é o menor número de circuitos. Qual topologia de WAN é a mais adequada?
A) Malha parcial entre lojas vizinhas
B) Hub and spoke, com a matriz no centro
C) Spine and leaf, com as lojas como folhas
D) Malha completa entre todas as lojas

## 68 (marque 1)
Em uma empresa, os três data centers são interligados entre si por links diretos, e cada um atende suas filiais em estrela. Como se classifica a topologia do conjunto?
A) Malha completa
B) Estrela
C) Híbrida
D) Ponto a ponto

## 69 (marque 2)
Um data center usará a arquitetura spine and leaf. Quais afirmações descrevem corretamente esse projeto? Escolha duas.
A) Os servidores são conectados diretamente aos switches spine
B) Os switches spine se ligam uns aos outros em anel
C) Cada switch leaf se liga a todos os switches spine
D) Servidores em leafs diferentes ficam a uma distância uniforme
E) O projeto exige camadas separadas de core, distribuição e acesso

## 70 (marque 1)
Uma empresa contrata uma ligação dedicada de rádio entre apenas dois prédios, sem nenhum outro local no mesmo enlace. Como se chama essa topologia?
A) Hub and spoke
B) Malha parcial
C) Ponto a multiponto
D) Ponto a ponto

## 71 (marque 1)
Em um campus com o modelo hierárquico de três camadas, onde normalmente se faz o roteamento entre VLANs e se aplicam políticas como listas de acesso?
A) Na camada de acesso
B) Na camada de distribuição
C) Na camada de apresentação
D) Na camada de core

## 72 (marque 1)
Uma empresa de um só prédio, com 150 usuários, quer manter o projeto hierárquico, mas reduzir o custo e a quantidade de equipamentos. O que é mais indicado?
A) Malha completa entre todos os switches de acesso do prédio
B) Core colapsado, com core e distribuição nos mesmos switches
C) Uma única camada de acesso, sem agregação entre os switches
D) Três camadas completas, com pares de switches em cada uma

## 73 (marque 1)
Após dividir um sistema em microsserviços, a equipe nota que o tráfego entre servidores do mesmo data center superou o tráfego trocado com usuários da internet. Como se chama o fluxo que cresceu?
A) Norte-sul
B) Leste-oeste
C) Fora de banda
D) De broadcast

## 74 (marque 1)
Um computador não acessa a rede e mostra o endereço `169.254.18.7`, com máscara `255.255.0.0`. O que esse endereço indica?
A) O computador recebeu um endereço público do provedor
B) O computador recebeu um endereço privado da RFC 1918
C) O computador não obteve resposta de um servidor DHCP
D) O computador está usando o endereço de loopback

## 75 (marque 2)
Um administrador revisa uma lista de endereços e precisa separar os que são privados segundo a RFC 1918. Quais são eles? Escolha duas.
A) `10.255.3.40`
B) `172.31.200.9`
C) `192.169.1.20`
D) `172.32.10.5`
E) `11.0.0.15`

## 76 (marque 1)
Um servidor web responde quando acessado nele mesmo por `127.0.0.1`, mas não responde pelo endereço da placa de rede. O que o teste com `127.0.0.1` comprova?
A) O nome do servidor existe no DNS
B) A placa de rede e o cabo funcionam
C) A pilha TCP/IP e o serviço local funcionam
D) O gateway padrão está acessível

## 77 (marque 1)
No endereçamento por classes do IPv4, a que classe pertence o endereço `191.20.3.4` e qual é a máscara padrão dela?
A) Classe B, com máscara `255.255.0.0`
B) Classe C, com máscara `255.255.255.0`
C) Classe D, com máscara `255.255.255.255`
D) Classe A, com máscara `255.0.0.0`

## 78 (marque 1)
Um técnico tenta configurar `245.10.0.1` em uma placa de rede, e o sistema recusa. Qual é o motivo?
A) O endereço é da classe D, reservada para grupos multicast
B) O endereço é de loopback, usado só dentro do próprio host
C) O endereço é da classe E, reservada para uso experimental
D) O endereço é da classe C, que exige uma máscara /24

## 79 (marque 1)
Um setor precisa de uma sub-rede para 50 dispositivos, com o menor desperdício possível de endereços. Qual prefixo deve ser usado?
A) `/28`
B) `/27`
C) `/26`
D) `/25`

## 80 (marque 1)
Um host usa o endereço `10.4.77.130/21`. Qual é o endereço de broadcast da sub-rede dele?
A) `10.4.79.255`
B) `10.4.95.255`
C) `10.4.77.255`
D) `10.4.80.255`

## 81 (marque 1)
Usando VLSM em `192.168.10.0/24`, a equipe já reservou `192.168.10.0/25` para um setor de 100 hosts. Qual sub-rede deve ser atribuída a um setor de 60 hosts, sem sobreposição e com o menor desperdício?
A) `192.168.10.128/26`
B) `192.168.10.64/26`
C) `192.168.10.128/25`
D) `192.168.10.128/27`

## 82 (marque 1)
Um documento antigo descreve uma rede como `172.20.32.0`, máscara `255.255.240.0`. O novo firewall só aceita notação CIDR. O que deve ser digitado?
A) `172.20.32.0/20`
B) `172.20.32.0/24`
C) `172.20.32.0/19`
D) `172.20.32.0/21`

## 83 (marque 2)
O servidor `192.168.5.70/27` precisa trocar dados com outros hosts sem passar pelo roteador. Quais endereços podem ser atribuídos a esses hosts? Escolha duas.
A) `192.168.5.97`
B) `192.168.5.94`
C) `192.168.5.65`
D) `192.168.5.62`
E) `192.168.5.95`

## 84 (marque 1)
A rede `10.10.0.0/16` será dividida em pelo menos 60 sub-redes de mesmo tamanho. Cada uma deve ter o maior número possível de hosts. Qual prefixo deve ser usado?
A) `/22`
B) `/21`
C) `/24`
D) `/23`

## 85 (marque 2)
Uma empresa com links MPLS, banda larga e 5G nas filiais avalia adotar SD-WAN. Quais características dessa tecnologia atendem ao cenário? Escolha duas.
A) Escolher o caminho conforme a aplicação
B) Funcionar sobre diferentes tipos de link
C) Eliminar a necessidade de links físicos
D) Configurar cada roteador de forma isolada
E) Exigir o mesmo provedor em todas as filiais

## 86 (marque 1)
Uma rede abrirá 90 lojas em locais sem equipe técnica. Um funcionário deve apenas ligar o roteador na tomada e na internet, e o equipamento precisa buscar sozinho a configuração. Qual recurso atende?
A) Encapsulamento de camada 2 (VXLAN)
B) Provisionamento sem intervenção (zero-touch)
C) Tradução de endereços IPv6 para IPv4 (NAT64)
D) Escalonamento automático de instâncias (autoscaling)

## 87 (marque 1)
Dois data centers são interligados por uma rede IP roteada. Uma aplicação exige que máquinas virtuais dos dois locais fiquem no mesmo segmento de camada 2. Qual tecnologia atende?
A) NAT64
B) VXLAN
C) SASE
D) 802.1Q

## 88 (marque 1)
Hoje, quem entra na VPN alcança toda a rede interna. A empresa quer que cada acesso seja autenticado e autorizado por política, e libere só a aplicação necessária, inclusive para quem está no escritório. Qual modelo adotar?
A) Nuvem híbrida com circuito
B) Arquitetura zero trust
C) Defesa baseada no perímetro
D) Core colapsado com VLANs

## 89 (marque 1)
Uma empresa já tem SD-WAN e está satisfeita com ela. Agora quer contratar somente os serviços de segurança entregues pela nuvem, como gateway web seguro, CASB e acesso zero trust. O que ela procura?
A) SSE
B) NFV
C) VXLAN
D) SASE

## 90 (marque 1)
Uma equipe repete à mão os mesmos 15 comandos em cada switch novo e comete erros. Ela quer descrever as tarefas uma vez, em arquivo, e reaplicá-las a qualquer grupo de equipamentos. O que deve usar?
A) Sessões SSH abertas em paralelo
B) Diagramas lógicos sempre atualizados
C) Capturas de pacotes em cada switch
D) Playbooks com tarefas reutilizáveis

## 91 (marque 1)
Uma automação aplica configurações a servidores em nuvem que são criados e removidos várias vezes ao dia. A lista de alvos, mantida à mão, está sempre desatualizada. Qual recurso resolve o problema?
A) Controle de versão
B) Inventário dinâmico
C) Provisionamento zero-touch
D) Agregação de links

## 92 (marque 1)
Dois engenheiros alteram, ao mesmo tempo, o mesmo arquivo de configuração da rede, e a mudança de um apaga a do outro. Qual prática evita a perda e mostra o conflito antes da aplicação?
A) Enviar por e-mail a versão final de cada engenheiro
B) Guardar o arquivo em uma pasta compartilhada da rede
C) Aplicar as mudanças direto nos equipamentos em produção
D) Usar ramificações (branches) em um repositório central

## 93 (marque 1)
Uma empresa começará a usar IPv6, mas parte dos sistemas internos só funciona em IPv4. Os equipamentos suportam as duas versões. Qual abordagem permite que cada host use a versão adequada a cada destino, sem tradução?
A) Tradução NAT64
B) Pilha dupla (dual stack)
C) Endereçamento APIPA
D) Tunelamento 6in4

## 94 (marque 1)
Duas filiais já usam IPv6 internamente, mas o provedor que as interliga só transporta IPv4. Como permitir que os hosts IPv6 das duas filiais se comuniquem entre si?
A) Ativar pilha dupla apenas nos hosts das filiais
B) Traduzir os endereços IPv6 com NAT64 na borda
C) Criar um túnel que leve IPv6 dentro de IPv4
D) Trocar o prefixo IPv6 por um de enlace local

## 95 (marque 1)
Por falta de endereços IPv4, uma operadora móvel entrega somente IPv6 aos aparelhos. Eles ainda precisam acessar sites que só existem em IPv4. Qual mecanismo a operadora deve usar?
A) VXLAN entre a operadora e os sites
B) NAT64 combinado com DNS64
C) Pilha dupla em todos os aparelhos
D) Túnel 6in4 até cada um dos sites

## 96 (marque 1)
Uma filial tem um único roteador e um único link para a matriz. O técnico quer que todo tráfego para redes desconhecidas siga por esse link, com o mínimo de processamento no roteador. O que ele deve configurar?
A) Uma rota padrão estática apontando para a matriz
B) Uma rota estática para cada rede da matriz
C) Uma sessão BGP com o roteador da matriz e tabela completa
D) Uma adjacência OSPF com a matriz na área 0

## 97 (marque 1)
Um roteador aprende a rede da matriz por OSPF (distância administrativa 110) pelo link principal. O administrador quer uma rota estática por um link 5G que só entre na tabela se a rota OSPF desaparecer. Como configurar essa rota estática?
A) Com um prefixo mais específico que o do OSPF
B) Com a distância administrativa padrão
C) Com distância administrativa 120
D) Com distância administrativa 100

## 98 (marque 1)
Uma empresa tem numeração de IP própria e contratou dois provedores de internet. Ela precisa anunciar seu prefixo aos dois e influenciar o caminho usado. Qual protocolo de roteamento deve ser usado com os provedores?
A) OSPF
B) BGP
C) EIGRP
D) RIP

## 99 (marque 1)
Uma empresa com 60 roteadores de três fabricantes diferentes precisa de um protocolo de roteamento interno que use padrão aberto, convirja rápido e permita dividir a rede em áreas. Qual atende?
A) EIGRP
B) BGP
C) RIPv2
D) OSPF

## 100 (marque 1)
Uma rede só com equipamentos Cisco usa um protocolo interno que calcula a métrica com largura de banda e atraso e mantém um sucessor viável para trocar de rota quase na hora. Qual é o protocolo?
A) OSPF
B) EIGRP
C) RIP
D) BGP

## 101 (marque 1)
Um roteador Cisco com valores padrão aprende a rede 10.8.0.0/16 por OSPF e também por EIGRP interno. Qual rota será instalada na tabela de roteamento?
A) A do OSPF, por ser um protocolo de estado de enlace
B) As duas, com balanceamento de carga entre os caminhos
C) A do EIGRP, por ter distância administrativa menor
D) A que tiver a menor métrica entre as duas

## 102 (marque 1)
A tabela de um roteador contém: 10.1.0.0/16 (estática), 10.1.20.0/24 (OSPF), 10.1.20.128/25 (RIP) e 0.0.0.0/0 (estática). Por qual rota será encaminhado um pacote destinado a 10.1.20.140?
A) 10.1.20.0/24
B) 10.1.20.128/25
C) 0.0.0.0/0
D) 10.1.0.0/16

## 103 (marque 1)
Um roteador OSPF conhece dois caminhos para a mesma rede, ambos na mesma área: um com custo 20 e outro com custo 30. Qual critério faz o roteador escolher o primeiro?
A) Contagem de saltos
B) Distância administrativa
C) Métrica
D) Comprimento do prefixo

## 104 (marque 1)
Um escritório com 200 computadores em endereços RFC 1918 recebeu do provedor apenas um IPv4 público. Todos precisam navegar ao mesmo tempo. Qual recurso configurar no roteador de borda?
A) NAT dinâmico com pool
B) NAT estático
C) PAT
D) VIP

## 105 (marque 1)
Um servidor de e-mail na rede interna usa IP privado. Ele precisa ser sempre alcançado pelo mesmo endereço público dedicado e também sair para a internet com esse endereço. Qual tradução usar?
A) Rota estática para o servidor no provedor
B) PAT com o IP da interface WAN
C) NAT estático de um para um
D) NAT dinâmico com pool de endereços

## 106 (marque 1)
Os computadores de uma VLAN usam um único gateway padrão. A empresa instalou um segundo roteador e quer que ele assuma sozinho se o primeiro falhar, sem mudar nada nos computadores. O que implementar?
A) Um FHRP entre os dois roteadores
B) Link aggregation entre os dois roteadores
C) Uma rota estática flutuante em cada um dos roteadores
D) Spanning tree nas portas dos roteadores

## 107 (marque 1)
Dois roteadores usam VRRP na VLAN 30. R1 tem o IP 10.30.0.2, R2 tem 10.30.0.3 e o grupo VRRP usa 10.30.0.1. Qual gateway padrão deve ser entregue aos hosts pelo DHCP?
A) 224.0.0.18
B) 10.30.0.2 e 10.30.0.3
C) 10.30.0.1
D) 10.30.0.2

## 108 (marque 1)
Uma empresa quer redundância de gateway entre um roteador Cisco e um de outro fabricante. Qual protocolo escolher?
A) LACP
B) GLBP
C) HSRP
D) VRRP

## 109 (marque 1)
R1 é o gateway HSRP preferido, com prioridade 150, e R2 tem prioridade 100. Depois de uma manutenção, R1 voltou, mas R2 continuou ativo. O que configurar para que R1 reassuma sozinho nas próximas vezes?
A) Outro IP virtual em R1
B) Prioridade 50 em R2
C) Preempção ligada em R1
D) Prioridade 200 em R1

## 110 (marque 1)
Um escritório tem um switch de camada 2 com três VLANs e um roteador com só uma porta livre. As VLANs precisam se comunicar entre si. Qual configuração atende sem comprar equipamento?
A) Três endereços IP secundários na porta, ligada em modo access
B) Subinterfaces 802.1Q no roteador, uma para cada VLAN
C) Uma VLAN nativa comum às três redes no trunk
D) Uma SVI com roteamento no switch para cada VLAN

## 111 (marque 2)
Um técnico criou a subinterface g0/0.40 para ser o gateway da VLAN 40. Quais duas configurações ela precisa receber para cumprir esse papel? Escolha duas.
A) Endereço MAC próprio registrado no switch
B) Modo access na VLAN 40
C) Prioridade de spanning tree para a VLAN 40
D) Endereço IP na sub-rede da VLAN 40
E) Encapsulamento 802.1Q com o ID 40

## 112 (marque 1)
Um engenheiro divide uma rede OSPF em três áreas. Qual regra de projeto ele deve respeitar?
A) Usar em todos os roteadores o mesmo ID de processo OSPF
B) Dar a cada área um número de AS diferente
C) Manter cada área com um único roteador
D) Ligar as demais áreas à área 0

## 113 (marque 1)
Uma empresa com dois links BGP quer que o tráfego vindo da internet prefira o provedor A e use o B só como reserva. O prefixo anunciado é o mesmo nos dois. Qual ajuste no anúncio ao provedor B ajuda nisso?
A) Aumentar o local preference das rotas recebidas de B
B) Reduzir a distância administrativa das rotas de B
C) Anunciar a B dois prefixos mais específicos
D) Repetir o próprio ASN no AS-path

## 114 (marque 2)
Quais duas características são típicas do roteamento estático em comparação com o dinâmico? Escolha duas.
A) Calcula a métrica pela largura de banda dos links
B) Escala melhor em malhas com muitos roteadores
C) Não troca atualizações com vizinhos
D) Exige ajuste manual quando a topologia muda
E) Descobre novos caminhos sem intervenção

## 115 (marque 1)
Um roteador OSPF tem dois links para a mesma rede, com custos idênticos. O que ele faz por padrão com esses caminhos?
A) Bloqueia um deles para impedir loops de camada 2
B) Instala os dois e divide o tráfego
C) Instala só o de menor endereço de próximo salto
D) Mantém um ativo e outro como sucessor viável

## 116 (marque 1)
Um hospital quer que os computadores da recepção e os equipamentos médicos usem o mesmo switch, mas fiquem em domínios de broadcast separados. Qual recurso configurar?
A) VLANs distintas
B) Jumbo frames
C) Link aggregation
D) Spanning tree

## 117 (marque 1)
A VLAN 70 é permitida no trunk entre SW1 e SW2. Ela existe em SW1, mas não aparece em `show vlan brief` no SW2, onde um novo setor será ligado. O que fazer no SW2 antes de associar as portas?
A) Aumentar a MTU do trunk para 9000 bytes
B) Tornar a VLAN 70 a nativa do trunk
C) Criar uma subinterface para a VLAN 70
D) Criar a VLAN 70 no banco de VLANs

## 118 (marque 1)
Um switch multicamada deve ser o gateway padrão dos hosts da VLAN 25, sem usar roteador externo. Qual interface configurar com o endereço IP do gateway?
A) Uma interface virtual (SVI) da VLAN 25
B) Uma interface de loopback do switch
C) Uma porta trunk que permita a VLAN 25
D) Uma porta access da VLAN 25

## 119 (marque 2)
Um técnico precisa acessar por SSH um switch somente de camada 2 que fica em outra sub-rede. Quais duas configurações no switch permitem esse acesso IP remoto? Escolha duas.
A) Um gateway padrão para o próprio switch
B) Roteamento OSPF entre as VLANs
C) Endereço IP em uma SVI de gerência
D) Um endereço IP em cada porta access
E) Jumbo frames na VLAN de gerência

## 120 (marque 1)
Uma SVI recém-criada para a VLAN 80 aparece como `up/down`. A VLAN existe e está ativa no switch. O que ainda falta para o protocolo de linha subir?
A) Uma porta ativa que carregue a VLAN 80
B) Um grupo VRRP configurado na SVI da VLAN 80
C) Um servidor DHCP com escopo para a VLAN 80
D) Uma rota estática para a rede da VLAN 80

## 121 (marque 1)
Em um trunk 802.1Q com configuração padrão, como é transmitido o tráfego da VLAN nativa?
A) Sem a marca de VLAN
B) Com a marca de VLAN 0
C) Com duas marcas de VLAN
D) Criptografado entre os switches

## 122 (marque 1)
Ao padronizar os trunks de uma rede, a equipe quer tirar a VLAN nativa da VLAN 1 sem causar divergência. Qual configuração adotar?
A) Uma VLAN sem hosts como nativa nas duas pontas
B) Uma VLAN nativa diferente em cada ponta do trunk
C) A VLAN dos usuários como nativa nas duas pontas
D) A VLAN de voz como nativa somente no switch de acesso

## 123 (marque 1)
Cada mesa tem um telefone IP com um computador ligado na porta do próprio aparelho. Há um só cabo por mesa, e voz e dados devem ficar em VLANs diferentes. Como configurar a porta do switch?
A) Agregação LACP entre o telefone e o computador
B) Access somente com a VLAN de voz
C) Access com uma VLAN de dados e uma VLAN de voz
D) Trunk com todas as VLANs do switch permitidas

## 124 (marque 1)
Dois switches de andares diferentes precisam transportar as VLANs 10, 20 e 30 por um único cabo de fibra, preservando a identidade de cada VLAN. O que configurar nas duas portas?
A) Trunk com marcação 802.1Q
B) Access na VLAN 10
C) Autenticação 802.1X na porta
D) Agregação 802.3ad

## 125 (marque 1)
O campo de identificação de VLAN do cabeçalho 802.1Q tem 12 bits. Quantas VLANs utilizáveis isso permite, descontados os valores reservados?
A) 4096
B) 1024
C) 4094
D) 16 milhões

## 126 (marque 1)
O link de 1 Gbps entre dois switches de fabricantes diferentes está saturado. Há mais três portas livres em cada um. A equipe quer somar a capacidade em um único link lógico com redundância. O que usar?
A) Link aggregation com LACP
B) Quatro portas access, cada uma em uma VLAN diferente
C) Quatro trunks independentes entre os dois switches
D) Link aggregation com PAgP

## 127 (marque 2)
Um técnico vai montar um grupo LACP com quatro portas. Quais dois itens precisam ser iguais nas portas para que todas entrem no grupo? Escolha duas.
A) Modo e VLANs permitidas
B) Comprimento dos cabos
C) Velocidade e duplex
D) Descrição da interface
E) Endereço MAC das portas

## 128 (marque 1)
Um servidor está ligado ao switch por quatro links de 1 Gbps em LACP. Uma única cópia de arquivo, em uma só sessão TCP, não passa de 1 Gbps. Qual é a explicação?
A) Cada fluxo usa apenas um link do grupo
B) O LACP exige jumbo frames para somar a banda
C) O LACP mantém três links em espera por padrão
D) O spanning tree bloqueou três dos quatro links

## 129 (marque 1)
As portas de dois switches foram configuradas em um grupo LACP, as duas pontas em modo passivo, e o grupo não se forma. Qual mudança mínima resolve?
A) Trocar o número do grupo em uma das pontas
B) Mudar uma das pontas para o modo on
C) Definir a mesma prioridade LACP nas duas pontas
D) Mudar uma das pontas para o modo ativo

## 130 (marque 1)
Um equipamento industrial antigo tem a porta fixa em 100 Mbps full duplex, sem autonegociação. Como configurar a porta do switch à qual ele será ligado?
A) Autonegociação de velocidade e duplex
B) Fixa em 1 Gbps full duplex
C) Fixa em 100 Mbps full duplex
D) Fixa em 100 Mbps half duplex

## 131 (marque 1)
Três switches foram ligados em triângulo para haver caminho redundante. O que impede que quadros de broadcast circulem sem fim nessa topologia?
A) O campo TTL do cabeçalho Ethernet
B) A marcação 802.1Q nos links entre os switches
C) A tabela MAC, que descarta quadros repetidos
D) O bloqueio de uma porta pelo spanning tree

## 132 (marque 1)
Todos os switches usam a prioridade padrão de spanning tree, e um switch de acesso antigo virou root bridge. A equipe quer que o switch de núcleo seja o root. O que fazer?
A) Aumentar o custo das portas do switch antigo
B) Aumentar a prioridade do switch de núcleo
C) Ativar PortFast nas portas do switch de núcleo
D) Reduzir o valor de prioridade do switch de núcleo

## 133 (marque 1)
Após a queda de um link, a rede com STP original (802.1D) leva de 30 a 50 segundos para se recuperar. Qual mudança reduz esse tempo mantendo a proteção contra loops?
A) Reduzir a MTU nos links entre os switches
B) Adotar o Rapid Spanning Tree (802.1w) nos switches
C) Desativar o spanning tree nos links redundantes
D) Ativar PortFast nos links entre os switches

## 134 (marque 2)
Portas de um switch de acesso só recebem computadores. A equipe quer que elas entrem em encaminhamento na hora e que sejam desativadas se alguém ligar um switch nelas. Quais dois recursos ativar? Escolha duas.
A) BPDU Guard
B) PortFast
C) Root Guard
D) Jumbo frames
E) LACP passivo

## 135 (marque 1)
Um projetista propõe jumbo frames na rede dedicada de backup, em que todos os equipamentos os suportam. Qual benefício justifica a escolha?
A) Isolamento dos quadros de backup em outra VLAN
B) Menos cabeçalhos por volume de dados
C) Compatibilidade com qualquer equipamento da internet
D) Mais velocidade física nas portas

## 136 (marque 1)
Um túnel GRE simples sobre IPv4 passa por uma rede com MTU de 1500 bytes. O GRE acrescenta 24 bytes a cada pacote. Qual MTU de IP configurar no túnel para evitar fragmentação?
A) 1524
B) 1500
C) 1476
D) 9000

## 137 (marque 1)
Uma impressora de rede comum, que não entende marcação de VLAN, deve ficar na VLAN 15. Como configurar a porta do switch?
A) Access na VLAN 1, com voice VLAN 15
B) Access na VLAN 15
C) Trunk com a VLAN 15 marcada e VLAN 1 nativa
D) Trunk permitindo só a VLAN 15

## 138 (marque 1)
Um projetista vai instalar vários access points de 2,4 GHz próximos entre si, com canais de 20 MHz. Quais canais evitam sobreposição entre vizinhos?
A) 1, 6 e 11
B) 1, 4 e 8
C) 6, 7 e 8
D) 36, 40 e 44

## 139 (marque 1)
Um auditório terá 12 access points de 5 GHz e centenas de usuários. A prioridade é reutilizar canais com pouca interferência entre os APs, não o pico por cliente. Qual largura de canal escolher?
A) 20 MHz
B) 40 MHz
C) 160 MHz
D) 80 MHz

## 140 (marque 1)
Um access point de 5 GHz perto de um aeroporto precisa detectar radares e liberar o canal quando houver sinal deles. Qual padrão define esse comportamento?
A) 802.11r
B) 802.1X
C) 802.11h
D) 802.11i

## 141 (marque 1)
Uma empresa vai enviar access points configurados no Brasil para um escritório na Alemanha. O que deve ser ajustado para cumprir a regulamentação local de rádio?
A) O método de criptografia, para uso na Europa
B) O domínio regulatório (código do país)
C) O endereço MAC de cada rádio do AP
D) O SSID, com o código do país no nome da rede

## 142 (marque 1)
Sensores de um galpão grande transmitem poucos dados, ficam longe do access point e atrás de paredes. Qual faixa de frequência é a mais indicada?
A) 6 GHz
B) 2,4 GHz
C) 5 GHz
D) 60 GHz

## 143 (marque 2)
Uma empresa vai ativar um SSID corporativo na faixa de 6 GHz. Quais dois requisitos ela precisa considerar? Escolha duas.
A) O SSID precisa manter WPA2 para clientes antigos
B) Os clientes precisam ter rádio de 6 GHz
C) Os APs passam a cobrir uma área maior que em 2,4 GHz
D) O SSID precisa usar WPA3 ou superior
E) Os canais ficam limitados a 20 MHz de largura

## 144 (marque 1)
Notebooks compatíveis com 2,4 e 5 GHz insistem em se conectar em 2,4 GHz, que está congestionada. O SSID é o mesmo nas duas faixas. Qual recurso do access point os encaminha à faixa menos ocupada?
A) Band steering
B) Ocultação do SSID em 2,4 GHz
C) Captive portal
D) Canal de 40 MHz em 2,4 GHz

## 145 (marque 1)
Um analista vê na varredura o mesmo nome de rede três vezes, cada uma com um identificador no formato de endereço MAC. O que esse identificador representa?
A) O ESSID de cada rede estendida
B) O endereço MAC do controlador central
C) O endereço MAC do cliente conectado
D) O BSSID de cada rádio de AP

## 146 (marque 1)
Um prédio terá 20 access points, e os usuários devem andar por ele sem escolher outra rede nem digitar a senha de novo. Como configurar os APs?
A) Mesmo SSID e mesma segurança em todos
B) Um SSID por andar, com a mesma senha
C) Mesmo SSID e mesmo canal em todos os APs
D) Mesmo SSID, com uma senha diferente em cada um

## 147 (marque 1)
Um pátio ao ar livre precisa de cobertura Wi-Fi. Há energia nos postes, mas não é possível levar cabo de rede até eles. Qual tipo de rede sem fio atende?
A) Infraestrutura, com todos os APs cabeados
B) Ponto a ponto
C) Ad hoc
D) Mesh

## 148 (marque 1)
Dois técnicos em campo querem trocar arquivos entre notebooks por Wi-Fi, sem access point nem roteador. Qual modo de rede usar?
A) Ad hoc
B) Infraestrutura
C) ESS
D) Mesh

## 149 (marque 1)
Dois prédios da mesma empresa ficam a 400 metros um do outro, com visada livre, e uma avenida impede a passagem de cabos. É preciso interligar as duas redes. Qual solução é a mais adequada?
A) Dois APs com antenas omnidirecionais no centro de cada prédio
B) Rede ad hoc formada pelos notebooks dos dois prédios
C) Rede mesh com APs internos nos corredores
D) Enlace ponto a ponto com antenas direcionais

## 150 (marque 1)
Um access point será instalado no centro do teto de uma sala quadrada, para atender usuários em todas as direções. Qual antena escolher?
A) Yagi
B) Omnidirecional
C) Parabólica
D) Painel setorial

## 151 (marque 1)
Um AP montado na parede externa deve cobrir somente o estacionamento em frente, sem espalhar sinal para o prédio vizinho atrás dele. Qual escolha atende?
A) Antena interna do AP em canal mais largo
B) Antena omnidirecional com SSID oculto
C) Antena omnidirecional com potência máxima
D) Antena direcional de painel voltada ao estacionamento

## 152 (marque 1)
Uma rede ainda usa WPA2, e alguns clientes negociam TKIP. Mantendo o WPA2, qual ajuste de criptografia deve ser feito?
A) Permitir somente TKIP
B) Permitir AES e TKIP juntos
C) Trocar a cifra para WEP
D) Permitir somente AES-CCMP

## 153 (marque 1)
Uma pequena empresa usa Wi-Fi com senha compartilhada e quer impedir que alguém capture a conexão e tente adivinhar a senha offline por dicionário. Todos os clientes são novos. O que configurar?
A) WPA3-Personal com SAE
B) WPA2-Personal com AES
C) WPA2-Personal com SSID oculto
D) Rede aberta com captive portal

## 154 (marque 1)
Uma empresa quer adotar WPA3-Personal em 5 GHz, mas parte dos coletores de dados só suporta WPA2 e será trocada em um ano. Como manter um único SSID nesse período?
A) Usar somente WPA3 e abrir exceção por endereço MAC
B) Usar o modo de transição WPA2/WPA3
C) Usar WPA3-Enterprise com certificado nos coletores
D) Usar somente WPA2 com TKIP até a troca

## 155 (marque 1)
Uma empresa com 500 funcionários usa uma única senha de Wi-Fi e precisa trocá-la sempre que alguém sai. Ela quer credencial individual e revogação imediata. O que implantar?
A) Modo Enterprise com 802.1X e RADIUS
B) Modo pessoal com senha mais longa e trocada todo mês
C) Filtro de endereços MAC no controlador sem fio
D) Captive portal com aceite de termos de uso

## 156 (marque 2)
Um hotel quer oferecer Wi-Fi aos hóspedes com aceite dos termos de uso em uma página, sem dar acesso à rede administrativa. Quais dois recursos configurar? Escolha duas.
A) VLAN separada, só com saída para a internet
B) O mesmo SSID da administração, com outra senha
C) Canal exclusivo de 160 MHz para visitantes
D) SSID de visitantes com nome oculto
E) Captive portal no SSID de visitantes

## 157 (marque 1)
Uma empresa já tem um controlador sem fio e troca seus APs autônomos por APs leves. O que passa a ser verdade para cada AP leve recém-ligado?
A) Ele localiza o controlador e recebe dele a configuração
B) Ele passa a exigir uma antena direcional externa
C) Ele precisa ter SSID e segurança configurados localmente
D) Ele deve ficar na mesma VLAN dos usuários sem fio

## 158 (marque 1)
Uma loja precisa de um único access point que funcione sozinho, sem controlador nem assinatura de nuvem. Qual tipo escolher?
A) AP autônomo
B) Controlador sem fio
C) Extensor de sinal
D) AP leve

## 159 (marque 1)
Em um prédio de seis andares, as mesas mais distantes ficam a 150 metros da sala principal de rede. O cabeamento horizontal é de cobre Cat 6. Onde instalar os switches de acesso?
A) Sob as mesas, em cascata de um switch para outro
B) Todos no MDF, com cobre até cada mesa
C) Em IDFs nos andares, ligados ao MDF
D) Todos no MDF, com patch cords mais longos

## 160 (marque 1)
Um técnico precisa localizar o ponto onde o link da operadora entra no prédio e onde ficam os equipamentos centrais que alimentam os demais armários de rede. Para onde ele deve ir?
A) SVI
B) PDU
C) IDF
D) MDF

## 161 (marque 1)
Um rack de 24U já tem 14U ocupadas. O projeto prevê três switches de 1U, um servidor de 4U, um no-break de 3U e um patch panel de 1U. O que concluir?
A) Faltam 3U para acomodar tudo
B) Falta 1U para acomodar tudo
C) Cabe tudo, sem sobra
D) Cabe tudo, com sobra de 1U

## 162 (marque 1)
Switches serão montados com as portas voltadas para o corredor quente, junto às conexões traseiras dos servidores. Qual fluxo de ar encomendar para que puxem ar do corredor frio?
A) Exaustão de ar pelo lado das portas
B) Admissão pelo lado das portas
C) Qualquer sentido, com ventoinha mais rápida
D) Admissão pelas laterais do rack

## 163 (marque 1)
Os cabos horizontais de cobre de um andar chegam direto às portas do switch e se danificam a cada mudança. O que instalar para terminar os cabos fixos e facilitar mudanças?
A) Um segundo switch em cascata no rack
B) Um painel de distribuição de fibra
C) Uma PDU vertical no rack
D) Um patch panel no rack

## 164 (marque 1)
Um cabo óptico de 48 fibras chega ao MDF. As fibras são frágeis e precisam ser emendadas, protegidas e ligadas aos switches por cordões ópticos. Qual componente usar?
A) Módulos SFP ligados direto ao cabo
B) Painel de distribuição de fibra
C) Patch panel de cobre com portas RJ45
D) Conversor de mídia em cada fibra

## 165 (marque 1)
Um rack de rede ficará em um corredor usado por várias empresas de um prédio compartilhado. Não há sala técnica disponível. Qual medida reduz o risco de alguém conectar ou desligar equipamentos?
A) Usar um rack aberto de dois postes
B) Usar um no-break no fundo do rack
C) Usar uma PDU com medição de consumo
D) Usar um rack fechado e com tranca

## 166 (marque 1)
Quedas de energia de poucos segundos reiniciam os switches de uma filial várias vezes por mês. Qual equipamento mantém os switches ligados nesses eventos?
A) No-break (UPS)
B) Gerador a diesel
C) PDU gerenciável
D) Filtro de linha

## 167 (marque 1)
A equipe precisa desligar e religar, a distância, a tomada de um único equipamento travado em um rack de uma filial sem técnicos. Qual item instalar no rack?
A) Patch panel com portas etiquetadas
B) PDU gerenciável por tomada
C) PDU básica com mais tomadas
D) No-break de maior autonomia

## 168 (marque 2)
Um switch de núcleo tem duas fontes redundantes. Quais duas medidas mantêm o equipamento ligado se uma PDU ou um circuito elétrico falhar? Escolha duas.
A) Agregar as portas de uplink com LACP
B) Ligar cada fonte a uma PDU diferente
C) Alimentar as PDUs por circuitos separados
D) Ligar as duas fontes à mesma PDU
E) Manter a segunda fonte desligada como reserva

## 169 (marque 1)
Um rack terá três equipamentos de 690 W cada, ligados a um circuito de 230 V. Qual corrente total o circuito precisa fornecer, considerando fator de potência 1?
A) 6 A
B) 9 A
C) 3 A
D) 27 A

## 170 (marque 2)
Uma empresa vai comprar um no-break para o rack de rede. Quais duas informações são necessárias para dimensioná-lo? Escolha duas.
A) A quantidade de VLANs dos switches
B) A carga total dos equipamentos
C) A categoria dos cabos de rede
D) O tempo de autonomia desejado
E) O tipo de spanning tree em uso

## 171 (marque 1)
Uma sala de rede só tem tomadas de 127 V. O novo switch modular exige, segundo a ficha técnica, alimentação de 200 a 240 V. O que fazer antes da instalação?
A) Providenciar um circuito de 220 V dimensionado
B) Usar um filtro de linha para corrigir a tensão
C) Ligar em 127 V e reduzir as portas em uso
D) Ligar em 127 V usando duas tomadas ao mesmo tempo

## 172 (marque 1)
Uma sala de equipamentos fica com o ar muito seco no inverno. Qual risco aumenta para os equipamentos de rede nessa condição?
A) Corrosão dos contatos
B) Descarga eletrostática
C) Condensação nas placas
D) Interferência entre canais Wi-Fi

## 173 (marque 2)
O sensor de um IDF sem climatização registra umidade constantemente acima do limite do fabricante. Quais dois danos são esperados? Escolha duas.
A) Curto-circuito por condensação
B) Redução do limite de 100 metros do cabo
C) Queda da tensão fornecida pela PDU
D) Corrosão de contatos e conectores
E) Descarga eletrostática mais frequente

## 174 (marque 1)
Um MDF com equipamentos caros precisa de combate automático a incêndio que não deixe água nem resíduos sobre os aparelhos ligados. O que escolher?
A) Detectores de fumaça ligados a uma sirene
B) Sistema de gás com agente limpo
C) Sprinklers comuns de tubo molhado
D) Extintores portáteis de pó químico

## 175 (marque 2)
Em uma sala com corredores frio e quente, os equipamentos do topo dos racks aspiram ar quente que volta pela frente. Quais duas medidas reduzem essa recirculação? Escolha duas.
A) Deixar abertas as unidades vazias dos racks
B) Virar racks alternados em sentidos opostos no corredor
C) Fechar os espaços vazios com painéis cegos
D) Reduzir a umidade da sala ao mínimo possível
E) Instalar contenção no corredor frio ou quente