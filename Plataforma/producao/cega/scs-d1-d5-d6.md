## 1 (marque 1)
Uma empresa teme que credenciais roubadas sejam usadas para baixar em massa objetos do Amazon S3. Ela quer detecção gerenciada de padrões anormais de acesso a objetos em todos os buckets da conta. A trilha existente não registra eventos de dados, e o time não quer esse custo. O que ativar?
A) S3 Protection do GuardDuty
B) CloudTrail Insights
C) Eventos de dados do S3 na trilha, com consultas agendadas no Athena
D) Regras do AWS Config para buckets públicos

## 2 (marque 1)
O setor de inteligência de um banco mantém uma relação própria de domínios e IPs usados por fraudadores. Ele quer que o GuardDuty gere findings quando qualquer recurso das contas da organização se comunicar com eles. O que configurar?
A) Uma lista de ameaças do GuardDuty com esses domínios e IPs, na conta administradora
B) Um IP set no AWS WAF, com a ação Count
C) Uma lista de confiança do GuardDuty com esses domínios e IPs, em cada conta-membro
D) Uma lista de domínios no Route 53 Resolver DNS Firewall, com a ação BLOCK

## 3 (marque 1)
Um banco usa clusters do Amazon Aurora com milhares de logins por dia. A equipe quer alertas de força bruta bem-sucedida e de logins fora do padrão, sem agentes, sem ativar logs do banco e sem impacto no desempenho. O que atende?
A) Regras gerenciadas do AWS Config para clusters do Aurora
B) GuardDuty RDS Protection
C) Database Activity Streams com uma aplicação consumidora própria
D) Amazon RDS Performance Insights com alarmes de carga

## 4 (marque 1)
Funções do AWS Lambda ligadas a uma VPC podem ter sido alteradas para minerar criptomoedas ou falar com servidores de comando e controle. A equipe quer ser avisada disso por uma detecção gerenciada, que cubra também funções fora de VPC. O que ativar?
A) Lambda standard scanning do Amazon Inspector
B) Lambda Protection do GuardDuty
C) Eventos de dados `Invoke` do AWS CloudTrail
D) Lambda Insights do CloudWatch

## 5 (marque 1)
Uma conta que não usa o GuardDuty recebe currículos de candidatos em um bucket do Amazon S3. Cada arquivo novo deve ser verificado contra malware antes do uso, e as aplicações só podem ler os aprovados. A equipe quer o menor esforço operacional. O que fazer?
A) Rodar um antivírus de código aberto em uma função Lambda a cada evento de criação de objeto no bucket
B) Criar um job diário do Amazon Macie no bucket e mover os arquivos reprovados para uma área de quarentena
C) Ativar a Malware Protection for S3 no bucket, com tags nos objetos, e uma bucket policy que só libere a leitura de objetos com a tag aprovada
D) Ativar a S3 Protection do GuardDuty e bloquear a leitura quando houver finding

## 6 (marque 1)
Uma consultoria fará um teste de invasão autorizado por três semanas, a partir de três endereços IP públicos fixos. O SOC não quer findings do GuardDuty gerados por essa origem, mas precisa continuar vendo todos os demais, inclusive dos mesmos tipos. Qual é a melhor configuração?
A) A suspensão do GuardDuty nas contas do escopo durante as três semanas
B) Uma lista de ameaças com os três IPs, removida ao final do teste
C) Regras de supressão para os tipos de finding mais comuns em testes de invasão
D) Uma lista de entidades confiáveis com os três IPs, ativada durante o teste

## 7 (marque 1)
O GuardDuty gera todos os dias `Recon:EC2/Portscan` para um scanner de vulnerabilidades interno, identificado por uma tag. O time quer tirar esse ruído do Security Hub CSPM e do SIEM, manter o registro no GuardDuty e continuar alertando se outra instância fizer varredura. O que criar?
A) Uma regra de supressão que combine o tipo do finding com a tag da instância
B) Uma regra do EventBridge que descarte os findings do scanner antes do SIEM
C) Uma lista de IPs confiáveis com o endereço privado do scanner
D) Uma regra de supressão apenas com o tipo do finding

## 8 (marque 1)
Uma automação reage a findings do GuardDuty recebidos pelo Amazon EventBridge. O primeiro aviso chega em minutos, mas novas ocorrências do mesmo finding só aparecem horas depois. O time precisa delas em até 15 minutos. O que mudar?
A) A lista de ameaças do GuardDuty, para incluir os recursos já afetados
B) A regra do EventBridge, para um agendamento de 15 minutos
C) A frequência de atualização dos findings, em cada uma das contas-membro da organização
D) A frequência de atualização dos findings, na conta administradora, para 15 minutos

## 9 (marque 2)
O setor regulatório exige guardar os findings do GuardDuty por cinco anos. Hoje eles somem do console depois de 90 dias. A equipe vai exportá-los para um bucket do Amazon S3. O que é necessário para a exportação funcionar? Escolha duas.
A) Uma bucket policy que permita ao GuardDuty gravar objetos no bucket
B) Uma chave do KMS cuja política permita ao GuardDuty gerar chaves de dados
C) Um administrador delegado do Security Hub CSPM na mesma conta
D) Um bucket e uma chave em Regiões diferentes, para redundância
E) Uma trilha do CloudTrail com eventos de dados do bucket

## 10 (marque 1)
Analistas entram em cinco Regiões para ver findings do Security Hub CSPM. A direção quer uma única tela com findings e pontuações de segurança de todas as Regiões e contas, e as mudanças feitas ali devem valer na origem. O que configurar?
A) Uma regra do EventBridge em cada Região, com destino ao barramento da Região escolhida
B) A agregação entre Regiões, com uma Região principal (home) e as demais vinculadas
C) Uma consulta do Athena sobre os findings exportados para o S3 em cada Região
D) Um painel do CloudWatch com métricas das cinco Regiões

## 11 (marque 1)
Toda segunda-feira, um analista exporta os findings do Security Hub CSPM para uma planilha, só para descobrir quais instâncias do EC2 acumulam mais findings críticos ativos. Como ter essa visão sempre atualizada no próprio serviço?
A) Um padrão de segurança com controles do EC2
B) Uma ação personalizada aplicada aos findings críticos do tipo instância
C) Um insight personalizado, filtrado por severidade e agrupado por ID do recurso
D) Uma regra de automação, filtrada por severidade e tipo de recurso

## 12 (marque 1)
No Security Hub CSPM, findings de severidade média em contas de produção devem virar críticos assim que chegam, e os da conta de laboratório devem ser suprimidos. A equipe não quer manter código. O que usar?
A) Regras de automação do Security Hub CSPM na conta administradora
B) Ações personalizadas do Security Hub CSPM ligadas ao EventBridge
C) Uma função Lambda acionada pelo EventBridge que chame `BatchUpdateFindings`
D) Insights personalizados do Security Hub CSPM agrupados por conta

## 13 (marque 1)
Uma empresa tem milhares de findings de vulnerabilidade, configuração e ameaça. Ela quer que a AWS os correlacione e mostre primeiro os recursos em que a combinação cria um caminho real de ataque, como uma instância exposta à internet, vulnerável e com permissões amplas. O que usar?
A) A pontuação de segurança do Security Hub CSPM
B) Os findings de sequência de ataque do Amazon GuardDuty
C) Os exposure findings do AWS Security Hub
D) A lista de findings do Amazon Inspector, ordenada pela pontuação de risco

## 14 (marque 1)
Uma ferramenta interna analisa configurações de roteadores e gera resultados em JSON próprio. O CISO quer vê-los no Security Hub CSPM, ao lado dos findings da AWS. Como integrar?
A) Publicar os resultados no barramento padrão do EventBridge com a origem `aws.securityhub`
B) Converter os resultados para o formato ASFF e enviá-los com `BatchImportFindings`
C) Enviar os resultados com a operação `BatchUpdateFindings`
D) Gravar os resultados em um bucket do S3 e registrá-lo como fonte no Security Hub CSPM

## 15 (marque 1)
O Amazon Macie já está ativo em uma conta. O time quer ser avisado logo que um bucket se tornar público, ou for compartilhado com uma conta de fora da organização, sem analisar o conteúdo dos objetos. O que usar?
A) Os findings de política do Macie, encaminhados por uma regra do EventBridge
B) Os findings de dados sensíveis do Macie, encaminhados por uma regra do EventBridge
C) Um job diário do Macie em todos os buckets, com amostragem de 1% dos objetos
D) Uma lista de permissões do Macie com os buckets autorizados a ser públicos

## 16 (marque 1)
Os jobs do Amazon Macie apontam milhares de achados de cartão de crédito que são, na verdade, os 30 números de teste usados pela equipe de qualidade nos arquivos de homologação. Cartões reais nos mesmos arquivos ainda devem ser apontados. O que fazer?
A) Criar uma regra de supressão para findings de cartão de crédito nesses buckets
B) Criar uma lista de permissões com os 30 números e incluí-la nos jobs
C) Excluir dos jobs os objetos do prefixo de homologação
D) Excluir dos jobs o identificador gerenciado de cartão de crédito

## 17 (marque 1)
Uma equipe precisa verificar continuamente se toda função Lambda da conta tem fila de mensagens mortas configurada e uma tag de dono. Não há regra gerenciada que combine as duas condições, e ela não quer manter código em Lambda para a avaliação. O que criar?
A) Uma regra personalizada do AWS Config escrita na linguagem Guard
B) Uma regra personalizada do AWS Config apoiada em uma função Lambda
C) Uma associação do State Manager com as funções como alvo
D) Um filtro de métrica nos logs das funções

## 18 (marque 1)
O compliance quer aplicar em todas as contas o mesmo conjunto de 60 verificações do AWS Config, com correções para algumas delas, como uma unidade versionada e que as contas não possam alterar. O que implantar?
A) Um conformance pack da organização, a partir da conta administradora delegada
B) Um agregador do AWS Config para a organização
C) Um padrão do Security Hub CSPM com 60 controles escolhidos, ativado em toda a organização por política central
D) Um StackSet com 60 regras do AWS Config

## 19 (marque 1)
A auditoria interna precisa ver, em uma conta, o inventário e o estado de conformidade do AWS Config de todas as contas e Regiões da organização. Ela não deve ter acesso às contas de origem nem alterar nada nelas. O que criar?
A) Um canal de entrega do AWS Config para o mesmo bucket em todas as contas
B) Um conformance pack de auditoria em cada conta
C) Um agregador do AWS Config com a organização como fonte
D) Uma função do IAM de leitura em cada conta, assumida pela auditoria

## 20 (marque 1)
Auditorias mostram que o CloudWatch agent aparece parado ou desinstalado em algumas instâncias, o que abre falhas na coleta de logs de segurança. O time quer que cada instância gerenciada volte sozinha ao estado correto e que os desvios fiquem registrados como não conformidade. O que usar?
A) Uma execução do Run Command em todas as instâncias gerenciadas, repetida após cada auditoria
B) Um script no user data do launch template
C) Uma regra do AWS Config que avalie as tags das instâncias
D) Uma associação do State Manager, com agendamento, que instale e configure o agente

## 21 (marque 1)
Uma empresa quer uma armadilha simples para detectar invasores dentro de uma conta: um segredo falso no AWS Secrets Manager, que nenhuma aplicação usa. Qualquer leitura deve gerar alerta em minutos, com o mínimo de falso positivo. A trilha já registra eventos de gerenciamento. Como fazer?
A) Criar um filtro de métrica nos logs do CloudTrail para `GetSecretValue` com o ARN do segredo falso, e um alarme
B) Ativar a rotação do segredo falso e alertar quando ela falhar
C) Procurar por `GetSecretValue` uma vez por semana no histórico de eventos do CloudTrail
D) Criar um alarme para a métrica de chamadas do Secrets Manager na conta

## 22 (marque 1)
A trilha do CloudTrail de uma conta envia eventos ao CloudWatch Logs. O SOC quer um alarme para qualquer uso do usuário raiz, sem contar eventos gerados por serviços da AWS em nome da conta. Qual padrão de filtro de métrica atende?
A) `{ $.eventName = "ConsoleLogin" && $.userIdentity.type = "Root" && $.responseElements.ConsoleLogin = "Success" }`
B) `{ $.userIdentity.userName = "root" && $.eventType != "AwsServiceEvent" }`
C) `{ $.userIdentity.type = "Root" && $.userIdentity.invokedBy NOT EXISTS && $.eventType != "AwsServiceEvent" }`
D) `{ $.userIdentity.type = "Root" }`

## 23 (marque 1)
Uma empresa com cargas em `sa-east-1` criou nessa Região uma regra do EventBridge para avisar quando um usuário do IAM ou uma chave de acesso for criado. A trilha multirregional está ativa e registra os eventos, mas a regra nunca dispara. Qual é a correção?
A) Mudar o estado da regra para receber também eventos de leitura
B) Criar a regra em `us-east-1`, onde os eventos do IAM são entregues
C) Criar uma segunda trilha, só para `sa-east-1`
D) Ativar eventos de dados na trilha para os recursos do IAM em todas as Regiões

## 24 (marque 1)
O SOC quer receber, em um único barramento do EventBridge na conta de segurança, eventos de segurança escolhidos de 90 contas da organização. Contas novas devem poder enviar sem alteração na conta central, e contas externas não. Como autorizar o envio?
A) Com um usuário do IAM da conta de segurança cujas chaves sejam distribuídas às 90 contas
B) Com uma política no barramento central que permita `events:PutEvents` a qualquer principal
C) Com uma política no barramento central que permita `events:PutEvents` com a condição `aws:PrincipalOrgID`
D) Com uma política no barramento central que liste o ID de cada uma das 90 contas em `Principal`

## 25 (marque 1)
Uma página institucional foi adulterada por um invasor, que trocou imagens e textos. O servidor continuou respondendo 200, e nenhum alarme disparou. A empresa quer detectar mudanças visuais inesperadas em minutos, sem depender de logs. O que implantar?
A) Um canary do CloudWatch Synthetics do tipo heartbeat, a cada minuto, em três Regiões
B) Um alarme sobre a métrica `HTTPCode_Target_5XX_Count` do balanceador
C) Um health check do Route 53 com intervalo rápido para a página
D) Um canary do CloudWatch Synthetics com monitoramento visual

## 26 (marque 1)
O SOC quer painéis que cruzem, na mesma tela, métricas do CloudWatch, consultas do Athena sobre logs de segurança e dados do OpenSearch. O acesso deve usar o login único da empresa, já ligado ao IAM Identity Center, sem servidores para manter. O que usar?
A) Amazon Managed Grafana, com as três fontes de dados configuradas
B) Grafana em instâncias do Amazon EC2, com autenticação SAML
C) Painéis do CloudWatch, com um widget para cada uma das três fontes
D) OpenSearch Dashboards, com a cópia de todos os dados para o domínio

## 27 (marque 2)
Uma empresa quer um registro central das chamadas de API de todas as contas e Regiões, inclusive de contas futuras, que os administradores das contas não possam interromper. A conta de segurança deve gerenciar a configuração, e não a de gerenciamento. Quais passos fazem parte da solução? Escolha duas.
A) Compartilhar uma trilha da conta de segurança com as demais pelo AWS RAM
B) Criar uma trilha da organização multirregional, com entrega em um bucket central
C) Registrar a conta de segurança como administradora delegada do CloudTrail
D) Criar uma trilha em cada conta com um StackSet e o mesmo bucket de destino
E) Usar o histórico de eventos do CloudTrail de cada conta como fonte central

## 28 (marque 1)
Um bucket recebe bilhões de leituras por mês. A segurança só precisa registrar as exclusões de objetos sob o prefixo `contratos/`. Ativar todos os eventos de dados do bucket custaria caro. Como registrar apenas o necessário?
A) Com seletores de eventos avançados que filtrem `eventName` e `resources.ARN`
B) Com seletores de eventos básicos no modo somente gravação para o bucket
C) Com todos os eventos de dados e uma regra de ciclo de vida que apague os logs das leituras
D) Com eventos de gerenciamento da trilha, filtrados depois no Athena

## 29 (marque 1)
A política de um VPC endpoint do Amazon S3 nega acesso a buckets de fora da empresa. O time quer saber quando alguém tenta usar o endpoint com credenciais de outra organização e é barrado, inclusive com o evento da negação. O que ativar no CloudTrail?
A) Eventos do CloudTrail Insights de taxa de erro, na trilha já existente da conta
B) Eventos de dados do S3 para os buckets da empresa
C) Eventos de gerenciamento de leitura e gravação, com filtro por `AccessDenied`
D) Eventos de atividade de rede para o serviço, com filtro por `VpceAccessDenied`

## 30 (marque 1)
Uma organização mantém logs de aplicações no CloudWatch Logs de 70 contas e três Regiões. O time de segurança quer uma cópia de todos os grupos novos e atuais em uma conta dedicada, consultável pelo Logs Insights, sem criar pipelines nem código. O que configurar?
A) Uma regra de centralização do CloudWatch Logs para a organização
B) Tarefas de exportação diárias de cada grupo para um bucket da conta dedicada
C) Observabilidade entre contas do CloudWatch, com a conta dedicada como monitora
D) Filtros de assinatura em cada grupo, com destino a uma função Lambda na conta dedicada

## 31 (marque 2)
Uma empresa precisa enviar, quase em tempo real, logs do CloudWatch Logs de 40 contas ao SIEM de um fornecedor, que recebe dados por um endpoint HTTP. Tudo deve passar pela conta de logs. Quais componentes compõem a solução? Escolha duas.
A) Um stream do Amazon Data Firehose na conta de logs, com destino ao endpoint HTTP do SIEM
B) Uma tarefa de exportação do CloudWatch Logs para o S3 em cada conta
C) Uma trilha da organização com destino ao endpoint do SIEM
D) Um destino do CloudWatch Logs na conta de logs, usado por filtros de assinatura das outras contas
E) Um filtro de métrica em cada grupo, com alarmes enviados ao SIEM

## 32 (marque 2)
Para detectar força bruta em SSH, o time quer que o arquivo `/var/log/secure` de instâncias Amazon Linux 2 vá para o CloudWatch Logs. O CloudWatch agent já está instalado, mas só envia métricas. O que falta? Escolha duas.
A) Uma regra de entrada na porta 443 no security group da instância
B) Permissões como as da política `CloudWatchAgentServerPolicy` na função da instância
C) Um filtro de assinatura no grupo de logs de destino
D) Uma seção `logs` na configuração do agente, com o caminho do arquivo e o grupo de destino
E) O monitoramento detalhado ativado em cada instância

## 33 (marque 1)
Uma trilha passou a gravar no S3 com SSE-KMS e uma chave gerenciada pelo cliente. A entrega funciona, mas analistas com permissão de leitura no bucket recebem acesso negado ao abrir os arquivos novos. Os antigos abrem normalmente. O que falta?
A) Permissão de `kms:GenerateDataKey` na chave para o serviço CloudTrail
B) Permissão de `kms:Decrypt` na chave para os analistas
C) Permissão de `s3:GetObjectVersion` no bucket para os analistas
D) Permissão de `cloudtrail:GetTrail` para os analistas

## 34 (marque 1)
Uma organização quer um data lake de segurança próprio que colete eventos do CloudTrail, VPC Flow Logs, consultas do Resolver e findings do Security Hub CSPM de todas as contas, já normalizados em um esquema aberto, com o mínimo de construção. O que implantar?
A) Amazon S3 com AWS Glue, em jobs que convertam cada fonte para um esquema comum da empresa
B) Amazon OpenSearch Service, com assinaturas dos grupos de logs de cada conta
C) Amazon Detective, com administrador delegado e contas da organização
D) Amazon Security Lake, com administrador delegado e contas da organização

## 35 (marque 1)
Um fornecedor de SIEM precisa ingerir os dados do Amazon Security Lake assim que novos arquivos chegarem, lendo os objetos direto do S3 para a plataforma dele. Como dar o acesso com menor privilégio?
A) Criar um usuário do IAM com chaves de acesso e leitura no S3 para o fornecedor
B) Criar um assinante com acesso a consultas, só para as fontes necessárias
C) Criar uma bucket policy que libere todo o bucket do Security Lake à conta do fornecedor
D) Criar um assinante com acesso a dados, só para as fontes necessárias, com notificação por SQS

## 36 (marque 1)
Analistas de outra conta da empresa querem usar o Athena para consultar, sem copiar dados, os logs do CloudTrail mantidos no Amazon Security Lake da conta de segurança. Qual configuração usar?
A) Um assinante com acesso a dados e um endpoint HTTPS da conta dos analistas
B) Uma Região de rollup na conta dos analistas
C) Um assinante com acesso a consultas, e um resource link no catálogo da conta dos analistas
D) Uma replicação do bucket do Security Lake para a conta dos analistas, com uma tabela nova no Glue

## 37 (marque 1)
O Amazon Security Lake de uma empresa coleta dados em `eu-west-1`, `eu-central-1` e `eu-north-1`. A área jurídica pede que os analistas consultem uma única cópia consolidada, mantida em `eu-central-1`. O que configurar?
A) `eu-central-1` como única Região do Security Lake
B) `eu-central-1` como Região de rollup, com as outras duas como contribuintes
C) `eu-central-1` como destino de uma replicação do S3 criada pela equipe em cada bucket
D) `eu-central-1` como Região principal do Security Hub CSPM, com as outras duas vinculadas

## 38 (marque 1)
Trinta VPCs de várias contas se comunicam por um transit gateway central. A equipe de detecção quer registrar o tráfego entre VPCs em um ponto só, para encontrar movimento lateral, sem ativar registros em cada VPC. O que usar?
A) Transit gateway Network Manager, com eventos no CloudWatch
B) CloudTrail com eventos de gerenciamento do Amazon EC2 em todas as contas
C) Transit Gateway Flow Logs na conta dona do transit gateway
D) VPC Flow Logs nas interfaces do NAT gateway da VPC de saída

## 39 (marque 1)
O time de segurança precisa inspecionar o conteúdo completo dos pacotes de três servidores com uma ferramenta de detecção de intrusão própria. A inspeção não pode ficar no caminho do tráfego nem exigir agentes. O que configurar?
A) VPC Traffic Mirroring das interfaces dos servidores para um NLB na frente da ferramenta
B) VPC Flow Logs com todos os campos, enviados à ferramenta pelo Amazon Data Firehose
C) AWS Network Firewall com regras compatíveis com Suricata
D) Gateway Load Balancer com a ferramenta como destino das rotas das sub-redes dos servidores

## 40 (marque 1)
Um invasor com acesso administrativo costuma desligar a detecção logo no início. A empresa quer ser avisada em segundos quando alguém parar uma trilha, excluir o detector do GuardDuty ou parar o gravador do AWS Config. Qual abordagem é a mais direta?
A) Regras periódicas do AWS Config, a cada 24 horas, que avaliem se os três serviços estão ativos
B) Uma consulta diária no Athena sobre os logs do CloudTrail
C) Regras do EventBridge para `StopLogging`, `DeleteDetector` e `StopConfigurationRecorder`, com aviso por SNS
D) Alarmes para as métricas de uso dos três serviços

## 41 (marque 1)
Os logs de uma aplicação de autenticação no CloudWatch têm formato irregular. O time quer ser avisado quando surgirem mensagens nunca vistas ou picos incomuns de um tipo de mensagem, sem escrever filtros para cada caso. O que ativar?
A) Um alarme de detecção de anomalias sobre a métrica `IncomingBytes` do grupo
B) Um detector de anomalias de logs no grupo
C) Uma consulta agendada do Logs Insights que procure palavras como `error` e `denied`
D) Uma regra do Contributor Insights para o grupo

## 42 (marque 1)
Logs de firewalls de três fabricantes chegam a um stream do Amazon Data Firehose e seguem para o S3. Cada fabricante usa nomes de campo e formatos de data próprios. O time quer gravar tudo já em um esquema comum, descartando linhas vazias, sem gerenciar servidores. O que fazer?
A) Criar três tabelas no Athena, uma por fabricante, e uni-las em uma view a cada consulta
B) Ativar o particionamento dinâmico do Firehose por nome do fabricante
C) Ativar a conversão de formato do Firehose para Apache Parquet
D) Ativar a transformação de dados do Firehose com uma função Lambda

## 43 (marque 1)
VPC Flow Logs de dezenas de contas vão para o Amazon S3 em texto. As consultas do Athena por conta e por hora ficaram lentas e caras, pois leem quase tudo. A equipe quer melhorar isso já na origem, sem jobs de conversão. O que fazer?
A) Manter os flow logs e ativar no bucket a classe S3 Intelligent-Tiering
B) Manter os flow logs e aumentar o intervalo de agregação para dez minutos
C) Recriar os flow logs com destino ao CloudWatch Logs e consultar pelo Logs Insights
D) Recriar os flow logs em formato Parquet, com prefixos compatíveis com Hive e partição por hora

## 44 (marque 2)
O log completo de uma web ACL gera terabytes por dia. Para investigações, o time só precisa das requisições bloqueadas ou contadas, e o cabeçalho `authorization` nunca pode ser gravado. Quais ajustes na configuração de log do AWS WAF atendem? Escolha duas.
A) A desativação da amostragem de requisições na web ACL
B) A redação do cabeçalho `authorization` nos campos do log
C) A criptografia do bucket de destino com uma chave do KMS
D) Uma regra de ciclo de vida que apague os logs depois de um dia
E) Um filtro de log que mantenha as ações BLOCK e COUNT e descarte o restante

## 45 (marque 1)
Um Application Load Balancer exige certificado do cliente (mTLS em modo verify). Alguns parceiros não conseguem conectar, e os logs de acesso não mostram nada sobre eles. Onde ver o motivo da falha de cada tentativa?
A) Nos logs de conexão do balanceador, no campo `tls_verify_status`
B) No CloudTrail, no evento de associação do trust store
C) Nos VPC Flow Logs do balanceador, no campo `action`
D) Nos logs de acesso do balanceador, no campo `ssl_protocol`, com todos os atributos ativados

## 46 (marque 1)
Uma auditoria quer provar quando objetos de um bucket foram expirados ou movidos de classe por regras de ciclo de vida. A trilha com eventos de dados do bucket não mostra essas operações. Qual fonte de log usar?
A) O S3 Storage Lens com métricas avançadas
B) Os eventos de gerenciamento do CloudTrail
C) Os eventos de dados do CloudTrail, com seletor avançado para `DeleteObject`
D) Os logs de acesso ao servidor do Amazon S3

## 47 (marque 1)
O AWS Network Firewall bloqueia domínios fora de uma lista. O SOC precisa ver quais conexões foram barradas e por qual regra. A configuração atual envia somente os logs do tipo FLOW ao CloudWatch Logs. O que ajustar?
A) Ativar também os logs do tipo ALERT
B) Ativar os VPC Flow Logs nas sub-redes do firewall, com o campo `action` no formato
C) Ativar também os logs do tipo TLS
D) Trocar o destino dos logs FLOW para o Amazon S3

## 48 (marque 1)
O SOC reúne logs do CloudTrail, do Windows e de DNS em um domínio do Amazon OpenSearch Service. Ele quer aplicar regras de detecção no padrão Sigma, relacionar achados de fontes diferentes e gerar alertas, sem comprar outra ferramenta. O que usar?
A) O plugin Security Analytics do OpenSearch, com detectores por tipo de log
B) O plugin Anomaly Detection do OpenSearch, com um detector para cada índice
C) O controle de acesso refinado (fine-grained access control) do domínio
D) Os painéis do OpenSearch Dashboards, com um filtro salvo por ameaça

## 49 (marque 1)
A trilha da conta envia eventos a um grupo do CloudWatch Logs. Um analista quer, no Logs Insights, os dez IPs de origem com mais erros `AccessDenied` nas últimas 24 horas. Qual consulta usar?
A) `filter errorCode = "AccessDenied" | stats count(*) as total by sourceIPAddress | sort total desc | limit 10`
B) `filter errorCode = "AccessDenied" | stats count_distinct(sourceIPAddress) as total | sort total desc | limit 10`
C) `fields sourceIPAddress, errorCode | filter errorCode = "AccessDenied" | sort @timestamp desc | limit 10`
D) `stats count(*) as total by sourceIPAddress | sort total desc | limit 10`

## 50 (marque 1)
Vários grupos do CloudWatch Logs recebem mensagens de aplicações em texto, cada uma com nomes de campo diferentes para o IP do cliente. O time quer padronizar os campos na ingestão, para que filtros de métrica e consultas usem um só nome, sem Lambda. O que configurar?
A) Uma consulta salva do Logs Insights com o comando `parse`
B) Um transformador de logs, com processadores como `grok` e de renomeação de campos
C) Um filtro de assinatura para um stream do Firehose com conversão para Parquet
D) Um índice de campos (field index) para o IP do cliente em cada um dos grupos de logs das aplicações

## 51 (marque 1)
Uma função Lambda de resposta a alertas roda sem erro, segundo as métricas, mas não existe grupo de logs para ela no CloudWatch. O código usa `print`. A função de execução só tem permissões para o Amazon SNS. O que resolve?
A) Conceder à função de execução `logs:CreateLogGroup`, `logs:CreateLogStream` e `logs:PutLogEvents`
B) Trocar `print` por uma biblioteca de logs estruturados
C) Conceder ao serviço CloudWatch Logs permissão para invocar a função, com uma política de recurso
D) Ativar os eventos de dados do Lambda no CloudTrail

## 52 (marque 1)
Um engenheiro tenta ativar os logs de execução em um estágio de uma REST API do API Gateway em uma Região nova e recebe o erro de que o ARN da função do CloudWatch Logs precisa estar definido na conta. Em outra Região, tudo funciona. O que fazer?
A) Criar antes, na Região nova, um grupo de logs com o nome da API
B) Definir, nas configurações do API Gateway da Região nova, a função do IAM com permissão de escrita em logs
C) Definir, na função Lambda de integração, permissão para gravar os logs do API Gateway
D) Copiar para a Região nova a função do IAM usada na outra

## 53 (marque 1)
A segurança precisa saber, para cada chamada a uma REST API do API Gateway, o IP do chamador, a identidade, o caminho e o código de resposta, em JSON com campos escolhidos. Corpos de requisição não podem ser gravados. O que ativar no estágio?
A) Logs de acesso, com um formato JSON baseado em variáveis `$context`
B) Métricas detalhadas do CloudWatch por método e recurso, com alarmes
C) Logs de execução no nível INFO, com rastreamento completo de dados
D) Logs de execução no nível ERROR

## 54 (marque 1)
O GuardDuty está ativo e saudável, mas nunca gerou findings baseados em DNS em uma VPC, nem em testes com o domínio de teste do próprio serviço. As instâncias usam servidores DNS próprios, que encaminham consultas para um provedor público. Qual é a causa?
A) O registro de consultas do Route 53 Resolver não foi ativado na VPC
B) O Runtime Monitoring precisa estar ativo para qualquer finding de DNS
C) Os VPC Flow Logs não foram ativados nas sub-redes dos servidores DNS
D) As consultas não passam pelo resolvedor da Amazon, única fonte de DNS do GuardDuty

## 55 (marque 1)
Uma conta usa só o Security Hub CSPM, sem o novo Security Hub. O padrão FSBP foi ativado, mas dias depois a maioria dos controles aparece sem dados, e o controle Config.1 está reprovado. O que corrigir?
A) Criar uma trilha do CloudTrail com eventos de dados para todos os buckets da conta
B) Desativar e ativar de novo o padrão FSBP
C) Ativar o Amazon Inspector e o GuardDuty, que fornecem os dados dos controles
D) Ativar o AWS Config com gravação dos tipos de recurso exigidos pelos controles

## 56 (marque 1)
Um administrador aplicou nas instâncias uma segunda configuração do CloudWatch agent, só com um arquivo de log adicional, usando `fetch-config`. Desde então, o log novo chega, mas os logs de segurança anteriores pararam. Qual é a causa e a correção?
A) A função da instância perdeu permissões; anexar de novo `CloudWatchAgentServerPolicy`
B) O grupo de logs antigo atingiu a cota de streams; criar outro grupo
C) A nova configuração substituiu a anterior; aplicar a segunda com `append-config`
D) O agente só aceita um arquivo por instância; instalar um segundo agente para os demais

## 57 (marque 2)
Um flow log de VPC com destino ao CloudWatch Logs foi criado há uma hora. O estado mostra `Access error`, e nenhum registro chegou. A VPC tem tráfego. Quais verificações na função do IAM usada pelo flow log podem revelar a causa? Escolha duas.
A) Se a política de confiança permite `sts:AssumeRole` a `vpc-flow-logs.amazonaws.com`
B) Se a política de permissões inclui `ec2:DescribeInstances` nas instâncias da VPC
C) Se a função está associada às instâncias por um perfil de instância
D) Se a política de permissões inclui `s3:PutObject` no bucket de logs
E) Se a política de permissões inclui criar streams e gravar eventos no CloudWatch Logs

## 58 (marque 1)
Depois que alguém reescreveu a bucket policy do bucket central, a trilha da organização parou de entregar arquivos. O campo `LatestDeliveryError` mostra `AccessDenied`. A nova política permite a gravação ao CloudTrail apenas no prefixo da conta de gerenciamento. O que ajustar?
A) Permitir `s3:PutObject` também no prefixo `AWSLogs/ID_DA_ORGANIZACAO/`
B) Recriar a trilha em cada conta-membro com o mesmo bucket
C) Permitir `s3:PutObject` a cada uma das contas-membro da organização
D) Permitir `s3:GetObject` ao CloudTrail em todo o bucket central de logs

## 59 (marque 1)
Uma regra do EventBridge deveria avisar quando alguém chama `GetSecretValue` em um segredo crítico. A trilha registra eventos de gerenciamento de leitura e gravação, o evento aparece no CloudTrail e o padrão está certo, mas a regra não dispara. Regras para `DeleteSecret` funcionam. O que mudar?
A) O barramento da regra, do padrão para um personalizado
B) A trilha, para registrar também eventos de dados do Secrets Manager
C) A política do segredo, para permitir a leitura dele pelo serviço EventBridge
D) O estado da regra para `ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS`

## 60 (marque 1)
Um time tenta ativar o log padrão legado de uma distribuição do CloudFront em um bucket recém-criado e recebe erro sobre ACL. A norma da empresa proíbe ativar ACLs em buckets. Como obter os logs respeitando a norma?
A) Usar o log padrão v2 do CloudFront, com entrega ao mesmo bucket
B) Usar o log padrão legado, com um bucket em outra Região e a mesma configuração
C) Usar os logs de acesso ao servidor do bucket de origem
D) Usar o log padrão legado, com o Object Ownership em bucket owner preferred

## 61 (marque 1)
O Runtime Monitoring do GuardDuty está ativo com agente automático. Instâncias do EC2 em uma VPC sem saída para a internet aparecem com cobertura Unhealthy, embora o agente esteja instalado e em execução. O que verificar primeiro?
A) Se os VPC Flow Logs da VPC estão ativos e com destino ao S3
B) Se existe na VPC o endpoint de interface `guardduty-data`, acessível na porta 443
C) Se a Malware Protection for EC2 também está ativa na conta
D) Se o security group das instâncias aceita entrada do GuardDuty na porta 443

## 62 (marque 1)
Um filtro de assinatura envia logs de segurança do CloudWatch Logs a um Kinesis Data Streams provisionado, lido pelo SIEM. Em horários de pico faltam eventos no SIEM, e a métrica `DeliveryThrottling` sobe. O que corrigir?
A) Aumentar a retenção do grupo de logs de origem
B) Aumentar a capacidade do stream, com mais shards ou modo sob demanda
C) Criar no mesmo grupo de logs um segundo filtro de assinatura para o mesmo stream
D) Aumentar a retenção do stream de 24 horas para 7 dias

## 63 (marque 1)
Um job do Amazon Macie termina, mas os objetos de um bucket aparecem como não analisados, com erro de acesso negado. Eles usam SSE-KMS com uma chave gerenciada pelo cliente da mesma conta. Outros buckets, com SSE-S3, são analisados. O que fazer?
A) Anexar à função vinculada ao serviço do Macie uma política com `kms:Decrypt`
B) Permitir na política do IAM do analista que criou o job a ação `kms:Decrypt`
C) Trocar a chave por uma com material importado
D) Permitir na política da chave que `AWSServiceRoleForAmazonMacie` use `kms:Decrypt`

## 64 (marque 1)
Um banco Aurora PostgreSQL guarda dados regulados. O auditor exige um registro quase em tempo real da atividade no banco, que os próprios DBAs não possam desligar nem alterar, para consumo por uma ferramenta externa. O que usar?
A) A extensão pgAudit, com exportação dos logs do PostgreSQL para o CloudWatch Logs
B) Database Activity Streams, com controle de acesso ao stream separado dos DBAs
C) Eventos de gerenciamento do CloudTrail para o Amazon RDS, entregues em um bucket de outra conta
D) Performance Insights, com retenção longa

## 65 (marque 1)
Um appliance de segurança ficou 20 dias sem conexão. Ao voltar, um script enviou os eventos guardados ao CloudWatch Logs com `PutLogEvents`, usando a data original. Os eventos mais recentes aparecem, mas os dos primeiros dias não. O grupo tem retenção de um ano. O que explica a falta?
A) O CloudWatch Logs recusa eventos com data de mais de 14 dias
B) O CloudWatch Logs apagou os eventos antigos por causa da retenção do grupo
C) O script precisa de um token de sequência para cada dia enviado
D) O script precisa criar um stream separado para cada dia

## 66 (marque 1)
Uma empresa de saúde teme que tráfego HTTPS capturado hoje seja decifrado no futuro por computadores quânticos. O portal fica atrás de um Application Load Balancer, e clientes antigos que só falam TLS 1.2 ainda precisam se conectar. O que o engenheiro deve configurar?
A) Um listener TCP no ALB para repassar o TLS intacto
B) Um certificado do ACM com chave RSA de 4096 bits no listener, mantendo a política atual
C) Uma política de segurança do listener com PQ no nome, que aceite TLS 1.3 e TLS 1.2
D) Uma política que aceite apenas TLS 1.3, sem qualquer grupo de troca de chaves pós-quântico

## 67 (marque 1)
Uma auditoria encontrou leituras via HTTP simples em um bucket S3 que guarda laudos. É preciso impedir qualquer requisição sem TLS, vinda de qualquer identidade, inclusive administradores da conta. Qual controle atende?
A) Criptografia padrão do bucket com SSE-KMS e chave gerenciada pelo cliente
B) Bucket policy com `Allow` para `s3:*` quando `aws:SecureTransport` for `true`
C) Bucket policy com `Deny` para `s3:*` quando `aws:SecureTransport` for `false`
D) Bloqueio de acesso público do S3 ativado no nível da conta e do bucket

## 68 (marque 1)
Um banco exige que o TLS dos aplicativos móveis seja encerrado somente dentro dos contêineres, sem que nenhum componente intermediário tenha acesso ao texto claro ou à chave privada. O tráfego precisa ser distribuído entre várias tarefas. Qual solução usar?
A) Network Load Balancer com listener TLS na porta 443 e grupo de destino TLS
B) Amazon CloudFront com política de origem somente HTTPS e certificado do ACM
C) Network Load Balancer com listener TCP na porta 443
D) Application Load Balancer com listener HTTPS e grupo de destino HTTPS

## 69 (marque 1)
Um banco RDS for PostgreSQL 14 aceita conexões com e sem SSL. A equipe precisa que conexões em texto claro sejam recusadas pelo próprio banco. Qual é a forma correta?
A) Ativar a criptografia de armazenamento com uma chave gerenciada pelo cliente no KMS
B) Permitir só a porta 5432 no grupo de segurança da instância
C) Trocar a autoridade certificadora da instância para `rds-ca-rsa2048-g1`
D) Definir `rds.force_ssl` como 1 em um grupo de parâmetros personalizado do banco

## 70 (marque 2)
Uma distribuição do CloudFront tem um Application Load Balancer como origem personalizada. A política interna exige TLS do navegador até a borda e também da borda até o ALB, com redirecionamento de quem digitar HTTP. Quais configurações são necessárias? Escolha duas.
A) Origin Access Control associado à origem do ALB
B) Política de protocolo do visualizador `Redirect HTTP to HTTPS` no comportamento de cache
C) Política de protocolo da origem `HTTPS only`, com certificado válido no listener do ALB
D) Política de protocolo da origem `Match viewer`, com o listener HTTP 80 do ALB mantido ativo
E) Criptografia em nível de campo para os formulários enviados

## 71 (marque 1)
Instâncias em sub-redes privadas acessam o S3 por um endpoint de gateway. A equipe teme que um invasor, usando credenciais de outra conta AWS, copie dados para um bucket dele através desse endpoint. Qual ajuste impede isso com menor manutenção?
A) Política do endpoint que só permita recursos com `aws:ResourceOrgID` igual ao da organização
B) SCP na raiz da organização que negue `s3:PutObject` quando o bucket for externo
C) Tabela de rotas sem a lista de prefixos do S3
D) Bucket policy em cada bucket da empresa exigindo `aws:SourceVpce` do endpoint

## 72 (marque 1)
Um bucket com folhas de pagamento só pode ser lido por aplicações dentro de uma VPC. Mesmo credenciais válidas usadas pela internet devem ser recusadas. A VPC já tem um endpoint para o S3. O que falta?
A) Política do endpoint que permita somente esse bucket
B) Bucket policy que negue o acesso aos objetos quando `aws:SourceVpce` não for o ID do endpoint
C) Bucket policy que negue o acesso quando `aws:SourceIp` não for a faixa privada da VPC
D) Grupo de segurança associado ao bucket que só libere as sub-redes da aplicação

## 73 (marque 1)
Um fornecedor de análise de crédito vai oferecer uma API interna a 40 clientes, cada um em sua conta AWS, vários com faixas de IP sobrepostas. O tráfego não pode passar pela internet, e o fornecedor não pode enxergar a rede dos clientes. Qual abordagem atende?
A) API pública com WAF e lista de IPs dos clientes
B) Transit Gateway compartilhado com todos os clientes pelo AWS RAM e tabelas de rotas separadas
C) Emparelhamento de VPC entre o fornecedor e cada cliente, com rotas restritas
D) Serviço de endpoint do AWS PrivateLink sobre um Network Load Balancer

## 74 (marque 1)
Terceirizados precisam abrir uma aplicação web interna. A empresa quer dispensar a VPN e decidir cada acesso conforme o grupo do usuário no provedor de identidade e a postura do dispositivo informada pelo CrowdStrike. Qual serviço usar?
A) Application Load Balancer público com autenticação OIDC no listener
B) AWS Client VPN com autenticação SAML e regras de autorização por grupo
C) AWS Verified Access com provedores de confiança de identidade e de dispositivo
D) AWS PrivateLink com endpoint de interface por terceirizado

## 75 (marque 1)
Engenheiros remotos usam uma ferramenta legada que fala UDP com dezenas de servidores em uma VPC. A empresa quer acesso cifrado a partir dos notebooks, login pelo provedor SAML corporativo e limite de sub-redes por grupo, sem administrar servidores de VPN. O que implementar?
A) AWS Site-to-Site VPN com um gateway virtual privado na VPC e túneis por engenheiro
B) Client VPN com autenticação federada e regras de autorização por grupo
C) Instâncias EC2 com OpenVPN em Auto Scaling, integradas ao IdP por plugin
D) Endpoint do EC2 Instance Connect para cada sub-rede de servidores da ferramenta

## 76 (marque 1)
Servidores no datacenter, ligados à AWS por Direct Connect com interface virtual privada, precisam gravar no S3 sem usar endereços públicos. Já existe um endpoint de gateway do S3 na VPC, mas o datacenter não consegue usá-lo. Qual é a correção?
A) Ativar DNS privado no endpoint de gateway já existente
B) Criar uma interface virtual pública no mesmo Direct Connect e anunciar os prefixos do S3
C) Criar um endpoint de interface do S3 e usar seus nomes DNS no datacenter
D) Adicionar a lista de prefixos do S3 à rota anunciada pelo datacenter

## 77 (marque 1)
Uma seguradora tem uma conexão dedicada Direct Connect de 100 Gbps e precisa cifrar todo o tráfego entre seu roteador e o ponto de presença da AWS, perto da velocidade nominal do link e sem túneis IPsec. O que usar?
A) Site-to-Site VPN sobre uma interface virtual pública do link
B) Nada, porque o Direct Connect já cifra por padrão os dados em trânsito
C) Certificados do ACM instalados nas interfaces virtuais privadas da conexão
D) MACsec na conexão dedicada, com o par CKN/CAK associado ao link

## 78 (marque 1)
Um treinamento distribuído no SageMaker AI usa vários contêineres em uma VPC, com dados e modelos já cifrados por KMS no S3 e nos volumes. O auditor exige proteger também o que os nós trocam entre si durante o treino. O que habilitar?
A) Uma chave do KMS para o volume de cada instância de treinamento
B) A criptografia de tráfego entre contêineres no job de treinamento
C) O isolamento de rede do contêiner no job de treinamento
D) Um endpoint de interface para a API do SageMaker AI dentro da VPC

## 79 (marque 1)
Uma equipe de dados cria clusters Amazon EMR sob demanda. A norma exige TLS no tráfego interno do Hadoop e do Spark, configurado igual em todos os clusters. Qual é a forma indicada?
A) Security configuration do EMR com TLS e certificados PEM, usada por todos os clusters
B) Ação de bootstrap que instale certificados em cada nó e edite os arquivos do Hadoop e do Spark
C) Criptografia LUKS nos discos locais dos nós
D) Grupos de segurança gerenciados do EMR que liberem apenas a porta 443 entre os nós

## 80 (marque 1)
Um sistema de pagamentos roda em instâncias EC2 na mesma VPC e usa um protocolo binário proprietário que não aceita TLS. É preciso cifrar o tráfego entre as instâncias sem mudar o código nem perder desempenho. O que fazer?
A) Usar tipos de instância Nitro que cifram o tráfego entre si automaticamente
B) Colocar um Network Load Balancer interno com listener TLS entre as instâncias
C) Agrupar as instâncias em um cluster placement group
D) Ativar a criptografia de EBS por padrão na Região e recriar as instâncias da aplicação

## 81 (marque 2)
Uma empresa quer provar que nenhum tráfego em texto claro circula em uma VPC que já está em produção e, depois, impedir a criação de recursos que não cifrem em trânsito. Quais passos fazem parte do uso correto do VPC Encryption Controls? Escolha duas.
A) Recriar a VPC inteira, porque o recurso só vale para VPCs novas
B) Criar exclusões para recursos aceitos, como o internet gateway, ao passar para o modo de imposição
C) Ativar primeiro o modo de monitoramento e analisar o campo `encryption-status` nos VPC Flow Logs
D) Ativar direto o modo de imposição, que corrige sozinho os recursos incompatíveis já existentes
E) Instalar o agente do CloudWatch nas instâncias para inspecionar os pacotes da VPC

## 82 (marque 1)
Várias equipes montam o mesmo sistema de arquivos Amazon EFS. Algumas montam sem TLS. O administrador quer que o próprio EFS rejeite essas montagens, sem depender da configuração de cada cliente. O que fazer?
A) Aplicar uma política ao sistema de arquivos que negue acesso com `aws:SecureTransport` igual a `false`
B) Ativar a criptografia em repouso do sistema de arquivos com chave do KMS
C) Trocar os destinos de montagem para a porta 443 no grupo de segurança
D) Distribuir por Systems Manager um arquivo `fstab` com a opção `tls` do assistente de montagem

## 83 (marque 1)
Um cluster ElastiCache for Redis OSS 7 em produção foi criado sem criptografia em trânsito. A equipe precisa passar a exigir TLS sem indisponibilidade, enquanto as aplicações são migradas aos poucos. Qual sequência adotar?
A) Ativar TLS em modo `required` e reiniciar os clientes em seguida
B) Ativar a criptografia em repouso no cluster e depois associar um certificado do ACM aos nós
C) Colocar um Application Load Balancer com HTTPS na frente do cluster durante a migração
D) Ativar TLS em modo `preferred`, migrar os clientes e depois mudar para `required`

## 84 (marque 2)
Um domínio do Amazon OpenSearch Service guarda registros de clientes. O requisito é cifrar tanto a comunicação dos clientes com o domínio quanto a comunicação entre os nós. Quais opções devem ser ativadas? Escolha duas.
A) Controle de acesso refinado com um usuário mestre interno
B) Exigência de HTTPS para todo o tráfego ao domínio
C) Criptografia em repouso com uma chave do AWS KMS
D) Criptografia de nó a nó
E) Implantação do domínio dentro de uma VPC em três zonas de disponibilidade

## 85 (marque 1)
Parceiros de Open Finance chamam uma REST API regional no API Gateway. A API deve aceitar somente clientes que apresentem um certificado emitido pela CA do consórcio, e ninguém pode contornar essa verificação. O que configurar?
A) mTLS no domínio personalizado, com truststore no S3, e desativação do endpoint padrão `execute-api`
B) Chave de API por parceiro e plano de uso
C) Certificado de cliente gerado pelo API Gateway e associado ao estágio
D) mTLS no domínio personalizado, com truststore no S3, mantendo o endpoint padrão para diagnóstico

## 86 (marque 1)
Um formulário web recebe número de cartão. O tráfego já usa HTTPS do CloudFront até a origem, mas vários microsserviços intermediários leem o corpo da requisição. Só o serviço de pagamento deve conseguir ler o cartão. Qual recurso resolve com pouca mudança?
A) Regra do AWS WAF que bloqueie números de cartão no corpo das requisições
B) Criptografia em nível de campo do CloudFront com chave pública
C) Política de cabeçalhos de resposta do CloudFront com HSTS para todo o domínio da loja
D) SSE-KMS nos bancos usados pelos microsserviços

## 87 (marque 1)
Depois de criar um endpoint de interface para o Secrets Manager, a equipe percebe nos logs que as aplicações ainda usam o endereço público do serviço pelo NAT gateway. O código usa o SDK padrão e não pode mudar. Qual é a causa provável?
A) Falta uma rota para o endpoint na tabela de rotas das sub-redes privadas
B) O segredo foi cifrado com a chave gerenciada `aws/secretsmanager`
C) O DNS privado do endpoint está desativado
D) A política do endpoint não libera a ação `secretsmanager:GetSecretValue`

## 88 (marque 1)
Uma aplicação de tesouraria precisa gerar e usar chaves por PKCS#11 em um módulo de hardware exclusivo da empresa, no qual nem a AWS tenha acesso às chaves. Qual serviço usar?
A) AWS KMS com material de chave importado do ambiente da empresa
B) AWS Secrets Manager com as chaves guardadas como segredos cifrados
C) AWS CloudHSM, com usuários criptográficos administrados pela empresa
D) AWS KMS com chave gerenciada pelo cliente e política restritiva

## 89 (marque 1)
Uma norma exige que as chaves que cifram buckets S3 e volumes EBS fiquem em HSMs de locatário único controlados pela empresa, dentro da AWS. As equipes querem continuar usando SSE-KMS e a criptografia nativa do EBS. O que atende?
A) Um external key store no KMS com proxy no datacenter da empresa
B) Chaves multi-Região do KMS com política restrita à empresa
C) Chaves criadas no CloudHSM e usadas pelas equipes com criptografia do lado do cliente antes do upload
D) Um CloudHSM key store no KMS, ligado a um cluster com HSMs ativos em duas zonas

## 90 (marque 1)
Um laboratório envia resultados genéticos ao S3 e exige que nenhum serviço da AWS receba os dados em texto claro. A equipe quer uma biblioteca pronta, que use chaves do KMS e grave o contexto de criptografia junto do arquivo. O que usar?
A) DSSE-KMS com a mesma chave gerenciada pelo cliente
B) SSE-KMS com chave gerenciada pelo cliente e política de menor privilégio no bucket
C) AWS Encryption SDK na aplicação, antes do envio
D) TLS 1.3 com política de bucket que recuse HTTP e versões antigas do protocolo

## 91 (marque 1)
Um bucket recebe milhões de objetos pequenos por hora com SSE-KMS e uma chave gerenciada pelo cliente. A conta do KMS disparou. A empresa quer reduzir o custo mantendo a mesma chave. O que fazer e qual efeito considerar?
A) Ativar S3 Bucket Key, ajustando políticas que usem o ARN do objeto como contexto de criptografia
B) Trocar para DSSE-KMS, ajustando o cliente S3
C) Trocar para SSE-S3, ajustando as políticas de chave que hoje autorizam os leitores do bucket
D) Ativar a rotação automática da chave, ajustando os aliases usados pelas aplicações

## 92 (marque 1)
Uma agência precisa guardar no S3 arquivos com duas camadas independentes de criptografia do lado do servidor, sem alterar a aplicação que envia os arquivos além da configuração. Qual opção atende?
A) DSSE-KMS como criptografia padrão do bucket
B) SSE-KMS combinado com o S3 Bucket Key
C) SSE-S3 na origem e replicação para um bucket com SSE-KMS
D) SSE-KMS com duas chaves listadas na criptografia padrão do bucket

## 93 (marque 1)
Uma aplicação antiga que envia objetos com SSE-C foi apontada para um bucket recém-criado e passou a receber 403 AccessDenied. As permissões de IAM são amplas, e não há Deny na bucket policy. O que explica o erro?
A) A criptografia padrão SSE-S3 do bucket entra em conflito com a chave enviada pelo cliente
B) Buckets novos bloqueiam SSE-C por padrão até que ele seja liberado na configuração de criptografia
C) O SSE-C foi removido do Amazon S3 para todas as contas
D) O bucket novo exige que a chave do cliente seja antes importada para o AWS KMS

## 94 (marque 1)
Uma empresa quer que todo volume EBS novo seja cifrado, sem que as equipes precisem marcar nada, em uma conta que opera em três Regiões. O que o administrador deve fazer?
A) Criar uma regra do AWS Config que aponte volumes sem criptografia nas três Regiões
B) Criar uma chave multi-Região do KMS com réplicas nas três Regiões
C) Ativar a criptografia de EBS por padrão em cada uma das três Regiões
D) Ativar a criptografia de EBS por padrão na Região principal da conta

## 95 (marque 1)
Uma instância RDS for MySQL de produção foi criada sem criptografia em repouso. A auditoria exige cifrá-la com uma chave gerenciada pelo cliente. Qual procedimento funciona?
A) Copiar um snapshot com criptografia ativada e restaurar uma nova instância a partir da cópia
B) Ativar `require_secure_transport` no grupo de parâmetros
C) Modificar a instância, marcar a criptografia e aplicar as mudanças na próxima janela de manutenção
D) Criar uma réplica de leitura cifrada na mesma Região e promovê-la a principal

## 96 (marque 1)
Uma aplicação tenta cifrar relatórios de 20 MB chamando `kms:Encrypt` com uma chave simétrica e recebe erro de validação de tamanho. As chaves do KMS devem continuar protegendo os relatórios. Qual é o desenho correto?
A) Abrir um pedido no Service Quotas para aumentar o tamanho aceito pelo `Encrypt`
B) Usar uma chave assimétrica RSA de 4096 bits no KMS, que aceita entradas maiores que a chave simétrica
C) Cifrar localmente com uma chave de dados de `GenerateDataKey` e guardá-la cifrada
D) Dividir o relatório em blocos de 4 KB, chamar `Encrypt` para cada um e remontar a sequência na leitura

## 97 (marque 1)
Uma empresa ativou o S3 Object Lock, com retenção padrão de cinco anos em modo de conformidade, em um bucket que já tinha 10 milhões de registros. Um teste mostrou que os registros antigos ainda podem ser apagados. O que fazer?
A) Trocar o modo padrão de conformidade para governança e aguardar um dia
B) Desativar e ativar de novo o Object Lock para que ele reprocesse o bucket
C) Aplicar a retenção às versões existentes com o S3 Batch Operations
D) Mover os registros para um cofre do S3 Glacier com Vault Lock e retenção de cinco anos

## 98 (marque 1)
O jurídico pediu a preservação de contratos específicos no S3 por causa de um processo sem data para terminar. O bucket já tem Object Lock com retenção de um ano. Como impedir a exclusão desses objetos enquanto o processo durar?
A) Mudar esses objetos para a classe S3 Glacier Deep Archive com regra de ciclo de vida
B) Aplicar uma retenção legal (legal hold) às versões desses objetos
C) Aumentar a retenção padrão do bucket para dez anos
D) Ativar a replicação dos objetos para outro bucket

## 99 (marque 1)
Um bucket usa Object Lock em modo de governança. Uma pessoa autorizada, com a permissão `s3:BypassGovernanceRetention`, tenta apagar uma versão ainda retida pela CLI e recebe acesso negado. O que faltou?
A) Desativar antes o Object Lock do bucket nas propriedades do console
B) Suspender o versionamento do bucket e repetir o comando sem o ID da versão
C) Enviar na requisição o cabeçalho de desvio da governança
D) Entrar com o usuário raiz da conta, o único capaz de desviar a governança

## 100 (marque 1)
Uma empresa quer impedir a implantação, em funções Lambda distribuídas em .zip, de qualquer pacote que não tenha sido assinado pelo pipeline aprovado. Os pacotes já são assinados com o AWS Signer. O que falta configurar?
A) Uma verificação do hash SHA-256 do pacote dentro do código da função
B) Uma configuração de assinatura de código na função, com ação `Enforce`
C) Uma configuração de assinatura de código na função, com ação `Warn`
D) Uma política baseada em recurso na função que só aceite invocações do papel do pipeline

## 101 (marque 1)
Uma plataforma de contêineres precisa que toda imagem enviada ao Amazon ECR receba uma assinatura criptográfica. As equipes usam pipelines diferentes e não querem instalar ferramentas de assinatura em cada um. O que usar?
A) Assinatura gerenciada do ECR, com regra no registro e perfil do AWS Signer
B) Varredura aprimorada do ECR com o Amazon Inspector em cada push de imagem
C) Tags imutáveis nos repositórios do ECR, com nomes baseados no hash do commit
D) Notation CLI com o plugin do AWS Signer em cada pipeline

## 102 (marque 1)
Uma equipe moveu logs antigos do CloudTrail para outro bucket e, meses depois, rodou `aws cloudtrail validate-logs`. O comando acusou arquivos ausentes, embora nada tenha sido adulterado. Qual é a explicação?
A) O novo bucket precisa usar a mesma chave do KMS que o bucket de origem
B) Os arquivos de resumo perdem a validade após 90 dias da entrega dos logs
C) A validação exige que a trilha seja de uma única Região
D) O comando só valida os arquivos no local em que o CloudTrail os entregou

## 103 (marque 1)
Uma empresa emite certificados de conclusão em PDF, e escolas sem conta AWS precisam verificar a autenticidade deles até sem internet. A chave de assinatura não pode sair do serviço de chaves. O que usar?
A) Hash SHA-256 publicado junto do PDF no site
B) Chave assimétrica do KMS para assinar, com a chave pública distribuída às escolas
C) Chave HMAC do KMS para gerar um código, com a mesma chave distribuída às escolas
D) Chave simétrica do KMS para cifrar cada PDF, com permissão `kms:Decrypt` pública

## 104 (marque 1)
Um laboratório envia arquivos de sequenciamento ao S3 e precisa que o próprio S3 recuse o upload se o conteúdo chegar diferente do arquivo original, usando SHA-256 e permitindo conferir o valor depois. O que fazer?
A) Comparar o ETag do objeto com o SHA-256 calculado no laboratório
B) Ativar o versionamento e comparar o tamanho das versões após cada envio
C) Gravar o SHA-256 em uma tag do objeto depois do upload
D) Enviar o checksum SHA-256 calculado no cliente junto do upload

## 105 (marque 1)
Um bucket versionado com Object Lock guarda registros por 5 anos em modo de conformidade. A empresa quer que as versões sejam apagadas sozinhas depois do prazo, para não pagar armazenamento eterno. O que é verdadeiro sobre a solução?
A) O Object Lock já apaga cada versão no dia em que a retenção termina
B) Regras de ciclo de vida ficam desativadas em buckets com Object Lock, e só uma função Lambda resolve
C) Uma regra de ciclo de vida resolve, pois só remove versões depois do fim da retenção
D) É preciso trocar o modo para governança antes do prazo final

## 106 (marque 1)
Um sistema de arquivos Amazon EFS guarda documentos que precisam ficar acessíveis por anos, mas quase nunca são lidos após 90 dias. A empresa quer reduzir o custo sem mudar a aplicação nem o ponto de montagem. O que configurar?
A) Modo de throughput provisionado no sistema de arquivos
B) Uma tarefa agendada do DataSync que mova arquivos antigos para o S3 Glacier Deep Archive
C) Políticas de ciclo de vida do EFS com transição para IA e Archive
D) Um plano do AWS Backup com transição para armazenamento frio após 90 dias

## 107 (marque 2)
Uma equipe quer backups automáticos diários de um sistema Amazon FSx for Lustre, com retenção de 60 dias. Quais condições precisam ser atendidas? Escolha duas.
A) O sistema de arquivos deve ser do tipo persistente
B) O sistema não pode estar ligado a um repositório de dados no S3
C) A retenção automática deve ser de no máximo 35 dias
D) O sistema de arquivos deve ser do tipo scratch
E) O sistema deve estar montado como somente leitura na hora do backup

## 108 (marque 1)
Uma empresa quer criar snapshots diários dos volumes EBS com a tag `backup=sim`, copiá-los para uma conta isolada e apagá-los após 30 dias. Não quer usar scripts nem um serviço que cubra outros recursos além do EBS. Qual é a opção mais direta?
A) Amazon Data Lifecycle Manager, com política de snapshots e outra de cópia entre contas
B) Regra do EventBridge que chame `CreateSnapshot` e uma função Lambda de limpeza
C) Recycle Bin com regra de retenção de 30 dias para snapshots com essa tag
D) EBS Snapshots Archive com período de 30 dias

## 109 (marque 1)
Um cofre do AWS Backup foi bloqueado em modo de conformidade com `ChangeableForDays` igual a 7. No terceiro dia, a equipe nota que a retenção mínima foi definida como 700 dias, e não 70. O que pode ser feito?
A) Pedir ao AWS Support que ajuste o valor depois que a carência acabar
B) Nada, pois o modo de conformidade é imutável desde o momento da criação
C) Entrar como usuário raiz da conta a qualquer momento e apagar o bloqueio
D) Corrigir ou remover o bloqueio agora, pois o período de carência ainda está aberto

## 110 (marque 1)
Alguns snapshots do EBS são prova regulatória e devem ficar impossíveis de apagar por 2 anos, para qualquer usuário. Os demais snapshots da conta seguem a rotina normal. Qual recurso aplicar?
A) Block Public Access para snapshots na Região
B) EBS Snapshot Lock em modo de governança nesses snapshots
C) EBS Snapshot Lock em modo de conformidade nesses snapshots
D) Política de IAM que negue `ec2:DeleteSnapshot` aos usuários da conta

## 111 (marque 2)
A replicação entre Regiões de um bucket funciona para objetos com SSE-S3, mas ignora os objetos com SSE-KMS. A chave de origem é gerenciada pelo cliente. Quais ajustes são necessários? Escolha duas.
A) Dar à role de replicação `kms:Decrypt` na chave de origem e `kms:Encrypt` na de destino
B) Ativar `SseKmsEncryptedObjects` na regra e indicar uma chave do KMS da Região de destino
C) Tornar pública a política da chave de origem para o serviço S3 do destino
D) Ativar o S3 Transfer Acceleration nos dois buckets
E) Trocar a criptografia do bucket de destino para SSE-C

## 112 (marque 1)
Uma empresa move 80 TB de um NAS para o S3 Standard com o AWS DataSync. Ao final, ela precisa de garantia de que origem e destino estão totalmente iguais, inclusive arquivos que já existiam no destino. Qual opção de verificação escolher?
A) Verificar todos os dados
B) Verificar os metadados pelo S3 Inventory do bucket de destino
C) Verificar somente os dados transferidos
D) Não verificar os dados após a transferência

## 113 (marque 1)
Para resistir a ransomware, uma empresa quer uma segunda cópia contínua de um bucket em outra conta, na qual nem o administrador da conta de origem controle as réplicas e elas não possam ser apagadas por 90 dias. O que combinar?
A) Replicação para outra conta com troca de propriedade e Object Lock no destino
B) Replicação para outra conta sem troca de propriedade e versionamento no destino
C) Replicação para outro bucket da mesma conta, em Região distante, com Object Lock no destino
D) Cópia semanal por `aws s3 sync --delete` para outra conta com criptografia SSE-KMS

## 114 (marque 1)
Um script mal escrito apagou snapshots do EBS usados na recuperação de um sistema. A empresa quer poder recuperar snapshots apagados por engano nos últimos 14 dias, sem mudar os scripts. O que configurar?
A) Regra de retenção no Recycle Bin para snapshots
B) Proteção contra encerramento nas instâncias que usam os volumes
C) Regra do AWS Config que marque como não conforme a falta de snapshots recentes
D) Cópia dos snapshots para a camada de arquivamento do EBS após a criação

## 115 (marque 1)
Um cluster Amazon EKS na versão 1.33 guarda Secrets do Kubernetes no etcd. O auditor pergunta se há criptografia de envelope e exige que a empresa possa revogar o acesso à chave e auditar seu uso. Qual resposta está correta?
A) Já existe por padrão com chave da AWS; para atender ao auditor, associe uma chave gerenciada pelo cliente
B) Não existe; os Secrets são apenas codificados em base64
C) Não existe por padrão; é preciso instalar um provedor de KMS nos nós do plano de controle
D) Já existe por padrão e usa a chave gerenciada `aws/eks`, cuja política o cliente edita

## 116 (marque 1)
Um engenheiro associa uma chave gerenciada pelo cliente a um grupo do CloudWatch Logs e recebe erro dizendo que a chave não existe ou não pode ser usada. O engenheiro é administrador da chave e do Logs. O que corrigir?
A) O grupo de logs, que precisa ser recriado vazio para aceitar uma chave
B) A política da chave, autorizando o principal `logs.REGIAO.amazonaws.com`
C) A política de IAM do engenheiro, incluindo `kms:*` em todas as chaves da conta
D) O tipo da chave, trocando a simétrica por uma assimétrica RSA de 2048 bits

## 117 (marque 1)
A criptografia padrão de um bucket passou de SSE-S3 para SSE-KMS. A auditoria nota que 300 milhões de objetos antigos continuam com SSE-S3 e pede que usem a nova chave, com o menor esforço de desenvolvimento. O que fazer?
A) Aguardar, pois o S3 recifra os objetos antigos em segundo plano após a mudança
B) Uma regra de ciclo de vida que mova os objetos para outra classe com SSE-KMS
C) Um job do S3 Batch Operations que recopie os objetos com SSE-KMS a partir de um inventário
D) Ativar a rotação da chave do KMS para forçar a recifragem dos objetos

## 118 (marque 1)
A política interna exige trocar o material criptográfico das chaves simétricas gerenciadas pelo cliente a cada 90 dias, sem alterar ARNs, aliases nem recifrar dados. O material das chaves foi gerado pelo KMS. O que fazer?
A) Criar uma chave nova a cada 90 dias e apontar o alias para ela
B) Usar chaves gerenciadas pela AWS, cujo período de rotação o cliente define
C) Manter o padrão da rotação automática, que já troca o material a cada 90 dias
D) Ativar a rotação automática com período personalizado de 90 dias

## 119 (marque 1)
Uma chave simétrica do KMS usa material importado do HSM da empresa. A norma manda trocar esse material todo ano, mantendo o mesmo ID de chave e a leitura dos dados antigos. Qual procedimento usar?
A) Ativar a rotação automática anual da chave no KMS
B) Criar uma chave nova e recifrar os dados
C) Apagar o material atual e importar outro diferente no lugar dele
D) Importar o novo material na mesma chave e iniciar a rotação sob demanda

## 120 (marque 1)
Um banco MySQL recebe conexões de muitas funções Lambda com uma credencial do Secrets Manager. A cada rotação ocorre um pico curto de erros de autenticação. A aplicação exige alta disponibilidade. Qual mudança elimina o problema?
A) Rotação manual fora do horário comercial, com a senha guardada em variável de ambiente
B) Estratégia de rotação de usuário único, com intervalo maior entre as rotações
C) Estratégia de rotação de usuários alternados, com um segredo de superusuário
D) Replicação do segredo para outra Região

## 121 (marque 1)
Uma equipe quer que a senha do usuário mestre de um banco Amazon RDS seja gerada, guardada e rotacionada sem escrever nem manter funções Lambda. Qual é a forma mais simples?
A) Ativar no RDS o gerenciamento da senha mestre pelo Secrets Manager
B) Criar um segredo e usar o modelo de função de rotação da AWS para o RDS
C) Ativar a autenticação de banco de dados do IAM no usuário mestre
D) Guardar a senha em um parâmetro SecureString do Parameter Store com política de expiração

## 122 (marque 1)
Uma aplicação ativa em São Paulo tem recuperação de desastre em Virgínia. O segredo do banco global precisa estar disponível nas duas Regiões e continuar igual após cada rotação, mesmo se a Região principal cair. O que fazer?
A) Ler o segredo de São Paulo a partir de Virgínia por um endpoint de interface
B) Criar um segredo separado em cada Região, com rotação própria em cada uma
C) Replicar o segredo para a segunda Região no Secrets Manager
D) Cifrar o segredo com uma chave multi-Região do KMS e réplica em Virgínia

## 123 (marque 2)
Uma role na conta B precisa ler um segredo da conta A. O segredo usa a chave gerenciada `aws/secretsmanager`. A role já tem permissão de IAM para ler o segredo. O que ainda é necessário na conta A? Escolha duas.
A) Editar a política da chave `aws/secretsmanager` para incluir a conta B
B) Anexar ao segredo uma política de recurso que autorize a role da conta B
C) Trocar a chave do segredo por uma gerenciada pelo cliente que autorize a role a decifrar
D) Compartilhar o segredo pelo AWS RAM
E) Replicar o segredo para a conta B

## 124 (marque 1)
Uma empresa guarda no Secrets Manager credenciais de API da Snowflake e da Salesforce e mantém uma função Lambda de rotação para cada fornecedor. Ela quer manter a rotação automática e aposentar essas funções. O que usar?
A) Provedores de credenciais OAuth no Amazon Cognito para cada fornecedor
B) Rotação gerenciada do Secrets Manager para bancos do Amazon RDS e Aurora
C) Segredos externos gerenciados do Secrets Manager
D) Parâmetros avançados do Parameter Store com notificação de expiração

## 125 (marque 1)
Uma função do Secrets Manager que rotaciona a senha de um banco em sub-rede privada foi colocada na mesma VPC, sem saída para a internet. A rotação expira na etapa `createSecret`, antes de tocar no banco. Qual é a correção?
A) Abrir a porta do banco para a função no grupo de segurança do RDS
B) Criar um endpoint de interface do Secrets Manager na VPC
C) Conceder à role da função permissão para redefinir a senha pela API do RDS
D) Aumentar a memória da função para 1.024 MB e o tempo limite para 15 minutos

## 126 (marque 1)
Tarefas do Amazon ECS recebem a senha do banco pelo campo `secrets` da definição de tarefa. Após a rotação no Secrets Manager, tarefas antigas continuam tentando a senha anterior. Qual é a causa e a correção mais simples?
A) O valor é lido só na partida da tarefa; force uma nova implantação do serviço após a rotação
B) A role de execução perdeu o acesso ao segredo; anexe outra vez a política depois de cada rotação
C) O ECS guarda o segredo em cache por 24 horas; reduza esse tempo na definição de tarefa
D) O segredo mudou de ARN; atualize a definição de tarefa

## 127 (marque 2)
Quais diferenças existem entre uma chave simétrica do KMS com material importado e outra com material gerado pelo KMS? Escolha duas.
A) Só o material importado tem uso registrado no CloudTrail
B) Só o material gerado pelo KMS aceita rotação automática periódica
C) Só o material gerado pelo KMS pode ser usado com serviços como S3 e EBS
D) Só o material importado pode ser exportado do KMS em texto claro pelo dono da chave
E) Só o material importado pode ter data de expiração ou ser apagado de imediato

## 128 (marque 1)
Uma chave do KMS com material importado cifra volumes EBS. O material expirou no fim de semana, e novas instâncias não sobem. A empresa guardou uma cópia do material em um HSM próprio. Como recuperar o acesso aos dados?
A) Importar um material novo na mesma chave e recifrar os volumes em seguida
B) Abrir um chamado para o AWS Support restaurar o material expirado
C) Reimportar exatamente o mesmo material na mesma chave do KMS
D) Criar outra chave do KMS com o mesmo material e trocar o alias

## 129 (marque 1)
Um regulador exige que as chaves que protegem dados na AWS fiquem fisicamente fora da nuvem, em um HSM operado pela empresa, com possibilidade de cortar o acesso a qualquer momento. As equipes usam SSE-KMS. Qual solução atende e qual risco ela traz?
A) CloudHSM key store do KMS; a empresa passa a arcar com o custo de pelo menos dois HSMs
B) Chaves multi-Região do KMS; o acesso passa a depender da política de cada réplica
C) External key store do KMS; disponibilidade e latência passam a depender do HSM e do proxy da empresa
D) Material importado no KMS; a empresa passa a ser responsável por guardar cópia do material

## 130 (marque 1)
Aplicações de várias equipes às vezes gravam CPF e chaves de acesso nos logs. A empresa quer que esses valores apareçam mascarados no CloudWatch Logs em toda a conta, inclusive em grupos criados no futuro, e que só a perícia veja o original. O que configurar?
A) Política de proteção de dados em cada grupo de logs e `logs:GetLogEvents` só para a perícia
B) Política de proteção de dados no nível da conta e `logs:Unmask` só para a perícia
C) Criptografia dos grupos de logs com chave do KMS restrita à perícia
D) Filtro de assinatura que envie os logs a uma função Lambda de limpeza

## 131 (marque 1)
Uma equipe ativou hoje a proteção de dados em um grupo do CloudWatch Logs que existe há um ano. Um teste mostra que cartões gravados na semana passada continuam visíveis para todos os leitores. Qual é a explicação?
A) O mascaramento exige que o grupo use uma chave gerenciada pelo cliente
B) O mascaramento só vale para eventos ingeridos depois da criação da política
C) O mascaramento leva até 30 dias para varrer os eventos antigos do grupo
D) O mascaramento só aparece no CloudWatch Logs Insights, e não na visualização do grupo

## 132 (marque 1)
Uma empresa que nunca usou a proteção de dados de mensagens do Amazon SNS quer, em dezembro de 2026, mascarar dados pessoais em notificações antes de entregá-las aos assinantes. Qual abordagem é recomendada?
A) Uma política de filtro em cada assinatura que descarte os atributos sensíveis
B) Uma política de proteção de dados nativa no tópico do SNS, com ação de mascarar
C) Um tópico cifrado com chave do KMS, liberada apenas para os assinantes autorizados
D) Uma função Lambda que aplique o Amazon Bedrock Guardrails às mensagens

## 133 (marque 2)
Uma empresa suspeita que haja dados pessoais em centenas de buckets do S3 e quer descobrir onde estão, incluindo o número de matrícula interno, que segue o formato `MT-` mais oito dígitos. Qual configuração atende? Escolha duas.
A) Proteção contra malware do Amazon GuardDuty para o S3
B) Identificador de dados personalizado no Macie com expressão regular da matrícula
C) S3 Storage Lens com métricas avançadas em toda a organização
D) Descoberta automatizada de dados sensíveis do Amazon Macie nas contas
E) Regra do AWS Config que exija criptografia padrão nos buckets

## 134 (marque 1)
Um aplicativo cifra campos no cliente e grava em uma tabela global do DynamoDB em São Paulo e Irlanda. Os dados cifrados em uma Região precisam ser decifrados na outra sem chamada entre Regiões ao KMS. Qual chave usar?
A) Uma chave de Região única em São Paulo, com política que autorize a Irlanda
B) Uma chave de Região única em cada local, com o mesmo alias nas duas
C) A chave gerenciada pela AWS para o DynamoDB, presente nas duas Regiões
D) Uma chave multi-Região do KMS, com réplica na outra Região

## 135 (marque 2)
Uma empresa vai criar uma PKI interna no AWS Private CA para 30 contas da organização. A CA raiz deve ficar quase sem uso, e as contas devem emitir certificados sem ter CAs próprias. Quais práticas adotar? Escolha duas.
A) Compartilhar a CA subordinada com a organização pelo AWS RAM
B) Usar a CA raiz só para assinar CAs subordinadas, em conta com acesso restrito
C) Emitir os certificados finais direto da CA raiz, com validade de dez anos
D) Exportar a chave privada da CA subordinada para cada uma das contas
E) Copiar a CA subordinada para as contas com o StackSets do CloudFormation

## 136 (marque 1)
Uma malha de microsserviços no Amazon EKS usa mTLS com certificados renovados a cada 48 horas, emitidos pelo AWS Private CA. A equipe não quer manter lista de revogação e busca o menor preço mensal da CA. O que escolher?
A) Certificados públicos do ACM exportados para cada pod a cada dois dias
B) CA de uso geral com lista de revogação publicada em um bucket do S3
C) CA no modo de certificados de curta duração, com validade de até 7 dias
D) CA de uso geral com OCSP ativado e certificados de 13 meses

## 137 (marque 1)
Um servidor web em EC2 encerra o TLS sozinho, sem balanceador, e atende o público na internet. A empresa quer usar um certificado do ACM nesse servidor e deixar a renovação a cargo do ACM. Qual opção funciona?
A) Certificado de terceiros importado no ACM e lido pelo servidor
B) Certificado público comum do ACM, associado à instância pelo perfil do IAM
C) Certificado público exportável do ACM, reinstalado no servidor a cada renovação
D) Certificado do AWS Private CA, exportado para o servidor web

## 138 (marque 1)
Um certificado importado no ACM venceu e derrubou um site atrás de um ALB. A empresa espera que o ACM renove os certificados sozinho daqui em diante. Qual medida corrige a causa?
A) Importar de novo o certificado do fornecedor com a opção de renovação gerenciada
B) Associar o certificado importado também a uma distribuição do CloudFront
C) Substituir por um certificado emitido pelo ACM com validação por DNS
D) Solicitar um certificado do ACM com validação por e-mail

## 139 (marque 1)
Uma empresa quer eliminar uma chave do KMS que parece sem uso, mas teme que backups antigos ainda dependam dela. Qual é a conduta mais segura?
A) Agendar a exclusão com espera de 7 dias e restaurar a chave se alguém reclamar depois disso
B) Remover o alias da chave e apagar sua política para verificar quem reclama
C) Desativar a chave por um período, monitorar tentativas de uso e só depois agendar a exclusão
D) Ativar a rotação automática e agendar a exclusão somente do material antigo da chave

## 140 (marque 1)
Uma frota de funções Lambda lê o mesmo segredo a cada invocação, milhares de vezes por segundo. O custo do Secrets Manager subiu e surgiram erros de limitação. O segredo é rotacionado por mês. Qual mudança reduz custo e chamadas sem expor o segredo?
A) Gravar o segredo em um objeto do S3 com SSE-KMS lido a cada invocação
B) Guardar o segredo em cache na memória com a extensão ou a biblioteca de cache da AWS
C) Pedir aumento da cota de `GetSecretValue`
D) Copiar o segredo para uma variável de ambiente cifrada em cada função da frota

## 141 (marque 1)
Uma empresa usa o AWS Organizations só para faturamento consolidado. Ao tentar criar a primeira SCP, o administrador não encontra a opção. O que ele precisa fazer?
A) Mover as contas da raiz para uma OU, pois SCPs não são oferecidas para contas na raiz
B) Migrar as contas para uma organização nova, criada já com o AWS Control Tower
C) Habilitar todos os recursos na organização e depois o tipo de política SCP na raiz
D) Conceder `organizations:CreatePolicy` ao administrador na conta de gerenciamento

## 142 (marque 2)
Uma organização anexou à raiz uma SCP que nega desativar o CloudTrail. Um administrador da conta de gerenciamento, onde também rodam cargas de produção, ainda conseguiu desativá-lo. Quais medidas corrigem a situação? Escolha duas.
A) Mover as cargas de produção para contas-membro em OUs próprias
B) Reduzir ao mínimo os usuários e as permissões da conta de gerenciamento
C) Registrar a conta de gerenciamento como administradora delegada do CloudTrail
D) Anexar a mesma SCP diretamente à conta de gerenciamento
E) Trocar a SCP por uma RCP com a mesma negação

## 143 (marque 1)
Uma empresa quer impedir o uso de Regiões fora de `sa-east-1` e `us-east-1` em todas as contas-membro. Após aplicar uma SCP com Deny em `*` condicionada a `aws:RequestedRegion`, um serviço global atendido por outra Região parou. Como corrigir mantendo o controle?
A) Usar `NotAction` na SCP para isentar os serviços globais que a empresa usa
B) Trocar o Deny por um Allow com `aws:RequestedRegion` nas duas Regiões e manter a `FullAWSAccess`
C) Aplicar a SCP só às contas que não usam serviços globais
D) Acrescentar à lista todas as Regiões em que a AWS opera serviços globais

## 144 (marque 1)
Para permitir somente S3 e DynamoDB em uma conta, um engenheiro anexou à conta uma SCP com Allow desses serviços e removeu a `FullAWSAccess` da OU acima. Agora nada funciona, nem o S3. Por quê?
A) A SCP da conta concede acesso, mas a remoção da `FullAWSAccess` apagou as políticas do IAM
B) SCPs com Allow não são aceitas em contas, apenas na raiz e em OUs
C) Cada nível, da raiz à conta, precisa ter um Allow para a ação
D) O S3 e o DynamoDB exigem também uma RCP com Allow anexada à conta

## 145 (marque 1)
Várias contas têm buckets S3 e filas SQS com políticas que, por engano, liberam principais externos. A empresa quer barrar de forma central o acesso de identidades de fora da organização, sem bloquear serviços da AWS. O que usar?
A) Uma regra do IAM Access Analyzer por conta com arquivamento automático
B) RCP que negue principais com outro `aws:PrincipalOrgID`, exceto serviços da AWS
C) Uma SCP que negue o acesso quando `aws:PrincipalOrgID` não for o da organização, anexada à raiz
D) Uma política declarativa do EC2 que bloqueie o acesso público em toda a organização

## 146 (marque 1)
Uma empresa quer garantir que nenhum snapshot do EBS seja compartilhado publicamente em nenhuma conta, mesmo que a AWS lance novas APIs no futuro, e exibir uma mensagem própria a quem tentar. Qual tipo de política usar?
A) Política declarativa do EC2 com o atributo de bloqueio de snapshots públicos
B) Regra gerenciada do AWS Config com remediação automática
C) SCP que negue `ec2:ModifySnapshotAttribute` em todas as contas da organização
D) RCP que negue acesso de principais externos a snapshots do EBS

## 147 (marque 1)
Uma empresa vai aplicar uma política declarativa do EC2 em 200 contas e receia derrubar cargas que dependem da configuração atual. Qual deve ser o primeiro passo?
A) Anexar a política à raiz e observar os erros no CloudTrail por uma semana
B) Gerar o relatório de status das contas para os atributos da política
C) Criar uma SCP equivalente em modo de auditoria para comparar os efeitos
D) Rodar o simulador de políticas do IAM com as roles de cada conta

## 148 (marque 1)
O departamento jurídico proíbe que serviços de IA da AWS guardem ou usem conteúdo da empresa para melhorar os serviços, em todas as contas atuais e futuras. Nenhuma OU pode abrir exceção. O que configurar?
A) Endpoints de VPC com política restritiva para cada serviço de IA
B) SCP na raiz que negue as ações de todos os serviços de IA da AWS
C) Política de recusa de IA na raiz, com `default` em `optOut` e sem exceção para filhas
D) Política de recusa de serviços de IA com `default` em `optOut`, anexada a cada conta existente

## 149 (marque 1)
A segurança quer que todas as contas de produção tenham o mesmo plano de backup diário, sem que administradores dessas contas possam alterá-lo. Qual é a forma com menor esforço?
A) Uma SCP que negue iniciar cargas sem um plano do AWS Backup associado
B) Um cofre central com bloqueio em modo de conformidade na conta de segurança
C) Uma política de backup do Organizations na OU de produção
D) Um StackSet que crie um plano do AWS Backup em cada conta da OU

## 150 (marque 1)
Uma empresa quer que o Block Public Access do S3 fique ativo em todas as contas, atuais e novas, sem escrever automação e sem que as contas possam desligá-lo. Qual recurso do AWS Organizations é o mais direto?
A) Uma política do S3 anexada à raiz
B) Uma tag policy que marque buckets privados
C) Uma política declarativa do EC2 com bloqueio de imagens públicas
D) Uma SCP que negue `s3:PutBucketPolicy` em todas as contas da organização

## 151 (marque 1)
Uma organização com 80 contas quer adotar o AWS Control Tower sem recriar nada. Depois de configurar a landing zone, como colocar sob governança uma OU inteira que já existe?
A) Criar uma OU nova pelo Account Factory e recriar nela, uma a uma, as contas da OU antiga
B) Anexar à OU as SCPs que o Control Tower criou em outra OU
C) Registrar a OU no Control Tower, após tratar contas que já usam o AWS Config
D) Mover as contas para a OU Security, que é governada por padrão

## 152 (marque 1)
O painel do AWS Control Tower mostra desvio (drift) em uma OU: alguém editou no Organizations uma SCP gerenciada por ele. Qual é a ação correta?
A) Reparar pelo próprio Control Tower, registrando a OU novamente
B) Desativar a detecção de desvio nas configurações da landing zone
C) Editar a SCP à mão no Organizations até o texto parecer igual ao original
D) Remover a OU do Organizations e criá-la de novo com outro nome

## 153 (marque 1)
Uma empresa ativou no AWS Control Tower um controle proativo que exige criptografia em volumes. Um desenvolvedor criou pelo console do EC2 um volume sem criptografia, e nada o impediu. Por quê?
A) Controles proativos avaliam o recurso só 24 horas depois da criação
B) Controles proativos precisam de um agente do Systems Manager na instância
C) Controles proativos só avaliam recursos provisionados pelo CloudFormation
D) Controles proativos só valem para a conta de auditoria e a de logs

## 154 (marque 1)
Uma empresa usa Terraform e AWS Control Tower. Ela quer pedir contas novas por pull request, com inscrição na landing zone e personalizações de segurança em Terraform aplicadas automaticamente. O que adotar?
A) Account Factory for Terraform (AFT)
B) Módulo Terraform que chame `CreateAccount` do Organizations
C) Service Catalog AppRegistry com metadados de cada conta nova
D) Customizations for AWS Control Tower (CfCT)

## 155 (marque 1)
Uma empresa já tem organização, trilhas e contas próprias bem estabelecidas. Ela quer só ativar os controles gerenciados do AWS Control Tower em suas OUs, sem adotar a estrutura completa de contas e logs dele. O que é possível?
A) Usar a landing zone 4.0 na experiência dedicada a controles, sem as integrações opcionais
B) Criar outra organização só para o Control Tower e convidar as contas dela
C) Usar apenas o Control Catalog, que aplica controles sem haver landing zone
D) Nada, pois o Control Tower sempre exige criar contas de auditoria e de logs

## 156 (marque 1)
O GuardDuty é administrado hoje pela conta de gerenciamento da organização. A auditoria pede que a equipe de segurança o administre sem acesso a essa conta e que contas novas já entrem com o serviço ligado. O que fazer?
A) Enviar os findings de cada conta para um bucket central da equipe de segurança
B) Registrar a conta de segurança como administradora delegada e ativar a habilitação automática
C) Criar na conta de gerenciamento uma role que a equipe de segurança assuma para usar o GuardDuty
D) Convidar cada conta a partir da conta de segurança pelo método de convite do GuardDuty

## 157 (marque 1)
A equipe central quer aplicar um conjunto de padrões e controles do Security Hub CSPM às OUs de produção e outro às de teste, em várias Regiões, com contas novas herdando a configuração da OU. O que usar?
A) Um pacote de conformidade do AWS Config para cada OU
B) Configuração local com ativação automática dos padrões definidos por padrão
C) Regras de automação do Security Hub CSPM separadas por ID de conta
D) Configuração central do Security Hub CSPM, com uma política por grupo de OUs

## 158 (marque 1)
A equipe de segurança precisa criar e anexar SCPs às OUs de carga, mas não pode ter acesso à conta de gerenciamento do Organizations. Qual é a solução com menor privilégio?
A) Uma RCP anexada à raiz que permita à conta de segurança alterar SCPs
B) Uma role com `OrganizationsFullAccess` na conta de gerenciamento, assumida pela equipe
C) O registro da conta de segurança como administradora delegada do AWS Config
D) Política de delegação do Organizations em favor da conta de segurança, para SCPs

## 159 (marque 1)
Uma auditoria achou senhas e chaves de acesso do usuário raiz em 120 contas-membro. A empresa quer eliminá-las, impedir a recuperação por e-mail e ainda poder executar tarefas raras de raiz. O que fazer?
A) Ativar MFA no usuário raiz das 120 contas e guardar os dispositivos em um cofre
B) Centralizar o acesso raiz no IAM e excluir as credenciais dos membros
C) Anexar uma SCP que negue todas as ações ao usuário raiz das contas-membro
D) Trocar o e-mail raiz de todas as contas para uma caixa única

## 160 (marque 1)
Uma bucket policy com Deny para todos deixou um bucket inacessível, inclusive para administradores da conta-membro, que não tem credenciais raiz. O acesso raiz centralizado está ativo. Como recuperar o bucket?
A) Anexar uma SCP com Allow para `s3:DeleteBucketPolicy` à conta-membro
B) Apagar a política com a role `OrganizationAccountAccessRole` da conta-membro
C) Abrir uma sessão com `sts:AssumeRoot` usando a política de tarefa `S3UnlockBucketPolicy`
D) Reativar a senha raiz pela recuperação por e-mail da conta-membro

## 161 (marque 2)
Quais práticas são adequadas para o usuário raiz da conta de gerenciamento da organização? Escolha duas.
A) Alertar a cada uso, com regra do EventBridge para o login raiz registrado no CloudTrail
B) Criar uma chave de acesso raiz e guardá-la no Secrets Manager para emergências
C) Bloquear o usuário raiz dessa conta com uma SCP anexada à raiz da organização
D) Registrar mais de um dispositivo de MFA resistente a phishing, guardados em locais distintos
E) Excluir a senha raiz dessa conta pelo acesso raiz centralizado do IAM

## 162 (marque 1)
Uma empresa ainda não pode remover as credenciais raiz de algumas contas-membro. Enquanto isso, quer impedir qualquer ação feita com o usuário raiz dessas contas. Qual controle aplicar?
A) SCP com Deny quando `aws:PrincipalArn` corresponder a `arn:aws:iam::*:root`
B) RCP com Deny para todas as ações quando o principal for a raiz
C) Política do IAM com Deny anexada ao usuário raiz de cada conta
D) Limite de permissões (permissions boundary) aplicado ao usuário raiz

## 163 (marque 1)
Um administrador de uma conta-membro removeu a conta da organização para escapar dos controles. Como impedir que isso aconteça em outras contas?
A) Política declarativa que fixe a conta à OU atual da organização
B) Remoção da permissão `organizations:RemoveAccountFromOrganization` na conta de gerenciamento
C) Regra do AWS Config que marque como não conforme a conta fora da organização
D) SCP que negue `organizations:LeaveOrganization` nas contas-membro

## 164 (marque 1)
Uma equipe de plataforma altera SCPs com frequência, e duas mudanças recentes pararam a produção. Como reduzir o risco mantendo a estrutura de OUs?
A) Homologar cada SCP em uma OU de testes e promovê-la por etapas
B) Trocar as SCPs por políticas do IAM em cada conta, que podem ser simuladas
C) Testar as SCPs anexando-as à conta de gerenciamento
D) Anexar cada SCP nova à raiz por poucos minutos e removê-la se houver reclamações

## 165 (marque 1)
Uma empresa quer implantar em todas as contas de uma OU, em três Regiões, uma role de auditoria e um alarme, e que contas adicionadas depois recebam tudo sem ação manual. O que usar?
A) StackSets com permissões autogerenciadas e a lista de IDs das contas da OU
B) Um pipeline que rode `aws cloudformation deploy` com credenciais de cada conta
C) StackSets com permissões gerenciadas pelo serviço e implantação automática na OU
D) Uma pilha aninhada na conta central, com um modelo filho por conta e Região

## 166 (marque 1)
Um StackSet gerenciado pelo serviço, com alvo na raiz da organização, implantou a linha de base em todas as contas, menos na de gerenciamento. O que explica isso e como resolver?
A) Esse modelo não implanta na conta de gerenciamento; crie nela uma pilha comum
B) Uma SCP da raiz bloqueou a implantação; crie uma exceção para o CloudFormation
C) A conta de gerenciamento só recebe a pilha no ciclo seguinte de implantação automática; aguarde
D) Falta a role `AWSCloudFormationStackSetExecutionRole`; crie-a e repita a operação

## 167 (marque 1)
Um time quer reprovar no pipeline, antes de qualquer implantação, modelos do CloudFormation que criem buckets sem criptografia com KMS. As regras devem ser escritas como código, em uma linguagem declarativa. Qual ferramenta usar?
A) AWS CloudFormation Guard
B) cfn-lint
C) Conjunto de alterações (change set)
D) Detecção de desvio do CloudFormation

## 168 (marque 1)
As regras do CloudFormation Guard rodam no pipeline, mas alguns times criam pilhas direto na conta e escapam delas. Outros usam o provedor AWSCC do Terraform, baseado na Cloud Control API. Como impor as mesmas regras nos dois casos?
A) Um Guard Hook ativado nas contas, com modo de falha `WARN`
B) Um Guard Hook ativado nas contas, com modo de falha `FAIL`
C) Uma cópia das regras no repositório de cada time, executada antes do commit
D) Uma política de pilha com Deny para `Update:*` em todas as pilhas

## 169 (marque 1)
Um modelo do CloudFormation recebe a senha de um banco por um parâmetro com `NoEcho`. A segurança quer que a senha não passe pelo modelo, pelo pipeline nem pelo histórico de quem implanta. Qual é a melhor mudança?
A) Usar no modelo uma referência dinâmica ao Secrets Manager
B) Passar a senha por uma variável de ambiente mascarada do pipeline
C) Guardar a senha em `Mappings`, com o modelo em um bucket cifrado
D) Manter o `NoEcho` e cifrar o arquivo de parâmetros no repositório

## 170 (marque 1)
Uma atualização de linha de base por StackSet alterou 150 contas de uma vez e quebrou o acesso de todas. A equipe quer que as próximas atualizações avancem aos poucos e parem sozinhas nos primeiros erros. O que ajustar?
A) As opções da operação: poucas contas simultâneas e tolerância a falhas baixa
B) A ordem das Regiões: colocar a principal por último na lista
C) O modelo de permissões: trocar o gerenciado pelo serviço pelo autogerenciado
D) A implantação automática: desativá-la antes de cada atualização e reativá-la depois

## 171 (marque 1)
Um pipeline precisa apontar propriedades inexistentes, valores inválidos e erros de sintaxe em modelos do CloudFormation logo no commit, sem escrever regras próprias e sem chamar a AWS. Qual ferramenta atende?
A) CloudFormation Guard
B) Hooks do CloudFormation
C) AWS Config em modo proativo
D) cfn-lint

## 172 (marque 1)
Um grupo de segurança criado pelo CloudFormation foi alterado à mão no console. A equipe quer saber periodicamente quais recursos das pilhas divergem do modelo, sem mudar nada automaticamente. O que usar?
A) Um conjunto de alterações criado com o mesmo modelo já implantado
B) A detecção de desvio (drift) do CloudFormation
C) A proteção contra encerramento ativada em todas as pilhas
D) Uma política de pilha que negue atualizações no grupo

## 173 (marque 1)
Desenvolvedores implantam pilhas do CloudFormation e, para isso, receberam permissões amplas de EC2, IAM e RDS. A segurança quer que eles só criem esses recursos pelas pilhas aprovadas. Qual mudança atende?
A) Colocar os modelos aprovados em um bucket S3 somente leitura
B) Usar uma role de serviço do CloudFormation e dar aos desenvolvedores só o uso das pilhas e o `iam:PassRole` dessa role
C) Ativar a proteção contra encerramento nas pilhas aprovadas
D) Exigir MFA dos desenvolvedores em todas as ações de EC2, IAM e RDS feitas com as permissões atuais da equipe

## 174 (marque 2)
Uma empresa adotou o Terraform para várias contas AWS. O arquivo de estado está no notebook de cada engenheiro e contém senhas em texto claro. Quais medidas tornam o uso mais seguro? Escolha duas.
A) Apagar o arquivo de estado depois de cada execução do Terraform
B) Marcar as variáveis de senha como `sensitive` e manter o estado local
C) Ler senhas do Secrets Manager na aplicação, e não passá-las como valores do Terraform
D) Guardar o estado em um backend remoto no S3, cifrado, versionado e com bloqueio
E) Guardar o arquivo de estado no repositório Git privado do time

## 175 (marque 1)
Uma atualização de pilha do CloudFormation substituiu por engano um banco de dados de produção. A equipe quer que futuras atualizações da mesma pilha não possam substituir nem apagar esse banco, mas sigam livres nos demais recursos. O que configurar?
A) Proteção contra encerramento na pilha
B) `DeletionPolicy: Retain` somente no banco, sem outra alteração na pilha
C) Uma pilha separada para cada recurso de produção
D) Uma política de pilha que negue `Update:Replace` e `Update:Delete` no banco

## 176 (marque 2)
Uma empresa quer que a tag `ambiente` só aceite `prod`, `hml` ou `dev` e que nenhuma instância EC2 seja criada sem ela. Quais mecanismos combinar? Escolha duas.
A) Grupo de recursos baseado na tag `ambiente`
B) SCP que negue `ec2:RunInstances` quando `aws:RequestTag/ambiente` for nula
C) Tag policy sem imposição, com relatório de conformidade mensal
D) Tag policy com os valores permitidos e imposição para instâncias EC2
E) Ativação de `ambiente` como tag de alocação de custos no faturamento

## 177 (marque 1)
A equipe de operações precisa aplicar patches e ver o inventário de todos os servidores marcados com `ambiente=prod` e `sistema=folha`, em um conjunto que se atualize sozinho quando servidores surgirem. O que criar?
A) Um grupo do AWS Resource Groups baseado em consulta de tags
B) Um grupo de posicionamento do EC2 com o nome do sistema
C) Uma lista de IDs de instâncias em um parâmetro do Parameter Store
D) Uma OU no Organizations só para os servidores da folha

## 178 (marque 1)
Uma organização quer a mesma web ACL do AWS WAF em todos os Application Load Balancers de 60 contas, inclusive nos que forem criados amanhã, com correção automática se alguém a remover. O que usar?
A) Uma política de WAF do AWS Firewall Manager com remediação automática
B) Uma web ACL na conta central, compartilhada pelo AWS RAM
C) Um StackSet que crie a web ACL e a associe aos balanceadores de cada conta
D) Uma regra do AWS Config que liste balanceadores sem web ACL em cada conta

## 179 (marque 2)
Uma empresa quer começar a usar o AWS Firewall Manager para políticas de grupos de segurança em toda a organização. Quais pré-requisitos precisam ser atendidos? Escolha duas.
A) Assinatura do Shield Advanced em todas as contas da organização
B) Implantação de um AWS Network Firewall em cada VPC
C) Instalação do agente do Systems Manager em todas as instâncias
D) AWS Organizations com todos os recursos e uma conta administradora do Firewall Manager definida
E) AWS Config ativo nas contas e Regiões a proteger, gravando os tipos de recurso usados

## 180 (marque 1)
A segurança quer verificar em toda a organização se algum grupo de segurança libera SSH ou RDP para qualquer origem e corrigir as regras que violem esse padrão, sem trocar os grupos criados pelos times. Qual política do Firewall Manager usar?
A) Política de grupos de segurança comuns
B) Política de auditoria de conteúdo de grupos de segurança
C) Política de auditoria de uso de grupos de segurança
D) Política do Route 53 Resolver DNS Firewall

## 181 (marque 1)
Analistas precisam criar ambientes padronizados de pesquisa com EC2 e S3, sem ter permissão direta nesses serviços. A TI publica o modelo como produto do AWS Service Catalog. O que falta para o lançamento funcionar com menor privilégio?
A) Uma TagOption obrigatória no portfólio com o nome do analista
B) Uma política do IAM que dê aos analistas acesso total a EC2 e S3
C) Uma restrição de lançamento com uma role para o produto
D) Uma restrição de modelo que limite os tipos de instância

## 182 (marque 1)
Um produto do AWS Service Catalog permite escolher o tipo de instância. A empresa quer que, no portfólio de testes, só tipos `t3` possam ser escolhidos, sem manter outra versão do modelo. O que usar?
A) Uma tag policy com valores permitidos para o tipo de instância
B) Uma restrição de modelo no produto dentro desse portfólio
C) Uma cópia do produto com a lista de tipos reduzida no modelo do CloudFormation
D) Uma restrição de lançamento com role limitada

## 183 (marque 1)
A equipe de rede quer uma única VPC central cujas sub-redes sejam usadas pelas contas de aplicação de uma OU, sem que essas contas possam mudar rotas ou gateways. Contas novas da OU devem ter acesso automático. O que fazer?
A) Compartilhar as sub-redes pelo RAM com cada ID de conta da OU
B) Criar em cada conta uma role de acesso à conta de rede
C) Emparelhar a VPC central com uma VPC em cada conta
D) Compartilhar as sub-redes com a OU pelo AWS RAM

## 184 (marque 1)
A empresa usa o AWS RAM entre suas contas e quer impedir que qualquer conta-membro compartilhe recursos com contas de fora da organização. Qual é o controle preventivo mais adequado?
A) Opção de compartilhamento com o AWS Organizations ativada no console do RAM da conta de gerenciamento
B) Remoção do acesso ao console do RAM para todos os usuários das contas
C) Analisador externo do IAM Access Analyzer com arquivamento automático dos achados
D) SCP que negue criar ou alterar compartilhamentos com `ram:RequestedAllowsExternalPrincipals` igual a `true`

## 185 (marque 1)
Um agregador do AWS Config com a organização como origem mostra dados de 88 das 90 contas. As duas que faltam pertencem à organização e estão ativas, mas nenhum recurso delas aparece. Qual é a causa mais provável?
A) O agregador precisa ser autorizado manualmente em cada conta da organização
B) O gravador do AWS Config não está ativo nessas duas contas
C) O agregador aceita no máximo 88 contas por Região
D) As duas contas estão em uma OU diferente da conta que hospeda o agregador

## 186 (marque 1)
Um pacote de conformidade da organização foi implantado em todas as contas. A conta de sandbox, usada para testes descartáveis, gera centenas de não conformidades sem valor. O administrador dela tenta apagar o pacote e não consegue. Qual é a solução correta?
A) Parar o gravador do AWS Config na sandbox até o fim dos testes
B) Atualizar o pacote na conta administradora, incluindo a sandbox nas contas excluídas
C) Dar ao administrador da sandbox a permissão `config:DeleteConformancePack`
D) Tirar a sandbox da organização

## 187 (marque 1)
Uma regra do AWS Config com correção automática marca buckets sem registro de acesso como não conformes, mas a correção falha com acesso negado. O documento do Systems Manager é o correto. O que verificar primeiro?
A) A frequência do gravador de configuração
B) As permissões do usuário que criou a regra do AWS Config
C) O número de tentativas da remediação automática e o intervalo definido entre elas
D) As permissões e a relação de confiança da role `AutomationAssumeRole`

## 188 (marque 1)
A norma interna exige que todos os grupos do CloudWatch Logs retenham dados por ao menos 365 dias. Um desenvolvedor propõe uma função Lambda agendada para verificar isso. Qual alternativa exige menos esforço e mantém o histórico de conformidade?
A) Uma regra gerenciada do AWS Config, com a retenção mínima como parâmetro
B) Um filtro de métrica em cada grupo de logs
C) Uma SCP que negue `logs:CreateLogGroup` em todas as contas da organização
D) Uma regra personalizada do AWS Config apoiada na função Lambda proposta

## 189 (marque 1)
A equipe quer receber e-mail só quando um recurso passar a não conforme na regra `rds-storage-encrypted` do AWS Config. Hoje o tópico do SNS ligado ao canal de entrega envia centenas de avisos por dia. Qual é a melhor solução?
A) Remoção das outras regras do AWS Config
B) Troca do gravador do AWS Config para gravação diária
C) Filtro na caixa de e-mail de cada pessoa que descarte as demais notificações do tópico atual
D) Regra do EventBridge que filtre a mudança de conformidade dessa regra e envie a um tópico próprio

## 190 (marque 1)
Um pipeline quer saber se uma configuração de recurso violaria as regras do AWS Config já usadas pela empresa antes de criar o recurso. Qual capacidade usar?
A) Remediação automática com documento do Systems Manager
B) Avaliação proativa das regras do AWS Config
C) Avaliação detectiva com gatilho por mudança
D) Consulta avançada no agregador da organização

## 191 (marque 1)
Com 70 contas em várias Regiões, uma empresa quer medir continuamente sua aderência ao AWS Foundational Security Best Practices e ver a pontuação e os achados de todas as Regiões em um só painel. O que configurar?
A) AWS Well-Architected Tool com uma carga de trabalho por conta
B) AWS Artifact com notificações de relatórios de conformidade
C) Security Hub CSPM com o padrão ativado e agregação entre Regiões
D) Amazon Inspector com verificação contínua em todas as contas e Regiões

## 192 (marque 1)
Um controle do Security Hub CSPM reprova buckets públicos. Um grupo de contas hospeda sites públicos aprovados, e seus achados poluem o painel. O controle deve continuar valendo para todos. Como tratar isso com menos esforço?
A) A desativação do padrão inteiro nas contas de sites
B) A desativação do controle em toda a organização
C) A alteração manual do status de cada achado, à medida que ele aparecer no painel
D) Uma regra de automação que suprima achados desse controle nesses recursos

## 193 (marque 1)
O AWS Config passou a custar caro em contas com milhares de recursos efêmeros. A empresa precisa manter o estado diário de todos os recursos, mas só exige histórico de cada mudança em grupos de segurança e roles do IAM. O que ajustar?
A) Gravação diária como padrão, com exceção contínua para grupos de segurança e roles
B) Redução do período de retenção dos itens de configuração para 30 dias
C) Gravação contínua somente de grupos de segurança e roles, sem os demais tipos
D) Desligamento do gravador fora do horário comercial por uma tarefa agendada

## 194 (marque 1)
Um cliente corporativo pede o relatório SOC 2 da AWS para comprovar os controles físicos dos datacenters que hospedam o sistema de uma startup. Onde a startup obtém esse documento?
A) AWS Config
B) AWS Trusted Advisor
C) AWS Artifact
D) AWS Security Hub CSPM

## 195 (marque 1)
Uma rede de clínicas precisa aceitar o Business Associate Addendum (BAA) da HIPAA para todas as contas da organização, incluindo as que forem criadas depois. Qual é a forma correta?
A) Implantar o pacote de conformidade de HIPAA do AWS Config em toda a organização
B) Ativar um padrão de HIPAA na conta de segurança
C) Aceitar o acordo da conta no AWS Artifact em cada uma das contas existentes
D) Aceitar o acordo da organização no AWS Artifact pela conta de gerenciamento

## 196 (marque 1)
Uma empresa que nunca usou o AWS Audit Manager precisa montar, em dezembro de 2026, um processo contínuo de evidências sobre a configuração dos seus recursos para um framework do NIST. Qual caminho é viável e indicado?
A) Capturas de tela dos consoles, feitas por cada time na época da auditoria
B) Uma avaliação nova no AWS Audit Manager, com o framework do NIST já pronto no serviço
C) Pacotes de conformidade do AWS Config, com os itens de configuração como evidência
D) Relatórios de conformidade baixados do AWS Artifact a cada trimestre

## 197 (marque 1)
Antes de lançar um sistema, o time quer comparar sua arquitetura às boas práticas de segurança da AWS, registrar riscos altos e médios, obter um plano de melhoria e medir a evolução daqui a seis meses. O que usar?
A) AWS Config, com um pacote de conformidade para o sistema
B) AWS Trusted Advisor, com as verificações de segurança exportadas a cada semestre
C) AWS Security Hub CSPM, com a pontuação de segurança anotada no lançamento
D) AWS Well-Architected Tool, com um marco (milestone) salvo na revisão inicial

## 198 (marque 1)
Um banco usa o AWS Well-Architected Tool e quer que todas as equipes, em contas diferentes, respondam também a perguntas próprias sobre normas internas, com riscos e plano de melhoria no mesmo formato. O que criar?
A) Um modelo de revisão com as respostas do banco já preenchidas para as lentes da AWS
B) Notas de texto em cada carga de trabalho com as normas
C) Uma lente personalizada, compartilhada com as contas da organização
D) Uma regra personalizada do AWS Config para cada norma interna do banco

## 199 (marque 1)
Após um administrador local parar o gravador do AWS Config, a empresa ficou dois dias sem evidências naquela conta. Como evitar que isso se repita nas contas-membro, sem impedir a automação central?
A) Limite de permissões nas roles criadas pelos administradores locais
B) Agregador do AWS Config na conta de segurança
C) SCP que negue parar ou apagar o gravador, exceto para a role de automação
D) Alarme que avise a equipe quando a chamada `StopConfigurationRecorder` aparecer no CloudTrail

## 200 (marque 1)
Durante uma investigação de conformidade, é preciso listar rapidamente todas as instâncias RDS com `publiclyAccessible` verdadeiro nas contas da organização. Já existe um agregador do AWS Config. Qual é o caminho mais rápido?
A) Um script que assuma uma role por conta e chame `DescribeDBInstances`
B) Uma nova regra gerenciada implantada em cada conta e Região da organização
C) Uma busca por `CreateDBInstance` nos logs do CloudTrail
D) Uma consulta avançada em SQL no agregador