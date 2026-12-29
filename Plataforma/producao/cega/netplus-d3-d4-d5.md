## 1 (marque 1)
Um técnico terceirizado visitará uma filial pela primeira vez para trocar um switch. Ele precisa saber em que sala o equipamento está, em quais portas os cabos entram e por onde eles passam. Qual documento deve ser enviado a ele?
A) Diagrama físico da rede
B) Diagrama lógico da rede
C) Configuração de referência
D) Acordo de nível de serviço

## 2 (marque 1)
Após comprar outra empresa, a equipe de redes precisa entender como as sub-redes, as VLANs e o roteamento dela se relacionam, sem se preocupar com a posição dos equipamentos. O que deve ser solicitado primeiro?
A) O mapa de calor
B) O diagrama lógico
C) O diagrama de rack
D) O mapa de cabos

## 3 (marque 1)
Um analista quer instalar um servidor de 4U e precisa saber, sem ir ao datacenter, em qual armário há espaço contíguo suficiente. Qual documento responde a isso?
A) Planilha de endereços IP (IPAM)
B) Contrato de nível de serviço (SLA)
C) Diagrama de rack (rack diagram)
D) Diagrama de camada 3 (layer 3 diagram)

## 4 (marque 1)
Durante uma queda, a equipe perdeu 40 minutos puxando cabos para descobrir em qual porta do switch terminava a tomada `3B-17`. Qual documentação teria evitado essa demora?
A) Um mapa de cabos com a identificação das duas pontas
B) Um mapa de calor com a intensidade do sinal por sala
C) Um inventário de licenças com as datas de vencimento
D) Um diagrama de camada 3 com os endereços dos gateways

## 5 (marque 1)
Um analista investiga quais links entre switches são troncos, quais VLANs passam por eles e quais portas o spanning tree bloqueia. Que tipo de diagrama traz essas informações?
A) Diagrama de camada 2
B) Diagrama de camada 1
C) Diagrama de camada 3
D) Diagrama de rack

## 6 (marque 1)
Um switch de núcleo falhou e a equipe não sabe se ainda pode pedir a troca gratuita ao fabricante. Em qual registro essa informação deveria estar?
A) Na seção de camada 1 do diagrama de rede
B) Na cobertura de garantia do inventário de ativos
C) Na linha de base de desempenho do equipamento
D) Na tabela de reservas do servidor DHCP

## 7 (marque 1)
Uma auditoria do fabricante apontou que a empresa ativou recursos avançados em 60 firewalls, mas comprou o direito de uso para 45. Qual controle deveria ter identificado a diferença antes?
A) Gerenciamento de endereços IP (IPAM)
B) Diagrama lógico da rede
C) Teste de recuperação de desastres
D) Inventário de licenças de software

## 8 (marque 1)
Duas equipes criaram, em projetos diferentes, a mesma sub-rede `10.20.30.0/24`. Os endereços eram controlados em planilhas separadas. Qual solução evita melhor que isso se repita?
A) Um servidor NTP em cada filial
B) Uma ferramenta central de IPAM
C) Um contrato de SLA entre as equipes
D) Um coletor central de syslog

## 9 (marque 1)
Uma empresa contrata um link de internet e quer garantir por escrito 99,9% de disponibilidade mensal, com desconto na fatura se a meta não for cumprida. Qual documento estabelece isso?
A) RPO (recovery point objective)
B) NDA (non-disclosure agreement)
C) SLA (service-level agreement)
D) MIB (management information base)

## 10 (marque 1)
Antes de instalar pontos de acesso em um galpão com prateleiras metálicas, a equipe quer documentar onde o sinal ficará fraco. O que ela deve produzir?
A) Um levantamento sem fio com mapa de calor
B) Um relatório de fluxos com as maiores origens
C) Um diagrama de camada 2 com as VLANs
D) Um mapa de cabos com as tomadas do local

## 11 (marque 1)
O fabricante anunciou que um roteador deixou de ser vendido, mas continuará recebendo correções de segurança por mais três anos. Como descrever a situação do equipamento hoje?
A) Chegou ao EOS, mas ainda não ao EOL
B) Está em produção normal, sem data de fim
C) Chegou ao EOL, mas ainda não ao EOS
D) Chegou ao EOL e ao EOS na mesma data

## 12 (marque 2)
Um firewall de borda chegou ao fim do suporte (EOS) do fabricante, mas funciona sem falhas. Quais são as consequências de mantê-lo em produção? Escolha duas.
A) Falhas não terão atendimento do fabricante
B) O equipamento perderá os endereços IP configurados
C) Novas vulnerabilidades ficarão sem correção
D) As regras configuradas deixarão de ser aplicadas
E) O tráfego criptografado passará a ser recusado

## 13 (marque 2)
Uma atualização de firmware corrige uma falha grave nos 200 switches da empresa. Quais ações reduzem o risco de uma parada geral sem adiar demais a correção? Escolha duas.
A) Conferir o hash da imagem e salvar a configuração antes
B) Atualizar todos os switches na mesma janela de manutenção
C) Aplicar primeiro a um grupo piloto e depois avançar em lotes
D) Aguardar um ano até que outras empresas testem a versão
E) Atualizar somente os switches que já apresentaram sintomas

## 14 (marque 1)
Um roteador antigo será doado a uma escola. Qual ação do processo de desativação (decommissioning) é a mais importante para proteger a empresa?
A) Trocar a etiqueta de patrimônio do equipamento
B) Atualizar o firmware para a versão mais recente
C) Renovar o contrato de suporte com o fabricante
D) Apagar a configuração e os dados armazenados

## 15 (marque 2)
Um servidor de arquivos foi desligado e removido do rack. Quais registros devem ser atualizados para concluir a desativação? Escolha duas.
A) A chave pública no certificado da autoridade raiz
B) O número de série na tabela ARP dos switches
C) O item no inventário e no monitoramento
D) O endereço no IPAM e o nome no DNS
E) A versão da MIB nos demais servidores ativos

## 16 (marque 1)
Uma mudança de roteamento aprovada causou lentidão 15 minutos após a execução, e a equipe não sabia como voltar ao estado anterior. Qual item faltou no pedido de mudança?
A) O mapa de calor do ambiente
B) O plano de reversão (rollback)
C) O tempo médio entre falhas
D) O termo de confidencialidade

## 17 (marque 1)
Um gerente pede por telefone que um técnico libere uma porta do firewall ainda hoje. A empresa exige rastreabilidade de quem pediu, quem aprovou e quando foi feito. O que o técnico deve fazer primeiro?
A) Registrar o pedido no sistema de chamados
B) Liberar a porta e avisar a equipe por e-mail
C) Atualizar o diagrama lógico com a porta nova
D) Copiar a regra de outro firewall da empresa

## 18 (marque 1)
Uma rede de lojas quer que todo switch novo comece com os mesmos padrões aprovados de NTP, syslog, banner e serviços desativados. O que a equipe deve manter?
A) Uma lista dos endereços MAC dos switches de todas as lojas
B) Uma captura de pacotes feita na loja com melhor desempenho
C) Uma configuração de referência (golden configuration)
D) Uma cópia diária da configuração de cada switch

## 19 (marque 1)
Um switch queimou. O substituto é idêntico, mas a única cópia da configuração estava na memória do aparelho defeituoso. Qual prática teria permitido a recuperação rápida?
A) Coletar as mensagens de log em um servidor syslog
B) Copiar a configuração para um servidor externo
C) Salvar a configuração ativa na NVRAM do switch
D) Consultar as interfaces do switch por SNMP a cada minuto

## 20 (marque 1)
Uma varredura mostra que alguns switches têm configuração diferente do padrão aprovado, por ajustes manuais feitos em emergências. Qual é a melhor forma de detectar esse desvio continuamente?
A) Medir a disponibilidade dos switches com ping a cada minuto
B) Comparar a configuração em produção com a de referência
C) Acompanhar o uso de CPU dos switches em um painel central
D) Revisar o diagrama físico da rede no fim de cada trimestre

## 21 (marque 1)
Uma equipe quer ser avisada no instante em que um link de roteador cair, sem esperar a próxima consulta periódica do servidor de gerência. Qual recurso do SNMP atende?
A) Comandos SET do gerente
B) Consultas GET do gerente
C) Cadeias de comunidade
D) Traps enviadas pelo agente

## 22 (marque 1)
O servidor de monitoramento recebe de um nobreak apenas números, como `1.3.6.1.4.1.318...`, sem nomes legíveis. O que precisa ser instalado no servidor?
A) O certificado do fabricante
B) A licença de NetFlow
C) O driver de rede do nobreak
D) A MIB do fabricante

## 23 (marque 1)
Uma auditoria exige que o monitoramento SNMP autentique o usuário e criptografe os dados. Qual configuração atende às duas exigências?
A) SNMPv2c com comunidade longa
B) SNMPv3 no nível `noAuthNoPriv`
C) SNMPv3 no nível `authPriv`
D) SNMPv3 no nível `authNoPriv`

## 24 (marque 2)
Alguns equipamentos legados só aceitam SNMPv2c e continuarão monitorados por um ano. Quais medidas reduzem o risco nesse período? Escolha duas.
A) Aceitar consultas SNMP apenas do servidor de gerência
B) Enviar as traps para o endereço de broadcast da rede
C) Ativar a criptografia `priv` no próprio SNMPv2c
D) Trocar as comunidades padrão por outras só de leitura
E) Usar a comunidade `private` em todos os equipamentos

## 25 (marque 1)
O link de uma filial fica saturado à tarde. O gerente quer saber quais hosts e aplicações mais consomem banda, sem guardar o conteúdo das comunicações. Qual fonte de dados é a mais adequada?
A) Captura completa de pacotes no link da filial
B) Dados de fluxo, como NetFlow ou IPFIX
C) Contadores SNMP da interface ligada ao provedor
D) Mensagens syslog geradas pelo roteador da filial

## 26 (marque 1)
Um servidor DHCP parece enviar uma opção com valor incorreto para alguns clientes. O analista precisa ver o conteúdo exato do campo na resposta. Qual método deve usar?
A) Mapa de calor
B) Dados de fluxo
C) Consulta SNMP
D) Captura de pacotes

## 27 (marque 1)
Um usuário diz que a rede está lenta. O roteador mostra 55% de uso no link, e ninguém sabe se isso é normal para o horário. O que a equipe deveria ter coletado antes?
A) Métricas de referência em operação normal
B) Uma cópia da configuração do roteador
C) Uma captura de pacotes após a reclamação
D) Um diagrama físico do link com o provedor

## 28 (marque 1)
Um servidor costuma enviar 2 GB por noite. Hoje enviou 90 GB, e ninguém percebeu até a manhã seguinte. Qual recurso do monitoramento deveria estar ativo?
A) Verificação de disponibilidade por ping
B) Comparação diária dos arquivos de configuração
C) Alerta de anomalia baseado na linha de base
D) Descoberta agendada dos dispositivos da rede

## 29 (marque 2)
Após uma falha, os switches reiniciaram e perderam os logs da memória. Nos que restaram, os horários não coincidem entre os equipamentos. Quais medidas corrigem os dois problemas? Escolha duas.
A) Sincronizar os relógios dos switches por NTP
B) Enviar os logs a um coletor syslog central
C) Aumentar o buffer de log local de cada switch
D) Espelhar a porta de uplink de cada switch
E) Atribuir um IP reservado a cada switch

## 30 (marque 1)
A equipe quer relacionar automaticamente falhas de login na VPN, bloqueios no firewall e alertas dos servidores, e receber um aviso quando o conjunto indicar um ataque. Qual solução atende?
A) Servidor de IPAM
B) Coletor de syslog simples
C) SIEM
D) Coletor de NetFlow

## 31 (marque 1)
Uma empresa usa controladora sem fio em nuvem e quer que os dados de clientes conectados apareçam sozinhos no painel próprio, em formato estruturado, sem copiar telas. O que deve usar?
A) Integração por API
B) Cópia manual da interface gráfica
C) Acesso pela porta de console
D) Redirecionamento por servidor proxy

## 32 (marque 1)
Um analista ligou um notebook com Wireshark em um switch para analisar o tráfego de um servidor na mesma VLAN, mas só vê broadcasts e o próprio tráfego. O que falta configurar?
A) Espelhamento da porta do servidor
B) Rota estática para o servidor
C) Reserva DHCP para o notebook
D) Relay de DHCP na VLAN do servidor

## 33 (marque 1)
Um switch espelha quatro portas de 1 Gb/s muito usadas para uma única porta de 1 Gb/s, onde está o analisador. A captura mostra lacunas que os servidores não registram. Qual é a causa mais provável?
A) O switch bloqueou as portas de origem por spanning tree
B) A porta de destino não comporta a soma do tráfego
C) As portas de origem mudaram para modo half-duplex
D) O analisador está sem a MIB do fabricante do switch

## 34 (marque 1)
Durante um incidente, um analista precisa saber agora quais dispositivos estão ativos em uma sub-rede, fora da rotina habitual de varredura. Que tipo de descoberta ele deve executar?
A) Descoberta ad hoc
B) Descoberta agendada
C) Monitoramento de configuração
D) Análise de linha de base

## 35 (marque 1)
Pequenos roteadores domésticos têm aparecido nas salas sem que a TI saiba. A equipe quer encontrar novos dispositivos todas as semanas, com pouco esforço manual. O que deve implantar?
A) Captura contínua de pacotes no link principal de internet
B) Teste de disponibilidade dos equipamentos já cadastrados
C) Descoberta de rede agendada com comparação de resultados
D) Revisão anual do inventário feita pelos chefes de setor

## 36 (marque 1)
O diretor pergunta quanto tempo o portal da empresa ficou fora do ar no mês, para comparar com o SLA. Qual tipo de monitoramento fornece essa resposta?
A) Monitoramento de disponibilidade
B) Monitoramento de configuração
C) Descoberta de rede
D) Análise de tráfego

## 37 (marque 2)
Um roteador responde a todos os pings, mas os usuários reclamam de lentidão. Quais métricas de desempenho ajudam a confirmar uma sobrecarga no equipamento? Escolha duas.
A) Descartes nas filas das interfaces
B) Data de término da garantia
C) Quantidade de registros DNS
D) Uso de CPU e de memória
E) Número de série do chassi

## 38 (marque 1)
Um coletor recebe mensagens syslog com severidades 0, 3, 5 e 7. Qual delas exige atenção mais urgente?
A) Severidade 3
B) Severidade 0
C) Severidade 5
D) Severidade 7

## 39 (marque 1)
O servidor de gerência consulta os roteadores por SNMP normalmente, mas nunca recebe as traps enviadas por eles. Há um firewall no caminho. Qual porta deve ser liberada em direção ao servidor?
A) TCP 443
B) UDP 514
C) UDP 162
D) UDP 161

## 40 (marque 1)
Uma loja pode perder, no máximo, 15 minutos de registros de vendas em caso de desastre. Qual métrica expressa essa exigência?
A) RTO
B) MTBF
C) RPO
D) MTTR

## 41 (marque 1)
A diretoria aceita que o sistema de pedidos fique parado por até 4 horas após um desastre. A restauração completa do backup leva 9 horas. O que se pode concluir?
A) O RTO não é atendido pela estratégia atual
B) O RPO não é atendido pela estratégia atual
C) O MTBF do sistema caiu para menos de 9 horas
D) O SLA do provedor de internet foi descumprido

## 42 (marque 1)
Um switch teve quatro falhas no ano, com reparos de 1, 2, 2 e 3 horas. Qual é o MTTR?
A) 2 horas
B) 8 horas
C) 3 horas
D) 4 horas

## 43 (marque 1)
Ao comparar dois modelos de fonte de alimentação, a equipe quer o que, em média, funciona por mais tempo antes de falhar de novo. Qual indicador deve ser maior?
A) RTO
B) MTTR
C) RPO
D) MTBF

## 44 (marque 1)
Uma empresa quer apenas um espaço com energia e refrigeração para onde levar equipamentos após um desastre. Ela aceita semanas de parada para pagar o menor custo. Qual site atende?
A) Warm site
B) Cold site
C) Site ativo-ativo
D) Hot site

## 45 (marque 1)
Um banco precisa retomar as operações em minutos, em outro local, com equipamentos ligados e dados replicados quase em tempo real. O custo é secundário. Qual opção é adequada?
A) Warm site
B) Hot site
C) Cold site
D) Backup em fita externo

## 46 (marque 1)
Uma empresa mantém um segundo local com links, servidores e switches instalados, mas precisa restaurar os backups mais recentes antes de operar. A retomada leva algumas horas. Que tipo de site é esse?
A) Warm site
B) Hot site
C) Jump host
D) Cold site

## 47 (marque 1)
Dois firewalls formam um par. Um processa todo o tráfego, e o outro apenas acompanha o estado das sessões para assumir se o primeiro falhar. Qual é o modelo?
A) Agregação de links
B) Site frio
C) Ativo-passivo
D) Ativo-ativo

## 48 (marque 1)
Dois balanceadores operam em ativo-ativo, cada um com 70% de uso. O que tende a acontecer se um deles falhar?
A) O restante assumirá tudo sem impacto, pois o modelo garante folga total
B) O restante ficará sobrecarregado, pois receberia 140% da sua capacidade
C) O restante entrará em modo de espera até que o outro seja reparado
D) O tráfego parará por completo, pois ativo-ativo não tolera nenhuma falha

## 49 (marque 1)
Uma equipe se reúne para discutir, passo a passo, como reagiria à perda do datacenter. Nenhum sistema é desligado. Qual teste está sendo feito?
A) Exercício de mesa (tabletop)
B) Descoberta de rede ad hoc
C) Levantamento de linha de base
D) Teste de validação com failover

## 50 (marque 1)
O plano de recuperação foi discutido em reunião, mas a diretoria quer prova de que o site alternativo assume os serviços dentro do RTO. O que deve ser feito?
A) Um teste de validação com virada real para o site alternativo
B) Uma consulta ao SLA do fornecedor do site alternativo
C) Um segundo exercício de mesa com participantes de outras áreas
D) Uma revisão do diagrama lógico dos dois sites da empresa

## 51 (marque 2)
Ao planejar a recuperação de desastres, quais afirmações sobre as métricas estão corretas? Escolha duas.
A) O RPO influencia a frequência de backup ou de replicação
B) O RTO influencia a escolha entre cold, warm e hot site
C) O MTBF deve ser o menor possível em equipamentos críticos
D) O RTO e o RPO devem ter sempre o mesmo valor em minutos
E) O MTTR indica quantos dados podem ser perdidos na falha

## 52 (marque 1)
Uma impressora precisa receber sempre o mesmo endereço, mas a equipe quer continuar administrando tudo no servidor DHCP. O que deve ser configurado?
A) Um tempo de concessão menor para toda a rede
B) Uma exclusão com o endereço IP da impressora
C) Um relay DHCP no switch em que está a impressora
D) Uma reserva para o endereço MAC da impressora

## 53 (marque 1)
Um escopo DHCP vai de `192.168.5.1` a `192.168.5.254`, mas os endereços de `.1` a `.20` são usados por equipamentos com IP manual. Como evitar conflitos sem recriar o escopo?
A) Criar uma exclusão de `.1` a `.20`
B) Aumentar a concessão para 30 dias
C) Ativar um relay no gateway da rede
D) Criar uma reserva para o endereço `.1`

## 54 (marque 1)
A rede de visitantes de um aeroporto usa uma sub-rede /24. Cada pessoa fica cerca de uma hora, mas os endereços acabam ao meio-dia. A concessão DHCP é de 8 dias. Qual é o ajuste mais simples?
A) Instalar um segundo servidor com o mesmo escopo ativo
B) Criar uma reserva DHCP para o aparelho de cada visitante
C) Ampliar a concessão para trinta dias em toda a rede
D) Reduzir a concessão para algo próximo de uma hora

## 55 (marque 1)
Os clientes de uma sub-rede recebem IP e máscara por DHCP e acessam recursos locais, mas não alcançam nenhuma outra rede. O gateway aparece vazio. O que falta no servidor DHCP?
A) A opção 42 (servidores NTP)
B) A opção 51 (tempo de concessão)
C) A opção 3 (router)
D) A opção 6 (servidores DNS)

## 56 (marque 1)
O servidor DHCP fica na VLAN 10. Os clientes da VLAN 20 não recebem endereço, embora o escopo da VLAN 20 exista no servidor. O que configurar no roteador?
A) Um IP helper na interface da VLAN 10
B) Uma rota padrão na interface da VLAN 20
C) Uma exclusão do endereço da VLAN 20
D) Um IP helper na interface da VLAN 20

## 57 (marque 1)
Um host IPv6 cria sozinho o próprio endereço global, sem servidor DHCPv6, usando o prefixo anunciado pelo roteador. Qual mecanismo está em uso?
A) DHCPv6 com estado
B) Relay DHCP
C) SLAAC
D) APIPA

## 58 (marque 1)
Os hosts de uma LAN Ethernet não geram endereço por SLAAC, embora recebam os anúncios do roteador. O prefixo anunciado é um `/80`. Qual é a correção adequada?
A) Trocar o endereço link-local dos hosts
B) Desativar os anúncios do roteador na LAN
C) Anunciar um prefixo `/96` na interface
D) Anunciar um prefixo `/64` na interface

## 59 (marque 1)
Uma empresa quer que os resolvedores confirmem que as respostas DNS da zona dela são autênticas e não foram alteradas. O sigilo das consultas não é necessário. O que deve implantar?
A) Zona secundária
B) DNS over TLS (DoT)
C) DNS over HTTPS (DoH)
D) DNSSEC

## 60 (marque 1)
A empresa quer criptografar as consultas DNS dos notebooks, mas a equipe precisa identificar esse tráfego facilmente no firewall por uma porta dedicada. Qual opção escolher?
A) DNS tradicional
B) DNSSEC
C) DNS over TLS
D) DNS over HTTPS

## 61 (marque 2)
Um servidor web atende em `203.0.113.50` e em `2001:db8::50`. Quais registros permitem que os clientes encontrem os dois endereços pelo nome? Escolha duas.
A) MX
B) NS
C) A
D) PTR
E) AAAA

## 62 (marque 1)
O nome `loja.exemplo.com` deve apontar para o nome fornecido por uma plataforma externa, cujo endereço IP muda sem aviso. Qual registro usar?
A) A
B) CNAME
C) MX
D) TXT

## 63 (marque 1)
Um domínio tem dois registros MX: `mail1` com preferência 10 e `mail2` com preferência 20. Como os servidores remetentes se comportam?
A) Tentam `mail2` primeiro e usam `mail1` se ele falhar
B) Dividem as mensagens igualmente entre os dois servidores
C) Tentam `mail1` primeiro e usam `mail2` se ele falhar
D) Enviam uma cópia de cada mensagem aos dois servidores

## 64 (marque 1)
Um serviço externo pede que a empresa prove que controla o domínio publicando um código no DNS. Qual tipo de registro costuma ser usado?
A) AAAA
B) PTR
C) NS
D) TXT

## 65 (marque 1)
Um sistema de segurança só tem o endereço `10.8.4.15` e precisa descobrir o nome do host. O que deve existir no DNS interno?
A) Um registro CNAME em uma zona direta
B) Um registro NS em uma zona reversa
C) Um registro A em uma zona direta
D) Um registro PTR em uma zona reversa

## 66 (marque 1)
Ao consultar um nome externo, o `nslookup` mostra a mensagem de resposta não autoritativa. O que isso significa?
A) O nome consultado não existe em nenhum servidor
B) O servidor consultado está com o relógio atrasado
C) A resposta falhou na validação de assinatura DNSSEC
D) A resposta veio de um servidor que não hospeda a zona

## 67 (marque 1)
Uma filial precisa responder a consultas da zona interna mesmo com o link para a matriz fora do ar. As alterações devem continuar centralizadas na matriz. O que instalar na filial?
A) Um segundo servidor DNS primário independente
B) Um arquivo hosts em cada computador da filial
C) Um resolvedor recursivo sem cópia da zona
D) Um servidor DNS secundário da zona

## 68 (marque 1)
Um computador envia uma única pergunta ao servidor DNS da empresa, e este consulta os servidores raiz, de TLD e autoritativos até obter a resposta final. Que papel o servidor da empresa exerce?
A) Servidor autoritativo do nome
B) Servidor secundário da zona
C) Servidor de tempo stratum 1
D) Resolvedor recursivo

## 69 (marque 1)
Um desenvolvedor quer testar um site novo, usando o nome de produção apenas no próprio computador, sem alterar o DNS da empresa. O que deve editar?
A) O registro PTR na zona reversa
B) O arquivo hosts local
C) O registro A no DNS interno
D) O escopo no servidor DHCP

## 70 (marque 1)
Um roteador pode sincronizar com quatro servidores NTP igualmente acessíveis, de stratum 1, 3, 5 e 16. O que a informação de stratum indica?
A) O de stratum 1 está mais próximo da fonte de referência
B) O de stratum 3 aceita no máximo três clientes por vez
C) O de stratum 5 é cinco vezes mais preciso que os demais
D) O de stratum 16 é o relógio atômico principal da rede

## 71 (marque 1)
Uma subestação elétrica precisa sincronizar equipamentos com precisão inferior a um microssegundo na rede local, com switches compatíveis. Qual protocolo é o indicado?
A) NTS
B) NTP
C) SNMP
D) PTP

## 72 (marque 1)
Uma empresa sincroniza seus servidores pela internet e teme que um atacante altere as respostas de hora. Ela quer autenticação criptográfica sem distribuir chaves manualmente. O que usar?
A) Network Time Security (NTS)
B) DNS over TLS (DoT)
C) NTP com chave simétrica
D) Precision Time Protocol (PTP)

## 73 (marque 2)
Uma filial com 30 mesas precisa de ligação permanente com a matriz, e vendedores em viagem precisam entrar na mesma rede pelo próprio notebook. Quais tipos de VPN atendem às duas necessidades? Escolha duas.
A) Client-to-site para os notebooks dos vendedores
B) Site-to-site em cada hotel usado pelos vendedores
C) Site-to-site entre os gateways da matriz e da filial
D) Clientless para ligar as redes das duas unidades
E) Console remoto para as mesas instaladas na filial

## 74 (marque 1)
Consultores externos precisam acessar um portal interno a partir de computadores nos quais não podem instalar programas. Qual acesso remoto é o mais indicado?
A) VPN client-to-site com agente
B) VPN clientless pelo navegador
C) VPN site-to-site com a consultoria
D) Conexão pela porta de console

## 75 (marque 2)
Uma empresa pretende trocar o túnel completo (full tunnel) da VPN dos funcionários remotos por um túnel dividido (split tunnel). Quais efeitos ela deve esperar? Escolha duas.
A) Acesso à VPN sem instalar um cliente
B) Fim da criptografia do tráfego interno
C) Ligação permanente entre duas filiais
D) Menos inspeção central da navegação
E) Menor uso do link de internet da matriz

## 76 (marque 1)
Um órgão exige que todo o tráfego de internet dos notebooks remotos passe pelo filtro e pela inspeção da sede. Qual configuração de VPN atende?
A) Acesso clientless a um portal
B) Túnel completo (full tunnel)
C) Túnel dividido (split tunnel)
D) Gerência fora de banda (out-of-band)

## 77 (marque 2)
Administradores usam Telnet e páginas HTTP para gerenciar switches pela rede. A empresa quer manter a linha de comando e a interface gráfica, mas proteger as senhas no trajeto. O que adotar? Escolha duas.
A) SSH para a linha de comando
B) HTTPS para a interface gráfica
C) SNMPv2c para a alteração de parâmetros
D) TFTP para a troca de configurações
E) Cabo de console para todos os acessos

## 78 (marque 1)
Um switch novo, ainda sem endereço IP, precisa receber a primeira configuração. Qual método de conexão usar?
A) Sessão SSH
B) Chamada de API REST
C) Interface gráfica por HTTPS
D) Porta de console

## 79 (marque 1)
Uma equipe quer que os administradores acessem os servidores da rede protegida somente a partir de um ponto controlado, com MFA e gravação das sessões. O que implantar?
A) Um coletor de fluxos
B) Um cold site
C) Um jump host
D) Um relay DHCP

## 80 (marque 2)
Uma mudança errada derrubou a rede de produção de uma filial distante, e ninguém conseguiu acessar o roteador para corrigir. Quais opções oferecem gerência out-of-band para esse caso? Escolha duas.
A) Sessão SSH pela interface WAN de produção
B) Porta de gerência ligada a um link próprio
C) VLAN de gerência nos mesmos links
D) Servidor de console com modem celular
E) Segundo usuário administrador no roteador

## 81 (marque 1)
Um portal interno envia formulários com dados de saúde por HTTP. Um analista consegue ler o conteúdo com uma captura na rede. Qual medida resolve esse problema?
A) Exigir senhas mais longas dos usuários
B) Criptografar o disco do servidor do portal
C) Usar TLS entre o navegador e o portal
D) Guardar os formulários em outro servidor

## 82 (marque 1)
Um notebook com relatórios de clientes foi furtado, desligado, de um carro. Qual controle, se já estivesse ativo, impediria a leitura dos arquivos ao ligar o disco em outro computador?
A) Senha de login do Windows
B) Filtro de conteúdo da web
C) VPN com túnel completo ativa
D) Criptografia completa do disco

## 83 (marque 1)
Uma empresa vai usar certificados em centenas de servidores internos e quer que todos os computadores confiem neles sem exceções manuais. O que deve implantar?
A) Uma CA interna com a raiz distribuída aos computadores
B) Um único certificado autoassinado copiado para os servidores
C) Um certificado autoassinado diferente em cada servidor
D) Uma chave simétrica compartilhada entre servidores e usuários

## 84 (marque 1)
Ao abrir a página de administração de um firewall novo, o navegador avisa que o certificado não é confiável. O endereço está correto, e o equipamento acabou de sair da caixa. Qual é a causa mais provável?
A) O certificado é autoassinado pelo equipamento
B) O equipamento já foi invadido por um atacante
C) O navegador não aceita sites sem um registro PTR
D) O firewall está usando HTTP em lugar de HTTPS

## 85 (marque 1)
O acesso à VPN pede usuário e senha. A empresa quer autenticação multifator. Qual acréscimo cumpre esse requisito?
A) Uma segunda senha trocada todo mês
B) Um PIN de seis dígitos memorizado
C) Uma pergunta secreta sobre a infância
D) Um código gerado no celular do usuário

## 86 (marque 2)
Uma empresa está classificando fatores de autenticação. Quais itens pertencem à categoria de algo que o usuário é? Escolha duas.
A) Senha complexa
B) Impressão digital
C) Token físico
D) Reconhecimento da íris
E) Cartão inteligente

## 87 (marque 1)
Funcionários precisam digitar a senha em oito sistemas por dia e passaram a reutilizar senhas fracas. A empresa quer um único login para todos. O que deve implantar?
A) SSO
B) NAC
C) RBAC
D) PKI

## 88 (marque 1)
Uma empresa tem centenas de aplicações na nuvem de terceiros e não quer que elas armazenem as senhas dos funcionários. O login deve ocorrer no provedor de identidade próprio. Qual padrão permite isso no navegador?
A) RADIUS
B) TACACS+
C) SNMPv3
D) SAML

## 89 (marque 1)
A empresa quer controlar quais comandos cada administrador pode executar em roteadores e registrar cada comando. Qual protocolo de AAA é mais adequado?
A) RADIUS
B) LDAP
C) SAML
D) TACACS+

## 90 (marque 1)
Um servidor RADIUS foi instalado atrás de um firewall. A empresa usará as portas padrão atuais para autenticação e para contabilização (accounting). O que deve ser liberado?
A) TCP 1812 e TCP 1813
B) TCP 49 e UDP 49
C) UDP 1812 e UDP 1813
D) TCP 389 e TCP 636

## 91 (marque 1)
Uma aplicação consulta o diretório corporativo por LDAP simples na porta 389, e as credenciais aparecem em uma captura. Qual mudança resolve com o menor impacto na aplicação?
A) Passar a usar LDAPS na porta 636
B) Passar a usar RADIUS na porta 1812
C) Mover o LDAP simples para a porta 3389
D) Aumentar o tamanho da senha da aplicação

## 92 (marque 1)
Usuários do aplicativo autenticador relatam que os códigos de 30 segundos (TOTP) passaram a ser recusados. O servidor de autenticação está com o relógio quatro minutos adiantado. O que fazer?
A) Pedir aos usuários que troquem a senha principal da conta
B) Aumentar para dez o número de dígitos de cada código
C) Sincronizar o servidor com uma fonte de hora confiável
D) Liberar a porta de saída do aplicativo autenticador

## 93 (marque 1)
Uma analista entra no sistema com senha e token corretos, mas recebe a mensagem de que não pode abrir a pasta de salários. Qual etapa do controle de acesso negou o pedido?
A) Contabilização
B) Autorização
C) Autenticação
D) Criptografia

## 94 (marque 1)
Um estagiário precisa apenas consultar o estado das portas dos switches. Hoje ele usa uma conta de administrador completa. Qual princípio está sendo violado?
A) Localidade de dados
B) Menor privilégio
C) Alta disponibilidade
D) Autenticação multifator

## 95 (marque 1)
Em um hospital, as permissões são dadas a cada pessoa. Quando alguém muda de setor, os acessos antigos ficam. Qual modelo simplifica a gestão e reduz esse acúmulo?
A) Autenticação baseada em tempo (TOTP)
B) Controle de acesso baseado em função (RBAC)
C) Filtragem de endereços físicos (MAC)
D) Infraestrutura de chaves públicas (PKI)

## 96 (marque 1)
Tablets de um depósito só devem abrir o sistema de estoque quando estiverem dentro do terreno da empresa. Qual recurso atende?
A) Honeypot
B) Geofencing
C) Single sign-on
D) Port security

## 97 (marque 1)
Equipamentos sumiram de uma sala técnica. A porta tem fechadura eletrônica, mas a empresa não consegue ver quem levou os itens. Qual controle físico deve ser acrescentado?
A) Câmera voltada para a porta e para os racks
B) Segunda fechadura do mesmo tipo na porta
C) ACL no switch que atende à sala técnica
D) Certificado digital nos equipamentos da sala

## 98 (marque 1)
Um armário de rede fica no corredor de uma escola, com acesso de alunos. Qual medida evita de forma mais direta que alguém mexa nos cabos e nas portas?
A) Ativar a criptografia do tráfego dos alunos
B) Trancar o armário e controlar quem tem a chave
C) Instalar uma câmera apontada para o corredor
D) Colocar um honeypot na rede dos alunos

## 99 (marque 1)
A equipe de segurança instala um servidor falso, com aparência vulnerável e sem dados reais, para observar as técnicas de quem tentar invadi-lo. O que é esse servidor?
A) Jump host
B) Honeynet
C) Honeypot
D) Servidor proxy

## 100 (marque 1)
Pesquisadores querem observar como um invasor se move entre servidores, estações e switches, sem expor a rede real. Qual recurso é o mais adequado?
A) Um único honeypot
B) Uma honeynet isolada
C) Uma screened subnet
D) Uma rede de convidados

## 101 (marque 1)
Um roteador usa uma versão com falha conhecida. Um grupo criminoso procura equipamentos assim e usa um código próprio para invadi-los. Como se chama o código usado?
A) Exploit
B) Vulnerabilidade
C) Ameaça
D) Risco

## 102 (marque 1)
Dois servidores têm a mesma falha. Um está isolado em laboratório; o outro atende clientes pela internet. Por que o segundo deve ser corrigido primeiro?
A) O risco dele é maior
B) A vulnerabilidade dele é diferente
C) O exploit só funciona pela internet
D) A criptografia dele é mais fraca

## 103 (marque 1)
Um atacante alterou o valor de uma transferência durante a transmissão, sem que o sistema notasse. Qual elemento da tríade CIA foi diretamente violado?
A) Integridade
B) Confidencialidade
C) Autorização
D) Disponibilidade

## 104 (marque 1)
Um órgão público só pode guardar dados de cidadãos em servidores localizados no próprio país. Um projeto quer usar um provedor de nuvem global. O que verificar primeiro?
A) Se o provedor oferece login único aos funcionários
B) Se dados e cópias podem ficar em uma região no país
C) Se o provedor mantém um honeypot em cada região
D) Se o tráfego até o provedor usa criptografia TLS

## 105 (marque 1)
Uma loja aceita cartões e mantém os terminais de pagamento na mesma rede dos computadores administrativos. Qual mudança reduz o escopo da avaliação do PCI DSS?
A) Publicar os terminais na internet com endereço público
B) Aumentar a velocidade do link usado pelos terminais
C) Segmentar a rede e isolar os terminais de pagamento
D) Colocar os computadores e os terminais na rede de visitantes

## 106 (marque 1)
Uma loja virtual brasileira vende para pessoas que estão na União Europeia e armazena nome, endereço e histórico de compras delas. Qual regulamento europeu precisa ser considerado?
A) PCI DSS
B) GDPR
C) SCADA
D) SAML

## 107 (marque 2)
Um prédio terá 80 câmeras IP e sensores de baixo custo, que raramente recebem atualizações. Quais medidas reduzem o dano se um deles for invadido? Escolha duas.
A) Permitir só o tráfego de que eles precisam
B) Colocá-los em uma VLAN exclusiva para IoT
C) Colocá-los na mesma VLAN dos servidores
D) Reservar para eles os primeiros IPs do escopo
E) Dar um endereço IP público a cada um

## 108 (marque 2)
Uma fábrica quer ligar a rede de escritório à rede dos sensores IIoT e dos controladores industriais (SCADA/ICS), que param se receberem tráfego inesperado. Quais medidas são adequadas? Escolha duas.
A) Unir as redes em uma VLAN para simplificar o suporte
B) Reiniciar os controladores a cada correção do escritório
C) Fazer varreduras agressivas só fora da produção
D) Separar as redes de TI e de OT com um firewall
E) Liberar a navegação na internet nos controladores

## 109 (marque 2)
Uma clínica quer oferecer Wi-Fi a pacientes sem dar acesso aos sistemas internos nem deixar que um aparelho ataque o outro. Quais configurações atendem? Escolha duas.
A) VLAN de convidados com saída só para a internet
B) Rede interna com o nome (SSID) oculto
C) SSID de convidados na VLAN dos servidores
D) Isolamento entre clientes no ponto de acesso
E) Rede interna com senha trocada todos os dias

## 110 (marque 1)
Funcionários querem ler o e-mail corporativo no celular pessoal. A empresa precisa poder apagar os dados dela sem tocar nas fotos do funcionário. Qual abordagem atende?
A) Restauração de fábrica do aparelho na saída do funcionário
B) Acesso do aparelho à mesma VLAN dos servidores internos
C) Política de BYOD com contêiner corporativo no aparelho
D) Cadastro do endereço MAC do aparelho no ponto de acesso

## 111 (marque 1)
Um site recebe milhões de requisições vindas de milhares de endereços em vários países e deixa de responder. Bloquear alguns IPs não adianta. Que ataque é esse?
A) DDoS
B) VLAN hopping
C) DNS spoofing
D) DoS de origem única

## 112 (marque 1)
Um atacante envia pequenas consultas a servidores DNS abertos, com o IP da vítima como origem. A vítima recebe respostas muito maiores. O que ocorre?
A) Inundação da tabela MAC do switch
B) Transferência de zona não autorizada
C) Ataque de amplificação por reflexão
D) Envenenamento de cache no resolvedor

## 113 (marque 2)
Um atacante ligou o notebook a uma porta de usuário em modo dinâmico, negociou um tronco com o switch e passou a ver várias VLANs. Quais ajustes nas portas de usuário impedem esse tipo de VLAN hopping? Escolha duas.
A) Desativar a negociação de tronco (DTP)
B) Liberar todas as VLANs nas portas
C) Fixar as portas no modo de acesso
D) Aumentar a velocidade das portas
E) Usar o mesmo gateway nas VLANs

## 114 (marque 1)
Em um teste autorizado, uma estação envia quadros com duas marcações 802.1Q. O primeiro switch retira a marca externa, e o segundo entrega o quadro em outra VLAN. Qual é a limitação típica desse ataque?
A) O ataque depende de conhecer a senha do switch
B) Os quadros só alcançam a VLAN do próprio atacante
C) O ataque funciona somente em redes sem fio abertas
D) As respostas da vítima não voltam ao atacante

## 115 (marque 1)
Um switch passou a aprender milhares de endereços MAC por segundo em uma única porta e começou a repetir quadros unicast por todas as portas da VLAN. O que o atacante pretende?
A) Alterar os nomes guardados no cache do resolvedor
B) Lotar a tabela MAC para capturar o tráfego alheio
C) Esgotar os endereços do servidor DHCP da rede
D) Tomar o endereço do gateway para receber pacotes

## 116 (marque 2)
Um notebook invadido anuncia o próprio MAC como sendo o do gateway, por meio de respostas ARP falsas. Quais impactos esse ARP poisoning pode causar na rede? Escolha duas.
A) Aumento do número de VLANs no switch
B) Leitura do tráfego enviado ao gateway
C) Troca dos registros no DNS autoritativo
D) Perda de acesso das estações a outras redes
E) Remoção da senha de administrador do switch

## 117 (marque 2)
Quais recursos do switch, usados em conjunto, bloqueiam servidores DHCP falsos e respostas ARP falsificadas? Escolha duas.
A) Link aggregation
B) Dynamic ARP Inspection
C) DHCP snooping
D) Port mirroring
E) Voice VLAN

## 118 (marque 1)
Todos os clientes de um resolvedor passam a chegar a um site falso ao digitar o endereço do banco. O registro no servidor autoritativo está correto. O que aconteceu?
A) O switch teve a tabela de MACs esgotada
B) O servidor autoritativo do banco foi alterado
C) O cache do resolvedor foi envenenado
D) O arquivo hosts de um usuário foi modificado

## 119 (marque 1)
Em uma rede de hotel, um atacante observa a consulta DNS de uma vítima e responde antes do servidor legítimo, com um IP falso. O servidor não foi alterado. Como se chama essa técnica?
A) VLAN hopping
B) DNS spoofing
C) MAC flooding
D) Dumpster diving

## 120 (marque 1)
Várias estações receberam um gateway desconhecido. A equipe descobre um roteador doméstico ligado a uma tomada de rede, distribuindo endereços. Qual é o problema?
A) Esgotamento do escopo do servidor oficial
B) Expiração do certificado do roteador oficial
C) Envenenamento do cache do servidor DNS
D) Servidor DHCP não autorizado (rogue)

## 121 (marque 1)
Um funcionário ligou o próprio ponto de acesso na tomada da sala para melhorar o sinal, com senha simples. Como classificar esse equipamento e qual é o risco?
A) Jump host, que concentra o acesso dos administradores
B) Evil twin, que imita o nome da rede para enganar usuários
C) Honeypot, que atrai invasores para longe da rede real
D) Rogue AP, que abre uma entrada não controlada na rede

## 122 (marque 1)
Em um café, o notebook de um executivo se conecta a uma rede com o mesmo nome do Wi-Fi do local, mas criada por um atacante com sinal mais forte. Que ataque é esse?
A) ARP spoofing
B) Rogue DHCP
C) Evil twin
D) Shoulder surfing

## 123 (marque 1)
Um atacante se posicionou entre dois sistemas, retransmitindo as mensagens e lendo parte delas. Os dois lados acreditam falar diretamente. Qual medida mais reduz a chance de sucesso?
A) Troca dos endereços IP dos sistemas toda semana
B) TLS com validação de certificados nos dois lados
C) Aumento da largura de banda entre os sistemas
D) Backup diário dos dados trocados pelos sistemas

## 124 (marque 1)
Um e-mail que imita o suporte de TI pede que os funcionários confirmem a senha em um link. Qual é o ataque e a melhor reação do funcionário?
A) Phishing: responder pedindo a identificação do remetente
B) Phishing: não clicar e informar a segurança
C) Dumpster diving: apagar a mensagem da caixa
D) Tailgating: não clicar e avisar a portaria

## 125 (marque 1)
Um visitante usou a planta da rede e uma lista de ramais encontradas no lixo do escritório para enganar a recepção. Qual medida combate a origem do problema?
A) Criptografar os discos dos servidores
B) Ativar o port security nos switches
C) Triturar documentos antes do descarte
D) Instalar filtros de privacidade nas telas

## 126 (marque 1)
Uma funcionária digita senhas em um saguão movimentado, e alguém atrás dela observa o teclado e a tela. Qual controle reduz diretamente esse risco?
A) Filtro de privacidade e atenção ao redor
B) Triturador de papel e coletor lacrado
C) ACL e segmentação da rede sem fio
D) Catraca e porta com intertravamento

## 127 (marque 2)
Uma pessoa com caixas nas mãos entra no datacenter logo atrás de um funcionário, que segurou a porta por educação. Quais controles evitam esse tipo de entrada? Escolha duas.
A) Antecâmara com duas portas (mantrap)
B) Filtro de URL na saída para a internet
C) Treinamento para cada um usar o crachá
D) Criptografia dos discos dos servidores
E) Aumento do prazo de retenção dos logs

## 128 (marque 1)
Um malware se espalha sozinho entre servidores, aproveitando uma falha em um serviço de rede, sem que ninguém abra arquivos. Que tipo de malware é e o que mais limita a propagação?
A) Ransomware; pagamento rápido do valor exigido
B) Worm; correção da falha e segmentação da rede
C) Trojan; aviso para não instalar programas piratas
D) Keylogger; troca de todas as senhas dos servidores

## 129 (marque 2)
Durante o preparo de um switch novo, quais ações fazem parte do reforço de segurança (hardening) do equipamento? Escolha duas.
A) Desativar portas e serviços sem uso
B) Deixar todas as portas em modo dinâmico
C) Trocar a senha padrão de fábrica
D) Manter o Telnet como acesso reserva
E) Manter a comunidade SNMP `public`

## 130 (marque 1)
Uma empresa quer que os notebooks só entrem na rede se tiverem antivírus atualizado e disco criptografado. Os demais devem ir para uma rede de correção. Qual solução usar?
A) NAC com verificação de postura
B) Filtragem por endereço MAC
C) ACL na interface do gateway
D) Port security com um MAC por porta

## 131 (marque 1)
Tomadas de rede de um auditório devem permanecer bloqueadas até que o usuário se autentique com a credencial corporativa. No 802.1X, qual é o papel do switch?
A) Servidor de autenticação, que valida a senha
B) Autoridade certificadora, que emite os certificados
C) Autenticador, que repassa as credenciais ao servidor
D) Suplicante, que apresenta as próprias credenciais

## 132 (marque 1)
Uma porta com port security deve descartar os quadros de MACs não autorizados e registrar a violação, sem desligar a porta para o dispositivo legítimo. Qual modo usar em um switch Cisco?
A) `protect`
B) `shutdown`
C) `sticky`
D) `restrict`

## 133 (marque 1)
Uma loja protege o Wi-Fi interno apenas com uma lista de endereços MAC permitidos. Por que isso é insuficiente?
A) O MAC muda sempre que o aparelho recebe outro IP
B) A lista bloqueia qualquer uso de criptografia no Wi-Fi
C) O atacante pode observar e copiar um MAC permitido
D) A lista só funciona em redes que usam o IPv6

## 134 (marque 1)
Um administrador que conhecia a chave pré-compartilhada da VPN entre filiais deixou a empresa. Qual prática de gestão de chaves deve ser aplicada agora?
A) Guardar a chave atual em um cofre com acesso restrito
B) Substituir a chave e revogar a antiga nas duas pontas
C) Enviar a chave atual por e-mail ao novo responsável
D) Copiar a chave atual para as demais filiais da empresa

## 135 (marque 1)
Uma ACL tem, nesta ordem: 1) permitir `10.1.0.0/16` para qualquer destino; 2) negar o host `10.1.5.9`. O host continua com acesso. O que fazer?
A) Colocar a regra de negação antes da permissão
B) Reiniciar o roteador para recarregar a lista
C) Trocar a permissão por uma regra que libere tudo
D) Acrescentar outra negação no fim da lista

## 136 (marque 1)
Um roteador Cisco recebeu uma ACL com uma única linha, que nega Telnet. Depois disso, todo o restante do tráfego naquela interface parou. Qual é a explicação?
A) A interface desliga quando nega um pacote
B) A ACL só pode ter regras de permissão
C) O Telnet é necessário aos demais protocolos
D) Existe uma negação implícita no fim da lista

## 137 (marque 1)
A escola quer bloquear o endereço `jogos.example.com`, mas manter liberado `aulas.example.com`, hospedado no mesmo IP. Qual controle usar?
A) Filtragem de URL no firewall ou no proxy
B) ACL que bloqueia o IP de destino
C) Port security nas portas dos alunos
D) ACL que bloqueia a porta TCP 443

## 138 (marque 1)
A empresa quer impedir o download de arquivos executáveis mesmo quando eles vêm de sites permitidos. Qual recurso atende?
A) Filtragem de URL por lista
B) Tradução de endereços (NAT)
C) Filtragem de conteúdo
D) Filtragem de MAC

## 139 (marque 1)
Ao configurar um firewall novo, a equipe precisa atribuir zonas às interfaces. Qual classificação e regra padrão é a mais segura?
A) Internet como confiável, com entrada registrada em log
B) Rede interna e internet na mesma zona confiável
C) Internet como não confiável, com entrada negada por padrão
D) Rede de convidados na mesma zona dos servidores

## 140 (marque 1)
Uma empresa hospeda um site público e um banco de dados interno. Se o site for invadido, o atacante não deve alcançar a rede interna livremente. Onde colocar o servidor web?
A) Em uma screened subnet, separada por firewall
B) Na rede interna, com redirecionamento de porta
C) Diretamente na internet, sem passar pelo firewall
D) Na rede de convidados, ao lado dos visitantes

## 141 (marque 1)
Um usuário abre um chamado dizendo apenas que a rede está ruim. Segundo a metodologia de solução de problemas da CompTIA, o que o técnico deve fazer primeiro?
A) Trocar o cabo de rede da estação por um novo
B) Elaborar um plano de ação com os riscos previstos
C) Registrar no chamado a causa raiz do problema
D) Perguntar ao usuário o que falha e desde quando

## 142 (marque 1)
Na segunda-feira, um setor inteiro perdeu acesso a um sistema que funcionava na sexta. O técnico já conhece os sintomas e quem foi afetado. Qual pergunta ajuda mais a concluir a identificação do problema?
A) Quem vai aprovar a compra de um novo switch?
B) Houve alguma mudança na rede no fim de semana?
C) Qual foi o custo do equipamento instalado no setor?
D) Onde será arquivada a documentação do incidente?

## 143 (marque 1)
Um técnico recebe um chamado de estação sem rede. Antes de pensar em falhas de roteamento, ele confere se o cabo está conectado e se a porta tem luz de link. Que princípio ele está aplicando?
A) Questionar o óbvio
B) Escalar o chamado
C) Medida preventiva
D) Lições aprendidas

## 144 (marque 1)
Uma técnica investiga uma falha de acesso verificando primeiro o cabeamento, depois o link, depois o endereço IP e, por fim, a aplicação. Qual abordagem ela usou?
A) De cima para baixo (top-to-bottom)
B) De baixo para cima (bottom-to-top)
C) Dividir para conquistar (divide and conquer)
D) Duplicação do problema (duplicate the problem)

## 145 (marque 1)
Diante de um site interno inacessível, o analista começa com um `ping` ao servidor. Como há resposta, ele descarta as camadas inferiores e passa a examinar o serviço. Qual abordagem foi usada?
A) Dividir para conquistar
B) De baixo para cima
C) De cima para baixo
D) Tentativa e erro

## 146 (marque 1)
Um técnico achava que a falha era do servidor DNS, mas o teste mostrou que a resolução de nomes funciona normalmente. Qual é o próximo passo na metodologia?
A) Montar o plano de ação para substituir o DNS
B) Estabelecer uma nova teoria ou escalar o caso
C) Reiniciar o servidor DNS mesmo assim, por garantia
D) Documentar o caso como resolvido e encerrar

## 147 (marque 1)
Foi confirmado que um switch central precisa de atualização de firmware para corrigir uma falha. Antes de aplicá-la, o que a metodologia exige?
A) Um plano de ação com os possíveis efeitos
B) A verificação da funcionalidade do sistema
C) Uma nova teoria sobre a causa provável
D) O registro das lições aprendidas no caso

## 148 (marque 1)
Depois de corrigir uma rota estática, o técnico confirma que o site remoto voltou a responder. O que ele deve fazer em seguida?
A) Perguntar aos usuários quando a falha começou
B) Testar todos os serviços e aplicar prevenção
C) Definir uma teoria da causa provável da falha
D) Avaliar os efeitos potenciais da alteração

## 149 (marque 1)
A mesma falha de rede volta a cada seis meses, e cada técnico recomeça a investigação do zero. Qual etapa da metodologia vem sendo negligenciada?
A) Documentar achados, ações e resultados
B) Testar a teoria da causa provável
C) Reunir informações com os usuários
D) Implementar a solução encontrada

## 150 (marque 1)
Um usuário relata que a impressora de rede não responde e que, além disso, o Wi-Fi da sala de reunião cai. Como o técnico deve tratar o chamado?
A) Procurar uma só causa para os dois
B) Abordar cada problema separadamente
C) Trocar o ponto de acesso e a impressora
D) Resolver apenas o que foi citado primeiro

## 151 (marque 1)
Um técnico de primeiro nível confirma que a falha está no roteador da operadora, ao qual ele não tem acesso. Qual ação está de acordo com a metodologia?
A) Reiniciar todos os equipamentos internos
B) Formular outra teoria até achar uma causa local
C) Escalar para a operadora com as evidências
D) Encerrar o chamado, pois a causa é externa

## 152 (marque 1)
Um usuário afirma que o sistema trava ao anexar arquivos. O técnico pede a ele que repita os mesmos passos em outra estação. Qual é o objetivo dessa ação?
A) Duplicar o problema para delimitar sua origem
B) Documentar as lições aprendidas com a falha
C) Verificar a funcionalidade completa do sistema
D) Implementar uma solução de contorno definitiva

## 153 (marque 2)
Um analista está na etapa de identificar o problema. Quais ações pertencem a essa etapa? Escolha duas.
A) Identificar os sintomas
B) Implementar medidas preventivas
C) Determinar se algo mudou
D) Prever os efeitos da correção
E) Registrar as lições aprendidas

## 154 (marque 1)
Uma teoria foi confirmada: um servidor DHCP não autorizado distribui endereços na rede. Qual é a sequência correta das próximas etapas?
A) Implementar, planejar, documentar e verificar
B) Planejar, implementar, verificar e documentar
C) Verificar, planejar, implementar e documentar
D) Documentar, verificar, planejar e implementar

## 155 (marque 1)
Um erro só aparece na página web de um sistema; as demais aplicações do mesmo servidor funcionam bem. O técnico quer a abordagem que chegue mais rápido à causa. Por onde deve começar?
A) De cima para baixo, pela camada de aplicação
B) Pela troca da placa de rede do servidor
C) Pela revisão das rotas entre as sub-redes
D) De baixo para cima, pela camada física

## 156 (marque 2)
Um técnico quer trocar a máscara de sub-rede de um roteador para testar uma teoria em horário comercial. Quais cuidados são adequados antes da mudança? Escolha duas.
A) Ter um meio de desfazer a alteração
B) Encerrar o chamado antes de iniciar o teste
C) Fazer várias mudanças de uma só vez
D) Avaliar quem será afetado pela mudança
E) Apagar a configuração anterior do roteador

## 157 (marque 1)
Um transceptor monomodo de 1310 nm foi ligado com um cordão multimodo OM3 em um enlace longo. O link oscila e há muitos erros. Qual é a correção adequada?
A) Trocar os conectores LC do enlace por conectores SC
B) Instalar um terminador de 50 ohms nas pontas da fibra
C) Usar cordões e fibra monomodo em todo o enlace
D) Configurar as duas portas do enlace em half duplex

## 158 (marque 1)
Um lance de 90 metros em cabo Categoria 6, em bom estado, fica instável a 10 Gbps. As duas portas aceitam 1, 2,5, 5 e 10 Gbps, e o cabo só poderá ser trocado no próximo ano. O que fazer até lá?
A) Colocar as portas do enlace em half duplex
B) Limitar as duas portas do enlace a 5 Gbps
C) Trocar os conectores por outros do tipo LC
D) Aumentar a MTU das portas para 9000 bytes

## 159 (marque 1)
Em uma fábrica, um cabo UTP passa ao lado de motores elétricos. A conexão apresenta erros somente quando as máquinas estão ligadas. Qual troca de cabo ataca a causa?
A) Substituir por um cabo do tipo rollover
B) Substituir por cabo UTP da mesma categoria
C) Substituir por cabo STP devidamente aterrado
D) Substituir por um cabo UTP do tipo crossover

## 160 (marque 1)
O certificador reprova um cabo recém-crimpado por NEXT elevado. O técnico vê que os pares foram destrançados por vários centímetros antes do conector. Que problema isso causou?
A) Conflito de duplex
B) Loop de camada 2
C) Diafonia (crosstalk)
D) Atenuação do sinal

## 161 (marque 1)
Uma câmera foi instalada a 140 metros do switch com um único lance de cabo Cat 6 e perde a conexão com frequência. Qual é a causa mais provável?
A) Diafonia por excesso de conectores
B) Atenuação por exceder 100 metros
C) Máscara de sub-rede configurada errada
D) Categoria insuficiente para 100 Mbps

## 162 (marque 1)
Um novo enlace de fibra entre dois switches não sobe. Os módulos são idênticos, a fibra está íntegra, e há luz saindo dos dois lados. O que verificar primeiro?
A) Se os dois switches estão na mesma VLAN nativa
B) Se o TX de um lado chega ao RX do outro
C) Se a tabela de rotas tem uma rota padrão
D) Se o servidor DHCP tem endereços disponíveis

## 163 (marque 1)
Um cabo foi crimpado com o padrão T568A em uma ponta e T568B na outra. Ele liga um computador a um switch antigo sem Auto-MDIX, e o link não sobe. Por quê?
A) O cabo virou rollover e só funciona em portas de console
B) O cabo virou crossover, e TX e RX ficaram trocados
C) O cabo passou a aceitar somente enlaces half duplex
D) O cabo perdeu a blindagem e passou a captar interferência

## 164 (marque 1)
Um testador de cabos indica que os pinos 3 e 6 estão abertos em um patch cord recém-feito. O que o técnico deve concluir?
A) A porta do switch foi desativada por um administrador
B) Há terminação incorreta no par dos pinos 3 e 6
C) O cabo é de categoria inferior à exigida pelo enlace
D) O orçamento de energia PoE do switch foi ultrapassado

## 165 (marque 2)
Um técnico quer reduzir as causas de degradação do sinal em novos lances de cabo UTP. Quais práticas ajudam? Escolha duas.
A) Respeitar o raio mínimo de curvatura
B) Manter o cabo longe de reatores e motores
C) Destrançar os pares por todo o trajeto
D) Passar os dados no conduíte da energia
E) Apertar bem as abraçadeiras plásticas

## 166 (marque 1)
Uma interface de switch acumula erros de CRC de entrada desde que o cabo foi prensado por um móvel. O que esse contador indica?
A) Quadros descartados por falta de espaço em fila
B) Quadros enviados a endereços MAC desconhecidos
C) Quadros que chegaram com o conteúdo corrompido
D) Quadros bloqueados por uma lista de acesso da porta

## 167 (marque 1)
Ao analisar uma interface Ethernet, o técnico vê o contador de runts crescendo. O que são runts?
A) Quadros maiores que o tamanho máximo
B) Quadros com marcação 802.1Q
C) Quadros recebidos fora de ordem
D) Quadros menores que 64 bytes

## 168 (marque 1)
Um servidor de armazenamento foi configurado com MTU de 9000, e a porta do switch, ainda em 1500, passou a contar giants. Qual é a melhor correção?
A) Trocar o cabo do servidor por outro mais curto
B) Aumentar o limite de MACs na porta do switch
C) Habilitar jumbo frames em todo o caminho
D) Desativar o spanning tree na porta do servidor

## 169 (marque 1)
A porta de uplink de um switch não tem erros de CRC, mas o contador de output drops cresce nos horários de pico. O que está acontecendo?
A) A porta foi desligada pelo administrador
B) A fila de saída enche e o excesso é descartado
C) O vizinho usa um padrão PoE incompatível
D) O cabo do uplink está corrompendo os quadros

## 170 (marque 1)
Um computador novo não obtém link. No switch, `show interfaces` mostra a porta como `administratively down`. Qual comando corrige a situação?
A) `no shutdown` na interface
B) `switchport mode trunk` na interface
C) `clear counters` na interface
D) `clear mac address-table dynamic`

## 171 (marque 1)
Um usuário ligou um pequeno switch na tomada de rede da sua mesa, e a porta corporativa entrou em `err-disabled`. A porta tem port security com limite de um MAC. O que fazer?
A) Trocar o cabo e aguardar o link se recuperar
B) Desligar o spanning tree em todo o switch
C) Remover o switch extra e reativar a porta
D) Reativar a porta e manter o switch do usuário

## 172 (marque 1)
Dois switches usam um EtherChannel com LACP. Em `show etherchannel summary`, uma das portas aparece como suspensa. Qual é a causa mais provável?
A) Falta de endereços livres no escopo do servidor DHCP
B) Configuração da porta diferente das demais do grupo
C) Ausência de uma rota padrão na tabela dos switches
D) Endereço IP repetido entre os dois switches do enlace

## 173 (marque 2)
Um switch PoE de 370 W alimenta 24 telefones e várias câmeras. Dois novos pontos de acesso não ligam nele, embora funcionem em outro switch igual e menos ocupado. Quais ações resolvem a causa? Escolha duas.
A) Alimentar os pontos de acesso por injetores
B) Mover parte das cargas para outro switch PoE
C) Trocar os cabos de cobre por fibra monomodo
D) Trocar os pontos de acesso por outro padrão
E) Limpar a tabela de endereços MAC do switch

## 174 (marque 1)
Uma câmera com aquecedor precisa de 25 W. O switch fornece somente IEEE 802.3af e tem energia de sobra. A câmera reinicia quando o aquecedor liga. Qual solução é adequada?
A) Fixar a velocidade da porta em 100 Mbps
B) Trocar o cabo Cat 6 por um cabo Cat 8
C) Usar uma porta ou um injetor 802.3at
D) Reduzir a quantidade de câmeras no switch

## 175 (marque 1)
Um técnico liga um módulo SFP+ de 10 Gbps 10GBASE-LR a um módulo 10GBASE-SR na outra ponta. O link não sobe. Por quê?
A) Os módulos exigem que as portas sejam half duplex
B) Os módulos usam comprimentos de onda diferentes
C) Os módulos precisam de energia PoE pelo enlace
D) Os módulos SFP+ só funcionam com cabos de cobre

## 176 (marque 2)
Um enlace óptico oscila. O módulo tem sensibilidade mínima de recepção de -14 dBm e o switch informa Rx de -19 dBm, com Tx normal na outra ponta. Quais ações ajudam a achar e corrigir a causa? Escolha duas.
A) Mudar a prioridade de root bridge do switch
B) Inspecionar e limpar os conectores da fibra
C) Medir a perda do trecho com medidor óptico
D) Aumentar a MTU nas duas interfaces do enlace
E) Instalar um atenuador óptico junto do receptor

## 177 (marque 1)
Uma porta foi fixada em 100 Mbps full duplex, e o equipamento na outra ponta ficou em negociação automática. A conexão funciona, mas é muito lenta e há late collisions em um dos lados. Qual é o problema?
A) Conflito de endereço IP
B) Divergência de VLAN nativa
C) Divergência de duplex
D) Falha de root bridge

## 178 (marque 2)
Quais condições podem fazer os erros de CRC aumentarem em uma interface de cobre? Escolha duas.
A) Porta na VLAN incorreta
B) Interferência eletromagnética
C) Rota padrão inexistente
D) Conector RJ-45 malcrimpado
E) Escopo DHCP sem endereços

## 179 (marque 1)
Um data center quer ligar dois equipamentos no mesmo rack a 40 Gbps com cabo de cobre em par trançado, a 10 metros de distância. A tentativa com Cat 6A não atinge a velocidade. Qual cabo é o indicado?
A) Categoria 7 com RJ-11
B) Categoria 5e dupla
C) Categoria 8
D) Categoria 6 blindada

## 180 (marque 1)
Alguém ligou as duas pontas de um mesmo cabo em dois switches não gerenciados já interligados. Em segundos, a rede inteira parou e os LEDs das portas piscam sem parar. O que ocorreu?
A) Tempestade de broadcast causada por um loop
B) Atenuação do sinal no cabo recém-instalado
C) Esgotamento dos endereços do escopo de DHCP
D) Rota padrão removida do roteador de borda

## 181 (marque 1)
Após a instalação de um switch antigo e lento em uma sala, todo o tráfego entre os switches do prédio passou a atravessá-lo. As prioridades de STP nunca foram alteradas. O que explica isso?
A) Ele foi eleito root bridge pelo MAC mais baixo
B) Ele recebeu do DHCP o primeiro endereço da faixa
C) Ele foi eleito root bridge por ter menos portas
D) Ele assumiu a função de gateway padrão da rede

## 182 (marque 1)
Dois switches têm dois cabos entre si, com STP ativo e sem agregação. Um técnico nota que uma das portas está em blocking e abre um chamado de falha. O que deve ser respondido?
A) É um erro: o STP deve ser desligado nela
B) É o esperado: a porta evita um loop na rede
C) É uma violação: há um MAC proibido na porta
D) É um defeito: o cabo precisa ser substituído

## 183 (marque 1)
Um técnico liga um servidor a uma porta com STP clássico (802.1D) e consulta o estado logo em seguida. A porta aparece em learning, e o servidor ainda não se comunica. O que está ocorrendo?
A) A porta aprende MACs, mas ainda não encaminha quadros
B) A porta foi desativada por uma violação de segurança
C) A porta encaminha quadros, mas não aprende endereços
D) A porta foi bloqueada por ser um caminho redundante

## 184 (marque 1)
O log do switch registra que o mesmo endereço MAC alterna entre as portas 5 e 12 várias vezes por segundo, e a rede está lenta. Qual é a causa mais provável?
A) Loop de camada 2 entre as portas
B) Cabo da porta 5 acima de 100 metros
C) Registro DNS apontando errado
D) Senha incorreta no servidor RADIUS

## 185 (marque 1)
Em um switch que não é a raiz, qual é o papel da porta com o menor custo de caminho até o root bridge?
A) Porta alternativa (alternate)
B) Porta desabilitada (disabled)
C) Porta raiz (root port)
D) Porta designada (designated)

## 186 (marque 1)
Depois de mudar de mesa, um usuário do financeiro recebe um endereço da rede de visitantes e não acessa seus sistemas. O computador e o cabo estão bons. O que corrigir?
A) O padrão PoE configurado na nova porta
B) A VLAN de acesso atribuída à nova porta
C) O tamanho da concessão no escopo DHCP
D) O endereço do gateway na opção do DHCP

## 187 (marque 1)
A VLAN 40 foi criada em dois switches ligados por tronco, mas os hosts dela só se comunicam dentro do mesmo switch. As outras VLANs passam normalmente. O que verificar?
A) Se a VLAN 40 está permitida no tronco
B) Se os hosts têm a mesma velocidade
C) Se o servidor DNS conhece a VLAN 40
D) Se o cabo do tronco está danificado

## 188 (marque 1)
Uma ACL foi criada para barrar o acesso dos visitantes a um servidor, mas eles continuam entrando. As linhas estão certas, porém `show access-lists` não mostra nenhum acerto, mesmo durante os testes. O que verificar?
A) A quantidade de endereços livres no escopo DHCP
B) A interface e a direção em que ela foi aplicada
C) O tamanho máximo dos quadros na porta do servidor
D) O registro reverso do servidor no DNS interno

## 189 (marque 1)
Um setor passou da rede 10.3.0.0/24 para 10.3.0.0/23. Desde então, só os hosts com endereços 10.3.1.x não acessam o servidor. A ACL do roteador contém `permit ip 10.3.0.0 0.0.0.255 any`. Qual é a correção?
A) Mudar a máscara curinga da linha para 0.0.1.255
B) Mudar a máscara curinga da linha para 0.0.0.127
C) Mudar a VLAN dos hosts 10.3.1.x para a VLAN 1
D) Mudar o gateway dos hosts para o IP do servidor

## 190 (marque 2)
A equipe quer impedir que um switch ligado por engano a uma tomada de usuário altere a topologia de STP ou crie um loop. Quais medidas ajudam? Escolha duas.
A) Definir a prioridade do root bridge central
B) Ativar BPDU guard nas portas de acesso
C) Configurar as portas dos usuários como tronco
D) Aumentar a MTU nas portas dos usuários
E) Desativar o STP nas portas dos usuários

## 191 (marque 1)
Um roteador alcança todas as redes internas, mas nenhum usuário acessa a internet. Em `show ip route`, aparece a mensagem `Gateway of last resort is not set`. O que falta?
A) Uma rota padrão para o provedor
B) Uma VLAN nativa no link do provedor
C) Uma ACL que libere a rede interna
D) Um escopo DHCP para os usuários

## 192 (marque 1)
A matriz envia pacotes a uma filial nova, e uma captura mostra que eles chegam ao servidor de lá. As respostas, porém, nunca voltam à matriz. O servidor tem gateway correto. Qual é a causa mais provável?
A) O roteador da filial não tem rota para a matriz
B) O escopo de DHCP da matriz está esgotado
C) O roteador da matriz não tem rota para a filial
D) O cabo do servidor da filial está rompido

## 193 (marque 1)
Um `traceroute` a uma rede remota mostra os mesmos dois roteadores se alternando até o limite de saltos. O que isso indica?
A) Um loop de roteamento entre os dois
B) Um loop de spanning tree entre os dois
C) Um firewall que descarta os pacotes
D) Um servidor DNS com registro incorreto

## 194 (marque 1)
Um computador Windows aparece com o endereço 169.254.18.7 e não acessa a rede. Outros computadores do setor, ligados antes, funcionam. O escopo do DHCP mostra 100% de uso. Qual é a causa?
A) Endereço duplicado no segmento
B) Máscara incorreta no escopo ativo
C) Esgotamento do pool de endereços
D) Registro incorreto no servidor DNS

## 195 (marque 1)
Um servidor com IP fixo perde a conexão de forma intermitente. O roteador registra que o mesmo endereço IP aparece ora com um MAC, ora com outro. Qual é a causa?
A) O servidor está com o gateway padrão errado
B) A porta do servidor está com o duplex errado
C) O servidor DNS retorna um registro expirado
D) Outro equipamento usa o mesmo endereço IP

## 196 (marque 1)
Um computador com IP fixo acessa a impressora e os servidores da própria sub-rede, mas nada fora dela. Os vizinhos funcionam normalmente. O que verificar primeiro?
A) O gateway padrão configurado no computador
B) O escopo de endereços do servidor DHCP
C) A rota padrão instalada no roteador de borda
D) O estado do link do computador no switch

## 197 (marque 1)
Uma sub-rede usa 172.16.8.0/22. Um host foi configurado como 172.16.9.20 com máscara 255.255.255.0 e gateway 172.16.8.1. Por que ele não sai da rede local?
A) A faixa 172.16.0.0 não pode ser usada em redes locais
B) A máscara deixa o gateway fora da sub-rede do host
C) O gateway precisa terminar em 254 para funcionar
D) O endereço 172.16.9.20 é o de broadcast da sub-rede

## 198 (marque 1)
A rede é 192.168.10.0/25. Um host com IP 192.168.10.30 foi configurado, por engano, com a máscara 255.255.255.0. Ele acessa a internet, mas não alcança 192.168.10.200, que fica em outra sub-rede. Por quê?
A) Ele precisa de um registro DNS para o endereço 200
B) Ele usa um endereço reservado para a rede /25 inteira
C) Ele trata o destino como remoto e usa um gateway falso
D) Ele trata o destino como local e não usa o gateway

## 199 (marque 1)
Um servidor foi movido para outra VLAN, com a porta do switch já ajustada. Agora ele não se comunica nem com o próprio gateway da nova rede. O IP fixo não foi alterado. O que fazer?
A) Limpar a tabela de rotas do roteador de borda
B) Configurar IP, máscara e gateway da nova sub-rede
C) Voltar a porta do switch para o modo tronco
D) Aumentar a duração da concessão no servidor DHCP

## 200 (marque 2)
Um host não acessa a internet, e o técnico suspeita das configurações de IP. Quais achados explicam sozinhos a falha? Escolha duas.
A) Máscara de sub-rede 255.255.254.0
B) Endereço na faixa 169.254.0.0/16
C) Endereço de host terminado em 100
D) Endereço na faixa 192.168.0.0/16
E) Gateway padrão em outra sub-rede

## 201 (marque 1)
Uma rota estática para 10.50.0.0/16 está na configuração, mas não aparece em `show ip route`. Não há outra rota para essa rede. Qual é a causa mais provável?
A) A rede de destino não responde ao ping
B) A rota estática precisa do OSPF ativo
C) O próximo salto não é alcançável
D) A distância administrativa é igual a 1

## 202 (marque 2)
Todos os dias, às 9h, o link de 200 Mbps de um escritório chega a 98% de uso, e todas as aplicações ficam lentas. Nesse horário, os computadores baixam atualizações. Quais ações aliviam o congestionamento sem ampliar o link? Escolha duas.
A) Trocar os cabos das estações por Cat 8
B) Agendar as atualizações para a noite
C) Desativar o spanning tree nos switches
D) Aumentar o tempo de concessão do DHCP
E) Priorizar as aplicações críticas com QoS

## 203 (marque 1)
Uma empresa contratou um link de 1 Gbps, mas nenhum teste passa de 100 Mbps. O provedor entrega a velocidade correta no seu equipamento, e o firewall da borda tem portas Fast Ethernet. Onde está o problema?
A) No DHCP, que entrega endereços insuficientes
B) No provedor, que limita o link contratado
C) No DNS, que atrasa o início das conexões
D) No firewall, que é o gargalo do caminho

## 204 (marque 1)
Um enlace Gigabit Ethernet, sem erros nem concorrência, atinge cerca de 940 Mbps em uma cópia por TCP. O cliente reclama que não chega a 1000 Mbps. Qual é a explicação?
A) Os cabeçalhos dos protocolos usam parte da capacidade
B) O cabo do enlace tem mais do que 100 metros de extensão
C) A porta negociou half duplex e perde quadros por colisão
D) O switch descarta quadros porque a fila de saída está cheia

## 205 (marque 1)
Um arquivo de 9 GB precisa ser enviado por um link de 100 Mbps. Desprezando a sobrecarga dos protocolos e considerando 1 GB igual a 1000 MB, qual é o tempo mínimo aproximado?
A) 90 segundos
B) 2 horas
C) 9 minutos
D) 12 minutos

## 206 (marque 1)
Depois da troca de operadora, o tempo de resposta até um servidor na mesma cidade subiu de 8 ms para 150 ms. Não há perda, e o link está ocioso. O `tracert` mostra saltos em outro país. Qual é a causa?
A) Perda de pacotes no equipamento da borda
B) Latência causada por um caminho mais longo
C) Resolução de nomes lenta no servidor DNS
D) Congestionamento por excesso de uso do link

## 207 (marque 1)
Em uma chamada de voz, o áudio chega picotado. Os testes mostram latência média de 40 ms, sem perda, mas com variação de 5 a 180 ms entre os pacotes. Qual é o problema?
A) Jitter elevado
B) Latência alta
C) Banda esgotada
D) Atenuação no cabo

## 208 (marque 1)
Transferências por TCP entre duas filiais estão muito lentas, embora o link use só 20% da banda e a latência seja normal. Um teste contínuo mostra 4% de perda de pacotes. Por que a perda reduz tanto a velocidade?
A) O TCP retransmite e reduz o ritmo de envio
B) O TCP deixa de usar portas quando há perda
C) O TCP muda para UDP até a perda terminar
D) O TCP passa a enviar tudo por broadcast

## 209 (marque 1)
Em um andar de escritório, vários pontos de acesso de 2,4 GHz foram deixados nos canais 3, 4 e 6, e a rede é lenta mesmo com sinal forte. Qual é a causa?
A) Senha diferente em cada ponto de acesso
B) Interferência por sobreposição de canais
C) Excesso de atenuação nas paredes do andar
D) Cobertura insuficiente dos pontos de acesso

## 210 (marque 1)
Após a instalação de estantes metálicas, coletores de dados perdem o Wi-Fi no fundo de um depósito. O levantamento mostra -86 dBm nessa área e -55 dBm perto do ponto de acesso. O que fazer?
A) Trocar a senha da rede sem fio atual
B) Ampliar o escopo DHCP do depósito
C) Instalar outro ponto de acesso no fundo
D) Reduzir a potência do ponto de acesso

## 211 (marque 2)
Um funcionário anda pelo prédio em uma chamada Wi-Fi. O aparelho se mantém ligado ao primeiro ponto de acesso, já distante, e a voz falha, mesmo havendo outro bem próximo. Quais ajustes ajudam? Escolha duas.
A) Desativar as taxas mais baixas
B) Ativar 802.11k e 802.11v
C) Usar um SSID em cada andar
D) Ampliar o escopo do DHCP
E) Aumentar a potência ao máximo

## 212 (marque 1)
Vários clientes são desconectados do Wi-Fi ao mesmo tempo, repetidas vezes. A captura mostra muitos quadros de desautenticação com o endereço do ponto de acesso, mas que ele não enviou. O que ajuda a impedir isso?
A) Ampliar a largura dos canais para 160 MHz
B) Ativar a proteção de quadros de gerência (802.11w)
C) Ocultar o SSID da rede nos pontos de acesso
D) Aumentar a potência de transmissão das antenas

## 213 (marque 2)
O Wi-Fi de 2,4 GHz de uma copa cai sempre perto do meio-dia e volta logo depois. Em 5 GHz não há queixas. Quais ações são adequadas? Escolha duas.
A) Levar os clientes para 5 GHz
B) Verificar o uso do micro-ondas
C) Refazer a eleição do root bridge
D) Trocar o cabo do ponto de acesso
E) Ampliar o escopo de endereços

## 214 (marque 2)
Um switch de acesso com 48 portas de 1 Gbps tem um único uplink de 1 Gbps. O uplink fica saturado quando muitos usuários copiam arquivos do servidor. Quais mudanças reduzem o gargalo? Escolha duas.
A) Agregar mais links ao uplink
B) Aumentar a concessão do DHCP
C) Trocar o servidor DNS da rede
D) Migrar o uplink para 10 Gbps
E) Fixar os usuários em half duplex

## 215 (marque 1)
Um auditório tem um único ponto de acesso. Com 15 pessoas, a rede funciona bem; com 200, fica quase parada, embora o sinal seja excelente e o link de internet esteja ocioso. Qual é a causa?
A) Atenuação do sinal de rádio
B) Contenção pelo meio sem fio
C) Loop entre os switches do local
D) Saturação do link de internet

## 216 (marque 1)
Um técnico precisa descobrir qual cabo, entre 200 sem etiqueta em um armário, chega a determinada tomada de parede. Qual ferramenta é a mais indicada?
A) Localizador visual de falhas (VFL)
B) Gerador de tom e sonda (toner)
C) Derivador de tráfego (network tap)
D) Analisador de Wi-Fi portátil

## 217 (marque 1)
Uma fibra de poucos metros dentro de um rack não passa sinal. O técnico quer ver a olho nu se há quebra ou dobra excessiva no cordão. O que usar?
A) Gerador de tom com sonda
B) Localizador visual de falhas
C) Testador de continuidade RJ-45
D) Analisador de protocolos

## 218 (marque 1)
Após crimpar 30 patch cords, um técnico quer confirmar a continuidade e a ordem dos oito fios de cada um. Qual ferramenta usar?
A) Testador de cabos
B) Analisador de Wi-Fi
C) Testador de velocidade
D) Gerador de tom

## 219 (marque 1)
Uma equipe precisa capturar todo o tráfego de um enlace crítico, inclusive quadros com erro, sem depender da CPU do switch nem perder pacotes por excesso de carga. O que instalar?
A) Um network tap no enlace
B) Um agente SNMP no roteador
C) Um analisador de Wi-Fi na sala
D) Uma porta espelhada no switch

## 220 (marque 1)
Antes de instalar um ponto de acesso, o técnico quer saber quais redes vizinhas existem, em que canais operam e com que intensidade de sinal. Qual ferramenta fornece esses dados?
A) Testador de cabos
B) Analisador de Wi-Fi
C) Nmap
D) Netstat

## 221 (marque 1)
Uma aplicação falha logo após o início da conexão. O analista quer ver o conteúdo e a sequência dos pacotes para saber qual lado envia o RST. O que usar?
A) Uma leitura da tabela ARP
B) Um testador de velocidade
C) Um analisador de protocolos
D) Uma consulta com `nslookup`

## 222 (marque 1)
Um servidor Linux sem interface gráfica precisa ter o tráfego HTTPS da interface `eth0` gravado em arquivo para análise posterior no Wireshark. Qual comando atende?
A) `tcpdump -i eth0 port 443 -r captura.pcap`
B) `tcpdump -D eth0 port 443 > captura.pcap`
C) `netstat -i eth0 port 443 -w captura.pcap`
D) `tcpdump -i eth0 port 443 -w captura.pcap`

## 223 (marque 1)
Um usuário não abre `intranet.empresa.local`, mas acessa o portal pelo endereço IP. Qual ferramenta testa diretamente a causa provável?
A) `traceroute`
B) `nslookup`
C) `arp`
D) `netstat`

## 224 (marque 1)
Em um terminal Linux, um analista precisa consultar somente os registros MX de um domínio, usando um servidor DNS específico. Qual comando está correto?
A) `dig @9.9.9.9 exemplo.com MX`
B) `dig exemplo.com 9.9.9.9`
C) `dig -x exemplo.com @9.9.9.9`
D) `ping -t MX exemplo.com`

## 225 (marque 1)
Um destino remoto não responde, e o técnico quer descobrir em que ponto do caminho a comunicação para. Qual comando usar em um computador Windows?
A) `nslookup`
B) `tracert`
C) `ipconfig`
D) `traceroute`

## 226 (marque 1)
Um `traceroute` mostra asteriscos no quarto salto, mas os saltos 5 a 9 e o destino respondem normalmente. O que concluir?
A) O destino bloqueia toda a origem
B) O salto 4 só não responde às sondas
C) O DNS da origem está incorreto
D) O salto 4 está fora de operação

## 227 (marque 1)
Um computador não navega. O técnico quer isolar a falha com `ping`, do mais próximo ao mais distante. Qual sequência é a adequada?
A) Nome do site, IP externo, gateway, IP do host
B) Gateway, IP externo, IP do host, 127.0.0.1
C) 127.0.0.1, IP do host, gateway, IP externo
D) IP externo, gateway, 127.0.0.1, IP do host

## 228 (marque 1)
Um serviço não inicia em um servidor e informa que a porta 8080 já está em uso. Qual comando ajuda a identificar o processo que a ocupa no Windows?
A) `tracert 8080`
B) `netstat -r`
C) `arp -a`
D) `netstat -ano`

## 229 (marque 2)
Um administrador Linux quer ver os endereços das interfaces e a rota padrão com as ferramentas atuais do sistema, no lugar do antigo `ifconfig`. O que usar? Escolha duas.
A) `ip addr`
B) `ip route`
C) `ip neigh`
D) `dig -x`
E) `ipconfig /all`

## 230 (marque 1)
O técnico suspeita que o gateway foi trocado e que um computador Windows ainda guarda o endereço MAC antigo. Como verificar isso no computador?
A) Limpar o cache com `ipconfig /flushdns`
B) Listar as portas com `netstat -an`
C) Consultar o cache com `arp -a`
D) Consultar o nome com `nslookup`

## 231 (marque 1)
Um servidor responde ao `ping`, mas a aplicação não conecta. O técnico, com autorização, quer saber se a porta 443 está aberta, fechada ou filtrada. Qual comando usar?
A) `dig SERVIDOR 443`
B) `nmap -p 443 SERVIDOR`
C) `nmap -sn SERVIDOR`
D) `ping -l 443 SERVIDOR`

## 232 (marque 1)
Um técnico assume uma rede sem documentação, com switches de vários fabricantes. Ele quer saber, a partir de cada switch, qual equipamento está ligado em cada uplink. Qual protocolo usar?
A) LLDP
B) RSTP
C) CDP
D) LACP

## 233 (marque 2)
Um usuário diz que a internet está abaixo da velocidade contratada. Quais cuidados tornam confiável a medida de um testador de velocidade? Escolha duas.
A) Fazer um único teste, no pico do dia
B) Usar uma porta de rede de 100 Mbps
C) Pausar os demais usos da internet
D) Ligar o computador por cabo ao roteador
E) Manter a VPN da empresa conectada

## 234 (marque 1)
Um equipamento com MAC conhecido está causando problemas, e o técnico precisa saber em qual porta do switch ele está ligado. Qual comando usar?
A) `show running-config`
B) `show mac address-table`
C) `show ip route`
D) `show power inline`

## 235 (marque 1)
O técnico só tem o IP de um equipamento em outra sub-rede e precisa do MAC correspondente para rastreá-lo. O roteador é o gateway dessa sub-rede. Qual comando ele deve executar no roteador?
A) `show power`
B) `show arp`
C) `show clock`
D) `show vlan`

## 236 (marque 1)
Um enlace apresenta lentidão. O técnico quer ver, em um só comando do switch, o duplex, a velocidade, os erros de CRC e os descartes da porta. Qual usar?
A) `show ip route`
B) `show arp`
C) `show interfaces`
D) `show vlan`

## 237 (marque 1)
Um switch perdeu parte da configuração depois de uma queda de energia. O técnico suspeita que as últimas mudanças não foram salvas. Como evitar que isso se repita após refazê-las?
A) Reiniciar o switch logo após cada mudança
B) Desligar o PoE das portas antes da mudança
C) Comparar as configurações e salvar a ativa
D) Limpar a tabela de endereços MAC da memória

## 238 (marque 1)
Um telefone IP não liga em uma porta PoE. O técnico quer ver se o switch detectou o aparelho e quanta energia ainda há disponível. Qual comando usar em um switch Cisco?
A) `show spanning-tree`
B) `show power inline`
C) `show etherchannel`
D) `show interfaces trunk`

## 239 (marque 1)
Um cliente recebeu a VLAN errada, e o técnico quer listar as VLANs existentes no switch e as portas de acesso de cada uma. Qual comando atende melhor?
A) `show version`
B) `show vlan brief`
C) `show arp`
D) `show ip route`

## 240 (marque 2)
Um técnico recebeu o IP de um host suspeito e precisa chegar à porta física em que ele está conectado. Quais comandos, combinados, levam a essa resposta? Escolha duas.
A) `show mac address-table` no switch
B) `show ip route` no gateway
C) `show arp` no gateway
D) `show running-config` no switch
E) `show power inline` no switch