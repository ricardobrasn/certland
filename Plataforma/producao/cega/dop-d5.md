## 1 (marque 2)
Uma regra do EventBridge aciona uma função Lambda de resposta a incidentes. Em uma falha, alguns eventos não foram entregues e se perderam. A infraestrutura é criada pela CLI, e os eventos não entregues devem ser preservados. Quais ações são necessárias? Escolha duas.
A) Criar uma segunda regra idêntica, apontada para a mesma função
B) Permitir na política da fila que `events.amazonaws.com` execute `sqs:SendMessage`
C) Definir uma fila SQS padrão como fila de mensagens mortas do destino da regra
D) Definir uma fila SQS do tipo FIFO como fila de mensagens mortas da regra
E) Aumentar a concorrência reservada da função até o limite da conta

## 2 (marque 1)
Um consumidor de eventos de um barramento personalizado teve um defeito por seis horas e gravou resultados errados, sem gerar erros. Depois da correção, a equipe quer reprocessar só os eventos daquele período. O que deveria estar configurado para permitir isso?
A) Uma fila de mensagens mortas no destino da regra, com retenção de quatorze dias
B) Um arquivo (archive) do EventBridge no barramento, com reprodução por período
C) Uma trilha do CloudTrail com os eventos de gerenciamento do barramento
D) Uma política de novas tentativas do destino, com idade máxima de 24 horas

## 3 (marque 1)
Uma empresa opera em oito Regiões comerciais e quer receber os eventos do AWS Health específicos da conta com uma única regra do EventBridge. Alta disponibilidade dessa notificação não é exigida. Onde criar a regra?
A) Em `us-west-2`, que recebe também os eventos das demais Regiões
B) Em qualquer Região, com uma trilha multi-Região do CloudTrail
C) Em cada uma das oito Regiões, com o mesmo destino central
D) Em `sa-east-1`, desde que a regra liste as oito Regiões no padrão

## 4 (marque 1)
Uma regra do EventBridge deve reagir a chamadas `GetSecretValue` registradas pelo CloudTrail. A trilha está ativa e mostra os eventos, e o padrão da regra está correto, mas ela nunca é acionada. Regras para chamadas de escrita funcionam. Qual é a correção?
A) Mudar o estado da regra para `ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS`
B) Mudar a trilha do CloudTrail para registrar também eventos de dados do Secrets Manager
C) Mover a regra do barramento padrão para um barramento personalizado
D) Mudar o padrão da regra para o tipo `AWS Console Sign In via CloudTrail`

## 5 (marque 1)
Uma função Lambda com tempo limite de 5 minutos consome uma fila SQS com tempo de visibilidade também de 5 minutos. Em picos, com limitação de concorrência, algumas mensagens são processadas duas vezes ao mesmo tempo. Qual ajuste a AWS recomenda?
A) Aumentar o período de retenção da fila para pelo menos quatorze dias
B) Aumentar o tempo de visibilidade para seis vezes o tempo limite
C) Aumentar o tempo de espera do long polling da fila para vinte segundos
D) Diminuir o tempo de visibilidade da fila para menos de um minuto

## 6 (marque 1)
Uma função consome uma fila SQS e grava em um sistema legado que aceita no máximo dez conexões. A equipe usou concorrência reservada igual a dez, e mensagens válidas passaram a ir para a fila de mensagens mortas por limitação. O que configurar?
A) O tamanho de lote igual a dez mil, com uma janela de lote de cinco minutos
B) O `maxReceiveCount` igual a um na política de redirecionamento da fila
C) A concorrência provisionada igual a dez no alias usado pela fila
D) A concorrência máxima igual a dez no mapeamento da origem do evento

## 7 (marque 2)
Uma função Lambda lê um Kinesis Data Streams. Um registro malformado faz o lote falhar repetidamente e bloqueia o shard por horas. O registro defeituoso deve ser isolado e guardado para análise, e os demais devem seguir. Quais ajustes fazer no mapeamento? Escolha duas.
A) Definir um destino em caso de falha, como um bucket S3
B) Aumentar a retenção do fluxo de dados para sete dias
C) Definir uma fila de mensagens mortas na configuração assíncrona da função
D) Ativar a divisão do lote em caso de erro e limitar as novas tentativas
E) Aumentar o fator de paralelização para dez lotes por shard

## 8 (marque 1)
Um tópico do SNS publica todos os eventos de pedidos para seis filas SQS. Cada equipe só usa um tipo de evento e descarta o resto, pagando por mensagens inúteis. Os produtores não podem mudar, e o tipo está no corpo JSON da mensagem. O que fazer?
A) Criar políticas de filtro nas inscrições, com escopo `MessageBody`
B) Criar uma função Lambda em cada fila que apague as mensagens indesejadas
C) Criar políticas de filtro nas inscrições, com escopo `MessageAttributes`
D) Criar seis tópicos e fazer os produtores escolherem o tópico correto

## 9 (marque 1)
Eventos de contas bancárias precisam ser entregues a três sistemas, na ordem em que ocorreram para cada conta e sem duplicatas na entrega. Contas diferentes podem ser processadas em paralelo. Qual desenho atende?
A) Um tópico SNS FIFO com três filas SQS FIFO e o número da conta como grupo de mensagens
B) Uma fila SQS FIFO compartilhada pelos três sistemas, com o número da conta como grupo de mensagens
C) Um tópico SNS FIFO com três filas SQS FIFO e um único grupo de mensagens para tudo
D) Um tópico SNS padrão com três filas SQS padrão e o número da conta como atributo

## 10 (marque 1)
Um fluxo do Step Functions trata incidentes e, em certo ponto, precisa esperar que um sistema de chamados externo responda, o que pode levar dois dias. A equipe não quer consultar o sistema periodicamente. O que usar?
A) Uma função Lambda que aguarda a resposta do sistema com a conexão aberta
B) Um fluxo expresso com uma tarefa `.waitForTaskToken`, retomada por `SendTaskSuccess`
C) Um fluxo padrão com um estado `Wait` de dois dias antes do próximo passo
D) Um fluxo padrão com uma tarefa `.waitForTaskToken`, retomada por `SendTaskSuccess`

## 11 (marque 1)
Mensagens de uma fila SQS devem ser filtradas, enriquecidas por uma função já existente e então iniciar um fluxo do Step Functions. Hoje, uma segunda função faz apenas a ligação entre esses pontos. A equipe quer eliminar esse código. O que usar?
A) EventBridge Scheduler, com uma agenda por minuto que inicia o fluxo
B) EventBridge Pipes, com filtro, etapa de enriquecimento e o fluxo como destino
C) Um tópico do SNS inscrito na fila, com política de filtro por atributo e entrega ao fluxo
D) Uma regra do EventBridge com a fila SQS como origem dos eventos

## 12 (marque 1)
Uma função Lambda processa pagamentos vindos de uma fila SQS padrão. Às vezes a mesma mensagem é entregue duas vezes, e o cliente é cobrado em dobro. A fila precisa continuar sendo padrão, por causa do volume. O que implementar?
A) Ativar a deduplicação por conteúdo nas configurações da fila atual
B) Guardar os IDs já processados em uma variável global da função Lambda
C) Reduzir o tamanho do lote da origem do evento para uma mensagem por vez
D) Gravar o ID do pagamento no DynamoDB com escrita condicional antes de cobrar

## 13 (marque 1)
Eventos de telemetria precisam ser lidos por cinco aplicações independentes, em ordem por dispositivo, com possibilidade de reler as últimas 48 horas. Hoje, com consumidores comuns, elas disputam a vazão de leitura dos shards. O que atende?
A) Uma fila SQS FIFO com uma mensagem por evento de cada dispositivo
B) Kinesis Data Streams com enhanced fan-out e retenção ampliada
C) Kinesis Data Streams com o mesmo grupo de leitura para as cinco aplicações
D) Um fluxo do Data Firehose com entrega direta às cinco aplicações

## 14 (marque 1)
Uma função Lambda é invocada de forma assíncrona pelo S3. Quando todas as tentativas falham, a equipe quer enviar ao tratamento o evento original junto com o erro e a pilha de execução, sem mudar o código. O que configurar?
A) Um destino em caso de falha na configuração assíncrona da função
B) Uma fila de mensagens mortas na configuração da função, com retenção máxima
C) Uma política de redirecionamento na notificação do bucket S3
D) Um mapeamento de origem de evento entre o bucket e a função

## 15 (marque 1)
Alertas que passam pelo EventBridge devem abrir incidentes em uma ferramenta SaaS por API HTTPS. A ferramenta exige chave de API e aceita no máximo cinco chamadas por segundo. A equipe não quer manter funções. O que usar?
A) Um destino de API do EventBridge, com conexão e limite de taxa de invocação
B) Uma regra com a URL da ferramenta escrita na descrição do destino
C) Um proxy reverso em instâncias EC2 que acrescenta a chave às chamadas
D) Um tópico do SNS com inscrição HTTPS apontada para a ferramenta

## 16 (marque 1)
Um script do Run Command atualiza o kernel de servidores Linux e precisa reiniciar a máquina no meio e depois continuar. Hoje, o script chama `reboot`, e o status da execução fica incorreto. Qual é a forma adequada?
A) Dividir o script em dois comandos e enviá-los ao mesmo tempo para a frota
B) Aumentar o tempo limite da execução para uma hora e manter a chamada direta ao `reboot` no script
C) Encerrar o script com `exit 194` e verificar no início se a etapa anterior já foi feita
D) Encerrar o script com `exit 0` e agendar o `reboot` para um minuto depois

## 17 (marque 2)
Uma equipe usa instance refresh para trocar a AMI de um grupo do Auto Scaling. Se o alarme de erros disparar durante a troca, o grupo deve voltar sozinho à configuração anterior. Quais condições precisam ser atendidas? Escolha duas.
A) Iniciar o instance refresh com reversão automática e o alarme do CloudWatch especificado
B) Definir a porcentagem mínima de instâncias íntegras do grupo como zero
C) Usar no grupo uma versão numerada do template de lançamento, e não `$Latest`
D) Usar no grupo a versão `$Default` do template, sempre apontada para a AMI mais nova
E) Suspender o processo `ReplaceUnhealthy` do grupo durante toda a troca

## 18 (marque 1)
Um hook de término copia dados locais antes de o Auto Scaling encerrar a instância. Quando a cópia falha e o hook termina com `ABANDON`, a instância é encerrada mesmo assim e os dados se perdem. A equipe quer reter a instância nesse caso. O que configurar?
A) Uma política de ciclo de vida de instância com retenção em `TerminateHookAbandon`
B) O resultado padrão do hook como `CONTINUE`, com tempo de espera ampliado para uma hora
C) Um segundo hook de término, executado depois que o primeiro falhar
D) A proteção contra redução de escala para todas as instâncias do grupo

## 19 (marque 1)
Em um incidente, o plantão alterou recursos de uma stack pelo console. Antes da próxima atualização, a equipe quer uma prévia que compare o novo template com o estado real dos recursos e realinhe os que mudaram. O que usar no CloudFormation?
A) Um change set com reconhecimento de drift (drift-aware)
B) A detecção de drift da stack, repetida depois da atualização
C) Uma política de stack que negue atualizações nos recursos alterados
D) Um change set comum, criado com o mesmo template da stack

## 20 (marque 1)
A AWS detectou uma chave de acesso da empresa em um repositório público. A segurança quer que, nesses casos, a chave seja desativada automaticamente em instantes e o time seja avisado. Qual solução atende?
A) Relatório de credenciais do IAM gerado todos os dias e analisado por uma função
B) Regra do EventBridge para `AWS_RISK_CREDENTIALS_EXPOSED` do AWS Health que inicia a automação
C) Regra gerenciada do AWS Config que verifica a idade das chaves e aciona a remediação
D) Política de senha do IAM com expiração curta para todos os usuários da conta

## 21 (marque 1)
Uma instância de um grupo do Auto Scaling atrás de um ALB se comporta mal. O engenheiro quer tirá-la do tráfego para investigar, sem que ela seja encerrada, mantendo a capacidade do grupo, e depois devolvê-la ao serviço. O que fazer?
A) Marcar a instância como `Unhealthy` com `set-instance-health`
B) Colocar a instância em `Standby` sem reduzir a capacidade desejada
C) Remover a instância do grupo de destino pelo console do ALB durante a investigação
D) Reduzir a capacidade desejada do grupo em uma unidade

## 22 (marque 1)
Um grupo do Auto Scaling usa instâncias Spot para um serviço web. Quando há interrupções, a capacidade cai até a nova instância ficar pronta. A equipe quer substituir de forma proativa as instâncias com risco elevado, sem código. O que ativar?
A) Um preço máximo igual ao dobro do preço sob demanda no template
B) O Capacity Rebalancing no grupo do Auto Scaling
C) A proteção contra redução de escala nas instâncias Spot do grupo
D) Uma política de target tracking baseada em CPU

## 23 (marque 1)
Uma regra do AWS Config bloqueia o acesso público de buckets com remediação automática. Um bucket de um evento precisa ficar público por 15 dias, com aprovação da segurança, e a remediação não pode ser desligada para os demais. O que fazer?
A) Criar uma exceção de remediação para o bucket, com data de expiração
B) Excluir o tipo de recurso bucket do gravador do AWS Config
C) Trocar a remediação da regra de automática para manual por 15 dias
D) Reaplicar o acesso público ao bucket por uma função Lambda agendada a cada hora

## 24 (marque 2)
Um alarme de disco cheio em uma instância Linux com volume EBS deve acionar uma automação que amplie o espaço disponível, sem parar a instância. Quais etapas a automação precisa ter? Escolha duas.
A) Aumentar o tamanho do volume com `ModifyVolume`
B) Alterar o tipo da instância para um com mais armazenamento de instância
C) Trocar o tipo do volume de `gp3` para `io2`
D) Criar um snapshot e restaurá-lo sobre o volume em uso
E) Estender a partição e o sistema de arquivos dentro da instância

## 25 (marque 1)
Uma regra do AWS Config detecta volumes fora do padrão, e a remediação automática por um runbook do Systems Manager falha sempre com acesso negado. O mesmo runbook funciona quando o administrador o executa. O que corrigir?
A) Adicionar o SSM Agent aos volumes avaliados pela regra do AWS Config
B) Informar em `AutomationAssumeRole` um papel com as permissões que as etapas exigem
C) Mudar o gatilho da regra de alteração de configuração para periódico
D) Dar permissão de administrador ao papel usado pelo gravador de configuração do Config

## 26 (marque 1)
A exclusão de uma stack terminou em `DELETE_FAILED`, porque um bucket S3 ainda contém objetos que a empresa precisa manter. A equipe quer eliminar a stack e preservar o bucket. O que fazer?
A) Ativar a proteção contra término da stack e repetir a exclusão
B) Repetir a exclusão, informando o bucket em `RetainResources`
C) Usar `ContinueUpdateRollback`, informando o bucket em `ResourcesToSkip`
D) Esvaziar o bucket com um ciclo de vida e repetir a exclusão da stack

## 27 (marque 1)
Uma atualização no CloudFormation muda uma propriedade que exige substituição de um grupo de destino com `Name` fixo no template. A atualização falha com a mensagem de que o recurso já existe. Qual é a causa e a melhor correção?
A) Falta permissão ao papel do CloudFormation; conceder a ação de criação ao papel
B) O novo recurso é criado antes da exclusão do antigo; remover o nome fixo do template
C) O antigo é excluído antes da criação do novo; aumentar o tempo limite da stack
D) Há drift no recurso; executar a detecção de drift e repetir a mesma atualização

## 28 (marque 1)
Implantações in-place do CodeDeploy atrás de um ALB ficam cerca de cinco minutos em `BlockTraffic` em cada instância. As requisições da aplicação duram no máximo dez segundos. Como acelerar sem interromper requisições?
A) Reduzir o atraso de cancelamento de registro do grupo de destino para 30 segundos
B) Reduzir o intervalo da verificação de integridade do grupo de destino para 5 segundos
C) Reduzir o tempo limite do script de `ApplicationStop` no arquivo AppSpec
D) Remover o balanceador da configuração do grupo de implantação do CodeDeploy

## 29 (marque 1)
Uma implantação do CodeDeploy em instâncias atrás de um ALB falha em `AllowTraffic` depois de muito tempo, sem nenhum erro nos logs da implantação. Os scripts anteriores terminaram com sucesso. O que verificar primeiro?
A) A sintaxe da seção `hooks` do arquivo AppSpec da revisão que está sendo implantada
B) As permissões do perfil da instância para baixar a revisão do S3
C) A configuração da verificação de integridade do grupo de destino do ALB
D) A versão do SSM Agent instalada em cada uma das instâncias

## 30 (marque 1)
Tarefas do ECS são encerradas depois de algumas horas. O campo `stoppedReason` indica que um contêiner essencial saiu, e o código de saída é 137, com `OutOfMemoryError` no contêiner. Os logs da aplicação terminam de forma abrupta. O que fazer?
A) Aumentar a memória do contêiner e investigar um possível vazamento
B) Corrigir o papel de execução da tarefa para permitir o download da imagem
C) Aumentar a quantidade desejada de tarefas do serviço no cluster
D) Aumentar o período de carência da verificação de integridade do serviço

## 31 (marque 1)
Um novo serviço do ECS atrás de um ALB entra em ciclo: as tarefas chegam a `RUNNING` e são encerradas em cerca de um minuto por falha na verificação de integridade do balanceador. A aplicação leva três minutos para aquecer e funciona bem depois disso. O que ajustar?
A) O tempo de parada (`stopTimeout`) do contêiner na definição de tarefa
B) A porcentagem máxima de tarefas do serviço durante a implantação
C) O atraso de cancelamento de registro do grupo de destino do ALB
D) O período de carência da verificação de integridade do serviço

## 32 (marque 1)
Uma tarefa do Fargate não inicia e mostra `ResourceInitializationError`, com acesso negado ao buscar um segredo do Secrets Manager declarado em `secrets` na definição de tarefa. O papel da tarefa já permite `secretsmanager:GetSecretValue`. O que corrigir?
A) Ativar o ECS Exec na tarefa e definir a variável manualmente a cada início
B) Conceder a permissão de leitura do segredo ao papel vinculado ao serviço do ECS
C) Conceder a permissão de leitura do segredo ao papel de execução da tarefa
D) Mover o segredo para a seção `environment` da definição de tarefa

## 33 (marque 1)
Nós autogerenciados do EC2, com um novo papel do IAM, não aparecem em `kubectl get nodes` de um cluster do EKS que usa o modo de autenticação por API. A rede está correta, e o `kubelet` registra `Unauthorized`. O que falta?
A) Adicionar a política `AmazonEKSClusterPolicy` ao papel dos nós
B) Criar uma associação do EKS Pod Identity para o papel do IAM dos nós
C) Criar uma entrada de acesso do EKS para o papel do IAM dos nós
D) Adicionar o papel dos nós ao `ConfigMap` chamado `aws-auth` do cluster

## 34 (marque 1)
No EKS com o VPC CNI, novos pods ficam em `Pending` com a mensagem `Too many pods`, embora os nós Nitro tenham CPU e memória de sobra e as sub-redes tenham milhares de IPs livres. Como aumentar a densidade de pods sem adicionar nós?
A) Aumentar as réplicas do CoreDNS e o tamanho do volume raiz dos nós
B) Ativar a delegação de prefixos no VPC CNI e elevar `max-pods` em novos nós
C) Associar um CIDR secundário à VPC e criar sub-redes maiores para os pods
D) Reduzir os pedidos de CPU e memória nos manifestos de todos os pods

## 35 (marque 1)
Um pod no EKS está em `CrashLoopBackOff`. O comando `kubectl logs` mostra só as primeiras linhas da tentativa atual, que ainda não falhou. O engenheiro quer ver o erro que derrubou o contêiner antes. Qual é o passo mais direto?
A) Executar `kubectl rollout restart` no Deployment do pod
B) Executar `kubectl top pod` durante a próxima tentativa
C) Executar `kubectl exec` para abrir um terminal no pod
D) Executar `kubectl logs` com a opção `--previous`

## 36 (marque 1)
Depois de trocar para uma AMI criptografada com chave KMS gerenciada pelo cliente, um grupo do Auto Scaling não mantém instâncias: elas são encerradas logo após o lançamento com `Client.InternalError`. Lançar a mesma AMI como administrador funciona. O que corrigir?
A) Permitir que o papel vinculado ao serviço do Auto Scaling use a chave KMS
B) Solicitar aumento da cota de instâncias sob demanda na Região
C) Permitir que o papel do perfil das instâncias do grupo use a chave KMS
D) Aumentar o período de carência das verificações de integridade do grupo

## 37 (marque 1)
Um grupo do Auto Scaling com target tracking de CPU lança instâncias demais em cada pico e logo depois as remove. As instâncias usam CPU alta por quatro minutos enquanto iniciam, e isso distorce a média do grupo. O que ajustar?
A) Definir a proteção contra redução de escala para todas as novas instâncias
B) Trocar a métrica da política: usar a CPU máxima entre as instâncias em vez da média do grupo
C) Definir o aquecimento padrão de instâncias do grupo próximo de quatro minutos
D) Aumentar a capacidade máxima do grupo para absorver a oscilação

## 38 (marque 2)
Uma tabela do DynamoDB sob demanda sofre limitação de escrita, embora o consumo total seja baixo. A chave de partição é a data do dia, e todas as gravações usam o mesmo valor. Quais ações diagnosticam e corrigem o problema? Escolha duas.
A) Ativar o CloudWatch Contributor Insights para ver as chaves mais acessadas e limitadas
B) Ativar as tabelas globais para dividir as gravações entre Regiões
C) Redesenhar a chave de partição com um sufixo que espalhe as gravações
D) Criar um índice secundário global com a mesma chave de partição
E) Mudar a tabela para o modo provisionado com o dobro da capacidade

## 39 (marque 1)
Uma aplicação Node.js atrás de um ALB gera erros 502 esporádicos em baixo tráfego, sem erros nos logs da aplicação. O tempo ocioso do ALB é de 60 segundos, e o keep-alive do servidor é de 5 segundos. Qual é a correção?
A) Aumentar o tempo ocioso do ALB para um valor bem maior que o atual
B) Aumentar a quantidade de instâncias registradas no grupo de destino
C) Aumentar o limite de falhas da verificação de integridade do destino
D) Aumentar o keep-alive da aplicação para mais de 60 segundos

## 40 (marque 1)
Um alarme instável cria no OpsCenter dezenas de OpsItems para o mesmo problema de um banco, e a investigação se dispersa. A equipe quer um único OpsItem aberto por problema, criado por uma regra do EventBridge. O que configurar?
A) Uma string de deduplicação nos dados operacionais do OpsItem
B) Uma fila SQS FIFO entre a regra do EventBridge e o OpsCenter
C) Uma categoria e uma severidade fixas em todos os OpsItems criados
D) Uma política de novas tentativas igual a zero no destino da regra

## 41 (marque 2)
Um canário do CloudWatch Synthetics foi movido para sub-redes privadas, sem internet, para testar uma API interna. A API responde, mas o canário não publica métricas nem salva artefatos. O DNS da VPC está ativo, e a rede deve continuar privada. O que criar? Escolha duas.
A) Um endpoint de gateway para o Amazon S3
B) Um NAT gateway em sub-rede pública e uma rota padrão
C) Um endpoint de interface para o CloudWatch (`monitoring`)
D) Um endpoint de interface para o AWS X-Ray
E) Um endpoint de interface para o Systems Manager

## 42 (marque 1)
Após um failover Multi-AZ do RDS, concluído em um minuto, uma aplicação Java continuou tentando conectar ao endereço antigo por muito tempo e só voltou ao ser reiniciada. Ela usa o endpoint do RDS. Qual é a causa mais provável?
A) A instância em espera do Multi-AZ precisa ser promovida manualmente
B) A JVM guarda em cache a resolução de DNS por tempo excessivo
C) O endpoint do RDS muda de nome a cada failover para outra zona
D) O security group da nova instância principal bloqueia a aplicação

## 43 (marque 1)
Uma função Lambda crítica passou a sofrer limitação sem aumento no próprio tráfego. A métrica de execuções simultâneas da conta está no limite, consumida por uma função de relatórios recém-lançada. Como proteger a função crítica de imediato?
A) Aumentar a memória e o tempo limite da função crítica
B) Definir concorrência reservada para a função crítica
C) Ativar o SnapStart e publicar uma nova versão da função crítica
D) Mover a função de relatórios para outra VPC na mesma conta

## 44 (marque 1)
Um bucket S3 deve notificar um tópico do SNS criptografado com a chave gerenciada pela AWS `alias/aws/sns`. A política do tópico permite o S3, mas as notificações não chegam. Sem a criptografia, funciona. Como corrigir mantendo a criptografia?
A) Editar a política da chave `alias/aws/sns` para autorizar o serviço S3 a gerar chaves de dados
B) Usar uma chave gerenciada pelo cliente cuja política autorize `s3.amazonaws.com`
C) Ativar a criptografia do bucket com a mesma chave `alias/aws/sns`
D) Trocar a inscrição do tópico por uma fila SQS criptografada

## 45 (marque 1)
Uma implantação do CodeDeploy falha informando que um arquivo já existe no destino. Alguém copiou esse arquivo manualmente para o servidor em um incidente. A versão da revisão deve prevalecer, agora e se isso se repetir. O que fazer?
A) Implantar com a opção de reter o conteúdo existente no destino
B) Implantar com a opção de sobrescrever o conteúdo existente
C) Implantar com o hook `ApplicationStop` ignorado em caso de falha
D) Implantar com uma configuração que aceite metade das instâncias com falha

## 46 (marque 1)
A criação de uma stack falha porque o script de inicialização de uma instância EC2 sinaliza erro. A stack é revertida e a instância some antes que alguém leia os logs locais. Como obter a causa na próxima tentativa, com a menor mudança?
A) Criar a stack com um tempo limite maior no atributo `CreationPolicy` da instância EC2
B) Criar um change set e revisar as mudanças previstas antes de executar
C) Criar a stack com a proteção contra término da stack ativada desde o início
D) Criar a stack com a opção de preservar os recursos já provisionados em caso de falha