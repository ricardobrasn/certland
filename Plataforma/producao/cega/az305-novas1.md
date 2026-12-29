## 1 (marque 1)
A equipe de plataforma entregava assinaturas com rede, políticas e funções pelo Azure Blueprints, serviço em desativação, e precisa de substituto que gerencie o conjunto e impeça os times de alterá-lo. O que recomendar?
A) Bloqueios de recursos com marcas de versão
B) Especificações de modelo com controle de versão
C) Modelos Bicep implantados no modo incremental
D) Pilhas de implantação com configurações de negação

## 2 (marque 1)
Um portal usa o Banco de Dados do Azure para PostgreSQL. A equipe quer recomendar produtos por semelhança de significado, com embeddings guardados ao lado dos dados relacionais e consultados na mesma instrução SQL. O que recomendar?
A) A extensão pgvector no servidor flexível
B) Um cache Redis com os vetores dos produtos
C) Um índice GIN de texto completo na descrição
D) Uma réplica de leitura só para a recomendação

## 3 (marque 1)
Uma seguradora precisa consultar como estava cada apólice em qualquer data passada, no Banco de Dados SQL do Azure. O histórico de cada linha deve ser mantido pelo próprio banco, sem gatilhos nem código na aplicação. O que recomendar?
A) Tabelas temporais com versão do sistema
B) Auditoria do SQL enviada ao Log Analytics
C) Captura de dados de alteração (CDC)
D) Restauração pontual a cada consulta

## 4 (marque 1)
Uma tabela de pedidos no Banco de Dados SQL do Azure recebe transações o dia todo. Consultas analíticas somam poucas colunas de centenas de milhões de linhas da mesma tabela e estão lentas. A equipe não quer copiar os dados. O que recomendar?
A) Índice columnstore não clusterizado nas colunas analisadas
B) Índice clusterizado novo, ordenado pela data do pedido
C) Particionamento da tabela por mês, com os índices atuais
D) Compressão de página aplicada a toda a tabela de pedidos

## 5 (marque 1)
Um contêiner do Azure Cosmos DB para NoSQL recebe muitas gravações de documentos com 80 propriedades. As consultas filtram só por duas delas. O custo em RU das gravações está alto. O que ajustar primeiro?
A) O modo de taxa de transferência, de manual para automático
B) A vida útil dos itens, para que expirem antes no contêiner
C) O nível de consistência da conta, de sessão para eventual
D) A política de indexação, para indexar só os caminhos consultados

## 6 (marque 1)
Um aplicativo lê os mesmos itens do Azure Cosmos DB para NoSQL milhares de vezes por minuto, com consistência de sessão. A equipe quer gastar menos RUs nas leituras repetidas, sem escrever lógica de cache nem de invalidação. O que recomendar?
A) Cache integrado, por meio de um gateway dedicado
B) Consistência forte como padrão da conta
C) Azure Managed Redis com o padrão cache-aside
D) Mais uma região de leitura na mesma conta

## 7 (marque 1)
Uma empresa tem centenas de milhares de PDFs e documentos do Office no Armazenamento de Blobs. Os funcionários precisam pesquisar pelo conteúdo, com filtros por área e resultados por relevância, usando um serviço gerenciado. O que recomendar?
A) Azure Cosmos DB com os documentos em base64
B) Azure AI Search com um indexador de blobs
C) Inventário de blobs consultado pelo Synapse
D) Marcas de índice de blob com as palavras principais

## 8 (marque 1)
Doze parceiros enviam arquivos por SFTP com clientes que não podem ser trocados. A empresa quer receber tudo direto no Azure Data Lake Storage e eliminar a VM que hoje faz esse papel. O que recomendar?
A) Azure Data Factory com o conector de SFTP em um pipeline
B) Compartilhamento SMB dos Arquivos do Azure para cada parceiro
C) Suporte a SFTP da conta, com um usuário local por parceiro
D) AzCopy instalado em cada parceiro, com uma SAS por contêiner

## 9 (marque 1)
Uma norma exige que os dados em repouso de uma nova conta de armazenamento sejam criptografados duas vezes, com algoritmos e chaves diferentes. O que o projeto deve prever?
A) Transferência segura exigida e versão mínima do TLS 1.2
B) Rotação automática da chave a cada 30 dias no Key Vault
C) Criptografia de infraestrutura habilitada na criação da conta
D) Chave gerenciada pelo cliente no lugar da chave da Microsoft

## 10 (marque 1)
Uma conta tem 900 milhões de blobs. A equipe de custos quer, toda semana, um arquivo com tamanho, camada e data de modificação de cada blob, sem listar os contêineres por código. O que recomendar?
A) As métricas de capacidade do Azure Monitor
B) Uma regra de inventário de blobs
C) Os logs de recursos do Armazenamento de Blobs
D) O feed de alterações da conta

## 11 (marque 1)
Uma empresa mantém cerca de 600 TB de blobs de blocos na camada quente de contas padrão, volume que não deve cair nos próximos três anos. Os dados são lidos todos os dias. Como reduzir o custo de armazenamento sem mudar a arquitetura?
A) Comprar capacidade reservada de armazenamento por três anos
B) Converter as contas para o tipo premium de blobs de blocos
C) Mover todos os blobs para a camada de arquivo morto
D) Contratar um plano de economia do Azure para computação

## 12 (marque 1)
Quatro espaços de trabalho do Azure Databricks acessam as mesmas tabelas Delta. A empresa quer conceder permissões uma só vez, com controle por linha e coluna, e ver a linhagem dos dados entre todos eles. O que recomendar?
A) Metastore do Hive separado em cada espaço de trabalho
B) Montagens do armazenamento com uma entidade de serviço
C) Unity Catalog, com os espaços ligados ao mesmo metastore
D) ACLs do Data Lake Storage nas pastas de cada tabela

## 13 (marque 2)
O Data Factory precisa copiar 300 tabelas de um SQL Server para o Data Lake Storage. A lista muda todo mês, e a equipe não quer criar uma atividade de cópia por tabela nem publicar o pipeline a cada mudança. Como projetar? Escolha duas.
A) Usar um fluxo de dados de mapeamento com 300 origens fixas
B) Guardar a lista em variáveis globais dentro do próprio pipeline
C) Guardar a lista em uma tabela de controle, lida por uma atividade Pesquisa
D) Usar um ForEach com uma cópia que recebe a tabela por parâmetro
E) Criar um gatilho por tabela, todos ligados ao mesmo pipeline

## 14 (marque 1)
O time de segurança quer que o administrador de backup só consiga reduzir a retenção das políticas de backup de um cofre com aprovação de outra equipe, que controla essa permissão em separado. O que você recomenda?
A) Cofre em um grupo de recursos separado com bloqueio somente leitura
B) Resource Guard em assinatura administrada pela equipe de segurança
C) Função personalizada sem a ação de alterar políticas para o administrador
D) Alerta do Azure Monitor enviado à segurança a cada mudança

## 15 (marque 2)
Um cluster AKS tem aplicações com volumes persistentes em Discos do Azure. A empresa quer backup agendado do estado do cluster e dos volumes com o Azure Backup. Quais dois itens fazem parte da solução? Escolha duas.
A) Um cofre dos Serviços de Recuperação com política Aprimorada
B) Um cofre de Backup na mesma região e no mesmo locatário do cluster
C) O agente MARS como DaemonSet nos nós do cluster
D) Backup de cada VM dos conjuntos de dimensionamento dos nós
E) A extensão de backup instalada no cluster

## 16 (marque 1)
Uma aplicação em Brazil South lê segredos do Azure Key Vault. O plano de continuidade exige que a aplicação funcione em outra região se Brazil South ficar fora do ar, sem depender de ação da Microsoft. O que você recomenda para os segredos?
A) Habilitar a proteção contra limpeza com retenção de 90 dias no cofre
B) Esperar o failover automático do cofre para a região emparelhada
C) Manter um segundo cofre na outra região, com os segredos sincronizados
D) Criar na outra região um ponto de extremidade privado para o cofre atual

## 17 (marque 1)
Uma VM do Azure tem um disco de sistema, um disco de dados e seis discos com arquivos temporários que podem ser recriados. O Azure Backup protege tudo, e o custo subiu. A equipe quer continuar com o backup de VM. O que você recomenda?
A) Instalar o agente MARS e copiar só as pastas de dados
B) Trocar a redundância do cofre de geográfica para local
C) Usar o backup seletivo de discos e excluir os seis temporários
D) Reduzir a frequência do backup de diária para semanal

## 18 (marque 1)
Um sistema de vendas tem RTO de 10 minutos e RPO de 1 minuto para a perda de uma região. A empresa não quer pagar capacidade total nas duas regiões. Qual estratégia de recuperação você recomenda?
A) Ativo-ativo: ambiente completo atendendo usuários nas duas regiões
B) Ativo-passivo com espera ativa: ambiente reduzido ligado e dados replicados
C) Espera fria: modelos de infraestrutura prontos e backups com cópia geográfica
D) Reimplantação na mesma região, em outra zona de disponibilidade

## 19 (marque 1)
Uma equipe projetou uma aplicação com redundância de zona. Antes de entrar em produção, quer provocar de forma controlada a falha de uma zona e a perda de VMs e observar a reação da aplicação, com um serviço gerenciado. O que você recomenda?
A) Azure Chaos Studio
B) Teste de Carga do Azure
C) Assistente do Azure
D) Integridade do Serviço do Azure

## 20 (marque 1)
Depois de um desastre, as VMs do Azure protegidas pelo Azure Site Recovery foram para a região secundária, e o failover foi confirmado. A região primária voltou, e a empresa quer retornar com pouca perda de dados. Qual é o próximo passo?
A) Executar um failover de teste na região primária e manter as VMs criadas
B) Proteger novamente as VMs, para replicar da secundária para a primária
C) Religar as VMs originais da primária e apontar os usuários para elas
D) Restaurar na primária o último backup diário das VMs da secundária

## 21 (marque 1)
Uma empresa cria VMs em cinco regiões a partir de uma imagem corporativa atualizada todo mês. Quer versões numeradas, cópias em cada região e compartilhamento com outras assinaturas, em um recurso central. O que você recomenda?
A) Galeria de Computação do Azure, com versões replicadas
B) Instantâneos do disco copiados para as outras regiões
C) Imagem gerenciada criada em cada uma das cinco regiões
D) Registro de Contêiner Premium com replicação geográfica

## 22 (marque 1)
Uma vez por semana, um agendador que a empresa já tem precisa iniciar um único contêiner Linux, que roda por cerca de 20 minutos, sem entrada HTTP, sem escala e sem orquestração. A cobrança deve ocorrer apenas durante a execução, com a configuração mais simples possível. O que você recomenda?
A) Um grupo no Azure Container Instances com reinício Never
B) Um cluster AKS com um CronJob e um pool de nós fixo
C) Um contêiner personalizado em plano Premium do App Service
D) Uma VM pequena com Docker instalado e agendamento por cron

## 23 (marque 1)
Um cluster AKS terá até 400 nós, com muitos pods por nó. A rede corporativa só pode ceder uma faixa /23 de IPs, e os pods não precisam ser acessados diretamente de fora do cluster. Qual modelo de rede você recomenda?
A) Azure CNI no modo Sobreposição
B) Azure CNI com sub-rede de nós, no modelo tradicional
C) Nós virtuais com Instâncias de Contêiner do Azure
D) Azure CNI com sub-rede própria para os pods

## 24 (marque 2)
Uma empresa de software quer oferecer sua API, hospedada em VMs, a clientes com locatários e redes virtuais próprios. O tráfego não pode passar pela internet, e várias redes dos clientes usam as mesmas faixas de IP. Quais são os dois itens do projeto? Escolha duas.
A) Um serviço de Link Privado ligado ao Load Balancer Standard da API
B) Um ponto de extremidade privado na rede virtual de cada cliente
C) Um ponto de extremidade de serviço na sub-rede de cada cliente
D) Um gateway de VPN com um túnel site a site para cada cliente
E) Um emparelhamento global entre a rede da API e a de cada cliente

## 25 (marque 2)
Quinze aplicações chamam modelos do Azure OpenAI por meio do Gerenciamento de API. A direção quer impedir que uma aplicação consuma toda a cota de tokens e reduzir o custo de perguntas muito parecidas. Quais são as duas políticas indicadas? Escolha duas.
A) Limite de tokens por chave de contador (`llm-token-limit`)
B) Cache semântico (`llm-semantic-cache-lookup` e `-store`)
C) Repetição automática em caso de erro (`retry`)
D) Limite de chamadas por chave (`rate-limit-by-key`)
E) Cache comum de resposta (`cache-lookup` e `cache-store`)

## 26 (marque 1)
Uma empresa tem APIs em três instâncias do Gerenciamento de API, em gateways de outros fornecedores e em projeto. A arquitetura quer um inventário único de todas, com versões, responsáveis e metadados, sem trocar os gateways. O que você recomenda?
A) Portal do desenvolvedor do Gerenciamento de API
B) Espaços de trabalho do Gerenciamento de API
C) Central de APIs do Azure (API Center)
D) Catálogo de Dados do Microsoft Purview

## 27 (marque 1)
Uma empresa tem 300 VMs no Azure e 80 servidores locais com Azure Arc, entre Windows e Linux. Quer avaliar as atualizações pendentes e aplicá-las em janelas agendadas, em um só lugar e sem servidor de gerenciamento. O que você recomenda?
A) Gerenciador de Atualizações do Azure
B) Atualização automática de imagem do conjunto de VMs
C) Windows Server Update Services em uma VM
D) Aplicação automática de patches do convidado da VM

## 28 (marque 1)
Uma equipe vai publicar um aplicativo React com uma pequena API de funções. Quer distribuição global do conteúdo estático, implantação a partir do GitHub e um ambiente de prévia por pull request, com o menor esforço. O que você recomenda?
A) Aplicativos de Contêiner com várias revisões
B) Site estático em uma conta de armazenamento
C) Aplicativos Web Estáticos do Azure
D) Serviço de Aplicativo com slots de implantação

## 29 (marque 2)
Um banco SQL Server local de 800 GB vai para o Banco de Dados SQL do Azure, e a parada tem de ser de poucos minutos. Como a migração offline não serve, a equipe escolheu a replicação transacional. O que o plano precisa prever? Escolha duas.
A) O banco do Azure como distribuidor da replicação
B) Uma assinatura pull criada no banco do Azure
C) O banco do Azure como assinante, com assinatura do tipo push
D) Chave primária em todas as tabelas que serão replicadas
E) O envio dos backups de log ao banco do Azure

## 30 (marque 1)
Um banco usa Oracle Exadata com RAC no datacenter e atende aplicações que irão para o Azure. A empresa quer manter esses recursos, com latência baixa até as aplicações e infraestrutura administrada pelo fornecedor. O que você recomenda?
A) Oracle em VMs do Azure
B) Banco de Dados do Azure para PostgreSQL
C) Oracle AI Database@Azure (antigo Oracle Database@Azure)
D) Azure VMware Solution

## 31 (marque 1)
Oitenta VMs VMware já replicam para o Azure pela ferramenta de migração. Antes do corte, a equipe quer comprovar que as aplicações sobem no Azure, sem parar a origem nem interromper a replicação. O que você recomenda?
A) Executar a migração de teste em uma rede virtual isolada
B) Concluir a migração de um grupo e desfazê-la se houver falha
C) Repetir a avaliação de prontidão com dados mais recentes
D) Restaurar no Azure um backup das VMs feito pelo agente MARS