## 1 (marque 1)
Uma rede de varejo tem 40 TB de vendas em esquema estrela. Analistas fazem somas e junções entre a tabela fato e várias dimensões o dia inteiro, com painéis que varrem poucas colunas por consulta. Qual repositório é o mais adequado?
A) Amazon ElastiCache com as vendas pré-carregadas em estruturas hash
B) Amazon DynamoDB com um índice secundário global para cada dimensão
C) Amazon Redshift com nós RA3 e tabelas colunares distribuídas
D) Amazon RDS para PostgreSQL com réplicas de leitura para os painéis

## 2 (marque 1)
Um aplicativo grava e lê perfis sempre por `id_usuario`. O tráfego vai de quase zero a centenas de milhares de requisições por segundo sem aviso, a latência deve ficar em milissegundos de um dígito e a equipe não quer planejar capacidade. O que usar?
A) Amazon Athena sobre arquivos Parquet particionados por `id_usuario`
B) Amazon Redshift Serverless com a tabela distribuída por `id_usuario`
C) Amazon DynamoDB com capacidade provisionada fixa e sem ajuste automático
D) Amazon DynamoDB com tabela em modo de capacidade sob demanda

## 3 (marque 1)
A área financeira roda consultas SQL complexas em um data warehouse apenas durante o fechamento, cerca de três horas por semana. Nos outros dias, não há uso. A empresa quer pagar computação só quando houver consulta e não quer administrar cluster. Qual opção atende?
A) Cluster Redshift provisionado com escalabilidade de simultaneidade
B) Cluster Redshift provisionado com nós reservados por três anos
C) Cluster Amazon EMR permanente com Hive e nós sob demanda
D) Amazon Redshift Serverless com um grupo de trabalho dedicado

## 4 (marque 1)
Um cluster Redshift guarda dez anos de histórico. O volume cresce 30% ao ano, mas a carga de consultas é estável e se concentra nos últimos meses. Hoje a equipe adiciona nós só para ganhar disco. Que mudança resolve isso?
A) Criar réplicas de leitura do cluster em outra zona de disponibilidade
B) Migrar o cluster para nós RA3 com armazenamento gerenciado
C) Ativar a escalabilidade de simultaneidade em todas as filas do WLM
D) Trocar a distribuição de todas as tabelas para o estilo `ALL`

## 5 (marque 1)
Um cluster Amazon EMR processa lotes noturnos com Spark e grava o resultado final no HDFS. A equipe quer desligar o cluster ao fim de cada lote para economizar, sem perder os resultados e deixando-os disponíveis para o Athena. O que mudar?
A) Aumentar o fator de replicação do HDFS para três em todos os nós
B) Mover a saída para volumes de armazenamento de instância mais rápidos
C) Manter apenas os nós de tarefa ligados depois do fim de cada lote
D) Gravar a saída no Amazon S3 pelo EMRFS e usar clusters transitórios

## 6 (marque 1)
Um job Spark iterativo no Amazon EMR relê dezenas de vezes os mesmos arquivos intermediários entre etapas. A entrada e a saída finais ficam no S3, e os intermediários podem ser refeitos se algo falhar. Onde guardar os intermediários para reduzir o tempo do job?
A) No S3 Glacier Instant Retrieval, com o EMRFS configurado no cluster
B) Em uma tabela do DynamoDB com um item para cada linha intermediária
C) No HDFS do próprio cluster, em discos locais dos nós principais
D) Em um cluster Redshift carregado por `COPY` ao fim de cada etapa

## 7 (marque 1)
Um catálogo de produtos está no Aurora PostgreSQL. A empresa quer busca por similaridade semântica combinada, na mesma consulta SQL, com filtros de preço e estoque, sem manter outro banco. Qual solução exige menos componentes?
A) Habilitar a extensão `pgvector` e criar um índice HNSW na coluna de vetores
B) Replicar os produtos para o Amazon Neptune e percorrer as relações do grafo
C) Guardar os vetores em texto e criar um índice B-tree sobre essa coluna
D) Exportar os produtos para o S3 e comparar os vetores com consultas no Athena

## 8 (marque 1)
Um serviço de carrinho usa pares chave-valor, precisa de leitura em microssegundos e será o banco principal, sem outra cópia dos dados. A perda de gravações confirmadas numa falha de nó não é aceitável. Qual serviço atende?
A) Amazon ElastiCache para Memcached com vários nós no mesmo cluster
B) Amazon MemoryDB com o cluster em várias zonas de disponibilidade
C) Amazon ElastiCache para Valkey com uma réplica em replicação assíncrona
D) Amazon DynamoDB com leituras consistentes e capacidade sob demanda

## 9 (marque 1)
Uma tabela com `pgvector` começa vazia e recebe novos vetores o dia todo. A equipe precisa de alta revocação e baixa latência desde o primeiro dia, e aceita gastar mais memória e tempo de construção. Que índice escolher?
A) IVFFlat, porque os centroides se ajustam sozinhos a cada nova inserção
B) HNSW, porque o grafo é montado por inserções, sem etapa de treino
C) BRIN, porque ele resume blocos de linhas gravadas em ordem de chegada
D) GIN, porque ele indexa cada dimensão do vetor como um termo separado

## 10 (marque 1)
Uma base com milhões de vetores é carregada uma vez por mês e depois só recebe consultas. A janela de carga é curta e a memória do banco é limitada. Uma pequena perda de revocação é aceitável. Que tipo de índice vetorial favorece esse caso?
A) IVF, criado depois da carga para agrupar os vetores em listas
B) HNSW, criado antes da carga com o maior número possível de ligações
C) Busca exata sem índice, com paralelismo máximo em todas as consultas
D) Hash sobre o vetor inteiro, para localizar os valores vizinhos direto

## 11 (marque 1)
Uma empresa vai guardar centenas de milhões de vetores de documentos antigos. As consultas são poucas por hora, e uma latência abaixo de um segundo é suficiente. O objetivo é o menor custo, sem provisionar infraestrutura. Onde armazenar?
A) Em um índice vetorial do Amazon S3 Vectors
B) Em um cluster do Amazon MemoryDB com HNSW
C) Em arquivos Parquet no S3 consultados pelo Athena
D) Em um domínio provisionado do OpenSearch com nós dedicados

## 12 (marque 1)
Uma consulta usa `ORDER BY emb <=> :v LIMIT 10` (distância de cosseno) no Aurora PostgreSQL com `pgvector`. O plano mostra varredura completa, embora exista um índice HNSW criado com `vector_l2_ops`. Qual é a correção?
A) Converter a coluna de `vector` para `jsonb` antes de criar o índice
B) Recriar o índice com a classe de operadores `vector_cosine_ops`
C) Aumentar `hnsw.ef_search` para que o planejador aceite o índice atual
D) Trocar o `LIMIT 10` por um filtro `WHERE` de distância máxima

## 13 (marque 1)
Uma ferramenta antifraude compara cada transação com 5.000 vetores de casos conhecidos no Amazon MemoryDB. O resultado precisa ser exato, sem aproximação, e o conjunto quase não cresce. Qual algoritmo de índice vetorial usar?
A) FLAT, que compara a consulta com todos os vetores do índice
B) HNSW com `EF_RUNTIME` mínimo, que visita poucos nós do grafo
C) Índice de campo `TAG`, que agrupa os vetores por igualdade
D) HNSW com `M` alto, que garante a resposta exata em qualquer volume

## 14 (marque 1)
Um treinamento de aprendizado de máquina relê milhões de objetos pequenos e gasta a maior parte do tempo esperando o S3 Standard. A computação roda em uma só zona de disponibilidade, e os dados podem ser recriados. Que armazenamento reduz a latência para milissegundos de um dígito?
A) S3 Intelligent-Tiering, com os níveis de arquivo desativados
B) S3 Standard, com aceleração de transferência ativada no bucket
C) S3 One Zone-IA, em um bucket de uso geral na mesma região
D) S3 Express One Zone, em um bucket de diretório na mesma zona

## 15 (marque 1)
Um sistema de conteúdo usa os drivers do MongoDB e grava documentos JSON aninhados, com campos que variam por tipo de artigo e consultas por atributos internos. A empresa quer um banco gerenciado pela AWS com o mínimo de mudança no código. Qual escolher?
A) Amazon DocumentDB, compatível com a API do MongoDB
B) Amazon Keyspaces, compatível com o Apache Cassandra
C) Amazon DynamoDB, com cada documento em um atributo do tipo mapa
D) Amazon RDS para MySQL, com os documentos em colunas `JSON`

## 16 (marque 1)
Um tópico do Amazon MSK provisionado precisa guardar 60 dias de eventos. Quase todas as leituras são das últimas horas, e o custo do EBS dos brokers está alto. Como reduzir o custo mantendo os 60 dias acessíveis pela API do Kafka?
A) Ativar o armazenamento em camadas e reduzir a retenção local do tópico
B) Reduzir a retenção total do tópico para algumas horas e manter o EBS atual
C) Exportar os segmentos para o S3 com um conector e apagar os do tópico
D) Aumentar o número de partições do tópico para espalhar os segmentos

## 17 (marque 2)
Analistas usam o Redshift e, algumas vezes por dia, precisam cruzar o histórico com o status atual de pedidos em um Aurora PostgreSQL, sem pipeline de cópia. A equipe optou por consultas federadas, e a rede já está liberada. O que precisa ser configurado? Escolha duas.
A) Um bucket do S3 que receba a exportação das tabelas do Aurora
B) Um segredo no Secrets Manager e uma função IAM do Redshift que possa lê-lo
C) Um esquema externo criado com `FROM POSTGRES` e o endpoint do Aurora
D) Um datashare em que o Aurora seja o produtor dos dados
E) Um crawler do Glue que catalogue as tabelas do Aurora no Data Catalog

## 18 (marque 1)
Um Redshift provisionado guarda dois anos de eventos. Outros oito anos, em Parquet no S3, são consultados poucas vezes por mês, sempre em junção com as dimensões do cluster. A empresa não quer carregar esse histórico. Qual é a melhor abordagem?
A) Criar tabelas externas e consultar o histórico com o Redshift Spectrum
B) Migrar o histórico para o DynamoDB e consultar com PartiQL
C) Usar uma consulta federada apontando para o bucket do histórico
D) Executar `COPY` do histórico para tabelas temporárias a cada consulta

## 19 (marque 1)
Um painel dispara a mesma agregação pesada centenas de vezes por hora sobre tabelas do Redshift que mudam de hora em hora. A equipe quer respostas rápidas, com atualização incremental e sem escrever um job próprio. O que criar?
A) Uma visão materializada com atualização automática
B) Uma tabela criada por `CTAS` com a agregação do painel
C) Uma visão comum com a agregação do painel
D) Uma visão sem associação de esquema (`WITH NO SCHEMA BINDING`)

## 20 (marque 1)
Trinta parceiros enviam arquivos por SFTP com chaves SSH para um servidor próprio, e um script copia tudo para o S3. A empresa quer aposentar o servidor sem que os parceiros mudem de cliente ou de protocolo. O que implantar?
A) Um agente do AWS DataSync instalado na rede de cada um dos parceiros
B) Um servidor SFTP do AWS Transfer Family com o S3 como armazenamento
C) Uma instância EC2 com OpenSSH e o bucket montado como sistema de arquivos
D) URLs pré-assinadas do S3 enviadas por e-mail a cada um dos parceiros

## 21 (marque 1)
Toda noite, uma empresa precisa buscar arquivos no servidor SFTP de um fornecedor e gravá-los no S3. O fornecedor não vai alterar nada do lado dele. A equipe não quer manter código de cliente SFTP. Qual recurso usar?
A) Um crawler do AWS Glue sobre o servidor
B) Um servidor SFTP do AWS Transfer Family
C) Um conector SFTP do AWS Transfer Family
D) Uma função Lambda com biblioteca SFTP

## 22 (marque 1)
Durante o fechamento, uma transação no Redshift atualiza as tabelas `saldo` e `lancamento` em vários comandos. Nenhuma outra sessão pode ler ou gravar nas duas até o fim, e a trava deve sumir sozinha ao terminar. O que fazer?
A) Abrir a transação com `BEGIN` e executar `LOCK saldo, lancamento;` antes das mudanças
B) Executar `REVOKE SELECT` nas tabelas para todos e devolver o acesso no final
C) Executar `LOCK saldo, lancamento;` com confirmação automática antes de cada comando
D) Confiar na trava comum do `UPDATE`, que já impede as leituras das outras sessões

## 23 (marque 1)
Um `ALTER TABLE` no Redshift está parado há uma hora. A equipe suspeita de uma sessão esquecida com transação aberta na mesma tabela. Como identificar e resolver com o menor impacto?
A) Reiniciar o cluster inteiro para derrubar as conexões e liberar as travas existentes
B) Localizar o processo que retém a trava em `SVV_TRANSACTIONS` e encerrá-lo com `PG_TERMINATE_BACKEND`
C) Executar `VACUUM FULL` na tabela para descartar as transações antigas
D) Consultar `STL_LOAD_ERRORS` e repetir a carga que deixou a tabela bloqueada

## 24 (marque 1)
Dez processos leem tarefas pendentes da mesma tabela em um RDS para PostgreSQL. Dois deles às vezes pegam a mesma tarefa, e uma tentativa de travar a tabela inteira deixou tudo em série. Como garantir uma tarefa por processo com paralelismo?
A) Ler de uma réplica de leitura e marcar a tarefa na instância principal
B) Executar `LOCK TABLE tarefas IN ACCESS EXCLUSIVE MODE` por menos tempo
C) Ler com `SELECT ... FOR UPDATE SKIP LOCKED LIMIT 1` dentro da transação
D) Ler com `SELECT ... FOR SHARE LIMIT 1` dentro da transação

## 25 (marque 2)
Dois jobs gravam ao mesmo tempo nas mesmas tabelas do Redshift, em um banco com isolamento SERIALIZABLE. Um deles falha de vez em quando com o erro 1023 (violação de isolamento serializável). Quais medidas tratam o problema? Escolha duas.
A) Dividir os arquivos de entrada em partes menores antes da carga
B) Repetir a transação cancelada, com espera e limite de tentativas
C) Recriar as tabelas com estilo de distribuição `EVEN` em vez de `KEY`
D) Aumentar a memória da fila do WLM em que os dois jobs são executados
E) Fazer os dois jobs travarem as mesmas tabelas com `LOCK` no início da transação

## 26 (marque 1)
Um data lake no S3 precisa aceitar `UPDATE`, `DELETE` e `MERGE` por linha, com gravações simultâneas do EMR e do Athena e leituras sempre consistentes. Os dados devem continuar no S3 em formato aberto. O que adotar?
A) Tabelas Apache Iceberg registradas no AWS Glue Data Catalog
B) Tabelas em Parquet com o versionamento do bucket S3 ativado
C) Tabelas internas do Redshift alimentadas por `COPY` a cada gravação
D) Tabelas Hive em Parquet com partições diárias no AWS Glue Data Catalog

## 27 (marque 1)
Uma carga errada alterou uma tabela Apache Iceberg às 9h. O analista precisa consultar no Athena como a tabela estava às 8h, sem restaurar arquivos. Os snapshots ainda não foram expirados. Como fazer?
A) Executar `VACUUM` na tabela e repetir a consulta em seguida
B) Executar `MSCK REPAIR TABLE` para recarregar as partições antigas
C) Consultar a tabela com a cláusula `FOR TIMESTAMP AS OF`
D) Restaurar as versões anteriores dos objetos pelo versionamento do S3

## 28 (marque 2)
Uma tabela Iceberg no EMR recebe pequenas atualizações por linha a cada minuto. As gravações estão lentas, porque cada uma reescreve arquivos inteiros. As leituras precisam continuar rápidas com o passar das semanas. Quais medidas tomar? Escolha duas.
A) Mudar as atualizações da tabela para o modo `merge-on-read`
B) Desativar os snapshots para diminuir os metadados gravados
C) Converter os arquivos de dados de Parquet para CSV
D) Compactar a tabela com frequência por uma rotina agendada
E) Mudar as atualizações da tabela para o modo `copy-on-write`

## 29 (marque 1)
Uma equipe pequena vai criar dezenas de tabelas Apache Iceberg e não quer agendar compactação, limpeza de snapshots nem remoção de arquivos órfãos. As tabelas precisam ser lidas pelo Athena e pelo Redshift. Qual opção já traz essa manutenção ativada?
A) Buckets de diretório do S3 Express One Zone com os arquivos Parquet
B) Buckets de tabela do Amazon S3 Tables integrados ao Glue Data Catalog
C) Buckets de uso geral com tabelas Iceberg criadas por comandos no Athena
D) Buckets de uso geral com regras de ciclo de vida para os objetos antigos

## 30 (marque 1)
Uma tabela do DynamoDB atende um painel de ofertas em que os mesmos itens são lidos milhares de vezes por segundo. A leitura eventual é aceita, a latência precisa cair para microssegundos e a mudança no código deve ser mínima. O que adicionar?
A) Um cluster do DynamoDB Accelerator (DAX) na frente da tabela
B) Um índice secundário global com a mesma chave de partição
C) Tabelas globais com réplica em uma segunda região
D) Leituras fortemente consistentes em todas as chamadas

## 31 (marque 1)
Uma operadora quer descobrir anéis de fraude: contas ligadas por telefones, endereços e cartões em comum, com até seis níveis de relação. Em SQL, as autojunções ficaram lentas demais. Qual banco é projetado para esse padrão de acesso?
A) Amazon OpenSearch Service, com um documento para cada conta
B) Amazon Redshift, com a tabela de contas distribuída pela chave da conta
C) Amazon DynamoDB, com uma varredura paralela a cada nível de relação
D) Amazon Neptune, com contas e atributos modelados como vértices e arestas

## 32 (marque 1)
A central de suporte precisa procurar trechos de texto livre em bilhões de linhas de log, com relevância, filtros por campo e agregações quase em tempo real em painéis. Qual armazenamento atende melhor?
A) Amazon OpenSearch Service, com índices separados por período
B) Amazon RDS para MySQL, com filtros `LIKE` na coluna de mensagem
C) Amazon S3 Glacier Flexible Retrieval, com restauração sob demanda
D) Amazon DynamoDB, com a mensagem de log como chave de ordenação

## 33 (marque 1)
O data warehouse central no Redshift RA3 tem tabelas que outras quatro áreas precisam consultar, cada uma com seu próprio grupo Redshift Serverless e orçamento. Os dados devem ser os atuais, sem cópias e sem disputar computação. Qual recurso usar?
A) `UNLOAD` para o S3 e `COPY` em cada área
B) Compartilhamento de dados do Redshift
C) Restauração diária de snapshots em cada área
D) Filas de WLM no cluster central para cada área

## 34 (marque 1)
Um bucket recebe arquivos JSON de várias origens, em pastas por data, e ninguém documentou as colunas. A equipe quer consultar tudo no Athena logo e com o mínimo de trabalho manual. Qual é o primeiro passo?
A) Escrever instruções `CREATE EXTERNAL TABLE` a partir de amostras
B) Criar um registro no Glue Schema Registry para cada pasta
C) Executar um crawler do AWS Glue sobre os prefixos do bucket
D) Ativar o S3 Inventory para listar as colunas dos arquivos

## 35 (marque 1)
Vários clusters EMR transitórios e o Athena precisam enxergar as mesmas tabelas Hive. Hoje cada cluster cria um metastore local, que se perde quando ele termina. Qual solução tem a menor carga operacional?
A) Hospedar o metastore em um banco RDS para MySQL compartilhado entre todos os clusters
B) Manter ligado um cluster EMR exclusivo que hospede o metastore para os demais clusters
C) Configurar o Hive e o Spark do EMR para usar o AWS Glue Data Catalog como metastore
D) Exportar o metastore local para o S3 ao fim do lote e importar no início do lote seguinte

## 36 (marque 1)
Um processo grava pastas novas no padrão `dt=2026-05-01/` em uma tabela Hive já existente. As consultas no Athena não mostram os dias recentes, embora os arquivos estejam no S3. Qual comando pontual sincroniza todas as partições que faltam?
A) `OPTIMIZE eventos REWRITE DATA USING BIN_PACK`
B) `MSCK REPAIR TABLE eventos`
C) `ALTER TABLE eventos SET LOCATION 's3://BUCKET/eventos/'`
D) `ANALYZE TABLE eventos COMPUTE STATISTICS`

## 37 (marque 1)
Uma tabela no Athena tem partições por hora e dispositivo, já somando milhões. O planejamento das consultas demora por causa da busca de partições no catálogo, e os valores seguem um padrão previsível. O que elimina essa busca e a manutenção das partições?
A) Projeção de partições, definida nas propriedades da tabela
B) Reparo com `MSCK REPAIR TABLE` antes de cada consulta
C) Crawler do Glue executado de hora em hora sobre o bucket
D) Reuso de resultados do Athena no grupo de trabalho

## 38 (marque 1)
Os arquivos chegam em caminhos como `s3://lago/logs/2026/05/01/`, sem `chave=valor`. A tabela do Athena é particionada por `dt`, e `MSCK REPAIR TABLE` não encontra nada. Como registrar a partição de um dia no fim da carga?
A) Executar `REFRESH TABLE logs` para que o Athena releia a lista de pastas do bucket
B) Executar `MSCK REPAIR TABLE logs` de novo, com o nome do banco de dados e do catálogo explícitos
C) Executar `ALTER TABLE logs ADD IF NOT EXISTS PARTITION` com o valor de `dt` e o `LOCATION` da pasta
D) Executar `ALTER TABLE logs ADD COLUMNS` com `dt` e recarregar os arquivos do dia

## 39 (marque 1)
Um job Spark do AWS Glue grava partições novas a cada hora. Logo depois, a equipe roda um crawler só para que o Athena veja os dados. Como registrar as partições no próprio job e dispensar o crawler?
A) Criar um índice de partição na tabela para que as novas pastas sejam lidas
B) Aumentar o número de workers para que o crawler termine em menos tempo
C) Gravar pelo catálogo com `enableUpdateCatalog` ativo e as `partitionKeys` definidas
D) Ativar os job bookmarks e gravar com `partitionBy` do Spark direto no S3

## 40 (marque 2)
Um crawler do Glue lista um bucket com 80 milhões de objetos todo dia para achar os poucos milhares que mudaram, e a execução demora horas. A equipe quer que ele examine apenas o que mudou, inclusive exclusões. O que configurar? Escolha duas.
A) Divisão do crawler atual em dez, um por grupo de prefixos
B) Classificador personalizado para o formato dos arquivos novos
C) Política de novo rastreamento do crawler em modo de eventos do S3
D) Notificações de criação e remoção do bucket enviadas a uma fila do SQS
E) Amostragem de um único arquivo por pasta em todo o bucket

## 41 (marque 1)
Um crawler criou 900 tabelas em vez de uma. As pastas do prefixo `vendas/` têm o mesmo formato e colunas quase iguais, com pequenas diferenças entre lojas. Como fazer o crawler gerar uma única tabela?
A) Trocar o agendamento do crawler de diário para sob demanda
B) Mudar a política de exclusão do crawler para registrar em log
C) Ativar a opção de criar um único esquema para cada caminho do S3
D) Aumentar o limite de tabelas do banco de dados no Data Catalog

## 42 (marque 1)
Um crawler classifica como `UNKNOWN` os logs de uma aplicação interna, em que cada linha segue um padrão próprio de texto. Os arquivos não podem mudar. O que fazer para o crawler criar as colunas corretas?
A) Criar uma conexão JDBC apontando para o prefixo dos arquivos
B) Aumentar as DPUs do crawler para ele ler mais linhas
C) Criar um classificador personalizado com um padrão grok
D) Renomear os arquivos com a extensão `.csv` antes do crawler

## 43 (marque 2)
A equipe precisa catalogar tabelas de um RDS para PostgreSQL em sub-rede privada com um crawler do AWS Glue. O bucket do lago também é usado pelos jobs dessa conexão, e a VPC não tem saída para a internet. Quais itens são necessários? Escolha duas.
A) Uma conexão JDBC do Glue com a VPC, a sub-rede e o grupo de segurança que alcança o banco
B) Um endpoint de gateway do S3 associado à tabela de rotas dessa sub-rede
C) Um cluster EMR na mesma sub-rede para servir de ponte entre o Glue e o banco
D) Um endereço IP público no banco, liberado para os intervalos de IP do Glue
E) Uma réplica do banco em outra região para que o crawler não leia a principal

## 44 (marque 2)
Uma tabela Hive do Glue Data Catalog tem 600 mil partições por país, categoria e dia. As consultas do Athena filtram sempre por país e categoria com igualdade, mas perdem tempo carregando a lista completa de partições. O que fazer? Escolha duas.
A) Definir `partition_filtering.enabled` como `true` nas propriedades da tabela
B) Criar uma cópia da tabela sem partições em outro banco do catálogo
C) Criar um crawler por país, todos alimentando a mesma tabela do catálogo
D) Criar um índice de partição com as chaves país e categoria, nessa ordem
E) Aplicar um classificador personalizado aos arquivos de cada categoria

## 45 (marque 2)
Analistas de negócio não entendem nomes técnicos como `tb_cli_v3` nem sabem a quem pedir acesso. A empresa já usa o Glue Data Catalog e vai adotar o Amazon SageMaker Catalog. Quais recursos dele tratam esses dois problemas? Escolha duas.
A) Classificador personalizado, com um padrão grok para cada tabela
B) Glossário de negócio, com termos associados aos ativos publicados
C) Projeção de partições, com intervalos definidos em cada tabela
D) Pedido de assinatura, avaliado pelo projeto que é dono do ativo
E) Histórico de versões do esquema, com a comparação entre elas

## 46 (marque 1)
No Amazon SageMaker Catalog, o time de vendas quer entregar duas tabelas do Glue e uma do Redshift como uma única oferta, que outros projetos encontrem e assinem com um só pedido. Qual recurso usar?
A) Um formulário de metadados obrigatório em cada um dos ativos
B) Um glossário de negócio com um termo para cada ativo do time
C) Um produto de dados publicado no catálogo com os ativos agrupados
D) Um projeto novo que tenha como membros todos os consumidores

## 47 (marque 1)
Um engenheiro precisa que o Redshift Spectrum consulte tabelas já descritas pelo AWS Glue, sem recriar as definições no cluster. O que executar no Redshift?
A) `CREATE EXTERNAL TABLE` para cada tabela já existente no Glue
B) `COPY` das tabelas usando o nome do banco do Glue como origem
C) `CREATE EXTERNAL SCHEMA` com `FROM DATA CATALOG` e uma função IAM
D) `CREATE DATASHARE` tendo como produtor o banco do Glue

## 48 (marque 1)
Uma consulta no Athena falha com `HIVE_PARTITION_SCHEMA_MISMATCH`: partições antigas têm uma coluna como `int`, e a tabela já a define como `bigint`. As colunas vêm de um crawler. Que ajuste evita que isso se repita?
A) Configurar o crawler para apagar do catálogo as tabelas cujos objetos sumiram do bucket
B) Configurar o crawler para atualizar todas as partições com os metadados da tabela
C) Aumentar o tempo limite de consulta do grupo de trabalho usado pelos analistas
D) Converter os nomes das colunas para minúsculas antes de executar o crawler

## 49 (marque 1)
Um engenheiro corrigiu manualmente tipos e comentários de uma tabela no Data Catalog. Na execução seguinte, o crawler desfez as correções. Ele quer continuar recebendo as colunas novas, sem alterar as existentes. O que configurar?
A) A opção do crawler de marcar a tabela como obsoleta
B) A opção do crawler de rastrear só as pastas novas
C) A opção do crawler de apenas adicionar colunas novas
D) A opção do crawler de ignorar a mudança no catálogo

## 50 (marque 1)
Um crawler sobre `s3://lago/vendas/` cria tabelas com lixo porque lê também arquivos `.tmp` e a pasta `_erros/`. Os produtores não podem mudar os caminhos. Como evitar isso com menos esforço?
A) Definir padrões de exclusão no alvo S3 do crawler
B) Apagar as tabelas erradas depois de cada execução
C) Criar um classificador CSV que aceite qualquer separador
D) Copiar os arquivos válidos para outro bucket todo dia

## 51 (marque 1)
Consultas do Athena com várias junções sobre tabelas do Glue escolhem uma ordem de junção ruim. As tabelas têm bom particionamento e estão em Parquet. Que ação no catálogo ajuda o otimizador baseado em custo?
A) Gerar estatísticas de coluna para as tabelas no Data Catalog
B) Registrar as mesmas tabelas em um segundo banco do catálogo
C) Adicionar comentários em cada coluna usada nas junções
D) Gerar uma nova versão do esquema das tabelas no Data Catalog

## 52 (marque 1)
Um analista precisa juntar, em uma única consulta SQL do Athena, tabelas do lago no S3 com uma tabela do DynamoDB. Não deve haver exportação de dados. Como expor o DynamoDB ao Athena?
A) Criar um crawler do Glue para o DynamoDB e consultar a tabela gerada
B) Exportar a tabela do DynamoDB para o S3 e criar uma tabela externa
C) Criar um esquema externo do Redshift que aponte para o DynamoDB
D) Criar uma fonte de dados com o conector do Athena para o DynamoDB

## 53 (marque 1)
Tabelas são apagadas do S3 pelas equipes, mas continuam no Glue Data Catalog e quebram consultas. A empresa quer que o crawler sinalize essas tabelas sem removê-las do catálogo, para revisão. Qual comportamento de exclusão escolher?
A) Apagar tabelas e partições do catálogo
B) Marcar a tabela como obsoleta no catálogo
C) Ignorar a mudança e só registrar em log
D) Recriar a tabela vazia no mesmo caminho

## 54 (marque 2)
Uma migração trouxe para o S3 uma tabela Apache Iceberg completa, com pastas de dados e de metadados. O Athena precisa consultá-la com seu histórico, sem reescrever os arquivos. Quais caminhos a colocam no Glue Data Catalog? Escolha duas.
A) Executar um crawler do Glue com alvo do tipo Iceberg no caminho da tabela
B) Chamar o procedimento `register_table` do Iceberg no Spark com o arquivo de metadados
C) Executar `MSCK REPAIR TABLE` no caminho da pasta de metadados da tabela
D) Executar um `CTAS` no Athena que leia os Parquet da pasta de dados
E) Criar uma tabela Hive externa em Parquet sobre a pasta de dados

## 55 (marque 1)
Um catálogo no Amazon SageMaker Catalog já tem 2.000 tabelas importadas do Glue, quase todas sem descrição. O curador quer um rascunho de nomes e descrições de negócio para revisar, em vez de escrever do zero. O que usar?
A) A importação das tabelas outra vez, com uma nova fonte de dados do Glue
B) As regras de qualidade do Glue Data Quality, avaliadas em cada tabela
C) As recomendações de metadados geradas por IA, revisadas antes de publicar
D) Os classificadores personalizados do crawler, aplicados às 2.000 tabelas

## 56 (marque 1)
Uma carga noturna coloca 2 bilhões de linhas em uma tabela de preparação do Redshift e depois usa `INSERT INTO ... SELECT` para levá-las à tabela final, de estrutura idêntica. A cópia demora e dobra o espaço usado. A tabela de preparação pode ficar vazia no fim. O que usar?
A) `CREATE TABLE final AS SELECT * FROM preparacao`
B) `ALTER TABLE final APPEND FROM preparacao`
C) `UNLOAD` da preparação seguido de `COPY` para a final
D) `CREATE VIEW final AS SELECT * FROM preparacao`

## 57 (marque 1)
Um cluster Redshift em `sa-east-1` precisa carregar arquivos CSV que um parceiro mantém em um bucket em `us-east-1`. A função IAM já tem acesso, mas o `COPY` falha dizendo que o bucket deve ser acessado por outro endpoint. Como corrigir com menos esforço?
A) Adicionar `REGION 'us-east-1'` ao comando `COPY`
B) Adicionar `ACCEPTINVCHARS` ao comando `COPY`
C) Recriar o cluster em `us-east-1`, perto do bucket
D) Tornar o bucket do parceiro público para leitura

## 58 (marque 1)
A empresa vai mover do Redshift para o S3 os pedidos com mais de três anos. O Athena vai consultá-los sempre por ano e mês, e o custo por consulta deve ser baixo. Como descarregar?
A) `COPY` da tabela com destino a um prefixo do S3 para cada mês
B) Snapshot manual do cluster, gravado em um bucket próprio para o Athena
C) `UNLOAD` com `FORMAT AS PARQUET` e `PARTITION BY (ano, mes)`
D) `UNLOAD` com `CSV` e `PARALLEL OFF` para gerar o menor número de arquivos

## 59 (marque 1)
Um parceiro só aceita um único arquivo CSV com cabeçalho, de cerca de 2 GB, gerado a partir de uma consulta no Redshift. O `UNLOAD` atual cria dezenas de arquivos. Qual opção muda isso?
A) `MANIFEST`, com `HEADER` e `CSV`
B) `PARALLEL OFF`, com `HEADER` e `CSV`
C) `MAXFILESIZE 6 GB`, com `HEADER` e `CSV`
D) `ALLOWOVERWRITE`, com `HEADER` e `CSV`

## 60 (marque 2)
Uma equipe ajusta um índice HNSW no `pgvector` e quer entender o efeito de cada parâmetro antes de mexer na produção. Quais afirmações estão corretas? Escolha duas.
A) Aumentar `hnsw.ef_search` tende a elevar a revocação e a latência da consulta
B) Aumentar `m` tende a elevar a revocação e o uso de memória do índice
C) Alterar `hnsw.ef_search` exige recriar o índice para que tenha efeito
D) Aumentar `ef_construction` altera a revocação sem afetar o tempo de construção
E) Alterar `m` tem efeito imediato em um índice que já está construído

## 61 (marque 1)
Relatórios no S3 são muito lidos no primeiro mês, raramente entre o segundo e o sexto e quase nunca depois. A partir do sexto mês, a empresa aceita esperar 12 horas pela leitura e quer o menor custo até apagar tudo em sete anos. Qual regra de ciclo de vida atende?
A) One Zone-IA aos 7 dias, Glacier Flexible Retrieval aos 30 e expiração em sete anos
B) Glacier Deep Archive aos 30 dias e expiração em sete anos
C) Standard-IA aos 30 dias, sem outra transição, e expiração em sete anos
D) Standard-IA aos 30 dias, Glacier Deep Archive aos 180 e expiração em sete anos

## 62 (marque 1)
Imagens médicas são abertas em média uma vez por trimestre, mas, quando o médico pede, a imagem precisa aparecer em milissegundos. Os arquivos ficam guardados por anos. Qual classe do S3 tem o menor custo para esse perfil?
A) S3 Glacier Instant Retrieval
B) S3 Standard-IA
C) S3 Glacier Flexible Retrieval
D) S3 Glacier Deep Archive

## 63 (marque 1)
Um data lake recebe conjuntos de dados de dezenas de equipes. Ninguém sabe prever quais serão lidos: alguns esfriam e voltam a ser muito usados meses depois. A empresa quer economizar sem cobrança por recuperação e sem manter regras por prefixo. O que usar?
A) S3 Standard-IA
B) S3 One Zone-IA
C) S3 Standard
D) S3 Intelligent-Tiering

## 64 (marque 1)
Uma regra nova de ciclo de vida deveria mover para o Glacier Flexible Retrieval bilhões de JSON de 10 KB, mas nada foi transferido. Os objetos já passaram da idade definida. Qual é a causa e a melhor solução de custo?
A) Objetos no Glacier exigem bucket próprio; vale replicá-los para outro bucket com essa classe
B) Objetos JSON não são aceitos no Glacier; vale convertê-los para Parquet e deixar a regra como está
C) Objetos sem versionamento não mudam de classe; vale ativar o versionamento e esperar a próxima execução
D) Objetos abaixo de 128 KB não são transferidos por padrão; vale agrupá-los em arquivos maiores antes de arquivar

## 65 (marque 1)
No mesmo bucket e nos mesmos prefixos convivem arquivos temporários, que devem sumir em 7 dias, e definitivos, que devem ficar. Os nomes não seguem padrão, mas o job que grava pode ser alterado. Como automatizar a exclusão?
A) Expirar o bucket inteiro em 7 dias e copiar os definitivos toda semana
B) Marcar os temporários com uma etiqueta e expirar por ela no ciclo de vida
C) Ativar o versionamento e expirar apenas as versões não atuais em 7 dias
D) Mover os temporários para o One Zone-IA por uma regra de 7 dias

## 66 (marque 1)
Um bucket com versionamento guarda um arquivo de 50 GB sobrescrito toda hora. O custo cresce sem parar, embora só exista um objeto visível. A empresa quer poder voltar até três dias. O que configurar?
A) Replicação do bucket para outro com classe mais barata
B) Expiração do objeto atual após três dias no ciclo de vida
C) Expiração de versões não atuais após três dias no ciclo de vida
D) Suspensão do versionamento no bucket a partir de agora

## 67 (marque 2)
Uma auditoria de custos num bucket versionado achou partes de uploads multipart abandonados e milhares de marcadores de exclusão sem nenhuma versão por baixo. Que ações de ciclo de vida limpam os dois casos? Escolha duas.
A) `NoncurrentVersionTransition` para o Glacier Deep Archive
B) `AbortIncompleteMultipartUpload` com um prazo em dias
C) `ExpiredObjectDeleteMarker` com o valor verdadeiro
D) `Expiration` com uma data fixa para os objetos atuais
E) `Transition` para o S3 Intelligent-Tiering no dia zero

## 68 (marque 1)
Um script apagou por engano um prefixo de um bucket com versionamento ativo, sem informar identificadores de versão. Qual é a forma mais direta de recuperar os objetos?
A) Desativar e reativar o versionamento do bucket
B) Remover os marcadores de exclusão dos objetos
C) Restaurar os objetos com `restore-object`
D) Abrir um chamado para o AWS Support restaurar o bucket

## 69 (marque 1)
Uma tabela do DynamoDB guarda sessões que perdem o valor depois de 24 horas. Hoje um job diário faz `Scan` e apaga itens, consumindo muita capacidade. Um atraso na exclusão não é problema. O que usar?
A) Um índice secundário global por data para o job apagar só os itens vencidos
B) Time to Live em um atributo de texto com a data de expiração em ISO 8601
C) Time to Live em um atributo numérico com a data de expiração em segundos
D) Uma tabela nova por hora, com cópia das sessões ainda ativas entre elas

## 70 (marque 1)
Uma tabela do DynamoDB usa TTL para expirar cupons. Clientes relatam que cupons vencidos há algumas horas ainda aparecem nas consultas. O que explica isso e como corrigir?
A) O TTL não atua nos índices secundários; apague e recrie os índices todos os dias
B) O TTL só age em tabelas provisionadas; mude o modo de capacidade para que ele passe a apagar
C) A exclusão pelo TTL pode levar dias; filtre os vencidos com uma expressão de filtro na consulta
D) As leituras estão com consistência eventual; use leitura fortemente consistente nas consultas

## 71 (marque 2)
Itens expirados por TTL no DynamoDB devem ser arquivados no S3 por uma função Lambda. Exclusões feitas pelos usuários não devem ser arquivadas nem acionar a função. Quais configurações são necessárias? Escolha duas.
A) Filtro de eventos do Lambda que aceite só exclusões do serviço DynamoDB
B) Exportação diária da tabela para o S3, comparada com a do dia anterior
C) Recuperação pontual ativa na tabela com a janela máxima de retenção
D) DynamoDB Streams na tabela com o tipo de exibição de imagem antiga
E) DynamoDB Streams na tabela com o tipo de exibição só das chaves

## 72 (marque 2)
Um cliente pediu a eliminação dos seus dados pessoais de uma tabela Apache Iceberg, em um bucket S3 com versionamento. A equipe já rodou `DELETE` no Athena, e a consulta não mostra mais as linhas. O que falta para que os dados deixem mesmo de existir? Escolha duas.
A) Expirar os snapshots da tabela anteriores à exclusão
B) Eliminar as versões não atuais dos arquivos removidos
C) Converter a partição do cliente para outra classe do S3
D) Renomear a tabela para impedir a viagem no tempo
E) Executar novamente o crawler que cataloga a tabela

## 73 (marque 1)
Por exigência legal, um objeto precisa ser eliminado de forma definitiva de um bucket com versionamento. Não há Object Lock nem replicação. Um `delete-object` simples foi feito, mas a auditoria ainda conseguiu baixar o conteúdo. Como concluir a eliminação?
A) Suspender o versionamento do bucket e esperar a limpeza automática
B) Apagar o objeto mais uma vez, agora com a função de administrador
C) Apagar cada versão do objeto informando o respectivo `versionId`
D) Mover o prefixo para o Glacier Deep Archive com o ciclo de vida

## 74 (marque 1)
Registros de operações financeiras devem ficar sete anos no S3 sem que ninguém, nem o usuário raiz, possa apagá-los ou encurtar o prazo. Qual configuração cumpre a regra?
A) Regra de ciclo de vida que expira os objetos só depois de sete anos
B) S3 Object Lock em modo de conformidade com retenção de sete anos
C) S3 Object Lock em modo de governança com retenção de sete anos
D) Versionamento com exclusão por MFA ativada pelo usuário raiz

## 75 (marque 2)
O data lake no S3 precisa de uma cópia em outra região para recuperação de desastres. A norma pede que os objetos novos cheguem em até 15 minutos, com acompanhamento por métricas. O que configurar? Escolha duas.
A) Regra entre regiões com o controle de tempo de replicação
B) Versionamento ativo no bucket de origem e no de destino
C) Aceleração de transferência ativa no bucket de origem
D) Regra na mesma região com o controle de tempo de replicação
E) Tarefa diária do S3 Batch Operations entre os dois buckets

## 76 (marque 1)
Um cluster Redshift provisionado deve poder ser recriado em outra região após um desastre, com perda de até algumas horas de dados. A empresa não quer pagar por um segundo cluster ligado. Qual é a solução mais simples?
A) Ativar a cópia automática de snapshots para a segunda região
B) Aumentar para 35 dias a retenção dos snapshots automáticos
C) Ativar a implantação Multi-AZ do cluster na região atual
D) Manter um cluster idêntico na segunda região com cargas em dobro

## 77 (marque 1)
Uma versão com defeito corrompeu itens de uma tabela do DynamoDB às 14h32. A equipe quer o estado das 14h31 e precisa estar protegida contra isso a qualquer momento dos últimos 35 dias, sem agendar nada. Qual recurso deveria estar ativo?
A) Tabelas globais em duas regiões
B) Recuperação pontual (PITR)
C) DynamoDB Streams com imagem antiga
D) Backup sob demanda diário

## 78 (marque 1)
A política da empresa exige backups mensais de tabelas do DynamoDB e de volumes do RDS guardados por cinco anos, com regras centralizadas e cópia para outra conta. O que atende com menor esforço?
A) Uma função Lambda mensal que exporta as tabelas e os volumes para o S3 da outra conta
B) A recuperação pontual do DynamoDB e os backups automáticos do RDS com a retenção máxima
C) Tabelas globais do DynamoDB e réplicas de leitura do RDS mantidas na outra conta
D) Um plano do AWS Backup com retenção de cinco anos e cópia para o cofre da outra conta

## 79 (marque 1)
Uma tabela de eventos do Redshift guarda 24 meses. Todo mês, o `DELETE` do mês mais antigo leva horas e exige `VACUUM` depois. As consultas usam qualquer intervalo de datas. Que desenho torna o descarte quase imediato?
A) Uma tabela por mês sob uma visão `UNION ALL`, com `DROP TABLE` da mais antiga
B) Uma tabela única com `TRUNCATE` mensal e recarga dos 23 meses restantes
C) Uma visão materializada dos últimos 24 meses sobre a tabela completa
D) Uma tabela única com chave de distribuição na data e `DELETE` por mês

## 80 (marque 1)
Miniaturas geradas a partir de imagens originais são lidas poucas vezes por mês, precisam de acesso imediato e podem ser recriadas a qualquer momento. Os originais estão no S3 Standard. Qual classe reduz mais o custo das miniaturas, que têm cerca de 200 KB, sem prejuízo ao negócio?
A) S3 One Zone-IA
B) S3 Glacier Flexible Retrieval
C) S3 Standard-IA
D) S3 Express One Zone

## 81 (marque 1)
Uma investigação exige 300 TB guardados no S3 Glacier Deep Archive. O prazo para começar a análise é de quatro dias, e o orçamento é apertado. Como recuperar os dados?
A) Restaurar com o nível Bulk, usando o S3 Batch Operations
B) Restaurar com o nível Standard, usando o S3 Batch Operations
C) Restaurar com o nível Expedited, comprando capacidade provisionada
D) Mudar a classe para S3 Standard com uma regra de ciclo de vida

## 82 (marque 1)
No Redshift, as tabelas `pedidos` e `itens`, ambas com bilhões de linhas, são unidas quase sempre por `id_pedido`, que tem valores bem espalhados. O plano mostra `DS_BCAST_INNER`. Como reduzir a movimentação de dados entre os nós?
A) Definir o estilo `EVEN` para as duas tabelas da junção
B) Definir `id_pedido` como `SORTKEY` só na tabela `itens`
C) Definir `id_pedido` como `DISTKEY` nas duas tabelas
D) Definir o estilo `ALL` para as duas tabelas da junção

## 83 (marque 1)
Uma dimensão de lojas com 5 mil linhas muda uma vez por mês e é unida a cinco tabelas fato no Redshift, cada uma distribuída por uma chave diferente. Qual estilo de distribuição serve melhor à dimensão?
A) `ALL`, com uma cópia completa em cada nó
B) `KEY`, com a chave da tabela fato mais usada
C) `KEY`, com a data da última alteração da loja
D) `EVEN`, com as linhas em rodízio entre as fatias

## 84 (marque 1)
Uma tabela de cadastro do Redshift usa `estado` como `DISTKEY`. Uma fatia guarda 30% das linhas, e toda consulta espera por ela. Não há junção frequente por `estado`. Qual é a causa e a correção?
A) Excesso de fatias; reduzir o número de nós para que os estados se dividam melhor
B) Falta de ordenação; tornar `estado` a chave de ordenação e manter a mesma distribuição
C) Assimetria por chave de poucos valores; trocar por uma coluna de muitos valores usada em junções
D) Falta de compressão; aplicar ZSTD na coluna `estado` e manter a mesma distribuição

## 85 (marque 1)
Uma tabela de 20 bilhões de linhas no Redshift é consultada quase sempre com filtro de intervalo em `data_evento` e, às vezes, também por `tipo`. Qual desenho reduz mais a quantidade de blocos lidos?
A) Índice B-tree em `data_evento`, criado depois de cada carga
B) Chave de ordenação composta por `tipo` e `data_evento`, nessa ordem
C) Chave de ordenação composta por `data_evento` e `tipo`, nessa ordem
D) Chave de distribuição em `data_evento`, sem chave de ordenação

## 86 (marque 2)
Ao criar manualmente uma tabela grande no Redshift, o engenheiro quer escolher as codificações de compressão. Quais escolhas seguem as recomendações para reduzir espaço sem prejudicar a leitura? Escolha duas.
A) `ZSTD` nas colunas de texto variável, como descrições e comentários
B) `RAW` em todas as colunas, para que a leitura dispense a descompressão
C) `AZ64` nas colunas inteiras, decimais e de data que não são de ordenação
D) `BYTEDICT` nas colunas em que cada linha tem um valor diferente
E) `AZ64` nas colunas `VARCHAR` com texto livre de tamanho variável

## 87 (marque 1)
Um data warehouse precisa mostrar as vendas de cada época com a região a que o vendedor pertencia naquele momento, mesmo que ele mude depois. Como modelar a dimensão de vendedores?
A) Dimensão tipo 1, com uma linha por vendedor e a região atualizada no lugar
B) Dimensão tipo 3, com uma coluna para a região atual e outra para a anterior
C) Dimensão tipo 2, com uma linha por versão, chave substituta e datas de vigência
D) Dimensão tipo 0, com a região original mantida para sempre

## 88 (marque 1)
Um fornecedor envia eventos JSON com campos aninhados que aparecem e somem a cada semana. Cada mudança quebra a carga no Redshift, que tem uma coluna por campo. Os analistas usam SQL. Como absorver as mudanças sem alterar a tabela toda vez?
A) Rejeitar os eventos com campos novos por meio de `MAXERROR`
B) Guardar o documento em uma coluna `SUPER` e consultar com PartiQL
C) Recriar a tabela por `CTAS` sempre que um campo novo aparecer
D) Criar 200 colunas `VARCHAR` de reserva para os campos que surgirem

## 89 (marque 1)
Produtores do Amazon MSK publicam eventos Avro com esquema no AWS Glue Schema Registry. Os consumidores são atualizados primeiro e, já na versão nova, precisam ler também os eventos gravados com a versão anterior. Qual modo de compatibilidade definir?
A) `DISABLED`, que impede o registro de novas versões do esquema
B) `FORWARD`, que permite adicionar campos e apagar campos opcionais
C) `NONE`, que aceita qualquer alteração entre uma versão e outra
D) `BACKWARD`, que permite apagar campos e adicionar campos opcionais

## 90 (marque 1)
Uma empresa vai migrar um Oracle com centenas de procedimentos armazenados para o Aurora PostgreSQL. Antes de aprovar o projeto, quer saber quanto do código converte sozinho e, depois, gerar o esquema de destino, sem instalar ferramenta local. O que usar?
A) O DMS Schema Conversion, com o relatório de avaliação e a conversão no console
B) Uma tarefa de carga completa do AWS DMS, com a criação automática das tabelas
C) Um snapshot do Oracle restaurado em um cluster do Aurora PostgreSQL
D) Um crawler do AWS Glue no Oracle, com exportação do esquema do catálogo

## 91 (marque 1)
Um aplicativo no DynamoDB lista os pedidos de um cliente por status e do mais recente ao mais antigo, como os `ENVIADO` de maio. A tabela tem `id_cliente` como chave de partição. Que chave de ordenação resolve isso em uma única consulta?
A) Um identificador aleatório `UUID`, com filtro por status e data
B) O `STATUS` do pedido, com a data em um atributo comum
C) A `DATA` do pedido, com filtro por status em cada consulta
D) Um valor composto `STATUS#DATA`, consultado com `begins_with`

## 92 (marque 1)
Uma tabela do DynamoDB para uma votação ao vivo usa `id_candidato` como chave de partição. Um candidato recebe quase todos os votos, e as gravações nele são limitadas, embora sobre capacidade na tabela. Como redesenhar a chave?
A) Acrescentar um sufixo calculado à chave de partição e somar as partes na leitura
B) Acrescentar uma chave de ordenação com o horário e manter a mesma chave de partição
C) Criar um índice secundário global com o horário e manter a mesma chave na tabela
D) Trocar para capacidade sob demanda e manter a mesma chave de partição

## 93 (marque 1)
Uma tabela do DynamoDB em produção tem `id_pedido` como chave de partição. Surgiu a necessidade de buscar pedidos por `email_cliente`, com poucos segundos de defasagem aceitos. O que criar?
A) Um filtro por `email_cliente` em uma operação de `Scan` paralela
B) Um índice secundário local com `email_cliente` como chave de ordenação
C) Uma réplica por tabela global que tenha `email_cliente` como chave
D) Um índice secundário global com `email_cliente` como chave de partição

## 94 (marque 1)
Uma tabela do DynamoDB tem 500 milhões de pedidos, dos quais uns 2 mil estão pendentes de revisão. Um painel lista só esses, a cada minuto. Como fazer isso com o menor custo de leitura e de índice?
A) Um índice global sobre o atributo de status, presente em todos os pedidos
B) Um índice global esparso sobre um atributo que só existe nos pedidos pendentes
C) Uma exportação da tabela para o S3 a cada minuto, consultada pelo Athena
D) Uma operação de `Scan` com filtro de status e leitura paralela por segmentos

## 95 (marque 1)
Um sistema grava no DynamoDB fichas com um laudo em PDF de até 5 MB, e a gravação falha pelo tamanho do item. A leitura da ficha deve continuar rápida, e o laudo é aberto só de vez em quando. Como modelar?
A) Pedir aumento da cota de tamanho do item da tabela ao AWS Support
B) Mover o laudo para um índice secundário local da mesma tabela
C) Dividir o laudo em vários itens de 400 KB com a mesma chave de partição
D) Guardar o laudo no S3 e manter na ficha apenas a chave do objeto

## 96 (marque 1)
Uma tabela do DynamoDB com itens de 8 KB e muitas gravações tem um índice global usado só para mostrar nome e preço. O índice projeta todos os atributos e responde por metade da conta. O que mudar?
A) Adicionar um segundo índice com nome e preço e manter o atual
B) Recriar o índice projetando apenas nome e preço, com `INCLUDE`
C) Recriar o índice projetando só as chaves, com `KEYS_ONLY`
D) Aumentar a capacidade de gravação do índice para reduzir a limitação

## 97 (marque 2)
Uma tabela Hive no S3 tem milhões de arquivos JSON de 50 KB. As consultas do Athena usam poucas colunas, demoram e custam caro. Quais mudanças de armazenamento trazem mais ganho? Escolha duas.
A) Transferir os arquivos atuais para o S3 Standard-IA
B) Juntar os arquivos em outros maiores, de 128 MB ou mais
C) Criar uma partição própria para cada arquivo de origem
D) Converter os dados para Parquet com compressão Snappy
E) Compactar cada um dos arquivos JSON atuais com GZIP

## 98 (marque 1)
Uma tabela de 200 GB por ano no data lake foi particionada por ano, mês, dia, hora e `id_cliente`. Cada partição ficou com arquivos de poucos KB. Quase todas as consultas filtram por dia. Qual é o melhor esquema de partição?
A) Particionar só por `id_cliente` e ordenar os dados por dia dentro dos arquivos
B) Remover todas as partições e deixar os arquivos em um só prefixo
C) Manter as cinco colunas de partição e criar mais índices no catálogo
D) Particionar só por dia e ordenar os dados por `id_cliente` dentro dos arquivos

## 99 (marque 1)
Uma tabela Apache Iceberg particionada por mês cresceu dez vezes, e agora seria melhor particionar por dia. São centenas de TB, e a empresa não quer regravar o histórico nem mudar as consultas, que filtram por `data_evento`. O que fazer?
A) Renomear as pastas do mês no S3 para que fiquem separadas por dia
B) Criar uma nova tabela por dia e copiar todo o histórico com um `CTAS`
C) Adicionar uma coluna `dia` e pedir que as consultas também a filtrem
D) Alterar a especificação de partição da tabela para o dia de `data_evento`

## 100 (marque 1)
Uma tabela Hive em Parquet teve a coluna `vlr` renomeada para `valor` no catálogo, e os dados antigos passaram a vir nulos no Athena. A equipe terá outras mudanças assim. Que formato de tabela evita o problema e por quê?
A) Tabela Hive em Avro, porque o formato por linha ignora os nomes das colunas
B) Tabela Hive em Parquet com GZIP, porque a compressão guarda os nomes antigos
C) Tabela Hive em CSV, porque a leitura por nome aceita qualquer cabeçalho novo
D) Apache Iceberg, porque identifica cada coluna por um ID interno e não pelo nome

## 101 (marque 1)
Uma empresa vai trocar um data warehouse Teradata local pelo Amazon Redshift. Precisa converter esquemas, scripts BTEQ e SQL e extrair dezenas de TB direto do Teradata para o S3 em paralelo. Qual ferramenta cobre as duas partes?
A) O AWS DataSync, com um agente instalado na rede do data warehouse
B) O DMS Schema Conversion, com uma tarefa de carga completa do AWS DMS
C) O AWS Glue Data Catalog, com crawlers JDBC para copiar o esquema
D) O AWS Schema Conversion Tool, com seus agentes de extração de dados

## 102 (marque 1)
Um indicador saiu errado, e a equipe quer ver, em um grafo, por quais tabelas e jobs ele passou desde a origem, até o nível de coluna, junto com os ativos do catálogo de negócio. Os jobs do Glue e do Spark já emitem eventos OpenLineage. O que usar?
A) O grafo de um AWS Glue Workflow
B) A linhagem de dados do Amazon SageMaker Catalog
C) O histórico de eventos do AWS CloudTrail
D) O histórico de versões de tabela do Glue Data Catalog

## 103 (marque 1)
Um órgão regulador pergunta qual conjunto de dados, job de treinamento e artefato geraram o modelo que está hoje em um endpoint do SageMaker AI. Os treinos rodam em SageMaker Pipelines. Que recurso responde com menos trabalho extra?
A) O AWS Glue Data Quality
B) O AWS Glue Schema Registry
C) O Amazon S3 Inventory
D) O SageMaker ML Lineage Tracking

## 104 (marque 1)
Uma base de conhecimento usa vetores gerados por um modelo de embeddings antigo. A equipe passou a gerar o vetor das perguntas com um modelo novo, de mesma dimensão, e os resultados ficaram sem sentido, embora não haja erro. O que fazer?
A) Trocar a métrica de distância do índice de cosseno para euclidiana
B) Normalizar os vetores das perguntas para o comprimento um
C) Gerar de novo os vetores de todos os documentos com o modelo novo
D) Aumentar o número de resultados devolvidos em cada pergunta

## 105 (marque 1)
Uma base de conhecimento do Amazon Bedrock indexa manuais longos, com capítulos e seções. Trechos pequenos acham o ponto exato, mas as respostas ficam sem o contexto da seção. Qual estratégia de divisão equilibra precisão na busca e contexto na resposta?
A) Divisão de tamanho fixo, com trechos do tamanho de um capítulo inteiro
B) Sem divisão, com um único vetor para representar cada manual completo
C) Divisão hierárquica, com trechos filhos para a busca e trechos pais para o contexto
D) Divisão de tamanho fixo, com trechos mínimos e nenhuma sobreposição entre eles