## 1 (marque 1)
Uma empresa vai iniciar seu primeiro programa de gestão de vulnerabilidades. O scanner já foi comprado, mas ninguém sabe dizer quantos servidores existem nem quem responde por eles. Qual deve ser o primeiro passo?
A) Contratar um teste de intrusão externo da empresa
B) Rodar uma varredura completa em todas as sub-redes
C) Levantar o inventário de ativos com dono e criticidade
D) Definir o prazo de correção para cada severidade

## 2 (marque 1)
O relatório mensal mostra 97% dos ativos varridos. Uma analista compara a lista do scanner com as concessões do DHCP e encontra 140 endereços ativos em uma sub-rede criada há dois meses, ausente do escopo. O que esse fato indica?
A) A cobertura foi calculada sobre um inventário desatualizado
B) O feed de verificações do scanner precisa ser atualizado
C) O scanner gerou falsos negativos nos hosts que já eram conhecidos
D) As credenciais usadas na varredura perderam a validade

## 3 (marque 1)
A varredura credenciada de um servidor de pedidos consome CPU e disco por cerca de 40 minutos. O sistema atende clientes de segunda a sábado, das 7h às 23h, e o backup completo roda aos domingos, das 2h às 6h. Quando agendar a varredura semanal?
A) Sábado, às 21h, por ser o fim da semana comercial
B) Domingo, às 3h, quando não há nenhum cliente conectado
C) Domingo, às 10h, em horário acordado com o dono do sistema
D) Segunda, às 9h, para a equipe acompanhar o resultado

## 4 (marque 1)
O link de 20 Mbps que liga uma filial à matriz fica saturado sempre que o scanner central avalia os 300 hosts de lá. A empresa precisa manter a frequência e a profundidade da avaliação. Qual é a melhor solução?
A) Reduzir a varredura da filial às vinte portas mais comuns
B) Avaliar a filial apenas uma vez por trimestre
C) Liberar o IP do scanner central no firewall da filial
D) Instalar na filial um scanner local que só envia os resultados à console central

## 5 (marque 1)
Um scanner na rede de gestão relata zero portas abertas em todos os servidores de uma DMZ que, sabidamente, publica sites. Entre os dois há um firewall que só permite tráfego da internet para a DMZ. Qual é a melhor correção?
A) Posicionar um scanner dentro do segmento da DMZ
B) Trocar a varredura TCP por uma de portas UDP
C) Aceitar o resultado como prova de que a DMZ está segura
D) Aumentar a taxa de pacotes por segundo da varredura

## 6 (marque 1)
Um servidor de RH e um servidor de cardápio do refeitório recebem hoje a mesma varredura trimestral. A política classifica os dados do RH como restritos. Como a classificação deve influenciar o plano de varredura?
A) O RH sai da varredura para que o scanner não veja dados restritos
B) Os dois seguem iguais, pois a severidade técnica não depende dos dados
C) O cardápio recebe mais varreduras, por ser em geral menos protegido
D) O RH recebe varredura mais frequente e relatórios com acesso limitado

## 7 (marque 1)
Uma varredura de rotina com todas as verificações ativadas derrubou um servidor legado de controle de estoque. O fornecedor não corrige mais o produto, mas o servidor precisa continuar no programa. O que mudar na próxima execução?
A) Rodar a política completa duas vezes seguidas para confirmar a causa
B) Repetir a mesma política, mas durante a madrugada
C) Usar uma política sem testes de negação de serviço e com menos conexões simultâneas
D) Retirar o servidor do escopo de forma permanente, sem registrar o motivo nem comunicar o dono

## 8 (marque 1)
Um comerciante precisa cumprir o requisito de varredura externa trimestral do PCI DSS para os endereços públicos do ambiente de cartões. A equipe interna tem licença de Nessus e analistas experientes. Quem deve conduzir essa varredura?
A) O provedor de internet do comerciante
B) A equipe interna, se for independente
C) Um fornecedor aprovado pelo PCI SSC (ASV)
D) O banco adquirente, com ferramenta própria

## 9 (marque 1)
Uma loja sujeita ao PCI DSS trocou o firewall e adicionou uma rede ao ambiente de cartões três semanas após a última varredura trimestral aprovada. O gerente quer esperar o próximo trimestre. O que a analista deve responder?
A) Pode esperar, porque a última varredura trimestral foi aprovada
B) É preciso varrer agora, porque houve mudança significativa
C) Pode esperar, desde que o novo firewall tenha suporte
D) É preciso refazer o ciclo dos quatro trimestres

## 10 (marque 1)
A diretoria quer saber o que um atacante sem acesso algum consegue enxergar e explorar nos serviços publicados pela empresa. Qual varredura responde melhor a essa pergunta?
A) Baseada em agentes instalados nos servidores publicados
B) Interna e com credenciais, partindo da rede de gestão
C) Externa e sem credenciais, partindo da internet
D) Interna e sem credenciais, partindo da rede dos usuários

## 11 (marque 1)
A empresa só faz varreduras externas, todas limpas. Após um phishing, um invasor usou uma falha antiga de SMB para passar de uma estação a dez servidores. Que ajuste no programa teria revelado essa exposição?
A) Aumentar a frequência das varreduras externas para diária
B) Ampliar as varreduras externas para as 65.535 portas
C) Incluir varreduras internas entre os segmentos da rede
D) Trocar o fornecedor das varreduras feitas pela internet

## 12 (marque 1)
Metade dos notebooks de uma empresa trabalha remotamente e raramente se conecta à VPN. As varreduras de rede noturnas encontram menos de 40% deles. Qual abordagem oferece a melhor cobertura contínua?
A) Mais um horário de varredura de rede, durante o almoço
B) Monitoramento passivo no switch central da matriz
C) Agentes instalados nos notebooks, que enviam os resultados pela internet
D) Varredura externa dos IPs residenciais dos funcionários

## 13 (marque 1)
Um fabricante de switches e impressoras não permite instalar software de terceiros nos equipamentos. A equipe precisa avaliar firmware e configuração desses 400 dispositivos. Qual método é viável?
A) Varredura sem agente, autenticada por SNMPv3 ou SSH
B) Agente instalado no servidor de impressão da empresa
C) Análise estática do código-fonte de cada firmware
D) Agente leve instalado em cada um dos equipamentos

## 14 (marque 1)
Duas varreduras do mesmo servidor, no mesmo dia, deram resultados diferentes: a primeira apontou 6 falhas e a segunda, 88, incluindo bibliotecas locais e atualizações ausentes. O host não mudou entre elas. O que explica a diferença?
A) A segunda foi feita com credenciais válidas
B) A segunda foi feita a partir da internet
C) A primeira foi feita com um agente local
D) A primeira usou um conjunto maior de portas

## 15 (marque 2)
A equipe vai habilitar varreduras credenciadas em 500 servidores Linux e quer limitar o estrago caso a credencial do scanner vaze. Quais duas medidas ajudam mais? Escolha duas.
A) Usar conta dedicada com o menor privilégio necessário
B) Compartilhar a conta pessoal de um administrador
C) Usar a conta root, para evitar falhas de permissão na leitura
D) Repetir a mesma senha local em todos os servidores
E) Guardar a credencial em cofre, com rotação automática

## 16 (marque 1)
Um laboratório tem analisadores clínicos que o fabricante proíbe de sondar pela rede. A equipe precisa saber quais serviços e versões eles usam, sem lhes enviar nenhum pacote. O que caracteriza o método adequado?
A) Compara respostas TCP incomuns para identificar o sistema
B) Observa o tráfego já existente e infere sistemas e versões
C) Entra nos equipamentos com credenciais somente de leitura
D) Envia sondas lentas e espaçadas para não sobrecarregar os alvos

## 17 (marque 1)
Um sensor passivo está ativo há um mês e não listou um servidor de licenças que está ligado e tem uma falha grave. O servidor quase nunca é acessado. Qual limitação do método explica o caso?
A) Ele só identifica sistemas instalados há menos de um mês
B) Ele precisa de credenciais válidas para listar um host
C) Ele só percebe hosts que geram tráfego no ponto observado
D) Ele descarta hosts que tenham falhas graves conhecidas

## 18 (marque 1)
Antes de avaliar vulnerabilidades, a analista quer apenas saber quais endereços de uma rede /22 estão em uso, com o mínimo de tráfego e sem examinar portas de serviço. Qual comando atende?
A) nmap -sL 10.20.0.0/22
B) nmap -sn 10.20.0.0/22
C) nmap -Pn 10.20.0.0/22
D) nmap -sV 10.20.0.0/22

## 19 (marque 1)
Um analista precisa entender por quais roteadores e firewalls passa o tráfego até os servidores de uma empresa recém-adquirida, para decidir onde instalar os scanners. Que tipo de atividade ele deve executar?
A) Varredura de conformidade com os benchmarks do CIS
B) Varredura credenciada em busca de atualizações ausentes
C) Varredura de mapeamento, com a rota até cada segmento
D) Varredura de aplicações web nos portais da adquirida

## 20 (marque 1)
A descoberta mostrou um host desconhecido com endereço MAC de fabricante de câmeras, as portas 80 e 554 abertas e TTL inicial 64. Combinar esses sinais para concluir que se trata de uma câmera IP é um exemplo de quê?
A) Validação de conformidade com um baseline
B) Enumeração das contas de usuário do host
C) Identificação do dispositivo por fingerprinting
D) Exploração ativa de uma falha no protocolo RTSP

## 21 (marque 1)
Um scanner autenticado informa que um servidor está com todos os patches aplicados. Mesmo assim, uma auditoria encontrou protocolo antigo habilitado, auditoria de logon desligada e bloqueio de conta não configurado. Qual varredura teria mostrado isso?
A) Varredura de baseline contra um benchmark CIS
B) Varredura de descoberta em toda a sub-rede
C) Varredura de patches com uma base mais recente
D) Varredura externa feita a partir da internet

## 22 (marque 1)
Uma equipe vai adotar os benchmarks CIS em servidores Windows de uso geral e pediu um conjunto de ajustes que melhore a segurança com pouco impacto na operação. Qual perfil deve ser o ponto de partida?
A) Tier 4 (Adaptive)
B) Level 2
C) Level 1
D) Implementation Group 3

## 23 (marque 1)
Uma empresa certificada na ISO/IEC 27001 pergunta à analista como as varreduras se encaixam na norma. Qual resposta está correta?
A) Uma varredura sem achados garante a certificação da empresa
B) A norma traz a lista de configurações a verificar em cada sistema
C) Elas apoiam o controle de gestão de vulnerabilidades técnicas, escolhido conforme o risco
D) A norma exige varredura trimestral feita por fornecedor aprovado

## 24 (marque 2)
Cada varredura gera dezenas de alertas no IPS, e o equipamento passa a bloquear o scanner no meio da execução, deixando resultados incompletos. Quais duas ações resolvem o problema sem cegar o SOC? Escolha duas.
A) Usar um IP de origem diferente a cada execução do scanner
B) Criar exceção no IPS só para o IP do scanner e nas janelas agendadas
C) Informar ao SOC o calendário e a origem das varreduras
D) Excluir do SIEM todos os eventos de varredura de portas
E) Desativar o IPS enquanto a varredura estiver em andamento

## 25 (marque 1)
Uma empresa vai varrer os servidores que mantém em um data center de colocation e os de um cliente cuja rede ela administra. Que providência é indispensável antes de começar?
A) Reduzir a velocidade para não gerar alertas
B) Obter autorização por escrito com escopo e datas
C) Avisar o suporte por telefone no dia da execução
D) Executar a varredura apenas com contas sem privilégio

## 26 (marque 1)
Uma aplicação em nuvem cria e destrói máquinas virtuais ao longo do dia, e muitas vivem menos de três horas. A varredura semanal de rede quase nunca as encontra. Qual estratégia avalia melhor esses ativos?
A) Avaliar a imagem de origem e bloquear imagens reprovadas
B) Aplicar patches manualmente em cada instância criada
C) Passar a varredura de rede de semanal para diária
D) Executar a varredura apenas com contas que não tenham privilégio

## 27 (marque 1)
Um host suspeito não respondeu ao ping durante a descoberta e foi marcado como inativo, mas os logs do proxy mostram conexões dele. O firewall do host bloqueia ICMP, e o scanner está na mesma sub-rede. Como confirmar a presença dele com mais segurança?
A) Descoberta por ARP na sub-rede local
B) Traceroute por ICMP até o endereço do host
C) Novo ping, com intervalo maior entre pacotes
D) Consulta do nome do host no DNS público

## 28 (marque 1)
Uma estagiária precisa de uma lista rápida, em interface gráfica, dos IPs ativos do escritório, com nome do host e algumas portas, exportada em CSV. No Angry IP Scanner, vários servidores ligados aparecem como `[n/a]` e inativos. Qual é a explicação mais provável?
A) O CSV omite hosts que têm mais de uma porta aberta
B) Os servidores usam endereços IP fixos, fora do DHCP
C) Eles não respondem ao método de ping configurado
D) A ferramenta exige credenciais para listar servidores

## 29 (marque 1)
Uma empresa com uma rede /8 quer descobrir, em poucas horas, onde a porta 3389 está aberta, para só depois detalhar os serviços encontrados. Qual combinação é a mais adequada?
A) Nmap com -A em toda a faixa e, depois, Masscan nos achados
B) Masscan na porta 3389 e, nos achados, Nmap com -sV
C) Nessus com política completa em toda a faixa /8
D) Nikto na faixa inteira, com lista de portas customizada

## 30 (marque 1)
Ao rodar `masscan 10.8.0.0/16 -p80 --banners`, a analista recebe portas abertas, mas nenhum banner. A captura mostra que a própria máquina do scanner envia RST logo após cada SYN-ACK. O que corrige o problema?
A) Trocar o alvo para a porta 443, que não envia RST
B) Aumentar o valor de --rate para completar as conexões
C) Acrescentar a opção -Pn para ignorar o ping
D) Usar --source-ip com um endereço livre da rede

## 31 (marque 1)
Uma varredura Nmap de um servidor retorna `22/tcp open ssh`, `80/tcp closed http` e `3306/tcp filtered mysql`. O que se pode concluir sobre a porta 3306?
A) Ela está acessível, mas nenhum serviço a utiliza
B) Algum filtro impede saber se ela está aberta
C) O MySQL está ativo e aceita conexões externas
D) O MySQL foi desinstalado e a porta, liberada

## 32 (marque 1)
Um `nmap -sU -p161 10.4.4.7` retorna `161/udp open|filtered snmp`. A analista precisa saber se há mesmo um serviço SNMP respondendo. Qual é o melhor próximo passo?
A) Repetir com -sS, que é mais confiável do que -sU
B) Repetir com -T5, que diferencia aberta de filtrada
C) Repetir com -sV, que envia sondas próprias do protocolo
D) Registrar como aberta, pois um filtro geraria closed

## 33 (marque 1)
O script `ssl-enum-ciphers` do Nmap mostra, para um portal, os blocos `TLSv1.0`, `TLSv1.2` e `TLSv1.3`, e a linha `least strength: C`. Qual é a leitura correta?
A) O servidor ainda aceita protocolo obsoleto e cifras fracas
B) O portal está seguro, pois também oferece TLS 1.3
C) O servidor recusa conexões de clientes que tentem usar TLS 1.0
D) O certificado do portal expirou ou é autoassinado

## 34 (marque 1)
A equipe roda a mesma varredura Nmap toda semana, salva em XML, e quer ver apenas o que mudou: portas novas, serviços removidos e hosts que surgiram. Qual é o caminho mais direto?
A) Comparar os dois arquivos XML com o ndiff
B) Repetir a varredura com -v para obter mais detalhes
C) Importar o XML no Burp Suite e usar o Comparer
D) Varrer com -O, que registra as mudanças do host

## 35 (marque 1)
Um servidor aparece no Nmap com `8080/tcp open http-proxy`. A varredura usou só `nmap IP`, sem outras opções. A equipe de redes diz que não há proxy ali. Qual é a explicação mais provável?
A) O nome vem da tabela de portas, sem verificação do serviço
B) A porta está fechada, mas o Nmap a mostrou como aberta
C) O Nmap testou o serviço em detalhe e confirmou um proxy oculto
D) O servidor foi comprometido e virou um proxy anônimo

## 36 (marque 1)
O relatório do scanner aponta uma falha crítica de SMB em um servidor de produção. A analista quer verificar com o Metasploit se ele parece vulnerável, sem executar payload algum. Qual opção é a mais adequada?
A) Usar o msfvenom para gerar um executável de teste
B) Usar o comando exploit com um payload de shell reverso
C) Usar o comando check do módulo, se ele o suportar
D) Usar sessions -u para elevar o acesso ao servidor

## 37 (marque 1)
Um módulo auxiliar do Metasploit devolveu `Host is likely VULNERABLE to MS17-010!` para um servidor Windows, enquanto o scanner corporativo não listou essa falha. O scanner fez uma varredura sem credenciais com a porta 445 bloqueada para ele. Como classificar a ausência no scanner?
A) Falso positivo, pois só uma das ferramentas confirmou
B) Falso negativo, causado pela falta de acesso à porta
C) Verdadeiro negativo, já que o scanner é a fonte oficial
D) Verdadeiro positivo, por ter sido achado em um teste

## 38 (marque 1)
A partir do domínio da empresa, uma analista quer visualizar em um grafo as relações entre subdomínios, endereços de e-mail, servidores e pessoas obtidas de fontes abertas. Qual ferramenta foi feita para isso?
A) Maltego
B) Masscan
C) Nuclei
D) Prowler

## 39 (marque 1)
No Recon-ng, um módulo de busca de subdomínios foi instalado e carregado, mas a execução termina com erro informando que falta uma chave de API. O que a analista deve fazer?
A) Definir a chave no lugar do domínio em options set SOURCE
B) Reinstalar o módulo pelo marketplace até o erro sumir
C) Executar o módulo com privilégio de administrador local
D) Cadastrar a chave do serviço com o comando keys add

## 40 (marque 1)
O scanner do Burp Suite classificou uma injeção de SQL como severidade High e confiança Tentative. Como a analista deve tratar esse achado?
A) Validar manualmente antes de enviá-lo à correção
B) Tratar como confirmado, pois a severidade é High
C) Rebaixar para Low, a fim de compensar a incerteza
D) Descartar, pois Tentative significa falso positivo

## 41 (marque 1)
Um campo de URL de uma aplicação não mostra erro nem diferença na resposta. Mesmo assim, o Burp Collaborator registrou uma consulta DNS e uma requisição HTTP vindas do IP do servidor logo após o teste. O que isso evidencia?
A) XSS refletido: o navegador do testador executou o script enviado
B) Enumeração de usuários: o servidor revelou contas válidas
C) Falso positivo: sem mudança na resposta, não há falha
D) SSRF cega: o servidor buscou o endereço enviado pelo teste

## 42 (marque 2)
No histórico do Burp Suite, a resposta de login traz `Set-Cookie: sessao=8f1c...; Path=/`. O portal usa apenas HTTPS. Quais dois atributos ausentes devem ser reportados para proteger o cookie contra leitura por script e envio sem criptografia? Escolha duas.
A) Secure
B) HttpOnly
C) Expires
D) Max-Age
E) Domain

## 43 (marque 1)
A equipe quer usar o OWASP ZAP no pipeline contra o site de produção, em poucos minutos e sem enviar ataques. Qual opção atende?
A) zap-full-scan.py, com spider e varredura ativa
B) Fuzzer do ZAP, com lista de cargas de injeção
C) zap-api-scan.py, com a definição OpenAPI do site
D) zap-baseline.py, com spider curto e análise passiva

## 44 (marque 1)
O ZAP varreu uma aplicação com 60 páginas, mas o relatório só cita `/login`, `/ajuda` e arquivos estáticos. Nenhuma página interna foi avaliada. Qual ajuste resolve?
A) Aumentar o número de threads da varredura ativa
B) Configurar um contexto com autenticação e usuário de teste
C) Trocar a varredura ativa por uma apenas passiva
D) Baixar o limite de alertas para que mais ocorrências sejam mostradas

## 45 (marque 1)
O Nikto relatou em um site: servidor Apache desatualizado segundo o banner, cabeçalho `X-Content-Type-Options` ausente e `/backup/` com listagem de diretório. Dentro da pasta há um dump do banco de clientes. O que tratar primeiro?
A) Os três juntos, na próxima janela mensal
B) A versão do Apache mostrada no banner
C) A pasta /backup/ exposta com o dump
D) O cabeçalho X-Content-Type-Options ausente

## 46 (marque 2)
Uma varredura Nessus configurada com credenciais voltou com poucos achados em 30 servidores. Quais duas evidências, no próprio relatório, mostram que a autenticação falhou neles? Escolha duas.
A) A falta do plugin 10180 (ping) na lista de resultados
B) A linha Credentialed checks : no no plugin 19506
C) O predomínio de achados com severidade Info
D) A presença do plugin 104410 nesses servidores
E) A duração da varredura menor que a do mês anterior

## 47 (marque 1)
O Nessus aponta OpenSSH vulnerável em um servidor Red Hat, com base na versão do banner. O administrador mostra que o pacote instalado já contém a correção, aplicada pela distribuição sem mudar o número da versão. Como classificar e evitar o caso?
A) Falso negativo; ampliar a faixa de portas avaliadas nesse servidor
B) Falso positivo; usar varredura credenciada, que lê o pacote
C) Verdadeiro positivo; compilar a versão nova manualmente
D) Falso positivo; esconder o banner do OpenSSH na rede

## 48 (marque 1)
Um relatório Nessus lista 900 linhas para o mesmo servidor, a maioria sobre atualizações cumulativas mensais ausentes do Windows, dos últimos dois anos. Qual é a forma mais eficiente de reduzir a lista?
A) Instalar cada atualização na ordem em que foi publicada
B) Ocultar no relatório os itens com mais de um ano
C) Instalar a atualização cumulativa mais recente e varrer de novo
D) Abrir um chamado de correção para cada linha do relatório

## 49 (marque 1)
No OpenVAS/Greenbone, a analista altera o filtro do relatório e surgem dezenas de achados que antes não apareciam, todos com QoD de 30%. O que isso significa?
A) São falhas de baixo impacto, com 30% da nota máxima de severidade
B) São detecções pouco confiáveis, que o filtro padrão de 70% oculta
C) São achados que o scanner só terminou de testar em 30%
D) São falhas com 30% de probabilidade de exploração em 30 dias

## 50 (marque 1)
Um dia após a divulgação de uma falha crítica em um produto web, a equipe quer testar 2.000 URLs só para esse CVE. Já existe um modelo YAML público e revisado para ele. Qual ferramenta permite isso com menos esforço?
A) Angry IP Scanner, com a porta 443 na lista de portas
B) Nuclei, apontando o modelo do CVE e a lista de URLs
C) Nikto, com todas as verificações ativas em cada URL
D) Checkov, analisando os diretórios de código dos sites

## 51 (marque 1)
O Nuclei exibiu `[git-config] [http] [medium] https://loja.exemplo/.git/config`. O que essa linha informa à analista?
A) O pipeline da loja falhou ao ler a configuração
B) O repositório do site foi clonado por um invasor
C) O arquivo de configuração do Git está acessível no site
D) O site usa uma versão vulnerável do servidor Git

## 52 (marque 1)
Uma consultoria precisa de um retrato pontual da postura de segurança de uma conta AWS e outra Azure, com acesso somente de leitura, em relatório HTML navegável que possa ser analisado offline. Qual ferramenta se encaixa melhor?
A) Trivy
B) Checkov
C) ScoutSuite
D) Caldera

## 53 (marque 1)
Um relatório do Prowler traz uma verificação de bucket S3 com status `FAIL`: acesso público liberado. O dono explica que o bucket hospeda o site institucional, com aprovação formal da segurança. Como manter o relatório útil?
A) Tornar o bucket privado para que o status passe a ser PASS
B) Retirar a região do bucket da lista de regiões avaliadas
C) Silenciar só esse recurso nessa verificação, com a justificativa registrada
D) Retirar a verificação de acesso público de todas as execuções

## 54 (marque 1)
O Trivy lista em uma imagem um CVE HIGH no pacote `libxyz`, com status `affected` e a coluna `Fixed Version` vazia. O pipeline reprova a imagem. O que a saída informa?
A) O pacote já foi corrigido e basta reconstruir a imagem
B) O pacote é afetado e a distribuição ainda não publicou correção
C) O pacote pertence a uma distribuição já fora de suporte
D) O pacote não é afetado, e o achado é um falso positivo

## 55 (marque 1)
O Checkov falhou em um pull request de Terraform com `CKV_AWS_24: Ensure no security groups allow ingress from 0.0.0.0:0 to port 22`. Qual é a ação correta?
A) Mudar o SSH para a porta 2222, mantendo a origem aberta
B) Aprovar o pull request e ajustar a regra no console depois
C) Restringir no código a origem do SSH e enviar novo commit
D) Adicionar checkov:skip na regra para liberar o pipeline

## 56 (marque 1)
A equipe quer saber se o EDR detecta a técnica T1059.001 (PowerShell) do MITRE ATT&CK. Precisa de um teste pequeno, pontual e reversível em um único host de laboratório, sem servidor central. O que usar?
A) Uma varredura ativa do ZAP contra o console do EDR
B) Um teste do Atomic Red Team com Invoke-AtomicTest
C) Uma operação do Caldera com agentes em vários hosts
D) Uma varredura credenciada do Nessus nesse mesmo host

## 57 (marque 2)
Uma operação do Caldera executou dez habilidades em sequência em três servidores de teste. Todas terminaram com sucesso, mas o SOC só recebeu alertas de duas. Quais duas conclusões o resultado sustenta? Escolha duas.
A) Os controles preventivos não barraram as ações nesses hosts
B) Os três servidores foram comprometidos por um atacante real
C) Há lacunas de detecção em oito das técnicas emuladas
D) As dez técnicas correspondem a dez CVEs sem correção
E) O SOC precisa excluir do SIEM os hosts usados no teste

## 58 (marque 1)
Só há tempo para corrigir uma falha hoje. A: CVSS 9.8, sem exploração conhecida, em servidor de laboratório sem rede externa. B: CVSS 8.1, listada no catálogo KEV da CISA, no gateway de VPN voltado à internet. C: CVSS 9.1, em servidor já desligado. D: CVSS 7.5, em intranet. Qual vem primeiro?
A) B, por estar exposta e em exploração ativa
B) A, por ter a maior nota CVSS entre as quatro
C) D, por afetar todos os funcionários da empresa
D) C, por ter nota crítica e ser simples de corrigir

## 59 (marque 1)
Duas falhas têm CVSS 8.8 e afetam servidores equivalentes. A primeira tem EPSS 0,91; a segunda, EPSS 0,002. O que esses valores acrescentam à decisão?
A) A segunda pode ser ignorada, pois não há como explorá-la
B) A primeira já foi explorada em 91% das empresas do mundo
C) A primeira tem chance muito maior de ser explorada em 30 dias
D) A primeira causa impacto muito maior no servidor quando é explorada

## 60 (marque 1)
Um CVE tem EPSS de 0,10 e percentil 95. O gerente entende que há 95% de chance de ataque. Qual é a interpretação correta?
A) A chance estimada é de 95%, e 0,10 é a margem de erro do modelo
B) A chance é de 10%, e o modelo tem 95% de confiança nesse valor
C) A chance estimada é de 10%, maior que a da grande maioria dos CVEs
D) A chance é de 9,5%, resultado da multiplicação dos dois valores

## 61 (marque 1)
Dois CVEs têm o mesmo impacto alto. O vetor do primeiro começa com `AV:N/AC:L/PR:N/UI:N`; o do segundo, com `AV:L/AC:H/PR:H/UI:R`. O que se conclui?
A) O primeiro é mais fácil de explorar: remoto, sem conta e sem ação do usuário
B) O segundo é mais fácil de explorar, pois já parte de dentro do sistema local
C) Os dois têm a mesma facilidade de exploração, já que o impacto é idêntico
D) O primeiro exige que o atacante esteja na mesma rede local que o alvo

## 62 (marque 1)
Um CVE em um software de relatórios tem nota base 7.5, só por impacto em disponibilidade. Na empresa, o sistema é usado uma vez por mês e pode ficar fora do ar por dias. Que recurso do CVSS permite refletir isso na nota?
A) Métricas suplementares, com a urgência do fornecedor baixa
B) Métricas ambientais, com requisito de disponibilidade baixo
C) Métricas base, com o impacto em disponibilidade zerado
D) Métricas de ameaça, com a maturidade de exploração menor

## 63 (marque 1)
No CVSS v4.0, um fornecedor publicou só a nota base de uma falha. A analista confirma, por inteligência confiável, que não há prova de conceito pública nem tentativas de ataque. O que acontece se ela preencher `E:U` (Exploit Maturity: Unreported)?
A) A nota tende a cair, pois o padrão pressupunha exploração
B) A nota base é recalculada e substitui a do fornecedor
C) A nota tende a subir, pois a falta de dados aumenta o risco
D) A nota não muda, pois essa métrica é apenas informativa

## 64 (marque 1)
Uma falha com nota 6.5 permite ler arquivos de um servidor web. Outra, com nota 6.7, permite a um usuário local virar administrador no mesmo servidor. O scanner classifica ambas como médias. Por que tratá-las com prioridade alta?
A) O scanner erra mais em notas próximas da faixa entre 6 e 7
B) Somadas, as duas notas ultrapassam 10 e tornam crítico o risco do host
C) Encadeadas, elas podem levar do acesso remoto ao controle total
D) Falhas médias costumam ser reclassificadas pelo NVD depois

## 65 (marque 1)
A mesma falha, com a mesma nota, existe em três servidores. Um processa a folha de pagamento e a integração bancária; outro é a cópia de treinamento, sem dados reais; o terceiro serve de demonstração. Qual critério define a ordem?
A) O valor do ativo para o negócio
B) A disponibilidade do patch do fabricante
C) A métrica base de complexidade do ataque
D) A data de publicação do CVE

## 66 (marque 2)
Foi divulgada uma falha já explorada em um appliance de transferência de arquivos exposto à internet. O fabricante promete a correção para daqui a dez dias. O serviço só é usado por seis parceiros com IP fixo. Quais são as duas melhores ações imediatas? Escolha duas.
A) Limitar o acesso aos IPs dos seis parceiros
B) Instalar um patch não oficial publicado em um fórum
C) Procurar no appliance sinais de invasão já ocorrida
D) Aguardar os dez dias, pois sem o patch do fabricante não há o que fazer
E) Reinstalar o appliance na mesma versão, com nova senha

## 67 (marque 2)
A equipe tem 4.000 achados e consegue corrigir cerca de 300 por mês. Hoje trata tudo que tem CVSS acima de 7, sem dar conta. Quais dois dados ajudam mais a focar no que tende a ser atacado? Escolha duas.
A) Probabilidade de exploração estimada pelo EPSS
B) Presença do CVE em catálogo de exploração conhecida
C) Quantidade de referências na página do CVE
D) Ordem alfabética do nome dos servidores afetados
E) Número de linhas do código afetado pela falha

## 68 (marque 1)
Um boletim de inteligência informa que um grupo de ransomware está atacando hospitais por uma falha em um software de imagens médicas, com EPSS ainda baixo. A empresa é um hospital e usa esse software. O que fazer?
A) Repassar o boletim ao fornecedor e aguardar a orientação
B) Antecipar a correção, pois a ameaça é direcionada ao setor
C) Manter o prazo normal, pois boletins não alteram a nota base
D) Esperar o EPSS subir, já que ele é um indicador objetivo

## 69 (marque 1)
Um scanner lista o mesmo CVE crítico em um servidor de internet, em um servidor de rede interna e em uma estação de laboratório sem placa de rede conectada. Como o contexto ordena a correção?
A) Externo, interno e isolado
B) Isolado, interno e externo
C) Interno, externo e isolado
D) Todos ao mesmo tempo, por ser o mesmo CVE

## 70 (marque 1)
Um scanner reporta SQL injection em um formulário. O desenvolvedor mostra que a página apenas devolve um texto fixo de manutenção, sem consultar banco algum. A diferença no tempo de resposta vinha de lentidão da rede. Como classificar e o que fazer?
A) Falso negativo; aumentar a sensibilidade do teste e varrer de novo
B) Falso positivo; desativar o teste de SQL injection
C) Falso positivo; documentar a evidência e marcar no scanner
D) Verdadeiro positivo; aceitar o risco formalmente

## 71 (marque 1)
Um invasor explorou uma falha em um plugin de CMS. O scanner avaliara o site dois dias antes, sem apontar nada; o CVE existia, mas o feed de verificações estava parado havia quatro meses. Qual foi o tipo de erro e por que ele é o mais perigoso?
A) Falso positivo, pois desvia a equipe para problemas inexistentes
B) Verdadeiro positivo, pois o ataque confirmou a existência da falha
C) Falso negativo, pois gera confiança indevida e ninguém age
D) Verdadeiro negativo, pois o scanner não tinha como saber

## 72 (marque 1)
Um serviço que monitora a superfície de ataque externa encontrou `teste-promo.empresa.com`, um site de 2021 com CMS vulnerável, que não está no inventário. O marketing confirma que ele não é mais usado. Qual é a melhor mitigação?
A) Remover só o registro DNS e deixar o servidor ligado
B) Atualizar o CMS e incluir o site na varredura mensal
C) Desativar o site e remover o registro DNS
D) Colocar um WAF na frente do site e monitorar os acessos

## 73 (marque 1)
O registro DNS `suporte.empresa.com` é um CNAME para um serviço de atendimento em nuvem cujo contrato foi encerrado. O nome antigo no provedor está livre para qualquer cliente registrar. Qual risco deve ser reportado e corrigido?
A) Negação de serviço; contratar DNS com mais capacidade
B) Transferência de zona; restringir AXFR no servidor DNS
C) Envenenamento de cache; reduzir o TTL do CNAME
D) Tomada do subdomínio; remover o CNAME órfão

## 74 (marque 1)
Uma varredura confirmou injeção de SQL em uma busca que monta a consulta concatenando o texto digitado. Qual correção elimina a causa da falha?
A) Mensagens de erro genéricas para o usuário
B) Regra no WAF para bloquear a palavra UNION
C) Validação da entrada por JavaScript no navegador
D) Consultas parametrizadas

## 75 (marque 2)
Comentários de clientes são gravados e exibidos em uma página. Um teste mostrou que `<img src=x onerror=alert(1)>` é executado para todos os visitantes. Quais duas práticas de código seguro reduzem melhor esse risco? Escolha duas.
A) Exigir HTTPS em todas as páginas do site
B) Parametrizar as consultas do banco de dados
C) Adotar Content Security Policy restritiva
D) Limitar o número de comentários por minuto
E) Codificar a saída conforme o contexto HTML

## 76 (marque 1)
Um endpoint recebe `?arquivo=relatorio.pdf` e devolve o conteúdo. O teste com `../../../../etc/passwd` retornou o arquivo do sistema. Qual correção no código é a mais robusta?
A) Aceitar apenas valores de parâmetro que terminem com a extensão .pdf
B) Mudar o método de GET para POST para esconder o nome do arquivo
C) Receber um identificador e mapeá-lo a uma lista de arquivos permitidos
D) Remover a sequência ../ do texto antes de abrir o arquivo solicitado

## 77 (marque 1)
Um patch crítico para o banco de dados principal foi liberado hoje. Não há exploração conhecida, e o banco só é acessado por dois servidores de aplicação. Uma atualização anterior causou seis horas de parada. Qual é a melhor abordagem?
A) Aplicar agora em produção, porque a severidade é crítica
B) Não aplicar e registrar o banco como exceção permanente
C) Testar em homologação e aplicar na próxima janela, com plano de reversão
D) Adiar até que haja exploração conhecida, para não correr risco

## 78 (marque 2)
Toda semana a varredura encontra o SMBv1 reativado em alguns servidores, embora a equipe o desative manualmente. Uma ferramenta antiga o reabilita. Quais duas ações formam uma solução duradoura? Escolha duas.
A) Atualizar ou retirar a ferramenta que reativa o protocolo
B) Impor a configuração por gestão centralizada
C) Desativar manualmente e bloquear o acesso dos administradores
D) Suprimir o achado no scanner enquanto a ferramenta existir
E) Aumentar a frequência da varredura para detectar a mudança mais cedo

## 79 (marque 1)
A política exige MFA para acesso administrativo, mas um sistema legado de contabilidade só aceita usuário e senha, e o fornecedor não vai mudar isso. Dez administradores o acessam. Qual controle compensatório atende melhor à intenção da regra?
A) Exigir senhas de 20 caracteres no próprio sistema, com troca trimestral
B) Permitir o acesso só por um bastião que exija MFA e grave a sessão
C) Instalar um WAF que bloqueie injeção de SQL na tela de login do sistema
D) Registrar a exceção e manter o acesso direto a partir de qualquer estação

## 80 (marque 2)
Uma área pede exceção para não corrigir uma falha alta em um sistema que será substituído em cinco meses. Quais dois elementos são indispensáveis no registro? Escolha duas.
A) Remoção do ativo do escopo das varreduras
B) Aprovação do responsável pelo risco no negócio
C) Publicação dos detalhes técnicos na intranet
D) Prazo de validade, com data de reavaliação
E) Redução manual da nota CVSS base do achado

## 81 (marque 2)
A infraestrutura informa que o patch foi instalado em 80 servidores e pede o encerramento dos chamados. Quais duas ações validam a correção de forma confiável? Escolha duas.
A) Confirmar que a varredura se autenticou nos 80 hosts
B) Repetir a varredura com a mesma política e comparar
C) Encerrar os chamados com base no e-mail da infraestrutura
D) Aguardar a próxima varredura trimestral para confirmar
E) Repetir a varredura sem credenciais, por ser mais rápida

## 82 (marque 1)
Um servidor Linux recebeu a atualização da biblioteca OpenSSL, e o gerenciador de pacotes mostra a versão corrigida. A verificação remota ainda explora a falha no serviço web. Qual é a causa mais provável?
A) O gerenciador de pacotes mostra versões que não chegou a instalar
B) O certificado do site precisa ser emitido de novo
C) O serviço ainda usa a biblioteca antiga carregada na memória
D) A verificação remota só reconhece correções após 24 horas

## 83 (marque 1)
Um desenvolvedor corrigiu uma injeção bloqueando exatamente a cadeia usada no relatório do pentest. A requisição original agora falha. O que a analista deve fazer antes de encerrar o achado?
A) Pedir que o WAF bloqueie a mesma cadeia, como garantia
B) Encerrar o achado, pois a requisição original já não funciona
C) Testar variações da entrada e revisar a mudança no código
D) Reclassificar o achado como falso positivo no relatório

## 84 (marque 1)
Um patch exige reinício, mas o servidor não pode parar até domingo. Quarta-feira surgiu um exploit público que usa uma função opcional do serviço, que a empresa não utiliza. Qual mitigação temporária é a melhor?
A) Ocultar a versão do serviço no banner até domingo
B) Alterar as senhas de todos os usuários do serviço
C) Desabilitar a função vulnerável até a aplicação do patch
D) Instalar o patch agora mesmo e adiar o reinício para domingo

## 85 (marque 1)
Um scanner atribui severidade crítica a uma falha de um módulo do servidor web. A analista verifica que o módulo está instalado, mas desativado, e que o servidor é interno. Existe correção no próximo ciclo mensal. Qual tratamento é o mais adequado?
A) Manter como emergência, pois severidade não se discute
B) Fechar como falso positivo e não aplicar a correção
C) Transferir o risco ao fabricante do servidor web e encerrar o achado
D) Reduzir a prioridade, justificar e corrigir no ciclo mensal

## 86 (marque 1)
Para reduzir falhas em contas, uma empresa criou uma política de revisão semestral de acessos, treinou os gestores e definiu sanções. Nenhum software foi instalado. Que tipo de controle foi implantado?
A) Administrativo
B) Físico
C) Corretivo
D) Técnico

## 87 (marque 1)
Uma sala de servidores tem quatro controles. Qual deles é, ao mesmo tempo, físico e detectivo?
A) Norma que exige acompanhar os visitantes na sala
B) Sensor de abertura de porta que gera alerta
C) Fechadura biométrica que barra pessoas sem cadastro
D) Alerta do SIEM para login fora do horário

## 88 (marque 1)
Ao detectar comportamento de ransomware, o EDR isola a estação da rede em segundos, com o ataque ainda em andamento. Dias depois, a equipe reinstala o sistema e restaura os arquivos do backup. Quais são, na ordem, as funções dos dois controles?
A) Responsivo e corretivo
B) Corretivo e detectivo
C) Preventivo e responsivo
D) Detectivo e preventivo

## 89 (marque 2)
Uma empresa tem firewall, MFA e criptografia, mas soube de uma invasão por um cliente, três meses após o início. Quais dois controles atacam a lacuna revelada? Escolha duas.
A) Monitoramento de integridade de arquivos críticos
B) Criptografia dos backups com uma chave dedicada
C) Correlação centralizada de logs com alertas
D) Senhas mais longas para todos os funcionários
E) Segundo firewall de borda, de outro fabricante

## 90 (marque 1)
Uma análise avalia o risco de vazamento em um portal de clientes antes de considerar MFA, WAF e criptografia, que já estão ativos. Que risco está sendo medido nesse primeiro momento?
A) Risco inerente
B) Apetite a risco
C) Risco transferido
D) Risco residual

## 91 (marque 1)
Após corrigir e segmentar um sistema, a equipe calcula que o risco caiu de alto para médio. O conselho definiu que, para sistemas com dados de saúde, só aceita risco baixo. O que se conclui?
A) O risco residual está acima do apetite e exige mais tratamento
B) O risco residual é aceitável, pois já caiu um nível em relação ao inicial
C) O risco inerente passou a ser médio, e o tratamento pode ser encerrado
D) O apetite deve ser elevado para médio, para coincidir com o resultado obtido

## 92 (marque 1)
Uma loja descobre que um recurso opcional de armazenar cartões para compra futura traz risco alto e pouca receita. A direção decide eliminar o recurso e apagar os cartões guardados. Qual estratégia foi adotada?
A) Mitigar
B) Aceitar
C) Evitar
D) Transferir

## 93 (marque 1)
Uma empresa contrata seguro cibernético que cobre custos de resposta e perda de receita em caso de ransomware. O diretor afirma que, com isso, a segurança deixou de ser um problema da empresa. O que está errado?
A) A apólice equivale a aceitar o risco, pois a empresa não toma nenhuma medida
B) A apólice transfere parte do impacto financeiro, não a responsabilidade
C) A apólice evita o risco, então os demais controles precisam ser desligados
D) A apólice é um controle técnico e só funciona se instalada nos servidores

## 94 (marque 1)
Corrigir uma falha baixa em um painel interno de cardápio custaria R$ 60 mil; a perda máxima estimada é de R$ 2 mil. A política permite que o dono do processo decida sobre riscos baixos. Qual é o tratamento mais adequado?
A) Ignorar, já que falhas baixas não precisam de registro
B) Mitigar de imediato, pois toda falha deve ser corrigida
C) Aceitar formalmente, com registro e data de revisão
D) Transferir, com uma apólice específica para o painel

## 95 (marque 1)
Um documento da empresa diz: servidores expostos devem usar TLS 1.2 ou superior e chaves RSA de pelo menos 2048 bits. Outro diz apenas: dados em trânsito devem ser protegidos. Como eles se classificam, na ordem?
A) Política e padrão
B) Padrão e política
C) Diretriz e procedimento
D) Procedimento e diretriz

## 96 (marque 1)
A equipe quer criar um SLO para correção de vulnerabilidades. Qual redação é a mais adequada?
A) 95% das falhas críticas em ativos expostos corrigidas em até 7 dias, por trimestre
B) Execução do scanner toda segunda-feira, às 22h, com a política completa e credenciais
C) Todas as vulnerabilidades da empresa corrigidas o mais rápido possível pelas equipes de TI
D) Pagamento de multa de 5% pelo fornecedor a cada mês com falhas críticas em atraso no contrato

## 97 (marque 1)
Uma equipe quer achar uso de funções inseguras e segredos no código a cada commit, antes de existir uma versão executável da aplicação, com a indicação do arquivo e da linha. Que tipo de teste atende?
A) BAS
B) SBOM
C) DAST
D) SAST

## 98 (marque 1)
O SAST de um portal veio limpo. Em homologação, porém, a aplicação responde sem cabeçalhos de segurança, aceita métodos HTTP desnecessários e revela pilha de erro. Por que o SAST não viu e o que usar?
A) São falsos positivos do ambiente; ignorar os itens
B) São problemas de bibliotecas de terceiros; usar SCA
C) São problemas do ambiente em execução; usar DAST
D) São falhas de lógica de negócio; repetir o SAST

## 99 (marque 1)
Uma empresa quer medir a maturidade de suas práticas de segurança de software, comparar equipes e montar um plano de evolução em etapas. Não busca achar falhas em um sistema específico. Qual recurso é o indicado?
A) CIS Benchmarks
B) OWASP Top 10
C) OWASP SAMM
D) OWASP ZAP

## 100 (marque 1)
Uma avaliação SAMM deu nível 1 em quase todas as práticas de uma empresa pequena. O diretor quer exigir nível 3 em todas até o fim do ano. Qual é a orientação mais coerente com o modelo?
A) Manter o nível 1, já que empresas pequenas não podem passar dele
B) Definir alvos por prática, conforme o risco, e evoluir em ciclos
C) Trocar o modelo por varreduras, que dão resultados mais objetivos
D) Buscar nível 3 em todas, pois abaixo disso o modelo reprova a empresa

## 101 (marque 1)
Sai a notícia de uma falha crítica em uma biblioteca de log muito usada. A empresa tem 200 aplicações e quer saber, em minutos, quais a contêm, inclusive como dependência indireta. O que permite essa resposta?
A) Questionário por e-mail aos líderes de cada equipe
B) Lista de softwares aprovados pela área de compras
C) Relatórios de DAST do último trimestre das aplicações
D) SBOMs atualizados e pesquisáveis de cada aplicação

## 102 (marque 1)
O pipeline precisa acusar, a cada build, bibliotecas de código aberto com CVEs conhecidos e licenças incompatíveis com o uso comercial. Qual técnica cobre as duas necessidades?
A) Teste estático de segurança (SAST)
B) Simulação de ataque e violação (BAS)
C) Teste dinâmico de segurança (DAST)
D) Análise de composição de software (SCA)

## 103 (marque 2)
Um desenvolvedor instalou `reqeusts` em vez de `requests`, e o pacote falso enviou variáveis de ambiente para fora. Quais duas medidas reduzem melhor a chance de repetição? Escolha duas.
A) Rodar DAST na aplicação antes de cada nova implantação
B) Fixar versões e hashes em um arquivo de dependências revisado
C) Atualizar sempre para a versão mais nova de cada pacote
D) Baixar pacotes só de repositório interno com lista aprovada
E) Trocar as senhas de todos os desenvolvedores todo mês

## 104 (marque 2)
Um fornecedor de software de gestão terá acesso remoto aos servidores e enviará atualizações assinadas. Quais duas exigências contratuais reduzem mais o risco de uma falha na cadeia dele atingir a empresa sem que ela saiba? Escolha duas.
A) Desconto na renovação em caso de atraso na entrega
B) Prazo definido para comunicar incidentes e vulnerabilidades
C) Entrega do SBOM a cada versão do produto
D) Uso do logotipo da empresa no material do fornecedor
E) Garantia por escrito de que o produto não tem falhas

## 105 (marque 2)
Um novo diretor pergunta o que diferencia um programa de gestão de vulnerabilidades de um serviço que apenas roda varreduras. Quais dois elementos de governança caracterizam o programa? Escolha duas.
A) Papéis e prazos de correção definidos em política aprovada
B) Revisão periódica de exceções e metas pela direção
C) Varredura diária de todos os ativos, sem distinção
D) Relatório técnico completo enviado a toda a empresa
E) Uso de dois scanners de fabricantes diferentes