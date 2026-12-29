## 1 (marque 1)
Uma equipe precisa criar o mesmo conjunto de rede, servidores e banco de dados em três ambientes, de forma idêntica e versionada em repositório. Qual serviço da AWS atende melhor?
A) AWS Trusted Advisor
B) AWS CloudFormation
C) Amazon CloudWatch
D) AWS Management Console

## 2 (marque 1)
Um administrador quer escrever um script de shell que liste e pare instâncias EC2 todas as noites a partir do servidor dele. Qual forma de acesso à AWS é a mais direta para esse uso?
A) AWS Management Console
B) AWS Artifact
C) AWS CLI
D) AWS Marketplace

## 3 (marque 1)
Desenvolvedores de um aplicativo em Python querem gravar arquivos no Amazon S3 usando funções da própria linguagem, sem montar requisições HTTP assinadas à mão. O que devem usar?
A) Um SDK da AWS para a linguagem do aplicativo
B) Um modelo do AWS CloudFormation para cada arquivo
C) O AWS Config com uma regra gerenciada
D) O AWS Management Console aberto em um navegador dedicado

## 4 (marque 1)
Uma analista precisa executar alguns comandos da AWS CLI, mas não pode instalar programas no computador da empresa. Ela já tem acesso ao console da AWS. Qual opção exige menos esforço?
A) AWS CloudShell
B) AWS CodeBuild
C) Amazon EC2 com a CLI instalada
D) AWS Systems Manager Patch Manager

## 5 (marque 1)
Um banco mantém seus sistemas centrais no próprio data center e conecta essa rede à AWS, onde roda os novos canais digitais. Como se chama esse modelo de implantação?
A) Multirregião
B) Totalmente em nuvem
C) Híbrido
D) Local (on-premises)

## 6 (marque 1)
Uma startup nasceu sem data center: todo o site, os bancos de dados e as ferramentas internas rodam em serviços da AWS. Qual modelo de implantação ela usa?
A) Colocation
B) Implantação em nuvem
C) Implantação híbrida
D) Nuvem privada

## 7 (marque 1)
Um desenvolvedor quer publicar uma aplicação web em Java na AWS enviando apenas o código. Ele deseja que a AWS crie as instâncias, o balanceador e a escalabilidade, mas quer manter acesso a esses recursos. Qual serviço usar?
A) Amazon EC2 Auto Scaling
B) AWS Batch
C) AWS Elastic Beanstalk
D) AWS CodeCommit

## 8 (marque 1)
A equipe de TI vai testar um recurso novo da AWS uma única vez, por poucos minutos, para conhecer a interface. Não haverá repetição nem uso em produção. Qual abordagem é a mais adequada?
A) Criar o recurso manualmente no console
B) Desenvolver uma ferramenta própria com um SDK
C) Montar um pipeline de entrega no CodePipeline
D) Escrever um modelo completo do CloudFormation

## 9 (marque 2)
Uma empresa percebeu que servidores criados à mão ficam diferentes entre si com o tempo. Quais são benefícios de adotar infraestrutura como código? Escolha duas.
A) Histórico de mudanças em controle de versão
B) Transferência à AWS da gestão de dados do cliente
C) Ambientes criados de modo consistente e repetível
D) Eliminação da cobrança pelos recursos criados
E) Garantia de que a aplicação não terá falhas

## 10 (marque 1)
Desenvolvedores querem definir a infraestrutura em TypeScript ou Python, com laços e classes, e ainda assim implantar por meio do AWS CloudFormation. Qual ferramenta foi criada para isso?
A) AWS Command Line Interface (AWS CLI)
B) AWS Cloud Development Kit (AWS CDK)
C) AWS License Manager
D) AWS Schema Conversion Tool (AWS SCT)

## 11 (marque 2)
Quais opções são formas de acesso programático aos serviços da AWS? Escolha duas.
A) SDKs da AWS
B) AWS CLI
C) AWS Health Dashboard
D) AWS Artifact
E) AWS Management Console

## 12 (marque 1)
Uma central de TI quer oferecer aos funcionários um catálogo com produtos de infraestrutura já aprovados, para que eles mesmos os criem dentro das regras da empresa. Qual serviço atende?
A) AWS Service Catalog
B) Service Quotas
C) AWS Marketplace
D) AWS Health Dashboard

## 13 (marque 1)
Uma empresa tem 300 instâncias EC2 e quer executar um mesmo comando em todas, sem abrir portas de SSH e sem entrar em cada uma. Qual serviço da AWS oferece esse recurso?
A) AWS Organizations
B) AWS Systems Manager
C) AWS Compute Optimizer
D) AWS CloudTrail

## 14 (marque 1)
Um hospital precisa manter certos dados e servidores dentro do próprio prédio, mas quer usar ali os mesmos serviços, APIs e ferramentas da AWS. Qual opção atende?
A) AWS Direct Connect
B) AWS Local Zones
C) Amazon Lightsail
D) AWS Outposts

## 15 (marque 1)
Qual afirmação descreve corretamente a relação entre Regiões e zonas de disponibilidade da AWS?
A) Uma zona de disponibilidade reúne várias Regiões em um mesmo continente
B) Zonas de disponibilidade existem apenas para entregar conteúdo em cache
C) Regiões e zonas de disponibilidade são dois nomes para o mesmo data center
D) Uma Região contém várias zonas de disponibilidade isoladas entre si

## 16 (marque 1)
Uma loja virtual roda em uma única instância EC2. A empresa quer que o site continue no ar se um data center inteiro falhar, sem sair da Região atual. O que deve fazer?
A) Trocar a instância por outra maior na mesma zona de disponibilidade
B) Colocar mais instâncias na mesma sub-rede
C) Distribuir instâncias em duas ou mais zonas de disponibilidade
D) Criar uma segunda VPC e mantê-la vazia na mesma Região

## 17 (marque 1)
Por que a falha de energia em uma zona de disponibilidade não deveria derrubar outra zona da mesma Região?
A) Porque cada zona fica sempre em um país diferente
B) Porque as zonas não têm nenhuma conexão de rede entre si
C) Porque a AWS copia todos os recursos do cliente para outras zonas
D) Porque cada zona tem energia, refrigeração e rede independentes

## 18 (marque 1)
Uma empresa precisa que seu sistema possa ser recuperado mesmo se uma Região inteira da AWS ficar indisponível. Qual estratégia atende a esse requisito?
A) Guardar snapshots do EBS apenas na Região original
B) Usar três zonas de disponibilidade da mesma Região
C) Replicar dados e recursos em uma segunda Região
D) Colocar uma distribuição do CloudFront diante do sistema

## 19 (marque 1)
Uma lei exige que os dados de clientes fiquem armazenados em determinado país onde a AWS tem uma Região. Qual fator de escolha da Região está em jogo?
A) Elasticidade
B) Durabilidade
C) Soberania de dados
D) Economia de escala

## 20 (marque 1)
Um portal de notícias hospedado em São Paulo tem leitores na Europa e na Ásia que reclamam da demora para carregar imagens. Qual recurso da infraestrutura global reduz essa latência com cache perto dos leitores?
A) Zonas de disponibilidade adicionais em São Paulo
B) Grupos de posicionamento de instâncias EC2
C) Gateways NAT na VPC do portal
D) Pontos de presença do Amazon CloudFront

## 21 (marque 2)
Ao escolher uma Região da AWS para uma nova aplicação, quais fatores a empresa deve considerar? Escolha duas.
A) Proximidade dos usuários finais
B) Número de funcionários da AWS no local
C) Marca dos servidores físicos em uso
D) Disponibilidade dos serviços necessários
E) Cor da interface do console na Região

## 22 (marque 1)
Um estúdio de efeitos visuais precisa de instâncias com latência muito baixa em uma cidade que não tem Região da AWS, mas tem uma extensão de Região operada pela AWS. O que ele deve usar?
A) Amazon CloudFront
B) AWS Global Accelerator
C) AWS Local Zones
D) AWS Control Tower

## 23 (marque 1)
Uma operadora quer hospedar um jogo para celulares 5G com latência ultrabaixa, executando os servidores dentro da rede da própria operadora de telecomunicações. Qual opção da AWS foi feita para isso?
A) AWS Wavelength
B) Amazon AppStream 2.0
C) AWS Transit Gateway
D) AWS IoT Core

## 24 (marque 1)
Um serviço usado no mundo todo tem usuários igualmente distribuídos entre o Brasil e o Japão. As respostas são dinâmicas e personalizadas, e a latência deve ser baixa nos dois países. Qual é a melhor abordagem?
A) Implantar a aplicação em várias zonas de uma Região no Brasil
B) Aumentar o tamanho das instâncias na Região atual
C) Mover toda a aplicação para uma Região no Japão
D) Implantar a aplicação em Regiões próximas a cada público

## 25 (marque 1)
Uma empresa criou instâncias EC2 na Região de Ohio, mas elas não aparecem quando o console está em São Paulo. Qual é a explicação?
A) As instâncias foram encerradas quando o usuário trocou de Região no console
B) O usuário precisa de um plano pago do AWS Support para ver outras Regiões
C) O console leva 24 horas para sincronizar as instâncias entre as Regiões
D) As instâncias são recursos regionais e só aparecem na Região em que foram criadas

## 26 (marque 2)
Quais dos recursos abaixo são oferecidos por serviços globais da AWS, sem que o cliente precise escolher uma Região para usá-los? Escolha duas.
A) Instâncias do Amazon EC2
B) Volumes do Amazon EBS
C) Sub-redes da Amazon VPC
D) Usuários e funções do IAM
E) Zonas hospedadas públicas do Route 53

## 27 (marque 2)
Em quais situações faz sentido executar uma aplicação em mais de uma Região da AWS, em vez de apenas em várias zonas de disponibilidade? Escolha duas.
A) Aumentar o tamanho de um volume do EBS em uso
B) Criar mais usuários do IAM na mesma conta da empresa
C) Continuar operando após um desastre regional
D) Atender com baixa latência públicos de continentes distintos
E) Tolerar a falha de um único data center da AWS

## 28 (marque 1)
Uma empresa quer implantar versões novas de uma aplicação em um conjunto de instâncias EC2 de forma automatizada, com substituição gradual e possibilidade de reversão. Qual serviço é dedicado a essa etapa?
A) AWS X-Ray
B) AWS CodeDeploy
C) AWS CodeBuild
D) AWS Config

## 29 (marque 1)
Uma empresa vai executar modelagem científica que consome muito processador e pouca memória. Qual família de instâncias EC2 é a mais indicada?
A) Otimizada para computação
B) Otimizada para memória
C) Otimizada para armazenamento
D) Uso geral com desempenho expansível

## 30 (marque 1)
Um sistema analítico carrega centenas de gigabytes de dados na RAM para responder rapidamente. Qual família de instâncias EC2 combina com essa carga?
A) Computação acelerada
B) Otimizada para computação
C) Otimizada para memória
D) Uso geral

## 31 (marque 1)
Uma aplicação faz milhões de leituras e gravações aleatórias por segundo em grandes volumes de dados no disco local. Qual família de instâncias EC2 foi projetada para isso?
A) Uso geral
B) Otimizada para memória
C) Otimizada para computação
D) Otimizada para armazenamento

## 32 (marque 1)
Uma equipe vai treinar redes neurais que dependem de GPUs. Qual categoria de instância EC2 deve escolher?
A) Otimizada para computação
B) Computação acelerada
C) Otimizada para memória
D) Otimizada para armazenamento

## 33 (marque 1)
Uma função curta deve ser executada sempre que um arquivo chegar a um bucket do Amazon S3. A empresa não quer administrar servidores nem pagar quando não há arquivos. Qual serviço usar?
A) Amazon Lightsail
B) AWS Lambda
C) AWS Elastic Beanstalk
D) Amazon EC2

## 34 (marque 1)
Uma empresa já empacotou sua aplicação em contêineres e quer executá-la sem provisionar nem corrigir as instâncias que os hospedam. Qual opção atende?
A) AWS Fargate com o Amazon ECS
B) Amazon ECS em instâncias EC2 autogerenciadas
C) Docker instalado em uma instância EC2
D) Amazon ECR com verificação de imagens

## 35 (marque 1)
Uma empresa usa Kubernetes no data center e quer manter as mesmas ferramentas e manifestos na AWS, com o plano de controle gerenciado. Qual serviço é indicado?
A) Amazon ECS
B) Amazon EKS
C) AWS Lambda
D) AWS Batch

## 36 (marque 1)
Desenvolvedores precisam de um local privado e gerenciado para guardar e versionar as imagens de contêiner usadas pelo Amazon ECS. Qual serviço atende?
A) Amazon Elastic Block Store
B) Amazon Elastic Container Registry
C) Amazon Elastic Kubernetes Service
D) Amazon Elastic File System

## 37 (marque 1)
O tráfego de um site triplica todas as noites e cai de madrugada. A empresa quer que a quantidade de instâncias EC2 acompanhe a demanda sem ação humana. O que deve usar?
A) Elastic Load Balancing
B) Amazon EC2 Auto Scaling
C) AWS Compute Optimizer
D) Instâncias reservadas

## 38 (marque 1)
Qual é a principal função de um balanceador de carga do Elastic Load Balancing?
A) Traduzir nomes de domínio em endereços IP para os navegadores
B) Criar novas instâncias quando o uso de processador aumenta muito
C) Distribuir o tráfego de entrada entre vários destinos íntegros
D) Guardar cópias do conteúdo em pontos próximos dos usuários finais

## 39 (marque 1)
Uma aplicação web precisa enviar as requisições de `/loja` para um grupo de servidores e as de `/blog` para outro. Qual tipo de balanceador oferece esse roteamento por caminho?
A) Network Load Balancer
B) Gateway Load Balancer
C) AWS Transit Gateway
D) Application Load Balancer

## 40 (marque 1)
Um serviço de jogos usa TCP e UDP, recebe milhões de conexões por segundo e precisa de latência muito baixa. Qual balanceador de carga é o mais adequado?
A) Network Load Balancer
B) Application Load Balancer
C) Gateway Load Balancer
D) Amazon API Gateway

## 41 (marque 1)
Um pequeno negócio quer um servidor virtual com blog pré-instalado, preço mensal previsível e configuração simples, sem precisar conhecer a fundo os serviços da AWS. Qual serviço é indicado?
A) Amazon EKS
B) AWS Outposts
C) Amazon Lightsail
D) Amazon EC2

## 42 (marque 1)
Um laboratório precisa executar milhares de trabalhos em lote por dia. Quer que a AWS cuide das filas, do agendamento e da quantidade ideal de recursos de computação. Qual serviço atende?
A) AWS Batch
B) Amazon SQS
C) AWS Elastic Beanstalk
D) AWS CodePipeline

## 43 (marque 2)
Quais características são próprias do AWS Lambda? Escolha duas.
A) A cobrança considera requisições e tempo de execução
B) A AWS administra os servidores e a escalabilidade
C) O código deve ficar ativo de forma ininterrupta
D) O cliente deve escolher a zona de cada execução
E) O cliente acessa o sistema operacional por SSH

## 44 (marque 1)
Um software antigo exige controle completo do sistema operacional, com drivers específicos e acesso de administrador. Qual serviço de computação é o mais adequado?
A) AWS Fargate
B) Amazon EC2
C) Amazon API Gateway
D) AWS Lambda

## 45 (marque 1)
Uma empresa configurou uma instância EC2 com sistema, agentes e aplicação. Agora quer lançar várias cópias idênticas a partir dela. O que deve criar?
A) Um grupo de segurança com as mesmas regras
B) Um endereço IP elástico para cada cópia
C) Um par de chaves compartilhado pela equipe
D) Uma imagem de máquina da Amazon (AMI)

## 46 (marque 1)
Uma empresa suspeita que suas instâncias EC2 estão superdimensionadas e quer recomendações de tamanho baseadas no histórico de uso. Qual serviço da AWS oferece isso?
A) AWS Service Catalog
B) AWS Compute Optimizer
C) AWS CloudTrail
D) Amazon EC2 Auto Scaling

## 47 (marque 1)
Um site tem três servidores web atrás de um balanceador de carga. Um deles trava, mas os usuários não percebem. Qual recurso explica esse comportamento?
A) Snapshots automáticos dos volumes
B) Tags aplicadas às instâncias
C) Verificações de integridade do balanceador
D) Regras de saída do grupo de segurança

## 48 (marque 1)
Ao comparar contêineres com máquinas virtuais, qual afirmação está correta?
A) Contêineres só podem ser executados na AWS, dentro do serviço Amazon ECS
B) Contêineres eliminam a necessidade de guardar imagens da aplicação
C) Contêineres compartilham o núcleo do sistema hospedeiro e iniciam mais rápido
D) Contêineres incluem um sistema operacional completo e um hipervisor próprio

## 49 (marque 1)
Uma empresa tem muito mais acessos a cada mês e troca seu servidor de banco de dados por outro com mais processador e memória. Como se chama essa forma de escalar?
A) Alta disponibilidade
B) Escalabilidade vertical
C) Balanceamento de carga
D) Escalabilidade horizontal

## 50 (marque 1)
Uma empresa quer reunir três etapas do pedido, cada uma em uma função Lambda, com ordem definida, tratamento de erros e visualização do fluxo. Qual serviço usar?
A) AWS Step Functions
B) Amazon SNS
C) Amazon EC2 Auto Scaling
D) AWS Systems Manager Parameter Store

## 51 (marque 2)
Quais serviços permitem executar aplicações sem que o cliente administre servidores? Escolha duas.
A) Amazon EC2
B) AWS Fargate
C) AWS Lambda
D) Hosts dedicados do Amazon EC2
E) Instâncias spot do Amazon EC2

## 52 (marque 2)
Quais serviços da AWS fazem a orquestração de contêineres, cuidando da execução e da quantidade de cópias de cada um? Escolha duas.
A) Amazon ECS
B) Amazon EKS
C) Amazon EMR
D) Amazon EBS
E) Amazon ECR

## 53 (marque 1)
Um grupo do Auto Scaling está configurado com mínimo 2, desejado 2 e máximo 6 instâncias. Uma das duas instâncias falha e é considerada não íntegra. O que acontece?
A) O grupo encerra a instância com falha e lança outra
B) O grupo aumenta de imediato para 6 instâncias
C) O grupo mantém uma instância até um operador agir
D) O grupo reduz a capacidade mínima para 1

## 54 (marque 2)
Uma API está hospedada em uma única instância EC2. Quais ações, em conjunto, deixam essa camada altamente disponível e elástica? Escolha duas.
A) Criar um grupo do Auto Scaling em várias zonas
B) Associar um endereço IP elástico à instância
C) Gerar uma imagem (AMI) da instância por semana
D) Colocar um balanceador de carga na frente
E) Trocar a instância por outra de tamanho maior

## 55 (marque 1)
Uma empresa quer publicar, proteger e controlar o volume de chamadas de uma API REST que aciona funções Lambda, sem manter servidores. Qual serviço deve ficar na entrada?
A) AWS Storage Gateway
B) Amazon Route 53
C) AWS Direct Connect
D) Amazon API Gateway

## 56 (marque 1)
Uma empresa usa PostgreSQL e quer que a AWS cuide da instalação, das correções e dos backups do banco. Qual serviço atende com o mesmo mecanismo?
A) Amazon RDS
B) Amazon Neptune
C) Amazon EC2 com PostgreSQL
D) Amazon DynamoDB

## 57 (marque 1)
Um banco de dados comercial exige acesso de administrador ao sistema operacional e um complemento que o Amazon RDS não aceita. Onde a empresa deve hospedá-lo na AWS?
A) Em instâncias do Amazon EC2
B) Em uma tabela do Amazon DynamoDB
C) Em um cluster do Amazon Aurora
D) Em um cache do Amazon ElastiCache

## 58 (marque 1)
Uma empresa quer um banco relacional compatível com MySQL, criado pela AWS, com armazenamento distribuído em três zonas de disponibilidade e que cresce sozinho. Qual serviço é esse?
A) Amazon ElastiCache
B) Amazon Redshift
C) Amazon DocumentDB
D) Amazon Aurora

## 59 (marque 1)
Um aplicativo de jogos precisa guardar perfis em formato chave-valor, com resposta em milissegundos em qualquer escala e sem servidores para administrar. Qual banco usar?
A) Amazon Neptune
B) Amazon Redshift
C) Amazon DynamoDB
D) Amazon RDS para MySQL

## 60 (marque 1)
As mesmas consultas são feitas milhares de vezes ao banco relacional, que está sobrecarregado. A empresa quer guardar os resultados em memória para responder mais rápido. Qual serviço usar?
A) Amazon Athena
B) AWS Database Migration Service
C) Amazon S3 Glacier Deep Archive
D) Amazon ElastiCache

## 61 (marque 1)
Uma rede social quer consultar relacionamentos complexos, como amigos de amigos com interesses em comum. Qual serviço de banco de dados foi projetado para esse modelo?
A) Amazon Neptune
B) Amazon DocumentDB
C) Amazon Redshift
D) Amazon Aurora

## 62 (marque 1)
Uma equipe usa MongoDB e quer um serviço gerenciado da AWS para dados em documentos JSON, com compatibilidade com as ferramentas atuais. Qual é a opção?
A) Amazon Neptune
B) Amazon DocumentDB
C) Amazon ElastiCache
D) Amazon RDS para MariaDB

## 63 (marque 1)
Uma empresa vai migrar um banco MySQL local para o Amazon RDS para MySQL. O banco de origem deve continuar em uso durante a cópia. Qual serviço realiza a migração?
A) AWS Schema Conversion Tool
B) AWS Transform MGN
C) AWS Snowball Edge
D) AWS Database Migration Service

## 64 (marque 2)
Uma empresa vai trocar o Oracle pelo Amazon Aurora PostgreSQL. Precisa converter tabelas e procedimentos armazenados e, depois, mover os dados. Quais ferramentas deve usar? Escolha duas.
A) AWS Schema Conversion Tool
B) AWS Backup
C) AWS Glue Data Catalog
D) Amazon RDS Multi-AZ
E) AWS Database Migration Service

## 65 (marque 2)
Uma empresa executa seu banco no Amazon RDS. Quais tarefas ficam sob responsabilidade da AWS? Escolha duas.
A) Manutenção do hardware que executa o banco
B) Otimização das consultas SQL da aplicação
C) Criação das tabelas e dos índices do negócio
D) Definição de quais usuários acessam os dados
E) Correções do sistema operacional do servidor

## 66 (marque 1)
Um banco no Amazon RDS precisa continuar disponível se a zona de disponibilidade principal falhar, com troca automática para uma cópia em espera. Qual recurso ativar?
A) Réplica de leitura na mesma zona
B) Snapshot manual semanal
C) Implantação Multi-AZ
D) Classe de instância maior

## 67 (marque 1)
Relatórios de leitura estão deixando lento o banco principal no Amazon RDS. A empresa quer desviar essas consultas sem alterar o banco de gravação. O que deve usar?
A) Backups automáticos
B) Janelas de manutenção
C) Réplicas de leitura
D) Grupos de parâmetros

## 68 (marque 1)
Diretores querem analisar anos de vendas, somando bilhões de linhas em consultas SQL complexas, sem afetar o banco transacional. Qual serviço é um data warehouse gerenciado?
A) Amazon Redshift
B) Amazon RDS para SQL Server
C) Amazon DynamoDB
D) Amazon ElastiCache

## 69 (marque 2)
Um sistema financeiro exige junções entre tabelas, transações e integridade referencial. Quais serviços oferecem bancos de dados relacionais para esse uso? Escolha duas.
A) Amazon RDS
B) Amazon DynamoDB
C) Amazon Aurora
D) Amazon ElastiCache
E) Amazon Neptune

## 70 (marque 1)
Um aplicativo mundial usa o Amazon DynamoDB e precisa que usuários de três Regiões leiam e gravem localmente, com replicação feita pela AWS. Qual recurso atende?
A) DynamoDB Accelerator
B) Exportação para o Amazon S3
C) Tabelas globais
D) Recuperação a um ponto no tempo

## 71 (marque 1)
O que é uma sub-rede em uma Amazon VPC?
A) Uma conexão física dedicada entre o data center e a AWS
B) Uma rede privada que abrange todas as Regiões da conta na AWS
C) Uma faixa de endereços IP da VPC situada em uma zona de disponibilidade
D) Uma lista de regras que filtra o tráfego de cada instância EC2

## 72 (marque 1)
Uma empresa criou uma VPC com uma sub-rede para seu site público, mas ninguém consegue acessá-lo pela internet. Qual componente deve ser anexado à VPC e usado na tabela de rotas?
A) Gateway da internet
B) Gateway NAT
C) Gateway privado virtual
D) Endpoint da VPC

## 73 (marque 1)
Servidores em uma sub-rede privada precisam baixar atualizações da internet, mas não podem receber conexões iniciadas de fora. O que a empresa deve usar?
A) Um gateway NAT
B) Um gateway da internet com IP público nos servidores
C) Um grupo de segurança sem regras de saída
D) Uma conexão de emparelhamento de VPCs

## 74 (marque 1)
Qual afirmação descreve corretamente a Amazon Virtual Private Cloud (Amazon VPC)?
A) É um serviço de DNS que registra domínios e direciona os usuários do site
B) É uma rede de entrega que guarda cópias de conteúdo perto dos usuários
C) É uma rede virtual isolada logicamente, configurada pelo cliente em uma Região
D) É um data center físico exclusivo, construído pela AWS para um único cliente

## 75 (marque 1)
Um administrador liberou a entrada HTTPS em um grupo de segurança, sem criar regra de saída específica para as respostas. As respostas chegam aos clientes. Por quê?
A) Grupos de segurança guardam o estado das conexões
B) As ACLs de rede liberam respostas por serem stateful
C) O gateway da internet cria regras de saída sozinho
D) Grupos de segurança ignoram o tráfego HTTPS

## 76 (marque 1)
Uma empresa quer enviar 10% dos visitantes à versão nova do site e 90% à atual, usando apenas o DNS. Qual política de roteamento do Amazon Route 53 atende?
A) Roteamento por geolocalização
B) Roteamento por latência
C) Roteamento ponderado
D) Roteamento de failover

## 77 (marque 1)
Uma aplicação tem servidores web acessados pela internet e um banco de dados usado somente por esses servidores. Onde o banco deve ficar na VPC?
A) Em uma sub-rede privada
B) Em um gateway NAT
C) Em uma sub-rede pública
D) Em um ponto de presença

## 78 (marque 2)
Quais são funções do Amazon Route 53? Escolha duas.
A) Filtrar ataques de injeção de SQL
B) Registrar nomes de domínio
C) Conectar data centers por fibra dedicada
D) Armazenar em cache páginas e imagens
E) Resolver nomes de DNS em endereços

## 79 (marque 1)
Uma empresa tem uma cópia do site em duas Regiões e quer enviar os usuários à segunda somente quando a primeira falhar na verificação de integridade. Qual política do Route 53 deve usar?
A) Roteamento de failover
B) Roteamento simples
C) Roteamento ponderado
D) Roteamento por geolocalização

## 80 (marque 1)
Um escritório precisa de uma ligação criptografada com a VPC ainda esta semana, usando a internet que já possui e com baixo custo. Qual opção é a mais adequada?
A) Emparelhamento de VPCs
B) AWS Site-to-Site VPN
C) Amazon CloudFront
D) AWS Direct Connect

## 81 (marque 1)
Uma emissora transfere grandes volumes todos os dias entre seu data center e a AWS e exige desempenho de rede constante, sem passar pela internet pública. Qual serviço atende?
A) AWS Client VPN
B) AWS Site-to-Site VPN
C) AWS Direct Connect
D) Amazon API Gateway

## 82 (marque 1)
Funcionários em trabalho remoto precisam acessar, a partir de seus notebooks, recursos privados em uma VPC, por uma conexão segura e gerenciada. Qual serviço usar?
A) AWS Client VPN
B) AWS Site-to-Site VPN
C) AWS Transit Gateway
D) AWS PrivateLink

## 83 (marque 1)
Uma empresa tem dezenas de VPCs e várias redes locais. As conexões ponto a ponto ficaram difíceis de administrar. Qual serviço funciona como um hub central para interligar tudo?
A) Emparelhamento de VPCs
B) AWS Transit Gateway
C) Gateway da internet
D) Amazon Route 53

## 84 (marque 1)
Instâncias em uma sub-rede privada precisam acessar o Amazon S3 sem que o tráfego passe pela internet. Qual recurso da VPC deve ser usado?
A) Endereço IP elástico
B) Zona hospedada pública
C) Endpoint da VPC
D) Gateway da internet

## 85 (marque 1)
Um fornecedor de software quer oferecer seu serviço a clientes em outras VPCs de forma privada, sem emparelhar as redes nem usar a internet. Qual tecnologia da AWS viabiliza isso?
A) AWS PrivateLink
B) Amazon CloudFront
C) AWS Site-to-Site VPN
D) Elastic Load Balancing público

## 86 (marque 1)
Uma aplicação de jogos em TCP e UDP, ativa em duas Regiões, precisa de dois IPs estáticos globais e de entrada rápida na rede da AWS. Qual serviço atende?
A) Amazon EC2 Auto Scaling
B) Amazon CloudFront
C) AWS Global Accelerator
D) AWS Direct Connect

## 87 (marque 1)
Duas VPCs da mesma empresa, com faixas de IP que não se sobrepõem, precisam trocar dados de forma privada. Não há previsão de outras redes. Qual é a solução mais simples?
A) AWS Direct Connect
B) Gateway NAT em cada VPC
C) Emparelhamento de VPCs
D) AWS Client VPN

## 88 (marque 1)
Um parceiro só aceita conexões de um endereço IPv4 público fixo. A empresa quer que o endereço de sua instância EC2 não mude ao ser parada e iniciada, e possa ser transferido a outra instância. O que usar?
A) IP público atribuído automaticamente
B) Nome de DNS público da instância
C) Endereço IP elástico
D) Endereço IP privado da sub-rede

## 89 (marque 2)
Quais itens são componentes que o cliente configura em uma Amazon VPC? Escolha duas.
A) Gateways da internet
B) Usuários do IAM
C) Buckets do Amazon S3
D) Tabelas de rotas
E) Pontos de presença

## 90 (marque 1)
Uma empresa quer guardar fotos e vídeos enviados por usuários, com capacidade praticamente ilimitada e acesso por HTTP. Qual serviço de armazenamento é o indicado?
A) Amazon EFS
B) Amazon EBS
C) Amazon S3
D) Armazenamento de instância do EC2

## 91 (marque 1)
Uma instância EC2 precisa de um disco de sistema persistente, que mantenha os dados quando a instância for parada. Qual opção deve ser usada?
A) Cofre do AWS Backup
B) Bucket do Amazon S3
C) Volume do Amazon EBS
D) Armazenamento de instância

## 92 (marque 1)
Um processo gera arquivos temporários que podem ser refeitos a qualquer momento e exige a menor latência de disco possível na instância EC2. Qual armazenamento é o mais adequado?
A) Armazenamento de instância (instance store)
B) Volume do Amazon EBS do tipo HDD frio
C) Amazon EFS com classe de acesso infrequente
D) Amazon S3 Standard-IA

## 93 (marque 1)
Vários servidores Linux em zonas de disponibilidade diferentes precisam ler e gravar nos mesmos arquivos ao mesmo tempo, com capacidade que cresce sozinha. Qual serviço usar?
A) Amazon EBS
B) Amazon EFS
C) Amazon S3 Glacier
D) Amazon ECR

## 94 (marque 1)
Uma empresa vai levar para a AWS compartilhamentos de arquivos do Windows que usam SMB e o Active Directory. Quer um serviço totalmente gerenciado. Qual é o indicado?
A) Amazon S3 com versionamento
B) Amazon FSx para Windows File Server
C) Amazon FSx para Lustre
D) Amazon EFS

## 95 (marque 1)
Um supercomputador virtual com centenas de instâncias Linux precisa de um sistema de arquivos de altíssima taxa de transferência, integrado ao Amazon S3. Qual serviço é o indicado?
A) Amazon FSx para Windows File Server
B) Amazon EBS de uso geral
C) Amazon FSx para Lustre
D) AWS Storage Gateway

## 96 (marque 1)
Um escritório quer que seus servidores locais gravem em um compartilhamento de arquivos comum, com os dados no Amazon S3 e os mais usados em cache local. Qual serviço faz isso?
A) AWS Storage Gateway
B) Amazon CloudFront
C) AWS Direct Connect
D) AWS Transfer Family

## 97 (marque 1)
Relatórios devem ser guardados por dez anos por exigência legal. Quase nunca serão lidos, e a empresa aceita esperar até 12 horas. Qual classe do Amazon S3 tem o menor custo de armazenamento?
A) S3 Glacier Deep Archive
B) S3 Standard
C) S3 Standard-IA
D) S3 Glacier Instant Retrieval

## 98 (marque 1)
Uma empresa guarda milhões de objetos no Amazon S3, mas não sabe com que frequência cada um será acessado. Quer reduzir custos sem analisar padrões. Qual classe usar?
A) S3 One Zone-IA
B) S3 Glacier Flexible Retrieval
C) S3 Standard
D) S3 Intelligent-Tiering

## 99 (marque 1)
Miniaturas de imagens são lidas raramente, precisam de resposta imediata e podem ser refeitas a partir dos originais. Qual classe do Amazon S3 aproveita essa tolerância à perda para reduzir o custo?
A) S3 Standard
B) S3 Glacier Deep Archive
C) S3 One Zone-IA
D) S3 Standard-IA

## 100 (marque 1)
Registros de sistema são consultados todo dia no primeiro mês, quase nunca depois e devem ser apagados após um ano. Como automatizar isso no Amazon S3 com menor esforço?
A) Criar uma regra de ciclo de vida no bucket
B) Ativar o versionamento no bucket
C) Agendar uma instância EC2 para mover os arquivos
D) Ativar a replicação para outra Região

## 101 (marque 1)
Uma empresa quer definir em um só lugar as políticas de cópia de segurança de volumes do EBS, bancos do RDS e sistemas do EFS, com agenda e retenção. Qual serviço usar?
A) Amazon Data Lifecycle Manager
B) AWS Backup
C) AWS Storage Gateway
D) AWS CloudFormation

## 102 (marque 1)
Um usuário sobrescreveu por engano um documento importante em um bucket do Amazon S3. Qual recurso, se ativado antes, permitiria recuperar a versão anterior?
A) Versionamento do S3
B) Bloqueio de acesso público do S3
C) Criptografia do lado do servidor
D) Aceleração de transferência do S3

## 103 (marque 2)
Quais afirmações sobre snapshots do Amazon EBS estão corretas? Escolha duas.
A) São apagados automaticamente quando a instância é parada
B) São montados diretamente como disco em uma instância em execução
C) Registram as chamadas de API feitas por cada usuário da conta
D) Permitem criar um novo volume em outra zona de disponibilidade
E) São incrementais: guardam só os blocos alterados desde o anterior

## 104 (marque 1)
Exames médicos arquivados são acessados cerca de uma vez por trimestre, mas, quando pedidos, precisam abrir em milissegundos. Qual classe do Amazon S3 equilibra baixo custo e acesso imediato?
A) S3 Glacier Flexible Retrieval
B) S3 Glacier Instant Retrieval
C) S3 Glacier Deep Archive
D) S3 Express One Zone

## 105 (marque 2)
Quais afirmações sobre o Amazon S3 estão corretas? Escolha duas.
A) Torna públicos, por padrão, todos os novos buckets
B) Funciona como disco de inicialização do EC2
C) Exige definir a capacidade do bucket antes do uso
D) Os dados são guardados como objetos dentro de buckets
E) Pode hospedar sites estáticos

## 106 (marque 1)
Uma empresa quer poder recuperar rapidamente seus servidores locais na AWS em caso de desastre, com replicação contínua e recursos de baixo custo até o acionamento. Qual serviço usar?
A) AWS Snowball Edge
B) AWS Elastic Disaster Recovery
C) AWS Backup com cópia mensal
D) Amazon CloudWatch

## 107 (marque 1)
Uma empresa quer levar dezenas de servidores virtuais do data center para o Amazon EC2 sem alterar as aplicações, com pouca interrupção. Qual serviço é o indicado?
A) AWS Schema Conversion Tool (AWS SCT)
B) AWS Elastic Beanstalk com novo código
C) AWS Database Migration Service
D) AWS Transform MGN (antigo Application Migration Service)

## 108 (marque 2)
Quais serviços fornecem sistemas de arquivos gerenciados que podem ser montados e compartilhados por vários servidores? Escolha duas.
A) Amazon RDS
B) Amazon ECR
C) Amazon EFS
D) Amazon SQS
E) Amazon FSx

## 109 (marque 1)
Uma empresa quer entregar um site estático, guardado no Amazon S3, a usuários do mundo todo, com HTTPS no próprio domínio e baixa latência. O que deve colocar diante do bucket?
A) Um gateway NAT em uma sub-rede pública
B) Um volume do Amazon EBS com o conteúdo
C) Uma distribuição do Amazon CloudFront
D) Um Network Load Balancer por Região

## 110 (marque 1)
Cientistas de dados querem um serviço gerenciado para preparar dados, treinar, ajustar e implantar seus próprios modelos de machine learning. Qual serviço da AWS atende?
A) Amazon SageMaker AI
B) Amazon Polly
C) Amazon Athena
D) Amazon Rekognition

## 111 (marque 1)
Uma empresa quer criar um chatbot que entenda a intenção do cliente por texto ou voz e conduza a conversa. Qual serviço é próprio para isso?
A) Amazon Transcribe
B) Amazon Lex
C) Amazon Polly
D) Amazon Translate

## 112 (marque 1)
Uma editora quer transformar automaticamente seus artigos em áudio com vozes naturais. Qual serviço da AWS deve usar?
A) Amazon Textract
B) Amazon Comprehend
C) Amazon Polly
D) Amazon Transcribe

## 113 (marque 1)
Uma central de atendimento gravou milhares de ligações e precisa delas em formato de texto para pesquisa. Qual serviço da AWS faz essa conversão?
A) Amazon Transcribe
B) Amazon Translate
C) Amazon Polly
D) Amazon Rekognition

## 114 (marque 1)
Um aplicativo precisa identificar objetos e textos em fotos e sinalizar imagens impróprias, sem que a equipe treine modelos. Qual serviço usar?
A) Amazon SageMaker AI
B) Amazon Rekognition
C) Amazon Lex
D) Amazon Comprehend

## 115 (marque 1)
Um setor financeiro recebe formulários e notas digitalizados e precisa extrair campos e tabelas, preservando a relação entre rótulos e valores. Qual serviço atende?
A) Amazon Textract
B) Amazon Translate
C) Amazon Rekognition
D) Amazon Comprehend

## 116 (marque 1)
Uma varejista quer saber se milhares de avaliações escritas por clientes são positivas ou negativas. Qual serviço de linguagem natural entrega essa análise pronta?
A) Amazon Comprehend
B) Amazon Polly
C) Amazon Kinesis Data Streams
D) Amazon Quick

## 117 (marque 1)
Um site de turismo quer oferecer suas páginas em dez idiomas com tradução automática por API. Qual serviço da AWS é próprio para isso?
A) Amazon Lex
B) Amazon CloudFront
C) Amazon Transcribe
D) Amazon Translate

## 118 (marque 1)
Uma empresa guarda arquivos CSV e Parquet no Amazon S3 e quer consultá-los com SQL de vez em quando, sem carregar dados nem administrar servidores. Qual serviço usar?
A) Amazon RDS
B) Amazon Athena
C) Amazon EMR em instâncias EC2
D) Amazon Redshift provisionado

## 119 (marque 1)
Uma empresa precisa descobrir, limpar e combinar dados de várias fontes antes da análise, com um serviço de ETL sem servidor. Qual serviço da AWS é indicado?
A) AWS DataSync
B) Amazon OpenSearch Service
C) AWS Glue
D) Amazon Quick

## 120 (marque 1)
Um site quer capturar milhares de cliques por segundo e processá-los à medida que chegam. Qual serviço da AWS é voltado a dados de streaming em tempo real?
A) AWS Batch
B) Amazon Kinesis
C) AWS Backup
D) Amazon Athena

## 121 (marque 1)
Gestores sem conhecimento técnico querem painéis interativos de vendas com gráficos, a partir de dados no Amazon Redshift e no Amazon S3. Qual serviço da AWS oferece essa visualização?
A) Amazon CloudWatch
B) Amazon EMR
C) AWS Glue
D) Amazon Quick (antigo QuickSight)

## 122 (marque 1)
Uma empresa tem trabalhos em Apache Spark e Hadoop e quer executá-los em clusters gerenciados na AWS para processar petabytes. Qual serviço usar?
A) Amazon ECR
B) Amazon EMR
C) Amazon Neptune
D) Amazon RDS

## 123 (marque 1)
Uma equipe quer pesquisar textos e analisar registros de aplicações quase em tempo real, com um mecanismo de busca gerenciado. Qual serviço da AWS é o indicado?
A) Amazon S3 Glacier Flexible Retrieval
B) Amazon Comprehend
C) AWS Glue Data Catalog
D) Amazon OpenSearch Service

## 124 (marque 2)
Quais associações entre serviço e tarefa estão corretas? Escolha duas.
A) Amazon Comprehend: analisar o sentimento de textos
B) Amazon Translate: criar painéis de vendas
C) Amazon Lex: detectar rostos em fotografias
D) Amazon Polly: transcrever gravações de reuniões
E) Amazon Textract: extrair dados de documentos digitalizados

## 125 (marque 1)
Um sistema de pedidos recebe picos e o módulo de pagamento não acompanha. A empresa quer guardar os pedidos até que possam ser processados, sem perdê-los. Qual serviço usar?
A) Amazon SQS
B) Amazon SNS
C) Amazon SES
D) AWS X-Ray

## 126 (marque 1)
Quando um alarme dispara, a mesma notificação deve chegar por e-mail e SMS e também acionar uma função Lambda. Qual serviço distribui uma mensagem a vários assinantes?
A) Amazon SQS
B) AWS CodePipeline
C) Amazon SNS
D) Amazon Connect

## 127 (marque 1)
Uma empresa quer que eventos de serviços da AWS e de aplicativos SaaS parceiros sejam filtrados por regras e enviados a destinos diferentes. Qual serviço oferece esse barramento de eventos?
A) AWS CloudTrail
B) AWS Step Functions
C) Amazon SQS
D) Amazon EventBridge

## 128 (marque 1)
Uma empresa quer montar uma central de atendimento na nuvem, com filas de chamadas, atendentes e fluxos de contato, sem comprar equipamentos de telefonia. Qual serviço usar?
A) Amazon Transcribe
B) Amazon SES
C) Amazon WorkSpaces
D) Amazon Connect

## 129 (marque 1)
Uma loja virtual precisa enviar milhões de e-mails de confirmação de pedidos e campanhas a partir de seu próprio domínio, com baixo custo. Qual serviço é o indicado?
A) Amazon Simple Notification Service
B) Amazon Simple Email Service
C) Amazon Connect
D) Amazon Simple Queue Service

## 130 (marque 1)
Uma empresa em produção com cargas críticas quer um gerente técnico de contas (TAM) designado para orientação proativa. Qual plano do AWS Support inclui esse benefício?
A) AWS Enterprise Support
B) AWS Trusted Advisor
C) AWS re:Post
D) AWS Basic Support

## 131 (marque 1)
Desenvolvedores precisam compilar o código e executar testes a cada alteração, sem manter servidores de build. Qual serviço da AWS faz isso?
A) AWS CloudFormation
B) AWS CodeDeploy
C) AWS CodeBuild
D) AWS X-Ray

## 132 (marque 1)
Uma equipe quer automatizar as etapas de origem, compilação, teste e implantação em um único fluxo de entrega contínua. Qual serviço coordena essas etapas?
A) AWS CodeArtifact
B) AWS CodePipeline
C) AWS CodeBuild
D) AWS Systems Manager

## 133 (marque 1)
Uma aplicação com vários microsserviços está lenta e a equipe não sabe em qual deles está a demora. Qual serviço mostra o caminho das requisições entre os componentes?
A) AWS Config
B) AWS X-Ray
C) AWS CloudTrail
D) Amazon Inspector

## 134 (marque 1)
Funcionários remotos precisam de um desktop virtual persistente, com seus arquivos e programas, acessível de vários dispositivos. Qual serviço da AWS oferece isso?
A) AWS Client VPN
B) Amazon AppStream 2.0 (WorkSpaces Applications)
C) Amazon WorkSpaces
D) Amazon Lightsail

## 135 (marque 1)
Uma escola quer que os alunos usem um software de desenho pesado pelo navegador, sem instalá-lo nem receber um desktop completo. Qual serviço transmite só o aplicativo?
A) Amazon CloudFront
B) AWS Amplify
C) Amazon WorkSpaces Personal
D) Amazon AppStream 2.0 (WorkSpaces Applications)

## 136 (marque 2)
Quais associações entre necessidade e serviço estão corretas? Escolha duas.
A) Conectar milhões de sensores à nuvem com segurança: AWS IoT Core
B) Rastrear a latência de microsserviços: Amazon Connect
C) Enviar e-mails de marketing em grande volume: AWS Amplify
D) Transmitir desktops virtuais a funcionários: AWS IoT Core
E) Criar e hospedar um aplicativo web ou móvel completo: AWS Amplify