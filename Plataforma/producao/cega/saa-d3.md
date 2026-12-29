## 1 (marque 1)
Um banco relacional autogerenciado em uma única instância EC2 Nitro precisa sustentar 150.000 IOPS em um só volume, com latência consistente abaixo de 1 ms e dados persistentes. Qual armazenamento atende?
A) Discos NVMe de instance store em RAID 0, com snapshot diário
B) Um volume EBS io2 com os IOPS provisionados
C) Um volume EBS io1 com 150.000 IOPS e Multi-Attach habilitado
D) Um volume EBS gp3 no limite máximo de IOPS e de throughput

## 2 (marque 1)
Um volume gp2 de 300 GiB atende uma aplicação que agora precisa de 7.000 IOPS constantes. O espaço ocupado é de 120 GiB e não vai crescer. Qual mudança entrega o desempenho pelo menor custo e sem parar a aplicação?
A) Modificar o volume para gp3 e provisionar 7.000 IOPS, mantendo o tamanho
B) Aumentar o volume gp2 para cerca de 2.400 GiB, até o tamanho render 7.000 IOPS
C) Modificar o volume para st1 e deixar os créditos de intermitência cobrirem os picos
D) Modificar o volume para io2 e provisionar 7.000 IOPS, mantendo o tamanho

## 3 (marque 1)
Um cluster próprio processa arquivos de log de vários gigabytes, sempre em leitura sequencial, várias vezes por dia. São necessários 400 MiB/s por volume de dados, com o menor custo de EBS possível. Qual tipo de volume usar?
A) HDD a frio (sc1)
B) SSD com IOPS provisionados (io2)
C) SSD de uso geral (gp3)
D) HDD otimizado para throughput (st1)

## 4 (marque 1)
Um banco NoSQL distribuído mantém três cópias de cada registro em nós diferentes e reconstrói sozinho um nó perdido. A equipe quer a menor latência de disco possível e milhões de IOPS aleatórios por nó. Qual armazenamento escolher para os dados?
A) Volumes gp3 de 64 TiB com o máximo de IOPS, anexados a cada um dos nós
B) Volumes io2 com Multi-Attach, compartilhados entre os três nós de cada réplica
C) Um sistema Amazon EFS em throughput Elastic montado por todos os nós
D) Instance store NVMe de instâncias otimizadas para armazenamento

## 5 (marque 1)
Um software de banco em cluster exige que oito instâncias EC2 da mesma zona de disponibilidade escrevam no mesmo dispositivo de blocos. O software já usa um sistema de arquivos com controle de concorrência. O que provisionar?
A) Um volume EBS gp3 com Multi-Attach habilitado
B) Oito volumes io2 clonados do mesmo snapshot a cada hora
C) Um volume EBS io2 com Multi-Attach habilitado
D) Um sistema Amazon EFS com um access point por instância

## 6 (marque 1)
Instâncias criadas por um Auto Scaling group recebem um volume de dados de 400 GiB vindo de um snapshot. Nos primeiros 40 minutos as leituras são muito lentas e depois normalizam. Como eliminar a lentidão com o menor esforço operacional?
A) Rodar `dd` no user data para ler todos os blocos antes de registrar a instância
B) Habilitar a restauração rápida (FSR) no snapshot, nas zonas usadas pelo grupo
C) Copiar o snapshot para outra região e criar os volumes a partir da nova cópia
D) Trocar o volume de dados para io2 e dobrar os IOPS provisionados no launch template

## 7 (marque 1)
Um sistema Amazon EFS de 200 GiB em modo Bursting esgota os créditos quando chegam lotes de renderização, em horários imprevisíveis. Fora dos lotes o uso é quase zero. Qual ajuste resolve sem planejar capacidade?
A) Mudar o modo de throughput para Elastic
B) Mudar para Provisioned com o valor do pico
C) Gravar arquivos de preenchimento até 5 TiB
D) Mudar o modo de desempenho para Max I/O

## 8 (marque 1)
Um portal de conteúdo roda em instâncias Linux distribuídas em três zonas de disponibilidade. Todas precisam ler e gravar os mesmos arquivos com semântica POSIX, e o volume de dados cresce sem previsão. Qual opção exige menos administração?
A) FSx for Windows File Server em modo Multi-AZ
B) Um volume gp3 por instância, sincronizado por `rsync` a cada minuto
C) Uma instância EC2 como servidor NFS com volume EBS de 16 TiB
D) Amazon EFS regional com um mount target em cada zona

## 9 (marque 1)
Uma empresa vai levar para a AWS 60 servidores Windows que usam um compartilhamento SMB com ACLs do NTFS, integrado ao Active Directory. A aplicação não pode ser alterada. Qual serviço gerenciado escolher?
A) Amazon EFS com access points mapeados para usuários do domínio
B) Amazon FSx for Windows File Server ligado ao Active Directory
C) Amazon S3 com um bucket por departamento e políticas de IAM por grupo
D) Amazon FSx for Lustre com exportação para o Active Directory

## 10 (marque 1)
Um laboratório guarda 80 TB de imagens sísmicas no Amazon S3. Uma simulação em 500 instâncias Linux precisa ler esses dados como arquivos, com centenas de GB/s agregados e latência abaixo de 1 ms, e devolver o resultado ao bucket. O que usar?
A) Volumes io2 com Multi-Attach, preenchidos com `aws s3 sync` antes da simulação
B) Um S3 File Gateway em EC2, com o bucket exportado por NFS para as 500 instâncias
C) FSx for Lustre com o bucket vinculado como repositório de dados
D) Amazon EFS One Zone, com os objetos copiados antes por uma tarefa do DataSync

## 11 (marque 1)
Uma empresa usa storages NetApp para servir LUNs iSCSI a servidores de banco, NFS a servidores Linux e SMB a estações Windows. Ela quer um único serviço gerenciado na AWS para os três acessos, mantendo SnapMirror. Qual escolher?
A) Amazon FSx for OpenZFS
B) Amazon FSx for Windows File Server
C) Amazon FSx for NetApp ONTAP
D) AWS Storage Gateway com volumes em cache

## 12 (marque 1)
Um treinamento de modelo faz milhões de leituras pequenas no S3 e desperdiça GPU esperando dados. As instâncias ficam em uma só zona, e os dados podem ser refeitos a partir da origem. Qual mudança reduz mais a latência continuando a usar a API do S3?
A) Copiar os dados para um bucket de diretório S3 Express One Zone na mesma zona
B) Replicar o bucket para uma segunda região e alternar as leituras entre as duas cópias
C) Mudar os objetos para S3 Intelligent-Tiering, para manter os mais lidos na camada frequente
D) Ativar o S3 Transfer Acceleration no bucket e usar o endpoint acelerado no treinamento

## 13 (marque 1)
Uma aplicação fará de forma contínua cerca de 60.000 gravações de objetos pequenos por segundo em um único bucket S3 Standard. Hoje todos os objetos ficam sob o mesmo prefixo e surgem erros 503 Slow Down. Qual desenho é o mais indicado?
A) Distribuir os objetos por muitos prefixos, com repetição e recuo exponencial
B) Ativar o versionamento, para que cada gravação use uma partição diferente
C) Ativar o S3 Transfer Acceleration, que eleva o limite de requisições do bucket
D) Mudar para a classe S3 Standard-IA, que tem cota de requisições separada

## 14 (marque 1)
Uma produtora envia arquivos de 300 GB para o S3 por uma rede instável. A transferência usa pouco da banda disponível e, quando falha, recomeça do zero. O que resolve os dois problemas?
A) Comprimir o arquivo e enviá-lo por uma URL pré-assinada de `PutObject`
B) Usar um único `PutObject` com checksum SHA-256 e repetição
C) Usar multipart upload com partes enviadas em paralelo
D) Enviar por um S3 Access Point dedicado à produtora

## 15 (marque 1)
Uma aplicação baixa arquivos de 20 GB do S3 para instâncias EC2 com 25 Gbps de rede, mas cada download usa uma só conexão e fica muito abaixo disso. Em muitos casos ela precisa apenas do cabeçalho do arquivo. Qual técnica melhora os dois casos?
A) S3 Transfer Acceleration, com o endpoint acelerado configurado nas instâncias
B) Gravar os objetos com a classe S3 Glacier Instant Retrieval e ler sob demanda
C) Requisições GET com intervalo de bytes, várias em paralelo para o arquivo inteiro
D) Uma distribuição do CloudFront entre o bucket e as instâncias da mesma região

## 16 (marque 1)
Usuários da Oceania e da Europa enviam vídeos de até 2 GB para um único bucket em São Paulo, pela internet, e reclamam da lentidão. Os dados precisam ficar em um só bucket. Qual solução exige menos mudança?
A) Criar um bucket por continente e replicar todos para São Paulo com a replicação do S3
B) Ativar o S3 Transfer Acceleration e apontar os clientes para o endpoint acelerado
C) Colocar as requisições atrás de um ALB em São Paulo com várias instâncias EC2
D) Contratar uma conexão do AWS Direct Connect para cada região de usuários

## 17 (marque 1)
Uma fábrica gera arquivos em um compartilhamento NFS local. Os últimos dias são lidos com frequência e exigem baixa latência; o acervo todo deve ficar no S3 como objetos, para análise na nuvem. O storage local está lotado. O que implantar?
A) AWS Storage Gateway do tipo Volume Gateway
B) Amazon EFS montado pela internet
C) AWS Storage Gateway do tipo S3 File Gateway
D) AWS Storage Gateway do tipo Tape Gateway

## 18 (marque 1)
Uma aplicação global lê objetos replicados em buckets de três regiões. A equipe quer um único endpoint que leve cada requisição ao bucket de menor latência, sem lógica no cliente. O que configurar?
A) Um S3 Access Point em cada região com política própria
B) Uma zona privada do Route 53 com um registro simples por bucket
C) Um S3 Multi-Region Access Point com os três buckets
D) Um gateway endpoint do S3 em cada VPC da aplicação

## 19 (marque 2)
Um volume gp3 configurado com 2.000 MiB/s e 60.000 IOPS está anexado a uma instância pequena, que não passa de 600 MiB/s. As métricas do volume mostram folga. Quais ações ajudam a chegar perto do que o volume oferece? Escolha duas.
A) Mover o volume para st1, que tem prioridade na rede da instância
B) Aumentar o volume para 64 TiB, já que o tamanho define o throughput
C) Verificar `EBSIOBalance%` e `EBSByteBalance%` para confirmar o limite da instância
D) Criar snapshots do volume com mais frequência, para redistribuir os blocos
E) Trocar por um tamanho de instância com maior banda dedicada ao EBS

## 20 (marque 2)
Uma simulação de dinâmica de fluidos usa MPI em 64 instâncias EC2 que trocam mensagens pequenas o tempo todo. O tempo total é dominado pela latência entre os nós. Quais escolhas mais reduzem essa latência? Escolha duas.
A) Colocar as instâncias em um placement group do tipo spread
B) Usar tipos de instância com Elastic Fabric Adapter (EFA)
C) Colocar um Network Load Balancer entre os nós da simulação
D) Distribuir as instâncias em três zonas com um Auto Scaling group
E) Colocar as instâncias em um placement group do tipo cluster

## 21 (marque 1)
Uma API em instâncias t3.medium responde bem de madrugada e fica lenta no horário comercial, quando a CPU opera a 85% por horas. O saldo `CPUCreditBalance` chega a zero todos os dias, e as instâncias usam o modo standard. Qual é a correção mais adequada para esse perfil?
A) Migrar para uma família de desempenho constante, como a M ou a C
B) Trocar o volume raiz para io2, para acelerar o acúmulo de créditos
C) Criar um placement group do tipo cluster para as instâncias T3
D) Reduzir para t3.small e dobrar a quantidade de instâncias

## 22 (marque 1)
Um serviço mantém 700 GB de índices inteiramente na memória e usa pouca CPU. Hoje roda em instâncias otimizadas para computação e troca páginas com o disco. Qual família de instâncias atende melhor?
A) Otimizada para armazenamento, como a I ou a D
B) Otimizada para memória, como a R ou a X
C) De computação acelerada, como a P ou a G
D) De uso geral com intermitência, como a T3 ou a T4g

## 23 (marque 1)
Um serviço web em EC2 atrás de um ALB passa a maior parte do tempo esperando uma API externa. A CPU fica em 20% mesmo quando há requisições demais por instância e a latência sobe. Qual política de escalabilidade acompanha melhor a demanda?
A) Rastreamento de meta com `ALBRequestCountPerTarget`
B) Rastreamento de meta com `ASGAverageNetworkOut` em valor alto
C) Rastreamento de meta com `ASGAverageCPUUtilization` em 70%
D) Escalabilidade simples por `StatusCheckFailed` das instâncias

## 24 (marque 1)
Trabalhadores em um Auto Scaling group consomem uma fila SQS. Cada mensagem leva 2 segundos, e o atraso máximo aceito é de 60 segundos. Hoje o grupo escala pelo tamanho total da fila e cria instâncias demais ou de menos. Qual métrica usar?
A) `ApproximateNumberOfMessagesVisible`, com meta de 30
B) Mensagens na fila por instância em serviço, com meta de 30
C) `ApproximateAgeOfOldestMessage`, com meta de 2 segundos por instância
D) `CPUUtilization` média do grupo, com meta de 60 por cento

## 25 (marque 1)
O tráfego de um sistema interno sobe com força às 8h de todos os dias úteis e cai às 18h. As instâncias levam 12 minutos para ficar prontas, e a escalabilidade dinâmica sempre chega atrasada. O horário do pico muda aos poucos ao longo do ano. O que adicionar com menos manutenção?
A) Uma política de etapas com alarmes de CPU em 40%, 60% e 80%
B) Capacidade mínima igual ao pico durante todo o ano, sem políticas
C) Escalabilidade preditiva no Auto Scaling group, em modo de previsão e escala
D) Ações agendadas para as 7h45 e as 18h15, revisadas pela equipe a cada mês

## 26 (marque 1)
Instâncias de um Auto Scaling group levam 15 minutos para carregar um modelo de 100 GB no disco. Os picos são imprevisíveis e exigem capacidade nova em menos de 2 minutos, sem manter a frota inteira ligada. O que usar?
A) Um health check grace period de 2 minutos no grupo
B) Um warm pool com instâncias já inicializadas e paradas
C) Escalabilidade preditiva com histórico de 14 dias
D) Um período de cooldown menor nas políticas atuais

## 27 (marque 1)
Um ingresso muito disputado começa a ser vendido em uma data e hora já anunciadas, uma única vez. Os testes mostram que serão necessárias 80 instâncias desde o primeiro minuto. O Auto Scaling group normalmente opera com 6. Como garantir a capacidade?
A) Criar uma ação agendada que eleve o mínimo e o desejado para 80 antes da abertura
B) Criar um warm pool de 80 instâncias e deixar o grupo reagir ao alarme de CPU
C) Reduzir a meta de CPU do rastreamento de meta para 20% na semana da venda
D) Ativar a escalabilidade preditiva na véspera, para prever o volume da venda

## 28 (marque 2)
Uma aplicação Java em EC2 fica instável quando a memória passa de 85%, com CPU baixa. A equipe quer que o Auto Scaling group reaja ao uso de memória. O que é preciso fazer? Escolha duas.
A) Instalar o agente do CloudWatch para publicar o uso de memória das instâncias
B) Ativar o monitoramento detalhado do EC2 para receber a memória a cada minuto
C) Ativar o AWS CloudTrail para registrar o consumo de memória por instância
D) Criar uma política de rastreamento de meta com métrica personalizada de memória
E) Selecionar a métrica predefinida `ASGAverageMemoryUtilization` na política

## 29 (marque 1)
Uma função Lambda com 512 MB redimensiona imagens e leva 9 segundos. O relatório mostra 180 MB de memória usada e CPU no limite. Qual é a forma mais simples de reduzir o tempo?
A) Aumentar o tempo limite da função para 60 segundos
B) Aumentar a memória configurada da função
C) Reduzir a memória para 256 MB, já que só 180 MB são usados
D) Configurar concorrência provisionada para a função

## 30 (marque 1)
Uma API de pagamentos em Node.js no Lambda precisa responder sempre em dezenas de milissegundos. Após períodos ociosos e em picos, algumas chamadas demoram 3 segundos por causa da inicialização. O que garante a latência exigida?
A) Lambda SnapStart na versão publicada
B) Uma regra do EventBridge que chama a função a cada 5 minutos
C) Concorrência provisionada em um alias da função
D) Concorrência reservada para a função

## 31 (marque 1)
Funções Lambda em Java 21 com Spring levam 6 segundos para inicializar. O time aceita inícios abaixo de 1 segundo e não quer pagar por ambientes ociosos nem reescrever o código. Qual recurso usar?
A) Aumentar o armazenamento `/tmp` para 10 GB
B) Concorrência provisionada em todas as versões
C) Dividir o pacote em cinco Lambda layers
D) Lambda SnapStart nas versões publicadas

## 32 (marque 1)
Em uma conta com cota regional de 1.000 execuções simultâneas, uma função de relatórios consome quase toda a cota no fim do mês e a função de checkout sofre throttling. Como garantir ao checkout sempre 300 execuções?
A) Configurar 300 tentativas de repetição na função de checkout
B) Configurar concorrência reservada de 300 na função de checkout
C) Mover a função de checkout para uma VPC com sub-redes dedicadas
D) Aumentar a memória da função de checkout para o máximo permitido

## 33 (marque 1)
Uma equipe roda contêineres no Amazon ECS e quer parar de gerenciar instâncias, sistemas operacionais e capacidade do cluster. Cada tarefa usa 2 vCPU e 8 GB, sem GPU, e o número varia ao longo do dia. Qual combinação atende?
A) Instâncias EC2 dedicadas com Docker e um ALB na frente
B) AWS Fargate com ECS Service Auto Scaling
C) Instâncias EC2 Spot com ECS e um Auto Scaling group misto
D) Amazon EKS com node groups autogerenciados

## 34 (marque 1)
Um serviço do Amazon ECS em instâncias EC2 escala bem o número de tarefas, mas muitas ficam em `PENDING` por falta de recursos no cluster, até alguém aumentar o grupo de instâncias. Como automatizar?
A) Aumentar o número desejado de tarefas do serviço, para forçar novas instâncias
B) Criar uma regra no ALB que devolva 503 enquanto houver tarefas pendentes
C) Trocar a estratégia de posicionamento das tarefas de `spread` para `binpack`
D) Associar um capacity provider com managed scaling ao Auto Scaling group do cluster

## 35 (marque 1)
Um cluster Amazon EKS recebe pods com necessidades muito diferentes de CPU, memória e GPU. Manter dezenas de node groups virou um problema, e os nós demoram a aparecer. A equipe quer que nós do tipo certo sejam criados conforme os pods pendentes. O que adotar?
A) Um único node group gerenciado com a maior instância com GPU disponível
B) Karpenter, com NodePools que descrevem os requisitos aceitos
C) Horizontal Pod Autoscaler com métrica de memória em cada deployment
D) Vertical Pod Autoscaler em modo automático para todos os namespaces

## 36 (marque 1)
Pesquisadores executam toda noite 20.000 simulações independentes em contêineres, de até 4 horas cada, e querem fila, prioridade, dependências entre etapas e provisionamento automático de EC2. Qual serviço exige menos operação?
A) Um Auto Scaling group com agendador `cron` próprio em cada nó
B) AWS Batch com array jobs
C) AWS Lambda com invocação assíncrona e fila de erros
D) Amazon ECS com um serviço de 20.000 tarefas permanentes

## 37 (marque 1)
Um bucket S3 tem 8 milhões de documentos que precisam passar uma vez por uma função Lambda de extração de texto, com milhares em paralelo, controle de falhas e acompanhamento visual. Qual solução requer menos código?
A) Step Functions com o estado Map em modo distribuído
B) Step Functions com o estado Map em modo inline
C) Notificações de evento do S3 apontando para a função de extração
D) Uma função Lambda que lista o bucket e chama a outra em laço

## 38 (marque 2)
Cada foto publicada deve gerar uma miniatura, uma análise de conteúdo e um registro de auditoria. Hoje uma função faz tudo em sequência e o usuário espera 12 segundos. As etapas são independentes e têm ritmos diferentes. Como melhorar? Escolha duas.
A) Aumentar o tempo limite da função atual para o valor máximo permitido
B) Trocar a função por uma instância EC2 maior com o mesmo código sequencial
C) Publicar um evento por foto em um tópico SNS e responder logo ao usuário
D) Assinar no tópico uma fila SQS por etapa, cada uma com seu consumidor
E) Colocar as três etapas como consumidoras concorrentes da mesma fila SQS

## 39 (marque 1)
Um formulário recebe 50 mil inscrições em poucos minutos, e as gravações síncronas derrubam o banco relacional. O processamento pode ocorrer em até uma hora, sem perder inscrições. Qual mudança absorve o pico?
A) Colocar um cache ElastiCache na frente e guardar as inscrições com TTL
B) Gravar as inscrições em uma fila SQS e processá-las em ritmo controlado
C) Adicionar réplicas de leitura e direcionar parte das inscrições a elas
D) Converter o banco para Multi-AZ, com a instância em espera ajudando nas gravações

## 40 (marque 1)
Uma emissora em Los Angeles precisa que estações de edição na cidade acessem servidores gráficos com latência de um dígito de milissegundo. A região mais próxima não atinge esse número, e a empresa não quer hospedar equipamento. Qual opção usar?
A) AWS Global Accelerator
B) AWS Wavelength
C) AWS Outposts
D) AWS Local Zones

## 41 (marque 1)
Um site no CloudFront precisa normalizar cabeçalhos e reescrever URLs em milhões de requisições por segundo, antes da consulta ao cache. A lógica é simples, em JavaScript, sem chamadas externas nem leitura do corpo. Qual opção tem menor latência e custo?
A) Uma função Lambda regional atrás do API Gateway
B) Lambda@Edge no evento de viewer request
C) CloudFront Functions no evento de viewer request
D) Lambda@Edge no evento de origin request

## 42 (marque 1)
Uma base Amazon RDS for PostgreSQL sofre com relatórios pesados durante o dia, que atrasam as transações. Os relatórios aceitam dados com alguns segundos de atraso. Qual mudança isola os relatórios com pouco esforço?
A) Criar uma réplica de leitura e apontar os relatórios para ela
B) Exportar um snapshot por hora para o S3 e restaurar outra base a cada relatório
C) Ativar o escalonamento automático de armazenamento da instância
D) Converter para Multi-AZ com uma instância em espera e usar o endpoint dela

## 43 (marque 1)
Milhares de execuções do Lambda abrem e fecham conexões com um Aurora MySQL e esgotam o limite de conexões nos picos. O código deve mudar o mínimo possível. O que fazer?
A) Usar o Amazon RDS Proxy entre as funções e o banco
B) Elevar `max_connections` ao máximo no parameter group
C) Colocar um Network Load Balancer na frente do cluster
D) Criar mais réplicas do Aurora e distribuir as gravações

## 44 (marque 1)
Um catálogo lê sempre os mesmos 2% dos produtos em um RDS que está com a CPU em 90%. Os dados podem ficar até 5 minutos desatualizados. A equipe quer guardar em memória só o que for realmente pedido. Qual estratégia usar?
A) ElastiCache com write-through e itens sem TTL
B) ElastiCache com lazy loading e TTL de 5 minutos
C) Réplica de leitura com um buffer pool cinco vezes maior
D) Amazon DAX com TTL de 5 minutos na frente do RDS

## 45 (marque 1)
Uma aplicação lê perfis de um cache ElastiCache. Logo após uma atualização, usuários ainda veem dados antigos, o que não é aceitável. A primeira leitura depois da escrita também precisa ser rápida. Qual estratégia de cache adotar?
A) Lazy loading com TTL de 24 horas em todos os perfis
B) Lazy loading com TTL de 1 segundo em todos os perfis
C) Excluir o cluster e recriá-lo ao fim de cada dia
D) Write-through: gravar no banco e no cache em cada atualização

## 46 (marque 1)
Um jogo precisa mostrar em tempo real a posição de cada jogador entre 10 milhões, com atualização da pontuação a cada partida. Ordenar no banco relacional leva segundos. Qual solução é a mais adequada?
A) ElastiCache for Valkey com sorted sets
B) ElastiCache for Memcached com uma chave por jogador
C) Amazon Athena consultando as pontuações no S3
D) Amazon SQS FIFO com a pontuação como grupo de mensagens

## 47 (marque 1)
Uma aplicação guarda fragmentos de HTML simples em cache. Não precisa de persistência, replicação nem estruturas de dados, e quer aproveitar nós grandes com muitos núcleos usando várias threads, além de somar nós facilmente. Qual motor combina melhor?
A) ElastiCache for Memcached
B) Amazon MemoryDB
C) ElastiCache for Redis OSS com cluster mode
D) DynamoDB Accelerator (DAX)

## 48 (marque 1)
Uma vitrine lê os mesmos itens do DynamoDB centenas de milhares de vezes por segundo e precisa de resposta em microssegundos. A leitura eventualmente consistente é aceita, e o código deve mudar pouco. O que adicionar?
A) DynamoDB Accelerator (DAX)
B) Índices secundários globais com os mesmos atributos da tabela
C) DynamoDB global tables em uma segunda região
D) Leituras fortemente consistentes com o dobro de capacidade

## 49 (marque 1)
Uma tabela do DynamoDB guarda leituras de sensores com a data do dia como chave de partição e o horário como chave de ordenação. As gravações sofrem throttling, embora o consumo total esteja longe da capacidade provisionada. Qual é a correção mais eficaz?
A) Criar um índice secundário local ordenado pelo ID do sensor
B) Criar um cluster DAX para absorver as gravações em excesso
C) Usar o ID do sensor, de alta cardinalidade, como chave de partição
D) Dobrar a capacidade de gravação provisionada da tabela inteira

## 50 (marque 1)
Uma tabela do DynamoDB em produção tem o ID do pedido como chave de partição. Surgiu a necessidade de consultar os pedidos por e-mail do cliente, com baixa latência, e hoje isso é feito com `Scan`. O que implementar?
A) Um índice secundário local com o e-mail como chave de ordenação
B) Um índice secundário global com o e-mail como chave de partição
C) Um `Scan` paralelo com filtro por e-mail em vários segmentos
D) Uma expressão de projeção que devolva só o e-mail na leitura

## 51 (marque 1)
Uma tabela do DynamoDB em modo sob demanda atende 2.000 gravações por segundo. Em uma campanha com hora marcada, o volume saltará para 100.000 por segundo de forma instantânea. Como evitar throttling no primeiro minuto sem mudar o modo de capacidade?
A) Aumentar antes o warm throughput da tabela para o valor do pico
B) Criar uma réplica da tabela em outra região durante a campanha
C) Confiar no modo sob demanda, que escala qualquer salto na hora
D) Ativar o DynamoDB Streams para enfileirar as gravações excedentes

## 52 (marque 1)
Um aplicativo de listas tem usuários na América do Sul, na Europa e na Ásia. Todos precisam ler e gravar com latência baixa na região mais próxima, e cada item é simples, acessado por chave. Qual banco atende sem replicação própria?
A) DynamoDB global tables com réplicas nas três regiões
B) RDS for MySQL com réplicas de leitura nas outras regiões
C) Aurora Global Database com duas regiões secundárias
D) ElastiCache Global Datastore com duas regiões secundárias

## 53 (marque 1)
Um sistema relacional em Aurora PostgreSQL grava só em São Paulo. Usuários na Europa fazem apenas consultas e sofrem com 200 ms por requisição. A empresa quer leituras locais com atraso típico de cerca de um segundo e quer manter o Aurora. Qual opção indicar?
A) RDS Proxy em uma região da Europa, apontando para São Paulo
B) Aurora Global Database com um cluster secundário na Europa
C) Cópia de snapshots para a Europa, com restauração a cada hora
D) Réplicas adicionais do Aurora no cluster de São Paulo

## 54 (marque 2)
Um cluster Aurora MySQL tem uma única instância, com a CPU saturada por leituras que variam muito ao longo do dia. A aplicação já separa consultas de gravações. Quais ações fazem a capacidade de leitura acompanhar a demanda? Escolha duas.
A) Direcionar as consultas ao reader endpoint do cluster
B) Aumentar o volume do cluster para obter mais IOPS
C) Ativar o backtrack para liberar CPU da instância principal
D) Configurar o Aurora Auto Scaling para adicionar e remover réplicas
E) Direcionar as consultas ao cluster endpoint

## 55 (marque 1)
Um software oferecido a clientes usa um banco relacional compatível com PostgreSQL cuja carga vai de quase zero a picos intensos em segundos, sem horário definido. A equipe quer que a capacidade se ajuste em pequenos incrementos, sem trocar de classe de instância. O que escolher?
A) RDS for PostgreSQL Multi-AZ na maior classe existente
B) Aurora serverless com faixa mínima e máxima de ACUs
C) RDS for PostgreSQL com escalonamento de armazenamento
D) Aurora provisionado com troca agendada da classe

## 56 (marque 1)
Uma empresa de crédito precisa descobrir em milissegundos se duas pessoas estão ligadas por cadeias de contas, telefones e endereços com até seis níveis. No banco relacional, os sucessivos `JOIN` levam minutos. Qual banco é o mais adequado?
A) Amazon Keyspaces
B) Amazon Neptune
C) Amazon DocumentDB
D) Amazon Redshift

## 57 (marque 1)
Uma tabela do DynamoDB em modo provisionado receberá 500 leituras eventualmente consistentes por segundo e 100 gravações por segundo, sempre de itens de 6 KB, sem transações. Quanto provisionar?
A) 500 RCUs e 100 WCUs
B) 1.000 RCUs e 600 WCUs
C) 750 RCUs e 200 WCUs
D) 500 RCUs e 600 WCUs

## 58 (marque 2)
Uma empresa migrará um banco Oracle de 4 TB, com procedures em PL/SQL, para o Aurora PostgreSQL, com interrupção de poucos minutos. Quais ações fazem parte da solução? Escolha duas.
A) Criar no Aurora uma réplica de leitura do Oracle local e depois promovê-la
B) Executar uma tarefa do AWS DMS com carga completa e replicação contínua (CDC)
C) Converter o esquema e as procedures com a AWS Schema Conversion Tool ou o DMS Schema Conversion
D) Restaurar um backup do Oracle RMAN diretamente no cluster Aurora de destino
E) Usar o AWS DataSync para copiar os arquivos de dados do Oracle para o Aurora

## 59 (marque 1)
Analistas executam agregações sobre 30 TB de vendas com junções entre várias tabelas e poucas colunas por consulta, em painéis usados o dia todo. O RDS atual leva horas. Para qual banco levar essa carga?
A) Amazon Redshift
B) Amazon Aurora MySQL
C) Amazon DynamoDB
D) Amazon ElastiCache

## 60 (marque 1)
Um marketplace guarda anúncios no DynamoDB e precisa de busca textual com tolerância a erros de digitação, relevância e filtros combinados. A equipe não quer escrever código de sincronização. Qual solução adotar?
A) Índices secundários globais do DynamoDB para cada palavra do anúncio
B) Amazon OpenSearch Service com integração zero-ETL do DynamoDB
C) Amazon Athena sobre exportações diárias da tabela para o S3
D) Operações de `Scan` com a função `contains` e um cluster DAX na frente

## 61 (marque 1)
Um RDS for MySQL precisa de failover automático rápido e, ao mesmo tempo, de capacidade extra de leitura nas instâncias em espera, com menor latência de gravação que o Multi-AZ tradicional. Qual implantação escolher?
A) Instância em uma zona, com backups automáticos frequentes
B) Cluster de banco Multi-AZ, com um gravador e dois leitores
C) Instância Multi-AZ, com uma instância em espera síncrona
D) Instância em uma zona, com cinco réplicas de leitura

## 62 (marque 1)
Um site com usuários no mundo todo roda atrás de um ALB em uma região. Metade do tráfego são imagens e scripts; o resto são páginas personalizadas que não podem ir para o cache. Como melhorar o desempenho de ambos com menos mudança?
A) ElastiCache na frente do ALB, para guardar as páginas e as imagens
B) CloudFront com o ALB como origem e um comportamento de cache para cada tipo
C) CloudFront somente para o estático, com o dinâmico saindo direto do ALB
D) Route 53 com roteamento por geolocalização para o ALB da região

## 63 (marque 1)
Um jogo multiplayer usa UDP em servidores atrás de Network Load Balancers em três regiões. As operadoras dos clientes exigem poucos endereços IP fixos, e os jogadores devem chegar à região saudável mais próxima. O que usar?
A) Route 53 com roteamento por latência entre os balanceadores
B) Um Application Load Balancer que distribui entre as regiões
C) AWS Global Accelerator com um grupo de endpoints por região
D) Amazon CloudFront com os três balanceadores como origens

## 64 (marque 1)
Um serviço financeiro recebe milhões de conexões TCP por segundo em protocolo próprio, precisa de latência muito baixa e de um IP elástico fixo por zona, porque os parceiros liberam os endereços no firewall. Qual balanceador escolher?
A) Gateway Load Balancer com um endpoint por zona
B) Application Load Balancer com grupos de destino por IP
C) Classic Load Balancer com listener TCP em cada zona
D) Network Load Balancer com um Elastic IP por sub-rede

## 65 (marque 1)
Uma empresa divide um monolito em 12 microsserviços HTTP no ECS. Todos devem atender sob o mesmo domínio, com caminhos como `/pedidos` e `/clientes`, e cada um precisa escalar sozinho. Qual desenho é o mais simples?
A) Um Network Load Balancer com um listener por serviço, todos na porta 443 do mesmo domínio
B) Um Application Load Balancer com regras por caminho e um grupo de destino por serviço
C) Um Gateway Load Balancer com um grupo de destino por serviço e inspeção do caminho HTTP
D) Doze Application Load Balancers, com um registro simples do Route 53 para cada caminho

## 66 (marque 1)
Todo o tráfego de entrada da VPC precisa passar por uma frota de firewalls virtuais de terceiros, que deve escalar horizontalmente e ser transparente à aplicação, preservando os pacotes originais. Qual componente usar?
A) Application Load Balancer com os firewalls como destinos
B) Gateway Load Balancer com endpoints na VPC da aplicação
C) AWS WAF associado às sub-redes públicas da VPC
D) Um NAT gateway por zona com rota para os firewalls

## 67 (marque 1)
Um data center envia 40 TB por dia à AWS, de forma contínua, e uma aplicação híbrida sofre com a variação de latência da VPN pela internet. A empresa pode esperar algumas semanas pela implantação. O que indicar?
A) Uma segunda conexão Site-to-Site VPN no mesmo gateway privado
B) AWS Client VPN com um endpoint dedicado ao data center
C) VPC peering entre o data center e a VPC principal
D) AWS Direct Connect com uma conexão dedicada de 10 Gbps

## 68 (marque 1)
Uma empresa tem 45 VPCs em uma região, e o número cresce todo mês. Todas precisam se comunicar entre si e com o data center. Hoje há dezenas de conexões de peering difíceis de manter. Qual topologia escala melhor?
A) Um NAT gateway compartilhado na VPC central com rotas para as demais
B) Endpoints de interface do PrivateLink entre todos os pares de VPCs
C) AWS Transit Gateway com uma associação por VPC e a conexão híbrida
D) Malha completa de VPC peering criada por automação

## 69 (marque 2)
Uma empresa usa uma Site-to-Site VPN com túneis padrão de 1,25 Gbps e precisa de cerca de 4 Gbps agregados até a AWS nas próximas semanas, com vários fluxos simultâneos. O Direct Connect só chega daqui a quatro meses. Quais ações resolvem? Escolha duas.
A) Terminar várias conexões VPN em um transit gateway com ECMP habilitado
B) Configurar as conexões VPN com roteamento dinâmico por BGP
C) Aumentar a MTU dos túneis para 9001 bytes no roteador local
D) Terminar várias conexões VPN no mesmo virtual private gateway
E) Configurar rotas estáticas idênticas em todas as conexões

## 70 (marque 1)
Um fornecedor quer oferecer sua API, hospedada em uma VPC, a centenas de clientes que têm VPCs próprias, muitas com faixas de IP iguais. O acesso deve ser privado e limitado a esse serviço. O que usar?
A) Um serviço de endpoint do AWS PrivateLink atrás de um Network Load Balancer
B) Uma conexão de VPC peering com cada cliente e security groups restritos
C) Um ALB público com lista de IPs dos clientes liberada no AWS WAF
D) Um transit gateway compartilhado com as contas de todos os clientes

## 71 (marque 1)
Instâncias em sub-redes privadas baixam 60 TB por mês de um bucket S3 da mesma região por um NAT gateway. Nos picos, o NAT vira gargalo e prejudica outras conexões. Qual mudança melhora o desempenho e ainda reduz o custo?
A) Criar um segundo NAT gateway na mesma sub-rede e dividir as instâncias entre os dois
B) Ativar o S3 Transfer Acceleration e manter a rota atual pelo NAT gateway
C) Criar um gateway endpoint do S3 e associá-lo às tabelas de rotas privadas
D) Mover as instâncias para sub-redes públicas, cada uma com um endereço IP elástico

## 72 (marque 2)
Uma distribuição do CloudFront entrega imagens públicas com taxa de acerto de apenas 15%. A política de cache inclui todos os cookies, todos os cabeçalhos e todas as query strings, mas a imagem varia só com o parâmetro `largura`. Quais ações elevam a taxa de acerto? Escolha duas.
A) Incluir na chave de cache apenas a query string `largura`
B) Definir um `Cache-Control: max-age` maior nas imagens de origem
C) Criar uma invalidação de `/*` a cada hora na distribuição
D) Encaminhar também o `User-Agent` para a origem na chave de cache
E) Trocar a classe de preço da distribuição para a mais barata

## 73 (marque 1)
Centenas de instâncias privadas abrem conexões simultâneas para uma única API externa, sempre no mesmo IP e porta, por um NAT gateway. A banda está folgada, mas `ErrorPortAllocation` sobe e conexões falham. Qual é a correção mais direta?
A) Associar mais endereços IP ao NAT gateway
B) Criar um gateway endpoint para a API externa
C) Aumentar a banda contratada do NAT gateway
D) Trocar o NAT gateway por um internet gateway

## 74 (marque 1)
Uma VPC 10.20.0.0/22 está sem endereços livres, e um cluster do EKS precisa de milhares de IPs novos para pods. A equipe não quer recriar a VPC nem mover as cargas atuais. O que fazer?
A) Editar o bloco CIDR atual da VPC de `/22` para `/16` e ampliar as sub-redes que já existem
B) Ligar uma segunda VPC com o mesmo bloco 10.20.0.0/22 por peering e hospedar os pods nela
C) Associar um bloco CIDR IPv4 secundário à VPC e criar nele novas sub-redes para os pods
D) Colocar um NAT gateway em cada sub-rede para compartilhar um IP privado entre os pods

## 75 (marque 1)
Uma API HTTP roda completa em quatro regiões, cada uma com seu ALB. O objetivo é que o DNS responda com a região de menor latência para cada usuário e descarte regiões com falha. O que configurar no Route 53?
A) Registros com roteamento por geolocalização para cada continente
B) Registros com roteamento de failover entre uma região e as demais
C) Registros com roteamento por latência e avaliação da saúde do destino
D) Registros com roteamento ponderado de 25% para cada região

## 76 (marque 1)
Atrás de um ALB, algumas requisições levam 20 ms e outras 8 segundos. No rodízio padrão, certas instâncias acumulam requisições longas enquanto outras ficam ociosas. Todas têm o mesmo tamanho. Qual ajuste melhora a distribuição?
A) Reduzir o intervalo de verificação de saúde para 5 segundos
B) Usar o algoritmo de menos requisições pendentes no grupo de destino
C) Aumentar o tempo limite de inatividade do balanceador
D) Ativar a persistência de sessão por cookie no grupo de destino

## 77 (marque 1)
Um Network Load Balancer com a configuração padrão atende duas zonas. A zona A tem 2 instâncias e a zona B tem 8, todas iguais. As da zona A ficam sobrecarregadas. O que equilibra a carga entre as dez instâncias?
A) Trocar o grupo de destino do tipo instância para o tipo IP
B) Habilitar o balanceamento entre zonas (cross-zone) no NLB
C) Habilitar a preservação do IP do cliente no grupo de destino
D) Associar um segundo Elastic IP ao nó do NLB na zona A

## 78 (marque 2)
Uma aplicação web de três camadas usa ALB, instâncias EC2 e RDS em duas zonas. As instâncias precisam baixar atualizações da internet, mas nada além do balanceador deve ser alcançável de fora. Qual posicionamento atende e permite crescer? Escolha duas.
A) ALB em sub-redes privadas, com um Elastic IP associado a cada instância EC2
B) Um internet gateway em cada sub-rede privada, com as rotas de entrada bloqueadas
C) ALB em sub-redes públicas nas duas zonas; EC2 e RDS em sub-redes privadas
D) ALB e EC2 em sub-redes públicas; somente o RDS em sub-redes privadas nas duas zonas
E) Um NAT gateway em sub-rede pública de cada zona, como rota padrão das sub-redes do EC2

## 79 (marque 1)
Uma empresa tem uma conexão do Direct Connect em São Paulo e precisa alcançar, por ela, VPCs em São Paulo, na Virgínia e em Frankfurt, sem contratar novos circuitos. São três VPCs ao todo. Qual componente usar?
A) Um link aggregation group com uma conexão virtual para cada região
B) Um Direct Connect gateway associado aos virtual private gateways das VPCs
C) Um virtual private gateway compartilhado entre as VPCs das três regiões
D) Uma interface virtual pública com rotas para os blocos privados das VPCs

## 80 (marque 1)
Um stream do Kinesis em modo provisionado receberá 4.000 registros por segundo de 1,9 KB cada, bem distribuídos entre as chaves. Dois consumidores comuns lerão todos os dados. Qual é o menor número de shards que comporta a carga?
A) 4 shards
B) 2 shards
C) 8 shards
D) 16 shards

## 81 (marque 1)
Aplicações geram registros JSON que devem chegar ao S3 em Parquet, com atraso de poucos minutos, para consulta no Athena. A equipe não quer escrever consumidores nem administrar servidores. Qual solução escolher?
A) AWS DataSync com uma tarefa agendada para cada servidor de aplicação
B) Amazon SQS com instâncias EC2 que agrupam mensagens e gravam Parquet no bucket
C) Amazon SNS com o bucket S3 assinado diretamente no tópico de registros
D) Amazon Data Firehose com conversão de formato e destino no S3

## 82 (marque 1)
Sete aplicações leem o mesmo stream do Kinesis Data Streams. Desde a entrada das últimas, todas sofrem atraso por disputar a leitura dos shards. Cada uma precisa de latência baixa e vazão própria. O que fazer?
A) Fazer as aplicações chamarem `GetRecords` com maior frequência
B) Registrar cada aplicação como consumidora com enhanced fan-out
C) Aumentar a retenção do stream de 24 horas para 7 dias
D) Trocar a chave de partição por um valor constante em todos os registros

## 83 (marque 1)
Uma empresa tem dezenas de produtores e consumidores escritos com as bibliotecas do Apache Kafka, além de conectores do Kafka Connect. Ela quer levar tudo para a AWS sem reescrever código e sem administrar brokers. Qual serviço usar?
A) Amazon MSK
B) Amazon MQ
C) Apache Kafka em instâncias EC2
D) Amazon Kinesis Data Streams

## 84 (marque 1)
Transações chegam por um stream do Kinesis. É preciso calcular, a cada 10 segundos, a média móvel por cartão nos últimos 5 minutos, tratar eventos atrasados e guardar estado, sem administrar cluster. Qual serviço se encaixa?
A) Amazon Athena com uma consulta agendada a cada 10 segundos
B) Amazon Managed Service for Apache Flink
C) Amazon Data Firehose com transformação por Lambda
D) AWS Glue com um job em lote disparado a cada 5 minutos

## 85 (marque 1)
Um job do AWS Glue roda de hora em hora e converte arquivos CSV do S3 em Parquet. Ele relê o bucket inteiro a cada execução, demora cada vez mais e gera duplicatas. Qual ajuste resolve com pouca mudança?
A) Trocar o gatilho horário por um diário
B) Executar um crawler antes de cada job
C) Aumentar o número de workers do job
D) Habilitar os job bookmarks do Glue

## 86 (marque 2)
Consultas do Amazon Athena sobre 20 TB de logs em CSV, em um único prefixo, são lentas e caras. Quase todas filtram por data e usam 4 das 60 colunas. Quais mudanças reduzem os dados lidos? Escolha duas.
A) Particionar os dados por data no S3 e na tabela
B) Converter os arquivos para Parquet com compressão
C) Dividir os logs em arquivos de até 100 KB cada
D) Acrescentar `LIMIT 100` a todas as consultas
E) Mudar os objetos para S3 Standard-IA

## 87 (marque 1)
Uma tabela do Athena tem partições por hora e dispositivo, com milhões de combinações previsíveis. As consultas gastam muito tempo no planejamento, e novas partições precisam ser registradas o tempo todo. Qual recurso resolve os dois pontos?
A) Partition projection nas propriedades da tabela
B) Reutilização de resultados de consultas no workgroup
C) Um crawler do Glue agendado a cada cinco minutos
D) `MSCK REPAIR TABLE` executado antes de cada consulta

## 88 (marque 1)
Um data warehouse em Amazon Redshift atende bem na maior parte do dia, mas às 9h centenas de analistas abrem painéis e as consultas ficam na fila. O volume de dados não mudou. Como manter o desempenho no pico pagando só pelo uso?
A) Reduzir a retenção dos snapshots automáticos do cluster
B) Ativar o concurrency scaling na fila do WLM
C) Mudar o estilo de distribuição das tabelas para `EVEN`
D) Dobrar de forma permanente o número de nós do cluster

## 89 (marque 1)
Um cluster Amazon Redshift com 16 slices carrega toda noite um único arquivo CSV de 800 GB, compactado em gzip, usando `COPY`. A carga leva horas com quase todos os slices ociosos. O que fazer?
A) Dividir a origem em vários arquivos de tamanho parecido e usar um único `COPY`
B) Trocar o `COPY` por comandos `INSERT` de uma linha, executados em paralelo
C) Aumentar a classe do bucket para S3 Express One Zone e manter o arquivo único
D) Iniciar 16 comandos `COPY` simultâneos do mesmo arquivo para a mesma tabela

## 90 (marque 2)
Uma empresa tem centenas de jobs em Apache Spark e Hive, com bibliotecas próprias e ajustes finos de cluster, que rodam à noite sobre dados no S3. Ela quer manter o código e controlar tipos de instância e escala. Quais escolhas formam uma boa solução? Escolha duas.
A) Carregar todos os dados em uma única instância RDS e usar SQL
B) Executar os jobs em clusters transitórios do Amazon EMR em EC2
C) Usar o managed scaling do EMR com nós de tarefa para os picos
D) Reescrever os jobs como funções Lambda acionadas por eventos do S3
E) Guardar o resultado final só no HDFS de clusters transitórios

## 91 (marque 1)
Uma empresa precisa copiar 90 TB de um servidor NFS local para o Amazon EFS por um link de 10 Gbps, com verificação de integridade, limite de banda no horário comercial e cópias incrementais até o corte. Qual serviço usar?
A) AWS Database Migration Service com CDC
B) AWS Storage Gateway com fitas virtuais
C) Amazon Data Firehose com um produtor local
D) AWS DataSync com um agente no data center

## 92 (marque 1)
Duzentos parceiros enviam arquivos diários por SFTP a um servidor antigo que não aguenta mais a carga. Os arquivos devem cair direto no S3, e os parceiros não vão mudar seus clientes. Qual solução exige menos operação?
A) S3 File Gateway instalado no data center de cada parceiro da empresa
B) AWS Transfer Family com endpoint SFTP e destino no S3
C) Instâncias EC2 com OpenSSH atrás de um NLB e um script que copia para o S3
D) URLs pré-assinadas do S3 enviadas diariamente a cada parceiro por e-mail

## 93 (marque 2)
Um data lake no S3 é consultado no Athena por vários departamentos. O marketing pode ver a tabela de clientes, exceto as colunas de CPF e renda. As permissões devem ser centralizadas, sem criar cópias da tabela. O que fazer? Escolha duas.
A) Conceder `SELECT` ao marketing com filtro que exclui as duas colunas
B) Criptografar as duas colunas com uma chave própria do bucket
C) Registrar o local do S3 no AWS Lake Formation
D) Criar um workgroup do Athena sem acesso a essas colunas
E) Negar as duas colunas em uma política do bucket S3

## 94 (marque 1)
Painéis do Quick Sight consultam direto um banco Aurora de produção. Com 400 usuários, os gráficos demoram e o banco fica sobrecarregado. Os dados podem ter até uma hora de atraso. Qual mudança resolve melhor?
A) Trocar a conexão pública do Quick Sight por uma conexão de VPC
B) Importar os conjuntos de dados para o SPICE com atualização de hora em hora
C) Exportar cada painel em PDF por e-mail aos 400 usuários a cada hora
D) Manter a consulta direta e aumentar o número de autores no Quick Sight

## 95 (marque 1)
Uma equipe de análise precisa que as alterações de um RDS for PostgreSQL cheguem continuamente a um data lake no S3, em Parquet, com atraso de minutos e sem consultas pesadas ao banco. Qual abordagem escolher?
A) Um job do AWS Glue que lê as tabelas inteiras por JDBC a cada cinco minutos
B) Uma tarefa do AWS DMS com carga completa e CDC, tendo o S3 como destino
C) Uma réplica de leitura com o armazenamento apontado para o bucket do data lake
D) Uma exportação de snapshot do RDS para o S3, disparada uma vez por dia

## 96 (marque 2)
Instâncias em sub-redes sem rota para a internet precisam enviar dados ao Kinesis Data Streams. A política exige que o tráfego não use internet e que só um stream possa ser acessado por esse caminho. O que configurar? Escolha duas.
A) Um NAT gateway com security group liberado para o stream
B) Uma política de endpoint que permita ações só no ARN daquele stream
C) Um endpoint de interface da VPC para o Kinesis Data Streams
D) Uma conexão de VPC peering com a VPC do serviço Kinesis
E) Um gateway endpoint da VPC para o Kinesis Data Streams