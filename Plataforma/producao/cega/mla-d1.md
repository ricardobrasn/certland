## 1 (marque 1)
Uma tabela do Amazon DynamoDB com 2 TB atende um aplicativo em produção com capacidade provisionada justa. A equipe de ML precisa de uma cópia completa dos itens no Amazon S3 para treinar um modelo, sem afetar o aplicativo. O que fazer?
A) Ativar o DynamoDB Streams e gravar cada evento no S3 com uma função Lambda
B) Ativar a recuperação pontual e usar a exportação nativa da tabela para o S3
C) Criar um job do AWS Glue que lê a tabela pelo conector padrão do DynamoDB
D) Executar um `Scan` paralelo em uma instância EC2 e gravar os itens no S3

## 2 (marque 1)
Um banco Amazon RDS for PostgreSQL já faz snapshots diários. Uma vez por mês, a equipe de dados quer as tabelas em formato colunar no Amazon S3 para preparar features, sem escrever código de extração e sem carga sobre o banco. Qual opção atende?
A) Copiar o snapshot do RDS para outra conta e abrir os arquivos com o Athena
B) Criar uma réplica de leitura do banco e apontar o treinamento para ela
C) Agendar o `pg_dump` em uma instância EC2 e enviar o resultado ao S3
D) Exportar o snapshot do RDS para o S3, que grava os dados em Parquet

## 3 (marque 1)
Um laboratório mantém 80 TB de imagens em um servidor NFS local e gera arquivos novos todos os dias. As imagens devem ser copiadas para o Amazon S3 toda noite, só com as diferenças, com verificação de integridade e pouca manutenção. Qual serviço usar?
A) Um script com `aws s3 sync` executado pelo cron do servidor
B) Amazon Data Firehose, com um produtor instalado no servidor
C) AWS DataSync, com um agente local e uma tarefa agendada
D) AWS Glue, com um crawler apontado para o compartilhamento

## 4 (marque 1)
Vários treinamentos distribuídos em GPU leem repetidas vezes, em ordem aleatória, milhões de imagens pequenas que estão no Amazon S3. As GPUs ficam ociosas à espera de dados. A equipe quer latência baixa de arquivo e manter o S3 como origem. Qual armazenamento apresentar aos jobs?
A) Amazon EFS com uma cópia semanal dos objetos
B) Volumes Amazon EBS `st1` com cópia em cada instância
C) Amazon FSx for Lustre vinculado ao bucket do S3
D) Amazon S3 Glacier Instant Retrieval no mesmo bucket

## 5 (marque 1)
Um job de treinamento do SageMaker AI usa o modo File e demora 50 minutos baixando 6 TB em poucos arquivos grandes do S3 antes da primeira época. O script lê os arquivos em sequência com funções comuns de arquivo. Como reduzir a espera sem alterar o script?
A) Trocar o modo de entrada do canal para FastFile
B) Aumentar o volume EBS da instância de treinamento
C) Dividir o conjunto em milhões de arquivos menores
D) Trocar o modo de entrada do canal para Pipe

## 6 (marque 1)
Um bucket do Amazon S3 guarda conjuntos de dados de experimentos. Alguns voltam a ser usados depois de meses, outros nunca mais, e ninguém consegue prever quais. A empresa quer reduzir o custo sem taxa de recuperação e sem gerenciar regras por projeto. Qual classe usar?
A) S3 Standard-Infrequent Access
B) S3 One Zone-Infrequent Access
C) S3 Intelligent-Tiering
D) S3 Glacier Deep Archive

## 7 (marque 1)
Uma norma exige que os dados usados para treinar um modelo de crédito fiquem 5 anos no Amazon S3 sem que ninguém, nem o usuário raiz da conta, consiga alterá-los ou apagá-los. Qual configuração atende?
A) Versionamento com exclusão por MFA ativada no bucket por 5 anos
B) Política de bucket que nega `s3:DeleteObject` a todos os usuários
C) S3 Object Lock em modo de governança com retenção de 5 anos
D) S3 Object Lock em modo de conformidade com retenção de 5 anos

## 8 (marque 1)
Dez cientistas de dados usam instâncias Linux em duas zonas de disponibilidade e precisam ler e gravar ao mesmo tempo os mesmos scripts e amostras em uma pasta POSIX que cresça sozinha. Qual armazenamento configurar?
A) Amazon S3 com cada pessoa baixando uma cópia local
B) Armazenamento de instância replicado por script noturno
C) Amazon EFS montado em todas as instâncias
D) Amazon EBS com Multi-Attach em todas as instâncias

## 9 (marque 1)
Um stream do Kinesis Data Streams em modo provisionado receberá 2.500 registros por segundo, de 3 KB cada, distribuídos de modo uniforme. Uma única aplicação lê os dados. Qual é o menor número de shards que suporta essa carga?
A) 25 shards, definidos por 100 registros em cada um
B) 4 shards, definidos pelo volume lido por segundo
C) 3 shards, definidos pela quantidade de registros
D) 8 shards, definidos pelo volume gravado por segundo

## 10 (marque 1)
Um stream do Kinesis com 20 shards recebe eventos de lojas e usa o identificador da loja como chave de partição. Uma loja gera 60% do tráfego e surgem erros `ProvisionedThroughputExceededException`, embora a capacidade total esteja sobrando. O que corrige a causa?
A) Usar uma chave de partição de alta cardinalidade, como o identificador do evento
B) Dobrar o número de shards mantendo o identificador da loja como chave
C) Aumentar o período de retenção do stream de 24 horas para sete dias
D) Ativar o fan-out aprimorado para as aplicações que consomem o stream

## 11 (marque 1)
Quatro aplicações leem o mesmo stream do Kinesis: features em tempo real, fraude, arquivo e painel. Com a entrada de uma nova aplicação, todas passaram a sofrer atraso na leitura, enquanto a escrita segue normal. Como dar vazão dedicada a cada uma?
A) Reduzir o intervalo entre as chamadas `GetRecords` das aplicações
B) Registrar cada aplicação como consumidora com fan-out aprimorado
C) Trocar a chave de partição por um valor aleatório em cada registro
D) Agrupar mais registros por chamada `PutRecords` nos produtores

## 12 (marque 1)
Uma startup vai capturar cliques para treinar um recomendador. O tráfego é imprevisível, com picos de campanha, e não há ninguém para gerenciar shards. Os dados precisam ser relidos por mais de uma aplicação. Qual configuração exige menos operação?
A) Amazon SQS com uma fila padrão única
B) Kinesis Data Streams em modo sob demanda
C) Kinesis Data Streams em modo provisionado
D) Amazon MSK provisionado com três brokers

## 13 (marque 1)
Eventos em JSON chegam pelo Amazon Data Firehose e são gravados no S3. As consultas do Athena que montam features leem 5 das 120 colunas e estão caras. A equipe quer resolver isso na ingestão, sem manter outro job. O que configurar?
A) A conversão de formato do Firehose para Parquet, com esquema no Glue Data Catalog
B) Um job noturno do AWS Glue que reescreve os arquivos JSON do dia em Parquet
C) A compactação GZIP dos arquivos JSON na configuração de destino do Firehose
D) Um intervalo de buffer menor, para que o Firehose grave arquivos mais frequentes

## 14 (marque 1)
Sensores enviam linhas em CSV ao Amazon Data Firehose. A equipe ativou a conversão para Parquet, com esquema correto no Glue Data Catalog, mas todos os registros vão para o prefixo de erros. Qual é a correção?
A) Aumentar o tamanho do buffer para reunir mais linhas em cada arquivo
B) Trocar o formato de saída de Parquet para ORC na configuração do Firehose
C) Rodar um crawler do Glue para recriar o esquema da tabela a partir do CSV
D) Transformar cada linha em JSON com uma função Lambda no próprio Firehose

## 15 (marque 1)
Uma empresa usa Apache Kafka local, com produtores e consumidores próprios e conectores do Kafka Connect. Ela quer levar a ingestão de dados de ML para a AWS com o mínimo de mudança de código e sem administrar os servidores do Kafka. Qual serviço escolher?
A) Amazon Data Firehose
B) Amazon Kinesis Data Streams
C) Kafka em instâncias Amazon EC2
D) Amazon MSK

## 16 (marque 1)
Um modelo de fraude precisa da contagem de transações por cartão nos últimos 10 minutos, atualizada a cada minuto pelo horário em que a compra ocorreu. Alguns eventos chegam com até 2 minutos de atraso. Qual opção calcula isso com menos código próprio de controle de estado?
A) AWS Lambda acionada pelo Kinesis, com contadores mantidos na memória da função
B) Amazon Managed Service for Apache Flink, com janela deslizante por tempo de evento e marca d'água
C) Kinesis Data Streams com retenção de 10 minutos e uma leitura completa por minuto
D) Amazon Data Firehose com buffer de 60 segundos e uma consulta do Athena por minuto

## 17 (marque 2)
Um conjunto tabular de 3 TB será lido por consultas que selecionam poucas colunas e filtram por data. Hoje ele está em CSV sem partições. Quais mudanças mais reduzem o volume lido no Amazon Athena? Escolha duas.
A) Dividir cada CSV em arquivos de 1 MB
B) Mover os arquivos para o S3 Standard-IA
C) Converter os arquivos para Apache Parquet
D) Particionar o prefixo do S3 pela coluna de data
E) Converter os arquivos para JSON Lines

## 18 (marque 1)
Um pipeline grava eventos um a um em arquivos que depois são sempre lidos por inteiro. O esquema ganha campos com frequência, e leitores antigos precisam continuar funcionando. Qual formato combina melhor com esse padrão?
A) Apache Parquet
B) Apache Avro
C) Apache ORC
D) CSV com cabeçalho

## 19 (marque 1)
Um job Spark no AWS Glue processa um único arquivo CSV de 60 GB comprimido com GZIP. Apesar dos 20 workers, só uma tarefa trabalha e o job leva horas. Qual mudança ataca a causa?
A) Ativar os marcadores de job para retomar a leitura
B) Aumentar o job de 20 para 40 workers do mesmo tipo
C) Gravar a origem em vários arquivos ou em um formato divisível
D) Trocar a transformação final por `coalesce(1)`

## 20 (marque 1)
Um job Spark do AWS Glue lê 40 mil arquivos JSON de poucos KB de um prefixo do S3 e falha com falta de memória no driver, que precisa controlar uma tarefa por arquivo. Qual ajuste é o mais simples?
A) Converter o DynamicFrame em DataFrame logo após a leitura
B) Definir `--job-bookmark-option` como `job-bookmark-disable`
C) Definir `groupFiles` como `inPartition` e informar um `groupSize`
D) Substituir os workers por um número maior de executores

## 21 (marque 1)
Todo dia chegam arquivos novos a um prefixo do S3. O job agendado do AWS Glue relê o prefixo inteiro e duplica registros no conjunto de treino. A equipe quer processar só o que chegou desde a última execução, sem criar tabela de controle. O que fazer?
A) Ativar o versionamento do bucket e ler a versão mais recente de cada objeto
B) Ativar os marcadores de job e chamar `job.commit()` no fim do script
C) Aumentar o número máximo de execuções simultâneas permitidas ao job
D) Agendar um crawler antes do job para atualizar a tabela no Data Catalog

## 22 (marque 1)
Um job Spark junta 4 TB de cliques com uma tabela de 30 MB de produtos. A Spark UI mostra um shuffle enorme e poucas tarefas muito mais lentas por causa de produtos populares. Qual mudança resolve com menos esforço?
A) Aumentar `spark.sql.shuffle.partitions` para dez vezes o valor atual
B) Gravar as duas tabelas em CSV antes da junção para simplificar a leitura
C) Usar `repartition` pela chave do produto antes de fazer a junção
D) Usar broadcast join, enviando a tabela pequena a cada executor

## 23 (marque 1)
Ao unir dados de três sistemas em um DynamicFrame do AWS Glue, a coluna `valor` aparece ora como inteiro, ora como texto, e a gravação em Parquet falha. A equipe quer um único tipo numérico. Qual transformação usar?
A) `SplitFields` para separar a coluna em outro quadro
B) `ResolveChoice` com conversão da coluna para `double`
C) `DropNullFields` antes da gravação em Parquet
D) `Relationalize` sobre o DynamicFrame completo

## 24 (marque 1)
Um job do AWS Glue lê por JDBC uma tabela de 500 milhões de linhas no Amazon RDS. Um executor recebe todos os dados e falha por memória, enquanto os outros ficam ociosos. O que configurar na leitura?
A) `compression` e `partitionKeys`, para reduzir os dados
B) `groupFiles` e `groupSize`, para agrupar o que é lido
C) `recurse` e `exclusions`, para limitar os caminhos lidos
D) `hashfield` e `hashpartitions`, para ler em consultas paralelas

## 25 (marque 2)
Um cluster Spark grava milhares de objetos por segundo sob um único prefixo do Amazon S3 e recebe erros `503 Slow Down`. Quais medidas aumentam a taxa sustentada de requisições? Escolha duas.
A) Mudar os objetos para o S3 Intelligent-Tiering
B) Distribuir os objetos por vários prefixos do bucket
C) Solicitar uma cota maior de buckets para a conta
D) Repetir as requisições com recuo exponencial
E) Ativar o S3 Transfer Acceleration no bucket

## 26 (marque 1)
Um assistente interno pesquisará 300 milhões de embeddings poucas vezes por hora. Respostas em menos de um segundo bastam, e a prioridade é o menor custo sem servidores para administrar. Qual armazenamento vetorial escolher?
A) Amazon RDS for PostgreSQL com `pgvector`
B) Amazon S3 Vectors
C) Amazon OpenSearch Service com nós dedicados
D) Amazon ElastiCache com busca vetorial em memória

## 27 (marque 1)
Uma loja mantém o catálogo no Amazon RDS for PostgreSQL e quer busca semântica sobre 200 mil produtos. A consulta precisa combinar similaridade com estoque e preço atualizados na mesma transação, sem adicionar outro banco. O que fazer?
A) Ativar a extensão `pgvector` e criar um índice HNSW na coluna de embeddings
B) Replicar o catálogo para o Amazon OpenSearch Service e consultar os dois
C) Enviar os embeddings ao Amazon S3 Vectors e filtrar o estoque na aplicação
D) Guardar os embeddings em uma coluna JSON e calcular a distância na aplicação

## 28 (marque 1)
Um buscador público terá milhares de consultas por segundo e precisa de baixa latência, busca por palavras e por similaridade na mesma consulta, além de filtros e agregações por faceta. Qual armazenamento atende melhor?
A) Amazon S3 Vectors com metadados filtráveis
B) Amazon DynamoDB com vetores em atributos binários
C) Amazon Redshift com os vetores em colunas `SUPER`
D) Amazon OpenSearch Service com índice k-NN

## 29 (marque 1)
Uma aplicação de busca trocou o modelo de embeddings por outro mais novo, de mesma dimensão. Só as consultas usam o modelo novo; o índice manteve os vetores antigos. Não há erros, mas os resultados ficaram sem sentido. O que corrige o problema?
A) Gerar de novo os embeddings de todos os documentos com o modelo novo
B) Aumentar o valor de `k` para recuperar mais vizinhos por consulta
C) Normalizar os vetores de consulta para que tenham comprimento unitário
D) Trocar a métrica do índice de cosseno para distância euclidiana

## 30 (marque 1)
Uma base de conhecimento do Amazon Bedrock usará embeddings binários do Titan Text Embeddings V2 para reduzir o espaço ocupado pelos vetores. Qual repositório vetorial é compatível com essa escolha?
A) Amazon S3 Vectors
B) Amazon OpenSearch Serverless
C) Amazon Aurora PostgreSQL
D) Amazon Neptune Analytics

## 31 (marque 1)
Uma busca vetorial em Aurora PostgreSQL com índice HNSW pede 10 resultados com um filtro que só 1% dos documentos atende. A consulta costuma devolver 2 ou 3 linhas, embora existam centenas que atendem. Qual ajuste resolve?
A) Trocar a distância de cosseno por produto interno
B) Aumentar a memória da instância do banco de dados
C) Reduzir a dimensão dos embeddings armazenados
D) Ativar a varredura iterativa do HNSW no `pgvector`

## 32 (marque 1)
Uma fábrica tem 200 câmeras e quer enviar o vídeo ao vivo para a AWS, com armazenamento durável indexado por tempo, para extrair quadros e treinar um modelo de detecção de defeitos. Qual serviço de ingestão é feito para isso?
A) Amazon Kinesis Video Streams
B) Amazon Kinesis Data Streams
C) AWS DataSync
D) Amazon Data Firehose

## 33 (marque 1)
Uma equipe quer treinar um classificador de assuntos com 50 mil gravações de atendimento em áudio no Amazon S3. O modelo recebe texto e precisa saber o que foi dito pelo cliente e pelo atendente. Qual preparação é a mais direta?
A) Analisar os áudios com o Amazon Comprehend antes de treinar
B) Converter os áudios em fala sintética com o Amazon Polly
C) Transcrever com o Amazon Transcribe, com separação de falantes
D) Extrair o texto dos áudios com o Amazon Textract em lote

## 34 (marque 1)
Uma seguradora tem milhões de formulários digitalizados, com pares de campo e valor e com tabelas. A equipe precisa transformar isso em colunas para um modelo tabular, sem criar modelos de OCR. O que usar?
A) Amazon Textract com análise de formulários e tabelas
B) Amazon Translate com processamento assíncrono em lote
C) Amazon Rekognition com detecção de texto em imagens
D) Amazon Comprehend com reconhecimento de entidades

## 35 (marque 2)
Uma plataforma recebe milhões de imagens e áudios com rótulos, idioma e origem. O treinamento lê os arquivos em massa, e as equipes filtram exemplos por atributo em milissegundos. Qual combinação organiza bem esses dados? Escolha duas.
A) Guardar os arquivos binários no Amazon S3
B) Guardar atributos e o URI de cada objeto no Amazon DynamoDB
C) Guardar atributos só no nome de cada objeto do S3
D) Guardar os arquivos binários em itens do Amazon DynamoDB
E) Guardar os arquivos binários em colunas do Amazon RDS

## 36 (marque 1)
Uma equipe vai carregar três anos de histórico, 2 bilhões de linhas, no Amazon SageMaker Feature Store. O grupo de features tem armazenamento online e offline, mas o histórico só serve para treino. Qual ingestão é mais econômica e não mexe no online?
A) Conector Spark do Feature Store com destino apenas no repositório offline
B) Uma função Lambda que chama `PutRecord` para cada linha do histórico
C) Cópia manual dos arquivos Parquet para a pasta offline do grupo no S3
D) Conector Spark do Feature Store sem indicar os repositórios de destino

## 37 (marque 1)
Um modelo de recomendação precisa ler as features do usuário em milissegundos na inferência, e o time de ciência de dados precisa do histórico completo para retreinar. Como criar o grupo no SageMaker Feature Store?
A) Só com o repositório offline, em tabela Iceberg
B) Dois grupos separados, cada um com seu próprio código
C) Só com o repositório online, sem expiração
D) Com os repositórios online e offline ativados

## 38 (marque 1)
Um consumidor do Kinesis calcula a média de gastos por cliente a cada minuto. O endpoint de fraude deve enxergar o novo valor logo após o cálculo, pelo SageMaker Feature Store. Como ingerir?
A) Gravar Parquet no S3 e rodar um crawler a cada hora
B) Chamar `PutRecord` em um grupo com repositório online
C) Ingerir pelo conector Spark com destino no offline
D) Exportar o fluxo do Data Wrangler para um notebook

## 39 (marque 1)
Por atraso na rede, um registro com horário de evento das 10h chega ao SageMaker Feature Store depois de outro, do mesmo identificador, com horário das 10h05. O grupo tem os repositórios online e offline. O que acontece?
A) O registro das 10h é recusado com erro nos dois repositórios
B) O online passa a mostrar o registro das 10h e o offline guarda os dois
C) O online mantém o registro das 10h05 e o offline guarda os dois
D) O online e o offline guardam os dois registros, em ordem de chegada

## 40 (marque 1)
Um modelo de cancelamento foi ótimo na validação e fraco em produção. O conjunto de treino juntou cada cliente ao valor mais recente das features, inclusive valores registrados depois do cancelamento. Como montar o conjunto corretamente com o Feature Store?
A) Ler as features de treino pelo repositório online com `BatchGetRecord`
B) Remover do conjunto os clientes que já cancelaram
C) Aumentar o conjunto de validação com clientes sorteados
D) Fazer uma junção correta no tempo com o repositório offline

## 41 (marque 1)
Features de sessão no repositório online do SageMaker Feature Store perdem o valor após 24 horas, mas continuam sendo servidas ao modelo e aumentam o custo. O histórico deve permanecer para treino. O que configurar?
A) Um alarme do CloudWatch para sessões com mais de 24 horas
B) Uma chamada diária que recria o grupo de features inteiro
C) Uma regra de ciclo de vida do S3 de 24 horas no offline
D) Um `TtlDuration` de 24 horas na configuração do online

## 42 (marque 1)
Um cientista de dados consulta no Athena a tabela offline de um grupo do Feature Store e encontra várias linhas por cliente, inclusive excluídos. Ele quer só a versão atual de cada cliente ativo. Qual consulta usar?
A) Filtrar pela data de gravação igual à de hoje e descartar todo o restante da tabela offline
B) Numerar as linhas por cliente em ordem decrescente do horário do evento e manter a primeira, sem as marcadas em `is_deleted`
C) Agrupar por cliente e usar `MAX` em cada uma das features, sem filtrar os registros excluídos
D) Aplicar `SELECT DISTINCT` sobre todas as colunas e ordenar pelo identificador do cliente

## 43 (marque 1)
O time de treino calcula `ticket_medio` em Spark e o time do aplicativo recalcula a mesma feature em outra linguagem. Os valores divergem e o modelo erra em produção. Qual abordagem elimina a causa?
A) Retreinar o modelo toda semana com os dados calculados em Spark
B) Trocar o modelo por outro menos sensível a mudanças em uma feature
C) Calcular a feature uma vez e publicá-la no SageMaker Feature Store para os dois usos
D) Escalar a feature entre 0 e 1 nas duas implementações existentes

## 44 (marque 1)
Um endpoint precisa, a cada requisição, de features de três grupos do SageMaker Feature Store: cliente, cartão e loja. As três leituras em sequência estouram o orçamento de latência. Qual mudança simples ajuda?
A) Copiar os três grupos para o disco do contêiner na inicialização
B) Consultar os três grupos no Athena com uma única junção SQL
C) Usar `BatchGetRecord` para ler os três grupos em uma chamada
D) Aumentar a quantidade de instâncias por trás do endpoint

## 45 (marque 1)
Analistas sem experiência em programação precisam limpar planilhas no S3, padronizar datas, tratar vazios e repetir os mesmos passos todo mês em arquivos novos. Qual ferramenta atende com menos esforço?
A) Amazon Athena, com consultas `CREATE TABLE AS SELECT`
B) Amazon EMR, com um notebook PySpark compartilhado
C) AWS Glue DataBrew, com os passos salvos em uma receita
D) AWS Glue, com um script ETL escrito em Scala

## 46 (marque 1)
Uma equipe tem jobs Spark com bibliotecas nativas e ajustes finos de configuração, que processam 300 TB por noite e podem retomar tarefas perdidas. Ela quer controle do cluster com o menor custo de computação. O que recomendar?
A) AWS Glue DataBrew, com uma receita dividida em etapas
B) Amazon EMR em EC2, com nó primário e principais em Spot
C) Amazon EMR em EC2, com nós de tarefa em instâncias Spot
D) AWS Lambda, com uma função para cada arquivo de entrada

## 47 (marque 1)
No SageMaker Data Wrangler, um modelo rápido atingiu AUC de 0,99 com dados tabulares recém-importados. A equipe suspeita que alguma coluna revele o rótulo. Qual recurso ajuda a localizar essa coluna?
A) A transformação de valores ausentes
B) A exportação para o Feature Store
C) A análise de vazamento do alvo
D) O histograma por coluna do conjunto

## 48 (marque 1)
Um fluxo do SageMaker Data Wrangler foi montado sobre uma amostra de 50 mil linhas. Ele agora deve rodar toda semana sobre o conjunto completo de 400 GB, junto com o treinamento. Qual é o caminho indicado?
A) Refazer as etapas em uma receita do DataBrew e executá-la à mão
B) Abrir o fluxo toda semana e aumentar a amostra até caber tudo
C) Exportar o fluxo para o SageMaker Pipelines e agendar a execução
D) Baixar a amostra transformada e reutilizá-la em cada treinamento

## 49 (marque 1)
Registros JSON de um stream do Kinesis precisam só de uma conversão de unidade e da remoção de dois campos antes de ir para outro stream. Cada registro é independente e o volume é moderado. Qual opção tem menos operação?
A) Uma instância EC2 com um consumidor KCL próprio
B) Uma função AWS Lambda acionada pelo stream
C) Um cluster Amazon EMR com Spark Structured Streaming
D) Um job em lote do AWS Glue executado a cada hora

## 50 (marque 2)
Uma função Lambda transforma registros de um stream do Kinesis para um pipeline de features. Um registro malformado faz o lote inteiro falhar e ser repetido, travando o shard por horas. Quais configurações evitam o bloqueio sem perder o registro ruim? Escolha duas.
A) Definir um destino em caso de falha, como uma fila SQS
B) Limitar as novas tentativas e ativar a divisão do lote em caso de erro
C) Aumentar o tamanho do lote para 10 mil registros
D) Aumentar o tempo limite da função para 15 minutos
E) Reduzir a retenção do stream para 24 horas

## 51 (marque 1)
Um job de Spark Structured Streaming no Amazon EMR agrega eventos por janela de 5 minutos. Depois de alguns dias, o estado cresce até esgotar a memória, embora eventos com mais de 15 minutos de atraso possam ser descartados. O que falta no código?
A) Um intervalo de disparo de 15 minutos para cada microlote
B) Uma marca d'água de 15 minutos na coluna do horário do evento
C) Um ponto de verificação gravado no S3 a cada microlote
D) Um `repartition` pela chave antes da agregação por janela

## 52 (marque 1)
Um modelo k-NN usa renda anual, em dezenas de milhares, e número de filhos, de 0 a 6. As previsões praticamente ignoram o número de filhos. As duas colunas têm distribuição próxima da normal. Qual preparação corrige isso?
A) Padronizar as duas colunas com média 0 e desvio padrão 1
B) Remover a renda para que ela não domine o cálculo
C) Multiplicar o número de filhos por uma constante escolhida à mão
D) Converter a renda em texto e aplicar codificação one-hot

## 53 (marque 1)
Uma coluna de tempo de sessão vai de 1 a 300 segundos, mas há alguns valores legítimos de 50 mil. Após a escala mínimo-máximo, quase tudo ficou entre 0 e 0,006. Qual escala preserva melhor as diferenças da maioria, sem descartar linhas?
A) Escala mínimo-máximo com outro intervalo, de -1 a 1
B) Escala robusta, que usa a mediana e o intervalo interquartil
C) Divisão de todos os valores pelo maior valor observado
D) Normalização de cada linha para comprimento unitário

## 54 (marque 1)
O valor de compras tem forte assimetria à direita: muitos valores pequenos e poucos enormes, todos maiores ou iguais a zero. Um modelo linear sofre com isso. Qual transformação reduz a assimetria e aceita zeros?
A) Aplicar codificação ordinal à coluna
B) Aplicar `log(1 + x)` à coluna
C) Aplicar a escala mínimo-máximo à coluna
D) Aplicar `x` ao quadrado à coluna

## 55 (marque 1)
Em uma regressão logística de risco, o risco é alto para jovens, baixo na meia-idade e volta a subir para idosos. A idade entra como uma coluna numérica única. Qual técnica permite ao modelo linear captar esse formato de forma simples e interpretável?
A) Dividir a idade em faixas e codificá-las como categorias
B) Aplicar logaritmo à idade antes do treinamento
C) Padronizar a idade para média 0 e desvio padrão 1
D) Dividir a idade em dezena e unidade em duas colunas

## 56 (marque 1)
Um modelo prevê a demanda de bicicletas por hora. A hora entra como número de 0 a 23, e o modelo trata 23h e 0h como extremos opostos. Qual engenharia de features representa a proximidade entre elas?
A) Codificar a hora com `log(1 + x)`
B) Codificar a hora com um hash em poucas colunas
C) Codificar a hora com seno e cosseno de um ciclo de 24
D) Codificar a hora com escala entre 0 e 1

## 57 (marque 1)
Um script calcula a média e o desvio de todas as linhas, padroniza o conjunto e só então separa treino e teste. O resultado do teste parece otimista. Qual é a ordem correta?
A) Separar os conjuntos e calcular parâmetros próprios para cada um deles
B) Separar os conjuntos, calcular os parâmetros no treino e aplicá-los ao teste
C) Padronizar todas as linhas e usar validação cruzada em vez de um teste
D) Padronizar todas as linhas e embaralhá-las antes de separar os conjuntos

## 58 (marque 1)
Uma coluna `cor` tem cinco valores sem ordem entre si e foi codificada como 1, 2, 3, 4 e 5. Uma regressão linear passou a tratar o valor 5 como maior que o 1. Qual codificação corrige o problema?
A) Codificação one-hot
B) Padronização dos códigos
C) Agrupamento dos códigos em faixas
D) Codificação ordinal invertida

## 59 (marque 2)
Uma tabela tem a coluna `codigo_produto`, com 80 mil valores distintos e sem ordem. A codificação one-hot gerou uma matriz enorme e esparsa que esgota a memória. Quais técnicas representam a coluna com poucas dimensões? Escolha duas.
A) Embeddings aprendidos para cada código
B) Codificação one-hot com valores de tipo inteiro de 8 bits
C) Hashing para um número fixo de colunas
D) Codificação ordinal seguida de escala entre 0 e 1
E) Preenchimento dos códigos raros com um valor nulo comum

## 60 (marque 1)
Uma equipe vai treinar um modelo XGBoost com colunas numéricas de escalas muito diferentes e alguns valores ausentes. O prazo é curto e ela quer cortar etapas de preparação que não mudam o resultado. Qual etapa pode ser dispensada?
A) A separação de um conjunto de validação antes do treino
B) A padronização das colunas numéricas
C) A conversão das categorias em representação aceita pelo algoritmo
D) A remoção de colunas que revelam o rótulo

## 61 (marque 1)
Um índice com 100 milhões de vetores do Titan Text Embeddings V2, em 1.024 dimensões, ficou caro. Testes mostram que uma pequena perda de precisão é aceitável. Qual ajuste reduz o armazenamento mantendo o mesmo modelo?
A) Gerar os vetores com 128 dimensões
B) Gerar os vetores sem normalização e com 1.024 dimensões
C) Gerar os vetores com 256 dimensões
D) Gerar os vetores com textos de entrada mais curtos

## 62 (marque 1)
Um acervo tem fotos, vídeos curtos e descrições. O usuário digita uma frase e deve encontrar o vídeo ou a foto correspondente, mesmo sem legenda, usando um único índice. Qual abordagem usar?
A) Gerar todos os vetores com o Amazon Nova Multimodal Embeddings
B) Gerar vetores com um modelo só de texto a partir do nome dos arquivos
C) Gerar vetores com um modelo por tipo de mídia e guardá-los em um só índice
D) Gerar rótulos com o Amazon Rekognition e buscar por palavra exata

## 63 (marque 1)
Uma equipe precisa gerar embeddings de aulas em vídeo de 40 minutos com o Amazon Nova Multimodal Embeddings e localizar o trecho exato de cada assunto. A chamada `InvokeModel` recusa os arquivos. O que fazer?
A) Usar `InvokeModel` com o vídeo em base64 dentro da requisição
B) Usar `Converse` para resumir a aula em um só vetor
C) Usar `InvokeModel` com a menor dimensão de vetor disponível
D) Usar `StartAsyncInvoke` com segmentação por duração

## 64 (marque 1)
Em uma busca feita com o Amazon Nova Multimodal Embeddings, o índice reúne texto, imagens e áudio. Como definir o parâmetro `embeddingPurpose`?
A) `GENERIC_RETRIEVAL` para o acervo e `GENERIC_INDEX` para as consultas
B) `GENERIC_INDEX` para o acervo e `GENERIC_RETRIEVAL` para as consultas
C) `CLUSTERING` para o acervo e para as consultas, por agrupar itens parecidos
D) `TEXT_RETRIEVAL` para o acervo e para as consultas, por serem digitadas

## 65 (marque 1)
Contratos de 60 páginas geram erro ao serem enviados inteiros ao Amazon Titan Text Embeddings V2. Além disso, a equipe quer que a busca aponte a cláusula relevante. Qual preparação resolve os dois pontos?
A) Compactar o texto de cada contrato com GZIP antes de enviá-lo ao modelo
B) Dividir cada contrato em trechos por cláusula e gerar um vetor por trecho
C) Truncar cada contrato nos primeiros 8.192 tokens e gerar um único vetor
D) Pedir cota maior de requisições por minuto para o modelo de embeddings

## 66 (marque 1)
Um engenheiro ajusta um modelo de linguagem aberto no SageMaker AI e prepara os textos com um tokenizador próprio, diferente do que acompanha o modelo. O treino roda, mas as saídas não fazem sentido. Qual é a causa mais provável?
A) Os identificadores de token deveriam ter sido normalizados entre 0 e 1
B) Os textos deveriam ter sido convertidos para minúsculas antes do treino
C) Os identificadores de token não correspondem ao vocabulário do modelo
D) Os textos precisavam de remoção de palavras comuns antes da tokenização

## 67 (marque 1)
Um classificador de textos médicos usa vocabulário de palavras inteiras. Muitos termos raros, como nomes de fármacos novos, viram o token de palavra desconhecida e perdem o significado. Qual tokenização reduz esse problema?
A) Tokenização por subpalavras, como BPE
B) Tokenização por frases completas
C) Tokenização por palavras com vocabulário dez vezes maior
D) Tokenização por espaços com corte de termos raros

## 68 (marque 2)
Um classificador de chamados jurídicos tem só 800 exemplos em português. A equipe quer ampliar o conjunto sem mudar o sentido dos textos nem o rótulo. Quais técnicas são adequadas? Escolha duas.
A) Repetir os 800 exemplos dez vezes no conjunto de treino
B) Traduzir cada texto para outro idioma e de volta para o português
C) Trocar termos por sinônimos de um glossário jurídico revisado
D) Trocar termos por palavras sorteadas do dicionário geral
E) Embaralhar a ordem de todas as palavras em cada texto

## 69 (marque 1)
Páginas de um portal interno serão usadas em uma aplicação de RAG. Os trechos recuperados vêm cheios de menus, rodapés e avisos repetidos, e o mesmo conteúdo aparece em várias URLs. O que fazer antes de gerar os embeddings?
A) Converter todo o texto para minúsculas e remover a pontuação
B) Extrair só o conteúdo principal e eliminar páginas duplicadas
C) Elevar a quantidade de trechos recuperados em cada pergunta
D) Aumentar o tamanho dos trechos até caber uma página inteira em cada um

## 70 (marque 1)
Uma base de conhecimento do Amazon Bedrock usa trechos de tamanho fixo sem sobreposição. Várias respostas saem incompletas porque a explicação começa no fim de um trecho e termina no início do seguinte. Qual é a correção mais simples?
A) Definir uma porcentagem de sobreposição entre trechos vizinhos
B) Definir uma dimensão maior para os vetores de cada trecho
C) Definir um filtro de metadados pelo título de cada documento
D) Definir trechos menores, com metade dos tokens atuais em cada um

## 71 (marque 1)
Em um RAG de manuais técnicos no Amazon Bedrock, trechos pequenos acham o ponto exato, mas o modelo responde mal por falta de contexto. Trechos grandes dão contexto, porém pioram a busca. Qual estratégia combina as duas vantagens?
A) Divisão hierárquica, com trechos filhos e pais
B) Sem divisão, com um vetor por manual completo
C) Divisão fixa em dois índices, consultados alternadamente
D) Divisão padrão, com cerca de 300 tokens por trecho

## 72 (marque 1)
Transcrições de reuniões mudam de assunto sem títulos nem parágrafos. Com trechos de tamanho fixo, cada trecho mistura temas. A equipe aceita um custo adicional de ingestão para que cada trecho trate de um só assunto. Qual estratégia do Amazon Bedrock escolher?
A) Divisão hierárquica
B) Nenhuma divisão
C) Divisão semântica
D) Divisão padrão

## 73 (marque 1)
Uma central de ajuda tem 4 mil arquivos no S3, e cada um traz uma única pergunta com sua resposta curta. A equipe quer que cada resultado do Amazon Bedrock Knowledge Bases traga sempre o par completo. Qual configuração usar?
A) Sem divisão, tratando cada arquivo como um trecho
B) Divisão semântica com percentil de corte baixo
C) Divisão hierárquica com pai de 1.500 tokens
D) Divisão fixa de 50 tokens com 10% de sobreposição

## 74 (marque 1)
Laudos têm um formato próprio, e cada trecho precisa ser cortado por uma regra que o Amazon Bedrock Knowledge Bases não oferece. A empresa quer manter a ingestão gerenciada. Como aplicar a regra?
A) Escolher a divisão semântica e descrever a regra no prompt do modelo
B) Escolher a divisão padrão e gravar a regra no arquivo de metadados
C) Escolher a opção sem divisão e indicar uma função Lambda de transformação
D) Escolher a divisão fixa e corrigir os trechos direto no índice vetorial

## 75 (marque 1)
Uma base de conhecimento do Amazon Bedrock lê manuais do S3. O assistente deve responder só com manuais do modelo de equipamento escolhido pelo usuário. O nome do modelo não aparece no texto dos arquivos. O que preparar?
A) Um número maior de trechos por consulta, para incluir o manual correto
B) Um prompt que pede ao modelo de linguagem que ignore outros equipamentos
C) Um arquivo `.metadata.json` ao lado de cada manual, com o modelo como atributo
D) Uma tag do S3 em cada manual, com o modelo como valor da tag

## 76 (marque 1)
Relatórios em PDF trazem os números principais em tabelas e gráficos. Uma base de conhecimento do Amazon Bedrock, com o analisador padrão, não consegue responder sobre eles. A equipe também quer adaptar as instruções de extração. O que mudar?
A) Usar a divisão hierárquica com o analisador padrão atual
B) Usar o Amazon Bedrock Data Automation como analisador da fonte
C) Usar um modelo de embeddings com mais dimensões
D) Usar um modelo de base como analisador da fonte de dados

## 77 (marque 1)
Uma base de conhecimento do Amazon Bedrock usa o S3 Vectors como repositório. Com divisão hierárquica e trechos pai muito grandes, a ingestão falha por exceder o tamanho dos metadados do vetor. Qual mudança trata a causa com menos impacto no custo?
A) Reduzir a dimensão dos vetores de 1.024 para 256
B) Trocar a métrica do índice de euclidiana para cosseno
C) Pedir aumento da cota de índices por bucket vetorial
D) Adotar divisão fixa ou semântica, com trechos moderados

## 78 (marque 1)
Um job visual do AWS Glue prepara dados para treino. Colunas de texto livre podem conter CPF, e-mail e telefone em qualquer linha, e isso deve ser substituído por um marcador antes da gravação. O que adicionar ao job?
A) A transformação Detect PII em cada célula, com ação de redação
B) A transformação Detect PII por amostragem de campos, com remoção
C) Um crawler do Glue com classificador personalizado na origem
D) Uma permissão de coluna do AWS Lake Formation na tabela

## 79 (marque 1)
Duas tabelas devem ser unidas pelo CPF no conjunto de treino, mas a equipe de ciência de dados não pode ver o número. Um setor autorizado precisará reverter o valor no futuro. Qual técnica do AWS Glue DataBrew atende?
A) Criptografia probabilística da coluna
B) Embaralhamento da coluna entre linhas
C) Criptografia determinística da coluna
D) Hash criptográfico da coluna

## 80 (marque 1)
Um conjunto de treino precisa contar compras por cliente, e a empresa exige que ninguém recupere o e-mail original, nem quem conhece uma lista de e-mails prováveis. Qual tratamento da coluna atende?
A) Hash SHA-256 simples, sem chave nem valor adicional
B) Máscara que oculta a parte depois do arroba
C) Hash com chave secreta, descartada após o processamento
D) Codificação em base64 do endereço completo

## 81 (marque 1)
Antes de liberar um data lake de 5 mil buckets do Amazon S3 para projetos de ML, a empresa quer descobrir onde existem dados pessoais e credenciais, de forma contínua e sem escrever código. Qual serviço usar?
A) Amazon Macie
B) Amazon Inspector
C) Amazon Comprehend
D) AWS Config

## 82 (marque 1)
Milhares de comentários em inglês, guardados em arquivos de texto no S3, serão usados para ajustar um modelo. Nomes, endereços e telefones devem ser mascarados em lote, por um serviço gerenciado que entenda linguagem natural. Qual opção é a mais direta?
A) Um job assíncrono de detecção de PII do Amazon Comprehend em modo de redação
B) Uma transcrição do Amazon Transcribe com redação de conteúdo
C) Um job de descoberta do Amazon Macie sobre os arquivos do bucket
D) Uma função Lambda com expressões regulares para cada tipo de dado

## 83 (marque 1)
Um conjunto de saúde teve nomes e documentos removidos. Ainda assim, a combinação de data de nascimento, CEP completo e sexo identifica muitas pessoas. Como reduzir o risco e manter a utilidade para o modelo?
A) Trocar a ordem das colunas e das linhas do arquivo
B) Remover do conjunto todas as linhas de pacientes idosos
C) Aplicar criptografia em repouso com chave do AWS KMS
D) Generalizar os campos, usando faixa etária e região do CEP

## 84 (marque 1)
Uma empresa vai fazer o ajuste fino supervisionado, no Amazon Bedrock, de um modelo que usa a API Converse. O objetivo é um assistente de atendimento. Como o conjunto de treino deve ser entregue?
A) Um CSV no S3 com uma coluna de perguntas e outra de respostas
B) Um arquivo Parquet no S3 com os vetores de cada conversa
C) Um JSONL no S3 em que cada linha tem só a mensagem de `user`
D) Um JSONL no S3 em que cada linha tem mensagens de `user` e de `assistant`

## 85 (marque 1)
Uma petroleira tem um grande volume de relatórios técnicos sem rótulos e quer que um modelo Amazon Nova absorva o vocabulário e o conhecimento da área antes de qualquer ajuste por tarefa. Como preparar os dados?
A) Textos corridos e limpos em JSONL, com um campo `text` por linha
B) Pares de respostas marcadas como preferida e rejeitada por linha
C) Pares de pergunta e resposta escritos por especialistas da área
D) Perguntas enviadas a um modelo professor para gerar respostas

## 86 (marque 1)
Uma empresa quer usar o Amazon Bedrock Model Distillation para que um modelo menor imite um maior em seu caso de uso. Ela tem 3 mil perguntas reais de usuários, mas nenhuma resposta. O que precisa preparar?
A) As perguntas com respostas escritas por pessoas para cada uma delas
B) As perguntas com respostas geradas antes pelo modelo aluno
C) Só as perguntas em JSONL, pois o modelo professor gera as respostas
D) As perguntas convertidas em embeddings pelo modelo professor

## 87 (marque 2)
Uma aplicação já usa um modelo grande no Amazon Bedrock, com registro de invocações ativo no S3. A equipe quer destilar um modelo menor aproveitando as respostas que já existem, só do fluxo de reembolso. Quais condições são necessárias? Escolha duas.
A) Ter marcado as chamadas do fluxo com `requestMetadata`
B) Usar como aluno o mesmo modelo que gerou os registros
C) Usar como professor o mesmo modelo que gerou os registros
D) Ter apagado as respostas e deixado só as perguntas
E) Ter convertido os registros para Parquet antes do job

## 88 (marque 2)
Um job do AWS Glue deve validar a tabela de clientes antes do treino: `cliente_id` não pode ter vazios nem repetições, e a idade média deve ficar entre 25 e 60. Quais regras DQDL expressam esses requisitos? Escolha duas.
A) `ColumnExists "cliente_id"`
B) `ColumnValues "idade" between 25 and 60`
C) `Mean "idade" between 25 and 60`
D) `IsPrimaryKey "cliente_id"`
E) `DistinctValuesCount "cliente_id" > 0`

## 89 (marque 1)
Uma carga diária varia ao longo do ano, e um limite fixo de linhas gera alarmes falsos. A equipe quer que o AWS Glue Data Quality, no job ETL, acuse o dia em que o volume cair muito em relação às cargas recentes. O que usar?
A) Uma regra de esquema, como `ColumnCount = 42`, avaliada em todas as cargas diárias
B) Uma regra de completude, como `Completeness "id" > 0.95`, avaliada por dia
C) Uma regra dinâmica, como `RowCount > avg(last(7)) * 0.7`
D) Uma regra fixa, como `RowCount > 1000000`, revista a cada trimestre pela equipe

## 90 (marque 1)
Num job do AWS Glue, 0,5% das linhas viola regras de qualidade. O treino deve seguir com as linhas boas, e as ruins precisam ir para um prefixo separado com o motivo da falha. O que configurar?
A) Remoção de todas as linhas que tenham algum campo nulo antes da avaliação
B) Publicação da nota de qualidade no CloudWatch, com alarme por e-mail
C) Resultados por linha na avaliação de qualidade, com um filtro depois
D) Interrupção do job na primeira regra que falhar, com novo início manual

## 91 (marque 1)
Uma analista sem perfil de programação quer checar, a cada nova planilha no S3, se a coluna de preço tem no máximo 5% de vazios e se está entre 0 e 10 mil. Ela já usa o AWS Glue DataBrew. O que ela deve criar?
A) Um classificador personalizado no crawler que cataloga as planilhas do bucket
B) Um conjunto de regras de qualidade ligado a um job de perfil
C) Uma amostra maior no projeto, para inspecionar os preços visualmente a cada carga
D) Uma receita com um passo que apaga as linhas com preço vazio ou fora da faixa

## 92 (marque 2)
Cinco pessoas rotulam tickets em 12 categorias, e a concordância entre elas é baixa. O modelo treinado erra justamente nas categorias em que elas divergem. Quais ações melhoram os rótulos? Escolha duas.
A) Aumentar o número de épocas até o modelo acertar os rótulos
B) Enviar cada ticket a várias pessoas e consolidar as respostas
C) Remover do conjunto de teste os tickets em que houve divergência
D) Reescrever as instruções, com exemplos de casos difíceis
E) Dividir as categorias ao acaso entre as pessoas, sem sobreposição

## 93 (marque 1)
Há 500 mil imagens sem rótulo e verba para rotular 10 mil. Um modelo inicial, treinado com mil imagens, já existe. Como escolher as próximas imagens para obter o maior ganho por rótulo?
A) Priorizar as imagens em que o modelo tem mais incerteza
B) Priorizar as imagens com maior resolução, por terem mais detalhes para rotular
C) Priorizar as imagens em que o modelo tem mais de 99% de confiança na previsão
D) Priorizar as imagens mais recentes, na ordem em que chegaram ao bucket do S3

## 94 (marque 1)
Um robô agrícola precisa saber exatamente quais pixels de cada foto são folha doente, para calcular a área afetada. Que tipo de rótulo a equipe deve pedir aos anotadores?
A) Pontos-chave no centro de cada folha doente da foto
B) Máscaras de segmentação semântica
C) Caixas delimitadoras em torno de cada folha doente
D) Um rótulo por imagem, com a doença predominante

## 95 (marque 1)
Uma empresa quer rotular 200 mil avaliações por sentimento. Um teste mostrou que um modelo do Amazon Bedrock acerta 94% dos casos e erra mais em ironias. O orçamento humano cobre 10% do volume. Qual processo equilibra custo e qualidade?
A) Pessoas rotulam 10%, e os outros 90% recebem a classe mais comum da amostra
B) O modelo rotula tudo, e os rótulos vão direto para o treino, sem revisão humana alguma
C) Pessoas rotulam 10% sorteados, e os outros 90% das avaliações são descartados
D) O modelo rotula tudo, e pessoas revisam os casos duvidosos e uma amostra

## 96 (marque 1)
Um conjunto de crédito tem 9.000 registros do grupo A e 1.000 do grupo B. Antes de treinar, a equipe calcula o desequilíbrio de classe (CI) entre os grupos. Qual é o valor e o que ele indica?
A) 0,8: o grupo B está sub-representado no conjunto
B) 0,1: os dois grupos estão quase equilibrados no conjunto
C) 9,0: o grupo A tem nove vezes mais registros no conjunto
D) 0,8: o grupo B recebe menos resultados positivos no conjunto

## 97 (marque 1)
Em um conjunto histórico de contratações, 60% dos candidatos do grupo A e 35% dos candidatos do grupo B têm rótulo positivo. Os grupos têm o mesmo tamanho. Qual métrica pré-treinamento mostra diretamente essa diferença?
A) Desequilíbrio de classe (CI) entre os dois grupos
B) Impacto díspar (DI) nas previsões de cada grupo
C) Diferença nas proporções de rótulos (DPL)
D) Diferença de acurácia (AD) entre os dois grupos

## 98 (marque 1)
Uma empresa que acabou de criar sua conta AWS precisa medir viés nos dados de treino a cada execução do pipeline. O SageMaker Clarify não aceita mais clientes novos. Qual alternativa segue a orientação atual da AWS?
A) Ativar o SageMaker Model Monitor para medir o viés antes de treinar cada modelo
B) Calcular as métricas com pandas em um job de processamento e registrá-las no MLflow
C) Ativar o Amazon Bedrock Evaluations para medir o viés das tabelas usadas no treino
D) Contratar uma cota maior do SageMaker AI para liberar o Clarify na conta nova

## 99 (marque 1)
Um conjunto de fraude tem 0,8% de casos positivos. Ao separar ao acaso um conjunto de teste pequeno, às vezes ele fica quase sem fraudes, e as métricas variam muito. Qual divisão resolve?
A) Divisão estratificada pelo rótulo
B) Divisão aleatória com outra semente até sair uma boa
C) Divisão com todas as fraudes no treino e nenhuma no teste
D) Divisão com metade de fraudes e metade de casos normais no teste

## 100 (marque 1)
Um modelo de radiografias tem 12 imagens por paciente. A divisão foi aleatória por imagem, a validação deu 97%, mas em pacientes de outro hospital o acerto caiu para 70%. Qual falha de preparação deve ser corrigida primeiro?
A) Dividir por resolução, deixando as melhores imagens para a validação
B) Dividir por imagem de novo, com uma fração bem maior para a validação
C) Dividir por diagnóstico, com cada doença em um único conjunto
D) Dividir por paciente, sem repetir a mesma pessoa em dois conjuntos

## 101 (marque 1)
Uma varejista prevê as vendas da próxima semana com três anos de histórico. A divisão entre treino e validação foi feita sorteando dias. O que deve mudar?
A) Treinar com o período recente e validar com o mais antigo
B) Treinar com o período antigo e validar com o mais recente
C) Treinar com dias sorteados e validar com mais repetições do sorteio
D) Treinar com dias pares e validar com dias ímpares do histórico

## 102 (marque 1)
Um arquivo de treino está ordenado por classe: primeiro todos os exemplos "normal", depois todos os "defeito". Uma rede neural lê os lotes em sequência, e a perda oscila sem convergir. O que fazer com os dados?
A) Ordenar os exemplos também pelo tamanho dentro de cada classe
B) Separar o arquivo em dois, com uma classe para cada instância
C) Embaralhar os exemplos antes de cada época
D) Dobrar o tamanho do arquivo repetindo os exemplos na mesma ordem

## 103 (marque 2)
Um assistente multimodal foi treinado com 90% de vozes de uma só região e com fotos feitas quase todas em ambientes claros. Usuários de outras regiões e em locais escuros reclamam mais. Quais ações tratam o viés na origem? Escolha duas.
A) Repetir os exemplos do grupo majoritário até estabilizar a perda
B) Medir só a acurácia média sobre todo o conjunto de teste
C) Medir a proporção de cada grupo em cada modalidade
D) Retirar do treino os áudios e deixar somente as fotos
E) Coletar ou gerar exemplos dos grupos com pouca presença

## 104 (marque 1)
Uma equipe quer um número que indique o quanto a distribuição das categorias de imagens de uma loja difere da de outra. A medida deve ser simétrica e funcionar mesmo quando uma categoria não existe em uma das lojas. Qual escolher?
A) Diferença entre as contagens totais
B) Coeficiente de correlação de Pearson
C) Divergência de Jensen-Shannon
D) Divergência de Kullback-Leibler

## 105 (marque 1)
Um conjunto tabular numérico tem 2% de casos positivos. A equipe aplicou SMOTE em todos os dados e depois separou o teste. O modelo parece ótimo no teste e fraco em produção. Qual é a correção?
A) Aplicar SMOTE em todos os dados e dobrar o tamanho do teste
B) Separar o teste primeiro e aplicar SMOTE só no treino
C) Trocar SMOTE por cópias exatas dos positivos antes da separação
D) Aplicar SMOTE só no teste e manter o treino com 2% de positivos

## 106 (marque 2)
Um classificador de dígitos de hidrômetros tem poucas fotos do dígito 7. A equipe quer aumentar essa classe com transformações que preservem o rótulo e sejam plausíveis em campo. Quais usar? Escolha duas.
A) Recortes aleatórios com um quarto da foto
B) Variações moderadas de brilho e contraste
C) Rotações de 180 graus em metade das fotos
D) Pequenas rotações, de até 10 graus
E) Espelhamento horizontal de todas as fotos

## 107 (marque 2)
Um classificador de mensagens tem 95% de textos "comuns" e 5% de "urgentes", e quase nunca aponta urgência. Não é possível coletar mais dados agora. Quais medidas ajudam o modelo a aprender a classe rara? Escolha duas.
A) Gerar e revisar paráfrases dos textos "urgentes" no treino
B) Dar peso maior à classe "urgente" na função de perda
C) Remover todas as palavras comuns às duas classes
D) Escolher o modelo pela acurácia geral na validação
E) Interpolar os identificadores de token de textos "urgentes"

## 108 (marque 2)
Antes de um ajuste fino, 8 mil pares de prompt e resposta precisam passar por uma validação automática. Quais verificações detectam problemas que prejudicam o treinamento? Escolha duas.
A) Se todas as respostas têm exatamente o mesmo número de caracteres
B) Se cada resposta repete o texto do prompt antes de começar a responder
C) Se há prompts iguais ou quase iguais com respostas contraditórias
D) Se os prompts estão em ordem alfabética dentro do arquivo de treino
E) Se cada linha é um JSON válido, com resposta não vazia e dentro do limite de tokens

## 109 (marque 1)
Um modelo ajustado acerta 96% do conjunto de avaliação, mas decepciona com usuários. A equipe descobre que muitas perguntas da avaliação também estão no treino, com pequenas mudanças de redação. Qual ação corrige a avaliação?
A) Aumentar a temperatura do modelo durante a avaliação, para variar as respostas
B) Comparar os dois conjuntos por similaridade e retirar os quase iguais do treino
C) Treinar por mais épocas com o mesmo arquivo e repetir a avaliação no final
D) Comparar os dois conjuntos por texto exato e retirar os que forem idênticos

## 110 (marque 1)
Conversas de um fórum serão usadas em um ajuste fino. A equipe precisa filtrar textos com ódio, violência e insultos antes do treino, com um serviço gerenciado e sem chamar um modelo de base para cada texto. O que usar?
A) A API `ApplyGuardrail` com filtros de conteúdo configurados
B) O Amazon Comprehend com análise de sentimento em lote
C) O Amazon Macie com identificadores para palavras ofensivas
D) O AWS Glue Data Quality com regras de tamanho e completude

## 111 (marque 1)
Um sensor de temperatura registra -999 quando perde a conexão. A média da coluna ficou negativa e o modelo piorou. Os demais valores vão de 15 a 40. Qual tratamento é o mais adequado?
A) Manter -999, já que valores extremos carregam informação
B) Aplicar escala mínimo-máximo à coluna com os -999 incluídos
C) Converter -999 em valor ausente e só então imputar
D) Substituir -999 pela média da coluna com os -999 incluídos

## 112 (marque 1)
O valor de pedidos tem distribuição muito assimétrica. A equipe marcou como atípicos os valores a mais de 3 desvios padrão da média, mas pedidos de R$ 900 mil não foram marcados, pois inflaram o próprio desvio. Qual método é mais resistente?
A) Regra da média móvel dos últimos pedidos
B) Regra do intervalo interquartil (IQR)
C) Regra dos 2 desvios padrão em torno da média
D) Regra do valor máximo observado no treino

## 113 (marque 2)
Em um conjunto de crédito, a renda está ausente em 18% dos casos, principalmente entre autônomos, e a coluna é assimétrica. A equipe usará um modelo que não aceita vazios. Quais medidas preservam mais informação? Escolha duas.
A) Criar uma coluna que indica se a renda estava ausente
B) Preencher os vazios com a média de todos os conjuntos juntos
C) Preencher os vazios com a mediana calculada no treino
D) Excluir todas as linhas que estão com a renda ausente
E) Preencher os vazios com zero, sem nenhuma marcação extra

## 114 (marque 1)
Dois cadastros de clientes serão unidos, sem identificador comum. Há nomes com grafias diferentes, endereços abreviados e campos faltando. A equipe quer achar as duplicatas com ML, ensinando com exemplos e sem criar um modelo. O que usar?
A) A transformação DropDuplicates do AWS Glue
B) Um crawler do AWS Glue apontado para os dois cadastros
C) A transformação FindMatches do AWS Glue
D) Uma junção no Athena por nome e endereço em minúsculas

## 115 (marque 1)
Um corpus de 200 milhões de páginas para pré-treinamento contínuo tem muitas cópias com pequenas diferenças de data e rodapé. Um hash do texto completo quase não encontra duplicatas. Qual técnica escala e encontra as quase cópias?
A) Comparação de cada página com todas as outras por distância de edição
B) Hash SHA-256 do texto completo convertido para minúsculas
C) MinHash com LSH sobre sequências de palavras
D) Contagem de palavras, tratando como cópias as de mesmo total