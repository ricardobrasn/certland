## 1 (marque 1)
Um regulador exige que cada versão mesclada na branch principal de um sistema bancário seja implantada em produção individualmente e na ordem dos commits. O CodePipeline V2 usa a configuração padrão, e em dias movimentados algumas versões nunca chegam à produção. O que alterar?
A) Ativar a nova tentativa automática no estágio de produção
B) Mudar o modo de execução do pipeline para `PARALLEL`
C) Mudar o modo de execução do pipeline para `QUEUED`
D) Dividir o estágio de produção em vários estágios menores

## 2 (marque 1)
Cada branch de funcionalidade de um projeto gera um ambiente de teste próprio, sem recursos compartilhados. O pipeline V2 processa uma execução por estágio, e os desenvolvedores esperam até uma hora. O retorno precisa ser simultâneo para todas as branches, sem criar um pipeline por branch. O que fazer?
A) Usar o modo de execução `PARALLEL` com gatilhos filtrados pelo padrão de nome das branches
B) Usar o modo de execução `QUEUED` com gatilhos filtrados pelo padrão de nome das branches
C) Manter o modo `SUPERSEDED` e aumentar o tamanho de computação dos projetos do CodeBuild
D) Manter o modo `SUPERSEDED` e colocar todas as ações do pipeline em um único estágio

## 3 (marque 1)
Durante um incidente em produção, um novo deploy entrou automaticamente e piorou a situação. A equipe já tem um alarme do CloudWatch que indica a saúde do ambiente e quer que o CodePipeline V2 não inicie o estágio de produção enquanto o alarme estiver ativo. Qual é a solução com menos código?
A) Uma condição de entrada no estágio de produção com a regra `CloudWatchAlarm` e resultado de falha
B) Uma função Lambda acionada pelo alarme que desativa e reativa a transição para o estágio de produção
C) Uma ação de aprovação manual em que o plantonista consulta o alarme antes de liberar o deploy
D) Uma condição de sucesso no estágio de produção com a regra `CloudWatchAlarm` e resultado de rollback

## 4 (marque 1)
Um pipeline V2 recebe do estágio de build uma variável que informa se há mudanças de infraestrutura. Quando não há, o estágio que aplica o CloudFormation deve ser pulado e o pipeline deve seguir para o deploy da aplicação. Como configurar isso?
A) Condição de entrada no estágio com a regra `VariableCheck` e resultado `Fail`
B) Condição de sucesso no estágio anterior com a regra `VariableCheck` e resultado de rollback
C) Condição de entrada no estágio com a regra `DeploymentWindow` e resultado `Skip`
D) Condição de entrada no estágio com a regra `VariableCheck` e resultado `Skip`

## 5 (marque 1)
O estágio de testes de um pipeline V2 tem oito ações paralelas. Cerca de uma vez por dia, uma delas falha por instabilidade momentânea de um serviço externo, e alguém precisa reiniciá-la à mão. A equipe quer eliminar essa intervenção sem repetir as ações que passaram. O que configurar?
A) A nova tentativa automática do estágio no modo que repete só as ações com falha
B) Uma condição de falha no estágio com resultado de rollback para a última execução boa
C) A nova tentativa automática do estágio no modo que repete o estágio por completo
D) Uma regra do EventBridge que inicia uma nova execução do pipeline a cada falha

## 6 (marque 1)
Um pipeline em `us-east-1` passou a ter uma ação do CloudFormation que implanta em `eu-west-1`. Ele é mantido por um template do CloudFormation, e a atualização é recusada porque a definição de artefatos não atende à nova Região. O que falta?
A) O Transfer Acceleration no bucket atual, para que `eu-west-1` leia os artefatos dele
B) Um segundo pipeline em `eu-west-1`, iniciado por evento ao fim do pipeline de origem
C) Um bucket de artefatos em `eu-west-1`, declarado no mapa `ArtifactStores` do pipeline
D) A replicação entre Regiões no bucket atual, com destino a um bucket em `eu-west-1`

## 7 (marque 2)
O build de um pipeline gera um número de versão que precisa aparecer na mensagem da aprovação manual e ser passado como parâmetro ao CloudFormation. A equipe quer evitar arquivos intermediários e serviços adicionais. Quais ações atendem? Escolha duas.
A) Declarar a variável na seção `env/variables` do buildspec com um valor vazio
B) Gravar o valor no Parameter Store ao fim do build e lê-lo na aprovação manual
C) Definir um namespace na ação de build e referenciar `#{namespace.VARIAVEL}` nas demais
D) Listar a variável em `exported-variables` na seção `env` do buildspec
E) Criar uma variável no nível do pipeline e atualizá-la com a CLI durante o build

## 8 (marque 1)
Um pipeline tem aprovações manuais nos estágios de homologação e de produção. Todos os desenvolvedores podem aprovar homologação, mas só o grupo de liberação pode aprovar produção. Hoje, a política dos desenvolvedores permite `codepipeline:PutApprovalResult` em `*`. O que fazer?
A) Remover a permissão dos desenvolvedores e criar um tópico SNS por estágio para receber as respostas por e-mail
B) Trocar a aprovação de produção por uma transição desativada, que o grupo de liberação ativa a cada entrega
C) Limitar a permissão dos desenvolvedores ao ARN da ação de aprovação de homologação e dar a de produção ao grupo de liberação
D) Limitar a permissão dos desenvolvedores ao ARN do pipeline e deixar só o grupo de liberação como assinante do tópico SNS de produção

## 9 (marque 1)
Um template do CloudFormation cria uma conexão do CodeConnections com o GitHub e um pipeline que a usa como origem. A stack é criada com sucesso, mas a ação de origem falha com a mensagem de que a conexão não está disponível. O que resolve?
A) Recriar a stack com uma dependência explícita do pipeline em relação à conexão
B) Concluir no console a autorização da conexão, que nasce no estado pendente
C) Gerar um token pessoal no GitHub e informá-lo nas propriedades da conexão
D) Adicionar ao papel do pipeline a permissão para criar e atualizar conexões

## 10 (marque 1)
Um projeto do CodeBuild foi ligado à VPC para acessar um banco privado durante as migrações. Ele usa duas sub-redes públicas com rota para o internet gateway. Agora o acesso ao banco funciona, mas o download de dependências do npm expira. Qual é a correção?
A) Mover o projeto para sub-redes privadas com rota para um NAT gateway
B) Ativar a atribuição automática de IP público nas duas sub-redes públicas do projeto
C) Criar um endpoint de VPC do CodeBuild nas sub-redes e habilitar o DNS privado
D) Liberar a porta 443 de entrada no grupo de segurança usado pelo projeto

## 11 (marque 1)
Uma ferramenta de versionamento semântico executada no CodeBuild precisa ler o histórico e as tags do Git. No pipeline, com origem no GitHub por conexão, ela falha porque o diretório do código não tem a pasta `.git`. Qual é o ajuste adequado?
A) Aumentar a profundidade do clone nas opções de origem do projeto do CodeBuild
B) Incluir a pasta `.git` na lista de arquivos da seção `artifacts` do buildspec
C) Trocar o formato do artefato de saída da ação de origem para clone completo do Git
D) Incluir `git init` na fase `install` do buildspec, antes de chamar a ferramenta

## 12 (marque 2)
Um buildspec lê, na seção `env/parameter-store`, um parâmetro `SecureString` cifrado com uma chave KMS gerenciada pelo cliente. O build falha com acesso negado antes da fase `install`. Quais permissões devem ser garantidas ao papel de serviço do CodeBuild? Escolha duas.
A) `ssm:GetParameters` no ARN do parâmetro
B) `kms:GenerateDataKey` na chave que cifra o parâmetro
C) `secretsmanager:GetSecretValue` no parâmetro
D) `kms:Decrypt` na chave que cifra o parâmetro
E) `ssm:PutParameter` no ARN do parâmetro

## 13 (marque 1)
Uma empresa congela mudanças em produção durante uma semana de vendas. Nesse período, os commits devem continuar passando por build e homologação, e nada pode entrar em produção. Ao fim, só a versão mais recente deve seguir. O pipeline usa o modo padrão. Qual é a forma mais simples?
A) Adicionar uma aprovação manual e orientar a equipe a não responder na semana
B) Desativar a transição para o estágio de produção e reativá-la ao fim
C) Parar cada execução com Stop and wait assim que a homologação terminar
D) Remover o estágio de produção do pipeline e adicioná-lo de volta ao fim

## 14 (marque 1)
Uma empresa usa GitHub Actions para implantar em uma conta da AWS com chaves de acesso de um usuário IAM guardadas como segredos do repositório. A auditoria proibiu credenciais de longa duração. A empresa quer manter os fluxos no GitHub. O que fazer?
A) Cadastrar o GitHub como provedor OIDC no IAM e assumir um papel cuja confiança restringe o repositório
B) Criar um papel com ID externo e gravar esse ID como segredo do repositório para o `AssumeRole`
C) Trocar as chaves a cada 24 horas com uma função Lambda que atualiza os segredos do repositório
D) Guardar as chaves no Secrets Manager e fazer o fluxo buscá-las no início de cada execução

## 15 (marque 1)
Uma empresa mantém 60 repositórios no CodeCommit. Uma nova norma exige duas aprovações, dadas por membros do grupo de arquitetura, em qualquer pull request para a branch `main` de todos eles. Qual opção tem o menor esforço operacional?
A) Uma política do IAM que nega `codecommit:GitPush` na branch `main` a quem não for da arquitetura
B) Uma regra de aprovação criada pelo autor em cada pull request, conferida depois por um relatório semanal
C) Um modelo de regra de aprovação com o grupo de aprovadores, associado em lote aos repositórios
D) Uma função Lambda por repositório que conta os comentários e mescla ao encontrar dois aprovadores

## 16 (marque 1)
Uma equipe usa CDK Pipelines em uma conta de ferramentas para implantar em uma nova conta de produção. A síntese funciona, mas o deploy falha porque o pipeline não consegue assumir os papéis de deploy na conta de destino. O que fazer?
A) Executar `cdk bootstrap` na conta de produção, com `--trust` apontando para a conta de ferramentas
B) Executar `cdk deploy` na conta de produção uma vez, com credenciais de administrador, para criar a stack
C) Executar `cdk bootstrap` na conta de ferramentas, com `--trust` apontando para a conta de produção
D) Executar `cdk synth` com o ID da conta de produção no ambiente da stack e publicar de novo o código

## 17 (marque 1)
Uma biblioteca precisa ser compilada e testada em todas as combinações de três versões do Java e dois sistemas de imagem. Hoje existem seis projetos do CodeBuild quase idênticos. A equipe quer manter um só projeto e rodar as combinações em paralelo. O que usar?
A) Um build em lote com `build-graph` no buildspec
B) Um build em lote com `build-matrix` no buildspec
C) Um webhook com seis grupos de filtros para o mesmo projeto
D) Um laço no `build` que troca a versão do Java e repete os testes

## 18 (marque 1)
Uma equipe dispara cerca de 900 builds por dia no CodeBuild. Cada um só executa `npm ci`, lint e testes unitários em menos de dois minutos, sem Docker, sem acesso à VPC e sem ferramentas que exijam root. A maior parte do tempo é gasta com o provisionamento. O que reduz a espera sem manter capacidade ociosa paga?
A) Ativar o cache no Amazon S3 para a pasta `node_modules` em todos os projetos
B) Mudar os projetos para a computação do Lambda no próprio CodeBuild
C) Mudar os projetos para uma frota de capacidade reservada com máquinas sempre ligadas
D) Mudar os projetos para o tipo de computação EC2 com mais vCPUs e memória

## 19 (marque 1)
Uma equipe mantém branches de versão que vivem por meses. As integrações geram conflitos enormes e os defeitos só aparecem na semana da entrega. A diretoria quer entregas menores e diárias, sem expor funções incompletas aos clientes. Qual mudança de prática atende melhor?
A) Congelar a branch principal e liberar mesclagens só após testes manuais completos
B) Criar uma branch por ambiente e mesclar as mudanças de uma para outra
C) Manter as branches longas e agendar uma mesclagem geral toda sexta-feira
D) Adotar desenvolvimento baseado em tronco, com branches curtas e feature flags

## 20 (marque 1)
Um repositório público no GitHub usa um webhook do CodeBuild que compila todo pull request. A segurança teme que um desconhecido altere o buildspec em um fork e execute comandos com o papel do projeto. Os colaboradores internos devem continuar com builds automáticos. O que configurar?
A) Um filtro de webhook que só aceita o evento de criação do pull request e ignora as atualizações
B) A política de build de pull requests com aprovação por comentário para contribuintes não confiáveis
C) O modo privilegiado desligado no projeto e um limite menor de duração para cada build iniciado
D) Um filtro de webhook que só aceita pull requests cuja branch de destino seja a branch principal

## 21 (marque 1)
Uma empresa vai lançar uma API e precisa simular dezenas de milhares de usuários simultâneos a partir de várias Regiões, com cenários JMeter já existentes. Os testes ocorrerão poucas vezes por mês, e a equipe não quer administrar servidores de carga. O que escolher?
A) Um único build do CodeBuild com muitas vCPUs que executa os cenários JMeter
B) A solução Distributed Load Testing on AWS, com tarefas do Fargate por Região
C) Canários do CloudWatch Synthetics agendados a cada minuto em todas as Regiões
D) Um grupo do Auto Scaling de instâncias EC2 com o JMeter mantido em execução

## 22 (marque 1)
Depois de cada deploy, e também de forma contínua, uma loja virtual quer verificar no navegador se o fluxo de login e compra funciona do ponto de vista do cliente. O alerta deve sair mesmo sem tráfego real, e a equipe não quer manter máquinas. Qual recurso usar?
A) CloudWatch Synthetics com um canário que percorre o fluxo
B) Health check do Route 53 com busca de texto na página inicial
C) CloudWatch RUM com o trecho de código JavaScript nas páginas
D) AWS X-Ray com amostragem de 100% nas requisições de compra

## 23 (marque 1)
Um aplicativo Android e iOS apresenta falhas em modelos de aparelho específicos que não se repetem em emuladores. A equipe quer que o pipeline execute os testes Appium em aparelhos físicos variados e receba vídeos e logs, sem comprar equipamentos. O que adicionar ao pipeline?
A) Um canário do CloudWatch Synthetics com a resolução de tela dos aparelhos
B) Uma frota macOS reservada do CodeBuild que roda o simulador do Xcode
C) Uma ação de teste do AWS Device Farm com um conjunto de dispositivos
D) Uma ação do CodeBuild com uma imagem que inicia emuladores Android

## 24 (marque 1)
Um teste de regressão de dados dispara trabalhos do Glue, espera por cada um, compara resultados e dura cerca de três horas, com ramificações e novas tentativas. O CodePipeline deve aguardar o desfecho e falhar se o teste falhar. Qual integração exige menos código de controle?
A) Uma ação de invocação do Step Functions com um fluxo de trabalho expresso
B) Uma ação de invocação do Step Functions com um fluxo de trabalho padrão
C) Uma ação do CodeBuild com um script que consulta o estado de cada trabalho
D) Uma ação do Lambda que inicia os trabalhos e aguarda todos eles antes de responder

## 25 (marque 2)
Um fornecedor entrega um pacote ZIP, sempre com o mesmo nome, em um bucket S3. A empresa quer que cada entrega inicie o CodePipeline em segundos e que a execução use o arquivo recebido como origem, sem consultas periódicas ao bucket. O que configurar? Escolha duas.
A) Uma regra de replicação do bucket para o bucket de artefatos
B) Uma regra do EventBridge que inicia o pipeline a cada objeto criado
C) A opção `PollForSourceChanges` ativada na ação de origem
D) O versionamento do bucket usado na ação de origem
E) Um webhook do CodeBuild registrado para os eventos do bucket

## 26 (marque 1)
Uma norma interna proíbe implantar imagens de contêiner com vulnerabilidades críticas. O pipeline V2 publica a imagem no ECR e logo segue para o deploy. A equipe quer que a execução pare automaticamente antes do deploy quando houver achado crítico, sem escrever scripts. O que adicionar?
A) Uma política de ciclo de vida no ECR que expira imagens com achados críticos
B) Uma regra do AWS Config que marca como não conforme o repositório sem exame
C) Uma ação `InspectorScan` após o push, com limite zero de achados críticos
D) Uma regra do EventBridge que envia ao SNS os achados críticos do Amazon Inspector

## 27 (marque 1)
Cada pull request deve ser testado em um ambiente completo e isolado, criado pelo CloudFormation. Após três meses, a conta acumula dezenas de ambientes esquecidos e a fatura dobrou. Qual ajuste resolve a causa e preserva o isolamento?
A) Criar um orçamento no AWS Budgets com alerta por e-mail aos autores dos pull requests
B) Usar um único ambiente de testes compartilhado e uma fila para os pull requests
C) Excluir a stack por automação quando o pull request for mesclado ou fechado
D) Reduzir o tamanho das instâncias e usar Spot em todos os ambientes de pull request

## 28 (marque 1)
Antes de liberar versões para produção, uma empresa quer que o pipeline comprove, em homologação, que a aplicação suporta a perda de instâncias e o aumento de latência de rede. O teste deve ser interrompido sozinho se a taxa de erros passar de um limite. O que usar?
A) Um script no CodeBuild que encerra instâncias ao acaso e consulta métricas depois
B) Um experimento do AWS Fault Injection Service com um alarme como condição de parada
C) Uma avaliação do AWS Resilience Hub executada como etapa após cada deploy
D) Um teste de carga no Fargate que aumenta as requisições até surgir o primeiro erro

## 29 (marque 1)
Um pipeline executa, nesta ordem: deploy em homologação, testes de interface de 40 minutos, análise estática e testes unitários de 2 minutos. A maioria das falhas é encontrada nos testes unitários. Qual reorganização dá retorno mais rápido e barato?
A) Rodar os quatro passos ao mesmo tempo, em um único estágio com ações paralelas
B) Rodar os testes de interface primeiro, em máquinas maiores, e manter o restante na ordem atual
C) Rodar análise estática e testes unitários antes do deploy, e a interface por último
D) Rodar os testes unitários só à noite, fora do pipeline, e manter a interface em cada commit

## 30 (marque 1)
Os testes de integração de um serviço sobem um PostgreSQL com `docker compose` dentro do CodeBuild, em computação EC2 sob demanda. A execução falha com a mensagem de que não é possível conectar ao daemon do Docker. Qual é a correção?
A) Ligar o projeto a uma VPC que tenha acesso ao Docker Hub pela internet
B) Ativar o modo privilegiado no ambiente do projeto do CodeBuild
C) Dar ao papel do projeto as permissões de leitura do Amazon ECR
D) Trocar o tipo de computação do projeto para a computação Lambda

## 31 (marque 1)
Um buildspec executa os testes na fase `build` e faz o `docker push` na fase `post_build`. A equipe notou que imagens de builds com testes reprovados chegam ao ECR, embora o build termine como falho. Qual correção evita a publicação e mantém a coleta de logs que já existe em `post_build`?
A) Mover os testes para a fase `install` e manter o push em `post_build`, sem outras mudanças
B) Definir `on-failure: CONTINUE` na fase `build` para que o push avalie o erro
C) Condicionar o push em `post_build` ao valor de `CODEBUILD_BUILD_SUCCEEDING`
D) Definir `on-failure: ABORT` na fase `build` e manter o push em `post_build`

## 32 (marque 1)
Um pipeline executa a migração do banco em uma tarefa avulsa do ECS, iniciada pelo CodeBuild com `aws ecs run-task`. Migrações com erro não impedem o deploy, pois o comando retorna sucesso assim que a tarefa é criada. Como fazer o pipeline respeitar o resultado?
A) Esperar a tarefa entrar em `RUNNING` e considerar a migração concluída nesse momento
B) Aumentar o `count` do `run-task` para que outra tarefa refaça a migração com erro
C) Configurar um health check do contêiner e tratar o estado `HEALTHY` como sucesso
D) Esperar a tarefa parar e falhar o build se o `exitCode` do contêiner não for zero

## 33 (marque 1)
Uma ação do CodePipeline invoca uma função Lambda que testa um endpoint. Os logs mostram que a função termina sem erro em 8 segundos, mas a ação permanece em andamento até expirar. Qual é a causa?
A) O papel do pipeline não tem permissão para ler os logs da função no CloudWatch
B) A função devolve o resultado em JSON, mas a ação exige um artefato de saída no S3
C) A função foi criada sem um alias, e a ação só acompanha versões publicadas
D) A função não chama `PutJobSuccessResult` nem `PutJobFailureResult` ao terminar

## 34 (marque 1)
A segurança quer impedir que templates do CloudFormation com buckets sem criptografia ou grupos de segurança abertos cheguem a ser implantados. As regras devem ficar versionadas como código e reprovar o pull request, antes de criar qualquer recurso. O que usar no build?
A) CloudFormation Guard com `cfn-guard validate` e regras no repositório
B) CloudFormation com `validate-template` executado antes de cada change set criado
C) AWS Config com regras gerenciadas e correção automática
D) Detecção de drift do CloudFormation executada em cada stack da conta

## 35 (marque 1)
Vinte microsserviços são implantados de forma independente. Várias vezes um serviço mudou o formato da resposta e quebrou consumidores só percebidos em produção. Rodar todos os serviços juntos a cada mudança é lento e instável. Que tipo de teste adicionar ao pipeline de cada serviço?
A) Testes unitários com maior meta de cobertura de código
B) Testes de estresse das APIs com dados gerados aleatoriamente
C) Testes de contrato entre provedores e consumidores
D) Testes de ponta a ponta com os vinte serviços em cada commit

## 36 (marque 1)
Uma empresa precisa guardar por dois anos os resultados brutos dos testes do CodeBuild como evidência. Hoje o relatório aparece no console, mas execuções de alguns meses atrás já não estão disponíveis. O que configurar com o menor esforço?
A) Uma função Lambda diária que copia os relatórios pela API para uma tabela do DynamoDB
B) Um cache do Amazon S3 no projeto do CodeBuild para o diretório de resultados dos testes
C) A retenção de dois anos no grupo de logs do CloudWatch usado pelo projeto do CodeBuild
D) A exportação dos dados brutos do grupo de relatórios para um bucket S3 com regra de ciclo de vida

## 37 (marque 2)
Uma API perdeu desempenho aos poucos ao longo de dez versões, sem que nenhum teste falhasse. A equipe quer que o pipeline reprove a versão que ultrapassar a latência combinada, com o mesmo cenário de carga em cada entrega. Quais ações atendem? Escolha duas.
A) Publicar a latência de cada versão em um painel do CloudWatch revisto uma vez por mês
B) Ampliar a cobertura dos testes unitários para incluir todos os controladores da API
C) Rodar um teste de carga padronizado em homologação após cada deploy
D) Definir limites de latência que fazem a ferramenta sair com código diferente de zero
E) Aumentar o número máximo de instâncias do grupo do Auto Scaling de homologação

## 38 (marque 1)
Um estágio de verificação do CodePipeline tem três ações do CodeBuild independentes: lint, testes unitários e exame de dependências. Elas usam o mesmo artefato e rodam em sequência, somando 18 minutos. Como reduzir o tempo sem alterar os projetos?
A) Mover cada ação para um estágio próprio e manter a ordem
B) Atribuir o mesmo `runOrder` às três ações do estágio
C) Unir os três comandos em uma única ação do CodeBuild
D) Mudar o modo de execução do pipeline para `PARALLEL`

## 39 (marque 1)
Quinze equipes baixam pacotes do PyPI diretamente nos builds. A empresa quer que os pacotes públicos já usados continuem disponíveis mesmo se forem removidos do PyPI, com um ponto único de ingestão e repositórios separados por equipe. Como organizar o CodeArtifact?
A) Um domínio com um repositório ligado ao PyPI, usado como upstream pelos repositórios das equipes
B) Um domínio com um único repositório compartilhado, onde as equipes publicam cópias manuais do PyPI
C) Um domínio por equipe, cada um com um repositório ligado ao PyPI por conexão externa
D) Um domínio com um repositório por equipe, cada um com a própria conexão externa ao PyPI

## 40 (marque 2)
Um build executa `aws codeartifact login --tool npm` e recebe acesso negado ao obter o token. O papel do CodeBuild já tem `codeartifact:GetRepositoryEndpoint` e `codeartifact:ReadFromRepository`. Quais permissões faltam? Escolha duas.
A) `codeartifact:PublishPackageVersion` no repositório
B) `sts:GetServiceBearerToken` com o serviço CodeArtifact
C) `secretsmanager:GetSecretValue` no segredo do domínio
D) `codeartifact:GetAuthorizationToken` no domínio
E) `sts:GetSessionToken` para o usuário que executa o build

## 41 (marque 1)
Uma equipe publica bibliotecas em um repositório `dev` do CodeArtifact. Após os testes, a mesma versão deve ficar disponível no repositório `prod`, do mesmo domínio, sem recompilar e sem expor as demais versões de `dev`. Qual é a abordagem indicada?
A) Refazer o build a partir da mesma tag e publicar em `prod`
B) Configurar `dev` como upstream de `prod` no domínio
C) Liberar leitura em `dev` ao papel de produção pela política do repositório
D) Copiar a versão aprovada com `copy-package-versions`

## 42 (marque 1)
Um serviço do ECS roda em `sa-east-1` e, para recuperação de desastres, em `us-east-1`. As imagens são publicadas no ECR só em `sa-east-1`, e a tarefa em `us-east-1` depende dessa Região para iniciar. Como remover a dependência com o menor trabalho operacional?
A) Exportar as imagens para um bucket S3 com replicação entre Regiões
B) Adicionar ao pipeline um segundo `docker push`, feito para cada Região a cada build
C) Configurar a replicação entre Regiões no registro privado do ECR
D) Criar um endpoint de VPC do ECR em `us-east-1` que aponte para `sa-east-1`

## 43 (marque 1)
Builds do CodeBuild e nós do EKS baixam imagens base do Docker Hub e falham às vezes por limite de requisições. A empresa quer continuar usando as mesmas imagens, com atualizações automáticas, mas a partir do próprio ECR. O que configurar?
A) Um trabalho semanal que faz pull de cada imagem base e push no ECR
B) Um cache de camadas do Docker no S3 compartilhado entre os projetos
C) Uma regra de pull through cache para o Docker Hub, com credencial no Secrets Manager
D) Uma regra de replicação do ECR com o Docker Hub como origem

## 44 (marque 1)
Imagens aprovadas ficam meses em produção. A empresa quer saber quando uma vulnerabilidade divulgada hoje afeta uma imagem enviada ao ECR há 60 dias, inclusive em pacotes de linguagem como npm e pip, sem reenviar nem agendar exames. O que ativar?
A) O AWS Security Hub com o padrão de boas práticas para os recursos do ECR
B) O exame básico do ECR com a opção de examinar a cada envio de imagem ao repositório
C) O Amazon GuardDuty com proteção de tempo de execução para as tarefas do ECS
D) O exame aprimorado do ECR com verificação contínua pelo Amazon Inspector

## 45 (marque 1)
Uma equipe quer que as tags de versão de um repositório do ECR nunca sejam sobrescritas, mas ferramentas internas dependem de a tag `latest` ser movida a cada build. O repositório está totalmente mutável. Qual configuração atende sem criar outro repositório?
A) Imutabilidade total e exclusão da `latest` anterior antes de cada envio
B) Imutabilidade com um filtro de exclusão para a tag `latest`
C) Tags mutáveis e uma política do IAM que nega `ecr:PutImage` aos desenvolvedores
D) Tags mutáveis e uma política de ciclo de vida que conserva as versões antigas

## 46 (marque 1)
Um cluster do ECS tem tarefas em Fargate x86 e Graviton. O pipeline gera a imagem só para x86, e as tarefas ARM falham com `exec format error`. A equipe quer usar a mesma tag nas duas definições de tarefa. O que fazer?
A) Ativar a replicação do ECR para que cada arquitetura tenha a própria cópia da imagem
B) Gerar uma imagem por arquitetura e publicar um manifesto multiarquitetura na mesma tag
C) Gerar uma imagem por arquitetura e enviar as duas em sequência para a mesma tag
D) Compilar a imagem x86 com emulação ativada na definição de tarefa ARM

## 47 (marque 1)
Um pipeline recompila a imagem em cada ambiente. Uma versão aprovada em homologação falhou em produção porque uma dependência mudou entre os dois builds. Qual alteração elimina essa classe de problema?
A) Recompilar em produção com a mesma tag do Git e o cache de build desligado
B) Executar outra vez todos os testes unitários no build do ambiente de produção
C) Aumentar o tempo de observação em homologação antes de iniciar o build de produção
D) Gerar a imagem uma vez e promover o mesmo digest entre os ambientes

## 48 (marque 1)
Um pipeline do EC2 Image Builder gera uma AMI toda noite. Na maioria das vezes nada mudou, e a equipe paga por builds e snapshots idênticos. As correções devem continuar entrando em até um dia. Qual ajuste atende?
A) Reduzir a agenda para uma vez por semana e manter as demais configurações do pipeline
B) Manter a agenda diária e desativar os testes da imagem para baratear cada execução
C) Trocar a agenda para uma execução manual, feita quando a equipe ler o boletim de segurança
D) Manter a agenda diária e executar só quando houver atualização de dependências

## 49 (marque 1)
Uma função Lambda em Python passou a usar bibliotecas científicas, e o pacote descompactado chegou a 1,2 GB. O deploy falha pelo limite de tamanho. A equipe quer continuar com o Lambda e com o mesmo código. Como empacotar?
A) Aumentar o armazenamento temporário `/tmp` da função para 2 GB
B) Dividir as bibliotecas em cinco camadas do Lambda anexadas à função
C) Publicar a função como imagem de contêiner armazenada no Amazon ECR
D) Enviar o ZIP para o S3 e referenciá-lo na criação da função

## 50 (marque 2)
Uma conta central cria AMIs com volumes cifrados por uma chave KMS gerenciada pelo cliente. Contas de aplicação precisam iniciar instâncias a partir delas. O ID da AMI é visível, mas a inicialização falha com erro de cliente ligado ao KMS. Quais ações garantem o acesso? Escolha duas.
A) Trocar a criptografia para a chave gerenciada `aws/ebs` da conta central
B) Permitir o uso da chave KMS pelas contas na política da chave
C) Exportar a chave KMS e importá-la em cada conta de aplicação
D) Tornar a AMI pública e restringir o uso por uma política do IAM
E) Compartilhar a AMI com as contas nas permissões de inicialização

## 51 (marque 1)
Uma empresa financeira quer garantir que as funções Lambda de produção só aceitem pacotes ZIP gerados pelo pipeline oficial e que qualquer código alterado depois do build seja recusado no deploy. O que implementar?
A) Versionamento e bloqueio de objetos no bucket S3 em que o pipeline grava os pacotes
B) Assinatura do pacote com o AWS Signer e uma configuração de assinatura que imponha a validação
C) Um hash SHA-256 do pacote gravado em uma tag da função pelo próprio pipeline
D) Criptografia do pacote ZIP no bucket S3 com uma chave KMS exclusiva do pipeline

## 52 (marque 1)
Um modelo de execução do Auto Scaling tem o ID da AMI fixo. A cada nova AMI aprovada, alguém cria outra versão do modelo, e isso já foi esquecido duas vezes. A equipe quer que novas instâncias usem sempre a AMI aprovada mais recente, sem editar o modelo. O que fazer?
A) Dar às AMIs sempre o mesmo nome, para que o modelo de execução encontre a última
B) Referenciar no modelo um parâmetro do Parameter Store que o pipeline atualiza
C) Referenciar no modelo um parâmetro público da AWS com a AMI mais recente do Amazon Linux
D) Configurar o grupo para usar a versão `$Latest` do modelo de execução

## 53 (marque 1)
Um único build do CodeBuild compila um monorepo e produz um pacote de API e um site estático. Estágios diferentes do pipeline precisam receber só o arquivo que usam, e a equipe quer continuar com um build único. O que configurar?
A) Dois projetos do CodeBuild em paralelo, cada um com seu artefato de saída
B) Um artefato único, com cada estágio removendo o que não usa após o download
C) Um cache no S3 com os dois resultados, lido pelos estágios de deploy
D) Dois artefatos de saída na ação, mapeados em `secondary-artifacts`

## 54 (marque 1)
Dois anos de builds diários do Image Builder deixaram centenas de AMIs, com snapshots que respondem por boa parte da conta do EBS. A regra é manter as dez mais recentes de cada receita e remover as demais com seus snapshots, com o menor esforço. O que usar?
A) Uma regra da Lixeira do EC2 com retenção de dez dias para snapshots
B) Uma função Lambda agendada que lista, compara datas e exclui as imagens
C) Uma data de descontinuação em cada AMI gerada pelo pipeline
D) Uma política de ciclo de vida do EC2 Image Builder para as AMIs

## 55 (marque 1)
O bucket de artefatos de vários pipelines tem versionamento ativo e chegou a 40 TB. Só os artefatos dos últimos 90 dias são úteis. A equipe criou uma regra que expira os objetos atuais em 90 dias, mas o tamanho quase não caiu. O que falta?
A) Expirar também as versões não atuais dos objetos na regra de ciclo de vida
B) Suspender o versionamento do bucket, para que as versões antigas sejam apagadas
C) Ativar o S3 Intelligent-Tiering no bucket inteiro para os objetos sem acesso
D) Mover os objetos atuais para o S3 Glacier Flexible Retrieval após 30 dias

## 56 (marque 1)
Um deploy in-place do CodeDeploy falha em `ApplicationStop` em todas as instâncias. A equipe corrigiu o script no repositório e publicou uma nova revisão, mas a falha se repete com o mesmo erro antigo. O que faz o próximo deploy passar por essa etapa?
A) Mover o script corrigido para o hook `BeforeInstall` da nova revisão
B) Aumentar o `timeout` do hook na nova revisão para o máximo de uma hora
C) Publicar a revisão com outro nome de arquivo e iniciar o deploy de novo
D) Criar o deploy com a opção `--ignore-application-stop-failures`

## 57 (marque 2)
Uma empresa quer usar o CodeDeploy para implantar a mesma aplicação em servidores do próprio data center. O agente já está instalado, mas os servidores não aparecem no grupo de implantação. O que ainda é preciso fazer? Escolha duas.
A) Colocar os servidores em um grupo do Auto Scaling com capacidade fixa
B) Abrir a porta 22 dos servidores para os endereços IP do CodeDeploy
C) Atribuir tags aos servidores registrados e usá-las no grupo de implantação
D) Criar um perfil de instância do EC2 e associá-lo a cada servidor físico
E) Registrar cada servidor como instância on-premises, com uma identidade do IAM

## 58 (marque 1)
Um grupo do Auto Scaling integrado ao CodeDeploy processa pedidos longos. Na redução de capacidade, instâncias são encerradas no meio do processamento. O AppSpec já tem um script em `ApplicationStop` que finaliza os pedidos com segurança. Como executá-lo nesses eventos com o menor esforço?
A) Criar uma função Lambda que conecta por Systems Manager e roda o script em cada encerramento
B) Ativar proteção contra redução em todas as instâncias do grupo do Auto Scaling
C) Aumentar o tempo de cooldown do grupo do Auto Scaling para cobrir o pedido mais longo
D) Ativar o termination hook do Auto Scaling no grupo de implantação do CodeDeploy

## 59 (marque 1)
Um serviço do ECS usa o tipo blue/green nativo com ALB e um listener rule de teste. A equipe quer rodar uma suíte automática contra a versão green depois que ela já recebe o tráfego de teste e antes de receber produção, com reversão em caso de falha. O que configurar?
A) Um gancho Lambda no estágio `POST_TEST_TRAFFIC_SHIFT` da implantação
B) Um gancho Lambda no estágio `PRE_SCALE_UP` da implantação
C) Um hook `AfterAllowTestTraffic` no AppSpec armazenado no artefato do pipeline
D) Um tempo de observação de 30 minutos com alarme do CloudWatch associado ao serviço

## 60 (marque 1)
Um serviço do ECS no Fargate, implantado pelo CodeDeploy com ALB, deve passar 10% do tráfego por minuto para a nova versão até completar 100%. Qual configuração de implantação predefinida atende?
A) `CodeDeployDefault.ECSCanary10Percent5Minutes`
B) `CodeDeployDefault.ECSAllAtOnce`
C) `CodeDeployDefault.LambdaLinear10PercentEvery1Minute`
D) `CodeDeployDefault.ECSLinear10PercentEvery1Minutes`

## 61 (marque 1)
Uma aplicação crítica roda no Elastic Beanstalk com oito instâncias e balanceador. A atualização precisa manter a capacidade total, nunca misturar a versão nova em instâncias antigas e, em caso de falha, apenas descartar as novas instâncias. A URL e o ambiente devem ser os mesmos. Qual política escolher?
A) Rolling
B) Immutable
C) Rolling with additional batch
D) All at once

## 62 (marque 2)
Um Deployment do Kubernetes no EKS usa atualização gradual. A cada versão surgem erros 502 por cerca de um minuto, porque os pods novos recebem tráfego enquanto a aplicação ainda carrega o cache, e pods antigos já foram removidos. Quais mudanças corrigem o problema? Escolha duas.
A) Definir uma liveness probe agressiva no caminho de carga do cache
B) Trocar a estratégia do Deployment de `RollingUpdate` para `Recreate`
C) Definir `maxUnavailable: 0` com `maxSurge` maior que zero
D) Definir uma readiness probe que só passe com o cache carregado
E) Aumentar as `requests` de CPU e memória dos contêineres do Deployment

## 63 (marque 1)
Uma empresa opera doze clusters do EKS. O pipeline aplica manifestos com `kubectl` usando credenciais administrativas, e correções manuais fazem os clusters divergirem do repositório. A empresa quer que o Git seja a fonte da verdade e que desvios sejam corrigidos sozinhos. O que adotar?
A) Um controlador GitOps, como o Argo CD, com sincronização automática e autocorreção
B) Uma função Lambda diária que executa `kubectl diff` e envia o resultado por e-mail
C) Um papel do IAM somente leitura para todos os operadores e o mesmo pipeline atual
D) Um projeto do CodeBuild por cluster que reaplica todos os manifestos a cada commit

## 64 (marque 1)
Uma função Lambda usa implantação canary no alias `prod`, mas todos os clientes recebem a nova versão assim que o código é publicado. A integração do API Gateway usa o ARN da função sem qualificador. O que corrigir?
A) Criar um estágio novo no API Gateway a cada versão publicada da função
B) Trocar a implantação canary por uma linear com intervalos maiores
C) Apontar a integração do API Gateway para o ARN do alias `prod`
D) Ativar a simultaneidade provisionada na versão antiga da função

## 65 (marque 1)
Uma aplicação faz deploy blue/green e precisa renomear uma coluna muito usada do banco compartilhado pelas duas versões. O retorno à versão antiga deve continuar possível durante a transição, sem parada. Como conduzir a mudança?
A) Renomear a coluna no hook anterior à troca de tráfego e avisar os usuários da pausa
B) Adicionar a nova coluna, gravar nas duas, migrar os dados e remover a antiga em outra entrega
C) Restaurar uma cópia do banco para a versão green e trocar a conexão junto com o tráfego
D) Renomear a coluna logo após a troca de tráfego, quando a versão blue já não recebe usuários

## 66 (marque 1)
Um CMS roda em instâncias EC2 e guarda os arquivos enviados pelos usuários no volume EBS local. Ao adotar deploy imutável, com troca das instâncias a cada versão, os arquivos somem. A aplicação exige um sistema de arquivos POSIX compartilhado entre várias zonas. O que fazer?
A) Copiar os arquivos com um hook do CodeDeploy para as instâncias novas a cada deploy
B) Mover os arquivos para um sistema do Amazon EFS montado por todas as instâncias
C) Usar um volume EBS com Multi-Attach conectado às instâncias novas e antigas
D) Incluir os arquivos dos usuários na AMI gerada a cada nova versão do CMS

## 67 (marque 1)
Uma frota de 90 instâncias em três zonas de disponibilidade é atualizada pelo CodeDeploy. A empresa quer que uma versão defeituosa afete no máximo uma zona e que haja um período de observação antes de seguir para a próxima. Qual é a solução mais simples?
A) Uma configuração de implantação personalizada com a opção zonal e duração de monitoramento
B) A configuração `CodeDeployDefault.HalfAtATime` com um alarme do CloudWatch associado
C) A configuração `CodeDeployDefault.OneAtATime` com reversão automática ativada no grupo
D) Três grupos de implantação, um por zona, chamados em sequência por três estágios do pipeline

## 68 (marque 2)
Um deploy do CodeDeploy terminou com sucesso, mas dez minutos antes do fim a taxa de erros da aplicação já havia disparado. A equipe quer que deploys futuros sejam interrompidos e revertidos sem intervenção quando isso ocorrer. Quais ações fazer? Escolha duas.
A) Ativar a reversão automática quando os limites dos alarmes forem atingidos
B) Associar ao grupo de implantação um alarme do CloudWatch sobre a taxa de erros
C) Enviar os eventos da implantação para um tópico SNS assinado pelo plantão
D) Ativar só a reversão automática quando a implantação falhar
E) Aumentar o tempo limite do hook `ValidateService` para uma hora

## 69 (marque 1)
Uma empresa quer liberar uma nova regra de preço para 5% dos usuários, aumentar aos poucos e desligá-la automaticamente se um alarme disparar. A mudança não pode exigir novo deploy do código. O que usar?
A) Um parâmetro no Parameter Store, lido pela aplicação e alterado à mão pelo operador
B) Uma variável de ambiente na definição de tarefa, alterada a cada aumento da porcentagem
C) Um segundo serviço com a nova regra e registros ponderados no Route 53
D) Uma feature flag no AWS AppConfig, com estratégia gradual e alarme de monitoramento

## 70 (marque 2)
Instâncias EC2 em sub-redes privadas, sem NAT, falham em todo deploy do CodeDeploy na etapa `DownloadBundle`, com erro 403 do S3. O agente já se comunica com o serviço CodeDeploy, e a rede tem um endpoint de gateway do S3. O que verificar para corrigir a falha? Escolha duas.
A) Se a política do endpoint do S3 libera o acesso ao bucket das revisões
B) Se o hook `BeforeInstall` do AppSpec tem permissão de execução no script
C) Se o perfil da instância permite `s3:GetObject` no bucket das revisões
D) Se o grupo de segurança das instâncias aceita entrada na porta 443
E) Se o papel de serviço do CodeDeploy permite `s3:PutObject` no bucket

## 71 (marque 2)
Um site estático no S3 com CloudFront é atualizado várias vezes ao dia. Depois do deploy, alguns usuários recebem o `index.html` novo com arquivos JavaScript antigos, e a página quebra. A equipe quer deploys consistentes e bom aproveitamento do cache. O que fazer? Escolha duas.
A) Incluir um hash do conteúdo no nome dos arquivos JavaScript e CSS e dar a eles cache longo
B) Publicar os arquivos com hash antes do `index.html` e servi-lo com `no-cache`
C) Manter os nomes dos arquivos e aumentar o TTL padrão da distribuição para um ano
D) Remover do bucket os arquivos antigos antes de iniciar o envio dos novos
E) Desativar o cache da distribuição para todos os arquivos do site