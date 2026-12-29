## 1 (marque 1)
Engenheiros às vezes alteram pelo console recursos que pertencem a 60 stacks do CloudFormation. A auditoria quer que essas divergências sejam detectadas de forma contínua e gerem um aviso à equipe, com o mínimo de código próprio. O que implementar?
A) Uma política de stack em cada stack que negue `Update:*` para todos os recursos do template
B) Um change set diário por stack, criado com o template em vigor e comparado por uma função
C) A proteção contra encerramento ativada nas stacks, com alarme do CloudWatch por stack
D) A regra gerenciada do AWS Config que verifica drift em stacks, com aviso pelo EventBridge

## 2 (marque 1)
A equipe de plataforma quer oferecer um bucket S3 padronizado, com criptografia, logs e bloqueio público, para uso dentro dos templates de CloudFormation de 30 times. Os recursos devem aparecer na própria stack do time, e o componente precisa ter versões registradas. Os times não usam CDK. Qual opção atende?
A) Uma stack central que cria os buckets e exporta os nomes com `Export` para os times
B) Um módulo do CloudFormation publicado no registro da conta e da Região dos times
C) Um construct L3 publicado no CodeArtifact, importado pelos templates YAML dos times
D) Uma stack aninhada cujo template fica em um bucket S3 compartilhado entre os times

## 3 (marque 1)
Uma stack de rede exporta o ID de uma sub-rede, importado por 12 stacks de aplicação com `Fn::ImportValue`. Ao trocar a sub-rede, a atualização da stack de rede falha porque o export está em uso. A equipe quer que esse valor possa mudar sem bloqueio e que cada aplicação o adote em sua próxima atualização. O que fazer?
A) Adicionar `DependsOn` nas 12 stacks de aplicação, apontando para o recurso da sub-rede na stack de rede
B) Publicar o ID em um parâmetro do Parameter Store e lê-lo nas aplicações por um parâmetro do tipo SSM
C) Atualizar a stack de rede com `--disable-rollback` para que o novo valor do export seja aceito mesmo com importadores
D) Dar ao export um nome com `AWS::StackName` para que cada aplicação passe a importar um valor próprio

## 4 (marque 1)
Uma empresa precisa impedir que qualquer stack do CloudFormation crie volumes do EBS sem criptografia, inclusive as implantadas por pessoas fora do pipeline. O bloqueio deve ocorrer antes de o recurso ser provisionado, e a equipe já escreve regras na linguagem Guard. Qual solução exige menos esforço?
A) Um Guard Hook do CloudFormation em modo de falha, apontando para as regras no S3
B) A regra `encrypted-volumes` do AWS Config com remediação automática pelo Systems Manager
C) Uma etapa do CodeBuild com `cfn-guard validate` em todos os pipelines de infraestrutura
D) Um tipo de recurso privado no registro que substitua `AWS::EC2::Volume` em todos os templates

## 5 (marque 1)
Um aplicativo do CDK tem 14 stacks escritas por vários times. A segurança exige que todo bucket S3, inclusive os criados dentro de constructs de terceiros, tenha versionamento, e que a síntese falhe quando isso não ocorrer. Qual abordagem requer a menor alteração no código existente?
A) Um Aspect aplicado ao escopo do aplicativo que visita cada bucket e registra um erro
B) Uma classe base de bucket versionado, que todos os times passam a importar em suas stacks
C) Um arquivo `cdk.context.json` com o versionamento definido como valor padrão para os buckets
D) Uma tag aplicada com `Tags.of(app).add` indicando que o versionamento é obrigatório nos buckets

## 6 (marque 1)
Um pipeline na conta de ferramentas (`111111111111`) implantará aplicativos do CDK na conta de produção. A execução falha porque a conta de ferramentas não consegue assumir os papéis de implantação de lá. O que fazer, seguindo o modelo do CDK?
A) Criar um usuário do IAM em produção e guardar suas chaves de acesso no Secrets Manager do pipeline
B) Executar `cdk deploy` com `--require-approval never` no pipeline da conta de ferramentas
C) Executar `cdk bootstrap` na conta de ferramentas com `--trust` e o número da conta de produção
D) Executar `cdk bootstrap` na conta de produção com `--trust 111111111111` e as políticas de execução

## 7 (marque 1)
Uma atualização de stack falhou e a reversão também, deixando a stack em `UPDATE_ROLLBACK_FAILED`. A causa é uma função Lambda apagada manualmente, que não pode ser restaurada agora. Os demais recursos estão íntegros e em uso. Como devolver a stack a um estado atualizável?
A) Executar a detecção de drift para que o CloudFormation ressincronize o recurso apagado
B) Excluir a stack com retenção de todos os recursos e recriá-la com o mesmo template
C) Criar e executar um novo change set que remova a função do template da stack
D) Continuar a reversão da atualização, informando a função na lista de recursos a ignorar

## 8 (marque 1)
Um template cria um banco do Amazon RDS e recebe a senha principal por um parâmetro digitado no pipeline. A segurança exige que ninguém defina ou veja essa senha durante a implantação e que ela seja trocada automaticamente. Qual mudança atende com menos trabalho?
A) Gerar a senha em um recurso personalizado e gravá-la nas saídas da stack com `NoEcho`
B) Marcar o parâmetro da senha com `NoEcho` e restringir o acesso ao histórico do pipeline
C) Remover `MasterUserPassword` e definir `ManageMasterUserPassword` como verdadeiro
D) Guardar a senha como `SecureString` no Parameter Store e referenciá-la no template

## 9 (marque 2)
Um recurso personalizado do CloudFormation, apoiado por uma função Lambda, registra clientes em um sistema externo. Quando a função lança uma exceção, a stack fica cerca de uma hora parada antes de falhar. Além disso, ao excluir a stack, o registro continua no sistema externo. Quais correções aplicar na função? Escolha duas.
A) Tratar o tipo de solicitação `Delete`, removendo o registro antes de responder `SUCCESS`
B) Capturar as exceções e enviar resposta `FAILED` à URL pré-assinada recebida no evento
C) Aumentar o tempo limite da função para 15 minutos e dobrar a memória configurada
D) Lançar a exceção novamente para que o CloudFormation leia o erro nos logs da função
E) Definir `DeletionPolicy: Retain` no recurso personalizado para que a limpeza ocorra

## 10 (marque 1)
Instâncias EC2 são configuradas por `AWS::CloudFormation::Init` durante a criação. Ao mudar um arquivo de configuração nesses metadados e atualizar a stack, as instâncias em execução não recebem a mudança. A equipe quer aplicá-la sem substituir as instâncias. O que falta?
A) Configurar o daemon `cfn-hup` para detectar a mudança dos metadados e chamar o `cfn-init`
B) Adicionar o `cfn-signal` ao fim do user data para avisar que os novos metadados foram lidos
C) Definir uma `CreationPolicy` com tempo maior, para que a stack aguarde a nova configuração
D) Mover o arquivo de configuração para o user data, que é executado a cada atualização da stack

## 11 (marque 2)
Uma stack contém um grupo do Auto Scaling com 8 instâncias. Ao trocar a AMI no modelo de execução, a stack termina com sucesso, mas as instâncias antigas permanecem. A equipe quer que a atualização da stack troque as instâncias em lotes e falhe se as novas não ficarem prontas. O que configurar? Escolha duas.
A) `WaitOnResourceSignals` com `PauseTime`, e `cfn-signal` ao fim da inicialização
B) `UpdatePolicy` com `AutoScalingRollingUpdate`, definindo lote e mínimo em serviço
C) `UpdateReplacePolicy` com valor `Snapshot` no recurso do grupo do Auto Scaling
D) `HealthCheckType: ELB` no grupo, com período de carência maior que a inicialização
E) `DependsOn` entre o grupo do Auto Scaling e o modelo de execução das instâncias

## 12 (marque 1)
Desenvolvedores precisam criar e atualizar stacks aprovadas, que incluem VPCs e bancos do RDS, mas não podem ter permissão direta sobre esses serviços. Eles usam o CloudFormation diretamente, sem catálogo. Como conceder o acesso com privilégio mínimo?
A) Conceder `cloudformation:*` aos desenvolvedores, pois o CloudFormation usa permissões próprias
B) Usar um papel de serviço do CloudFormation e dar a eles `iam:PassRole` só sobre esse papel
C) Aplicar uma política de stack que permita `Update:*` aos desenvolvedores nas stacks aprovadas
D) Anexar aos desenvolvedores políticas de RDS e VPC, limitadas ao horário comercial da equipe

## 13 (marque 1)
Analistas de dados devem lançar, em autoatendimento, um ambiente do Amazon EMR aprovado por meio do Service Catalog. Eles têm acesso ao portfólio, mas o lançamento falha por falta de permissão para criar clusters. A empresa não quer dar essa permissão a eles. O que configurar?
A) Uma restrição de lançamento no produto, com um papel do IAM que cria os recursos
B) Uma restrição de notificação no produto, enviando os eventos da stack ao administrador
C) Uma restrição de modelo no produto, limitando os tipos de instância permitidos
D) Um TagOption no portfólio, associando a tag de permissão de cluster aos analistas

## 14 (marque 1)
Uma aplicação foi montada à mão, com cerca de 70 recursos interligados. A equipe quer passar a gerenciá-la pelo CloudFormation sem recriar nada e sem escrever o template do zero. Qual é o caminho mais rápido?
A) Usar a detecção de drift em uma stack vazia para que os recursos sejam incorporados a ela
B) Usar o gerador de IaC para examinar a conta, gerar o template e importar os recursos
C) Usar o AWS Config para exportar o histórico de configuração como template do CloudFormation
D) Usar o refactoring de stacks para mover os recursos da conta para uma stack recém-criada

## 15 (marque 1)
Uma stack cresceu para 380 recursos. A equipe quer transferir 40 deles, como filas e tabelas em uso, para uma nova stack do time de pagamentos. Não pode haver recriação nem um período em que os recursos fiquem fora de uma stack. Todos os tipos são compatíveis. O que usar?
A) Uma stack aninhada criada a partir da atual, com os 40 recursos copiados para o template filho
B) `DeletionPolicy: Retain`, remoção do template atual e importação posterior na nova stack
C) Exports dos 40 recursos na stack atual e `Fn::ImportValue` na nova stack de pagamentos
D) Um stack refactor, com os dois templates revisados e a prévia das ações antes da execução

## 16 (marque 1)
Atualizações de uma stack terminam com sucesso, mas às vezes a taxa de erros da aplicação sobe alguns minutos depois. A equipe quer que o CloudFormation desfaça sozinho a atualização se um alarme existente do CloudWatch disparar durante ela ou nos 20 minutos seguintes. O que fazer?
A) Criar uma `WaitCondition` com tempo limite de 20 minutos, sinalizada pelo alarme do CloudWatch
B) Adicionar uma política de stack que negue a atualização enquanto o alarme estiver ativo
C) Informar o alarme como gatilho de reversão da stack, com 20 minutos de monitoramento
D) Configurar o alarme para acionar uma função que executa `cancel-update-stack` na stack

## 17 (marque 1)
Tabelas do DynamoDB com nome fixo usam `DeletionPolicy: Retain`. Quando a primeira criação de uma stack falha, a reversão deixa tabelas vazias para trás, e a tentativa seguinte falha porque o nome já existe. Tabelas em uso devem continuar protegidas na exclusão da stack. Qual valor usar na política?
A) `Snapshot`, que grava uma cópia da tabela antes de apagá-la em qualquer reversão da stack
B) `Delete`, combinado com a proteção contra encerramento ativada em todas as stacks
C) `Retain`, combinado com `UpdateReplacePolicy: Delete` em cada uma das tabelas
D) `RetainExceptOnCreate`, que só apaga o recurso se a operação que o criou for revertida

## 18 (marque 1)
Um template usado em seis Regiões mantém um `Mappings` com os IDs da AMI mais recente do Amazon Linux 2023 e precisa ser editado todo mês. A equipe quer que cada criação ou atualização da stack use a AMI atual da Região, sem código nem manutenção da lista. O que fazer?
A) Usar `Fn::ImportValue` para ler o ID publicado pela AWS como export em cada uma das Regiões
B) Usar `Fn::FindInMap` com `AWS::Region`, apontando para um arquivo de mapeamento no S3
C) Usar um parâmetro do tipo SSM que aponte para o caminho público da AMI do Amazon Linux
D) Usar um recurso personalizado com Lambda que chame `DescribeImages` e devolva o ID mais novo

## 19 (marque 2)
Um pipeline do EC2 Image Builder gera uma AMI padrão criptografada com uma chave gerenciada pelo cliente. Todas as contas da organização, inclusive as futuras, devem poder iniciar instâncias com ela, sem cópias por conta. O que é necessário? Escolha duas.
A) Trocar a chave pela chave gerenciada pela AWS `aws/ebs`, comum a todas as contas
B) Permitir o uso da chave do KMS pelos principais da organização na política da chave
C) Criar uma cópia da receita do Image Builder em cada conta com o CloudFormation StackSets
D) Tornar a AMI pública e limitar o uso com uma SCP aplicada à raiz da organização
E) Compartilhar a AMI com o ARN da organização nas configurações de distribuição

## 20 (marque 1)
Um template YAML declara 25 filas do SQS idênticas, que diferem apenas no nome. A equipe quer defini-las uma única vez a partir de uma lista, sem criar funções Lambda nem adotar outra ferramenta. O que usar?
A) `Fn::ForEach` com a transformação `AWS::LanguageExtensions` declarada no template
B) Um parâmetro `CommaDelimitedList` ligado diretamente à propriedade `QueueName` da fila
C) `Fn::Split` com `Fn::Select`, aplicados à propriedade `QueueName` de um único recurso
D) Uma macro do CloudFormation que receba a lista e devolva os recursos expandidos

## 21 (marque 1)
Um aplicativo do CDK usa `Vpc.fromLookup`. Sem nenhuma mudança de código, o pipeline passou a propor a troca de sub-redes depois que uma nova zona de disponibilidade foi incluída na VPC. A equipe quer que o mesmo commit gere sempre o mesmo template. O que fazer?
A) Versionar o arquivo `cdk.context.json` no repositório e atualizá-lo de forma deliberada
B) Executar `cdk deploy` com a opção `--exclusively` em cada uma das stacks do aplicativo
C) Executar `cdk context --clear` no início do pipeline, antes de cada `cdk synth`
D) Fixar a versão da biblioteca `aws-cdk-lib` no arquivo de dependências do projeto

## 22 (marque 1)
Um desenvolvedor reorganizou um aplicativo do CDK, movendo uma tabela do DynamoDB para dentro de um novo construct na mesma stack. As propriedades não mudaram, mas o `cdk diff` mostra a exclusão da tabela e a criação de outra. Qual ajuste de código preserva a tabela atual?
A) Fixar o ID lógico anterior no recurso L1 da tabela com `overrideLogicalId`
B) Informar o nome físico atual em `tableName`, mantendo a tabela no novo construct
C) Definir `removalPolicy: RemovalPolicy.RETAIN` na tabela e implantar o aplicativo
D) Executar `cdk deploy` com `--no-rollback`, para que a tabela antiga não seja removida

## 23 (marque 1)
Uma empresa já usa o AWS Control Tower e padroniza sua infraestrutura em Terraform. Ela quer solicitar contas por pull request e aplicar personalizações globais e por conta, também em Terraform, com um pipeline mantido pela AWS como referência. O que adotar?
A) O Customizations for AWS Control Tower (CfCT), com manifesto em um repositório
B) O Service Catalog com o produto do Account Factory, lançado manualmente pelo console
C) Um módulo Terraform com o recurso `aws_organizations_account` na conta de gerenciamento
D) O Account Factory for Terraform (AFT), implantado em uma conta dedicada de gestão

## 24 (marque 1)
Sempre que o Control Tower termina de criar uma conta, uma empresa precisa registrá-la em um sistema interno de custos por API. A automação deve começar assim que a conta estiver pronta, sem consultas periódicas. O que usar como gatilho?
A) Uma regra do EventBridge para o evento de ciclo de vida `CreateManagedAccount`
B) Uma função agendada a cada cinco minutos que compara a saída de `ListAccounts`
C) Uma regra do AWS Config que avalia o tipo de recurso conta na conta de gerenciamento
D) Uma regra do EventBridge para a chamada `CreateAccount` do AWS Organizations

## 25 (marque 2)
Uma conta antiga, já membro da organização, será inscrita individualmente e de forma programática em uma OU governada pelo Control Tower. A conta tem um gravador do AWS Config próprio e nunca foi preparada para isso. O que fazer antes da inscrição? Escolha duas.
A) Criar na conta o papel `AWSControlTowerExecution`, confiável para a conta de gerenciamento
B) Retirar a conta da organização e convidá-la novamente já dentro da OU governada
C) Remover ou tratar o gravador e o canal de entrega do Config que já existem na conta
D) Excluir a VPC padrão e as demais VPCs da conta, pois o Control Tower criará outra rede
E) Transformar a conta em administradora delegada do Control Tower antes de iniciar o processo

## 26 (marque 1)
Times de produto precisam criar papéis do IAM para suas funções Lambda, sem abrir chamado. A segurança teme que alguém crie um papel com mais poder que o próprio time e o use para elevar privilégios. Os limites variam por time dentro da mesma conta. O que implementar?
A) Permitir `iam:CreateRole` só quando um limite de permissões específico for anexado ao papel
B) Aplicar uma SCP à conta que negue ações administrativas a todos os papéis existentes nela
C) Permitir `iam:CreateRole` e revisar semanalmente os papéis com o IAM Access Analyzer
D) Conceder `iam:PassRole` sobre todos os papéis da conta, sem permitir a criação de novos

## 27 (marque 1)
Uma organização tem 90 contas-membro, cada uma com senha e MFA do usuário raiz guardados em cofre. A segurança quer eliminar essas credenciais, impedir sua recuperação e ainda poder desbloquear um bucket cuja política negou acesso a todos. Qual solução adotar?
A) Substituir cada senha raiz por uma aleatória, com rotação mensal pelo Secrets Manager
B) Exigir chaves de segurança FIDO2 no usuário raiz de cada conta, guardadas pela segurança
C) Aplicar uma SCP que negue todas as ações do usuário raiz e manter as credenciais no cofre
D) Ativar o gerenciamento centralizado de acesso raiz no IAM e excluir as credenciais das contas

## 28 (marque 1)
Uma equipe de redes administra VPCs em uma conta central. Contas de aplicação da mesma organização precisam criar instâncias diretamente nessas sub-redes, e contas novas de uma OU devem ter esse acesso automaticamente. Não se quer pagar nem operar conexões entre VPCs. O que fazer?
A) Publicar as sub-redes por AWS PrivateLink para cada conta de aplicação da OU
B) Criar uma VPC em cada conta com o StackSets e ligá-las à central por um Transit Gateway
C) Criar um papel na conta central para que as aplicações iniciem ali as suas instâncias
D) Compartilhar as sub-redes com a OU pelo AWS RAM, com o compartilhamento na organização ativado

## 29 (marque 1)
A segurança precisa garantir que todo Application Load Balancer das contas de uma organização tenha um conjunto comum de regras do AWS WAF. Balanceadores criados no futuro também devem ser protegidos sem ação dos times, que podem acrescentar regras próprias. Qual solução é mais adequada?
A) Uma SCP que negue `elasticloadbalancing:CreateLoadBalancer` a quem não informar uma ACL
B) Um grupo de regras do WAF compartilhado pelo AWS RAM com cada conta da organização
C) Uma política de WAF no AWS Firewall Manager com correção automática dos recursos
D) Um StackSet que crie a mesma ACL da web em cada conta da organização, em todas as Regiões

## 30 (marque 1)
Nenhuma instância EC2 pode ser criada sem a tag `CentroCusto` nas contas de uma OU, seja pelo console, pela CLI ou por SDK. A chamada deve ser recusada na hora. O que implementar?
A) A regra `required-tags` do AWS Config com um runbook que encerra as instâncias irregulares
B) Uma política de tags que defina a grafia de `CentroCusto` e os valores aceitos para instâncias
C) A ativação de `CentroCusto` como tag de alocação de custos na conta de gerenciamento
D) Uma SCP que negue `ec2:RunInstances` em instâncias quando `aws:RequestTag/CentroCusto` for nulo

## 31 (marque 1)
Uma empresa quer impedir acesso da internet às VPCs em todas as contas de uma OU. A configuração deve valer também para chamadas de papéis vinculados a serviços, manter-se se o EC2 lançar novas APIs e mostrar uma mensagem própria ao usuário bloqueado. Qual recurso usar?
A) Uma política de controle de recursos (RCP) que negue o acesso externo às VPCs da OU
B) Uma política declarativa do EC2 com o bloqueio de acesso público à VPC
C) Uma SCP que negue `ec2:CreateInternetGateway` e `ec2:AttachInternetGateway` na OU
D) Um pacote de conformidade do AWS Config que detecte gateways de internet na OU

## 32 (marque 1)
Alguns times publicam políticas de bucket que liberam objetos do S3 para contas de fora da organização. A segurança quer um controle central que impeça esse acesso externo em todas as contas-membro, qualquer que seja a política do bucket. O que aplicar?
A) Uma política de sessão aplicada no IAM Identity Center a todos os usuários da organização
B) Uma SCP que negue ações do S3 quando `aws:PrincipalOrgID` não for o da organização
C) Uma RCP que negue ações do S3 quando `aws:PrincipalOrgID` não for o da organização
D) Um limite de permissões anexado a todos os papéis que administram buckets nas contas

## 33 (marque 1)
Uma SCP na raiz da organização nega a desativação do CloudTrail. Em um teste, um administrador da conta de gerenciamento conseguiu desativar uma trilha criada nela, enquanto nas contas-membro a ação foi negada. Qual é a explicação e a recomendação correta?
A) SCPs não se aplicam a administradores; troque a política por limites de permissões no IAM
B) SCPs não se aplicam à conta de gerenciamento; mantenha as cargas e o uso diário fora dela
C) SCPs levam até 24 horas para atingir a conta de gerenciamento; repita o teste no dia seguinte
D) SCPs na raiz só valem para OUs; anexe a mesma política diretamente à conta de gerenciamento

## 34 (marque 1)
Uma consultoria precisa implantar um StackSet em contas de três clientes, que não fazem parte da sua organização do AWS Organizations. Cada cliente aceita criar um papel do IAM em sua conta. Como configurar o StackSet?
A) Com permissões gerenciadas pelo serviço, indicando as contas dos clientes na lista de destinos
B) Com permissões autogerenciadas, usando chaves de acesso de cada cliente como parâmetros
C) Com permissões autogerenciadas: papel de administração na consultoria e de execução nas contas
D) Com permissões gerenciadas pelo serviço, após registrar cada cliente como administrador delegado

## 35 (marque 1)
Um StackSet atualizará um papel crítico em 120 contas e quatro Regiões. A equipe quer que `sa-east-1` seja concluída primeiro e que a operação pare antes das outras Regiões se uma única conta falhar. Quais preferências de operação definir?
A) Regiões em paralelo, com concorrência máxima de uma conta e tolerância a falhas igual a zero
B) Regiões em sequência, com `sa-east-1` no início da ordem, e tolerância a falhas de 100%
C) Regiões em paralelo, com `sa-east-1` no início da ordem, e concorrência máxima de 100%
D) Regiões em sequência, com `sa-east-1` no início da ordem, e tolerância a falhas igual a zero

## 36 (marque 2)
Uma empresa com 70 contas mantém seus funcionários no Microsoft Entra ID. Ela quer eliminar usuários do IAM, conceder o mesmo acesso padronizado por função em várias contas e retirar o acesso quando alguém for desligado no diretório. O que configurar? Escolha duas.
A) Usuários do IAM na conta central, com papéis assumidos nas demais contas pela equipe
B) O Entra ID como provedor de identidade do IAM Identity Center, com SAML e provisionamento SCIM
C) Um grupo de usuários do Amazon Cognito federado com o Entra ID para acesso ao console
D) Conjuntos de permissões atribuídos a grupos sincronizados, por conta da organização
E) Um provedor SAML do IAM criado em cada uma das 70 contas, com papéis mantidos localmente

## 37 (marque 1)
Um portfólio do Service Catalog com produtos aprovados fica em uma conta central. Todas as contas de uma OU, inclusive as que forem criadas depois, devem enxergá-lo, sem que alguém envie ou aceite convites. As atualizações de produto precisam chegar a elas. O que fazer?
A) Publicar os templates dos produtos em um bucket S3 com leitura liberada para a organização
B) Copiar os produtos para um portfólio local em cada conta por um script executado mensalmente
C) Compartilhar o portfólio com a OU pela integração do Service Catalog com o Organizations
D) Compartilhar o portfólio com o número de cada conta e aceitar o convite em todas elas

## 38 (marque 1)
Sempre que um grupo de segurança liberar a porta 22 para `0.0.0.0/0`, a regra deve ser retirada em minutos e o caso deve ficar registrado como não conformidade. A equipe prefere recursos gerenciados a código próprio. O que configurar?
A) Uma verificação semanal do Trusted Advisor com envio do resultado por e-mail à equipe
B) Uma regra do EventBridge que chama uma função própria para revogar a permissão liberada
C) A regra `restricted-ssh` do AWS Config com remediação automática por um runbook gerenciado
D) Uma associação do State Manager que fecha a porta 22 no firewall de cada sistema operacional

## 39 (marque 1)
Em uma conta com 400 instâncias EC2, muitas sem perfil de instância, a equipe quer que todas passem a ser gerenciadas pelo Systems Manager em uma Região, inclusive as futuras, sem criar e anexar perfis. Todas usam IMDSv2 e têm um SSM Agent recente. O que fazer?
A) Ativar a Default Host Management Configuration na Região
B) Criar uma ativação híbrida e registrar as instâncias com ela
C) Criar uma associação do State Manager que instale o perfil
D) Abrir a porta 443 de entrada nos grupos de segurança delas

## 40 (marque 1)
Administradores usam um bastion com SSH para chegar, com uma ferramenta gráfica local, a um banco do Amazon RDS em sub-rede privada. A empresa quer fechar todas as portas de entrada, eliminar chaves SSH e controlar o acesso pelo IAM. Há uma instância gerenciada pelo Systems Manager na VPC. O que usar?
A) O RDS com acesso público ativado e autenticação do banco de dados pelo IAM
B) O Run Command com `AWS-RunShellScript`, executando as consultas dentro da instância
C) O EC2 Instance Connect com um grupo de segurança liberado para a faixa da empresa
D) O Session Manager com encaminhamento de porta para host remoto, pela instância gerenciada

## 41 (marque 1)
Após a divulgação de uma falha em uma biblioteca, a segurança quer descobrir com SQL quais servidores, em 35 contas, têm determinada versão de pacote instalada. Todos já são gerenciados pelo Systems Manager. Qual arquitetura atende com menor esforço?
A) Inventory com sincronização de dados de recursos para um bucket S3 e consultas no Athena
B) Run Command em cada conta para listar os pacotes, com a saída gravada no CloudWatch Logs
C) CloudTrail com trilha da organização, consultando no Athena os eventos de instalação
D) AWS Config em cada conta, com uma consulta avançada sobre o recurso de instância do EC2

## 42 (marque 1)
Um arquivo CSV de 30 milhões de linhas chega ao S3 toda noite. Cada linha deve ser validada por uma função Lambda, com milhares de execuções simultâneas, e o processo deve falhar se mais de 5% das linhas derem erro. Qual opção exige menos código de coordenação?
A) Um estado `Map` distribuído do Step Functions, que lê o CSV e define tolerância a falhas
B) Uma notificação do S3 para uma fila SQS, com a função Lambda consumindo as linhas em lotes
C) Um estado `Map` em linha do Step Functions, com a concorrência máxima elevada para milhares
D) Uma função Lambda que lê o CSV inteiro e invoca outra função, linha por linha, de forma assíncrona

## 43 (marque 1)
Um runbook do Systems Manager Automation redimensiona bancos de produção. Antes da etapa que altera o banco, dois entre cinco gerentes precisam autorizar, e a execução deve terminar se ninguém responder em duas horas. Como implementar com o mínimo de componentes?
A) Incluir uma etapa `aws:sleep` de duas horas, para que os gerentes possam cancelar a execução
B) Incluir uma etapa `aws:approve` com aprovadores, mínimo de duas aprovações e tempo limite
C) Dividir em dois runbooks e pedir que um dos gerentes inicie manualmente o segundo deles
D) Incluir uma etapa `aws:executeScript` que envie e-mails e leia as respostas em uma tabela

## 44 (marque 1)
Associações do State Manager reconfiguram servidores todas as noites. Na semana de fechamento contábil, definida por eventos que mudam a cada trimestre, nenhuma delas pode ser executada. A equipe quer registrar os períodos em um único lugar. O que fazer?
A) Editar a expressão cron de cada associação a cada trimestre, excluindo as datas bloqueadas
B) Criar um Change Calendar com os eventos de bloqueio e associá-lo às associações
C) Definir concorrência igual a zero nas associações com um script no início do período
D) Negar `ssm:SendCommand` com uma SCP durante o período de fechamento contábil

## 45 (marque 2)
Uma empresa quer aplicar patches em 300 servidores Linux do seu datacenter com o mesmo Patch Manager usado no EC2. Os servidores têm saída para a internet por HTTPS e nenhuma credencial da AWS deve ser gravada neles manualmente. O que é necessário? Escolha duas.
A) Criar um usuário do IAM para cada servidor e gravar suas chaves de acesso no agente
B) Instalar o SSM Agent nos servidores e registrá-los com o código e o ID da ativação
C) Liberar no firewall a entrada na porta 22 a partir dos endereços IP do Systems Manager
D) Criar uma ativação híbrida associada a um papel de serviço do IAM para o Systems Manager
E) Contratar o Direct Connect, pois o Systems Manager não atende servidores pela internet

## 46 (marque 1)
Um agente de segurança de terceiros tem instaladores diferentes para Windows, Ubuntu e Amazon Linux. A empresa quer empacotá-lo com controle de versão e mantê-lo instalado em todos os servidores gerenciados, escolhendo o instalador certo para cada sistema. O que usar?
A) Um pacote do Distributor, instalado por uma associação do State Manager
B) Uma linha de base do Patch Manager com o agente na lista de aprovados
C) Um repositório genérico no CodeArtifact, consultado pelos servidores
D) Um documento do Run Command por sistema operacional, executado uma vez

## 47 (marque 1)
Um runbook do Automation precisa parar instâncias ociosas em 45 contas de uma OU e em três Regiões, com início em uma conta central e resultado consolidado. As contas ainda não têm papéis para isso. Qual é a abordagem recomendada?
A) Usar o Run Command na conta central, com as instâncias das 45 contas como destino por tag
B) Iniciar o runbook separadamente em cada conta e Região, a partir de um laço no CloudShell
C) Distribuir o papel de execução do Automation com o StackSets e iniciar a execução para a OU
D) Compartilhar o runbook com as 45 contas e pedir que cada uma crie uma janela de manutenção

## 48 (marque 1)
Tokens de um parceiro ficam no Parameter Store como `SecureString` e vencem a cada 90 dias. O parceiro só os renova manualmente. A equipe quer ser avisada automaticamente 15 dias antes de cada vencimento, sem código de verificação. O que configurar?
A) Parâmetros padrão com uma tag de vencimento e um alarme do CloudWatch sobre essa tag
B) Parâmetros avançados com política de expiração e de notificação, e uma regra do EventBridge
C) Parâmetros avançados com rotação automática ativada a cada 75 dias pelo próprio serviço
D) Parâmetros padrão com histórico de versões e uma assinatura do SNS em cada parâmetro

## 49 (marque 1)
Um sistema de reservas precisa enviar um lembrete a cada cliente em data e hora escolhidas, no fuso horário dele. São milhões de lembretes futuros, cada um disparado uma vez, e agendas já usadas não devem se acumular. Qual solução tem o menor trabalho operacional?
A) Uma fila do SQS com `DelaySeconds` calculado até a data e a hora de cada lembrete
B) Agendas únicas do EventBridge Scheduler com fuso horário e exclusão após a conclusão
C) Regras agendadas do EventBridge, uma por lembrete, com expressão cron convertida para UTC
D) Uma função a cada minuto que lê os lembretes vencidos em uma tabela do DynamoDB

## 50 (marque 1)
A equipe de custos quer que toda instância EC2 nova receba, segundos após a criação, a tag `CriadoPor` com a identidade de quem a criou, mesmo que a pessoa não a informe. O CloudTrail já está ativo. Qual automação atende?
A) Uma função Lambda diária que leia o histórico do CloudTrail e aplique as tags que faltam
B) Uma regra do EventBridge para a mudança de estado da instância, que aciona uma função Lambda
C) Uma política de tags do Organizations que preencha `CriadoPor` com o nome do usuário atual
D) Uma regra do EventBridge para `RunInstances` via CloudTrail, que aciona uma função Lambda

## 51 (marque 2)
Instâncias com Amazon Linux 2023 ficam em sub-redes sem gateway de internet nem NAT, em uma VPC com DNS privado ativado. Elas têm SSM Agent e o perfil correto, mas não aparecem no Systems Manager. A equipe quer gerenciá-las e aplicar patches sem dar acesso à internet. O que criar? Escolha duas.
A) Um endpoint de gateway para o S3, associado às tabelas de rotas dessas sub-redes
B) Uma ativação híbrida para registrar as instâncias como se fossem servidores locais
C) Endpoints de interface para o Systems Manager, com entrada na porta 443 liberada para a VPC
D) Uma regra de entrada na porta 22 dos grupos de segurança para a faixa do Systems Manager
E) Uma conexão de emparelhamento com outra VPC que possua gateway NAT para a internet

## 52 (marque 1)
Uma nova regra de retenção exige uma tag em 400 milhões de objetos já existentes em um bucket S3. A lista de objetos vem do S3 Inventory. A equipe quer novas tentativas automáticas e um relatório por objeto ao final, sem gerenciar servidores nem código. O que usar?
A) Uma regra de ciclo de vida do S3 que aplique a tag aos objetos já existentes
B) Um trabalho do S3 Batch Operations com a operação de substituir tags dos objetos
C) Uma instância EC2 que execute `aws s3api put-object-tagging` para cada linha da lista
D) Uma replicação para outro bucket, com a tag definida na regra de replicação do S3

## 53 (marque 1)
Ao aplicar patches pelo Systems Manager, cada servidor precisa sair do balanceador antes da instalação e voltar a ele depois da reinicialização, com um teste da aplicação. A equipe quer manter a mesma linha de base e incluir essas ações na própria operação. O que usar?
A) O documento `AWS-RunPatchBaseline`, com a opção `NoReboot` e scripts no user data
B) Uma linha de base nova, com os scripts de saída e retorno na lista de patches aprovados
C) Duas associações do State Manager, agendadas para antes e depois da janela de patches
D) O documento `AWS-RunPatchBaselineWithHooks`, com documentos próprios nos ganchos

## 54 (marque 1)
Um runtime do Lambda deixará de ter suporte. A equipe de plataforma precisa listar rapidamente as funções que o utilizam em 90 contas e várias Regiões. O AWS Config grava todos os recursos e já existe um agregador da organização. Qual é a forma mais simples?
A) Uma regra personalizada do Config que avalie o runtime e envie cada resultado por e-mail
B) Uma função que assuma um papel em cada conta e chame `ListFunctions` em cada Região
C) Uma consulta no CloudWatch Logs Insights sobre os grupos de log das funções de cada conta
D) Uma consulta avançada do AWS Config no agregador, filtrando a propriedade do runtime

## 55 (marque 1)
Um fluxo padrão do Step Functions prepara ambientes em 12 etapas e leva três horas. Ontem ele falhou na etapa 11 por uma permissão ausente, já corrigida. As etapas anteriores não devem ser repetidas, pois criam recursos cobrados. O que fazer?
A) Iniciar uma nova execução com a mesma entrada, contando com `Retry` nas etapas iniciais
B) Alterar `StartAt` para a etapa 11 e iniciar uma nova execução com a entrada original
C) Usar o redrive na execução que falhou, para retomá-la a partir da etapa com erro
D) Converter o fluxo para o tipo expresso, que guarda o ponto de parada de cada execução