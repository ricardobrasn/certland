## 1 (marque 1)
Um stream provisionado do Kinesis Data Streams tem quatro consumidores que usam `GetRecords`. Depois da entrada do quarto, todos recebem `ReadProvisionedThroughputExceeded`, embora a escrita ocupe só metade da capacidade. Cada consumidor precisa ler com latência baixa e sem afetar os outros. O que fazer?
A) Trocar a chave de partição por um valor aleatório em todos os produtores
B) Aumentar a retenção do stream para sete dias e reiniciar os consumidores
C) Registrar os consumidores com enhanced fan-out e ler por `SubscribeToShard`
D) Aumentar o intervalo entre as chamadas `GetRecords` de cada consumidor

## 2 (marque 1)
Sensores enviarão 6.000 registros por segundo de 0,5 KB cada a um stream provisionado do Kinesis Data Streams, com chaves bem distribuídas. Haverá um único consumidor. Qual é o menor número de shards que suporta a gravação?
A) 6 shards
B) 12 shards
C) 3 shards
D) 2 shards

## 3 (marque 1)
Um stream com 20 shards rejeita gravações por excesso de vazão, mas o uso total está em 25%. Os produtores usam o código do país como chave de partição, e 80% dos eventos são do Brasil. A ordem só importa dentro de cada pedido. Qual é a correção mais adequada?
A) Dobrar a quantidade de shards e manter o país como chave
B) Usar uma chave fixa para que a ordem global seja mantida
C) Ativar o enhanced fan-out para todos os consumidores do stream
D) Usar o identificador do pedido como chave de partição

## 4 (marque 1)
Um produtor chama `PutRecords` com lotes de 500 registros no Kinesis Data Streams. A chamada retorna HTTP 200, mas parte dos registros não aparece no stream. O que o código deve fazer?
A) Verificar `FailedRecordCount` e reenviar só os registros que falharam
B) Reenviar o lote inteiro sempre que `FailedRecordCount` for maior que zero
C) Reduzir os lotes para 250 registros, o que torna a gravação atômica
D) Tratar somente respostas diferentes de 200, pois elas indicam falha

## 5 (marque 1)
Um produtor em Java grava milhões de registros de 100 bytes por minuto no Kinesis Data Streams e esgota o limite de registros por shard, com pouco uso em bytes. A aplicação tolera algumas centenas de milissegundos de atraso no envio. Como aproveitar melhor os shards existentes?
A) Trocar `PutRecords` por chamadas `PutRecord` em paralelo
B) Comprimir cada registro com GZIP antes do envio ao stream
C) Usar a Kinesis Producer Library com agregação de registros
D) Reduzir a retenção do stream ao mínimo de 24 horas

## 6 (marque 1)
Uma aplicação com a Kinesis Client Library atrasa a leitura do stream. Os trabalhadores têm CPU livre e o stream não registra excesso de leitura, mas os logs mostram `ProvisionedThroughputExceededException` nas gravações de checkpoint. O que corrigir?
A) O período de retenção configurado no stream
B) O tipo de instância usado pelos trabalhadores
C) A capacidade da tabela do DynamoDB usada pela KCL
D) A quantidade de shards do stream de origem

## 7 (marque 2)
Um erro de cálculo em um consumidor do Kinesis Data Streams foi descoberto três dias depois. A equipe quer corrigir o código e reprocessar os eventos a partir do instante da falha, sem pedir nada aos produtores. Quais condições tornam isso possível? Escolha duas.
A) Leitura iniciada com um iterador do tipo `LATEST`
B) Leitura iniciada com um iterador do tipo `AT_TIMESTAMP`
C) Aumento da retenção logo depois da descoberta do erro
D) Retenção do stream configurada para mais de três dias antes do incidente
E) Divisão dos shards para recriar os registros já lidos

## 8 (marque 1)
Uma aplicação gera eventos JSON que devem chegar ao S3 com até alguns minutos de atraso. Não há outros consumidores nem necessidade de reler os eventos no stream. A equipe não quer escrever consumidores nem gerenciar capacidade. Qual opção atende com menor esforço?
A) Enviar os eventos ao Kinesis Data Streams e gravar no S3 com uma aplicação KCL
B) Enviar os eventos direto ao Amazon Data Firehose, com o S3 como destino
C) Enviar os eventos ao Amazon MSK e configurar um conector de S3 no MSK Connect
D) Gravar cada evento como um objeto no S3 com `PutObject` a partir da aplicação

## 9 (marque 1)
Um fluxo do Amazon Data Firehose recebe linhas em CSV e deve gravar arquivos Parquet no S3. A conversão de formato foi ativada, mas os registros vão para o prefixo de erro. O que falta?
A) Uma função do Lambda que transforme cada linha CSV em JSON
B) Um classificador CSV do Glue associado à tabela de esquema
C) Um buffer maior para o Firehose montar grupos de linhas do Parquet
D) Um crawler do Glue que catalogue os arquivos Parquet gravados

## 10 (marque 1)
Eventos JSON de vários clientes chegam a um único fluxo do Amazon Data Firehose. No S3, eles devem ficar em prefixos separados por `customer_id`, campo presente no próprio evento. Qual recurso faz isso sem um job posterior?
A) Prefixo personalizado com o espaço de nomes `timestamp`
B) Particionamento dinâmico com extração da chave por expressão JQ
C) Um crawler do Glue configurado para criar partições
D) Notificação de eventos do S3 que mova cada objeto entregue

## 11 (marque 1)
Um fluxo do Amazon Data Firehose entrega ao S3 milhares de arquivos de poucos KB por dia, e as consultas do Athena ficaram lentas. O painel que usa esses dados é atualizado a cada hora. Qual ajuste é o mais simples?
A) Aumentar o tamanho e o intervalo do buffer de entrega
B) Diminuir o intervalo do buffer para entregar com mais frequência
C) Ativar a compactação GZIP e manter os mesmos valores de buffer
D) Ativar o particionamento dinâmico por minuto da ocorrência

## 12 (marque 1)
Uma função do Lambda transforma registros em um fluxo do Amazon Data Firehose. Eventos de teste devem ser descartados sem ir para o destino nem para o prefixo de erro. O que a função deve devolver para eles?
A) O mesmo `recordId` com `result` igual a `ProcessingFailed`
B) Uma lista de resposta sem os registros de teste
C) O mesmo `recordId` com `result` igual a `Dropped`
D) Uma exceção, para que o Firehose ignore o registro

## 13 (marque 1)
Uma empresa usa Apache Kafka em servidores próprios, com produtores e consumidores escritos para a API do Kafka. Ela quer migrar para a AWS sem reescrever essas aplicações e sem dimensionar brokers, pois a carga varia muito. Qual serviço escolher?
A) Amazon MSK com brokers provisionados
B) Amazon MQ com um broker gerenciado
C) Kinesis Data Streams sob demanda
D) Amazon MSK Serverless

## 14 (marque 1)
Uma equipe precisa copiar continuamente tópicos do Amazon MSK para o OpenSearch com um conector do Kafka Connect que já usa em outro ambiente. Ela não quer manter instâncias para executar o conector. O que usar?
A) MSK Connect, com o conector enviado como plugin personalizado
B) MSK Replicator, com o domínio do OpenSearch como destino
C) Amazon EC2 com Auto Scaling, executando o conector em modo distribuído
D) Amazon AppFlow, com o tópico do Kafka cadastrado como origem

## 15 (marque 1)
Um tópico do Kafka no Amazon MSK tem 6 partições e um grupo de 6 consumidores que não acompanha a produção. A equipe subiu mais 6 consumidores no mesmo grupo, mas o atraso não caiu. Por quê?
A) O MSK limita cada grupo a 6 consumidores por broker do cluster
B) Cada partição é lida por só um consumidor do grupo; os 6 novos ficaram ociosos
C) Consumidores novos precisam de um grupo próprio para dividir a mesma leitura
D) Os consumidores novos só leem mensagens gravadas antes de sua entrada

## 16 (marque 1)
Um pipeline precisa reagir a alterações em uma tabela do DynamoDB e comparar o preço antigo com o novo de cada produto. Quem processa é uma função do Lambda. Como configurar o DynamoDB Streams?
A) Com o tipo de exibição `OLD_IMAGE`, consultando a tabela
B) Com o tipo de exibição `NEW_IMAGE`
C) Com o tipo de exibição `NEW_AND_OLD_IMAGES`
D) Com o tipo de exibição `KEYS_ONLY`, consultando a tabela

## 17 (marque 1)
As alterações de uma tabela do DynamoDB devem alimentar cinco aplicações e ficar disponíveis para reprocessamento por sete dias. O DynamoDB Streams já está em uso, mas não atende. Qual mudança resolve com pouco código?
A) Aumentar a retenção do DynamoDB Streams da tabela para sete dias
B) Agendar exportações completas diárias da tabela para o S3
C) Ativar o TTL na tabela para guardar as alterações por sete dias
D) Ativar o envio da tabela para o Kinesis Data Streams com retenção de sete dias

## 18 (marque 1)
Toda noite, o conteúdo de uma tabela do DynamoDB com 3 TB precisa ir para o data lake no S3. Um `Scan` está consumindo a capacidade de leitura e afetando a aplicação. Como fazer a carga sem esse impacto?
A) Criar um índice secundário global e executar o `Scan` nele
B) Usar a exportação para o S3, com a recuperação pontual ativada
C) Ativar o DynamoDB Accelerator e executar o `Scan` pelo cluster
D) Usar o `Scan` paralelo com vários segmentos durante a noite

## 19 (marque 1)
Um banco Oracle local de 800 GB deve ser copiado para o data lake no S3 e, depois, manter as alterações chegando com poucos minutos de atraso. O banco precisa continuar em uso. Que tipo de tarefa do AWS DMS configurar?
A) Carga completa com replicação contínua (CDC)
B) Somente carga completa, com validação de dados
C) Somente CDC, iniciada na data de hoje
D) Somente carga completa, repetida a cada hora

## 20 (marque 2)
Uma tarefa do AWS DMS com CDC a partir de um Amazon RDS para MySQL conclui a carga completa, mas falha ao iniciar a replicação contínua. O que verificar na origem? Escolha duas.
A) Se o Performance Insights está ativado na instância
B) Se a instância está configurada em Multi-AZ
C) Se há uma réplica de leitura para uso exclusivo do DMS
D) Se `binlog_format` está definido como `ROW`
E) Se os backups automáticos estão ativados na instância

## 21 (marque 1)
Uma tarefa do AWS DMS migra uma tabela com uma coluna de documentos. O maior tem 40 KB, mas a tarefa está em modo LOB completo e avança muito devagar. Como acelerar sem perder conteúdo?
A) Usar o modo LOB limitado, com tamanho máximo acima de 40 KB
B) Usar o modo LOB limitado, com tamanho máximo de 16 KB
C) Remover a coluna com uma regra de transformação
D) Manter o modo LOB completo e reduzir o tamanho dos blocos

## 22 (marque 1)
As alterações de um banco PostgreSQL devem chegar em segundos a três aplicações de streaming distintas, que podem precisar reler as últimas horas. Qual arquitetura com o AWS DMS atende melhor?
A) Uma tarefa de CDC com o S3 como destino e um crawler por hora
B) Uma tarefa de carga completa com o Kinesis Data Streams como destino
C) Uma tarefa de CDC com o Kinesis Data Streams como destino
D) Três tarefas de CDC, uma gravando no banco de cada aplicação

## 23 (marque 1)
Um banco SQL Server tem 400 tabelas, mas o data lake só precisa das tabelas do esquema `vendas` e apenas dos pedidos com data a partir de 2025. Como limitar o que o AWS DMS transfere?
A) Regras de transformação que renomeiem as tabelas indesejadas
B) Regras de seleção no mapeamento de tabelas, com filtro na coluna de data
C) Uma política de ciclo de vida que apague do S3 o que não é necessário
D) Uma instância de replicação menor, com menos memória e armazenamento

## 24 (marque 1)
O time comercial quer que os registros novos ou alterados do Salesforce cheguem ao S3 a cada hora, já em Parquet e sem código. Qual serviço configurar?
A) Amazon AppFlow, com fluxo agendado e transferência incremental
B) AWS DataSync, com uma tarefa agendada a cada hora
C) AWS Lambda agendado, chamando a API do Salesforce
D) AWS DMS, com o Salesforce como endpoint de origem

## 25 (marque 1)
Analistas consultam no Amazon Redshift os pedidos gravados no Aurora MySQL. Hoje há um pipeline de ETL próprio que falha com frequência. A equipe quer os dados quase em tempo real, sem manter pipeline e sem carregar o Aurora com consultas analíticas. O que usar?
A) Uma consulta federada do Redshift ao endpoint do Aurora
B) Uma exportação de snapshot do Aurora para o S3 todos os dias
C) Um job do AWS Glue que leia as tabelas por JDBC a cada hora
D) Uma integração zero-ETL do Aurora com o Amazon Redshift

## 26 (marque 1)
Parceiros gravam arquivos em um prefixo do S3 em horários imprevisíveis. Cada arquivo novo deve ser carregado uma única vez em uma tabela do Amazon Redshift, sem Lambda nem orquestrador. Qual recurso atende?
A) Uma consulta agendada que execute `COPY` do prefixo a cada 5 minutos
B) Uma view materializada de ingestão em streaming sobre o bucket
C) Uma integração de eventos do S3 com um `COPY JOB` automático
D) Uma tabela externa do Redshift Spectrum sobre o prefixo do S3

## 27 (marque 1)
Uma view materializada do Amazon Redshift faz ingestão em streaming de JSON do Kinesis. Ela extrai 30 campos com `JSON_EXTRACT_PATH_TEXT`, e a atualização está cada vez mais lenta. O que melhora o desempenho da ingestão?
A) Gravar o registro como `SUPER` com `JSON_PARSE` e extrair os campos depois
B) Converter os campos para `VARCHAR(65535)` na definição da view
C) Criar 30 views materializadas, cada uma com um campo extraído
D) Trocar o Kinesis por arquivos JSON no S3 com `COPY` a cada minuto

## 28 (marque 1)
Um `COPY` de arquivos JSON para o Amazon Redshift termina sem erro, mas quase todas as colunas ficam nulas. Os campos do JSON são aninhados e têm nomes diferentes das colunas da tabela. Os arquivos não podem ser alterados. O que usar na carga?
A) A opção `MAXERROR`, com um valor alto para tolerar os campos divergentes
B) A opção `FORMAT JSON 'auto ignorecase'`, que associa campos e colunas
C) A opção `ACCEPTINVCHARS`, que corrige os campos não reconhecidos
D) Um arquivo JSONPaths no S3 que associe cada caminho do JSON a uma coluna

## 29 (marque 1)
Um servidor NFS local acumula 200 GB de arquivos novos ou alterados por dia, em um total de 30 TB. Todas as noites, só as diferenças devem ir para o S3, com verificação de integridade e limite de banda, sem scripts próprios. O que usar?
A) AWS DMS, com uma instância de replicação e uma tarefa de CDC
B) Amazon Data Firehose, com o agente do Kinesis instalado no servidor
C) AWS DataSync, com um agente local e uma tarefa agendada
D) Um script com `aws s3 sync` agendado no `cron` do servidor

## 30 (marque 1)
Uma função do Lambda consome um stream do Kinesis com 10 shards. Cada lote leva 3 segundos por causa de chamadas externas, e o `IteratorAge` cresce. Os shards não estão saturados. É preciso aumentar o paralelismo e manter a ordem por chave de partição. O que ajustar?
A) O `MaximumRetryAttempts` do mapeamento de origem
B) O `ParallelizationFactor` do mapeamento de origem
C) O `MaximumBatchingWindowInSeconds` do mapeamento
D) A simultaneidade reservada da função

## 31 (marque 2)
Um registro malformado faz uma função do Lambda falhar ao ler do Kinesis. O mesmo lote é repetido por horas e trava o shard. A equipe quer isolar o registro ruim, seguir adiante e guardar a referência dele para análise. O que configurar no mapeamento? Escolha duas.
A) Uma retenção maior no stream, para conservar os registros
B) Uma fila de mensagens mortas (DLQ) nas configurações da função
C) Um destino em caso de falha, como uma fila do SQS
D) Divisão do lote em caso de erro, com um limite de tentativas
E) Um tamanho de lote maior, para diluir o registro malformado

## 32 (marque 1)
Uma função do Lambda processa em ordem um lote de 100 registros do Kinesis e falha no 60º. Hoje, os 59 anteriores são gravados de novo no destino a cada repetição. Com `ReportBatchItemFailures` ativado, o que a função deve devolver?
A) Uma lista `batchItemFailures` vazia, com o erro no log
B) Uma exceção cuja mensagem contém o número de sequência
C) Os números de sequência dos 59 registros já processados
D) O número de sequência do 60º registro em `batchItemFailures`

## 33 (marque 1)
Uma equipe precisa somar vendas por loja a cada minuto a partir do Kinesis Data Streams. A lógica é simples, já está em uma função do Lambda, e a equipe não quer outro serviço nem um banco para guardar o total parcial. O que usar?
A) Uma aplicação do Managed Service para Apache Flink com janela de um minuto
B) Uma janela de agrupamento (batching window) de 60 segundos no mapeamento
C) Uma janela em cascata (tumbling window) de 60 segundos no mapeamento
D) Uma variável global na função, zerada pelo código a cada minuto

## 34 (marque 1)
Só 2% dos registros de um stream do Kinesis têm `tipo` igual a `fraude`, e apenas eles interessam a uma função do Lambda. Hoje a função é invocada para todos e descarta o resto. Como reduzir o custo com a menor mudança?
A) Adicionar critérios de filtro ao mapeamento de origem do evento
B) Usar uma política de filtro de assinatura na entrada do stream
C) Criar um segundo stream e uma função que encaminhe só as fraudes
D) Aumentar a memória da função para descartar os registros mais rápido

## 35 (marque 1)
Uma nova função do Lambda será ligada a um stream do Kinesis com retenção de 7 dias. Ela deve processar tudo o que ainda está guardado e, depois, os registros novos. Qual posição inicial usar no mapeamento?
A) `LATEST`
B) `AFTER_SEQUENCE_NUMBER`
C) `TRIM_HORIZON`
D) `AT_TIMESTAMP` com a hora atual

## 36 (marque 1)
Quando um objeto maior que 100 MB chega a um bucket, três destinos distintos devem ser acionados: um fluxo do Step Functions, um job do AWS Batch e uma fila. Objetos menores devem ser ignorados. Como configurar o gatilho sem código?
A) Agendar uma regra do EventBridge que liste o bucket a cada minuto
B) Criar uma notificação do S3 para o SNS e filtrar o tamanho por prefixo
C) Enviar eventos do S3 ao EventBridge e filtrar pelo tamanho em uma regra
D) Criar três notificações de eventos do S3 com um filtro por tamanho

## 37 (marque 2)
Picos de até 50.000 arquivos por hora chegam ao S3, e cada um é processado por uma função do Lambda que grava em um banco. Alguns eventos se perdem quando o banco falha, e outros são processados duas vezes. Como tornar a ingestão confiável? Escolha duas.
A) Enviar as notificações do S3 a uma fila do SQS lida pela função
B) Gravar de forma idempotente, com a chave e a versão do objeto como identificador
C) Aumentar o tempo limite da função até o banco voltar a responder
D) Trocar a notificação do S3 por uma invocação síncrona da função
E) Ativar o versionamento do bucket para impedir eventos duplicados

## 38 (marque 1)
Uma empresa tem 800 cargas de lojas agendadas no EventBridge Scheduler, todas às 2h. O disparo simultâneo sobrecarrega a API de origem. Cada carga pode começar em qualquer momento entre 2h e 3h. Qual é a mudança mais simples?
A) Configurar uma janela de tempo flexível de 60 minutos nos agendamentos
B) Trocar os agendamentos por uma única regra com expressão `rate(1 hour)`
C) Definir um horário diferente para cada um dos 800 agendamentos
D) Configurar uma política de repetição com até 185 tentativas por agendamento

## 39 (marque 1)
Um DAG diário do Apache Airflow foi publicado hoje com `start_date` de 90 dias atrás e `catchup=True`. O ambiente iniciou dezenas de execuções e sobrecarregou a origem. A equipe só queria cargas a partir de agora. O que corrigir?
A) Definir `depends_on_past=True` nas tarefas
B) Definir `max_active_runs=1` no DAG
C) Definir `catchup=False` no DAG
D) Definir `retries=0` nas tarefas do DAG

## 40 (marque 1)
Um crawler e um job do AWS Glue devem rodar às 6h (UTC), só de segunda a sexta. A equipe quer usar apenas recursos do próprio Glue. Qual configuração usar?
A) Gatilho agendado com `rate(1 day)` a partir das 6h
B) Gatilho condicional com espera até as 6h
C) Gatilho agendado com `cron(6 0 ? * MON-FRI *)`
D) Gatilho agendado com `cron(0 6 ? * MON-FRI *)`

## 41 (marque 1)
Um fornecedor só aceita chamadas à sua API a partir de endereços IP cadastrados. A ingestão é feita por uma função do Lambda, que hoje sai com IPs variáveis. Como garantir um IP de saída fixo?
A) Informar ao fornecedor os intervalos de IP da AWS publicados para a região
B) Associar um IP elástico às interfaces de rede criadas pelo Lambda na VPC
C) Ligar a função a sub-redes privadas com rota para um NAT gateway com IP elástico
D) Ligar a função a sub-redes públicas com rota para um internet gateway

## 42 (marque 1)
Uma API do Amazon API Gateway recebe dados de três parceiros, que enviam sempre dos mesmos blocos de IP. Chamadas de qualquer outra origem devem ser recusadas pela própria API. O que configurar com menor esforço?
A) Uma política de recursos na API, com `aws:SourceIp` limitado aos três blocos
B) Um grupo de segurança associado à API, com regras de entrada para os blocos
C) Um plano de uso com uma chave de API diferente para cada um dos parceiros
D) Uma verificação do endereço de origem dentro da função do Lambda de destino

## 43 (marque 1)
Um job do AWS Glue em sub-redes privadas de uma VPC vai ler um banco local por uma VPN. O firewall da empresa só libera origens cadastradas, e o job usa vários endereços a cada execução. O que cadastrar no firewall?
A) O IP elástico do NAT gateway que atende essas sub-redes
B) Os blocos CIDR das sub-redes usadas pela conexão do Glue
C) O nome DNS do endpoint de interface do Glue criado na VPC
D) Os intervalos públicos do serviço Glue divulgados pela AWS

## 44 (marque 1)
Um script de ingestão chama uma API que responde HTTP 429 nos horários de pico. Vinte cópias do script repetem a chamada a cada segundo exato, e a API segue recusando. Qual estratégia de repetição usar?
A) Espera exponencial com variação aleatória, respeitando `Retry-After`
B) Espera exponencial sem variação e sem limite de tentativas
C) Espera fixa de cinco segundos, igual em todas as cópias do script
D) Repetição imediata, até um máximo de dez tentativas por chamada

## 45 (marque 1)
Um fluxo do AWS Step Functions precisa chamar a API REST de um provedor externo com um token OAuth e passar a resposta ao próximo passo. A equipe quer evitar uma função do Lambda só para isso. O que usar?
A) Um estado Pass com o token no campo `Result` e o endereço da API em `Next`
B) Uma integração do SDK da AWS com o endereço do provedor externo como recurso
C) Uma tarefa de atividade executada por um trabalhador em uma instância do EC2
D) Uma tarefa HTTP que use uma conexão do EventBridge para a autenticação

## 46 (marque 1)
Um job do AWS Glue grava em uma tabela provisionada do DynamoDB que também atende a aplicação. Durante a carga, a aplicação sofre throttling. O job pode demorar mais. Qual ajuste é o mais direto?
A) Aumentar o número de workers do job para terminar antes
B) Reduzir `dynamodb.throughput.read.percent` na gravação do job
C) Ativar o DAX na tabela para que ele absorva as gravações do job
D) Reduzir `dynamodb.throughput.write.percent` na gravação do job

## 47 (marque 1)
Uma tabela sob demanda do DynamoDB, hoje com pouco uso, receberá uma carga em massa de gravações às 20h, com dez vezes o maior pico já registrado. A equipe quer evitar throttling logo no início, sem trocar o modo de capacidade. O que fazer antes?
A) Aumentar a vazão aquecida (warm throughput) de escrita da tabela
B) Ativar o DynamoDB Streams para enfileirar as gravações excedentes
C) Criar um índice secundário global com outra chave de partição
D) Definir uma vazão máxima sob demanda igual ao pico previsto

## 48 (marque 1)
Centenas de execuções simultâneas do Lambda gravam eventos em um Amazon RDS para PostgreSQL, e o banco recusa conexões por excesso, embora a CPU esteja baixa. O que resolve com pouca mudança no código?
A) Ativar o Multi-AZ para dividir as conexões entre as duas instâncias
B) Colocar o Amazon RDS Proxy entre as funções e o banco
C) Abrir e fechar a conexão a cada registro processado pela função
D) Criar uma réplica de leitura e gravar os eventos por meio dela

## 49 (marque 1)
Um job Spark extrai a cada hora várias tabelas de um Amazon RDS para MySQL de produção. A extração eleva a CPU e atrasa as transações dos clientes. Um atraso de alguns segundos nos dados é aceitável. O que fazer?
A) Aumentar o número de conexões JDBC paralelas do job
B) Apontar o job para a instância de espera do Multi-AZ
C) Apontar o job para uma réplica de leitura do banco
D) Colocar o Amazon RDS Proxy na frente da instância principal

## 50 (marque 1)
Uma fila do SQS alimenta uma função do Lambda que chama um serviço legado capaz de atender só 10 pedidos simultâneos. A simultaneidade reservada em 10 causou throttling e mensagens na DLQ sem erro de processamento. Qual ajuste é o indicado?
A) Aumentar o número máximo de recebimentos antes do envio para a DLQ
B) Reduzir o tamanho do lote para uma mensagem por invocação da função
C) Definir a simultaneidade máxima igual a 10 no mapeamento da fila
D) Definir a simultaneidade provisionada igual a 10 em um alias da função

## 51 (marque 1)
Um evento de pedido deve chegar ao faturamento, ao estoque e a um arquivo de histórico no S3. Cada sistema processa no seu ritmo, e a queda de um não pode afetar os outros. A equipe não quer código para distribuir os eventos. Que arquitetura usar?
A) Uma função do Lambda que chame os três sistemas em sequência
B) Tópico do SNS com assinaturas HTTP diretas para os três sistemas
C) Uma única fila do SQS lida pelos três sistemas ao mesmo tempo
D) Tópico do SNS com uma fila do SQS por sistema e uma assinatura do Firehose

## 52 (marque 2)
Aplicações em 12 contas da AWS precisam gravar em um único stream do Kinesis Data Streams da conta de dados. Os produtores usam funções do IAM das próprias contas, e a empresa não quer que eles assumam uma função na conta central. O que configurar? Escolha duas.
A) Permissões de gravação no ARN do stream, nas funções do IAM dos produtores
B) Um stream em cada conta, copiado para o central por uma função do Lambda
C) Um emparelhamento de VPC entre cada conta produtora e a conta central
D) Uma política de recursos no stream que permita a gravação pelas contas produtoras
E) Uma função do IAM na conta central com confiança nas contas produtoras

## 53 (marque 1)
Milhares de máquinas publicam telemetria por MQTT no AWS IoT Core. As mensagens com temperatura acima de 80 devem ir para o Kinesis Data Streams, com o identificador da máquina como chave. Como fazer isso sem servidores nem código?
A) Configurar o Firehose para assinar o tópico MQTT e gravar no stream
B) Criar uma regra do IoT Core com filtro SQL e uma ação para o Kinesis
C) Criar uma regra do EventBridge com padrão numérico e destino no Kinesis
D) Assinar o tópico MQTT com a KCL e gravar os registros no stream

## 54 (marque 2)
Uma equipe classifica as etapas de um pipeline de streaming em com estado (stateful) e sem estado (stateless). Quais delas são etapas com estado? Escolha duas.
A) Converter a temperatura de cada evento de Fahrenheit para Celsius
B) Eliminar eventos repetidos comparando com os identificadores já vistos
C) Mascarar os quatro últimos dígitos do telefone em cada evento
D) Descartar os eventos em que o campo `sensor_id` está vazio
E) Calcular a média móvel de cinco minutos por sensor

## 55 (marque 1)
Uma aplicação do Managed Service para Apache Flink mantém contagens por cliente em memória. Após a falha de um nó, ela deve retomar com as contagens corretas, sem recomeçar do zero. Qual mecanismo garante isso?
A) Retenção maior no stream, lido outra vez a partir do final
B) Gravação das contagens no log da aplicação a cada janela
C) Checkpoints periódicos do estado e das posições de leitura
D) Aumento do paralelismo, para que outro nó tenha uma cópia do estado

## 56 (marque 1)
Aplicativos móveis enviam eventos que podem chegar até dois minutos atrasados por falta de sinal. Uma aplicação do Apache Flink soma compras em janelas de cinco minutos e perde esses eventos. Como contá-los na janela em que ocorreram?
A) Usar o horário de processamento com janelas de sete minutos
B) Usar o horário de chegada ao stream com janelas de cinco minutos
C) Usar o horário do evento com marca d'água que tolere dois minutos
D) Usar o horário do evento com marca d'água igual ao maior horário visto

## 57 (marque 1)
Um arquivo diário traz pedidos novos e alterados para uma tabela do Amazon Redshift. Às vezes, o mesmo arquivo é entregue duas vezes. A carga deve atualizar os existentes, inserir os novos e dar o mesmo resultado se repetida. Como carregar?
A) Copiar direto para a tabela final, que tem a chave primária declarada
B) Copiar direto para a tabela final com a opção `TRUNCATECOLUMNS`
C) Copiar para uma tabela temporária e aplicar `INSERT INTO ... SELECT`
D) Copiar para uma tabela temporária e aplicar `MERGE` pela chave do pedido

## 58 (marque 1)
Um barramento do EventBridge recebe eventos de negócio que acionam uma função de carga. Um defeito na função fez os eventos de ontem serem processados de forma errada. Que recurso, ativado antes, permite reenviar só os eventos daquele período?
A) Uma fila de mensagens mortas no destino da regra, com o redrive ativado
B) Uma trilha do CloudTrail com o registro das chamadas `PutEvents`
C) Uma política de repetição de 24 horas configurada no destino da regra
D) Um arquivo (archive) do barramento, usado para um replay com início e fim

## 59 (marque 2)
Tarefas do Amazon ECS no Fargate convertem lotes de arquivos por cerca de 40 minutos. O trabalho tolera interrupções, e a equipe quer reduzir o custo com o Fargate Spot sem perder progresso. O que fazer? Escolha duas.
A) Guardar o progresso no armazenamento efêmero da própria tarefa em execução
B) Definir `stopTimeout` como 40 minutos, para concluir o lote antes da parada
C) Gravar o progresso no S3 em intervalos regulares, para retomar de onde parou
D) Tratar o sinal `SIGTERM` no contêiner para encerrar e salvar o estado
E) Ativar a proteção contra redução de escala para impedir interrupções do Spot

## 60 (marque 1)
Um pod de transformação no Amazon EKS é encerrado várias vezes com o motivo `OOMKilled`. O nó tem memória livre. O que corrigir?
A) O limite de memória do contêiner, ajustado ao consumo medido
B) A quantidade de réplicas do pod, com o escalonamento horizontal
C) O limite de CPU do contêiner, ajustado ao consumo medido
D) A quantidade de nós do cluster, com o escalonamento automático

## 61 (marque 1)
Uma empresa já opera um cluster do Amazon EKS com capacidade ociosa e uma equipe experiente em Kubernetes. Ela quer executar jobs Spark com o ambiente otimizado do Amazon EMR nesse mesmo cluster. Qual opção usar?
A) AWS Glue, com os workers configurados para usar os nós gerenciados do EKS
B) Amazon EMR Serverless, com uma aplicação Spark ligada ao cluster do EKS
C) Amazon EMR no EKS, com um cluster virtual ligado a um namespace
D) Amazon EMR no EC2, com grupos de instâncias registrados como nós do EKS

## 62 (marque 1)
Um binário em contêiner processa imagens de satélite sob demanda. Cada execução dura três horas e usa 40 GB de memória. A equipe não quer administrar instâncias. Onde executar?
A) Em uma tarefa do Amazon ECS no AWS Fargate
B) Em um job Python shell do AWS Glue com 1 DPU
C) Em uma função do AWS Lambda com imagem de contêiner
D) Em uma instância do Amazon EC2 com Docker instalado

## 63 (marque 1)
Uma simulação em contêiner precisa rodar 5.000 vezes por noite, cada vez com um índice diferente como parâmetro. As execuções são independentes, e um trabalho seguinte só começa quando todas terminam. O que usar com menos código?
A) AWS Batch com um job array de 5.000 filhos e um job dependente
B) Um serviço do Amazon ECS com 5.000 tarefas desejadas e balanceador de carga
C) Uma instância grande do Amazon EC2 com um laço que execute as simulações em série
D) AWS Batch com 5.000 jobs avulsos e um script que consulte o estado de cada um

## 64 (marque 1)
Um job do AWS Glue lê por JDBC uma tabela de 200 milhões de linhas do PostgreSQL. Só um executor trabalha na leitura, que leva horas. A tabela tem `cliente_id` numérico e bem distribuído. Como paralelizar a leitura?
A) Aplicar `repartition(100)` logo depois da leitura da tabela
B) Informar `groupFiles` com `inPartition` e definir `groupSize`
C) Informar `hashexpression` com `cliente_id` e definir `hashpartitions`
D) Aumentar o número de workers e manter a leitura como está

## 65 (marque 1)
Uma ferramenta de análise no Windows só se conecta a fontes ODBC. Ela precisa consultar com SQL as tabelas do data lake no S3 já registradas no Glue Data Catalog, sem carregar os dados em um banco. Como conectar?
A) Driver JDBC do Amazon Athena, com um local de saída no S3
B) Driver ODBC do Amazon RDS, com o catálogo como banco
C) Driver ODBC do Amazon Athena, com um local de saída no S3
D) Driver ODBC do Amazon S3, com o bucket como banco

## 66 (marque 1)
Um job do AWS Glue precisa ler um banco relacional pouco comum, para o qual o Glue não tem conexão nativa nem conector no AWS Marketplace. O fabricante fornece um driver JDBC em um arquivo JAR. Qual é o caminho recomendado?
A) Criar um classificador personalizado do Glue que aponte para o JAR no S3
B) Enviar o JAR a uma camada do Lambda e associar a camada ao job do Glue
C) Converter o JAR em um pacote wheel e informá-lo em `--additional-python-modules`
D) Criar um conector personalizado do tipo JDBC no Glue Studio com o JAR no S3

## 67 (marque 1)
Um job Spark junta uma tabela de fatos de 2 TB com uma de lojas de 8 MB. A etapa de junção embaralha os 2 TB pela rede e domina o tempo do job. Qual mudança elimina esse embaralhamento?
A) Usar broadcast da tabela de fatos na junção
B) Reparticionar as duas tabelas pela coluna da loja
C) Usar broadcast da tabela de lojas na junção
D) Aumentar `spark.sql.shuffle.partitions` para 2.000

## 68 (marque 1)
Jobs Spark do AWS Glue recalculam o histórico nos fins de semana. Não há prazo rígido, e o início pode atrasar. A equipe quer pagar menos sem alterar o código. O que fazer?
A) Executar os jobs com a classe de execução Flex
B) Executar os jobs com a classe padrão e o dobro de workers
C) Executar os jobs como Python shell, que usam uma fração de DPU
D) Executar os jobs em sessões interativas abertas todo o sábado

## 69 (marque 2)
Um cluster do Amazon EMR no EC2 executa Spark com dados no HDFS e no S3. A equipe quer usar instâncias Spot para baixar o custo sem arriscar a perda de blocos do HDFS nem a queda do cluster. Como distribuir as compras? Escolha duas.
A) Nós de tarefa em Spot, com vários tipos de instância
B) Nós centrais em Spot, com fator de replicação 1
C) Todos os nós em Spot, em uma única zona
D) Nós primário e centrais sob demanda
E) Nó primário em Spot e nós de tarefa sob demanda

## 70 (marque 1)
Uma equipe pequena executa jobs Spark irregulares, que ora usam 10, ora usam 500 vCPUs. Ela não quer escolher instâncias nem ajustar regras de escalonamento e quer manter o código Spark aberto e os parâmetros do `spark-submit`. O que usar?
A) AWS Lambda com camadas do PySpark
B) Amazon Redshift Serverless com procedimentos
C) Amazon EMR no EC2 com managed scaling
D) Amazon EMR Serverless

## 71 (marque 1)
Um script em Python com pandas consolida um arquivo CSV de 50 MB por dia em cinco minutos. Ele roda como job Spark do AWS Glue com dois workers G.1X. Como reduzir o custo, mantendo o Glue e quase todo o código?
A) Usar um job de streaming com dois workers G.025X
B) Usar o mesmo job com o escalonamento automático ativado
C) Usar um job Spark com um worker G.4X no lugar dos dois
D) Usar um job Python shell com 0,0625 DPU

## 72 (marque 1)
Uma equipe tem código em PySpark Structured Streaming e quer gravar no S3, com atraso de até dois minutos, dados do Kinesis enriquecidos com tabelas do Glue Data Catalog. Ela quer um serviço gerenciado e pouca reescrita. Qual opção é a mais adequada?
A) Job de streaming do AWS Glue
B) Job em lote do AWS Glue a cada hora
C) Amazon Data Firehose com Lambda
D) Managed Service para Apache Flink

## 73 (marque 2)
Consultas no Athena leem logs em CSV sem compressão, usam 4 das 60 colunas e filtram sempre por dia. O custo por volume lido está alto. Quais mudanças na transformação reduzem mais os dados lidos? Escolha duas.
A) Ordenar as colunas do CSV pela frequência de uso
B) Dividir os arquivos CSV em partes de 1 MB
C) Converter os arquivos para JSON com um objeto por linha
D) Converter os arquivos para Parquet com compressão
E) Particionar os dados por data

## 74 (marque 1)
Vários produtores do Apache Kafka mudam a estrutura das mensagens sem aviso e quebram os consumidores. A equipe quer mensagens binárias compactas, esquema versionado e a recusa de mudanças incompatíveis já no produtor. O que adotar?
A) CSV com um cabeçalho de versão no início de cada mensagem
B) Avro com o AWS Glue Schema Registry e uma regra de compatibilidade
C) Parquet com o AWS Glue Data Catalog e um crawler a cada hora
D) JSON com validação de esquema em cada um dos consumidores

## 75 (marque 1)
Um job do AWS Glue lê 40.000 arquivos JSON de 20 KB de um prefixo do S3. O driver fica sem memória ao controlar tantas tarefas. Os arquivos não podem ser alterados na origem. O que ajustar na leitura com DynamicFrame?
A) Usar `groupFiles` igual a `inPartition` e definir `groupSize`
B) Usar `useS3ListImplementation` e uma partição para cada arquivo lido
C) Usar `recurse` igual a `False` e manter a mesma quantidade de arquivos
D) Usar `repartition` com 40.000 partições logo após a leitura

## 76 (marque 1)
Um job PySpark termina com falta de memória no driver, enquanto os executores usam pouca. No código, um resultado de 30 milhões de linhas passa por `collect()` e é gravado com um laço em Python. Qual é a correção?
A) Trocar `collect()` por `toPandas()` e gravar o resultado com o pandas
B) Executar `cache()` no DataFrame antes de chamar `collect()` no laço
C) Gravar o DataFrame direto com `df.write`, sem trazer as linhas ao driver
D) Aumentar a memória dos executores e manter a gravação feita pelo laço

## 77 (marque 1)
Na Spark UI, 199 das 200 tarefas de uma junção terminam em um minuto, e uma leva 50 minutos. Uma única chave, `cliente=0`, concentra 40% das linhas, e nenhuma das tabelas cabe em memória. O que fazer?
A) Aumentar o número de partições de shuffle de 200 para 2.000 na junção
B) Adicionar um sal à chave concentrada e replicar o outro lado da junção
C) Forçar o broadcast de uma das duas tabelas para todos os executores
D) Adicionar mais executores com a mesma quantidade de memória e de núcleos

## 78 (marque 2)
Um job do AWS Glue com workers G.1X falha com `No space left on device` durante uma agregação ampla. A memória não está esgotada. Quais medidas tratam a causa? Escolha duas.
A) Executar `collect()` antes da agregação para liberar o disco
B) Gravar os dados de shuffle no Amazon S3 com o plugin do Glue
C) Aumentar a cota de armazenamento do bucket de saída
D) Usar um tipo de worker com disco maior, como o G.2X
E) Aumentar o tempo limite do job e o número de novas tentativas

## 79 (marque 2)
Os job bookmarks estão ativados em um job do AWS Glue, mas cada execução processa de novo todos os arquivos do S3. O que verificar no script? Escolha duas.
A) Se a saída é gravada em Parquet, e não em CSV
B) Se a tabela de origem foi criada por um crawler
C) Se `job.commit()` é chamado ao final do script
D) Se o job usa no mínimo dez workers do tipo G.1X
E) Se a leitura informa um `transformation_ctx` fixo e único

## 80 (marque 1)
Um job do AWS Glue com bookmarks processou de forma errada os arquivos das duas últimas execuções. A regra foi corrigida, e só esses arquivos devem ser relidos, sem voltar ao início do histórico. O que fazer?
A) Redefinir o bookmark por completo e rodar o job mais uma vez
B) Desativar o bookmark e rodar o job mais uma vez com os mesmos dados
C) Retroceder o bookmark à última execução correta e rodar o job de novo
D) Pausar o bookmark e rodar o job outras duas vezes em seguida

## 81 (marque 1)
Arquivos JSON trazem pedidos com um vetor de itens aninhado. O destino é um banco relacional, que precisa de uma tabela de pedidos e outra de itens, ligadas por chave. Qual transformação do AWS Glue faz isso com menos código?
A) `DropNullFields`
B) `ResolveChoice`
C) `Relationalize`
D) `SplitFields`

## 82 (marque 1)
Em um job do AWS Glue, a coluna `preco` aparece como `choice` porque parte dos arquivos traz texto e parte traz número decimal. A gravação falha. É preciso ter uma única coluna numérica. O que aplicar?
A) `resolveChoice` com `cast:double` na coluna `preco`
B) `resolveChoice` com `make_cols` na coluna `preco`
C) `resolveChoice` com `make_struct` na coluna `preco`
D) `resolveChoice` com `project:string` na coluna `preco`

## 83 (marque 1)
Duas empresas se fundiram e precisam unir seus cadastros. Não há identificador comum, e os nomes e endereços têm grafias diferentes. A equipe quer achar os registros da mesma pessoa sem escrever regras de comparação. O que usar?
A) A função `dropDuplicates` do Spark aplicada ao nome e ao endereço
B) Um crawler do AWS Glue com a opção de esquema único para os dois cadastros
C) A transformação FindMatches do AWS Glue, treinada com pares rotulados
D) Uma junção `FULL OUTER JOIN` pelo nome completo no Amazon Athena

## 84 (marque 1)
Um job Spark filtra 1 TB e sobra 1 GB, distribuído em 8.000 partições. A gravação gera 8.000 arquivos minúsculos no S3. Como gerar cerca de 8 arquivos com o menor movimento de dados, sem alterar a etapa de filtro?
A) Usar `repartition(8)` antes do filtro e gravar o resultado
B) Forçar a materialização do filtro e usar `coalesce(8)` na gravação
C) Usar `partitionBy` com a coluna de identificador na gravação
D) Usar `repartition(8000)` depois do filtro e gravar o resultado

## 85 (marque 1)
Um job Spark do AWS Glue usa 50 workers fixos. As métricas mostram que ele aproveita todos na leitura, mas só 5 durante as duas horas seguintes. Como pagar apenas pelo necessário, sem dividir o job?
A) Ativar o enfileiramento de execuções no job
B) Fixar o job em 5 workers durante toda a execução
C) Fixar o job em 50 workers com um tempo limite de uma hora
D) Ativar o escalonamento automático de workers no job

## 86 (marque 1)
Um job PySpark lê arquivos CSV e gera linhas quebradas e colunas deslocadas. A análise mostra que o campo `comentario`, entre aspas, contém quebras de linha. O que corrigir na leitura?
A) Trocar a opção `sep` de vírgula para ponto e vírgula
B) Definir a opção `mode` como `DROPMALFORMED`
C) Ativar a opção `multiLine` na leitura do CSV
D) Ativar a opção `inferSchema` na leitura do CSV

## 87 (marque 1)
Um aplicativo móvel e um portal precisam de campos diferentes dos mesmos dados de pedidos e clientes, que estão em duas tabelas do DynamoDB. Hoje cada tela faz várias chamadas REST e recebe campos que não usa. Qual serviço permite criar uma API que resolva isso?
A) Amazon EventBridge, com um barramento para cada tela
B) Amazon API Gateway, com um recurso REST por tabela
C) AWS AppSync, com uma API GraphQL ligada às tabelas
D) Amazon API Gateway, com uma API WebSocket para as telas

## 88 (marque 2)
Uma API no Amazon API Gateway entrega relatórios gerados sob demanda por uma consulta do Athena que leva quatro minutos. Os clientes recebem HTTP 504, e os arquivos passam de 50 MB. Como oferecer os relatórios pela API? Escolha duas.
A) Entregar o resultado por uma URL pré-assinada do S3
B) Ativar a compressão de resposta da API para o arquivo ficar menor
C) Responder logo com um identificador e deixar o cliente consultar o andamento
D) Aumentar a memória da função do Lambda que devolve o arquivo inteiro
E) Trocar o Athena por uma leitura do arquivo completo a cada chamada

## 89 (marque 1)
Uma função do Lambda fora de VPC precisa executar comandos SQL curtos em um cluster do Aurora PostgreSQL. A equipe não quer gerenciar conexões nem ligar a função à VPC. O que usar?
A) O RDS Proxy, com as credenciais no Secrets Manager
B) Um cluster com acesso público e senha em variável de ambiente
C) Um driver PostgreSQL em uma camada, com conexão global
D) A RDS Data API, com as credenciais no Secrets Manager

## 90 (marque 1)
Parceiros enviarão eventos JSON por HTTPS, com autenticação e limite de chamadas. Os eventos devem ser gravados no Kinesis Data Streams sem nenhuma lógica no caminho, e a equipe não quer manter código. Qual desenho atende?
A) Application Load Balancer com o stream do Kinesis como grupo de destino
B) API Gateway REST com integração direta de serviço da AWS ao Kinesis
C) API Gateway REST com uma função do Lambda que chame o Kinesis
D) CloudFront com o stream do Kinesis como origem das requisições

## 91 (marque 1)
Um banco descreve seu novo fluxo: transações pequenas, sempre no mesmo formato, chegam a 40.000 por segundo, e a fraude precisa ser avaliada em menos de um segundo. O volume diário cabe com folga no armazenamento atual. Qual característica dos dados mais pesa na escolha da ingestão?
A) Velocidade, o que leva a uma ingestão por streaming
B) Veracidade, o que leva a uma etapa manual de validação
C) Variedade, o que leva a um lago com esquema na leitura
D) Volume, o que leva a uma carga em lote com compressão

## 92 (marque 2)
Uma equipe classifica as fontes de um novo data lake para escolher como transformá-las. Quais delas são dados semiestruturados? Escolha duas.
A) Eventos JSON com campos opcionais que variam entre versões
B) Arquivos XML de notas fiscais com elementos aninhados
C) Gravações de áudio das chamadas do atendimento
D) Fotografias de produtos enviadas pelos vendedores
E) Tabelas de um banco relacional com colunas e tipos fixos

## 93 (marque 1)
Uma operadora precisa gerar um resumo de cada uma de 2 milhões de transcrições de atendimento guardadas no S3, usando um modelo do Amazon Bedrock. O resultado pode ficar pronto no dia seguinte, e o custo deve ser o menor possível. Como invocar o modelo?
A) Por inferência em lote, com os prompts em arquivos JSONL no S3
B) Por inferência sob demanda, com milhares de chamadas em paralelo
C) Por respostas em streaming, uma transcrição por vez
D) Por taxa de transferência provisionada, contratada por seis meses

## 94 (marque 2)
Um pipeline usa um modelo de linguagem para extrair valor e vencimento de contratos em texto livre e grava o resultado em uma tabela. Às vezes, a resposta vem com texto extra ou com valores que não existem no contrato. Como tornar a etapa confiável? Escolha duas.
A) Aumentar a temperatura do modelo para obter respostas mais completas
B) Exigir a saída em um esquema JSON definido, com saídas estruturadas
C) Gravar a resposta inteira em uma coluna de texto e corrigir nos relatórios
D) Repetir cada chamada até que duas respostas seguidas sejam iguais
E) Conferir se os valores extraídos aparecem no contrato e separar os que falharem

## 95 (marque 1)
Analistas que só conhecem SQL querem classificar o sentimento de comentários já armazenados no Amazon Redshift usando um modelo do Amazon Bedrock, sem exportar dados nem escrever aplicações. O que configurar?
A) Uma tabela externa do Redshift Spectrum que aponte para o Bedrock
B) Um `UNLOAD` para o S3 seguido de uma aplicação que chame o Bedrock
C) Uma view materializada com ingestão em streaming a partir do Bedrock
D) Um modelo externo do Redshift ML que aponte para o modelo do Bedrock

## 96 (marque 1)
Uma equipe classifica 10 milhões de descrições de produtos por mês com um modelo de linguagem. Metade das descrições é repetida, e a tarefa é simples: escolher uma entre 12 categorias. O custo está alto. Que medida reduz mais o gasto sem perder qualidade?
A) Pedir ao modelo uma justificativa detalhada junto com cada categoria escolhida
B) Classificar só textos distintos e reaproveitar o resultado, com um modelo menor
C) Enviar todas as descrições em paralelo, com um modelo maior e mais preciso
D) Repetir as instruções e os exemplos duas vezes em cada um dos prompts

## 97 (marque 1)
Um pipeline recebe PDFs digitalizados, imagens, áudios e vídeos de sinistros. Ele precisa extrair campos definidos pela empresa em JSON, com um único serviço gerenciado e sem montar uma etapa para cada tipo de mídia. O que usar?
A) Amazon Bedrock Data Automation, com blueprints para os campos
B) Amazon Textract, com consultas para os campos dos arquivos
C) AWS Glue, com um classificador personalizado para cada tipo de mídia
D) Amazon Transcribe, com um vocabulário personalizado da empresa

## 98 (marque 1)
Dados brutos já estão no Amazon Redshift. Hoje, uma aplicação os lê, transforma em uma instância do EC2 e grava de volta, o que leva horas em tráfego de rede. As regras são junções e agregações em SQL. Como acelerar?
A) Trocar a aplicação do EC2 por uma função do Lambda com mais memória
B) Exportar com `UNLOAD`, transformar no EC2 e recarregar com `COPY`
C) Aumentar a instância do EC2 e manter a leitura e a gravação dos dados
D) Transformar dentro do Redshift com SQL, em uma procedure armazenada

## 99 (marque 1)
Uma tabela do Amazon Redshift guarda pedidos em uma coluna `SUPER`, com um vetor `itens` de tamanho variável. É preciso obter uma linha por item, em SQL, sem recarregar os dados. Como fazer?
A) Navegar o vetor na cláusula `FROM`, com `FROM pedidos p, p.dados.itens i`
B) Extrair com `p.dados.itens[0]`, `p.dados.itens[1]` e assim por diante
C) Aplicar `LISTAGG` sobre a coluna `SUPER` e agrupar por número do pedido
D) Converter a coluna com `JSON_SERIALIZE` e aplicar `SPLIT_PART` por vírgula

## 100 (marque 1)
Um cluster do Amazon EMR precisa copiar 5 TB de arquivos pequenos de texto do S3 para o HDFS antes de um job iterativo, já juntando-os em arquivos maiores. Qual ferramenta do EMR faz a cópia distribuída com a junção?
A) HDFS CLI, com `hdfs dfs -put` executado no nó primário
B) AWS CLI, com `aws s3 sync` executado no nó primário
C) S3DistCp, com as opções `--groupBy` e `--targetSize`
D) AWS DataSync, com o HDFS do cluster como origem da tarefa

## 101 (marque 2)
Em uma máquina de estado do Step Functions, uma tarefa do Lambda falha às vezes por erro transitório e às vezes por dado inválido. O erro transitório deve ser repetido com espera crescente; o dado inválido deve ir direto a um estado de quarentena. O que configurar? Escolha duas.
A) Um `Retry` com `States.ALL` antes dos demais, para cobrir os dois casos
B) Um `Retry` para os erros transitórios, com `BackoffRate` maior que 1
C) Um `Catch` para o erro de dado inválido, com destino à quarentena
D) Um estado Wait antes da tarefa, para reduzir os erros transitórios
E) Um `Catch` com `States.ALL` que volte para a própria tarefa

## 102 (marque 1)
Um único arquivo CSV de 8 GB no S3 tem 40 milhões de linhas, e cada linha precisa de uma chamada curta ao Lambda. O custo de uma execução filha por linha é alto. Como processar com o Step Functions, com pouca mudança no fluxo?
A) Map distribuído lendo o CSV do S3, com `MaxConcurrency` igual a 1
B) Estado Parallel com um ramo para cada bloco de linhas do arquivo
C) Map distribuído lendo o CSV do S3, com `ItemBatcher` para agrupar as linhas
D) Map em linha com o CSV inteiro na entrada, com `MaxConcurrency` de 40

## 103 (marque 1)
Um fluxo do Step Functions trata eventos de dispositivos: são 50 milhões de execuções por dia, cada uma com menos de 30 segundos e gravação idempotente. O custo por transição de estado ficou alto. Que mudança reduz o custo?
A) Converter o fluxo atual para Express editando seu tipo
B) Recriar o fluxo como Express
C) Manter o fluxo como Standard e reduzir a retenção dos logs
D) Manter o fluxo como Standard e acrescentar estados Pass

## 104 (marque 1)
Um fluxo Standard do Step Functions tem 12 etapas e roda por seis horas. Ele falhou ontem na 11ª etapa por falta de uma permissão, já corrigida na função do IAM. Como concluir a execução sem repetir as dez etapas anteriores e sem mudar a definição?
A) Usar o `TestState` na etapa que falhou
B) Iniciar uma nova execução com o mesmo nome
C) Usar o redrive na execução que falhou
D) Iniciar uma nova execução com a mesma entrada

## 105 (marque 1)
Um pipeline no Step Functions envia um arquivo a um parceiro e precisa esperar a confirmação dele, que pode levar dois dias, antes de seguir. A equipe não quer consultar o parceiro de tempos em tempos. Como modelar a espera?
A) Estado Wait de dois dias, seguido de uma verificação
B) Laço de Wait e Choice, com uma consulta a cada cinco minutos
C) Tarefa com `.waitForTaskToken`, retomada por `SendTaskSuccess`
D) Tarefa com `.sync`, que acompanha o parceiro até ele concluir

## 106 (marque 1)
Arquivos chegam ao S3 ao longo do dia. Um workflow do AWS Glue deve começar quando 20 arquivos tiverem chegado ou 10 minutos após o primeiro, o que ocorrer antes. A equipe não quer escrever código. Como iniciar o workflow?
A) Notificação do S3 com destino direto ao workflow e filtro pelo prefixo dos arquivos
B) Gatilho de evento do EventBridge com tamanho de lote 20 e janela de 600 segundos
C) Gatilho agendado do Glue a cada 10 minutos com simultaneidade máxima de 20
D) Gatilho condicional do Glue que espere a conclusão de 20 jobs em até 10 minutos

## 107 (marque 1)
Em um workflow do AWS Glue, dois jobs de limpeza rodam em paralelo. Um crawler deve rodar somente se os dois terminarem com sucesso. Como configurar isso com os recursos do próprio Glue?
A) Gatilho condicional com lógica `ANY` e estado `SUCCEEDED` nos dois jobs
B) Gatilho sob demanda chamado na última linha do script de cada um dos jobs
C) Gatilho condicional com lógica `AND` e estado `SUCCEEDED` nos dois jobs
D) Gatilho agendado para o horário médio em que os dois jobs costumam terminar

## 108 (marque 1)
A equipe quer receber um e-mail sempre que qualquer um dos 60 jobs do AWS Glue falhar ou estourar o tempo limite, sem alterar os scripts. Qual é a solução mais simples?
A) Função do Lambda agendada a cada minuto, que liste as execuções de cada job
B) Bloco `try/except` em cada script, com publicação direta em um tópico do SNS
C) Regra do EventBridge para `Glue Job State Change`, com destino em um tópico do SNS
D) Gatilho condicional para cada job, com um job extra que envie o e-mail

## 109 (marque 1)
Um fluxo do Step Functions falha com `States.DataLimitExceeded` quando uma tarefa devolve à seguinte uma lista de 5 MB. Como corrigir de forma que suporte listas ainda maiores?
A) Aumentar o tempo limite e a memória da função que devolve a lista
B) Comprimir a lista em base64 e passá-la no resultado da tarefa
C) Trocar o tipo do fluxo de Standard para Express em uma nova versão
D) Gravar a lista no S3 e passar entre os estados só o caminho do objeto

## 110 (marque 1)
Uma equipe tem seis DAGs simples do Airflow, que usam só operadores da AWS e rodam poucos minutos por dia. O ambiente provisionado do Amazon MWAA fica ocioso e custa caro. Ela quer manter o Airflow, com permissões do IAM separadas por fluxo. O que avaliar?
A) Um ambiente do Amazon MWAA maior, compartilhado
B) Apache Airflow em uma instância Spot do Amazon EC2
C) Amazon MWAA Serverless
D) Seis ambientes do Amazon MWAA, um para cada DAG

## 111 (marque 1)
Um tópico do SNS recebe avisos de todos os pipelines. O plantão só quer os avisos com `severidade` igual a `critica`, enviada como atributo da mensagem. Os demais assinantes devem continuar recebendo tudo. O que fazer?
A) Criar uma função do Lambda que leia o tópico e reenvie os críticos
B) Adicionar uma política de acesso ao tópico, que negue os avisos comuns
C) Adicionar uma política de filtro à assinatura do plantão
D) Criar um segundo tópico e fazer cada pipeline publicar nos dois

## 112 (marque 2)
As movimentações de cada conta bancária devem ser processadas na ordem em que ocorreram, e contas diferentes podem ser tratadas em paralelo. Um reenvio do produtor em poucos segundos não pode gerar processamento duplo. Como usar o SQS? Escolha duas.
A) Fila padrão com o número da conta como atributo da mensagem
B) Fila padrão com um atraso de entrega de alguns segundos
C) Fila FIFO com um valor único de `MessageGroupId` para todas
D) Identificador da movimentação em `MessageDeduplicationId`
E) Fila FIFO com o número da conta em `MessageGroupId`

## 113 (marque 1)
Um pipeline no Step Functions extrai dados de três sistemas independentes, cada um em cerca de 20 minutos, e só então junta tudo. Hoje, as extrações rodam em sequência. Como reduzir o tempo total, mantendo a junção no fim?
A) Usar um estado Choice com três regras, seguido da junção
B) Usar três estados Pass antes das extrações, seguidos da junção
C) Usar três execuções separadas, com a junção em horário fixo
D) Usar um estado Parallel com três ramos, seguido da junção

## 114 (marque 2)
Mensagens que falham três vezes em uma fila do SQS vão para uma DLQ, mas a equipe só descobre dias depois, quando algumas já expiraram. Como ser avisada logo e ter mais tempo para tratar? Escolha duas.
A) Alarme do CloudWatch na DLQ para `ApproximateNumberOfMessagesVisible` maior que zero, com aviso no SNS
B) Retenção de 14 dias na DLQ
C) `maxReceiveCount` de 100 na fila principal
D) Alarme do CloudWatch na fila principal para `NumberOfMessagesSent` igual a zero, com aviso no SNS
E) Tempo de visibilidade de 12 horas na DLQ

## 115 (marque 1)
Uma função do Lambda, invocada centenas de vezes por minuto, cria um cliente do boto3 e carrega um arquivo de referência de 30 MB a cada invocação. O arquivo muda uma vez por mês. Como reduzir a duração com uma mudança pequena no código?
A) Mover a carga do arquivo para uma segunda função, chamada pelo handler
B) Mover a criação do cliente e a carga do arquivo para fora do handler
C) Aumentar o tempo limite da função para acomodar a carga do arquivo
D) Dividir o arquivo de referência em partes e ler uma de cada vez

## 116 (marque 1)
Uma função do Lambda de 512 MB comprime arquivos e leva 40 segundos. O uso de memória não passa de 200 MB, mas a CPU fica no máximo. Como deixá-la mais rápida sem mudar o código?
A) Reduzir a memória para 256 MB, próxima do uso real
B) Ativar a simultaneidade provisionada em um alias
C) Aumentar a memória configurada para a função
D) Aumentar o armazenamento efêmero em `/tmp`

## 117 (marque 1)
Uma função de ingestão em lote usa toda a simultaneidade da conta nos picos e provoca throttling em uma função crítica de pagamentos. É preciso garantir capacidade para pagamentos e impedir que a ingestão passe de 200 execuções simultâneas. O que configurar?
A) Uma fila de mensagens mortas nas duas funções, com 200 tentativas
B) Simultaneidade reservada nas duas funções, com 200 na de ingestão
C) Mais memória na função de pagamentos, com 200 MB na de ingestão
D) Simultaneidade provisionada nas duas funções, com 200 na de ingestão

## 118 (marque 1)
Uma função do Lambda em Java atende uma API de dados das 8h às 18h. As primeiras chamadas de cada pico levam seis segundos por causa da inicialização. É preciso manter a latência baixa nesse horário e não pagar por capacidade parada à noite. O que usar?
A) Uma chamada agendada por minuto, para manter a função aquecida
B) Simultaneidade provisionada, com o valor do pico durante todo o dia
C) Simultaneidade reservada, com o valor do pico durante todo o dia
D) Simultaneidade provisionada, com escalonamento agendado para o horário

## 119 (marque 2)
Funções do Lambda precisam compartilhar uma biblioteca de 15 GB de dados de referência, lida e atualizada por várias funções como arquivos. O time decidiu usar o Amazon EFS. O que é necessário para montar o sistema de arquivos? Escolha duas.
A) Informar um ponto de acesso do EFS e um caminho local em `/mnt/`
B) Conectar a função à VPC em que estão os destinos de montagem do EFS
C) Incluir na função uma camada com o utilitário `amazon-efs-utils`
D) Executar `mount -t nfs4` no início do handler com o endereço do EFS
E) Aumentar o armazenamento efêmero da função para mais de 15 GB

## 120 (marque 1)
Uma função do Lambda baixa um arquivo ZIP de 3 GB, extrai o conteúdo localmente e grava os arquivos no S3. Ela falha com erro de falta de espaço em disco. Os arquivos não são reutilizados entre invocações. Qual é o ajuste mais simples?
A) Aumentar a memória da função para o máximo
B) Aumentar o armazenamento efêmero da função
C) Montar um sistema de arquivos do Amazon EFS
D) Empacotar a função como imagem de contêiner

## 121 (marque 1)
Um script em Python no Lambda baixa 400 objetos pequenos do S3, um após o outro, e passa quase todo o tempo esperando a rede. Como reduzir a duração sem mudar de serviço?
A) Dividir o trabalho em processos, um para cada vCPU da função
B) Comprimir os objetos na memória logo após cada download feito
C) Baixar os objetos em paralelo com um conjunto de threads
D) Trocar a lista de chaves por um gerador, para economizar memória

## 122 (marque 1)
Um job do AWS Glue lê uma tabela do Data Catalog com cinco anos de partições por dia e, em seguida, aplica um filtro para usar só o dia anterior. O job passa a maior parte do tempo listando e lendo dados que descarta. O que mudar no código?
A) Aplicar `cache` no DynamicFrame convertido, antes do filtro
B) Aplicar `Filter.apply` logo após a leitura, com a data desejada
C) Informar `push_down_predicate` na leitura, com a data desejada
D) Aplicar `repartition` pela data logo depois da leitura da tabela

## 123 (marque 1)
Um job PySpark usa uma função Python comum, registrada como UDF, para deixar textos em minúsculas e remover espaços. Ela consome 60% do tempo do job em um conjunto de bilhões de linhas. Qual mudança tende a trazer o maior ganho?
A) Trocar a UDF por um laço sobre o resultado de `toLocalIterator()`
B) Trocar a UDF por funções nativas, como `lower` e `trim`
C) Registrar a mesma UDF também para uso em consultas do Spark SQL
D) Marcar a mesma UDF como não determinística no registro da função

## 124 (marque 1)
Uma tabela de eventos tem várias versões de cada pedido, com a coluna `atualizado_em`. É preciso obter, em SQL, a linha completa mais recente de cada pedido, com uma única linha por pedido mesmo se houver empate na data. Qual abordagem usar?
A) `RANK()` particionado por pedido, em ordem decrescente, filtrando o valor 1
B) `MAX(atualizado_em)` com `GROUP BY` em todas as colunas da tabela de eventos
C) `SELECT DISTINCT` em todas as colunas, em ordem decrescente de atualização
D) `ROW_NUMBER()` particionado por pedido, em ordem decrescente, filtrando o valor 1

## 125 (marque 1)
A tabela `funcionario` do Amazon Redshift tem as colunas `id` e `gestor_id`. Um relatório precisa listar toda a cadeia abaixo de uma diretora, com um número de níveis que varia por área. Como escrever a consulta?
A) Com `GROUP BY gestor_id`, contando os subordinados de cada gestor
B) Com três autojunções da tabela, uma para cada nível da hierarquia
C) Com `LAG(gestor_id)`, em uma janela ordenada pela coluna `id`
D) Com `WITH RECURSIVE`, unindo a tabela ao resultado do nível anterior

## 126 (marque 1)
Um engenheiro representa as dependências entre 80 tabelas como um grafo dirigido: cada aresta vai da origem para a tabela derivada. Ele precisa de uma ordem de execução em que toda origem seja processada antes das derivadas. Qual algoritmo aplicar?
A) Ordenação topológica, válida quando o grafo não tem ciclos
B) Caminho mais curto de Dijkstra, a partir da tabela maior
C) Busca binária, aplicada sobre os nomes das tabelas em ordem
D) Ordenação por mesclagem, aplicada sobre o tamanho das tabelas

## 127 (marque 1)
Um programa em Python precisa verificar, para cada um de 50 milhões de eventos, se o identificador está em uma lista de 2 milhões de bloqueados. A lista fica em memória como `list`, e o processo leva horas. Qual mudança reduz mais o tempo?
A) Guardar os bloqueados em um `set`, baseado em tabela hash
B) Guardar os bloqueados em uma `list` ordenada, com o operador `in`
C) Guardar os bloqueados em uma `tuple`, que não pode ser alterada
D) Guardar os bloqueados em uma `deque`, com acesso pelas pontas

## 128 (marque 1)
Um pipeline serverless tem duas funções do Lambda, um fluxo do Step Functions e uma tabela do DynamoDB. A equipe quer descrever tudo em um modelo curto, testar as funções localmente e implantar com poucos comandos. O que usar?
A) AWS Systems Manager, com um documento de automação por recurso
B) AWS CloudFormation, com os recursos completos e um script
C) AWS SAM, com recursos `AWS::Serverless` e a CLI do SAM
D) AWS CLI, com um comando de criação para cada um dos recursos

## 129 (marque 1)
Em um modelo do AWS SAM, a definição do Step Functions fica em um arquivo separado e precisa do ARN de uma função criada no mesmo modelo. Os ARNs mudam por ambiente. Como ligar os dois sem escrever ARNs fixos?
A) Usar `Outputs` com o ARN da função e copiá-lo no arquivo
B) Usar `Metadata` com o nome lógico da função no arquivo
C) Usar `DefinitionSubstitutions` com `!GetAtt` da função
D) Usar `Mappings` com os ARNs de cada um dos ambientes

## 130 (marque 1)
Uma nova versão de uma função do Lambda, em um pipeline de streaming definido com AWS SAM, deve receber 10% das invocações por cinco minutos. Se um alarme de erros disparar, a versão anterior deve voltar sozinha. O que configurar no modelo?
A) Duas funções separadas, com o alarme ligado a uma troca manual de gatilho
B) `AutoPublishAlias` e `DeploymentPreference` do tipo canário, com o alarme
C) `DeploymentPreference` do tipo `AllAtOnce`, com o alarme informado na lista
D) `ReservedConcurrentExecutions` com 10% do valor atual, junto com o alarme

## 131 (marque 1)
Uma equipe de engenheiros Python mantém pipelines iguais em desenvolvimento, teste e produção, com tamanhos diferentes. Ela quer definir a infraestrutura em Python, com laços e classes reutilizáveis, gerando CloudFormation. O que adotar?
A) AWS Config, com um pacote de conformidade para cada ambiente
B) AWS CDK, com uma pilha parametrizada por ambiente
C) AWS SAM, com um modelo YAML separado para cada ambiente
D) Boto3, com um script que crie os recursos de cada ambiente

## 132 (marque 1)
Uma pilha do CloudFormation contém um stream do Kinesis, jobs do Glue e uma tabela do DynamoDB com dados de produção. Antes de atualizá-la, a equipe quer saber se algum recurso será recriado, sem aplicar nada. O que fazer?
A) Criar um conjunto de alterações e verificar o campo `Replacement`
B) Executar a detecção de desvios (drift) e verificar cada recurso
C) Validar o modelo com `validate-template` e verificar os avisos
D) Atualizar a pilha e cancelar se algum recurso for recriado

## 133 (marque 2)
Uma tabela do DynamoDB com dados de produção é criada por um modelo do CloudFormation. A equipe teme perdê-la se alguém excluir a pilha ou mudar uma propriedade que exija recriar a tabela. O que declarar no recurso? Escolha duas.
A) `UpdateReplacePolicy: Retain`
B) `CreationPolicy: ResourceSignal`
C) `DependsOn` com o nome da própria tabela
D) `UpdatePolicy: AutoScalingReplacingUpdate`
E) `DeletionPolicy: Retain`

## 134 (marque 2)
Engenheiros alteram scripts do AWS Glue direto no console de produção, e erros só aparecem no relatório do dia seguinte. A empresa quer adotar CI/CD. Quais práticas atacam a causa? Escolha duas.
A) Copiar os scripts para um bucket com versionamento uma vez por semana
B) Guardar os scripts no Git e implantar só pelo pipeline, após revisão
C) Executar testes das transformações a cada mudança, com dados de exemplo
D) Agendar o job para mais cedo, para sobrar tempo de corrigir o relatório
E) Dar acesso de administrador à equipe, para corrigir os erros mais depressa

## 135 (marque 1)
Uma equipe quer testar em segundos, no computador do desenvolvedor, a lógica de limpeza de um job do AWS Glue, sem iniciar workers nem ler o S3. Hoje, toda a lógica está misturada às leituras e gravações do script. Qual é o primeiro passo?
A) Criar um segundo job com os mesmos dados e comparar os resultados à mão
B) Separar a transformação em funções que recebem e devolvem DataFrames
C) Adicionar mensagens de log a cada linha do script e executar o job
D) Reduzir o job para dois workers e executá-lo com uma amostra do S3

## 136 (marque 1)
Uma função do Lambda em Python usa bibliotecas de análise e um modelo que somam 2 GB depois de descompactados. A implantação como arquivo ZIP é recusada pelo tamanho. O código deve continuar no Lambda, sem baixar dependências na execução. Como empacotar?
A) Como ZIP menor, com instalação por `pip` em `/tmp` no início
B) Como ZIP enviado ao S3 em vez do envio direto pelo console
C) Como ZIP dividido em cinco camadas de 400 MB cada uma
D) Como imagem de contêiner publicada no Amazon ECR

## 137 (marque 1)
Um engenheiro explica à equipe por que o Spark processa 10 TB mais rápido que um único servidor. Qual descrição está correta sobre computação distribuída nesse caso?
A) Os dados são copiados por inteiro para cada nó, que processa todos eles
B) Os dados são divididos em partições processadas em paralelo por vários nós
C) Os dados são processados por um nó por vez, na ordem em que foram gravados
D) Os dados são reunidos na memória do driver, que distribui os resultados

## 138 (marque 1)
Um script Bash executa `extrair.sh | gzip > dados.gz` e depois envia o arquivo ao S3. Quando a extração falha, o script segue e envia um arquivo incompleto. Como fazer o script parar no erro?
A) Adicionar `nohup` antes do comando de extração
B) Adicionar `set -euo pipefail` no início do script
C) Adicionar somente `set -e` no início do script
D) Adicionar `|| true` ao final da linha da extração

## 139 (marque 1)
A mesma pilha de ingestão, com stream, funções e alarmes, precisa existir em 15 contas da organização e em duas regiões. Contas novas de uma OU devem recebê-la sem ação manual. Como implantar?
A) Um modelo compartilhado em um bucket do S3, que cada conta implante quando for criada
B) CloudFormation com pilhas aninhadas, implantadas a partir da conta de gerenciamento
C) Um script com a CLI que assuma uma função em cada conta e crie a pilha em cada região
D) CloudFormation StackSets com permissões gerenciadas pelo serviço e implantação automática

## 140 (marque 1)
Um relatório em SQL precisa mostrar, para cada loja e dia, a venda do dia e o total acumulado no mês, sem perder as linhas diárias. A tabela tem uma linha por loja e dia. Qual expressão calcula o acumulado?
A) `SUM(venda) OVER (PARTITION BY loja, mes)`
B) `SUM(venda) OVER (PARTITION BY loja, dia ORDER BY mes ROWS UNBOUNDED PRECEDING)`
C) `SUM(venda)` com `GROUP BY loja, mes`
D) `SUM(venda) OVER (PARTITION BY loja, mes ORDER BY dia ROWS UNBOUNDED PRECEDING)`