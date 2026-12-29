// Fichas dos serviços e conceitos usados nas respostas corretas.
// chave: [nome, o que é, [funções], o que proporciona / quando usar, não confunda com]
window.SERVICOS = {
  // Entrega de software
  codepipeline: ["AWS CodePipeline", "Orquestrador de entrega contínua. Ele não compila nem implanta: coordena, em estágios, os serviços que fazem isso.", ["Inicia o fluxo a partir de mudanças no código, por branch, tag ou caminho", "Encadeia estágios de build, teste, aprovação e deploy", "Passa artefatos entre estágios por um bucket S3", "Implanta em outras contas e Regiões e reverte estágios com falha"], "Um caminho único, repetível e auditável do commit até a produção.", "CodeBuild executa comandos; CodeDeploy troca a versão no ar; CodePipeline liga tudo."],
  codebuild: ["AWS CodeBuild", "Serviço gerenciado de build. Cria um contêiner temporário, executa os comandos do `buildspec.yml` e o descarta.", ["Compila código, gera imagens e executa testes", "Publica relatórios de teste e cobertura", "Reaproveita dependências e camadas com cache", "Acessa recursos privados quando ligado a uma VPC"], "Build sem manter servidores, com cobrança pelo tempo de execução.", "Não é orquestrador (CodePipeline) nem ferramenta de implantação (CodeDeploy)."],
  codedeploy: ["AWS CodeDeploy", "Serviço que controla como uma nova versão substitui a antiga em EC2, servidores locais, Lambda e ECS.", ["Implanta in-place ou blue/green", "Desloca tráfego de uma vez, em canary ou de forma linear", "Executa scripts ou funções em hooks do ciclo de vida", "Reverte sozinho por falha ou alarme do CloudWatch"], "Atualizações com menos risco e retorno rápido à versão anterior.", "O CodeDeploy não compila código: ele recebe um artefato pronto."],
  codeartifact: ["AWS CodeArtifact", "Repositório gerenciado de pacotes de software, como npm, Maven, PyPI e NuGet.", ["Guarda e versiona pacotes internos", "Busca e armazena pacotes públicos por meio de upstreams", "Controla de onde cada pacote pode vir", "Autoriza o acesso com o IAM"], "Uma fonte única e controlada de dependências para pessoas e pipelines.", "ECR guarda imagens de contêiner; CodeArtifact guarda bibliotecas."],
  ecr: ["Amazon Elastic Container Registry (ECR)", "Registro gerenciado de imagens de contêiner, integrado ao ECS, ao EKS e ao Lambda.", ["Armazena e versiona imagens por tag e digest", "Impede a sobrescrita com tags imutáveis", "Apaga imagens antigas com políticas de ciclo de vida", "Varre vulnerabilidades e replica entre Regiões e contas"], "Imagens seguras e disponíveis perto de onde os contêineres rodam.", "O ECR guarda a imagem; ECS e EKS a executam."],
  imagebuilder: ["EC2 Image Builder", "Serviço que automatiza a criação, o teste e a distribuição de imagens de máquina (AMIs) e de contêiner.", ["Parte de uma imagem base e aplica componentes de configuração", "Testa a imagem antes de liberar", "Executa em agenda", "Distribui para outras contas e Regiões"], "Imagens padronizadas e atualizadas sem trabalho manual.", "Patch Manager corrige instâncias em uso; Image Builder gera uma imagem nova."],
  sam: ["AWS Serverless Application Model (SAM)", "Extensão do CloudFormation com sintaxe curta para aplicações serverless, acompanhada de uma CLI.", ["Declara funções, APIs e tabelas em poucas linhas", "Testa funções localmente", "Publica versões e aliases do Lambda", "Configura o deslocamento gradual com o CodeDeploy"], "Menos código para descrever e implantar aplicações serverless.", "O SAM vira CloudFormation na implantação; não é um mecanismo separado."],
  signer: ["AWS Signer", "Serviço gerenciado de assinatura de código e de imagens de contêiner.", ["Assina artefatos com um perfil de assinatura", "Gerencia certificados e chaves de assinatura", "Permite revogar assinaturas", "Registra o uso no CloudTrail"], "Prova de que o artefato veio de uma origem confiável e não foi alterado.", "Assinar prova a origem; procurar vulnerabilidades é papel do Inspector."],

  // Infraestrutura e operação
  cloudformation: ["AWS CloudFormation", "Serviço de infraestrutura como código. Você descreve os recursos em um template, e ele os cria, atualiza e remove como uma stack.", ["Mostra o impacto antes de aplicar, com change sets", "Reverte quando a operação falha", "Implanta em várias contas e Regiões com StackSets", "Detecta drift, importa recursos e valida regras com Hooks"], "Ambientes repetíveis, versionados e com ordem de criação controlada.", "Ele provisiona recursos; o estado interno dos servidores fica com o Systems Manager."],
  cdk: ["AWS Cloud Development Kit (CDK)", "Framework para definir infraestrutura em linguagens como TypeScript, Python e Java. Gera templates do CloudFormation.", ["Oferece constructs reutilizáveis com bons padrões", "Sintetiza o template com `cdk synth`", "Aplica regras a toda a árvore com aspects", "Permite testar a infraestrutura como código comum"], "Reuso e abstração para times que preferem programar a escrever YAML.", "Quem cria os recursos continua sendo o CloudFormation."],
  appconfig: ["AWS AppConfig", "Recurso do Systems Manager para publicar configurações e feature flags sem novo deploy da aplicação.", ["Valida a configuração antes de publicar", "Libera a mudança aos poucos", "Reverte se um alarme disparar", "Entrega os valores à aplicação por agente ou extensão"], "Mudanças de comportamento em execução com risco controlado.", "Parameter Store guarda valores; AppConfig controla como a mudança é liberada."],
  ssm: ["AWS Systems Manager", "Conjunto de ferramentas para operar servidores e recursos da AWS em escala, sem abrir portas de acesso.", ["Automation executa runbooks com limite de concorrência e de erros", "State Manager mantém o estado desejado", "Patch Manager aplica atualizações", "Run Command, Session Manager e Inventory executam, acessam e inventariam"], "Operação padronizada e auditável de frotas grandes, na AWS e fora dela.", "Config avalia a configuração; Systems Manager executa a correção."],
  config: ["AWS Config", "Serviço que registra a configuração dos recursos ao longo do tempo e avalia se ela segue suas regras.", ["Mantém o histórico de configuração", "Avalia recursos com regras gerenciadas ou próprias", "Dispara remediação pelo Systems Manager", "Agrupa regras em pacotes e consolida contas com agregadores"], "Conformidade contínua, inclusive de recursos que já existiam.", "CloudTrail diz quem fez a chamada; Config diz como o recurso ficou."],
  organizations: ["AWS Organizations", "Serviço que reúne várias contas sob uma gestão central, agrupadas em unidades organizacionais (OUs).", ["SCPs limitam o que os principais das contas podem fazer", "RCPs limitam quem pode acessar os recursos das contas", "Políticas de tags e de backup padronizam o uso", "Consolida a cobrança e delega a administração de serviços"], "Limites de segurança que valem até para administradores das contas-membro.", "SCP e RCP não concedem acesso: só definem o máximo permitido."],
  controltower: ["AWS Control Tower", "Serviço que monta e governa um ambiente multiconta seguindo boas práticas, a chamada landing zone.", ["Cria a estrutura com contas de logs e de auditoria", "Aplica controles preventivos, detectivos e proativos", "Provisiona contas padronizadas com o Account Factory", "Integra-se ao Terraform por meio do AFT"], "Um ambiente multiconta governado sem construir tudo do zero.", "Organizations é a base; Control Tower automatiza a configuração por cima dela."],
  servicequotas: ["Service Quotas", "Painel central dos limites de uso dos serviços da AWS, que valem por conta e, em geral, por Região.", ["Mostra o valor e o uso das cotas compatíveis", "Recebe pedidos de aumento", "Cria alarmes de uso com o CloudWatch", "Aplica um modelo de cotas a contas novas"], "Crescimento e failover sem surpresas com limites.", "Aumentar a cota não reserva capacidade; para isso existem as reservas de capacidade."],
  health: ["AWS Health", "Fonte oficial de informações sobre eventos da AWS que afetam os seus recursos.", ["Informa manutenções programadas e desativações", "Avisa sobre problemas nos serviços", "Envia eventos ao EventBridge", "Consolida a visão da organização"], "Tempo para agir antes que uma manutenção vire indisponibilidade.", "CloudWatch mede seus recursos; Health informa o que ocorre do lado da AWS."],

  // Computação
  ec2: ["Amazon EC2", "Servidores virtuais com controle sobre sistema operacional, tamanho, rede e armazenamento.", ["Oferece famílias para diferentes cargas", "Verifica o status do host e da instância", "Recupera a instância em outro host após falha de hardware", "Usa volumes EBS que persistem fora do host"], "Controle total do servidor quando serviços gerenciados não atendem.", "Verificação do sistema indica falha do host; a da instância indica problema no sistema operacional."],
  spot: ["Instâncias Spot do Amazon EC2", "Capacidade ociosa do EC2 vendida com desconto de até 90%, que a AWS pode retomar com aviso de dois minutos.", ["Fornece computação barata para cargas tolerantes a falhas", "Combina vários tipos e zonas para reduzir interrupções", "Avisa antes da interrupção", "Integra-se a Auto Scaling, ECS, EKS e EMR"], "Grande economia em lote, renderização e CI, com progresso salvo.", "Savings Plans dão desconto por compromisso, sem risco de interrupção."],
  autoscaling: ["Amazon EC2 Auto Scaling", "Serviço que mantém a quantidade certa de instâncias e substitui as que falham.", ["Escala por métrica, agenda ou previsão", "Repõe instâncias não saudáveis e distribui entre zonas", "Troca a versão da frota com instance refresh", "Executa ações com lifecycle hooks e acelera com warm pools"], "Desempenho no pico, economia no vale e autorrecuperação.", "O balanceador distribui o tráfego; o Auto Scaling muda a quantidade de servidores."],
  lambda: ["AWS Lambda", "Serviço que executa código em resposta a eventos, sem servidores para gerenciar.", ["Escala conforme o número de eventos", "Consome filas, streams, APIs e eventos de outros serviços", "Publica versões e aliases, com divisão de tráfego", "Controla a concorrência reservada e provisionada"], "Cobrança por uso e nenhuma administração de servidor. A invocação comum dura até 30 minutos.", "Para fluxos longos com várias etapas, use Step Functions ou funções duráveis."],
  ecs: ["Amazon Elastic Container Service (ECS)", "Orquestrador de contêineres da AWS. Decide onde rodar as tarefas e mantém a quantidade desejada.", ["Executa em Fargate ou em instâncias EC2", "Substitui tarefas que falham", "Implanta de forma gradual, blue/green ou canary", "Reverte com circuit breaker de implantação"], "Contêineres em produção com menos complexidade que o Kubernetes.", "Fargate é a computação sem servidor usada pelo ECS; EKS é o Kubernetes gerenciado."],
  eks: ["Amazon EKS e EKS Pod Identity", "O EKS é o Kubernetes gerenciado da AWS. O Pod Identity entrega credenciais do IAM a cada aplicação do cluster.", ["Opera o plano de controle do Kubernetes", "Associa um papel do IAM a uma service account", "Fornece credenciais temporárias aos pods", "Permite usar o mesmo papel em vários clusters"], "Privilégio mínimo por aplicação, sem chaves fixas.", "IRSA faz algo parecido, mas exige um provedor OIDC por cluster."],
  outposts: ["AWS Outposts", "Equipamento da AWS instalado no seu prédio, que executa serviços da AWS localmente.", ["Roda EC2, EBS, ECS e RDS no local", "Usa as mesmas APIs e ferramentas da Região", "Estende a VPC para o data center", "É instalado e mantido pela AWS"], "Baixíssima latência e dados no local, com a experiência da nuvem.", "Local Zones ficam em instalações da AWS; Outposts fica na sua."],

  // Integração
  stepfunctions: ["AWS Step Functions", "Orquestrador de fluxos de trabalho, definidos como máquinas de estados.", ["Coordena chamadas a serviços da AWS e a APIs", "Trata erros com novas tentativas e desvios", "Espera por tempo, evento ou aprovação humana", "Registra o histórico de cada execução"], "Processos longos e confiáveis sem código de controle. Standard dura até um ano; Express, até cinco minutos.", "EventBridge reage a eventos; Step Functions controla a sequência de etapas."],
  eventbridge: ["Amazon EventBridge", "Barramento de eventos que recebe acontecimentos e os encaminha conforme regras.", ["Filtra eventos por padrão de conteúdo", "Envia a destinos como Lambda, SQS, Step Functions e Systems Manager", "Troca eventos entre contas e Regiões", "Agenda tarefas com o Scheduler"], "Automação e integração desacopladas, sem consultar serviços em ciclo.", "SNS distribui mensagens a muitos assinantes; EventBridge roteia por conteúdo e origem."],
  sqs: ["Amazon SQS", "Fila de mensagens gerenciada que separa quem produz de quem processa.", ["Guarda mensagens com durabilidade por até 14 dias", "Absorve picos enquanto os consumidores trabalham no próprio ritmo", "Separa mensagens com falha em filas de mensagens mortas", "Oferece filas padrão e FIFO, com ordem e deduplicação"], "Sistemas que não perdem pedidos quando uma parte fica lenta ou cai.", "Na fila, cada mensagem é trabalho de um consumidor; no SNS, todos os assinantes recebem uma cópia."],
  sns: ["Amazon SNS", "Serviço de publicação e assinatura: uma mensagem enviada a um tópico chega a todos os assinantes.", ["Entrega a filas SQS, Lambda, HTTP, e-mail e SMS", "Filtra mensagens por assinatura", "Notifica pessoas a partir de alarmes", "Oferece tópicos padrão e FIFO"], "Fan-out: um evento aciona vários processos independentes.", "SNS envia na hora; para guardar até o consumidor estar pronto, combine com SQS."],
  apigw: ["Amazon API Gateway", "Porta de entrada gerenciada para APIs REST, HTTP e WebSocket.", ["Recebe chamadas e as encaminha a Lambda, HTTP ou serviços da AWS", "Autentica com IAM, Cognito ou autorizadores", "Limita a taxa de requisições", "Direciona caminhos e estágios a destinos diferentes"], "APIs seguras e escaláveis sem manter servidores de entrada.", "O ALB também roteia por caminho, mas não tem os recursos de gestão de API."],

  // Rede
  natgw: ["NAT gateway", "Recurso da VPC que permite a sub-redes privadas iniciar conexões para fora, sem aceitar conexões iniciadas da internet.", ["Traduz endereços privados em um IP público", "Escala automaticamente a largura de banda", "Atua por zona, no modo zonal tradicional", "Cobra por hora e por GB processado"], "Saída para atualizações e APIs externas mantendo os servidores privados.", "Para S3 e DynamoDB, um endpoint de gateway evita o custo do NAT."],
  privatelink: ["Endpoints de VPC e AWS PrivateLink", "Formas de acessar serviços de modo privado, sem passar pela internet.", ["Endpoint de gateway atende S3 e DynamoDB sem custo adicional", "Endpoint de interface cria um IP privado para serviços compatíveis", "Expõe o seu próprio serviço a outras contas", "Restringe o acesso com políticas de endpoint"], "Acesso privado a um serviço específico, mesmo com CIDRs sobrepostos.", "Peering e Transit Gateway conectam redes inteiras; PrivateLink expõe só um serviço."],
  tgw: ["AWS Transit Gateway", "Roteador central que conecta VPCs, VPNs e Direct Connect em uma Região.", ["Liga milhares de redes em formato de estrela", "Separa ambientes com tabelas de rotas", "Encaminha o tráfego a uma VPC de inspeção", "Mantém ida e volta na mesma zona com o modo appliance"], "Uma rede de muitas VPCs simples de administrar.", "Peering é direto e sem cobrança por processamento, mas não é transitivo."],
  peering: ["VPC peering", "Conexão direta e privada entre duas VPCs, na mesma conta ou não, e entre Regiões.", ["Encaminha tráfego por endereços privados", "Não depende de gateway ou equipamento intermediário", "Não cobra por hora nem por processamento", "Exige CIDRs que não se sobreponham"], "O caminho mais barato para muito tráfego entre poucas VPCs.", "Não é transitivo: se A fala com B e B com C, A não alcança C."],
  lattice: ["Amazon VPC Lattice", "Rede de aplicação gerenciada que conecta serviços em VPCs e contas diferentes.", ["Descobre e conecta serviços em EC2, ECS, EKS e Lambda", "Roteia por caminho, método ou peso", "Autoriza chamadas com políticas do IAM", "Funciona com CIDRs sobrepostos"], "Comunicação segura entre microsserviços sem sidecars nem malha de rede própria.", "Transit Gateway conecta redes por IP; Lattice conecta serviços na camada de aplicação."],
  elb: ["Elastic Load Balancing", "Família de balanceadores que distribui o tráfego entre destinos saudáveis.", ["ALB roteia HTTP por host, caminho e cabeçalho", "NLB atende TCP e UDP com alta vazão", "GWLB encaminha o tráfego a firewalls virtuais", "Verifica a saúde e retira destinos com falha"], "Alta disponibilidade e troca gradual entre versões por target groups.", "Balanceadores são regionais; para entrada global, use Global Accelerator, CloudFront ou Route 53."],
  route53: ["Amazon Route 53", "Serviço de DNS da AWS, que também verifica a saúde dos destinos e registra domínios.", ["Resolve nomes públicos e privados", "Roteia por failover, latência, peso ou geografia", "Executa health checks de endpoints e alarmes", "Combina verificações em health checks calculados"], "Direcionamento de usuários e failover entre Regiões.", "A troca por DNS depende do TTL e do cache do cliente; Global Accelerator não."],
  resolver: ["Route 53 Resolver", "Resolvedor de DNS da VPC, com endpoints para integrar o DNS do data center.", ["Endpoint de entrada recebe consultas vindas do data center", "Endpoint de saída envia consultas ao DNS local", "Regras definem para onde vai cada domínio", "Compartilha regras entre contas com o RAM"], "Nomes resolvidos nos dois sentidos em ambientes híbridos.", "Zona hospedada guarda os registros; o Resolver encaminha as consultas."],
  globalaccelerator: ["AWS Global Accelerator", "Serviço que leva o tráfego do usuário à sua aplicação pela rede global da AWS.", ["Fornece IPs anycast fixos", "Aceita TCP e UDP", "Escolhe a Região saudável mais próxima", "Desvia o tráfego rapidamente, sem depender de DNS"], "Menor latência e failover rápido para aplicações globais.", "CloudFront faz cache de conteúdo HTTP; Global Accelerator não faz cache."],
  dx: ["AWS Direct Connect", "Conexão física dedicada entre o seu data center e a AWS, sem usar a internet pública.", ["Oferece largura de banda e latência mais previsíveis", "Conecta VPCs e serviços públicos por interfaces virtuais", "Troca rotas por BGP", "Combina locais e equipamentos para redundância"], "Base de rede híbrida para cargas críticas ou com muito volume.", "Não é criptografado por padrão; use MACsec ou uma VPN por cima."],
  networkfirewall: ["AWS Network Firewall", "Firewall de rede gerenciado e com estado, para proteger VPCs.", ["Filtra por IP, porta, protocolo e domínio", "Usa regras Suricata para detectar e bloquear ameaças", "Inspeciona tráfego entre VPCs e de saída", "Escala automaticamente"], "Inspeção centralizada sem manter equipamentos virtuais.", "WAF analisa requisições HTTP; security groups filtram por recurso; Network Firewall protege a rede."],
  ipam: ["Amazon VPC IP Address Manager (IPAM)", "Serviço para planejar, distribuir e acompanhar endereços IP.", ["Organiza faixas em pools hierárquicos", "Aloca CIDRs para VPCs automaticamente", "Aponta sobreposições e uso", "Compartilha pools com outras contas"], "Fim das planilhas de IP e dos conflitos entre redes.", "O IPAM gerencia faixas de endereços; não cria a conectividade."],
  ram: ["AWS Resource Access Manager (RAM)", "Serviço para compartilhar recursos com outras contas sem duplicá-los.", ["Compartilha sub-redes, Transit Gateways, regras do Resolver e pools do IPAM", "Compartilha com contas, OUs ou toda a organização", "Define o que cada participante pode fazer", "Mantém a propriedade na conta de origem"], "Recursos centrais usados por muitas contas, com menos custo e repetição.", "Papéis entre contas dão acesso a uma conta; o RAM compartilha o recurso em si."],
  flowlogs: ["VPC Flow Logs", "Registro dos metadados do tráfego IP das interfaces de rede da VPC.", ["Registra origem, destino, portas, bytes e decisão", "Cobre VPC, sub-rede ou interface", "Envia a CloudWatch Logs, S3 ou Firehose", "Ajuda a diagnosticar bloqueios e investigar incidentes"], "Visibilidade de quem conversou com quem na rede.", "Não captura o conteúdo dos pacotes; para isso existe o Traffic Mirroring."],
  cloudfront: ["Amazon CloudFront", "Rede de entrega de conteúdo que atende usuários a partir de pontos de presença no mundo todo.", ["Guarda conteúdo em cache perto do usuário", "Consolida buscas à origem com o Origin Shield", "Protege a origem, com integração a WAF e Shield", "Executa código na borda com CloudFront Functions e Lambda@Edge"], "Menos latência, menos carga na origem e menor custo de transferência.", "Global Accelerator otimiza a rota, mas não armazena conteúdo."],

  // Dados e armazenamento
  s3: ["Amazon S3", "Armazenamento de objetos com altíssima durabilidade e capacidade praticamente ilimitada.", ["Oferece classes para cada frequência de acesso", "Move e expira objetos com regras de ciclo de vida", "Impede exclusão e alteração com o Object Lock", "Controla acesso e exige TLS com políticas de bucket"], "Base para data lakes, backups, logs e conteúdo estático, com custo ajustável.", "EBS é disco de instância; EFS é sistema de arquivos compartilhado; S3 é acessado por API."],
  efs: ["Amazon Elastic File System (EFS)", "Sistema de arquivos NFS gerenciado, compartilhado por muitas instâncias, contêineres e funções Linux.", ["Cresce e diminui automaticamente", "Fica disponível em várias zonas", "Move arquivos pouco usados para classes mais baratas", "Controla acesso com pontos de acesso e IAM"], "Arquivos compartilhados sem dimensionar disco.", "Para SMB e Windows, use FSx for Windows File Server."],
  fsx: ["Amazon FSx for Windows File Server", "Servidor de arquivos Windows gerenciado.", ["Compartilha arquivos por SMB", "Integra-se ao Active Directory e respeita ACLs NTFS", "Faz failover automático no modo Multi-AZ", "Cria backups e cópias de sombra"], "Migração de compartilhamentos Windows sem mudar as aplicações.", "FSx for Lustre atende alto desempenho; EFS atende NFS em Linux."],
  aurora: ["Amazon Aurora", "Banco relacional gerenciado, compatível com MySQL e PostgreSQL, com armazenamento distribuído em três zonas.", ["Mantém seis cópias dos dados e faz failover para réplicas", "Escala leitura com até 15 réplicas", "Replica entre Regiões com o Global Database", "Oferece Serverless v2 e a opção I/O-Optimized"], "Desempenho e disponibilidade maiores com SQL conhecido.", "No Global Database, a gravação ocorre na Região principal. Para gravar em várias, avalie DynamoDB ou Aurora DSQL."],
  rdsproxy: ["Amazon RDS Proxy", "Intermediário gerenciado entre a aplicação e o banco RDS ou Aurora.", ["Reaproveita um conjunto de conexões", "Absorve picos de novas conexões", "Reduz o tempo percebido de failover", "Usa credenciais do Secrets Manager e autenticação do IAM"], "Banco estável com muitas funções Lambda ou conexões curtas.", "Réplicas de leitura aumentam a capacidade de leitura; o proxy administra conexões."],
  dynamodb: ["Amazon DynamoDB", "Banco NoSQL de chave-valor e documentos, serverless, com resposta em milissegundos.", ["Escala sob demanda ou com capacidade provisionada", "Replica e aceita gravação em várias Regiões com tabelas globais", "Expira itens com TTL", "Publica mudanças com streams"], "Desempenho constante em qualquer escala para acessos por chave.", "Consultas variadas e junções pedem banco relacional; DAX só acrescenta cache."],
  elasticache: ["Amazon ElastiCache", "Cache em memória gerenciado, compatível com Valkey, Redis OSS e Memcached.", ["Responde em menos de um milissegundo", "Guarda sessões e resultados de consultas", "Replica entre zonas com failover automático", "Expira dados com TTL"], "Aplicações sem estado local e menos carga no banco.", "DAX é cache específico do DynamoDB; MemoryDB é banco durável em memória."],
  lakeformation: ["AWS Lake Formation", "Camada de governança e permissões para data lakes no S3.", ["Concede acesso por banco, tabela, coluna e linha", "Usa tags para autorizar em escala", "Compartilha tabelas entre contas sem copiar dados", "Vale para Athena, Redshift Spectrum, Glue e EMR"], "Um só lugar para definir quem vê qual dado.", "Políticas do S3 protegem objetos; não entendem linhas e colunas."],
  cleanrooms: ["AWS Clean Rooms", "Ambiente para empresas analisarem dados em conjunto sem revelar os registros brutos.", ["Cria colaborações entre contas", "Restringe consultas com regras de análise", "Exige agregação mínima nos resultados", "Lê os dados onde eles estão"], "Colaboração com parceiros preservando a privacidade.", "Data Exchange entrega dados a terceiros; Clean Rooms só libera o resultado permitido."],
  athena: ["Amazon Athena", "Serviço de consultas SQL diretamente sobre arquivos no S3, sem servidores.", ["Consulta CSV, JSON, Parquet e tabelas Iceberg", "Usa o catálogo do AWS Glue", "Reduz a leitura com partições e formatos em coluna", "Cobra pelo volume lido no modo padrão"], "Análise de logs e data lakes sem carregar dados em um banco.", "Logs Insights consulta o CloudWatch Logs; Athena consulta o S3."],
  firehose: ["Amazon Data Firehose", "Serviço que recebe dados em fluxo e os entrega a um destino, sem administração.", ["Agrupa, comprime e converte registros", "Transforma dados com Lambda", "Entrega a S3, Redshift, OpenSearch e outros", "Escala e tenta novamente de forma automática"], "Ingestão quase em tempo real sem escrever consumidores.", "Kinesis Data Streams guarda o fluxo para vários consumidores; Firehose apenas entrega."],

  // Observabilidade
  cloudwatch: ["Amazon CloudWatch", "Serviço central de métricas, logs, alarmes e painéis da AWS.", ["Coleta métricas dos serviços e, com o agente, memória e disco", "Armazena logs e os transforma em métricas com filtros", "Alerta por limite, por anomalia ou por combinação de alarmes", "Encaminha logs com filtros de assinatura"], "Saber quando algo sai do normal e agir automaticamente.", "CloudTrail registra quem chamou a API; CloudWatch mostra como o sistema se comporta."],
  appsignals: ["CloudWatch Application Signals", "Recurso de monitoramento de desempenho de aplicações, com foco em objetivos de nível de serviço.", ["Coleta latência, erros e volume por operação", "Define SLOs e calcula o orçamento de erro", "Alerta pela velocidade de consumo do orçamento", "Mostra dependências entre serviços"], "Decisões baseadas no que o usuário percebe, e não só em CPU.", "Alarme comum observa uma métrica agora; SLO avalia o cumprimento de uma meta no período."],
  rumsynthetics: ["CloudWatch RUM e Synthetics", "Dois recursos que medem a experiência do usuário: um com pessoas reais, outro com robôs.", ["RUM coleta tempo de carregamento e erros no navegador", "RUM separa os dados por país, página e dispositivo", "Synthetics executa roteiros em agenda, os canários", "Synthetics avisa sobre falhas mesmo sem tráfego"], "Encontrar problemas que as métricas do servidor não mostram.", "RUM depende de visitas reais; Synthetics simula o usuário."],
  xray: ["AWS X-Ray", "Serviço de rastreamento que acompanha uma requisição por todos os componentes.", ["Mede o tempo de cada trecho", "Desenha o mapa de serviços", "Filtra por anotações indexadas", "Controla o custo com amostragem"], "Localizar gargalos e erros em sistemas distribuídos.", "Logs contam o que houve em um componente; o rastreamento liga todos eles."],
  adot: ["AWS Distro for OpenTelemetry", "Distribuição do OpenTelemetry, padrão aberto de telemetria, com suporte da AWS.", ["Coleta métricas e rastreamentos com SDKs e agentes", "Processa os dados em um coletor", "Exporta a CloudWatch, X-Ray e ferramentas de terceiros", "Funciona em EC2, ECS, EKS e Lambda"], "Instrumentar uma vez e trocar de ferramenta sem mexer no código.", "Ele coleta e envia; armazenar e exibir cabe ao X-Ray, ao CloudWatch ou a outra ferramenta."],
  cloudtrail: ["AWS CloudTrail", "Registro de auditoria das chamadas de API e ações na conta.", ["Mostra quem fez o quê, quando e de onde", "Reúne toda a organização em uma trilha", "Comprova que os arquivos não foram alterados", "Registra eventos de dados, quando ativados"], "Auditoria, investigação e base para automações de segurança.", "Config guarda o estado do recurso; CloudTrail guarda a ação e o autor."],

  // Segurança e identidade
  iam: ["AWS Identity and Access Management (IAM) e STS", "O IAM define quem pode fazer o quê na AWS. O STS emite credenciais temporárias para papéis.", ["Concede permissões com políticas em papéis e recursos", "Limita o máximo com permissions boundaries", "Autoriza por tags, no modelo ABAC", "Aceita identidades externas por OIDC, SAML e confiança entre contas"], "Privilégio mínimo e acesso sem chaves de longa duração.", "Negação explícita sempre vence; boundary e SCP limitam, mas não concedem."],
  identitycenter: ["AWS IAM Identity Center", "Login único das pessoas da empresa nas contas da AWS e em aplicações.", ["Conecta-se a provedores como Entra ID e Okta por SAML", "Sincroniza usuários e grupos por SCIM", "Distribui conjuntos de permissões pelas contas", "Emite credenciais temporárias para console e CLI"], "Um só ponto para dar e retirar acesso da força de trabalho.", "Cognito autentica clientes das suas aplicações; Identity Center atende funcionários."],
  rolesanywhere: ["IAM Roles Anywhere", "Recurso que dá credenciais temporárias da AWS a cargas fora dela, usando certificados X.509.", ["Confia na sua autoridade certificadora", "Troca o certificado por credenciais de um papel", "Restringe o acesso por atributos do certificado", "Limita permissões com perfis"], "Servidores locais usando a AWS sem chaves de acesso fixas.", "Para sistemas que emitem tokens, como o GitHub, use federação OIDC."],
  cognito: ["Amazon Cognito", "Serviço de cadastro, login e controle de acesso para usuários de aplicações.", ["Grupos de usuários autenticam e emitem tokens", "Aceita login social, SAML e OIDC", "Grupos de identidades trocam tokens por credenciais da AWS", "Leva atributos, como o ID do cliente, no token"], "Autenticação pronta, com contexto para separar clientes em um SaaS.", "Para funcionários acessarem contas da AWS, use o IAM Identity Center."],
  accessanalyzer: ["IAM Access Analyzer", "Ferramenta que analisa políticas para mostrar acessos externos ou desnecessários.", ["Aponta recursos acessíveis de fora da zona de confiança", "Identifica permissões não usadas", "Valida políticas antes da aplicação", "Gera políticas com base no uso registrado"], "Descobrir exposição indevida e chegar ao privilégio mínimo.", "GuardDuty detecta comportamento suspeito; Access Analyzer avalia o que as políticas permitem."],
  kms: ["AWS Key Management Service (KMS)", "Serviço que cria e controla chaves criptográficas, protegidas por módulos de hardware.", ["Criptografa dados de dezenas de serviços da AWS", "Controla o uso com políticas de chave, inclusive entre contas", "Faz rotação e oferece chaves multi-Região", "Assina e verifica, inclusive com ML-DSA"], "Criptografia com controle de acesso e auditoria de cada uso.", "A chave gerenciada pela AWS não pode ser compartilhada; a gerenciada pelo cliente, sim."],
  cloudhsm: ["AWS CloudHSM", "Módulos de segurança de hardware dedicados a você, dentro da sua VPC.", ["Gera e guarda chaves em equipamento exclusivo", "Deixa os usuários do HSM sob seu controle", "Oferece interfaces PKCS#11, JCE e OpenSSL", "Replica chaves entre os HSMs do cluster"], "Atender normas que exigem HSM de uso exclusivo.", "KMS é mais simples e integrado; CloudHSM dá mais controle e mais trabalho."],
  secrets: ["AWS Secrets Manager", "Cofre gerenciado para senhas, chaves de API e outras credenciais.", ["Guarda segredos criptografados com o KMS", "Troca credenciais automaticamente, em agenda", "Entrega o valor por API, com permissão do IAM", "Replica segredos entre Regiões"], "Credenciais fora do código e trocadas sem intervenção.", "Parameter Store também guarda valores, mas não tem rotação nativa."],
  guardduty: ["Amazon GuardDuty", "Detector de ameaças que analisa continuamente a atividade das contas.", ["Analisa eventos do CloudTrail, fluxos de rede e DNS", "Usa inteligência de ameaças e aprendizado de máquina", "Aponta credenciais ou instâncias comprometidas", "Envia achados ao EventBridge e ao Security Hub"], "Perceber ataques em andamento sem instalar infraestrutura.", "Inspector encontra falhas antes do ataque; GuardDuty encontra sinais do ataque."],
  inspector: ["Amazon Inspector", "Verificador contínuo de vulnerabilidades de software e de exposição de rede.", ["Analisa instâncias EC2, imagens do ECR e funções Lambda", "Compara pacotes com bases de CVEs", "Prioriza conforme o ambiente", "Integra-se a pipelines e ao Security Hub"], "Saber o que corrigir primeiro, antes que seja explorado.", "Ele identifica; quem aplica a correção é o Patch Manager ou um novo build."],
  macie: ["Amazon Macie", "Serviço que descobre dados sensíveis em buckets do S3.", ["Identifica dados pessoais, financeiros e credenciais", "Aceita padrões próprios, como CPF", "Avalia a exposição dos buckets", "Publica achados no EventBridge"], "Saber onde estão os dados sensíveis, em apoio à LGPD.", "GuardDuty observa o acesso; Macie observa o conteúdo."],
  securityhub: ["AWS Security Hub", "Painel que reúne achados de segurança e avalia as contas contra padrões reconhecidos.", ["Centraliza achados de GuardDuty, Inspector, Macie e parceiros", "Avalia padrões como PCI DSS e CIS com o Security Hub CSPM", "Agrega contas e Regiões", "Aciona correções pelo EventBridge"], "Visão única da postura de segurança da organização.", "Ele consolida achados; os logs brutos ficam no Security Lake."],
  securitylake: ["Amazon Security Lake", "Data lake de segurança que reúne logs de várias origens em um formato padrão.", ["Coleta CloudTrail, Flow Logs, DNS e fontes de terceiros", "Converte os dados para o padrão OCSF", "Guarda tudo no S3 da sua conta", "Dá acesso a ferramentas assinantes, como um SIEM"], "Investigação em uma só base, sem tratar cada formato.", "Security Hub trabalha com achados; Security Lake, com eventos."],
  firewallmanager: ["AWS Firewall Manager", "Gestão central de regras de proteção em todas as contas da organização.", ["Aplica políticas de WAF, Shield Advanced e Network Firewall", "Audita e padroniza security groups", "Protege recursos novos automaticamente", "Aponta e corrige o que está fora do padrão"], "A mesma proteção em toda parte, sem depender de cada equipe.", "Ele não filtra tráfego: distribui as regras de quem filtra."],
  waf: ["AWS WAF", "Firewall de aplicações web, que analisa requisições HTTP e HTTPS.", ["Bloqueia injeção de SQL e XSS", "Limita requisições por origem", "Usa regras gerenciadas ou próprias", "Protege CloudFront, ALB, API Gateway e outros"], "Barrar ataques à aplicação antes que cheguem ao código.", "Shield trata DDoS; Network Firewall trata o tráfego da VPC."],
  artifact: ["AWS Artifact", "Portal com relatórios de conformidade e contratos da AWS.", ["Fornece relatórios SOC, ISO e PCI da AWS", "Permite aceitar e gerir contratos", "Avisa sobre novas versões", "Atende auditores sem abrir chamado"], "Comprovar os controles que são responsabilidade da AWS.", "Ele não avalia o seu ambiente; para isso use Security Hub, Config ou Audit Manager."],

  // IA
  bedrock: ["Amazon Bedrock", "Serviço que dá acesso, por API, a modelos de IA generativa de vários fornecedores.", ["Invoca modelos sob demanda ou em lote", "Reduz custo com cache de prompt", "Distribui chamadas com inferência entre Regiões", "Registra invocações e avalia a qualidade com o Bedrock Evaluations"], "Criar aplicações de IA sem hospedar modelos.", "SageMaker AI serve para treinar e hospedar seus modelos, com mais controle."],
  bedrockkb: ["Amazon Bedrock Knowledge Bases", "Recurso que conecta modelos aos seus documentos, no padrão RAG (geração aumentada por recuperação).", ["Lê e divide documentos em trechos", "Gera embeddings e grava em um banco vetorial", "Busca os trechos relevantes para cada pergunta", "Responde com citação das fontes"], "Respostas baseadas em dados atuais da empresa, sem treinar modelos.", "Ajuste fino muda o comportamento do modelo; RAG fornece fatos na hora da pergunta."],
  agentcore: ["Amazon Bedrock AgentCore", "Plataforma para executar e operar agentes de IA em produção.", ["Runtime executa agentes com sessões isoladas", "Gateway transforma APIs e funções em ferramentas", "Identity cuida do acesso a serviços em nome do usuário", "Memory e Observability guardam contexto e rastreiam a execução"], "Agentes seguros sem construir a infraestrutura.", "O modelo gera o raciocínio; o AgentCore cuida da execução, das ferramentas e da identidade."],
  guardrails: ["Amazon Bedrock Guardrails", "Camada de proteção que avalia entradas e respostas de aplicações de IA.", ["Bloqueia temas proibidos e conteúdo nocivo", "Mascara ou bloqueia dados pessoais", "Verifica se a resposta tem apoio na fonte", "Detecta tentativas de manipular o prompt"], "Regras de uso aplicadas fora do modelo, iguais para várias aplicações.", "O prompt orienta o modelo; o Guardrails verifica e bloqueia."],
  sagemaker: ["Amazon SageMaker AI", "Plataforma para construir, treinar, hospedar e monitorar modelos de aprendizado de máquina.", ["Treina modelos com infraestrutura gerenciada", "Oferece inferência em tempo real, serverless, assíncrona e em lote", "Escala endpoints conforme a demanda", "Detecta desvios com o Model Monitor"], "Controle do ciclo de vida de modelos próprios.", "Para usar modelos prontos por API, o Bedrock é mais simples."],

  // Custos
  savingsplans: ["Savings Plans", "Desconto em troca do compromisso de gastar um valor por hora durante um ou três anos.", ["Compute vale para EC2, Fargate e Lambda, em qualquer família ou Região", "EC2 Instance dá desconto maior, preso à família e à Região", "Aplica-se automaticamente ao uso", "Tem recomendações no Cost Explorer"], "Economia na base estável, sem mudar a arquitetura.", "O compromisso é em dinheiro, não em instâncias; Spot barateia o que pode ser interrompido."],
  cur: ["Cost and Usage Report e alocação dividida de custos", "O relatório mais detalhado de uso e custo da AWS, entregue no S3. A alocação dividida reparte o custo de recursos compartilhados.", ["Detalha o uso por recurso e hora", "Inclui tags e categorias de custo", "Reparte o custo entre tarefas do ECS e pods do EKS", "Pode ser consultado com o Athena"], "Rateio justo por time, produto ou cliente.", "Cost Explorer é bom para análises rápidas; o relatório serve para o detalhe."],
  costanomaly: ["AWS Cost Anomaly Detection", "Serviço que aprende o padrão de gastos e avisa quando algo foge dele.", ["Monitora serviços, contas, tags ou categorias", "Dispensa limite fixo para detectar anomalias", "Aponta a provável causa", "Notifica por e-mail ou SNS"], "Descobrir gastos inesperados antes de a fatura fechar.", "Budgets compara com um valor que você define; aqui o padrão é aprendido."],

  // Resiliência e migração
  backup: ["AWS Backup", "Serviço central para programar, copiar e restaurar backups de vários serviços.", ["Aplica planos a recursos por tag ou por política da organização", "Copia para outras contas e Regiões", "Torna cópias imutáveis com o Vault Lock", "Testa restaurações em agenda"], "Proteção uniforme contra falhas, erros e ransomware.", "Replicação mantém uma cópia atual, com os erros; backup permite voltar no tempo."],
  arc: ["Amazon Application Recovery Controller (ARC)", "Serviço para desviar tráfego de zonas ou Regiões com problema, de forma controlada.", ["Afasta o tráfego de uma zona com o zonal shift", "Automatiza esse desvio com o autoshift", "Liga e desliga Regiões com controles de roteamento", "Evita erros com regras de segurança"], "Recuperação que não depende de planos de controle durante o incidente.", "Route 53 responde ao DNS; o ARC dá o comando confiável de failover."],
  drs: ["AWS Elastic Disaster Recovery (DRS)", "Recuperação de desastres por replicação contínua de servidores para a AWS.", ["Replica discos em nível de bloco", "Usa uma área de preparação de baixo custo", "Lança servidores completos em minutos", "Permite testar e retornar à origem"], "RPO de segundos e RTO de minutos sem manter um ambiente duplicado ligado.", "MGN usa técnica parecida para migrar uma vez; DRS protege de forma contínua."],
  resiliencehub: ["AWS Resilience Hub", "Serviço que avalia se a aplicação cumpre metas de RTO e RPO.", ["Mapeia os recursos da aplicação", "Compara a arquitetura com a política definida", "Recomenda ajustes, alarmes e testes", "Avisa quando há desvio"], "Saber antes do desastre se a recuperação vai funcionar no prazo.", "Resilience Hub avalia; Fault Injection Service põe à prova."],
  fis: ["AWS Fault Injection Service (FIS)", "Serviço para provocar falhas controladas e testar a resiliência.", ["Encerra instâncias, injeta latência e simula a perda de uma zona", "Define alvos e escopo em modelos de experimento", "Interrompe o teste se um alarme disparar", "Registra o resultado"], "Confirmar na prática que a aplicação suporta falhas.", "Teste de carga mede volume; FIS mede o comportamento diante de falhas."],
  mgn: ["AWS Transform MGN", "Serviço de migração de servidores sem alterações, antes chamado Application Migration Service.", ["Replica servidores físicos, virtuais ou de outra nuvem", "Mantém a cópia sincronizada até o corte", "Lança instâncias de teste sem afetar a origem", "Converte o servidor para rodar no EC2"], "Migração rápida (rehost) com parada curta.", "DMS migra bancos de dados; DataSync migra arquivos; MGN migra servidores inteiros."],
  dms: ["AWS Database Migration Service (DMS)", "Serviço para migrar e replicar bancos de dados com pouca parada.", ["Copia os dados existentes com a carga completa", "Acompanha mudanças com CDC até o corte", "Converte esquema e código com o Schema Conversion", "Valida os dados migrados"], "Trocar de banco ou de local mantendo a origem em uso.", "O DMS move dados; em troca de mecanismo, esquema e procedures precisam de conversão."],
  datasync: ["AWS DataSync", "Serviço de transferência de arquivos e objetos entre o data center, outras nuvens e a AWS.", ["Copia de NFS, SMB, S3, EFS e FSx", "Transfere só o que mudou", "Verifica a integridade", "Agenda tarefas e limita a banda"], "Migração e sincronização de grandes volumes sem scripts.", "Storage Gateway dá acesso contínuo; Transfer Family recebe arquivos por SFTP; DataSync move dados."],

  // Conceitos
  tenant: ["Modelos multi-tenant: silo, pool e misto", "Formas de atender vários clientes com o mesmo software. Aqui a resposta é um padrão de arquitetura, não um serviço.", ["Silo dá recursos exclusivos a cada cliente", "Pool compartilha recursos e separa os dados de forma lógica", "Misto combina os dois conforme o perfil", "A identidade do cliente acompanha cada requisição"], "Equilíbrio entre custo, isolamento e operação em um SaaS.", "Autenticar o usuário não basta: é preciso impedir o acesso aos dados de outro cliente."],
  strangler: ["Padrão strangler fig", "Estratégia de modernização que substitui um sistema antigo aos poucos. É um padrão, não um serviço.", ["Coloca um ponto de entrada à frente do sistema", "Extrai uma função por vez", "Direciona cada caminho ao sistema novo ou ao antigo", "Desliga o legado quando nada mais depende dele"], "Modernizar sem uma grande virada e com retorno simples.", "Rehost apenas muda o servidor de lugar; o strangler fig muda a arquitetura."],
  resiliencia: ["Circuit breaker e bulkhead", "Padrões que impedem que a falha de uma dependência derrube todo o sistema. São técnicas de arquitetura, não serviços.", ["Circuit breaker para de chamar o que está falhando", "Testa a dependência antes de voltar ao normal", "Bulkhead reserva recursos separados por dependência", "Tempo limite e backoff evitam acúmulo de chamadas"], "Degradação parcial no lugar de queda total.", "Repetir chamadas sem espera aumenta a carga e agrava a falha."]
};

// Quais fichas aparecem em cada questão, conforme a resposta correta.
window.SERVICOS_POR_QUESTAO = Object.fromEntries(`
d111 kms codepipeline
d112 codepipeline
d113 secrets codebuild
d114 codebuild
d115 codepipeline sns
d121 codebuild
d122 codebuild
d123 codedeploy lambda
d124 codebuild
d131 codeartifact
d132 ecr
d133 imagebuilder
d141 codedeploy
d142 sam codedeploy lambda
d143 ecs
d144 codedeploy
d145 autoscaling
d211 cloudformation organizations
d212 cloudformation
d213 cloudformation
d214 appconfig
d215 cloudformation
d221 controltower
d222 organizations
d223 guardduty securityhub organizations
d224 config
d231 ssm
d232 ssm
d233 ssm
d234 stepfunctions
d311 natgw
d312 aurora
d313 arc
d314 elasticache
d321 autoscaling sqs
d322 rdsproxy
d323 sqs apigw
d331 backup
d332 backup
d333 route53
d334 ec2
d411 cloudwatch
d412 cloudwatch firehose s3
d413 cloudwatch
d414 cloudwatch kms s3
d421 cloudwatch
d422 xray
d423 cloudwatch
d431 config ssm
d432 eventbridge
d433 autoscaling
d434 cloudtrail eventbridge
d511 health eventbridge ssm
d512 sns sqs
d513 lambda sqs
d521 autoscaling
d522 config ssm
d523 eventbridge guardduty
d531 cloudformation
d532 codedeploy
d533 privatelink ecr
d534 natgw codebuild
d611 iam
d612 iam
d613 iam
d614 iam
d615 secrets
d621 firewallmanager waf
d622 macie
d623 s3
d624 eventbridge ssm securityhub
d631 cloudtrail
d632 accessanalyzer
d633 inspector
d634 flowlogs athena
s111 sqs
s112 stepfunctions
s113 tenant cognito kms
s114 lattice
s121 bedrockkb bedrock
s122 agentcore
s123 sagemaker
s124 bedrock organizations privatelink
s131 dx
s132 resolver
s133 outposts
s141 privatelink elb
s142 networkfirewall tgw
s143 globalaccelerator
s144 ipam organizations
s151 dynamodb
s152 lakeformation
s153 fsx
s154 cleanrooms
s211 identitycenter
s212 iam
s213 eks iam
s214 privatelink organizations
s215 rolesanywhere
s221 kms
s222 cloudhsm
s223 kms
s231 organizations
s232 securitylake
s233 ram
s234 organizations
s235 controltower
s241 bedrock organizations
s242 s3
s243 artifact securityhub
s251 guardrails
s252 stepfunctions
s253 agentcore
s311 savingsplans
s312 bedrock
s313 spot
s321 privatelink
s322 cloudfront
s323 peering tgw
s331 cur
s332 organizations costanomaly
s341 s3
s342 aurora
s343 dynamodb
s411 mgn
s412 dms
s413 strangler apigw elb
s414 datasync efs
s421 drs
s422 arc
s423 resiliencehub
s424 servicequotas ecs
s431 backup
s432 fis
s433 autoscaling
s511 cloudformation
s512 secrets cloudformation
s513 cdk
s514 cloudformation
s521 signer inspector ecr
s522 codepipeline iam
s523 bedrock
s524 ecs elb
s531 appsignals
s532 rumsynthetics
s533 adot xray
s534 sagemaker
s541 resiliencia
s542 servicequotas
s543 ssm
`.trim().split("\n").map((l) => { const [id, ...s] = l.trim().split(/\s+/); return [id, s]; }));
