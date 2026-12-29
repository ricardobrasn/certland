// DOP-C02, domínios 1 e 2
add("dop","1.1","d111","Uma empresa mantém o CodePipeline na conta de ferramentas e precisa implantar stacks do CloudFormation na conta de produção. Os artefatos ficam em um bucket S3 criptografado com a chave gerenciada `aws/s3`. O estágio de deploy falha com acesso negado ao ler o artefato. O que resolve o problema?",1,[
["Criptografar os artefatos com uma chave KMS gerenciada pelo cliente e liberar a chave e o bucket para o papel da conta de produção","A política de uma chave gerenciada pelo cliente pode autorizar outra conta; a da `aws/s3` não."],
["Editar a política da chave `aws/s3` para autorizar o papel de deploy que existe na conta de produção e liberar a leitura na política do bucket","Políticas de chaves gerenciadas pela AWS não podem ser editadas."],
["Conceder `AdministratorAccess` ao papel de serviço do CodePipeline na conta de ferramentas","O bloqueio é da chave, que só atende à própria conta. Mais permissão no papel não muda isso."],
["Tornar o bucket de artefatos público para leitura e restringir o acesso pelo endereço IP da conta","Expõe os artefatos e não resolve a descriptografia pelo KMS."]],
"Acesso entre contas a objeto criptografado exige três permissões: política do bucket, política da chave e política do papel. Se a chave é gerenciada pela AWS, elimine tudo que a mantém.",
["Crie uma chave KMS na conta de ferramentas e autorize na política os papéis da conta de produção (`kms:Decrypt`, `kms:DescribeKey`).","Adicione à política do bucket `s3:GetObject*` e `s3:ListBucket` para esses papéis.","Em produção, crie um papel que confie na conta de ferramentas e outro para o CloudFormation.","Configure a chave no `artifactStore` do pipeline e o `roleArn` da ação de deploy."]);

add("dop","1.1","d112","Um monorepo contém três serviços, cada um com seu próprio CodePipeline V2. Qualquer commit dispara os três pipelines, inclusive quando só a documentação muda. A equipe quer que cada pipeline rode apenas quando os arquivos do seu serviço mudarem, com o menor esforço. O que fazer?",1,[
["Configurar gatilhos do pipeline com filtros de caminho de arquivo para o diretório de cada serviço","Pipelines V2 filtram nativamente por branch, tag e caminho de arquivo."],
["Criar uma função Lambda que receba o webhook, analise o diff e inicie o pipeline correspondente","Funciona, mas exige código próprio para algo que já é nativo."],
["Adicionar no início do CodeBuild um script que encerre a execução quando não houver mudança relevante","O pipeline continua disparando e consumindo execuções."],
["Dividir o monorepo em três repositórios e recriar os pipelines apontando para cada um deles","Atende ao objetivo com esforço muito maior."]],
"'Menor esforço' pede o recurso nativo. Lembre que filtros por caminho são exclusivos dos pipelines do tipo V2.",
["Confirme que o pipeline é do tipo V2.","Edite o gatilho da origem e escolha o tipo de filtro por push ou pull request.","Inclua a branch e o caminho, por exemplo `servicos/pedidos/**`.","Faça um commit só na documentação e confirme que nada disparou."]);

add("dop","1.1","d113","Um projeto do CodeBuild precisa da senha de um banco para rodar migrações. Hoje a senha está em texto puro nas variáveis de ambiente do projeto. A segurança exige rotação automática e que o valor não apareça no console. Qual é a solução mais simples?",1,[
["Guardar a senha no Secrets Manager com rotação e referenciá-la em `env/secrets-manager` no buildspec","O CodeBuild busca o valor em tempo de execução e o oculta nos logs; a rotação é nativa do serviço."],
["Guardar a senha em um parâmetro `String` do Parameter Store e referenciá-lo em `env/parameter-store`","`String` não é criptografado e o Parameter Store não tem rotação nativa."],
["Criptografar a senha com KMS, versionar o texto cifrado no repositório e descriptografar no `pre_build`","Oculta o valor, mas cada rotação exigiria um commit."],
["Guardar a senha em um objeto S3 criptografado e copiá-lo para o contêiner na fase `install`","Protege em repouso, sem rotação automática."]],
"Rotação automática de credencial de banco aponta para o Secrets Manager. Parameter Store é a resposta quando o foco é custo e não há rotação.",
["Crie o segredo e ative a rotação para o banco.","Dê ao papel do CodeBuild `secretsmanager:GetSecretValue` no ARN do segredo.","No buildspec, use `env: secrets-manager: DB_PASS: prod/db:password`.","Remova a variável em texto puro e troque a senha antiga."]);

add("dop","1.1","d114","Builds de imagens Docker no CodeBuild demoram 14 minutos porque todas as camadas são refeitas a cada execução. Os builds ocorrem várias vezes por hora no mesmo projeto. Qual mudança reduz o tempo com o menor esforço?",1,[
["Ativar o cache local do tipo camada Docker no projeto, com o modo privilegiado habilitado","Reaproveita as camadas no mesmo host; é eficaz em builds frequentes e exige modo privilegiado."],
["Ativar o cache em S3 apontando para o diretório `/var/lib/docker` do contêiner de build","O cache em S3 serve para dependências; não é o mecanismo para camadas Docker."],
["Mover o build para uma função Lambda com 10 GB de memória e armazenamento temporário ampliado","O Lambda não oferece daemon Docker para esse uso."],
["Aumentar o tempo limite do projeto e executar as fases do buildspec em paralelo com o Batch","Mais tempo limite não acelera nada, e as camadas continuariam sendo refeitas."]],
"Associe o tipo de cache ao problema: camadas Docker usam cache local; dependências como Maven ou npm usam S3 ou cache local personalizado.",
["No projeto, em Artefatos, escolha cache Local e marque DockerLayerCache.","Ative o modo privilegiado no ambiente.","Ordene o Dockerfile do que muda menos para o que muda mais.","Compare a duração de dois builds seguidos."]);

add("dop","1.1","d115","Um pipeline precisa exigir a aprovação do gerente de mudanças antes de produção e voltar automaticamente à última versão boa se o deploy em produção falhar. Quais DUAS ações atendem ao requisito com menos trabalho operacional?",2,[
["Adicionar uma ação de aprovação manual com tópico SNS antes do estágio de produção","É o recurso nativo para pausar o pipeline e notificar o aprovador."],
["Configurar a condição de falha do estágio de produção para fazer rollback automático","Pipelines V2 revertem o estágio para a última execução bem-sucedida."],
["Criar uma regra do EventBridge que pare o pipeline fora do horário comercial definido","Restringe horário, mas não obtém aprovação nem reverte."],
["Usar uma função Lambda que consulte a caixa de e-mail do gerente a cada cinco minutos","Reinventa a aprovação manual com código frágil."],
["Manter um segundo pipeline com a versão anterior para ser iniciado pelo plantonista","O retorno dependeria de ação humana."]],
"Separe os dois requisitos e procure um recurso nativo para cada: aprovação e rollback. Descarte o que depende de código próprio ou de pessoas.",
["Crie um tópico SNS e inscreva o aprovador.","Insira um estágio com a ação Manual approval antes de produção.","Limite `codepipeline:PutApprovalResult` ao grupo do gerente.","No estágio de produção, configure Rollback em caso de falha e simule um erro."]);

add("dop","1.2","d121","Uma equipe quer que testes unitários rodem antes de o código entrar na branch principal e que o resultado apareça no próprio pull request do GitHub. Qual abordagem atende?",1,[
["Criar um projeto do CodeBuild com webhook para eventos de pull request e relatar o status do build ao GitHub","Roda antes do merge e devolve o status como verificação no pull request."],
["Adicionar um estágio de testes no CodePipeline que é disparado por push na branch principal","Só roda depois do merge, tarde demais."],
["Programar uma regra do EventBridge que execute os testes da branch principal todas as noites","Descobre o problema horas depois do merge."],
["Executar os testes no hook `ValidateService` do CodeDeploy durante a implantação em homologação de cada versão","Esse hook valida a implantação, não o código antes do merge."]],
"'Antes de entrar na branch principal' significa evento de pull request. Descarte tudo que reage ao push na principal.",
["Conecte o CodeBuild ao GitHub e ative o webhook.","Filtre por `PULL_REQUEST_CREATED` e `PULL_REQUEST_UPDATED`.","Mantenha ativo o relato de status do build.","No GitHub, torne essa verificação obrigatória na proteção da branch."]);

add("dop","1.2","d122","Os testes de integração executados no CodeBuild falham com frequência, mas o pipeline segue para produção. O buildspec executa `npm run integracao | tee saida.log`. Qual é a causa mais provável e a correção?",1,[
["O pipe devolve o código de saída do `tee`; usar bash com `set -o pipefail` para propagar a falha","Sem `pipefail`, o código do pipeline de shell é o do último comando, que sempre termina com zero."],
["O CodeBuild ignora falhas na fase `build`; mover os testes de integração para a fase `post_build`","A fase `build` falha normalmente quando um comando retorna código diferente de zero."],
["O papel do CodeBuild não pode atualizar o pipeline; conceder `codepipeline:PutJobFailureResult`","Essa permissão é para ações Lambda ou personalizadas, não para o CodeBuild."],
["O arquivo de log está vazio; exportar `saida.log` como artefato para o próximo estágio avaliar","Guardar o log não altera o status do build."]],
"Quando um teste falha e o pipeline avança, investigue o código de saída. O CodeBuild só enxerga o retorno do comando.",
["Defina `env: shell: bash` no buildspec.","Execute `set -o pipefail && npm run integracao | tee saida.log`.","Configure `on-failure: ABORT` na fase.","Force um teste a falhar e confirme que o pipeline parou."]);

add("dop","1.2","d123","Uma API em Lambda é implantada com deslocamento canary pelo CodeDeploy. A equipe quer executar testes de integração contra a nova versão antes que ela receba qualquer tráfego de usuários e reverter se falharem. O que usar?",1,[
["Uma função Lambda no hook `BeforeAllowTraffic` que testa a nova versão e informa o resultado ao CodeDeploy","O hook roda antes do deslocamento, e um status de falha provoca o rollback."],
["Uma função Lambda no hook `AfterAllowTraffic` que testa a nova versão e informa o resultado ao CodeDeploy","Só roda depois que o tráfego já foi deslocado."],
["Um script no hook `BeforeInstall` do arquivo AppSpec que faz chamadas HTTP para o endpoint da API","`BeforeInstall` não existe em implantações de Lambda."],
["Um canário do CloudWatch Synthetics que chama a URL pública da API a cada minuto após o deploy","Detecta erro só quando usuários já podem ter sido afetados."]],
"Hooks do Lambda são dois: antes e depois do tráfego. 'Antes que receba qualquer tráfego' decide a questão.",
["Escreva a função que invoca a nova versão e valida a resposta.","Ao final, chame `PutLifecycleEventHookExecutionStatus` com `Succeeded` ou `Failed`.","No SAM, referencie-a em `DeploymentPreference: Hooks: PreTraffic`.","Provoque uma falha e verifique o rollback."]);

add("dop","1.2","d124","Uma suíte com 4.000 testes leva 50 minutos em um único build do CodeBuild. A equipe precisa de menos de 15 minutos e de um relatório de falhas e cobertura no console. Quais DUAS ações atendem?",2,[
["Executar os testes em paralelo, distribuindo os arquivos de teste entre vários ambientes do CodeBuild","A divisão da suíte reduz o tempo de ponta a ponta."],
["Declarar a seção `reports` no buildspec com os arquivos de resultado e de cobertura","Cria grupos de relatórios visíveis no console do CodeBuild."],
["Enviar os resultados para uma tabela do DynamoDB e consultar as falhas usando PartiQL","Exige construir a visualização por conta própria."],
["Executar somente os testes que falharam na execução anterior para economizar tempo","Deixa de detectar regressões novas."],
["Aumentar a retenção dos logs do CloudWatch para guardar o histórico dos testes","Não acelera nem produz relatório de testes."]],
"São dois requisitos independentes: tempo e relatório. Para tempo, paralelismo; para relatório, o recurso `reports`.",
["Configure o build em lote com `build-fanout` e defina o paralelismo.","Use `codebuild-tests-run` para dividir os arquivos.","Gere resultados em JUnit XML e cobertura em formato aceito.","Declare os caminhos em `reports` e confira o grupo no console."]);

add("dop","1.3","d131","Desenvolvedores usam pacotes internos `@acme/*` e pacotes públicos do npm. A segurança teme que alguém publique no npm um pacote com o mesmo nome de um interno e ele seja baixado no build. Como evitar com o CodeArtifact?",1,[
["Configurar os controles de origem dos pacotes internos para bloquear versões vindas de upstream","Impede que versões externas entrem em pacotes que só devem ser publicados internamente."],
["Criptografar o domínio do CodeArtifact com uma chave KMS gerenciada pelo cliente e com rotação anual ativada","Protege em repouso, mas não controla de onde vem o pacote."],
["Conceder aos desenvolvedores apenas permissão de leitura no repositório interno","Não impede a entrada de uma versão maliciosa pelo upstream público."],
["Fixar um token de autorização de curta duração no arquivo `.npmrc` do projeto","Trata de autenticação, não da origem do pacote."]],
"O cenário descreve confusão de dependências. Procure a opção que controla a origem do pacote, não o acesso ou a criptografia.",
["Crie o repositório interno e um upstream com conexão externa a `public:npmjs`.","Para os pacotes `@acme`, defina Publish como Allow e Upstream como Block.","Aponte o npm com `aws codeartifact login --tool npm`.","Bloqueie a saída direta do build para o registro público."]);

add("dop","1.3","d132","Uma equipe descobriu que a tag `v2.3` de uma imagem no ECR foi sobrescrita, e a produção passou a rodar um código diferente do testado. Além disso, o repositório acumula milhares de imagens antigas. Quais DUAS ações resolvem?",2,[
["Ativar a imutabilidade de tags no repositório do ECR usado pela produção","Uma nova publicação com tag existente passa a ser rejeitada."],
["Criar uma política de ciclo de vida que expire imagens por idade ou quantidade","Remove imagens antigas automaticamente."],
["Ativar a replicação do repositório para uma segunda Região da organização","Copia as imagens; não evita sobrescrita nem limpa."],
["Ativar a varredura básica das imagens quando forem enviadas ao repositório","Encontra vulnerabilidades, que não são o problema relatado."],
["Implantar sempre com a tag `latest` para que todos os ambientes fiquem iguais","Agrava o problema, pois a tag é móvel."]],
"Dois sintomas, duas correções nativas do ECR: tag imutável e ciclo de vida.",
["Execute `aws ecr put-image-tag-mutability --image-tag-mutability IMMUTABLE`.","Passe a usar o hash do commit como tag.","Teste a política de ciclo de vida na pré-visualização antes de aplicar.","Se possível, referencie a imagem pelo digest no deploy."]);

add("dop","1.3","d133","Uma empresa precisa gerar todo mês uma AMI endurecida, com testes de validação, e distribuí-la a 20 contas em duas Regiões. Hoje isso é feito manualmente. Qual solução tem o menor trabalho operacional?",1,[
["Um pipeline do EC2 Image Builder com componentes de teste, agendamento e configuração de distribuição","Cobre criação, teste, agenda e compartilhamento entre contas e Regiões."],
["Um projeto do CodeBuild que executa o Packer e um script que copia a AMI para cada conta e Região de destino","Viável, mas a equipe manteria scripts e ferramentas."],
["Um documento do Run Command que aplica o endurecimento em cada instância já em execução","Altera instâncias existentes; não gera AMI."],
["Um plano do AWS Backup que copia mensalmente a instância modelo para as demais contas","Backup não aplica endurecimento nem executa testes."]],
"Criar, testar e distribuir imagens de forma recorrente é a descrição do EC2 Image Builder.",
["Crie a receita com a imagem base e os componentes de endurecimento e teste.","Defina a infraestrutura com o perfil de instância apropriado.","Na distribuição, informe Regiões e contas de destino.","Agende o pipeline e atualize o launch template com a nova AMI."]);

add("dop","1.4","d141","Uma aplicação crítica roda em um grupo do Auto Scaling atrás de um ALB. O requisito é implantar sem queda de capacidade, validar a nova versão antes de trocar o tráfego e voltar em poucos minutos se houver erro. Qual opção usar no CodeDeploy?",1,[
["Blue/green com um novo grupo de instâncias e espera antes de encerrar as originais","A capacidade original continua ativa, e a volta é só redirecionar o tráfego."],
["In-place com `CodeDeployDefault.OneAtATime` e rollback automático por alarme","Reduz a capacidade e o rollback reimplanta instância por instância."],
["In-place com `CodeDeployDefault.AllAtOnce` e validação no hook `ValidateService`","Tira todas as instâncias de serviço ao mesmo tempo."],
["In-place com `CodeDeployDefault.HalfAtATime` e o dobro de instâncias em produção","Mantém capacidade, mas mistura versões e o rollback é lento."]],
"Validação antes da troca somada a retorno rápido indica blue/green. In-place sempre precisa reimplantar para voltar.",
["Crie o grupo de implantação do tipo blue/green com o target group do ALB.","Escolha copiar automaticamente o grupo do Auto Scaling.","Configure o redirecionamento manual ou automático e o tempo antes do encerramento.","Associe alarmes do CloudWatch ao rollback."]);

add("dop","1.4","d142","Uma função Lambda atende pagamentos. A equipe quer enviar 10% do tráfego para a nova versão por cinco minutos e só então o restante, revertendo sozinha se a taxa de erros subir. O projeto usa AWS SAM. O que configurar?",1,[
["`AutoPublishAlias` com `DeploymentPreference` do tipo `Canary10Percent5Minutes` e um alarme do CloudWatch","O SAM cria o CodeDeploy, desloca em duas etapas e reverte pelo alarme."],
["`AutoPublishAlias` com `DeploymentPreference` do tipo `Linear10PercentEvery1Minute` e um alarme do CloudWatch","Linear desloca 10% a cada minuto, não em duas etapas."],
["Concorrência provisionada de 10% na nova versão e uma regra do EventBridge para remover a versão antiga","Concorrência provisionada trata de latência, não de divisão de tráfego."],
["Duas funções separadas e registros ponderados do Route 53 com pesos 10 e 90 definidos manualmente","Exige troca manual e não reverte sozinho."]],
"Canary são duas etapas; linear são incrementos iguais. O texto '10% e só então o restante' define canary.",
["Defina `AutoPublishAlias: live` na função.","Inclua `DeploymentPreference: Type: Canary10Percent5Minutes`.","Liste em `Alarms` um alarme de erros do alias.","Implante com `sam deploy` e acompanhe no console do CodeDeploy."]);

add("dop","1.4","d143","Um serviço do ECS com atualização gradual recebeu uma imagem que falha ao iniciar. O serviço ficou horas tentando criar tarefas. A equipe quer que o ECS detecte a falha e volte sozinho à última revisão estável. Qual é a solução mais simples?",1,[
["Ativar o circuit breaker de implantação do serviço com a opção de rollback","O ECS detecta tarefas que não estabilizam e retorna à última implantação concluída."],
["Reduzir o `minimumHealthyPercent` do serviço para 0 durante cada implantação","Permite derrubar as tarefas boas e piora a situação."],
["Criar um alarme de CPU do serviço que aumente o número desejado de tarefas","Só cria mais tarefas defeituosas."],
["Aumentar o período de carência do health check para dar mais tempo às tarefas","A imagem falha ao iniciar; esperar mais não ajuda."]],
"'Detectar a falha e voltar sozinho' em atualização gradual do ECS é o circuit breaker de implantação.",
["Em `deploymentConfiguration`, defina `deploymentCircuitBreaker={enable=true,rollback=true}`.","Mantenha `minimumHealthyPercent` em 100 para preservar capacidade.","Crie uma regra do EventBridge para `SERVICE_DEPLOYMENT_FAILED`.","Teste em homologação com uma imagem inválida."]);

add("dop","1.4","d144","Durante uma implantação in-place do CodeDeploy, é preciso retirar arquivos temporários antes de copiar a nova revisão, iniciar o serviço após a cópia e, por fim, testar o endpoint local. Qual sequência de hooks está correta?",1,[
["`BeforeInstall`, `ApplicationStart` e `ValidateService`","Segue a ordem: antes da cópia, início da aplicação e validação final."],
["`ApplicationStop`, `AfterInstall` e `BeforeAllowTraffic`","`BeforeAllowTraffic` não é o ponto de teste local e o serviço não é iniciado."],
["`Install`, `ApplicationStart` e `AfterAllowTraffic`","`Install` é reservado ao agente e não aceita scripts."],
["`DownloadBundle`, `AfterInstall` e `ValidateService`","`DownloadBundle` também é reservado ao agente."]],
"Memorize: ApplicationStop, DownloadBundle, BeforeInstall, Install, AfterInstall, ApplicationStart, ValidateService. DownloadBundle e Install não aceitam scripts.",
["Crie os scripts na pasta `scripts/` da revisão.","Mapeie cada um em `hooks` no `appspec.yml` com `timeout` e `runas`.","Faça o script de validação sair com código diferente de zero em caso de erro.","Confira os eventos da implantação no console."]);

add("dop","1.4","d145","Um grupo do Auto Scaling com 60 instâncias precisa adotar uma nova AMI. A equipe quer substituir as instâncias aos poucos, manter 90% da capacidade, pausar em 20% para verificação e não usar outra ferramenta. O que usar?",1,[
["Instance refresh com porcentagem mínima saudável de 90% e checkpoint em 20%","Substitui em lotes, respeita a capacidade e pausa nos checkpoints."],
["Atualizar o launch template e encerrar manualmente seis instâncias por vez","Exige acompanhamento manual e não tem pausa controlada."],
["Alterar a política de término para `OldestLaunchTemplate` e aguardar a escala","Só troca quando houver redução; pode nunca terminar."],
["Aplicar a nova AMI às instâncias em execução com o Systems Manager Patch Manager","AMI não é aplicada a uma instância em execução."]],
"Troca gradual de AMI em um grupo do Auto Scaling, com checkpoints, é instance refresh.",
["Crie uma nova versão do launch template com a AMI.","Inicie com `aws autoscaling start-instance-refresh`.","Defina `MinHealthyPercentage: 90`, `CheckpointPercentages: [20,100]` e `CheckpointDelay`.","Ative `AutoRollback` com um alarme do CloudWatch."]);

add("dop","2.1","d211","Uma organização precisa implantar uma stack de base em todas as contas de uma OU, em três Regiões. Contas novas adicionadas à OU devem receber a stack automaticamente. Qual solução tem o menor trabalho operacional?",1,[
["StackSets com permissões gerenciadas pelo serviço e implantação automática na OU","Usa a integração com o Organizations e reage à entrada de contas."],
["StackSets com permissões autogerenciadas e papéis criados em cada conta","Exige criar papéis e adicionar cada conta nova manualmente."],
["Um pipeline com uma ação do CloudFormation para cada conta e Região existente","Precisa ser editado a cada conta nova."],
["Uma stack aninhada na conta de gerenciamento que referencia as demais contas","Stacks aninhadas não atravessam contas."]],
"'Contas novas recebem automaticamente' só existe com permissões gerenciadas pelo serviço direcionadas a OUs.",
["Ative o acesso confiável do StackSets no Organizations.","Registre um administrador delegado, se não quiser usar a conta de gerenciamento.","Crie o StackSet com permissões gerenciadas pelo serviço, a OU e as Regiões.","Ative a implantação automática e ajuste a concorrência e a tolerância a falhas."]);

add("dop","2.1","d212","Uma mudança em um template causou a substituição de uma instância do RDS em produção e perda de dados. Quais DUAS medidas reduzem o risco de isso se repetir?",2,[
["Revisar um change set antes de cada atualização, observando recursos com substituição","Mostra `Replacement: True` antes de executar."],
["Aplicar uma política de stack que negue `Update:Replace` e `Update:Delete` no banco","Bloqueia a ação mesmo se alguém aprovar o change set."],
["Ativar a detecção de drift da stack e executá-la após cada atualização concluída","Aponta mudanças feitas por fora; não evita substituição."],
["Mover o banco para uma stack aninhada mantendo os mesmos parâmetros atuais","Isolar em stack aninhada não impede a substituição."],
["Aumentar o tempo limite de criação da stack para concluir a cópia dos dados","O CloudFormation não copia dados ao substituir o recurso."]],
"Pense em prevenção: ver antes (change set) e bloquear (política de stack). Drift é detecção de outra coisa.",
["Crie o change set e filtre por `Replacement`.","Defina a política de stack para o ID lógico do banco.","Adicione `DeletionPolicy: Snapshot` e `UpdateReplacePolicy: Snapshot`.","Ative a proteção contra exclusão do RDS."]);

add("dop","2.1","d213","Um template cria instâncias EC2 cujo user data leva oito minutos instalando software. A stack termina como `CREATE_COMPLETE` antes do fim da instalação, e às vezes ela falha sem ninguém perceber. Como corrigir?",1,[
["Adicionar `CreationPolicy` ao recurso e enviar o resultado com `cfn-signal` ao final do user data","A stack só conclui ao receber o sinal, e falha se ele for negativo ou não chegar."],
["Adicionar `DependsOn` entre a instância e os demais recursos definidos no template","Ordena a criação, mas não espera o user data."],
["Adicionar `DeletionPolicy: Retain` à instância para preservar os logs da instalação em caso de falha","Atua na exclusão, não na conclusão."],
["Aumentar o `TimeoutInMinutes` da stack para um valor maior que oito minutos","É só o limite máximo; não faz a stack esperar."]],
"O CloudFormation considera a instância pronta quando o EC2 a cria. Para esperar o software, ele precisa de um sinal.",
["Inclua `CreationPolicy: ResourceSignal: {Count: 1, Timeout: PT15M}`.","Instale `aws-cfn-bootstrap` na instância.","Encerre o user data com `/opt/aws/bin/cfn-signal -e $? --stack ... --resource ... --region ...`.","Force um erro e confirme que a stack reverte."]);

add("dop","2.1","d214","Uma aplicação lê feature flags na inicialização, e cada mudança exige um novo deploy. A equipe quer alterar flags em execução, validar o conteúdo antes, liberar aos poucos e reverter se um alarme disparar. Qual serviço usar?",1,[
["AWS AppConfig, com validadores, estratégia de implantação gradual e alarmes do CloudWatch","Reúne validação, liberação gradual e rollback por alarme."],
["Systems Manager Parameter Store, com parâmetros versionados e leitura periódica pela aplicação","Armazena e versiona, mas não libera aos poucos nem reverte por alarme."],
["AWS Secrets Manager, com rotação programada e recuperação da versão anterior","É destinado a segredos, sem liberação gradual."],
["Amazon DynamoDB, com uma tabela de flags e streams para avisar as aplicações","Tudo que foi pedido teria de ser desenvolvido."]],
"As palavras 'validar', 'aos poucos' e 'reverter com alarme' juntas descrevem o AppConfig.",
["Crie a aplicação, o ambiente e um perfil de configuração do tipo feature flag.","Associe o alarme ao ambiente.","Implante com `AppConfig.Linear50PercentEvery30Seconds` ou uma estratégia própria.","Leia pelo agente ou extensão Lambda do AppConfig."]);

add("dop","2.1","d215","Um bucket S3 crítico foi criado manualmente. A equipe quer passar a gerenciá-lo por uma stack existente do CloudFormation sem recriá-lo nem interromper o uso. O que fazer?",1,[
["Descrever o bucket no template com `DeletionPolicy` e executar um change set do tipo importação","Traz o recurso existente para a stack sem alterá-lo."],
["Declarar o bucket no template com o mesmo nome e executar uma atualização normal da stack","Falha, pois o nome já existe."],
["Executar a detecção de drift para que a stack reconheça e incorpore o bucket atual","Drift só compara recursos que já pertencem à stack."],
["Copiar os objetos para um bucket novo criado pela stack e apagar o bucket original","Recria o recurso e exige mudar as aplicações."]],
"'Sem recriar' mais 'gerenciar pelo CloudFormation' leva à importação de recursos.",
["Adicione o recurso ao template com as propriedades atuais e `DeletionPolicy: Retain`.","Crie o change set com `--change-set-type IMPORT` e o identificador do bucket.","Execute e rode a detecção de drift.","Ajuste o template até não haver divergência."]);

add("dop","2.2","d221","Uma empresa vai crescer de 10 para 150 contas e precisa de uma landing zone com controles, logs centralizados e criação padronizada de contas em autoatendimento. Qual solução exige menos esforço?",1,[
["AWS Control Tower com Account Factory e controles aplicados às OUs","Entrega landing zone, conta de logs, auditoria e provisionamento padronizado."],
["Scripts da AWS CLI que criam contas e aplicam stacks de configuração em cada uma","Exige criar e manter toda a automação."],
["Uma única conta com uma VPC por equipe e políticas do IAM separadas por tag","Não oferece isolamento por conta."],
["AWS Config em cada conta com um agregador e regras criadas por cada equipe","Avalia conformidade, mas não cria contas."]],
"'Landing zone' e 'provisionamento padronizado de contas' com pouco esforço é Control Tower.",
["Configure a landing zone a partir da conta de gerenciamento.","Defina OUs, por exemplo Segurança, Produção e Sandbox.","Ative controles preventivos, detectivos e proativos nas OUs.","Crie contas pelo Account Factory e personalize com blueprints ou AFT."]);

add("dop","2.2","d222","A política da empresa proíbe recursos fora de `sa-east-1` e `us-east-1` em todas as contas da OU Produção, inclusive para administradores locais. Serviços globais devem continuar funcionando. O que implementar?",1,[
["Uma SCP na OU que nega ações quando `aws:RequestedRegion` não está na lista, com exceção de serviços globais","A SCP limita todos os principais das contas-membro, inclusive administradores."],
["Uma permissions boundary em cada usuário administrador limitando as Regiões que podem ser usadas em cada conta","Precisa ser aplicada a cada identidade e pode ser esquecida."],
["Uma regra do AWS Config que detecta recursos em outras Regiões e envia um aviso por SNS","Detecta depois; não proíbe."],
["Uma SCP na conta de gerenciamento que permite somente as duas Regiões para toda a organização","SCPs não afetam a conta de gerenciamento, e a exceção global foi ignorada."]],
"Bloqueio preventivo que alcança administradores é SCP. Com Regiões, lembre de excluir serviços globais como IAM, Route 53 e CloudFront.",
["Escreva a SCP com `Effect: Deny` e `NotAction` para os serviços globais.","Use a condição `StringNotEquals` em `aws:RequestedRegion`.","Aplique primeiro em uma OU de teste.","Anexe à OU Produção e valide com um administrador."]);

add("dop","2.2","d223","A equipe de segurança quer que GuardDuty e Security Hub sejam ativados em todas as contas atuais e futuras e administrados fora da conta de gerenciamento. O que fazer?",1,[
["Designar a conta de segurança como administrador delegado e ativar a inclusão automática de contas","Centraliza a gestão e cobre contas novas."],
["Ativar os serviços na conta de gerenciamento e enviar convites a cada conta-membro","Usa a conta de gerenciamento e exige convites."],
["Criar um StackSet autogerenciado que ativa os serviços nas contas informadas em uma lista atualizada","A lista não acompanha contas novas e não centraliza a gestão."],
["Usar uma SCP que obrigue cada equipe a ativar os serviços na própria conta","SCP só restringe permissões; não ativa serviços."]],
"Gestão central fora da conta de gerenciamento é administrador delegado. Contas futuras pedem ativação automática.",
["No Organizations, ative o acesso confiável de cada serviço.","Registre a conta de segurança como administrador delegado.","Na conta de segurança, ative a inclusão automática para toda a organização.","Repita nas Regiões usadas e configure a Região de agregação do Security Hub."]);

add("dop","2.2","d224","É preciso aplicar o mesmo conjunto de 25 regras do AWS Config com remediação a todas as contas da organização e ver a conformidade em um só lugar. Qual combinação atende? Escolha DUAS.",2,[
["Implantar um pacote de conformidade em nível de organização","Agrupa regras e remediações e as distribui a todas as contas."],
["Criar um agregador do Config que use a organização como fonte","Reúne a conformidade de contas e Regiões em uma visão."],
["Ativar o Amazon Inspector em todas as contas da organização","Procura vulnerabilidades, não conformidade de configuração."],
["Criar um painel do CloudWatch em cada conta e compartilhá-lo","Não mostra a conformidade das regras de forma consolidada."],
["Exportar o inventário do Systems Manager para uma planilha mensal","Inventário manual não aplica nem avalia regras."]],
"Um requisito é distribuir (pacote de conformidade) e o outro é visualizar (agregador).",
["Ative o gravador do Config em todas as contas, por exemplo com StackSets.","Defina o administrador delegado do Config.","Execute `aws configservice put-organization-conformance-pack`.","Crie o agregador com a organização como fonte."]);

add("dop","2.3","d231","Uma empresa tem 800 instâncias Linux e Windows em 12 contas. Precisa aplicar patches em janelas definidas, desenvolvimento antes de produção, e comprovar a conformidade. Qual solução usar?",1,[
["Systems Manager Patch Manager com políticas de patch, linhas de base e agendas por ambiente","Aplica em várias contas, separa ambientes e relata a conformidade."],
["Uma função Lambda que se conecta por SSH em cada instância e executa a atualização","Difícil de escalar, não atende Windows e exige portas abertas."],
["Amazon Inspector com varredura contínua e notificações para os donos das instâncias de cada conta","Aponta vulnerabilidades, mas não aplica patches."],
["AWS Config com a regra de instâncias gerenciadas e avaliação a cada 24 horas","Avalia; não instala patches."]],
"Aplicar patches é Patch Manager. Inspector e Config identificam problemas, mas não instalam nada.",
["Garanta que as instâncias sejam gerenciadas pelo SSM.","Crie linhas de base por sistema operacional com atraso de aprovação.","No Quick Setup, crie políticas de patch para as OUs.","Acompanhe o relatório de conformidade de patches."]);

add("dop","2.3","d232","Todas as instâncias com a tag `Funcao=web` devem ter o agente do CloudWatch instalado e configurado. Instâncias novas também, e se alguém o remover ele deve voltar. O que usar?",1,[
["Uma associação do State Manager direcionada à tag, com execução periódica","Mantém o estado desejado e alcança instâncias novas com a tag."],
["Uma execução do Run Command direcionada à tag, disparada pelo administrador","Executa uma vez; não mantém o estado."],
["Um lifecycle hook que instala o agente quando o Auto Scaling lança a instância","Não cobre instâncias fora do grupo nem a remoção posterior."],
["Uma sessão do Session Manager com registro dos comandos executados pelo operador","É acesso interativo, não automação."]],
"Compare: Run Command é ação única; State Manager é estado contínuo.",
["Guarde a configuração do agente no Parameter Store.","Crie uma associação com `AWS-ConfigureAWSPackage` para instalar o agente.","Crie outra com `AmazonCloudWatch-ManageAgent`.","Defina o alvo pela tag e a frequência."]);

add("dop","2.3","d233","Um documento do Systems Manager Automation reiniciará um serviço em 500 servidores. Para limitar danos, deve atingir no máximo 10% por vez e parar se mais de 2% falharem. Como fazer?",1,[
["Executar com controle de taxa, definindo concorrência de 10% e limite de erros de 2%","São os parâmetros nativos `MaxConcurrency` e `MaxErrors`."],
["Dividir os servidores em dez grupos de recursos e executar o documento em cada um","A parada por falha dependeria de alguém observar."],
["Criar uma máquina de estados que chama o documento para um servidor de cada vez","É muito mais lento e exige lógica adicional."],
["Adicionar uma etapa `aws:sleep` ao documento para espaçar as reinicializações","Atrasar não limita a quantidade simultânea nem reage a falhas."]],
"Quando a questão cita porcentagem simultânea e tolerância a erro, pense em controle de taxa.",
["Abra Automation e escolha Rate control.","Defina o alvo por tag ou grupo de recursos.","Informe concorrência 10% e limite de erros 2%.","Teste antes com um grupo pequeno."]);

add("dop","2.3","d234","Um processo noturno cria snapshots de vários bancos, espera a conclusão, copia para outra Região e avisa em caso de erro. Hoje é uma função Lambda que estoura o limite de 30 minutos. Qual é o redesenho mais adequado?",1,[
["Uma máquina de estados do Step Functions com espera, novas tentativas e tratamento de erro","Coordena etapas longas sem manter computação ativa durante a espera."],
["A mesma função Lambda com 10 GB de memória para concluir os snapshots mais rápido e em paralelo","O tempo é do snapshot, não da CPU da função."],
["Uma instância EC2 sempre ligada com um script agendado no cron do sistema","Adiciona servidor para manter e um ponto único de falha."],
["Várias funções Lambda agendadas em horários fixos, uma para cada etapa","Depende de estimar durações; quebra quando um snapshot demora."]],
"Espera longa, etapas e tratamento de erro apontam para orquestração. Mais memória não reduz o tempo de um serviço externo.",
["Agende a máquina de estados com o EventBridge Scheduler.","Use integrações do SDK para criar o snapshot e consultar o status.","Coloque um estado `Wait` com `Choice` em ciclo e um `Map` para os bancos.","Adicione `Retry` e `Catch` com aviso por SNS."]);
