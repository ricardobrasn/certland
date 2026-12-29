## 1 (marque 1)
Um aplicativo móvel precisa oferecer cadastro próprio e entrada com contas Google e Apple. O back-end deve receber sempre o mesmo formato de token, seja qual for a origem do usuário. Qual solução exige menos código?
A) O IAM Identity Center com os provedores sociais como fonte de identidade
B) Um identity pool do Amazon Cognito com os provedores sociais configurados
C) Provedores OIDC no IAM e um papel assumido por cada usuário do aplicativo
D) Um user pool do Amazon Cognito com os provedores sociais configurados

## 2 (marque 1)
Um aplicativo já autentica clientes em um user pool do Cognito. Agora o próprio aplicativo deve gravar fotos direto no Amazon S3, usando o AWS SDK e sem passar por um servidor. O que falta configurar?
A) Um usuário do IAM com chave de acesso distribuída na configuração do aplicativo
B) Um identity pool que aceite o token do user pool e entregue credenciais temporárias de um papel
C) Um escopo personalizado no user pool com permissão de gravação no bucket
D) Uma política de bucket que aceite como principal o ID do app client do user pool do aplicativo em produção

## 3 (marque 1)
Usuários autenticados por um identity pool do Cognito gravam arquivos em um único bucket. Cada um só pode ler e gravar os próprios arquivos, e há milhões de usuários em um único papel do IAM. Como escrever a permissão?
A) Usar `${aws:username}` no prefixo do ARN do objeto na política do papel
B) Criar um grupo do IAM por usuário e associar cada grupo a um prefixo do bucket
C) Usar `${cognito-identity.amazonaws.com:sub}` no prefixo do ARN do objeto
D) Conceder acesso ao bucket inteiro e filtrar os prefixos no código do aplicativo

## 4 (marque 1)
Um aplicativo de catálogo deve permitir que visitantes sem conta leiam uma tabela do DynamoDB pelo SDK, com credenciais temporárias e permissão só de leitura. Qual recurso atende?
A) Acesso de convidado em um identity pool, com papel próprio para não autenticados
B) Uma política baseada em recurso na tabela com `Principal` igual a `*`
C) Uma chave de API do API Gateway distribuída junto com o aplicativo aos visitantes
D) Um usuário genérico em um user pool, com a senha gravada no aplicativo

## 5 (marque 2)
Um fluxo do GitHub Actions publica uma aplicação na AWS usando chaves de acesso guardadas nos segredos do repositório. A segurança proibiu credenciais de longa duração. Quais são os dois passos corretos? Escolha duas.
A) Criar um papel cuja confiança exija a claim `sub` do repositório autorizado
B) Cadastrar o provedor OIDC do GitHub no IAM da conta de destino
C) Rotacionar as chaves de acesso do usuário do IAM a cada execução do fluxo
D) Trocar as chaves por um token do `GetSessionToken` salvo no repositório
E) Cadastrar o GitHub como provedor SAML em um user pool do Cognito

## 6 (marque 1)
Uma API REST do API Gateway usa um autorizador do Cognito. Clientes com o escopo `pedidos/ler` devem acessar `GET /pedidos`, e só quem tem `pedidos/gravar` pode usar `POST /pedidos`. Como fazer isso sem código?
A) Criar duas chaves de API e associar cada uma a um plano de uso
B) Definir o escopo exigido em cada método e enviar o access token
C) Definir o escopo exigido em cada método e enviar o ID token
D) Criar dois autorizadores, um para cada método, com o mesmo user pool

## 7 (marque 1)
Uma empresa já emite JWTs em um provedor OIDC de terceiros. Ela publicará uma HTTP API no API Gateway e quer validar assinatura, emissor e público dos tokens sem escrever nem manter funções. O que usar?
A) Um autorizador JWT com o emissor e o público do provedor
B) Um autorizador Lambda que baixe as chaves públicas do provedor
C) Uma política de recurso que confira a claim `iss` do cabeçalho
D) Um autorizador IAM com o provedor cadastrado no IAM da conta

## 8 (marque 1)
Um parceiro envia, em um cabeçalho, um token em formato proprietário que só pode ser validado consultando um serviço interno. A API REST no API Gateway deve recusar tokens inválidos antes de chegar ao back-end e evitar uma consulta por requisição. O que implementar?
A) Um modelo de mapeamento que verifique o token no corpo da integração
B) Um autorizador do Cognito com o parceiro como app client
C) Uma regra do AWS WAF que compare o cabeçalho com uma regex
D) Um autorizador Lambda com cache do resultado ativado

## 9 (marque 1)
Uma aplicação de página única (SPA) usa o managed login do Cognito. Não há servidor que guarde segredos, e a equipe quer impedir que um código de autorização interceptado seja trocado por tokens. Qual configuração usar?
A) Client credentials em um app client com escopos restritos à SPA
B) Authorization code em um app client com segredo embutido no JavaScript
C) Implicit grant em um app client sem segredo, com tokens de curta duração
D) Authorization code com PKCE em um app client sem segredo

## 10 (marque 1)
Um serviço noturno, sem usuário envolvido, chama uma API protegida por tokens do Cognito. O serviço roda em servidor próprio e precisa de escopos limitados. Qual fluxo OAuth configurar?
A) Client credentials com escopos personalizados
B) Authorization code com um usuário técnico
C) Implicit grant com o escopo padrão `openid`, sem segredo
D) Refresh token gerado por um administrador

## 11 (marque 1)
Um aplicativo mantém o usuário conectado por 30 dias com refresh tokens do Cognito. A segurança quer que um refresh token copiado de um aparelho deixe de servir logo após o próximo uso legítimo. O que fazer?
A) Reduzir a validade do access token para cinco minutos
B) Trocar o segredo do app client a cada nova versão publicada
C) Ativar a rotação de refresh tokens no app client
D) Exigir MFA por aplicativo autenticador para todos os usuários

## 12 (marque 1)
Uma API precisa ler, no access token do Cognito, o plano contratado pelo cliente, que está em uma tabela do DynamoDB. A consulta não pode ser repetida em cada chamada da API. O que implementar?
A) Um escopo personalizado com o nome de cada plano em um resource server
B) Um gatilho de pre sign-up que devolva o plano na resposta do cadastro
C) Um gatilho de post confirmation que grave o plano no perfil do usuário
D) Um gatilho de pre token generation que acrescente a claim ao token

## 13 (marque 2)
Uma política do IAM só deve permitir apagar objetos de um bucket quando o desenvolvedor tiver usado MFA. Os desenvolvedores são usuários do IAM e trabalham pela AWS CLI com chaves de acesso. Quais ações são necessárias? Escolha duas.
A) Exigir `aws:MultiFactorAuthPresent` igual a `true` na política
B) Obter credenciais com `GetSessionToken`, informando o código da MFA
C) Assinar as chamadas com a chave de acesso e a data atual
D) Associar o dispositivo MFA ao bucket com a opção MFA Delete
E) Enviar o código da MFA no parâmetro `--mfa` de `aws s3 rm`

## 14 (marque 1)
Um site de comércio usa user pool do Cognito. A equipe quer pedir um segundo fator só quando o login parecer arriscado, por exemplo de dispositivo e local novos, sem incomodar os demais clientes. O que configurar?
A) Uma web ACL do AWS WAF com limite de requisições por endereço IP
B) MFA opcional com autenticação adaptativa da proteção contra ameaças
C) Um gatilho de pre authentication que recuse logins de outros países
D) MFA obrigatória com lembrança de dispositivos no user pool

## 15 (marque 1)
Desenvolvedores acessam cinco contas da AWS pelo portal do IAM Identity Center. Hoje eles copiam credenciais do portal e colam no terminal várias vezes ao dia. Qual alternativa é segura e mais prática para a CLI e os SDKs?
A) Exportar as chaves do usuário root como variáveis de ambiente do sistema
B) Criar um usuário do IAM em cada conta e gravar as chaves com `aws configure`
C) Guardar as credenciais copiadas do portal em um arquivo no repositório
D) Configurar perfis com `aws configure sso` e entrar com `aws sso login`

## 16 (marque 1)
Uma pequena equipe não usa o IAM Identity Center: cada pessoa entra no console com um usuário do IAM. Elas precisam da AWS CLI na própria máquina, sem criar chaves de acesso. Qual opção atende com menos esforço?
A) Usar `aws sso login` com o nome do usuário do IAM como perfil
B) Usar `aws sts get-session-token` sem nenhuma credencial configurada
C) Usar `aws configure` com uma chave de acesso que expire em 24 horas
D) Usar `aws login`, que gera credenciais temporárias a partir do login no console

## 17 (marque 1)
Uma função Lambda lê uma tabela do DynamoDB usando uma chave de acesso gravada em variável de ambiente. Uma auditoria pediu a remoção da chave. Qual é a correção recomendada?
A) Chamar `GetSessionToken` com a chave e guardar o resultado em memória
B) Conceder a leitura da tabela ao papel de execução e criar o cliente sem credenciais
C) Criptografar a variável de ambiente com uma chave do KMS gerenciada pelo cliente
D) Mover a chave de acesso para o Secrets Manager e lê-la no início de cada execução da função

## 18 (marque 1)
Uma tarefa do Amazon ECS no Fargate inicia normalmente, mas o código recebe AccessDenied ao gravar no S3. A permissão `s3:PutObject` foi adicionada ao papel de execução da tarefa. Qual é a correção?
A) Adicionar `s3:PutObject` ao papel vinculado ao serviço do ECS
B) Mover a permissão para o papel da tarefa (`taskRoleArn`)
C) Adicionar a permissão ao usuário que registrou a definição da tarefa
D) Trocar o modo de rede da tarefa para que ela alcance o S3

## 19 (marque 1)
Vários microsserviços rodam no mesmo cluster do Amazon EKS. Cada um precisa de permissões distintas na AWS, e a equipe não quer cadastrar um provedor OIDC do IAM para cada cluster. O que usar?
A) O papel do IAM dos nós, com a soma das permissões de todos os serviços
B) IAM roles for service accounts, com uma anotação em cada conta de serviço
C) Segredos do Kubernetes com uma chave de acesso para cada microsserviço
D) EKS Pod Identity, associando papéis a contas de serviço

## 20 (marque 1)
Um contêiner Docker em rede bridge, dentro de uma instância EC2 que exige IMDSv2, não consegue obter as credenciais do papel da instância. O mesmo código funciona direto na instância. Qual ajuste resolve e mantém o IMDSv2 obrigatório?
A) Tornar o IMDSv2 opcional nas opções de metadados da instância que executa o Docker
B) Anexar o perfil da instância diretamente à definição do contêiner
C) Aumentar para 2 o limite de saltos da resposta do serviço de metadados
D) Abrir a porta 80 para `169.254.169.254` no grupo de segurança

## 21 (marque 1)
Uma aplicação em uma instância EC2 tem um papel com acesso ao S3, mas suas chamadas falham como se viessem de um antigo usuário do IAM. O código cria o cliente do SDK sem informar credenciais. Qual é a causa mais provável?
A) O SDK usa primeiro as credenciais de quem iniciou a instância no console
B) A política do bucket substitui o papel da instância pelo dono do bucket
C) Variáveis de ambiente com chaves antigas têm precedência sobre o papel
D) O papel da instância só é usado quando o seu ARN é informado no código

## 22 (marque 1)
Um script usa um cliente HTTP comum, sem SDK, para chamar uma API do API Gateway cujo método exige autorização IAM. As requisições retornam 403 por falta de token de autenticação. O que o script deve fazer?
A) Assinar a requisição com Signature Version 4 para o serviço `execute-api`
B) Incluir o ARN do papel de quem chama como parâmetro da URL
C) Enviar a chave de acesso e a chave secreta juntas no cabeçalho `x-api-key`
D) Enviar no cabeçalho `Authorization` um JWT emitido pelo AWS STS

## 23 (marque 1)
Clientes de um portal enviam vídeos de até 4 GB para um bucket privado. O back-end em Lambda não deve receber o arquivo, e os clientes não têm credenciais da AWS. Qual é a solução com menos componentes?
A) A função gera uma URL pré-assinada de `PUT`, e o navegador envia direto ao S3
B) O API Gateway recebe o vídeo e o repassa ao S3 por integração direta com o serviço
C) A função entrega ao navegador as próprias credenciais temporárias do papel
D) O bucket aceita gravação anônima em um prefixo com regra de ciclo de vida

## 24 (marque 1)
Uma função Lambda gera URLs pré-assinadas do S3 com `ExpiresIn` de 7 dias, mas os clientes relatam que elas param de funcionar no mesmo dia. O bucket não mudou. Qual é a causa?
A) As URLs foram assinadas com credenciais temporárias, que vencem antes
B) O limite máximo de qualquer URL pré-assinada do S3 é de 12 horas
C) O S3 invalida as URLs sempre que o objeto recebe uma nova versão
D) A URL pré-assinada deixa de valer depois do primeiro download

## 25 (marque 1)
Uma plataforma de cursos entrega vídeo em centenas de segmentos pelo CloudFront. Só assinantes podem assistir, e o reprodutor não permite alterar a URL de cada segmento. Como restringir o acesso?
A) Cookies assinados do CloudFront com política para o caminho do curso
B) Restrição geográfica do CloudFront para os países dos assinantes
C) URLs assinadas do CloudFront geradas no login para cada segmento do vídeo
D) URLs pré-assinadas do S3 com prazo igual à duração do vídeo

## 26 (marque 1)
Uma distribuição do CloudFront exige URLs assinadas, mas um usuário descobriu o endereço do bucket S3 de origem e baixa os arquivos direto. Como garantir que o conteúdo só saia pelo CloudFront?
A) Usar origin access control e liberar o bucket só para a distribuição
B) Ativar a aceleração de transferência no bucket de origem
C) Encurtar a validade das URLs assinadas geradas pela aplicação
D) Exigir HTTPS entre os visitantes e a distribuição do CloudFront

## 27 (marque 1)
Um formulário HTML envia imagens direto ao S3. A autorização temporária deve recusar arquivos acima de 5 MB e tipos que não sejam `image/`. A regra tem de ser aplicada pelo próprio S3. O que gerar no servidor?
A) Um POST pré-assinado com condições de tamanho e de `Content-Type`
B) Uma validação em JavaScript do tamanho e do tipo antes do envio
C) Uma URL pré-assinada de `PUT` com prazo de poucos minutos
D) Uma URL pré-assinada de `GET` com o tipo de conteúdo na resposta

## 28 (marque 1)
Várias equipes geram URLs pré-assinadas para o mesmo bucket, algumas com prazo de dias. A segurança quer que nenhuma assinatura com mais de 10 minutos seja aceita, seja qual for o prazo escolhido no código. Como impor isso?
A) Negar na política do bucket quando `aws:TokenIssueTime` for antigo
B) Criar uma regra de ciclo de vida que expire os objetos em 10 minutos
C) Negar na política do bucket quando `s3:signatureAge` passar de 600000
D) Reduzir a duração máxima da sessão dos papéis para 10 minutos

## 29 (marque 1)
Um portal distribui relatórios pelo CloudFront. Cada link deve servir a um único arquivo, valer só a partir de uma data futura e funcionar apenas na faixa de IP do cliente. O que usar?
A) URL assinada do CloudFront com política personalizada
B) Lista de permissões por país nas configurações da distribuição
C) URL pré-assinada do S3 gerada na data de início do acesso
D) URL assinada do CloudFront com política predefinida (canned)

## 30 (marque 2)
Uma função Lambda na conta A precisa ler uma tabela na conta B assumindo o papel `LeituraB`, que já tem permissão na tabela. A chamada `AssumeRole` devolve AccessDenied. Quais configurações são necessárias? Escolha duas.
A) Incluir o papel de execução da função na política de confiança de `LeituraB`
B) Permitir `sts:AssumeRole` sobre `LeituraB` no papel de execução da função
C) Incluir o papel de execução em `iam:PassRole` na conta B
D) Criar na conta A uma cópia do papel `LeituraB` com o mesmo nome
E) Trocar `AssumeRole` por `GetSessionToken` com o ARN da conta B

## 31 (marque 1)
Sua empresa oferece um serviço que assume papéis nas contas AWS dos clientes. Um cliente mal-intencionado poderia cadastrar no serviço o ARN do papel de outro cliente. Como evitar esse uso indevido?
A) Exigir na confiança do papel que a chamada venha com MFA
B) Pedir a cada cliente que use um nome de papel difícil de adivinhar
C) Assumir os papéis dos clientes sempre com a duração mínima de sessão
D) Gerar um ID externo por cliente e exigi-lo na confiança do papel

## 32 (marque 1)
Um processo assume o papel `Central` e, com essas credenciais, assume o papel `Lote`, cuja duração máxima é de 12 horas. A segunda chamada falha ao pedir `DurationSeconds` de 4 horas. Por quê?
A) O papel `Lote` precisa de MFA para sessões acima de uma hora
B) O encadeamento de papéis limita a sessão a uma hora
C) O papel `Central` precisa da mesma duração máxima do `Lote`
D) O parâmetro só aceita valores de até 3.600 em `AssumeRole`

## 33 (marque 1)
Um papel único é assumido por serviços de vários projetos. Cada sessão só deve acessar recursos cuja tag `projeto` seja igual ao projeto informado ao assumir o papel, sem criar novas políticas quando surgir um projeto. O que usar?
A) Um ID externo por projeto exigido na confiança do papel
B) Tags de sessão comparadas com `aws:PrincipalTag` na política
C) Um papel por projeto, com o ARN de cada recurso na política
D) O nome da sessão comparado com o nome do recurso no código

## 34 (marque 1)
Uma desenvolvedora pode criar funções Lambda, mas a criação falha com a mensagem de que ela não está autorizada a executar `iam:PassRole` no papel de execução escolhido. Qual correção segue o menor privilégio?
A) Permitir `sts:AssumeRole` no papel para a desenvolvedora
B) Permitir `iam:PassRole` em todos os recursos da conta, com exigência de MFA no console
C) Permitir `iam:PassRole` só no ARN do papel, com `iam:PassedToService` do Lambda
D) Adicionar a desenvolvedora à política de confiança do papel

## 35 (marque 1)
Um bucket S3 deve invocar uma função Lambda a cada novo objeto. A equipe quer que somente aquele bucket, daquela conta, possa invocar a função. Onde e como conceder a permissão?
A) No papel de execução da função, com `lambda:InvokeFunction` para o bucket
B) Na política de recurso da função, com `SourceArn` e `SourceAccount` do bucket
C) Na política do bucket, com `lambda:InvokeFunction` para o ARN da função
D) Na política de recurso da função, com o principal `s3.amazonaws.com` sem condições

## 36 (marque 1)
Desenvolvedores precisam criar papéis do IAM para as próprias funções Lambda, mas nenhum papel criado por eles pode passar de um conjunto definido de permissões. Qual controle usar?
A) Exigir uma permissions boundary em cada `iam:CreateRole`
B) Permitir só `iam:AttachRolePolicy` com políticas gerenciadas pela AWS
C) Revisar os papéis uma vez por semana com o IAM Access Analyzer
D) Definir uma duração máxima curta para as sessões dos papéis criados

## 37 (marque 1)
Uma tabela do DynamoDB usa o ID do usuário como chave de partição. Usuários federados acessam a tabela direto, com credenciais temporárias. Como garantir pelo IAM que cada um leia só os próprios itens?
A) Uma `FilterExpression` obrigatória nas consultas feitas pelo aplicativo
B) Um índice secundário global para cada usuário com projeção própria
C) Condição `dynamodb:LeadingKeys` com a variável do ID do usuário
D) Condição `dynamodb:Attributes` com o nome do atributo do usuário

## 38 (marque 2)
Uma função Lambda nova terá uma function URL com `AuthType` igual a `AWS_IAM`. Um papel da mesma conta deve chamá-la só pela URL. Quais permissões ele precisa na política de identidade? Escolha duas.
A) `lambda:InvokeFunction`, com `lambda:InvokedViaFunctionUrl`
B) `lambda:AddPermission` no ARN da função
C) `lambda:InvokeFunctionUrl`
D) `execute-api:Invoke` no ARN da função
E) `lambda:GetFunctionUrlConfig` no ARN da função

## 39 (marque 1)
Uma chamada a `ec2:RunInstances` falha com uma longa mensagem de autorização codificada. O desenvolvedor precisa saber qual ação, recurso e condição causaram a negação. O que fazer?
A) Decodificar a mensagem de Base64 em um editor local
B) Usar `aws kms decrypt` com a chave padrão do EC2
C) Repetir a chamada com `--dry-run` até a mensagem ficar legível
D) Usar `aws sts decode-authorization-message` com a mensagem recebida

## 40 (marque 1)
Um papel de aplicação funciona há três meses com permissões amplas. A equipe quer trocá-las por uma política com apenas as ações realmente usadas, sem levantar tudo à mão. O que usar?
A) A análise de acesso externo do IAM Access Analyzer
B) A geração de políticas do IAM Access Analyzer a partir do CloudTrail
C) O relatório de credenciais do IAM da conta de produção
D) O simulador de políticas do IAM com a política atual do papel da aplicação

## 41 (marque 1)
Um código chama `AssumeRole`, copia `AccessKeyId` e `SecretAccessKey` da resposta e cria um cliente do S3 com os dois valores. As chamadas falham com credencial inválida. O que está faltando?
A) Ativar a chave com `UpdateAccessKey` antes do primeiro uso
B) Informar também o `SessionToken` devolvido pelo STS
C) Esperar a propagação da nova chave de acesso no IAM
D) Informar também o ARN do papel ao criar o cliente do S3

## 42 (marque 2)
Um back-end em contêiner recebe tokens de acesso de um user pool do Cognito. Além de verificar a assinatura com as chaves públicas do user pool, quais verificações são necessárias? Escolha duas.
A) Conferir `client_id` e se `token_use` é `access`
B) Conferir se o token veio no corpo em vez de no cabeçalho
C) Conferir o emissor e a data de expiração do token
D) Consultar a senha do usuário no user pool a cada chamada
E) Descriptografar o conteúdo do token com uma chave do KMS

## 43 (marque 1)
Uma aplicação precisa cifrar arquivos de 50 MB no próprio servidor, usando uma chave do AWS KMS, antes de gravá-los em disco. Qual sequência está correta?
A) Chamar `GenerateDataKey`, cifrar localmente e guardar a chave de dados cifrada junto do arquivo
B) Exportar o material da chave do KMS e cifrar localmente com ele em cada servidor
C) Chamar `Encrypt` com o arquivo inteiro e guardar o texto cifrado que o KMS devolve
D) Chamar `GenerateDataKey`, cifrar localmente e guardar a chave de dados em texto claro no disco

## 44 (marque 1)
Um componente cria com antecedência chaves de dados cifradas, que outro componente usará depois. O primeiro nunca deve ter contato com a chave em texto claro. Qual operação do KMS ele deve chamar?
A) `GenerateRandom`, seguido de `Encrypt`
B) `CreateKey`, com uma chave nova para cada arquivo
C) `GenerateDataKey`, descartando o campo `Plaintext`
D) `GenerateDataKeyWithoutPlaintext`

## 45 (marque 1)
Um serviço cifra dados com `Encrypt` informando o contexto de criptografia `{"cliente":"42"}`. Outro serviço, com permissão na mesma chave, recebe `InvalidCiphertextException` ao chamar `Decrypt`. Qual é a causa provável?
A) O contexto de criptografia não foi repetido na chamada de `Decrypt`
B) O contexto precisa ser enviado cifrado com a mesma chave
C) A chave foi rotacionada depois que os dados foram cifrados
D) O serviço que decifra precisa de `kms:Encrypt` além de `kms:Decrypt`

## 46 (marque 1)
Objetos no S3 devem ser cifrados em repouso com uma chave cujo uso apareça no CloudTrail e cujo acesso possa ser cortado pela empresa a qualquer momento, sem mudar a aplicação que lê. Qual opção escolher?
A) Criptografia no cliente com uma chave guardada na aplicação
B) SSE-S3 com a chave gerenciada pelo Amazon S3
C) SSE-KMS com chave gerenciada pelo cliente
D) SSE-KMS com a chave gerenciada pela AWS `aws/s3`

## 47 (marque 1)
Um bucket com SSE-KMS recebe milhões de objetos pequenos por hora. O custo de requisições ao KMS subiu e surgiram erros de limitação do serviço. A chave gerenciada pelo cliente deve ser mantida. O que fazer?
A) Ativar a S3 Bucket Key no bucket
B) Aumentar o período de rotação da chave
C) Criar uma chave do KMS para cada prefixo
D) Mudar a criptografia padrão para SSE-S3

## 48 (marque 2)
Um papel tem `s3:PutObject` em um bucket que usa SSE-KMS com chave gerenciada pelo cliente. Uploads simples e multipart devem funcionar para esse papel. Quais permissões na chave são necessárias? Escolha duas.
A) `kms:Decrypt`
B) `kms:PutKeyPolicy`
C) `kms:ReEncryptFrom`
D) `kms:GenerateDataKey`
E) `kms:CreateGrant`

## 49 (marque 1)
Uma norma interna exige que nenhum acesso a um bucket S3 ocorra por HTTP sem criptografia, inclusive de clientes antigos fora do controle da equipe. Como impor isso?
A) Ativar a criptografia padrão do bucket com uma chave do KMS gerenciada pelo cliente
B) Configurar os SDKs da equipe para usar somente endpoints HTTPS
C) Negar na política do bucket quando `aws:SecureTransport` for `false`
D) Ativar o versionamento e o Object Lock nos objetos do bucket

## 50 (marque 1)
Um sistema de saúde grava prontuários no DynamoDB. Alguns atributos devem ser cifrados antes de sair da aplicação, de modo que nem um administrador com leitura na tabela veja os valores. Qual abordagem usar?
A) Conexão TLS por um VPC endpoint do tipo gateway
B) Uma projeção que esconda os atributos nas consultas da aplicação
C) Criptografia em repouso com chave do KMS gerenciada pelo cliente
D) Criptografia no cliente com o AWS Database Encryption SDK

## 51 (marque 1)
Uma aplicação nova envia objetos com SSE-C (chaves fornecidas pelo cliente) a um bucket recém-criado. Os uploads retornam 403 AccessDenied, embora a política permita `s3:PutObject`. Qual é a causa?
A) Buckets novos vêm com SSE-C bloqueado, que precisa ser liberado de propósito
B) O SSE-C só pode ser usado em buckets com Object Lock ativado
C) O papel precisa de `kms:GenerateDataKey` na chave enviada no cabeçalho
D) O bucket precisa ter a chave do cliente cadastrada antes do upload

## 52 (marque 1)
Uma norma do setor pede que os objetos no S3 recebam duas camadas independentes de criptografia no servidor, com chaves do KMS e sem mudar o código que cifra os dados. O que usar?
A) DSSE-KMS como criptografia padrão do bucket
B) SSE-KMS com rotação automática anual da chave
C) SSE-S3 combinado com HTTPS obrigatório no bucket
D) SSE-KMS com uma chave multirregional replicada

## 53 (marque 1)
Uma chave simétrica do KMS, gerenciada pelo cliente e com material gerado pelo KMS, precisa ser rotacionada a cada 180 dias. As aplicações não podem mudar, e dados antigos devem continuar legíveis. O que fazer?
A) Cifrar de novo todos os dados com `ReEncrypt` a cada 180 dias
B) Pedir uma rotação sob demanda por uma tarefa a cada 180 dias
C) Criar uma chave a cada 180 dias e apagar a anterior
D) Ativar a rotação automática com período de 180 dias

## 54 (marque 1)
Uma aplicação assina documentos com uma chave assimétrica do KMS e a referencia pelo alias `alias/assinatura`. É preciso trocar a chave todo ano, sem alterar o código. Como fazer?
A) Ativar a rotação automática de 365 dias na chave assimétrica
B) Importar um novo material para dentro da mesma chave assimétrica
C) Criar uma nova chave e apontar o alias para ela, mantendo a anterior
D) Iniciar uma rotação sob demanda na chave assimétrica todo ano

## 55 (marque 2)
A função na conta A precisa decifrar dados com uma chave do KMS gerenciada pelo cliente que pertence à conta B. Quais configurações são necessárias? Escolha duas.
A) Na conta B, permitir a conta A ou o papel da função na política da chave
B) Na conta B, compartilhar a chave gerenciada pela AWS do serviço
C) Na conta A, criar um alias local que aponte para a chave da conta B
D) Na conta A, permitir `kms:Decrypt` no ARN da chave ao papel da função
E) Na conta B, criar um usuário do IAM com o mesmo nome do papel

## 56 (marque 1)
Uma chave do KMS só deve ser usada por um papel de aplicação quando a chamada vier por meio do Amazon S3, e nunca em chamadas diretas ao KMS. Como restringir?
A) Condição `kms:ViaService` com o endereço do S3 na Região
B) Condição `aws:SourceArn` com o ARN do bucket na política do papel
C) Condição `aws:SecureTransport` igual a `true` na política da chave
D) Condição `kms:CallerAccount` com o número da conta do bucket

## 57 (marque 1)
Parceiros sem conta na AWS precisam verificar, dentro dos próprios sistemas e sem acesso à rede, que um arquivo foi emitido pela sua empresa. A chave de assinatura não pode sair do KMS. O que usar?
A) Uma chave assimétrica do KMS para assinar e a chave pública entregue aos parceiros
B) Uma chave HMAC do KMS para gerar o código e a operação `VerifyMac` aos parceiros
C) Uma chave simétrica do KMS para cifrar o arquivo e a chave enviada aos parceiros
D) Um hash SHA-256 do arquivo publicado junto dele no mesmo local de download

## 58 (marque 1)
Uma distribuição do CloudFront usará o domínio `www.loja.example`. O certificado público do ACM foi emitido em `sa-east-1`, onde está a aplicação, mas não aparece na lista do CloudFront. O que fazer?
A) Solicitar o certificado no ACM em `us-east-1`
B) Criar a distribuição em `sa-east-1`
C) Mudar a validação do certificado para e-mail
D) Copiar o certificado do ACM para o bucket de origem

## 59 (marque 1)
O certificado público de um Application Load Balancer venceu porque ninguém respondeu ao e-mail de validação do ACM. A equipe quer que as próximas renovações ocorram sem nenhuma ação humana. O que fazer?
A) Emitir um certificado do ACM com validação por DNS e manter o CNAME
B) Emitir um certificado do ACM por e-mail com mais destinatários no domínio
C) Importar no ACM um certificado comprado de uma autoridade externa
D) Agendar uma função Lambda que solicite outro certificado por e-mail

## 60 (marque 1)
Um servidor NGINX em uma instância EC2, sem balanceador, precisa de um certificado público do ACM. A equipe usou a opção de exportação e quer evitar interrupção quando o certificado for renovado. O que ainda precisa ser feito?
A) Automatizar a exportação e a instalação da nova versão, acionadas pelo EventBridge
B) Nada, pois o ACM atualiza o certificado dentro da instância quando ele é renovado
C) Solicitar outro certificado a cada mês e trocar o nome do domínio no servidor
D) Associar o certificado ao perfil da instância para que o NGINX o leia do IAM

## 61 (marque 1)
Microsserviços internos precisam se autenticar entre si com certificados TLS para nomes privados, como `pedidos.interno`. Os clientes são controlados pela empresa. Qual serviço deve emitir os certificados?
A) AWS Private CA, com a raiz instalada nos clientes
B) AWS KMS, com uma chave assimétrica por serviço
C) AWS Certificate Manager, com certificados públicos
D) AWS Secrets Manager, com um certificado por segredo

## 62 (marque 1)
Uma API REST no API Gateway atenderá parceiros que devem apresentar um certificado de cliente X.509 durante a conexão TLS. Certificados de outras autoridades devem ser recusados. O que configurar?
A) Regra do AWS WAF que aceite só os endereços dos parceiros
B) Certificado de cliente gerado pelo API Gateway no estágio
C) TLS mútuo em um domínio personalizado, com truststore no S3
D) Autorizador Lambda que leia o certificado enviado no corpo

## 63 (marque 1)
Uma desenvolvedora precisa testar HTTPS em `localhost` na própria máquina, por alguns dias, sem custo e sem domínio público. O que ela deve usar?
A) Um certificado público do ACM solicitado para `localhost`
B) Um certificado autoassinado gerado com OpenSSL na máquina
C) O certificado de produção copiado do servidor web da empresa
D) Uma autoridade própria no AWS Private CA só para o teste

## 64 (marque 1)
Desenvolvedores acessam por SSH instâncias de teste com IP público, todos com a mesma chave privada, que já circulou por e-mail. A equipe quer acesso SSH controlado pelo IAM, sem chaves permanentes nas instâncias. O que usar?
A) O papel da instância com acesso ao segredo que guarda a chave
B) EC2 Instance Connect, que envia uma chave pública temporária
C) Um novo par de chaves do EC2, trocado todo mês pela equipe
D) Um certificado público do ACM instalado no servidor SSH

## 65 (marque 1)
Um banco Amazon RDS para MySQL novo precisa de uma senha mestra criada, guardada e rotacionada sem que a equipe mantenha funções de rotação. O que escolher na criação?
A) Guardar a senha como SecureString no Parameter Store
B) Definir a senha como parâmetro NoEcho no CloudFormation
C) Gerenciar as credenciais mestras no AWS Secrets Manager
D) Guardar a senha em um segredo com rotação por função Lambda

## 66 (marque 1)
Uma aplicação com alta disponibilidade lê a senha do banco no Secrets Manager. Na rotação com usuário único, algumas conexões falham por instantes. Como reduzir esse risco sem abandonar a rotação?
A) Ler sempre a versão marcada `AWSPREVIOUS`
B) Aumentar o cache do segredo para 24 horas
C) Usar a estratégia de usuários alternados
D) Rotacionar o segredo a cada quatro horas

## 67 (marque 1)
Uma aplicação pequena guarda dez valores de configuração, dos quais dois são chaves de API de terceiros. As chaves precisam ficar cifradas, não exigem rotação automática, e o custo deve ser o menor possível. Onde guardar?
A) Parameter Store, com String para os dez valores
B) Secrets Manager, com um segredo para cada valor
C) Parameter Store, com SecureString para as duas chaves
D) Variáveis de ambiente definidas no modelo do CloudFormation

## 68 (marque 1)
Uma função Lambda chama o Secrets Manager a cada invocação, o que soma latência e custo. A equipe quer cache local, sem escrever a lógica e sem depender da linguagem da função. O que usar?
A) A extensão Lambda da AWS para parâmetros e segredos
B) A simultaneidade provisionada com cinco ambientes prontos
C) Uma tabela do DynamoDB que replique os segredos
D) Uma variável de ambiente preenchida na implantação

## 69 (marque 2)
Uma função na conta A precisa ler um segredo do Secrets Manager da conta B. O papel da função já tem `secretsmanager:GetSecretValue`. O que falta na conta B? Escolha duas.
A) Um VPC endpoint do Secrets Manager compartilhado com a rede da conta A
B) A rotação automática ativada no segredo com intervalo de até trinta dias
C) Uma réplica do segredo na Região em que a função da conta A é executada
D) Uma política de recurso no segredo que permita o papel da conta A
E) Cifrar o segredo com chave gerenciada pelo cliente que permita o papel da conta A

## 70 (marque 1)
Uma definição de tarefa do ECS traz a senha do banco em texto claro no campo `environment`. O valor já está no Secrets Manager. Como entregar a senha ao contêiner sem mudar o código, que lê uma variável de ambiente?
A) Usar o campo `secrets` com `valueFrom` e autorizar só o papel da tarefa
B) Usar o campo `environment` com o ARN do segredo como valor da variável
C) Usar um arquivo `.env` com a senha gravado dentro da imagem do contêiner
D) Usar o campo `secrets` com `valueFrom` e autorizar o papel de execução

## 71 (marque 1)
Logs de uma aplicação no CloudWatch Logs às vezes trazem números de cartão. Eles devem aparecer mascarados para todos, exceto para uma pequena equipe de fraude. A aplicação não pode ser alterada agora. O que fazer?
A) Reduzir a retenção do grupo para um dia e exportar os logs para a equipe
B) Cifrar o grupo de logs com uma chave do KMS liberada só para a equipe
C) Criar um filtro de métrica que conte os números de cartão encontrados
D) Criar uma política de proteção de dados e dar `logs:Unmask` à equipe

## 72 (marque 1)
Uma empresa herdou centenas de buckets S3 e não sabe quais guardam dados pessoais, como nomes e documentos. Ela quer descobrir e classificar esses objetos de forma gerenciada. Qual serviço usar?
A) Amazon Inspector
B) Amazon GuardDuty
C) Amazon Macie
D) AWS Config

## 73 (marque 2)
Uma aplicação em EC2 acessa um Amazon RDS para PostgreSQL. A equipe quer eliminar a senha do banco e autorizar conexões pelo papel da instância. Quais passos são necessários? Escolha duas.
A) Ativar a autenticação IAM no banco e conceder `rds_iam` ao usuário
B) Gravar as chaves de acesso do papel no arquivo `pg_hba.conf`
C) Trocar o grupo de segurança do banco pelo papel da instância
D) Permitir `rds-db:connect` ao papel e usar um token como senha
E) Permitir `rds:DescribeDBInstances` ao papel e omitir a senha

## 74 (marque 1)
Um modelo do CloudFormation cria um recurso que precisa de uma senha guardada no Secrets Manager. A senha não pode aparecer no modelo, nos parâmetros nem no console do CloudFormation. O que usar?
A) Uma referência dinâmica `resolve:secretsmanager` na propriedade
B) Um parâmetro com `NoEcho` preenchido pelo operador
C) Uma saída da pilha exportada por outra pilha de segredos
D) Um mapeamento com a senha de cada ambiente no próprio modelo

## 75 (marque 1)
Notificações do S3 para uma fila SQS pararam depois que a fila passou a usar SSE-KMS com a chave gerenciada pela AWS `aws/sqs`. A política da fila permite o S3. Como corrigir e manter SSE-KMS?
A) Usar chave gerenciada pelo cliente que permita o serviço S3
B) Cifrar o bucket de origem com a mesma chave `aws/sqs`
C) Trocar a fila padrão por uma fila FIFO com a mesma chave
D) Adicionar o S3 à política da chave gerenciada pela AWS `aws/sqs`

## 76 (marque 1)
Uma aplicação recebe comentários de clientes em inglês e deve trocar nomes, e-mails e telefones por marcadores antes de gravar o texto. A equipe não quer treinar modelos nem manter expressões regulares. O que usar?
A) A análise de sentimento do Amazon Comprehend
B) Um job de descoberta do Amazon Macie
C) A detecção de PII do Amazon Comprehend
D) A criptografia do lado do servidor no destino

## 77 (marque 1)
Na primeira chamada de uma conta a um modelo do Amazon Bedrock vendido pelo AWS Marketplace, uma função Lambda recebe AccessDeniedException. O papel tem `bedrock:InvokeModel`, e o modelo está disponível na Região. Qual é a correção de menor privilégio?
A) Um administrador com permissões do Marketplace habilita o modelo uma vez na conta
B) Abrir a página Model access da Região comercial e esperar a aprovação do pedido
C) Criar um VPC endpoint do Bedrock Runtime para a sub-rede em que a função roda
D) Anexar ao papel da função a política gerenciada `AmazonBedrockFullAccess` em definitivo

## 78 (marque 1)
Uma aplicação usa a API `ConverseStream` do Bedrock com um único modelo. Qual permissão do IAM segue o menor privilégio?
A) `bedrock:*` no ARN do modelo com MFA obrigatória
B) `bedrock:InvokeModelWithResponseStream` no ARN do modelo
C) `bedrock:InvokeModel` em todos os modelos da Região
D) `bedrock:ConverseStream` no ARN do modelo escolhido pela equipe

## 79 (marque 1)
A empresa proibiu um modelo do Bedrock em todas as contas-membro. Um administrador cancelou a assinatura no Marketplace, mas o modelo voltou a funcionar após uma nova chamada. Como bloquear de fato?
A) Remover o modelo do catálogo mostrado no console do Bedrock
B) Apagar o acordo com `DeleteFoundationModelAgreement`
C) Negar em uma SCP as ações de inferência sobre esse modelo
D) Cancelar a assinatura também nas demais Regiões da conta

## 80 (marque 1)
Uma ferramenta de terceiros só aceita chave de API para chamar o Amazon Bedrock. Ela rodará em produção, em um contêiner com papel do IAM. Qual tipo de credencial é o recomendado?
A) Chave de acesso de um usuário do IAM, enviada como bearer token
B) Chave de API de curta duração, gerada a partir do papel e renovada
C) Chave de API de longa duração, com validade de um ano
D) Chave de API do API Gateway, associada a um plano de uso

## 81 (marque 1)
A segurança quer proibir chaves de API de longa duração no Amazon Bedrock Runtime e continuar aceitando as de curta duração. Qual política aplicar?
A) Negar `sts:AssumeRole` para os papéis que usam o Amazon Bedrock em produção
B) Negar `bedrock:CallWithBearerToken` em todos os recursos, sem condição alguma
C) Negar `bedrock:InvokeModel` quando `aws:MultiFactorAuthPresent` for `false`
D) Negar `bedrock:CallWithBearerToken` quando `bedrock:bearerTokenType` for `LONG_TERM`

## 82 (marque 2)
Uma função em sub-rede privada, sem rota para a internet, precisa invocar modelos do Amazon Bedrock. O código não deve mudar, e só um modelo pode ser alcançado por esse caminho. O que configurar? Escolha duas.
A) Um interface endpoint de `bedrock` com DNS privado ativado
B) Uma política no endpoint que permita invocar só aquele modelo
C) Um gateway endpoint do Bedrock na tabela de rotas da sub-rede
D) Um interface endpoint de `bedrock-runtime` com DNS privado
E) Um NAT gateway em sub-rede pública com IP elástico fixo

## 83 (marque 1)
O jurídico pergunta se prompts enviados a modelos de terceiros no Amazon Bedrock, em chamadas de inferência atendidas na AWS, chegam ao provedor do modelo ou servem para treiná-lo. Qual resposta está correta?
A) Não: o Bedrock não compartilha prompts e respostas com os provedores dos modelos
B) Sim, a menos que a chamada passe por um VPC endpoint com DNS privado
C) Não, desde que um guardrail mascare os dados pessoais em cada chamada
D) Sim, a menos que a empresa treine uma cópia própria do modelo no Bedrock

## 84 (marque 1)
Por exigência regulatória, a empresa não pode aceitar que o Amazon Bedrock retenha prompts e respostas, em nenhuma conta da organização. Como impor isso de forma central?
A) Cifrar todas as chamadas com uma chave do KMS da organização
B) Desativar o registro de invocações de modelo em todas as contas
C) Criar uma regra de ciclo de vida que apague os prompts no S3
D) Definir o modo de retenção `none` e impedir outros valores por SCP

## 85 (marque 1)
O assistente de um banco, feito no Amazon Bedrock, não pode dar recomendação de investimento, mesmo quando o cliente pergunta de forma indireta. Qual recurso de Guardrails usar?
A) Tópico negado, com definição do assunto e frases de exemplo
B) Filtro de informações sensíveis, com o tipo conta bancária
C) Filtro de conteúdo, com a categoria de violência em nível alto
D) Filtro de palavras, com os nomes dos principais investimentos

## 86 (marque 1)
Um resumidor de atendimentos no Bedrock deve continuar gerando o resumo, mas com nomes e e-mails trocados por marcadores como `{NAME}`. O que configurar no guardrail?
A) Filtro de informações sensíveis com ação de mascarar
B) Filtro de informações sensíveis com ação de bloquear
C) Filtro de informações sensíveis no modo de detecção
D) Tópico negado com a definição de dados pessoais

## 87 (marque 1)
Uma aplicação chama `InvokeModel` com um guardrail que tem o filtro de ataques de prompt. Tentativas óbvias de ignorar as instruções passam sem detecção, embora outros filtros funcionem. O que falta?
A) Aumentar a temperatura do modelo na chamada de inferência
B) Delimitar o texto do usuário com as tags de entrada do guardrail
C) Repetir as instruções do desenvolvedor no fim do prompt enviado
D) Ativar o registro de invocações de modelo na conta e na Região

## 88 (marque 1)
Uma equipe marca a entrada do usuário com tags de guardrail usando sempre o sufixo `abc`. Um teste mostrou que o usuário consegue fechar a tag e inserir texto não avaliado. Como corrigir?
A) Retirar as tags e avaliar o prompt inteiro
B) Gerar um sufixo aleatório a cada requisição
C) Trocar `abc` por um sufixo fixo mais longo
D) Aninhar uma segunda tag dentro da primeira

## 89 (marque 1)
Uma aplicação usa um modelo hospedado em seu próprio cluster, fora do Amazon Bedrock, e quer aplicar os mesmos guardrails da empresa às entradas e às respostas. O que fazer?
A) Chamar `Converse` com o endereço do cluster no `modelId`
B) Informar o ID do guardrail no cabeçalho do modelo próprio
C) Chamar `ApplyGuardrail` antes e depois da inferência
D) Exportar o guardrail em Cedar e executá-lo no cluster

## 90 (marque 1)
Várias equipes chamam o Bedrock pelo mesmo papel, e algumas esquecem de informar o guardrail corporativo. Como fazer com que chamadas de inferência sem esse guardrail falhem?
A) Definir o ID do guardrail em uma variável de ambiente das aplicações
B) Negar no IAM quando `bedrock:GuardrailIdentifier` for diferente do exigido
C) Criar um alarme sobre as invocações que não informaram um guardrail
D) Negar no IAM a ação `bedrock:ApplyGuardrail` para o papel compartilhado

## 91 (marque 1)
Antes de ativar um guardrail em produção, a equipe quer medir falsos positivos com tráfego real, sem bloquear nem alterar nenhuma resposta. Como configurar?
A) Força `NONE` em todos os filtros, com análise dos logs
B) Ação de detecção, com análise do rastreamento retornado
C) Ação de bloqueio, com uma mensagem de bloqueio em branco
D) Ação de mascarar, com reversão feita pela aplicação

## 92 (marque 1)
Um agente lê páginas da web com uma ferramenta e envia o resultado ao modelo em `toolResult`. Um teste mostrou que instruções escondidas na página mudam o comportamento do agente, apesar do guardrail com filtro de ataque de prompt. Qual medida reduz o risco?
A) Avaliar o texto da ferramenta com `ApplyGuardrail` antes de devolvê-lo
B) Usar um modelo com janela de contexto maior para ler a página toda
C) Elevar para `HIGH` a força do filtro de ataque de prompt no guardrail
D) Passar o texto da página na descrição da ferramenta, em `toolSpec`

## 93 (marque 1)
Um agente chama a ferramenta `emitir_reembolso` por um Amazon Bedrock AgentCore Gateway. Reembolsos acima de R$ 500 devem ser recusados sempre, mesmo que o modelo seja manipulado. Onde impor a regra?
A) Em uma política do AgentCore associada ao gateway, sobre o valor de entrada
B) No prompt de sistema do agente, com a instrução em destaque e exemplos
C) Na descrição da ferramenta, com o limite de valor escrito por extenso
D) Em um tópico negado de guardrail com a definição de reembolso alto

## 94 (marque 1)
Uma equipe associou um motor de políticas a um AgentCore Gateway. As decisões de negação aparecem nos logs, mas as chamadas às ferramentas continuam sendo executadas. Qual é a causa?
A) As políticas precisam de uma regra `permit` antes da `forbid`
B) O motor está associado ao gateway no modo `LOG_ONLY`
C) Os logs mostram decisões do IAM, e não as do motor
D) O gateway precisa ser recriado a cada política adicionada

## 95 (marque 1)
Um agente no AgentCore Runtime atende muitos usuários. Em testes, um usuário viu dados temporários de outro. O back-end enviava o mesmo `runtimeSessionId` para todos. Qual é a correção?
A) Apagar os arquivos temporários ao final de cada resposta do agente
B) Criar um agente separado no Runtime para cada usuário cadastrado
C) Gerar um ID de sessão por usuário e validar o vínculo no back-end
D) Reduzir o tempo de inatividade da sessão para o menor valor possível

## 96 (marque 1)
Um agente deve ler a agenda de cada funcionário em um serviço externo com OAuth 2.0, somente após o consentimento da pessoa. O código do agente não deve guardar tokens nem segredos. O que usar?
A) AgentCore Identity, com o fluxo authorization code e o cofre de tokens
B) AgentCore Identity, com o fluxo client credentials para todos os usuários
C) AgentCore Memory, com o token de cada funcionário salvo como preferência
D) Uma chave de API única do serviço externo na variável de ambiente do agente

## 97 (marque 1)
Um fluxo no AWS Step Functions usa um modelo para propor o encerramento de contas de clientes. Nenhuma conta pode ser encerrada sem a aprovação de um analista, que pode levar dias. Como implementar com pouco código?
A) Um segundo modelo que avalie e aprove a proposta feita pelo primeiro
B) Um estado com `.waitForTaskToken`, retomado pela decisão do analista
C) Um estado Wait de sete dias, seguido do encerramento automático da conta
D) Uma função Lambda que consulte a decisão em repetição até recebê-la

## 98 (marque 1)
A equipe ativou o registro de invocações do Bedrock no CloudWatch Logs. O guardrail mascara CPFs, mas os logs mostram os prompts com os números originais. Como proteger os logs mantendo o registro?
A) Aplicar uma política de proteção de dados no grupo de logs
B) Mudar a ação do guardrail de mascarar para bloquear
C) Cifrar o grupo de logs com uma chave gerenciada pelo cliente
D) Trocar a API `InvokeModel` pela API `Converse` na aplicação

## 99 (marque 1)
Uma aplicação grava em log a resposta completa da API `Converse`, com o `trace` do guardrail ativado. A auditoria achou e-mails reais nesses logs, embora o texto devolvido ao cliente esteja mascarado. De onde eles vêm?
A) Do texto de saída, que só é mascarado depois de ser gravado
B) Do campo `usage`, que lista as entidades cobradas na avaliação
C) Do campo `match` do rastreamento, que traz o valor original
D) Do CloudTrail, que copia os prompts para o log da aplicação

## 100 (marque 1)
Um agente no AgentCore Runtime envia spans com o OpenTelemetry da AWS (ADOT). As mensagens trocadas com o modelo contêm dados de saúde, que não podem sair do processo da aplicação. O que configurar?
A) Uma política de proteção de dados no grupo de logs dos spans
B) `AWS_REDACT_SPAN_ATTRIBUTES` com os atributos das mensagens
C) Um processador de redação em um coletor gerenciado no Runtime
D) Uma chave do KMS gerenciada pelo cliente no destino dos spans

## 101 (marque 2)
Um desenvolvedor usa um agente de código, como o Kiro, com servidores MCP e execução de comandos no terminal. Quais práticas reduzem o risco de ações indevidas? Escolha duas.
A) Aprovar automaticamente só ferramentas confiáveis e de leitura
B) Impedir que o agente leia arquivos com segredos, como `.env`
C) Usar o modo supervisionado como único controle de segurança
D) Dar ao agente credenciais de administrador da conta de produção
E) Liberar todos os comandos com `*` para evitar interrupções

## 102 (marque 1)
Um desenvolvedor autônomo usa o Kiro com login pessoal em um projeto confidencial. Ele quer que o conteúdo do projeto não seja usado para melhoria do serviço. O que fazer?
A) Nada, pois o conteúdo de contas individuais nunca é usado para esse fim
B) Desmarcar nas configurações a coleta de conteúdo para melhoria do serviço
C) Desativar só o envio de métricas de uso e de desempenho nas configurações
D) Cifrar o repositório local com uma chave do KMS gerenciada pelo cliente

## 103 (marque 2)
Um modelo gera consultas a partir de perguntas de clientes, e a aplicação as executa em um banco com o usuário administrador. Quais mudanças limitam o dano de uma injeção de prompt? Escolha duas.
A) Executar com um usuário de banco só de leitura e restrito ao cliente
B) Validar a saída do modelo contra operações e parâmetros permitidos
C) Pedir no prompt de sistema que o modelo nunca apague dados do banco
D) Registrar as consultas executadas para análise mensal da equipe
E) Aumentar o limite de tokens para o modelo explicar cada consulta

## 104 (marque 1)
Um agente no AgentCore Runtime usa autorização IAM e foi colocado atrás de um AgentCore Gateway com políticas e guardrails. Um teste mostrou que clientes internos ainda chamam o Runtime direto. Como fechar esse desvio?
A) Repetir os guardrails no prompt de sistema do agente, com exemplos de recusa
B) Publicar o endereço do gateway na documentação interna como caminho oficial
C) Aplicar no Runtime uma política de recurso que aceite só o papel do gateway
D) Aumentar o tamanho mínimo exigido para o ID de sessão enviado pelos clientes

## 105 (marque 1)
Uma aplicação invoca um modelo do Bedrock por um perfil de inferência entre Regiões. O papel permite `bedrock:InvokeModel` só no ARN do perfil, e as chamadas retornam AccessDenied. O que falta na política?
A) O ARN de um VPC endpoint em cada Região de destino do perfil
B) O ARN do modelo base nas Regiões de destino do perfil
C) A ação `bedrock:CreateInferenceProfile` no ARN do perfil
D) A ação `sts:AssumeRole` em cada Região de destino do perfil

## 106 (marque 1)
Uma desenvolvedora empacota em um notebook com macOS uma função Lambda em Python que usa uma biblioteca com extensões em C. Na nuvem, a função `x86_64` falha ao importar a biblioteca com erro de formato binário. O projeto usa AWS SAM. Qual é a correção mais simples?
A) Definir `PYTHONPATH` com o caminho da biblioteca nas variáveis de ambiente
B) Aumentar a memória da função para carregar a biblioteca nativa
C) Gerar o pacote com `sam build --use-container`
D) Mover a mesma pasta de dependências para uma camada do Lambda

## 107 (marque 1)
Um pipeline publica imagens no Amazon ECR com o número da versão como tag. Um reenvio acidental trocou o conteúdo da tag `2.4.1`, já em produção. A equipe quer impedir isso para as versões, mas ainda precisa mover a tag `latest`. O que configurar no repositório?
A) Imutabilidade de tags sem exclusões, com `latest` recriada a cada envio
B) A verificação de imagens no envio, com alerta para tags que já existem
C) Imutabilidade de tags com um filtro de exclusão para `latest`
D) Uma política de ciclo de vida que preserve as imagens com tag de versão

## 108 (marque 1)
Cada build move a tag `dev` para a imagem nova em um repositório do Amazon ECR. As imagens antigas ficam sem tag e já ocupam centenas de gigabytes. A equipe quer removê-las 14 dias após o envio, sem manter código. Qual é a solução?
A) Uma política de repositório que negue o acesso a imagens com mais de 14 dias
B) Uma política de ciclo de vida que expire imagens `untagged` com mais de 14 dias
C) Uma regra de ciclo de vida do Amazon S3 no bucket em que o ECR guarda as camadas
D) Uma função Lambda agendada que liste as imagens e chame `BatchDeleteImage`

## 109 (marque 1)
A imagem de um serviço em Go tem 1,2 GB porque inclui o compilador e o código-fonte. Em execução, só o binário é usado. Qual mudança no Dockerfile reduz o tamanho da imagem final com um único comando de build?
A) Uma instrução `RUN rm -rf` no fim do arquivo para apagar o compilador e as fontes
B) Uma instrução `ENTRYPOINT` que aponte diretamente para o binário compilado
C) Build em múltiplos estágios, copiando o binário para uma imagem base mínima
D) Uma instrução `EXPOSE` apenas com a porta que o binário usa em execução

## 110 (marque 1)
Um Dockerfile em Node.js faz `COPY . .` e depois `RUN npm ci`. Qualquer alteração no código obriga a reinstalar todas as dependências, que mudam raramente. Como aproveitar melhor o cache de camadas?
A) Copiar `package.json` e o arquivo de lock, rodar `npm ci` e só então copiar o código
B) Adicionar `package.json` ao `.dockerignore` para que ele não invalide o cache
C) Unir as instruções `COPY` e `RUN` em um estágio separado e copiar todo o resultado dele
D) Trocar `npm ci` por `npm install`, que reaproveita os pacotes já instalados

## 111 (marque 1)
Uma auditoria exige provar que produção executa exatamente os mesmos bytes de imagem aprovados em homologação, mesmo que alguém mova uma tag no Amazon ECR. Como a definição de tarefa do Amazon ECS deve referenciar a imagem?
A) Pela tag `latest` com implantação forçada
B) Pela tag com o hash do commit do Git
C) Pelo digest, no formato `repositorio@sha256:...`
D) Pela tag semântica, com o número da compilação como sufixo

## 112 (marque 1)
Um projeto do AWS CodeBuild em instância Linux executa `docker build` e falha com a mensagem de que não consegue se conectar ao daemon do Docker. O buildspec funciona na máquina do desenvolvedor. O que deve ser ajustado no projeto?
A) Habilitar o modo privilegiado do ambiente
B) Aumentar o tempo limite do build no projeto
C) Associar o projeto a uma VPC com NAT gateway
D) Conceder `ecr:PutImage` ao papel do CodeBuild

## 113 (marque 1)
A mesma imagem de contêiner deve rodar em tarefas do AWS Fargate `X86_64` e `ARM64`. Os desenvolvedores querem uma só tag, e cada tarefa deve receber a variante certa. O que publicar no Amazon ECR?
A) Uma imagem `amd64`, que o Fargate converte ao iniciar tarefas `ARM64`
B) Uma imagem com os dois binários e a variável `RUNTIME_PLATFORM` na tarefa
C) Duas imagens enviadas em sequência com a mesma tag, uma por arquitetura
D) Uma lista de manifestos que aponte para a variante de cada arquitetura

## 114 (marque 1)
Os builds de uma empresa falham de vez em quando por limite de downloads do Docker Hub. A equipe quer continuar usando as imagens públicas, mas obtê-las pelo Amazon ECR, com atualização automática e sem scripts de cópia. O que usar?
A) A replicação entre Regiões do registro privado do ECR
B) O cache local de camadas do Docker no projeto do CodeBuild
C) Uma regra de pull through cache no registro privado do ECR
D) Um repositório no ECR Public com o mesmo nome da imagem

## 115 (marque 1)
Várias equipes publicam bibliotecas npm internas e também consomem pacotes públicos. A empresa quer um endereço único para os dois casos, autenticação com IAM e cópia dos pacotes públicos já usados. Qual solução atende com menos operação?
A) AWS CodeArtifact com uma conexão externa ao registro público do npm
B) Um repositório do Amazon ECR com uma tag para cada versão de biblioteca
C) Um bucket do Amazon S3 com os pacotes compactados e uma política por equipe
D) Um servidor Verdaccio no Amazon ECS com autenticação federada

## 116 (marque 2)
Um projeto do CodeBuild executa `aws codeartifact login` para instalar pacotes de um repositório do CodeArtifact e recebe acesso negado. O papel de serviço já permite ler o endpoint e os pacotes. Quais permissões ainda faltam para obter o token? Escolha duas.
A) `sts:GetServiceBearerToken` para o serviço CodeArtifact
B) `codeartifact:PublishPackageVersion` no repositório
C) `secretsmanager:GetSecretValue` no segredo do token
D) `codeartifact:GetAuthorizationToken` no domínio
E) `iam:PassRole` no papel de serviço do CodeArtifact

## 117 (marque 1)
Uma equipe gera um arquivo ZIP diferente para cada ambiente porque os endereços dos serviços estão no código. Um erro só apareceu em produção, no pacote que não havia sido testado. Qual prática corrige a causa?
A) Repetir os testes unitários no momento da implantação em produção
B) Gerar os pacotes de todos os ambientes no mesmo build e testar cada um deles
C) Gerar um único artefato e ler a configuração do ambiente em tempo de execução
D) Manter uma branch por ambiente com o endereço correto gravado no código

## 118 (marque 1)
Um time quer ligar uma funcionalidade nova para os usuários aos poucos, durante 30 minutos, e desligá-la na hora em caso de problema, sem implantar código de novo. A aplicação roda em contêineres e em funções Lambda. O que usar?
A) Uma feature flag no AWS AppConfig com estratégia de implantação linear
B) Uma variável de ambiente em cada função Lambda e em cada definição de tarefa
C) Uma nova versão publicada com o AWS CodeDeploy em modo canário
D) Um parâmetro `String` no Parameter Store lido a cada requisição

## 119 (marque 1)
Um arquivo JSON inválido foi publicado pelo AWS AppConfig e derrubou a aplicação. A equipe quer que configurações fora do formato esperado sejam recusadas antes de chegar a qualquer cliente. O que deve ser adicionado?
A) Um alarme do CloudWatch no ambiente do AppConfig
B) Um validador com JSON Schema no perfil de configuração
C) Um bloco `try/catch` na leitura da configuração em cada cliente
D) Uma estratégia de implantação com intervalo de bake maior

## 120 (marque 1)
Uma empresa publica configurações pelo AWS AppConfig ao longo de 20 minutos. Se a taxa de erros da API subir nesse período, a configuração anterior deve voltar sem ação humana. Já existe um alarme do CloudWatch para os erros. O que fazer?
A) Adicionar uma função Lambda como validador do perfil de configuração
B) Associar o alarme ao ambiente do AppConfig
C) Assinar o alarme em um tópico SNS que avise o plantão
D) Associar o alarme a um grupo de implantação do CodeDeploy

## 121 (marque 1)
Uma função Lambda lê configurações do AWS AppConfig chamando a API em cada invocação, o que aumenta a latência e o número de chamadas. A equipe quer cache local com pouco código. O que recomendar?
A) Gravar a configuração em `/tmp` durante o build do pacote da função
B) Adicionar a extensão do AWS AppConfig Agent e ler de `localhost:2772`
C) Colocar um cluster do ElastiCache na VPC entre a função e o AppConfig
D) Copiar a configuração para variáveis de ambiente a cada implantação

## 122 (marque 2)
Uma aplicação guarda parâmetros como `/loja/prod/db/host` e `/loja/prod/db/senha` no Parameter Store, alguns do tipo `SecureString`. Ela precisa carregar todos os valores do ambiente com poucas chamadas e já decifrados. O que é necessário? Escolha duas.
A) Permitir ao papel da aplicação `kms:Decrypt` na chave usada nos parâmetros
B) Chamar `GetParametersByPath` em `/loja/prod` com `Recursive` e `WithDecryption`
C) Converter os parâmetros `SecureString` para o tipo `StringList`
D) Permitir ao papel da aplicação `kms:GenerateDataKey` na chave usada nos parâmetros
E) Chamar `DescribeParameters` com um filtro pelo caminho `/loja/prod`

## 123 (marque 1)
Um template do CloudFormation cria um banco do Amazon RDS. A senha está no AWS Secrets Manager e não pode aparecer no template nem nos parâmetros da stack. Como informar a senha ao recurso?
A) Com um parâmetro `NoEcho` preenchido pelo pipeline a partir do segredo
B) Com uma referência dinâmica `{{resolve:secretsmanager:...}}` na propriedade da senha
C) Com um `Output` exportado pela stack que criou o segredo e `Fn::ImportValue`
D) Com um valor em `Mappings` cifrado em Base64 e lido por `Fn::FindInMap`

## 124 (marque 2)
Uma API REST do API Gateway tem os estágios `dev` e `prod`. Cada estágio deve chamar o alias de mesmo nome da função Lambda `pedidos`, sem duplicar a API. Quais passos são necessários? Escolha duas.
A) Usar uma variável de estágio na integração, como `pedidos:${stageVariables.alias}`
B) Ativar o cache nos dois estágios com o nome do alias como chave
C) Permitir, na política de cada alias, que o API Gateway invoque a função
D) Definir na função uma variável de ambiente com o nome do estágio
E) Criar um mapa de caminhos em um domínio personalizado para cada alias

## 125 (marque 1)
Um desenvolvedor adicionou um recurso a uma API REST no console do API Gateway. O teste no console funciona, mas a URL do estágio `prod` devolve erro para o novo caminho. O que falta?
A) Implantar a API no estágio `prod`
B) Habilitar CORS no novo recurso da API
C) Limpar o cache do estágio `prod`
D) Criar um plano de uso para o novo recurso

## 126 (marque 1)
Uma equipe quer enviar 5% das requisições do estágio `prod` de uma API REST para uma nova implantação da API, comparar os logs das duas e depois promover ou descartar a mudança. A URL não pode mudar. Qual recurso usar?
A) Um segundo estágio `prod-novo` com limitação de 5% das requisições
B) Implantação canário no estágio `prod` do API Gateway
C) Um validador de requisições que aceite 5% das chamadas na nova versão
D) Uma chave de API entregue a 5% dos clientes com um plano de uso próprio

## 127 (marque 1)
Uma empresa mantém duas versões de uma API em APIs REST separadas. Os clientes devem acessar `api.exemplo.com/v1` e `api.exemplo.com/v2`, sem conhecer os endereços gerados pelo API Gateway. O que configurar?
A) Dois registros CNAME no Route 53, um para `/v1` e outro para `/v2`
B) Uma variável de estágio com o número da versão em cada uma das APIs
C) Um domínio personalizado com mapeamentos de caminho para o estágio de cada API
D) Dois estágios chamados `v1` e `v2` na API mais recente

## 128 (marque 2)
Uma API REST interna deve ser acessível somente a partir de uma VPC, sem passar pela internet pública. Os clientes são instâncias em sub-redes privadas. Quais configurações são necessárias? Escolha duas.
A) Criar a API com tipo de endpoint regional e um grupo de segurança que aceite só a VPC
B) Anexar à API uma política de recursos que permita acesso pelo endpoint da VPC
C) Colocar a API otimizada para borda atrás de um peering com a VPC dos clientes
D) Criar a API com tipo de endpoint privado e um endpoint de interface `execute-api`
E) Criar um VPC link que conecte a API ao Network Load Balancer das instâncias

## 129 (marque 1)
Um pipeline do CodePipeline deve usar como origem um repositório no GitHub. A equipe de segurança não aceita tokens pessoais guardados na conta e quer que o pipeline inicie a cada push. Qual é a configuração indicada?
A) Uma conexão do AWS CodeConnections usada na ação de origem
B) Um token pessoal no Secrets Manager referenciado na ação de origem
C) Uma chave SSH de um desenvolvedor registrada no usuário do IAM do pipeline
D) Uma cópia do repositório no Amazon S3 atualizada por uma tarefa agendada

## 130 (marque 1)
Um projeto do CodeBuild ligado ao GitHub deve rodar testes quando um pull request para a branch `main` é aberto ou atualizado, e ignorar os demais eventos. Como configurar sem escrever código?
A) Um webhook com filtros para eventos de pull request e a branch base `main`
B) Um webhook sem filtros e um teste da branch no início do `buildspec.yml`
C) Uma regra agendada do EventBridge que consulte os pull requests abertos
D) Um gatilho agendado do CodeBuild com a branch `main` como versão de origem

## 131 (marque 1)
Ao atualizar uma função Lambda, a implantação falha porque as variáveis de ambiente, com muitas regras de negócio em JSON, somam mais de 4 KB. As regras mudam toda semana. Qual é a melhor correção?
A) Guardar as regras no AWS AppConfig e só os identificadores na função
B) Pedir ao suporte o aumento da cota de variáveis de ambiente da função
C) Dividir o JSON em várias variáveis de ambiente menores
D) Incluir o JSON no pacote da função e publicar uma versão por semana

## 132 (marque 1)
Uma equipe quer usar no Lambda uma imagem de contêiner baseada em uma distribuição Linux corporativa, em vez das imagens base da AWS. A imagem inicia, mas a função não recebe eventos. O que falta na imagem?
A) O cliente de interface de runtime do Lambda para a linguagem usada
B) A instrução `EXPOSE 443` para liberar a entrada de eventos no contêiner
C) O agente do Amazon ECS configurado com o nome do cluster de destino
D) Um servidor HTTP que escute na porta 8080 e receba os eventos do Lambda

## 133 (marque 1)
Um projeto do CodeBuild baixa as mesmas dependências do Maven em todos os builds. Os builds ocorrem poucas vezes por dia, em hosts diferentes, e a equipe quer reaproveitar os downloads. Qual opção é a mais adequada?
A) Cache local de origem, com todos os arquivos `.m2` incluídos no próprio repositório
B) Cache local personalizado com o diretório `.m2` no host do build
C) Cache no Amazon S3 com o diretório `.m2` listado em `cache/paths` do buildspec
D) Artefatos secundários com a pasta `.m2` publicados ao fim de cada build

## 134 (marque 1)
O pacote ZIP de uma função Lambda tem 80 MB compactado e 190 MB descompactado. O envio direto com `aws lambda update-function-code --zip-file` é recusado. Como publicar o pacote sem mudar a aplicação?
A) Enviar o ZIP ao Amazon S3 e informar o bucket e a chave na atualização
B) Dividir o ZIP em duas partes e enviá-las com chamadas sucessivas
C) Aumentar o armazenamento efêmero `/tmp` da função para 1 GB
D) Usar o editor de código do console do Lambda, que aceita pacotes bem maiores

## 135 (marque 1)
Quinze funções Lambda em Python incluem no próprio pacote a mesma biblioteca interna de 30 MB. Os envios são lentos, e a biblioteca muda bem menos que o código das funções. Como tornar as implantações mais eficientes?
A) Unir as quinze funções em uma só, com um roteador interno
B) Ativar a concorrência provisionada para manter a biblioteca carregada
C) Publicar a biblioteca em uma camada do Lambda e associá-la às funções
D) Guardar a biblioteca no S3 e baixá-la no início de cada invocação

## 136 (marque 1)
Um desenvolvedor quer executar em sua máquina uma função definida em um template do AWS SAM, com um evento salvo em `eventos/pedido.json`, e depurar o código antes de implantar qualquer recurso. Qual comando atende?
A) `sam validate --template eventos/pedido.json --lint`
B) `sam local invoke ProcessaPedido --event eventos/pedido.json`
C) `sam remote invoke ProcessaPedido --event-file eventos/pedido.json`
D) `sam local start-lambda ProcessaPedido --event eventos/pedido.json`

## 137 (marque 1)
Uma equipe vai testar uma função acionada por uploads no Amazon S3 e precisa de um JSON com a mesma estrutura da notificação real, mas com o nome do bucket e da chave de teste. Ainda não há bucket criado. Qual é o caminho mais rápido?
A) Escrever o JSON à mão só com os campos `bucket` e `key` na raiz
B) Criar um bucket, enviar um arquivo e copiar o evento registrado nos logs da função
C) Gerar o evento com `sam local generate-event s3 put`, informando `--bucket` e `--key`
D) Exportar o esquema da função com `aws lambda get-function-configuration`

## 138 (marque 1)
Uma desenvolvedora de front-end precisa chamar por HTTP, na própria máquina, várias rotas de uma API definida em um template do AWS SAM. As alterações no código das funções devem aparecer sem implantar na AWS. O que ela deve executar?
A) `sam logs --tail`
B) `sam local start-api`
C) `sam deploy --guided`
D) `sam local invoke`

## 139 (marque 1)
Cinco desenvolvedores da mesma conta testam uma função no console do Lambda e recriam o mesmo evento de teste, pois cada um só vê os seus. Eles querem um evento comum, editável por todos com permissão. O que fazer?
A) Salvar o evento de teste como compartilhável
B) Publicar uma versão da função com o evento na descrição
C) Salvar o evento como privado e informar o ARN dele aos colegas
D) Anexar o evento à função como uma camada do Lambda

## 140 (marque 1)
Depois de implantar uma stack do AWS SAM em homologação, uma equipe quer que o pipeline invoque a função real com um evento em arquivo. O objetivo é validar as permissões do papel do IAM e o acesso às tabelas do DynamoDB. Qual comando usar?
A) `sam local start-lambda` com `--warm-containers`
B) `sam remote invoke` com `--stack-name` e `--event-file`
C) `sam validate` com `--lint` e `--template-file`
D) `sam local invoke` com `--event` e `--env-vars`

## 141 (marque 1)
O back-end de uma API ficará pronto em um mês, mas a equipe de aplicativo precisa começar agora com respostas no formato acordado. A API REST já está modelada no API Gateway. Qual é a opção com menor custo e sem código?
A) Integração com uma função Lambda que devolve respostas fixas
B) Integração HTTP com um servidor de testes em uma instância do EC2
C) Cache do estágio pré-carregado com as respostas acordadas
D) Integração do tipo `MOCK` com modelos de mapeamento na resposta

## 142 (marque 1)
Uma API REST usa integração `MOCK` para simular um parceiro. Os testes precisam receber sucesso ou erro 500 conforme o parâmetro de consulta `cenario`, sem adicionar um back-end. Como fazer isso?
A) Criar um validador de requisição que recuse `cenario=erro`
B) Criar um estágio por cenário, cada um com um limite de requisições
C) Definir uma resposta de gateway padrão 5XX com o corpo de erro
D) Escolher o `statusCode` com uma condição no modelo de mapeamento da requisição

## 143 (marque 1)
Um projeto do AWS CDK precisa de um teste rápido, sem acesso à conta, que garanta que toda alteração mantenha a fila SQS com criptografia e com uma política de redirecionamento para a DLQ. O que usar?
A) Um teste com `integ-runner`, que implanta a stack e verifica a fila
B) Um teste de `cdk bootstrap` executado antes da síntese do template
C) Asserções do módulo `aws-cdk-lib/assertions` sobre o template sintetizado
D) O comando `cdk diff` comparando o código com a stack de produção

## 144 (marque 1)
Um template do CloudFormation passou em `aws cloudformation validate-template`, mas a criação da stack falhou por um valor inválido em uma propriedade de um recurso. A equipe quer detectar esse tipo de erro no commit, sem criar recursos. O que adicionar?
A) O `cfn-lint` no pre-commit e no build
B) Uma segunda chamada a `validate-template`
C) Uma política de stack que negue atualizações
D) Uma detecção de drift logo após o commit

## 145 (marque 1)
Antes de atualizar uma stack de produção do CloudFormation, a equipe precisa saber quais recursos serão modificados ou substituídos e aprovar isso. Nada pode ser alterado antes da aprovação. O que usar?
A) Um conjunto de alterações, revisado e depois executado
B) Uma atualização direta com reversão automática ativa
C) Uma stack temporária idêntica, criada com o template novo
D) Uma detecção de drift feita com o template novo

## 146 (marque 1)
Uma função Lambda é usada por clientes que guardam o ARN nas configurações. A equipe quer que produção use sempre uma versão testada, enquanto `dev` acompanha o código mais recente, sem que os clientes mudem o ARN. Qual desenho atende?
A) O ARN sem qualificador em produção e uma cópia da função para `dev`
B) Uma versão publicada por ambiente, com os clientes usando o ARN da versão
C) Um alias `prod` para uma versão publicada e um alias `dev` para `$LATEST`
D) Um alias `prod` para `$LATEST`, com um alias `dev` para a versão anterior

## 147 (marque 1)
Um desenvolvedor monta um evento de teste para uma função com integração proxy do API Gateway. A função executa `JSON.parse(event.body)` e falha no teste, mas funciona com chamadas reais. O evento contém `"body": {"id": 7}`. Qual é o ajuste?
A) Definir `isBase64Encoded` como verdadeiro no evento de teste
B) Acrescentar ao evento o cabeçalho `Content-Type: application/json`
C) Enviar o corpo como texto JSON escapado no evento
D) Trocar no código `JSON.parse(event.body)` por `event.body`

## 148 (marque 1)
Um método de uma API REST transforma a requisição com um modelo de mapeamento, e o back-end recebe um campo vazio. O desenvolvedor quer enviar um corpo de exemplo e ver o conteúdo após a transformação, sem implantar a API. O que usar?
A) O rastreamento do AWS X-Ray ativado no estágio de desenvolvimento da API REST
B) O cache do estágio, com a chave formada pelo corpo da requisição
C) O teste de método do API Gateway, no console ou com `test-invoke-method`
D) A exportação da API em OpenAPI com as extensões do API Gateway

## 149 (marque 1)
Um site no AWS Amplify Hosting usa o GitHub como origem. O time quer que cada pull request gere uma URL temporária para revisão, removida quando o pull request é fechado. O que habilitar?
A) Uma variável de ambiente por branch com o endereço da revisão
B) Uma regra de redirecionamento de URLs com o número do pull request
C) A conexão manual de uma branch do Amplify para cada pull request
D) As pré-visualizações web para pull requests na branch de destino

## 150 (marque 2)
Um aplicativo no AWS Amplify Hosting publica a branch `main` em produção. O time quer que toda branch `feature/*` vire um ambiente automaticamente e que só pessoas autorizadas vejam esses ambientes. O que configurar? Escolha duas.
A) Detecção automática de branches com o padrão `feature/*`
B) Controle de acesso com usuário e senha nas branches de funcionalidade
C) Um segundo aplicativo do Amplify para cada branch de funcionalidade
D) Uma regra de reescrita que devolva erro 404 para `feature/*`
E) Um domínio personalizado associado só à branch `main`

## 151 (marque 1)
Uma empresa criava os ambientes `teste` e `producao` de um serviço em contêineres com o AWS Copilot CLI, cujo suporte já terminou. Um serviço novo precisa dos mesmos ambientes isolados, com infraestrutura como código mantida pela AWS. O que recomendar?
A) Tarefas do ECS criadas no console, uma por ambiente, com registro em planilha
B) Um só cluster e um só serviço do ECS, com a tag `producao` ou `teste`
C) Os comandos `copilot env init` com versões fixas da ferramenta
D) Uma stack do AWS CDK por ambiente, com construtos do Amazon ECS

## 152 (marque 1)
Durante o desenvolvimento de um projeto SAM, cada teste na nuvem exige um `sam deploy` completo, que leva minutos mesmo quando só mudou uma linha de uma função. A stack é pessoal, de desenvolvimento. O que acelera esse ciclo?
A) Reduzir o tempo limite da função para apressar a atualização
B) Executar `sam deploy` com a opção `--no-execute-changeset` a cada alteração
C) Deixar em execução `sam sync --watch` na stack de desenvolvimento
D) Executar `sam package` a cada alteração salva no editor

## 153 (marque 1)
Um projeto SAM é implantado em `dev` e `prod` com nomes de stack, Regiões e parâmetros diferentes. As pessoas erram ao digitar as opções na linha de comando. Como padronizar os valores no repositório?
A) Criar dois templates iguais, com os valores de cada ambiente gravados neles
B) Guardar as opções em `Outputs` da stack para uso na próxima implantação
C) Definir uma seção por ambiente no `samconfig.toml` e usar `--config-env`
D) Exportar as opções como variáveis de ambiente no terminal de cada pessoa

## 154 (marque 2)
Os testes unitários de um projeto rodam no AWS CodeBuild, mas para saber qual caso falhou é preciso ler o log inteiro. A equipe quer ver casos, falhas e tendências no console do CodeBuild. Quais passos são necessários? Escolha duas.
A) Enviar os logs ao CloudWatch e criar um filtro de métrica para as falhas
B) Declarar os arquivos de resultado na seção `reports` do buildspec
C) Configurar o executor de testes para gravar os resultados em JUnit XML
D) Aumentar o nível de detalhe do executor de testes no comando do build
E) Declarar os arquivos de resultado na seção `artifacts` do buildspec

## 155 (marque 1)
Uma suíte com 1.200 arquivos de teste leva 50 minutos em um único build do CodeBuild. Os testes são independentes entre si. A equipe quer reduzir o tempo dividindo os arquivos, sem manter listas manuais. Qual é a melhor opção?
A) Vários projetos do CodeBuild, cada um com uma pasta fixa de testes
B) Build em lote com `build-fanout` e o comando `codebuild-tests-run`
C) Um tempo limite de 15 minutos no projeto, com nova tentativa ao falhar
D) Cache no Amazon S3 com os resultados dos testes da execução anterior

## 156 (marque 2)
Uma imagem com a tag `git-3f9c2a1` foi aprovada em homologação. O serviço de produção no Amazon ECS usa a tag `prod`, e a equipe quer promover a mesma imagem no mesmo repositório do Amazon ECR, sem reconstruí-la. O serviço deve passar a usá-la de imediato. Quais ações são necessárias? Escolha duas.
A) Exportar a imagem para o Amazon S3 e importá-la com outra tag
B) Refazer o build do commit `3f9c2a1` usando a tag `prod`
C) Adicionar a tag `prod` ao manifesto da imagem já aprovada
D) Renomear o repositório de homologação para o nome de produção
E) Forçar uma nova implantação do serviço no Amazon ECS

## 157 (marque 1)
Uma equipe usa o Kiro para gerar testes unitários, mas cada desenvolvedor recebe testes com bibliotecas e nomes diferentes. Eles querem que as convenções do projeto sejam seguidas sem repeti-las em cada pedido. O que fazer?
A) Descrever as convenções em arquivos de steering versionados em `.kiro/steering`
B) Enviar as convenções no início de cada conversa com o assistente
C) Aceitar os testes gerados e corrigir as convenções durante a revisão
D) Aumentar a meta de cobertura de testes exigida no pipeline

## 158 (marque 1)
Um desenvolvedor quer que os testes relacionados sejam executados sempre que o agente do Kiro salvar um arquivo em `src/`, sem precisar pedir isso a cada tarefa. Qual recurso configurar?
A) Um hook do Kiro acionado ao salvar arquivos que correspondam a `src/`
B) Uma regra do EventBridge que observe a pasta `src/` do projeto
C) Um arquivo de steering que peça ao agente para rodar os testes
D) Um webhook do CodeBuild com filtro para mudanças em `src/`

## 159 (marque 2)
Uma equipe quer usar o Kiro CLI no CodeBuild para analisar relatórios de testes com falha e escrever um resumo. O build não tem terminal interativo, e a ferramenta deve apenas ler arquivos. Quais configurações são adequadas? Escolha duas.
A) Executar com `--no-interactive`, permitindo só ferramentas de leitura em `--trust-tools`
B) Abrir uma sessão do Session Manager em cada build para fazer o login
C) Executar com `--trust-all-tools` para que o agente não peça confirmações
D) Guardar a `KIRO_API_KEY` no Secrets Manager e referenciá-la no buildspec
E) Gravar a `KIRO_API_KEY` em `env/variables` no arquivo `buildspec.yml`

## 160 (marque 1)
Uma empresa quer que um agente da AWS construa o código de cada pull request do GitHub em um ambiente isolado, crie um plano de testes, execute-o e aponte riscos antes do merge. Ela não quer manter essa infraestrutura. O que habilitar?
A) Análise de risco do AWS Ops Agent com teste de verificação automático
B) Amazon Inspector com verificação contínua das imagens no Amazon ECR
C) AWS CodeBuild com um projeto por repositório e testes escritos pela equipe
D) Amazon CloudWatch Synthetics com um canário para cada pull request aberto

## 161 (marque 1)
Testes de integração de várias pessoas usam a mesma stack de homologação e falham quando dois pull requests rodam ao mesmo tempo, pois um altera os dados do outro. Como eliminar a interferência com custo baixo em uma aplicação serverless?
A) Criar uma stack temporária por pull request e excluí-la após os testes
B) Repetir automaticamente os testes que falharem até três vezes
C) Aumentar a capacidade provisionada das tabelas de homologação
D) Executar os testes de integração só uma vez por dia, sempre durante a madrugada

## 162 (marque 1)
Os testes unitários de uma função Lambda chamam o DynamoDB real, ficam lentos e falham sem rede. O cliente do SDK é criado dentro da regra de negócio. Qual mudança resolve mantendo os testes focados na lógica?
A) Mover os testes unitários para depois da implantação em homologação
B) Receber o cliente como dependência e substituí-lo por um dublê nos testes
C) Criar uma tabela do DynamoDB exclusiva para cada desenvolvedor
D) Aumentar o tempo limite dos testes e o número de novas tentativas do SDK da AWS

## 163 (marque 1)
Um desenvolvedor corrigiu um único estado de uma máquina do AWS Step Functions. Ele quer conferir o processamento de entrada e saída desse estado com um JSON de exemplo, sem criar nem executar a máquina inteira. O que usar?
A) Uma execução da máquina com `StartExecution` e a entrada de exemplo
B) A API `TestState`, com a definição do estado e a entrada
C) O comando `validate-state-machine-definition` com a entrada
D) O recurso de redrive a partir do estado que foi corrigido

## 164 (marque 1)
Uma função de inferência em Python tem 1,8 GB de bibliotecas e modelos. O pacote ZIP com camadas é recusado, e a equipe quer continuar no AWS Lambda. Qual formato de implantação usar?
A) Um ZIP com compactação máxima e a memória em 10.240 MB
B) Um ZIP enviado ao S3, com as bibliotecas em cinco camadas
C) Uma imagem de contêiner publicada no Amazon ECR
D) Um ZIP pequeno com armazenamento `/tmp` pré-carregado no deploy

## 165 (marque 1)
Uma equipe publicou uma correção em uma camada do Lambda com `publish-layer-version`. Horas depois, as funções que usam a camada ainda executam o código antigo, mesmo em ambientes de execução novos. Qual é o motivo?
A) A nova versão da camada precisa ser marcada como padrão
B) As camadas ficam em cache por 24 horas em cada Região
C) As camadas só são recarregadas quando o alias da função é recriado
D) As funções apontam para uma versão específica da camada e precisam ser atualizadas

## 166 (marque 1)
Um desenvolvedor criou uma camada do Lambda para Python com o arquivo ZIP contendo a pasta `requests/` na raiz. A camada foi associada à função, mas `import requests` falha com módulo não encontrado. Qual é a causa?
A) A função precisa importar o módulo como `opt.requests`
B) A biblioteca precisa estar dentro de uma pasta `python/` no ZIP
C) A camada precisa ser publicada na mesma versão do alias da função
D) O papel da função precisa de `lambda:GetLayerVersion`

## 167 (marque 1)
Um serviço do Amazon ECS com 4 tarefas usa atualização contínua. Durante a implantação, a capacidade não pode ficar abaixo de 4 tarefas saudáveis, e o cluster comporta até 8. Qual configuração atende?
A) `minimumHealthyPercent` 50 e `maximumPercent` 200
B) `minimumHealthyPercent` 100 e `maximumPercent` 200
C) `minimumHealthyPercent` 50 e `maximumPercent` 100
D) `minimumHealthyPercent` 0 e `maximumPercent` 100

## 168 (marque 1)
Uma versão nova de um serviço do Amazon ECS não passa nas verificações de integridade, e o serviço fica iniciando e encerrando tarefas por horas. A equipe usa atualização contínua e quer que o ECS volte sozinho à última versão que funcionou. O que ativar?
A) O disjuntor de implantação do ECS com a opção de rollback
B) Um período de tolerância maior para as verificações de integridade
C) O escalonamento automático do serviço com base no uso de CPU
D) A proteção de tarefas contra redução para as tarefas antigas

## 169 (marque 2)
Um build publicou a imagem `app:2.0` no Amazon ECR. A definição de tarefa ativa no Amazon ECS ainda cita `app:1.9`. Quais passos colocam a versão nova no serviço em execução? Escolha duas.
A) Editar a imagem na revisão ativa da definição de tarefa
B) Registrar uma nova revisão da definição de tarefa com `app:2.0`
C) Reiniciar o cluster do ECS para baixar as imagens mais recentes
D) Atualizar o serviço para usar a nova revisão da definição de tarefa
E) Forçar nova implantação do serviço mantendo a revisão atual

## 170 (marque 1)
Uma equipe vai adotar a implantação blue/green nativa do Amazon ECS. Antes de os usuários receberem a versão nova, testes automáticos devem rodar contra ela com tráfego de teste, e uma falha deve cancelar a troca. O que configurar?
A) Uma regra do EventBridge que execute os testes quando a implantação for concluída
B) Um comando de verificação de integridade no contêiner que execute toda a suíte
C) Um hook do Lambda em `POST_TEST_TRAFFIC_SHIFT` e uma rota de tráfego de teste
D) Um hook do Lambda em `POST_PRODUCTION_TRAFFIC_SHIFT` e um bake de 30 minutos

## 171 (marque 1)
Um serviço do Amazon ECS atrás de um Application Load Balancer deve enviar 10% do tráfego à versão nova, aguardar 15 minutos e então enviar o restante de uma vez. A equipe quer usar só recursos do próprio ECS. Qual estratégia escolher?
A) `ROLLING`, com percentual mínimo de 90% e máximo de 110%
B) `LINEAR`, com passos de 10% e espera de 15 minutos entre eles
C) `BLUE_GREEN`, com 15 minutos de bake depois da troca do tráfego
D) `CANARY`, com 10% no primeiro passo e 15 minutos de espera

## 172 (marque 2)
Um Deployment no Amazon EKS tem 6 réplicas. Nas atualizações, clientes recebem erros porque pods antigos são removidos antes de os novos estarem prontos para atender. Quais ajustes no manifesto resolvem? Escolha duas.
A) Adicionar uma `livenessProbe` com intervalo mais curto
B) Reduzir `terminationGracePeriodSeconds` para zero
C) Definir `maxUnavailable: 0` e `maxSurge: 1` em `rollingUpdate`
D) Adicionar uma `readinessProbe` que verifique se a aplicação atende
E) Trocar a estratégia para `Recreate`, com 6 réplicas

## 173 (marque 1)
Minutos após atualizar um Deployment no Amazon EKS, a equipe percebe um defeito grave na versão nova. A anterior funcionava, e o histórico de revisões está preservado. Qual é a forma mais rápida de voltar?
A) `kubectl rollout undo deployment/NOME`
B) `kubectl rollout restart deployment/NOME`
C) `kubectl delete pod --all` no namespace
D) `kubectl scale deployment/NOME --replicas=0`

## 174 (marque 1)
Um template do CloudFormation aponta o código de uma função Lambda para a pasta local `./src`. O `create-stack` falha porque espera um local no Amazon S3. A equipe quer manter o caminho local no template versionado. O que fazer antes de implantar?
A) Executar `aws cloudformation validate-template` com a opção de envio ao S3
B) Executar `aws cloudformation package`, que envia os arquivos e gera outro template
C) Adicionar `CAPABILITY_AUTO_EXPAND` ao comando de criação da stack
D) Converter a pasta em um parâmetro do tipo `String` com o caminho absoluto

## 175 (marque 1)
Um único template do CloudFormation deve criar uma réplica de leitura somente em produção e usar um tamanho de instância diferente em cada ambiente. O operador deve informar apenas o nome do ambiente. Como escrever o template?
A) Uma política de stack que negue a réplica fora do ambiente de produção
B) Um template por ambiente, com os tamanhos fixos e a réplica apenas no template de produção
C) Um parâmetro de ambiente, `Conditions` para a réplica e `Mappings` para os tamanhos
D) Um parâmetro para o tamanho e outro para a réplica, ambos sem valor padrão

## 176 (marque 1)
Uma atualização do CloudFormation falhou e o rollback também, deixando a stack em `UPDATE_ROLLBACK_FAILED`. A causa foi um grupo de segurança excluído manualmente. A stack contém bancos de dados que não podem ser recriados. O que fazer?
A) Excluir a stack e criá-la de novo a partir do template
B) Enviar uma nova atualização com o template corrigido
C) Executar a detecção de drift para restaurar o grupo
D) Corrigir a causa e continuar o rollback da atualização

## 177 (marque 2)
Atualizações do CloudFormation às vezes terminam com sucesso, mas a taxa de erros da aplicação sobe logo depois. A equipe quer que a stack volte ao estado anterior se um alarme disparar durante a atualização ou nos 20 minutos seguintes. Quais configurações são necessárias? Escolha duas.
A) Informar o alarme como gatilho de rollback na operação da stack
B) Criar um conjunto de alterações com um prazo de execução de 20 minutos
C) Definir 20 minutos como tempo de monitoramento após a atualização
D) Ativar a proteção contra encerramento com notificação por SNS
E) Adicionar uma `CreationPolicy` com tempo limite de 20 minutos

## 178 (marque 1)
Uma aplicação em instâncias do EC2 é implantada pelo AWS CodeDeploy. A equipe quer que a implantação falhe em cada instância se o endpoint `/saude` não responder depois que o serviço for iniciado. Em qual hook do `appspec.yml` colocar o script?
A) `ApplicationStop`
B) `ValidateService`
C) `AfterInstall`
D) `BeforeInstall`

## 179 (marque 1)
Todas as implantações do CodeDeploy em um grupo de instâncias falham em `ApplicationStop`. O script `parar.sh` já foi corrigido na revisão nova, mas o erro continua igual. Qual é a explicação e a saída?
A) O hook usa o script da última revisão bem-sucedida; implante ignorando falhas desse evento
B) O agente guarda o `appspec.yml` em cache por 24 horas; aguarde o prazo e implante de novo
C) O hook não aceita scripts em instâncias Linux; mova o comando para o evento `Install`
D) O papel de serviço do CodeDeploy não pode ler o script; adicione a permissão no Amazon S3

## 180 (marque 1)
Em uma implantação do CodeDeploy para Lambda, uma função de validação deve testar a versão nova antes que ela receba tráfego. Os testes passam nos logs, mas a implantação falha após uma hora sem mudar o tráfego. O que falta na função?
A) Devolver um objeto com `statusCode` 200 ao fim da execução
B) Aumentar o tempo limite da função de validação para uma hora
C) Mudar a função para o hook `AfterAllowTraffic` do AppSpec
D) Chamar `PutLifecycleEventHookExecutionStatus` com o resultado

## 181 (marque 2)
Um grupo de implantação do CodeDeploy deve voltar sozinho à última revisão boa se a implantação falhar ou se a latência passar do limite durante a troca. Quais configurações são necessárias? Escolha duas.
A) Ativar o rollback automático para falhas e para alarmes atingidos
B) Associar ao grupo um alarme do CloudWatch para a latência
C) Definir a configuração de implantação `CodeDeployDefault.AllAtOnce`
D) Criar um hook `AfterInstall` que copie os arquivos antigos de volta
E) Ativar o versionamento no bucket das revisões do CodeDeploy

## 182 (marque 1)
Um grupo de 10 instâncias do EC2 recebe implantações no local pelo CodeDeploy. Pelo menos 8 devem continuar atendendo, e a equipe quer terminar o mais rápido possível dentro dessa regra. Qual configuração usar?
A) Uma configuração personalizada com mínimo de 8 hosts íntegros
B) `CodeDeployDefault.OneAtATime`, com uma instância por vez
C) `CodeDeployDefault.HalfAtATime`, com até metade do grupo
D) `CodeDeployDefault.AllAtOnce`, com todo o grupo de uma vez

## 183 (marque 1)
Uma aplicação em um grupo do Auto Scaling atrás de um balanceador é atualizada pelo CodeDeploy no local. Voltar à versão antiga leva 25 minutos. O negócio quer retorno quase imediato e aceita pagar por instâncias extras durante a troca. O que adotar?
A) Implantação no local com a configuração `AllAtOnce` e rollback automático ativo
B) Implantação blue/green, mantendo as instâncias originais por um período após a troca
C) Implantação no local com um grupo do Auto Scaling duas vezes maior que o atual
D) Implantação no local com um snapshot do volume de cada instância antes da troca

## 184 (marque 1)
Um template do AWS SAM implanta uma API crítica em Lambda. Cada versão deve receber 10% do tráfego por 5 minutos e depois 100%, com reversão automática se o alarme de erros disparar. Como fazer isso com menos configuração?
A) Usar `AutoPublishAlias` e limitar a concorrência reservada a 10% do total
B) Usar `AutoPublishAlias` e `DeploymentPreference` com tipo canário e o alarme
C) Criar dois aliases e alterar os pesos com um script agendado no pipeline
D) Criar duas funções e dividir as chamadas com registros ponderados no Route 53

## 185 (marque 1)
Uma equipe quer que só commits marcados com tags do Git no formato `v*` iniciem o pipeline de produção. Commits comuns na `main` não devem iniciá-lo. A origem é o GitHub, por meio de uma conexão. O que configurar no CodePipeline?
A) Um pipeline V1 com detecção de mudanças na branch `v*`
B) Um pipeline V2 com gatilho de push filtrado por tags `v*`
C) Um pipeline V2 com gatilho de pull request para a `main`
D) Um pipeline V2 com aprovação manual para commits sem tag

## 186 (marque 1)
Um pipeline deve implantar em homologação, executar testes de integração, aguardar a decisão da gerente do produto e só então implantar em produção. Ela precisa ser avisada por e-mail. Como modelar isso no CodePipeline?
A) Dois pipelines, com a gerente iniciando o de produção pelo console depois dos testes
B) Uma transição desativada antes da produção, reativada pela equipe a cada versão
C) Estágio de homologação com deploy e testes, depois aprovação manual com tópico SNS
D) Um estágio com todas as ações em paralelo e uma notificação ao final da execução

## 187 (marque 1)
No CodePipeline, o estágio de produção às vezes falha depois de alterar parte do ambiente. A equipe quer que, nessa situação, o estágio volte sozinho à última execução bem-sucedida, sem refazer o build. O que configurar no pipeline V2?
A) Nova tentativa automática do estágio de produção em caso de falha
B) Modo de execução `QUEUED` para que a versão anterior espere na fila
C) `onFailure` com resultado `ROLLBACK` no estágio de produção
D) `onFailure` com resultado `ROLLBACK` no estágio de origem

## 188 (marque 1)
Um pipeline V2 precisa atualizar uma função Lambda a partir de um artefato, publicar a versão e mover o alias `live` de forma linear, observando alarmes. A função não usa SAM nem CloudFormation. Qual opção exige menos componentes?
A) Um projeto do CodeBuild com um script que atualize o código e altere os pesos
B) Uma ação de deploy do Amazon S3 no bucket de onde a função lê o código
C) Uma aplicação do CodeDeploy, com um AppSpec gerado em uma etapa do build
D) A ação de deploy do Lambda no CodePipeline, com alias, estratégia e alarmes

## 189 (marque 1)
Um pipeline gera um pacote no estágio de homologação e outro, a partir do mesmo commit, no estágio de produção. Um dia, uma dependência com versão flexível mudou entre os dois builds, e a produção quebrou. Qual mudança no pipeline evita a repetição do problema?
A) Um só estágio de build, cujo artefato de saída alimenta os dois deploys
B) Um intervalo menor entre o deploy de homologação e o de produção
C) Um cache de dependências compartilhado entre os dois projetos de build
D) Uma nova execução dos testes unitários no build de produção

## 190 (marque 1)
Uma equipe mantém a versão 1 de um produto para clientes antigos enquanto desenvolve a versão 2 na `main`. Uma correção urgente precisa sair na versão 1.8 sem incluir nada da versão 2. Qual uso do controle de versão atende?
A) Reverter na `main` os commits da versão 2, liberar e depois reaplicá-los
B) Criar uma branch de correção a partir da tag `v1.8.0` e marcar o resultado como `v1.8.1`
C) Fazer a correção na `main` e liberar o commit mais recente com a tag `v1.8.1`
D) Mover a tag `v1.8.0` para o commit da correção feito na `main`

## 191 (marque 1)
Uma empresa usa a análise de risco de mudanças do AWS Ops Agent nos pull requests do GitHub. Mudanças com risco crítico não podem ser mescladas, e as demais devem seguir sem uma etapa manual extra. O que configurar?
A) Adicionar uma aprovação manual ao pipeline para todas as mudanças
B) Tornar obrigatório, na proteção da branch, o status publicado pelo agente
C) Pedir aos revisores que leiam os comentários do agente antes do merge
D) Conceder ao agente permissão para reverter commits na branch `main`

## 192 (marque 2)
Desenvolvedores usam o Kiro para escrever templates do CloudFormation que criam ambientes de teste. A empresa quer que o assistente valide o esquema e as regras de segurança enquanto escreve e que nenhuma alteração seja aplicada sem revisão. Quais medidas adotar? Escolha duas.
A) Dar ao assistente credenciais de administrador para criar as stacks direto
B) Conectar ao Kiro o servidor MCP de infraestrutura como código da AWS
C) Pedir ao assistente que confirme no chat que o template está em conformidade
D) Desativar o rollback das stacks para preservar os recursos gerados
E) Aplicar os templates pelo pipeline, com um change set aprovado por uma pessoa

## 193 (marque 1)
Após cada implantação, a equipe leva horas para relacionar alarmes do CloudWatch a mudanças recentes no código. Ela quer que uma investigação comece sozinha quando um alarme disparar, com causa provável e plano de mitigação para uma pessoa avaliar. O que usar?
A) AWS Config com uma regra que marque recursos alterados pela implantação
B) Amazon CodeGuru Reviewer com análise completa do repositório a cada alarme
C) Amazon Inspector com verificação das funções e imagens depois do deploy
D) AWS Ops Agent ligado ao repositório e ao pipeline, acionado por webhook

## 194 (marque 1)
Uma equipe adicionou `DeploymentPreference` do tipo canário já na primeira implantação de uma função pelo AWS SAM. A função é criada, mas o tráfego não é dividido. Qual é o motivo?
A) A função precisa ter concorrência provisionada no alias publicado
B) Não existe versão anterior de onde deslocar o tráfego
C) O alias precisa apontar para `$LATEST` antes da primeira implantação
D) O canário só funciona com funções empacotadas como imagem

## 195 (marque 1)
Um mesmo repositório reúne três serviços, nas pastas `pedidos/`, `estoque/` e `web/`, cada um com seu pipeline V2. Hoje, qualquer push na `main` inicia os três. Como fazer cada pipeline reagir só às mudanças do próprio serviço?
A) Adicionar a cada pipeline uma ação de build que cancele a execução sem mudanças
B) Filtrar o gatilho de push de cada pipeline pela branch e pelo caminho da pasta
C) Desativar a detecção de mudanças e iniciar cada pipeline pelo console
D) Usar o modo de execução `PARALLEL` para isolar as execuções dos três