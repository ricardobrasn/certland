// Estrutura das provas, conforme os guias oficiais da AWS (consultados em 22/12/2026).
// Cada tarefa: [código, título, [tópicos para estudar]]
window.CERTS = {
  dop: {
    nome: "DevOps Engineer Professional",
    codigo: "DOP-C02",
    guia: "https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html",
    questoes: 75, minutos: 180, corte: 750,
    dominios: [
      { n: 1, nome: "Automação do SDLC", peso: 22, tarefas: [
        ["1.1", "Implementar pipelines de CI/CD", [
          "CodePipeline: estágios, ações, gatilhos por branch, tag e caminho, modos de execução",
          "Pipeline entre contas: papel IAM no destino, bucket de artefatos e chave KMS compartilhados",
          "CodeBuild: buildspec, cache, acesso à VPC, variáveis vindas do Secrets Manager e Parameter Store",
          "Aprovação manual e rollback de estágio"]],
        ["1.2", "Integrar testes automatizados ao pipeline", [
          "Onde cada teste roda: unitário no pull request, integração após o deploy em homologação, carga antes de produção",
          "Relatórios de teste e cobertura do CodeBuild",
          "Códigos de saída que interrompem o pipeline",
          "Testes de segurança: SAST, dependências e imagens"]],
        ["1.3", "Construir e gerenciar artefatos", [
          "CodeArtifact: domínios, repositórios upstream e controle de origem de pacotes",
          "ECR: tags imutáveis, políticas de ciclo de vida, varredura e replicação",
          "EC2 Image Builder: receitas, testes e distribuição de AMIs"]],
        ["1.4", "Estratégias de deploy para instâncias, contêineres e serverless", [
          "CodeDeploy em EC2: in-place, blue/green e a ordem dos hooks",
          "Lambda: versões, aliases e deslocamento canary ou linear",
          "ECS: rolling com circuit breaker e blue/green",
          "Instance refresh do Auto Scaling e infraestrutura imutável"]]
      ]},
      { n: 2, nome: "Gestão de configuração e IaC", peso: 17, tarefas: [
        ["2.1", "Definir infraestrutura e componentes reutilizáveis", [
          "CloudFormation: change sets, drift, políticas de stack, DeletionPolicy e importação de recursos",
          "StackSets com permissões gerenciadas pelo serviço",
          "CDK e SAM: constructs, synth e deploy",
          "Service Catalog e AppConfig"]],
        ["2.2", "Automatizar criação e proteção de contas", [
          "Organizations, OUs e SCPs",
          "Control Tower: landing zone, controles e Account Factory",
          "Administrador delegado para Config, Security Hub e GuardDuty",
          "Pacotes de conformidade do Config"]],
        ["2.3", "Automatizar tarefas complexas em larga escala", [
          "Systems Manager: Automation, State Manager, Patch Manager, Inventory e Run Command",
          "Controle de taxa, limite de erros e execução em várias contas",
          "Step Functions para orquestrar automações"]]
      ]},
      { n: 3, nome: "Soluções resilientes", peso: 15, tarefas: [
        ["3.1", "Alta disponibilidade", [
          "Multi-AZ e multi-Região: Aurora Global Database e tabelas globais do DynamoDB",
          "Eliminar pontos únicos de falha, como um NAT gateway por zona",
          "Balanceamento entre zonas, health checks e zonal shift"]],
        ["3.2", "Soluções escaláveis", [
          "Target tracking com métrica por tarefa ou instância",
          "Desacoplamento com SQS e escala por acúmulo na fila",
          "Concorrência reservada e provisionada do Lambda",
          "Cache com CloudFront, ElastiCache e DAX"]],
        ["3.3", "Recuperação automática para cumprir RTO e RPO", [
          "Backup e restauração, pilot light, warm standby e ativo-ativo",
          "AWS Backup entre contas e Regiões",
          "Failover com Route 53 e Application Recovery Controller",
          "Testes de recuperação"]]
      ]},
      { n: 4, nome: "Monitoramento e logs", peso: 15, tarefas: [
        ["4.1", "Coletar, agregar e armazenar logs e métricas", [
          "Agente do CloudWatch: métricas de memória, disco e logs",
          "Filtros de métrica, assinaturas e metric streams",
          "Retenção, criptografia com KMS e arquivamento em S3",
          "Centralização de logs entre contas"]],
        ["4.2", "Auditar e analisar logs e métricas", [
          "Logs Insights e Athena",
          "Alarmes de detecção de anomalia e alarmes compostos",
          "X-Ray: mapa de serviço, anotações e amostragem"]],
        ["4.3", "Automatizar monitoramento e eventos", [
          "EventBridge: padrões, destinos e barramento entre contas",
          "Ações de alarme: recuperação de EC2, Auto Scaling e SNS",
          "Regras do Config com remediação automática"]]
      ]},
      { n: 5, nome: "Resposta a incidentes e eventos", peso: 14, tarefas: [
        ["5.1", "Processar eventos, notificar e agir", [
          "AWS Health e CloudTrail como fontes de eventos",
          "Fan-out com SNS e SQS, streaming com Kinesis",
          "Filas de mensagens mortas e novas tentativas"]],
        ["5.2", "Aplicar mudanças de configuração em resposta a eventos", [
          "Lifecycle hooks do Auto Scaling",
          "Documentos de Automation disparados por evento",
          "Correção de estado indesejado"]],
        ["5.3", "Diagnosticar falhas de sistemas e aplicações", [
          "Falhas de CodeDeploy, CodeBuild e CodePipeline",
          "UPDATE_ROLLBACK_FAILED e sinais ausentes no CloudFormation",
          "Tarefas do ECS que não ficam saudáveis",
          "OpsCenter e análise de causa raiz"]]
      ]},
      { n: 6, nome: "Segurança e conformidade", peso: 17, tarefas: [
        ["6.1", "Identidade e acesso em escala", [
          "IAM Identity Center e federação",
          "Permissions boundaries, SCPs e avaliação de políticas",
          "ABAC com tags de principal e de recurso",
          "Rotação no Secrets Manager e credenciais temporárias com OIDC"]],
        ["6.2", "Automatizar controles e proteção de dados", [
          "Firewall Manager, WAF, Shield e Network Firewall",
          "KMS, CloudHSM e ACM",
          "Macie para dados sensíveis",
          "Security Hub com correção automática"]],
        ["6.3", "Monitoramento e auditoria de segurança", [
          "Trilha de organização do CloudTrail e validação de integridade",
          "GuardDuty, Inspector e Detective",
          "IAM Access Analyzer",
          "VPC Flow Logs"]]
      ]}
    ]
  },
  sap: {
    nome: "Solutions Architect Professional",
    codigo: "SAP-C03",
    guia: "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html",
    questoes: 75, minutos: 180, corte: 750,
    dominios: [
      { n: 1, nome: "Design e implementação de arquiteturas para a nuvem", peso: 25, tarefas: [
        ["1.1", "Arquiteturas criadas para a nuvem", [
          "Eventos: idempotência, ordem e garantias de entrega em EventBridge, SQS, SNS e Kinesis",
          "Fluxos duráveis: Step Functions e funções duráveis do Lambda",
          "Contêineres: EKS, ECS, Fargate, VPC Lattice e Service Connect",
          "Isolamento multi-tenant: silo, pool e segurança por linha"]],
        ["1.2", "Integrar serviços de IA e ML", [
          "Amazon Bedrock e padrões entre contas",
          "RAG com Knowledge Bases e bancos vetoriais",
          "Agentes com ferramentas no Bedrock AgentCore",
          "Endpoints do SageMaker AI: tempo real, serverless, assíncrono e lote"]],
        ["1.3", "Integração com nuvem híbrida", [
          "Direct Connect, VPN e Transit Gateway com redundância",
          "DataSync, Storage Gateway e Transfer Family",
          "DNS híbrido com Route 53 Resolver",
          "Outposts, Local Zones, EKS Anywhere e ECS Anywhere"]],
        ["1.4", "Arquiteturas de rede", [
          "Peering, Transit Gateway, PrivateLink e Cloud WAN",
          "IPAM, segmentação e IPv6",
          "Inspeção com Network Firewall e Gateway Load Balancer",
          "Roteamento global: Route 53 e Global Accelerator"]],
        ["1.5", "Dados, armazenamento e bancos", [
          "Data lake e lakehouse: Lake Formation, Iceberg e Redshift Spectrum",
          "Escolha do banco por padrão de acesso e consistência",
          "EBS, EFS, FSx e S3",
          "Cache e compartilhamento de dados: ElastiCache, DAX e Clean Rooms"]]
      ]},
      { n: 2, nome: "Segurança, conformidade e governança", peso: 25, tarefas: [
        ["2.1", "Arquiteturas de identidade", [
          "IAM Identity Center, SAML, OIDC e SCIM",
          "Cognito e EKS Pod Identity",
          "External ID, políticas de sessão, boundaries e ABAC",
          "Perímetro de dados, Verified Access e IAM Roles Anywhere"]],
        ["2.2", "Criptografia e gestão de chaves", [
          "KMS: chaves gerenciadas pelo cliente, rotação e chaves multi-Região",
          "ACM, Private CA e TLS 1.3",
          "CloudHSM",
          "Criptografia pós-quântica: ML-KEM e ML-DSA"]],
        ["2.3", "Governança em várias contas", [
          "Landing zone, OUs e Account Factory",
          "SCPs e RCPs",
          "Security Lake, Security Hub e trilhas de organização",
          "Compartilhamento com RAM"]],
        ["2.4", "Requisitos de conformidade", [
          "Residência e soberania de dados",
          "Trilhas de auditoria imutáveis",
          "Evidências no AWS Artifact",
          "Modelagem de ameaças"]],
        ["2.5", "Segurança e IA responsável", [
          "Bedrock Guardrails: temas, conteúdo, dados pessoais e fundamentação",
          "AgentCore Identity",
          "Aprovação humana com Step Functions"]]
      ]},
      { n: 3, nome: "Arquitetura com custo otimizado", peso: 15, tarefas: [
        ["3.1", "Modelos de preço", [
          "Savings Plans, Reserved Instances, Spot e On-Demand",
          "Graviton e Compute Optimizer",
          "Step Functions Standard e Express",
          "Custo de IA: lote, cache de prompt e níveis de serviço"]],
        ["3.2", "Transferência de dados e rede", [
          "CloudFront e Origin Shield",
          "Endpoints de VPC no lugar de NAT gateway",
          "Tráfego entre zonas e Regiões",
          "Transit Gateway, peering e PrivateLink"]],
        ["3.3", "Alocação e visibilidade de custos", [
          "Tags de alocação e políticas de tags",
          "Cost Categories e split cost allocation",
          "Budgets e Cost Anomaly Detection"]],
        ["3.4", "Armazenamento e bancos", [
          "Classes do S3 e ciclo de vida",
          "gp3 no lugar de gp2 ou io2",
          "DynamoDB sob demanda e provisionado, Aurora I/O-Optimized",
          "Custos de observabilidade"]]
      ]},
      { n: 4, nome: "Resiliência, migração e continuidade", peso: 15, tarefas: [
        ["4.1", "Estratégias de migração", [
          "Descoberta, dependências e ondas",
          "AWS Transform MGN para rehost",
          "DMS e conversão de esquema",
          "Strangler fig e replatform"]],
        ["4.2", "Recuperação de desastres", [
          "Escolha da estratégia por RTO, RPO e custo",
          "Elastic Disaster Recovery",
          "Application Recovery Controller, Route 53 e Global Accelerator",
          "Resilience Hub"]],
        ["4.3", "Continuidade e resiliência", [
          "AWS Backup entre contas",
          "Vault Lock, Object Lock e bloqueio de snapshots",
          "Engenharia do caos com Fault Injection Service"]]
      ]},
      { n: 5, nome: "Excelência operacional e automação", peso: 20, tarefas: [
        ["5.1", "Infraestrutura como código", [
          "CloudFormation e CDK",
          "Política como código: Hooks, aspects e regras do Config",
          "Segredos em IaC com referências dinâmicas",
          "StackSets"]],
        ["5.2", "CI/CD e DevSecOps", [
          "Pipelines em várias contas com promoção de artefatos",
          "Varredura e assinatura de artefatos",
          "Bedrock Evaluations no pipeline",
          "Blue/green, canary e rolling com rollback"]],
        ["5.3", "Observabilidade", [
          "CloudWatch, X-Ray e OpenTelemetry",
          "Container Insights",
          "Synthetics e RUM",
          "SLOs com Application Signals e monitoramento de modelos"]],
        ["5.4", "Automação operacional e autorrecuperação", [
          "Circuit breaker, bulkhead e backoff exponencial",
          "Escala preditiva e programada",
          "Service Quotas e planejamento de capacidade",
          "Runbooks do Systems Manager"]]
      ]}
    ]
  }
};

window.QUESTOES = [];
// add(certificação, tarefa, id, enunciado, nº de corretas, [[alternativa, comentário], ...], como resolver, [passos])
// As corretas vêm SEMPRE primeiro na lista; o aplicativo embaralha ao exibir.
// O id não pode se repetir nem mudar: o progresso salvo depende dele.
window.add = function (cert, tarefa, id, enunciado, nCorretas, alternativas, resolver, executar) {
  window.QUESTOES.push({ cert, tarefa, dominio: +tarefa.split(".")[0], id, enunciado, nCorretas, alternativas, resolver, executar });
};
