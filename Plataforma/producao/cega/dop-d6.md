## 1 (marque 1)
Uma SCP na raiz da organização nega `cloudtrail:StopLogging`. Em um teste, a ação foi bloqueada em todas as contas, exceto na conta de gerenciamento, onde ainda rodam duas aplicações antigas. A empresa quer que o bloqueio valha também para elas. O que fazer?
A) Anexar a mesma SCP diretamente à conta de gerenciamento
B) Migrar as aplicações para uma conta-membro da organização
C) Substituir a SCP por uma RCP equivalente anexada à raiz
D) Registrar a conta de gerenciamento como administradora delegada do CloudTrail

## 2 (marque 1)
Equipes de 200 contas-membro escrevem as próprias políticas de bucket e de fila SQS. A segurança precisa garantir que nenhuma identidade de fora da organização acesse esses recursos, mesmo que uma equipe escreva uma política permissiva demais. Qual controle preventivo exige menos esforço?
A) Uma SCP na raiz que negue `s3:*` e `sqs:*` quando `aws:PrincipalOrgID` for diferente do ID da organização
B) Uma permissions boundary obrigatória nos papéis das equipes que limite as ações de S3 e SQS à organização
C) Uma RCP na raiz que negue o acesso a identidades cujo `aws:PrincipalOrgID` seja externo, com exceção para serviços da AWS
D) Uma regra do AWS Config em todas as contas que marque como não conformes as políticas com principais externos

## 3 (marque 1)
Um serviço de upload assume o papel `UploadRole`, com acesso ao bucket inteiro, e entrega credenciais temporárias ao navegador de cada cliente. Cada cliente só pode gravar no próprio prefixo. São milhares de clientes, e não se quer criar um papel para cada um. O que fazer?
A) Informar um `ExternalId` por cliente e exigir esse valor na confiança do papel
B) Reduzir `DurationSeconds` para 15 minutos em cada chamada de `AssumeRole`
C) Passar uma política de sessão restrita ao prefixo do cliente em `AssumeRole`
D) Anexar uma permissions boundary diferente ao `UploadRole` antes de cada chamada

## 4 (marque 1)
Um fornecedor de monitoramento atende centenas de empresas com a própria conta AWS e pede um papel de leitura na sua. A segurança teme que outro cliente do fornecedor informe o ARN do seu papel e leia seus dados por meio dele. Como evitar isso?
A) Exigir na política de confiança a condição `sts:ExternalId` com o valor exclusivo gerado pelo fornecedor
B) Dar ao fornecedor um usuário IAM com chave de acesso e política restrita aos IPs dele
C) Exigir na política de confiança que o ARN do principal seja o papel exato usado pelo fornecedor
D) Exigir na política de confiança a condição `aws:PrincipalOrgID` com o ID da sua organização

## 5 (marque 1)
Servidores em um data center próprio enviam relatórios ao S3 com chaves de acesso de usuários IAM. A empresa já tem uma autoridade certificadora interna que emite certificados X.509 para cada servidor. Como eliminar as chaves de longa duração reaproveitando essa estrutura?
A) Registrar os servidores no AWS IoT Core e usar as políticas de IoT para gravar no S3
B) Criar um provedor SAML no IAM e enviar os certificados em `AssumeRoleWithSAML`
C) Usar o IAM Roles Anywhere com a autoridade interna como âncora de confiança
D) Importar os certificados no ACM e associá-los aos usuários IAM existentes

## 6 (marque 1)
Uma empresa tem 30 clusters EKS com nós EC2. Cada aplicação usa IRSA, e a política de confiança dos papéis precisa ser editada sempre que um cluster novo é criado, até atingir o limite de tamanho. Como dar permissões por pod sem mexer na confiança a cada cluster?
A) Mover as permissões para o papel de instância dos nós de cada cluster
B) Compartilhar um único provedor OIDC do IAM entre todos os clusters da empresa
C) Usar EKS Pod Identity, com papéis que confiam em `pods.eks.amazonaws.com`
D) Guardar chaves de um usuário IAM em um Secret do Kubernetes por aplicação

## 7 (marque 1)
Uma empresa usa o IAM Identity Center com um provedor externo que já conhece o centro de custo de cada pessoa. Hoje existem 45 conjuntos de permissões quase iguais, um por centro de custo. Como reduzir a um só, mantendo cada pessoa restrita aos recursos do próprio centro?
A) Definir a duração da sessão por grupo e aplicar políticas de tag na organização inteira
B) Usar uma variável com o nome do grupo na política do conjunto de permissões, como `${aws:GroupName}`
C) Ativar atributos para controle de acesso e comparar `aws:PrincipalTag` com a tag do recurso na política
D) Criar uma SCP por centro de custo e deixar um conjunto de permissões de administrador para todos

## 8 (marque 1)
Uma função Lambda roda há três meses com `AdministratorAccess`, e ninguém sabe quais ações ela usa. Há uma trilha do CloudTrail ativa na conta. Qual é a forma mais rápida de chegar a uma política de menor privilégio baseada no uso real?
A) Gerar uma política com o IAM Access Analyzer a partir dos eventos do CloudTrail
B) Remover a política e adicionar ações conforme aparecerem erros de acesso negado
C) Executar a validação de políticas do Access Analyzer sobre `AdministratorAccess`
D) Usar o simulador de políticas do IAM para listar as ações que a função executou

## 9 (marque 1)
Uma auditoria pede, para todas as contas da organização, uma lista sempre atualizada de papéis sem uso, chaves de acesso ociosas e permissões concedidas e nunca exercidas nos últimos 90 dias. Qual solução exige menos desenvolvimento?
A) Um analisador de acesso não utilizado do IAM Access Analyzer no nível da organização
B) Um analisador de acesso externo do IAM Access Analyzer com a organização como zona
C) Um relatório de credenciais do IAM exportado de cada conta por uma função Lambda diária
D) Um pacote de conformidade do AWS Config com regras sobre políticas amplas do IAM

## 10 (marque 1)
Um pipeline implanta modelos do CloudFormation que contêm políticas do IAM. A segurança quer que a etapa falhe automaticamente se a nova versão de uma política conceder qualquer acesso que a versão de referência não concedia. O que incluir no pipeline?
A) Uma etapa com `cfn-lint` configurado para tratar todos os avisos como erros
B) Uma chamada a `CheckNoNewAccess` do Access Analyzer com a política de referência
C) Uma etapa que crie um change set e falhe se houver mudança em recursos do IAM
D) Uma chamada a `ValidatePolicy` do Access Analyzer para cada política do modelo

## 11 (marque 1)
Desenvolvedores criam funções Lambda e podem escolher o papel de execução. Um deles escolheu um papel de administrador e, pela função, obteve acesso que não tinha. Como impedir essa escalada sem tirar deles a criação de funções?
A) Negar `sts:AssumeRole` aos desenvolvedores para todos os papéis da conta
B) Remover o Lambda da política de confiança de todos os papéis que não sejam de administrador
C) Exigir MFA dos desenvolvedores na ação `lambda:CreateFunction`
D) Limitar `iam:PassRole` aos ARNs dos papéis aprovados, com `iam:PassedToService` do Lambda

## 12 (marque 1)
Um bucket central de artefatos deve ser lido por qualquer papel autorizado das 120 contas da organização. Contas novas surgem toda semana e devem funcionar sem edição da política do bucket. O que colocar nessa política?
A) `Allow` com a lista de contas em `Principal`, atualizada por uma função agendada
B) `Allow` com principal `*` e condição de `aws:PrincipalOrgID` com o ID da organização
C) `Allow` com principal `*` e condição de `aws:SourceIp` com as faixas das VPCs
D) `Allow` com principal `*` e condição de `aws:SourceAccount` com o ID da conta central

## 13 (marque 1)
Operadores entram com usuários IAM e assumem o papel `BreakGlass` em emergências. A política interna exige que a autenticação multifator tenha ocorrido há no máximo 15 minutos ao assumir o papel. Onde e como impor isso?
A) Na confiança do papel, com condição numérica em `aws:MultiFactorAuthAge` de até 900 segundos
B) Na política de senhas da conta, com expiração curta e troca obrigatória para os operadores
C) Na confiança do papel, com condição booleana em `aws:MultiFactorAuthPresent` igual a verdadeiro
D) No próprio papel, com duração máxima de sessão reduzida ao menor valor que o console aceita

## 14 (marque 1)
Uma organização tem 300 contas-membro, cada uma com senha e MFA de usuário raiz guardados em cofre físico. A segurança quer eliminar essas credenciais, mas às vezes precisa remover uma política de bucket que bloqueou todo mundo. O que adotar?
A) O gerenciamento centralizado de acesso raiz do IAM, com ações privilegiadas por `AssumeRoot`
B) Uma SCP que negue todas as ações do usuário raiz e a troca trimestral das senhas
C) Um e-mail de raiz compartilhado pela segurança e a recuperação de senha quando necessário
D) Um conjunto de permissões de administrador do Identity Center atribuído a todas as contas

## 15 (marque 2)
Um segredo do Secrets Manager na conta A usa a chave padrão `aws/secretsmanager`. Um papel da conta B, que já tem `secretsmanager:GetSecretValue` e `kms:Decrypt` na política de identidade, recebe acesso negado. Quais ações na conta A resolvem? Escolha duas.
A) Replicar o segredo para outra Região e apontar o papel da conta B para a réplica
B) Editar a política da chave `aws/secretsmanager` para incluir o papel da conta B
C) Recriptografar o segredo com uma chave gerenciada pelo cliente cuja política autorize a conta B
D) Ativar a rotação automática para que a conta B receba a próxima versão do segredo
E) Anexar ao segredo uma política de recurso que permita a leitura pelo papel da conta B

## 16 (marque 1)
Uma aplicação ativa em duas Regiões lê a mesma chave de API do Secrets Manager. Ela deve continuar lendo o segredo se a Região principal ficar indisponível, e a troca mensal do valor deve chegar às duas Regiões. Qual opção exige menos operação?
A) Replicar o segredo para a segunda Região e manter a rotação só no primário
B) Manter um segredo e acessar o endpoint da Região principal a partir das duas
C) Copiar o valor a cada hora com uma função acionada pelo EventBridge Scheduler
D) Criar dois segredos independentes, cada um com a própria rotação mensal

## 17 (marque 1)
Uma SCP deve impedir o uso de Regiões fora de `sa-east-1` e `us-east-1`. O primeiro rascunho nega todas as ações quando `aws:RequestedRegion` não está na lista. No teste, tarefas de alguns serviços globais com endpoint em outra Região falharam. Qual ajuste mantém a restrição?
A) Manter a negação e usar `NotAction` para excluir dela os serviços globais necessários
B) Trocar a negação por um `Allow` das duas Regiões e manter a `FullAWSAccess` ao lado
C) Acrescentar à lista de Regiões permitidas todas as que hospedam endpoints globais
D) Aplicar a SCP apenas ao usuário raiz de cada conta com uma condição de principal

## 18 (marque 1)
Uma SCP deve impedir que administradores das contas-membro alterem recursos do GuardDuty e do Config. A automação central, que usa o papel `SecAutomation` presente em todas as contas, precisa continuar alterando esses recursos. Como escrever a política?
A) `Deny` das ações e uma segunda SCP com `Allow` das mesmas ações para `SecAutomation`
B) `Deny` das ações, com `ArnNotLike` em `aws:PrincipalArn` para o papel `SecAutomation`
C) `Deny` das ações com o elemento `Principal` listando todos os administradores locais
D) `Deny` das ações nas contas e uma permissions boundary com `Allow` em `SecAutomation`

## 19 (marque 1)
Um job de CI assume o papel `Hub` e, com essas credenciais, assume o papel `Deploy` em outra conta pedindo sessão de 4 horas. A chamada falha, embora `Deploy` tenha duração máxima de 12 horas. Qual é a causa?
A) O papel `Hub` também precisa ter a duração máxima ajustada para 12 horas
B) A conta de destino precisa de uma SCP que permita sessões acima de uma hora
C) A opção de 12 horas só vale para papéis assumidos com autenticação multifator
D) O encadeamento de papéis limita a sessão resultante a uma hora

## 20 (marque 1)
Credenciais temporárias do papel de uma instância EC2 vazaram e ainda valem por algumas horas. O papel é usado por outras 50 instâncias que não podem parar. Qual ação corta o uso das credenciais vazadas com o menor impacto?
A) Reduzir a duração máxima de sessão do papel para uma hora e aguardar a expiração
B) Excluir o papel do IAM e criar outro com o mesmo nome e as mesmas políticas
C) Desativar as chaves de acesso do papel na página de credenciais de segurança do IAM
D) Revogar as sessões ativas do papel, o que nega credenciais emitidas antes do horário atual

## 21 (marque 2)
Uma empresa com 2.000 pessoas cria usuários manualmente no IAM Identity Center. Quem se desliga perde a conta no Microsoft Entra ID, mas às vezes mantém o acesso à AWS por dias. Quais ações corrigem isso com menos operação? Escolha duas.
A) Ativar o provisionamento automático de usuários e grupos por SCIM
B) Configurar o Entra ID como origem de identidade externa por SAML 2.0
C) Reduzir para uma hora a duração da sessão de todos os conjuntos de permissões
D) Agendar uma função que compare a lista do RH com os usuários do Identity Center
E) Criar um provedor SAML do IAM em cada conta e desativar o Identity Center

## 22 (marque 1)
Uma empresa quer impedir o compartilhamento público de snapshots do EBS em todas as contas, atuais e futuras. A configuração deve continuar valendo mesmo se a AWS lançar novas APIs, e os usuários bloqueados devem ver uma mensagem com o link do procedimento interno. O que usar?
A) Uma pilha do StackSets que ative o bloqueio de acesso público em cada conta
B) Uma política declarativa do EC2 na raiz com o bloqueio de snapshots públicos
C) Uma regra do AWS Config para toda a organização com remediação automática
D) Uma SCP na raiz que negue `ec2:ModifySnapshotAttribute` para todos os papéis

## 23 (marque 1)
Uma organização usa o AWS Control Tower, e as equipes provisionam tudo com o CloudFormation. A segurança quer que um modelo com recurso fora do padrão seja recusado antes de o recurso existir. Que tipo de controle ativar na UO?
A) Controles detectivos, que avaliam os recursos por meio de regras do AWS Config
B) Controles obrigatórios, que verificam os modelos no registro inicial de cada conta
C) Controles preventivos, que avaliam o conteúdo dos modelos por meio de SCPs
D) Controles proativos, que avaliam os recursos por meio de hooks do CloudFormation

## 24 (marque 1)
O Security Hub CSPM está ativo em 150 contas e 4 Regiões. Cada equipe liga e desliga controles por conta própria, e o resultado diverge. A segurança quer definir padrões e controles por UO a partir de um só lugar, valendo também para contas novas. O que usar?
A) Um StackSet com `AWS::SecurityHub::Standard` implantado em cada Região
B) Uma função Lambda que reaplique a lista de controles em cada conta à noite
C) Políticas declarativas do Security Hub CSPM no Organizations, anexadas às UOs
D) A agregação entre Regiões, com a Região de origem definida na conta delegada

## 25 (marque 2)
Um site usa o CloudFront com origem em um ALB em `sa-east-1`. O domínio está no Route 53. A equipe precisa de um certificado público do ACM no CloudFront que nunca exija renovação manual. Quais ações atendem? Escolha duas.
A) Solicitar o certificado na Região `us-east-1`
B) Usar validação por DNS e manter o registro CNAME na zona
C) Importar no ACM um certificado emitido por outra autoridade
D) Usar validação por e-mail com o endereço do administrador
E) Solicitar o certificado na Região `sa-east-1`, a mesma do ALB

## 26 (marque 1)
Uma empresa importa no ACM certificados comprados de uma autoridade externa. No mês passado, um deles venceu sem aviso e derrubou um portal. Como receber alertas a partir de 30 dias antes do vencimento de qualquer certificado importado, com pouca manutenção?
A) Ativar os logs de acesso do ALB e procurar falhas de negociação TLS com o Athena
B) Criar uma regra do WAF que bloqueie conexões feitas com certificado prestes a vencer
C) Ativar a renovação gerenciada do ACM nos certificados importados
D) Criar no EventBridge uma regra para eventos de expiração próxima do ACM, com destino SNS

## 27 (marque 1)
Uma API atrás de um Application Load Balancer só deve aceitar conexões de parceiros que apresentem certificado de cliente emitido pela autoridade privada da empresa. A aplicação não pode ser alterada para validar certificados. O que configurar?
A) Um ouvinte HTTPS com mTLS no modo de repasse e uma regra que exija o cabeçalho do certificado
B) Um ouvinte HTTPS com mTLS no modo de verificação e um trust store com a CA privada
C) Um ouvinte HTTPS com o certificado da autoridade privada instalado como certificado do servidor
D) Uma regra do AWS WAF que compare o emissor do certificado de cliente com uma lista permitida

## 28 (marque 1)
Uma norma exige trocar a cada 180 dias o material das chaves KMS que protegem buckets S3 e volumes EBS. As chaves são simétricas, gerenciadas pelo cliente e com material gerado pelo KMS. Aplicações e ARNs não podem mudar. Qual é a solução mais simples?
A) Criar chaves novas a cada 180 dias e apontar os aliases para elas com uma função Lambda
B) Ativar a rotação automática das chaves com período de rotação de 180 dias
C) Trocar para a chave gerenciada pela AWS de cada serviço, que já tem rotação automática
D) Ativar a rotação automática padrão e recriptografar os objetos a cada 180 dias

## 29 (marque 1)
Um banco precisa que as chaves usadas na criptografia de objetos do S3 e de volumes do EBS sejam geradas e usadas em HSMs de locatário único controlados por ele. A integração nativa desses serviços com o KMS deve ser mantida. O que usar?
A) Chaves multirregionais do KMS com política que negue acesso à própria AWS
B) Um cluster do CloudHSM com criptografia feita pela aplicação antes do envio
C) Chaves do KMS com material importado de um HSM próprio da empresa
D) Um repositório de chaves personalizado do KMS apoiado em um cluster do CloudHSM

## 30 (marque 2)
A conta A compartilha com a conta B uma AMI cujos snapshots usam uma chave KMS gerenciada pelo cliente. Na conta B, um grupo do Auto Scaling com o papel vinculado padrão encerra as instâncias logo após iniciá-las, por erro de chave. Quais ações resolvem? Escolha duas.
A) Criar, a partir da conta B, uma concessão da chave para o papel vinculado do Auto Scaling
B) Permitir, na política da chave, que a conta B use a chave e crie concessões
C) Ativar a rotação automática da chave para que a conta B receba uma cópia
D) Tornar a AMI pública durante a implantação e voltar a privada em seguida
E) Editar a política do papel vinculado do Auto Scaling para incluir `kms:Decrypt`

## 31 (marque 1)
Uma aplicação criptografa campos no cliente com o KMS antes de gravar em uma tabela global do DynamoDB. Na segunda Região, a leitura deve funcionar mesmo com a primeira fora do ar, sem recriptografar os itens. Como configurar as chaves?
A) Usar uma chave de Região única e chamar o endpoint do KMS da primeira Região
B) Usar uma chave por Região com o mesmo alias e a mesma política de chave nas duas
C) Usar uma chave multirregional, com a primária em uma Região e uma réplica na outra
D) Usar a chave gerenciada pela AWS do DynamoDB, que é replicada junto com a tabela

## 32 (marque 1)
Um bucket que recebe milhões de objetos pequenos usa SSE-KMS com chave gerenciada pelo cliente. A conta do KMS disparou, e há erros de limite de requisições. A chave própria e sua auditoria devem ser mantidas. Qual mudança reduz as chamadas ao KMS?
A) Aplicar criptografia em duas camadas com DSSE-KMS no bucket
B) Trocar a criptografia padrão do bucket para SSE-S3
C) Dividir os objetos entre dez buckets que usem a mesma chave
D) Ativar a chave de bucket do S3 na criptografia padrão do bucket

## 33 (marque 1)
Instâncias em sub-redes privadas de 20 VPCs saem para a internet por uma VPC central ligada a um Transit Gateway. A saída HTTPS deve ser permitida só para uma lista de domínios, sem instalar agentes nem configurar proxy nas instâncias. O que usar?
A) AWS WAF associado ao gateway NAT com regra de correspondência de domínio
B) Grupos de segurança com regras de saída que citem os domínios permitidos
C) AWS Network Firewall na VPC central com regra de lista de domínios permitidos
D) ACLs de rede nas sub-redes do gateway NAT com os endereços resolvidos dos domínios

## 34 (marque 1)
Um teste de intrusão mostrou que uma instância sem acesso à internet conseguiu vazar dados codificando-os em consultas DNS feitas ao resolvedor da VPC. Como bloquear esse canal em todas as VPCs da organização?
A) Remover a rota padrão das sub-redes e negar a porta 53 de saída nos grupos de segurança
B) Usar o Route 53 Resolver DNS Firewall, com as regras distribuídas pelo Firewall Manager
C) Usar o AWS Shield Advanced, com proteção para as zonas hospedadas privadas da empresa
D) Ativar os logs de consulta do resolvedor em todas as VPCs e revisá-los toda semana

## 35 (marque 2)
Uma sub-rede pública hospeda servidores web acessados por clientes na porta 443. Após uma nova ACL de rede, o acesso parou. Ela permite a entrada na 443 e a saída na 443, e os grupos de segurança não mudaram. Também é preciso barrar uma faixa de IPs maliciosos. Quais ajustes fazer? Escolha duas.
A) Criar na ACL uma regra de negação da faixa com número menor que o da permissão
B) Criar no grupo de segurança uma regra de negação para a faixa maliciosa
C) Criar na ACL a negação da faixa com número maior que o da permissão da 443
D) Permitir na ACL a saída TCP para as portas 1024-65535
E) Permitir no grupo de segurança a saída para as portas efêmeras dos clientes

## 36 (marque 1)
Uma API pública atrás de um ALB sofre abuso: um mesmo valor do cabeçalho `x-api-key` é usado a partir de milhares de IPs, cada um com poucas requisições. É preciso limitar o volume por chave, sem mudar a aplicação. O que configurar no AWS WAF?
A) O grupo de regras gerenciado de reputação de IP da Amazon
B) Uma regra baseada em taxa com o cabeçalho como chave de agregação
C) Uma regra baseada em taxa que agregue pelo IP de origem
D) Uma regra de correspondência geográfica para os países sem clientes

## 37 (marque 1)
Grupos de segurança com SSH aberto para `0.0.0.0/0` aparecem com frequência em 90 contas. A segurança quer detectar e corrigir isso de forma central, inclusive em contas e recursos novos, sem escrever código. Qual solução usar?
A) Uma política de grupos de segurança não utilizados do Firewall Manager, com remediação
B) Uma política de auditoria de conteúdo de grupos de segurança do Firewall Manager, com remediação
C) Uma verificação do Trusted Advisor para portas irrestritas, com relatório semanal por e-mail
D) Uma SCP que negue `ec2:AuthorizeSecurityGroupIngress` em todas as contas-membro

## 38 (marque 1)
Parceiros enviam arquivos a um bucket S3, e uma aplicação os processa em seguida. Nenhum arquivo pode ser lido pela aplicação antes de passar por verificação de malware. A equipe não quer manter servidores de antivírus. O que implementar?
A) S3 Object Lock com retenção de uma hora para dar tempo à verificação manual
B) GuardDuty Malware Protection for S3 com marcação e política que exija a tag de objeto limpo
C) Amazon Macie com um job de descoberta contínuo e alertas no EventBridge
D) Amazon Inspector com varredura de S3 e bloqueio de objetos com achado crítico

## 39 (marque 1)
Instâncias em sub-redes privadas acessam o S3 por um endpoint de gateway. A segurança teme que um processo comprometido copie dados para um bucket de uma conta externa usando credenciais dessa outra conta. Onde aplicar o controle?
A) No grupo de segurança das instâncias, liberando só a lista de prefixos do S3
B) Na política do papel das instâncias, permitindo só os buckets da empresa
C) Na política do endpoint, exigindo `aws:ResourceOrgID` igual ao ID da organização
D) Em uma SCP na raiz que negue `s3:PutObject` em buckets fora da organização

## 40 (marque 1)
Uma empresa quer aplicar, em todas as contas da organização, um mesmo conjunto de 25 regras do AWS Config com as respectivas ações de remediação, tratado como uma unidade só e que contas-membro não possam alterar. O que usar?
A) Um documento do Systems Manager State Manager associado a todas as instâncias
B) Um pacote de conformidade da organização, implantado pelo administrador delegado
C) Um conjunto de permissões do Identity Center que crie as regras no primeiro acesso
D) Um agregador do AWS Config na conta de segurança, com autorização da organização

## 41 (marque 1)
A equipe quer ser avisada quando o volume de chamadas de escrita à API, como `RunInstances` ou `DeleteSnapshot`, fugir do padrão normal da conta, sem definir limites manuais por API. Já existe uma trilha de eventos de gerenciamento. O que ativar?
A) Filtros de métrica no CloudWatch Logs com um alarme estático por API
B) Eventos de Insights de taxa de chamadas de API na trilha existente
C) Eventos de dados na trilha existente, com seletores para EC2 e EBS
D) Validação de integridade dos arquivos de log, com alerta por SNS

## 42 (marque 1)
Um auditor precisa saber quem apagou objetos no prefixo `contratos/` de um bucket com bilhões de leituras por mês. A trilha atual só tem eventos de gerenciamento. Como registrar isso com o menor custo?
A) Ativar o versionamento do bucket e comparar os marcadores de exclusão todo mês
B) Usar seletores avançados de eventos de dados para `DeleteObject` no prefixo desejado
C) Ativar eventos de dados do S3 para todos os buckets e filtrar depois com o Athena
D) Ativar um segundo registro de eventos de gerenciamento só de escrita na mesma conta

## 43 (marque 2)
Desenvolvedores consultam logs de aplicações no CloudWatch Logs, e números de cartão aparecem em texto claro. Os dados devem ser ocultados em todos os grupos de logs, atuais e futuros, mas a equipe antifraude precisa ver o valor original. Quais ações atendem? Escolha duas.
A) Criar um filtro de assinatura que apague os eventos com cartão por meio do Lambda
B) Conceder a permissão `logs:Unmask` apenas ao papel da equipe antifraude
C) Criar uma política de proteção de dados no nível da conta com o identificador de cartão
D) Criptografar os grupos de logs com uma chave KMS que só a equipe antifraude possa usar
E) Ativar o Amazon Macie nos grupos de logs com um identificador de dados gerenciado

## 44 (marque 1)
A trilha da organização entrega eventos a um grupo do CloudWatch Logs na conta de segurança. A equipe quer um alerta em poucos minutos sempre que o usuário raiz de qualquer conta fizer uma ação. Qual solução reaproveita essa estrutura?
A) Um relatório de credenciais do IAM gerado de hora em hora em cada conta
B) Uma regra do AWS Config que verifique se o usuário raiz de cada conta tem MFA
C) Uma consulta agendada do Athena sobre o bucket da trilha, uma vez por dia
D) Um filtro de métrica para `userIdentity.type` igual a `Root`, com alarme e SNS

## 45 (marque 1)
Contêineres no ECS com Fargate podem estar executando mineradores de criptomoeda baixados em tempo de execução. A equipe quer detectar processos e conexões suspeitos dentro das tarefas, sem alterar as imagens. O que ativar?
A) O Container Insights do CloudWatch com um alarme para uso elevado de CPU
B) A varredura aprimorada do ECR com o Amazon Inspector em todas as imagens
C) O GuardDuty Runtime Monitoring com gerenciamento automático do agente no Fargate
D) Os VPC Flow Logs das sub-redes com uma consulta diária no Athena

## 46 (marque 1)
O GuardDuty apontou comportamento anômalo de um papel do IAM. Os analistas precisam entender, em um grafo visual e sem escrever consultas, que IPs, recursos e outros achados se relacionam com o papel nas últimas semanas. Qual serviço atende melhor?
A) Amazon Athena, com tabelas sobre os arquivos do CloudTrail e dos VPC Flow Logs no S3
B) Amazon Inspector, com a pontuação de risco dos recursos usados pelo papel
C) AWS Security Hub CSPM, com insights personalizados agrupados pelo papel do IAM
D) Amazon Detective, que correlaciona CloudTrail, VPC Flow Logs e achados do GuardDuty

## 47 (marque 1)
Uma empresa quer reunir logs de segurança da AWS e de um firewall de terceiros em um formato único, armazenados na própria conta dela, para que duas ferramentas de análise diferentes os consultem. Contas novas devem entrar automaticamente. O que usar?
A) Amazon GuardDuty com lista de ameaças própria e exportação de achados ao S3
B) Amazon Security Lake com a origem personalizada e dois assinantes
C) AWS Security Hub CSPM com integração do firewall e agregação entre Regiões
D) Amazon CloudWatch Logs com assinaturas entre contas para uma conta central

## 48 (marque 1)
O Amazon Inspector está ativo, mas 40 instâncias Linux com volumes EBS aparecem sem cobertura porque não podem ter o SSM Agent por contrato com o fornecedor. Como obter a varredura de vulnerabilidades de pacotes nelas?
A) Ativar os VPC Flow Logs das sub-redes dessas instâncias como fonte do Inspector
B) Agendar uma linha de base do Patch Manager para gerar o inventário de pacotes
C) Criar endpoints de VPC do Systems Manager nas sub-redes dessas instâncias
D) Mudar o modo de varredura do EC2 para híbrido nas configurações do Inspector

## 49 (marque 1)
Imagens com vulnerabilidades críticas são achadas pelo Inspector só depois de publicadas no ECR, quando outras equipes já as baixaram. A equipe quer reprovar o build no Jenkins antes de enviar a imagem ao registro. O que fazer?
A) Usar a integração de CI/CD do Inspector para varrer a imagem durante o build
B) Configurar tags imutáveis no repositório do ECR usado pelo pipeline
C) Trocar a varredura contínua do ECR pela varredura somente no envio
D) Criar uma regra no EventBridge que apague a imagem quando surgir um achado

## 50 (marque 1)
Alguém ativou manualmente uma propriedade opcional em um recurso criado pelo CloudFormation. A detecção de desvio da pilha retorna `IN_SYNC`, embora o tipo de recurso seja compatível. A propriedade não aparece no modelo. Como passar a detectar essa mudança?
A) Declarar a propriedade no modelo, mesmo que com o valor padrão
B) Ativar a proteção contra encerramento e repetir a detecção de desvio
C) Aplicar uma política de pilha que negue atualizações nesse recurso
D) Executar a detecção no recurso, em vez de executá-la na pilha

## 51 (marque 1)
O Security Hub CSPM funciona em cinco Regiões, e os analistas trocam de Região várias vezes ao dia para ver achados e mudar seus status. Eles querem uma visão única em que a mudança de status também valha na Região original, sem custo extra do serviço. O que fazer?
A) Exportar os achados de cada Região ao S3 e montar um painel no Amazon Quick Sight
B) Definir uma Região de origem e vincular as demais pela agregação entre Regiões
C) Desativar o serviço em quatro Regiões e manter os padrões ativos em apenas uma
D) Convidar as contas de cada Região como membros de uma conta administradora única

## 52 (marque 1)
Uma chave de acesso de um usuário IAM foi publicada por engano em um repositório público do GitHub. A equipe quer que, em casos futuros, a chave seja desativada automaticamente assim que a AWS detectar a exposição. Qual gatilho usar?
A) O evento de credenciais expostas do AWS Health no EventBridge, com destino Lambda
B) Um job do Amazon Macie que verifique repositórios públicos em busca de chaves
C) Uma regra do IAM Access Analyzer para acesso externo, com aviso ao EventBridge
D) A regra do AWS Config para rotação de chaves de acesso, com ação de remediação

## 53 (marque 2)
O GuardDuty gerou o achado `UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS` para uma instância EC2 com uma aplicação web vulnerável a SSRF. Quais ações contêm o incidente e dificultam a repetição do mesmo ataque? Escolha duas.
A) Trocar o par de chaves SSH configurado na instância
B) Revogar as sessões do papel da instância emitidas até agora
C) Exigir IMDSv2 na instância e nos modelos de execução
D) Criar uma regra de supressão no GuardDuty para o achado
E) Ativar a proteção contra término na instância afetada

## 54 (marque 1)
Arquivos do CloudTrail em um bucket central devem ser mantidos por 7 anos. A norma exige que ninguém, nem o usuário raiz da conta, possa apagá-los ou encurtar a retenção antes do prazo. Qual configuração atende?
A) Object Lock no modo de conformidade com retenção padrão de 7 anos
B) Política de bucket que negue `s3:DeleteObject` a todos os principais
C) Versionamento com MFA Delete e regra de ciclo de vida de 7 anos
D) Object Lock no modo de governança com retenção padrão de 7 anos

## 55 (marque 1)
Toda noite, uma instância com a tag `Funcao=scanner` varre portas da rede interna por ordem da segurança, e o GuardDuty gera o achado `Recon:EC2/Portscan`. Os analistas querem deixar de recebê-lo nesse caso, mas continuar alertados sobre varreduras de outras instâncias. O que fazer?
A) Arquivar os achados da instância pela manhã, depois de conferir cada um deles
B) Desativar o GuardDuty na conta durante a janela em que a varredura ocorre
C) Criar uma regra de supressão que use somente o tipo de achado como critério
D) Criar uma regra de supressão para esse tipo de achado e a tag da instância