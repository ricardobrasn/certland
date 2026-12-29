## 1 (marque 1)
Um sistema de reservas usa uma instância RDS for PostgreSQL Multi-AZ. O failover leva cerca de dois minutos, e a instância em espera não atende leituras. A empresa quer failover tipicamente abaixo de 35 segundos e aproveitar as cópias para relatórios, sem trocar de serviço. O que fazer?
A) Criar duas réplicas de leitura em outras zonas e promover uma delas por script na falha
B) Migrar para um cluster de banco de dados Multi-AZ do RDS, com um gravador e dois leitores
C) Aumentar a classe da instância atual e reduzir para cinco segundos o TTL usado pelos clientes
D) Ativar o Performance Insights e o monitoramento avançado para antecipar a troca de zona

## 2 (marque 1)
Uma aplicação precisa de seis instâncias EC2 iguais para suportar o pico. O grupo do Auto Scaling cobre três zonas. O requisito é manter a capacidade de pico durante a perda de uma zona, mesmo que não seja possível lançar instâncias naquele momento, com o menor custo. Qual capacidade desejada manter no pico?
A) Seis instâncias, duas em cada zona
B) Doze instâncias, quatro em cada zona
C) Nove instâncias, três em cada zona
D) Oito instâncias, três em duas zonas e duas na outra

## 3 (marque 1)
Um Network Load Balancer com a configuração padrão atende duas zonas. A zona A tem dois alvos e a zona B tem oito. Os alvos da zona A ficam sobrecarregados, enquanto os da B estão ociosos. Qual mudança distribui a carga por igual entre os dez alvos?
A) Reduzir o atraso de cancelamento de registro no target group
B) Ativar o balanceamento entre zonas no NLB ou no target group
C) Ativar a afinidade por IP de origem no target group do NLB
D) Associar um IP elástico adicional ao NLB na sub-rede da zona A

## 4 (marque 1)
Uma carteira digital guarda saldos no DynamoDB e precisa gravar em mais de uma Região. A auditoria exige RPO zero para gravações confirmadas e que uma leitura forte em qualquer réplica veja o último saldo. A latência extra entre Regiões é aceitável. O que configurar?
A) Uma tabela global com consistência forte multirregional (MRSC), em três Regiões participantes
B) Uma tabela global com consistência eventual multirregional (MREC), em duas Regiões participantes
C) Uma tabela por Região, sincronizada por DynamoDB Streams e uma função Lambda de cópia de itens
D) Uma tabela em uma Região, com recuperação pontual ativada e um cluster DAX em cada Região

## 5 (marque 1)
Um cluster Aurora tem um gravador `db.r7g.4xlarge`, um leitor do mesmo tamanho e um leitor `db.r7g.large` para relatórios. No último failover, o leitor pequeno foi promovido e o sistema ficou lento. Como garantir que o leitor grande seja o preferido?
A) Criar um endpoint personalizado só com o leitor grande e usá-lo para gravações
B) Dar ao leitor grande a prioridade de failover 0 e ao pequeno uma prioridade 15
C) Ativar o Auto Scaling de réplicas, para que o leitor pequeno mude de tamanho sozinho
D) Colocar o leitor grande na mesma zona do gravador, para reduzir o atraso de réplica

## 6 (marque 1)
Uma aplicação Linux em uma única instância EC2 grava anexos em um volume EBS. Para eliminar o ponto único de falha, a equipe terá instâncias em três zonas lendo e gravando os mesmos arquivos por caminho POSIX, sem mudar o código. Qual armazenamento usar?
A) Um sistema de arquivos EFS Regional, com um destino de montagem em cada zona
B) Um bucket do S3 acessado pelo SDK, com uma cópia local em cada instância
C) Um sistema de arquivos EFS One Zone, montado pelas instâncias das três zonas
D) Um volume EBS `io2` com Multi-Attach, anexado às instâncias das três zonas

## 7 (marque 2)
Uma plataforma guarda documentos em um bucket S3 na Região principal. Em caso de problema regional, a equipe quer redirecionar leituras e gravações para outra Região em minutos, sem alterar o endpoint usado pelas aplicações, e manter os objetos em sincronia nos dois sentidos. O que implementar? Escolha duas.
A) Regras de replicação bidirecional entre os buckets das duas Regiões
B) Um ponto de acesso multirregional em modo ativo-passivo, com controles de failover
C) O S3 Transfer Acceleration no bucket principal, com o endpoint acelerado
D) Uma regra de ciclo de vida que transfira os objetos para outra Região
E) Um registro de failover do Route 53 com o nome virtual dos dois buckets

## 8 (marque 1)
Um serviço do Amazon ECS em instâncias EC2 usa apenas a estratégia de posicionamento `binpack` por memória. As seis tarefas acabaram na mesma zona. A equipe quer distribuí-las entre as zonas e, dentro de cada zona, continuar economizando instâncias. O que configurar?
A) `spread` por zona de disponibilidade em primeiro lugar e `binpack` por memória em seguida
B) Uma restrição `distinctInstance` no serviço, mantendo o `binpack` por memória
C) O tipo de serviço `DAEMON` no lugar de `REPLICA`, com as mesmas seis tarefas
D) `binpack` por memória em primeiro lugar e `random` como segunda estratégia do serviço

## 9 (marque 2)
No Amazon EKS, uma API com seis réplicas ficou fora do ar duas vezes: quando uma zona falhou, pois todas as réplicas estavam nela, e quando a drenagem simultânea de vários nós removeu todos os pods. Quais recursos do Kubernetes corrigem os dois problemas? Escolha duas.
A) Um `HorizontalPodAutoscaler` com mínimo de doze réplicas por CPU
B) Uma `readinessProbe` com intervalo menor e limite de falhas maior
C) `topologySpreadConstraints` com a chave `topology.kubernetes.io/zone` no Deployment
D) Um `PodDisruptionBudget` que exija um mínimo de réplicas disponíveis
E) Uma `NetworkPolicy` que aceite tráfego somente do balanceador

## 10 (marque 1)
Um data center acessa a AWS por uma única conexão do Direct Connect ligada a um transit gateway. A empresa quer eliminar esse ponto único de falha com o menor custo e aceita desempenho inferior durante uma falha do circuito. O que recomendar?
A) Um peering entre a VPC principal e uma VPC de contingência na mesma Região
B) Uma VPN Site-to-Site pela internet no mesmo transit gateway, com roteamento BGP
C) Uma segunda conexão do Direct Connect em outro local, com a mesma banda da atual
D) Uma segunda interface virtual privada na conexão existente, com outro número de VLAN

## 11 (marque 1)
Um serviço TCP para dispositivos industriais roda atrás de NLBs em duas Regiões. Os dispositivos guardam o DNS em cache por horas e só aceitam liberar dois endereços IP fixos no firewall. O tráfego precisa mudar de Região em menos de um minuto se uma delas falhar. O que usar?
A) O Route 53 com registros de failover e TTL de dez segundos por Região
B) IPs elásticos nos dois NLBs, com os quatro endereços gravados nos dispositivos
C) O AWS Global Accelerator, com um grupo de endpoints em cada Região
D) O CloudFront com um grupo de origens apontando para os dois balanceadores

## 12 (marque 1)
Um portal entrega páginas estáticas pelo CloudFront a partir de um bucket S3. Quando a origem devolve erros 5xx, o portal deve buscar automaticamente o conteúdo em uma cópia em outra Região, já replicada, com pouca mudança. O que configurar?
A) Uma resposta de erro personalizada para 5xx que aponte para o endereço do segundo bucket
B) O Origin Shield na Região do segundo bucket, com o TTL máximo do cache em um ano
C) Uma segunda distribuição com o bucket réplica e o mesmo domínio alternativo da primeira
D) Um grupo de origens com o segundo bucket como secundário e os códigos 5xx como critério

## 13 (marque 1)
Um banco opera em duas Regiões e quer decidir manualmente quando trocar o tráfego DNS, com chaves de liga e desliga que funcionem mesmo se a Região principal estiver indisponível. Também precisa impedir que alguém desligue as duas Regiões ao mesmo tempo. O que usar?
A) Um documento do Systems Manager Automation que altere os registros após uma aprovação
B) Registros ponderados do Route 53, com os pesos editados no console durante o incidente
C) Controles de roteamento do Application Recovery Controller, com regras de segurança
D) Alarmes compostos do CloudWatch na Região principal, ligados a uma função de troca

## 14 (marque 1)
Um domínio do OpenSearch Service em três zonas perdeu uma zona. O cluster redistribuiu shards e ficou lento por horas. A equipe quer que a perda de uma zona não provoque movimentação de dados, usando um recurso nativo. O que escolher?
A) A implantação Multi-AZ com standby, que reserva uma das três zonas
B) Snapshots manuais a cada hora, restaurados em um domínio reserva
C) A implantação em duas zonas, com o dobro de nós de dados em cada uma
D) Nós UltraWarm em cada zona, com os índices recentes movidos para eles

## 15 (marque 1)
Uma aplicação criptografa campos no cliente com uma chave do KMS e grava os itens em uma tabela global do DynamoDB. No teste de failover, a aplicação na Região secundária leu os itens, mas não conseguiu decifrá-los sem chamar a Região principal. Qual é a correção?
A) Criar na Região secundária uma chave nova com o mesmo alias da chave original
B) Usar uma chave multirregional do KMS, com uma réplica na Região secundária
C) Permitir à função da Região secundária `kms:Decrypt` na política da chave atual
D) Trocar a criptografia da tabela global para a chave pertencente à AWS na réplica

## 16 (marque 2)
No ensaio de perda da Região principal, as tarefas do ECS Fargate na Região secundária não iniciaram: buscavam a imagem e a senha do banco na Região principal. A equipe quer eliminar as duas dependências com recursos gerenciados. O que configurar? Escolha duas.
A) Uma regra de cache de pull no ECR principal para o registro público
B) A réplica do segredo do Secrets Manager na Região secundária
C) A rotação automática do segredo a cada dia na Região principal
D) Um endpoint de VPC do ECR e do Secrets Manager na Região principal
E) A replicação entre Regiões no registro privado do Amazon ECR

## 17 (marque 1)
Um portal corporativo tem o mesmo padrão todos os dias úteis: a carga sobe rapidamente às 8h. As instâncias levam oito minutos para ficar prontas, e o target tracking reage tarde. A equipe quer capacidade antes da subida, sem manter agendas manualmente. O que adicionar?
A) Uma política de step scaling com degraus maiores para CPU alta
B) Uma política de escalabilidade preditiva em modo de previsão e escala
C) Uma ação programada para cada dia útil, revisada todo mês
D) Um período de cooldown menor na política de target tracking

## 18 (marque 1)
Instâncias de um grupo do Auto Scaling precisam carregar 60 GB de dados de referência e levam 25 minutos para ficar prontas. Os picos são imprevisíveis. A empresa quer reduzir a espera ao escalar sem pagar por instâncias ociosas em execução. O que implementar?
A) Um warm pool com instâncias pré-inicializadas em estado `Stopped`
B) Uma capacidade mínima do grupo igual à quantidade usada no pico
C) Um warm pool com instâncias pré-inicializadas em estado `Running`
D) Um lifecycle hook de lançamento com tempo limite de trinta minutos

## 19 (marque 1)
Uma API em Lambda, escrita em Node.js, atende a abertura de vendas todos os dias às 10h. As inicializações a frio nos primeiros minutos violam o limite rígido de latência. No resto do dia o tráfego é baixo. Qual solução atende com o menor custo?
A) Concorrência provisionada em um alias, ajustada por ações programadas do Application Auto Scaling
B) SnapStart ativado na função, com uma nova versão publicada diariamente pouco antes das 10h
C) Concorrência reservada na função, com valor igual ao número de requisições simultâneas às 10h
D) Concorrência provisionada em um alias, com valor fixo dimensionado para o pico diário da abertura

## 20 (marque 1)
Uma função Lambda em Java 21 leva seis segundos na inicialização por causa do framework. O tráfego varia sem padrão. A equipe quer inicializações bem mais curtas, sem custo adicional e quase sem mudar o código. O que fazer?
A) Ativar a concorrência provisionada para o pico
B) Ativar o SnapStart e publicar versões da função
C) Aumentar o tempo limite da função para um minuto
D) Mover o framework para uma camada da função

## 21 (marque 1)
Em uma conta, uma função Lambda de relatórios dispara milhares de execuções e consome toda a concorrência da Região. A função de pagamento passa a receber erros de throttling. Como garantir capacidade ao pagamento sem custo adicional?
A) Configurar mais memória e CPU na função de pagamento
B) Configurar uma fila de mensagens mortas na função de relatórios
C) Configurar um alias com peso de tráfego na função de relatórios
D) Configurar concorrência reservada na função de pagamento

## 22 (marque 1)
Uma função Lambda consome uma fila SQS padrão e chama uma API de parceiro que aceita no máximo 20 chamadas simultâneas. A mesma função também é chamada por outra origem, que não deve ser limitada. Como respeitar o limite só para a fila?
A) Definir a concorrência máxima de 20 no mapeamento da origem de eventos do SQS
B) Definir a concorrência reservada de 20 na configuração geral da função Lambda
C) Definir um atraso de entrega de 20 segundos na configuração da fila de origem
D) Definir o tamanho do lote em 20 mensagens no mapeamento da origem do SQS

## 23 (marque 1)
Uma função Lambda lê um stream do Kinesis Data Streams e o `IteratorAge` cresce. A ingestão está bem abaixo do limite dos shards, e cada lote passa a maior parte do tempo aguardando uma API. A ordem por chave de partição precisa ser mantida. Qual ajuste resolve sem adicionar shards?
A) Aumentar o número de novas tentativas para lotes que falham na função
B) Aumentar a concorrência reservada da função para o dobro da atual
C) Aumentar a retenção do stream de 24 horas para sete dias completos
D) Aumentar o `ParallelizationFactor` do mapeamento da origem de eventos

## 24 (marque 1)
Cinco aplicações independentes leem todos os registros do mesmo stream do Kinesis Data Streams com `GetRecords`. Elas recebem `ReadProvisionedThroughputExceeded` e o atraso passa de um segundo. A escrita está folgada. O que propor para dar vazão dedicada a cada aplicação?
A) Trocar a chave de partição por um valor aleatório na escrita
B) Reunir as cinco aplicações em um só grupo de consumo da KCL
C) Registrar cada aplicação como consumidor com fan-out avançado
D) Reduzir o intervalo entre as chamadas de leitura das aplicações

## 25 (marque 1)
Uma tabela do DynamoDB sob demanda registra eventos com a data do dia como chave de partição e o horário como chave de classificação. Em picos, as gravações sofrem throttling, embora o consumo total esteja longe das cotas da tabela. Qual mudança corrige a causa?
A) Acrescentar à chave de partição um sufixo calculado, espalhando o dia em vários valores
B) Colocar um cluster DAX à frente da tabela e enviar por ele todas as gravações do dia
C) Trocar a tabela para capacidade provisionada, com auto scaling e um máximo bem mais alto
D) Criar um índice secundário global com a mesma data como chave de partição do índice

## 26 (marque 1)
Um jogo lê os mesmos perfis no DynamoDB milhões de vezes por minuto. As leituras podem ser eventualmente consistentes, mas a latência precisa cair de milissegundos para microssegundos, com alteração mínima no código que já usa a API do DynamoDB. O que usar?
A) Uma classe de tabela Standard-IA com modo de capacidade sob demanda
B) Um cluster do ElastiCache com lógica de cache-aside na aplicação
C) Uma tabela global do DynamoDB com réplica em uma Região próxima
D) Um cluster do DynamoDB Accelerator (DAX) na VPC da aplicação

## 27 (marque 1)
Um sistema com Aurora PostgreSQL provisionado tem picos imprevisíveis de gravação, que duram minutos e chegam a dez vezes a carga normal. Hoje o gravador fica superdimensionado o dia todo. Como acompanhar a demanda com o menor esforço operacional?
A) Usar instâncias Aurora Serverless v2, com faixa mínima e máxima de ACUs
B) Usar instâncias reservadas para cobrir a classe que atende ao pico máximo
C) Usar o Auto Scaling de réplicas do Aurora, com meta de CPU dos leitores
D) Usar uma função Lambda que troque a classe do gravador a cada alarme

## 28 (marque 2)
Um serviço do ECS em instâncias EC2 escala o número de tarefas, mas várias ficam em `PROVISIONING` ou não são posicionadas por falta de instâncias. Na redução, instâncias com tarefas em execução são encerradas. O que configurar para corrigir os dois comportamentos? Escolha duas.
A) Uma política de target tracking por CPU média no grupo do Auto Scaling
B) A proteção gerenciada contra encerramento no provedor de capacidade
C) Um número desejado de tarefas igual ao máximo previsto para o serviço
D) Um valor maior de `minimumHealthyPercent` na configuração do serviço
E) Um provedor de capacidade do grupo do Auto Scaling com escalabilidade gerenciada

## 29 (marque 1)
Um cluster do EKS usa muitos grupos de nós para atender pods com exigências variadas de CPU, memória e arquitetura. Pods ficam pendentes por minutos e sobram nós pouco utilizados. A equipe quer nós escolhidos conforme os pods pendentes e consolidação automática. O que adotar?
A) O Vertical Pod Autoscaler, em modo de atualização automática
B) O Metrics Server, com limites maiores em cada Deployment
C) O Karpenter, com `NodePools` de requisitos flexíveis
D) O Horizontal Pod Autoscaler, com métricas personalizadas

## 30 (marque 1)
Um catálogo usa o CloudFront à frente de um ALB. A taxa de acerto do cache é de 4%, pois o comportamento inclui todos os cabeçalhos, cookies e parâmetros na chave de cache. O conteúdo varia só com o parâmetro `idioma`, mas a origem precisa receber `User-Agent` para log. O que fazer?
A) Incluir só `idioma` na política de cache e enviar `User-Agent` por uma política de requisição à origem
B) Incluir `idioma` e `User-Agent` na política de cache e remover a política de requisição à origem
C) Manter a chave de cache atual e ativar o Origin Shield na Região em que fica o balanceador
D) Manter a chave de cache atual e aumentar o TTL mínimo do comportamento para sete dias corridos

## 31 (marque 2)
Um processamento de imagens tolerante a interrupções roda em um grupo do Auto Scaling só com instâncias Spot `c6i.xlarge`. Interrupções frequentes derrubam a capacidade de uma vez. Como melhorar a disponibilidade mantendo o uso de Spot? Escolha duas.
A) Uma política de instâncias mistas com vários tipos e a estratégia `price-capacity-optimized`
B) Um grupo restrito a uma só zona, com o mesmo tipo de instância
C) O Capacity Rebalancing ativado no grupo do Auto Scaling
D) Uma política de instâncias mistas com vários tipos e a estratégia `lowest-price`
E) Um preço máximo de Spot definido acima do valor sob demanda

## 32 (marque 1)
Uma máquina de estados Standard do Step Functions precisa validar dois milhões de objetos listados em um bucket S3, com milhares de execuções paralelas. O estado `Map` atual não passa de 40 iterações simultâneas e estoura o histórico de eventos. O que mudar?
A) Usar um estado `Parallel` com um ramo para cada prefixo do bucket
B) Usar o `Map` em modo distribuído, lendo os itens direto do S3
C) Usar uma máquina Express que percorra a lista completa em laço
D) Usar um `Map` em modo inline, com `MaxConcurrency` igual a zero

## 33 (marque 1)
Uma fila SQS FIFO alimenta uma função Lambda. Todas as mensagens usam o mesmo `MessageGroupId`, e o processamento ficou lento. A ordem só importa entre eventos do mesmo pedido. Como aumentar o paralelismo sem quebrar o requisito?
A) Usar o identificador do pedido como `MessageGroupId`
B) Usar o identificador do pedido na deduplicação
C) Usar um valor aleatório como `MessageGroupId`
D) Usar uma fila padrão no lugar da fila FIFO

## 34 (marque 1)
Um sistema de pedidos exige RPO de 5 minutos e RTO de 2 horas em caso de perda da Região. O banco tem 6 TB, e um teste mostrou que restaurá-lo de backup leva 5 horas. Qual estratégia cumpre os objetivos com o menor custo?
A) Ativo-ativo: ambientes completos atendendo usuários nas duas Regiões ao mesmo tempo
B) Pilot light: banco replicado continuamente e demais camadas criadas por IaC no desastre
C) Backup e restauração: cópias horárias em outra Região e o ambiente criado por IaC no desastre
D) Warm standby: ambiente completo em escala reduzida sempre ativo na outra Região

## 35 (marque 1)
Uma empresa tem 80 servidores físicos e virtuais em um data center, com aplicações legadas que não podem ser alteradas. Ela quer recuperá-los na AWS com RPO de segundos e RTO de minutos, fazer ensaios sem afetar a produção e evitar servidores ligados em espera. O que usar?
A) O EC2 Image Builder, com uma imagem semanal de cada servidor legado
B) O AWS Backup, com o gateway de backup e planos diários para as máquinas
C) O AWS Elastic Disaster Recovery, com um agente de replicação em cada servidor
D) O AWS DataSync, com um agente local e tarefas de cópia a cada hora

## 36 (marque 1)
Às 14h32, um script apagou linhas de uma tabela em um RDS for MySQL com backups automáticos. A equipe quer voltar ao estado das 14h31. As aplicações usam o endpoint original e não podem ser reconfiguradas. Qual procedimento seguir?
A) Restaurar para 14h31 na própria instância, substituindo os dados sem alterar o endpoint
B) Restaurar o último snapshot diário em uma nova instância e trocar os nomes das duas em seguida
C) Forçar o failover Multi-AZ, para assumir a cópia em espera com os dados anteriores ao erro
D) Restaurar para 14h31 em uma nova instância e renomear as duas para reaproveitar o nome original

## 37 (marque 1)
Uma equipe aplica com frequência scripts de dados em um cluster Aurora MySQL de 10 TB. Ela quer poder desfazer um erro em minutos, no mesmo cluster, voltando até 24 horas. O cluster será recriado e pode receber qualquer configuração. O que ativar?
A) O Backtrack, com janela de destino de 24 horas
B) O log binário, com retenção de 24 horas no cluster
C) A retenção de backups automáticos por 24 horas
D) Um clone do cluster, criado a cada 24 horas

## 38 (marque 1)
Uma auditoria pede prova mensal de que os backups de RDS, EBS e EFS no AWS Backup podem ser restaurados, com o tempo de cada restauração. Os recursos temporários devem ser removidos sozinhos. Qual opção exige o menor esforço?
A) Criar uma função Lambda mensal que restaure, meça e exclua os recursos
B) Criar uma cópia mensal dos pontos de recuperação em um segundo cofre
C) Criar uma regra do AWS Config que confirme a existência de backups recentes
D) Criar um plano de teste de restauração no AWS Backup com agenda mensal

## 39 (marque 1)
Um grupo do Auto Scaling está associado a um ALB. A aplicação de uma instância travou: o target group a marca como não saudável, mas a instância segue ligada há horas e não é substituída. Qual ajuste torna a recuperação automática?
A) Ativar no grupo o tipo de verificação de saúde do ELB
B) Ativar no grupo o rebalanceamento entre as zonas
C) Ativar no grupo a coleta de métricas a cada minuto
D) Ativar no target group a persistência por cookie

## 40 (marque 1)
Depois que um grupo do Auto Scaling passou a usar a verificação de saúde do ELB, novas instâncias são encerradas e recriadas sem parar. A aplicação leva seis minutos para iniciar e funciona bem depois disso. O período de carência está em 60 segundos. Qual é a correção?
A) Aumentar o tamanho máximo do grupo para absorver as substituições
B) Aumentar o período de carência para além do tempo de inicialização
C) Suspender em definitivo o processo `ReplaceUnhealthy` do grupo
D) Reduzir o número de falhas exigido pela verificação do target group

## 41 (marque 1)
Um consumidor de eventos de um barramento personalizado do EventBridge teve um defeito por três horas e tratou eventos de forma incorreta, sem gerar erro. O código foi corrigido e é idempotente. Qual recurso, configurado antes do incidente, permitiria reprocessar só esse período?
A) Uma fila de mensagens mortas no destino, com redrive das mensagens retidas
B) Um arquivo de eventos no barramento, com reprodução do intervalo afetado
C) Uma política de novas tentativas de 24 horas no destino da regra afetada
D) Uma trilha do CloudTrail com eventos de gerenciamento do barramento

## 42 (marque 1)
Um RDS for PostgreSQL Multi-AZ, com instância em espera, precisa de proteção contra a perda da Região. O negócio aceita algumas horas para restaurar, mas exige perda de no máximo alguns minutos de dados. Manter uma réplica ligada é caro demais. O que configurar?
A) Uma terceira zona de disponibilidade para o RDS na mesma Região
B) A replicação dos backups automáticos do RDS para outra Região
C) Uma réplica de leitura do RDS de classe menor em outra Região
D) Uma cópia diária de snapshot manual do RDS para outra Região

## 43 (marque 2)
Uma equipe quer comprovar que a aplicação em EC2 e RDS suporta a perda de uma zona de disponibilidade. O ensaio será em produção, com uma proteção que o interrompa se os clientes forem afetados. O que usar no AWS Fault Injection Service? Escolha duas.
A) O cenário de interrupção de energia em uma zona, restrito aos recursos marcados
B) Uma ação de sobrecarga de CPU em todas as instâncias das três zonas
C) Uma política de IAM que permita ao papel do ensaio agir em todos os recursos
D) Uma condição de parada ligada a um alarme do CloudWatch da taxa de erros
E) Uma trilha do CloudTrail que registre as chamadas feitas no experimento

## 44 (marque 2)
Em um ensaio de recuperação, o template do CloudFormation falhou na Região secundária: primeiro por um ID de AMI inexistente e depois por limite de vCPUs das instâncias sob demanda. Quais ações preventivas evitam essas falhas em um desastre real? Escolha duas.
A) Desativar o rollback das stacks, para manter os recursos já criados
B) Compartilhar as AMIs da Região principal com a organização inteira
C) Copiar as AMIs a cada versão e resolver o ID por um parâmetro do Parameter Store em cada Região
D) Solicitar antes o aumento das cotas na Região secundária, com alarmes de uso
E) Comprar um Savings Plan de computação com o valor do pico da Região principal

## 45 (marque 1)
Uma função Lambda processa lotes de dez mensagens de uma fila SQS. Quando uma mensagem falha, o lote inteiro volta à fila, e as nove corretas são processadas outra vez. Como fazer com que só a mensagem com erro seja tentada de novo, mantendo os lotes?
A) Ativar `ReportBatchItemFailures` e devolver os IDs das mensagens com falha
B) Capturar todas as exceções na função e concluir o lote sempre com sucesso
C) Ativar `BisectBatchOnFunctionError` e devolver um erro genérico no lote
D) Aumentar o tempo de visibilidade da fila e o limite de execução da função

## 46 (marque 1)
Um registro de failover do Route 53 precisa refletir a saúde de um banco que só tem IP privado em uma VPC. O health check criado com esse IP não funciona. A segurança não permite expor o banco nem criar um endpoint público. Qual é a solução?
A) Um health check de endpoint com os IPs dos verificadores liberados no security group
B) Um health check calculado que reúna vários health checks do mesmo endereço IP
C) Um health check baseado no estado de um alarme do CloudWatch sobre a métrica do banco
D) Um health check de endpoint com intervalo rápido e apenas um limite de falha

## 47 (marque 1)
Um sistema financeiro usa o Aurora Global Database compatível com PostgreSQL. A norma interna proíbe confirmar transações quando a perda potencial em uma falha regional passar de 60 segundos, mesmo que isso pause gravações. O que configurar?
A) O parâmetro `rds.global_db_rpo` com valor 60 no cluster primário
B) Um alarme em `AuroraGlobalDBRPOLag` com limite de 60 segundos
C) O failover gerenciado com a opção de permitir perda de dados
D) O encaminhamento de gravação ativado no cluster secundário

## 48 (marque 1)
Um worker no ECS Fargate consome uma fila e não fica atrás de balanceador. Às vezes o processo entra em deadlock: continua em execução, mas não trabalha, e a tarefa permanece em `RUNNING`. Como fazer o ECS substituí-la sozinho?
A) Definir um `stopTimeout` maior para o contêiner essencial na definição da tarefa
B) Definir o disjuntor de implantação do serviço com rollback automático ativado
C) Definir um `healthCheck` no contêiner essencial que verifique o progresso do worker
D) Definir uma política de reinício do contêiner que atue quando o processo encerrar

## 49 (marque 1)
Uma empresa quer copiar snapshots de um RDS criptografado para uma conta isolada de recuperação. O compartilhamento é recusado porque o snapshot usa a chave gerenciada pela AWS `aws/rds`. Como viabilizar a cópia mantendo a criptografia?
A) Alterar a política da chave `aws/rds` para autorizar a conta de recuperação a decifrar
B) Copiar o snapshot sem criptografia e compartilhar a cópia só com a conta de recuperação
C) Copiar o snapshot com uma chave KMS gerenciada pelo cliente e compartilhar a chave e a cópia
D) Tornar o snapshot público por alguns minutos e copiá-lo a partir da conta de recuperação