## 1 (marque 1)
Uma seguradora com 40 contas no AWS Organizations só pode criar recursos na região de São Paulo. Os administradores de cada conta têm `AdministratorAccess`, e a regra precisa valer inclusive para eles. Serviços globais, como o IAM, devem continuar funcionando. Qual é a solução com menor esforço operacional?
A) Anexar à OU uma SCP que negue ações quando `aws:RequestedRegion` for diferente de `sa-east-1`, com exceção dos serviços globais
B) Desativar as regiões não usadas nas configurações de cada conta, começando pelas que vêm ativadas por padrão
C) Criar em cada conta uma política do IAM que negue as outras regiões e anexá-la a todos os usuários e funções
D) Ativar o AWS Config em todas as contas com uma regra que aponte recursos criados fora de `sa-east-1`

## 2 (marque 1)
Uma empresa anexou à raiz da organização uma SCP que proíbe desativar o CloudTrail. Em um teste, um administrador da conta de gerenciamento conseguiu desativar uma trilha criada nessa mesma conta. As contas-membro estão bloqueadas como esperado. O que explica o resultado e como reduzir o risco?
A) SCPs anexadas à raiz não são herdadas; deve-se anexar a mesma política a cada OU e a cada conta
B) SCPs não afetam a conta de gerenciamento; deve-se manter nela o mínimo de acessos e de cargas
C) SCPs não valem para administradores; deve-se trocar `AdministratorAccess` por uma política gerenciada menor
D) SCPs levam até 24 horas para propagar; deve-se repetir o teste no dia seguinte com o mesmo usuário

## 3 (marque 1)
Uma organização com 90 contas precisa garantir que nenhum bucket do S3 seja acessado por identidades de fora dela, mesmo que o dono do bucket escreva uma política de bucket permissiva. A equipe central não quer revisar cada política. O que usar?
A) Uma política de controle de recursos (RCP) que negue o acesso quando `aws:PrincipalOrgID` não for o da organização
B) Uma política de controle de serviços (SCP) que negue ações do S3 quando `aws:PrincipalOrgID` for diferente do da organização
C) Um limite de permissões aplicado a todas as funções do IAM que acessam o S3 nas 90 contas
D) Um ponto de acesso do S3 em cada bucket, com uma política que aceite só funções da organização

## 4 (marque 1)
Desenvolvedores precisam criar funções do IAM para as suas funções Lambda sem abrir chamado. A segurança exige que nenhuma função criada por eles tenha mais permissões do que um conjunto definido. O que configurar?
A) Exigir MFA dos desenvolvedores em todas as chamadas de `iam:CreateRole` e `iam:AttachRolePolicy`
B) Permitir `iam:CreateRole` e revisar as funções criadas com o relatório de credenciais do IAM
C) Colocar os desenvolvedores em um grupo do IAM que tenha apenas as permissões do conjunto definido
D) Permitir `iam:CreateRole` somente quando a função nova receber um limite de permissões definido

## 5 (marque 1)
Uma empresa tem 600 funcionários cadastrados em um provedor de identidade externo compatível com SAML 2.0 e SCIM. Eles precisam acessar 25 contas da AWS com login único, e quem for desligado no provedor deve perder o acesso sem trabalho manual. O que recomendar?
A) Cadastrar o provedor como origem de identidades de um grupo de usuários do Amazon Cognito em cada conta
B) Criar usuários do IAM nas 25 contas e sincronizar as senhas com o provedor por uma função Lambda agendada
C) Criar um provedor SAML do IAM em cada conta e mapear cada funcionário para uma função própria
D) Conectar o provedor ao IAM Identity Center, com provisionamento automático por SCIM e conjuntos de permissões por conta

## 6 (marque 1)
Uma empresa tem 30 projetos, e cada um deve ligar e desligar somente as próprias instâncias EC2. Projetos novos surgem todo mês, e a equipe não quer editar políticas do IAM a cada novo projeto. Todas as instâncias e funções já têm a tag `projeto`. Qual abordagem atende?
A) Uma política única que compare `aws:ResourceTag/projeto` com `aws:PrincipalTag/projeto`
B) Um grupo do IAM por projeto, com a política gerenciada `AmazonEC2FullAccess` anexada a ele
C) Um grupo de segurança por projeto, associado às instâncias que pertencem a ele
D) Uma política por projeto, com os ARNs das instâncias daquele projeto listados em `Resource`

## 7 (marque 1)
Uma empresa contratou um fornecedor de monitoramento que atende centenas de clientes e precisa ler métricas da conta dela. O acesso deve usar credenciais temporárias e impedir que outro cliente do mesmo fornecedor consiga chegar aos seus dados por meio dele. O que configurar?
A) Um usuário do IAM para o fornecedor, com chaves de acesso trocadas a cada 90 dias e política só de leitura
B) Uma função do IAM que confie na conta do fornecedor e exija um `sts:ExternalId` exclusivo na política de confiança
C) Uma política de recurso no CloudWatch que libere a leitura das métricas para o ID da conta do fornecedor
D) Uma função do IAM que confie na conta do fornecedor e aceite só chamadas com `aws:MultiFactorAuthPresent` verdadeiro

## 8 (marque 1)
Um tópico do SNS recebe notificações de eventos de um bucket do S3. A política do tópico autoriza o serviço `s3.amazonaws.com` a publicar, sem outras condições. Uma auditoria apontou que buckets de outras contas também poderiam disparar publicações. Como corrigir?
A) Ativar a criptografia do tópico com uma chave do KMS gerenciada pela AWS
B) Acrescentar à política do tópico uma condição em `aws:SourceIp` com o bloco da VPC
C) Trocar o serviço na política do tópico pelo ARN da função do IAM que é dona do bucket
D) Acrescentar à política do tópico condições em `aws:SourceArn` e `aws:SourceAccount`

## 9 (marque 1)
Uma aplicação em instâncias EC2 lê objetos do S3 com chaves de acesso gravadas em um arquivo de configuração. A auditoria pediu para eliminar credenciais de longa duração, sem alterar a lógica da aplicação, que usa o SDK da AWS. O que fazer?
A) Associar às instâncias um perfil com uma função do IAM e remover as chaves do arquivo
B) Criar um usuário do IAM para cada instância e trocar as chaves de acesso a cada 30 dias
C) Mover as chaves para variáveis de ambiente definidas nos dados do usuário das instâncias
D) Criptografar o arquivo com uma chave do KMS e descriptografá-lo quando a aplicação iniciar

## 10 (marque 1)
Um teste de invasão explorou uma falha de falsificação de requisição do lado do servidor (SSRF) em uma aplicação web no EC2 e obteve as credenciais da função da instância pelo serviço de metadados. Qual medida na instância dificulta esse tipo de roubo sem remover a função?
A) Reduzir para uma hora a duração máxima da sessão definida na função da instância
B) Bloquear o endereço `169.254.169.254` em uma ACL de rede associada à sub-rede da instância
C) Exigir o IMDSv2, definindo o token de sessão como obrigatório nas opções de metadados
D) Remover do grupo de segurança as regras de saída para o endereço `169.254.169.254`

## 11 (marque 1)
Uma organização tem 120 contas-membro, cada uma com senha de usuário raiz guardada em cofre físico. A segurança quer eliminar essas credenciais, mas ainda precisa, de vez em quando, remover uma política de bucket do S3 que bloqueou todo mundo. Qual opção atende com menor esforço?
A) Criar em cada conta um usuário do IAM com `AdministratorAccess` para substituir o usuário raiz
B) Anexar uma SCP que negue todas as ações do usuário raiz e manter as senhas guardadas no cofre físico
C) Ativar MFA por hardware para o usuário raiz das 120 contas e guardar os dispositivos no mesmo cofre
D) Ativar o gerenciamento centralizado de acesso raiz e excluir as credenciais raiz das contas-membro

## 12 (marque 1)
Uma empresa vai criar uma estrutura com várias contas e quer, com o menor esforço, um ambiente inicial com conta de arquivamento de logs, conta de auditoria, controles preventivos e detectivos prontos e um processo padronizado de criação de contas. O que usar?
A) AWS Organizations, com SCPs escritas pela equipe e um script para criar as contas
B) AWS Service Catalog, com um portfólio de modelos compartilhado com as equipes
C) AWS Control Tower, com o Account Factory para criar as contas
D) AWS Trusted Advisor, com a visão da organização ativada na conta de gerenciamento

## 13 (marque 1)
Um bucket central de relatórios precisa ser lido por funções de todas as contas atuais e futuras de uma organização, e por ninguém de fora. A equipe não quer atualizar a política a cada conta nova. O que colocar na política do bucket?
A) Permissão de leitura para a função vinculada ao serviço do AWS Organizations na conta de gerenciamento
B) Permissão de leitura para `Principal: *` com a condição `aws:PrincipalOrgID` igual ao ID da organização
C) Permissão de leitura para uma lista com o ID de cada conta da organização no elemento `Principal`
D) Permissão de leitura para `Principal: *` com a condição `aws:SourceVpc` igual à VPC da conta central

## 14 (marque 1)
Um data lake em um único bucket do S3 é usado por 45 aplicações, cada uma com prefixo e permissões diferentes. A política do bucket ficou extensa, difícil de auditar e perto do limite de tamanho. Como simplificar mantendo um só bucket?
A) Criar uma regra de ciclo de vida para cada prefixo e associá-la à aplicação responsável por ele
B) Criar uma ACL de objeto para cada aplicação e desativar a política do bucket
C) Criar uma distribuição do CloudFront para cada aplicação, com o bucket como origem e um caminho diferente para cada prefixo
D) Criar um ponto de acesso do S3 para cada aplicação, com política própria, e delegar o controle a eles na política do bucket

## 15 (marque 1)
A equipe de segurança quer ser avisada continuamente quando um bucket do S3, uma função do IAM ou uma chave do KMS puder ser acessada por alguém de fora da organização. Qual recurso faz isso analisando as políticas?
A) Um trabalho do Amazon Macie que examine diariamente os buckets da organização
B) Um detector do Amazon GuardDuty com a proteção do S3 ativada em todas as contas da organização
C) O relatório de credenciais do IAM, gerado e comparado todos os dias por uma função Lambda
D) Um analisador de acesso externo do IAM Access Analyzer, com a organização como zona de confiança

## 16 (marque 1)
Uma auditoria pede a lista de funções do IAM não usadas há mais de 90 dias e das permissões concedidas que nunca são utilizadas, em toda a organização, com achados atualizados automaticamente. O que usar?
A) O simulador de políticas do IAM, executado para cada função das contas da organização
B) As verificações de segurança do Trusted Advisor, com um relatório semanal por e-mail
C) Um analisador de acesso externo do IAM Access Analyzer com a conta como zona de confiança
D) Um analisador de acesso não utilizado do IAM Access Analyzer com período de 90 dias

## 17 (marque 1)
Uma função do IAM em produção tem permissão `*` em cinco serviços, mas a aplicação usa poucas ações. A equipe quer uma política de menor privilégio baseada no uso real dos últimos meses, sem escrevê-la do zero. Existe uma trilha do CloudTrail ativa. Qual é a forma mais direta?
A) Gerar a política no IAM Access Analyzer a partir da atividade registrada no CloudTrail
B) Remover todas as permissões e devolvê-las conforme surgirem erros em produção
C) Trocar a política atual pela política gerenciada `PowerUserAccess` da AWS
D) Ativar um limite de permissões com as mesmas ações presentes na política atual

## 18 (marque 2)
Um fluxo do GitHub Actions implanta artefatos no S3 com chaves de acesso guardadas nos segredos do repositório. A empresa quer eliminar essas chaves e garantir que só um repositório específico consiga implantar. O que configurar no IAM? Escolha duas.
A) Uma função cuja política de confiança valide o repositório na declaração `sub`
B) Uma função cuja política de confiança aceite qualquer token do emissor do GitHub
C) Um usuário exclusivo para o repositório, com acesso limitado aos IPs do GitHub
D) Um usuário com chaves guardadas no Secrets Manager e lidas pelo fluxo
E) Um provedor de identidade OIDC para o emissor de tokens do GitHub

## 19 (marque 1)
Servidores em um datacenter próprio precisam enviar backups ao S3. A empresa já tem uma autoridade certificadora interna que emite certificados X.509 para cada servidor e proíbe chaves de acesso de longa duração. Qual solução aproveita o que já existe?
A) IAM Identity Center, com um usuário para cada servidor e login por linha de comando
B) AWS Certificate Manager, com a importação dos certificados dos servidores para a conta
C) AWS Directory Service, com o AD Connector ligado ao diretório usado pelos servidores
D) IAM Roles Anywhere, com a autoridade certificadora interna cadastrada como âncora de confiança

## 20 (marque 1)
Em um cluster do Amazon EKS, todos os pods herdam a função do IAM dos nós, que acumula permissões de S3, SQS e DynamoDB. Cada microsserviço deve ter somente as suas permissões, com o mínimo de configuração por cluster. O que usar?
A) Um grupo de nós separado para cada microsserviço, com uma função do IAM diferente em cada grupo
B) EKS Pod Identity, associando uma função do IAM à conta de serviço de cada microsserviço
C) Funções RBAC do Kubernetes por espaço de nomes, com regras para S3, SQS e DynamoDB
D) Segredos do Kubernetes com chaves de acesso de um usuário do IAM para cada microsserviço

## 21 (marque 1)
Uma tarefa do Amazon ECS no Fargate inicia normalmente e grava logs no CloudWatch, mas o código recebe acesso negado ao ler uma tabela do DynamoDB. A permissão de leitura foi adicionada à função de execução da tarefa. O que corrigir?
A) Conceder a permissão do DynamoDB à função vinculada ao serviço do ECS na conta
B) Mover a permissão para o perfil de instância das máquinas que executam o Fargate
C) Adicionar ao grupo de segurança da tarefa uma regra de saída para o DynamoDB
D) Conceder a permissão do DynamoDB à função da tarefa, definida em `taskRoleArn`

## 22 (marque 1)
Uma empresa mantém o Active Directory local e quer que os funcionários entrem no console da AWS com as credenciais corporativas. A política interna proíbe replicar ou guardar em cache dados do diretório na nuvem. Já existe VPN entre a VPC e o escritório. Qual opção usar com o IAM Identity Center?
A) Grupo de usuários do Amazon Cognito com importação dos funcionários por arquivo CSV
B) AD Connector, apontando para os controladores de domínio locais
C) Controladores de domínio adicionais do mesmo domínio em instâncias EC2
D) AWS Managed Microsoft AD, com relação de confiança com o domínio local

## 23 (marque 1)
Uma aplicação Windows migrada para o EC2 depende de recursos nativos do Active Directory, como políticas de grupo e ingresso no domínio. A empresa quer um diretório gerenciado na AWS que continue funcionando se a conexão com o escritório cair, e que aceite logins de usuários do domínio local. O que implantar?
A) Controladores de domínio instalados em instâncias EC2, administrados pela equipe
B) AD Connector, apontando para os controladores de domínio locais
C) AWS Managed Microsoft AD, com relação de confiança com o domínio local
D) IAM Identity Center, com o diretório interno próprio como origem de identidades

## 24 (marque 2)
Uma função do IAM na conta A precisa gravar em uma fila do Amazon SQS da conta B usando diretamente as próprias credenciais, sem assumir outra função. A fila usa a criptografia padrão gerenciada pelo SQS. Quais configurações são necessárias? Escolha duas.
A) Uma SCP na conta B que permita `sqs:SendMessage` para a conta A
B) Uma política na função da conta A que permita `sqs:SendMessage` no ARN da fila
C) Um compartilhamento da fila com a conta A pelo AWS Resource Access Manager
D) Uma conexão de emparelhamento entre as VPCs das duas contas
E) Uma política de acesso na fila da conta B que autorize a função da conta A

## 25 (marque 1)
Administradores com acesso amplo só devem conseguir encerrar instâncias EC2 se tiverem se autenticado com MFA na sessão atual. As demais ações não mudam. Qual é a forma correta de impor a regra?
A) A proteção contra encerramento ativada em todas as instâncias da conta
B) Uma instrução `Deny` para `ec2:TerminateInstances` com `BoolIfExists` de `aws:MultiFactorAuthPresent` igual a `false`
C) Uma política de senhas da conta que exija 14 caracteres e troca a cada 60 dias
D) Uma instrução `Allow` para `ec2:TerminateInstances` com `Bool` de `aws:MultiFactorAuthPresent` igual a `true`

## 26 (marque 1)
Um desenvolvedor pode criar funções Lambda, mas recebe erro ao associar a elas a função do IAM já existente `app-leitura`. A segurança quer que ele possa associar somente essa função e nenhuma outra mais privilegiada. O que conceder?
A) `iam:PassRole` restrita ao ARN de `app-leitura`
B) `iam:PassRole` em todos os recursos, com `lambda:*`
C) `iam:AttachRolePolicy` em todas as funções da conta
D) `sts:AssumeRole` restrita ao ARN de `app-leitura`

## 27 (marque 1)
Credenciais temporárias de uma função do IAM usada por instâncias EC2 vazaram e estão sendo usadas fora da AWS. A sessão ainda dura cinco horas. As instâncias precisam continuar operando com a mesma função. Qual é a primeira ação para cortar o acesso do invasor?
A) Revogar as sessões ativas da função no console do IAM
B) Trocar a política de confiança da função para exigir MFA
C) Reduzir a duração máxima da sessão da função para uma hora
D) Excluir as chaves de acesso do usuário raiz da conta

## 28 (marque 2)
Uma empresa migrou um banco PostgreSQL de instâncias EC2 para o Amazon RDS. No modelo de responsabilidade compartilhada, quais tarefas continuam sendo da empresa? Escolha duas.
A) Substituir discos com defeito na camada de armazenamento
B) Gerenciar os usuários do banco e as permissões nas tabelas
C) Instalar o software do PostgreSQL e o agente de backup
D) Definir as regras do grupo de segurança que dá acesso ao banco
E) Aplicar correções no sistema operacional do servidor de banco

## 29 (marque 1)
A equipe de segurança quer administrar GuardDuty, Security Hub e IAM Access Analyzer de toda a organização a partir de uma conta dedicada, sem dar a ela acesso à conta de gerenciamento. O que fazer?
A) Registrar a conta de segurança como administradora delegada de cada serviço
B) Mover a conta de segurança para a raiz da organização, fora de qualquer OU
C) Compartilhar os três serviços com a conta de segurança pelo Resource Access Manager
D) Criar na conta de gerenciamento um usuário do IAM para cada analista de segurança

## 30 (marque 2)
Uma auditoria encontrou, na conta de gerenciamento de uma organização, o usuário raiz sem MFA e com chaves de acesso usadas por um script de cobrança. Quais ações seguem as boas práticas? Escolha duas.
A) Registrar MFA para o usuário raiz e reservá-lo às tarefas que só ele pode fazer
B) Trocar as chaves de acesso do raiz a cada 90 dias e guardá-las em um cofre
C) Excluir as chaves de acesso do raiz e executar o script com uma função do IAM
D) Anexar uma SCP à raiz da organização para limitar o usuário raiz dessa conta
E) Anexar ao usuário raiz uma política do IAM que limite as ações do script

## 31 (marque 1)
Uma equipe de redes quer manter uma única VPC sob seu controle e permitir que contas de outras equipes, na mesma organização, lancem instâncias nas sub-redes dela, sem poder alterar rotas ou gateways. O que usar?
A) Criar uma VPC em cada conta e ligá-las por emparelhamento à VPC central
B) Publicar as sub-redes como produto no Service Catalog para as contas
C) Compartilhar as sub-redes com as contas pelo AWS Resource Access Manager
D) Dar às equipes uma função na conta de redes com `AmazonEC2FullAccess`

## 32 (marque 1)
Um bucket do S3 na conta A deve acionar uma função Lambda na conta B a cada objeto criado. Ao salvar a notificação, o S3 informa que não consegue validar o destino. O que falta?
A) Um endpoint de VPC do Lambda na conta A, com uma política que libere a conta B
B) Permissão `lambda:InvokeFunction` na função de execução da função Lambda
C) Uma política baseada em recurso na função Lambda que permita a invocação pelo S3 a partir daquele bucket
D) Uma política no bucket que permita `s3:GetObject` para a função de execução

## 33 (marque 2)
Uma chave de acesso de um usuário do IAM foi publicada por engano em um repositório público. Quais ações devem ser tomadas imediatamente? Escolha duas.
A) Analisar no CloudTrail as chamadas feitas com a chave exposta
B) Apagar o arquivo do repositório e encerrar o incidente
C) Restringir a política do bucket mais usado pelo usuário
D) Trocar a senha do console do usuário e manter a chave ativa
E) Desativar a chave exposta e, depois de migrar quem a usa, excluí-la

## 34 (marque 1)
Uma conta tem 80 usuários do IAM com políticas anexadas individualmente, e as permissões divergem entre pessoas do mesmo cargo. A empresa ainda não pode adotar federação. Qual mudança simplifica a administração seguindo as boas práticas?
A) Criar um usuário compartilhado por cargo e distribuir a senha entre os membros da equipe
B) Criar grupos por cargo e incluir cada grupo de cargo dentro de um grupo do departamento
C) Criar grupos por cargo, anexar as políticas aos grupos e remover as políticas individuais
D) Converter as políticas individuais em políticas em linha com o mesmo conteúdo

## 35 (marque 1)
Em uma conta-membro, uma função tem a política `AmazonS3FullAccess`, um limite de permissões que libera só S3 e EC2, e a SCP herdada permite todos os serviços, mas nega `s3:DeleteBucket`. O que essa função consegue fazer?
A) Usar o S3, exceto excluir buckets, e também todo o EC2
B) Usar somente o EC2, porque o limite de permissões substitui a política
C) Usar o S3 por completo, porque a política da função é a mais específica
D) Usar o S3, exceto excluir buckets, sem nenhum acesso ao EC2

## 36 (marque 1)
Uma equipe vai executar código em funções Lambda. O arquiteto precisa explicar o que a AWS assume e o que continua com a equipe na segurança desse serviço. Qual afirmação está correta?
A) A AWS corrige o sistema operacional e o runtime gerenciado; a equipe cuida do código, das bibliotecas e das permissões
B) A equipe corrige o sistema operacional das instâncias que executam as funções, e a AWS cuida só do hardware
C) A AWS corrige o sistema operacional, o runtime e as bibliotecas incluídas pela equipe no pacote de implantação
D) A AWS cuida de toda a segurança, inclusive das permissões da função de execução e dos dados processados

## 37 (marque 1)
Uma lei exige que os dados de saúde de cidadãos permaneçam em território nacional. A aplicação também precisa suportar a falha de um datacenter inteiro. O país tem uma única região da AWS. Qual desenho atende?
A) Implantar na região do país e usar pontos de presença como segunda zona
B) Implantar em uma única zona, com cópias de backup no mesmo prédio
C) Implantar em duas regiões, com replicação para o país vizinho
D) Implantar em várias zonas de disponibilidade da região do país

## 38 (marque 1)
Um auditor pediu um arquivo com todos os usuários do IAM da conta, indicando quem tem MFA ativo, a idade das chaves de acesso e a data do último uso da senha. Qual é a forma mais rápida de atender?
A) Criar um analisador de acesso externo no IAM Access Analyzer
B) Baixar no AWS Artifact o relatório SOC 2 da conta
C) Exportar o histórico de eventos do CloudTrail dos últimos 90 dias
D) Gerar e baixar o relatório de credenciais do IAM

## 39 (marque 1)
Uma política do IAM nega todas as ações quando a origem não é o IP do escritório. Desde então, criar pilhas no CloudFormation pelo console falha, embora o usuário esteja no escritório. Como corrigir mantendo a restrição para chamadas diretas?
A) Acrescentar à negação a condição `aws:ViaAWSService` igual a `false`
B) Trocar a negação por uma permissão com a mesma condição de `aws:SourceIp`
C) Acrescentar à lista os intervalos de IP públicos do CloudFormation
D) Trocar `aws:SourceIp` pelo bloco privado da VPC principal da empresa

## 40 (marque 1)
Uma organização quer impedir, em todas as contas e regiões, que AMIs e snapshots do EBS sejam tornados públicos. A configuração deve se manter mesmo quando a AWS lançar novas APIs, e os usuários devem ver uma mensagem de erro personalizada. O que usar?
A) Uma SCP que negue `ec2:ModifyImageAttribute` em toda a organização
B) Uma política declarativa do EC2 no AWS Organizations
C) Uma regra do AWS Config que torne privadas as AMIs públicas
D) Uma política de tags que marque como privadas as AMIs e os snapshots

## 41 (marque 1)
As instâncias web, em um grupo do Auto Scaling, precisam acessar um banco MySQL em instâncias EC2 na porta 3306. Os endereços das instâncias web mudam com frequência, e nenhuma outra instância da VPC deve acessar o banco. O que configurar no grupo de segurança do banco?
A) Entrada na porta 3306 com origem no bloco CIDR da VPC inteira
B) Entrada na porta 3306 com origem nos IPs atuais das instâncias web
C) Saída na porta 3306 com destino ao grupo de segurança das instâncias web
D) Entrada na porta 3306 com origem no grupo de segurança das instâncias web

## 42 (marque 1)
Um intervalo de 256 endereços IP externos está fazendo varredura de portas em instâncias de uma sub-rede pública. A equipe quer bloquear esse intervalo para toda a sub-rede, sem mudar o acesso dos demais e sem custo adicional. O que usar?
A) Uma regra de negação de entrada no grupo de segurança associado às instâncias
B) Uma regra de negação na ACL de rede da sub-rede, com número menor que o da regra de permissão
C) Uma rota na tabela da sub-rede que envie o intervalo para um gateway NAT
D) Uma regra de negação na ACL de rede da sub-rede, com número maior que o da regra de permissão

## 43 (marque 1)
Uma ACL de rede personalizada permite a entrada HTTPS na porta 443 de qualquer origem e, na saída, somente a porta 443. Os clientes não conseguem carregar o site hospedado na sub-rede, e o grupo de segurança está correto. O que ajustar?
A) Permitir a saída para as portas efêmeras de 1024 a 65535
B) Permitir a saída na porta 443 também no grupo de segurança
C) Permitir a entrada na porta 80 para redirecionar ao HTTPS
D) Permitir a entrada nas portas efêmeras de 1024 a 65535

## 44 (marque 1)
Instâncias em sub-redes privadas de uma VPC IPv4 precisam baixar atualizações de repositórios públicos na internet. Nenhuma conexão pode ser iniciada da internet para elas, e a equipe não quer administrar servidores. O que implantar?
A) Um gateway NAT, com a rota padrão das sub-redes privadas apontando para ele
B) Um gateway de internet, com a rota padrão das sub-redes privadas apontando para ele
C) Um gateway de internet somente de saída, com a rota padrão das sub-redes privadas
D) Uma instância NAT com verificação de origem e destino ativada, em sub-rede pública

## 45 (marque 1)
Uma VPC usa IPv6, e todas as instâncias têm endereços IPv6 globais. As instâncias da camada de aplicação devem alcançar serviços IPv6 na internet, mas não podem receber conexões iniciadas de fora. Qual componente usar na rota `::/0`?
A) Gateway de internet comum da VPC
B) Gateway privado virtual da VPC
C) Gateway de internet somente de saída
D) Endpoint de gateway da VPC

## 46 (marque 1)
Instâncias em sub-redes privadas transferem vários terabytes por dia para o S3 na mesma região, passando por um gateway NAT. A segurança quer que o tráfego deixe de usar esse caminho, e o financeiro quer reduzir o custo. Qual é a opção mais econômica?
A) Endpoint de interface para o S3, criado em cada sub-rede privada
B) Aceleração de transferência do S3 ativada no bucket de destino
C) Gateway NAT adicional em cada zona de disponibilidade usada
D) Endpoint de gateway para o S3, associado às tabelas de rotas privadas

## 47 (marque 2)
Instâncias em uma sub-rede sem nenhuma rota para a internet devem ser administradas pelo Session Manager. O SSM Agent está instalado e a função do IAM está correta, mas elas não aparecem como gerenciadas. Quais itens é preciso configurar? Escolha duas.
A) Endpoints de interface para `ssm` e `ssmmessages`
B) Um endereço IP elástico para cada instância da sub-rede
C) Um endpoint de gateway para o Systems Manager na tabela de rotas
D) Entrada SSH na porta 22 no grupo de segurança das instâncias
E) Entrada HTTPS no grupo de segurança dos endpoints, a partir das instâncias

## 48 (marque 1)
Uma empresa usa um endpoint de gateway para o S3. A segurança teme que uma instância comprometida copie dados para um bucket de terceiros usando credenciais externas. O que limita os destinos possíveis nesse caminho?
A) Uma política nos buckets da empresa que só aceite o endpoint da VPC
B) Uma política do endpoint que só permita acesso aos buckets da empresa
C) Uma regra de saída no grupo de segurança para a lista de prefixos do S3
D) Uma política na função da instância que só permita os buckets da empresa

## 49 (marque 1)
Um bucket com dados de folha de pagamento só pode ser acessado a partir de uma VPC específica, por meio do endpoint `vpce-0abc`. Mesmo usuários com `AmazonS3FullAccess` devem ser barrados fora desse caminho. O que configurar?
A) Uma política de bucket com `Allow` quando `aws:SourceVpce` for igual a `vpce-0abc`
B) Uma política do endpoint com `Allow` apenas para o bucket da folha de pagamento
C) Uma política de bucket com `Deny` quando `aws:SourceVpce` for diferente de `vpce-0abc`
D) Uma política de bucket com `Deny` quando `aws:SourceIp` for diferente do bloco privado da VPC

## 50 (marque 1)
Uma empresa de software quer oferecer a sua API, hospedada em uma VPC, a dezenas de clientes que têm VPCs próprias na AWS. Vários usam o mesmo bloco CIDR do fornecedor, e nenhum deve enxergar o restante da rede. Qual solução usar?
A) Uma conexão de Site-to-Site VPN entre a VPC do fornecedor e cada cliente
B) Um serviço de endpoint com AWS PrivateLink atrás de um Network Load Balancer
C) Uma conexão de emparelhamento de VPC com cada um dos clientes
D) Um AWS Transit Gateway compartilhado com as contas dos clientes

## 51 (marque 1)
Administradores acessam instâncias Linux privadas por um servidor bastion exposto na porta 22. A empresa quer eliminar o bastion e as chaves SSH, controlar o acesso pelo IAM e guardar o registro do que foi digitado nas sessões. O que usar?
A) Bastion em um grupo do Auto Scaling, com entrada restrita ao IP do escritório
B) Session Manager, do AWS Systems Manager, com registro das sessões no S3 ou no CloudWatch Logs
C) AWS Client VPN, com acesso direto por SSH e logs de conexão no CloudWatch Logs
D) EC2 Instance Connect Endpoint, com o CloudTrail registrando as conexões às instâncias

## 52 (marque 1)
Um fornecedor entrega uma AMI Linux em que não é permitido instalar agentes. A equipe precisa de acesso SSH eventual a instâncias dessa AMI em sub-redes privadas, sem IP público, sem bastion e com autorização pelo IAM. O que implantar?
A) Um EC2 Instance Connect Endpoint na VPC das instâncias
B) Uma sessão do Session Manager, do AWS Systems Manager
C) Um AWS PrivateLink com um serviço de endpoint para a porta 22
D) Um endereço IP elástico com a porta 22 restrita ao escritório

## 53 (marque 1)
Uma empresa tem um Direct Connect de 1 Gbps entre o datacenter e a AWS. Um novo contrato exige criptografia do tráfego até a VPC, com IPsec, mantendo a latência previsível da conexão dedicada. O que fazer?
A) Ativar o MACsec na conexão dedicada atual de 1 Gbps
B) Confiar no isolamento do Direct Connect, que já cifra com IPsec
C) Estabelecer uma Site-to-Site VPN sobre o Direct Connect existente
D) Trocar o Direct Connect por uma Site-to-Site VPN pela internet

## 54 (marque 1)
Um banco usa uma conexão dedicada do Direct Connect de 10 Gbps em um local compatível. A norma interna exige criptografia na camada 2 entre o roteador do banco e o equipamento da AWS, com vazão próxima da capacidade do enlace. O que ativar?
A) Interface virtual privada ligada a um Direct Connect Gateway, com filtros de prefixo
B) Política de TLS 1.3 em todos os balanceadores que recebem o tráfego do banco
C) Site-to-Site VPN com dois túneis IPsec sobre uma interface virtual pública
D) MACsec (IEEE 802.1AE) na conexão dedicada, no modo que obriga a criptografia

## 55 (marque 1)
Cerca de 300 funcionários remotos precisam acessar aplicações internas em uma VPC e também sistemas no datacenter ligado a ela, usando notebooks e autenticação do Active Directory. A empresa quer um serviço gerenciado e elástico. O que usar?
A) Amazon Route 53 com zonas hospedadas privadas
B) AWS Direct Connect com interface virtual privada
C) AWS Site-to-Site VPN em cada residência
D) AWS Client VPN com autenticação no diretório

## 56 (marque 1)
Prestadores de serviço devem abrir uma aplicação web interna pelo navegador, sem VPN. Cada requisição precisa ser avaliada pela identidade do usuário e pelo estado de segurança do dispositivo. Qual serviço atende?
A) AWS Client VPN, com regras de autorização por grupo e certificado no dispositivo
B) Application Load Balancer interno, com autenticação OIDC em cada regra do listener
C) AWS Verified Access, com provedores de confiança de identidade e de dispositivo
D) Amazon Cognito, com um grupo de usuários e autenticação adaptativa ativada

## 57 (marque 1)
Uma loja virtual atrás de um Application Load Balancer sofreu tentativas de injeção de SQL nos campos de busca. A equipe quer bloquear esse tipo de requisição sem alterar o código e com regras mantidas pela AWS. O que implantar?
A) ACL de rede nas sub-redes do balanceador, com negação para os endereços dos atacantes
B) Amazon Inspector nas instâncias da loja, com varredura contínua de vulnerabilidades
C) AWS WAF associado ao balanceador, com o grupo de regras gerenciadas para banco de dados SQL
D) AWS Shield Standard associado ao balanceador, com notificação de eventos pelo CloudWatch

## 58 (marque 1)
Um endpoint de login público recebe milhares de requisições por minuto de alguns poucos endereços IP, que mudam ao longo do dia. A equipe quer bloquear automaticamente quem ultrapassar um limite e liberar quando o volume normalizar. A API está no Amazon API Gateway (REST). O que configurar?
A) Um limite de concorrência reservada na função Lambda que processa o login
B) Uma regra baseada em taxa no AWS WAF, com escopo restrito ao caminho de login
C) Um conjunto de IPs no AWS WAF, atualizado pela equipe com os endereços suspeitos
D) Um plano de uso do API Gateway com limite por chave de API no estágio

## 59 (marque 1)
Uma empresa de apostas esportivas sofre grandes ataques DDoS e teve uma fatura alta por causa da expansão automática durante um deles. Ela quer apoio especializado da AWS durante os ataques e proteção contra esse aumento de custo. O que contratar?
A) AWS Budgets, com ação automática que interrompe instâncias acima do limite
B) AWS WAF, com regras baseadas em taxa em todos os recursos expostos
C) AWS Shield Standard, com alarmes do CloudWatch para volume de tráfego
D) AWS Shield Advanced, com os recursos expostos cadastrados como protegidos

## 60 (marque 2)
Um contêiner no Amazon ECS com Fargate recebe a senha do banco em texto simples na definição da tarefa. O valor já foi gravado no AWS Secrets Manager, e o código lê a senha de uma variável de ambiente e não pode ser alterado. Quais ações são necessárias? Escolha duas.
A) Referenciar o ARN do segredo no campo `environment` da definição da tarefa
B) Permitir `secretsmanager:GetSecretValue` só na função da tarefa (`taskRoleArn`)
C) Permitir `secretsmanager:GetSecretValue` na função de execução da tarefa
D) Referenciar o ARN do segredo no campo `secrets` da definição da tarefa
E) Copiar o segredo para a imagem do contêiner durante a construção

## 61 (marque 1)
Uma organização com 70 contas quer que todo Application Load Balancer, atual ou futuro, tenha a mesma web ACL do AWS WAF, sem depender de cada equipe. Recursos fora do padrão devem ser corrigidos automaticamente. O que usar?
A) AWS Firewall Manager, com uma política do WAF e correção automática
B) AWS Security Hub, com o padrão de boas práticas em todas as contas
C) AWS Resource Access Manager, com a web ACL compartilhada na organização
D) AWS CloudFormation StackSets, com a web ACL em todas as contas

## 62 (marque 1)
Por exigência de conformidade, as instâncias de uma VPC só podem se comunicar com uma lista de domínios na internet, com inspeção do tráfego de saída por um firewall gerenciado que também suporte regras de prevenção de intrusão. O que implantar?
A) AWS WAF, com uma web ACL associada ao gateway NAT que atende às instâncias
B) AWS Network Firewall, com lista de domínios permitidos e rotas passando pelos endpoints dele
C) ACLs de rede com regras de saída para os endereços IP atuais de cada domínio
D) Grupos de segurança com regras de saída que listem os nomes dos domínios permitidos

## 63 (marque 1)
A segurança descobriu que um malware vazava dados por consultas DNS feitas ao resolvedor padrão da VPC. A equipe quer bloquear consultas a domínios maliciosos conhecidos, com listas mantidas pela AWS e o menor esforço possível. O que ativar?
A) Route 53 Resolver DNS Firewall, com as listas gerenciadas de domínios
B) O DNSSEC na zona hospedada pública usada pela empresa
C) O registro de consultas do Route 53 Resolver no CloudWatch Logs
D) Uma regra no grupo de segurança que negue a saída na porta 53

## 64 (marque 2)
Um site estático é servido pelo CloudFront a partir de um bucket do S3. O acesso direto ao bucket deve ser impossível, e apenas aquela distribuição pode ler os objetos. Quais configurações usar? Escolha duas.
A) Uma política de bucket que libere os intervalos de IP do CloudFront
B) Uma política de bucket que aceite o serviço CloudFront com o `AWS:SourceArn` da distribuição
C) A hospedagem de site estático ativada no bucket, usada como origem
D) Um controle de acesso à origem (OAC) associado à origem da distribuição
E) Uma ACL de leitura pública nos objetos, com o CORS restrito ao domínio do site

## 65 (marque 1)
Uma aplicação web em um Application Load Balancer é distribuída pelo CloudFront. Atacantes descobriram o nome público do balanceador e contornam as regras da borda. A equipe quer que o balanceador fique em sub-redes privadas, sem endereço público, e continue como origem. O que usar?
A) Origens de VPC do CloudFront, com um balanceador interno
B) Um cabeçalho secreto validado pelo balanceador público
C) Um controle de acesso à origem (OAC) aplicado ao balanceador
D) Um grupo de segurança com a lista de prefixos do CloudFront

## 66 (marque 1)
Uma distribuidora só tem direitos de exibição de um catálogo no Brasil e em Portugal. O conteúdo é entregue por uma distribuição do CloudFront dedicada a ele. Qual é a forma mais simples de bloquear os demais países?
A) Negar na política do bucket de origem os endereços IP dos demais países
B) Ativar a restrição geográfica da distribuição com uma lista de países permitidos
C) Criar registros com roteamento por geolocalização no Route 53 para os dois países
D) Limitar a classe de preço da distribuição aos pontos de presença dos dois países

## 67 (marque 1)
Uma plataforma de cursos entrega vídeos em HLS pelo CloudFront. Cada aula é formada por centenas de arquivos pequenos, e só alunos autenticados podem assistir. A equipe não quer alterar as URLs dos arquivos. O que usar?
A) URLs assinadas do CloudFront, uma para cada arquivo da aula
B) URLs pré-assinadas do S3, geradas para o bucket de origem
C) Criptografia em nível de campo do CloudFront nos vídeos
D) Cookies assinados do CloudFront, emitidos após o login

## 68 (marque 1)
Um aplicativo móvel novo precisa de cadastro, login com e-mail, MFA, recuperação de senha e login com contas sociais. O backend, no API Gateway, deve aceitar os tokens emitidos. A equipe não quer construir isso. O que usar?
A) Um grupo de usuários do Amazon Cognito, com autorizador no API Gateway
B) Um banco de identidades do Amazon Cognito, com funções do IAM por perfil
C) Usuários do IAM criados pelo backend, com política de senhas da conta
D) O IAM Identity Center, com os clientes cadastrados no diretório interno

## 69 (marque 1)
Um aplicativo já autentica usuários em um provedor OIDC próprio. Agora ele precisa enviar fotos direto do celular para um prefixo do S3 exclusivo de cada usuário, com credenciais temporárias da AWS e sem passar pelo backend. O que usar?
A) Um grupo de usuários do Amazon Cognito, com o bucket configurado para aceitar tokens JWT
B) Uma chave de acesso do IAM embutida no aplicativo, com permissão só de gravação no bucket
C) Um bucket com gravação pública, com nomes de prefixo aleatórios para cada usuário
D) Um banco de identidades do Amazon Cognito, com uma função que use o ID do usuário no prefixo

## 70 (marque 1)
Uma aplicação acessa um banco Aurora com usuário e senha. A norma exige troca automática da senha a cada 30 dias, sem indisponibilidade e sem guardar a senha no código. Qual solução tem o menor esforço?
A) Um arquivo cifrado no S3, substituído por uma função Lambda agendada pelo EventBridge
B) Systems Manager Parameter Store, com um parâmetro `SecureString` trocado a cada 30 dias
C) AWS Secrets Manager, com rotação automática do segredo a cada 30 dias
D) Variáveis de ambiente cifradas com KMS, atualizadas por uma nova implantação mensal

## 71 (marque 1)
Uma equipe tem 40 parâmetros de configuração por ambiente e algumas chaves de licença que precisam ficar cifradas. Os valores raramente mudam, não exigem rotação automática, e o orçamento é mínimo. O que usar?
A) Variáveis de ambiente em texto simples na definição de cada serviço
B) Secrets Manager, com um segredo para cada parâmetro de cada ambiente
C) Parameter Store no nível padrão, com `SecureString` para as chaves de licença
D) Uma tabela do DynamoDB com criptografia e um item para cada parâmetro

## 72 (marque 1)
A empresa quer detectar automaticamente instâncias EC2 que se comunicam com servidores de mineração de criptomoedas e credenciais do IAM usadas de forma anômala, sem instalar agentes nem configurar a coleta de logs. O que ativar?
A) Amazon Macie
B) AWS Config
C) Amazon Inspector
D) Amazon GuardDuty

## 73 (marque 1)
A equipe precisa saber continuamente quais instâncias EC2, imagens no Amazon ECR e funções Lambda têm pacotes com vulnerabilidades conhecidas (CVEs), com prioridade de correção. Qual serviço usar?
A) Systems Manager Patch Manager, com uma linha de base para cada sistema
B) AWS Trusted Advisor, com as verificações de segurança do plano de suporte
C) Amazon GuardDuty, com o monitoramento de runtime ativado nas instâncias
D) Amazon Inspector, com a varredura ativada para os três tipos de recurso

## 74 (marque 1)
Uma empresa tem centenas de buckets e não sabe quais guardam CPFs, cartões de crédito ou outros dados pessoais. Ela precisa descobrir e classificar isso para atender à LGPD, com pouco esforço. O que usar?
A) Amazon Macie, com a descoberta automatizada de dados sensíveis
B) AWS Config, com regras que verifiquem as tags de classificação dos buckets
C) S3 Storage Lens, com métricas avançadas e recomendações para toda a organização
D) Amazon Athena, com expressões regulares sobre todos os objetos dos buckets

## 75 (marque 1)
A segurança recebe alertas separados de GuardDuty, Inspector e Macie em 50 contas. Ela quer uma visão única, com achados em formato padronizado e pontuação de aderência a padrões como o CIS AWS Foundations. O que usar?
A) AWS Security Hub, com agregação entre contas e regiões e os padrões ativados
B) Amazon EventBridge, com um barramento central que receba os eventos das contas
C) AWS Trusted Advisor, com a visão da organização e relatório por conta
D) Amazon Detective, com um grafo de comportamento que reúna as 50 contas

## 76 (marque 1)
O GuardDuty apontou que uma função do IAM fez chamadas incomuns. Os analistas querem entender a sequência de eventos, os endereços envolvidos e os recursos relacionados ao longo de semanas, sem montar consultas sobre logs. Qual serviço apoia essa investigação?
A) Amazon Athena
B) Amazon Macie
C) AWS Artifact
D) Amazon Detective

## 77 (marque 2)
Clientes enviam documentos para um bucket do S3, de onde outra aplicação os consome. É preciso verificar cada arquivo novo contra malware e impedir a leitura até o resultado ser limpo, sem administrar infraestrutura de antivírus. Quais ações atendem? Escolha duas.
A) Ativar a descoberta automatizada do Amazon Macie, com alertas para a equipe
B) Negar na política do bucket a leitura de objetos sem a tag de resultado limpo
C) Ativar a varredura contínua do Amazon Inspector no bucket de entrada
D) Ativar o Object Lock no bucket, com retenção de um dia para cada objeto
E) Ativar a proteção contra malware para S3 do GuardDuty, com marcação dos objetos

## 78 (marque 1)
Uma empresa precisa inspecionar todo o tráfego de várias VPCs com appliances virtuais de firewall de um fornecedor específico, com escala horizontal, verificação de integridade e sem alterar os pacotes originais. O que colocar na frente dos appliances?
A) Um Application Load Balancer, com regras por nome de host
B) Um AWS Network Firewall, com regras exportadas do fornecedor
C) Um Gateway Load Balancer, com endpoints nas VPCs de origem
D) Um Network Load Balancer, com um listener TCP para cada porta usada

## 79 (marque 1)
Uma API REST no API Gateway deve aceitar tokens em formato próprio, emitidos por um sistema legado, e decidir o acesso por meio de uma consulta a um banco de permissões. O que usar para autorizar as chamadas?
A) Um autorizador Lambda, com cache do resultado
B) Uma chave de API exigida em cada método da API
C) Um autorizador de grupo de usuários do Cognito
D) A autorização do IAM com assinatura SigV4

## 80 (marque 2)
Uma API REST interna no API Gateway só pode ser chamada por aplicações de uma VPC específica e não deve ser alcançável pela internet. Quais configurações são necessárias? Escolha duas.
A) Criar a API com endpoint privado e um endpoint de interface `execute-api` na VPC
B) Anexar à API uma política de recurso que aceite só o endpoint daquela VPC
C) Associar à API uma web ACL do WAF que aceite só os IPs da empresa
D) Criar a API com endpoint regional e liberar só o bloco CIDR privado da VPC
E) Criar um VPC link da API para as sub-redes das aplicações

## 81 (marque 1)
Uma ferramenta interna antiga, sem suporte a login único, está atrás de um Application Load Balancer com HTTPS. A empresa quer exigir login no provedor OIDC corporativo antes de qualquer acesso, sem alterar o código. O que fazer?
A) Adicionar ao listener um certificado de cliente emitido para cada funcionário
B) Colocar os servidores em um grupo de segurança que aceite só o IP do escritório
C) Adicionar ao listener uma regra com a ação `authenticate-oidc` antes do encaminhamento
D) Trocar o balanceador por um Network Load Balancer com listener TLS

## 82 (marque 1)
Parceiros de um banco chamam uma aplicação atrás de um Application Load Balancer. A regulação exige que cada parceiro prove a identidade com um certificado X.509 emitido por uma autoridade certificadora aprovada. O que configurar?
A) Uma web ACL com um conjunto de IPs para cada parceiro e bloqueio dos demais endereços
B) TLS mútuo no listener HTTPS, com um repositório de confiança que contenha a autoridade aprovada
C) Um certificado da autoridade aprovada em cada alvo, com HTTPS entre o balanceador e os alvos
D) Uma política de segurança TLS 1.3 no listener HTTPS, com um certificado do ACM por parceiro

## 83 (marque 1)
Um portal protegido pelo AWS WAF sofre tentativas automatizadas de login com pares de usuário e senha vazados de outros sites, vindas de milhares de IPs com poucas tentativas cada. Qual recurso do WAF é o mais adequado?
A) Grupo gerenciado de regras contra injeção de SQL, aplicado à página de login
B) Grupo gerenciado de prevenção de invasão de contas (ATP), aplicado à página de login
C) Correspondência geográfica, com bloqueio dos países sem clientes cadastrados
D) Regra baseada em taxa, com limite de requisições por IP na página de login

## 84 (marque 2)
Funções Lambda acessam um banco RDS para MySQL. A segurança quer eliminar a senha do banco e usar credenciais de curta duração controladas pelo IAM. O volume de conexões novas é baixo. Quais ações são necessárias? Escolha duas.
A) Conceder `AmazonRDSFullAccess` à função de execução das funções Lambda
B) Conceder `rds-db:connect` à função de execução das funções Lambda
C) Guardar a senha no Secrets Manager e ativar a rotação diária
D) Associar às funções Lambda um perfil de instância com acesso ao RDS
E) Ativar a autenticação do IAM no banco e criar um usuário que a utilize

## 85 (marque 1)
Uma empresa quer impedir que qualquer VPC de uma conta receba tráfego da internet na região, mesmo que alguém crie um gateway de internet e regras permissivas. As saídas por gateways NAT devem continuar. O que ativar?
A) ACL de rede padrão com negação de toda a entrada
B) Regra do AWS Config que aponte gateways de internet
C) VPC Block Public Access no modo somente entrada
D) VPC Block Public Access no modo bidirecional

## 86 (marque 1)
Uma instância não responde a conexões na porta 8443 vindas de outra sub-rede. A equipe quer saber se o tráfego chega à interface e se está sendo aceito ou rejeitado pelos filtros da VPC, sem capturar o conteúdo dos pacotes. O que usar?
A) Espelhamento de tráfego da VPC para uma instância de análise
B) Logs de fluxo da VPC na interface de rede da instância
C) Histórico de eventos do CloudTrail da região da instância
D) Métricas `NetworkIn` e `NetworkOut` da instância no CloudWatch

## 87 (marque 2)
Uma função Lambda precisa consultar um banco RDS em sub-redes privadas, sem acesso público, e também chamar uma API de terceiros na internet. Quais configurações são necessárias? Escolha duas.
A) Ter uma rota das sub-redes da função para um gateway NAT
B) Conectar a função às sub-redes privadas e liberar o grupo de segurança dela no do banco
C) Conectar a função às sub-redes públicas, com rota para o gateway de internet
D) Tornar o banco público e liberar os intervalos de IP do Lambda
E) Criar um endpoint de interface para o Lambda dentro da VPC

## 88 (marque 1)
Um órgão regulador exige que um sistema de detecção de intrusão de terceiros analise o conteúdo completo dos pacotes de instâncias EC2 críticas, fora do caminho do tráfego e sem agentes nelas. O que usar?
A) Logs de acesso do balanceador, enviados ao sistema de detecção
B) Espelhamento de tráfego da VPC, com destino ao sistema de detecção
C) AWS Network Firewall, com regras de alerta e registro no S3
D) Logs de fluxo da VPC, com envio contínuo ao sistema de detecção

## 89 (marque 1)
Um Transit Gateway liga as VPCs de produção, de desenvolvimento e de serviços compartilhados. Produção e desenvolvimento devem alcançar os serviços compartilhados, mas nunca uma à outra. O que configurar?
A) Uma única tabela de rotas no Transit Gateway, com ACLs que neguem o bloco do outro ambiente
B) Emparelhamento direto entre as três VPCs, sem o Transit Gateway
C) Tabelas de rotas separadas no Transit Gateway, com propagação só das rotas necessárias
D) Dois Transit Gateways, com emparelhamento entre produção e desenvolvimento

## 90 (marque 2)
Um arquiteto desenha uma aplicação pública de três camadas: balanceador, servidores de aplicação e banco de dados. O objetivo é expor o mínimo à internet. Quais decisões são adequadas? Escolha duas.
A) Usar uma única sub-rede privada para as três camadas
B) Colocar só o balanceador em sub-redes públicas
C) Aceitar nos servidores apenas o grupo de segurança do balanceador
D) Colocar os servidores em sub-redes públicas, com IP elástico
E) Aceitar no banco a porta do mecanismo a partir de `0.0.0.0/0`

## 91 (marque 1)
Um hospital guarda exames no S3 com a criptografia padrão. A auditoria agora exige controlar quem pode usar a chave de criptografia, separadamente do acesso ao bucket, e registrar cada uso dela. O que configurar?
A) SSE-C com a chave guardada pela própria aplicação
B) SSE-S3 com os logs de acesso do servidor ativados
C) SSE-KMS com uma chave gerenciada pelo cliente
D) SSE-KMS com a chave gerenciada pela AWS `aws/s3`

## 92 (marque 1)
Uma instituição financeira precisa que as chaves fiquem em módulos de hardware dedicados só a ela, sob controle exclusivo dela, mas quer continuar usando a criptografia integrada do EBS e do S3 por meio do KMS. O que implantar?
A) Uma chave do KMS gerenciada pelo cliente, com o material de chave gerado pelo próprio KMS
B) Um armazenamento de chaves personalizado do KMS com um cluster do AWS CloudHSM
C) Um cluster do AWS CloudHSM usado diretamente pela aplicação, sem ligação com o KMS
D) Uma chave do KMS com várias regiões, replicada em uma conta dedicada à segurança

## 93 (marque 1)
Uma norma obriga a empresa a gerar o material das chaves no próprio HSM local e a poder removê-lo da AWS a qualquer momento, com efeito imediato. A empresa quer usar o KMS sem operar um cluster de HSM na nuvem. O que fazer?
A) Criar uma chave do KMS com material gerado pela AWS e agendar a exclusão quando for preciso
B) Criar uma chave do KMS com material importado e excluir esse material quando for preciso
C) Usar as chaves gerenciadas pela AWS e desativar o serviço que as utiliza
D) Criar uma chave em um armazenamento personalizado ligado ao AWS CloudHSM

## 94 (marque 1)
Uma política interna exige trocar o material das chaves simétricas do KMS a cada 180 dias, sem mudar o código das aplicações e sem recifrar os dados antigos. As chaves são gerenciadas pelo cliente. O que fazer?
A) Ativar a rotação automática com período personalizado de 180 dias
B) Agendar uma função Lambda que troque a política das chaves a cada 180 dias
C) Trocar para chaves gerenciadas pela AWS, que são rotacionadas pelo serviço
D) Criar uma chave nova a cada 180 dias e excluir imediatamente a anterior

## 95 (marque 2)
Uma empresa precisa compartilhar um snapshot cifrado do EBS com outra conta. O snapshot usa a chave gerenciada pela AWS `aws/ebs`, e o compartilhamento falha. O que fazer? Escolha duas.
A) Copiar o snapshot sem criptografia e compartilhar a cópia resultante
B) Autorizar a conta de destino na política da chave gerenciada pelo cliente
C) Tornar o snapshot público por alguns minutos, até a outra conta copiá-lo
D) Copiar o snapshot, cifrando a cópia com uma chave gerenciada pelo cliente
E) Autorizar a conta de destino na política da chave `aws/ebs`

## 96 (marque 1)
Um banco RDS para PostgreSQL em produção foi criado sem criptografia em repouso, e a auditoria exige que ela seja ativada. Uma curta janela de manutenção está disponível. Como fazer?
A) Criar um snapshot, copiá-lo com criptografia e restaurar uma nova instância a partir da cópia
B) Modificar a instância, ativar a criptografia e aplicar a mudança na janela de manutenção
C) Ativar Multi-AZ com criptografia na instância em espera e forçar um failover
D) Criar diretamente um snapshot cifrado da instância e restaurá-lo por cima da instância atual

## 97 (marque 1)
Uma auditoria encontrou volumes do EBS criados sem criptografia por várias equipes. A empresa quer que todo volume novo de uma conta seja cifrado, mesmo que quem o cria não informe nada. Qual é a forma mais simples?
A) Ativar a criptografia do EBS por padrão em cada região usada
B) Exigir na documentação interna o uso de AMIs com snapshots cifrados
C) Criar uma chave do KMS e marcar todos os volumes com o ARN dela
D) Criar uma regra do AWS Config que aponte volumes sem criptografia

## 98 (marque 1)
Uma corretora deve guardar registros de operações por 6 anos em formato que ninguém consiga apagar ou sobrescrever, nem mesmo o usuário raiz da conta. Os arquivos ficam no S3. O que configurar?
A) S3 Object Lock em modo de conformidade, com retenção de 6 anos
B) Regra de ciclo de vida que expire os objetos somente após 6 anos
C) Versionamento com MFA para exclusão, habilitado pelo usuário raiz
D) S3 Object Lock em modo de governança, com retenção de 6 anos

## 99 (marque 1)
O jurídico pediu a preservação de alguns objetos do S3 ligados a um processo, sem data para terminar. O bucket já tem Object Lock ativado, e a proteção deve poder ser retirada por pessoas autorizadas quando o caso acabar. O que aplicar?
A) Regra de ciclo de vida para o S3 Glacier Deep Archive
B) Replicação dos objetos para um bucket de outra região
C) Período de retenção de 10 anos em modo de conformidade
D) Retenção legal (legal hold) nos objetos envolvidos

## 100 (marque 2)
Um bucket com contratos sofreu exclusões acidentais. A empresa quer poder recuperar objetos apagados e exigir um segundo fator para apagar versões de forma permanente. Quais configurações usar? Escolha duas.
A) Ativar o versionamento do S3 no bucket
B) Ativar o Transfer Acceleration do S3 no bucket
C) Ativar o MFA Delete com as credenciais do usuário raiz
D) Ativar os logs de acesso do servidor do S3 no bucket
E) Ativar o Intelligent-Tiering do S3 para os contratos

## 101 (marque 1)
Uma política de segurança determina que nenhum objeto de um bucket do S3 seja lido ou gravado por HTTP sem TLS. Alguns clientes antigos ainda usam `http://`. Como impor a regra no próprio bucket?
A) Criptografia padrão do bucket com SSE-KMS e uma chave gerenciada pelo cliente
B) Política de bucket com `Allow` para `s3:*` quando `aws:SecureTransport` for `true`
C) Política de bucket com `Deny` para `s3:*` quando `aws:SecureTransport` for `false`
D) Block Public Access ativado no bucket e na conta, com as quatro opções marcadas

## 102 (marque 1)
Um data lake no S3 usa SSE-KMS com chave gerenciada pelo cliente e recebe milhões de objetos por dia. A fatura do KMS disparou por causa do volume de requisições. A empresa precisa manter a mesma chave e o controle sobre ela. O que fazer?
A) Ativar a S3 Bucket Key no bucket
B) Criar uma chave do KMS para cada prefixo do bucket
C) Pedir aumento da cota de requisições do KMS na região
D) Trocar a criptografia do bucket para SSE-S3

## 103 (marque 1)
Depois de um ataque de ransomware em uma empresa parceira, a direção quer que os backups no AWS Backup não possam ser apagados antes do prazo por ninguém, nem por administradores com credenciais roubadas. O que configurar no cofre existente?
A) AWS Backup Vault Lock em modo de conformidade, com retenção mínima definida
B) Uma chave do KMS exclusiva para o cofre, com rotação automática do material todos os anos
C) Uma política de acesso no cofre que negue `backup:DeleteRecoveryPoint` a todos os usuários
D) AWS Backup Vault Lock em modo de governança, com retenção mínima definida

## 104 (marque 1)
Uma empresa quer que os backups sobrevivam ao comprometimento total da conta de produção e possam ser restaurados rapidamente a partir de uma conta de recuperação limpa. Tudo deve ser imutável e gerenciado pelo AWS Backup. O que usar?
A) Um cofre logicamente isolado (air-gapped), compartilhado com a conta de recuperação
B) Snapshots manuais compartilhados com a conta de recuperação a cada semana
C) Um cofre padrão na conta de produção, com política que negue exclusões
D) Um cofre padrão na conta de produção, com cópia para outra região da mesma conta

## 105 (marque 1)
Certificados TLS de um site atrás de um Application Load Balancer venceram duas vezes porque a renovação era manual. O domínio está no Route 53. Qual solução elimina a renovação manual com o menor custo?
A) Certificado público do ACM com validação por e-mail, associado ao listener do balanceador
B) Certificado privado do AWS Private CA, com renovação gerenciada pelo ACM
C) Certificado de terceiros importado para o ACM, com alarme antes do vencimento
D) Certificado público do ACM com validação por DNS, associado ao listener do balanceador

## 106 (marque 1)
Uma equipe em São Paulo emitiu no ACM, em `sa-east-1`, um certificado para usar em uma distribuição do CloudFront com domínio próprio. O certificado não aparece na lista da distribuição. O que fazer?
A) Trocar a origem da distribuição por um recurso em `sa-east-1`
B) Solicitar o certificado no ACM da região `us-east-1`
C) Copiar o certificado de `sa-east-1` para `us-east-1` pelo AWS RAM
D) Solicitar o certificado no ACM de cada região com ponto de presença

## 107 (marque 1)
Uma empresa precisa emitir certificados para centenas de serviços internos com nomes como `pedidos.interno`, usados com TLS entre microsserviços. Os certificados não devem ser de confiança pública, e a empresa não quer operar a própria infraestrutura de chaves. O que usar?
A) Um cluster do AWS CloudHSM com um software de autoridade instalado no EC2
B) Certificados públicos do ACM, com validação por DNS em zona privada
C) Certificados autoassinados, gerados em cada serviço na inicialização
D) AWS Private Certificate Authority, com a emissão integrada ao ACM

## 108 (marque 1)
Uma aplicação cifra dados no lado do cliente com o KMS em `us-east-1` e os replica para `eu-west-1`. No desastre, a segunda região deve decifrar os dados localmente, sem chamar a primeira e sem recifrar nada. O que usar?
A) Uma chave multirregional do KMS, com réplica em `eu-west-1`
B) Duas chaves independentes do KMS com o mesmo alias em cada região
C) Uma chave gerenciada pela AWS, que é compartilhada entre as regiões
D) Uma chave regional do KMS em `us-east-1`, com acesso dado a `eu-west-1`

## 109 (marque 1)
A equipe acredita que uma chave do KMS gerenciada pelo cliente não é mais usada e quer se livrar dela. Se estiver errada, os dados cifrados ficarão ilegíveis para sempre. Qual é a abordagem mais segura?
A) Agendar a exclusão com o prazo mínimo de 7 dias e restaurar a chave se surgir algum erro
B) Ativar a rotação automática da chave e excluir somente os materiais antigos após um ano
C) Desativar a chave, observar tentativas de uso no CloudTrail e só depois agendar a exclusão
D) Remover o alias da chave, esperar 30 dias e pedir ao suporte da AWS que faça a exclusão

## 110 (marque 1)
Analistas consultam tabelas de um data lake no S3 pelo Amazon Athena. O grupo de marketing não pode ver a coluna `cpf` nem linhas de clientes de outros países, e a empresa quer gerenciar isso de forma central. O que usar?
A) Políticas de bucket do S3, com negação para os objetos que contêm CPFs
B) Grupos de trabalho do Athena, com local de resultados separado por equipe
C) Uma cópia do data lake sem a coluna, gerada todas as noites por um trabalho do Glue
D) AWS Lake Formation, com filtros de dados por coluna e por linha

## 111 (marque 1)
Um formulário de pagamento passa pelo CloudFront e por vários serviços internos até chegar ao processador de cartões. Só esse último serviço pode ler o número do cartão, embora todos usem HTTPS. O que aplicar?
A) HTTPS obrigatório entre o CloudFront e a origem, com TLS 1.3 em todos os serviços internos
B) SSE-KMS no banco do processador, com uma chave que só ele possa usar para decifrar
C) URLs assinadas do CloudFront para o envio do formulário, com validade de poucos minutos
D) Criptografia em nível de campo do CloudFront com a chave pública do processador

## 112 (marque 1)
Uma empresa deve guardar notas fiscais por 7 anos e apagá-las depois disso. Após 90 dias elas quase nunca são lidas, e uma recuperação em até 48 horas é aceitável. Qual configuração do S3 atende com o menor custo?
A) Intelligent-Tiering desde o primeiro dia, com expiração após 7 anos
B) Ciclo de vida que mova para o Glacier Instant Retrieval após 90 dias e expire após 7 anos
C) Ciclo de vida que mova para o Standard-IA após 90 dias, com exclusão manual após 7 anos
D) Ciclo de vida que mova para o Glacier Deep Archive após 90 dias e expire após 7 anos

## 113 (marque 2)
A auditoria exige um registro das chamadas de API de todas as contas da organização, guardado em uma conta separada, com prova de que os arquivos não foram alterados depois de entregues. Quais ações atendem? Escolha duas.
A) Ativar a validação de integridade dos arquivos de log na trilha
B) Criar uma trilha da organização no CloudTrail que entregue em um bucket da conta de logs
C) Ativar a criptografia SSE-KMS nos arquivos de log da trilha
D) Exportar todo mês o histórico de eventos do CloudTrail de cada conta
E) Criar em cada conta uma trilha própria, com um bucket na mesma conta

## 114 (marque 1)
Uma investigação precisa saber quem leu objetos específicos de um bucket do S3. A trilha do CloudTrail da conta existe desde o início, com a configuração padrão, mas não mostra as leituras. O que fazer para registrá-las daqui em diante?
A) Ativar eventos de gerenciamento de leitura e gravação na trilha da conta
B) Ativar eventos do CloudTrail Insights para a taxa de chamadas da conta
C) Ativar eventos de dados do S3 na trilha, limitados ao bucket em questão
D) Ativar as notificações de eventos do S3 para um tópico do SNS

## 115 (marque 2)
Uma empresa quer que qualquer grupo de segurança que libere a porta 22 para `0.0.0.0/0` seja identificado e corrigido automaticamente em minutos, com histórico das configurações para a auditoria. Quais ações atendem? Escolha duas.
A) Ativar no Trusted Advisor a verificação de portas com relatório semanal
B) Associar à regra uma correção automática por documento do Systems Manager
C) Ativar no Amazon Inspector a varredura de alcance de rede das instâncias
D) Ativar no AWS Config a regra gerenciada que verifica SSH irrestrito
E) Criar no CloudTrail um filtro de métricas com alarme por e-mail à equipe

## 116 (marque 1)
Um cliente pediu a uma empresa os relatórios SOC 2 e a certificação ISO 27001 da infraestrutura da AWS que ela usa. Onde obter esses documentos?
A) AWS Health Dashboard
B) AWS Security Hub
C) AWS Artifact
D) AWS Trusted Advisor

## 117 (marque 1)
Uma norma exige que documentos do S3 tenham uma cópia em outra região, em outra conta, e que uma exclusão feita na origem não apague a cópia. O que configurar?
A) Replicação na mesma região para um bucket de outra conta, com troca do dono dos objetos
B) Ponto de acesso multirregional do S3, com um bucket de cada região na mesma conta
C) Replicação entre regiões para um bucket de outra conta, sem replicar marcadores de exclusão
D) Sincronização diária com `aws s3 sync` e a opção `--delete` para um bucket de outra região

## 118 (marque 2)
Um sistema de arquivos do Amazon EFS, já em uso e sem criptografia, precisa passar a ter dados cifrados em repouso e em trânsito. Quais ações são necessárias? Escolha duas.
A) Editar o sistema de arquivos atual e ativar a criptografia com o KMS
B) Criar um novo sistema de arquivos cifrado e migrar os dados para ele
C) Associar um certificado do ACM ao destino de montagem de cada zona
D) Montar o sistema com o auxiliar `amazon-efs-utils` e a opção `tls`
E) Ativar a criptografia do EBS por padrão na região dos clientes

## 119 (marque 1)
Uma empresa quer garantir que nenhum bucket de uma conta fique público, atual ou futuro, mesmo que alguém publique uma ACL ou uma política permissiva por engano. Qual é a forma mais simples?
A) Ativar as quatro opções do Block Public Access do S3 no nível da conta
B) Ativar a criptografia SSE-KMS por padrão em todos os buckets da conta
C) Ativar um trabalho diário do Macie para listar os buckets com dados sensíveis
D) Ativar o versionamento e os logs de acesso em cada bucket da conta

## 120 (marque 1)
Uma chave do KMS deve ser usada pela função `app-dados` somente por meio do Amazon S3 da região, e nunca em chamadas diretas de `Decrypt` à API do KMS. Como impor isso na política da chave?
A) Permitir o uso para o serviço `s3.amazonaws.com` no elemento `Principal`
B) Permitir o uso com a condição `aws:SourceIp` igual aos endereços do S3 na região
C) Permitir o uso com a condição `kms:ViaService` igual a `s3.REGIAO.amazonaws.com`
D) Permitir o uso com a condição `kms:CallerAccount` igual ao ID da conta da função