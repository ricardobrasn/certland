## 1 (marque 1)
Um aplicativo móvel com 2 milhões de usuários envia fotos direto para um bucket S3, sem servidor intermediário. O login já é feito em um user pool do Amazon Cognito. Cada usuário só pode ler e gravar no próprio prefixo, e nenhuma credencial de longa duração pode existir no aplicativo. O que implementar?
A) A assinatura das requisições ao S3 com o token de acesso emitido pelo user pool, validado pela política do bucket
B) Um identity pool que troque o token por credenciais temporárias, com a variável do `sub` na política do papel
C) Um grupo do user pool por cliente, com uma política de bucket que cite o nome do grupo como entidade principal
D) Um usuário do IAM por cliente, criado no cadastro, com a chave de acesso guardada no armazenamento seguro do aparelho

## 2 (marque 1)
Doze sistemas de parceiros chamam uma API HTTP do Amazon API Gateway durante a madrugada, sem nenhuma pessoa envolvida. Cada parceiro deve receber tokens de curta duração, válidos só para as operações contratadas, como `pedidos/ler`. A equipe quer usar o Amazon Cognito e escrever o mínimo de código. Qual desenho atende?
A) Fluxo de código de autorização com PKCE, com um usuário de serviço por parceiro e escopos exigidos no autorizador JWT
B) Fluxo de credenciais de cliente do OAuth 2.0, com um app client por parceiro e escopos exigidos no autorizador JWT
C) Um identity pool com acesso não autenticado e um papel do IAM que libere as rotas contratadas
D) Chaves de API com planos de uso por parceiro, distribuídas pelo portal e renovadas uma vez por ano

## 3 (marque 1)
Um SaaS guarda os dados de 5.000 clientes em um único bucket S3, um prefixo por cliente. Uma função comum atende todos e, por segurança, cada requisição deve operar com credenciais que alcancem só o prefixo do cliente atual. Criar um papel do IAM por cliente está fora de questão. O que fazer?
A) Criar um S3 Access Point por cliente e chamar cada um com o papel que a função já possui
B) Anexar ao papel da função uma permissions boundary que é reescrita com o prefixo a cada requisição
C) Chamar `AssumeRole` a cada requisição, passando uma política de sessão restrita ao prefixo
D) Validar o prefixo no código da função e manter o papel com acesso ao bucket inteiro

## 4 (marque 1)
A segurança de uma organização com 220 contas quer saber, de forma contínua, quais buckets, papéis e chaves do KMS podem ser acessados por alguém de fora da organização. Compartilhamentos entre contas internas são normais e não devem gerar alerta. O que configurar?
A) Um analisador de acesso externo do IAM Access Analyzer, com a organização como zona de confiança
B) Um analisador de acesso externo em cada conta, com a própria conta como zona de confiança
C) Um analisador de acesso não utilizado, com a organização como escopo e janela de 90 dias
D) O relatório de credenciais do IAM coletado de cada conta e consolidado em um bucket central

## 5 (marque 1)
Desenvolvedores alteram políticas do IAM por pull request. Já houve casos em que uma mudança pequena ampliou o acesso além do que a revisão percebeu. A empresa quer que o pipeline falhe automaticamente sempre que a nova versão conceder mais do que a versão de referência. O que usar?
A) A geração de políticas do IAM Access Analyzer a partir da atividade registrada no CloudTrail
B) A verificação `CheckNoNewAccess` do IAM Access Analyzer entre as duas versões
C) O simulador de políticas do IAM, executado no pipeline com uma lista fixa das ações mais sensíveis
D) A validação de políticas do IAM Access Analyzer, que aponta erros de sintaxe e avisos de segurança

## 6 (marque 1)
Um serviço em um cluster do EKS da conta A usa EKS Pod Identity e agora precisa gravar em uma tabela do DynamoDB da conta B. A equipe não quer alterar o código para chamar `AssumeRole` nem criar provedores OIDC na conta B. Como configurar?
A) Trocar o papel da associação por outro criado diretamente na conta B, com acesso à tabela
B) Compartilhar a tabela do DynamoDB com a conta A pelo AWS Resource Access Manager
C) Informar na associação um papel de destino da conta B que confie no papel do Pod Identity
D) Copiar chaves de acesso de um usuário da conta B para um secret do Kubernetes montado no pod

## 7 (marque 2)
Toda a empresa entra na AWS pelo IAM Identity Center, ligado a um provedor de identidade externo. O comitê de risco pergunta como a equipe de operações acessaria as contas críticas se o Identity Center ficasse indisponível, com o provedor externo ainda funcionando. Quais medidas compõem um plano adequado? Escolha duas.
A) Ensaiar o acesso de emergência periodicamente e gerar alerta a cada uso desses papéis
B) Planejar a criação dos papéis de emergência somente quando a indisponibilidade for confirmada
C) Preparar antes a federação SAML direta do provedor externo com papéis de emergência nas contas críticas
D) Aumentar para 12 horas a duração da sessão de todos os conjuntos de permissões
E) Distribuir chaves de acesso de administrador aos plantonistas, guardadas em arquivos locais

## 8 (marque 1)
Analistas entram no Amazon QuickSight pelo IAM Identity Center e consultam o Amazon Redshift. Hoje o banco enxerga um único usuário de serviço, então não é possível conceder acesso por pessoa nem auditar quem viu cada dado. A empresa quer usar os grupos corporativos nas permissões do Redshift. O que adotar?
A) A federação SAML direta do provedor corporativo com o Redshift, mantendo o usuário de serviço no QuickSight
B) Um papel do IAM por departamento, escolhido no QuickSight conforme o painel aberto pelo analista
C) Um usuário local do Redshift por analista, com a senha guardada no AWS Secrets Manager e rotação mensal
D) A propagação de identidade confiável entre o QuickSight e o Redshift, com o Identity Center

## 9 (marque 1)
Um processo no Amazon EC2 usa o papel da instância para assumir um papel em outra conta e copiar dados por seis horas. O papel de destino aceita sessões de até 12 horas, mas a chamada a `AssumeRole` com seis horas falha, e com uma hora o processo morre no meio. Qual é a correção adequada?
A) Usar o provedor de credenciais do SDK que repete o `AssumeRole` antes de cada expiração
B) Pedir aumento da cota de duração de sessão do AWS STS na conta de destino pelo Service Quotas
C) Aumentar o valor de `MaxSessionDuration` também no papel da instância, para que os dois limites fiquem iguais
D) Criar um usuário do IAM na conta de destino e usar sua chave de acesso durante a cópia

## 10 (marque 1)
Funções Lambda enviam dados a um serviço de armazenamento de outro provedor de nuvem usando uma chave guardada no Secrets Manager. O provedor aceita federação OpenID Connect. A segurança quer eliminar a chave de longa duração sem hospedar um servidor de identidade. Qual solução atende?
A) Um provedor de identidade OIDC no IAM que aponte para o emissor do outro provedor de nuvem
B) O IAM Roles Anywhere, com um certificado instalado em cada função e o outro provedor como âncora de confiança
C) A rotação automática diária da chave do outro provedor no Secrets Manager, por uma função dedicada
D) A federação de identidade de saída do IAM, com tokens obtidos por `GetWebIdentityToken`

## 11 (marque 1)
Um bucket central recebe logs entregues por serviços da AWS em nome de 150 contas da mesma organização. A política atual libera o serviço para gravar sem nenhuma condição, e um auditor alerta que uma conta estranha poderia configurar o serviço para gravar nesse bucket. Como corrigir com a menor manutenção?
A) Exigir `aws:SourceOrgID` igual ao identificador da organização na permissão do serviço
B) Exigir `sts:ExternalId` com um valor secreto combinado entre as contas e o serviço de logs
C) Listar as 150 contas em `aws:SourceAccount` e atualizar a política a cada conta criada
D) Exigir `aws:PrincipalOrgID` igual ao identificador da organização na permissão do serviço

## 12 (marque 1)
Uma loja virtual autentica clientes em um user pool do Amazon Cognito no plano Essentials. Nas últimas semanas, invasores entraram em contas com senhas vazadas de outros sites. A empresa quer recusar senhas comprometidas e exigir um segundo fator só quando o acesso parecer arriscado. O que fazer com o menor esforço?
A) Migrar o user pool para o plano Plus e ativar a proteção contra ameaças com respostas automáticas
B) Exigir MFA por aplicativo autenticador de todos os clientes, em todos os acessos, mantendo o plano atual
C) Colocar o AWS WAF na frente do user pool com uma regra de limite de requisições por endereço IP
D) Criar um gatilho do Lambda de pré-autenticação que compare cada senha com uma lista pública de vazamentos

## 13 (marque 1)
Um sistema interno antigo roda em instâncias EC2 atrás de um Application Load Balancer e não tem tela de login. O fornecedor não altera mais o código, mas a aplicação sabe ler o nome do usuário em um cabeçalho HTTP. A empresa precisa exigir o login corporativo, que fala OpenID Connect. Qual é a solução mais simples?
A) O TLS mútuo no ouvinte do balanceador, com certificados emitidos para cada funcionário
B) Um proxy reverso de código aberto em contêineres, entre o balanceador e a aplicação, com o módulo OIDC
C) Uma distribuição do CloudFront com função de borda que redireciona ao provedor e grava o cookie de sessão
D) A ação de autenticação OIDC em uma regra do ouvinte HTTPS do balanceador

## 14 (marque 2)
Um teste de invasão mostrou que credenciais temporárias copiadas de uma instância EC2 funcionam a partir de um notebook na internet para ler buckets da empresa. A organização tem centenas de VPCs, todas com endpoints do S3, e usa logs entregues por serviços da AWS. Quais elementos deve ter a política de controle de recursos (RCP) para o S3? Escolha duas.
A) Negar o acesso quando `aws:VpceOrgID` não for o da organização e a origem não for um IP corporativo
B) Permitir o acesso listando o identificador de cada VPC em `aws:SourceVpc`
C) Negar o acesso quando `aws:PrincipalOrgID` não for o identificador da organização
D) Negar o acesso quando `aws:SecureTransport` for falso nas requisições ao bucket
E) Excluir da negação as chamadas feitas por serviços da AWS, com `aws:PrincipalIsAWSService`

## 15 (marque 1)
Uma norma interna determina que o material das chaves usadas por buckets S3, volumes EBS e bancos RDS seja trocado a cada 180 dias. A empresa usa chaves simétricas do KMS gerenciadas pelo cliente, com material gerado pela AWS. As aplicações não podem mudar nem os dados ser recriptografados. O que fazer?
A) Importar material próprio a cada 180 dias e apagar o material anterior logo depois
B) Criar uma chave nova a cada 180 dias, apontar o alias para ela e agendar a exclusão da chave anterior
C) Trocar para as chaves gerenciadas pela AWS, que fazem a rotação do material sem configuração
D) Ativar a rotação automática com período de 180 dias em cada chave

## 16 (marque 1)
Um contrato exige que o cliente gere o material da chave no próprio data center, mantenha uma cópia e consiga tornar os dados na AWS ilegíveis em minutos, sem período de espera. Os dados ficam em serviços integrados ao AWS KMS. A equipe não quer operar HSMs na AWS nem um proxy. O que recomendar?
A) Uma chave do KMS com material gerado pela AWS e exclusão agendada com o menor prazo permitido
B) Uma chave em um repositório externo do KMS, ligada ao gerenciador do data center por um proxy
C) Uma chave do KMS com origem externa, importando o material gerado pelo cliente
D) Uma chave em um repositório do CloudHSM, com material criado no cluster e usuários controlados pelo cliente

## 17 (marque 1)
Uma empresa usa certificados públicos do ACM no CloudFront e nos balanceadores. Agora precisa de um certificado publicamente confiável para servidores nginx em seu data center, e quer manter emissão e renovação centralizadas no ACM. O que fazer?
A) Emitir um certificado pela AWS Private CA e instalá-lo nos servidores do data center
B) Exportar o certificado já em uso no CloudFront, com a chave privada, e instalá-lo nos servidores
C) Solicitar um certificado público com a exportação habilitada e automatizar sua instalação a cada renovação
D) Associar o certificado do ACM aos servidores registrando-os como nós híbridos do Systems Manager

## 18 (marque 1)
Quarenta contas de uma organização precisam de certificados TLS internos para comunicação entre serviços. A segurança quer uma única hierarquia de confiança, proteção máxima para a raiz e que as equipes emitam certificados pelo ACM em suas próprias contas, sem pagar por uma autoridade em cada uma. O que desenhar?
A) Uma raiz isolada na AWS Private CA e uma autoridade subordinada compartilhada pelo AWS RAM
B) Certificados públicos do ACM solicitados por conta para nomes de domínio internos não registrados
C) Uma autoridade raiz em cada conta, com os certificados raiz distribuídos aos servidores por StackSets
D) Uma autoridade raiz compartilhada com todas as contas, que emite diretamente os certificados dos serviços

## 19 (marque 1)
O site de uma empresa ficou fora do ar porque um certificado do ACM expirou no Application Load Balancer. A validação usava mensagens enviadas a uma caixa de e-mail que ninguém lê. O DNS está no Amazon Route 53. Como evitar que isso se repita com o menor esforço contínuo?
A) Encaminhar as mensagens de validação para a lista de distribuição da equipe de plantão
B) Usar validação por DNS e manter o registro CNAME na zona
C) Importar no ACM um certificado comprado de outra autoridade, com prazo de validade maior
D) Criar um alarme sobre `DaysToExpiry` e aprovar o e-mail quando ele disparar

## 20 (marque 1)
Uma processadora de pagamentos recebe conexões TLS em servidores próprios no EC2. A norma determina que o tráfego só seja decifrado nesses servidores e que nenhum componente intermediário tenha a chave privada. É preciso distribuir a carga entre três zonas. Qual configuração atende?
A) Um Network Load Balancer com ouvinte TLS e certificado do ACM, encaminhando em TLS aos servidores
B) Um Application Load Balancer com ouvinte HTTPS e grupo de destino também em HTTPS
C) Um Network Load Balancer com ouvinte TCP na porta 443
D) Uma distribuição do CloudFront com política de protocolo somente HTTPS até a origem

## 21 (marque 1)
Uma auditoria exige que todos os buckets S3 da organização recusem conexões sem criptografia ou com versão de TLS inferior a 1.3. São 180 contas, e as equipes administram as próprias políticas de bucket. Como garantir o requisito de forma central?
A) Uma regra do AWS Config que marque como não conforme o bucket sem a política exigida pela auditoria
B) Uma RCP que negue o acesso conforme `aws:SecureTransport` e `s3:TlsVersion`
C) Endpoints de VPC do S3 com política que só aceite requisições feitas pela porta 443
D) A criptografia padrão dos buckets com SSE-KMS, exigida por uma SCP na raiz da organização

## 22 (marque 1)
Uma tabela do DynamoDB guarda números de documentos. A política da empresa proíbe que administradores da conta, mesmo com permissão de leitura na tabela, vejam esses números. Só o serviço de cadastro pode lê-los, e a tabela já usa criptografia em repouso com chave gerenciada pelo cliente. O que adicionar?
A) A criptografia do atributo no cliente, com o AWS Database Encryption SDK e uma chave restrita ao serviço
B) Uma política baseada em recurso na tabela que negue a leitura do atributo aos administradores
C) A troca da chave da tabela por uma chave do CloudHSM, administrada pela equipe de segurança
D) O uso exclusivo do endpoint de VPC do DynamoDB, com TLS em todas as conexões da aplicação

## 23 (marque 1)
Um serviço no EC2 decifra números de cartão por alguns milissegundos para validá-los. O requisito é que nem o administrador da instância, nem um processo com acesso root, consiga ver os dados decifrados, e que a chave do KMS só funcione para a versão aprovada do código. O que usar?
A) Uma função Lambda dentro da VPC, com variáveis de ambiente criptografadas por uma chave própria
B) Uma instância dedicada com volumes EBS criptografados e acesso somente pelo Session Manager
C) AWS Nitro Enclaves, com a política da chave condicionada à medição da imagem
D) O NitroTPM com inicialização segura, para impedir que a instância carregue um sistema alterado

## 24 (marque 2)
Um hospital precisa comprovar que todo o tráfego dentro de uma VPC existente em produção é criptografado em trânsito e impedir a criação de recursos que não criptografem. Há instâncias antigas, sem criptografia nativa do Nitro, e um NAT gateway que precisa continuar. Quais ações fazem parte da solução? Escolha duas.
A) Trocar as instâncias antigas, criar a exclusão do NAT gateway e passar ao modo de aplicação
B) Ativar os controles de criptografia da VPC em modo de monitoramento e identificar o que impede a aplicação
C) Bloquear a porta 80 em todos os security groups e nas listas de controle de acesso da VPC
D) Criar uma exclusão para cada instância antiga, mantendo o tipo atual até o fim do contrato
E) Ativar diretamente o modo de aplicação na VPC atual e corrigir depois os recursos recusados

## 25 (marque 2)
Uma conta tem 300 volumes EBS sem criptografia em uso por instâncias. A nova política exige que todo volume, atual e futuro, seja criptografado com uma chave gerenciada pelo cliente. Quais ações são necessárias? Escolha duas.
A) Ativar a criptografia do EBS por padrão em cada Região usada e definir a chave do cliente
B) Criar snapshots dos volumes atuais, gerar deles volumes criptografados e fazer a substituição
C) Ativar a rotação automática da chave do cliente para que ela recriptografe os volumes atuais
D) Anexar uma SCP que negue `ec2:AttachVolume` para os 300 volumes sem criptografia
E) Ativar a criptografia nos volumes em uso com `modify-volume`, sem parar as instâncias

## 26 (marque 1)
Um banco precisa que as chaves usadas pelo S3 e pelo EBS fiquem em HSMs dedicados dentro da sua conta, com capacidade de auditar e remover o material por conta própria. As equipes devem continuar usando as integrações nativas do AWS KMS, sem mudar aplicações. O que propor?
A) Chaves multi-Região do KMS com material importado de um cluster do CloudHSM da empresa
B) A criptografia no cliente com a biblioteca PKCS#11 do CloudHSM antes de gravar no S3 e no EBS
C) Um repositório de chaves do KMS apoiado em um cluster do CloudHSM
D) Chaves do KMS gerenciadas pelo cliente com política que restrinja o uso à equipe de segurança

## 27 (marque 1)
Um portal público atrás de um Application Load Balancer trafega dados que precisam continuar sigilosos por 20 anos. A empresa quer proteger as conexões contra captura hoje e quebra futura por computador quântico, sem interromper clientes antigos que ainda usam TLS 1.2. O que mudar?
A) Ativar no grupo de destino a criptografia entre o balanceador e as instâncias da aplicação
B) Escolher no ouvinte HTTPS uma política restrita a TLS 1.3 com sigilo de encaminhamento clássico
C) Escolher no ouvinte HTTPS uma política de segurança pós-quântica que aceite TLS 1.3 e 1.2
D) Trocar o certificado do ouvinte por um com chave RSA de 4.096 bits e validade mais curta

## 28 (marque 1)
Uma empresa usa o AWS Control Tower, e todas as equipes implantam com CloudFormation. Hoje, buckets e bancos fora do padrão são detectados e corrigidos depois de criados. A empresa quer que a implantação falhe antes de o recurso ser provisionado, avaliando as propriedades declaradas no template. O que ativar?
A) Conjuntos de regras do AWS Config com remediação automática logo após cada criação
B) Controles detectivos do Control Tower nas OUs, com notificação imediata pelo Amazon SNS
C) O Amazon Inspector com verificação contínua ativada em todas as contas da organização
D) Controles proativos do Control Tower nas OUs

## 29 (marque 1)
Uma conta foi movida para uma nova OU. Desde então, até administradores com `AdministratorAccess` recebem acesso negado em todos os serviços. A OU tem uma única SCP, que permite apenas `cloudwatch:*`, e a política `FullAWSAccess` havia sido removida dela. O objetivo da equipe era somente negar a desativação do CloudTrail. O que corrigir?
A) Adicionar aos administradores uma política do IAM com permissão explícita para todos os serviços
B) Trocar a SCP da OU por uma RCP com as mesmas permissões, que não se aplica aos administradores
C) Anexar `FullAWSAccess` diretamente à conta, mantendo a OU como está, para dar prioridade à regra mais próxima
D) Reanexar `FullAWSAccess` à OU e criar uma SCP que negue as ações de desativar o CloudTrail

## 30 (marque 2)
A equipe de conformidade quer aplicar o mesmo conjunto de 35 regras do AWS Config a todas as contas da organização, inclusive às futuras, e ver em uma só tela a situação de todas as contas e Regiões. O AWS Config já está ativo em toda parte. Quais recursos atendem? Escolha duas.
A) Uma stack do CloudFormation com as regras, criada manualmente em cada conta nova
B) Um agregador do AWS Config com a organização como origem
C) Um pacote de conformidade da organização, implantado pela conta de administrador delegado
D) Uma trilha de organização do CloudTrail com eventos de dados de todas as contas
E) Um painel do CloudWatch com observabilidade entre contas para os logs de cada gravador

## 31 (marque 1)
Security groups com a porta 22 aberta para a internet surgem toda semana em contas de desenvolvimento. A empresa quer que a regra seja removida automaticamente em minutos, com registro da correção e sem manter código próprio. Qual solução é a mais adequada?
A) O Amazon GuardDuty com envio dos achados de força bruta por SSH à equipe de segurança
B) Uma regra gerenciada do AWS Config com remediação automática por um runbook do Systems Manager
C) Um relatório semanal do Trusted Advisor enviado aos responsáveis por cada conta, com prazo de correção
D) Uma função Lambda agendada a cada hora que percorre as contas, assume um papel e apaga as regras

## 32 (marque 1)
Uma organização com 90 contas quer descobrir continuamente vulnerabilidades conhecidas em instâncias EC2, imagens no Amazon ECR e funções Lambda, com nova avaliação quando surgir uma CVE, sem agendar varreduras. Contas novas devem entrar sozinhas. O que implantar?
A) A varredura básica do Amazon ECR em cada envio de imagem e o Patch Manager para as instâncias
B) O AWS Security Hub CSPM com o padrão de boas práticas ativo em todas as contas e Regiões
C) O Amazon GuardDuty com proteção de execução para EC2, contêineres e Lambda em toda a organização
D) O Amazon Inspector com administrador delegado e ativação automática para novas contas

## 33 (marque 1)
Uma empresa precisa aplicar correções de sistema operacional em 4.000 instâncias EC2 de 70 contas e quatro Regiões, com a mesma linha de base, janelas por ambiente e relatório único de conformidade. Hoje cada conta mantém as próprias janelas de manutenção. Qual é a forma mais simples de padronizar?
A) O Amazon Inspector com ativação automática, corrigindo os pacotes a cada nova vulnerabilidade encontrada
B) Um script de atualização nos dados de usuário das instâncias, distribuído por um modelo de execução comum
C) Uma política de patches do Systems Manager Quick Setup, direcionada às OUs e às Regiões
D) Uma janela de manutenção central que registre como alvos as instâncias de todas as outras contas

## 34 (marque 1)
Um portal recebe arquivos de clientes em um bucket S3, e outros sistemas os leem logo em seguida. A segurança exige que nenhum arquivo seja lido antes de passar por verificação de malware e não quer manter antivírus próprio. O que implementar?
A) O Amazon Macie com um job diário no bucket e uma regra do EventBridge que mova os arquivos suspeitos
B) O GuardDuty Malware Protection for S3 com marcação de objetos e uma política que só libere os limpos
C) O S3 Object Lock no bucket, com retenção de um dia para dar tempo à análise da equipe
D) O AWS WAF no portal, com o grupo de regras gerenciadas contra entradas maliciosas conhecidas

## 35 (marque 1)
Equipes de 60 contas gravam logs de aplicação no Amazon CloudWatch Logs em três Regiões. A operação quer uma cópia de todos em uma só conta e Região, para consultar com o Logs Insights e aplicar retenção única, inclusive das contas futuras, sem filtros de assinatura nem streams para manter. O que usar?
A) Regras de centralização do CloudWatch Logs na organização
B) Uma trilha de organização do CloudTrail com entrega ao CloudWatch Logs
C) A observabilidade entre contas do CloudWatch, com uma conta de monitoramento
D) Filtros de assinatura em cada grupo de logs, com o Amazon Data Firehose para um bucket central

## 36 (marque 2)
Uma conta de rede mantém um Transit Gateway. As equipes criam VPCs nas próprias contas, e hoje cada conexão exige aceitar um convite de compartilhamento e depois aprovar o anexo à mão. A empresa quer que contas da organização se conectem sem aprovações, mantendo o controle central das rotas. Quais ações atendem? Escolha duas.
A) Dar às equipes permissão de administrador na conta de rede, para que elas mesmas aprovem os anexos
B) Ativar no Transit Gateway a aceitação automática de anexos compartilhados
C) Trocar os anexos por VPC peering entre cada VPC nova e uma VPC central da conta de rede
D) Habilitar o compartilhamento com a organização no AWS RAM e compartilhar o Transit Gateway com as OUs
E) Criar um Transit Gateway em cada conta e interligá-los por peering com o da conta de rede

## 37 (marque 1)
Várias equipes usam serviços de IA da AWS como Amazon Transcribe e Amazon Rekognition. O jurídico determinou que o conteúdo da empresa não pode ser guardado nem usado pela AWS para melhorar esses serviços, em nenhuma conta atual ou futura. Qual é a forma mais eficiente de atender?
A) Uma SCP na raiz que negue as ações desses serviços fora das Regiões aprovadas pelo jurídico
B) A criptografia de todas as entradas e saídas com chaves do KMS gerenciadas pelo cliente
C) Um chamado ao AWS Support por conta, solicitando a exclusão mensal do conteúdo armazenado
D) Uma política de recusa de serviços de IA anexada à raiz da organização

## 38 (marque 1)
Uma SCP na OU de produção deve impedir que qualquer pessoa altere os papéis criados pela plataforma, cujo nome começa com `plataforma-`. O pipeline central, porém, assume o papel `pipeline-iac` em cada conta e precisa continuar mantendo esses papéis. Como escrever a política?
A) Negar as ações sobre esses papéis e anexar ao papel do pipeline uma permissão explícita nas mesmas ações
B) Informar o papel do pipeline no elemento `NotPrincipal` da SCP, para que ele fique fora da negação
C) Negar as ações sobre esses papéis, exceto quando `aws:PrincipalArn` corresponder ao papel do pipeline
D) Criar uma segunda SCP que permita as ações ao papel do pipeline e anexá-la diretamente a cada conta

## 39 (marque 1)
A segurança precisa que todo Application Load Balancer de 120 contas tenha o mesmo conjunto de regras do AWS WAF, inclusive os que forem criados amanhã, e que balanceadores sem proteção sejam corrigidos sozinhos. As equipes ainda podem acrescentar regras próprias. O que usar?
A) Uma política do AWS WAF no AWS Firewall Manager, com remediação automática
B) O AWS Shield Advanced com assinatura única e equipe de resposta para a organização
C) Uma regra do AWS Config que liste os balanceadores sem WAF e envie um aviso semanal às equipes
D) Um grupo de regras do AWS WAF compartilhado com as contas, que cada equipe associa aos seus balanceadores

## 40 (marque 1)
Uma equipe de segurança recebe milhares de achados do Amazon Inspector, do Security Hub CSPM e do Amazon Macie. Ela quer ver primeiro os casos em que um mesmo recurso combina, por exemplo, exposição à internet, vulnerabilidade explorável e acesso a dados sensíveis, com o caminho de ataque desenhado. O que usar?
A) O Amazon Security Lake com consultas do Athena escritas pela equipe sobre os achados
B) O AWS Security Hub com os achados de exposição do plano Essentials
C) O AWS Trusted Advisor com a visão da organização e as verificações de segurança
D) O Amazon Detective com o gráfico de comportamento ativado em todas as contas

## 41 (marque 1)
Cientistas de dados precisam criar ambientes com cluster e bucket já aprovados pela segurança, sem abrir chamado. Eles não podem ter permissão para criar esses recursos diretamente nem mudar a configuração além do tamanho do cluster. Qual solução atende com menos administração?
A) Um repositório com templates do CloudFormation aprovados, que os cientistas implantam com o próprio usuário
B) Uma conta por cientista, com SCPs que limitem os serviços disponíveis e um orçamento mensal
C) Produtos do AWS Service Catalog com restrição de lançamento por um papel dedicado
D) Um papel do IAM com permissão total que os cientistas assumem por uma hora, com aprovação do gestor

## 42 (marque 1)
Uma empresa sujeita à LGPD não sabe em quais dos seus 3.000 buckets S3, espalhados por 85 contas, existem dados pessoais. Ela precisa de um mapa contínuo dessa exposição, com custo controlado, e de detalhes só nos buckets mais críticos. O que propor?
A) A descoberta automatizada do Amazon Macie na organização, com jobs dirigidos aos buckets críticos
B) Um job completo do Amazon Macie em todos os objetos de todos os buckets, repetido semanalmente
C) Uma classificação manual por tags aplicadas pelos donos dos buckets e conferida pelo AWS Config
D) O Amazon Inspector com administrador delegado e verificação contínua nas 85 contas da organização

## 43 (marque 1)
Um SaaS usa uma tabela global do DynamoDB replicada entre `sa-east-1`, `eu-central-1` e `us-east-1`. Um novo contrato exige que os dados pessoais de clientes europeus nunca saiam da União Europeia, enquanto o catálogo de produtos deve seguir global. Qual mudança atende?
A) Criptografar os itens europeus com uma chave do KMS que só exista em `eu-central-1`, mantendo a tabela global
B) Usar roteamento por latência no Route 53 para levar os clientes europeus à réplica de `eu-central-1`
C) Separar os dados pessoais em tabelas regionais, com uma pilha por jurisdição, e manter global só o catálogo
D) Filtrar os itens europeus na aplicação para que as leituras em outras Regiões não os retornem

## 44 (marque 1)
Um regulador exige saber quem leu cada objeto de um bucket S3 com laudos médicos. A trilha da organização registra eventos de gerenciamento, mas a equipe não encontra as leituras. O bucket é um entre centenas, e o custo dos registros preocupa. O que configurar?
A) Eventos de dados do S3 na trilha para todos os buckets da organização, com exclusão posterior dos registros
B) O histórico de eventos do CloudTrail, consultado mensalmente e exportado para o regulador
C) Eventos de dados do S3 na trilha, com seletores avançados limitados a esse bucket
D) O CloudTrail Insights na trilha existente, para apontar volumes incomuns de chamadas de API

## 45 (marque 2)
Um assistente chama o Amazon Bedrock com a API `Converse` e consulta uma base de conhecimento com `Retrieve`. A auditoria pede o texto completo de perguntas e respostas e o registro de quem consultou a base. A trilha atual só tem eventos de gerenciamento. O que ativar? Escolha duas.
A) Métricas do Amazon Bedrock no CloudWatch, com painéis por modelo e por aplicação
B) Os logs de fluxo da VPC nas interfaces do endpoint do Bedrock, com retenção de um ano
C) Eventos de dados do CloudTrail para o tipo de recurso de base de conhecimento do Bedrock
D) Eventos de dados do CloudTrail para o S3, que passam a incluir o texto enviado ao modelo
E) O registro de invocações de modelo do Bedrock, com destino em um bucket S3 da mesma conta e Região

## 46 (marque 1)
Uma empresa de saúde vai processar informações protegidas pela HIPAA em 30 contas da mesma organização, com previsão de outras. Antes de carregar os dados, o jurídico exige o contrato de associado comercial (BAA) com a AWS valendo para todas. Qual é o caminho correto?
A) Aceitar o BAA da organização no AWS Artifact, pela conta de gerenciamento
B) Baixar o relatório SOC 2 pelo AWS Artifact em cada conta e arquivá-lo como contrato
C) Aceitar o BAA individual no AWS Artifact em cada uma das contas-membro, conforme forem criadas
D) Ativar o padrão de segurança correspondente no Security Hub CSPM e exportar o resultado como prova

## 47 (marque 1)
Desenvolvedores consultam logs no Amazon CloudWatch Logs, e às vezes números de cartão e e-mails aparecem neles por engano. A empresa quer ocultar esses valores na consulta, permitir que só a equipe de fraude os veja e não alterar as aplicações agora. O que configurar?
A) A criptografia dos grupos de logs com uma chave do KMS que só a equipe de fraude possa usar
B) Uma função Lambda que leia cada grupo de logs, substitua os valores e grave em outro grupo
C) Um filtro de métrica que conte as ocorrências de cartões e e-mails e dispare um alarme para a equipe
D) Uma política de proteção de dados do CloudWatch Logs, com `logs:Unmask` só para a equipe de fraude

## 48 (marque 1)
Uma varejista tem 25 microsserviços em uma única conta, e quase todos recebem o número do cartão, embora só o de pagamentos precise dele. A auditoria do PCI DSS está cara porque todo o ambiente entra no escopo. Qual mudança de arquitetura mais reduz esse escopo?
A) Criptografar o número do cartão com o KMS em todos os microsserviços e bancos que o recebem
B) Colocar o AWS WAF e o AWS Shield Advanced na entrada da aplicação, com regras específicas para pagamentos
C) Trocar o cartão por um token na entrada e isolar o serviço de pagamentos em conta própria
D) Ativar o padrão PCI DSS do Security Hub CSPM na conta e corrigir todos os controles reprovados

## 49 (marque 1)
Após um incidente, um auditor pergunta qual era a configuração exata de um security group às 14h do dia 3 de março, o que mudou depois e quem fez a mudança. O AWS Config grava recursos nessa conta desde o ano passado. Como responder com o menor esforço?
A) Executar a detecção de desvio do CloudFormation na stack que criou o security group
B) Consultar a linha do tempo do recurso no AWS Config, com os eventos do CloudTrail relacionados
C) Reconstruir o estado a partir dos VPC Flow Logs, comparando as conexões aceitas antes e depois do horário
D) Restaurar um backup da conta feito naquele dia e comparar o security group com o atual

## 50 (marque 1)
Uma norma do setor financeiro exige monitorar, quase em tempo real, os comandos executados em um cluster do Amazon Aurora PostgreSQL, inclusive pelos administradores de banco. Eles não podem desligar, alterar ou ler esse registro. O que usar?
A) Uma trilha do CloudTrail com eventos de gerenciamento do Amazon RDS em todas as Regiões
B) O CloudWatch Database Insights em modo avançado, com retenção longa do histórico de consultas
C) A extensão pgAudit com exportação dos logs ao CloudWatch Logs, ajustada pela equipe de banco
D) O Database Activity Streams, com o stream do Kinesis administrado pela segurança

## 51 (marque 1)
Uma plataforma europeia precisa atender pedidos de exclusão de dados pessoais. Os dados de cada cliente estão em bancos, no S3 e em backups imutáveis guardados por anos, que não podem ser editados. Como tornar irrecuperáveis os dados de um cliente específico em todos esses lugares?
A) Cifrar os dados de cada cliente com uma chave própria e destruí-la quando a exclusão for pedida
B) Guardar os dados com a mesma chave do KMS e trocar o material dela por rotação sob demanda
C) Restaurar cada backup, apagar os registros do cliente e gerar um backup novo no lugar do anterior
D) Marcar o cliente como excluído em uma tabela e ocultar seus dados em todas as consultas da aplicação

## 52 (marque 1)
Na modelagem de ameaças de uma API que recebe notificações de um provedor de pagamentos, a equipe identificou que um atacante poderia capturar uma notificação legítima e reenviá-la várias vezes, gerando créditos em dobro. O provedor assina cada mensagem com HMAC e inclui um carimbo de tempo. Qual mitigação trata essa ameaça?
A) Validar somente a assinatura HMAC com o segredo guardado no AWS Secrets Manager
B) Exigir TLS 1.3 no domínio da API e renovar o certificado do servidor a cada 90 dias
C) Validar assinatura e tempo e gravar o identificador da mensagem com escrita condicional
D) Limitar a taxa de requisições por endereço IP com uma regra do AWS WAF na frente da API

## 53 (marque 1)
Uma organização tem 70 contas que chamam modelos no Amazon Bedrock por equipes independentes. A segurança quer que o mesmo guardrail seja aplicado a todas as invocações, em todas as contas, sem alterar o código e sem que cada chamada precise informar o guardrail. O que usar?
A) O registro de invocações em todas as contas, com uma função que analise as respostas e avise a segurança
B) Uma política do Amazon Bedrock no AWS Organizations que imponha um guardrail da conta de gerenciamento
C) Um grupo de regras do AWS WAF distribuído pelo Firewall Manager para filtrar as perguntas dos usuários
D) Um guardrail igual criado em cada conta por StackSets, com instruções para as equipes o informarem nas chamadas

## 54 (marque 1)
Um agente usa ferramentas expostas por um gateway do Amazon Bedrock AgentCore. A regra é: atendentes só podem aprovar descontos de até 10%, e gerentes, de até 30%. Já houve casos em que o modelo ignorou essa instrução no prompt. A empresa quer uma aplicação determinística, fora do código do agente. O que fazer?
A) Reforçar a regra no prompt de sistema, com exemplos, e reduzir a temperatura do modelo a zero
B) Criar um agente revisor que leia cada desconto proposto e decida se ele respeita a política comercial
C) Usar o Policy no AgentCore, com regras em Cedar associadas ao gateway
D) Aplicar um guardrail do Bedrock com um tema negado que descreva descontos acima do limite

## 55 (marque 1)
Um assistente jurídico usa uma única base de conhecimento do Amazon Bedrock com documentos de 40 escritórios. Um teste mostrou que uma pergunta bem elaborada traz trechos de outro escritório. É preciso garantir a separação sem criar 40 bases. O que implementar?
A) Um filtro de metadados por escritório, definido no servidor a partir da identidade autenticada
B) Um limite menor de resultados na busca, para diminuir a chance de trechos de outro escritório
C) Uma instrução no prompt para o modelo ignorar trechos que não sejam do escritório do usuário
D) Um guardrail com filtro de informações sensíveis configurado com o nome de cada escritório

## 56 (marque 1)
Uma aplicação chama `InvokeModel` com um guardrail que tem o filtro de ataques de prompt em nível alto. O prompt junta instruções da empresa e a pergunta do usuário em um só texto. Nos testes, tentativas de burlar as instruções passam sem serem detectadas. Qual é a causa mais provável e a correção?
A) A pergunta do usuário não está delimitada; é preciso envolvê-la com as tags de entrada do guardrail
B) O filtro funciona apenas com a API `ApplyGuardrail`; é preciso chamá-la no lugar de `InvokeModel`
C) O guardrail está em uma versão numerada; é preciso usar a versão de rascunho para ativar o filtro
D) O nível alto do filtro só vale para respostas do modelo; é preciso reduzir para o nível médio

## 57 (marque 1)
Um banco brasileiro criou um guardrail no nível Classic do Amazon Bedrock Guardrails para um assistente em português. Os filtros de conteúdo e os temas negados falham com frequência em frases que funcionam bem em inglês. Qual é a correção mais adequada?
A) Aumentar a intensidade de todos os filtros para o nível alto, sem alterar a configuração do nível de proteção
B) Mudar os filtros para o nível Standard, com inferência entre Regiões do guardrail
C) Traduzir cada pergunta para o inglês com o Amazon Translate antes de avaliar e responder
D) Trocar os temas negados por uma lista de palavras proibidas em português, revista todo mês

## 58 (marque 1)
Um chat transmite respostas do Amazon Bedrock em tempo real. O guardrail deve mascarar números de documentos, mas usuários ainda os veem por completo. A aplicação envia `streamProcessingMode` como `ASYNCHRONOUS` para reduzir a latência. O que corrigir?
A) Aumentar o limite de tokens da resposta para que o documento apareça inteiro em um só trecho
B) Manter o modo assíncrono e adicionar um segundo guardrail com o mesmo filtro na aplicação
C) Trocar o filtro de informações sensíveis por um tema negado que descreva números de documentos
D) Passar ao modo síncrono e aceitar a latência adicional

## 59 (marque 2)
Um modelo gera pareceres sobre pedidos de crédito. A empresa quer que casos de baixo risco e alta confiança sigam sozinhos, que os demais sejam decididos por um analista em até 24 horas e que a ausência de resposta nunca resulte em aprovação. O fluxo usa o AWS Step Functions. Quais elementos incluir? Escolha duas.
A) Uma tarefa com token de retorno e tempo limite de 24 horas, cujo erro leve à recusa ou ao escalonamento
B) Um estado de escolha que envie à revisão humana os casos fora dos limites de risco e confiança
C) Um fluxo do tipo Express para reduzir o custo da espera pela decisão do analista
D) Um estado de espera fixo de 24 horas, seguido da aprovação automática do pedido pendente
E) Um segundo modelo que avalie o parecer do primeiro e substitua o analista nos casos duvidosos

## 60 (marque 1)
Antes de trocar o modelo de um assistente ao público, a empresa quer comparar o atual e o candidato quanto a conteúdo nocivo, recusas e qualidade das respostas, usando suas próprias perguntas e gerando um relatório para o comitê de IA. A equipe não quer construir a infraestrutura de teste. O que usar?
A) Um teste A/B em produção com metade dos usuários em cada modelo e pesquisa de satisfação ao final
B) Os cartões de serviço de IA e a documentação dos provedores, comparando os resultados divulgados
C) As avaliações do Amazon Bedrock com um modelo como juiz e um conjunto de perguntas próprio
D) Os painéis de métricas do Bedrock no CloudWatch, comparando latência, erros e tokens dos dois modelos

## 61 (marque 1)
Um agente de análise escreve e executa código Python para responder perguntas sobre planilhas enviadas por usuários. Hoje o código roda no mesmo contêiner da aplicação, que tem acesso à rede interna. Como reduzir o risco com o menor esforço operacional?
A) Aumentar os limites de memória e de tempo do contêiner para evitar que um código ruim o derrube
B) Executar o código no AgentCore Code Interpreter, em modo sandbox
C) Pedir ao modelo que só gere código seguro e bloquear a palavra `import` na resposta
D) Executar o código em uma instância EC2 compartilhada, com um usuário do sistema sem privilégios

## 62 (marque 2)
Um assistente converte perguntas em SQL e o executa em um banco Aurora com um usuário que é dono das tabelas. Em um teste, uma pergunta maliciosa fez o modelo gerar um `DELETE`, e outra leu salários. Quais controles tratam a causa, mesmo que o modelo seja enganado? Escolha duas.
A) Conectar com um usuário somente leitura, limitado a visões sem dados sensíveis
B) Acrescentar ao prompt de sistema a ordem de nunca gerar comandos de escrita nem ler salários
C) Trocar para um modelo maior, com melhor desempenho em tarefas de geração de SQL
D) Restaurar o banco para um ponto anterior sempre que um comando de escrita for detectado
E) Validar em código o SQL gerado, aceitando só `SELECT` sobre objetos permitidos e com limite de linhas