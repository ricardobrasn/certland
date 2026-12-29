## 1 (marque 1)
Uma empresa vai planejar a migração de 900 servidores VMware e não conhece as dependências entre eles. Ela é cliente nova da AWS e quer coletar uso e conexões sem instalar agentes em cada máquina, já alimentando o plano de ondas. O que usar?
A) A ferramenta de descoberta do AWS Transform, implantada no vCenter
B) Os VPC Flow Logs, ativados na VPC que receberá os servidores migrados
C) O AWS Application Discovery Service, com o agente em cada servidor
D) O AWS X-Ray, com o rastreamento ativado nas principais aplicações

## 2 (marque 1)
Uma produtora com AWS Enterprise Support guarda 900 TB em discos portáteis próprios e precisa colocá-los no S3 em duas semanas, uma única vez. O escritório tem um link de 500 Mbps, sem prazo para ampliação. Há uma instalação da AWS para esse fim na mesma cidade. O que fazer?
A) Contratar uma conexão dedicada do Direct Connect de 10 Gbps
B) Instalar o agente do AWS DataSync e usar todo o link durante as duas semanas
C) Ativar o S3 Transfer Acceleration e enviar os arquivos em partes
D) Reservar horário no AWS Data Transfer Terminal e enviar os dados de lá

## 3 (marque 1)
Aplicações locais de uma fábrica gravam arquivos por NFS e continuarão no local por anos. A empresa quer que os dados passem a residir no S3, para análise na nuvem, com acesso rápido local aos arquivos recentes. As aplicações não podem ser alteradas. O que implantar?
A) Volume Gateway no modo de volumes em cache, montado por iSCSI
B) Amazon S3 File Gateway na fábrica, com cache local e compartilhamento NFS
C) AWS DataSync na fábrica, com uma tarefa que copia os arquivos a cada hora
D) Amazon EFS montado na fábrica pela VPN, no lugar do servidor atual

## 4 (marque 1)
Um banco recebe arquivos de 300 parceiros em dois servidores SFTP próprios, que exigem correções mensais. Os parceiros não podem trocar cliente, nome do servidor, usuários nem chaves. Os arquivos devem cair no S3. Qual replatform reduz mais o trabalho operacional?
A) Dois servidores EC2 com OpenSSH e montagem do bucket, em um Auto Scaling group
B) URLs pré-assinadas do S3, geradas por uma API para cada parceiro
C) AWS DataSync, com um agente instalado na rede de cada parceiro
D) AWS Transfer Family com as chaves importadas e o mesmo nome de domínio

## 5 (marque 1)
Durante uma migração com o AWS DMS, com carga completa e replicação contínua, a auditoria exige prova de que cada linha do destino é igual à origem antes do corte. A equipe quer usar a própria tarefa, sem criar um comparador. O que fazer?
A) Ativar a validação de dados na tarefa e tratar as falhas registradas
B) Ativar a avaliação de pré-migração e arquivar o relatório gerado
C) Comparar a contagem de linhas por tabela nas estatísticas da tarefa no console
D) Aumentar o nível de log da tarefa e revisar os erros no CloudWatch

## 6 (marque 2)
Um catálogo usa MongoDB em três servidores EC2 administrados pela própria equipe. Ela quer deixar de cuidar de correções, réplicas e backup, manter os drivers do MongoDB na aplicação e migrar com poucos minutos de parada. Os recursos usados foram validados como compatíveis. O que combinar? Escolha duas.
A) Adotar o Amazon DocumentDB como banco de destino
B) Manter o MongoDB em EC2 e automatizar as correções com o Systems Manager
C) Copiar os dados com `mongodump` e `mongorestore` durante a janela de corte
D) Copiar os dados com o AWS DMS, em carga completa e replicação contínua
E) Adotar o Amazon DynamoDB como banco de destino

## 7 (marque 1)
Uma aplicação Java usa um broker ActiveMQ local por JMS, com filas e tópicos. A empresa quer levá-la à AWS em um mês, sem reescrever a camada de mensagens, e deixar de administrar o broker. Qual destino é o mais adequado para as mensagens?
A) Amazon SQS e Amazon SNS, com filas FIFO no lugar das filas atuais
B) Amazon MSK, com um tópico do Kafka para cada fila existente
C) Amazon MQ com mecanismo ActiveMQ, em implantação ativo/em espera
D) Amazon EventBridge, com um barramento personalizado e uma regra por tópico da aplicação

## 8 (marque 1)
Uma seguradora tem um sistema de apólices em COBOL, com CICS, JCL, Db2 e VSAM. A documentação se perdeu e os especialistas estão se aposentando. O objetivo é sair do mainframe com código Java na AWS, extraindo antes as regras de negócio. O que adotar?
A) AWS Transform for mainframe, para analisar, documentar e refatorar
B) AWS Transform MGN, para replicar as partições do mainframe em instâncias EC2
C) AWS DMS, para converter o Db2 e gerar os serviços em Java
D) Amazon EC2 com um emulador, para manter o COBOL sem alterações

## 9 (marque 1)
Um estúdio tem 200 TB em um storage NetApp ONTAP local, acessado por NFS e SMB, com snapshots, clones e deduplicação que as equipes usam todo dia. A migração deve preservar esses recursos e o corte precisa ser curto. Qual abordagem usar?
A) Amazon FSx for Windows File Server, com replicação dos volumes por DataSync
B) Amazon EFS com ciclo de vida, com cópia inicial pelo DataSync e sincronização diária
C) Amazon S3 com File Gateway, com carga inicial feita pela linha de comando
D) Amazon FSx for NetApp ONTAP, com replicação dos volumes por SnapMirror

## 10 (marque 1)
Uma empresa migra 250 servidores com o AWS Transform MGN. Depois de cada lançamento, a equipe instala à mão o agente do CloudWatch, ingressa a máquina no domínio e roda um teste de conexão. Ela quer automatizar isso nos lançamentos de teste e de corte. O que configurar?
A) Ações pós-lançamento no MGN, com documentos do Systems Manager
B) Hooks de ciclo de vida do Auto Scaling, com uma função Lambda
C) Uma imagem dourada do EC2 Image Builder com as três configurações
D) Scripts de user data no modelo de execução usado por cada servidor de origem

## 11 (marque 1)
Um sistema crítico usa Oracle RAC em Exadata e depende de recursos próprios dessa plataforma. O fornecedor não dá suporte fora de RAC. A empresa quer desocupar o data center e manter baixa latência até aplicações em EC2, sem alterar o banco. Qual destino atende?
A) Amazon EC2 com Oracle em instância única e Data Guard
B) Oracle Database@AWS, com um cluster de VMs no Exadata ligado à VPC
C) Amazon RDS for Oracle Multi-AZ, com a maior classe de instância e IOPS provisionadas
D) Amazon Aurora PostgreSQL, com conversão do esquema pelo DMS

## 12 (marque 1)
Uma equipe extrai o módulo de faturamento de um ERP legado para um microsserviço. O ERP usa nomes, códigos e formatos antigos, e durante dois anos os dois sistemas trocarão chamadas. O time quer evitar que o modelo antigo contamine o novo serviço. Qual padrão aplicar?
A) Um cache compartilhado com as respostas do ERP em seu formato original
B) Uma camada anticorrupção que traduza os modelos entre os dois lados
C) Um banco compartilhado em que os dois sistemas leiam as mesmas tabelas
D) Uma biblioteca comum com as classes do ERP, importada pelo novo microsserviço

## 13 (marque 1)
Um SQL Server local de 3 TB, com recuperação completa, será levado ao Amazon RDS for SQL Server. A equipe quer usar apenas recursos nativos do banco e limitar a parada a cerca de 15 minutos. Há um Direct Connect disponível. Qual método usar?
A) Exportar as tabelas com `bcp` e importar em paralelo no destino durante a noite
B) Restaurar backup completo, diferencial e de log pelo S3 com `NORECOVERY`
C) Anexar no RDS os arquivos MDF e LDF copiados do servidor de origem
D) Restaurar um único backup completo pelo S3 com `RECOVERY` durante a parada

## 14 (marque 2)
Vinte servidores existem só para rodar rotinas do `cron`: scripts em contêineres, de 20 minutos a 3 horas, uma ou duas vezes por dia. No replatform, a empresa quer eliminar servidores, pagar só pela execução e ter novas tentativas em caso de falha no disparo. O que combinar? Escolha duas.
A) Disparar as rotinas com agendas do EventBridge Scheduler
B) Executar cada rotina como tarefa avulsa do Amazon ECS no Fargate
C) Concentrar as rotinas em uma instância EC2 maior
D) Executar cada rotina como uma invocação comum de função Lambda
E) Manter um serviço do Amazon ECS no Fargate com o `cron` ativo no contêiner

## 15 (marque 2)
Uma empresa terminou a avaliação de 180 aplicações e vai montar as ondas de migração. É a primeira experiência da equipe com a AWS, e algumas aplicações trocam dados com resposta em milissegundos. Quais decisões reduzem o risco do programa? Escolha duas.
A) Manter na mesma onda as aplicações com dependência sensível à latência
B) Começar pelas aplicações mais críticas, para concentrar cedo a atenção da diretoria
C) Começar por um piloto de baixa criticidade, já sobre a landing zone pronta
D) Criar a landing zone depois da última onda, com base no uso observado
E) Dividir as ondas por ordem alfabética, para equilibrar o número de servidores

## 16 (marque 1)
Um portal interno de relatórios tem RTO de 24 horas e RPO de 12 horas para a perda da Região. Ele usa EC2, RDS e S3, todo definido em CloudFormation. A diretoria quer a estratégia de recuperação de menor custo que cumpra as metas. Qual escolher?
A) Pilot light, com uma réplica do RDS sempre ativa na outra Região
B) Warm standby, com uma versão reduzida do portal na outra Região
C) Backup e restauração, com cópias para outra Região a cada 12 horas ou menos
D) Ativo-ativo, com o portal atendendo nas duas Regiões ao mesmo tempo

## 17 (marque 1)
Um serviço de carteira digital usa DynamoDB e precisa gravar em mais de uma Região. Se uma Região cair, nenhuma gravação confirmada pode se perder, e uma leitura em outra Região deve sempre trazer o último saldo. O aumento de latência é aceito. O que configurar?
A) Tabela em uma Região, com o Streams e uma função que grave na outra
B) Tabela em uma Região, com recuperação pontual e cópias em outra
C) Tabela global com consistência eventual, usando leituras fortes em cada uma das réplicas
D) Tabela global com consistência forte entre Regiões, em três Regiões

## 18 (marque 1)
Uma nova plataforma de reservas precisa de um banco relacional com SQL e transações, gravável em duas Regiões ao mesmo tempo e com consistência forte entre elas. A equipe não quer administrar instâncias nem executar failover de banco. O que escolher?
A) Amazon Aurora Global Database, com encaminhamento de gravação na Região secundária
B) Amazon Aurora DSQL, em clusters pareados nas duas Regiões com uma testemunha
C) Amazon RDS for PostgreSQL, com réplica de leitura entre Regiões
D) Amazon DynamoDB, com tabela global gravável nas duas Regiões

## 19 (marque 1)
Um aplicativo de jogos usa TCP e UDP em duas Regiões. No último failover por DNS, muitos clientes continuaram usando o endereço antigo por horas, porque os aparelhos ignoram o TTL. Além disso, operadoras exigem IPs fixos em suas listas. O que adotar?
A) AWS Global Accelerator, com um grupo de endpoints em cada Região
B) Um NLB em cada Região, com IPs elásticos informados às operadoras
C) Amazon Route 53 com registros de failover e TTL reduzido para dez segundos
D) Amazon CloudFront com um grupo de origens e failover entre as duas Regiões

## 20 (marque 1)
Uma empresa vai ensaiar em produção a mudança da Região primária de um Aurora Global Database, com os dois lados saudáveis. O ensaio não pode perder dados e deve manter a topologia de replicação para a volta ao ponto de partida. Qual operação executar?
A) Failover gerenciado, que promove a secundária com perda de dados permitida
B) Failover do cluster primário para uma réplica em outra zona
C) Separação da secundária do banco global, seguida da promoção dela como cluster independente
D) Switchover, que sincroniza a secundária antes de trocar os papéis

## 21 (marque 1)
Um Aurora PostgreSQL Global Database tem duas Regiões secundárias. O regulador limita a perda a 60 segundos em um desastre regional. A empresa prefere que as gravações esperem a operar com atraso de replicação maior que esse. Como impor o limite?
A) Reduzir para 60 segundos o intervalo entre os backups automáticos
B) Criar um alarme para `AuroraGlobalDBRPOLag` acima de 60 segundos
C) Definir `rds.global_db_rpo` como 60 no grupo de parâmetros do cluster
D) Aumentar o tamanho das instâncias leitoras nas duas Regiões secundárias existentes

## 22 (marque 1)
Um sistema tem um NLB interno em cada uma de duas Regiões, acessado por uma zona privada do Route 53. A empresa quer failover automático por DNS, mas os verificadores do Route 53 não alcançam endereços privados. O que configurar?
A) Uma política de roteamento por latência, sem associar verificações de saúde
B) Um endereço público no NLB, liberado para os verificadores no grupo de segurança
C) Uma verificação do Route 53 baseada no estado de um alarme do CloudWatch
D) Uma verificação HTTP do Route 53 apontada ao IP privado do NLB principal

## 23 (marque 1)
Uma empresa tem clusters do Amazon EKS em duas Regiões, com os manifestos no Git. No teste de desastre, as aplicações subiram na segunda Região, mas sem os dados dos volumes persistentes em EBS. O RPO é de quatro horas. Qual solução gerenciada corrige a lacuna?
A) Volumes EBS com Multi-Attach, ligados aos nós das duas Regiões
B) GitOps com o mesmo repositório aplicado de forma contínua nos dois clusters existentes
C) Mais réplicas dos pods, distribuídas pelas zonas da Região principal
D) AWS Backup para o EKS, com cópia a cada quatro horas para a outra Região

## 24 (marque 1)
O failover regional de uma aplicação envolve escalar o ECS, trocar o primário do Aurora e mudar o DNS, em três contas. Hoje são 40 passos manuais. A empresa quer um plano gerenciado, em ordem definida e com aprovação humana, que funcione se a Região principal estiver fora. O que usar?
A) Uma máquina de estados do Step Functions na Região principal, com aprovação por e-mail
B) AWS Resilience Hub, com uma avaliação diária de cada aplicação
C) AWS CloudFormation StackSets, com uma operação para as três contas
D) Region switch do Application Recovery Controller, com blocos de execução em etapas

## 25 (marque 1)
Uma aplicação grava registros já cifrados no lado do cliente com uma chave do KMS e os replica para outra Região. No teste de desastre, a segunda Região não conseguiu decifrar os dados sem chamar a principal. A empresa não quer cifrar tudo de novo no desastre. O que adotar?
A) Chave multirregional do KMS, com uma réplica na segunda Região
B) Uma chave comum do KMS em cada Região, ambas com o mesmo alias
C) Cópia do alias e das concessões da chave por uma automação na segunda Região
D) Uma política de chave que libere o acesso às contas da segunda Região

## 26 (marque 1)
Uma empresa protege 60 servidores com o AWS Elastic Disaster Recovery, mas nunca testou a recuperação por medo de afetar a produção. A auditoria pede evidência semestral de que o RTO é cumprido. Qual é a forma correta de obter essa evidência?
A) Conferir no console se o atraso da replicação está zerado e arquivar a tela
B) Desligar os servidores de origem e lançar a recuperação na rede de produção
C) Desconectar os agentes de replicação e iniciar as instâncias da área de preparação
D) Lançar instâncias de simulação em sub-redes isoladas e medir o tempo

## 27 (marque 1)
Um RDS for Oracle Multi-AZ precisa ser recuperável em outra Região, com RPO de cerca de dez minutos e RTO de seis horas. O orçamento não permite manter um segundo banco ligado. A empresa quer escolher o ponto exato no tempo ao restaurar. O que configurar?
A) Replicação dos backups automáticos do RDS para a outra Região
B) Réplica de leitura montada na outra Região, promovida no desastre
C) Implantação Multi-AZ com réplica em espera em uma terceira zona
D) Cópia diária de um snapshot manual para a outra Região por uma função agendada

## 28 (marque 1)
Um aplicativo lê e grava objetos em um bucket S3, com replicação bidirecional para outra Região. Em um failover, hoje é preciso alterar o nome do bucket em dezenas de serviços. A empresa quer um endereço único e a troca, em minutos, da Região ativa. O que usar?
A) Um registro CNAME do Route 53 que aponte para o bucket da Região ativa
B) O S3 Transfer Acceleration ativado nos dois buckets
C) Ponto de acesso multirregional do S3, com controles de failover
D) Um ponto de acesso do S3 em cada Região, ambos com o mesmo nome

## 29 (marque 1)
Uma corretora deve guardar gravações no S3 por cinco anos, de modo que ninguém, nem o usuário raiz da conta, consiga apagá-las ou encurtar o prazo. O bucket já tem versionamento. Qual configuração cumpre a exigência?
A) S3 Object Lock no modo de conformidade, com retenção de cinco anos
B) S3 Object Lock no modo de governança, com retenção de cinco anos
C) Exclusão com MFA no bucket, com o dispositivo guardado pela auditoria
D) Política de bucket que negue `s3:DeleteObject` a todos os usuários e contas

## 30 (marque 1)
Um hospital quer tornar imutáveis por um ano alguns snapshots do EBS já criados, sem copiá-los para um cofre. Ninguém poderá excluí-los depois, mas a equipe quer 48 horas para corrigir um eventual erro de prazo. O que configurar?
A) Lixeira do EBS com regra de retenção de um ano para os snapshots
B) Bloqueio de snapshots em modo de conformidade, com carência de 48 horas
C) Bloqueio de snapshots em modo de governança, com duração de um ano
D) Vault Lock do AWS Backup aplicado ao cofre padrão da conta, com retenção mínima de um ano

## 31 (marque 1)
Uma empresa já aplica políticas de backup em 80 contas. O auditor pede prova contínua de que todos os recursos estão em um plano, com frequência diária, retenção de 35 dias e cifragem, em relatórios automáticos. O que usar com o menor esforço?
A) AWS Trusted Advisor, com exportação manual das verificações de tolerância a falhas
B) AWS Backup Audit Manager, com um framework de controles e relatórios no S3
C) AWS CloudTrail, com uma consulta semanal dos eventos de criação de backup
D) Amazon EventBridge, com alertas para cada trabalho de backup com falha

## 32 (marque 1)
As instâncias de um Auto Scaling group atrás de um ALB às vezes travam: o processo web para de responder, mas o sistema operacional segue ativo. O ALB deixa de enviar tráfego a elas, porém ninguém as substitui, e a capacidade diminui. Como tornar a correção automática?
A) Ativar no Auto Scaling group as verificações de integridade do ELB
B) Ativar a recuperação automática do EC2 em cada instância do grupo
C) Ativar uma política de escalonamento por meta de uso de CPU
D) Ativar a proteção contra redução de capacidade em todas as instâncias do grupo

## 33 (marque 1)
Um serviço no Amazon ECS chama uma API interna de preços. A equipe acredita que, se essa API ficar lenta, o serviço usará preços em cache e manterá o tempo de resposta. Ela quer comprovar isso sem alterar o código da API. Qual experimento é o mais adequado?
A) Simular a perda de uma zona de disponibilidade com um cenário do FIS
B) Encerrar todas as tarefas do serviço com o FIS e medir a recuperação
C) Injetar latência de rede nas tarefas do ECS com o FIS e observar a métrica
D) Executar um teste de carga com o dobro do tráfego habitual de clientes

## 34 (marque 1)
Centenas de funções Lambda acessam um banco RDS for MySQL Multi-AZ. Em picos, o banco esgota as conexões; em cada failover, os clientes demoram a voltar porque guardam o endereço antigo. A equipe quer tratar os dois problemas com pouca mudança. O que adotar?
A) Amazon RDS Proxy entre as funções e o banco, com o endpoint do proxy
B) Uma réplica de leitura do RDS, com as consultas divididas no código das funções
C) Uma classe de instância maior, com o limite de conexões ampliado
D) Um cache do ElastiCache na frente do banco, com TTL de cinco minutos

## 35 (marque 1)
Uma versão com defeito gravou valores errados em uma tabela do DynamoDB às 14h07 e só foi percebida três dias depois. A empresa quer, de agora em diante, poder voltar a qualquer segundo das últimas semanas, sem gerenciar cópias. O que ativar?
A) Uma réplica em outra Região, com a tabela global de consistência eventual
B) Backups sob demanda diários, criados por uma agenda do EventBridge
C) Proteção contra exclusão na tabela, com alertas de chamadas do CloudTrail
D) Recuperação pontual na tabela, com restauração em uma nova tabela

## 36 (marque 2)
Quando o serviço de frete fica lento, o de pedidos esgota suas conexões à espera de resposta. Os clientes repetem as chamadas ao mesmo tempo, e o frete não consegue se recuperar. Quais mudanças evitam essa falha em cascata? Escolha duas.
A) Repetir de imediato cada chamada com falha até obter uma resposta válida
B) Repetir com recuo exponencial, variação aleatória e número máximo de tentativas
C) Adotar tempo limite curto e circuit breaker nas chamadas ao frete
D) Aumentar o tempo limite das chamadas para que o frete consiga responder
E) Unir pedidos e frete na mesma instância para eliminar a chamada de rede

## 37 (marque 1)
Uma aplicação em três zonas, com capacidade para operar com duas, já usa deslocamento zonal manual. Em um incidente noturno, o operador levou 40 minutos para agir. A empresa quer que a própria AWS desvie o tráfego e que essa capacidade seja testada toda semana. O que ativar?
A) Rebalanceamento de zonas do Auto Scaling, com uma quarta zona
B) Zonal autoshift do Application Recovery Controller, com execuções de prática
C) Balanceamento entre zonas no ALB, com verificações de integridade mais frequentes
D) Region switch do Application Recovery Controller, acionado por um alarme

## 38 (marque 2)
Um administrador mal-intencionado de uma conta-membro desativou o plano de backup e apagou recovery points locais. A empresa quer que planos definidos centralmente não possam ser alterados nas contas e que a gestão diária fique fora da conta de gerenciamento. O que combinar? Escolha duas.
A) Um administrador delegado do AWS Backup, em uma conta dedicada
B) Um plano de backup local em cada conta, criado por uma pilha do CloudFormation
C) Um tópico do SNS que avise quando um plano local for excluído
D) Políticas de backup do Organizations, anexadas às OUs das contas
E) Uma role com acesso total ao AWS Backup em cada uma das contas-membro