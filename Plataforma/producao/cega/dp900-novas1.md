## 1 (marque 1)
Um sistema exporta eventos em um arquivo de texto no qual cada linha é um objeto JSON completo e independente. Qual é esse formato?
A) JSON Lines
B) XML com marcações
C) CSV com cabeçalho
D) Texto de largura fixa

## 2 (marque 1)
Arquivos Parquet de vendas estão em pastas separadas por ano e mês. Uma consulta filtra um único mês. Que vantagem essa organização traz?
A) Só a pasta do mês pedido precisa ser lida
B) As linhas repetidas são removidas na gravação
C) Os arquivos passam a aceitar transações ACID
D) O esquema deixa de ser guardado nos arquivos

## 3 (marque 1)
Um banco de dados instalado em uma VM do Azure precisa de um volume de blocos persistente para seus arquivos, usado só por essa máquina. Qual armazenamento é o indicado?
A) Disco temporário da máquina virtual
B) Armazenamento de Blobs do Azure
C) Disco gerenciado do Azure
D) Armazenamento de Tabelas do Azure

## 4 (marque 1)
Um site recebe pedidos em picos. Ele precisa guardar mensagens pequenas para que outro componente as processe depois, no seu próprio ritmo. Qual serviço do Armazenamento do Azure atende?
A) Armazenamento de Tabelas do Azure
B) Discos gerenciados do Azure
C) Armazenamento de Filas do Azure
D) Arquivos do Azure

## 5 (marque 1)
Uma equipe já trabalha no Microsoft Fabric e quer um banco para registrar os pedidos de um aplicativo, com os dados replicados automaticamente para o OneLake. O que deve criar?
A) Um modelo semântico do Power BI
B) Um eventhouse no Fabric
C) Um banco de dados SQL no Fabric
D) Um lakehouse no Fabric

## 6 (marque 1)
Um aplicativo de entregas guarda dados relacionais e precisa calcular distâncias e áreas usando a extensão PostGIS. Qual serviço gerenciado do Azure é o mais adequado?
A) Banco de Dados do Azure para PostgreSQL
B) Instância Gerenciada de SQL do Azure
C) Banco de Dados do Azure para MySQL
D) Armazenamento de Tabelas do Azure

## 7 (marque 2)
Quais dois serviços do Azure são indicados para dados não relacionais? Escolha duas.
A) Armazenamento de Blobs do Azure
B) Banco de Dados SQL do Azure
C) Instância Gerenciada de SQL do Azure
D) Azure Cosmos DB
E) Banco de Dados do Azure para MySQL

## 8 (marque 1)
Um banco relacional cresceu muito porque guarda as fotos dos produtos em colunas binárias. Os backups ficaram lentos e caros. Qual mudança é a mais recomendada?
A) Dividir cada foto em várias linhas da mesma tabela
B) Converter cada foto em texto dentro de uma coluna JSON
C) Mover o banco inteiro para o Armazenamento de Tabelas
D) Guardar as fotos em blobs e só o endereço na tabela

## 9 (marque 1)
Uma norma interna exige que todos os dados de clientes fiquem no Brasil. A empresa criará uma conta de armazenamento na região Sul do Brasil. Que opção de redundância respeita a norma?
A) Zona e geográfica combinadas (GZRS)
B) Redundância de zona (ZRS)
C) Redundância geográfica (GRS)
D) Geográfica com acesso de leitura (RA-GRS)

## 10 (marque 1)
Um arquivo jurídico deve ser guardado por dez anos e quase nunca será lido. Horas de espera para recuperá-lo são aceitáveis. Qual opção de armazenamento tem o menor custo?
A) Armazenamento de Blobs na camada de arquivo morto
B) Armazenamento de Blobs na camada fria
C) Azure Managed Redis
D) Armazenamento de Blobs na camada quente

## 11 (marque 1)
A transação A bloqueou a linha 1 e espera a linha 2. A transação B bloqueou a linha 2 e espera a linha 1. Como se chama essa situação?
A) Impasse (deadlock)
B) Leitura suja
C) Atualização em cascata
D) Falha de integridade referencial

## 12 (marque 1)
Uma equipe quer medir se o sistema de pedidos, que é transacional, suporta o movimento da Black Friday. Qual medida é a mais representativa?
A) Anos de histórico disponíveis para consulta
B) Transações concluídas por segundo
C) Quantidade de gráficos em cada relatório
D) Número de dimensões do modelo de vendas

## 13 (marque 1)
O data warehouse de uma empresa atende todas as áreas. O marketing quer um subconjunto menor, só com os dados e indicadores da sua área. Como se chama esse subconjunto?
A) Tabela de dimensão
B) Banco transacional
C) Data mart
D) Data lake

## 14 (marque 1)
Uma rede de farmácias usa o histórico de vendas para estimar quantas unidades de cada remédio serão vendidas no próximo mês. Que tipo de análise é essa?
A) Transacional
B) Diagnóstica
C) Preditiva
D) Descritiva

## 15 (marque 1)
Um aplicativo de relatórios só precisa ler três tabelas do banco. Que permissão o administrador de banco de dados deve conceder à conta usada por ele?
A) A conta pessoal do administrador
B) Função de proprietário do banco
C) Apenas leitura nas três tabelas
D) Leitura e escrita em todo o banco

## 16 (marque 1)
Um auditor pergunta de quais sistemas veio um número do lakehouse e por quais transformações ele passou. O engenheiro de dados mantém essa informação. Como ela se chama?
A) Cardinalidade dos dados
B) Normalização dos dados
C) Compactação dos dados
D) Linhagem dos dados

## 17 (marque 1)
A direção aceita perder no máximo 15 minutos de dados se o SQL Server instalado na empresa falhar. Como o administrador deve planejar os backups desse banco?
A) Uma cópia dos relatórios a cada 15 minutos
B) Backups do log a cada 15 minutos ou menos
C) Um backup completo por noite, sem outros
D) Um backup completo por semana e outro por mês

## 18 (marque 1)
Dois relatórios mostram totais diferentes de clientes ativos, porque cada um conta de um jeito. O que o analista de dados deve fazer primeiro?
A) Aumentar a frequência de atualização dos dados
B) Exibir a média entre os dois totais encontrados
C) Combinar com o negócio uma definição única
D) Trocar os gráficos por tabelas nos dois relatórios

## 19 (marque 2)
Quais duas afirmações sobre índices não clusterizados no SQL Server estão corretas? Escolha duas.
A) Definem a ordem física de armazenamento da tabela
B) Uma mesma tabela pode ter vários deles
C) Impedem a gravação de valores nulos nas colunas
D) Ficam em uma estrutura separada das linhas da tabela
E) Substituem a chave estrangeira entre duas tabelas

## 20 (marque 1)
Uma empresa quer poder restaurar um Banco de Dados SQL do Azure para qualquer instante dos últimos 30 dias. O banco, da camada Uso Geral, está com a configuração padrão. O que deve mudar?
A) A redundância do backup, para geográfica
B) A retenção de longo prazo, para 30 dias
C) A retenção de curto prazo, para 30 dias
D) Nada, pois o padrão já guarda 35 dias

## 21 (marque 1)
Um aplicativo sobrescreve com frequência os mesmos blobs. A empresa quer que o serviço guarde sozinho o conteúdo anterior a cada alteração. Qual recurso deve ser habilitado?
A) Camada de acesso esporádica
B) Controle de versão de blobs
C) Assinatura de acesso compartilhado
D) Redundância geográfica da conta

## 22 (marque 1)
No Azure Cosmos DB, um usuário que altera o próprio perfil deve ver a mudança na leitura seguinte. Outros usuários podem vê-la com pequeno atraso. Qual nível de consistência, padrão das contas, atende?
A) Forte
B) Sessão
C) Prefixo consistente
D) Eventual

## 23 (marque 1)
Um aplicativo usa drivers e consultas do MongoDB. A empresa já decidiu adotar o Azure Cosmos DB e quer o mínimo de mudanças no código. Qual API deve escolher?
A) API para NoSQL
B) API para Apache Gremlin
C) API para MongoDB
D) API para Tabela

## 24 (marque 1)
Um aplicativo já conhece o ID e a chave de partição de um item pequeno no Azure Cosmos DB para NoSQL. Como obter esse item com o menor consumo de RUs?
A) Com uma leitura pontual por ID e chave de partição
B) Com uma consulta que filtra o ID, sem a chave de partição
C) Com uma consulta em todas as partições do contêiner
D) Com a leitura de todos os itens e um filtro no aplicativo

## 25 (marque 1)
Uma equipe esquece ligados os clusters interativos do Azure Databricks durante a noite e paga por computação ociosa. Que configuração resolve isso com menos esforço?
A) O encerramento automático por inatividade
B) O aumento do número mínimo de workers
C) A gravação das tabelas em formato Parquet
D) A troca da linguagem dos notebooks para SQL

## 26 (marque 1)
No Azure Databricks, três notebooks devem rodar toda madrugada, um depois do outro, com aviso em caso de falha. Que recurso da própria plataforma agenda e coordena essa execução?
A) Lakeflow Jobs
B) Unity Catalog
C) Delta Lake
D) MLflow

## 27 (marque 1)
Um consultor precisa ver os relatórios e o conteúdo de um workspace do Microsoft Fabric, sem criar nem alterar itens. Que função do workspace ele deve receber?
A) Contributor
B) Admin
C) Viewer
D) Member

## 28 (marque 1)
No Microsoft Fabric, Spark, T-SQL e Power BI conseguem ler a mesma tabela do OneLake sem que ela seja copiada para cada um. O que torna isso possível?
A) A exportação automática da tabela para arquivos CSV
B) O uso de um formato aberto comum, o Delta Parquet
C) A conversão da tabela em um banco OLTP normalizado
D) A execução dos três motores na mesma máquina virtual

## 29 (marque 1)
As vendas de um warehouse têm apenas a data de cada compra. A diretoria quer comparar trimestres fiscais, feriados e dias úteis. Qual é a melhor forma de oferecer esses agrupamentos?
A) Criar uma dimensão de datas ligada às vendas
B) Trocar a data da compra por um texto livre
C) Guardar só o total anual de vendas no fato
D) Gravar uma tabela de fatos para cada feriado

## 30 (marque 1)
No Microsoft Fabric, um processo diário deve copiar arquivos, executar um notebook e, por fim, atualizar o modelo semântico, nessa ordem. Que item coordena essas etapas?
A) Um pipeline do Data Factory
B) Um painel do Power BI
C) Um atalho do OneLake
D) Um SQL analytics endpoint

## 31 (marque 1)
Em um relatório do Power BI, o usuário quer clicar com o botão direito em um produto e abrir outra página já filtrada, com os detalhes dele. Que recurso o autor deve configurar?
A) Formatação condicional
B) Segurança em nível de linha
C) Drill-through
D) Atualização agendada