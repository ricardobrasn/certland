## 1 (marque 1)
Um agente no Amazon Bedrock avalia a qualidade de atendimentos durante a noite. Cada avaliação encadeia várias chamadas síncronas, em que a próxima depende da resposta anterior, e a equipe aceita respostas mais lentas. Como reduzir o custo por token sem redesenhar o encadeamento?
A) Definir `service_tier` como `priority` nas chamadas de inferência
B) Definir `service_tier` como `flex` nas chamadas de inferência
C) Reunir todas as chamadas em um trabalho de inferência em lote no S3
D) Contratar o nível Reserved com capacidade para o volume noturno

## 2 (marque 2)
Uma função Lambda em Python puro processa 900 milhões de eventos por mês, limitada por CPU. Ela usa arquitetura x86_64 e 3.008 MB de memória, valor escolhido sem medição. Quais ações reduzem o custo por invocação com pouca mudança de código? Escolha duas.
A) Ativar a simultaneidade provisionada para todas as invocações
B) Medir várias configurações de memória e adotar a de menor custo
C) Elevar o tempo limite da função para o máximo de 15 minutos
D) Publicar a função na arquitetura arm64 e validar o desempenho
E) Reduzir a memória ao mínimo de 128 MB sem executar novos testes

## 3 (marque 1)
Uma empresa mantém 320 instâncias EC2 e RDS de homologação em 12 contas, usadas apenas em dias úteis, das 8h às 19h. Elas guardam estado em disco e devem voltar idênticas. A equipe quer reduzir o gasto com uma solução pronta e central. O que adotar?
A) Grupos do Auto Scaling com capacidade zero fora do horário comercial
B) A solução Instance Scheduler on AWS, com agendas atribuídas por tag
C) EC2 Instance Savings Plans de um ano que cubram as 320 instâncias
D) Substituição de todas as instâncias por Spot com hibernação

## 4 (marque 2)
O AWS Compute Optimizer recomenda reduzir as instâncias de um sistema de fechamento contábil. A equipe discorda: o uso de memória é alto e o pico ocorre só no fim de cada mês, fora do período analisado por padrão. Quais ajustes tornam as recomendações confiáveis? Escolha duas.
A) Instalar o agente do CloudWatch para publicar a memória usada
B) Trocar as instâncias por uma família otimizada para computação
C) Ativar as métricas de infraestrutura aprimoradas para o recurso
D) Ativar o monitoramento detalhado de um minuto em cada instância
E) Excluir o sistema das recomendações e manter o tamanho atual

## 5 (marque 1)
Uma API sem estado roda em um serviço do Amazon ECS no Fargate, com 6 a 40 tarefas. Cada tarefa pode ser encerrada com dois minutos de aviso, mas o serviço nunca pode ter menos de seis tarefas estáveis. A equipe não quer administrar instâncias. Qual configuração custa menos?
A) Somente o provedor `FARGATE_SPOT`, com o mínimo de tarefas elevado de seis para doze
B) Provedores `FARGATE` com base 6 e `FARGATE_SPOT` com peso maior no restante
C) Um provedor com Auto Scaling de instâncias Spot do EC2
D) Somente o provedor `FARGATE`, com escalonamento por meta de CPU

## 6 (marque 1)
Um modelo próprio no SageMaker AI analisa laudos em PDF de até 400 MB, com cerca de quatro minutos de processamento em GPU por arquivo. Os envios chegam em rajadas e há dias inteiros sem nenhum. Hoje um endpoint em tempo real fica sempre ligado. Qual opção reduz mais o custo?
A) Endpoint assíncrono com auto scaling configurado para até zero instâncias
B) Endpoint serverless com a maior memória disponível e concorrência máxima de vinte invocações
C) Endpoint em tempo real com SageMaker Savings Plans de três anos
D) Endpoint multimodelo compartilhado com outros times da empresa

## 7 (marque 1)
Uma empresa tem licenças perpétuas de um sistema operacional e de um banco cobradas por núcleo físico, elegíveis para uso na nuvem apenas em hardware dedicado e com comprovação de soquetes e núcleos. Ela quer aproveitar essas licenças no EC2. O que usar?
A) Instâncias comuns com licença incluída e Compute Savings Plans
B) EC2 Dedicated Hosts, com as regras registradas no License Manager
C) Instâncias comuns em um placement group do tipo cluster
D) EC2 Dedicated Instances, com as licenças registradas em uma planilha central

## 8 (marque 1)
Um cluster do Amazon EKS usa grupos de nós de tamanho fixo. A média de CPU solicitada pelos pods é de 28% da capacidade, porque cada time pediu um tipo de instância. A empresa quer que o cluster escolha as instâncias e reacomode os pods para eliminar nós ociosos. O que adotar?
A) Reserva de capacidade sob demanda para os nós que já existem
B) Karpenter com NodePools flexíveis e consolidação ativada
C) Horizontal Pod Autoscaler com metas de CPU menores em todos os serviços
D) Grupos de nós maiores, com um único tipo de instância para todos

## 9 (marque 1)
Um time de pesquisa vai treinar um modelo por 14 dias, começando em cinco semanas, em um cluster de 16 instâncias com GPU de última geração. O treinamento não pode começar sem todas as instâncias, e não haverá uso depois. Qual forma de compra é a mais adequada?
A) Compute Savings Plans de um ano com o valor equivalente às 16 instâncias
B) EC2 Capacity Blocks for ML reservados para as datas do treinamento
C) Instâncias sob demanda iniciadas agora e mantidas até o treinamento
D) Instâncias Spot solicitadas no dia do início, com pontos de verificação

## 10 (marque 1)
Uma função Lambda envia um pedido a um parceiro e fica em espera ativa até ele responder, o que leva de 3 a 12 minutos. São 200 mil pedidos por dia, e o parceiro consegue chamar uma URL ao terminar. Qual desenho elimina o pagamento pelo tempo de espera?
A) Fluxo Standard do Step Functions com token de tarefa devolvido por callback
B) Tarefas do Fargate que mantêm a conexão aberta até a resposta
C) Fluxo Express do Step Functions que consulta o parceiro a cada dez segundos
D) A mesma função Lambda, com menos memória e tempo limite de 15 minutos

## 11 (marque 1)
Um assistente de dúvidas de RH chama um modelo no Bedrock a cada pergunta. A análise dos registros mostra que 60% das perguntas têm o mesmo sentido, escritas de formas diferentes, e admitem a mesma resposta. O texto fixo do prompt é curto. Qual medida reduz mais o custo de inferência?
A) Cache de prompt do Bedrock aplicado ao texto fixo inicial
B) Cache de borda no CloudFront para as requisições POST do assistente
C) Cache por chave exata no DynamoDB, com o texto da pergunta como chave
D) Cache semântico com busca vetorial no ElastiCache for Valkey

## 12 (marque 2)
Um bucket de 300 TB é replicado inteiro para outra Região, em S3 Standard. A auditoria exige a cópia remota apenas do prefixo `contratos/`, com 20 TB, que quase nunca é lido mas deve abrir em milissegundos. Os contratos são mantidos por anos. Quais mudanças reduzem o custo? Escolha duas.
A) Gravar as réplicas em S3 Glacier Deep Archive
B) Trocar a replicação por uma cópia diária completa com o S3 Batch Operations
C) Limitar a regra de replicação ao prefixo `contratos/`
D) Gravar as réplicas em S3 Glacier Instant Retrieval
E) Ativar o S3 Replication Time Control na regra atual

## 13 (marque 1)
Uma tabela global do DynamoDB tem réplicas em cinco Regiões. O custo de gravação domina a fatura. As métricas mostram que a aplicação lê e grava apenas em duas Regiões, e a política de continuidade exige só duas. Qual ação reduz mais o custo sem afetar os usuários?
A) Reduzir a capacidade de leitura nas três réplicas sem uso
B) Trocar a consistência da tabela global para forte entre Regiões
C) Ativar o DynamoDB Accelerator nas duas Regiões com tráfego
D) Remover as três réplicas que a aplicação não usa

## 14 (marque 1)
Instâncias privadas em três zonas baixam 90 TB por mês de APIs públicas de parceiros. Todas as rotas padrão apontam para um único NAT gateway zonal, na primeira zona. A fatura mostra transferência entre zonas elevada, e a auditoria apontou risco de disponibilidade. O que fazer?
A) Aumentar o número de endereços IP elásticos do NAT gateway atual
B) Trocar o NAT gateway por endpoints de gateway do S3 e do DynamoDB
C) Criar um NAT gateway por zona e rotear cada sub-rede para o da sua zona
D) Mover todas as instâncias para a primeira zona, junto do NAT gateway

## 15 (marque 1)
Um serviço interno de alto volume usa um Network Load Balancer com alvos bem distribuídos em três zonas, e os clientes também estão nas três. O balanceamento entre zonas está ligado e gera grande custo de transferência. Qual mudança reduz esse custo com o menor esforço?
A) Desativar o balanceamento entre zonas e usar afinidade de zona no DNS
B) Trocar o NLB por um Gateway Load Balancer com os mesmos alvos registrados
C) Ativar a persistência de sessão por IP de origem no grupo de destino
D) Colocar um acelerador do Global Accelerator à frente do NLB

## 16 (marque 1)
Uma emissora envia 250 TB por mês da AWS para o seu data center por uma VPN pela internet. O volume é constante e o contrato do data center dura mais quatro anos. A saída de dados é o maior item da fatura. Qual mudança reduz o custo recorrente?
A) Usar o AWS Direct Connect, com a VPN mantida apenas como contingência
B) Usar um segundo NAT gateway para dividir a saída entre as zonas
C) Usar o Accelerated Site-to-Site VPN, com dois túneis ativos por conexão
D) Usar o S3 Transfer Acceleration para baixar os arquivos no data center

## 17 (marque 1)
Uma aplicação na Europa chama um modelo do Bedrock por um perfil de inferência geográfico da UE. Os textos são públicos, sem exigência de residência, e o modelo também existe em um perfil global. A equipe quer pagar menos por token e tolerar melhor os picos. Qual é a mudança mais simples?
A) Comprar capacidade reservada na Região atual pelo volume máximo
B) Trocar o identificador do modelo pelo do perfil de inferência global
C) Implantar a aplicação em cinco Regiões e alternar as chamadas entre elas pelo Route 53
D) Fixar as chamadas em uma única Região com o identificador direto do modelo

## 18 (marque 2)
Uma loja usa CloudFront na frente de um ALB. A taxa de acertos do cache é de 22% porque a política encaminha todos os cookies, cabeçalhos e parâmetros, embora só o parâmetro `sku` altere a página. O HTML e o JavaScript saem sem compactação. O que reduz a transferência e a carga na origem? Escolha duas.
A) Definir o TTL máximo como zero para manter as páginas atualizadas
B) Ativar a compactação automática Gzip e Brotli no comportamento
C) Criar uma política de cache que inclua somente `sku` na chave
D) Incluir o cabeçalho `User-Agent` na chave para separar os navegadores
E) Mudar a classe de preço para usar todos os pontos de presença

## 19 (marque 1)
Milhares de tarefas em sub-redes privadas de pilha dupla enviam telemetria a um fornecedor externo que aceita IPv6. Todo o tráfego sai por IPv4 pelo NAT gateway, cujo processamento por GB pesa na fatura. As tarefas não podem receber conexões da internet. Como reduzir o custo?
A) Ativar NAT64 e DNS64 para que o tráfego use o NAT gateway atual
B) Enviar o tráfego por IPv6 através de um egress-only internet gateway
C) Dar um endereço IPv4 público a cada tarefa e rotear por um internet gateway
D) Usar um endpoint de interface da VPC para o domínio do fornecedor

## 20 (marque 1)
Um cluster de análise na Região B lê o mesmo conjunto de 8 TB de um bucket na Região A cerca de 25 vezes por mês. Só 200 GB mudam nesse período. A transferência entre Regiões é o maior custo, e o cluster não pode sair da Região B por exigência contratual. O que fazer?
A) Replicar o conjunto para um bucket na Região B e ler de lá
B) Ativar Requester Pays no bucket e cobrar o time de análise
C) Criar um endpoint de gateway do S3 na VPC da Região B e ler do bucket original
D) Ativar o S3 Transfer Acceleration no bucket da Região A

## 21 (marque 1)
O time de FinOps quer passar a guardar, por recurso e por hora, dois anos de cobrança de 90 contas, com consultas SQL próprias e painéis no Quick Sight. O Cost Explorer não guarda esse nível de detalhe por tanto tempo. O que implantar, com pouca administração?
A) Relatórios salvos do Cost Explorer, baixados em CSV por uma função agendada todos os dias
B) Painéis do Trusted Advisor, organizados por conta da organização
C) Exportação do CUR 2.0 pelo Data Exports para o S3, consultada pelo Athena
D) Relatórios do AWS Budgets, enviados por e-mail a cada responsável

## 22 (marque 2)
Os recursos de uma organização têm a tag `Projeto` há dez meses, mas ela não aparece como opção de agrupamento no Cost Explorer. A diretoria quer ver o custo por projeto desde o início do uso da tag. O que fazer? Escolha duas.
A) Criar uma política de tags que obrigue o uso de `Projeto` nas contas
B) Solicitar o preenchimento retroativo da tag para os dez meses anteriores
C) Ativar o AWS Config em todas as contas para registrar o histórico das tags
D) Ativar `Projeto` como tag de alocação de custos na conta de gerenciamento
E) Remover e aplicar novamente a tag em todos os recursos da organização

## 23 (marque 1)
Seis produtos usam o mesmo modelo sob demanda no Amazon Bedrock, dentro da mesma conta. O financeiro precisa ver o custo de tokens de cada produto no Cost Explorer, sem dividir contas nem criar um medidor próprio. O que configurar?
A) Um guardrail por produto, com tags de alocação e registro de violações
B) Um perfil de inferência de aplicação por produto, com tags de alocação
C) O registro de invocações do modelo, enviado a um grupo de logs por produto
D) Uma tag de produto na conta, com um orçamento para o serviço

## 24 (marque 1)
Uma SCP já impede a criação de instâncias sem a tag `Dono`, mas milhares de recursos antigos, de vários tipos, continuam sem ela. A empresa quer listar continuamente os recursos fora do padrão em todas as contas e acionar a correção. O que usar?
A) Um monitor do Cost Anomaly Detection segmentado pela tag `Dono`
B) Uma SCP mais ampla, que negue qualquer ação em recursos sem a tag `Dono`
C) Uma categoria de custo que agrupe o gasto sem a tag `Dono`
D) Regra `required-tags` do AWS Config na organização, com remediação

## 25 (marque 1)
Uma empresa de serviços gerenciados reúne em uma organização as contas de 40 clientes. Ela cobra preços próprios, com margens por cliente, e quer que cada cliente veja no console os valores com essas tarifas, sem alterar a fatura que a AWS emite. Qual serviço usar?
A) AWS Budgets, com um orçamento por cliente e margem no valor limite
B) AWS Billing Conductor, com grupos de faturamento e planos de preço
C) AWS Marketplace, com uma oferta privada para cada um dos clientes
D) AWS Cost Explorer, com um relatório salvo e compartilhado com cada cliente

## 26 (marque 1)
A unidade de Varejo comprou Savings Plans com o próprio orçamento, mas parte do desconto está cobrindo contas de outras unidades da organização. O Varejo quer o benefício primeiro para as suas contas, e aceita que a sobra seja usada pelas demais. O que configurar?
A) Desativação do compartilhamento de descontos em todas as contas da organização
B) Compartilhamento por grupo no modo priorizado, com as contas do Varejo
C) Uma categoria de custo que redistribua o valor dos planos entre as unidades
D) Compartilhamento por grupo no modo restrito, com as contas do Varejo

## 27 (marque 1)
Uma organização com 150 contas recebe sugestões de economia de várias ferramentas: ajuste de tamanho, recursos ociosos e compromissos. Somadas, elas contam a mesma economia mais de uma vez. A diretoria quer uma lista única, priorizada e com estimativa sem duplicidade. O que usar?
A) AWS Cost Anomaly Detection, com um monitor por conta vinculada
B) AWS Cost Optimization Hub, ativado para toda a organização
C) AWS Trusted Advisor, com as verificações de custo reunidas em planilha
D) AWS Compute Optimizer, com os resultados de cada conta exportados para o S3

## 28 (marque 1)
Uma empresa assumiu Savings Plans de alto valor. Meses depois, um time desligou servidores e parte do compromisso ficou sem uso por seis semanas, sem que ninguém notasse. O gasto total continuou dentro do orçamento. Como ser avisado cedo se isso se repetir?
A) Um orçamento de utilização de Savings Plans com alerta abaixo de 95%
B) Um orçamento de cobertura de Savings Plans com alerta abaixo de 95%
C) Um alarme do CloudWatch na métrica de cobrança estimada da conta
D) Um orçamento de custo mensal com alertas em 80% e em 100% do valor total previsto

## 29 (marque 1)
Os serviços do Amazon ECS têm a tag `Time`, já ativada no faturamento. Mesmo assim, o custo das tarefas do Fargate aparece sem a tag nos relatórios. Novas tarefas surgem a cada escalonamento. Qual correção resolve de forma permanente?
A) Executar um script noturno que aplique a tag `Time` às tarefas em execução
B) Aplicar a tag `Time` ao cluster do ECS e a cada provedor de capacidade
C) Configurar `propagateTags` com o valor `SERVICE` nos serviços
D) Aplicar a tag `Time` às imagens guardadas no repositório do ECR

## 30 (marque 2)
Um bucket versionado recebe envios grandes de sistemas instáveis. O Storage Lens mostra 180 TB em versões não atuais e 40 TB em partes de uploads que nunca terminaram. A política exige manter as versões antigas por 30 dias. Quais regras de ciclo de vida reduzem o custo? Escolha duas.
A) Interromper os uploads multiparte incompletos após sete dias do início
B) Suspender o versionamento do bucket para interromper novas versões
C) Mover todos os objetos atuais para o S3 One Zone-IA no primeiro dia
D) Expirar permanentemente as versões não atuais 30 dias após serem substituídas
E) Expirar as versões atuais dos objetos 30 dias após a data de criação

## 31 (marque 1)
Um sistema de arquivos do Amazon EFS com 70 TB guarda projetos de engenharia. Só 5% dos arquivos são abertos no mês, e muitos não são tocados há mais de um ano. Quando um projeto é reaberto, seus arquivos voltam a ser usados com frequência. A aplicação exige NFS. Como reduzir o custo?
A) Mudança do EFS para o modo de vazão provisionada
B) Migração dos arquivos para um sistema EFS One Zone com ciclo de vida desativado
C) Cópia dos arquivos antigos para o S3 Glacier, com exclusão do EFS
D) Gerenciamento de ciclo de vida para IA e Archive, com retorno no primeiro acesso

## 32 (marque 1)
Um banco em EC2 usa um volume `io2` de 400 GiB, quase cheio, com 12.000 IOPS provisionadas. As métricas mostram pico de 9.500 IOPS e 300 MiB/s. A aplicação aceita latência de poucos milissegundos, e o volume é ligado a uma só instância. Qual mudança reduz o custo com menor risco?
A) Modificar o volume para `gp2` e manter o tamanho de 400 GiB, usando a rajada nos picos
B) Modificar o volume para `gp3` com 10.000 IOPS e 400 MiB/s provisionados
C) Modificar o volume para `st1` e ampliar o tamanho para 2 TiB
D) Mover os dados do banco para o armazenamento local da instância

## 33 (marque 1)
Cem volumes `gp3` de 4 TiB atendem servidores de longa duração. Em média, só 25% do espaço tem dados, com altas e quedas sazonais. Os times não querem reduzir volumes nem trocar a aplicação. Uma latência de milissegundos basta. Qual mudança reduz o custo de armazenamento?
A) Modificar os volumes para `io2` com o mínimo de IOPS provisionadas
B) Modificar os volumes para `gp3a`, que cobra pelo espaço usado
C) Reduzir os volumes de 4 TiB para 1 TiB com a operação Elastic Volumes
D) Criar snapshots diários dos volumes e movê-los para o arquivamento

## 34 (marque 1)
Um RDS for PostgreSQL Multi-AZ em `db.r7g.4xlarge` funciona 24 horas por dia há dois anos. A arquitetura está congelada por três anos por exigência regulatória, sem troca de mecanismo nem de família. A empresa busca o maior desconto possível nessa instância. O que contratar?
A) Instância reservada do RDS por três anos, com pagamento antecipado total
B) Database Savings Plans por um ano, com renovação a cada vencimento contratual
C) Compute Savings Plans por três anos, com pagamento antecipado total
D) Conversão para o Aurora Serverless v2, com capacidade mínima reduzida

## 35 (marque 1)
Uma tabela do DynamoDB com 40 TB guarda o histórico de pedidos. O armazenamento representa 80% do custo da tabela, e as leituras e gravações são poucas, mas exigem milissegundos. Nenhum item pode ser apagado, e a aplicação não deve mudar. Qual ação reduz o custo?
A) Exportar a tabela para o S3 e consultar os pedidos pelo Athena
B) Mudar a tabela para a classe Standard-Infrequent Access
C) Comprar capacidade reservada de leitura e gravação por três anos
D) Ativar o TTL para expirar os pedidos com mais de doze meses de idade

## 36 (marque 1)
O AWS Backup guarda por sete anos cópias mensais de sistemas EFS, sempre no armazenamento quente. A restauração de cópias com mais de 60 dias é rara e pode levar horas. A empresa quer reduzir o custo sem mudar a retenção nem adicionar ferramentas. O que alterar no plano?
A) Incluir a transição para o armazenamento frio após 60 dias na regra
B) Reduzir a retenção para um ano e guardar o último backup sem prazo final
C) Trocar a frequência mensal por diária, com a mesma retenção total
D) Copiar cada backup para um cofre em outra Região e manter a origem

## 37 (marque 1)
Uma API publica no CloudWatch uma métrica personalizada de latência com a dimensão `ClienteId`. São 80 mil clientes, e as métricas viraram o maior custo de observabilidade. Os alarmes usam só o total por rota, mas o suporte às vezes investiga um cliente específico. Qual desenho reduz o custo?
A) Manter a dimensão `ClienteId` e reduzir a publicação de um para cinco minutos
B) Ativar a resolução de um segundo e agregar os clientes nos painéis
C) Remover a métrica e criar alarmes sobre a CPU dos servidores
D) Publicar em Embedded Metric Format com dimensão `Rota` e `ClienteId` só no log

## 38 (marque 1)
Um sistema gera 600 milhões de comprovantes de 6 KB por ano. Eles precisam ser guardados por dez anos e quase nunca são lidos; um prazo de 12 horas para recuperar é aceitável. O plano é mover cada arquivo para o S3 Glacier Deep Archive. Qual ajuste evita um custo desnecessário?
A) Agrupar os comprovantes em arquivos grandes, com um índice, antes de arquivar
B) Enviar cada comprovante ao S3 Glacier Flexible Retrieval em vez do Deep Archive
C) Enviar cada comprovante ao S3 Standard-IA pelos dez anos
D) Manter os comprovantes no S3 Intelligent-Tiering com arquivamento ativo