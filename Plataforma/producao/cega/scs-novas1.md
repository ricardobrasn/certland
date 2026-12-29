## 1 (marque 1)
Uma empresa quer uma armadilha simples para detectar invasores dentro de uma conta: um segredo falso no AWS Secrets Manager, que nenhuma aplicação usa. Qualquer leitura deve gerar alerta em minutos, com o mínimo de falso positivo. A trilha já registra eventos de gerenciamento. Como fazer?
A) Criar um alarme para a métrica de chamadas do Secrets Manager na conta
B) Criar um filtro de métrica nos logs do CloudTrail para `GetSecretValue` com o ARN ou o nome do segredo falso, e um alarme
C) Procurar por `GetSecretValue` uma vez por semana no histórico de eventos do CloudTrail
D) Ativar a rotação do segredo falso e alertar quando ela falhar

## 2 (marque 1)
Uma organização mantém logs de aplicações no CloudWatch Logs de 70 contas e três Regiões. O time de segurança quer que os novos eventos de todos os grupos, atuais e futuros, sejam copiados para uma conta dedicada, consultável pelo Logs Insights, sem criar pipelines nem código. O que configurar?
A) Observabilidade entre contas do CloudWatch, com a conta dedicada como monitora
B) Uma regra de centralização do CloudWatch Logs para a organização
C) Tarefas de exportação diárias de cada grupo para um bucket da conta dedicada
D) Filtros de assinatura em cada grupo, com destino a uma função Lambda na conta dedicada

## 3 (marque 1)
Para preparar um eventual DDoS, uma empresa autorizou o SRT a ler um bucket da mesma conta com capturas de pacotes e logs de um firewall de terceiros. O bucket usa SSE-KMS com chave própria. Em uma simulação, o SRT informou que não consegue analisar os arquivos. Qual ajuste resolve?
A) Replicar o bucket para uma conta de logs central e autorizar o SRT nela
B) Anexar a política gerenciada `AdministratorAccess` à role assumida pelo SRT
C) Tornar o bucket público somente durante o ataque e revogar o acesso depois
D) Gravar esses arquivos em um bucket da mesma conta com criptografia SSE-S3

## 4 (marque 1)
Uma empresa quer automatizar a captura de memória e disco de instâncias EC2 suspeitas, com isolamento e análise em uma conta forense, a partir de findings do Security Hub. Em vez de começar do zero, ela prefere partir de uma arquitetura com código de exemplo publicada pela AWS. O que implantar?
A) Guidance for Automated Forensics Orchestrator for Amazon EC2 and EKS
B) Amazon Inspector com verificação sem agente das instâncias marcadas como suspeitas
C) Amazon Detective com investigação automática das roles usadas pelas instâncias
D) AWS Elastic Disaster Recovery com replicação contínua para a conta forense

## 5 (marque 1)
As credenciais temporárias da role de uma instância EC2 foram copiadas por um invasor. A instância já foi isolada, mas o invasor continua chamando APIs de fora. Outras instâncias usam a mesma role; aceita-se que elas falhem por instantes, desde que voltem com credenciais novas, sem trocar de role. O que fazer?
A) Encerrar a instância isolada para invalidar as credenciais dela
B) Revogar as sessões ativas da role com negação por `aws:TokenIssueTime`
C) Desativar as chaves de acesso do usuário que criou a role da instância
D) Excluir a role e criar outra com o mesmo nome e as mesmas políticas

## 6 (marque 1)
Um tópico do Amazon SNS deve aceitar publicações de funções de qualquer conta da OU Pagamentos e de suas OUs filhas. Contas entram e saem dessa OU toda semana. As demais contas da organização não podem publicar. Qual política do tópico atende sem edições frequentes?
A) Principal `*` com condição em `aws:ResourceOrgPaths` para o caminho da OU, com curinga no fim
B) O ID da OU Pagamentos e os das OUs filhas informados diretamente no elemento `Principal`
C) Principal `*` com condição em `aws:PrincipalOrgID` igual ao ID da organização da empresa
D) Principal `*` com condição em `aws:PrincipalOrgPaths` para o caminho da OU, com curinga no fim

## 7 (marque 1)
Em uma revisão, um engenheiro encontrou uma função antiga cuja confiança aceita o provedor OIDC do GitHub Actions verificando apenas `aud`. Ao alterar apenas o `Sid` dessa política de confiança e salvar, recebeu `MalformedPolicyDocument`. O que explica o risco e o erro?
A) O público `aud` ficou obsoleto no GitHub, e o IAM passou a exigir a impressão digital do certificado na confiança
B) Qualquer usuário da mesma conta AWS poderia assumir a função, e o IAM passou a exigir MFA em confianças com OIDC
C) Os tokens do GitHub seriam aceitos depois de expirados, e o IAM passou a exigir uma condição de data na confiança
D) Qualquer repositório do GitHub poderia assumir a função, e o IAM passou a exigir uma condição que identifique a origem

## 8 (marque 1)
Uma empresa move 80 TB de um NAS para o S3 Standard com uma tarefa do AWS DataSync no modo Basic. Ao final, ela precisa de garantia de que origem e destino estão totalmente iguais, inclusive arquivos que já existiam no destino. Qual opção de verificação escolher?
A) Verificar todos os dados
B) Verificar somente os dados transferidos
C) Verificar os metadados pelo S3 Inventory do bucket de destino
D) Não verificar os dados após a transferência

## 9 (marque 1)
A criptografia padrão de um bucket passou de SSE-S3 para SSE-KMS. A auditoria nota que 300 milhões de objetos antigos continuam com SSE-S3 e pede que usem a nova chave, com o menor esforço de desenvolvimento. O que fazer?
A) Ativar a rotação da chave do KMS para forçar a recifragem dos objetos
B) Uma regra de ciclo de vida que mova os objetos para outra classe com SSE-KMS
C) Um job do S3 Batch Operations que atualize a criptografia dos objetos para SSE-KMS
D) Aguardar, pois o S3 recifra os objetos antigos em segundo plano após a mudança

## 10 (marque 1)
Para permitir somente S3 e DynamoDB em uma conta, um engenheiro anexou à conta uma SCP com Allow desses serviços. Na OU acima, ele trocou a `FullAWSAccess` por uma SCP que só contém um Deny para sair da organização. Agora nada funciona, nem o S3. Por quê?
A) SCPs com Allow não são aceitas em contas, apenas na raiz e em OUs
B) O S3 e o DynamoDB exigem também uma RCP com Allow anexada à conta
C) A SCP da conta concede acesso, mas a troca da `FullAWSAccess` apagou as políticas do IAM
D) Cada nível, da raiz à conta, precisa ter um Allow para a ação

## 11 (marque 1)
Um auditor pede, todos os dias, evidência de que os recursos marcados como críticos estão em um plano do AWS Backup e têm ponto de recuperação recente e cifrado. A empresa já usa o AWS Backup e quer relatórios prontos no Amazon S3, sem escrever código. O que usar?
A) Uma política de backup do AWS Organizations anexada à OU desses recursos
B) AWS Backup Vault Lock em modo de conformidade nos cofres que guardam as cópias
C) Um plano de testes de restauração do AWS Backup com execução diária
D) AWS Backup Audit Manager, com um framework de controles e um plano de relatórios

## 12 (marque 1)
O controle EC2.18 do Security Hub CSPM reprova grupos de segurança abertos à internet em portas fora de 80 e 443. Uma empresa também aprovou a porta 8443 em todas as contas e quer que só as demais portas gerem reprovação. A configuração central já está ativa. O que fazer?
A) Desativar o controle e criar uma regra personalizada do AWS Config com Lambda em cada conta
B) Personalizar o parâmetro de portas autorizadas do controle na política de configuração
C) Desativar o padrão FSBP e manter somente o CIS AWS Foundations Benchmark nas contas
D) Criar uma regra de automação que suprima todos os achados desse controle nas contas

## 13 (marque 1)
Uma aplicação em produção foi criada à mão no console, com dezenas de recursos. A segurança quer que ela passe a ser gerida por um modelo do CloudFormation, para revisar mudanças em código. Os recursos não podem ser recriados, e a equipe não quer escrever o modelo do zero. O que usar?
A) O IaC generator do CloudFormation, seguido da importação dos recursos em uma pilha
B) O CloudFormation Guard, com regras escritas a partir da configuração atual
C) Um StackSet com implantação automática na conta em que a aplicação está hoje
D) A detecção de desvio do CloudFormation, seguida da correção dos recursos divergentes