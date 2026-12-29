## 1 (marque 1)
Um job do AWS Glue usa uma conexão JDBC em uma VPC para ler um banco Amazon RDS. A equipe precisa liberar a comunicação entre os componentes do Glue sem abrir as portas para outras redes. O que configurar no security group da conexão?
A) Uma regra de entrada na porta 443 vinda do CIDR completo da VPC
B) Uma regra de negação para o tráfego externo ao security group
C) Uma regra de entrada para todas as portas TCP vinda de 0.0.0.0/0
D) Uma regra de entrada autorreferenciada para todas as portas TCP

## 2 (marque 1)
Uma função AWS Lambda em uma VPC grava em um Amazon Redshift provisionado na mesma VPC. O IP da função muda com frequência. Qual regra dá acesso com menor privilégio e sem manutenção de endereços?
A) Entrada na porta do Redshift com origem no CIDR das sub-redes privadas da VPC
B) Entrada na porta do Redshift com origem no security group usado pela função
C) Entrada na porta do Redshift com origem no IP elástico do NAT gateway da VPC
D) Entrada em todas as portas com origem no security group padrão da VPC

## 3 (marque 1)
Analistas entram com o diretório corporativo conectado ao AWS IAM Identity Center. A auditoria quer que as consultas no Amazon Redshift e as permissões do AWS Lake Formation usem a identidade de cada pessoa, e não uma role compartilhada. Qual recurso atende?
A) Uma role do IAM por departamento, assumida com um nome de sessão padronizado
B) Trusted identity propagation do IAM Identity Center para os serviços de análise
C) Um usuário de banco único, com a senha guardada no AWS Secrets Manager
D) Um usuário do IAM por analista, com access keys renovadas a cada trimestre pela equipe

## 4 (marque 1)
Um pipeline lê um Amazon RDS for PostgreSQL com usuário e senha gravados no código. A política exige trocar a senha a cada 30 dias sem novo deploy. Qual solução tem o menor esforço?
A) Guardar a senha no AWS Secrets Manager, ativar a rotação e ler o segredo na execução
B) Guardar a senha em um SecureString do Parameter Store e agendar um lembrete mensal de troca
C) Guardar a senha em um objeto do Amazon S3 com versionamento e SSE-KMS
D) Guardar a senha em variável de ambiente cifrada com uma chave do AWS KMS

## 5 (marque 1)
Uma equipe vai criar um cluster Amazon Redshift e quer que a senha do administrador seja gerada, guardada e trocada pela AWS, sem escrever função de rotação. O que fazer?
A) Ativar a opção em que o Redshift gerencia a senha do administrador no Secrets Manager
B) Definir a senha em um parâmetro SecureString e passá-lo ao AWS CloudFormation
C) Ativar a autenticação do IAM no cluster e excluir o usuário administrador
D) Definir a senha na criação do cluster e gravar o mesmo valor em um segredo do Secrets Manager

## 6 (marque 1)
Um engenheiro criou uma role com todas as permissões de Amazon S3 que um job do AWS Glue precisa, mas o serviço não consegue assumi-la. O que está faltando na role?
A) Uma política de permissões com `sts:AssumeRole` para a própria role
B) Um instance profile associado aos workers do AWS Glue
C) Um limite de permissões que inclua as ações do AWS Glue
D) Uma política de confiança com o principal `glue.amazonaws.com`

## 7 (marque 1)
Um engenheiro tem permissão para `glue:CreateJob`, mas recebe acesso negado ao criar um job com a role `EtlVendas`. A role existe e confia no AWS Glue. Qual ajuste resolve com menor privilégio?
A) Dar ao engenheiro `iam:PassRole` restrito à role `EtlVendas`
B) Dar à role `EtlVendas` a permissão `glue:CreateJob`
C) Dar ao engenheiro `sts:AssumeRole` na role `EtlVendas`
D) Dar ao engenheiro a política gerenciada `IAMFullAccess` da AWS

## 8 (marque 1)
Parceiros enviam eventos por HTTPS a uma API REST do Amazon API Gateway, que deve gravá-los direto em um stream do Amazon Kinesis Data Streams, sem código intermediário. Como a API obtém permissão de escrita?
A) Com uma role de execução na integração, autorizada a `kinesis:PutRecord` no stream
B) Com as credenciais do IAM de cada parceiro, repassadas ao stream em um cabeçalho HTTP
C) Com um security group que libere o endpoint do Kinesis para o API Gateway
D) Com uma API key associada a um usage plan que inclua o stream de destino

## 9 (marque 1)
Engenheiros implantam pipelines com AWS CloudFormation. A segurança quer que eles criem jobs e buckets apenas por meio das pilhas, sem ter essas permissões diretamente. Qual abordagem usar?
A) Associar às pilhas uma service role do CloudFormation com as permissões dos recursos
B) Ativar a proteção contra exclusão em todas as pilhas de produção
C) Usar StackSets com permissões dos engenheiros na conta administradora
D) Dar aos engenheiros as permissões dos recursos e revisar todo mês as chamadas no CloudTrail

## 10 (marque 1)
Um bucket do Amazon S3 atende a doze equipes, e a bucket policy ficou grande demais para manter. Cada equipe usa um prefixo e só deve acessar os dados a partir da VPC corporativa. Qual solução simplifica a gestão?
A) Criar uma cópia do bucket por equipe com S3 Replication na mesma Região e conta
B) Criar um S3 Access Point por equipe, com origem de rede VPC e política própria
C) Criar uma ACL por objeto com as permissões da equipe responsável
D) Criar URLs pré-assinadas com validade curta para cada equipe

## 11 (marque 1)
Clusters em sub-redes privadas acessam o Amazon S3 por um gateway endpoint. A segurança teme que alguém copie dados para um bucket pessoal de outra conta usando essa rota. Qual controle deve ser aplicado no endpoint?
A) Um security group no endpoint que libere apenas os buckets da empresa
B) Uma endpoint policy que permita ações apenas em buckets da organização
C) Uma tabela de rotas com o prefix list apenas dos buckets da empresa
D) Uma network ACL que negue os endereços dos buckets de outras contas

## 12 (marque 1)
Uma conta de BI precisa acessar, por rede privada, um cluster Amazon Redshift RA3 de outra conta. As VPCs têm CIDRs sobrepostos e nada pode passar pela internet. Qual opção atende com o menor esforço?
A) Redshift-managed VPC endpoint criado na conta de BI após autorização da conta dona
B) VPC peering entre as duas VPCs com rotas para a sub-rede do cluster
C) VPN site a site entre as contas, com tradução de endereços feita em instâncias do EC2
D) Acesso público ao cluster, limitado ao IP elástico da conta de BI

## 13 (marque 2)
Uma empresa opera Apache Kafka em instâncias do Amazon EC2 e avalia migrar para o Amazon MSK provisionado. Quais tarefas passam a ser da AWS depois da migração? Escolha duas.
A) Aplicar correções no sistema operacional dos brokers
B) Configurar os security groups que alcançam o cluster
C) Classificar os dados pessoais gravados nos tópicos
D) Definir quais aplicações podem ler cada tópico
E) Substituir brokers com falha de hardware

## 14 (marque 1)
Uma empresa adota o Amazon SageMaker Unified Studio. Cada unidade de negócio quer decidir quem pode criar projetos e publicar ativos em sua área, sem depender do administrador central nem duplicar o domínio. O que usar?
A) Domain units com donos próprios e políticas de autorização em cada unidade
B) Um domínio separado por unidade de negócio, com catálogos e donos independentes
C) Grupos do IAM com o nome de cada unidade e uma política comum
D) Um único projeto com todas as unidades de negócio como membros

## 15 (marque 1)
No Amazon SageMaker Unified Studio, um time de cinco pessoas vai trabalhar em um caso de uso com os mesmos dados, consultas e notebooks. O acesso deve terminar quando a pessoa sair do time. Como organizar isso?
A) Dar a cada pessoa um domínio próprio com assinatura dos mesmos dados
B) Criar uma domain unit por pessoa e compartilhar um glossário
C) Criar um projeto e gerenciar as cinco pessoas como membros dele
D) Dar a cada pessoa uma role do IAM com acesso direto às tabelas

## 16 (marque 1)
Produtores e consumidores de um cluster Amazon MSK rodam em AWS Lambda e Amazon ECS. A empresa quer autenticar e autorizar por tópico com as roles já existentes, sem gerir certificados nem senhas. Qual método escolher?
A) Acesso sem autenticação, limitado por security groups
B) Controle de acesso do IAM com ações `kafka-cluster` por tópico
C) Autenticação TLS mútua com certificados do AWS Private CA
D) Autenticação SASL/SCRAM com credenciais guardadas no Secrets Manager

## 17 (marque 1)
Analistas usam uma ferramenta de BI de desktop, via JDBC, para acessar um Amazon Redshift provisionado. Hoje cada um tem usuário e senha fixos no banco. A empresa quer credenciais de curta duração, ligadas à role do IAM de cada analista. O que usar?
A) Autenticação por senha no driver, com expiração definida por `VALID UNTIL`
B) Autenticação por senha no driver, com um segredo único para todos os analistas
C) Autenticação do IAM no driver do Redshift, com credenciais temporárias
D) Uma role do IAM associada ao cluster, com acesso a todas as tabelas do banco

## 18 (marque 1)
A rotação automática de uma senha no AWS Secrets Manager causa falhas breves de login em um pipeline de alta disponibilidade, porque sessões ainda usam a senha recém-trocada. Qual estratégia de rotação reduz esse risco?
A) Rotação da chave do AWS KMS que cifra o segredo, em vez da senha
B) Rotação de usuário único com intervalo maior entre as trocas
C) Rotação com usuários alternados, em que o usuário anterior segue válido
D) Rotação manual feita pelo administrador, sempre fora do horário de pico

## 19 (marque 1)
Vários times enviam steps Spark ao mesmo cluster Amazon EMR no EC2. Hoje todos herdam as permissões do instance profile e enxergam os dados uns dos outros no Amazon S3. Como isolar o acesso sem criar um cluster por time?
A) Usar bootstrap actions que gravem access keys distintas nos nós do cluster
B) Usar um grupo de instâncias de tarefa com sub-rede própria para cada time
C) Ampliar o instance profile com condições de horário para cada time
D) Usar runtime roles, informando uma role de execução em cada step enviado

## 20 (marque 1)
Um comando COPY do Amazon Redshift usa access keys de um usuário do IAM para ler arquivos do Amazon S3. A auditoria pede o fim das chaves de longo prazo. O que fazer?
A) Tornar o bucket acessível a toda a VPC e retirar a autorização do COPY
B) Associar ao cluster uma role do IAM com leitura no bucket e indicá-la no COPY
C) Guardar as access keys no Parameter Store e referenciá-las no COPY
D) Trocar as access keys toda semana com uma função do AWS Lambda

## 21 (marque 2)
Um fornecedor de dados externo precisa ler um prefixo do seu bucket a partir da conta AWS dele. O fornecedor atende vários clientes com a mesma identidade. Quais medidas dão esse acesso com segurança? Escolha duas.
A) Criar um usuário do IAM na sua conta e enviar as access keys por e-mail
B) Criar uma role com confiança na conta do fornecedor e leitura só no prefixo
C) Exigir um external ID exclusivo na política de confiança da role
D) Colocar a conta do fornecedor em um grupo do IAM da sua conta
E) Exigir na política de confiança o CIDR da sua própria VPC corporativa

## 22 (marque 2)
Um job do AWS Glue em sub-rede privada, sem NAT gateway, precisa ler um segredo no AWS Secrets Manager. A chamada expira por tempo. Quais ações resolvem sem usar a internet? Escolha duas.
A) Liberar HTTPS do security group do job no security group do endpoint
B) Criar um interface endpoint do Secrets Manager na VPC, com DNS privado
C) Associar um IP elástico às interfaces de rede criadas pelo job
D) Criar um gateway endpoint do Secrets Manager na tabela de rotas da VPC
E) Ampliar a política da role do job para todas as ações do Secrets Manager

## 23 (marque 1)
Uma empresa tem 40 engenheiros de dados como usuários do IAM, cada um com políticas anexadas à mão, e as permissões divergem. Enquanto a federação não chega, como padronizar com pouco esforço?
A) Colocar os usuários em grupos do IAM por função e anexar as políticas aos grupos
B) Copiar as políticas do engenheiro mais antigo para todos os outros usuários
C) Criar um grupo do IAM e indicá-lo como principal nas bucket policies
D) Usar um só usuário do IAM para a equipe, com autenticação multifator

## 24 (marque 1)
Um engenheiro roda scripts com a AWS CLI no notebook usando access keys que não expiram. A empresa já usa o AWS IAM Identity Center. Qual forma de acesso deve substituir as chaves?
A) Access keys novas gravadas em variáveis de ambiente do sistema
B) Perfil da AWS CLI com um instance profile associado ao notebook
C) Perfil da AWS CLI com login pelo IAM Identity Center e permission set
D) Access keys do usuário raiz guardadas em um cofre físico da empresa

## 25 (marque 1)
Um data lake no Amazon S3 deve aceitar leituras de objetos apenas quando vierem do VPC endpoint da plataforma de dados, mesmo que uma role tenha permissão ampla. Onde e como impor isso?
A) No endpoint, com uma política que permita apenas a ação `s3:GetObject`
B) Na bucket policy, com um Deny quando `aws:SourceVpce` for diferente do endpoint
C) Na role, com um Allow condicionado a `aws:SourceIp` do endpoint
D) Na bucket policy, com um Allow quando `aws:SourceVpce` for igual ao endpoint

## 26 (marque 1)
Analistas de marketing devem usar o Amazon Athena apenas no workgroup `mkt`. A política gerenciada `AmazonAthenaFullAccess` permite todos os workgroups. Qual é a melhor forma de restringir?
A) Manter a política gerenciada e pedir aos analistas que escolham o workgroup `mkt`
B) Criar uma política própria com as ações do Athena só no ARN do workgroup `mkt`
C) Criar outro workgroup para os demais times e manter a mesma política gerenciada
D) Editar a política gerenciada da AWS e trocar o recurso pelo ARN do workgroup

## 27 (marque 1)
Um pipeline precisa guardar dezenas de parâmetros, como nomes de tabelas, e um token cifrado que muda uma vez por ano, à mão. Não há necessidade de rotação automática e o custo deve ser mínimo. Onde guardar?
A) No código do job, com o token convertido para Base64 antes do commit
B) No Parameter Store, em parâmetros standard, com o token como SecureString
C) No Secrets Manager, com um segredo separado para cada parâmetro
D) No Amazon DynamoDB, em uma tabela própria com capacidade provisionada mínima

## 28 (marque 1)
No Amazon Redshift, uma pessoa da segurança precisa criar usuários e conceder roles, mas não pode ler as tabelas de negócio nem ser superusuária. Qual concessão atende?
A) A role de sistema `sys:monitor` concedida ao usuário
B) A role de sistema `sys:secadmin` concedida ao usuário
C) O privilégio `CREATE` no schema público do banco
D) A role de sistema `sys:superuser` com auditoria ativada

## 29 (marque 1)
No Amazon Redshift, um processo cria tabelas novas todos os dias no schema `vendas`. A role `analista` deve ler as tabelas atuais e as futuras desse schema sem novas concessões. Qual comando usar?
A) `GRANT SELECT ON ALL TABLES IN SCHEMA vendas TO ROLE analista`
B) `GRANT USAGE ON SCHEMA vendas TO ROLE analista`
C) `GRANT CREATE ON SCHEMA vendas TO ROLE analista`
D) `GRANT SELECT FOR TABLES IN SCHEMA vendas TO ROLE analista`

## 30 (marque 1)
Uma tabela do data lake tem vendas de vários países. A equipe do Brasil deve ver só as linhas do Brasil e nunca a coluna `cpf`, em consultas no Amazon Athena. O que criar no AWS Lake Formation?
A) Uma política do IAM com `athena:StartQueryExecution` por país
B) Um data filter com filtro de linhas, usado ao conceder `ALTER` e `INSERT`
C) Uma cópia da tabela por país, sem a coluna, em buckets separados e com crawlers próprios
D) Um data filter com filtro de linhas e exclusão da coluna, usado ao conceder `SELECT`

## 31 (marque 1)
Um data lake tem 3 mil tabelas e ganha outras toda semana. As permissões do AWS Lake Formation, dadas tabela a tabela, ficaram impossíveis de manter. Tabelas e colunas já têm classificação de sensibilidade. Qual modelo adotar?
A) LF-Tags nos recursos, com concessões feitas por expressão de tags
B) Políticas do IAM com uma instrução por tabela do Data Catalog
C) Tags de alocação de custos nas tabelas e nas roles do IAM
D) Named resources, com um script que repete as concessões todas as noites

## 32 (marque 1)
Uma empresa usa políticas do IAM e do Amazon S3 para dezenas de jobs em um banco do AWS Glue Data Catalog. Ela quer controle fino do AWS Lake Formation só para um novo grupo de analistas, sem quebrar os jobs. O que fazer?
A) Registrar o local do S3 em hybrid access mode e incluir só os analistas no opt-in
B) Duplicar o bucket e o banco do catálogo só para uso dos analistas
C) Registrar o local do S3 no modo padrão e revogar as políticas do IAM de todos os jobs
D) Conceder `Super` aos analistas no grupo `IAMAllowedPrincipals`

## 33 (marque 1)
Após registrar um bucket no AWS Lake Formation e conceder `SELECT` só a uma role, o time nota que outros usuários com permissões do IAM no AWS Glue ainda leem os metadados e as tabelas. Qual é a causa mais provável?
A) A role com `SELECT` também recebeu permissão com grant option
B) As tabelas ainda têm a concessão `Super` ao grupo `IAMAllowedPrincipals`
C) O bucket usa SSE-KMS, que ignora as permissões do Lake Formation
D) As tabelas foram criadas em formato Parquet, sem suporte a permissões

## 34 (marque 1)
Uma role recebeu `SELECT` em uma tabela pelo AWS Lake Formation, e as permissões do Amazon Athena e do AWS Glue estão corretas. A consulta falha com erro de acesso negado aos dados registrados. O que falta na política do IAM da role?
A) `s3:PutBucketPolicy` no bucket registrado no Lake Formation
B) `lakeformation:PutDataLakeSettings` na conta dona do data lake
C) `glue:UpdateTable` na tabela consultada pelo Athena
D) `lakeformation:GetDataAccess` para obter credenciais temporárias

## 35 (marque 2)
A conta A compartilhou uma tabela do AWS Lake Formation com a conta B. O administrador da conta B aceitou o convite no AWS RAM, mas os analistas não veem a tabela no Amazon Athena. O que o administrador da conta B deve fazer? Escolha duas.
A) Rodar um crawler do AWS Glue no bucket da conta A com a role dos analistas
B) Criar um resource link no Data Catalog da conta B para a tabela compartilhada
C) Copiar os arquivos da tabela para um bucket próprio da conta B
D) Conceder aos analistas permissão no resource link e na tabela compartilhada
E) Trocar o proprietário da tabela para a conta B no Data Catalog

## 36 (marque 1)
Um bucket tem um prefixo por departamento. Novos departamentos surgem todo mês, e a empresa quer uma única política do IAM que não precise mudar. As roles já têm a tag `depto`. Como escrever a política?
A) Com uma instrução por departamento e o ARN de cada prefixo
B) Com a variável `${aws:username}` no ARN de cada prefixo
C) Com a variável `${aws:PrincipalTag/depto}` no ARN do prefixo
D) Com a condição `aws:RequestedRegion` igual ao valor de `depto`

## 37 (marque 1)
Um job roda há três meses com uma política muito ampla. A segurança quer uma política de menor privilégio baseada no que ele realmente usou, com pouco trabalho manual. Qual recurso usar?
A) Simulador de políticas do IAM, testando cada ação de cada serviço AWS
B) Geração de políticas do IAM Access Analyzer, a partir do CloudTrail
C) AWS Config, com o histórico de configuração da role do job
D) Amazon GuardDuty, com as descobertas da role do job

## 38 (marque 1)
Uma tabela no Amazon Redshift atende gerentes de várias regiões. Cada gerente só pode ver as linhas da sua região, em qualquer ferramenta e sem mudar as consultas. Qual recurso usar no banco?
A) Políticas de row-level security anexadas à tabela para a role
B) Um filtro fixo por região em cada painel da ferramenta de BI
C) `GRANT SELECT` só em colunas que não identifiquem a região
D) Uma fila de WLM por região com um grupo de consultas próprio

## 39 (marque 1)
No Amazon Redshift, a role `rh_leitura` deve consultar a tabela `funcionarios`, mas não a coluna `salario`. A tentativa de ler a coluna deve falhar. Qual é a solução mais simples?
A) Criar uma política de mascaramento que mostre `salario` como nulo para a role
B) Conceder `SELECT` à role apenas na lista das colunas permitidas da tabela
C) Conceder `SELECT` na tabela e depois `REVOKE SELECT (salario)` da mesma role
D) Mover `salario` para uma chave de ordenação composta da mesma tabela

## 40 (marque 1)
Milhares de usuários do diretório corporativo, integrado ao AWS IAM Identity Center, precisam de acesso direto a prefixos diferentes do Amazon S3. As políticas do IAM já estão perto do limite de tamanho. Qual serviço ou recurso mapeia grupos do diretório a prefixos?
A) S3 Inventory, com um relatório por grupo do diretório
B) S3 Block Public Access, com exceções por prefixo do bucket
C) S3 Object Ownership, com ACLs por objeto para cada grupo do diretório
D) S3 Access Grants, com concessões por grupo do diretório e prefixo

## 41 (marque 1)
Uma tabela do Amazon DynamoDB guarda registros de vários lojistas, com `lojista_id` como partition key. Cada aplicação de lojista assume uma role com a tag `lojista_id`. Como garantir que ela só leia os itens do próprio lojista?
A) Condição `dynamodb:LeadingKeys` igual à tag do principal
B) Um índice secundário global por lojista com projeção reduzida
C) Condição `dynamodb:Attributes` com a lista de atributos permitidos
D) Um filtro `FilterExpression` obrigatório no código da aplicação

## 42 (marque 1)
Um engenheiro tem `CREATE_TABLE` em um banco no AWS Lake Formation, mas recebe erro ao criar uma tabela que aponta para um caminho registrado do Amazon S3. Qual permissão do Lake Formation está faltando?
A) Permissão de data location no caminho do Amazon S3
B) Papel de administrador do data lake na conta
C) `DESCRIBE` em todas as tabelas do banco de destino
D) `DROP` no banco em que a tabela será criada

## 43 (marque 1)
Líderes de dados precisam criar roles do IAM para seus jobs, mas a segurança teme que criem roles com mais poder do que eles mesmos têm. Qual controle permite a delegação com limite?
A) Um permissions boundary obrigatório em toda role que eles criarem
B) Um alerta do Amazon EventBridge a cada role criada na conta
C) Um grupo do IAM que reúna todas as roles criadas pelos líderes
D) Uma política que permita `iam:CreateRole` só em horário comercial

## 44 (marque 1)
Um domínio do Amazon OpenSearch Service guarda logs de várias equipes no mesmo índice. Cada equipe só pode ver os documentos com o seu valor no campo `time`. O que configurar?
A) Uma política de acesso do domínio com uma faixa de IPs por equipe
B) Um snapshot automático por equipe em buckets separados
C) Cifra em repouso com uma chave do AWS KMS para cada equipe
D) Fine-grained access control com segurança no nível de documento

## 45 (marque 1)
No atendimento, os agentes devem ver só os quatro últimos dígitos do cartão em uma tabela do Amazon Redshift, enquanto a equipe de fraude vê o número completo. Não pode haver cópia dos dados nem mudança nas consultas. O que usar?
A) Row-level security com uma política para cada role
B) Dynamic data masking com uma política para cada role
C) Cifra do cluster com uma chave do KMS por equipe
D) Uma visão materializada com os dígitos já ocultos

## 46 (marque 1)
Arquivos de parceiros chegam ao Amazon S3 com dados pessoais em campos de texto livre. O pipeline em AWS Glue deve detectar esses dados e trocá-los por um hash antes de gravar na camada curada. Qual opção exige menos código?
A) A transformação Detect PII, varrendo cada célula, com ação de hash
B) Um crawler do AWS Glue com classificador personalizado por campo
C) A transformação Detect PII, por amostra de linhas, com ação de hash
D) Uma UDF do Spark com expressões regulares para cada tipo de dado

## 47 (marque 2)
A conta B precisa ler objetos do Amazon S3 da conta A cifrados com SSE-KMS e uma chave gerenciada pelo cliente. A bucket policy já permite a leitura, mas há acesso negado no KMS. Quais ações resolvem? Escolha duas.
A) Na conta A, permitir `kms:Decrypt` à conta B na key policy da chave
B) Na conta B, permitir `kms:Decrypt` à role leitora no ARN da chave da conta A
C) Na conta B, criar um alias local com o mesmo nome da chave da conta A
D) Na conta A, trocar a cifra dos objetos para a chave `aws/s3`
E) Na conta A, dar `kms:CreateKey` à role leitora da conta B

## 48 (marque 1)
Um cluster Amazon Redshift cifrado com uma chave gerenciada pelo cliente deve copiar snapshots automaticamente para outra Região autorizada. Ao ativar a cópia, o que precisa existir para a cifra funcionar no destino?
A) Uma cópia da chave de origem, exportada e importada no destino
B) Um bucket do Amazon S3 no destino com SSE-KMS e replicação
C) Um cluster ativo no destino com a mesma quantidade de nós
D) Um snapshot copy grant associado a uma chave do KMS no destino

## 49 (marque 1)
Um data lake com bilhões de objetos usa SSE-KMS com chave gerenciada pelo cliente. As leituras do Amazon Athena geram custo alto de requisições ao AWS KMS. A cifra com essa chave deve continuar. Como reduzir o custo?
A) Criar uma réplica multirregional da mesma chave do KMS
B) Trocar a cifra do bucket para SSE-S3 em todos os objetos
C) Trocar a chave do cliente pela chave padrão `aws/s3`
D) Ativar S3 Bucket Keys e regravar os objetos existentes

## 50 (marque 1)
Uma norma exige que todo acesso a um bucket do Amazon S3 com dados clínicos use TLS, mesmo quando o cliente tem permissão no IAM. Como impor isso no próprio bucket?
A) Cifra padrão do bucket com SSE-KMS e chave do cliente
B) S3 Block Public Access ativado em todas as contas da empresa
C) Bucket policy com Deny quando `aws:SecureTransport` for falso
D) Bucket policy com Allow quando `aws:SecureTransport` for verdadeiro

## 51 (marque 1)
Clusters temporários do Amazon EMR no EC2 processam dados de saúde. A política exige cifrar o tráfego entre os nós e os discos locais em todo cluster novo, com uma definição reutilizável. O que usar?
A) Uma bootstrap action que instale certificados e cifre os volumes em cada nó
B) Uma security configuration do EMR com cifra em trânsito e em repouso
C) Um security group que aceite apenas a porta 443 entre os nós do cluster
D) A cifra padrão do bucket usado pelo EMRFS como origem e destino

## 52 (marque 1)
Um job do AWS Glue deve gravar com uma chave própria do AWS KMS os arquivos no Amazon S3, os logs no Amazon CloudWatch Logs e os job bookmarks. Qual é o caminho mais direto?
A) Chamar a API `Encrypt` do KMS para cada linha gravada
B) Associar ao job uma security configuration do Glue
C) Cifrar os metadados do AWS Glue Data Catalog
D) Passar o parâmetro de SSE-S3 nos argumentos do job

## 53 (marque 1)
Um hospital envia arquivos ao Amazon S3 e exige que o conteúdo já saia cifrado da aplicação, de modo que nem o serviço de armazenamento receba o texto claro. Qual método atende?
A) Cifra do lado do cliente com chaves do AWS KMS
B) DSSE-KMS, com duas camadas de cifra no servidor
C) SSE-KMS com uma chave gerenciada pelo cliente
D) TLS 1.3 em todas as conexões com o bucket

## 54 (marque 2)
Um stream do Amazon Kinesis Data Streams passou a usar cifra no servidor com uma chave do AWS KMS gerenciada pelo cliente. Em seguida, produtores e consumidores receberam acesso negado. Quais permissões faltam? Escolha duas.
A) `kinesis:MergeShards` para os consumidores
B) `kms:GenerateDataKey` na chave para os produtores
C) `kms:CreateAlias` na chave para os consumidores
D) `kms:Decrypt` na chave para os consumidores
E) `kms:ScheduleKeyDeletion` para os produtores

## 55 (marque 1)
Um banco quer usar números de conta fictícios nas análises, manter as junções entre tabelas e permitir que uma equipe autorizada recupere o número original quando houver investigação. Qual técnica atende?
A) Exclusão da coluna antes da carga na camada curada
B) Substituição de todos os números por um valor fixo
C) Tokenização determinística com um cofre protegido
D) Hash com sal aleatório diferente em cada linha

## 56 (marque 2)
Uma pesquisa vai publicar dados de pacientes. O nome foi trocado por um código, mas ficaram data de nascimento, CEP completo e sexo. O jurídico diz que ainda é possível identificar pessoas. Quais medidas reduzem esse risco? Escolha duas.
A) Generalizar os campos em faixa etária e região ampla
B) Trocar o código do paciente a cada nova publicação
C) Cifrar o arquivo com SSE-KMS antes de publicá-lo
D) Suprimir as combinações com pouquíssimas pessoas
E) Aplicar SHA-256 ao código que substituiu o nome

## 57 (marque 1)
A auditoria pergunta quem baixou certos arquivos de um bucket no Amazon S3 na semana passada. O AWS CloudTrail já grava uma trilha com a configuração padrão, mas não há registros de `GetObject`. O que fazer para os próximos períodos?
A) Ativar o S3 Inventory diário com relatório em Parquet
B) Ativar eventos de dados do S3 na trilha para o bucket
C) Ativar o CloudTrail Insights na trilha existente
D) Ampliar o histórico de eventos do console para um ano

## 58 (marque 2)
Um regulador exige provar que os arquivos do AWS CloudTrail não foram alterados e impedir que qualquer pessoa os apague por cinco anos, inclusive administradores. Quais medidas atendem? Escolha duas.
A) Ativar uma regra de ciclo de vida que mova os logs após cinco anos
B) Ativar a validação de integridade dos arquivos de log na trilha
C) Ativar a cifra dos logs com uma chave do AWS KMS da auditoria
D) Ativar o S3 Object Lock no modo compliance com retenção de cinco anos
E) Ativar o S3 Object Lock no modo governance com retenção de cinco anos

## 59 (marque 1)
Em 2026, uma empresa nova na AWS quer consultar com SQL, de forma centralizada, os eventos do AWS CloudTrail de todas as contas da organização. Um guia antigo indica criar um event data store no CloudTrail Lake. Qual alternativa é a adequada?
A) Criar o event data store no CloudTrail Lake em cada conta da organização
B) Enviar uma trilha da organização ao Amazon S3 e consultar no Athena
C) Baixar o histórico de eventos do console de cada conta todos os dias
D) Usar o Amazon S3 Select nos arquivos de log de cada conta

## 60 (marque 1)
A equipe ativou o audit logging de um cluster Amazon Redshift provisionado. Os logs de conexão e de usuário aparecem no Amazon CloudWatch, mas nenhum texto de consulta foi registrado. O que falta?
A) Trocar o destino dos logs do Amazon CloudWatch para o Amazon S3
B) Ativar no AWS CloudTrail os eventos de dados para o cluster
C) Definir `enable_user_activity_logging` como true no parameter group
D) Conceder a role `sys:monitor` ao usuário administrador do cluster

## 61 (marque 1)
Logs de vários jobs estão no Amazon CloudWatch Logs. Durante um incidente, o engenheiro precisa contar erros por job nas últimas três horas, uma única vez, sem mover dados nem criar infraestrutura. O que usar?
A) Um metric filter nos log groups com um alarme associado
B) Uma exportação ao Amazon S3 com uma tabela no Athena
C) Uma consulta no CloudWatch Logs Insights nos log groups
D) Um domínio do Amazon OpenSearch Service com assinatura

## 62 (marque 1)
Aplicações de oito contas gravam no Amazon CloudWatch Logs. A segurança já tem um domínio do Amazon OpenSearch Service em uma conta central e quer receber ali os eventos quase em tempo real, sem escrever código de coleta. Como entregar os logs?
A) Com tarefas de exportação diárias dos log groups para um bucket central do Amazon S3
B) Com filtros de assinatura que enviam os eventos a um Amazon Data Firehose central
C) Com uma trilha da organização no AWS CloudTrail apontada para o domínio central
D) Com metric filters em cada conta e um painel central entre contas do CloudWatch

## 63 (marque 1)
Uma auditoria exige correlacionar 400 TB de logs brutos no Amazon S3, em formatos variados, com lógica própria em Spark e bibliotecas internas. O trabalho roda uma vez por trimestre, e a equipe quer controlar as instâncias e usar Spot. O que usar?
A) CloudWatch Logs Insights sobre os arquivos do bucket
B) AWS Lambda acionada para cada arquivo existente no bucket
C) Um domínio do Amazon OpenSearch Service ligado o ano todo
D) Um cluster temporário do Amazon EMR lendo do Amazon S3

## 64 (marque 1)
Aplicações gravam, por engano, CPFs e e-mails em log groups do Amazon CloudWatch Logs. Enquanto o código não é corrigido, esses dados devem aparecer ocultos para quem consulta os logs. Qual recurso usar?
A) Uma política de proteção de dados nos log groups
B) Uma política de retenção de um dia nos log groups
C) Uma chave do AWS KMS associada aos log groups
D) Um metric filter que conte os eventos com CPF

## 65 (marque 2)
Uma empresa quer compartilhar tabelas do Amazon Redshift, ao vivo e só para leitura, com um cluster de outra conta AWS. O datashare já foi criado e tem os objetos. O que ainda é necessário? Escolha duas.
A) Garantir que os dois clusters estejam cifrados
B) Restaurar um snapshot do produtor na conta consumidora
C) Conectar as VPCs das duas contas com VPC peering
D) Exportar as tabelas com `UNLOAD` para um bucket das duas contas
E) Autorizar o datashare na conta produtora e associá-lo na consumidora

## 66 (marque 1)
Um data lake no Amazon S3 usa o AWS Lake Formation, mas ninguém sabe quais arquivos têm dados pessoais. A equipe quer descobrir isso de forma gerenciada e restringir as colunas encontradas. Qual combinação usar?
A) Amazon Inspector para achar os dados e security groups para restringir
B) Amazon Macie para achar os dados e LF-Tags para restringir as colunas
C) AWS Trusted Advisor para achar os dados e tags de custo para restringir
D) Amazon GuardDuty para achar os dados e ACLs do S3 para restringir

## 67 (marque 1)
Por lei, uma organização com 60 contas só pode criar recursos de dados em `sa-east-1`. O controle deve ser preventivo e valer até para administradores das contas-membro. O que aplicar?
A) Uma política do IAM igual anexada aos administradores de cada conta
B) Uma regra do AWS Config que aponte recursos fora da Região
C) Uma SCP que negue ações quando `aws:RequestedRegion` for outra Região
D) Um alarme do Amazon CloudWatch sobre custos nas outras Regiões

## 68 (marque 2)
Uma SCP já nega chamadas feitas a Regiões não permitidas. Mesmo assim, a segurança quer impedir que alguém, a partir da Região permitida, configure cópias dos dados para fora. Quais negações acrescentar? Escolha duas.
A) Negar `s3:PutBucketVersioning` em todos os buckets
B) Negar `redshift:EnableSnapshotCopy`, salvo a uma role central
C) Negar `s3:PutReplicationConfiguration`, salvo a uma role central
D) Negar `s3:PutLifecycleConfiguration` em todos os buckets
E) Negar `redshift:CreateClusterSnapshot` em todos os clusters

## 69 (marque 1)
A auditoria quer saber como estava a configuração de um bucket do data lake em 10 de março, o que mudou desde então e quais recursos estão relacionados. Qual serviço responde diretamente?
A) Amazon CloudWatch, pelas métricas de requisição do bucket
B) AWS CloudTrail, pelo histórico de eventos de gerenciamento
C) Amazon S3 Storage Lens, pelo painel de tendências do bucket
D) AWS Config, pela linha do tempo de configuração do recurso

## 70 (marque 1)
Uma regra de soberania exige que as chaves que cifram os dados na AWS fiquem em um HSM fora da AWS, sob controle da empresa, que deve poder cortar o acesso a qualquer momento. Qual opção do AWS KMS atende?
A) Um key store do AWS CloudHSM em um cluster da própria conta
B) Uma chave gerenciada pela AWS, com rotação anual
C) Um external key store ligado ao gerenciador de chaves da empresa
D) Uma chave do cliente com material importado para o KMS

## 71 (marque 1)
No catálogo do Amazon SageMaker, um projeto de marketing encontrou uma tabela do AWS Glue publicada pelo projeto de vendas e quer consultá-la. A governança exige aprovação do dono e concessão automática do acesso. Qual é o fluxo?
A) Vendas envia uma URL pré-assinada dos arquivos ao projeto de marketing
B) Vendas adiciona cada pessoa de marketing como membro do seu projeto
C) Marketing copia a tabela para o seu projeto e avisa vendas pelo catálogo
D) Marketing pede assinatura do ativo, e vendas aprova o pedido no catálogo

## 72 (marque 1)
O dono de uma tabela publicada no catálogo do Amazon SageMaker quer aprovar a assinatura de um projeto europeu, mas liberar só as linhas da Europa e esconder as colunas com dados pessoais. O que fazer?
A) Rejeitar a assinatura e publicar uma cópia reduzida da tabela
B) Aprovar a assinatura com filtros de linha e de coluna do ativo
C) Aprovar a assinatura e pedir que o projeto filtre suas consultas
D) Aprovar a assinatura e ocultar as colunas no glossário de negócio

## 73 (marque 2)
Uma empresa com muitos domínios de negócio sofre com um time central de dados que virou gargalo. Ela quer que cada domínio cuide dos próprios dados como produto, com regras comuns de segurança e descoberta. Quais práticas correspondem a esse modelo? Escolha duas.
A) Dar a cada domínio a posse e a qualidade dos seus produtos de dados
B) Concentrar as cargas de todos os domínios em um único time de engenharia
C) Manter catálogo e políticas de governança comuns a todos os domínios
D) Copiar todos os dados da empresa para o ambiente de cada domínio
E) Deixar cada domínio com catálogo e regras de acesso próprios e isolados

## 74 (marque 1)
Um varejista e um anunciante querem medir quantos clientes têm em comum. Nenhum pode ver os registros do outro, e os resultados devem ser apenas agregados. Qual serviço atende?
A) Amazon Redshift data sharing, com um datashare por empresa
B) AWS Clean Rooms, com regras de análise de agregação
C) AWS Data Exchange, com um produto de dados por empresa
D) AWS Resource Access Manager, com as tabelas compartilhadas

## 75 (marque 1)
Um cliente exerceu o direito de exclusão. O engenheiro rodou `DELETE` em uma tabela Apache Iceberg no Amazon S3 pelo Amazon Athena, mas os dados ainda aparecem em consultas a versões anteriores. O que falta para removê-los de fato?
A) Rodar `MSCK REPAIR TABLE` para atualizar as partições da tabela
B) Rodar `DROP TABLE` e recriar a tabela a partir do último snapshot
C) Trocar a chave do AWS KMS usada na cifra padrão do bucket da tabela
D) Expirar os snapshots antigos e remover os arquivos que ficaram sem uso