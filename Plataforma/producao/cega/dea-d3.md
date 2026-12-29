## 1 (marque 1)
Uma empresa mantém 70 DAGs do Apache Airflow em servidores próprios, com operadores personalizados em Python. Ela quer parar de administrar servidores, bancos de metadados e atualizações, sem reescrever os fluxos. Qual serviço atende?
A) Fluxos de trabalho do AWS Glue
B) AWS Step Functions
C) Amazon MWAA
D) Airflow em contêineres no Amazon EKS

## 2 (marque 1)
Uma máquina de estado Standard do AWS Step Functions inicia um job do AWS Glue e, logo em seguida, executa uma consulta sobre a saída dele. A consulta às vezes falha porque os arquivos ainda não existem. Como corrigir com menos código?
A) Inserir um estado Wait de duração fixa maior que o tempo médio do job
B) Usar o recurso `arn:aws:states:::glue:startJobRun.sync` na tarefa do job
C) Trocar a máquina de estado para o tipo Express, que executa as etapas em ordem
D) Criar um laço com uma função Lambda que chame `GetJobRun` até o fim do job

## 3 (marque 1)
Todo mês chegam 3 milhões de arquivos JSON pequenos a um prefixo do Amazon S3. Cada um precisa passar por uma função Lambda de validação, com milhares de execuções simultâneas e tolerância a até 1% de falhas. Qual recurso do AWS Step Functions é o indicado?
A) Um estado Map no modo Inline que receba a lista completa de chaves na entrada
B) Um estado Parallel com uma ramificação da função Lambda para cada arquivo
C) Um estado Map no modo Distributed com `ToleratedFailurePercentage`
D) Um estado Choice que leia uma chave por vez e volte ao início até acabar

## 4 (marque 1)
Uma engenheira envia um novo DAG para a pasta `dags` do bucket de um ambiente do Amazon MWAA. Depois de vários minutos, ele não aparece na interface do Airflow, mas os demais DAGs funcionam. Onde ela deve procurar a causa primeiro?
A) No histórico do CloudTrail, procurando a chamada `PutObject` do arquivo
B) Nas métricas de CPU dos workers, para saber se eles estão sobrecarregados
C) No grupo de logs `Task` do ambiente, filtrando pelo nome do novo DAG
D) No grupo de logs `DAGProcessing` do ambiente no CloudWatch Logs

## 5 (marque 1)
Após atualizar o `requirements.txt` de um ambiente do Amazon MWAA, os DAGs que usam o novo pacote falham com `ModuleNotFoundError`. O log mostra conflito de versões entre o pacote e os provedores do Airflow. Qual é a prática recomendada?
A) Aumentar a classe do ambiente para que a instalação disponha de mais memória
B) Fixar versões compatíveis com o arquivo de restrições da versão do Airflow em uso
C) Remover do arquivo todas as versões, para que o `pip` escolha sempre a mais recente
D) Copiar a pasta do pacote para dentro de `dags`, ao lado dos arquivos dos DAGs

## 6 (marque 2)
Às 2h, 300 tarefas de um ambiente do Amazon MWAA são agendadas ao mesmo tempo. Muitas ficam no estado Queued por vários minutos, até que novos workers apareçam. As tarefas são leves. Quais ações reduzem a espera? Escolha duas.
A) Reduzir o valor de `celery.worker_autoscale`
B) Desativar os logs de tarefas do ambiente
C) Aumentar o número de repetições das tarefas
D) Escalonar o horário de início dos DAGs ao longo da janela
E) Aumentar o número mínimo de workers do ambiente

## 7 (marque 1)
Um DAG no Amazon MWAA inicia jobs do AWS Glue com o `GlueJobOperator`. A tarefa falha com `AccessDeniedException` em `glue:StartJobRun`. A usuária que ativou o DAG é administradora da conta. O que deve ser corrigido?
A) O modo de acesso do servidor web do Airflow
B) A função de serviço do próprio job do Glue
C) As permissões da usuária no IAM
D) As permissões da função de execução do ambiente

## 8 (marque 1)
Em um ambiente do Amazon MWAA, 40 sensores aguardam arquivos por até 5 horas. Eles ocupam as vagas dos workers, e as demais tarefas não avançam, embora a CPU esteja quase ociosa. Qual mudança resolve sem aumentar o ambiente?
A) Reduzir o intervalo entre as verificações dos sensores para detectar o arquivo antes
B) Aumentar o tempo limite dos sensores para que não falhem antes da chegada do arquivo
C) Usar operadores adiáveis, que passam a espera para o triggerer e liberam a vaga
D) Dividir os sensores em DAGs separados, com a mesma quantidade de verificações

## 9 (marque 1)
Um script em Python com boto3 chama `list_objects_v2` para contar os arquivos de um prefixo do Amazon S3 antes de liberar o processamento. A contagem nunca passa de 1.000, embora existam 45 mil arquivos. Qual é a correção?
A) Ativar o modo de repetição `adaptive` na configuração do cliente
B) Pedir um aumento de cota do Amazon S3 para listagens do bucket
C) Definir `MaxKeys` como 45000 na chamada para trazer tudo de uma vez
D) Percorrer todas as páginas com o paginador do cliente boto3

## 10 (marque 2)
Uma automação em Python registra partições no AWS Glue Data Catalog com muitas threads em paralelo. Nos picos, algumas chamadas falham com `ThrottlingException` e as partições ficam faltando. Quais mudanças tornam o código mais robusto? Escolha duas.
A) Repetir imediatamente cada chamada que falhar, sem intervalo
B) Capturar a exceção e seguir para a próxima partição
C) Configurar repetições com recuo exponencial no cliente do SDK
D) Dobrar o número de threads para terminar antes do pico
E) Agrupar as partições em chamadas `BatchCreatePartition`

## 11 (marque 1)
Uma função Lambda chama `start_query_execution` do Amazon Athena e, na linha seguinte, `get_query_results`. O erro diz que a consulta ainda não terminou. A consulta leva de 5 a 20 segundos. Qual é a correção adequada?
A) Trocar a chamada por `start_query_execution` com um `ClientRequestToken` fixo
B) Chamar `get_query_results` com `MaxResults` igual a 1 para reduzir a resposta
C) Consultar `get_query_execution` até o estado `SUCCEEDED` e só então ler o resultado
D) Aumentar a memória da função para que a consulta do Athena seja mais rápida

## 12 (marque 1)
Uma função Lambda envia um `UNLOAD` de 40 minutos ao Amazon Redshift pela Data API e fica consultando o estado até ser interrompida pelo limite de tempo. O passo seguinte precisa começar assim que o comando terminar. Qual é a solução com menos espera ociosa?
A) Agendar o passo seguinte para 45 minutos depois do envio do comando
B) Trocar a Data API por uma conexão JDBC aberta durante o comando na função
C) Aumentar para 15 minutos o tempo limite da função e manter as consultas de estado
D) Enviar com `WithEvent` ativado e criar uma regra no EventBridge para o término

## 13 (marque 1)
Uma máquina de estado do AWS Step Functions chama a Amazon Redshift Data API para executar um `INSERT`. Após uma falha transitória de rede, a repetição da tarefa inseriu os dados duas vezes. Como evitar a duplicação mantendo as repetições?
A) Aumentar `TimeoutSeconds` da tarefa que envia a instrução para o Redshift
B) Enviar um `ClientToken` que se mantenha igual entre as tentativas
C) Gerar um `ClientToken` novo a cada tentativa com `States.UUID`
D) Remover o bloco `Retry` e reiniciar o fluxo inteiro quando houver falha

## 14 (marque 1)
Um processo em Python usa a Amazon Redshift Data API para apagar as linhas do dia e inserir as novas. Se o `INSERT` falhar, o `DELETE` tem de ser desfeito. Qual chamada atende com menos código?
A) `ExecuteStatement` com `WithEvent` ativado
B) Duas chamadas `ExecuteStatement` em sequência
C) `BatchExecuteStatement` com os dois comandos
D) `BatchExecuteStatement` no modo `AUTO_COMMIT`

## 15 (marque 1)
Uma API REST no Amazon API Gateway chama uma função Lambda que consulta indicadores diários no Amazon Athena. Os dados mudam uma vez por dia, mas milhares de clientes repetem a mesma chamada, o que eleva custo e latência. Qual ajuste é o mais simples?
A) Aumentar a simultaneidade reservada da função
B) Trocar o Athena por uma leitura direta do S3 na função
C) Ativar o cache do estágio no API Gateway
D) Criar um plano de uso que limite cada cliente

## 16 (marque 2)
Um fluxo noturno baixa 5.000 páginas da API de um fornecedor, que aceita no máximo 5 requisições simultâneas e às vezes responde HTTP 429. O fluxo usa AWS Step Functions, com uma função Lambda por página. Quais configurações respeitam o fornecedor? Escolha duas.
A) Definir `MaxConcurrency` igual a 5 no estado Map
B) Usar o estado Parallel com 5.000 ramificações
C) Configurar `Catch` para ignorar o erro 429 e seguir
D) Configurar `Retry` com `BackoffRate` para o erro 429
E) Aumentar a memória da função para cada página

## 17 (marque 1)
Um cluster do Amazon EMR recebe toda noite 20 etapas Spark independentes. Elas rodam uma por vez, embora a CPU e a memória fiquem abaixo de 30%. A equipe quer terminar antes sem criar clusters nem aumentar o atual. O que configurar?
A) A ação em caso de falha das etapas, definida como `CONTINUE`
B) Um grupo de nós de tarefa adicional, com instâncias Spot
C) O nível de simultaneidade de etapas do cluster, acima de 1
D) O encerramento automático do cluster após a última etapa

## 18 (marque 1)
Analistas enviam jobs Spark curtos ao Amazon EMR Serverless durante o horário comercial. A maior queixa é a espera de cerca de dois minutos antes de cada job começar. Qual configuração reduz essa espera?
A) Capacidade pré-inicializada de driver e executores na aplicação
B) Capacidade máxima maior para a aplicação
C) Tempo de ociosidade menor antes da parada automática
D) Armazenamento temporário maior em cada executor

## 19 (marque 1)
Uma equipe precisa executar toda madrugada um procedimento armazenado que consolida tabelas no Amazon Redshift. Não quer servidores, código adicional nem outra ferramenta de orquestração. Qual opção exige menos esforço?
A) Uma visão materializada com atualização automática sobre as tabelas
B) Uma consulta agendada no editor de consultas v2 com o comando `CALL`
C) Uma instância EC2 pequena com `cron` e o cliente `psql` instalado
D) Um job Python shell do AWS Glue que conecte ao cluster por JDBC

## 20 (marque 1)
Um analista montou em um projeto do AWS Glue DataBrew uma receita que corrige datas e valores. No projeto, a prévia mostra apenas 500 linhas corrigidas. O arquivo tem 9 milhões. Como aplicar a correção a todos os dados, todas as noites?
A) Criar um job de perfil agendado sobre o mesmo conjunto de dados
B) Publicar a receita e criar um job de receita com agendamento
C) Baixar a receita em JSON e aplicá-la com um classificador do crawler do Glue
D) Aumentar a amostra do projeto para 9 milhões de linhas e mantê-lo aberto

## 21 (marque 1)
Uma equipe de dados quer explorar e preparar dados do Amazon S3 e do Amazon Redshift no mesmo lugar, com notebooks, editor SQL e fluxos de ETL visuais, e colaborar em projetos compartilhados. Qual ambiente da AWS reúne isso?
A) Amazon SageMaker Unified Studio
B) AWS Glue Data Catalog
C) Editor de consultas v2 do Amazon Redshift
D) Amazon Athena com vários grupos de trabalho

## 22 (marque 1)
Uma consulta `CREATE TABLE AS SELECT` no Amazon Athena, que particiona por dia dados de 12 meses, falha com `HIVE_TOO_MANY_OPEN_PARTITIONS`. A tabela precisa continuar particionada por dia. Como concluir a carga usando só o Athena?
A) Aumentar o limite de dados lidos por consulta no grupo de trabalho
B) Trocar o formato de saída de Parquet para CSV sem compactação
C) Criar a tabela com até 100 dias e completar com vários `INSERT INTO`
D) Repetir a mesma instrução com a reutilização de resultados ativada

## 23 (marque 1)
Um painel consulta o Amazon Athena com o mesmo SQL dezenas de vezes por hora. A tabela é atualizada uma vez por noite. A equipe quer reduzir custo e tempo sem mudar a arquitetura. O que fazer?
A) Criar uma visão no Athena com o mesmo SQL e consultar a visão no painel
B) Ativar a reutilização de resultados com idade máxima compatível com a carga
C) Comprar capacidade provisionada para o grupo de trabalho que atende o painel
D) Acrescentar `LIMIT` ao final da consulta para reduzir a quantidade lida

## 24 (marque 2)
Uma função Lambda é acionada por `s3:ObjectCreated:*` em um bucket, converte o arquivo e grava o resultado no mesmo bucket. A fatura disparou, e há milhões de execuções em andamento. Quais ações interrompem o laço agora e eliminam a causa? Escolha duas.
A) Gravar a saída em um prefixo fora do filtro do gatilho
B) Definir como 0 a simultaneidade reservada da função
C) Diminuir o tempo limite da função para um segundo
D) Aumentar a memória da função para concluir mais rápido
E) Trocar o evento por `s3:ObjectCreated:Put` no gatilho

## 25 (marque 1)
Uma função Lambda lê lotes de 50 mensagens do Amazon SQS e grava registros no Amazon DynamoDB. Quando uma mensagem é inválida, o lote inteiro volta para a fila, e as válidas são processadas de novo. Qual ajuste faz só a inválida ser reprocessada?
A) Ativar `ReportBatchItemFailures` e devolver os identificadores das mensagens com falha
B) Configurar a fila de mensagens mortas com `maxReceiveCount` igual a 1
C) Aumentar o tempo de visibilidade da fila para seis vezes o tempo limite da função
D) Capturar o erro e encerrar a função com sucesso, registrando a mensagem no log

## 26 (marque 1)
Uma função Lambda agrega arquivos diários. O volume cresceu, e ela agora é interrompida sempre aos 15 minutos, mesmo com a memória no máximo. O processamento de um arquivo não pode ser dividido com facilidade. Qual é a mudança mais adequada?
A) Migrar a agregação para um job do AWS Glue
B) Acionar a função de forma assíncrona pelo Amazon SNS
C) Pedir um aumento da cota de tempo limite da função
D) Ativar a simultaneidade provisionada da função

## 27 (marque 1)
Um relatório precisa começar às 7h no horário de Nova York durante todo o ano, inclusive quando muda o horário de verão. Hoje, uma regra `cron` do Amazon EventBridge em UTC atrasa ou adianta uma hora em parte do ano. Qual é a solução com menos manutenção?
A) Uma regra em UTC que acione uma função Lambda para calcular a espera
B) Uma agenda do EventBridge Scheduler com o fuso `America/New_York`
C) Uma regra `rate(24 hours)` criada exatamente às 7h de Nova York
D) Duas regras `cron` em UTC, ativadas e desativadas a cada mudança de horário

## 28 (marque 2)
Uma regra do Amazon EventBridge aciona um destino que ficou sem permissão por dois dias. Os eventos do período não foram entregues e se perderam. Quais medidas, com pouco esforço, permitem recuperar os eventos se isso ocorrer de novo? Escolha duas.
A) Aumentar o número máximo de tentativas de entrega do destino da regra
B) Criar um arquivo (archive) no barramento que recebe os eventos
C) Criar uma segunda regra com o mesmo padrão e o mesmo destino
D) Criar um alarme do CloudWatch para a métrica `FailedInvocations`
E) Associar uma fila de mensagens mortas do Amazon SQS ao destino da regra

## 29 (marque 1)
Um painel do Amazon QuickSight consulta o Amazon Athena diretamente. Com 400 leitores pela manhã, os gráficos demoram e o custo por dados lidos sobe. Os dados mudam uma vez por noite. Qual ajuste melhora desempenho e custo com menos esforço?
A) Converter as tabelas do Athena para CSV sem compactação
B) Manter a consulta direta e criar um painel por equipe
C) Importar o conjunto de dados para o SPICE
D) Trocar o Athena por um cluster do Amazon Redshift

## 30 (marque 1)
Um conjunto de dados do Amazon QuickSight no SPICE tem 300 milhões de linhas vindas do Amazon Redshift. A atualização completa leva horas, mas só os últimos três dias sofrem mudanças. O negócio quer dados atualizados de hora em hora. O que configurar?
A) Uma troca para consulta direta, com o filtro de data aplicado em cada painel
B) Uma atualização completa a cada hora, com mais capacidade do SPICE contratada
C) Uma atualização incremental baseada na coluna de data, com janela de três dias
D) Um filtro de três dias no conjunto de dados, com atualização completa a cada hora

## 31 (marque 1)
Um pipeline termina entre 3h e 6h, conforme o volume. O painel do Amazon QuickSight usa o SPICE com atualização agendada às 4h e às vezes mostra dados incompletos. Como garantir que a atualização ocorra só depois do fim do pipeline?
A) Agendar cinco atualizações do conjunto de dados entre 3h e 7h
B) Chamar a API `CreateIngestion` como última etapa do pipeline
C) Publicar o painel de novo a cada execução com `UpdateDashboard`
D) Mudar a atualização agendada do conjunto de dados para as 6h30

## 32 (marque 1)
Uma analista consulta uma tabela no Amazon Athena sem problemas. Ao criar um conjunto de dados do Amazon QuickSight sobre a mesma tabela, recebe erro de acesso negado ao Amazon S3. O Lake Formation não é usado. Qual é a causa mais provável?
A) O SPICE não aceita fontes de dados baseadas no Athena
B) O QuickSight não foi autorizado a ler o bucket dos dados
C) O bucket dos dados precisa ter leitura pública para o QuickSight
D) O grupo de trabalho do Athena não permite clientes externos

## 33 (marque 1)
Todo mês, gerentes de 200 filiais precisam receber por e-mail um PDF com páginas em formato A4, cabeçalho fixo e tabelas que se estendem por várias páginas sem cortar linhas. A empresa já usa o Amazon QuickSight. Qual recurso atende?
A) Relatórios paginados do QuickSight com envio agendado
B) Painel interativo do QuickSight exportado em PDF por cada gerente
C) Exportação CSV do conjunto de dados, anexada por uma função Lambda
D) Alertas de limiar do QuickSight configurados sobre a tabela de cada filial

## 34 (marque 1)
Um analista quer comparar no Amazon QuickSight a distribuição do tempo de entrega entre 12 transportadoras, vendo mediana, quartis e valores atípicos de cada uma. Qual visual é o mais indicado?
A) Diagrama de caixa (box plot)
B) Gráfico de barras com a média
C) Gráfico de pizza por transportadora
D) Mapa de árvore (tree map)

## 35 (marque 1)
Antes de planejar a limpeza de um arquivo novo no Amazon S3, uma equipe sem programadores quer ver, em gráficos, valores ausentes, distribuição, atípicos e correlação entre colunas. Qual é o caminho mais direto?
A) Escrever consultas de agregação no Amazon Athena para cada coluna
B) Executar um crawler do AWS Glue sobre o prefixo do arquivo
C) Executar um job de perfil no AWS Glue DataBrew
D) Criar um job de receita no DataBrew com todas as transformações

## 36 (marque 1)
Uma cientista de dados precisa verificar a qualidade de um conjunto, tratar ausências e gerar atributos para um modelo, com interface visual e possibilidade de incluir trechos em Python. O resultado seguirá para o Amazon SageMaker. O que ela deve usar?
A) Amazon QuickSight com campos calculados no conjunto
B) Crawler do AWS Glue com um classificador personalizado
C) Data Wrangler, dentro do Amazon SageMaker Canvas
D) Editor de consultas do Amazon Athena com consultas salvas

## 37 (marque 1)
No Amazon Athena, `CAST(valor AS DECIMAL(10,2))` falha porque algumas linhas trazem o texto `N/D`. O analista quer somar os valores válidos e contar quantas linhas não puderam ser convertidas, na mesma consulta. O que usar?
A) `TRY_CAST(valor AS DECIMAL(10,2))`, contando os nulos resultantes
B) `COALESCE(CAST(valor AS DECIMAL(10,2)), 0)`, contando os zeros
C) `WHERE valor IS NOT NULL` antes do `CAST`, contando as linhas restantes
D) `CAST(TRIM(valor) AS DECIMAL(10,2))`, contando os textos vazios

## 38 (marque 1)
Uma tabela no Amazon Athena recebe várias versões do mesmo pedido, cada uma com `atualizado_em`. O relatório deve mostrar todas as colunas apenas da versão mais recente de cada pedido. Qual abordagem está correta?
A) Agrupar por pedido e usar `MAX()` em cada uma das colunas
B) Ordenar por `atualizado_em` decrescente e aplicar `LIMIT 1`
C) Aplicar `SELECT DISTINCT` em todas as colunas da tabela
D) Numerar com `ROW_NUMBER()` por pedido, em ordem decrescente de data, e manter a linha 1

## 39 (marque 1)
Um processo do Amazon Redshift apaga e recria a tabela `vendas` toda noite. O `DROP TABLE` falha porque uma visão depende dela, e usar `CASCADE` elimina a visão. Como manter a visão sem recriá-la todos os dias?
A) Criar a visão com `WITH NO SCHEMA BINDING`
B) Criar a visão em outro esquema do mesmo banco
C) Transformar a visão em visão materializada
D) Conceder `DROP` ao dono da visão sobre a tabela

## 40 (marque 1)
Depois que o tipo de uma coluna foi alterado em uma tabela do AWS Glue Data Catalog, uma visão do Amazon Athena passou a falhar com a mensagem `View is stale; it must be re-created`. O que fazer?
A) Apagar os resultados antigos da consulta no S3
B) Executar `MSCK REPAIR TABLE` na tabela base
C) Recriar a visão com `CREATE OR REPLACE VIEW`
D) Desativar a reutilização de resultados no Athena

## 41 (marque 1)
Um grupo quer explorar dados do Amazon S3 com PySpark em um notebook no console do Amazon Athena, sem criar cluster. No grupo de trabalho atual, que usa o mecanismo Athena SQL, a opção de notebook não funciona. O que falta?
A) Comprar capacidade provisionada para o grupo atual
B) Instalar o PySpark como função definida pelo usuário
C) Criar um cluster do Amazon EMR e associá-lo ao grupo
D) Criar um grupo de trabalho com o mecanismo Apache Spark

## 42 (marque 1)
Um data warehouse no Amazon Redshift atende consultas em volume estável, 24 horas por dia, e o padrão deve se manter por três anos. A empresa quer o menor custo de computação e aceita administrar o dimensionamento. O que escolher?
A) Cluster provisionado com nós reservados
B) Cluster provisionado com escalonamento de simultaneidade sempre ativo
C) Cluster provisionado sob demanda, com pausa à noite
D) Consultas no Amazon Athena com cobrança por dados lidos

## 43 (marque 1)
Consultas críticas do Amazon Athena às vezes ficam na fila porque dividem a capacidade da conta com análises exploratórias. A empresa quer processamento garantido só para as críticas, sem adotar outro serviço. O que fazer?
A) Criar uma reserva de capacidade e associar a ela o grupo de trabalho das consultas críticas
B) Separar as consultas em dois grupos de trabalho, ambos com a cobrança por dados lidos
C) Agendar as consultas críticas para começar alguns minutos antes das exploratórias
D) Definir um limite de dados lidos por consulta no grupo de trabalho das análises exploratórias

## 44 (marque 2)
Uma empresa compara o Amazon EMR em EC2 com o EMR Serverless. Quais necessidades justificam escolher o EMR em EC2? Escolha duas.
A) Acessar os nós por SSH e escolher tipos de instância com Spot
B) Ler tabelas do AWS Glue Data Catalog a partir do Spark
C) Executar o Apache HBase junto com o Spark no mesmo cluster
D) Pagar só pelos recursos usados por jobs Spark esporádicos
E) Evitar o dimensionamento manual de um job Hive diário

## 45 (marque 1)
Uma tabela no Amazon Redshift tem exatamente uma linha por loja e por dia, sem falhas. É preciso calcular, para cada linha, a média das vendas do dia e dos seis dias anteriores da mesma loja. Qual expressão está correta?
A) `AVG(v) OVER (PARTITION BY loja ORDER BY dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`
B) `AVG(v) OVER (PARTITION BY loja, dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`
C) `AVG(v) OVER (PARTITION BY loja ORDER BY dia ROWS UNBOUNDED PRECEDING)`
D) `AVG(v) OVER (ORDER BY dia ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`

## 46 (marque 1)
No Amazon Athena, uma média móvel usa `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` sobre vendas diárias. Lojas que fecham aos domingos não têm linha nesse dia, e o cálculo acaba incluindo datas de mais de uma semana atrás. Como considerar só os últimos sete dias corridos?
A) Reduzir a moldura para `ROWS BETWEEN 5 PRECEDING AND CURRENT ROW` em todas as lojas
B) Trocar `AVG` por `SUM` dividido por sete, mantendo a mesma moldura por linhas
C) Usar `RANGE BETWEEN INTERVAL '6' DAY PRECEDING AND CURRENT ROW` com ordenação pela data
D) Acrescentar `WHERE dia_da_semana <> 'domingo'` antes do cálculo da média

## 47 (marque 1)
Uma tabela no Amazon Athena tem as colunas `loja`, `trimestre` e `valor`. O relatório precisa de uma linha por loja, com uma coluna para cada um dos quatro trimestres. Como fazer isso em SQL no Athena?
A) Agrupar por `loja` e somar `valor` com um `CASE` por trimestre
B) Aplicar `UNNEST` na coluna `trimestre` e agrupar por `loja`
C) Agrupar por `loja` e `trimestre`, ordenando pelo trimestre
D) Usar `CROSS JOIN` da tabela com a lista dos quatro trimestres

## 48 (marque 1)
Uma planilha carregada no Amazon Redshift tem uma linha por produto e doze colunas, de `jan` a `dez`. Para montar uma série temporal, o analista precisa de uma linha por produto e mês. Qual recurso exige menos SQL?
A) `UNPIVOT` na cláusula `FROM`
B) `PIVOT` na cláusula `FROM`
C) `UNION ALL` de doze consultas, uma por mês
D) `LISTAGG` com agrupamento por produto

## 49 (marque 1)
Um relatório no Amazon Redshift deve trazer, em uma única consulta, vendas por região e cidade, o subtotal de cada região e o total geral. Hoje são três consultas unidas com `UNION ALL`. Como simplificar?
A) Usar `SUM` com `OVER (PARTITION BY regiao)`
B) Usar `GROUP BY CUBE (regiao, cidade)`
C) Usar `GROUP BY regiao, cidade` com `HAVING`
D) Usar `GROUP BY ROLLUP (regiao, cidade)`

## 50 (marque 2)
Um analista junta `pedidos` com `itens` e `pagamentos` no Amazon Redshift e soma o valor pago. O total sai maior que o do financeiro. Um pedido pode ter vários itens e vários pagamentos. Quais correções dão o total certo? Escolha duas.
A) Acrescentar `LIMIT` com o número de pedidos
B) Agregar itens e pagamentos por pedido, em subconsultas separadas, antes da junção
C) Trocar as junções internas por `LEFT JOIN`
D) Retirar `itens` da junção quando nenhuma coluna dela for usada
E) Usar `SUM(DISTINCT valor_pago)` na consulta atual

## 51 (marque 1)
Um painel exibe visitantes únicos calculados com `COUNT(DISTINCT id)` no Amazon Athena sobre bilhões de linhas. A consulta demora e às vezes esgota recursos. O negócio aceita erro de cerca de 2%. Qual é a melhor alternativa?
A) Usar `COUNT(id)` sem o `DISTINCT`
B) Usar `COUNT(DISTINCT id)` com `ORDER BY` no final
C) Usar `approx_distinct(id)`
D) Usar `SELECT DISTINCT id` em uma subconsulta e contar

## 52 (marque 1)
Um analista precisa mostrar a variação percentual das vendas de cada loja em relação ao mês anterior, em uma tabela mensal do Amazon Redshift com uma linha por loja e mês. Hoje, faz uma junção da tabela com ela mesma. Qual função simplifica a consulta?
A) `RANK`, com partição por loja e ordem por vendas
B) `LAG`, com partição por loja e ordem por mês
C) `LEAD`, com partição por loja e ordem por mês
D) `FIRST_VALUE`, com partição por loja e ordem por mês

## 53 (marque 1)
Um job do AWS Glue costuma levar 20 minutos, mas às vezes fica horas em execução sem falhar. A equipe quer ser avisada quando ele passar de 40 minutos, sem interromper o job e sem código. O que configurar?
A) O limite de notificação de atraso do job e uma regra do EventBridge com destino SNS
B) O tempo limite do job em 40 minutos e uma regra do EventBridge para o estado `TIMEOUT`
C) Uma regra do EventBridge para o estado `FAILED`, com destino em um tópico do SNS
D) Uma função Lambda agendada a cada minuto que verifique a duração com `GetJobRuns`

## 54 (marque 1)
Quando o banco de origem cai, 25 alarmes do CloudWatch disparam ao mesmo tempo, e o plantão recebe 25 avisos. A equipe quer um único aviso para esse caso, sem apagar os alarmes individuais, que servem ao diagnóstico. O que fazer?
A) Criar um tópico do SNS para cada alarme e assinar todos com o mesmo endereço de e-mail
B) Criar um alarme composto com os 25 alarmes e deixar só nele a ação de notificação
C) Aumentar o período de avaliação dos 25 alarmes para que disparem em momentos distintos
D) Reunir as 25 métricas em um painel do CloudWatch e retirar as notificações dos alarmes

## 55 (marque 1)
Uma aplicação de ingestão grava no CloudWatch Logs a palavra `REJEITADO` para cada registro inválido. A equipe quer ser alertada quando houver mais de 100 rejeições em 5 minutos, sem alterar a aplicação. O que fazer?
A) Criar uma consulta salva no Logs Insights e um painel com o resultado dela
B) Exportar os logs para o Amazon S3 e contar as ocorrências com o Athena
C) Criar um filtro de métrica no grupo de logs e um alarme sobre essa métrica
D) Publicar uma métrica personalizada com `PutMetricData` a cada rejeição

## 56 (marque 1)
Um processo local publica no Amazon CloudWatch a métrica `CargaConcluida` com valor 1 a cada hora. Se o servidor cair, nenhum dado é enviado, e o alarme atual fica em `INSUFFICIENT_DATA` sem avisar o plantão. Qual ajuste faz o alarme disparar?
A) Reduzir o período do alarme de uma hora para um minuto
B) Tratar dados ausentes como dentro do limite
C) Tratar dados ausentes como violação do limite
D) Trocar a estatística do alarme de Sum para Average

## 57 (marque 1)
Um pipeline passa por AWS Step Functions, funções Lambda e jobs do AWS Glue. Ao investigar um arquivo com erro, a equipe não consegue ligar os logs de um serviço aos do outro. Qual mudança melhora a rastreabilidade de ponta a ponta?
A) Comparar os horários de início e de fim de cada etapa nos consoles
B) Passar o ID da execução a cada etapa e gravá-lo em logs estruturados
C) Aumentar para `DEBUG` o nível de log das funções e dos jobs do pipeline
D) Reunir as saídas de todas as etapas em um só fluxo de logs do CloudWatch

## 58 (marque 2)
Os grupos de logs dos pipelines guardam tudo para sempre, e o custo do CloudWatch Logs cresce. A equipe só consulta os últimos 30 dias, mas a auditoria exige sete anos de guarda ao menor custo. Quais ações atendem? Escolha duas.
A) Definir a retenção de 30 dias nos grupos de logs
B) Enviar os logs ao S3 por uma assinatura com o Amazon Data Firehose
C) Criar um alarme de faturamento para o CloudWatch Logs
D) Definir a retenção de sete anos nos grupos de logs
E) Reduzir o nível de log dos pipelines para apenas erros

## 59 (marque 1)
Analistas de operação precisam pesquisar texto livre nos logs de aplicação poucos segundos após a gravação e montar painéis interativos com filtros por campo. Os logs já chegam ao CloudWatch Logs. Qual arquitetura atende melhor?
A) Exportação diária dos grupos de logs para o Amazon S3, com consultas do Amazon Athena
B) Cópia dos grupos de logs para tabelas do Amazon Redshift, com painéis no Amazon QuickSight
C) Assinatura dos grupos de logs com entrega contínua a um domínio do Amazon OpenSearch Service
D) Filtros de métrica nos grupos de logs, com gráficos em um painel do Amazon CloudWatch

## 60 (marque 1)
Há cinco dias, alguém interrompeu manualmente um job do AWS Glue, e ninguém assume. Não foi criada nenhuma trilha do CloudTrail na conta. Como descobrir quem foi, com o menor esforço?
A) Procurar o nome do usuário nos logs de saída do job no CloudWatch Logs
B) Filtrar o histórico de eventos do CloudTrail pelo nome `BatchStopJobRun`
C) Verificar o histórico de execuções do job no console do AWS Glue Studio
D) Criar agora uma trilha para o S3 e consultar nela os eventos com o Amazon Athena

## 61 (marque 1)
A auditoria pede todas as chamadas `DeleteTable` feitas ao AWS Glue nos últimos 14 meses. Existe uma trilha do CloudTrail que grava no Amazon S3 há dois anos. Qual é o caminho mais adequado para obter a lista?
A) Criar uma tabela no Amazon Athena sobre os logs da trilha e filtrar por SQL
B) Usar o AWS Config para listar as mudanças feitas por cada identidade
C) Usar o Logs Insights no grupo de logs dos crawlers do AWS Glue
D) Usar o histórico de eventos no console do CloudTrail, com filtro por nome

## 62 (marque 1)
Uma consulta com quatro junções no Amazon Athena ficou lenta. O engenheiro quer executá-la e ver, por estágio, quanto tempo de CPU foi gasto e quantas linhas e bytes cada operador processou de fato. O que usar?
A) `EXPLAIN` antes da consulta
B) `GetQueryExecution` com o ID da consulta
C) `EXPLAIN ANALYZE` antes da consulta
D) `SHOW CREATE TABLE` em cada tabela

## 63 (marque 1)
Nas manhãs de segunda, relatórios no Amazon Redshift provisionado demoram dez vezes mais. Em `SYS_QUERY_HISTORY`, o `execution_time` é igual ao dos outros dias, mas o `queue_time` é muito alto. O que resolve com menos mudança?
A) Ativar o escalonamento de simultaneidade na fila dos relatórios
B) Criar novas chaves de ordenação nas tabelas dos relatórios
C) Executar `ANALYZE` nas tabelas todas as segundas de madrugada
D) Trocar a codificação de compressão das colunas mais usadas

## 64 (marque 1)
Um job do AWS Glue falha com uma exceção genérica do Spark. O engenheiro quer que o próprio Glue indique a linha do script e a causa provável da falha, sem analisar os logs completos dos executores. O que ativar?
A) Execução flexível (Flex)
B) Job run insights
C) Marcadores de job
D) Escalonamento automático

## 65 (marque 1)
Uma equipe quer comparar, dias depois, os estágios, as tarefas e o tempo de shuffle de execuções passadas de jobs Spark do AWS Glue. Hoje só tem os logs de texto. O que configurar nos jobs?
A) A gravação dos eventos da Spark UI em um bucket do Amazon S3
B) O envio de um evento ao EventBridge a cada mudança de estado do job
C) A captura das chamadas de API do Glue em uma trilha do CloudTrail
D) A retenção mais longa dos grupos de logs do Glue no CloudWatch

## 66 (marque 1)
Um cluster transitório do Amazon EMR, criado pela AWS CLI, falhou e foi encerrado durante a madrugada. De manhã, a equipe não encontra os logs das etapas. O que incluir na criação dos próximos clusters?
A) O parâmetro `--no-auto-terminate`, para o cluster ficar ligado
B) O parâmetro `--ec2-attributes` com um par de chaves SSH
C) O parâmetro `--log-uri` com um caminho no Amazon S3
D) O parâmetro `--ebs-root-volume-size` com um valor maior

## 67 (marque 2)
Etapas Spark em um cluster do Amazon EMR falham com `Container killed by YARN for exceeding memory limits`. O job usa muitas funções definidas pelo usuário em Python, e o heap da JVM dos executores mostra folga. Quais ajustes tratam a causa? Escolha duas.
A) Aumentar `spark.executor.cores`
B) Trocar as funções em Python por funções nativas do Spark
C) Aumentar `spark.memory.fraction`
D) Aumentar `spark.driver.maxResultSize`
E) Aumentar `spark.executor.memoryOverhead`

## 68 (marque 1)
Um `COPY` no Amazon Redshift falha e devolve apenas a orientação de consultar as tabelas de sistema. O engenheiro precisa do arquivo, da linha, da coluna e do motivo do erro. A solução deve servir tanto ao cluster provisionado quanto ao Redshift Serverless. Onde olhar?
A) Na visão `SVV_TABLE_INFO`
B) Na visão `SVV_EXTERNAL_TABLES`
C) Na visão `SYS_LOAD_ERROR_DETAIL`
D) Na visão `SYS_QUERY_HISTORY`

## 69 (marque 1)
Um fluxo inicia o mesmo job do AWS Glue uma vez para cada uma de 12 lojas, com argumentos diferentes. Uma execução começa, e as demais falham com `ConcurrentRunsExceededException`. A conta tem DPUs de sobra. Qual é a correção?
A) Aumentar o número de repetições automáticas do job
B) Aumentar a cota de DPUs do AWS Glue na região
C) Aumentar a simultaneidade máxima nas propriedades do job
D) Aumentar o número de workers definido para cada execução

## 70 (marque 1)
Um cluster transitório do Amazon EMR foi encerrado há uma semana, depois de um job Spark muito lento. O engenheiro quer analisar estágios e tarefas daquele job, sem recriar o cluster nem repetir a execução. Qual recurso usar?
A) A interface do YARN ResourceManager, acessada por túnel SSH
B) A lista de etapas do cluster no console, com o motivo do estado final
C) As métricas do cluster no CloudWatch, com granularidade de tarefa
D) O Spark History Server persistente, acessado pelo console do EMR

## 71 (marque 2)
Um fluxo Express do AWS Step Functions, criado por AWS CloudFormation, valida eventos de streaming. Algumas execuções falham, mas a equipe não acha o histórico delas. O que é necessário para investigar as próximas falhas? Escolha duas.
A) Dar à função da máquina de estado as permissões de entrega de logs
B) Aumentar a retenção do histórico de execuções da máquina de estado
C) Consultar a API `GetExecutionHistory` com o ARN de cada execução
D) Fazer o redrive das execuções com falha para ver as etapas de novo
E) Configurar o envio de logs da máquina de estado ao CloudWatch Logs

## 72 (marque 1)
Uma função Lambda processa milhares de lotes por minuto e precisa gerar métricas de registros lidos e rejeitados por origem. Chamadas síncronas a `PutMetricData` aumentaram a duração e sofreram limitação. Qual é a alternativa mais eficiente?
A) Gravar no log JSON no formato embedded metric format (EMF)
B) Aumentar a simultaneidade reservada da função Lambda
C) Gravar os contadores em uma tabela do DynamoDB a cada lote
D) Ativar o rastreamento do AWS X-Ray na função Lambda

## 73 (marque 1)
A liderança quer ser avisada quando o total de dados lidos no Amazon Athena pela equipe de marketing passar de 5 TB em um dia. As consultas não devem ser canceladas. A equipe tem um grupo de trabalho próprio. O que configurar?
A) Uma política do IAM que negue `StartQueryExecution` acima de 5 TB
B) Um limite de dados lidos por consulta, definido no grupo de trabalho
C) Um limite de uso de dados do grupo de trabalho, com aviso pelo SNS
D) Uma reserva de capacidade com menos DPUs para o grupo de trabalho

## 74 (marque 1)
Um job visual do AWS Glue Studio lê pedidos do Amazon S3 e grava no Amazon Redshift. Se mais de 2% dos valores de `cliente_id` forem nulos, nada pode ser gravado no destino. Como atender sem escrever código de validação?
A) Usar o nó Drop Null Fields antes do destino, para retirar os clientes sem identificador
B) Usar o nó Evaluate Data Quality com `Completeness` e a ação de falhar sem carregar o destino
C) Usar o nó Filter para manter só as linhas com `cliente_id` preenchido antes de gravar
D) Usar o nó Evaluate Data Quality com `Completeness` e a ação de falhar após carregar o destino

## 75 (marque 1)
Um job do AWS Glue avalia regras de qualidade por linha. As linhas aprovadas devem seguir para a tabela final, e as reprovadas, para um prefixo de quarentena com o motivo. O job não deve falhar. Qual é a melhor abordagem?
A) Incluir as colunas de resultado por linha e separar pelo campo `DataQualityEvaluationResult`
B) Definir a ação de falha após carregar e reprocessar as linhas reprovadas no dia seguinte
C) Gravar só o resultado das regras no S3 e removê-las da tabela final com uma consulta posterior
D) Trocar as regras por `RowCount` e `ColumnCount`, que apontam as linhas com problema

## 76 (marque 2)
Uma equipe de negócio define regras de qualidade no AWS Glue DataBrew, em um conjunto de regras. Quando a validação falhar, um fluxo do AWS Step Functions deve iniciar automaticamente. Quais etapas são necessárias? Escolha duas.
A) Criar no EventBridge uma regra para o resultado `FAILED` da validação
B) Configurar um crawler para ler o relatório de validação a cada hora
C) Associar o conjunto de regras a um job de perfil e executá-lo
D) Criar um alarme de CPU do DataBrew no CloudWatch
E) Associar o conjunto de regras ao projeto e publicar a receita

## 77 (marque 1)
O volume diário de uma tabela cresce aos poucos. Uma regra fixa `RowCount > 50000` no AWS Glue Data Quality ficou obsoleta em meses. A equipe quer reprovar cargas com menos de 80% da média das últimas dez execuções do job. Como escrever a regra?
A) `Completeness "id" > 0.8`
B) `RowCount > avg(last(10)) * 0.8`
C) `RowCount > last(10) * 0.8`
D) `RowCount between 40000 and 50000`

## 78 (marque 1)
Uma tabela tem 300 colunas, e a equipe não sabe que limites definir. Ela quer que um job de ETL do AWS Glue aprenda o comportamento das estatísticas ao longo do tempo e aponte desvios inesperados. O que usar?
A) Um crawler agendado com aviso de alteração de esquema
B) Marcadores de job com histórico das execuções anteriores
C) Regras `ColumnValues` com limites calculados à mão para cada coluna
D) Analisadores com detecção de anomalias do Glue Data Quality

## 79 (marque 1)
Antes de publicar vendas, um job do AWS Glue deve garantir que todo `produto_id` exista no cadastro de produtos, que está em outra tabela. Qual tipo de regra do AWS Glue Data Quality atende diretamente?
A) `ReferentialIntegrity`
B) `IsPrimaryKey`
C) `Uniqueness`
D) `ColumnExists`

## 80 (marque 1)
Uma empresa tem 80 tabelas no AWS Glue Data Catalog sem nenhuma regra de qualidade. Ela quer um ponto de partida de regras para cada tabela, baseado nos dados reais, com pouco trabalho manual. O que fazer primeiro?
A) Criar visões no Athena que filtrem as linhas com valores nulos
B) Gerar recomendações de regras do Glue Data Quality em cada tabela
C) Escrever regras em DQDL com base na documentação das tabelas
D) Executar os crawlers de novo com um classificador personalizado

## 81 (marque 1)
Um campo de estado chega de cinco sistemas com valores como `SP`, `sp`, `São Paulo` e `S. Paulo`. Uma analista sem perfil técnico precisa descobrir essas variações e padronizá-las, com um processo repetível. Qual solução é a mais adequada?
A) Corrigir as variações em uma planilha e enviar o arquivo corrigido ao Amazon S3 todos os meses
B) Ver os valores distintos no DataBrew e aplicar um passo de mapeamento e padronização na receita
C) Criar uma coluna calculada no painel, com a sigla esperada de cada variação conhecida
D) Criar no AWS Glue Data Quality uma regra que aceite só as siglas e reprove o restante

## 82 (marque 1)
Um fornecedor deve entregar um arquivo por dia em `s3://BUCKET/precos/`. Em alguns dias, o arquivo não chega, e o job do AWS Glue reprocessa o antigo sem perceber. A tabela não tem coluna de data. Qual regra do Glue Data Quality detecta o problema?
A) `DataFreshness`, exigindo registros com menos de 24 horas
B) `RowCount`, exigindo que a contagem seja maior que zero
C) `FileFreshness`, exigindo arquivos com menos de 24 horas
D) `ColumnCount`, exigindo o número esperado de colunas

## 83 (marque 1)
No AWS Glue Data Quality, a regra `(ColumnValues "email" != NULL) or (ColumnValues "telefone" != NULL)` reprova, embora todo cliente tenha pelo menos um dos dois contatos. O que explica e corrige isso?
A) O operador `or` não existe em DQDL; deve-se criar duas regras separadas no conjunto
B) A palavra `NULL` não é aceita em `ColumnValues`; deve-se comparar com texto vazio
C) A regra composta avalia cada coluna inteira; deve-se mudar o método de avaliação para `ROW`
D) As regras compostas exigem analisadores; deve-se incluir um `Analyzers` por coluna

## 84 (marque 1)
Uma auditoria vai examinar à mão 2.000 transações de uma base em que 98% são de pagamentos comuns e 2% são de câmbio. O auditor quer garantir que os dois tipos estejam bem representados. Qual técnica de amostragem usar?
A) Amostragem aleatória simples sobre a base toda
B) Amostragem estratificada por tipo de transação
C) Amostragem sistemática a cada enésima transação
D) Seleção das 2.000 transações mais recentes

## 85 (marque 1)
Um analista quer uma amostra de cerca de 1% das linhas de uma tabela no Amazon Athena, com cada linha tendo a mesma chance independente de ser escolhida. A leitura completa da tabela é aceitável. Qual cláusula usar?
A) `TABLESAMPLE SYSTEM (1)`
B) `LIMIT` com 1% do total de linhas
C) `TABLESAMPLE BERNOULLI (1)`
D) `ORDER BY` pela chave com `LIMIT`

## 86 (marque 2)
Um arquivo de 10 milhões de linhas está ordenado por data. Em um projeto do AWS Glue DataBrew, a receita parecia correta, mas o job falhou em formatos usados apenas nos anos recentes. O projeto usa a amostra padrão. Quais ações reduzem esse risco? Escolha duas.
A) Executar um job de perfil sobre o conjunto completo
B) Publicar a receita com outro número de versão
C) Aumentar o número de nós do job de receita
D) Usar uma amostra de linhas aleatórias no projeto
E) Reduzir a amostra, mantendo as primeiras linhas

## 87 (marque 1)
Em um `LEFT JOIN` no Spark entre vendas e cupons, uma tarefa demora muito mais que as outras. A análise mostra que 45% das vendas têm `cupom_id` nulo. Todas as vendas precisam continuar no resultado. Qual é a correção mais simples?
A) Ordenar as vendas por `cupom_id` antes da junção com a tabela de cupons
B) Juntar só as vendas com cupom e unir depois as que têm chave nula
C) Trocar o `LEFT JOIN` por `INNER JOIN` para descartar as chaves nulas
D) Substituir os nulos por um valor fixo, como `SEM_CUPOM`, antes de juntar

## 88 (marque 1)
Um job no Amazon EMR com Spark 3 tem algumas partições muito maiores que as outras em junções do tipo sort-merge. A equipe quer reduzir a distorção sem reescrever as consultas. Qual recurso do Spark atua nisso em tempo de execução?
A) Alocação dinâmica de executores, com um número mínimo maior
B) Persistência em memória, com `cache()` nas duas tabelas de entrada
C) Execução especulativa, com repetição das tarefas mais lentas
D) Adaptive Query Execution, com a otimização de junções distorcidas

## 89 (marque 2)
Um estágio de junção do Spark no AWS Glue está lento. Antes de aumentar o número de workers, o engenheiro quer saber se a causa é distorção de dados (data skew). Quais evidências confirmam essa hipótese? Escolha duas.
A) Todas as tarefas do estágio com duração alta e volumes de dados parecidos entre si
B) Tarefas pendentes no estágio enquanto todos os executores estão ocupados
C) Contagem por chave de junção com um valor que concentra grande parte das linhas
D) Muitas tarefas curtas no estágio, cada uma lendo poucos quilobytes do Amazon S3
E) Leitura de shuffle máxima muito acima da mediana entre as tarefas do estágio

## 90 (marque 1)
Após migrar um job, a equipe quer confirmar que a tabela nova tem os mesmos registros e valores da antiga, comparando linha a linha pela chave primária `id`, com o AWS Glue Data Quality. Qual regra atende?
A) `DatasetMatch`, com `id` como coluna de chave
B) `RowCountMatch`, com igualdade de 100%
C) `SchemaMatch`, com igualdade de 100%
D) `AggregateMatch`, com `SUM` de cada valor