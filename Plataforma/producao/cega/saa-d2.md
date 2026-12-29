## 1 (marque 1)
Um portal recebe pedidos de laudos em PDF. O servidor web gera cada laudo na própria requisição, o que leva até 3 minutos, e nos picos os usuários recebem erros e perdem o pedido. O laudo pode ficar pronto minutos depois. Qual mudança absorve os picos sem perder pedidos?
A) Guardar os pedidos na memória do servidor web e processá-los em segundo plano
B) Gravar cada pedido em uma fila do Amazon SQS e gerar os laudos em um grupo separado de trabalhadores
C) Aumentar o tempo limite de inatividade do balanceador e o tamanho das instâncias do servidor web
D) Publicar cada pedido em um tópico do Amazon SNS que chama um endpoint HTTP dos servidores web

## 2 (marque 1)
Um grupo de Auto Scaling processa mensagens de uma fila SQS. A política atual acompanha a CPU, mas os trabalhadores passam a maior parte do tempo esperando uma API externa: a CPU fica em 15% enquanto a fila acumula horas de atraso. Qual métrica deve guiar o dimensionamento?
A) A utilização média de memória das instâncias, coletada pelo agente do CloudWatch
B) O número de mensagens visíveis na fila dividido pelo número de instâncias em serviço
C) O total de bytes recebidos pela rede em cada instância do grupo
D) A idade média das instâncias do grupo, combinada com um limite menor de CPU

## 3 (marque 1)
Trabalhadores leem uma fila SQS padrão e levam cerca de 4 minutos por mensagem. A equipe notou que quase toda mensagem é processada por dois ou mais trabalhadores, embora nenhum deles falhe. A fila usa as configurações padrão. O que corrige a causa?
A) Aumentar o tempo limite de visibilidade da fila para um valor acima do tempo de processamento
B) Ativar a sondagem longa com espera de 20 segundos em todas as chamadas de recebimento
C) Aumentar o período de retenção das mensagens de 4 para 14 dias
D) Configurar um atraso de entrega de 4 minutos para as mensagens novas da fila

## 4 (marque 1)
Um consumidor de uma fila SQS falha sempre que recebe certas mensagens malformadas. Elas voltam à fila, são lidas de novo e consomem capacidade por dias. A equipe quer isolar essas mensagens automaticamente para analisar depois. O que configurar?
A) Um período de retenção de 60 segundos na fila de origem, para que as mensagens malformadas expirem depressa
B) Uma política de acesso da fila que negue mensagens com corpo malformado
C) Uma fila de mensagens mortas com uma política de redirecionamento que define `maxReceiveCount`
D) Uma segunda fila com atraso de entrega de 15 minutos assinada no mesmo tópico

## 5 (marque 1)
Uma corretora envia comandos de criação, alteração e cancelamento de ordens de milhares de contas. Os comandos de uma mesma conta precisam ser processados na sequência de envio, e reenvios do produtor em poucos segundos não podem gerar duplicatas na fila. Contas diferentes devem ser processadas em paralelo. O que usar?
A) Um tópico SNS padrão com uma assinatura do Lambda por conta
B) Uma fila SQS padrão com o carimbo de hora em um atributo, para que os consumidores ordenem os comandos
C) Uma fila SQS FIFO com um único grupo de mensagens para todos os comandos recebidos
D) Uma fila SQS FIFO com o ID da conta como grupo de mensagens e um ID de desduplicação por comando

## 6 (marque 2)
Quando uma venda é concluída, os serviços de estoque, faturamento e fidelidade precisam ser avisados. Hoje a loja chama os três por HTTP em sequência; se um está fora do ar, a venda falha. Cada serviço deve receber todas as vendas, mesmo as ocorridas durante a sua parada. Quais duas ações formam a solução? Escolha duas.
A) Assinar no tópico uma fila do Amazon SQS para cada serviço
B) Publicar cada venda uma única vez em um tópico do Amazon SNS
C) Assinar no tópico os endpoints HTTP dos três serviços, sem filas
D) Chamar os três serviços em paralelo, com um tempo limite curto
E) Enviar cada venda para uma única fila do Amazon SQS lida pelos três serviços

## 7 (marque 1)
Um tópico SNS recebe eventos de seguros de automóvel, residência e vida, com o tipo em um atributo da mensagem. Três filas SQS estão assinadas, e cada consumidor descarta dois terços do que lê. A empresa quer que cada fila receba só o seu tipo, com a menor mudança possível. O que fazer?
A) Criar um tópico por tipo de seguro e alterar os produtores para escolher o tópico certo a cada publicação
B) Definir na política de acesso de cada fila uma condição sobre o corpo da mensagem
C) Inserir uma função Lambda entre o tópico e as filas para encaminhar mensagens
D) Adicionar uma política de filtro a cada assinatura, baseada no atributo do tipo de seguro

## 8 (marque 1)
Uma empresa usa um SaaS de atendimento que é parceiro do Amazon EventBridge. Ela quer reagir na AWS a chamados urgentes, acionando destinos diferentes conforme campos do evento, sem manter webhooks nem código de roteamento. Qual solução tem o menor esforço operacional?
A) Expor um API Gateway com uma função Lambda que receba o webhook do SaaS e publique em tópicos distintos
B) Associar a origem de eventos do parceiro a um barramento e criar regras com padrões de evento
C) Criar um fluxo do Kinesis Data Streams e pedir ao SaaS que grave nele
D) Consultar a API do SaaS a cada minuto com uma função Lambda agendada

## 9 (marque 1)
Um serviço novo consumiu eventos do EventBridge com um defeito por dois dias e gravou dados errados. A equipe corrigiu o código e quer que, em situações assim no futuro, possa reenviar os eventos de um período às regras existentes. Qual recurso preparar?
A) Um arquivamento no barramento de eventos, para usar a reprodução com o intervalo desejado
B) Uma política de novas tentativas de 24 horas em cada destino
C) Uma regra que grave todos os eventos em um grupo de logs do CloudWatch Logs com retenção de 90 dias
D) Uma fila de mensagens mortas em cada destino das regras

## 10 (marque 1)
Um aplicativo de clínicas precisa enviar um lembrete individual 24 horas antes de cada consulta, no fuso do paciente. São 3 milhões de consultas futuras, cada uma com seu horário, e a equipe não quer manter servidores nem varrer o banco periodicamente. O que usar?
A) Uma regra agendada do EventBridge por consulta, com expressão cron em UTC
B) Um agendamento de execução única por consulta no EventBridge Scheduler, com o fuso do paciente
C) Uma instância EC2 com cron que leia o banco a cada minuto e dispare os lembretes
D) Uma mensagem do SQS por consulta, com atraso de entrega até a hora do lembrete

## 11 (marque 1)
A reserva de uma viagem passa por três microsserviços: voo, hotel e pagamento. Se o pagamento falhar, voo e hotel já reservados devem ser cancelados. A equipe quer ver em que etapa cada reserva parou e evitar lógica de coordenação espalhada pelos serviços. Qual abordagem usar?
A) Uma transação distribuída nos bancos dos três microsserviços, com duas fases
B) Uma máquina de estados do AWS Step Functions com `Catch` que aciona etapas de compensação
C) Uma fila SQS FIFO entre cada par de serviços, com uma DLQ
D) Uma função Lambda que chame os três serviços em sequência e ignore os erros

## 12 (marque 1)
Um fluxo do Step Functions analisa pedidos de crédito. Acima de certo valor, um gerente precisa aprovar por um link enviado por e-mail, o que pode levar até cinco dias. O fluxo deve ficar parado sem gastar processamento e continuar assim que houver resposta. Como implementar?
A) Usar uma tarefa com `.waitForTaskToken` em um fluxo Standard e devolver o token quando o gerente responder
B) Usar um estado `Wait` de cinco dias e, ao final, consultar a decisão do gerente no banco
C) Encerrar o fluxo e criar um segundo, iniciado manualmente pela equipe de crédito a cada aprovação recebida
D) Usar um fluxo Express, com uma função Lambda que consulte a caixa de e-mail até a resposta chegar

## 13 (marque 1)
Um bucket S3 tem 8 milhões de imagens que precisam passar uma vez por uma função Lambda de poucos segundos. A equipe quer alto paralelismo, limite de concorrência, tolerância a uma pequena porcentagem de falhas e um relatório do resultado, sem criar infraestrutura. O que atende?
A) Uma função Lambda única que liste o bucket e trate as imagens em sequência
B) Uma notificação de eventos do S3 para a função Lambda
C) Um estado Map do Step Functions em modo inline, com as chaves dos objetos na entrada da execução
D) Um estado Map do Step Functions em modo distribuído, com a lista de objetos do bucket como entrada

## 14 (marque 1)
Sensores enviam 40 mil leituras por segundo. Três aplicações independentes precisam ler o mesmo fluxo, na ordem por sensor, e uma delas precisa reler as últimas 48 horas quando muda o seu modelo. Qual serviço deve receber as leituras?
A) Amazon Kinesis Data Streams, com o ID do sensor como chave de partição e retenção ampliada
B) Amazon Data Firehose, com entrega em um bucket S3 lido pelas três aplicações
C) Amazon SQS padrão, com uma fila compartilhada pelas três aplicações
D) Amazon SNS padrão, com uma assinatura para cada aplicação e novas tentativas de entrega configuradas por 48 horas

## 15 (marque 1)
Uma empresa quer gravar logs de cliques em um bucket S3, em lotes compactados e no formato Parquet, com atraso de alguns minutos. O volume varia muito, e não há equipe para operar consumidores. Qual opção exige menos operação?
A) Enviar os registros a uma fila SQS lida por um cluster do Amazon EMR
B) Gravar cada clique como um objeto no S3 e juntar tudo com um job noturno
C) Enviar os registros ao Amazon Data Firehose com conversão de formato e entrega no S3
D) Enviar os registros ao Kinesis Data Streams e manter um consumidor próprio em instâncias EC2 que grave no S3

## 16 (marque 1)
Uma aplicação Java antiga usa JMS sobre um broker ActiveMQ próprio, instalado em um servidor único. A empresa vai migrá-la para a AWS sem mudar o código e quer que a mensageria sobreviva à perda de uma zona de disponibilidade. O que usar?
A) Amazon SQS com filas FIFO e uma fila de mensagens mortas em cada zona
B) Amazon MQ para ActiveMQ com implantação ativa/em espera em duas zonas
C) Amazon SNS com assinaturas para cada componente da aplicação
D) Amazon MQ para ActiveMQ com um broker de instância única

## 17 (marque 1)
Uma empresa tem dezenas de produtores e consumidores escritos com as bibliotecas do Apache Kafka, além de conectores do Kafka Connect. Ela quer deixar de administrar os brokers ao migrar para a AWS, mas não quer alterar os clientes. Qual serviço indicar?
A) Apache Kafka instalado em instâncias do EC2 em três zonas
B) Amazon Managed Streaming for Apache Kafka (Amazon MSK)
C) Amazon Kinesis Data Streams no modo sob demanda
D) Amazon MQ para RabbitMQ em cluster de três nós

## 18 (marque 1)
Uma API REST no Amazon API Gateway atende parceiros identificados por chave. Um deles dispara laços de repetição e esgota a capacidade, derrubando os outros. A empresa quer limitar a taxa e a cota mensal de cada parceiro sem código. O que configurar?
A) Planos de uso associados às chaves de API, com limite de taxa, rajada e cota por parceiro
B) Um autorizador do Lambda que conte as chamadas de cada parceiro no DynamoDB
C) Um cache no estágio da API, com tempo de vida curto e chave por parceiro
D) Um limite de taxa único no estágio da API, menor que a capacidade do backend

## 19 (marque 2)
Uma API recebe eventos de telemetria pelo API Gateway e uma função Lambda apenas os grava em uma fila SQS, sem transformação. Nos picos, a função sofre controle de utilização e os clientes recebem erros. A empresa quer reduzir componentes e aceitar os picos. Quais duas ações fazem isso? Escolha duas.
A) Configurar uma integração de serviço da AWS no API Gateway que envie a requisição direto ao SQS
B) Trocar a fila padrão por uma fila FIFO com um só grupo de mensagens
C) Aumentar a memória da função Lambda para que ela termine mais rápido
D) Ativar o cache do estágio do API Gateway para as requisições de gravação que chegam durante os picos
E) Conceder ao API Gateway uma função do IAM com permissão `sqs:SendMessage` na fila

## 20 (marque 1)
Uma função Lambda consome uma fila SQS e chama um sistema legado que suporta no máximo 20 conexões simultâneas. Em picos, a função abre centenas de execuções e derruba o legado. As mensagens podem esperar na fila. Qual ajuste limita a concorrência só dessa integração, sem provocar controle de utilização na função?
A) Diminuir o tempo limite de visibilidade das mensagens da fila
B) Reduzir o tamanho do lote do mapeamento para uma mensagem por vez
C) Definir a concorrência provisionada da função como 20 execuções
D) Definir a concorrência máxima do mapeamento da origem de eventos do SQS como 20

## 21 (marque 1)
Um tópico SNS invoca de forma assíncrona uma função Lambda. Quando ela falha em todas as tentativas, o evento se perde. A equipe quer guardar o evento junto com o motivo do erro, para tratar depois, sem mudar o código da função. O que configurar?
A) Uma concorrência reservada maior para a função
B) Um número maior de novas tentativas assíncronas na configuração da função, até dez
C) Um alarme do CloudWatch na métrica `Errors` da função, com aviso por e-mail
D) Um destino em caso de falha na função, apontando para uma fila SQS

## 22 (marque 1)
Um sistema envia exames de imagem de 80 MB para processamento assíncrono. A equipe quer usar o Amazon SQS para desacoplar as etapas, mas as mensagens são rejeitadas pelo tamanho. Qual é a forma recomendada de resolver?
A) Dividir o exame em partes de 1 MiB e enviá-las em sequência para uma fila padrão, com a remontagem feita no consumidor
B) Trocar a fila por um tópico do Amazon SNS com entrega ao processador
C) Solicitar em Service Quotas o aumento do tamanho máximo da mensagem do SQS
D) Gravar o exame no Amazon S3 e enviar na mensagem apenas a referência ao objeto

## 23 (marque 1)
Cada vídeo gravado no prefixo `entrada/` de um bucket S3 precisa acionar três processos independentes: uma função Lambda, um fluxo do Step Functions e uma fila SQS. A configuração de notificações do bucket recusa regras repetidas para o mesmo evento e prefixo. Qual é a solução mais simples?
A) Usar a replicação do S3 para outros dois buckets e configurar em cada um deles uma notificação separada para o seu processo
B) Criar três cópias do vídeo em prefixos distintos, cada uma com sua notificação
C) Ativar o envio de eventos do bucket ao Amazon EventBridge e criar uma regra com os três destinos
D) Configurar uma notificação do bucket para a fila SQS e fazer os três processos lerem dela

## 24 (marque 1)
Um aplicativo de leilão precisa enviar cada novo lance aos participantes conectados no navegador em menos de um segundo. Hoje os navegadores consultam uma API REST a cada segundo, e quase todas as respostas vêm vazias. A equipe quer uma solução sem servidores. O que adotar?
A) Uma API HTTP no Amazon API Gateway com cache de um segundo na frente das funções Lambda
B) Uma API WebSocket no Amazon API Gateway, com funções Lambda e os IDs de conexão no DynamoDB
C) Um servidor WebSocket próprio em instâncias EC2 atrás de um balanceador
D) Uma fila SQS por participante, lida pelo navegador com sondagem longa

## 25 (marque 1)
Um consumidor lê uma fila SQS padrão e credita pontos de fidelidade. Auditores acharam clientes com crédito em dobro, embora o tempo de visibilidade esteja correto. A vazão da fila padrão precisa ser mantida. Como evitar o crédito duplicado?
A) Gravar o ID da transação no DynamoDB com escrita condicional, na mesma transação que credita os pontos
B) Fazer cada consumidor manter em memória local a lista dos IDs já processados e consultá-la antes de cada crédito
C) Apagar a mensagem da fila antes de creditar os pontos
D) Ativar uma fila de mensagens mortas com limite de um recebimento

## 26 (marque 1)
Uma equipe vai criar o backend de um aplicativo móvel que busca, em uma só chamada, dados do DynamoDB, do Aurora e de uma API HTTP. As telas devem receber atualizações em tempo real, e cada tela pede campos diferentes. A equipe quer um serviço gerenciado. Qual escolher?
A) AWS AppSync, com uma API GraphQL, resolvedores por origem de dados e assinaturas
B) Amazon CloudFront, com uma origem para cada fonte de dados
C) Amazon API Gateway, com uma API REST e um recurso para cada origem de dados
D) Application Load Balancer, com regras de caminho para uma função Lambda por tela do aplicativo e agregação feita em código

## 27 (marque 2)
Uma loja virtual roda em um grupo de Auto Scaling atrás de um Application Load Balancer. O carrinho fica na memória de cada instância e, a cada redução do grupo, clientes perdem o carrinho. Quais duas opções tornam a camada web sem estado? Escolha duas.
A) Aumentar o atraso de cancelamento de registro do balanceador para uma hora
B) Guardar a sessão em um cluster do Amazon ElastiCache compartilhado pelas instâncias
C) Guardar a sessão em uma tabela do Amazon DynamoDB com TTL para expirar carrinhos
D) Ativar a persistência de sessão por cookie no grupo de destino do balanceador
E) Gravar a sessão no volume de armazenamento de instância de cada servidor, com cópia para outro disco local

## 28 (marque 1)
Uma API em instâncias EC2 tem carga que sobe e desce sem padrão fixo ao longo do dia. A equipe quer manter a CPU média perto de 50%, sem calcular degraus nem administrar alarmes. Qual política de Auto Scaling usar?
A) Uma política de escalonamento em etapas com cinco faixas de CPU e um alarme para cada sentido
B) Uma ação agendada que aumente o grupo em horário comercial
C) Uma política de rastreamento de destino com a métrica de CPU média em 50%
D) Uma política simples que adicione uma instância acima de 50% de CPU

## 29 (marque 1)
Um sistema de ponto eletrônico recebe dez vezes mais acessos nos dias úteis entre 7h50 e 8h15. A política reativa só adiciona instâncias às 8h05, quando os usuários já veem lentidão. O horário nunca muda. Qual é a correção mais direta?
A) Reduzir o período de resfriamento do grupo para zero segundo
B) Manter o ano inteiro, dia e noite, a capacidade mínima do grupo igual à do pico da manhã
C) Criar uma ação agendada que eleve a capacidade mínima antes das 7h50 e a reduza depois
D) Trocar as instâncias por um tipo maior, com mais vCPUs e memória

## 30 (marque 1)
Uma aplicação tem ciclos diários e semanais de carga que mudam um pouco a cada mês. As instâncias levam 12 minutos para ficar prontas, e o escalonamento reativo sempre chega tarde. A equipe não quer revisar horários manualmente. O que adicionar?
A) Uma política de rastreamento de destino com alvo de CPU de 80%
B) Uma política de escalonamento preditivo no modo de previsão e escalonamento
C) Uma ação agendada para cada hora do dia, revista todo mês pela equipe com base nos relatórios de uso
D) Uma política em etapas com alarme de um minuto

## 31 (marque 1)
Instâncias de um grupo de Auto Scaling carregam 40 GB de dados de referência ao iniciar, o que leva 15 minutos. Os picos são imprevisíveis e precisam de capacidade em cerca de 1 minuto. Manter tudo ligado é caro demais. Qual recurso atende?
A) Um warm pool com instâncias já inicializadas e mantidas no estado parado
B) Um grupo com instâncias Spot de vários tipos, em lotes grandes
C) Uma reserva de capacidade sob demanda para o tamanho do pico
D) Um escalonamento preditivo com base nos últimos 14 dias de uso

## 32 (marque 1)
Uma empresa empacotou seis serviços web em imagens Docker. Ela quer executá-los com escalabilidade e alta disponibilidade, sem administrar servidores, sistema operacional nem o plano de controle do Kubernetes. Qual opção escolher?
A) Amazon ECS com AWS Fargate, em sub-redes de várias zonas
B) Amazon ECS com instâncias EC2 em um grupo de Auto Scaling
C) Amazon EKS com grupos de nós gerenciados em três zonas
D) Docker Compose em uma instância EC2 grande com recuperação automática

## 33 (marque 1)
Uma empresa opera contêineres com Kubernetes no próprio data center, com dezenas de manifestos, charts do Helm e operadores. Ela quer levar as cargas para a AWS reaproveitando tudo isso e deixar de cuidar do plano de controle. Qual serviço indicar?
A) Amazon Elastic Container Service (Amazon ECS)
B) Amazon Elastic Kubernetes Service (Amazon EKS)
C) AWS Lambda com imagens de contêiner publicadas no Amazon ECR
D) Kubernetes instalado com `kubeadm` em instâncias do EC2

## 34 (marque 1)
Um serviço do Amazon ECS roda em instâncias EC2. O escalonamento automático do serviço pede mais tarefas no pico, mas elas ficam no estado `PENDING` ou não são posicionadas por falta de CPU e memória nas instâncias. O que resolve mantendo o uso de EC2?
A) Um provedor de capacidade ligado ao grupo de Auto Scaling, com escalonamento gerenciado
B) Uma política de CPU no grupo de Auto Scaling com alvo de 90%
C) Um aumento da contagem máxima de tarefas do serviço
D) Uma estratégia de posicionamento `binpack` por memória no serviço

## 35 (marque 1)
Uma empresa dividiu um monólito em três microsserviços HTTP: `/catalogo`, `/pedidos` e `/contas`, cada um em seu grupo de instâncias. Ela quer um único nome de domínio e um só balanceador, encaminhando pelo caminho da URL. O que usar?
A) Um registro ponderado do Route 53 com um peso para cada microsserviço
B) Um Network Load Balancer com um listener para cada microsserviço
C) Um Application Load Balancer com regras de caminho para três grupos de destino
D) Um Gateway Load Balancer com um endpoint para cada microsserviço, na mesma VPC

## 36 (marque 1)
Um sistema financeiro recebe conexões TCP persistentes, não HTTP, de clientes que liberam apenas endereços IP fixos no firewall. O serviço precisa atender milhões de conexões com latência muito baixa, em instâncias de duas zonas na mesma região. Qual solução usar?
A) Um Application Load Balancer com um IP elástico em cada zona de disponibilidade
B) Um registro de resposta múltipla do Route 53 com os IPs públicos de todas as instâncias
C) Um Network Load Balancer com um IP elástico em cada zona de disponibilidade
D) Uma distribuição do Amazon CloudFront na frente das instâncias

## 37 (marque 1)
Uma empresa precisa passar todo o tráfego de entrada e saída de várias VPCs por firewalls de um fornecedor terceirizado, que rodam em instâncias EC2. A frota deve escalar e trocar dispositivos com falha de forma transparente, preservando os pacotes originais. O que usar?
A) Uma rota padrão de cada VPC para a interface de rede de um firewall ativo
B) Um Application Load Balancer interno na frente dos firewalls
C) Um Gateway Load Balancer com endpoints nas VPCs e rotas que apontem para eles
D) Um emparelhamento entre todas as VPCs e a VPC dos firewalls

## 38 (marque 1)
Um portal de notícias em uma única região atende leitores de vários países. As páginas demoram fora do continente, e reportagens virais derrubam os servidores. O conteúdo muda a cada poucos minutos. Qual mudança melhora a latência e protege a origem com menos esforço?
A) Replicar toda a aplicação em cinco regiões, com roteamento por latência e bancos sincronizados entre elas
B) Trocar as instâncias por tipos com maior largura de banda
C) Colocar uma distribuição do CloudFront na frente do balanceador, com TTL de poucos minutos
D) Colocar o AWS Global Accelerator na frente do balanceador

## 39 (marque 1)
Um jogo multijogador usa UDP e roda em duas regiões atrás de Network Load Balancers. Os jogadores reclamam de oscilação, e o failover por DNS demora porque os aparelhos guardam o endereço. A empresa quer IPs fixos e desvio rápido entre regiões. O que adotar?
A) AWS Transit Gateway, com emparelhamento entre as duas regiões e rotas estáticas para cada balanceador
B) Amazon CloudFront, com um grupo de origens que cubra as duas regiões
C) AWS Global Accelerator, com um grupo de endpoints para cada região
D) Amazon Route 53, com roteamento por latência e TTL de 10 segundos

## 40 (marque 1)
Uma aplicação lê fichas de produtos de um Amazon RDS sobrecarregado. Só 5% dos produtos concentram as leituras, a ficha muda poucas vezes ao dia e dados com alguns minutos de atraso são aceitáveis. A equipe quer usar pouca memória de cache. Qual estratégia seguir?
A) Gravação direta no ElastiCache de todos os produtos a cada alteração, sem expiração
B) Carregamento sob demanda no ElastiCache, com um TTL de alguns minutos
C) Carga completa do catálogo no ElastiCache a cada noite, sem TTL
D) Cache na memória local de cada instância, sem expiração

## 41 (marque 1)
Um aplicativo lê os mesmos itens de uma tabela do DynamoDB milhares de vezes por segundo, com leituras eventualmente consistentes. A empresa quer resposta em microssegundos, sem criar lógica de cache no código, que já usa as operações do DynamoDB. O que adicionar?
A) Um índice secundário global com os atributos mais lidos
B) Uma tabela global do DynamoDB com réplica em outra região
C) Um cluster do ElastiCache para Valkey com carregamento sob demanda
D) Um cluster do DynamoDB Accelerator (DAX) com nós em várias zonas

## 42 (marque 1)
Um banco Amazon RDS for PostgreSQL Multi-AZ, com uma instância em espera, atende o sistema de vendas. Relatórios pesados de fim de mês deixam as vendas lentas. Os relatórios aceitam segundos de atraso. O que fazer?
A) Ativar o RDS Proxy e direcionar os relatórios para o endpoint do proxy
B) Direcionar os relatórios para a instância em espera do Multi-AZ
C) Criar uma réplica de leitura e direcionar os relatórios para o endpoint dela
D) Aumentar o período de retenção dos backups automáticos e gerar os relatórios a partir deles

## 43 (marque 2)
Um cluster do Amazon Aurora MySQL atende um aplicativo com leituras que variam de 1 a 12 vezes no dia. A equipe quer que a quantidade de leitores acompanhe a demanda e que a aplicação não precise conhecer cada instância. Quais duas configurações usar? Escolha duas.
A) O endpoint do cluster na aplicação, para leituras e gravações
B) O endpoint de instância de cada réplica, em uma lista na aplicação
C) O endpoint de leitura do cluster na aplicação, para as conexões somente leitura
D) Uma réplica de leitura entre regiões, promovida automaticamente sempre que a carga de leitura aumentar
E) O Auto Scaling do Aurora, com alvo de CPU média ou de conexões nas réplicas

## 44 (marque 1)
Uma startup vai lançar um aplicativo com uma tabela do DynamoDB. Não há histórico de tráfego, a carga pode ficar em zero por horas e explodir após uma campanha, e a equipe não quer planejar capacidade. Qual configuração escolher?
A) Modo provisionado com capacidade reservada de um ano
B) Modo provisionado com um cluster do DAX na frente da tabela
C) Modo provisionado com escalonamento automático e alvo de 70%
D) Modo de capacidade sob demanda na tabela

## 45 (marque 1)
Servidores Linux em três zonas de disponibilidade precisam ler e gravar ao mesmo tempo os mesmos arquivos de mídia por meio de um sistema de arquivos POSIX. O volume de dados cresce sem previsão. Qual armazenamento usar?
A) Um volume de armazenamento de instância por servidor, sincronizado por `rsync`
B) Um bucket do Amazon S3 acessado pela API em cada servidor
C) Um volume do Amazon EBS com Multi-Attach, anexado às instâncias das três zonas
D) Um sistema de arquivos Amazon EFS Regional, com um destino de montagem em cada zona

## 46 (marque 1)
Uma aplicação Windows usa um compartilhamento SMB com permissões do Active Directory. Ao migrar para a AWS, o compartilhamento precisa continuar disponível se uma zona falhar, sem que a equipe administre servidores de arquivos. O que escolher?
A) Amazon FSx for Windows File Server com implantação Single-AZ e backups diários
B) Duas instâncias EC2 com Windows Server e replicação DFS mantida pela equipe em zonas distintas
C) Amazon FSx for Windows File Server com implantação Multi-AZ
D) Amazon EFS Regional montado nas instâncias Windows com o cliente NFS do sistema

## 47 (marque 1)
Parceiros enviam arquivos diários por SFTP para um servidor EC2 único, que já falhou duas vezes. Eles não podem mudar o protocolo nem os scripts. A empresa quer os arquivos no Amazon S3 e nenhum servidor para manter. O que adotar?
A) Um AWS Storage Gateway do tipo S3 File Gateway publicado na internet para os parceiros
B) Um servidor do AWS Transfer Family com SFTP, tendo o bucket S3 como armazenamento
C) Uma URL pré-assinada do S3 enviada por dia a cada parceiro
D) Um segundo servidor SFTP em EC2, com balanceador e cópia por script para o S3

## 48 (marque 1)
Várias aplicações guardam a senha do banco Amazon RDS em arquivos de configuração. Cada troca de senha exige nova implantação e causa parada. A empresa quer rotação automática e aplicações desacopladas da credencial. Qual solução atende com menos esforço?
A) Guardar a credencial em variáveis de ambiente cifradas com o AWS KMS
B) Guardar a credencial em um objeto cifrado no S3, com versionamento ativado
C) Guardar a credencial no Parameter Store como `SecureString` e trocá-la todo mês
D) Guardar a credencial no AWS Secrets Manager com rotação automática e buscá-la em tempo de execução

## 49 (marque 2)
Uma empresa vai colocar em contêineres no Amazon ECS com Fargate uma aplicação que hoje grava envios de usuários em `/var/app/uploads` e registra eventos em arquivos locais. As tarefas serão substituídas com frequência. Quais duas mudanças evitam perda de dados? Escolha duas.
A) Aumentar o armazenamento temporário da tarefa para 200 GiB
B) Escrever os logs na saída padrão e enviá-los ao CloudWatch Logs pelo driver `awslogs`
C) Definir uma única tarefa no serviço, sem escalonamento
D) Gravar os envios dos usuários no Amazon S3 ou em um volume do Amazon EFS
E) Gravar os envios na camada gravável da imagem e publicar uma nova versão no Amazon ECR a cada dia

## 50 (marque 1)
Um laboratório executa toda noite de 500 a 5 mil simulações em contêiner. Cada uma leva cerca de 4 horas, usa 16 vCPUs, pode ser reiniciada e algumas dependem do fim de outras. A equipe não quer construir filas nem controlar servidores. Qual serviço usar?
A) Amazon EC2, com um grupo de Auto Scaling e um script próprio que distribua as simulações entre as instâncias
B) AWS Lambda, com uma função por simulação empacotada como imagem de contêiner
C) AWS Batch, com um ambiente de computação gerenciado e dependências entre jobs
D) Amazon ECS, com um serviço de 5 mil tarefas em execução contínua

## 51 (marque 1)
Um banco comercial instalado em uma instância EC2 só aceita um nó gravador e tem 90% de CPU em gravações. O software não suporta fragmentação nem vários gravadores, e a troca de produto está fora de questão. Uma parada curta é aceita. Como aumentar a capacidade?
A) Adicionar réplicas de leitura e enviar a elas metade das gravações da aplicação
B) Escalar horizontalmente: criar um grupo de Auto Scaling com o banco em quatro instâncias
C) Colocar um Network Load Balancer na frente da instância do banco
D) Escalar verticalmente: parar a instância, mudar para um tipo maior e iniciá-la

## 52 (marque 1)
Vinte microsserviços no Amazon ECS se chamam por endereços IP gravados em configuração. A cada implantação, os IPs das tarefas mudam e as chamadas falham. A equipe quer nomes estáveis, balanceamento entre tarefas e métricas de tráfego, sem um balanceador por serviço. O que usar?
A) Um Application Load Balancer interno para cada um dos vinte serviços, com um registro no Route 53
B) Um IP elástico associado a cada tarefa dos serviços
C) O Amazon ECS Service Connect, com um namespace compartilhado pelos serviços
D) Um arquivo de hosts no S3, baixado pelas tarefas ao iniciar

## 53 (marque 1)
Uma aplicação precisa de pelo menos 6 instâncias EC2 em serviço o tempo todo, mesmo no instante em que uma zona de disponibilidade inteira falhar, sem esperar o lançamento de novas instâncias. Qual distribuição atende com o menor custo?
A) Nove instâncias, sendo três em cada uma de três zonas de disponibilidade
B) Oito instâncias, sendo quatro em cada uma de duas zonas de disponibilidade
C) Doze instâncias, sendo seis em cada uma de duas zonas de disponibilidade
D) Seis instâncias, sendo duas em cada uma de três zonas de disponibilidade

## 54 (marque 1)
Instâncias de um grupo de Auto Scaling ficam ligadas, mas o processo web trava e o Application Load Balancer as marca como não íntegras. O grupo não as substitui, e a capacidade útil diminui aos poucos. O que ajustar?
A) Reduzir o intervalo da verificação de integridade no grupo de destino
B) Ativar o monitoramento detalhado das instâncias no CloudWatch
C) Ativar o balanceamento entre zonas no Application Load Balancer
D) Ativar no grupo de Auto Scaling as verificações de integridade do Elastic Load Balancing

## 55 (marque 1)
Um sistema de folha de pagamento usa um Amazon RDS for Oracle em uma única zona. A empresa exige que a falha da instância ou da zona não cause perda de transações confirmadas e que a recuperação seja automática, sem mudar a aplicação. O que fazer?
A) Criar uma réplica de leitura em outra zona e promovê-la em caso de falha
B) Converter o banco em uma implantação Multi-AZ com instância em espera
C) Reduzir o intervalo entre snapshots manuais para uma hora
D) Ativar a exclusão protegida e o crescimento automático do armazenamento

## 56 (marque 1)
Um banco Amazon RDS for MySQL precisa de failover automático entre zonas, menor latência de gravação que a do Multi-AZ com uma instância em espera e capacidade extra para leituras. A empresa quer continuar no RDS, sem ir para o Aurora. Qual implantação escolher?
A) Um cluster de banco de dados Multi-AZ, com um gravador e dois leitores em três zonas
B) Uma instância em uma zona com armazenamento de IOPS provisionadas e backups a cada cinco minutos
C) Uma instância de banco de dados Multi-AZ, com as leituras enviadas à instância em espera
D) Uma instância em uma zona, com duas réplicas de leitura em outras zonas

## 57 (marque 1)
Centenas de funções Lambda abrem conexões curtas com um Amazon RDS for PostgreSQL Multi-AZ. O banco chega ao limite de conexões nos picos e, durante um failover, a aplicação fica muito tempo com erros. O que resolve os dois problemas com pouca mudança no código?
A) Colocar o Amazon RDS Proxy entre as funções e o banco e trocar o endpoint
B) Abrir a conexão dentro do manipulador e fechá-la ao final de cada invocação
C) Aumentar o parâmetro `max_connections` e o tamanho da instância
D) Criar duas réplicas de leitura e distribuir as funções entre elas

## 58 (marque 1)
Um cluster do Amazon Aurora tem só a instância gravadora. Em uma falha, o Aurora precisou criar outra instância e o sistema parou por vários minutos. A empresa quer reduzir essa parada e controlar qual instância assume. O que fazer?
A) Aumentar o número de cópias do volume do cluster de seis para nove
B) Criar uma réplica do Aurora em outra zona e definir a sua prioridade de failover
C) Ativar o retrocesso (backtrack) do cluster com janela de 24 horas
D) Restaurar todo dia um snapshot em um segundo cluster de reserva

## 59 (marque 2)
Uma VPC tem sub-redes privadas em duas zonas. Um único gateway NAT zonal, na zona A, atende ambas. Quando a zona A falhou, os servidores da zona B também perderam o acesso à internet. A empresa padronizou gateways NAT zonais. Quais duas ações corrigem o problema? Escolha duas.
A) Associar à sub-rede privada da zona B uma tabela de rotas que aponte para o gateway dessa zona
B) Criar um segundo gateway NAT na mesma sub-rede pública da zona A
C) Criar um gateway NAT em uma sub-rede pública da zona B
D) Apontar a rota padrão da sub-rede privada da zona B para o gateway da internet
E) Associar um segundo IP elástico ao gateway NAT da zona A

## 60 (marque 1)
Uma empresa expande com frequência suas cargas para novas zonas de disponibilidade e sempre esquece de criar o gateway NAT e as rotas da nova zona. Ela só precisa de saída para a internet, sem NAT privado, e quer alta disponibilidade com o mínimo de configuração. O que usar?
A) Uma instância NAT em um grupo de Auto Scaling de tamanho 1
B) Um gateway NAT de disponibilidade regional, com uma só rota
C) Um gateway da internet somente de saída, com rota para `0.0.0.0/0`
D) Um gateway NAT zonal em cada zona, com rotas criadas por zona

## 61 (marque 1)
Um site institucional roda em um Application Load Balancer em uma região. Quando ele fica fora do ar, a empresa quer mostrar automaticamente uma página estática de aviso, no mesmo domínio e com custo mínimo. Qual configuração usar?
A) Registros ponderados no Route 53, com 99% para o balanceador e 1% para o site no S3
B) Um registro simples no Route 53, trocado à mão quando o site cair
C) Registros de latência no Route 53, com uma cópia do site em outra região
D) Registros de failover no Route 53, com o balanceador como primário e um site estático no S3 como secundário

## 62 (marque 2)
Uma API roda de forma ativa em duas regiões, cada uma com seu Application Load Balancer. Os usuários devem ser atendidos pela região com menor latência e, se ela falhar, ir para a outra sem intervenção. Quais duas configurações do Route 53 são necessárias? Escolha duas.
A) Um TTL de 24 horas nos registros, para reduzir as consultas ao DNS
B) A opção de avaliar a integridade do destino ativada em cada registro
C) Registros com política simples e os dois balanceadores no mesmo valor
D) Registros de alias com política de latência, um para cada região
E) Registros com política de failover, um primário e outro secundário

## 63 (marque 1)
Uma empresa quer failover de DNS no Route 53 para um banco de dados em sub-rede privada, sem IP público. Os verificadores do Route 53 não alcançam o banco. A empresa não quer expô-lo à internet. Como fornecer a informação de integridade?
A) Associar a zona hospedada privada à VPC em que os verificadores são executados
B) Criar uma verificação de integridade que aponte para o IP privado do banco
C) Criar uma verificação de integridade baseada em um alarme do CloudWatch sobre o banco
D) Liberar no grupo de segurança do banco os intervalos de IP dos verificadores do Route 53

## 64 (marque 1)
Um cluster do ElastiCache para Valkey, com modo cluster desativado, tem só o nó primário. Quando ele falhou, o cache voltou vazio e o banco sofreu com a carga. A empresa quer que o cache siga no ar, com os dados quase completos, se um nó ou uma zona falhar. O que configurar?
A) Um nó primário maior, com mais memória e rede
B) Um TTL mais longo em todas as chaves do cache
C) Um snapshot diário do cluster gravado no Amazon S3
D) Uma réplica em outra zona, com Multi-AZ e failover automático ativados

## 65 (marque 1)
Uma empresa usa um sistema de arquivos Amazon EFS One Zone para contratos digitalizados que não podem ser refeitos. A auditoria exige que os arquivos fiquem acessíveis e sem perda se uma zona de disponibilidade for destruída. Qual mudança atende melhor?
A) Migrar os dados para um sistema de arquivos EFS do tipo Regional
B) Trocar o modo de vazão do sistema atual de intermitente para elástico
C) Mover os arquivos antigos para a classe de acesso infrequente do sistema atual
D) Criar destinos de montagem adicionais do sistema atual em outras zonas

## 66 (marque 1)
Uma aplicação roda em uma instância EC2 com dados em um volume do Amazon EBS. A zona de disponibilidade ficou indisponível, e a equipe não conseguiu anexar o volume a uma instância de outra zona. Que preparação permite recuperar os dados em outra zona, com perda de no máximo 1 hora e pouco trabalho?
A) Uma política do Amazon Data Lifecycle Manager que crie snapshots do volume a cada hora
B) Um volume `io2` com Multi-Attach, anexado a instâncias de duas zonas
C) Um arranjo RAID 1 com dois volumes do EBS na mesma instância
D) Uma cópia dos arquivos a cada hora para o armazenamento de instância local

## 67 (marque 1)
Um escritório guarda no S3 gravações originais de audiências, acessadas uma ou duas vezes por ano, mas com entrega imediata quando pedidas. Não existe outra cópia, e a perda de uma zona não pode afetar os arquivos. Alguém sugeriu a classe One Zone-IA. Qual classe atende com baixo custo de armazenamento?
A) S3 Glacier Deep Archive
B) S3 Standard
C) S3 One Zone-Infrequent Access
D) S3 Glacier Instant Retrieval

## 68 (marque 2)
Um script com defeito sobrescreveu 30 mil objetos em um bucket S3, e os originais se perderam. A empresa quer desfazer sobrescritas e exclusões acidentais no futuro, sem guardar versões antigas para sempre. Quais duas configurações usar? Escolha duas.
A) Uma regra de ciclo de vida que expire versões não atuais após um prazo definido
B) A classe S3 Intelligent-Tiering para todos os objetos
C) O versionamento do bucket
D) O registro em log de acesso ao servidor do bucket
E) A replicação para outro bucket da mesma região, sem versionamento

## 69 (marque 1)
Uma empresa liga seu data center à AWS por uma única conexão do AWS Direct Connect. Ela quer uma alternativa para quando o link cair, aceita desempenho menor nesse período e precisa gastar o mínimo. O que implementar?
A) Um gateway do Direct Connect associado a VPCs em duas regiões
B) Uma segunda conexão do Direct Connect em outro local, com outro fornecedor
C) Uma VPN Site-to-Site pela internet como caminho reserva, com roteamento BGP
D) Uma segunda interface virtual privada na mesma conexão do Direct Connect

## 70 (marque 1)
Um banco tem cargas críticas que dependem do AWS Direct Connect e não podem usar a internet como reserva. Ele exige tolerância à falha de um dispositivo e à de um local inteiro do Direct Connect, mantendo redundância mesmo após perder um local. Qual desenho atende?
A) Duas conexões no mesmo local do Direct Connect, em um grupo de agregação de links
B) Quatro interfaces virtuais em uma única conexão dedicada de 100 Gbps
C) Duas conexões, em dispositivos distintos, em cada um de dois locais
D) Uma conexão em cada um de dois locais do Direct Connect

## 71 (marque 1)
Uma filial usa uma VPN Site-to-Site com os dois túneis configurados em um único roteador local. O roteador queimou e a filial ficou isolada por um dia. Qual mudança elimina esse ponto único de falha?
A) Ativar a aceleração da VPN com o AWS Global Accelerator
B) Instalar um segundo roteador, com gateway do cliente e conexão VPN próprios
C) Trocar o gateway privado virtual por um gateway de trânsito no lado da AWS
D) Criar uma segunda conexão VPN usando o mesmo gateway do cliente e o mesmo roteador

## 72 (marque 2)
Um software legado só pode ter uma instância ativa por vez e grava em uma pasta local do Linux. O código não pode mudar. A empresa quer que ele volte sozinho em poucos minutos, com os dados, mesmo que a zona de disponibilidade falhe. Quais duas mudanças atendem? Escolha duas.
A) Executar o software em um grupo de Auto Scaling de tamanho 1 com sub-redes em várias zonas
B) Montar um sistema de arquivos Amazon EFS Regional na pasta usada pelo software
C) Ativar a recuperação automática do EC2 em uma instância fora de qualquer grupo
D) Executar o software em um grupo de Auto Scaling com mínimo de 2 em duas zonas
E) Manter a pasta em um volume do Amazon EBS que não seja excluído com a instância

## 73 (marque 1)
Um cluster ativo e passivo de três instâncias EC2 críticas fica em uma zona por causa de um requisito de latência. Uma falha de hardware derrubou duas ao mesmo tempo, pois compartilhavam o mesmo rack. Como reduzir esse risco sem mudar de zona?
A) Usar três instâncias maiores, com otimização para EBS
B) Usar um host dedicado para as três instâncias
C) Usar um grupo de posicionamento do tipo cluster
D) Usar um grupo de posicionamento do tipo distribuído (spread)

## 74 (marque 1)
Clientes de uma loja recebem comentários de texto em português pelo site. A empresa quer saber quais são negativos assim que chegam, sem equipe de ciência de dados. Se a análise falhar, o comentário não pode se perder. Qual arquitetura atende?
A) O site chama o Amazon Comprehend na própria requisição e descarta o comentário se houver erro
B) O site grava em uma fila SQS, e uma função Lambda a lê e chama o Amazon Comprehend
C) O site grava em uma fila SQS, e uma função Lambda lê a fila e chama o Amazon Polly
D) O site grava no S3, e a empresa treina um modelo próprio no Amazon SageMaker AI

## 75 (marque 1)
Toda vez que o grupo de Auto Scaling reduz instâncias, alguns usuários veem erros em envios de arquivo que duram até 4 minutos. As instâncias estão atrás de um Application Load Balancer, e o atraso de cancelamento de registro foi reduzido para 30 segundos. O que corrigir?
A) Ativar a persistência de sessão com duração de 4 minutos no grupo de destino
B) Aumentar o atraso de cancelamento de registro do grupo de destino para mais de 4 minutos
C) Aumentar o limite de instâncias máximas do grupo de Auto Scaling
D) Reduzir o número de verificações para considerar a instância não íntegra

## 76 (marque 1)
Antes de uma instância de um grupo de Auto Scaling ser encerrada, um agente precisa enviar ao S3 os últimos arquivos de auditoria, o que leva 2 minutos. Hoje as instâncias somem antes do envio. Qual recurso garante esse tempo?
A) Um script de dados do usuário que faça o envio
B) Uma proteção contra redução em todas as instâncias do grupo
C) Um gancho de ciclo de vida na transição de encerramento do grupo
D) Um período de resfriamento de 2 minutos no grupo

## 77 (marque 2)
Uma equipe corrige servidores em produção conectando-se a cada um, e hoje não há dois iguais. Ela quer adotar infraestrutura imutável no grupo de Auto Scaling, trocando servidores aos poucos e mantendo 90% da capacidade. Quais duas ações formam essa prática? Escolha duas.
A) Criar um snapshot de cada servidor antes de alterá-lo
B) Guardar em uma planilha as alterações manuais de cada servidor
C) Gerar uma nova AMI a cada mudança com o EC2 Image Builder e referenciá-la no modelo de execução
D) Iniciar uma atualização de instâncias do grupo com porcentagem mínima íntegra de 90%
E) Aplicar os pacotes nos servidores ativos com o Run Command do Systems Manager

## 78 (marque 1)
Um ambiente foi criado por uma pilha do AWS CloudFormation. Durante um incidente, alguém alterou grupos de segurança pelo console, e o ambiente de recuperação criado com o mesmo modelo se comportou de outra forma. Como descobrir quais recursos da pilha diferem do modelo?
A) Criar um conjunto de alterações padrão com o mesmo modelo da pilha
B) Consultar as saídas exportadas da pilha
C) Executar a detecção de desvios na pilha do CloudFormation
D) Validar o modelo com `aws cloudformation validate-template`

## 79 (marque 1)
Um sistema interno de arquivo morto precisa de um plano para a perda de uma região. A empresa aceita ficar 24 horas sem o sistema e perder até 12 horas de dados, e quer pagar o mínimo possível. Qual estratégia de recuperação de desastres escolher?
A) Luz piloto, com o banco replicado e ligado o tempo todo na outra região
B) Ativo em duas regiões, com tráfego dividido entre elas
C) Backup e restauração, com cópias na outra região a cada 6 horas e infraestrutura como código
D) Espera ativa, com uma versão reduzida do ambiente na outra região

## 80 (marque 1)
Uma aplicação de três camadas tem RPO de poucos minutos e RTO de 1 hora em caso de perda da região. A empresa quer replicar os dados continuamente, mas não quer pagar por servidores de aplicação ligados na região de recuperação. Qual estratégia corresponde a isso?
A) Luz piloto: banco replicado e ativo, com servidores criados só no momento do desastre
B) Espera ativa: banco replicado e todas as camadas em tamanho reduzido
C) Ativo em duas regiões: todas as camadas em tamanho total nas duas
D) Backup e restauração: snapshots diários copiados para a outra região

## 81 (marque 1)
Uma plataforma de pagamentos precisa voltar a atender em até 5 minutos se a região principal cair. A região de recuperação deve aceitar requisições de imediato, ainda que com menos capacidade, e crescer em seguida. Manter dois ambientes em tamanho total está fora do orçamento. Qual estratégia usar?
A) Ativo em várias regiões (multi-site active/active)
B) Luz piloto (pilot light)
C) Backup e restauração (backup and restore)
D) Espera ativa (warm standby)

## 82 (marque 1)
Um aplicativo de listas de tarefas tem usuários nas Américas e na Europa. Ele deve ler e gravar na região mais próxima e continuar gravando se uma região inteira falhar, sem promoção de banco. Conflitos raros podem ficar com a última gravação. Qual camada de dados usar?
A) Tabelas globais do DynamoDB, com réplicas nas duas regiões
B) Amazon Aurora Global Database, com o cluster secundário na Europa
C) Amazon ElastiCache com Global Datastore, com o cluster secundário na Europa
D) Amazon RDS for MySQL, com réplica de leitura na Europa

## 83 (marque 1)
Um sistema de reservas usa o Amazon Aurora PostgreSQL. Em caso de desastre regional, o negócio aceita perder cerca de 1 segundo de dados e precisa voltar a gravar em poucos minutos em outra região. Qual solução atende com impacto mínimo no desempenho do banco principal?
A) Snapshots do cluster copiados a cada hora para a outra região
B) Aurora Global Database, com um cluster secundário na outra região
C) Exportações do banco para um bucket S3 com replicação entre regiões
D) Réplicas do Aurora em três zonas da região principal

## 84 (marque 1)
Um serviço de limites de crédito usa o DynamoDB e precisa sobreviver à perda de uma região sem perder nenhuma gravação confirmada. As leituras fortemente consistentes devem refletir a gravação mais recente em qualquer região. Uma latência maior é aceita. O que configurar?
A) Uma tabela em uma região, com cópias do AWS Backup a cada hora para outra
B) Uma tabela global com consistência eventual entre regiões (MREC) em três regiões
C) Uma tabela global com consistência forte entre regiões (MRSC), distribuída por três regiões
D) Uma tabela em uma região, com recuperação a um ponto no tempo ativada

## 85 (marque 1)
Uma empresa tem 60 servidores físicos e virtuais no próprio data center, com aplicações que não podem ser alteradas. Ela quer usar a AWS como local de recuperação, com RPO de segundos e RTO de minutos, sem manter servidores equivalentes ligados. Qual serviço usar?
A) AWS Backup com o gateway de backup
B) AWS DataSync com destino no Amazon S3
C) AWS Application Migration Service
D) AWS Elastic Disaster Recovery

## 86 (marque 1)
Um Amazon RDS for PostgreSQL precisa poder ser recuperado em outra região com perda de até 15 minutos de dados. O negócio aceita algumas horas para voltar e não quer pagar por uma instância ligada na segunda região. O que configurar?
A) Uma réplica de leitura do RDS na segunda região
B) A replicação dos backups automáticos do RDS para a segunda região
C) Uma implantação Multi-AZ com a instância em espera na segunda região
D) Uma cópia diária de um snapshot manual para a segunda região

## 87 (marque 1)
Às 14h32 um analista executou um `DELETE` sem `WHERE` em um Amazon RDS for MySQL Multi-AZ com backups automáticos ativados. O erro foi notado às 15h. Como recuperar os dados com a menor perda?
A) Restaurar o último snapshot automático diário
B) Restaurar o banco para um ponto no tempo às 14h31, em uma nova instância
C) Criar uma réplica de leitura e promovê-la a banco principal
D) Forçar o failover para a instância em espera do Multi-AZ

## 88 (marque 1)
Uma falha de software grava valores errados em uma tabela do DynamoDB, e às vezes o problema só é notado dias depois. A empresa quer poder voltar a tabela a qualquer segundo das últimas semanas, sem afetar o desempenho nem criar rotinas. O que ativar?
A) Uma tabela global com réplica em outra região
B) A recuperação a um ponto no tempo (PITR) da tabela
C) O DynamoDB Streams com retenção estendida
D) Backups sob demanda disparados à mão antes de cada implantação

## 89 (marque 2)
Uma organização com 40 contas no AWS Organizations descobriu que cada equipe faz backup do seu jeito, e algumas não fazem. Ela quer regras únicas para EBS, RDS, DynamoDB e EFS, aplicadas também a contas novas, com cópia em uma conta isolada. Quais duas ações atendem com menos operação? Escolha duas.
A) Criar políticas de backup do AWS Organizations, que distribuem planos do AWS Backup às contas
B) Publicar em cada conta uma função Lambda que crie e copie snapshots
C) Configurar o Amazon Data Lifecycle Manager em cada uma das contas
D) Incluir nos planos uma ação de cópia para um cofre do AWS Backup na conta isolada
E) Aplicar uma política de controle de serviço (SCP) que obrigue as contas a fazer backup

## 90 (marque 1)
Uma norma exige que os backups fiquem guardados por 7 anos e que ninguém, nem o usuário raiz da conta, possa apagá-los ou encurtar esse prazo. Os backups são feitos com o AWS Backup. O que configurar no cofre?
A) Uma chave do AWS KMS exclusiva para cifrar o cofre, com rotação anual
B) O AWS Backup Vault Lock no modo de governança, com retenção mínima de 7 anos
C) O AWS Backup Vault Lock no modo de conformidade, com retenção mínima de 7 anos
D) Uma política de acesso do cofre que negue `backup:DeleteRecoveryPoint` a todos

## 91 (marque 2)
Um bucket S3 com 2 anos de documentos precisa ter todos os objetos, antigos e novos, em um bucket de outra região. A equipe já criou a função do IAM. Quais duas ações completam a solução com menos esforço? Escolha duas.
A) Criar uma regra de ciclo de vida que mova os objetos para o bucket de destino
B) Ativar o versionamento nos dois buckets e criar uma regra de replicação entre regiões
C) Executar um job do S3 Batch Replication para os objetos existentes
D) Baixar os objetos para uma instância EC2 e enviá-los ao outro bucket
E) Ativar o S3 Transfer Acceleration no bucket de origem

## 92 (marque 1)
Uma seguradora replica apólices de um bucket S3 para outra região. O regulador passou a exigir que as cópias fiquem prontas em até 15 minutos, com métricas que comprovem isso e aviso quando o prazo estourar. O que ativar?
A) O S3 Replication Time Control na regra de replicação
B) O S3 Transfer Acceleration nos dois buckets
C) Uma segunda regra de replicação para o mesmo destino
D) Um job diário do S3 Batch Replication com relatório de conclusão

## 93 (marque 1)
Em um ensaio de desastre, o Auto Scaling da região de recuperação parou de criar instâncias EC2 com o erro `VcpuLimitExceeded`. Na região principal, a mesma carga funciona. O que deveria ter sido feito com antecedência?
A) Igualar as cotas de serviço da região de recuperação às da principal, pelo Service Quotas
B) Copiar as AMIs e os modelos de execução para a região de recuperação
C) Aumentar o tamanho máximo do grupo de Auto Scaling na região de recuperação
D) Comprar um Compute Savings Plan que cubra a região de recuperação

## 94 (marque 1)
Uma empresa depende de instâncias EC2 de um tipo específico na região de recuperação. As cotas já foram ajustadas, mas ela teme não haver capacidade desse tipo durante um evento regional, quando muitos clientes migram juntos. O que garante a capacidade?
A) Um aumento adicional da cota de vCPUs na região de recuperação
B) Reservas de capacidade sob demanda (On-Demand Capacity Reservations) na zona desejada
C) Um EC2 Instance Savings Plan para a família de instâncias nessa região
D) Uma frota Spot com estratégia otimizada por capacidade

## 95 (marque 1)
Uma requisição passa por API Gateway, três funções Lambda e o DynamoDB. Alguns pedidos demoram 9 segundos, mas os logs de cada componente parecem normais. A equipe precisa ver em qual trecho o tempo é gasto em cada requisição. O que usar?
A) O rastreamento com o AWS X-Ray no API Gateway e nas funções
B) Os logs de fluxo da VPC com consultas no CloudWatch Logs Insights
C) O AWS CloudTrail com eventos de dados ativados
D) Um painel do CloudWatch com a duração média de cada função

## 96 (marque 2)
O contrato de uma API atrás de um Application Load Balancer promete 99,9% de requisições sem erro do servidor e resposta em até 400 ms para 99% delas. A equipe só acompanha a CPU. Quais duas medidas mostram se o contrato é cumprido? Escolha duas.
A) O percentil 99 de `TargetResponseTime`
B) A proporção de respostas 5XX, do balanceador e dos destinos, sobre `RequestCount`
C) A média de `CPUUtilization` das instâncias
D) A média de `TargetResponseTime`
E) O total de `ActiveConnectionCount`

## 97 (marque 1)
Uma empresa afirma que seu sistema suporta a perda de uma zona de disponibilidade, mas nunca testou. Ela quer provocar falhas controladas em instâncias e na rede, com interrupção automática do teste se os erros passarem do limite. O que usar?
A) AWS Fault Injection Service, com um alarme do CloudWatch como condição de parada
B) AWS Trusted Advisor, com as verificações de tolerância a falhas
C) Amazon CloudWatch Synthetics, com canários que acessam o sistema
D) AWS Config, com regras que exijam recursos em várias zonas

## 98 (marque 1)
Uma zona de disponibilidade está com latência alta, mas as verificações de integridade do Application Load Balancer ainda passam, e parte dos usuários vê lentidão. O sistema tem folga nas outras duas zonas. Como tirar o tráfego da zona afetada em minutos, de forma temporária e sem mudar a infraestrutura?
A) Encerrar todas as instâncias da zona afetada no console do EC2
B) Remover do balanceador a sub-rede da zona afetada e recolocá-la depois
C) Criar um registro ponderado no Route 53 com peso zero para a zona
D) Iniciar uma mudança de zona (zonal shift) no Amazon Application Recovery Controller

## 99 (marque 1)
Um banco tem sua aplicação em duas regiões, uma ativa e outra em espera. O failover deve ser decidido por uma pessoa, com um comando que funcione mesmo se os planos de controle da AWS estiverem degradados na região principal. Qual mecanismo usar?
A) Verificações de integridade HTTP do Route 53 com failover automático
B) Edição manual dos registros DNS na zona hospedada do Route 53
C) Atualização de uma pilha do CloudFormation que troque o endpoint
D) Controles de roteamento do Amazon Application Recovery Controller ligados ao Route 53

## 100 (marque 1)
Uma diretoria definiu RTO de 1 hora e RPO de 15 minutos para uma aplicação com EC2, RDS e S3. A equipe quer avaliar a arquitetura contra essas metas, para falhas de aplicação, infraestrutura, zona e região, e receber recomendações. Qual serviço faz isso?
A) AWS Compute Optimizer
B) AWS Health Dashboard
C) AWS Resilience Hub
D) AWS Backup Audit Manager

## 101 (marque 1)
Um sistema guarda arquivos em um Amazon EFS e precisa de uma cópia em outra região, atualizada em minutos e pronta para virar o sistema principal em um desastre. A equipe quer algo gerenciado, sem servidores de cópia. O que configurar?
A) Um backup diário do sistema no AWS Backup com cópia entre regiões
B) Uma instância EC2 que execute `rsync` a cada 10 minutos para a outra região
C) A replicação do Amazon EFS para um sistema de arquivos na outra região
D) Um destino de montagem do sistema atual em uma sub-rede da outra região

## 102 (marque 2)
Quando uma API de terceiros fica lenta, centenas de clientes de uma empresa repetem as chamadas ao mesmo tempo, a cada segundo, e o serviço, já em recuperação, cai de novo. Quais duas práticas nos clientes reduzem esse efeito? Escolha duas.
A) Um intervalo fixo de 1 segundo entre as tentativas, igual em todos os clientes
B) Novas tentativas com recuo exponencial e variação aleatória (jitter)
C) A remoção do tempo limite das chamadas, para que esperem a resposta
D) Um disjuntor (circuit breaker) que suspenda as chamadas após várias falhas seguidas
E) Um aumento do número máximo de tentativas de 3 para 20 por chamada

## 103 (marque 2)
Uma distribuição do CloudFront entrega imagens de um bucket S3. A empresa quer que, se a origem devolver erros 5XX ou não responder, a mesma requisição seja atendida por um bucket de outra região, sem esperar mudança de DNS. Quais duas ações são necessárias? Escolha duas.
A) Definir uma página de erro personalizada para os códigos 5XX
B) Criar um comportamento de cache para cada bucket na mesma distribuição
C) Criar na distribuição um grupo de origens com failover para o segundo bucket
D) Replicar as imagens para um bucket de outra região
E) Criar um registro de failover no Route 53 com os dois buckets

## 104 (marque 1)
Uma aplicação grava e lê objetos do S3 em duas regiões, com replicação nos dois sentidos. Ela quer usar um único endpoint global, manter uma região ativa e outra passiva e trocar a ativa em minutos, sem alterar o código. O que usar?
A) Um endpoint de gateway da VPC para o S3 em cada região
B) Um ponto de acesso multirregião do S3, com os controles de failover
C) Um ponto de acesso do S3 em cada região, escolhido pela aplicação
D) Um S3 Transfer Acceleration em cada bucket