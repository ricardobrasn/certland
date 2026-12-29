## 1 (marque 1)
Uma empresa vai testar por duas semanas uma aplicação nova, com carga imprevisível, que não pode ser interrompida. Qual opção de compra do Amazon EC2 é a mais adequada?
A) Compute Savings Plans de três anos
B) Instâncias sob demanda
C) Instâncias Reservadas de um ano
D) Instâncias Spot

## 2 (marque 1)
Um processamento de imagens em lote pode ser interrompido e retomado a qualquer momento. A prioridade é o menor custo de computação. Qual opção do Amazon EC2 deve ser usada?
A) Instâncias Spot
B) Instâncias sob demanda
C) Reservas de capacidade sob demanda
D) Hosts dedicados

## 3 (marque 1)
Uma empresa usará a mesma família de instâncias, na mesma Região, por três anos. Ela quer uma Instância Reservada com o maior desconto e aceita não poder trocá-la por outra família. Qual deve escolher?
A) Instância Reservada Convertible
B) Instância Spot com solicitação persistente
C) Instância Reservada Standard
D) Reserva de capacidade sob demanda

## 4 (marque 1)
Uma empresa quer comprar uma Instância Reservada de três anos, mas prevê mudar de família de instâncias durante o contrato. Qual classe de oferta permite essa troca?
A) Convertible
B) Zonal
C) Dedicated
D) Standard

## 5 (marque 2)
Uma empresa assinou um Compute Savings Plans para suas instâncias do Amazon EC2. A quais outros dois serviços o desconto também se aplica? Escolha duas.
A) Amazon RDS
B) AWS Fargate
C) Amazon CloudFront
D) Amazon S3
E) AWS Lambda

## 6 (marque 1)
Uma carga usará a família M7i na Região de São Paulo por três anos, com possíveis mudanças de tamanho e de sistema operacional. Entre os Savings Plans, qual tende a oferecer o maior desconto?
A) Database Savings Plans
B) EC2 Instance Savings Plans
C) Compute Savings Plans
D) SageMaker AI Savings Plans

## 7 (marque 1)
Uma norma interna exige que as instâncias não compartilhem hardware com outros clientes da AWS, mas a empresa não precisa ver soquetes nem controlar o servidor físico. Qual opção atende com menos complexidade?
A) Savings Plans
B) Hosts dedicados
C) Instâncias Spot em locação padrão
D) Instâncias dedicadas

## 8 (marque 1)
Uma empresa fará um evento de três dias e precisa ter certeza de que haverá capacidade do Amazon EC2 em uma Zona de Disponibilidade específica, sem contrato de um ano. O que deve usar?
A) Reserva de capacidade sob demanda
B) Uma frota de instâncias Spot em várias zonas
C) Instância Reservada regional
D) Compute Savings Plans

## 9 (marque 1)
Uma empresa tem uma Instância Reservada regional `m5.xlarge` para Linux com locação padrão e passou a usar duas instâncias `m5.large` na mesma Região. O que acontece com o desconto?
A) Não se aplica, porque o tamanho deve ser idêntico ao comprado
B) Aplica-se às duas instâncias, pela flexibilidade de tamanho na família
C) Aplica-se somente a uma das duas instâncias
D) Aplica-se se as duas estiverem na mesma zona

## 10 (marque 1)
Qual é uma característica de uma Instância Reservada zonal, em comparação com a regional?
A) Reserva capacidade em uma Zona de Disponibilidade específica
B) Dispensa prazo de compromisso
C) Permite interrupção pela AWS em troca de preço menor
D) Aplica o desconto em qualquer zona da Região e em qualquer tamanho

## 11 (marque 1)
Em uma organização do AWS Organizations, a conta A comprou uma Instância Reservada que não está usando, e a conta B executa uma instância compatível. Com o compartilhamento padrão ativo, o que ocorre?
A) O desconto pode ser aplicado ao uso da conta B
B) O desconto se perde, pois vale exclusivamente na conta compradora
C) A conta B precisa comprar a reserva da conta A
D) A instância da conta B é transferida automaticamente para a conta A

## 12 (marque 1)
Uma empresa tem caixa disponível e quer o maior desconto possível em uma Instância Reservada de mesma classe e prazo. Qual opção de pagamento deve escolher?
A) Adiantamento total (All Upfront)
B) Sem adiantamento (No Upfront)
C) Adiantamento parcial (Partial Upfront)
D) Pagamento por solicitação

## 13 (marque 1)
Em geral, como a AWS cobra a transferência de dados entre a internet e o Amazon EC2?
A) A saída é gratuita, e a entrada é cobrada por GB
B) Nenhuma das duas é cobrada, seja qual for o volume
C) A entrada é gratuita, e a saída é cobrada por GB acima da cota gratuita
D) Entrada e saída são cobradas pelo mesmo valor, em todas as Regiões

## 14 (marque 1)
Uma empresa replica backups do Amazon S3 de uma Região para outra. Que efeito isso tem na fatura, além do armazenamento da cópia?
A) Não há outra cobrança, pois o tráfego interno da AWS é sempre gratuito
B) Há cobrança pela transferência de dados entre Regiões
C) Há cobrança apenas se as Regiões ficarem em países diferentes
D) O armazenamento de origem passa a ser gratuito

## 15 (marque 1)
Duas instâncias do Amazon EC2 trocam grande volume de dados. Qual disposição evita custos de transferência entre elas?
A) Zonas diferentes da mesma Região, com endereços IP privados
B) Mesma Zona de Disponibilidade, com endereços IP privados
C) Regiões diferentes, ligadas por emparelhamento de VPC
D) Mesma zona, com endereços IP públicos

## 16 (marque 1)
Uma empresa guarda no Amazon S3 dados com padrão de acesso desconhecido e variável. Quer otimizar o custo sem análise manual e sem taxa de recuperação. Qual classe deve usar?
A) S3 Standard-IA
B) S3 Intelligent-Tiering
C) S3 Glacier Deep Archive
D) S3 One Zone-IA

## 17 (marque 1)
Registros fiscais devem ser guardados por dez anos e quase nunca serão lidos. Se houver auditoria, esperar 12 horas é aceitável. Qual classe do Amazon S3 tem o menor custo de armazenamento?
A) S3 Glacier Instant Retrieval
B) S3 Standard-IA
C) S3 Standard
D) S3 Glacier Deep Archive

## 18 (marque 1)
Uma empresa quer guardar, pagando menos, miniaturas de imagens pouco acessadas que podem ser recriadas se forem perdidas. O acesso deve ser imediato. Qual classe do Amazon S3 se ajusta melhor?
A) S3 Standard-IA
B) S3 One Zone-IA
C) S3 Standard
D) S3 Glacier Flexible Retrieval

## 19 (marque 2)
Quais dois itens podem gerar cobrança no uso do Amazon S3 Standard? Escolha duas.
A) Transferência de dados da internet para o bucket
B) Número de solicitações, como PUT e GET
C) Quantidade de usuários do IAM com acesso ao bucket
D) Quantidade de dados armazenados por mês
E) Capacidade reservada antecipadamente para o bucket

## 20 (marque 1)
Uma instância do Amazon EC2 com volume do Amazon EBS foi interrompida (stopped) por um mês. O que a empresa continua pagando?
A) Somente a licença do sistema operacional
B) O armazenamento provisionado no volume do EBS
C) As horas da instância, pelo preço sob demanda
D) Nada, pois a interrupção suspende todas as cobranças

## 21 (marque 2)
Quais dois fatores determinam o preço básico de computação do AWS Lambda sob demanda? Escolha duas.
A) Duração da execução conforme a memória alocada
B) Número de solicitações
C) Número de linhas de código
D) Horas em que a função ficou criada na conta sem ser chamada
E) Quantidade de desenvolvedores da equipe

## 22 (marque 1)
Uma empresa tem uso estável de Amazon RDS e Amazon DynamoDB e quer um único compromisso por hora que reduza o custo dos dois serviços. O que deve avaliar?
A) Compute Savings Plans
B) Instâncias Reservadas do Amazon RDS
C) Instâncias Spot para o banco de dados
D) Database Savings Plans

## 23 (marque 1)
Uma pessoa nova na AWS quer explorar serviços com a garantia de não receber cobranças. O que deve escolher ao criar a conta?
A) O plano Business Support+
B) O plano pago da conta (Paid plan)
C) O plano gratuito da conta (Free plan)
D) Uma Instância Reservada sem adiantamento

## 24 (marque 1)
Várias instâncias precisam compartilhar arquivos cujo volume total varia muito. A empresa quer pagar pelo que armazenar, sem provisionar capacidade. Qual opção atende melhor?
A) Um volume do Amazon EBS por instância, com cópias manuais
B) Volume do Amazon EBS de tamanho máximo
C) Amazon EFS
D) Armazenamento de instância (instance store)

## 25 (marque 1)
Uma empresa quer receber um e-mail quando a previsão indicar que o gasto do mês passará de um valor definido. Qual ferramenta deve configurar?
A) AWS Pricing Calculator
B) AWS Cost and Usage Report
C) AWS Budgets
D) AWS Artifact

## 26 (marque 1)
Quando o orçamento de um ambiente de testes atingir 100%, a empresa quer que uma política do IAM que bloqueia novos recursos seja aplicada automaticamente. O que deve usar?
A) Relatórios salvos do AWS Cost Explorer
B) Tags de alocação de custos
C) Ações do AWS Budgets (budget actions)
D) Verificações do AWS Trusted Advisor

## 27 (marque 1)
Um analista quer ver gráficos dos gastos dos últimos meses, filtrados por serviço e conta, e identificar tendências. Qual ferramenta deve usar?
A) AWS Budgets
B) AWS Pricing Calculator
C) AWS Health Dashboard
D) AWS Cost Explorer

## 28 (marque 1)
Antes de criar uma conta na AWS, uma empresa quer estimar o custo mensal de uma arquitetura planejada e compartilhar a estimativa por um link. O que deve usar?
A) AWS Compute Optimizer
B) AWS Billing Conductor
C) AWS Pricing Calculator
D) AWS Cost Explorer

## 29 (marque 2)
Quais dois benefícios o faturamento consolidado do AWS Organizations oferece? Escolha duas.
A) Uma única fatura para várias contas
B) Uso somado das contas para descontos por volume
C) Acesso da conta de gerenciamento às senhas dos usuários
D) Fim da cobrança por transferência de dados entre as contas
E) Elevação automática do plano de suporte de cada conta-membro

## 30 (marque 1)
A equipe financeira precisa dos dados de custo e uso mais detalhados possíveis, por hora e por recurso, entregues no Amazon S3 para análise própria. O que deve configurar?
A) AWS Pricing Calculator
B) Um orçamento mensal no AWS Budgets com relatório por e-mail
C) AWS Cost and Usage Report, criado em Data Exports
D) A página Bills do console

## 31 (marque 1)
Uma empresa aplicou a tag `CentroDeCusto` a seus recursos, mas ela não aparece no AWS Cost Explorer. O que falta fazer?
A) Ativar a tag como tag de alocação de custos no console de faturamento
B) Contratar um plano de suporte pago para liberar relatórios com tags
C) Renomear a tag com o prefixo `aws:`
D) Recriar os recursos na Região us-east-1

## 32 (marque 1)
Uma empresa quer usar uma tag de alocação de custos que indique quem criou cada recurso compatível, sem que as equipes precisem aplicá-la. Qual tipo atende?
A) Tag gerada pela AWS, como `aws:createdBy`
B) Etiqueta de preço do AWS Marketplace
C) Grupo de segurança com o nome do criador
D) Tag definida pelo usuário, como `user:Criador`

## 33 (marque 1)
Uma empresa quer agrupar custos de várias contas, tags e serviços em categorias próprias, como Produto A e Produto B, usando regras. Qual recurso deve usar?
A) AWS Resource Explorer
B) Amazon CloudWatch Dashboards
C) AWS Cost Categories
D) AWS Service Catalog

## 34 (marque 1)
Uma empresa quer ser avisada de aumentos incomuns de gasto sem definir limites fixos para cada serviço. O que atende com menos esforço?
A) AWS Budgets com um limite fixo por serviço
B) AWS Cost Anomaly Detection
C) AWS Pricing Calculator
D) Revisão diária da fatura por um analista

## 35 (marque 1)
Uma empresa que revende serviços da AWS quer mostrar a cada cliente uma visão de custos com preços próprios, sem alterar a fatura que recebe da AWS. O que deve usar?
A) AWS Cost Explorer
B) AWS Budgets
C) AWS Billing Conductor
D) AWS License Manager

## 36 (marque 2)
Quais dois recursos estão disponíveis a todos os clientes da AWS no plano Basic Support, sem custo adicional? Escolha duas.
A) Documentação técnica e acesso ao AWS re:Post
B) Conjunto completo de verificações do AWS Trusted Advisor
C) Atendimento 24 horas para questões de conta e faturamento
D) Um gerente técnico de conta (TAM) designado
E) Telefone e chat com engenheiros de suporte para casos técnicos

## 37 (marque 1)
Uma pequena empresa com cargas em produção precisa falar com engenheiros da AWS por telefone e chat a qualquer hora, pelo menor custo entre os planos atuais. Qual deve contratar?
A) AWS Unified Operations
B) AWS Enterprise Support
C) AWS Business Support+
D) Basic Support

## 38 (marque 2)
Quais dois planos do AWS Support incluem um gerente técnico de conta (TAM) designado? Escolha duas.
A) AWS Business Support+
B) AWS Enterprise Support
C) AWS Unified Operations
D) Basic Support
E) AWS Free Tier, plano pago da conta

## 39 (marque 1)
Um sistema de missão crítica exige o menor tempo de resposta do AWS Support, de até 5 minutos, em caso de queda. Qual plano oferece isso?
A) AWS Unified Operations
B) AWS Enterprise Support
C) Basic Support
D) AWS Business Support+

## 40 (marque 1)
Qual ferramenta verifica a conta e recomenda melhorias em custo, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional?
A) AWS CloudTrail
B) AWS Health Dashboard
C) AWS Trusted Advisor
D) Amazon GuardDuty

## 41 (marque 1)
Uma empresa quer saber se um evento da AWS ou uma manutenção programada afeta especificamente os recursos de sua conta. Onde deve verificar?
A) AWS Health Dashboard
B) AWS Trusted Advisor
C) AWS Marketplace
D) Amazon CloudWatch Logs

## 42 (marque 1)
Uma empresa percebe que um endereço IP da AWS está sendo usado para enviar spam contra ela. A quem deve denunciar?
A) Ao fórum público do AWS re:Post
B) À equipe AWS Trust & Safety
C) À equipe AWS Professional Services
D) A um gerente técnico de conta de outro cliente

## 43 (marque 2)
Quais dois recursos o AWS Marketplace oferece a uma empresa que compra software de terceiros? Escolha duas.
A) Relatórios de auditoria da infraestrutura da AWS
B) Controle de quais produtos os usuários podem adquirir
C) Desenvolvimento do software sob encomenda pela AWS
D) Hospedagem gratuita dos produtos comprados
E) Cobrança do software integrada à fatura da AWS

## 44 (marque 1)
Uma empresa sem experiência em nuvem quer contratar um parceiro da AWS para projetar, migrar e integrar seus sistemas. Que tipo de parceiro deve procurar?
A) Um auditor externo de conformidade
B) Um integrador de sistemas (SI)
C) Um fornecedor independente de software (ISV)
D) Um provedor de internet do escritório

## 45 (marque 1)
Uma grande empresa quer uma equipe consultiva da própria AWS, em projeto pago, para ajudá-la a atingir resultados específicos na adoção da nuvem. O que deve procurar?
A) AWS Skill Builder
B) AWS re:Post
C) AWS Support Center
D) AWS Professional Services

## 46 (marque 1)
Um desenvolvedor no plano Basic Support tem uma dúvida técnica e quer perguntar à comunidade e ver artigos do Knowledge Center. Qual recurso gratuito deve usar?
A) AWS Partner Network
B) AWS re:Post
C) Um caso técnico no Support Center
D) AWS Trust & Safety

## 47 (marque 1)
Um arquiteto procura guias e padrões passo a passo, criados por especialistas da AWS e parceiros, para um projeto de modernização. Qual recurso deve consultar?
A) AWS Health Dashboard
B) AWS Prescriptive Guidance
C) Página de preços da AWS
D) AWS News Blog

## 48 (marque 2)
Quais dois benefícios uma empresa pode obter ao participar da AWS Partner Network (APN)? Escolha duas.
A) Participação em eventos para parceiros
B) Acesso a treinamentos e certificação para parceiros
C) Administração dos data centers da AWS
D) Acesso às contas de outros clientes sem autorização
E) Uso ilimitado e gratuito dos serviços da AWS