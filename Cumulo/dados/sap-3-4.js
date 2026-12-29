// SAP-C03, domínios 3 e 4
add("sap","3.1","s311","Uma empresa tem uso estável de computação em EC2, Fargate e Lambda, mas pretende mudar famílias de instância e migrar parte das cargas para Fargate no próximo ano. Qual compromisso oferece desconto com a flexibilidade necessária?",1,[
["Compute Savings Plans no valor da base estável de gasto por hora","Vale para EC2, Fargate e Lambda, em qualquer família ou Região."],
["EC2 Instance Savings Plans para a família de instâncias em uso atualmente","Desconto maior, mas preso à família e à Região e sem cobrir Fargate."],
["Reserved Instances padrão de três anos com pagamento total antecipado","Não cobre Fargate nem Lambda e limita mudanças."],
["Instâncias Spot para toda a base estável com diversificação de famílias","Podem ser interrompidas; não são adequadas para toda a base."]],
"Mudança de família e de serviço exige Compute Savings Plans. O maior desconto só vale se a carga não mudar.",
["Ajuste o tamanho dos recursos com o Compute Optimizer antes.","Consulte a recomendação no Cost Explorer.","Comprometa-se com a base, não com o pico.","Acompanhe cobertura e utilização mensalmente."]);

add("sap","3.1","s312","Uma aplicação usa o Bedrock para resumir 2 milhões de documentos por mês, sem urgência, e também para um chat em que cada chamada repete um contexto fixo de 20 mil tokens. Quais DUAS ações reduzem o custo?",2,[
["Processar os resumos com inferência em lote","Tem preço menor que a inferência sob demanda e não exige resposta imediata."],
["Usar cache de prompt para o contexto fixo do chat","Tokens lidos do cache custam menos nas chamadas seguintes."],
["Contratar capacidade provisionada para o pico anual do chat","Paga por capacidade ociosa na maior parte do tempo."],
["Aumentar o limite máximo de tokens de saída nas chamadas","Pode elevar o custo de saída."],
["Enviar os resumos pelo chat para reaproveitar a mesma sessão","Mistura as cargas e aumenta o contexto cobrado."]],
"Sem urgência é lote; prefixo repetido é cache de prompt.",
["Gere os arquivos JSONL de entrada no S3 e crie o trabalho em lote.","Coloque o conteúdo fixo no início do prompt e marque o ponto de cache.","Avalie um modelo menor para os resumos.","Monitore os tokens lidos do cache."]);

add("sap","3.1","s313","Uma renderização tolera interrupções, salva o progresso a cada cinco minutos e roda em contêineres. Hoje usa instâncias sob demanda de um único tipo. Qual mudança traz a maior economia com boa disponibilidade?",1,[
["Usar Spot com vários tipos e zonas e a estratégia de alocação por preço e capacidade","A diversificação reduz interrupções, e os pontos de salvamento limitam a perda."],
["Usar Spot com o tipo atual em uma única zona e a estratégia de alocação de menor preço","Concentra o risco em um só conjunto de capacidade."],
["Usar Reserved Instances de três anos do tipo atual para toda a frota de renderização","Economiza menos e fixa a capacidade."],
["Usar hosts dedicados com alta densidade de contêineres e reserva de três anos","Serve a licenciamento e isolamento; não reduz custo aqui."]],
"Tolerante a interrupção e com pontos de salvamento: Spot, sempre diversificado.",
["Permita vários tipos por atributos no grupo.","Use `price-capacity-optimized`.","Trate o aviso de interrupção de dois minutos.","Mantenha uma pequena base sob demanda, se houver prazo."]);

add("sap","3.2","s321","Instâncias em sub-redes privadas processam 100 TB por mês de um bucket S3 na mesma Região. A fatura mostra alto custo de processamento do NAT gateway. O que fazer?",1,[
["Criar um endpoint de gateway para o S3 e associá-lo às tabelas de rotas privadas","Não tem cobrança por hora nem por GB e retira o tráfego do NAT."],
["Criar um endpoint de interface para o S3 em cada zona de disponibilidade","Também evita o NAT, mas cobra por hora e por GB."],
["Criar um NAT gateway adicional em cada zona para dividir o volume processado","O processamento por GB continua."],
["Colocar uma distribuição do CloudFront entre as instâncias e o bucket S3","Adiciona custo e não evita a saída pelo NAT."]],
"S3 e DynamoDB de dentro da VPC, na mesma Região: endpoint de gateway é gratuito.",
["Crie o endpoint de gateway `com.amazonaws.<região>.s3`.","Associe todas as tabelas de rotas privadas.","Restrinja a política do endpoint aos buckets necessários.","Confirme a queda de `BytesOutToDestination` no NAT."]);

add("sap","3.2","s322","Um portal de vídeo usa CloudFront com origem em um ALB. Usuários de muitos países geram várias buscas do mesmo objeto na origem, elevando custo e carga. O que reduz as buscas à origem com menos esforço?",1,[
["Ativar o Origin Shield na Região mais próxima da origem","Acrescenta uma camada central de cache que consolida as buscas."],
["Ativar o Global Accelerator à frente do ALB da origem","Melhora o caminho de rede, mas não faz cache."],
["Replicar o ALB e os servidores em cada continente atendido","Aumenta custo e operação."],
["Reduzir o TTL dos objetos para manter o conteúdo atualizado","Aumenta as buscas à origem."]],
"Mesmo objeto buscado por muitos pontos de presença: consolide com Origin Shield. Verifique também a chave de cache.",
["Ative o Origin Shield nas configurações da origem.","Remova da chave de cache cookies e parâmetros desnecessários.","Aumente o TTL de segmentos imutáveis.","Compare a taxa de acerto antes e depois."]);

add("sap","3.2","s323","Duas VPCs na mesma Região trocam 300 TB por mês através de um Transit Gateway que conecta outras 30 VPCs. Como reduzir o custo desse fluxo mantendo o restante da topologia?",1,[
["Criar VPC peering entre as duas VPCs, com rotas específicas, e manter o Transit Gateway para as demais","Evita a cobrança por GB processado no Transit Gateway nesse fluxo."],
["Criar um segundo Transit Gateway dedicado às duas VPCs e interligar os dois por peering com rotas estáticas","Mantém a cobrança por processamento."],
["Substituir o Transit Gateway por uma malha completa de peering entre todas as 32 VPCs","Traz centenas de conexões para resolver um único fluxo."],
["Criar um endpoint do PrivateLink em cada VPC para todo o tráfego entre as aplicações","Também cobra por GB e só atende serviços específicos."]],
"Transit Gateway cobra por GB processado; peering não. A rota mais específica desvia só o fluxo pesado.",
["Confirme que os CIDRs não se sobrepõem.","Crie o peering e adicione rotas mais específicas nos dois lados.","Ajuste os security groups.","Mantenha o tráfego na mesma zona sempre que possível."]);

add("sap","3.3","s331","Vários times compartilham um cluster do EKS. O financeiro quer saber o custo por time, com base em CPU e memória consumidas pelos pods. O que usar?",1,[
["Dados de alocação dividida de custos no Cost and Usage Report, agrupados por namespace ou rótulo","Distribui o custo das instâncias entre os pods."],
["Tags de alocação de custos aplicadas às instâncias EC2 que formam os nós do cluster compartilhado","Os nós são compartilhados, e a tag não separa os pods."],
["Um orçamento do AWS Budgets para cada time com filtro pelo serviço Amazon EKS","O filtro por serviço não distingue times."],
["Uma categoria de custo com divisão igual da fatura entre todos os times do cluster","Ignora o consumo real."]],
"Custo por pod em cluster compartilhado é alocação dividida de custos.",
["Ative a alocação dividida nas preferências de gestão de custos.","Ative-a na exportação do CUR 2.0.","Padronize namespaces ou rótulos por time.","Consulte com o Athena e distribua também a capacidade ociosa."]);

add("sap","3.3","s332","Recursos sem a tag `CentroCusto` impedem o rateio. A empresa quer valores padronizados, impedir a criação de instâncias sem a tag e ser avisada de gastos fora do padrão. Quais TRÊS ações atendem?",3,[
["Criar uma política de tags no Organizations com os valores permitidos","Padroniza chaves e valores."],
["Criar uma SCP que negue `ec2:RunInstances` sem a tag na requisição","Impede a criação sem tag."],
["Configurar monitores do Cost Anomaly Detection com alertas","Detecta gastos incomuns com aprendizado de máquina."],
["Ativar o AWS Trusted Advisor para apagar recursos sem tag","Faz recomendações; não apaga recursos por tag."],
["Comprar Savings Plans separados para cada centro de custo","É desconto, não controle de tags."],
["Exigir que as equipes preencham uma planilha mensal de recursos","É manual e sujeito a erro."]],
"Três verbos, três serviços: padronizar (política de tags), impedir (SCP) e avisar (detecção de anomalias).",
["Ative `CentroCusto` como tag de alocação na conta de gerenciamento.","Crie a política de tags e veja o relatório de conformidade.","Aplique a SCP com `Null: aws:RequestTag/CentroCusto: true`.","Crie os monitores e a assinatura por SNS."]);

add("sap","3.4","s341","Um bucket de 800 TB tem padrões de acesso desconhecidos e variáveis. Os objetos têm vários megabytes e devem estar disponíveis em milissegundos quando pedidos. Qual é a opção com menor risco e boa economia?",1,[
["S3 Intelligent-Tiering, sem ativar as camadas de arquivamento opcionais","Move os objetos conforme o acesso, sem taxa de recuperação."],
["S3 Standard-IA para todos os objetos após trinta dias de armazenamento","Cobra por recuperação, o que é arriscado com acesso imprevisível."],
["S3 Glacier Flexible Retrieval para todos os objetos após noventa dias","A recuperação leva de minutos a horas."],
["S3 One Zone-IA para todos os objetos com replicação para outra Região","Reduz a resiliência e cobra por recuperação."]],
"Padrão desconhecido é Intelligent-Tiering. Mantenha as camadas assíncronas desligadas se a resposta precisar ser imediata.",
["Analise o bucket com o S3 Storage Lens.","Crie uma regra de ciclo de vida para Intelligent-Tiering.","Considere a taxa de monitoramento por objeto.","Expire versões antigas e uploads incompletos."]);

add("sap","3.4","s342","Um cluster do Aurora tem gasto de E/S equivalente a 45% da fatura total do banco, com uso intenso e constante. Qual mudança reduz o custo sem alterar a aplicação?",1,[
["Mudar a configuração de armazenamento do cluster para Aurora I/O-Optimized","Elimina a cobrança por E/S; em geral compensa acima de 25% do gasto."],
["Mudar o cluster para Aurora Serverless v2 com a configuração de armazenamento atual","A cobrança por E/S continua, e o uso constante não favorece serverless."],
["Mudar o banco para o DynamoDB com capacidade sob demanda e tabelas globais","Exige reescrever a aplicação."],
["Adicionar réplicas de leitura para distribuir as operações entre as instâncias","Aumenta o custo de instâncias; a E/S segue cobrada."]],
"Decore o ponto de referência: E/S acima de cerca de 25% do gasto com Aurora sugere I/O-Optimized.",
["Confirme a proporção no Cost Explorer.","Altere o tipo de armazenamento para `aurora-iopt1`.","Acompanhe o custo por um ciclo.","Lembre que há limite de frequência para voltar à configuração anterior."]);

add("sap","3.4","s343","Uma tabela do DynamoDB tem tráfego estável e previsível em modo sob demanda, e os itens deixam de ser úteis após 60 dias. Quais DUAS ações reduzem o custo?",2,[
["Mudar para capacidade provisionada com auto scaling e capacidade reservada","É mais barato para tráfego estável e previsível."],
["Ativar o TTL com um atributo de expiração de 60 dias","Exclui os itens expirados sem consumir capacidade de gravação."],
["Ativar o DAX para todas as gravações feitas na tabela","Acelera leituras; gravações passam direto à tabela."],
["Criar índices secundários globais para todos os atributos","Aumenta armazenamento e gravações."],
["Executar uma varredura diária que apague os itens antigos","Consome leitura e gravação."]],
"Estável é provisionado; imprevisível é sob demanda. Expiração por tempo é TTL.",
["Analise a capacidade consumida nas últimas semanas.","Mude o modo e configure mínimo, máximo e meta.","Adicione o atributo em segundos desde 1970 e ative o TTL.","Filtre nas consultas itens expirados ainda não removidos."]);

add("sap","4.1","s411","Uma empresa precisa migrar 300 servidores em oito meses porque o contrato do data center vai vencer. As aplicações não podem ser alteradas agora, e a parada deve ser mínima. Qual abordagem usar?",1,[
["Rehost com o AWS Transform MGN, com replicação contínua e ondas definidas por dependência","Replica os blocos continuamente e permite teste e corte rápidos."],
["Refatorar cada aplicação para microsserviços no EKS antes do vencimento do contrato","Contraria o prazo e a proibição de alterar."],
["Exportar imagens das máquinas virtuais, enviá-las ao S3 e importá-las como AMIs","Cada servidor ficaria parado durante todo o processo."],
["Replatform de todos os servidores para o Fargate com imagens geradas por conversão","Exige mudanças e validação em cada aplicação."]],
"Prazo curto e sem alterações é rehost. MGN é o antigo Application Migration Service.",
["Descubra servidores e dependências.","Agrupe em ondas, começando pelas de menor risco.","Instale o agente e aguarde a sincronização.","Lance instâncias de teste, valide e faça o corte. Modernize depois."]);

add("sap","4.1","s412","Um banco Oracle de 6 TB deve ser migrado para Aurora PostgreSQL com menos de uma hora de parada. Há muitas procedures em PL/SQL. Quais DUAS ações compõem a solução?",2,[
["Converter o esquema e o código com o DMS Schema Conversion e tratar manualmente o que restar","A troca de mecanismo exige conversão de esquema e código."],
["Usar o AWS DMS com carga completa e captura contínua de alterações até o corte","Mantém o destino sincronizado e reduz a parada."],
["Restaurar um backup do RMAN diretamente no cluster do Aurora PostgreSQL","Formatos incompatíveis entre mecanismos."],
["Criar uma réplica de leitura do Oracle no Aurora PostgreSQL e promovê-la","Não existe réplica nativa entre esses mecanismos."],
["Usar o DataSync para copiar os arquivos de dados do Oracle ao Aurora","O DataSync copia arquivos, não converte bancos."]],
"Migração heterogênea tem sempre duas partes: conversão do esquema e migração dos dados com CDC.",
["Gere o relatório de avaliação para estimar o esforço.","Converta o esquema e crie índices secundários após a carga completa.","Execute a carga completa com CDC e a validação do DMS.","Pare a origem, espere o atraso zerar e aponte a aplicação."]);

add("sap","4.1","s413","Um sistema monolítico local será modernizado aos poucos, sem uma grande virada. Novas funções vão para serviços na AWS, e os usuários devem continuar usando a mesma URL. Qual padrão e componente usar?",1,[
["Strangler fig, com um ponto de entrada que direciona cada caminho ao monólito ou ao novo serviço","Permite substituir funções gradualmente e voltar com facilidade."],
["Blue/green, com um segundo monólito na AWS e troca completa do tráfego em uma única noite","É a grande virada que se quer evitar."],
["Lift and shift, com o monólito inteiro em uma instância EC2 do mesmo tamanho do servidor atual","Muda o local, sem modernizar."],
["Retire, com o desligamento do monólito e a compra de um produto pronto para substituí-lo","Não é gradual nem preserva as funções."]],
"'Aos poucos' e 'mesma URL' descrevem o strangler fig, com roteamento por caminho.",
["Coloque um API Gateway ou ALB à frente do monólito.","Extraia primeiro uma função com poucas dependências.","Direcione o caminho dela ao novo serviço.","Sincronize os dados por eventos e repita até desligar o monólito."]);

add("sap","4.1","s414","É preciso transferir 80 TB de um NFS local para o Amazon EFS por um Direct Connect de 1 Gbps, com verificação de integridade, agendamento e cópias incrementais até o corte. O que usar?",1,[
["AWS DataSync, com um agente local e uma tarefa agendada com limite de banda","Copia de NFS para EFS com verificação, agenda e transferência incremental."],
["AWS Storage Gateway, com um gateway de arquivos do S3 instalado no data center","Dá acesso local a dados no S3; não migra para o EFS."],
["AWS Transfer Family, com um servidor SFTP e um script de envio dos arquivos","Exige scripts e não oferece verificação nem controle incremental nativos."],
["AWS DMS, com uma instância de replicação ligada ao servidor NFS e ao EFS","O DMS migra bancos de dados."]],
"Migração de arquivos em massa e incremental é DataSync. Faça a conta: 80 TB a 1 Gbps levam cerca de oito dias em condições ideais.",
["Implante o agente perto do servidor NFS.","Crie os locais de origem e destino e a tarefa.","Execute a carga inicial e agende as incrementais.","No corte, bloqueie a gravação, faça a última execução e monte o EFS."]);

add("sap","4.2","s421","Uma aplicação em servidores físicos precisa de recuperação na AWS com RPO de segundos e RTO de minutos. O orçamento não permite manter servidores equivalentes ligados. O que usar?",1,[
["AWS Elastic Disaster Recovery, com replicação contínua para uma área de preparação de baixo custo","Só lança as instâncias completas no teste ou no desastre."],
["AWS Backup, com backups de hora em hora copiados para outra Região da organização e restauração por runbook","O RPO seria de uma hora."],
["Warm standby, com uma cópia reduzida de cada servidor sempre ligada na AWS","Atende, mas contraria a restrição de orçamento."],
["AMIs diárias dos servidores, com lançamento manual em caso de desastre","RPO de um dia e RTO alto."]],
"RPO de segundos sem computação ligada: Elastic Disaster Recovery. MGN é parecido, mas serve para migrar.",
["Instale o agente de replicação nos servidores.","Ajuste o modelo de lançamento de cada um.","Faça simulações periódicas sem afetar a origem.","Documente o retorno ao ambiente original."]);

add("sap","4.2","s422","Um sistema de pagamentos ativo-passivo em duas Regiões precisa de failover controlado por operadores, que funcione mesmo se a Região principal ou os planos de controle estiverem degradados. O que usar?",1,[
["Controles de roteamento do Application Recovery Controller, acionados pelos endpoints do cluster","O plano de dados do cluster fica em cinco Regiões e foi feito para funcionar durante falhas."],
["Edição manual dos registros do Route 53 pelo console no momento da falha da Região","Depende do plano de controle do Route 53 justamente durante o incidente."],
["Uma função Lambda na Região principal que altera os pesos dos registros do Route 53","Pode estar indisponível com a própria Região."],
["Uma stack do CloudFormation que recria os registros apontando para a Região secundária no desastre","Depende de planos de controle e é lenta."]],
"Princípio importante: em desastre, dependa do plano de dados, não do plano de controle.",
["Crie o cluster, o painel de controle e os controles de roteamento.","Associe-os a health checks nos registros de failover.","Adicione regras de segurança para nunca desligar as duas Regiões.","Guarde os endpoints do cluster no runbook e treine a operação."]);

add("sap","4.2","s423","Uma empresa definiu RTO de uma hora e RPO de quinze minutos para dez aplicações. Quer avaliar se as arquiteturas atuais cumprem as metas, receber recomendações e acompanhar desvios. Qual serviço usar?",1,[
["AWS Resilience Hub, com uma política de resiliência e avaliações periódicas por aplicação","Compara a arquitetura com as metas e recomenda melhorias."],
["AWS Trusted Advisor, com as verificações da categoria de tolerância a falhas ativadas","Dá verificações gerais, sem avaliar RTO e RPO."],
["AWS Fault Injection Service, com um experimento de interrupção para cada aplicação","Testa falhas, mas não avalia a política nem os desvios."],
["AWS Config, com um pacote de conformidade para configurações de backup","Verifica configuração, não estima a recuperação."]],
"Avaliar contra metas de RTO e RPO é Resilience Hub. Injetar falhas é FIS. Os dois se complementam.",
["Cadastre a aplicação a partir das stacks ou tags.","Defina a política com RTO e RPO por tipo de falha.","Execute a avaliação e trate as recomendações.","Agende avaliações diárias e alertas de desvio."]);

add("sap","4.2","s424","Uma aplicação usa Aurora Global Database, ECS e ALB em duas Regiões, com a secundária em warm standby. No último teste, o RTO estourou porque o ECS demorou a escalar e faltou cota na Região secundária. Quais DUAS ações corrigem?",2,[
["Solicitar antecipadamente cotas equivalentes na Região secundária e monitorá-las","Evita o limite de cota no momento do failover."],
["Aumentar a capacidade mínima do ECS na secundária e escalar como primeira etapa do runbook","Reduz o tempo até a capacidade plena."],
["Reduzir o número de zonas usadas na Região secundária para simplificar o ambiente","Diminui a resiliência."],
["Trocar o Aurora Global Database por cópias de snapshots de hora em hora","Piora RPO e RTO."],
["Aumentar o TTL dos registros de DNS da aplicação para vinte e quatro horas","Atrasa a troca dos clientes."]],
"O enunciado já deu as duas causas. Corrija exatamente elas e descarte mudanças em partes que funcionaram.",
["Compare as cotas das duas Regiões com o Service Quotas.","Crie alarmes de uso de cota.","Automatize a escala e o failover do banco em um runbook.","Repita o teste e registre o tempo por etapa."]);

add("sap","4.3","s431","Uma empresa quer se proteger de ransomware que comprometa a conta de produção. Os backups de RDS, EBS e EFS devem ser centralizados, imutáveis e testados regularmente. Qual solução é a mais completa?",1,[
["Políticas do AWS Backup na organização, cópia para cofre com Vault Lock em outra conta e testes de restauração","Cobre centralização, isolamento, imutabilidade e validação."],
["Snapshots automáticos de cada serviço na própria conta, com permissão de exclusão só para administradores","Um administrador comprometido apaga tudo."],
["Replicação contínua dos volumes e bancos para uma segunda conta mantida em outra Região","A replicação copia também os dados criptografados pelo ataque."],
["Exportação semanal dos dados para um bucket S3 com versionamento ativado na mesma conta","Não isola nem automatiza testes."]],
"Replicação não é backup: propaga o dano. Procure outra conta, imutabilidade e teste.",
["Crie a política de backup no Organizations.","Crie o cofre isolado com Vault Lock em modo de conformidade.","Use chaves KMS próprias da conta de backup.","Agende um plano de testes de restauração com validação."]);

add("sap","4.3","s432","Uma equipe quer comprovar que a aplicação suporta a perda de uma zona de disponibilidade em produção, com risco controlado. Como conduzir com o Fault Injection Service?",1,[
["Definir o estado estável, começar com escopo pequeno e usar alarmes como condição de parada","Segue o método da engenharia do caos e interrompe o teste se houver impacto."],
["Encerrar todas as instâncias de uma zona sem avisar e medir o tempo até a recuperação","Não controla o risco nem parte de uma hipótese."],
["Executar o teste apenas no ambiente de desenvolvimento, com uma única instância ativa","Não comprova nada sobre produção."],
["Executar o cenário completo em todas as zonas ao mesmo tempo para obter o pior resultado","Derruba a aplicação inteira."]],
"Procure os quatro elementos: hipótese, escopo limitado, condição de parada e aprendizado.",
["Descreva a hipótese com métricas de negócio.","Use o cenário de indisponibilidade de energia em uma zona.","Associe alarmes do CloudWatch como condição de parada.","Execute antes em homologação, depois em produção, e registre os achados."]);

add("sap","4.3","s433","Todas as instâncias em três zonas atendem uma aplicação que precisa de seis servidores para o pico. Se uma zona falhar, a capacidade deve continuar suficiente sem esperar novos lançamentos. Qual é a configuração mais econômica?",1,[
["Nove instâncias, três em cada zona de disponibilidade","Com a perda de uma zona restam seis, sem depender de escala."],
["Seis instâncias, duas em cada zona, com Auto Scaling","Restariam quatro até o lançamento de novas."],
["Doze instâncias, quatro em cada zona de disponibilidade","Atende, mas sobram duas em relação ao necessário."],
["Dezoito instâncias, seis em cada zona de disponibilidade","Atende, com custo muito maior que o necessário."]],
"Estabilidade estática: capacidade necessária dividida pelas zonas restantes. 6 ÷ 2 = 3 por zona, 9 no total.",
["Calcule o pico em número de instâncias.","Divida por zonas menos uma e multiplique pelo total de zonas.","Defina o mínimo do grupo com esse valor.","Valide com um experimento de perda de zona."]);
