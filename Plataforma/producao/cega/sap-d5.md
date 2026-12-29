## 1 (marque 1)
Durante um incidente, a equipe de plantão alterou pelo console um security group e um grupo de parâmetros gerenciados por uma stack do CloudFormation. O próximo deploy dessa stack está marcado para amanhã. A equipe quer ver, antes de aplicar, quais dessas alterações manuais seriam desfeitas. O que usar?
A) Um change set padrão, revisado por uma segunda pessoa da equipe antes da execução no pipeline de produção
B) Um change set com reconhecimento de drift, que compara o estado real, o último deploy e o novo template
C) Uma validação do template novo com `validate-template` e com as regras do `cfn-lint` no pipeline
D) Uma política de stack que negue a atualização dos dois recursos até a conclusão da análise do incidente

## 2 (marque 1)
Uma organização usa StackSets com implantação automática. O StackSet de monitoramento depende de papéis do IAM criados por outro StackSet. Quando uma conta entra na OU, às vezes o de monitoramento roda primeiro e falha. Como corrigir com o menor esforço operacional?
A) Desativar a implantação automática e executar os dois StackSets manualmente a cada conta nova
B) Unir os dois templates em um só StackSet e ordenar os recursos com o atributo `DependsOn` em cada um
C) Agendar uma função Lambda que detecta as stacks com falha e repete a operação a cada hora
D) Declarar no StackSet de monitoramento a dependência do StackSet de papéis

## 3 (marque 1)
Um StackSet com permissões gerenciadas pelo serviço cria buckets de auditoria nas contas de uma OU. Em uma reorganização, 12 contas serão movidas para outra OU que não é alvo do StackSet. Os buckets e as stacks devem continuar existindo nessas contas. O que fazer antes da mudança?
A) Exportar os templates das stacks e recriá-las nas contas depois da mudança de OU
B) Desativar o acesso confiável do CloudFormation no AWS Organizations durante a reorganização
C) Configurar o comportamento de remoção de contas do StackSet para reter as stacks
D) Ativar a proteção contra encerramento em cada stack das 12 contas afetadas pela mudança

## 4 (marque 1)
Uma stack de rede exporta os IDs das sub-redes, e 25 stacks de aplicação os usam com `Fn::ImportValue`. A equipe de rede precisa trocar uma sub-rede, mas a atualização falha porque a exportação está em uso. Qual mudança de projeto dá às stacks ciclos de atualização independentes?
A) Publicar os IDs no Parameter Store e fazer as aplicações lerem os parâmetros
B) Transformar as 25 stacks em stacks aninhadas sob a stack de rede, com os IDs passados como parâmetros
C) Gravar os IDs como texto fixo em cada template e abrir um chamado para cada time quando houver mudança
D) Criar uma segunda exportação com o mesmo nome em outra stack e apagar a primeira quando possível

## 5 (marque 2)
Um pipeline na conta de ferramentas vai implantar aplicações do AWS CDK em 15 contas. A segurança exige que o CloudFormation não tenha permissão de administrador nas contas de destino. Quais ações preparam essas contas? Escolha duas.
A) Executar `cdk synth` em cada conta de destino com o perfil local de um desenvolvedor
B) Fazer o bootstrap somente na conta de ferramentas e compartilhar o bucket de ativos
C) Fazer o bootstrap de cada conta com `--trust` apontando para a conta de ferramentas
D) Informar no bootstrap uma política restrita em `--cloudformation-execution-policies`
E) Criar em cada conta um usuário do IAM e guardar as chaves de acesso no pipeline

## 6 (marque 1)
Uma empresa cria monitores em uma ferramenta SaaS por meio de uma função Lambda ligada a recursos personalizados do CloudFormation. Ela quer que esses monitores apareçam na detecção de drift e possam ser importados para stacks, como os recursos nativos, e sejam usados por várias equipes. O que fazer?
A) Colocar o recurso personalizado em um módulo do CloudFormation publicado para todas as equipes
B) Trocar a função Lambda por um tópico do SNS como destino do recurso personalizado das stacks
C) Registrar um tipo de recurso privado no registro do CloudFormation
D) Usar uma macro do CloudFormation que converte a definição do monitor durante a criação da stack

## 7 (marque 2)
Um operador quase excluiu por engano a stack de produção. Na mesma semana, uma atualização quase substituiu o banco que faz parte dela. A equipe quer que o próprio CloudFormation recuse essas duas operações, sem impedir as demais atualizações. Quais configurações aplicar? Escolha duas.
A) Adicionar `DependsOn` ao banco apontando para todos os outros recursos da stack
B) Definir uma política de stack que negue `Update:Replace` e `Update:Delete` no banco
C) Aumentar o tempo de monitoramento dos gatilhos de reversão da stack para três horas
D) Ativar a proteção contra encerramento na stack de produção
E) Agendar a detecção de drift da stack a cada hora com aviso por e-mail

## 8 (marque 1)
Em contas de produção, administradores locais ainda alteram rotas e security groups pelo console, o que gera divergência com o código. A empresa quer impedir essas mudanças em toda a OU e manter apenas a implantação pelo papel usado pelo pipeline. O que implementar?
A) Uma política de stack em todas as stacks da OU que negue atualizações feitas pelos administradores
B) Uma permissions boundary anexada ao papel do pipeline, que permita somente as ações de alteração de rede
C) Uma regra do AWS Config em todas as contas que marque como não conforme o recurso alterado pelo console
D) Uma SCP que negue as ações de mudança de rede, exceto quando `aws:PrincipalArn` for o do papel do pipeline

## 9 (marque 1)
Um template define a variável de ambiente de uma função Lambda com uma referência dinâmica ao Secrets Manager. Depois que a rotação automática da senha foi ativada, a função começa a falhar ao se conectar ao banco a cada 30 dias, até alguém atualizar a stack. Qual é a correção mais adequada?
A) Mover a senha para um parâmetro do CloudFormation com `NoEcho` e atualizar esse valor na rotação
B) Agendar uma atualização da stack no pipeline todos os dias para resolver a referência novamente
C) Ampliar o intervalo de rotação do segredo para um ano e avisar a equipe antes de cada troca
D) Ler o segredo em tempo de execução, com cache curto e nova leitura quando a autenticação falhar

## 10 (marque 1)
O time de plataforma publica toda semana uma AMI aprovada. Hoje, 60 templates do CloudFormation têm o ID da AMI fixo, e muitos ficam desatualizados. A empresa quer que cada atualização de stack use a AMI aprovada mais recente, sem editar os templates. O que fazer?
A) Substituir a AMI aprovada anterior mantendo o mesmo ID, para que os templates atuais continuem válidos
B) Criar a exportação do ID em uma stack da plataforma e importar o valor com `Fn::ImportValue` nas 60 stacks
C) Manter em cada template um `Mapping` com os IDs de AMI por Região e atualizá-lo por pull request automático
D) Usar um parâmetro do tipo `AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>` com um nome fixo no Parameter Store

## 11 (marque 1)
Uma empresa com 90 contas exige que todo bucket S3 tenha versionamento e que nenhum security group libere SSH para a internet. Recursos fora do padrão devem ser corrigidos automaticamente, mesmo quando criados pelo console, e a conformidade deve ser vista em um só lugar. O que implantar?
A) Um pacote de conformidade do AWS Config para a organização, com regras e ações de remediação
B) O AWS Trusted Advisor com relatório semanal enviado aos responsáveis de cada conta para correção manual
C) Um aspect do CDK em biblioteca comum, com uma verificação obrigatória no pipeline de cada aplicação da empresa
D) CloudFormation Hooks em modo de falha nas 90 contas, com regras do Guard para os dois requisitos exigidos

## 12 (marque 1)
Uma consultoria precisa implantar a mesma stack de coleta em contas AWS de 20 clientes. Essas contas pertencem às organizações dos próprios clientes e não entrarão na da consultoria. Ela quer continuar usando CloudFormation StackSets. Como configurar as permissões?
A) Permissões gerenciadas pelo serviço, com o acesso confiável ativado na organização da consultoria
B) Permissões autogerenciadas, com um papel de execução em cada cliente que confie na conta da consultoria
C) Permissões autogerenciadas, com as chaves de acesso do usuário raiz de cada cliente guardadas no Secrets Manager
D) Permissões gerenciadas pelo serviço, com uma conta de cada cliente como administrador delegado do StackSets

## 13 (marque 1)
As atualizações de uma stack terminam com sucesso, mas em duas ocasiões a taxa de erros da aplicação subiu 10 minutos depois. A equipe quer que o CloudFormation desfaça a atualização sozinho nesse caso, sem criar automação própria. O que configurar?
A) Uma regra do EventBridge que avisa a equipe quando a stack chega a `UPDATE_COMPLETE`
B) Gatilhos de reversão com o alarme de erros e um tempo de monitoramento de 20 minutos
C) Uma `CreationPolicy` com sinal de sucesso enviado pelas instâncias ao final da inicialização
D) A opção de preservar os recursos provisionados com sucesso quando ocorrer uma falha na stack

## 14 (marque 1)
Uma empresa regulada exige que cada versão aprovada passe por produção, na ordem em que foi confirmada. No CodePipeline atual, quando três commits chegam enquanto o estágio de produção está ocupado, só o último é implantado. Qual é a correção?
A) Mudar o pipeline para o modo de execução `PARALLEL`, para que cada commit tenha a própria execução
B) Colocar uma aprovação manual antes de produção, para que cada versão aguarde a liberação
C) Reduzir o número de estágios do pipeline para diminuir o tempo de bloqueio em produção
D) Usar um pipeline do tipo V2 no modo de execução `QUEUED`

## 15 (marque 2)
Um pipeline V2 do CodePipeline só pode entrar em produção de terça a quinta, das 9h às 16h. Se um alarme de erros disparar logo após o deploy bem-sucedido, o estágio deve voltar à última versão boa. A equipe quer usar só recursos do próprio pipeline. O que configurar? Escolha duas.
A) Uma condição de sucesso no estágio com a regra `CloudWatchAlarm` e resultado de reversão
B) Uma ação de aprovação manual com prazo de sete dias no início do estágio
C) Uma regra do EventBridge que inicia o pipeline somente nos horários da janela
D) Uma condição de entrada no estágio com a regra `DeploymentWindow`
E) Uma transição desativada, que o líder técnico reativa durante a janela permitida

## 16 (marque 1)
Um pipeline do CodePipeline em `sa-east-1` implanta templates do CloudFormation na mesma Região. Agora ele também deve implantar em `us-east-1` e `eu-west-1`, com uma única execução e o mesmo artefato. O que é necessário?
A) Adicionar ações com a Região de destino e um bucket de artefatos em cada uma delas
B) Criar um pipeline em cada Região e iniciar os três com o mesmo gatilho do repositório
C) Ativar as três Regiões na conta e usar o mesmo papel do IAM em todas as ações existentes
D) Tornar público o bucket de artefatos de `sa-east-1` para que as outras Regiões o leiam

## 17 (marque 1)
Um pipeline na conta de ferramentas assume um papel na conta de produção para implantar um artefato. O papel tem acesso de leitura ao bucket e a política do bucket o autoriza, mas a ação falha com acesso negado ao KMS. O bucket usa a chave gerenciada pela AWS `aws/s3`. O que corrigir?
A) Adicionar o papel de produção à política da chave `aws/s3` na conta de ferramentas
B) Criptografar os artefatos com uma chave gerenciada pelo cliente cuja política autorize a conta de produção
C) Dar ao papel de produção a permissão `kms:*` sobre todos os recursos da própria conta
D) Copiar o artefato para um bucket sem criptografia na conta de produção antes da implantação

## 18 (marque 1)
Uma auditoria encontrou funções Lambda em produção cujo pacote .zip não veio do pipeline. A empresa quer que o próprio Lambda recuse, na criação e na atualização, qualquer pacote que não tenha sido assinado pelo pipeline. O que usar?
A) Um registro dos hashes dos pacotes no DynamoDB, conferido por uma função agendada
B) Uma varredura do Amazon Inspector nas funções, com aviso ao time quando houver achado
C) Uma configuração de assinatura de código no modo `Enforce`, com o perfil do AWS Signer do pipeline
D) Uma chave do KMS do cliente para criptografar o pacote e as variáveis de ambiente

## 19 (marque 1)
Uma empresa tem 40 pipelines, em ferramentas diferentes, que enviam imagens ao Amazon ECR. A segurança quer que todas as imagens novas sejam assinadas, sem instalar clientes de assinatura nem alterar cada pipeline, e com governança central. O que configurar?
A) Uma etapa com a CLI do Notation em cada pipeline, distribuída como modelo pela equipe de segurança
B) Tags imutáveis em todos os repositórios, com o hash do commit usado como nome da tag da imagem
C) A assinatura gerenciada do ECR, com regras no registro ligadas a um perfil do AWS Signer
D) A replicação do ECR para uma conta central, com uma política de repositório restrita à segurança

## 20 (marque 1)
Foi divulgada uma falha grave em uma biblioteca de código aberto. A diretoria pergunta em quais das 3.000 imagens e instâncias da empresa ela está presente e em que versão. O Amazon Inspector já está ativo em toda a organização. Como preparar uma resposta rápida para este e os próximos casos?
A) Executar um inventário manual dos arquivos de dependências em cada repositório de código
B) Consultar no CloudTrail quais usuários instalaram a biblioteca nos últimos 90 dias
C) Ativar o Amazon Macie nas contas para localizar os arquivos da biblioteca nos buckets
D) Exportar os SBOMs do Inspector para o S3 e consultá-los com o Athena

## 21 (marque 1)
Uma frota de 200 instâncias EC2 em um grupo do Auto Scaling precisa receber uma AMI nova. A equipe quer trocar 10%, parar uma hora para validar, seguir com o restante e voltar sozinha à AMI anterior se um alarme disparar. Não há orçamento para duplicar a frota. O que usar?
A) Um segundo grupo do Auto Scaling do mesmo tamanho com a AMI nova e troca do target group no ALB
B) Uma alteração da versão do launch template, com encerramento manual das instâncias antigas aos poucos
C) Um comando do Run Command que atualiza os pacotes nas 200 instâncias em execução, em lotes de 20
D) Um instance refresh com ponto de verificação em 10%, alarme do CloudWatch e reversão automática

## 22 (marque 1)
Um serviço interno do Amazon ECS usa atualização gradual (rolling). Quando uma imagem com defeito é publicada, as tarefas novas falham ao iniciar e o ECS tenta de novo por horas, até alguém perceber. A equipe quer voltar sozinha à última versão estável com a menor mudança possível. O que fazer?
A) Ativar o circuit breaker de implantação com reversão no serviço
B) Trocar a estratégia por blue/green, com um ALB, dois target groups e testes em cada etapa da mudança
C) Aumentar o número desejado de tarefas para que sempre haja cópias da versão antiga em execução
D) Reduzir o percentual mínimo saudável para zero, para que a implantação termine mais depressa

## 23 (marque 1)
Um assistente usa um Knowledge Base do Amazon Bedrock. Após uma mudança na divisão dos documentos em trechos, as respostas pioraram. O time quer que o pipeline indique se a causa está na busca dos trechos ou na geração do texto. Que avaliação incluir?
A) Uma análise de sentimento das conversas de produção com o Amazon Comprehend a cada semana
B) Uma avaliação automática do modelo base com um conjunto público de perguntas gerais
C) Avaliações de RAG do Bedrock, uma só de recuperação e outra de recuperação com geração
D) Um teste de carga do Knowledge Base com medição de latência e de erros por requisição

## 24 (marque 1)
Um modelo novo passou nos testes offline. Antes de promovê-lo em um endpoint em tempo real do SageMaker AI, a empresa quer medir latência e erros com o tráfego real de produção, sem que nenhum cliente receba respostas dele. O que usar?
A) Um teste sombra, com o modelo novo como variante sombra do endpoint
B) Uma variante de produção nova com 5% do peso do tráfego e alarmes do CloudWatch no endpoint
C) Um trabalho de Batch Transform com as requisições gravadas na semana anterior em produção
D) Uma implantação blue/green com deslocamento de todo o tráfego e reversão automática por alarme

## 25 (marque 1)
Uma empresa hospeda o código no GitLab e quer analisar, a cada mudança, vulnerabilidades no código próprio, nas dependências de terceiros e nos templates de IaC. Ela prefere um serviço gerenciado da AWS e os achados junto dos de EC2 e ECR. O que usar?
A) Amazon CodeGuru Reviewer, associado a cada repositório do GitLab como revisor dos merge requests
B) Amazon GuardDuty com todos os planos de proteção ativados nas contas de desenvolvimento e produção
C) AWS Security Hub CSPM com o padrão de boas práticas da AWS ativado em toda a organização
D) Amazon Inspector Code Security, integrado ao GitLab

## 26 (marque 1)
Por exigência de auditoria, uma organização precisa manter uma cópia dos novos eventos do CloudWatch Logs de 80 contas e três Regiões em uma única conta, também no CloudWatch Logs. A origem de cada evento deve ser identificável. Qual opção exige menos operação?
A) Uma regra de centralização do CloudWatch Logs para a organização
B) Um agente do CloudWatch em cada servidor, configurado para gravar os logs nas duas contas ao mesmo tempo
C) A observabilidade entre contas do CloudWatch, com a conta de auditoria como conta de monitoramento
D) Tarefas diárias de exportação para o S3, importadas depois na conta de auditoria por uma função

## 27 (marque 2)
Uma empresa precisa guardar os logs do CloudWatch de 60 contas por sete anos, em uma conta central e com o menor custo de armazenamento. Os dados devem chegar em minutos e quase nunca serão lidos. O que implementar? Escolha duas.
A) Um volume do EBS na conta central, com um servidor que lê os logs pela API a cada hora
B) Um domínio do Amazon OpenSearch Service na conta central, com os índices em nós de dados do tipo hot
C) Um destino de logs na conta central, ligado a um stream do Amazon Data Firehose que grava no S3 e recebe as assinaturas das contas
D) Uma retenção de sete anos em cada grupo de logs de origem, com réplica em outra Região
E) Uma regra de ciclo de vida no bucket para o S3 Glacier Deep Archive, com expiração após sete anos

## 28 (marque 1)
Pods de um cluster do Amazon EKS reiniciam sem motivo claro. A equipe precisa de métricas por pod e contêiner, do plano de controle e painéis prontos no CloudWatch, sem operar servidores de monitoramento. O que implantar?
A) O complemento CloudWatch Observability do EKS, com o Container Insights de observabilidade aprimorada
B) Um servidor Prometheus com Grafana no próprio cluster, instalado por Helm e com volumes persistentes do EBS
C) O monitoramento detalhado do EC2 nos nós do cluster, com um painel do CloudWatch por grupo de nós
D) Os logs do plano de controle do EKS no CloudWatch Logs, com consultas salvas do Logs Insights para a equipe

## 29 (marque 1)
O suporte recebe reclamações com o número do pedido, mas quase nunca acha o trace no X-Ray, porque a amostragem é de 5%. A empresa quer pesquisar os spans de qualquer transação por atributos de negócio, sem pagar pela indexação de todos os traces. O que fazer?
A) Elevar a amostragem do X-Ray para 100% em todos os serviços e pesquisar com expressões de filtro por anotação
B) Ativar o CloudWatch Transaction Search e indexar só uma parte dos spans
C) Registrar o número do pedido em uma dimensão de métrica personalizada do CloudWatch para cada transação
D) Criar uma regra de amostragem do X-Ray com reservatório maior para a rota de pedidos no horário comercial

## 30 (marque 1)
Um agente de IA instrumentado com OpenTelemetry está em produção. Não há erros técnicos, mas o time suspeita que ele às vezes escolhe a ferramenta errada ou não cumpre o objetivo do usuário. Ele quer pontuar continuamente uma amostra das sessões reais e receber alarmes. O que usar?
A) Uma avaliação on-line do AgentCore Evaluations, com amostragem e avaliadores de ferramenta e de objetivo
B) Um painel do CloudWatch com latência, tokens e erros das chamadas ao modelo feitas pelo agente, com alarme em cada métrica
C) Um guardrail do Amazon Bedrock com temas negados e filtros de conteúdo no nível mais rigoroso disponível
D) Um teste manual mensal, em que especialistas repetem as mesmas vinte perguntas e anotam os resultados

## 31 (marque 1)
Um agente de IA hospedado no AgentCore Runtime leva até 40 segundos para responder. A equipe precisa descobrir, dentro de cada sessão, quanto tempo e quantos tokens gastam as chamadas ao modelo, às ferramentas e à memória. O que oferece essa visão com menor esforço?
A) AWS CloudTrail, com eventos de dados e consulta dos horários de cada chamada
B) VPC Flow Logs nas interfaces do agente, com análise de duração das conexões
C) AgentCore Observability, com os traces e spans de cada sessão no CloudWatch
D) AWS Cost Explorer, com filtro pelo serviço Bedrock e agrupamento por tipo de uso

## 32 (marque 1)
Uma rotina noturna publica a métrica `LoteConcluido` com valor 1 quando termina. Na semana passada, a rotina nem chegou a iniciar, e o alarme ficou em `INSUFFICIENT_DATA`, sem avisar ninguém. Como fazer o alarme cobrir esse caso?
A) Trocar o alarme por um de detecção de anomalias com a faixa mais estreita possível
B) Reduzir o período do alarme para um minuto, para que a falta da métrica seja percebida antes
C) Publicar o valor 0 na métrica dentro do bloco de tratamento de exceções da rotina
D) Tratar dados ausentes como violação do limite no alarme

## 33 (marque 1)
Um alarme de latência avalia um único período de um minuto e dispara várias vezes ao dia por picos isolados que se resolvem sozinhos. Problemas reais duram ao menos cinco minutos, às vezes com um minuto bom no meio. Qual ajuste reduz o ruído sem esconder os problemas reais?
A) Exigir cinco períodos seguidos de um minuto acima do limite
B) Usar a média de uma hora como período do alarme
C) Exigir quatro de cinco períodos de um minuto acima do limite
D) Dobrar o limite de latência que faz o alarme disparar

## 34 (marque 1)
Uma empresa usa uma plataforma de observabilidade de terceiros, que coleta métricas do CloudWatch de 40 contas chamando `GetMetricData`. A coleta chega com atraso de vários minutos e sofre limitação de requisições. Como entregar as métricas quase em tempo real, de forma escalável?
A) Solicitar aumento da cota de `GetMetricData` em cada conta e reduzir o intervalo de coleta da plataforma
B) Ativar o monitoramento detalhado em todas as instâncias para que os dados cheguem mais rápido
C) Criar CloudWatch metric streams que enviam as métricas pelo Amazon Data Firehose
D) Exportar os painéis do CloudWatch em JSON a cada minuto para um bucket lido pela plataforma

## 35 (marque 1)
Uma API multilocatário com 50 mil clientes grava logs em JSON no CloudWatch Logs. Quando os erros sobem, a operação quer ver na hora quais clientes mais contribuem para eles, em um ranking atualizado continuamente. Uma métrica por cliente seria cara demais. O que usar?
A) Um filtro de métrica no grupo de logs com o ID do cliente como dimensão da métrica
B) Um canário do CloudWatch Synthetics que simula chamadas dos maiores clientes à API
C) Uma exportação dos logs para o S3 com consultas do Athena agendadas a cada noite
D) Uma regra do CloudWatch Contributor Insights com o ID do cliente como chave

## 36 (marque 1)
Um serviço recebe milhares de requisições por minuto de dia e menos de dez por minuto de madrugada. O SLO atual conta minutos bons e ruins, e uma única falha à noite consome o mesmo orçamento de erro que uma pane no pico. Como fazer o SLO refletir o impacto real nos clientes?
A) Reduzir a meta do SLO de 99,9% para 99% das medições
B) Usar um SLO baseado em requisições no Application Signals
C) Excluir a madrugada do cálculo com uma janela de exclusão
D) Encurtar o período de avaliação do SLO para dez segundos

## 37 (marque 1)
Uma empresa com 70 contas perdeu uma manutenção programada da AWS porque o aviso chegou só ao e-mail de uma conta pouco usada. Ela quer receber os eventos do AWS Health de todas as contas em um único fluxo automatizado, que abra chamados na ferramenta interna. O que implementar?
A) Um alarme do CloudWatch em cada conta sobre as verificações de status das instâncias, com aviso pelo SNS
B) Um endereço de e-mail comum como contato de operações das 70 contas, com triagem diária feita pelo time de suporte
C) Uma função Lambda em cada conta que lê a página pública de status da AWS a cada cinco minutos e avisa o time
D) A visão organizacional do AWS Health com administrador delegado e uma regra do EventBridge nessa conta

## 38 (marque 1)
Uma função Lambda é invocada de forma assíncrona e chama um parceiro externo. Quando o parceiro fica fora por 20 minutos, os eventos somem após as novas tentativas. A equipe quer guardar cada evento perdido com o motivo do erro, para reprocessar depois, sem mudar o código. O que configurar?
A) Concorrência provisionada na função, para que ela responda mais rápido às novas tentativas do serviço
B) Um tempo limite de 15 minutos na função, para que ela espere a volta do parceiro
C) Um destino em caso de falha apontando para uma fila SQS
D) Um filtro de assinatura nos logs da função que recupere os eventos das mensagens de erro

## 39 (marque 2)
Um fluxo do Step Functions usa um estado `Map` para chamar a API de um fornecedor em 5.000 itens. A API responde 429, e todas as novas tentativas ocorrem no mesmo instante, o que prolonga o bloqueio. Quais ajustes no fluxo resolvem o problema? Escolha duas.
A) Definir `MaxConcurrency` no estado `Map` conforme o limite aceito pelo fornecedor
B) Definir `Catch` para ignorar o erro 429 e seguir para o próximo item do conjunto
C) Configurar `Retry` com `BackoffRate` e `JitterStrategy` igual a `FULL`
D) Trocar o fluxo Standard por Express para que as chamadas terminem mais depressa
E) Aumentar `MaxAttempts` e manter um intervalo fixo de um segundo entre as tentativas

## 40 (marque 1)
Uma função Lambda consome uma fila SQS e chama um sistema legado que suporta 20 conexões. A equipe reservou concorrência de 20 para a função, mas em picos muitas mensagens vão para a DLQ sem ter sido processadas. Como respeitar o limite do legado sem esse efeito?
A) Definir concorrência máxima de 20 no mapeamento da origem do evento
B) Remover a DLQ da fila, para que as mensagens permaneçam nela até a expiração
C) Aumentar a concorrência reservada da função para 200 durante os horários de pico
D) Elevar o `maxReceiveCount` da fila para 1.000 e manter a reserva de 20

## 41 (marque 2)
Instâncias de um grupo do Auto Scaling atrás de um ALB às vezes travam: a aplicação responde 500, mas o sistema operacional continua no ar, e elas nunca são trocadas. A aplicação leva quatro minutos para iniciar. O que configurar para a substituição automática e segura? Escolha duas.
A) Ativar no grupo as verificações de integridade do Elastic Load Balancing
B) Definir um período de carência da verificação maior que quatro minutos
C) Reduzir a capacidade mínima do grupo para que as instâncias com defeito saiam
D) Ativar a proteção contra redução de capacidade em todas as instâncias do grupo
E) Ativar o monitoramento detalhado do EC2 com métricas de um minuto

## 42 (marque 1)
A rota de saúde de uma aplicação consulta o banco de dados. Quando o banco ficou lento por três minutos, o ALB marcou todas as instâncias como não íntegras, e o Auto Scaling trocou a frota inteira, o que prolongou a queda. Que mudança evita a repetição?
A) Aumentar a capacidade máxima do grupo para que haja mais instâncias quando o banco ficar lento
B) Verificar na rota de saúde só o estado local da instância e monitorar o banco com um alarme próprio
C) Desligar a substituição de instâncias não íntegras no grupo e deixar a troca com o plantão
D) Diminuir o intervalo da verificação para que as instâncias voltem a ser íntegras mais cedo

## 43 (marque 1)
Um serviço do ECS no Fargate processa mensagens e não usa balanceador. Às vezes o processo trava sem encerrar: a tarefa fica em `RUNNING`, mas para de trabalhar até alguém reiniciá-la. Como obter a substituição automática com menor esforço?
A) Agendar um `force-new-deployment` do serviço a cada hora com o EventBridge Scheduler
B) Definir um `healthCheck` do contêiner na definição de tarefa
C) Definir a política de reinício do contêiner para reiniciá-lo quando o processo encerrar
D) Criar um ALB na frente do serviço apenas para executar a verificação de integridade das tarefas

## 44 (marque 1)
A operação precisa executar um mesmo runbook de correção em instâncias de 50 contas e três Regiões, a partir de uma conta central. A execução deve avançar em poucas contas por vez, parar após alguns erros e deixar um registro único. O que usar?
A) O Systems Manager Automation em várias contas e Regiões, com limites de concorrência e de erros
B) Uma associação do State Manager criada em cada conta, com a mesma agenda diária em todas as Regiões
C) Uma sessão do Session Manager em cada instância, iniciada por operadores com um roteiro compartilhado
D) Um script em uma instância central, que assume um papel em cada conta e executa os comandos em sequência

## 45 (marque 1)
Uma empresa de ingressos abre vendas em datas irregulares, divulgadas com semanas de antecedência. O tráfego cresce 30 vezes em um minuto, e o target tracking do serviço no ECS não acompanha. Fora desses eventos, o ajuste automático atual funciona bem. O que acrescentar?
A) O escalonamento preditivo do serviço, treinado com o histórico de tráfego dos últimos meses de vendas
B) Uma ação programada do Application Auto Scaling que eleve a capacidade mínima antes de cada abertura
C) Uma política de step scaling com degraus maiores, disparada por um alarme de CPU com período de um minuto
D) Uma meta de CPU muito mais baixa no target tracking, para que o serviço reaja antes ao crescimento

## 46 (marque 1)
Uma API em EC2 atrás de um ALB passa a maior parte do tempo esperando respostas de outros serviços. A CPU não passa de 25%, mas a latência sobe quando cada instância recebe mais de 800 requisições por minuto. A política atual usa CPU e não escala. Qual política adotar?
A) Step scaling com alarme sobre a memória livre das instâncias
B) Target tracking com a métrica `RequestCount` total do ALB
C) Target tracking com a métrica `ALBRequestCountPerTarget`
D) Target tracking com meta de CPU em 20%

## 47 (marque 1)
Uma empresa usa o Systems Manager Patch Manager. Os patches chegam a homologação e produção no mesmo dia, e um deles derrubou o sistema de produção. Ela quer que a produção receba automaticamente apenas patches lançados há pelo menos sete dias. O que configurar?
A) Uma linha de base de produção com atraso de sete dias na aprovação automática
B) Uma janela de manutenção de produção marcada para sete dias depois da janela de homologação
C) Uma operação somente de verificação em produção, com aprovação manual de cada patch pela equipe
D) Uma lista de patches rejeitados em produção, atualizada sempre que houver problema em homologação

## 48 (marque 1)
A segurança exige um agente próprio instalado e em execução em todas as instâncias EC2 com a tag `Ambiente=prod`, inclusive nas criadas no futuro. Se alguém remover o agente, ele deve ser reinstalado sem intervenção. As instâncias já são gerenciadas pelo Systems Manager. O que usar?
A) Uma associação do State Manager, com destino pela tag e execução periódica
B) Uma coleta do Inventory do Systems Manager, com relatório semanal dos agentes
C) Um comando do Run Command, enviado uma vez a todas as instâncias com a tag
D) Uma AMI com o agente instalado, obrigatória para os lançamentos novos

## 49 (marque 1)
Um aplicativo de pagamentos repete a chamada à API quando ela passa do tempo limite. Em alguns casos, a primeira chamada tinha sido processada, e o cliente foi cobrado duas vezes. A empresa não quer abrir mão das novas tentativas. Qual mudança resolve?
A) Aumentar o tempo limite do aplicativo para 60 segundos e reduzir as novas tentativas para uma por chamada
B) Adicionar backoff exponencial com jitter às novas tentativas do aplicativo antes de cada chamada repetida
C) Exigir uma chave de idempotência gerada pelo aplicativo e registrá-la com gravação condicional no DynamoDB
D) Colocar uma fila SQS padrão entre a API e o processamento, com uma DLQ para as mensagens com falha

## 50 (marque 2)
O GuardDuty às vezes aponta instâncias EC2 comprometidas em grupos do Auto Scaling. A segurança quer conter cada caso em minutos, sem ação humana, e preservar a instância e os discos para a perícia. Quais ações devem fazer parte da automação? Escolha duas.
A) Desanexar a instância do grupo do Auto Scaling e ativar a proteção contra encerramento
B) Acionar pelo EventBridge um runbook que troque o security group por um de isolamento e crie snapshots do EBS
C) Suprimir os achados repetidos do GuardDuty com uma regra de supressão por tipo de instância
D) Encerrar a instância imediatamente, para que o grupo lance outra a partir da AMI aprovada
E) Reiniciar a instância e aplicar os patches pendentes antes de devolvê-la ao balanceador