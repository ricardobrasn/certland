## 1 (marque 1)
Um stream provisionado do Kinesis Data Streams tem quatro consumidores que usam `GetRecords`. Depois da entrada do quarto, todos recebem `ReadProvisionedThroughputExceeded`, embora a escrita ocupe só metade da capacidade. Cada consumidor precisa ler com latência baixa e sem afetar os outros. O que fazer?
A) Aumentar a retenção do stream para sete dias e reiniciar os consumidores
B) Registrar os consumidores com enhanced fan-out e ler por `SubscribeToShard`
C) Trocar a chave de partição por um valor aleatório em todos os produtores
D) Aumentar o intervalo entre as chamadas `GetRecords` de cada consumidor

## 2 (marque 1)
Sensores enviarão 6.000 registros por segundo de 0,5 KB cada a um stream provisionado do Kinesis Data Streams, com chaves bem distribuídas. Haverá um único consumidor. Qual é o menor número de shards que suporta a gravação?
A) 6 shards
B) 3 shards
C) 12 shards
D) 2 shards

## 3 (marque 1)
Um stream com 20 shards rejeita gravações por excesso de vazão, mas o uso total está em 25%. Os produtores usam o código do país como chave de partição, e 80% dos eventos são do Brasil. A ordem só importa dentro de cada pedido. Qual é a correção mais adequada?
A) Usar o identificador do pedido como chave de partição
B) Usar uma chave fixa para que a ordem global seja mantida
C) Ativar o enhanced fan-out para todos os consumidores do stream
D) Dobrar a quantidade de shards e manter o país como chave

## 4 (marque 1)
Um produtor chama `PutRecords` com lotes de 500 registros no Kinesis Data Streams. A chamada retorna HTTP 200, mas parte dos registros não aparece no stream. O que o código deve fazer?
A) Verificar `FailedRecordCount` e reenviar só os registros que falharam
B) Reduzir os lotes para 250 registros, o que torna a gravação atômica
C) Tratar somente respostas diferentes de 200, pois elas indicam falha
D) Reenviar o lote inteiro sempre que `FailedRecordCount` for maior que zero

## 5 (marque 1)
Um produtor em Java grava milhões de registros de 100 bytes por minuto no Kinesis Data Streams e esgota o limite de registros por shard, com pouco uso em bytes. A aplicação tolera algumas centenas de milissegundos de atraso no envio. Como aproveitar melhor os shards existentes?
A) Usar a Kinesis Producer Library com agregação de registros
B) Trocar `PutRecords` por chamadas `PutRecord` em paralelo
C) Reduzir a retenção do stream ao mínimo de 24 horas
D) Comprimir cada registro com GZIP antes do envio ao stream

## 6 (marque 1)
Uma aplicação com a Kinesis Client Library atrasa a leitura do stream. Os trabalhadores têm CPU livre e o stream não registra excesso de leitura, mas os logs mostram `ProvisionedThroughputExceededException` nas gravações de checkpoint. O que corrigir?
A) O tipo de instância usado pelos trabalhadores
B) O período de retenção configurado no stream
C) A capacidade da tabela do DynamoDB usada pela KCL
D) A quantidade de shards do stream de origem

## 7 (marque 2)
Um erro de cálculo em um consumidor do Kinesis Data Streams foi descoberto três dias depois. A equipe quer corrigir o código e reprocessar os eventos a partir do instante da falha, sem pedir nada aos produtores. Quais condições tornam isso possível? Escolha duas.
A) Retenção do stream configurada para mais de três dias antes do incidente
B) Aumento da retenção logo depois da descoberta do erro
C) Leitura iniciada com um iterador do tipo `AT_TIMESTAMP`
D) Leitura iniciada com um iterador do tipo `LATEST`
E) Divisão dos shards para recriar os registros já lidos

## 8 (marque 1)
Uma aplicação gera eventos JSON que devem chegar ao S3 com até alguns minutos de atraso. Não há outros consumidores nem necessidade de reler os eventos no stream. A equipe não quer escrever consumidores nem gerenciar capacidade. Qual opção atende com menor esforço?
A) Gravar cada evento como um objeto no S3 com `PutObject` a partir da aplicação
B) Enviar os eventos direto ao Amazon Data Firehose, com o S3 como destino
C) Enviar os eventos ao Kinesis Data Streams e gravar no S3 com uma aplicação KCL
D) Enviar os eventos ao Amazon MSK e configurar um conector de S3 no MSK Connect

## 9 (marque 1)
Um fluxo do Amazon Data Firehose recebe linhas em CSV e deve gravar arquivos Parquet no S3. A conversão de formato foi ativada, mas os registros vão para o prefixo de erro. O que falta?
A) Um classificador CSV do Glue associado à tabela de esquema
B) Um buffer maior para o Firehose montar grupos de linhas do Parquet
C) Uma função do Lambda que transforme cada linha CSV em JSON
D) Um crawler do Glue que catalogue os arquivos Parquet gravados

## 10 (marque 1)
Eventos JSON de vários clientes chegam a um único fluxo do Amazon Data Firehose. No S3, eles devem ficar em prefixos separados por `customer_id`, campo presente no próprio evento. Qual recurso faz isso sem um job posterior?
A) Um crawler do Glue configurado para criar partições
B) Prefixo personalizado com o espaço de nomes `timestamp`
C) Particionamento dinâmico com extração da chave por expressão JQ
D) Notificação de eventos do S3 que mova cada objeto entregue

## 11 (marque 1)
Um fluxo do Amazon Data Firehose entrega ao S3 milhares de arquivos de poucos KB por dia, e as consultas do Athena ficaram lentas. O painel que usa esses dados é atualizado a cada hora. Qual ajuste é o mais simples?
A) Diminuir o intervalo do buffer para entregar com mais frequência
B) Aumentar o tamanho e o intervalo do buffer de entrega
C) Ativar a compactação GZIP e manter os mesmos valores de buffer
D) Ativar o particionamento dinâmico por minuto da ocorrência

## 12 (marque 1)
Uma função do Lambda transforma registros em um fluxo do Amazon Data Firehose. Eventos de teste devem ser descartados sem ir para o destino nem para o prefixo de erro. O que a função deve devolver para eles?
A) O mesmo `recordId` com `result` igual a `Dropped`
B) Uma lista de resposta sem os registros de teste
C) Uma exceção, para que o Firehose ignore o registro
D) O mesmo `recordId` com `result` igual a `ProcessingFailed`

## 13 (marque 1)
Uma empresa usa Apache Kafka em servidores próprios, com produtores e consumidores escritos para a API do Kafka. Ela quer migrar para a AWS sem reescrever essas aplicações e sem dimensionar brokers, pois a carga varia muito. Qual serviço escolher?
A) Amazon MSK Serverless
B) Kinesis Data Streams sob demanda
C) Amazon MQ com um broker gerenciado
D) Amazon MSK com brokers provisionados

## 14 (marque 1)
Uma equipe precisa copiar continuamente tópicos do Amazon MSK para o OpenSearch com um conector do Kafka Connect que já usa em outro ambiente. Ela não quer manter instâncias para executar o conector. O que usar?
A) MSK Connect, com o conector enviado como plugin personalizado
B) MSK Replicator, com o domínio do OpenSearch como destino
C) Amazon AppFlow, com o tópico do Kafka cadastrado como origem
D) Amazon EC2 com Auto Scaling, executando o conector em modo distribuído

## 15 (marque 1)
Um tópico do Kafka no Amazon MSK tem 6 partições e um grupo de 6 consumidores que não acompanha a produção. A equipe subiu mais 6 consumidores no mesmo grupo, mas o atraso não caiu. Por quê?
A) Os consumidores novos só leem mensagens gravadas antes de sua entrada
B) O MSK limita cada grupo a 6 consumidores por broker do cluster
C) Consumidores novos precisam de um grupo próprio para dividir a mesma leitura
D) Cada partição é lida por só um consumidor do grupo; os 6 novos ficaram ociosos

## 16 (marque 1)
Um pipeline precisa reagir a alterações em uma tabela do DynamoDB e comparar o preço antigo com o novo de cada produto. Quem processa é uma função do Lambda. Como configurar o DynamoDB Streams?
A) Com o tipo de exibição `NEW_IMAGE`
B) Com o tipo de exibição `OLD_IMAGE`, consultando a tabela
C) Com o tipo de exibição `NEW_AND_OLD_IMAGES`
D) Com o tipo de exibição `KEYS_ONLY`, consultando a tabela

## 17 (marque 1)
As alterações de uma tabela do DynamoDB devem alimentar cinco aplicações e ficar disponíveis para reprocessamento por sete dias. O DynamoDB Streams já está em uso, mas não atende. Qual mudança resolve com pouco código?
A) Agendar exportações completas diárias da tabela para o S3
B) Ativar o TTL na tabela para guardar as alterações por sete dias
C) Aumentar a retenção do DynamoDB Streams da tabela para sete dias
D) Ativar o envio da tabela para o Kinesis Data Streams com retenção de sete dias

## 18 (marque 1)
Toda noite, o conteúdo de uma tabela do DynamoDB com 3 TB precisa ir para o data lake no S3. Um `Scan` está consumindo a capacidade de leitura e afetando a aplicação. Como fazer a carga sem esse impacto?
A) Usar o `Scan` paralelo com vários segmentos durante a noite
B) Usar a exportação para o S3, com a recuperação pontual ativada
C) Ativar o DynamoDB Accelerator e executar o `Scan` pelo cluster
D) Criar um índice secundário global e executar o `Scan` nele

## 19 (marque 1)
Um banco Oracle local de 800 GB deve ser copiado para o data lake no S3 e, depois, manter as alterações chegando com poucos minutos de atraso. O banco precisa continuar em uso. Que tipo de tarefa do AWS DMS configurar?
A) Carga completa com replicação contínua (CDC)
B) Somente carga completa, repetida a cada hora
C) Somente carga completa, com validação de dados
D) Somente CDC, iniciada na data de hoje

## 20 (marque 2)
Uma tarefa do AWS DMS com CDC a partir de um Amazon RDS para MySQL conclui a carga completa, mas falha ao iniciar a replicação contínua. O que verificar na origem? Escolha duas.
A) Se há uma réplica de leitura para uso exclusivo do DMS
B) Se os backups automáticos estão ativados na instância
C) Se `binlog_format` está definido como `ROW`
D) Se o Performance Insights está ativado na instância
E) Se a instância está configurada em Multi-AZ

## 21 (marque 1)
Uma tarefa do AWS DMS migra uma tabela com uma coluna de documentos. O maior tem 40 KB, mas a tarefa está em modo LOB completo e avança muito devagar. Como acelerar sem perder conteúdo?
A) Usar o modo LOB limitado, com tamanho máximo de 16 KB
B) Remover a coluna com uma regra de transformação
C) Usar o modo LOB limitado, com tamanho máximo acima de 40 KB
D) Manter o modo LOB completo e reduzir o tamanho dos blocos

## 22 (marque 1)
As alterações de um banco PostgreSQL devem chegar em segundos a três aplicações de streaming distintas, que podem precisar reler as últimas horas. Qual arquitetura com o AWS DMS atende melhor?
A) Uma tarefa de CDC com o S3 como destino e um crawler por hora
B) Uma tarefa de CDC com o Kinesis Data Streams como destino
C) Uma tarefa de carga completa com o Kinesis Data Streams como destino
D) Três tarefas de CDC, uma gravando no banco de cada aplicação

## 23 (marque 1)
Um banco SQL Server tem 400 tabelas, mas o data lake só precisa das tabelas do esquema `vendas` e apenas dos pedidos com data a partir de 2025. Como limitar o que o AWS DMS transfere?
A) Uma instância de replicação menor, com menos memória e armazenamento
B) Regras de seleção no mapeamento de tabelas, com filtro na coluna de data
C) Regras de transformação que renomeiem as tabelas indesejadas
D) Uma política de ciclo de vida que apague do S3 o que não é necessário

## 24 (marque 1)
O time comercial quer que os registros novos ou alterados do Salesforce cheguem ao S3 a cada hora, já em Parquet e sem código. Qual serviço configurar?
A) AWS DMS, com o Salesforce como endpoint de origem
B) Amazon AppFlow, com fluxo agendado e transferência incremental
C) AWS Lambda agendado, chamando a API do Salesforce
D) AWS DataSync, com uma tarefa agendada a cada hora

## 25 (marque 1)
Analistas consultam no Amazon Redshift os pedidos gravados no Aurora MySQL. Hoje há um pipeline de ETL próprio que falha com frequência. A equipe quer os dados quase em tempo real, sem manter pipeline e sem carregar o Aurora com consultas analíticas. O que usar?
A) Uma integração zero-ETL do Aurora com o Amazon Redshift
B) Um job do AWS Glue que leia as tabelas por JDBC a cada hora
C) Uma consulta federada do Redshift ao endpoint do Aurora
D) Uma exportação de snapshot do Aurora para o S3 todos os dias

## 26 (marque 1)
Parceiros gravam arquivos em um prefixo do S3 em horários imprevisíveis. Cada arquivo novo deve ser carregado uma única vez em uma tabela do Amazon Redshift, sem Lambda nem orquestrador. Qual recurso atende?
A) Uma view materializada de ingestão em streaming sobre o bucket
B) Uma tabela externa do Redshift Spectrum sobre o prefixo do S3
C) Uma integração de eventos do S3 com um `COPY JOB` automático
D) Uma consulta agendada que execute `COPY` do prefixo a cada 5 minutos

## 27 (marque 1)
Uma view materializada do Amazon Redshift faz ingestão em streaming de JSON do Kinesis. Ela extrai 30 campos com `JSON_EXTRACT_PATH_TEXT`, e a atualização está cada vez mais lenta. O que melhora o desempenho da ingestão?
A) Trocar o Kinesis por arquivos JSON no S3 com `COPY` a cada minuto
B) Gravar o registro como `SUPER` com `JSON_PARSE` e extrair os campos depois
C) Criar 30 views materializadas, cada uma com um campo extraído
D) Converter os campos para `VARCHAR(65535)` na definição da view

## 28 (marque 1)
Um `COPY` de arquivos JSON para o Amazon Redshift termina sem erro, mas quase todas as colunas ficam nulas. Os campos do JSON são aninhados e têm nomes diferentes das colunas da tabela. Os arquivos não podem ser alterados. O que usar na carga?
A) A opção `MAXERROR`, com um valor alto para tolerar os campos divergentes
B) A opção `FORMAT JSON 'auto ignorecase'`, que associa campos e colunas
C) A opção `ACCEPTINVCHARS`, que corrige os campos não reconhecidos
D) Um arquivo JSONPaths no S3 que associe cada caminho do JSON a uma coluna

## 29 (marque 1)
Um servidor NFS local acumula 200 GB de arquivos novos ou alterados por dia, em um total de 30 TB. Todas as noites, só as diferenças devem ir para o S3, com verificação de integridade e limite de banda, sem scripts próprios. O que usar?
A) Um script com `aws s3 sync` agendado no `cron` do servidor
B) Amazon Data Firehose, com o agente do Kinesis instalado no servidor
C) AWS DMS, com uma instância de replicação e uma tarefa de CDC
D) AWS DataSync, com um agente local e uma tarefa agendada

## 30 (marque 1)
Uma função do Lambda consome um stream do Kinesis com 10 shards. Cada lote leva 3 segundos por causa de chamadas externas, e o `IteratorAge` cresce. Os shards não estão saturados. É preciso aumentar o paralelismo e manter a ordem por chave de partição. O que ajustar?
A) A simultaneidade reservada da função
B) O `ParallelizationFactor` do mapeamento de origem
C) O `MaximumRetryAttempts` do mapeamento de origem
D) O `MaximumBatchingWindowInSeconds` do mapeamento

## 31 (marque 2)
Um registro malformado faz uma função do Lambda falhar ao ler do Kinesis. O mesmo lote é repetido por horas e trava o shard. A equipe quer isolar o registro ruim, seguir adiante e guardar a referência dele para análise. O que configurar no mapeamento? Escolha duas.
A) Um destino em caso de falha, como uma fila do SQS
B) Divisão do lote em caso de erro, com um limite de tentativas
C) Um tamanho de lote maior, para diluir o registro malformado
D) Uma retenção maior no stream, para conservar os registros
E) Uma fila de mensagens mortas (DLQ) nas configurações da função

## 32 (marque 1)
Uma função do Lambda processa em ordem um lote de 100 registros do Kinesis e falha no 60º. Hoje, os 59 anteriores são gravados de novo no destino a cada repetição. Com `ReportBatchItemFailures` ativado, o que a função deve devolver?
A) Os números de sequência dos 59 registros já processados
B) Uma exceção cuja mensagem contém o número de sequência
C) Uma lista `batchItemFailures` vazia, com o erro no log
D) O número de sequência do 60º registro em `batchItemFailures`

## 33 (marque 1)
Uma equipe precisa somar vendas por loja a cada minuto a partir do Kinesis Data Streams. A lógica é simples, já está em uma função do Lambda, e a equipe não quer outro serviço nem um banco para guardar o total parcial. O que usar?
A) Uma janela em cascata (tumbling window) de 60 segundos no mapeamento
B) Uma janela de agrupamento (batching window) de 60 segundos no mapeamento
C) Uma variável global na função, zerada pelo código a cada minuto
D) Uma aplicação do Managed Service para Apache Flink com janela de um minuto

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
B) Criar três notificações de eventos do S3 com um filtro por tamanho
C) Enviar eventos do S3 ao EventBridge e filtrar pelo tamanho em uma regra
D) Criar uma notificação do S3 para o SNS e filtrar o tamanho por prefixo

## 37 (marque 2)
Picos de até 50.000 arquivos por hora chegam ao S3, e cada um é processado por uma função do Lambda que grava em um banco. Alguns eventos se perdem quando o banco falha, e outros são processados duas vezes. Como tornar a ingestão confiável? Escolha duas.
A) Gravar de forma idempotente, com a chave e a versão do objeto como identificador
B) Ativar o versionamento do bucket para impedir eventos duplicados
C) Aumentar o tempo limite da função até o banco voltar a responder
D) Enviar as notificações do S3 a uma fila do SQS lida pela função
E) Trocar a notificação do S3 por uma invocação síncrona da função

## 38 (marque 1)
Uma empresa tem 800 cargas de lojas agendadas no EventBridge Scheduler, todas às 2h. O disparo simultâneo sobrecarrega a API de origem. Cada carga pode começar em qualquer momento entre 2h e 3h. Qual é a mudança mais simples?
A) Configurar uma política de repetição com até 185 tentativas por agendamento
B) Configurar uma janela de tempo flexível de 60 minutos nos agendamentos
C) Definir um horário diferente para cada um dos 800 agendamentos
D) Trocar os agendamentos por uma única regra com expressão `rate(1 hour)`

## 39 (marque 1)
Um DAG diário do Apache Airflow foi publicado hoje com `start_date` de 90 dias atrás e `catchup=True`. O ambiente iniciou dezenas de execuções e sobrecarregou a origem. A equipe só queria cargas a partir de agora. O que corrigir?
A) Definir `retries=0` nas tarefas do DAG
B) Definir `catchup=False` no DAG
C) Definir `max_active_runs=1` no DAG
D) Definir `depends_on_past=True` nas tarefas

## 40 (marque 1)
Um crawler e um job do AWS Glue devem rodar às 6h (UTC), só de segunda a sexta. A equipe quer usar apenas recursos do próprio Glue. Qual configuração usar?
A) Gatilho agendado com `rate(1 day)` a partir das 6h
B) Gatilho condicional com espera até as 6h
C) Gatilho agendado com `cron(0 6 ? * MON-FRI *)`
D) Gatilho agendado com `cron(6 0 ? * MON-FRI *)`

## 41 (marque 1)
Um fornecedor só aceita chamadas à sua API a partir de endereços IP cadastrados. A ingestão é feita por uma função do Lambda, que hoje sai com IPs variáveis. Como garantir um IP de saída fixo?
A) Associar um IP elástico às interfaces de rede criadas pelo Lambda na VPC
B) Ligar a função a sub-redes privadas com rota para um NAT gateway com IP elástico
C) Informar ao fornecedor os intervalos de IP da AWS publicados para a região
D) Ligar a função a sub-redes públicas com rota para um internet gateway

## 42 (marque 1)
Uma API do Amazon API Gateway recebe dados de três parceiros, que enviam sempre dos mesmos blocos de IP. Chamadas de qualquer outra origem devem ser recusadas pela própria API. O que configurar com menor esforço?
A) Uma política de recursos na API, com `aws:SourceIp` limitado aos três blocos
B) Um plano de uso com uma chave de API diferente para cada um dos parceiros
C) Um grupo de segurança associado à API, com regras de entrada para os blocos
D) Uma verificação do endereço de origem dentro da função do Lambda de destino

## 43 (marque 1)
Um job do AWS Glue em sub-redes privadas de uma VPC vai ler um banco local por uma VPN. O firewall da empresa só libera origens cadastradas, e o job usa vários endereços a cada execução. O que cadastrar no firewall?
A) Os blocos CIDR das sub-redes usadas pela conexão do Glue
B) Os intervalos públicos do serviço Glue divulgados pela AWS
C) O IP elástico do NAT gateway que atende essas sub-redes
D) O nome DNS do endpoint de interface do Glue criado na VPC

## 44 (marque 1)
Um script de ingestão chama uma API que responde HTTP 429 nos horários de pico. Vinte cópias do script repetem a chamada a cada segundo exato, e a API segue recusando. Qual estratégia de repetição usar?
A) Espera exponencial sem variação e sem limite de tentativas
B) Espera exponencial com variação aleatória, respeitando `Retry-After`
C) Espera fixa de cinco segundos, igual em todas as cópias do script
D) Repetição imediata, até um máximo de dez tentativas por chamada

## 45 (marque 1)
Um fluxo do AWS Step Functions precisa chamar a API REST de um provedor externo com um token OAuth e passar a resposta ao próximo passo. A equipe quer evitar uma função do Lambda só para isso. O que usar?
A) Uma tarefa de atividade executada por um trabalhador em uma instância do EC2
B) Uma integração do SDK da AWS com o endereço do provedor externo como recurso
C) Uma tarefa HTTP que use uma conexão do EventBridge para a autenticação
D) Um estado Pass com o token no campo `Result` e o endereço da API em `Next`

## 46 (marque 1)
Um job do AWS Glue grava em uma tabela provisionada do DynamoDB que também atende a aplicação. Durante a carga, a aplicação sofre throttling. O job pode demorar mais. Qual ajuste é o mais direto?
A) Aumentar o número de workers do job para terminar antes
B) Reduzir `dynamodb.throughput.read.percent` na gravação do job
C) Ativar o DAX na tabela para que ele absorva as gravações do job
D) Reduzir `dynamodb.throughput.write.percent` na gravação do job

## 47 (marque 1)
Uma tabela sob demanda do DynamoDB, hoje com pouco uso, receberá uma carga em massa de gravações às 20h, com dez vezes o maior pico já registrado. A equipe quer evitar throttling logo no início, sem trocar o modo de capacidade. O que fazer antes?
A) Ativar o DynamoDB Streams para enfileirar as gravações excedentes
B) Aumentar a vazão aquecida (warm throughput) de escrita da tabela
C) Definir uma vazão máxima sob demanda igual ao pico previsto
D) Criar um índice secundário global com outra chave de partição

## 48 (marque 1)
Centenas de execuções simultâneas do Lambda gravam eventos em um Amazon RDS para PostgreSQL, e o banco recusa conexões por excesso, embora a CPU esteja baixa. O que resolve com pouca mudança no código?
A) Abrir e fechar a conexão a cada registro processado pela função
B) Criar uma réplica de leitura e gravar os eventos por meio dela
C) Colocar o Amazon RDS Proxy entre as funções e o banco
D) Ativar o Multi-AZ para dividir as conexões entre as duas instâncias

## 49 (marque 1)
Um job Spark extrai a cada hora várias tabelas de um Amazon RDS para MySQL de produção. A extração eleva a CPU e atrasa as transações dos clientes. Um atraso de alguns segundos nos dados é aceitável. O que fazer?
A) Apontar o job para uma réplica de leitura do banco
B) Aumentar o número de conexões JDBC paralelas do job
C) Apontar o job para a instância de espera do Multi-AZ
D) Colocar o Amazon RDS Proxy na frente da instância principal

## 50 (marque 1)
Uma fila do SQS alimenta uma função do Lambda que chama um serviço legado capaz de atender só 10 pedidos simultâneos. A simultaneidade reservada em 10 causou throttling e mensagens na DLQ sem erro de processamento. Qual ajuste é o indicado?
A) Definir a simultaneidade máxima igual a 10 no mapeamento da fila
B) Definir a simultaneidade provisionada igual a 10 em um alias da função
C) Reduzir o tamanho do lote para uma mensagem por invocação da função
D) Aumentar o número máximo de recebimentos antes do envio para a DLQ

## 51 (marque 1)
Um evento de pedido deve chegar ao faturamento, ao estoque e a um arquivo de histórico no S3. Cada sistema processa no seu ritmo, e a queda de um não pode afetar os outros. A equipe não quer código para distribuir os eventos. Que arquitetura usar?
A) Uma função do Lambda que chame os três sistemas em sequência
B) Tópico do SNS com uma fila do SQS por sistema e uma assinatura do Firehose
C) Uma única fila do SQS lida pelos três sistemas ao mesmo tempo
D) Tópico do SNS com assinaturas HTTP diretas para os três sistemas

## 52 (marque 2)
Aplicações em 12 contas da AWS precisam gravar em um único stream do Kinesis Data Streams da conta de dados. Os produtores usam funções do IAM das próprias contas, e a empresa não quer que eles assumam uma função na conta central. O que configurar? Escolha duas.
A) Uma política de recursos no stream que permita a gravação pelas contas produtoras
B) Um stream em cada conta, copiado para o central por uma função do Lambda
C) Permissões de gravação no ARN do stream, nas funções do IAM dos produtores
D) Uma função do IAM na conta central com confiança nas contas produtoras
E) Um emparelhamento de VPC entre cada conta produtora e a conta central

## 53 (marque 1)
Milhares de máquinas publicam telemetria por MQTT no AWS IoT Core. As mensagens com temperatura acima de 80 devem ir para o Kinesis Data Streams, com o identificador da máquina como chave. Como fazer isso sem servidores nem código?
A) Criar uma regra do EventBridge com padrão numérico e destino no Kinesis
B) Criar uma regra do IoT Core com filtro SQL e uma ação para o Kinesis
C) Configurar o Firehose para assinar o tópico MQTT e gravar no stream
D) Assinar o tópico MQTT com a KCL e gravar os registros no stream

## 54 (marque 2)
Uma equipe classifica as etapas de um pipeline de streaming em com estado (stateful) e sem estado (stateless). Quais delas são etapas com estado? Escolha duas.
A) Descartar os eventos em que o campo `sensor_id` está vazio
B) Eliminar eventos repetidos comparando com os identificadores já vistos
C) Mascarar os quatro últimos dígitos do telefone em cada evento
D) Calcular a média móvel de cinco minutos por sensor
E) Converter a temperatura de cada evento de Fahrenheit para Celsius

## 55 (marque 1)
Uma aplicação do Managed Service para Apache Flink mantém contagens por cliente em memória. Após a falha de um nó, ela deve retomar com as contagens corretas, sem recomeçar do zero. Qual mecanismo garante isso?
A) Retenção maior no stream, lido outra vez a partir do final
B) Aumento do paralelismo, para que outro nó tenha uma cópia do estado
C) Checkpoints periódicos do estado e das posições de leitura
D) Gravação das contagens no log da aplicação a cada janela

## 56 (marque 1)
Aplicativos móveis enviam eventos que podem chegar até dois minutos atrasados por falta de sinal. Uma aplicação do Apache Flink soma compras em janelas de cinco minutos e perde esses eventos. Como contá-los na janela em que ocorreram?
A) Usar o horário do evento com marca d'água igual ao maior horário visto
B) Usar o horário do evento com marca d'água que tolere dois minutos
C) Usar o horário de processamento com janelas de sete minutos
D) Usar o horário de chegada ao stream com janelas de cinco minutos

## 57 (marque 1)
Um arquivo diário traz pedidos novos e alterados para uma tabela do Amazon Redshift. Às vezes, o mesmo arquivo é entregue duas vezes. A carga deve atualizar os existentes, inserir os novos e dar o mesmo resultado se repetida. Como carregar?
A) Copiar direto para a tabela final, que tem a chave primária declarada
B) Copiar para uma tabela temporária e aplicar `MERGE` pela chave do pedido
C) Copiar para uma tabela temporária e aplicar `INSERT INTO ... SELECT`
D) Copiar direto para a tabela final com a opção `TRUNCATECOLUMNS`

## 58 (marque 1)
Um barramento do EventBridge recebe eventos de negócio que acionam uma função de carga. Um defeito na função fez os eventos de ontem serem processados de forma errada. Que recurso, ativado antes, permite reenviar só os eventos daquele período?
A) Uma fila de mensagens mortas no destino da regra, com o redrive ativado
B) Um arquivo (archive) do barramento, usado para um replay com início e fim
C) Uma trilha do CloudTrail com o registro das chamadas `PutEvents`
D) Uma política de repetição de 24 horas configurada no destino da regra

## 59 (marque 2)
Tarefas do Amazon ECS no Fargate convertem lotes de arquivos por cerca de 40 minutos. O trabalho tolera interrupções, e a equipe quer reduzir o custo com o Fargate Spot sem perder progresso. O que fazer? Escolha duas.
A) Tratar o sinal `SIGTERM` no contêiner para encerrar e salvar o estado
B) Ativar a proteção contra redução de escala para impedir interrupções do Spot
C) Gravar o progresso no S3 em intervalos regulares, para retomar de onde parou
D) Definir `stopTimeout` como 40 minutos, para concluir o lote antes da parada
E) Guardar o progresso no armazenamento efêmero da própria tarefa em execução

## 60 (marque 1)
Um pod de transformação no Amazon EKS é encerrado várias vezes com o motivo `OOMKilled`. O nó tem memória livre. O que corrigir?
A) O limite de CPU do contêiner, ajustado ao consumo medido
B) O limite de memória do contêiner, ajustado ao consumo medido
C) A quantidade de réplicas do pod, com o escalonamento horizontal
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
B) Em uma função do AWS Lambda com imagem de contêiner
C) Em um job Python shell do AWS Glue com 1 DPU
D) Em uma instância do Amazon EC2 com Docker instalado

## 63 (marque 1)
Uma simulação em contêiner precisa rodar 5.000 vezes por noite, cada vez com um índice diferente como parâmetro. As execuções são independentes, e um trabalho seguinte só começa quando todas terminam. O que usar com menos código?
A) AWS Batch com 5.000 jobs avulsos e um script que consulte o estado de cada um
B) AWS Batch com um job array de 5.000 filhos e um job dependente
C) Um serviço do Amazon ECS com 5.000 tarefas desejadas e balanceador de carga
D) Uma instância grande do Amazon EC2 com um laço que execute as simulações em série

## 64 (marque 1)
Um job do AWS Glue lê por JDBC uma tabela de 200 milhões de linhas do PostgreSQL. Só um executor trabalha na leitura, que leva horas. A tabela tem `cliente_id` numérico e bem distribuído. Como paralelizar a leitura?
A) Aumentar o número de workers e manter a leitura como está
B) Informar `groupFiles` com `inPartition` e definir `groupSize`
C) Informar `hashexpression` com `cliente_id` e definir `hashpartitions`
D) Aplicar `repartition(100)` logo depois da leitura da tabela

## 65 (marque 1)
Uma ferramenta de análise no Windows só se conecta a fontes ODBC. Ela precisa consultar com SQL as tabelas do data lake no S3 já registradas no Glue Data Catalog, sem carregar os dados em um banco. Como conectar?
A) Driver ODBC do Amazon Athena, com um local de saída no S3
B) Driver ODBC do Amazon S3, com o bucket como banco
C) Driver ODBC do Amazon RDS, com o catálogo como banco
D) Driver JDBC do Amazon Athena, com um local de saída no S3

## 66 (marque 1)
Um job do AWS Glue precisa ler um banco relacional pouco comum, para o qual o Glue não tem conexão nativa nem conector no AWS Marketplace. O fabricante fornece um driver JDBC em um arquivo JAR. Qual é o caminho recomendado?
A) Enviar o JAR a uma camada do Lambda e associar a camada ao job do Glue
B) Criar um classificador personalizado do Glue que aponte para o JAR no S3
C) Converter o JAR em um pacote wheel e informá-lo em `--additional-python-modules`
D) Criar um conector personalizado do tipo JDBC no Glue Studio com o JAR no S3

## 67 (marque 1)
Um job Spark junta uma tabela de fatos de 2 TB com uma de lojas de 8 MB. A etapa de junção embaralha os 2 TB pela rede e domina o tempo do job. Qual mudança elimina esse embaralhamento?
A) Aumentar `spark.sql.shuffle.partitions` para 2.000
B) Usar broadcast da tabela de fatos na junção
C) Usar broadcast da tabela de lojas na junção
D) Reparticionar as duas tabelas pela coluna da loja

## 68 (marque 1)
Jobs Spark do AWS Glue recalculam o histórico nos fins de semana. Não há prazo rígido, e o início pode atrasar. A equipe quer pagar menos sem alterar o código. O que fazer?
A) Executar os jobs com a classe de execução Flex
B) Executar os jobs em sessões interativas abertas todo o sábado
C) Executar os jobs com a classe padrão e o dobro de workers
D) Executar os jobs como Python shell, que usam uma fração de DPU

## 69 (marque 2)
Um cluster do Amazon EMR no EC2 executa Spark com dados no HDFS e no S3. A equipe quer usar instâncias Spot para baixar o custo sem arriscar a perda de blocos do HDFS nem a queda do cluster. Como distribuir as compras? Escolha duas.
A) Nó primário em Spot e nós de tarefa sob demanda
B) Nós primário e centrais sob demanda
C) Nós de tarefa em Spot, com vários tipos de instância
D) Todos os nós em Spot, em uma única zona
E) Nós centrais em Spot, com fator de replicação 1

## 70 (marque 1)
Uma equipe pequena executa jobs Spark irregulares, que ora usam 10, ora usam 500 vCPUs. Ela não quer escolher instâncias nem ajustar regras de escalonamento e quer manter o código Spark aberto e os parâmetros do `spark-submit`. O que usar?
A) AWS Lambda com camadas do PySpark
B) Amazon EMR no EC2 com managed scaling
C) Amazon EMR Serverless
D) Amazon Redshift Serverless com procedimentos

## 71 (marque 1)
Um script em Python com pandas consolida um arquivo CSV de 50 MB por dia em cinco minutos. Ele roda como job Spark do AWS Glue com dois workers G.1X. Como reduzir o custo, mantendo o Glue e quase todo o código?
A) Usar um job Python shell com 0,0625 DPU
B) Usar um job de streaming com dois workers G.025X
C) Usar um job Spark com um worker G.4X no lugar dos dois
D) Usar o mesmo job com o escalonamento automático ativado

## 72 (marque 1)
Uma equipe tem código em PySpark Structured Streaming e quer gravar no S3, com atraso de até dois minutos, dados do Kinesis enriquecidos com tabelas do Glue Data Catalog. Ela quer um serviço gerenciado e pouca reescrita. Qual opção é a mais adequada?
A) Job em lote do AWS Glue a cada hora
B) Amazon Data Firehose com Lambda
C) Managed Service para Apache Flink
D) Job de streaming do AWS Glue

## 73 (marque 2)
Consultas no Athena leem logs em CSV sem compressão, usam 4 das 60 colunas e filtram sempre por dia. O custo por volume lido está alto. Quais mudanças na transformação reduzem mais os dados lidos? Escolha duas.
A) Particionar os dados por data
B) Converter os arquivos para JSON com um objeto por linha
C) Dividir os arquivos CSV em partes de 1 MB
D) Converter os arquivos para Parquet com compressão
E) Ordenar as colunas do CSV pela frequência de uso

## 74 (marque 1)
Vários produtores do Apache Kafka mudam a estrutura das mensagens sem aviso e quebram os consumidores. A equipe quer mensagens binárias compactas, esquema versionado e a recusa de mudanças incompatíveis já no produtor. O que adotar?
A) CSV com um cabeçalho de versão no início de cada mensagem
B) Parquet com o AWS Glue Data Catalog e um crawler a cada hora
C) Avro com o AWS Glue Schema Registry e uma regra de compatibilidade
D) JSON com validação de esquema em cada um dos consumidores

## 75 (marque 1)
Um job do AWS Glue lê 40.000 arquivos JSON de 20 KB de um prefixo do S3. O driver fica sem memória ao controlar tantas tarefas. Os arquivos não podem ser alterados na origem. O que ajustar na leitura com DynamicFrame?
A) Usar `repartition` com 40.000 partições logo após a leitura
B) Usar `groupFiles` igual a `inPartition` e definir `groupSize`
C) Usar `useS3ListImplementation` e uma partição para cada arquivo lido
D) Usar `recurse` igual a `False` e manter a mesma quantidade de arquivos

## 76 (marque 1)
Um job PySpark termina com falta de memória no driver, enquanto os executores usam pouca. No código, um resultado de 30 milhões de linhas passa por `collect()` e é gravado com um laço em Python. Qual é a correção?
A) Executar `cache()` no DataFrame antes de chamar `collect()` no laço
B) Aumentar a memória dos executores e manter a gravação feita pelo laço
C) Gravar o DataFrame direto com `df.write`, sem trazer as linhas ao driver
D) Trocar `collect()` por `toPandas()` e gravar o resultado com o pandas

## 77 (marque 1)
Na Spark UI, 199 das 200 tarefas de uma junção terminam em um minuto, e uma leva 50 minutos. Uma única chave, `cliente=0`, concentra 40% das linhas, e nenhuma das tabelas cabe em memória. O que fazer?
A) Aumentar o número de partições de shuffle de 200 para 2.000 na junção
B) Forçar o broadcast de uma das duas tabelas para todos os executores
C) Adicionar mais executores com a mesma quantidade de memória e de núcleos
D) Adicionar um sal à chave concentrada e replicar o outro lado da junção

## 78 (marque 2)
Um job do AWS Glue com workers G.1X falha com `No space left on device` durante uma agregação ampla. A memória não está esgotada. Quais medidas tratam a causa? Escolha duas.
A) Aumentar o tempo limite do job e o número de novas tentativas
B) Gravar os dados de shuffle no Amazon S3 com o plugin do Glue
C) Executar `collect()` antes da agregação para liberar o disco
D) Usar um tipo de worker com disco maior, como o G.2X
E) Aumentar a cota de armazenamento do bucket de saída

## 79 (marque 2)
Os job bookmarks estão ativados em um job do AWS Glue, mas cada execução processa de novo todos os arquivos do S3. O que verificar no script? Escolha duas.
A) Se a leitura informa um `transformation_ctx` fixo e único
B) Se `job.commit()` é chamado ao final do script
C) Se a saída é gravada em Parquet, e não em CSV
D) Se a tabela de origem foi criada por um crawler
E) Se o job usa no mínimo dez workers do tipo G.1X

## 80 (marque 1)
Um job do AWS Glue com bookmarks processou de forma errada os arquivos das duas últimas execuções. A regra foi corrigida, e só esses arquivos devem ser relidos, sem voltar ao início do histórico. O que fazer?
A) Desativar o bookmark e rodar o job mais uma vez com os mesmos dados
B) Retroceder o bookmark à última execução correta e rodar o job de novo
C) Pausar o bookmark e rodar o job outras duas vezes em seguida
D) Redefinir o bookmark por completo e rodar o job mais uma vez

## 81 (marque 1)
Arquivos JSON trazem pedidos com um vetor de itens aninhado. O destino é um banco relacional, que precisa de uma tabela de pedidos e outra de itens, ligadas por chave. Qual transformação do AWS Glue faz isso com menos código?
A) `Relationalize`
B) `ResolveChoice`
C) `DropNullFields`
D) `SplitFields`

## 82 (marque 1)
Em um job do AWS Glue, a coluna `preco` aparece como `choice` porque parte dos arquivos traz texto e parte traz número decimal. A gravação falha. É preciso ter uma única coluna numérica. O que aplicar?
A) `resolveChoice` com `make_cols` na coluna `preco`
B) `resolveChoice` com `cast:double` na coluna `preco`
C) `resolveChoice` com `project:string` na coluna `preco`
D) `resolveChoice` com `make_struct` na coluna `preco`

## 83 (marque 1)
Duas empresas se fundiram e precisam unir seus cadastros. Não há identificador comum, e os nomes e endereços têm grafias diferentes. A equipe quer achar os registros da mesma pessoa sem escrever regras de comparação. O que usar?
A) Um crawler do AWS Glue com a opção de esquema único para os dois cadastros
B) Uma junção `FULL OUTER JOIN` pelo nome completo no Amazon Athena
C) A função `dropDuplicates` do Spark aplicada ao nome e ao endereço
D) A transformação FindMatches do AWS Glue, treinada com pares rotulados

## 84 (marque 1)
Um job Spark filtra 1 TB e sobra 1 GB, distribuído em 8.000 partições. A gravação gera 8.000 arquivos minúsculos no S3. Como gerar cerca de 8 arquivos com o menor movimento de dados, sem alterar a etapa de filtro?
A) Usar `repartition(8)` antes do filtro e gravar o resultado
B) Usar `partitionBy` com a coluna de identificador na gravação
C) Forçar a materialização do filtro e usar `coalesce(8)` na gravação
D) Usar `repartition(8000)` depois do filtro e gravar o resultado

## 85 (marque 1)
Um job Spark do AWS Glue usa 50 workers fixos. As métricas mostram que ele aproveita todos na leitura, mas só 5 durante as duas horas seguintes. Como pagar apenas pelo necessário, sem dividir o job?
A) Ativar o escalonamento automático de workers no job
B) Ativar o enfileiramento de execuções no job
C) Fixar o job em 50 workers com um tempo limite de uma hora
D) Fixar o job em 5 workers durante toda a execução

## 86 (marque 1)
Um job PySpark lê arquivos CSV e gera linhas quebradas e colunas deslocadas. A análise mostra que o campo `comentario`, entre aspas, contém quebras de linha. O que corrigir na leitura?
A) Trocar a opção `sep` de vírgula para ponto e vírgula
B) Definir a opção `mode` como `DROPMALFORMED`
C) Ativar a opção `inferSchema` na leitura do CSV
D) Ativar a opção `multiLine` na leitura do CSV

## 87 (marque 1)
Um aplicativo móvel e um portal precisam de campos diferentes dos mesmos dados de pedidos e clientes, que estão em duas tabelas do DynamoDB. Hoje cada tela faz várias chamadas REST e recebe campos que não usa. Qual serviço permite criar uma API que resolva isso?
A) Amazon API Gateway, com uma API WebSocket para as telas
B) Amazon EventBridge, com um barramento para cada tela
C) AWS AppSync, com uma API GraphQL ligada às tabelas
D) Amazon API Gateway, com um recurso REST por tabela

## 88 (marque 2)
Uma API no Amazon API Gateway entrega relatórios gerados sob demanda por uma consulta do Athena que leva quatro minutos. Os clientes recebem HTTP 504, e os arquivos passam de 50 MB. Como oferecer os relatórios pela API? Escolha duas.
A) Aumentar a memória da função do Lambda que devolve o arquivo inteiro
B) Entregar o resultado por uma URL pré-assinada do S3
C) Ativar a compressão de resposta da API para o arquivo ficar menor
D) Responder logo com um identificador e deixar o cliente consultar o andamento
E) Trocar o Athena por uma leitura do arquivo completo a cada chamada

## 89 (marque 1)
Uma função do Lambda fora de VPC precisa executar comandos SQL curtos em um cluster do Aurora PostgreSQL. A equipe não quer gerenciar conexões nem ligar a função à VPC. O que usar?
A) Um cluster com acesso público e senha em variável de ambiente
B) O RDS Proxy, com as credenciais no Secrets Manager
C) Um driver PostgreSQL em uma camada, com conexão global
D) A RDS Data API, com as credenciais no Secrets Manager

## 90 (marque 1)
Parceiros enviarão eventos JSON por HTTPS, com autenticação e limite de chamadas. Os eventos devem ser gravados no Kinesis Data Streams sem nenhuma lógica no caminho, e a equipe não quer manter código. Qual desenho atende?
A) CloudFront com o stream do Kinesis como origem das requisições
B) API Gateway REST com integração direta de serviço da AWS ao Kinesis
C) API Gateway REST com uma função do Lambda que chame o Kinesis
D) Application Load Balancer com o stream do Kinesis como grupo de destino

## 91 (marque 1)
Um banco descreve seu novo fluxo: transações pequenas, sempre no mesmo formato, chegam a 40.000 por segundo, e a fraude precisa ser avaliada em menos de um segundo. O volume diário cabe com folga no armazenamento atual. Qual característica dos dados mais pesa na escolha da ingestão?
A) Veracidade, o que leva a uma etapa manual de validação
B) Volume, o que leva a uma carga em lote com compressão
C) Velocidade, o que leva a uma ingestão por streaming
D) Variedade, o que leva a um lago com esquema na leitura

## 92 (marque 2)
Uma equipe classifica as fontes de um novo data lake para escolher como transformá-las. Quais delas são dados semiestruturados? Escolha duas.
A) Fotografias de produtos enviadas pelos vendedores
B) Arquivos XML de notas fiscais com elementos aninhados
C) Eventos JSON com campos opcionais que variam entre versões
D) Gravações de áudio das chamadas do atendimento
E) Tabelas de um banco relacional com colunas e tipos fixos

## 93 (marque 1)
Uma operadora precisa gerar um resumo de cada uma de 2 milhões de transcrições de atendimento guardadas no S3, usando um modelo do Amazon Bedrock. O resultado pode ficar pronto no dia seguinte, e o custo deve ser o menor possível. Como invocar o modelo?
A) Por inferência sob demanda, com milhares de chamadas em paralelo
B) Por inferência em lote, com os prompts em arquivos JSONL no S3
C) Por taxa de transferência provisionada, contratada por seis meses
D) Por respostas em streaming, uma transcrição por vez

## 94 (marque 2)
Um pipeline usa um modelo de linguagem para extrair valor e vencimento de contratos em texto livre e grava o resultado em uma tabela. Às vezes, a resposta vem com texto extra ou com valores que não existem no contrato. Como tornar a etapa confiável? Escolha duas.
A) Exigir a saída em um esquema JSON definido, com saídas estruturadas
B) Gravar a resposta inteira em uma coluna de texto e corrigir nos relatórios
C) Conferir se os valores extraídos aparecem no contrato e separar os que falharem
D) Repetir cada chamada até que duas respostas seguidas sejam iguais
E) Aumentar a temperatura do modelo para obter respostas mais completas

## 95 (marque 1)
Analistas que só conhecem SQL querem classificar o sentimento de comentários já armazenados no Amazon Redshift usando um modelo do Amazon Bedrock, sem exportar dados nem escrever aplicações. O que configurar?
A) Um modelo externo do Redshift ML que aponte para o modelo do Bedrock
B) Uma view materializada com ingestão em streaming a partir do Bedrock
C) Uma tabela externa do Redshift Spectrum que aponte para o Bedrock
D) Um `UNLOAD` para o S3 seguido de uma aplicação que chame o Bedrock

## 96 (marque 1)
Uma equipe classifica 10 milhões de descrições de produtos por mês com um modelo de linguagem. Metade das descrições é repetida, e a tarefa é simples: escolher uma entre 12 categorias. O custo está alto. Que medida reduz mais o gasto sem perder qualidade?
A) Pedir ao modelo uma justificativa detalhada junto com cada categoria escolhida
B) Classificar só textos distintos e reaproveitar o resultado, com um modelo menor
C) Enviar todas as descrições em paralelo, com um modelo maior e mais preciso
D) Repetir as instruções e os exemplos duas vezes em cada um dos prompts

## 97 (marque 1)
Um pipeline recebe PDFs digitalizados, imagens, áudios e vídeos de sinistros. Ele precisa extrair campos definidos pela empresa em JSON, com um único serviço gerenciado e sem montar uma etapa para cada tipo de mídia. O que usar?
A) AWS Glue, com um classificador personalizado para cada tipo de mídia
B) Amazon Textract, com consultas para os campos dos arquivos
C) Amazon Bedrock Data Automation, com blueprints para os campos
D) Amazon Transcribe, com um vocabulário personalizado da empresa

## 98 (marque 1)
Dados brutos já estão no Amazon Redshift. Hoje, uma aplicação os lê, transforma em uma instância do EC2 e grava de volta, o que leva horas em tráfego de rede. As regras são junções e agregações em SQL. Como acelerar?
A) Aumentar a instância do EC2 e manter a leitura e a gravação dos dados
B) Exportar com `UNLOAD`, transformar no EC2 e recarregar com `COPY`
C) Transformar dentro do Redshift com SQL, em uma procedure armazenada
D) Trocar a aplicação do EC2 por uma função do Lambda com mais memória

## 99 (marque 1)
Uma tabela do Amazon Redshift guarda pedidos em uma coluna `SUPER`, com um vetor `itens` de tamanho variável. É preciso obter uma linha por item, em SQL, sem recarregar os dados. Como fazer?
A) Navegar o vetor na cláusula `FROM`, com `FROM pedidos p, p.dados.itens i`
B) Aplicar `LISTAGG` sobre a coluna `SUPER` e agrupar por número do pedido
C) Converter a coluna com `JSON_SERIALIZE` e aplicar `SPLIT_PART` por vírgula
D) Extrair com `p.dados.itens[0]`, `p.dados.itens[1]` e assim por diante

## 100 (marque 1)
Um cluster do Amazon EMR precisa copiar 5 TB de arquivos pequenos de texto do S3 para o HDFS antes de um job iterativo, já juntando-os em arquivos maiores. Qual ferramenta do EMR faz a cópia distribuída com a junção?
A) S3DistCp, com as opções `--groupBy` e `--targetSize`
B) HDFS CLI, com `hdfs dfs -put` executado no nó primário
C) AWS DataSync, com o HDFS do cluster como origem da tarefa
D) AWS CLI, com `aws s3 sync` executado no nó primário

## 101 (marque 2)
Em uma máquina de estado do Step Functions, uma tarefa do Lambda falha às vezes por erro transitório e às vezes por dado inválido. O erro transitório deve ser repetido com espera crescente; o dado inválido deve ir direto a um estado de quarentena. O que configurar? Escolha duas.
A) Um `Catch` para o erro de dado inválido, com destino à quarentena
B) Um `Catch` com `States.ALL` que volte para a própria tarefa
C) Um estado Wait antes da tarefa, para reduzir os erros transitórios
D) Um `Retry` para os erros transitórios, com `BackoffRate` maior que 1
E) Um `Retry` com `States.ALL` antes dos demais, para cobrir os dois casos

## 102 (marque 1)
Um único arquivo CSV de 8 GB no S3 tem 40 milhões de linhas, e cada linha precisa de uma chamada curta ao Lambda. O custo de uma execução filha por linha é alto. Como processar com o Step Functions, com pouca mudança no fluxo?
A) Map em linha com o CSV inteiro na entrada, com `MaxConcurrency` de 40
B) Map distribuído lendo o CSV do S3, com `ItemBatcher` para agrupar as linhas
C) Estado Parallel com um ramo para cada bloco de linhas do arquivo
D) Map distribuído lendo o CSV do S3, com `MaxConcurrency` igual a 1

## 103 (marque 1)
Um fluxo do Step Functions trata eventos de dispositivos: são 50 milhões de execuções por dia, cada uma com menos de 30 segundos e gravação idempotente. O custo por transição de estado ficou alto. Que mudança reduz o custo?
A) Recriar o fluxo como Express
B) Manter o fluxo como Standard e acrescentar estados Pass
C) Manter o fluxo como Standard e reduzir a retenção dos logs
D) Converter o fluxo atual para Express editando seu tipo

## 104 (marque 1)
Um fluxo Standard do Step Functions tem 12 etapas e roda por seis horas. Ele falhou ontem na 11ª etapa por falta de uma permissão, já corrigida na função do IAM. Como concluir a execução sem repetir as dez etapas anteriores e sem mudar a definição?
A) Usar o redrive na execução que falhou
B) Iniciar uma nova execução com o mesmo nome
C) Iniciar uma nova execução com a mesma entrada
D) Usar o `TestState` na etapa que falhou

## 105 (marque 1)
Um pipeline no Step Functions envia um arquivo a um parceiro e precisa esperar a confirmação dele, que pode levar dois dias, antes de seguir. A equipe não quer consultar o parceiro de tempos em tempos. Como modelar a espera?
A) Tarefa com `.waitForTaskToken`, retomada por `SendTaskSuccess`
B) Estado Wait de dois dias, seguido de uma verificação
C) Tarefa com `.sync`, que acompanha o parceiro até ele concluir
D) Laço de Wait e Choice, com uma consulta a cada cinco minutos

## 106 (marque 1)
Arquivos chegam ao S3 ao longo do dia. Um workflow do AWS Glue deve começar quando 20 arquivos tiverem chegado ou 10 minutos após o primeiro, o que ocorrer antes. A equipe não quer escrever código. Como iniciar o workflow?
A) Gatilho de evento do EventBridge com tamanho de lote 20 e janela de 600 segundos
B) Gatilho agendado do Glue a cada 10 minutos com simultaneidade máxima de 20
C) Notificação do S3 com destino direto ao workflow e filtro pelo prefixo dos arquivos
D) Gatilho condicional do Glue que espere a conclusão de 20 jobs em até 10 minutos

## 107 (marque 1)
Em um workflow do AWS Glue, dois jobs de limpeza rodam em paralelo. Um crawler deve rodar somente se os dois terminarem com sucesso. Como configurar isso com os recursos do próprio Glue?
A) Gatilho condicional com lógica `AND` e estado `SUCCEEDED` nos dois jobs
B) Gatilho condicional com lógica `ANY` e estado `SUCCEEDED` nos dois jobs
C) Gatilho sob demanda chamado na última linha do script de cada um dos jobs
D) Gatilho agendado para o horário médio em que os dois jobs costumam terminar

## 108 (marque 1)
A equipe quer receber um e-mail sempre que qualquer um dos 60 jobs do AWS Glue falhar ou estourar o tempo limite, sem alterar os scripts. Qual é a solução mais simples?
A) Bloco `try/except` em cada script, com publicação direta em um tópico do SNS
B) Gatilho condicional para cada job, com um job extra que envie o e-mail
C) Função do Lambda agendada a cada minuto, que liste as execuções de cada job
D) Regra do EventBridge para `Glue Job State Change`, com destino em um tópico do SNS

## 109 (marque 1)
Um fluxo do Step Functions falha com `States.DataLimitExceeded` quando uma tarefa devolve à seguinte uma lista de 5 MB. Como corrigir de forma que suporte listas ainda maiores?
A) Comprimir a lista em base64 e passá-la no resultado da tarefa
B) Gravar a lista no S3 e passar entre os estados só o caminho do objeto
C) Trocar o tipo do fluxo de Standard para Express em uma nova versão
D) Aumentar o tempo limite e a memória da função que devolve a lista

## 110 (marque 1)
Uma equipe tem seis DAGs simples do Airflow, que usam só operadores da AWS e rodam poucos minutos por dia. O ambiente provisionado do Amazon MWAA fica ocioso e custa caro. Ela quer manter o Airflow, com permissões do IAM separadas por fluxo. O que avaliar?
A) Um ambiente do Amazon MWAA maior, compartilhado
B) Seis ambientes do Amazon MWAA, um para cada DAG
C) Apache Airflow em uma instância Spot do Amazon EC2
D) Amazon MWAA Serverless

## 111 (marque 1)
Um tópico do SNS recebe avisos de todos os pipelines. O plantão só quer os avisos com `severidade` igual a `critica`, enviada como atributo da mensagem. Os demais assinantes devem continuar recebendo tudo. O que fazer?
A) Criar um segundo tópico e fazer cada pipeline publicar nos dois
B) Adicionar uma política de filtro à assinatura do plantão
C) Adicionar uma política de acesso ao tópico, que negue os avisos comuns
D) Criar uma função do Lambda que leia o tópico e reenvie os críticos

## 112 (marque 2)
As movimentações de cada conta bancária devem ser processadas na ordem em que ocorreram, e contas diferentes podem ser tratadas em paralelo. Um reenvio do produtor em poucos segundos não pode gerar processamento duplo. Como usar o SQS? Escolha duas.
A) Identificador da movimentação em `MessageDeduplicationId`
B) Fila padrão com um atraso de entrega de alguns segundos
C) Fila padrão com o número da conta como atributo da mensagem
D) Fila FIFO com um valor único de `MessageGroupId` para todas
E) Fila FIFO com o número da conta em `MessageGroupId`

## 113 (marque 1)
Um pipeline no Step Functions extrai dados de três sistemas independentes, cada um em cerca de 20 minutos, e só então junta tudo. Hoje, as extrações rodam em sequência. Como reduzir o tempo total, mantendo a junção no fim?
A) Usar um estado Choice com três regras, seguido da junção
B) Usar um estado Parallel com três ramos, seguido da junção
C) Usar três estados Pass antes das extrações, seguidos da junção
D) Usar três execuções separadas, com a junção em horário fixo

## 114 (marque 2)
Mensagens que falham três vezes em uma fila do SQS vão para uma DLQ, mas a equipe só descobre dias depois, quando algumas já expiraram. Como ser avisada logo e ter mais tempo para tratar? Escolha duas.
A) Alarme do CloudWatch na fila principal para `NumberOfMessagesSent` igual a zero, com aviso no SNS
B) `maxReceiveCount` de 100 na fila principal
C) Retenção de 14 dias na DLQ
D) Tempo de visibilidade de 12 horas na DLQ
E) Alarme do CloudWatch na DLQ para `ApproximateNumberOfMessagesVisible` maior que zero, com aviso no SNS

## 115 (marque 1)
Uma função do Lambda, invocada centenas de vezes por minuto, cria um cliente do boto3 e carrega um arquivo de referência de 30 MB a cada invocação. O arquivo muda uma vez por mês. Como reduzir a duração com uma mudança pequena no código?
A) Dividir o arquivo de referência em partes e ler uma de cada vez
B) Mover a carga do arquivo para uma segunda função, chamada pelo handler
C) Mover a criação do cliente e a carga do arquivo para fora do handler
D) Aumentar o tempo limite da função para acomodar a carga do arquivo

## 116 (marque 1)
Uma função do Lambda de 512 MB comprime arquivos e leva 40 segundos. O uso de memória não passa de 200 MB, mas a CPU fica no máximo. Como deixá-la mais rápida sem mudar o código?
A) Ativar a simultaneidade provisionada em um alias
B) Reduzir a memória para 256 MB, próxima do uso real
C) Aumentar o armazenamento efêmero em `/tmp`
D) Aumentar a memória configurada para a função

## 117 (marque 1)
Uma função de ingestão em lote usa toda a simultaneidade da conta nos picos e provoca throttling em uma função crítica de pagamentos. É preciso garantir capacidade para pagamentos e impedir que a ingestão passe de 200 execuções simultâneas. O que configurar?
A) Mais memória na função de pagamentos, com 200 MB na de ingestão
B) Simultaneidade reservada nas duas funções, com 200 na de ingestão
C) Simultaneidade provisionada nas duas funções, com 200 na de ingestão
D) Uma fila de mensagens mortas nas duas funções, com 200 tentativas

## 118 (marque 1)
Uma função do Lambda em Java atende uma API de dados das 8h às 18h. As primeiras chamadas de cada pico levam seis segundos por causa da inicialização. É preciso manter a latência baixa nesse horário e não pagar por capacidade parada à noite. O que usar?
A) Uma chamada agendada por minuto, para manter a função aquecida
B) Simultaneidade reservada, com o valor do pico durante todo o dia
C) Simultaneidade provisionada, com escalonamento agendado para o horário
D) Simultaneidade provisionada, com o valor do pico durante todo o dia

## 119 (marque 2)
Funções do Lambda precisam compartilhar uma biblioteca de 15 GB de dados de referência, lida e atualizada por várias funções como arquivos. O time decidiu usar o Amazon EFS. O que é necessário para montar o sistema de arquivos? Escolha duas.
A) Aumentar o armazenamento efêmero da função para mais de 15 GB
B) Conectar a função à VPC em que estão os destinos de montagem do EFS
C) Informar um ponto de acesso do EFS e um caminho local em `/mnt/`
D) Executar `mount -t nfs4` no início do handler com o endereço do EFS
E) Incluir na função uma camada com o utilitário `amazon-efs-utils`

## 120 (marque 1)
Uma função do Lambda baixa um arquivo ZIP de 3 GB, extrai o conteúdo localmente e grava os arquivos no S3. Ela falha com erro de falta de espaço em disco. Os arquivos não são reutilizados entre invocações. Qual é o ajuste mais simples?
A) Empacotar a função como imagem de contêiner
B) Aumentar o armazenamento efêmero da função
C) Montar um sistema de arquivos do Amazon EFS
D) Aumentar a memória da função para o máximo

## 121 (marque 1)
Um script em Python no Lambda baixa 400 objetos pequenos do S3, um após o outro, e passa quase todo o tempo esperando a rede. Como reduzir a duração sem mudar de serviço?
A) Comprimir os objetos na memória logo após cada download feito
B) Baixar os objetos em paralelo com um conjunto de threads
C) Dividir o trabalho em processos, um para cada vCPU da função
D) Trocar a lista de chaves por um gerador, para economizar memória

## 122 (marque 1)
Um job do AWS Glue lê uma tabela do Data Catalog com cinco anos de partições por dia e, em seguida, aplica um filtro para usar só o dia anterior. O job passa a maior parte do tempo listando e lendo dados que descarta. O que mudar no código?
A) Aplicar `Filter.apply` logo após a leitura, com a data desejada
B) Informar `push_down_predicate` na leitura, com a data desejada
C) Aplicar `repartition` pela data logo depois da leitura da tabela
D) Aplicar `cache` no DynamicFrame convertido, antes do filtro

## 123 (marque 1)
Um job PySpark usa uma função Python comum, registrada como UDF, para deixar textos em minúsculas e remover espaços. Ela consome 60% do tempo do job em um conjunto de bilhões de linhas. Qual mudança tende a trazer o maior ganho?
A) Registrar a mesma UDF também para uso em consultas do Spark SQL
B) Trocar a UDF por um laço sobre o resultado de `toLocalIterator()`
C) Trocar a UDF por funções nativas, como `lower` e `trim`
D) Marcar a mesma UDF como não determinística no registro da função

## 124 (marque 1)
Uma tabela de eventos tem várias versões de cada pedido, com a coluna `atualizado_em`. É preciso obter, em SQL, a linha completa mais recente de cada pedido, com uma única linha por pedido mesmo se houver empate na data. Qual abordagem usar?
A) `SELECT DISTINCT` em todas as colunas, em ordem decrescente de atualização
B) `RANK()` particionado por pedido, em ordem decrescente, filtrando o valor 1
C) `ROW_NUMBER()` particionado por pedido, em ordem decrescente, filtrando o valor 1
D) `MAX(atualizado_em)` com `GROUP BY` em todas as colunas da tabela de eventos

## 125 (marque 1)
A tabela `funcionario` do Amazon Redshift tem as colunas `id` e `gestor_id`. Um relatório precisa listar toda a cadeia abaixo de uma diretora, com um número de níveis que varia por área. Como escrever a consulta?
A) Com três autojunções da tabela, uma para cada nível da hierarquia
B) Com `GROUP BY gestor_id`, contando os subordinados de cada gestor
C) Com `WITH RECURSIVE`, unindo a tabela ao resultado do nível anterior
D) Com `LAG(gestor_id)`, em uma janela ordenada pela coluna `id`

## 126 (marque 1)
Um engenheiro representa as dependências entre 80 tabelas como um grafo dirigido: cada aresta vai da origem para a tabela derivada. Ele precisa de uma ordem de execução em que toda origem seja processada antes das derivadas. Qual algoritmo aplicar?
A) Ordenação topológica, válida quando o grafo não tem ciclos
B) Busca binária, aplicada sobre os nomes das tabelas em ordem
C) Ordenação por mesclagem, aplicada sobre o tamanho das tabelas
D) Caminho mais curto de Dijkstra, a partir da tabela maior

## 127 (marque 1)
Um programa em Python precisa verificar, para cada um de 50 milhões de eventos, se o identificador está em uma lista de 2 milhões de bloqueados. A lista fica em memória como `list`, e o processo leva horas. Qual mudança reduz mais o tempo?
A) Guardar os bloqueados em um `set`, baseado em tabela hash
B) Guardar os bloqueados em uma `list` ordenada, com o operador `in`
C) Guardar os bloqueados em uma `tuple`, que não pode ser alterada
D) Guardar os bloqueados em uma `deque`, com acesso pelas pontas

## 128 (marque 1)
Um pipeline serverless tem duas funções do Lambda, um fluxo do Step Functions e uma tabela do DynamoDB. A equipe quer descrever tudo em um modelo curto, testar as funções localmente e implantar com poucos comandos. O que usar?
A) AWS SAM, com recursos `AWS::Serverless` e a CLI do SAM
B) AWS CloudFormation, com os recursos completos e um script
C) AWS Systems Manager, com um documento de automação por recurso
D) AWS CLI, com um comando de criação para cada um dos recursos

## 129 (marque 1)
Em um modelo do AWS SAM, a definição do Step Functions fica em um arquivo separado e precisa do ARN de uma função criada no mesmo modelo. Os ARNs mudam por ambiente. Como ligar os dois sem escrever ARNs fixos?
A) Usar `DefinitionSubstitutions` com `!GetAtt` da função
B) Usar `Metadata` com o nome lógico da função no arquivo
C) Usar `Outputs` com o ARN da função e copiá-lo no arquivo
D) Usar `Mappings` com os ARNs de cada um dos ambientes

## 130 (marque 1)
Uma nova versão de uma função do Lambda, em um pipeline de streaming definido com AWS SAM, deve receber 10% das invocações por cinco minutos. Se um alarme de erros disparar, a versão anterior deve voltar sozinha. O que configurar no modelo?
A) `ReservedConcurrentExecutions` com 10% do valor atual, junto com o alarme
B) `DeploymentPreference` do tipo `AllAtOnce`, com o alarme informado na lista
C) `AutoPublishAlias` e `DeploymentPreference` do tipo canário, com o alarme
D) Duas funções separadas, com o alarme ligado a uma troca manual de gatilho

## 131 (marque 1)
Uma equipe de engenheiros Python mantém pipelines iguais em desenvolvimento, teste e produção, com tamanhos diferentes. Ela quer definir a infraestrutura em Python, com laços e classes reutilizáveis, gerando CloudFormation. O que adotar?
A) AWS CDK, com uma pilha parametrizada por ambiente
B) AWS Config, com um pacote de conformidade para cada ambiente
C) AWS SAM, com um modelo YAML separado para cada ambiente
D) Boto3, com um script que crie os recursos de cada ambiente

## 132 (marque 1)
Uma pilha do CloudFormation contém um stream do Kinesis, jobs do Glue e uma tabela do DynamoDB com dados de produção. Antes de atualizá-la, a equipe quer saber se algum recurso será recriado, sem aplicar nada. O que fazer?
A) Atualizar a pilha e cancelar se algum recurso for recriado
B) Validar o modelo com `validate-template` e verificar os avisos
C) Executar a detecção de desvios (drift) e verificar cada recurso
D) Criar um conjunto de alterações e verificar o campo `Replacement`

## 133 (marque 2)
Uma tabela do DynamoDB com dados de produção é criada por um modelo do CloudFormation. A equipe teme perdê-la se alguém excluir a pilha ou mudar uma propriedade que exija recriar a tabela. O que declarar no recurso? Escolha duas.
A) `DependsOn` com o nome da própria tabela
B) `CreationPolicy: ResourceSignal`
C) `UpdatePolicy: AutoScalingReplacingUpdate`
D) `DeletionPolicy: Retain`
E) `UpdateReplacePolicy: Retain`

## 134 (marque 2)
Engenheiros alteram scripts do AWS Glue direto no console de produção, e erros só aparecem no relatório do dia seguinte. A empresa quer adotar CI/CD. Quais práticas atacam a causa? Escolha duas.
A) Copiar os scripts para um bucket com versionamento uma vez por semana
B) Executar testes das transformações a cada mudança, com dados de exemplo
C) Dar acesso de administrador à equipe, para corrigir os erros mais depressa
D) Guardar os scripts no Git e implantar só pelo pipeline, após revisão
E) Agendar o job para mais cedo, para sobrar tempo de corrigir o relatório

## 135 (marque 1)
Uma equipe quer testar em segundos, no computador do desenvolvedor, a lógica de limpeza de um job do AWS Glue, sem iniciar workers nem ler o S3. Hoje, toda a lógica está misturada às leituras e gravações do script. Qual é o primeiro passo?
A) Separar a transformação em funções que recebem e devolvem DataFrames
B) Adicionar mensagens de log a cada linha do script e executar o job
C) Reduzir o job para dois workers e executá-lo com uma amostra do S3
D) Criar um segundo job com os mesmos dados e comparar os resultados à mão

## 136 (marque 1)
Uma função do Lambda em Python usa bibliotecas de análise e um modelo que somam 2 GB depois de descompactados. A implantação como arquivo ZIP é recusada pelo tamanho. O código deve continuar no Lambda, sem baixar dependências na execução. Como empacotar?
A) Como ZIP dividido em cinco camadas de 400 MB cada uma
B) Como imagem de contêiner publicada no Amazon ECR
C) Como ZIP menor, com instalação por `pip` em `/tmp` no início
D) Como ZIP enviado ao S3 em vez do envio direto pelo console

## 137 (marque 1)
Um engenheiro explica à equipe por que o Spark processa 10 TB mais rápido que um único servidor. Qual descrição está correta sobre computação distribuída nesse caso?
A) Os dados são divididos em partições processadas em paralelo por vários nós
B) Os dados são processados por um nó por vez, na ordem em que foram gravados
C) Os dados são copiados por inteiro para cada nó, que processa todos eles
D) Os dados são reunidos na memória do driver, que distribui os resultados

## 138 (marque 1)
Um script Bash executa `extrair.sh | gzip > dados.gz` e depois envia o arquivo ao S3. Quando a extração falha, o script segue e envia um arquivo incompleto. Como fazer o script parar no erro?
A) Adicionar `nohup` antes do comando de extração
B) Adicionar `set -euo pipefail` no início do script
C) Adicionar somente `set -e` no início do script
D) Adicionar `|| true` ao final da linha da extração

## 139 (marque 1)
A mesma pilha de ingestão, com stream, funções e alarmes, precisa existir em 15 contas da organização e em duas regiões. Contas novas de uma OU devem recebê-la sem ação manual. Como implantar?
A) CloudFormation StackSets com permissões gerenciadas pelo serviço e implantação automática
B) CloudFormation com pilhas aninhadas, implantadas a partir da conta de gerenciamento
C) Um modelo compartilhado em um bucket do S3, que cada conta implante quando for criada
D) Um script com a CLI que assuma uma função em cada conta e crie a pilha em cada região

## 140 (marque 1)
Um relatório em SQL precisa mostrar, para cada loja e dia, a venda do dia e o total acumulado no mês, sem perder as linhas diárias. A tabela tem uma linha por loja e dia. Qual expressão calcula o acumulado?
A) `SUM(venda) OVER (PARTITION BY loja, mes ORDER BY dia ROWS UNBOUNDED PRECEDING)`
B) `SUM(venda) OVER (PARTITION BY loja, mes)`
C) `SUM(venda)` com `GROUP BY loja, mes`
D) `SUM(venda) OVER (PARTITION BY loja, dia ORDER BY mes ROWS UNBOUNDED PRECEDING)`

## 141 (marque 2)
Um cliente pediu a eliminação dos seus dados pessoais de uma tabela Apache Iceberg, em um bucket S3 com versionamento. A equipe já rodou `DELETE` e `OPTIMIZE` no Athena, que regravou os arquivos sem as linhas, e a consulta não as mostra mais. O que falta para que os dados deixem mesmo de existir? Escolha duas.
A) Eliminar as versões não atuais dos arquivos removidos
B) Converter a partição do cliente para outra classe do S3
C) Renomear a tabela para impedir a viagem no tempo
D) Expirar os snapshots da tabela anteriores à exclusão
E) Executar novamente o crawler que cataloga a tabela

## 142 (marque 1)
A política da empresa exige backups mensais de tabelas do DynamoDB e de instâncias do RDS guardados por cinco anos, com regras centralizadas e cópia para outra conta. O que atende com menor esforço?
A) Uma função Lambda mensal que exporta as tabelas e as bases para o S3 da outra conta
B) Um plano do AWS Backup com retenção de cinco anos e cópia para o cofre da outra conta
C) Tabelas globais do DynamoDB e réplicas de leitura do RDS mantidas na outra conta
D) A recuperação pontual do DynamoDB e os backups automáticos do RDS com a retenção máxima

## 143 (marque 1)
Uma empresa mantém 70 DAGs do Apache Airflow em servidores próprios, com operadores personalizados em Python. Ela quer parar de administrar servidores, bancos de metadados e atualizações, sem reescrever os fluxos. Qual serviço atende?
A) Amazon MWAA
B) Airflow em contêineres no Amazon EKS
C) AWS Step Functions
D) Fluxos de trabalho do AWS Glue

## 144 (marque 1)
Uma máquina de estado Standard do AWS Step Functions inicia um job do AWS Glue e, logo em seguida, executa uma consulta sobre a saída dele. A consulta às vezes falha porque os arquivos ainda não existem. Como corrigir com menos código?
A) Usar o recurso `arn:aws:states:::glue:startJobRun.sync` na tarefa do job
B) Trocar a máquina de estado para o tipo Express, que executa as etapas em ordem
C) Inserir um estado Wait de duração fixa maior que o tempo médio do job
D) Criar um laço com uma função Lambda que chame `GetJobRun` até o fim do job

## 145 (marque 1)
Todo mês chegam 3 milhões de arquivos JSON pequenos a um prefixo do Amazon S3. Cada um precisa passar por uma função Lambda de validação, com milhares de execuções simultâneas e tolerância a até 1% de falhas. Qual recurso do AWS Step Functions é o indicado?
A) Um estado Parallel com uma ramificação da função Lambda para cada arquivo
B) Um estado Map no modo Distributed com `ToleratedFailurePercentage`
C) Um estado Map no modo Inline que receba a lista completa de chaves na entrada
D) Um estado Choice que leia uma chave por vez e volte ao início até acabar

## 146 (marque 1)
Uma engenheira envia um novo DAG para a pasta `dags` do bucket de um ambiente do Amazon MWAA. Depois de vários minutos, ele não aparece na interface do Airflow, mas os demais DAGs funcionam. Onde ela deve procurar a causa primeiro?
A) No histórico do CloudTrail, procurando a chamada `PutObject` do arquivo
B) No grupo de logs `DAGProcessing` do ambiente no CloudWatch Logs
C) No grupo de logs `Task` do ambiente, filtrando pelo nome do novo DAG
D) Nas métricas de CPU dos workers, para saber se eles estão sobrecarregados

## 147 (marque 1)
Após atualizar o `requirements.txt` de um ambiente do Amazon MWAA, os DAGs que usam o novo pacote falham com `ModuleNotFoundError`. O log mostra conflito de versões entre o pacote e os provedores do Airflow. Qual é a prática recomendada?
A) Fixar versões compatíveis com o arquivo de restrições da versão do Airflow em uso
B) Aumentar a classe do ambiente para que a instalação disponha de mais memória
C) Remover do arquivo todas as versões, para que o `pip` escolha sempre a mais recente
D) Copiar a pasta do pacote para dentro de `dags`, ao lado dos arquivos dos DAGs

## 148 (marque 2)
Às 2h, 300 tarefas de um ambiente do Amazon MWAA são agendadas ao mesmo tempo. Muitas ficam no estado Queued por vários minutos, até que novos workers apareçam. As tarefas são leves. Quais ações reduzem a espera? Escolha duas.
A) Escalonar o horário de início dos DAGs ao longo da janela
B) Reduzir o valor de `celery.worker_autoscale`
C) Desativar os logs de tarefas do ambiente
D) Aumentar o número mínimo de workers do ambiente
E) Aumentar o número de repetições das tarefas

## 149 (marque 1)
Um DAG no Amazon MWAA inicia jobs do AWS Glue com o `GlueJobOperator`. A tarefa falha com `AccessDeniedException` em `glue:StartJobRun`. A usuária que ativou o DAG é administradora da conta. O que deve ser corrigido?
A) A função de serviço do próprio job do Glue
B) As permissões da usuária no IAM
C) O modo de acesso do servidor web do Airflow
D) As permissões da função de execução do ambiente

## 150 (marque 1)
Em um ambiente do Amazon MWAA, 40 sensores aguardam arquivos por até 5 horas. Eles ocupam as vagas dos workers, e as demais tarefas não avançam, embora a CPU esteja quase ociosa. Qual mudança resolve sem aumentar o ambiente?
A) Aumentar o tempo limite dos sensores para que não falhem antes da chegada do arquivo
B) Usar operadores adiáveis, que passam a espera para o triggerer e liberam a vaga
C) Reduzir o intervalo entre as verificações dos sensores para detectar o arquivo antes
D) Dividir os sensores em DAGs separados, com a mesma quantidade de verificações

## 151 (marque 1)
Um script em Python com boto3 chama `list_objects_v2` para contar os arquivos de um prefixo do Amazon S3 antes de liberar o processamento. A contagem nunca passa de 1.000, embora existam 45 mil arquivos. Qual é a correção?
A) Pedir um aumento de cota do Amazon S3 para listagens do bucket
B) Definir `MaxKeys` como 45000 na chamada para trazer tudo de uma vez
C) Ativar o modo de repetição `adaptive` na configuração do cliente
D) Percorrer todas as páginas com o paginador do cliente boto3

## 152 (marque 2)
Uma automação em Python registra partições no AWS Glue Data Catalog com muitas threads em paralelo. Nos picos, algumas chamadas falham com `ThrottlingException` e as partições ficam faltando. Quais mudanças tornam o código mais robusto? Escolha duas.
A) Agrupar as partições em chamadas `BatchCreatePartition`
B) Configurar repetições com recuo exponencial no cliente do SDK
C) Dobrar o número de threads para terminar antes do pico
D) Capturar a exceção e seguir para a próxima partição
E) Repetir imediatamente cada chamada que falhar, sem intervalo

## 153 (marque 1)
Uma função Lambda chama `start_query_execution` do Amazon Athena e, na linha seguinte, `get_query_results`. O erro diz que a consulta ainda não terminou. A consulta leva de 5 a 20 segundos. Qual é a correção adequada?
A) Chamar `get_query_results` com `MaxResults` igual a 1 para reduzir a resposta
B) Consultar `get_query_execution` até o estado `SUCCEEDED` e só então ler o resultado
C) Trocar a chamada por `start_query_execution` com um `ClientRequestToken` fixo
D) Aumentar a memória da função para que a consulta do Athena seja mais rápida

## 154 (marque 1)
Uma função Lambda envia um `UNLOAD` de 40 minutos ao Amazon Redshift pela Data API e fica consultando o estado até ser interrompida pelo limite de tempo. O passo seguinte precisa começar assim que o comando terminar. Qual é a solução com menos espera ociosa?
A) Trocar a Data API por uma conexão JDBC aberta durante o comando na função
B) Enviar com `WithEvent` ativado e criar uma regra no EventBridge para o término
C) Agendar o passo seguinte para 45 minutos depois do envio do comando
D) Aumentar ao máximo o tempo limite da função e manter as consultas de estado

## 155 (marque 1)
Uma máquina de estado do AWS Step Functions chama a Amazon Redshift Data API para executar um `INSERT`. Após uma falha transitória de rede, a repetição da tarefa inseriu os dados duas vezes. Como evitar a duplicação mantendo as repetições?
A) Enviar um `ClientToken` que se mantenha igual entre as tentativas
B) Gerar um `ClientToken` novo a cada tentativa com `States.UUID`
C) Aumentar `TimeoutSeconds` da tarefa que envia a instrução para o Redshift
D) Remover o bloco `Retry` e reiniciar o fluxo inteiro quando houver falha

## 156 (marque 1)
Um processo em Python usa a Amazon Redshift Data API para apagar as linhas do dia e inserir as novas. Se o `INSERT` falhar, o `DELETE` tem de ser desfeito. Qual chamada atende com menos código?
A) `BatchExecuteStatement` com os dois comandos
B) `BatchExecuteStatement` no modo `AUTO_COMMIT`
C) Duas chamadas `ExecuteStatement` em sequência
D) `ExecuteStatement` com `WithEvent` ativado

## 157 (marque 1)
Uma API REST no Amazon API Gateway chama uma função Lambda que consulta indicadores diários no Amazon Athena. Os dados mudam uma vez por dia, mas milhares de clientes repetem a mesma chamada, o que eleva custo e latência. Qual ajuste é o mais simples?
A) Criar um plano de uso que limite cada cliente
B) Aumentar a simultaneidade reservada da função
C) Ativar o cache do estágio no API Gateway
D) Trocar o Athena por uma leitura direta do S3 na função

## 158 (marque 2)
Um fluxo noturno baixa 5.000 páginas da API de um fornecedor, que aceita no máximo 5 requisições simultâneas e às vezes responde HTTP 429. O fluxo usa AWS Step Functions, com uma função Lambda por página. Quais configurações respeitam o fornecedor? Escolha duas.
A) Configurar `Catch` para ignorar o erro 429 e seguir
B) Aumentar a memória da função para cada página
C) Configurar `Retry` com `BackoffRate` para o erro 429
D) Definir `MaxConcurrency` igual a 5 no estado Map
E) Usar o estado Parallel com 5.000 ramificações

## 159 (marque 1)
Um cluster do Amazon EMR recebe toda noite 20 etapas Spark independentes. Elas rodam uma por vez, embora a CPU e a memória fiquem abaixo de 30%. A equipe quer terminar antes sem criar clusters nem aumentar o atual. O que configurar?
A) O nível de simultaneidade de etapas do cluster, acima de 1
B) Um grupo de nós de tarefa adicional, com instâncias Spot
C) O encerramento automático do cluster após a última etapa
D) A ação em caso de falha das etapas, definida como `CONTINUE`

## 160 (marque 1)
Analistas enviam jobs Spark curtos ao Amazon EMR Serverless durante o horário comercial. A maior queixa é a espera de cerca de dois minutos antes de cada job começar. Qual configuração reduz essa espera?
A) Capacidade pré-inicializada de driver e executores na aplicação
B) Capacidade máxima maior para a aplicação
C) Armazenamento temporário maior em cada executor
D) Tempo de ociosidade menor antes da parada automática

## 161 (marque 1)
Uma equipe precisa executar toda madrugada um procedimento armazenado que consolida tabelas no Amazon Redshift. Não quer servidores, código adicional nem outra ferramenta de orquestração. Qual opção exige menos esforço?
A) Um job Python shell do AWS Glue que conecte ao cluster por JDBC
B) Uma instância EC2 pequena com `cron` e o cliente `psql` instalado
C) Uma consulta agendada no editor de consultas v2 com o comando `CALL`
D) Uma visão materializada com atualização automática sobre as tabelas

## 162 (marque 1)
Um analista montou em um projeto do AWS Glue DataBrew uma receita que corrige datas e valores. No projeto, a prévia mostra apenas 500 linhas corrigidas. O arquivo tem 9 milhões. Como aplicar a correção a todos os dados, todas as noites?
A) Aumentar a amostra do projeto para 9 milhões de linhas e mantê-lo aberto
B) Baixar a receita em JSON e aplicá-la com um classificador do crawler do Glue
C) Publicar a receita e criar um job de receita com agendamento
D) Criar um job de perfil agendado sobre o mesmo conjunto de dados

## 163 (marque 1)
Uma equipe de dados quer explorar e preparar dados do Amazon S3 e do Amazon Redshift no mesmo lugar, com notebooks, editor SQL e fluxos de ETL visuais, e colaborar em projetos compartilhados. Qual ambiente da AWS reúne isso?
A) Amazon Athena com vários grupos de trabalho
B) Amazon SageMaker Unified Studio
C) AWS Glue Data Catalog
D) Editor de consultas v2 do Amazon Redshift

## 164 (marque 1)
Uma consulta `CREATE TABLE AS SELECT` no Amazon Athena, que particiona por dia dados de 12 meses, falha com `HIVE_TOO_MANY_OPEN_PARTITIONS`. A tabela precisa continuar particionada por dia. Como concluir a carga usando só o Athena?
A) Aumentar o limite de dados lidos por consulta no grupo de trabalho
B) Trocar o formato de saída de Parquet para CSV sem compactação
C) Criar a tabela com até 100 dias e completar com vários `INSERT INTO`
D) Repetir a mesma instrução com a reutilização de resultados ativada

## 165 (marque 1)
Um painel consulta o Amazon Athena com o mesmo SQL dezenas de vezes por hora. A tabela é atualizada uma vez por noite. A equipe quer reduzir custo e tempo sem mudar a arquitetura. O que fazer?
A) Criar uma visão no Athena com o mesmo SQL e consultar a visão no painel
B) Ativar a reutilização de resultados com idade máxima compatível com a carga
C) Acrescentar `LIMIT` ao final da consulta para reduzir a quantidade lida
D) Comprar capacidade provisionada para o grupo de trabalho que atende o painel

## 166 (marque 2)
Uma função Lambda é acionada por `s3:ObjectCreated:*` em um bucket, converte o arquivo e grava o resultado no mesmo bucket. A fatura disparou, e há milhões de execuções em andamento. Quais ações interrompem o laço agora e eliminam a causa? Escolha duas.
A) Gravar a saída em um prefixo fora do filtro do gatilho
B) Diminuir o tempo limite da função para um segundo
C) Definir como 0 a simultaneidade reservada da função
D) Aumentar a memória da função para concluir mais rápido
E) Trocar o evento por `s3:ObjectCreated:Put` no gatilho

## 167 (marque 1)
Uma função Lambda lê lotes de 50 mensagens do Amazon SQS e grava registros no Amazon DynamoDB. Quando uma mensagem é inválida, o lote inteiro volta para a fila, e as válidas são processadas de novo. Qual ajuste faz só a inválida ser reprocessada?
A) Capturar o erro e encerrar a função com sucesso, registrando a mensagem no log
B) Aumentar o tempo de visibilidade da fila para seis vezes o tempo limite da função
C) Ativar `ReportBatchItemFailures` e devolver os identificadores das mensagens com falha
D) Configurar a fila de mensagens mortas com `maxReceiveCount` igual a 1

## 168 (marque 1)
Uma função Lambda agrega arquivos diários. O volume cresceu, e ela agora é interrompida sempre ao atingir a duração máxima do serviço, mesmo com a memória no máximo. O processamento de um arquivo não pode ser dividido com facilidade. Qual é a mudança mais adequada?
A) Migrar a agregação para um job do AWS Glue
B) Acionar a função de forma assíncrona pelo Amazon SNS
C) Pedir um aumento da cota de tempo limite da função
D) Ativar a simultaneidade provisionada da função

## 169 (marque 1)
Um relatório precisa começar às 7h no horário de Nova York durante todo o ano, inclusive quando muda o horário de verão. Hoje, uma regra `cron` do Amazon EventBridge em UTC atrasa ou adianta uma hora em parte do ano. Qual é a solução com menos manutenção?
A) Uma agenda do EventBridge Scheduler com o fuso `America/New_York`
B) Uma regra em UTC que acione uma função Lambda para calcular a espera
C) Uma regra `rate(24 hours)` criada exatamente às 7h de Nova York
D) Duas regras `cron` em UTC, ativadas e desativadas a cada mudança de horário

## 170 (marque 2)
Uma regra do Amazon EventBridge aciona um destino que ficou sem permissão por dois dias. Os eventos do período não foram entregues e se perderam. Quais medidas, com pouco esforço, permitem recuperar os eventos se isso ocorrer de novo? Escolha duas.
A) Criar um arquivo (archive) no barramento que recebe os eventos
B) Associar uma fila de mensagens mortas do Amazon SQS ao destino da regra
C) Aumentar o número máximo de tentativas de entrega do destino da regra
D) Criar uma segunda regra com o mesmo padrão e o mesmo destino
E) Criar um alarme do CloudWatch para a métrica `FailedInvocations`

## 171 (marque 1)
Um painel do Amazon QuickSight consulta o Amazon Athena diretamente. Com 400 leitores pela manhã, os gráficos demoram e o custo por dados lidos sobe. Os dados mudam uma vez por noite. Qual ajuste melhora desempenho e custo com menos esforço?
A) Converter as tabelas do Athena para CSV sem compactação
B) Importar o conjunto de dados para o SPICE
C) Manter a consulta direta e criar um painel por equipe
D) Trocar o Athena por um cluster do Amazon Redshift

## 172 (marque 1)
Um conjunto de dados do Amazon QuickSight no SPICE tem 300 milhões de linhas vindas do Amazon Redshift. A atualização completa leva horas, mas só os últimos três dias sofrem mudanças. O negócio quer dados atualizados de hora em hora. O que configurar?
A) Uma troca para consulta direta, com o filtro de data aplicado em cada painel
B) Uma atualização completa a cada hora, com mais capacidade do SPICE contratada
C) Uma atualização incremental baseada na coluna de data, com janela de três dias
D) Um filtro de três dias no conjunto de dados, com atualização completa a cada hora

## 173 (marque 1)
Um pipeline termina entre 3h e 6h, conforme o volume. O painel do Amazon QuickSight usa o SPICE com atualização agendada às 4h e às vezes mostra dados incompletos. Como garantir que a atualização ocorra só depois do fim do pipeline?
A) Agendar cinco atualizações do conjunto de dados entre 3h e 7h
B) Chamar a API `CreateIngestion` como última etapa do pipeline
C) Publicar o painel de novo a cada execução com `UpdateDashboard`
D) Mudar a atualização agendada do conjunto de dados para as 6h30

## 174 (marque 1)
Uma analista consulta uma tabela no Amazon Athena sem problemas. Ao criar um conjunto de dados do Amazon QuickSight sobre a mesma tabela, recebe erro de acesso negado ao Amazon S3. O Lake Formation não é usado. Qual é a causa mais provável?
A) O grupo de trabalho do Athena não permite clientes externos
B) O bucket dos dados precisa ter leitura pública para o QuickSight
C) O QuickSight não foi autorizado a ler o bucket dos dados
D) O SPICE não aceita fontes de dados baseadas no Athena

## 175 (marque 1)
Todo mês, gerentes de 200 filiais precisam receber por e-mail um PDF com páginas em formato A4, cabeçalho fixo e tabelas que se estendem por várias páginas sem cortar linhas. A empresa já usa o Amazon QuickSight. Qual recurso atende?
A) Relatórios paginados do QuickSight com envio agendado
B) Exportação CSV do conjunto de dados, anexada por uma função Lambda
C) Painel interativo do QuickSight exportado em PDF por cada gerente
D) Alertas de limiar do QuickSight configurados sobre a tabela de cada filial

## 176 (marque 1)
Um analista quer comparar no Amazon QuickSight a distribuição do tempo de entrega entre 12 transportadoras, vendo mediana, quartis e valores atípicos de cada uma. Qual visual é o mais indicado?
A) Diagrama de caixa (box plot)
B) Gráfico de barras com a média
C) Gráfico de pizza por transportadora
D) Mapa de árvore (tree map)

## 177 (marque 1)
Antes de planejar a limpeza de um arquivo novo no Amazon S3, uma equipe sem programadores quer ver, em gráficos, valores ausentes, distribuição, atípicos e correlação entre colunas. Qual é o caminho mais direto?
A) Executar um crawler do AWS Glue sobre o prefixo do arquivo
B) Criar um job de receita no DataBrew com todas as transformações
C) Escrever consultas de agregação no Amazon Athena para cada coluna
D) Executar um job de perfil no AWS Glue DataBrew

## 178 (marque 1)
Uma cientista de dados precisa verificar a qualidade de um conjunto, tratar ausências e gerar atributos para um modelo, com interface visual e possibilidade de incluir trechos em Python. O resultado seguirá para o Amazon SageMaker. O que ela deve usar?
A) Editor de consultas do Amazon Athena com consultas salvas
B) Amazon QuickSight com campos calculados no conjunto
C) Crawler do AWS Glue com um classificador personalizado
D) Data Wrangler, dentro do Amazon SageMaker Canvas

## 179 (marque 1)
No Amazon Athena, `CAST(valor AS DECIMAL(10,2))` falha porque algumas linhas trazem o texto `N/D`. O analista quer somar os valores válidos e contar quantas linhas não puderam ser convertidas, na mesma consulta. O que usar?
A) `TRY_CAST(valor AS DECIMAL(10,2))`, contando os nulos resultantes
B) `WHERE valor IS NOT NULL` antes do `CAST`, contando as linhas restantes
C) `COALESCE(CAST(valor AS DECIMAL(10,2)), 0)`, contando os zeros
D) `CAST(TRIM(valor) AS DECIMAL(10,2))`, contando os textos vazios

## 180 (marque 1)
Uma tabela no Amazon Athena recebe várias versões do mesmo pedido, cada uma com `atualizado_em`. O relatório deve mostrar todas as colunas apenas da versão mais recente de cada pedido. Qual abordagem está correta?
A) Numerar com `ROW_NUMBER()` por pedido, em ordem decrescente de data, e manter a linha 1
B) Aplicar `SELECT DISTINCT` em todas as colunas da tabela
C) Agrupar por pedido e usar `MAX()` em cada uma das colunas
D) Ordenar por `atualizado_em` decrescente e aplicar `LIMIT 1`

## 181 (marque 1)
Um processo do Amazon Redshift apaga e recria a tabela `vendas` toda noite. O `DROP TABLE` falha porque uma visão depende dela, e usar `CASCADE` elimina a visão. Como manter a visão sem recriá-la todos os dias?
A) Conceder `DROP` ao dono da visão sobre a tabela
B) Criar a visão com `WITH NO SCHEMA BINDING`
C) Transformar a visão em visão materializada
D) Criar a visão em outro esquema do mesmo banco

## 182 (marque 1)
Depois que o tipo de uma coluna foi alterado em uma tabela do AWS Glue Data Catalog, uma visão do Amazon Athena passou a falhar com a mensagem `View is stale; it must be re-created`. O que fazer?
A) Executar `MSCK REPAIR TABLE` na tabela base
B) Apagar os resultados antigos da consulta no S3
C) Recriar a visão com `CREATE OR REPLACE VIEW`
D) Desativar a reutilização de resultados no Athena

## 183 (marque 1)
Um grupo quer explorar dados do Amazon S3 com PySpark em um notebook no console do Amazon Athena, sem criar cluster. No grupo de trabalho atual, que usa o mecanismo Athena SQL, a opção de notebook não funciona. O que falta?
A) Criar um cluster do Amazon EMR e associá-lo ao grupo
B) Instalar o PySpark como função definida pelo usuário
C) Criar um grupo de trabalho com o mecanismo Apache Spark
D) Comprar capacidade provisionada para o grupo atual

## 184 (marque 1)
Um data warehouse no Amazon Redshift atende consultas em volume estável, 24 horas por dia, e o padrão deve se manter por três anos. A empresa quer o menor custo de computação e aceita administrar o dimensionamento. O que escolher?
A) Cluster provisionado com nós reservados
B) Cluster provisionado sob demanda, com pausa à noite
C) Consultas no Amazon Athena com cobrança por dados lidos
D) Cluster provisionado com escalonamento de simultaneidade sempre ativo

## 185 (marque 1)
Consultas críticas do Amazon Athena às vezes ficam na fila porque dividem a capacidade da conta com análises exploratórias. A empresa quer processamento garantido só para as críticas, sem adotar outro serviço. O que fazer?
A) Criar uma reserva de capacidade e associar a ela o grupo de trabalho das consultas críticas
B) Agendar as consultas críticas para começar alguns minutos antes das exploratórias
C) Definir um limite de dados lidos por consulta no grupo de trabalho das análises exploratórias
D) Separar as consultas em dois grupos de trabalho, ambos com a cobrança por dados lidos

## 186 (marque 2)
Uma empresa compara o Amazon EMR em EC2 com o EMR Serverless. Quais necessidades justificam escolher o EMR em EC2? Escolha duas.
A) Pagar só pelos recursos usados por jobs Spark esporádicos
B) Acessar os nós por SSH e escolher tipos de instância com Spot
C) Executar o Apache HBase junto com o Spark no mesmo cluster
D) Ler tabelas do AWS Glue Data Catalog a partir do Spark
E) Evitar o dimensionamento manual de um job Hive diário

## 187 (marque 1)
Uma tabela no Amazon Redshift tem exatamente uma linha por loja e por dia, sem falhas. É preciso calcular, para cada linha, a média das vendas do dia e dos seis dias anteriores da mesma loja. Qual expressão está correta?
A) `AVG(v) OVER (PARTITION BY loja, dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`
B) `AVG(v) OVER (PARTITION BY loja ORDER BY dia ROWS UNBOUNDED PRECEDING)`
C) `AVG(v) OVER (PARTITION BY loja ORDER BY dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`
D) `AVG(v) OVER (ORDER BY dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`

## 188 (marque 1)
No Amazon Athena, uma média móvel usa `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` sobre vendas diárias. Lojas que fecham aos domingos não têm linha nesse dia, e o cálculo acaba incluindo datas de mais de uma semana atrás. Como considerar só os últimos sete dias corridos?
A) Trocar `AVG` por `SUM` dividido por sete, mantendo a mesma moldura por linhas
B) Reduzir a moldura para `ROWS BETWEEN 5 PRECEDING AND CURRENT ROW` em todas as lojas
C) Acrescentar `WHERE dia_da_semana <> 'domingo'` antes do cálculo da média
D) Usar `RANGE BETWEEN INTERVAL '6' DAY PRECEDING AND CURRENT ROW` com ordenação pela data

## 189 (marque 1)
Uma tabela no Amazon Athena tem as colunas `loja`, `trimestre` e `valor`. O relatório precisa de uma linha por loja, com uma coluna para cada um dos quatro trimestres. Como fazer isso em SQL no Athena?
A) Agrupar por `loja` e somar `valor` com um `CASE` por trimestre
B) Agrupar por `loja` e `trimestre`, ordenando pelo trimestre
C) Usar `CROSS JOIN` da tabela com a lista dos quatro trimestres
D) Aplicar `UNNEST` na coluna `trimestre` e agrupar por `loja`

## 190 (marque 1)
Uma planilha carregada no Amazon Redshift tem uma linha por produto e doze colunas, de `jan` a `dez`. Para montar uma série temporal, o analista precisa de uma linha por produto e mês. Qual recurso exige menos SQL?
A) `UNPIVOT` na cláusula `FROM`
B) `PIVOT` na cláusula `FROM`
C) `UNION ALL` de doze consultas, uma por mês
D) `LISTAGG` com agrupamento por produto

## 191 (marque 1)
Um relatório no Amazon Redshift deve trazer, em uma única consulta, vendas por região e cidade, o subtotal de cada região e o total geral. Hoje são três consultas unidas com `UNION ALL`. Como simplificar?
A) Usar `GROUP BY ROLLUP (regiao, cidade)`
B) Usar `SUM` com `OVER (PARTITION BY regiao)`
C) Usar `GROUP BY regiao, cidade` com `HAVING`
D) Usar `GROUP BY CUBE (regiao, cidade)`

## 192 (marque 2)
Um analista junta `pedidos` com `itens` e `pagamentos` no Amazon Redshift e soma o valor pago. O total sai maior que o do financeiro. Um pedido pode ter vários itens e vários pagamentos. Quais correções dão o total certo? Escolha duas.
A) Usar `SUM(DISTINCT valor_pago)` na consulta atual
B) Agregar itens e pagamentos por pedido, em subconsultas separadas, antes da junção
C) Retirar `itens` da junção quando nenhuma coluna dela for usada
D) Acrescentar `LIMIT` com o número de pedidos
E) Trocar as junções internas por `LEFT JOIN`

## 193 (marque 1)
Um painel exibe visitantes únicos calculados com `COUNT(DISTINCT id)` no Amazon Athena sobre bilhões de linhas. A consulta demora e às vezes esgota recursos. O negócio aceita erro de cerca de 2%. Qual é a melhor alternativa?
A) Usar `SELECT DISTINCT id` em uma subconsulta e contar
B) Usar `COUNT(id)` sem o `DISTINCT`
C) Usar `COUNT(DISTINCT id)` com `ORDER BY` no final
D) Usar `approx_distinct(id)`

## 194 (marque 1)
Um analista precisa mostrar a variação percentual das vendas de cada loja em relação ao mês anterior, em uma tabela mensal do Amazon Redshift com uma linha por loja e mês. Hoje, faz uma junção da tabela com ela mesma. Qual função simplifica a consulta?
A) `LEAD`, com partição por loja e ordem por mês
B) `RANK`, com partição por loja e ordem por vendas
C) `FIRST_VALUE`, com partição por loja e ordem por mês
D) `LAG`, com partição por loja e ordem por mês

## 195 (marque 1)
Um job do AWS Glue costuma levar 20 minutos, mas às vezes fica horas em execução sem falhar. A equipe quer ser avisada quando ele passar de 40 minutos, sem interromper o job e sem código. O que configurar?
A) Uma regra do EventBridge para o estado `FAILED`, com destino em um tópico do SNS
B) O tempo limite do job em 40 minutos e uma regra do EventBridge para o estado `TIMEOUT`
C) Uma função Lambda agendada a cada minuto que verifique a duração com `GetJobRuns`
D) O limite de notificação de atraso do job e uma regra do EventBridge com destino SNS

## 196 (marque 1)
Quando o banco de origem cai, 25 alarmes do CloudWatch disparam ao mesmo tempo, e o plantão recebe 25 avisos. A equipe quer um único aviso para esse caso, sem apagar os alarmes individuais, que servem ao diagnóstico. O que fazer?
A) Aumentar o período de avaliação dos 25 alarmes para que disparem em momentos distintos
B) Reunir as 25 métricas em um painel do CloudWatch e retirar as notificações dos alarmes
C) Criar um alarme composto com os 25 alarmes e deixar só nele a ação de notificação
D) Criar um tópico do SNS para cada alarme e assinar todos com o mesmo endereço de e-mail

## 197 (marque 1)
Uma aplicação de ingestão grava no CloudWatch Logs a palavra `REJEITADO` para cada registro inválido. A equipe quer ser alertada quando houver mais de 100 rejeições em 5 minutos, sem alterar a aplicação. O que fazer?
A) Publicar uma métrica personalizada com `PutMetricData` a cada rejeição
B) Criar um filtro de métrica no grupo de logs e um alarme sobre essa métrica
C) Criar uma consulta salva no Logs Insights e um painel com o resultado dela
D) Exportar os logs para o Amazon S3 e contar as ocorrências com o Athena

## 198 (marque 1)
Um processo local publica no Amazon CloudWatch a métrica `CargaConcluida` com valor 1 a cada hora. Se o servidor cair, nenhum dado é enviado, e o alarme atual fica em `INSUFFICIENT_DATA` sem avisar o plantão. Qual ajuste faz o alarme disparar?
A) Reduzir o período do alarme de uma hora para um minuto
B) Tratar dados ausentes como dentro do limite
C) Tratar dados ausentes como violação do limite
D) Trocar a estatística do alarme de Sum para Average

## 199 (marque 1)
Um pipeline passa por AWS Step Functions, funções Lambda e jobs do AWS Glue. Ao investigar um arquivo com erro, a equipe não consegue ligar os logs de um serviço aos do outro. Qual mudança melhora a rastreabilidade de ponta a ponta?
A) Comparar os horários de início e de fim de cada etapa nos consoles
B) Passar o ID da execução a cada etapa e gravá-lo em logs estruturados
C) Aumentar para `DEBUG` o nível de log das funções e dos jobs do pipeline
D) Reunir as saídas de todas as etapas em um só fluxo de logs do CloudWatch

## 200 (marque 2)
Os grupos de logs dos pipelines guardam tudo para sempre, e o custo do CloudWatch Logs cresce. A equipe só consulta os últimos 30 dias, mas a auditoria exige sete anos de guarda ao menor custo. Quais ações atendem? Escolha duas.
A) Enviar os logs ao S3 por uma assinatura com o Amazon Data Firehose
B) Definir a retenção de 30 dias nos grupos de logs
C) Criar um alarme de faturamento para o CloudWatch Logs
D) Definir a retenção de sete anos nos grupos de logs
E) Reduzir o nível de log dos pipelines para apenas erros

## 201 (marque 1)
Analistas de operação precisam pesquisar texto livre nos logs de aplicação poucos segundos após a gravação e montar painéis interativos com filtros por campo. Os logs já chegam ao CloudWatch Logs. Qual arquitetura atende melhor?
A) Assinatura dos grupos de logs com entrega contínua a um domínio do Amazon OpenSearch Service
B) Exportação diária dos grupos de logs para o Amazon S3, com consultas do Amazon Athena
C) Cópia dos grupos de logs para tabelas do Amazon Redshift, com painéis no Amazon QuickSight
D) Filtros de métrica nos grupos de logs, com gráficos em um painel do Amazon CloudWatch

## 202 (marque 1)
Há cinco dias, alguém interrompeu manualmente um job do AWS Glue, e ninguém assume. Não foi criada nenhuma trilha do CloudTrail na conta. Como descobrir quem foi, com o menor esforço?
A) Criar agora uma trilha para o S3 e consultar nela os eventos com o Amazon Athena
B) Filtrar o histórico de eventos do CloudTrail pelo nome `BatchStopJobRun`
C) Procurar o nome do usuário nos logs de saída do job no CloudWatch Logs
D) Verificar o histórico de execuções do job no console do AWS Glue Studio

## 203 (marque 1)
A auditoria pede todas as chamadas `DeleteTable` feitas ao AWS Glue nos últimos 14 meses. Existe uma trilha do CloudTrail que grava no Amazon S3 há dois anos. Qual é o caminho mais adequado para obter a lista?
A) Criar uma tabela no Amazon Athena sobre os logs da trilha e filtrar por SQL
B) Usar o histórico de eventos no console do CloudTrail, com filtro por nome
C) Usar o AWS Config para listar as mudanças feitas por cada identidade
D) Usar o Logs Insights no grupo de logs dos crawlers do AWS Glue

## 204 (marque 1)
Uma consulta com quatro junções no Amazon Athena ficou lenta. O engenheiro quer executá-la e ver, por estágio, quanto tempo de CPU foi gasto e quantas linhas e bytes cada operador processou de fato. O que usar?
A) `EXPLAIN` antes da consulta
B) `EXPLAIN ANALYZE` antes da consulta
C) `SHOW CREATE TABLE` em cada tabela
D) `GetQueryExecution` com o ID da consulta

## 205 (marque 1)
Nas manhãs de segunda, relatórios no Amazon Redshift provisionado demoram dez vezes mais. Em `SYS_QUERY_HISTORY`, o `execution_time` é igual ao dos outros dias, mas o `queue_time` é muito alto. O que resolve com menos mudança?
A) Criar novas chaves de ordenação nas tabelas dos relatórios
B) Trocar a codificação de compressão das colunas mais usadas
C) Ativar o escalonamento de simultaneidade na fila dos relatórios
D) Executar `ANALYZE` nas tabelas todas as segundas de madrugada

## 206 (marque 1)
Um job do AWS Glue falha com uma exceção genérica do Spark. O engenheiro quer que o próprio Glue indique a linha do script e a causa provável da falha, sem analisar os logs completos dos executores. O que ativar?
A) Job run insights
B) Execução flexível (Flex)
C) Marcadores de job
D) Escalonamento automático

## 207 (marque 1)
Uma equipe quer comparar, dias depois, os estágios, as tarefas e o tempo de shuffle de execuções passadas de jobs Spark do AWS Glue. Hoje só tem os logs de texto. O que configurar nos jobs?
A) A retenção mais longa dos grupos de logs do Glue no CloudWatch
B) A captura das chamadas de API do Glue em uma trilha do CloudTrail
C) O envio de um evento ao EventBridge a cada mudança de estado do job
D) A gravação dos eventos da Spark UI em um bucket do Amazon S3

## 208 (marque 1)
Um cluster transitório do Amazon EMR, criado pela AWS CLI, falhou e foi encerrado durante a madrugada. De manhã, a equipe não encontra os logs das etapas. O que incluir na criação dos próximos clusters?
A) O parâmetro `--ec2-attributes` com um par de chaves SSH
B) O parâmetro `--log-uri` com um caminho no Amazon S3
C) O parâmetro `--ebs-root-volume-size` com um valor maior
D) O parâmetro `--no-auto-terminate`, para o cluster ficar ligado

## 209 (marque 2)
Etapas Spark em um cluster do Amazon EMR falham com `Container killed by YARN for exceeding memory limits`. O job usa muitas funções definidas pelo usuário em Python, e o heap da JVM dos executores mostra folga. Quais ajustes tratam a causa? Escolha duas.
A) Aumentar `spark.executor.memoryOverhead`
B) Aumentar `spark.executor.cores`
C) Aumentar `spark.memory.fraction`
D) Aumentar `spark.driver.maxResultSize`
E) Trocar as funções em Python por funções nativas do Spark

## 210 (marque 1)
Um `COPY` no Amazon Redshift falha e devolve apenas a orientação de consultar as tabelas de sistema. O engenheiro precisa do arquivo, da linha, da coluna e do motivo do erro. A solução deve servir tanto ao cluster provisionado quanto ao Redshift Serverless. Onde olhar?
A) Na visão `SYS_LOAD_ERROR_DETAIL`
B) Na visão `SVV_TABLE_INFO`
C) Na visão `SYS_QUERY_HISTORY`
D) Na visão `SVV_EXTERNAL_TABLES`

## 211 (marque 1)
Um fluxo inicia o mesmo job do AWS Glue uma vez para cada uma de 12 lojas, com argumentos diferentes. Uma execução começa, e as demais falham com `ConcurrentRunsExceededException`. A conta tem DPUs de sobra. Qual é a correção?
A) Aumentar o número de workers definido para cada execução
B) Aumentar a simultaneidade máxima nas propriedades do job
C) Aumentar o número de repetições automáticas do job
D) Aumentar a cota de DPUs do AWS Glue na região

## 212 (marque 1)
Um cluster transitório do Amazon EMR foi encerrado há uma semana, depois de um job Spark muito lento. O engenheiro quer analisar estágios e tarefas daquele job, sem recriar o cluster nem repetir a execução. Qual recurso usar?
A) A interface do YARN ResourceManager, acessada por túnel SSH
B) As métricas do cluster no CloudWatch, com granularidade de tarefa
C) O Spark History Server persistente, acessado pelo console do EMR
D) A lista de etapas do cluster no console, com o motivo do estado final

## 213 (marque 2)
Um fluxo Express do AWS Step Functions, criado por AWS CloudFormation, valida eventos de streaming. Algumas execuções falham, mas a equipe não acha o histórico delas. O que é necessário para investigar as próximas falhas? Escolha duas.
A) Configurar o envio de logs da máquina de estado ao CloudWatch Logs
B) Consultar a API `GetExecutionHistory` com o ARN de cada execução
C) Fazer o redrive das execuções com falha para ver as etapas de novo
D) Dar à função da máquina de estado as permissões de entrega de logs
E) Aumentar a retenção do histórico de execuções da máquina de estado

## 214 (marque 1)
Uma função Lambda processa milhares de lotes por minuto e precisa gerar métricas de registros lidos e rejeitados por origem. Chamadas síncronas a `PutMetricData` aumentaram a duração e sofreram limitação. Qual é a alternativa mais eficiente?
A) Gravar os contadores em uma tabela do DynamoDB a cada lote
B) Ativar o rastreamento do AWS X-Ray na função Lambda
C) Gravar no log JSON no formato embedded metric format (EMF)
D) Aumentar a simultaneidade reservada da função Lambda

## 215 (marque 1)
A liderança quer ser avisada quando o total de dados lidos no Amazon Athena pela equipe de marketing passar de 5 TB em um dia. As consultas não devem ser canceladas. A equipe tem um grupo de trabalho próprio. O que configurar?
A) Uma política do IAM que negue `StartQueryExecution` acima de 5 TB
B) Uma reserva de capacidade com menos DPUs para o grupo de trabalho
C) Um limite de dados lidos por consulta, definido no grupo de trabalho
D) Um limite de uso de dados do grupo de trabalho, com aviso pelo SNS

## 216 (marque 1)
Um job visual do AWS Glue Studio lê pedidos do Amazon S3 e grava no Amazon Redshift. Se mais de 2% dos valores de `cliente_id` forem nulos, nada pode ser gravado no destino. Como atender sem escrever código de validação?
A) Usar o nó Evaluate Data Quality com `Completeness` e a ação de falhar após carregar o destino
B) Usar o nó Evaluate Data Quality com `Completeness` e a ação de falhar sem carregar o destino
C) Usar o nó Drop Null Fields antes do destino, para retirar os clientes sem identificador
D) Usar o nó Filter para manter só as linhas com `cliente_id` preenchido antes de gravar

## 217 (marque 1)
Um job do AWS Glue avalia regras de qualidade por linha. As linhas aprovadas devem seguir para a tabela final, e as reprovadas, para um prefixo de quarentena com o motivo. O job não deve falhar. Qual é a melhor abordagem?
A) Gravar só o resultado das regras no S3 e removê-las da tabela final com uma consulta posterior
B) Definir a ação de falha após carregar e reprocessar as linhas reprovadas no dia seguinte
C) Incluir as colunas de resultado por linha e separar pelo campo `DataQualityEvaluationResult`
D) Trocar as regras por `RowCount` e `ColumnCount`, que apontam as linhas com problema

## 218 (marque 2)
Uma equipe de negócio define regras de qualidade no AWS Glue DataBrew, em um conjunto de regras. Quando a validação falhar, um fluxo do AWS Step Functions deve iniciar automaticamente. Quais etapas são necessárias? Escolha duas.
A) Criar no EventBridge uma regra para o resultado `FAILED` da validação
B) Configurar um crawler para ler o relatório de validação a cada hora
C) Associar o conjunto de regras a um job de perfil e executá-lo
D) Associar o conjunto de regras ao projeto e publicar a receita
E) Criar um alarme de CPU do DataBrew no CloudWatch

## 219 (marque 1)
O volume diário de uma tabela cresce aos poucos. Uma regra fixa `RowCount > 50000` no AWS Glue Data Quality ficou obsoleta em meses. A equipe quer reprovar cargas com menos de 80% da média das últimas dez execuções do job. Como escrever a regra?
A) `RowCount > last(10) * 0.8`
B) `Completeness "id" > 0.8`
C) `RowCount between 40000 and 50000`
D) `RowCount > avg(last(10)) * 0.8`

## 220 (marque 1)
Uma tabela tem 300 colunas, e a equipe não sabe que limites definir. Ela quer que um job de ETL do AWS Glue aprenda o comportamento das estatísticas ao longo do tempo e aponte desvios inesperados. O que usar?
A) Regras `ColumnValues` com limites calculados à mão para cada coluna
B) Marcadores de job com histórico das execuções anteriores
C) Um crawler agendado com aviso de alteração de esquema
D) Analisadores com detecção de anomalias do Glue Data Quality

## 221 (marque 1)
Antes de publicar vendas, um job do AWS Glue deve garantir que todo `produto_id` exista no cadastro de produtos, que está em outra tabela. Qual tipo de regra do AWS Glue Data Quality atende diretamente?
A) `Uniqueness`
B) `ColumnExists`
C) `IsPrimaryKey`
D) `ReferentialIntegrity`

## 222 (marque 1)
Uma empresa tem 80 tabelas no AWS Glue Data Catalog sem nenhuma regra de qualidade. Ela quer um ponto de partida de regras para cada tabela, baseado nos dados reais, com pouco trabalho manual. O que fazer primeiro?
A) Escrever regras em DQDL com base na documentação das tabelas
B) Executar os crawlers de novo com um classificador personalizado
C) Gerar recomendações de regras do Glue Data Quality em cada tabela
D) Criar visões no Athena que filtrem as linhas com valores nulos

## 223 (marque 1)
Um campo de estado chega de cinco sistemas com valores como `SP`, `sp`, `São Paulo` e `S. Paulo`. Uma analista sem perfil técnico precisa descobrir essas variações e padronizá-las, com um processo repetível. Qual solução é a mais adequada?
A) Criar uma coluna calculada no painel, com a sigla esperada de cada variação conhecida
B) Corrigir as variações em uma planilha e enviar o arquivo corrigido ao Amazon S3 todos os meses
C) Criar no AWS Glue Data Quality uma regra que aceite só as siglas e reprove o restante
D) Ver os valores distintos no DataBrew e aplicar um passo de mapeamento e padronização na receita

## 224 (marque 1)
Um fornecedor deve entregar um arquivo por dia em `s3://BUCKET/precos/`. Em alguns dias, o arquivo não chega, e o job do AWS Glue reprocessa o antigo sem perceber. A tabela não tem coluna de data. Qual regra do Glue Data Quality detecta o problema?
A) `RowCount`, exigindo que a contagem seja maior que zero
B) `DataFreshness`, exigindo registros com menos de 24 horas
C) `FileFreshness`, exigindo arquivos com menos de 24 horas
D) `ColumnCount`, exigindo o número esperado de colunas

## 225 (marque 1)
No AWS Glue Data Quality, a regra `(ColumnValues "email" != NULL) or (ColumnValues "telefone" != NULL)` reprova, embora todo cliente tenha pelo menos um dos dois contatos. O que explica e corrige isso?
A) O operador `or` não existe em DQDL; deve-se criar duas regras separadas no conjunto
B) A palavra `NULL` não é aceita em `ColumnValues`; deve-se comparar com texto vazio
C) As regras compostas exigem analisadores; deve-se incluir um `Analyzers` por coluna
D) A regra composta avalia cada coluna inteira; deve-se mudar o método de avaliação para `ROW`

## 226 (marque 1)
Uma auditoria vai examinar à mão 2.000 transações de uma base em que 98% são de pagamentos comuns e 2% são de câmbio. O auditor quer garantir que os dois tipos estejam bem representados. Qual técnica de amostragem usar?
A) Seleção das 2.000 transações mais recentes
B) Amostragem estratificada por tipo de transação
C) Amostragem sistemática a cada enésima transação
D) Amostragem aleatória simples sobre a base toda

## 227 (marque 1)
Um analista quer uma amostra de cerca de 1% das linhas de uma tabela no Amazon Athena, com cada linha tendo a mesma chance independente de ser escolhida. A leitura completa da tabela é aceitável. Qual cláusula usar?
A) `LIMIT` com 1% do total de linhas
B) `TABLESAMPLE SYSTEM (1)`
C) `TABLESAMPLE BERNOULLI (1)`
D) `ORDER BY` pela chave com `LIMIT`

## 228 (marque 2)
Um arquivo de 10 milhões de linhas está ordenado por data. Em um projeto do AWS Glue DataBrew, a receita parecia correta, mas o job falhou em formatos usados apenas nos anos recentes. O projeto usa a amostra padrão. Quais ações reduzem esse risco? Escolha duas.
A) Usar uma amostra de linhas aleatórias no projeto
B) Aumentar o número de nós do job de receita
C) Reduzir a amostra, mantendo as primeiras linhas
D) Publicar a receita com outro número de versão
E) Executar um job de perfil sobre o conjunto completo

## 229 (marque 1)
Em um `LEFT JOIN` no Spark entre vendas e cupons, uma tarefa demora muito mais que as outras. A análise mostra que 45% das vendas têm `cupom_id` nulo. Todas as vendas precisam continuar no resultado. Qual é a correção mais simples?
A) Juntar só as vendas com cupom e unir depois as que têm chave nula
B) Ordenar as vendas por `cupom_id` antes da junção com a tabela de cupons
C) Trocar o `LEFT JOIN` por `INNER JOIN` para descartar as chaves nulas
D) Substituir os nulos por um valor fixo, como `SEM_CUPOM`, antes de juntar

## 230 (marque 1)
Um job no Amazon EMR com Spark 3 tem algumas partições muito maiores que as outras em junções do tipo sort-merge. A equipe quer reduzir a distorção sem reescrever as consultas. Qual recurso do Spark atua nisso em tempo de execução?
A) Persistência em memória, com `cache()` nas duas tabelas de entrada
B) Adaptive Query Execution, com a otimização de junções distorcidas
C) Alocação dinâmica de executores, com um número mínimo maior
D) Execução especulativa, com repetição das tarefas mais lentas

## 231 (marque 2)
Um estágio de junção do Spark no AWS Glue está lento. Antes de aumentar o número de workers, o engenheiro quer saber se a causa é distorção de dados (data skew). Quais evidências confirmam essa hipótese? Escolha duas.
A) Todas as tarefas do estágio com duração alta e volumes de dados parecidos entre si
B) Muitas tarefas curtas no estágio, cada uma lendo poucos quilobytes do Amazon S3
C) Leitura de shuffle máxima muito acima da mediana entre as tarefas do estágio
D) Contagem por chave de junção com um valor que concentra grande parte das linhas
E) Tarefas pendentes no estágio enquanto todos os executores estão ocupados

## 232 (marque 1)
Após migrar um job, a equipe quer confirmar que a tabela nova tem os mesmos registros e valores da antiga, comparando linha a linha pela chave primária `id`, com o AWS Glue Data Quality. Qual regra atende?
A) `AggregateMatch`, com `SUM` de cada valor
B) `RowCountMatch`, com igualdade de 100%
C) `SchemaMatch`, com igualdade de 100%
D) `DatasetMatch`, com `id` como coluna de chave

## 233 (marque 1)
Uma empresa adota o Amazon SageMaker Unified Studio. Cada unidade de negócio quer decidir quem pode criar projetos em sua área, sem depender do administrador central nem duplicar o domínio. O que usar?
A) Domain units com donos próprios e políticas de autorização em cada unidade
B) Um único projeto com todas as unidades de negócio como membros
C) Grupos do IAM com o nome de cada unidade e uma política comum
D) Um domínio separado por unidade de negócio, com catálogos e donos independentes

## 234 (marque 1)
No Amazon Redshift, um processo cria tabelas novas todos os dias no schema `vendas`. A role `analista`, que já tem `USAGE` no schema, deve ler as tabelas atuais e as futuras desse schema sem novas concessões. Qual comando usar?
A) `GRANT SELECT ON ALL TABLES IN SCHEMA vendas TO ROLE analista`
B) `GRANT USAGE ON SCHEMA vendas TO ROLE analista`
C) `GRANT CREATE ON SCHEMA vendas TO ROLE analista`
D) `GRANT SELECT FOR TABLES IN SCHEMA vendas TO ROLE analista`

## 235 (marque 1)
Um job roda há dois meses com uma política muito ampla. A segurança quer uma política de menor privilégio baseada no que ele realmente usou, com pouco trabalho manual. Qual recurso usar?
A) Amazon GuardDuty, com as descobertas da role do job
B) AWS Config, com o histórico de configuração da role do job
C) Geração de políticas do IAM Access Analyzer, a partir do CloudTrail
D) Simulador de políticas do IAM, testando cada ação de cada serviço AWS

## 236 (marque 1)
Aplicações de oito contas gravam no Amazon CloudWatch Logs. A segurança quer reunir os eventos em um bucket do Amazon S3 de uma conta central, quase em tempo real, sem escrever código de coleta. Como entregar os logs?
A) Com metric filters em cada conta e um painel central entre contas do CloudWatch
B) Com uma trilha da organização no AWS CloudTrail apontada para o bucket central
C) Com filtros de assinatura que enviam os eventos a um Amazon Data Firehose central
D) Com tarefas de exportação diárias dos log groups para o bucket central do Amazon S3