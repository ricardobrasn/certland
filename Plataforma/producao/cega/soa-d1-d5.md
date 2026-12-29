## 1 (marque 1)
Uma aplicação Java em instâncias EC2 Linux cai por falta de memória. A equipe quer um alarme quando o uso de memória passar de 85%, mas não acha essa métrica no namespace `AWS/EC2`. Qual é a solução com menor esforço?
A) Ativar o monitoramento detalhado da instância e criar o alarme sobre a nova métrica
B) Instalar o CloudWatch agent e criar o alarme sobre `mem_used_percent`
C) Criar o alarme sobre `CPUCreditBalance`, que cai quando a memória se esgota
D) Criar um script agendado que leia `/proc/meminfo` e chame `PutMetricData`

## 2 (marque 1)
O time de operações mantém o CloudWatch agent em 300 instâncias EC2, todas gerenciadas pelo Systems Manager. A cada mudança na configuração, alguém acessa as máquinas por SSH. Como distribuir uma única configuração central com o menor esforço operacional?
A) Guardar a configuração no Parameter Store e aplicá-la com o documento `AmazonCloudWatch-ManageAgent` no Run Command
B) Criar uma nova AMI a cada mudança e substituir todas as instâncias pelo Auto Scaling group
C) Guardar a configuração no Secrets Manager e ativar a rotação automática para reiniciar o agente nas instâncias
D) Gravar a configuração em uma tag das instâncias, que o agente lê a cada intervalo de coleta

## 3 (marque 1)
Um servidor EC2 executa cinco processos. O administrador precisa saber quanto de CPU e memória o processo `faturador` consome e ser avisado se ele deixar de existir. O CloudWatch agent já está instalado. O que ele deve configurar?
A) O plugin `procstat`, com a seleção do processo pelo nome ou padrão
B) A seção `cpu`, com `totalcpu` ativado e coleta a cada 10 segundos
C) O plugin `ethtool`, com a interface de rede usada pelo processo
D) A seção `processes`, com a contagem de processos em execução no sistema

## 4 (marque 1)
As instâncias de um Auto Scaling group enviam o uso de disco pelo CloudWatch agent, com a dimensão `InstanceId`. Como as instâncias mudam todo dia, a equipe quer um gráfico único do grupo, sem recriar o painel. Qual ajuste na configuração do agente resolve?
A) Reduzir `metrics_collection_interval` para 10, para que as instâncias novas apareçam mais cedo no painel
B) Trocar o `namespace` padrão por um com o nome do grupo e o identificador de cada instância
C) Incluir `aggregation_dimensions` com `AutoScalingGroupName`, dimensão adicionada por `append_dimensions`
D) Definir `run_as_user` com um usuário comum a todas as instâncias do grupo

## 5 (marque 2)
O CloudWatch agent foi instalado em instâncias de uma sub-rede privada, sem NAT gateway nem saída para a internet. O serviço está em execução, mas nenhuma métrica ou log chega ao CloudWatch. A função da instância só tem a política `AmazonSSMManagedInstanceCore`. Quais ações resolvem? Escolha duas.
A) Liberar a porta 443 de entrada no grupo de segurança das instâncias
B) Anexar `CloudWatchAgentServerPolicy` à função da instância
C) Criar endpoints de interface da VPC para `monitoring` e `logs`
D) Ativar o monitoramento detalhado nas instâncias
E) Criar um endpoint de gateway da VPC para o CloudWatch

## 6 (marque 1)
Uma empresa quer enviar métricas e logs de contêineres de um cluster Amazon EKS com nós EC2 para o CloudWatch, com painéis prontos do Container Insights. A equipe não quer manter manifestos do agente e do Fluent Bit. O que fazer?
A) Instalar o complemento Amazon CloudWatch Observability no cluster
B) Criar um sidecar com o driver `awslogs` em cada pod
C) Ativar os logs do plano de controle do EKS para o CloudWatch Logs
D) Instalar o CloudWatch agent por SSH em cada nó, com o assistente de configuração do agente

## 7 (marque 1)
Em um cluster Amazon ECS com Fargate, a equipe só vê CPU e memória médias por serviço. Ela precisa de métricas detalhadas até o nível de tarefa e de contêiner, em painéis prontos. O que habilitar?
A) Container Insights com observabilidade aprimorada nas configurações do cluster
B) Lambda Insights com a camada da extensão nas imagens das tarefas
C) Monitoramento detalhado do EC2 nas instâncias que hospedam as tarefas
D) ECS Exec em cada serviço, para consultar o consumo por linha de comando

## 8 (marque 1)
Uma aplicação legada em EC2 já emite contadores e tempos por StatsD na porta UDP 8125. A equipe quer ver esses dados no CloudWatch sem alterar o código. Qual opção atende?
A) Criar um filtro de métrica sobre o log de acesso da aplicação
B) Habilitar a seção `statsd` na configuração do CloudWatch agent
C) Reescrever as chamadas da aplicação para usar `PutMetricData`
D) Ativar o AWS X-Ray na instância e converter os contadores em segmentos

## 9 (marque 1)
Às 15h um operador criou um filtro de métrica no CloudWatch Logs para contar a palavra `TIMEOUT`. O grupo de logs tem centenas de ocorrências desde a manhã, mas a métrica só mostra dados depois das 15h. Qual é a explicação?
A) O filtro precisa de um filtro de assinatura no mesmo grupo para ler o histórico
B) A métrica leva 24 horas para carregar os eventos antigos
C) O grupo de logs está sem política de retenção, o que impede a leitura de eventos antigos
D) Filtros de métrica só avaliam eventos recebidos depois da criação do filtro

## 10 (marque 1)
Uma métrica própria recebe um ponto apenas quando ocorre erro de pagamento. O alarme (3 períodos seguidos acima de zero) passa a maior parte do dia em `INSUFFICIENT_DATA`, o que confunde o plantão. Ausência de pontos significa que está tudo bem. O que ajustar?
A) Tratar dados ausentes como `breaching`
B) Tratar dados ausentes como `notBreaching`
C) Tratar dados ausentes como `ignore`
D) Reduzir o período do alarme para 10 segundos

## 11 (marque 1)
Uma rotina de backup publica a métrica `BackupConcluido` com valor 1 a cada hora. Se a máquina que a executa travar, nada é publicado, e ninguém percebe. Como criar um alarme que dispare nesse caso?
A) Alarme para valor maior que 1 em período de 1 hora, com dados ausentes tratados como `notBreaching`
B) Alarme para valor menor que 1 em período de 1 hora, com dados ausentes tratados como `breaching`
C) Alarme para valor menor que 1 em período de 1 hora, com dados ausentes tratados como `missing`
D) Alarme de detecção de anomalias, com dados ausentes tratados como `ignore`

## 12 (marque 1)
Um alarme de CPU com período de 1 minuto dispara várias vezes por dia por picos isolados de 1 minuto, que não afetam os usuários. A equipe quer ser avisada apenas se a CPU passar do limite em pelo menos 3 dos últimos 5 minutos, mesmo que não sejam seguidos. O que configurar?
A) `EvaluationPeriods` igual a 5 e `DatapointsToAlarm` igual a 3
B) Período de 5 minutos, 1 avaliação e estatística `Maximum`
C) `EvaluationPeriods` igual a 3 e `DatapointsToAlarm` igual a 3
D) Período de 5 minutos, 1 avaliação e estatística `SampleCount`

## 13 (marque 1)
Quando o banco de dados falha, 40 alarmes de microsserviços disparam juntos e cada um envia um e-mail. O plantão quer uma única notificação que represente o estado da aplicação, sem perder os alarmes individuais no console. Qual é a solução?
A) Aumentar para 1 hora o período de todos os alarmes dos microsserviços
B) Assinar os 40 alarmes em uma fila SQS FIFO, que remove as notificações repetidas do plantão
C) Trocar os 40 alarmes por um painel com todas as métricas dos microsserviços
D) Criar um alarme composto sobre os 40 alarmes e deixar a notificação apenas nele

## 14 (marque 2)
Um administrador criou um alarme composto que combina CPU alta e falha de verificação de status. Quais ações esse alarme pode executar diretamente? Escolha duas.
A) Publicar em um tópico do Amazon SNS
B) Invocar uma função AWS Lambda
C) Executar uma política de escalabilidade do Auto Scaling group
D) Recuperar a instância EC2 afetada
E) Reiniciar a instância EC2 afetada

## 15 (marque 1)
Todo domingo, das 2h às 6h, uma manutenção planejada dispara dezenas de alarmes. A equipe quer silenciar as ações só nessa janela, continuar vendo os estados no console e ser avisada se algo ainda estiver em alarme às 6h. Qual recurso atende com menos trabalho?
A) Dois agendamentos que chamam `DisableAlarmActions` e `EnableAlarmActions`
B) Uma regra de silenciamento de alarmes (alarm mute rule) recorrente
C) Um filtro na assinatura do SNS que descarta mensagens de domingo
D) Um agendamento que apaga os alarmes no sábado e os recria na segunda

## 16 (marque 1)
O número de pedidos por minuto de uma loja varia muito conforme a hora e o dia da semana. Limites fixos geram alarmes falsos de madrugada e deixam passar quedas à tarde. Como alertar sobre desvios com pouca manutenção?
A) Criar um alarme com detecção de anomalias do CloudWatch
B) Criar um alarme estático com o menor valor já registrado como limite
C) Criar um alarme com a média diária de pedidos como limite
D) Criar 24 alarmes com limites fixos, um para cada hora do dia

## 17 (marque 1)
Um alarme do CloudWatch muda para `ALARM`, mas o tópico SNS não recebe nada. O histórico do alarme mostra falha na execução da ação. O tópico usa criptografia com a chave gerenciada pela AWS `alias/aws/sns`. O que corrige o problema?
A) Editar a política da chave `alias/aws/sns` para incluir `cloudwatch.amazonaws.com`
B) Anexar à função do alarme uma política com `sns:Publish`
C) Usar no tópico uma chave gerenciada pelo cliente cuja política permita `cloudwatch.amazonaws.com`
D) Recriar o alarme em outra região, onde o tópico possa ser replicado

## 18 (marque 1)
Um engenheiro criou um tópico SNS, assinou o e-mail do plantão e ligou o tópico a um alarme. O histórico do alarme indica que a ação foi executada com sucesso, mas ninguém recebe mensagens. Qual é a causa mais provável?
A) O tópico precisa ser do tipo FIFO para entregar mensagens de alarmes
B) A assinatura de e-mail ainda está pendente de confirmação
C) O alarme precisa estar no estado `INSUFFICIENT_DATA` para enviar e-mails
D) O alarme não tem permissão para publicar no tópico do plantão

## 19 (marque 1)
Uma empresa tem 60 contas no AWS Organizations, todas na mesma região. A equipe central quer pesquisar métricas, logs e rastros de todas elas em uma única conta, sem copiar dados, e incluir contas novas automaticamente. O que configurar?
A) Filtros de assinatura em cada conta, que enviam os logs a um stream do Kinesis na conta central
B) Observabilidade entre contas do CloudWatch, com um sink na conta central e links criados pela organização
C) Uma função do IAM por conta, que a equipe central assume ao trocar de conta no console
D) Compartilhamento dos painéis de cada conta por link público, reunidos em uma página interna

## 20 (marque 2)
Uma aplicação roda em São Paulo e na Virgínia, em duas contas AWS. A diretoria quer um único painel do CloudWatch com métricas e alarmes das duas contas e das duas regiões. Quais ações atendem? Escolha duas.
A) Recriar em São Paulo todos os alarmes da Virgínia, para poder exibi-los no painel
B) Permitir, na segunda conta, o acesso entre contas e entre regiões do console do CloudWatch
C) Criar um painel por região, pois um painel só aceita widgets da região em que foi criado
D) Criar na conta de monitoramento um painel com widgets apontados para cada conta e região
E) Replicar as métricas da Virgínia em São Paulo com um metric stream entre regiões

## 21 (marque 1)
Um fornecedor externo, sem conta AWS, precisa acompanhar um único painel do CloudWatch durante um projeto. O acesso deve ser restrito a três pessoas identificadas e não pode ser público. Qual é a forma mais simples?
A) Criar três usuários do IAM com a política `CloudWatchFullAccess`
B) Compartilhar o painel com os endereços de e-mail dessas pessoas
C) Compartilhar o painel por link público e enviá-lo só a elas
D) Compartilhar todos os painéis da conta por um provedor SAML próprio

## 22 (marque 1)
Um painel do CloudWatch foi compartilhado por e-mail com um parceiro. Ele vê os gráficos de métricas, mas os widgets do Logs Insights aparecem indisponíveis. No console do administrador, tudo aparece. O que fazer?
A) Tornar o painel público, pois só painéis públicos exibem resultados de consultas de logs
B) Mover os grupos de logs para a mesma região em que o painel foi criado
C) Acrescentar permissões do CloudWatch Logs à função do IAM criada pelo compartilhamento
D) Pedir ao parceiro que troque sua senha de acesso ao painel compartilhado

## 23 (marque 1)
Uma função Lambda com milhares de execuções por minuto chama `PutMetricData` a cada pedido para publicar o valor da venda. A chamada aumenta a duração da função e sofre limitação de taxa. Como manter as métricas personalizadas sem essa chamada?
A) Escrever a métrica no log em Embedded Metric Format (EMF)
B) Ativar o Lambda Insights, que coleta os valores gravados pelo código
C) Escrever a métrica em uma tabela do DynamoDB e publicá-la à noite
D) Aumentar a concorrência reservada da função para absorver as chamadas

## 24 (marque 1)
Uma automação com defeito passou a criar e apagar milhares de grupos de segurança por hora. A empresa quer que a AWS identifique sozinha volumes anormais de chamadas de API de gravação na conta, sem definir limites. O que ativar?
A) VPC Flow Logs em todas as VPCs da conta
B) Validação de integridade dos arquivos na trilha existente
C) CloudWatch Contributor Insights no log da automação
D) CloudTrail Insights na trilha existente

## 25 (marque 1)
Uma equipe usa PromQL e exportadores Prometheus em um cluster EKS. Manter o servidor Prometheus dá trabalho, e ela quer coleta e armazenamento gerenciados, sem instalar agentes de coleta no cluster. Qual é a solução?
A) Amazon OpenSearch Service com um pipeline de ingestão de logs
B) Amazon Managed Service for Prometheus com o Prometheus do cluster em `remote_write`
C) Amazon Managed Grafana com um workspace por equipe
D) Amazon Managed Service for Prometheus com o coletor gerenciado pela AWS

## 26 (marque 2)
Regras de alerta em PromQL já funcionam em um workspace do Amazon Managed Service for Prometheus. A equipe quer que os alertas cheguem por e-mail ao plantão. Quais ações são necessárias? Escolha duas.
A) Exportar as séries para o S3 e consultá-las com uma função agendada
B) Configurar no alert manager do workspace um receptor `sns_configs` com o ARN do tópico
C) Converter cada regra PromQL em um filtro de métrica do CloudWatch Logs
D) Permitir, na política do tópico SNS, a publicação por `aps.amazonaws.com`
E) Configurar no alert manager do workspace um receptor `email_configs` com o servidor SMTP

## 27 (marque 1)
Um assistente interno chama modelos pelo Amazon Bedrock. A auditoria pede que o texto dos prompts e das respostas fique registrado para análise. As métricas de invocação já aparecem no CloudWatch, mas o conteúdo não. O que o administrador deve fazer?
A) Criar um painel com o namespace `AWS/Bedrock`
B) Ativar os eventos de gerenciamento do CloudTrail para o Bedrock, com destino ao CloudWatch Logs ou S3
C) Ativar o registro de invocações de modelo do Bedrock, com destino ao CloudWatch Logs ou S3
D) Criar um filtro de métrica sobre `InputTokenCount`

## 28 (marque 1)
A conta do CloudWatch Logs cresce todo mês. A análise mostra que o custo vem do armazenamento de grupos criados por funções Lambda antigas, com logs de anos atrás que ninguém consulta. A norma interna exige só 90 dias. Qual é a ação mais simples?
A) Definir retenção de 90 dias nos grupos de logs
B) Exportar os grupos ao S3 toda noite e apagá-los por script
C) Reduzir a memória das funções para gerar logs menores
D) Trocar a classe dos grupos existentes para Essentials

## 29 (marque 1)
Um grupo de logs novo foi criado na classe Essentials (antiga Infrequent Access) do CloudWatch Logs para economizar. Ao tentar criar um filtro de métrica para contar erros, a operação é recusada. Os erros precisam gerar alarme em minutos. O que fazer?
A) Alterar a classe do grupo atual para Standard e então criar o filtro de métrica
B) Usar o formato EMF nos logs enviados ao grupo atual
C) Criar outro grupo na classe Standard e direcionar a aplicação para ele
D) Criar um filtro de assinatura no grupo atual e contar os erros em uma função Lambda

## 30 (marque 1)
A média de latência de uma API atrás de um Application Load Balancer é de 120 ms e parece boa, mas alguns clientes reclamam de respostas de vários segundos. A equipe quer um alarme que represente a experiência do 1% mais lento. O que configurar?
A) Alarme em `TargetResponseTime` com a estatística `Maximum`
B) Alarme em `TargetResponseTime` com a estatística `Average` e limite de 100 ms
C) Alarme em `TargetResponseTime` com a estatística `p99`
D) Alarme em `RequestCount` com a estatística `Sum`

## 31 (marque 1)
Uma compra passa por seis microsserviços em ECS e Lambda. Algumas compras levam 8 segundos, mas CPU, memória e taxa de erros de todos os serviços parecem normais. O administrador precisa descobrir em qual chamada o tempo é gasto. O que usar?
A) Container Insights com métricas por tarefa, comparando os serviços do ECS
B) VPC Flow Logs nas sub-redes, comparando os horários das conexões
C) Rastreamento distribuído com o AWS X-Ray, consultando os rastros lentos
D) AWS CloudTrail com eventos de dados, consultando as invocações da Lambda

## 32 (marque 1)
Uma instância EC2 trava de vez em quando por esgotamento de memória do kernel. Nesses momentos, a verificação de sistema passa e a verificação de instância falha. Qual correção automática é adequada e mais simples?
A) Alarme em `NetworkIn` igual a zero com uma função Lambda que recria a instância
B) Alarme em `StatusCheckFailed_System` com a ação de recover do EC2
C) Alarme em `StatusCheckFailed_Instance` com a ação de reboot do EC2
D) Regra do AWS Health que abre um chamado no suporte

## 33 (marque 1)
Quando o alarme de disco cheio de um servidor dispara, o plantão sempre executa os mesmos comandos de limpeza. A empresa quer executar um runbook próprio do Systems Manager Automation de forma automática, sem escrever funções. Como ligar as partes?
A) Janela de manutenção a cada hora, com o runbook como tarefa
B) Assinatura do tópico SNS do alarme, com o ARN do runbook como endpoint
C) Regra do EventBridge para a mudança de estado do alarme, com o runbook como destino
D) Filtro de métrica no log do sistema, com o runbook como ação do filtro

## 34 (marque 1)
Uma regra do EventBridge deveria reagir quando instâncias são encerradas. O padrão usa `"source": ["aws.ec2"]` e `"detail": {"state": ["Terminated"]}`. As instâncias são encerradas, mas a métrica `TriggeredRules` da regra fica zerada. Qual é a causa?
A) Eventos do EC2 só chegam ao EventBridge com uma trilha do CloudTrail ativa
B) O valor do evento é `terminated`, e a comparação diferencia maiúsculas de minúsculas
C) A regra não tem permissão para invocar seu destino depois do encerramento
D) Eventos do EC2 só chegam a um barramento personalizado criado para o serviço

## 35 (marque 1)
Uma regra do EventBridge criada pela AWS CLI tem uma função Lambda como destino. A métrica `TriggeredRules` sobe, mas a função nunca executa e `FailedInvocations` também sobe. Ao recriar a regra pelo console, tudo funciona. O que faltou?
A) Um transformador de entrada na regra que converta o evento para o formato da Lambda
B) Uma permissão na política de recurso da função para `events.amazonaws.com`
C) Uma permissão na função de execução da Lambda para `events:PutEvents`
D) Uma concorrência provisionada na função para receber eventos do barramento

## 36 (marque 1)
Uma regra do EventBridge envia eventos a uma API de parceiro por API destination. O parceiro ficou fora do ar por dois dias, e os eventos se perderam depois das novas tentativas. Eles não podem mais ser perdidos e precisam ser reprocessados. Qual é a solução com menor esforço?
A) Configurar uma fila SQS padrão como DLQ no destino da regra
B) Configurar uma fila SQS FIFO como DLQ no destino da regra
C) Criar uma segunda regra igual, com um tópico SNS que envie os eventos por e-mail
D) Aumentar a política de novas tentativas do destino para 7 dias

## 37 (marque 1)
Um operador configurou por `PutTargets` uma fila SQS padrão, da mesma conta, como DLQ de um destino do EventBridge. O destino falha, a fila continua vazia e a métrica `InvocationsFailedToBeSentToDLQ` aumenta. O que corrigir?
A) O tipo da fila, que deve ser FIFO para guardar a ordem das falhas
B) A política de acesso da fila, para permitir `sqs:SendMessage` ao EventBridge
C) A política da função do IAM do destino, para permitir `sqs:ReceiveMessage` na DLQ
D) O tempo de visibilidade da fila, que deve ser maior que o tempo de execução do destino

## 38 (marque 1)
Uma regra do EventBridge envia mudanças de estado do EC2 a um tópico SNS. O plantão recebe um JSON grande e difícil de ler. Ele quer uma frase com o ID da instância e o novo estado, sem criar funções. O que usar?
A) Um filtro de conteúdo no padrão da regra
B) Uma descoberta de esquema no barramento padrão
C) Um transformador de entrada no destino da regra
D) Uma política de filtro na assinatura do SNS

## 39 (marque 1)
Mensagens de uma fila SQS trazem só o código do cliente. Antes de iniciar uma máquina de estados, é preciso buscar os dados do cliente em uma API HTTP e anexá-los. Hoje uma função Lambda lê a fila, consulta a API e chama o destino. Como reduzir o código mantido?
A) Um pipe do EventBridge com a fila como origem, enriquecimento por API destination e a máquina de estados como destino
B) Uma regra do EventBridge com a fila como origem, transformador de entrada e a máquina de estados como destino
C) Um agendamento do EventBridge Scheduler com a fila como origem, janela flexível e a máquina de estados como destino
D) Um tópico SNS com a fila como origem, entrega HTTP à API e a máquina de estados como assinante

## 40 (marque 1)
Um administrador criou uma regra no barramento padrão do EventBridge para reagir a `Object Created` de um bucket S3. O padrão está correto, mas nenhum evento chega após os uploads. O que está faltando?
A) Permitir `events:PutEvents` na política do bucket para a entidade do S3
B) Criar uma notificação de evento do bucket para cada prefixo monitorado
C) Ativar o envio de notificações ao EventBridge nas propriedades do bucket
D) Ativar o versionamento no bucket e aguardar os próximos uploads

## 41 (marque 2)
Eventos de segurança de 20 contas devem chegar a um barramento do EventBridge em uma conta central, na mesma região. Já existe uma regra em cada conta de origem apontando para o barramento central, mas nada é entregue. O que é necessário? Escolha duas.
A) Uma política de recurso no barramento central que permita `events:PutEvents` às contas de origem
B) Um agregador do AWS Config na conta central, autorizado por todas as contas
C) Um tópico SNS em cada conta de origem, assinado pelo barramento central
D) Uma função do IAM no destino de cada regra com permissão de `events:PutEvents` no barramento central
E) Um peering de VPC entre cada conta de origem e a conta central

## 42 (marque 1)
Uma função consumidora de eventos do EventBridge ficou com um defeito durante quatro horas: recebeu os eventos, mas gravou dados errados. Depois da correção, a equipe precisa processar de novo só os eventos daquele período. O que precisava estar configurado antes do incidente?
A) Um arquivo (archive) no barramento, para permitir o replay
B) Uma DLQ no destino da regra, para permitir o reenvio
C) Um log de acesso no barramento, para consultar os eventos no Athena
D) Uma política com mais tentativas no destino da regra

## 43 (marque 1)
Uma equipe quer ser notificada sempre que alguém chamar `AuthorizeSecurityGroupIngress`. A regra do EventBridge usa o tipo `AWS API Call via CloudTrail`, mas nunca casa. A conta foi criada há pouco e só tem o histórico de eventos padrão. O que fazer?
A) Criar um grupo de logs e enviar a ele o histórico de eventos do CloudTrail
B) Criar uma trilha do CloudTrail que registre eventos de gerenciamento
C) Mudar o padrão da regra para o tipo `EC2 Instance State-change Notification`
D) Criar uma regra do AWS Config para grupos de segurança e reutilizar o padrão

## 44 (marque 1)
Uma função Lambda corrige tags erradas e é acionada por uma regra do EventBridge que casa com chamadas `CreateTags`. Desde a implantação, a função executa milhares de vezes por hora, mesmo sem mudanças feitas por pessoas. Qual ajuste elimina a causa?
A) Definir concorrência reservada igual a 1 para a função Lambda
B) Excluir, no padrão da regra, as chamadas feitas pela função do IAM da própria Lambda
C) Trocar a invocação assíncrona por uma fila SQS com janela de lotes
D) Aumentar o tempo limite da função para que ela conclua todas as correções de uma vez

## 45 (marque 1)
Um runbook do Systems Manager Automation encerra instâncias ociosas. Por exigência interna, um gestor deve autorizar antes da etapa de encerramento, e o restante continua automático. Como implementar no próprio runbook?
A) Incluir uma etapa `aws:branch` antes do encerramento
B) Incluir uma etapa `aws:sleep` de 24 horas antes do encerramento
C) Incluir uma etapa `aws:invokeLambdaFunction` que envie um e-mail
D) Incluir uma etapa `aws:approve` antes do encerramento

## 46 (marque 1)
Uma equipe quer que um runbook próprio do Automation calcule, em Python, quais snapshots apagar e passe a lista à etapa seguinte. Ela não quer criar nem manter funções Lambda. Qual ação do runbook usar?
A) `aws:executeScript`
B) `aws:waitForAwsResourceProperty`
C) `aws:runCommand`
D) `aws:executeAwsApi`

## 47 (marque 1)
Um runbook personalizado chama `StartInstances` e, na etapa seguinte, executa um comando na instância. Às vezes a segunda etapa falha porque a instância ainda está iniciando. O tempo de inicialização varia de 1 a 6 minutos. Qual é a melhor correção?
A) Configurar a segunda etapa com `onFailure: Continue`
B) Inserir entre as etapas uma `aws:waitForAwsResourceProperty` que espere o status desejado
C) Dividir o runbook em dois e iniciar o segundo por um agendamento diário
D) Inserir entre as etapas uma `aws:sleep` de 3 minutos, próxima da média dos tempos

## 48 (marque 1)
Um operador vai executar um runbook em 200 instâncias selecionadas por tag. Ele quer no máximo 10 ao mesmo tempo e que a execução pare de alcançar novas instâncias se mais de 5 falharem. O que configurar?
A) `max-concurrency` igual a 5 e `max-errors` igual a 10
B) `timeoutSeconds` igual a 10 em cada etapa do runbook
C) `max-concurrency` igual a 10 e `max-errors` igual a 5
D) `maxAttempts` igual a 5 em cada etapa do runbook

## 49 (marque 1)
De uma conta central, um administrador executa o runbook `AWS-RestartEC2Instance` em contas e regiões de uma OU. Funciona em todas, menos em duas contas recém-criadas, com erro ao assumir a função. O que resolve?
A) Instalar o SSM Agent nas instâncias das duas contas
B) Criar `AWS-SystemsManager-AutomationAdministrationRole` nas duas contas
C) Criar `AWS-SystemsManager-AutomationExecutionRole` nas duas contas
D) Compartilhar o runbook com as duas contas

## 50 (marque 1)
Uma automação longa altera a configuração de servidores web em lotes. Se a taxa de erros da aplicação subir durante o processo, ela deve ser interrompida sozinha e executar as etapas de limpeza já definidas no runbook. Como fazer isso com menos trabalho?
A) Reduzir para 1 o número de execuções simultâneas da automação
B) Incluir no runbook uma etapa final que consulte a taxa de erros
C) Associar à execução um alarme do CloudWatch sobre a taxa de erros
D) Pedir que o plantão acompanhe um painel e cancele a execução

## 51 (marque 1)
Runbooks de correção rodam a qualquer hora, disparados por eventos. Nos dias de fechamento contábil, eles não podem alterar nada em produção. As datas mudam todo mês e são definidas pela área financeira. Qual abordagem exige menos manutenção nos runbooks?
A) Editar todo mês o padrão de eventos das regras para excluir as datas informadas
B) Verificar no início de cada runbook o estado de um calendário do Change Calendar
C) Escrever as datas de fechamento em um parâmetro de cada runbook
D) Remover, nas datas informadas, as permissões da função usada pelos runbooks

## 52 (marque 1)
Uma instância EC2 Windows ficou inacessível por RDP após uma mudança no firewall do sistema operacional. O SSM Agent também não responde. A equipe quer tentar o reparo com um recurso pronto da AWS, sem desmontar volumes à mão. Qual opção usar?
A) Executar o runbook `AWSSupport-ExecuteEC2Rescue`
B) Executar o documento `AWS-RunPowerShellScript` no Run Command
C) Executar o runbook `AWS-RestartEC2Instance`
D) Abrir uma sessão pelo Session Manager e refazer a regra

## 53 (marque 1)
Uma empresa quer que incidentes em aplicações na AWS sejam investigados automaticamente, com correlação entre métricas, logs e implantações recentes, e que a causa provável e um plano de mitigação fiquem prontos para o plantão. Qual serviço foi feito para isso?
A) AWS Trusted Advisor
B) AWS Compute Optimizer
C) AWS DevOps Agent
D) AWS Config

## 54 (marque 1)
O AWS DevOps Agent concluiu uma investigação e gerou um plano de mitigação. No Agent Space, as ações diretas (directed actions) estão desativadas. O que acontece com as mudanças do plano que alteram recursos da AWS?
A) São aplicadas logo após a investigação, com a função de administrador da conta
B) São aplicadas em etapas, com uma aprovação da equipe antes de cada uma
C) Aparecem como etapas manuais, com o comando da AWS CLI para a equipe executar
D) São convertidas em um stack do CloudFormation implantado na próxima janela

## 55 (marque 1)
Um time usa o Kiro para escrever runbooks do Systems Manager. As sugestões ignoram padrões da empresa, como tags obrigatórias e etapa de rollback, e cada pessoa precisa repeti-los no chat. Como fazer o Kiro considerar esses padrões em todo o repositório?
A) Registrar os padrões em um parâmetro do Parameter Store lido na execução
B) Registrar os padrões em arquivos de steering no diretório `.kiro/steering/`
C) Registrar os padrões na descrição de cada runbook publicado
D) Registrar os padrões em uma política do IAM associada aos usuários do Kiro

## 56 (marque 1)
Ontem uma aplicação perdeu o acesso ao banco porque uma regra de grupo de segurança foi removida. A conta não tem trilha do CloudTrail configurada. O administrador precisa saber quem removeu a regra e quando. O que ele deve fazer?
A) Consultar as métricas do banco no CloudWatch e localizar a queda de conexões
B) Criar uma trilha agora e aguardar a entrega dos eventos de ontem ao bucket S3
C) Consultar os VPC Flow Logs e buscar tráfego com `REJECT` no banco
D) Consultar o histórico de eventos do CloudTrail e buscar `RevokeSecurityGroupIngress`

## 57 (marque 1)
Usuários recebem erro 504 de um Application Load Balancer. A métrica `HTTPCode_ELB_504_Count` sobe, `HTTPCode_Target_5XX_Count` fica em zero e `TargetResponseTime` chega perto de 60 segundos. O que isso indica e qual é a primeira medida?
A) O destino devolve erros internos ao ALB; corrigir a exceção registrada nos logs da aplicação
B) O destino demora mais que o tempo limite de inatividade do ALB; investigar a lentidão da aplicação
C) O certificado TLS do listener expirou; renovar o certificado no ACM
D) Não há destinos saudáveis no grupo; corrigir o caminho da verificação de integridade

## 58 (marque 1)
Uma função Lambda crítica de pagamentos apresenta `Throttles` sempre que uma função de relatórios é executada em massa. A métrica `ConcurrentExecutions` da conta chega ao limite da região nesses momentos. O que garante a execução da função de pagamentos sem custo adicional de configuração?
A) Aumentar a memória da função de pagamentos
B) Definir concorrência provisionada para a função de relatórios
C) Definir concorrência reservada para a função de pagamentos
D) Aumentar o tempo limite da função de relatórios

## 59 (marque 1)
Uma página de login fica fora do ar à noite, quando quase não há acessos, e a falha só é notada pela manhã, pelos clientes. A equipe quer detectar o problema em minutos, testando o fluxo de login completo mesmo sem usuários. O que usar?
A) Um canário do CloudWatch Synthetics com alarme sobre `SuccessPercent`
B) O CloudWatch RUM com alarme sobre erros de JavaScript
C) Um alarme sobre `HTTPCode_Target_5XX_Count` do balanceador
D) Um alarme sobre `StatusCheckFailed` das instâncias web

## 60 (marque 1)
Um script Python com boto3 inicia o runbook `AWS-StopEC2Instance` com `ssm.start_automation_execution(DocumentName='AWS-StopEC2Instance', Parameters={'InstanceId': 'i-0abc'})`. A chamada falha com `ParamValidationError` antes de chegar à AWS. As credenciais estão corretas. O que corrigir?
A) Conceder `ssm:StartAutomationExecution` à identidade do script
B) Passar o valor do parâmetro como lista: `{'InstanceId': ['i-0abc']}`
C) Trocar a chamada por `ssm.send_command` com os mesmos parâmetros
D) Acrescentar `DocumentVersion` com o valor `$LATEST` à chamada

## 61 (marque 1)
O AWS Compute Optimizer recomendou reduzir várias instâncias EC2 Linux. O time recusou, porque as aplicações usam pouca CPU e muita memória, e a memória não aparece na análise. O que fazer para receber recomendações confiáveis?
A) Ativar o monitoramento detalhado e aguardar 14 dias com pontos de 1 minuto
B) Instalar o CloudWatch agent e publicar `mem_used_percent` com a dimensão `InstanceId`
C) Marcar as instâncias com uma tag `perfil=memoria` antes da próxima análise
D) Ativar as métricas de infraestrutura aprimoradas para ampliar o período analisado

## 62 (marque 1)
Um sistema fiscal em EC2 tem pico forte só no fechamento do trimestre. No meio do trimestre, o AWS Compute Optimizer sugere instâncias pequenas demais para o pico. Como fazer a análise levar o fechamento em conta?
A) Desativar e reativar o Compute Optimizer na conta logo após o fechamento
B) Ativar a preferência de métricas de infraestrutura aprimoradas
C) Aumentar a retenção das métricas nativas do EC2 no CloudWatch
D) Exportar as recomendações para o S3 a cada semana e calcular a média

## 63 (marque 1)
Um servidor `t2.medium` em modo standard fica lento uma vez por mês: um relatório usa 100% da CPU por 8 horas, e `CPUCreditBalance` chega a zero antes do fim. No resto do tempo, a CPU fica em 5%. Como eliminar a lentidão com menor custo e sem parar a instância?
A) Criar um alarme em `CPUCreditBalance` que reinicie a instância
B) Trocar a instância por uma `t2.large`, que acumula mais créditos
C) Trocar a instância por uma `m7i.large`, de desempenho constante
D) Mudar a especificação de crédito da instância para `unlimited`

## 64 (marque 1)
Instâncias EC2 da aplicação `Pedidos` são criadas e encerradas ao longo do dia, por vários Auto Scaling groups. Todas recebem a tag `Application=Pedidos`. A equipe quer um único alarme de CPU que inclua automaticamente as instâncias novas. O que fazer?
A) Criar um alarme sobre `CPUUtilization` com a dimensão `AutoScalingGroupName` de um dos grupos
B) Ativar as tags de recurso para telemetria e criar o alarme sobre uma consulta do Metrics Insights filtrada pela tag
C) Criar um alarme por instância com uma função Lambda acionada a cada inicialização e outra a cada encerramento
D) Criar um alarme composto sobre os alarmes das instâncias que existem hoje

## 65 (marque 1)
Um banco em EC2 usa um volume `gp2` de 100 GiB. Após uns 30 minutos de carga intensa, a latência dispara e `BurstBalance` está em zero. São necessários 3.000 IOPS constantes. Qual é a solução de menor custo, sem interrupção?
A) Converter o volume para `gp3`, mantendo os 100 GiB
B) Converter o volume para `st1`, mantendo os 100 GiB
C) Converter o volume para `io2` com 3.000 IOPS provisionadas
D) Aumentar o volume `gp2` para 1.000 GiB

## 66 (marque 1)
Uma instância Nitro tem quatro volumes `gp3`. A leitura não cresce mais, mas `VolumeThroughputExceededCheck` é 0 em todos os volumes e `InstanceEBSThroughputExceededCheck` é 1. Qual ação aumenta a taxa de transferência?
A) Provisionar mais taxa de transferência em cada um dos volumes
B) Mudar para um tipo de instância com maior largura de banda do EBS
C) Acrescentar um quinto volume e distribuir os dados em RAID 0
D) Converter os quatro volumes para `io2` Block Express

## 67 (marque 1)
Um serviço grava arquivos grandes em sequência em um volume `gp3` com a configuração padrão. A gravação estaciona em 125 MiB/s, `VolumeThroughputExceededCheck` é 1 e `VolumeIOPSExceededCheck` é 0. A instância suporta muito mais. O que ajustar?
A) Aumentar o tamanho do volume, mantendo o restante
B) Trocar a instância por uma com mais memória e CPU
C) Aumentar a taxa de transferência provisionada do volume
D) Reduzir o tamanho de cada operação de gravação

## 68 (marque 1)
Um banco transacional em uma instância Nitro de grande porte precisa de 150.000 IOPS sustentadas em um único volume, com latência média abaixo de 1 ms. Qual tipo de volume atende?
A) `st1` de 16 TiB
B) `gp3` com IOPS no máximo
C) `gp2` de 16 TiB
D) `io2` Block Express

## 69 (marque 1)
Um cluster de processamento lê e grava 20 TB de logs em blocos grandes e sequenciais. Os dados são acessados todos os dias. Hoje eles ficam em volumes `gp3`, e a empresa quer reduzir o custo de armazenamento sem perder taxa de transferência relevante. Qual tipo de volume usar?
A) `st1`, HDD otimizado para taxa de transferência
B) `sc1`, HDD para dados frios
C) `gp2`, SSD de uso geral
D) `io2`, SSD com IOPS provisionadas

## 70 (marque 2)
O alarme de disco de uma instância Linux disparou. O operador aumentou o volume EBS de 50 para 100 GiB, e a modificação terminou. O volume tem uma partição com ext4, e `df -h` ainda mostra 50 GiB. Quais passos concluem o aumento sem reiniciar? Escolha duas.
A) Estender a partição com `growpart`
B) Recriar o sistema de arquivos com `mkfs.ext4`
C) Desanexar e anexar o volume pelo console
D) Estender o sistema de arquivos com `resize2fs`
E) Criar um snapshot e restaurar um volume de 100 GiB

## 71 (marque 1)
Um banco em EC2 Nitro congelou por alguns minutos. As verificações de status passaram e a CPU ficou baixa, mas o volume EBS não concluiu nenhuma operação no período. A equipe quer um alarme específico para essa situação. Qual métrica usar?
A) `VolumeStalledIOCheck`, com valor 1
B) `VolumeIdleTime`, com valor alto
C) `BurstBalance`, com valor baixo
D) `StatusCheckFailed_System`, com valor 1

## 72 (marque 1)
Um volume `gp2` de 5.334 GiB foi criado só para alcançar 16.000 IOPS. Ele guarda 400 GiB de dados, com crescimento pequeno. A empresa quer manter as IOPS e cortar o custo. Uma curta janela de manutenção é aceita. O que fazer?
A) Modificar o volume atual para `io2`, mantendo o tamanho e as IOPS
B) Modificar o volume atual para `gp3` de 500 GiB com 16.000 IOPS
C) Criar um snapshot do volume e restaurá-lo em um `gp3` de 500 GiB
D) Criar um `gp3` de 500 GiB com 16.000 IOPS e copiar os dados para ele

## 73 (marque 2)
O tamanho cobrado de um bucket S3 é muito maior que a soma dos objetos listados. O bucket não tem versionamento. Uma aplicação envia vídeos por multipart upload e costuma falhar no meio. Quais ações tratam o problema e evitam surpresas em outros buckets? Escolha duas.
A) Usar o S3 Storage Lens para acompanhar os bytes de multipart uploads incompletos
B) Ativar o S3 Transfer Acceleration no bucket
C) Criar uma regra de ciclo de vida que aborte multipart uploads incompletos após alguns dias
D) Ativar o S3 Inventory e apagar os objetos mais antigos
E) Criar uma regra de ciclo de vida que expire versões não atuais

## 74 (marque 2)
Usuários do Japão enviam arquivos a um bucket S3 em São Paulo chamado `midia.empresa.com`. O administrador tentou usar o S3 Transfer Acceleration, sem sucesso. O que é necessário para que os envios sejam acelerados? Escolha duas.
A) Usar o endpoint regional em estilo de caminho (path-style)
B) Enviar os arquivos pelo endpoint `s3-accelerate`
C) Usar um bucket cujo nome não tenha pontos
D) Criar uma distribuição do CloudFront na frente do bucket
E) Ativar a replicação para um bucket em Tóquio

## 75 (marque 1)
Uma empresa precisa copiar 80 TB de um servidor NFS local para o Amazon S3, por uma conexão Direct Connect também usada pela operação. Ela quer verificação de integridade, limite de banda no horário comercial e cópias incrementais agendadas até a virada. Qual serviço usar?
A) AWS Transfer Family, com um servidor SFTP
B) AWS DataSync, com um agente na rede local
C) AWS Storage Gateway, no modo S3 File Gateway
D) AWS CLI, com `aws s3 sync` agendado no servidor

## 76 (marque 2)
Um processo analítico lê milhares de objetos por segundo de um único prefixo do S3 e começou a receber respostas `503 Slow Down`. Os objetos são todos diferentes, então cache não ajuda. Quais ações reduzem os erros? Escolha duas.
A) Distribuir os objetos em vários prefixos e ler em paralelo
B) Aplicar novas tentativas com espera exponencial no cliente
C) Pedir aumento de IOPS do bucket em Service Quotas
D) Ativar o versionamento no bucket
E) Mudar a classe dos objetos para S3 Standard-IA

## 77 (marque 1)
Uma regra de ciclo de vida recém-criada, com configuração padrão, move objetos para S3 Standard-IA após 30 dias. Passados 45 dias, os relatórios de 5 MB foram movidos, mas milhões de arquivos de 20 KB continuam em S3 Standard. Qual é a explicação?
A) Por padrão, o ciclo de vida só transiciona objetos enviados por multipart upload
B) Por padrão, o ciclo de vida não transiciona objetos menores que 128 KB
C) Por padrão, o ciclo de vida só transiciona objetos em buckets com versionamento
D) Por padrão, o ciclo de vida só transiciona objetos que ainda não foram lidos

## 78 (marque 1)
Um sistema de arquivos Amazon EFS de 200 GiB em modo Bursting fica lento todas as tardes, quando `BurstCreditBalance` chega a zero. A carga é imprevisível e a média de uso é muito menor que o pico. Qual ajuste é o mais indicado?
A) Mudar para Provisioned com o valor do pico
B) Mudar o modo de desempenho para Max I/O
C) Mudar o modo de taxa de transferência para Elastic
D) Gravar arquivos vazios para aumentar o tamanho do sistema

## 79 (marque 2)
Um EFS guarda projetos de engenharia. Quase todos os arquivos ficam sem acesso depois de um mês, mas, quando um projeto antigo é reaberto, seus muitos arquivos pequenos são lidos o dia inteiro e precisam de baixa latência. Como reduzir o custo sem prejudicar esse caso? Escolha duas.
A) Aplicar uma regra de ciclo de vida do S3 ao sistema de arquivos
B) Mover os arquivos antigos para um EBS `sc1` montado em cada máquina
C) Ativar a transição para Standard no primeiro acesso
D) Ativar a transição para Infrequent Access após 30 dias sem acesso
E) Mudar o modo de desempenho para Max I/O

## 80 (marque 1)
Um grupo de pesquisa executa simulações em centenas de instâncias Linux. Os dados de entrada estão no S3, e o processamento precisa de um sistema de arquivos paralelo, com centenas de GB/s e latência abaixo de 1 ms. Os resultados voltam ao S3. O que usar?
A) Amazon FSx for Lustre vinculado ao bucket S3
B) Amazon EFS em modo de taxa de transferência Elastic
C) Volumes `io2` com Multi-Attach nas instâncias
D) Amazon FSx for Windows File Server com armazenamento SSD

## 81 (marque 1)
Uma empresa migra um storage NetApp local para a AWS. Os mesmos volumes são acessados por servidores Linux via NFS e por estações Windows via SMB. O time usa snapshots e SnapMirror e quer manter essas ferramentas. Qual serviço escolher?
A) Amazon FSx for Windows File Server
B) Amazon FSx for NetApp ONTAP
C) Amazon EFS com pontos de acesso
D) Amazon FSx for OpenZFS

## 82 (marque 1)
Um software de análise só trabalha com arquivos e precisa ler e gravar, em várias instâncias EC2, dados que já estão em um bucket S3. Outros sistemas continuarão usando a API do S3 sobre os mesmos dados. A empresa não quer manter uma segunda cópia completa nem rotinas de sincronização. O que usar?
A) Amazon EFS, com uma tarefa do AWS DataSync a cada hora
B) Amazon EBS com Multi-Attach, com os dados baixados do bucket
C) Instance store, com `aws s3 sync` na inicialização
D) Amazon S3 Files, com um sistema de arquivos vinculado ao bucket

## 83 (marque 2)
Um administrador quer montar um bucket S3 existente em instâncias EC2 com o Amazon S3 Files. O bucket usa SSE-S3 e não tem versionamento. A instância e o ponto de montagem estão na mesma VPC, cada um com seu grupo de segurança. O que falta? Escolha duas.
A) Liberar TCP 445 entre a instância e o ponto de montagem
B) Ativar o versionamento no bucket
C) Trocar a criptografia do bucket para SSE-C
D) Liberar TCP 2049 entre a instância e o ponto de montagem
E) Tornar o bucket público para leitura

## 84 (marque 1)
Uma instância RDS para PostgreSQL ficou lenta às 10h, com CPU em 95%. O administrador precisa descobrir qual consulta SQL gera mais carga e em que tipo de espera ela fica. Qual ferramenta mostra isso diretamente?
A) O Enhanced Monitoring da instância
B) O painel do CloudWatch Database Insights
C) O log de eventos do RDS no console
D) O painel de métricas padrão do RDS no CloudWatch

## 85 (marque 1)
Uma empresa quer que o Amazon RDS avise com antecedência sobre tendências que podem prejudicar o banco e sugira a correção, em vez de só reagir a alarmes. A coleta detalhada por consulta está ativa, com retenção gratuita de 7 dias. O que falta para receber as recomendações proativas?
A) Escolher um grupo de parâmetros criado pelo próprio cliente
B) Escolher um período de retenção pago para os dados de desempenho
C) Converter a instância em uma implantação Multi-AZ
D) Exportar os logs do banco para o CloudWatch Logs

## 86 (marque 1)
Uma aplicação usa o RDS Proxy, mas o número de conexões no banco quase não caiu. A métrica `DatabaseConnectionsCurrentlySessionPinned` está alta. O que explica o resultado e como melhorá-lo?
A) O proxy atingiu o limite de clientes; criar um segundo proxy para o mesmo banco
B) As credenciais expiraram no Secrets Manager; reduzir o intervalo de rotação do segredo
C) Conexões presas à sessão não são reaproveitadas; reduzir comandos que alteram o estado da sessão
D) O proxy está em uma só zona; associar sub-redes de outras zonas de disponibilidade

## 87 (marque 1)
A métrica `CPUUtilization` de uma instância RDS para MySQL está alta, mas a carga das consultas é baixa. O administrador quer ver, segundo a segundo, quanto cada processo do sistema operacional consome de CPU e memória. O que ativar?
A) Session Manager, com o comando `top`
B) Log de consultas lentas, com `long_query_time` igual a 1
C) Enhanced Monitoring, com granularidade de 1 segundo
D) CloudWatch agent, com o plugin `procstat`

## 88 (marque 2)
Um cluster de simulação em um placement group do tipo cluster recebe erro de capacidade insuficiente quando a equipe acrescenta nós de tipos variados, um a um. Quais práticas aumentam a chance de sucesso, sem perder a baixa latência? Escolha duas.
A) Iniciar todos os nós em uma única solicitação
B) Usar o mesmo tipo de instância em todos os nós
C) Contratar Reserved Instances zonais para o grupo
D) Trocar para um placement group do tipo spread
E) Espalhar o grupo por três zonas de disponibilidade

## 89 (marque 1)
Um sistema tem 7 instâncias críticas em uma zona de disponibilidade, em um placement group do tipo spread. Ao iniciar a oitava na mesma zona, a operação falha. Cada nó deve continuar em hardware distinto dos demais. O que fazer?
A) Iniciar a nova instância em outra zona, no mesmo grupo
B) Pedir em Service Quotas um limite maior de instâncias por zona no grupo
C) Converter o grupo em tipo cluster e iniciar a oitava instância na mesma zona
D) Iniciar a nova instância na mesma zona, em um segundo grupo spread

## 90 (marque 1)
Uma instância EC2 perde pacotes nos picos, embora `NetworkOut` fique abaixo do limite anunciado para o tipo na média de 1 minuto. A equipe precisa confirmar se a instância está excedendo sua cota de rede em rajadas curtas. O que verificar?
A) A métrica `StatusCheckFailed_System` da instância
B) O contador `bw_out_allowance_exceeded` do driver ENA
C) A métrica `NetworkPacketsOut` com estatística `Average`
D) Os registros `REJECT` nos VPC Flow Logs da interface

## 91 (marque 1)
Instâncias em uma sub-rede com endereços IPv6 precisam baixar atualizações da internet por IPv6. Nenhuma conexão pode ser iniciada da internet para elas. O que o engenheiro deve configurar?
A) Um gateway endpoint e uma rota para a lista de prefixos da internet
B) Um internet gateway e uma rota `::/0` apontando para ele na sub-rede
C) Um egress-only internet gateway e uma rota `::/0` apontando para ele
D) Um NAT gateway público e uma rota `::/0` apontando para ele

## 92 (marque 1)
Um engenheiro criou um NAT gateway público, com Elastic IP, na mesma sub-rede privada das instâncias. A tabela de rotas dessa sub-rede envia `0.0.0.0/0` ao NAT gateway, e as instâncias continuam sem internet. Qual é a correção?
A) Atribuir um endereço IPv4 público a cada instância da sub-rede privada
B) Recriar o NAT gateway em uma sub-rede cuja rota padrão aponte para o internet gateway
C) Associar ao NAT gateway um security group que libere a saída nas portas 80 e 443
D) Trocar o Elastic IP do NAT gateway por outro da mesma Região

## 93 (marque 1)
Uma VPC ganha cargas novas em outras zonas de disponibilidade (AZs) com frequência. Hoje, cada AZ nova exige outro NAT gateway zonal, uma sub-rede pública e uma tabela de rotas. A equipe quer saída para a internet resiliente em todas as AZs com o menor esforço operacional. O que deve usar?
A) Um NAT gateway regional, referenciado pelo mesmo ID nas tabelas de rotas
B) Uma instância NAT por AZ, em grupos do Auto Scaling, com troca automática das rotas
C) Um NAT gateway privado por AZ, ligado a um transit gateway
D) Um NAT gateway zonal compartilhado por todas as AZs da VPC

## 94 (marque 1)
A fatura mostra um custo alto de processamento de dados em NAT gateways. A análise revela que 90% do volume são backups enviados por instâncias privadas a buckets do Amazon S3 na mesma Região. Qual mudança reduz mais o custo sem alterar a aplicação?
A) Ativar o S3 Transfer Acceleration nos buckets de backup
B) Substituir os NAT gateways zonais por um único, compartilhado
C) Criar um interface endpoint para o S3 em cada zona de disponibilidade das instâncias
D) Criar um gateway endpoint para o S3 e associá-lo às tabelas de rotas privadas

## 95 (marque 2)
Instâncias em sub-redes sem saída para a internet devem ser administradas pelo AWS Systems Manager Session Manager. O SSM Agent está instalado e o perfil do IAM está correto, mas elas não aparecem como nós gerenciados. Quais ações resolvem o problema mantendo as sub-redes isoladas? Escolha duas.
A) Criar interface endpoints para `ssm` e `ssmmessages`, com DNS privado ativado
B) Permitir a entrada na porta 443 no security group dos endpoints, a partir das instâncias
C) Criar um internet gateway e uma rota padrão nas sub-redes
D) Liberar a entrada na porta 22 no security group das instâncias, a partir dos endpoints
E) Criar um gateway endpoint para o Systems Manager nas tabelas de rotas

## 96 (marque 1)
Uma empresa quer oferecer uma API interna, hospedada em instâncias do EC2, a dezenas de VPCs de parceiros. Vários parceiros usam o mesmo bloco CIDR, e eles só podem alcançar essa API. O que configurar?
A) Um transit gateway compartilhado pelo AWS RAM, com uma tabela de rotas por parceiro
B) Um endpoint service do AWS PrivateLink na frente de um Network Load Balancer
C) Um VPC peering com cada parceiro, restrito por security groups
D) Um gateway endpoint na VPC de cada parceiro, com política restrita à API

## 97 (marque 1)
A VPC A tem peering com a VPC B, e a VPC B tem peering com a VPC C. As rotas e os security groups estão corretos, mas instâncias da VPC A não alcançam as da VPC C. Os blocos CIDR não se sobrepõem. Qual é a solução mais simples e barata?
A) Ativar a resolução de DNS nos dois peerings existentes, para que A resolva os nomes de C
B) Adicionar em A uma rota para o CIDR de C pelo peering com B
C) Criar um peering direto entre A e C e adicionar rotas nas duas VPCs
D) Ligar as três VPCs a um transit gateway com propagação de rotas

## 98 (marque 1)
Duas VPCs têm peering ativo, com rotas corretas. Quando uma instância da VPC A consulta o nome DNS público de uma instância da VPC B, recebe o endereço público, e o tráfego sai pela internet. O que ajustar?
A) Desativar o atributo `enableDnsHostnames` nas duas VPCs
B) Criar um inbound endpoint do Route 53 Resolver na VPC B
C) Adicionar à VPC A uma rota para o IP público da instância pelo peering
D) Ativar no peering a opção de resolver DNS para IPs privados

## 99 (marque 1)
Um único endereço IP externo está sobrecarregando servidores web em uma sub-rede pública. O security group libera a porta 443 para todos. A equipe precisa bloquear só esse IP, agora, sem custo extra. O que fazer?
A) Adicionar na tabela de rotas da sub-rede uma rota para o IP com destino ao internet gateway
B) Adicionar na network ACL uma regra de negação para o IP, com número menor que o da regra que permite
C) Adicionar na network ACL uma regra de negação para o IP com o maior número disponível na lista
D) Adicionar no security group uma regra de negação para o IP, acima da regra que libera a porta 443

## 100 (marque 1)
A auditoria de uma conta pede que cargas em uma VPC não consigam resolver domínios conhecidos por distribuir malware, incluindo consultas feitas ao resolvedor padrão da VPC. A equipe não quer manter a lista de domínios. O que usar?
A) AWS WAF com o grupo de regras gerenciado de reputação de IP
B) Route 53 Resolver DNS Firewall com listas de domínios gerenciadas pela AWS
C) Security groups que neguem a porta 53 para os domínios da lista
D) Registro de consultas do Resolver com um alarme para domínios suspeitos

## 101 (marque 1)
Uma VPC de hospital usa o Route 53 Resolver DNS Firewall. A diretoria decidiu que, se o DNS Firewall ficar indisponível, as aplicações devem continuar resolvendo nomes, mesmo sem filtragem. O que configurar?
A) Ativar o modo fail open na configuração do DNS Firewall da VPC
B) Trocar a ação das regras de BLOCK para ALERT no grupo de regras
C) Manter o padrão, que já libera as consultas em caso de falha
D) Associar o mesmo grupo de regras duas vezes, com prioridades diferentes

## 102 (marque 1)
Uma página de login atrás de um Application Load Balancer recebe milhares de tentativas por minuto de alguns endereços IP, que mudam ao longo do dia. A equipe quer bloquear automaticamente quem exceder um limite e liberar quando o ritmo cair. O que configurar?
A) Um IP set no AWS WAF, atualizado pela equipe a cada novo pico observado nos logs
B) Uma regra baseada em taxa no AWS WAF, restrita ao caminho de login
C) Uma regra de restrição geográfica no AWS WAF para os países de origem
D) Uma network ACL com limite de conexões por endereço na porta 443

## 103 (marque 1)
Um engenheiro vai adicionar um grupo de regras gerenciadas da AWS à web ACL de uma loja em produção. A loja não pode ter requisições legítimas bloqueadas por falso positivo. Qual é a forma mais segura de implantar?
A) Colocar o grupo com a maior prioridade e mudar a ação padrão da web ACL para Allow
B) Ativar o AWS Shield Advanced antes de adicionar o grupo de regras
C) Substituir as ações do grupo por Count, analisar os logs e só depois bloquear
D) Implantar o grupo com as ações padrão e excluir as regras que gerarem reclamação

## 104 (marque 1)
Uma empresa sofre ataques DDoS volumétricos contra seus Application Load Balancers. Ela quer apoio de especialistas da AWS durante os ataques e proteção contra o aumento da fatura causado pela escala dos recursos protegidos. O que contratar?
A) AWS Network Firewall na VPC dos balanceadores
B) AWS Shield Standard nos recursos expostos, com alarmes do CloudWatch
C) AWS WAF com regras gerenciadas
D) AWS Shield Advanced nos recursos expostos

## 105 (marque 1)
Uma conta precisa permitir que servidores privados acessem por HTTPS somente uma lista de domínios externos. A filtragem deve examinar o tráfego, e não apenas a consulta de DNS, sem instalar agentes ou proxies. O que implementar?
A) Route 53 Resolver DNS Firewall com uma lista de domínios permitidos e bloqueio do restante
B) Security groups com regras de saída que listem os domínios permitidos na porta 443
C) AWS WAF associado ao NAT gateway
D) AWS Network Firewall com um grupo stateful de lista de domínios permitidos

## 106 (marque 2)
O AWS Network Firewall foi criado em uma sub-rede dedicada, entre o internet gateway e as sub-redes públicas dos servidores. As métricas mostram que nenhum pacote passa por ele. Quais ajustes de rota fazem a entrada e a saída serem inspecionadas? Escolha duas.
A) Apontar a rota `0.0.0.0/0` da sub-rede do firewall para o próprio endpoint do firewall
B) Apontar a rota `0.0.0.0/0` da sub-rede dos servidores para o endpoint do firewall
C) Associar ao internet gateway uma tabela de rotas que envie o CIDR dos servidores ao endpoint do firewall
D) Remover a rota local da VPC na tabela de rotas da sub-rede dos servidores
E) Associar o security group dos servidores ao endpoint do firewall

## 107 (marque 1)
Servidores no data center, ligados à AWS por Direct Connect com VIF privada, precisam gravar em um bucket do Amazon S3 sem passar pela internet. A VPC já tem um gateway endpoint para o S3. O que é necessário?
A) Apontar os servidores para um NAT gateway da VPC
B) Adicionar o bloco CIDR do data center à política do gateway endpoint atual
C) Criar um interface endpoint para o S3 e usar os nomes DNS dele nos servidores
D) Anunciar a lista de prefixos do gateway endpoint pela sessão BGP da VIF privada

## 108 (marque 1)
A segurança exige que instâncias de uma VPC, que já usam um gateway endpoint para o Amazon S3, só acessem por ele buckets da própria empresa, mesmo que alguém use credenciais de outra conta. Onde aplicar o controle?
A) Na política de cada bucket da empresa, com a condição `aws:SourceVpce`
B) No security group das instâncias, liberando apenas a lista de prefixos do S3 da Região
C) Na política do IAM do perfil das instâncias, listando os buckets permitidos
D) Na política do VPC endpoint, listando os buckets permitidos

## 109 (marque 1)
O AWS Cost Explorer mostra custo elevado de transferência entre zonas de disponibilidade. Há instâncias em três zonas, e todas saem para a internet por um só NAT gateway zonal, em `us-east-1a`. O volume de saída é alto e uniforme. O que reduz esse custo e melhora a resiliência?
A) Mover todas as instâncias para `us-east-1a`, ao lado do NAT gateway
B) Criar um NAT gateway em cada zona e rotear cada sub-rede ao da própria zona
C) Ampliar o NAT gateway atual com endereços Elastic IP secundários
D) Trocar o NAT gateway por um transit gateway com um anexo em cada zona

## 110 (marque 1)
A conta passou a pagar por centenas de endereços IPv4 públicos. O engenheiro precisa descobrir, sem custo adicional, quais endereços públicos existem na conta, a que recursos estão ligados e quais Elastic IPs estão ociosos. Que ferramenta usar?
A) Public IP insights, do Amazon VPC IP Address Manager (IPAM)
B) AWS Trusted Advisor, na verificação de uso de cotas de serviço
C) VPC Flow Logs, com uma consulta do Athena por endereço de origem
D) Reachability Analyzer, com uma análise a partir do internet gateway

## 111 (marque 1)
Instâncias em uma sub-rede somente IPv6 precisam consumir um serviço de terceiros que só tem endereço IPv4. A VPC já tem um NAT gateway público em outra sub-rede. O que mais configurar?
A) Criar um egress-only internet gateway e rotear `::/0` para ele
B) Criar um outbound endpoint do Route 53 Resolver para o domínio de terceiros
C) Ativar DNS64 na sub-rede e rotear `64:ff9b::/96` para o NAT gateway
D) Atribuir um endereço IPv4 privado a cada instância da sub-rede somente IPv6

## 112 (marque 1)
Um engenheiro precisa de uma sub-rede IPv4 para exatamente 30 instâncias, desperdiçando o mínimo de endereços. Qual é a menor máscara que atende?
A) `/25`
B) `/26`
C) `/28`
D) `/27`

## 113 (marque 1)
Quarenta security groups liberam acesso às mesmas 12 faixas de IP dos escritórios. Quando uma faixa muda, a equipe edita grupo por grupo e às vezes esquece algum. Como simplificar?
A) Criar uma lista de prefixos gerenciada e referenciá-la nas regras
B) Criar um IP set no AWS WAF e referenciá-lo nas regras dos grupos
C) Criar uma network ACL única com as 12 faixas e associá-la a todas as VPCs
D) Criar um security group central e copiar as regras dele com um script diário

## 114 (marque 1)
Uma conta deve impedir, de forma central, que recursos de qualquer VPC da Região recebam conexões da internet, mesmo que alguém crie um internet gateway e abra um security group. As instâncias privadas precisam continuar saindo por NAT gateways. O que ativar?
A) VPC Block Public Access no modo bidirecional
B) VPC Block Public Access no modo ingress-only
C) Uma network ACL padrão que negue a entrada de `0.0.0.0/0` em todas as sub-redes
D) Uma regra do AWS Config que marque como não conformes os security groups abertos

## 115 (marque 1)
Duas VPCs da mesma Região trocam 200 TB por mês por um transit gateway, sempre entre instâncias na mesma zona de disponibilidade. Não há outras VPCs nem conexões híbridas nesse transit gateway. Qual mudança reduz mais o custo?
A) Substituir o transit gateway por uma VPN entre as VPCs
B) Manter o transit gateway e ativar o modo appliance nos dois anexos da VPC
C) Substituir o transit gateway por interface endpoints do AWS PrivateLink
D) Substituir o transit gateway por um VPC peering

## 116 (marque 1)
O domínio raiz `exemplo.com`, hospedado no Route 53, deve apontar para um Application Load Balancer. O console recusa o registro CNAME nesse nome. O que criar?
A) Um registro CNAME em `www` e um registro NS no ápice com o nome do balanceador
B) Um registro A do tipo alias apontando para o balanceador
C) Um registro A simples com os endereços IP atuais do balanceador
D) Um registro TXT no ápice com o nome DNS do balanceador

## 117 (marque 1)
Uma equipe quer enviar 5% dos usuários de `app.exemplo.com` a uma versão nova, em outro balanceador, e aumentar a fatia aos poucos. Qual política de roteamento do Route 53 usar?
A) Roteamento por latência, com um registro para cada versão
B) Roteamento ponderado, com pesos 95 e 5 nos dois registros
C) Roteamento de failover, com a versão nova como secundária
D) Roteamento multivalor, com 19 registros da versão atual e 1 da nova

## 118 (marque 1)
Uma aplicação roda completa em três Regiões. A empresa quer que o DNS leve cada usuário à Região com o menor tempo de resposta de rede para ele. Que política do Route 53 configurar?
A) Roteamento ponderado, com pesos iguais nas três Regiões
B) Roteamento simples, com os endereços das três Regiões em um único registro
C) Roteamento por geolocalização, com um registro por continente
D) Roteamento por latência, com um registro por Região

## 119 (marque 1)
O nome `portal.exemplo.com` deve levar funcionários dentro da VPC a um balanceador interno e os clientes da internet a um balanceador público. A aplicação não pode usar nomes diferentes. O que configurar no Route 53?
A) Uma zona pública com dois registros ponderados, um para cada balanceador
B) Uma zona pública e uma zona privada com o mesmo nome, a privada associada à VPC
C) Uma zona privada associada à VPC e à internet
D) Uma zona pública com registros de geolocalização, um deles para o país da empresa

## 120 (marque 1)
Um portal usa roteamento por geolocalização com registros para Brasil e Portugal. Alguns usuários, em redes cuja localização o Route 53 não identifica, não recebem resposta de DNS. O que fazer?
A) Aumentar o TTL dos registros do Brasil e de Portugal para 24 horas
B) Associar um health check aos registros do Brasil e de Portugal
C) Criar um registro de geolocalização com a localização padrão (Default)
D) Criar um registro de geolocalização para cada país da lista do Route 53

## 121 (marque 1)
Uma empresa atende por `us-east-1` e `eu-west-1`, com roteamento baseado na distância entre usuários e recursos. Ela quer ampliar gradualmente a área geográfica atendida pela Região europeia, sem listar países. O que ajustar?
A) A lista de países do registro da Europa, no roteamento por geolocalização
B) O peso do registro da Europa, no roteamento ponderado
C) O bias do registro da Europa, no roteamento por geoproximidade
D) A lista de blocos CIDR do registro da Europa, no roteamento baseado em IP

## 122 (marque 1)
Um provedor conhece os blocos CIDR dos clientes de uma operadora parceira e quer que só eles recebam o endereço de um ponto de troca específico. Os demais usuários devem receber o endereço comum. O que usar no Route 53?
A) Roteamento por geoproximidade, com um bias alto no ponto de troca
B) Uma zona privada associada à VPC do provedor, com o endereço específico
C) Roteamento multivalor, com um health check por endereço
D) Roteamento baseado em IP, com uma coleção de CIDRs

## 123 (marque 1)
Servidores no data center, conectados à AWS por VPN, precisam resolver nomes de uma zona privada do Route 53 associada à VPC. Consultas enviadas ao endereço `.2` da VPC não recebem resposta. O que configurar?
A) Um inbound endpoint do Resolver e o encaminhamento da zona para ele no DNS local
B) Um outbound endpoint do Resolver e uma regra de encaminhamento para a zona privada
C) Uma rota na tabela da VPN que anuncie o endereço `.2` da VPC ao data center
D) A mudança da zona privada para uma zona pública com o mesmo nome

## 124 (marque 2)
Instâncias em uma VPC precisam resolver nomes do domínio `corp.local`, mantido por servidores DNS do data center acessíveis por Direct Connect. As demais consultas devem continuar no resolvedor da VPC. Quais ações são necessárias? Escolha duas.
A) Alterar o DHCP options set para usar apenas os servidores DNS do data center
B) Criar uma zona privada `corp.local` e copiar os registros do data center
C) Criar um outbound endpoint do Route 53 Resolver em sub-redes da VPC
D) Criar uma regra de encaminhamento para `corp.local` com os IPs dos servidores DNS e associá-la à VPC
E) Criar um inbound endpoint do Route 53 Resolver em sub-redes da VPC

## 125 (marque 1)
Durante uma investigação, a equipe precisa saber quais instâncias de uma VPC consultaram um domínio suspeito nas próximas horas e qual resposta receberam. O que ativar?
A) O registro de consultas do Route 53 Resolver para a VPC
B) O registro de consultas de DNS da zona pública do Route 53
C) Os VPC Flow Logs com todos os campos disponíveis
D) Os eventos de gerenciamento do AWS CloudTrail para o Route 53

## 126 (marque 1)
Um engenheiro tenta ativar o registro de consultas de uma zona pública do Route 53, mas o grupo de logs criado em `sa-east-1` não é aceito como destino. O que fazer?
A) Criar o grupo de logs em `us-east-1`, com uma resource policy para o Route 53
B) Mudar a hosted zone para `sa-east-1` antes de ativar o registro
C) Mudar a zona para privada e associá-la a uma VPC
D) Criar um bucket do S3 em `sa-east-1`, com uma bucket policy para o Route 53

## 127 (marque 2)
Uma zona privada do Route 53 foi criada e associada a uma VPC nova, montada por script. As instâncias não resolvem os registros da zona, embora usem o DHCP options set padrão. Quais atributos da VPC devem estar ativos? Escolha duas.
A) `enableDnsSupport`
B) `assignIpv6AddressOnCreation`
C) `mapPublicIpOnLaunch`
D) `enableDnsHostnames`
E) `enableNetworkAddressUsageMetrics`

## 128 (marque 1)
Um serviço simples roda em seis servidores com IP público, sem balanceador. A equipe quer que o DNS devolva vários endereços por consulta e omita os servidores com falha. Que política do Route 53 usar?
A) Multivalue answer, com um registro e um health check por servidor
B) Failover, com três servidores como primários e três como secundários
C) Simples, com os seis endereços em um único registro
D) Latência, com um registro por servidor na mesma Região

## 129 (marque 1)
A zona `exemplo.com` está na conta central. A equipe de desenvolvimento criou na conta dela a zona pública `dev.exemplo.com`, com registros, mas nenhum nome desse subdomínio é resolvido na internet. O que falta?
A) O compartilhamento da zona `exemplo.com` com a conta de desenvolvimento pelo AWS RAM
B) Um registro CNAME para `dev` na zona `exemplo.com`, apontando para o ID da zona nova
C) Um registro SOA para `dev` na zona `exemplo.com`, com o e-mail da equipe
D) Um registro NS para `dev` na zona `exemplo.com`, com os servidores de nomes da zona nova

## 130 (marque 2)
Uma empresa vai ativar a assinatura DNSSEC em uma zona pública do Route 53, com o domínio registrado em outro registrador. Quais itens são necessários para concluir a configuração? Escolha duas.
A) Um certificado público do ACM para o domínio, emitido na Região `us-east-1`
B) Uma chave simétrica do AWS KMS, com rotação automática, na Região do site
C) Um registro DS na zona pai, informado por meio do registrador do domínio
D) Uma chave assimétrica do AWS KMS, de especificação ECC_NIST_P256, em `us-east-1`
E) Um registro CAA na zona, autorizando a Amazon a assinar as respostas

## 131 (marque 1)
Uma distribuição do CloudFront entrega arquivos de um bucket privado do Amazon S3. Eles devem ser lidos somente por essa distribuição, inclusive quando criptografados com SSE-KMS. O que configurar?
A) URLs pré-assinadas do S3 geradas pela aplicação para cada um dos arquivos entregues
B) Hospedagem de site estático no bucket, com a política restrita aos IPs do CloudFront
C) Origin access identity (OAI) e uma bucket policy que libere a identidade
D) Origin access control (OAC) e uma bucket policy que limite o `aws:SourceArn` à distribuição

## 132 (marque 1)
Um Application Load Balancer público só deveria receber tráfego do CloudFront, mas é atacado direto pelo nome DNS. A equipe quer que ele deixe de ter exposição à internet, sem manter listas de IPs nem cabeçalhos secretos. O que fazer?
A) Restringir o security group do ALB à lista de prefixos gerenciada do CloudFront
B) Mover a aplicação para um ALB interno e usá-lo como VPC origin no CloudFront
C) Associar ao ALB uma web ACL com limite de taxa
D) Exigir no listener do ALB um cabeçalho secreto enviado pelo CloudFront

## 133 (marque 1)
Um catálogo estático é servido pelo CloudFront a partir de um bucket em `us-east-1`, replicado para `us-west-2`. Quando a origem devolve erros 5xx, o CloudFront deve buscar o objeto na outra Região automaticamente. O que configurar?
A) Um origin group com os dois buckets e os códigos de erro que acionam o failover
B) Um registro de failover no Route 53 com o endereço dos dois buckets
C) Uma resposta de erro personalizada que devolva o objeto do segundo bucket
D) Dois comportamentos de cache com o mesmo caminho, um para cada bucket de origem

## 134 (marque 1)
Um jogo on-line usa UDP e roda atrás de Network Load Balancers em duas Regiões. Os clientes corporativos exigem dois endereços IP fixos para liberar no firewall, e a troca de Região deve ser rápida em caso de falha. O que usar?
A) Route 53 com roteamento por latência para os NLBs
B) Elastic IPs nos NLBs de cada Região, publicados em um registro multivalor
C) AWS Global Accelerator com os NLBs como endpoints
D) Amazon CloudFront com os NLBs como origens

## 135 (marque 1)
Uma aplicação usa o AWS Global Accelerator com endpoint groups em duas Regiões. Para uma manutenção, a equipe quer reduzir aos poucos todo o tráfego que seria direcionado a uma das Regiões. O que ajustar?
A) A afinidade de cliente do listener, de nenhuma para IP de origem
B) O intervalo do health check do endpoint group da Região
C) O traffic dial do endpoint group da Região
D) O peso de um dos endpoints da Região

## 136 (marque 1)
Uma distribuição do CloudFront recebe milhões de requisições. A equipe quer reescrever a URL, trocando `/pasta/` por `/pasta/index.html`, na borda, com o menor custo e latência abaixo de um milissegundo. Não há chamadas de rede. O que usar?
A) Uma função do AWS Lambda atrás de um Application Load Balancer usado como origem
B) Lambda@Edge no evento origin response
C) CloudFront Functions no evento viewer request
D) Lambda@Edge no evento viewer request, com o máximo de memória permitido

## 137 (marque 1)
Um site atrás do CloudFront precisa enviar em todas as respostas os cabeçalhos `Strict-Transport-Security` e `X-Content-Type-Options`. A origem é um bucket do S3, e a equipe não quer escrever código. O que configurar?
A) Uma cache policy que inclua os dois cabeçalhos na chave de cache
B) Uma response headers policy no comportamento de cache
C) Uma origin request policy no comportamento de cache
D) Metadados de usuário nos objetos do bucket, com o nome dos dois cabeçalhos

## 138 (marque 1)
Uma distribuição do CloudFront com a price class que usa todos os pontos de presença atende quase só usuários do Brasil, dos Estados Unidos e da Europa. A empresa aceita latência maior para o restante. Que mudança reduz o custo sem abrir mão dos pontos de presença da América do Sul?
A) Mudar para a Price Class 100, que cobre os três mercados atendidos pela empresa
B) Manter a price class e ativar a restrição geográfica para os demais países
C) Mudar para a Price Class 200, que cobre todos os continentes com desconto
D) Manter a price class atual e aumentar a taxa de acerto do cache

## 139 (marque 1)
Um servidor web em uma sub-rede pública não responde aos clientes. O security group libera a porta 443 de entrada. A network ACL permite a entrada na 443 e, na saída, somente a porta 443. O que corrigir?
A) Permitir na network ACL a entrada e a saída na porta 80
B) Permitir na network ACL a saída para as portas 1024 a 65535
C) Permitir no security group a saída para as portas 1024 a 65535
D) Permitir na network ACL a entrada nas portas 1024 a 65535

## 140 (marque 1)
Os VPC Flow Logs da interface de uma instância mostram ACCEPT para a requisição que chega de `203.0.113.12` e REJECT para a resposta que sai para o mesmo endereço. O que explica esse par de registros?
A) Falta uma regra de saída no security group da instância
B) Falta na tabela de rotas da sub-rede uma rota de volta para o internet gateway
C) Uma regra de saída da network ACL da sub-rede bloqueia a resposta
D) Falta uma regra de entrada no security group da instância

## 141 (marque 1)
Uma instância não consegue conectar a um banco em outra VPC, ligada por transit gateway. Há várias tabelas de rotas, ACLs e security groups no caminho. O engenheiro quer saber qual componente bloqueia, sem enviar pacotes nem entrar nas instâncias. O que usar?
A) Os VPC Flow Logs nas duas interfaces, com uma consulta por REJECT
B) O Traffic Mirroring na interface de origem, com um analisador de pacotes
C) O Network Access Analyzer, com um escopo de acesso para a VPC do banco
D) O Reachability Analyzer, entre a interface de origem e a do banco

## 142 (marque 1)
Uma VPC nova foi anexada a um transit gateway. A tabela de rotas do transit gateway já mostra os CIDRs de todas as VPCs, propagados, e os security groups estão corretos. Mesmo assim, instâncias da VPC nova não alcançam as demais. Qual é a causa provável?
A) As VPCs precisam também de um peering entre si para trocar tráfego pelo transit gateway
B) As tabelas de rotas das sub-redes não têm rota para o transit gateway
C) O transit gateway só encaminha tráfego entre VPCs de contas diferentes
D) A VPC nova precisa de um internet gateway

## 143 (marque 1)
Uma VPC tem sub-redes em três zonas de disponibilidade e um anexo de transit gateway criado com sub-redes de apenas duas delas. As tabelas de rotas são iguais nas três zonas. Só as instâncias da terceira zona não alcançam o transit gateway. O que fazer?
A) Criar um segundo anexo da mesma VPC no mesmo transit gateway, só para a terceira zona
B) Ativar o modo appliance no anexo da VPC
C) Adicionar ao anexo da VPC uma sub-rede da terceira zona
D) Ativar a propagação de rotas do anexo na tabela do transit gateway

## 144 (marque 2)
Instâncias privadas abrem dezenas de milhares de conexões simultâneas para a mesma API externa, no mesmo IP e porta. Algumas falham, e a métrica `ErrorPortAllocation` do NAT gateway está acima de zero. Quais ações resolvem? Escolha duas.
A) Aumentar o tempo limite de conexões ociosas do NAT gateway
B) Associar um security group ao NAT gateway com a porta da API liberada
C) Reutilizar conexões na aplicação, com keep-alive ou pool
D) Associar endereços IPv4 secundários ao NAT gateway
E) Aumentar o tamanho da instância que hospeda o NAT gateway

## 145 (marque 1)
Usuários recebem erro 504 de um Application Load Balancer em relatórios demorados. Nos logs de acesso, essas linhas têm `elb_status_code` 504, `target_status_code` igual a `-` e `target_processing_time` igual a -1. Os destinos estão íntegros, e a aplicação leva 90 segundos no relatório. O que ajustar?
A) O tempo limite do health check do target group
B) A duração da stickiness do target group para 90 segundos
C) O idle timeout do balanceador para mais de 90 segundos
D) O tempo de deregistration delay do target group para 90 segundos

## 146 (marque 1)
Clientes recebem erros 502 esporádicos de um Application Load Balancer. Os logs de acesso mostram `elb_status_code` 502 e `target_status_code` igual a `-`. O servidor web dos destinos fecha conexões ociosas após 5 segundos, e o idle timeout do ALB é de 60 segundos. Qual é a correção?
A) Reduzir o keep-alive do servidor web para 1 segundo
B) Configurar no servidor web um keep-alive maior que o idle timeout do ALB
C) Trocar a política de segurança TLS do listener HTTPS por uma versão mais recente
D) Aumentar o número de destinos registrados no target group

## 147 (marque 1)
Depois da ativação de uma web ACL, um cliente legítimo passou a receber 403 ao enviar um formulário. A equipe precisa saber exatamente qual regra bloqueou essas requisições. Onde procurar?
A) Na métrica `BlockedRequests` da web ACL no CloudWatch
B) No campo `elb_status_code` dos logs de acesso do balanceador
C) No histórico de eventos do AWS CloudTrail, filtrando pelo nome da web ACL
D) No campo `terminatingRuleId` dos logs da web ACL

## 148 (marque 1)
Ao ativar o log de uma web ACL do AWS WAF, o grupo `logs-waf-loja`, do CloudWatch Logs, não aparece na lista de destinos. O grupo está na mesma conta e Região. Qual é o motivo?
A) O nome do grupo precisa começar com `aws-waf-logs-`
B) O grupo precisa estar criptografado com uma chave gerenciada pelo cliente
C) O grupo precisa ter um período de retenção definido
D) O WAF só envia logs para o Amazon S3, e não para o CloudWatch Logs

## 149 (marque 1)
A equipe publicou uma versão corrigida de `/css/site.css` no S3 com o mesmo nome. Alguns usuários do CloudFront ainda recebem a versão antiga, e o TTL é de 24 horas. O que corrige isso agora?
A) Ativar o versionamento do bucket e publicar o arquivo outra vez
B) Criar uma invalidação para `site.css`, sem a pasta
C) Criar uma invalidação para `/css/site.css`
D) Reduzir o TTL padrão do comportamento de cache para 60 segundos

## 150 (marque 1)
A cada deploy, uma equipe invalida centenas de arquivos JavaScript no CloudFront, e parte dos usuários ainda mistura arquivos novos e antigos por causa do cache do navegador. Qual prática elimina os dois problemas?
A) Publicar cada versão com um nome de arquivo diferente, como `app.3f9a.js`
B) Invalidar `/*` ao final de cada deploy, em vez de listar os arquivos
C) Definir o TTL mínimo do comportamento de cache como zero
D) Ativar o Origin Shield na distribuição para unificar as versões

## 151 (marque 1)
A taxa de acerto do CloudFront é quase zero para as imagens geradas por uma aplicação. O comportamento usa a política gerenciada `CachingOptimized`, e os logs mostram sempre Miss para a mesma URL. O que verificar primeiro?
A) Se os clientes enviam cookies de sessão diferentes nas requisições das imagens
B) Se a origem envia `Cache-Control: no-store` ou `private` nas respostas
C) Se a distribuição usa HTTP/2 ou HTTP/3 com os navegadores
D) Se a compressão está ativada no comportamento

## 152 (marque 1)
Depois de uma falha na origem de 3 minutos, usuários do CloudFront ainda viram páginas de erro 500 por mais 10 minutos, embora a origem já estivesse normal. A origem não envia cabeçalhos de cache nos erros. O que ajustar?
A) O tempo limite de resposta da origem
B) O Error Caching Minimum TTL do código 500, que está alto demais
C) O TTL máximo da política de cache do comportamento, que está baixo demais
D) O número de tentativas de conexão com a origem na distribuição

## 153 (marque 2)
Uma distribuição do CloudFront passou a devolver 502 depois da troca do certificado no servidor de origem, acessado por HTTPS em `origem.exemplo.com`. O acesso direto pelo navegador da equipe exibe aviso de certificado. Quais condições na origem explicam o erro? Escolha duas.
A) O nome do certificado não corresponde ao domínio da origem
B) O certificado tem validade menor que um ano
C) O certificado usa uma chave RSA de 2048 bits
D) O certificado é autoassinado
E) O certificado não foi importado para o ACM em `us-east-1`

## 154 (marque 1)
Um site no S3 é servido pelo CloudFront com OAC. Ao pedir um arquivo que não existe, o usuário recebe 403, e a equipe esperava 404. A bucket policy só permite `s3:GetObject` à distribuição. O que explica isso?
A) O Block Public Access do bucket impede respostas 404
B) O CloudFront troca todo 404 da origem por 403 quando o OAC está ativo
C) A distribuição perdeu o OAC, e o S3 recusa todas as requisições
D) Sem `s3:ListBucket`, o S3 responde 403 para chaves inexistentes

## 155 (marque 1)
Uma conexão AWS Site-to-Site VPN cai e volta várias vezes por dia. A equipe precisa ver as mensagens de negociação IKE, de estabelecimento do IPsec e de DPD do lado da AWS. O que fazer?
A) Ativar os logs da VPN nos túneis, com envio ao CloudWatch Logs
B) Ativar os VPC Flow Logs nas sub-redes que usam a VPN
C) Criar um alarme para a métrica `TunnelState`
D) Consultar no CloudTrail os eventos da conexão VPN nos horários das quedas

## 156 (marque 1)
Uma VPN Site-to-Site está com o túnel ativo e usa rotas estáticas em um virtual private gateway. Servidores locais enviam pacotes, mas instâncias da VPC não respondem. As regras dos security groups estão corretas. O que verificar?
A) Se o customer gateway usa um ASN diferente do usado pela AWS
B) Se a VPC tem um internet gateway anexado
C) Se a tabela de rotas da sub-rede tem rota para a rede local pelo virtual private gateway
D) Se a sub-rede tem um NAT gateway na mesma zona do túnel

## 157 (marque 2)
Uma conexão do AWS Direct Connect aparece como disponível, mas a interface virtual privada continua com estado `down`. A luz e a camada física estão corretas. Quais itens conferir no roteador local? Escolha duas.
A) O ASN e a chave de autenticação do BGP
B) As regras de entrada dos security groups da VPC
C) O roteador indicado no DHCP options set da VPC
D) A VLAN configurada na subinterface
E) A chave pré-compartilhada do IPsec

## 158 (marque 1)
Uma aplicação perdeu o acesso ao AWS Secrets Manager depois da criação de um interface endpoint com DNS privado. O nome do serviço agora resolve para um IP da VPC, e a conexão expira por tempo. O que verificar primeiro?
A) Se a tabela de rotas da sub-rede tem uma rota para o endpoint
B) Se a função do IAM da aplicação foi alterada
C) Se a política do endpoint permite a ação `secretsmanager:GetSecretValue`
D) Se o security group do endpoint aceita a porta 443 a partir da aplicação

## 159 (marque 1)
Entre a AWS e o data center, por VPN, conexões pequenas funcionam, mas transferências de arquivos grandes travam. Um `ping` com pacotes de 1500 bytes e o bit de não fragmentar falha sem nenhuma mensagem de volta. Qual é a causa provável?
A) Pacotes maiores que o MTU do túnel são descartados, e o ICMP de aviso está bloqueado
B) O security group não tem regra para as portas efêmeras das transferências
C) A rota da rede local está duplicada na tabela de rotas da VPC
D) O túnel da VPN está saturado, e a AWS descarta primeiro as conexões mais longas

## 160 (marque 1)
Uma empresa quer medir continuamente latência e perda de pacotes entre sub-redes da AWS e servidores no data center, ligados por Direct Connect. Ela não quer instalar agentes e quer alarmes no CloudWatch. O que configurar?
A) Network Flow Monitor, com agentes nas instâncias das sub-redes
B) Network Synthetic Monitor, com probes das sub-redes para os IPs locais
C) Internet Monitor, com a VPC adicionada como recurso monitorado
D) Synthetics canaries, com um script de navegador para o data center

## 161 (marque 1)
Instâncias do EC2 têm lentidão intermitente ao falar entre si e com o Amazon S3. A equipe quer saber, com base no tráfego TCP real, se há retransmissões e se o problema está na rede da AWS ou na carga. O que usar?
A) Network Flow Monitor, com o agente instalado nas instâncias
B) Internet Monitor, com a VPC como recurso
C) Network Synthetic Monitor, com probes entre as sub-redes
D) VPC Flow Logs, com agregação de um minuto

## 162 (marque 1)
Clientes de algumas cidades reclamam de lentidão em um site hospedado na AWS. A equipe suspeita de um provedor de internet e quer ver quais cidades e redes (ASNs) são afetadas, sem alterar o site. O que usar?
A) CloudWatch Internet Monitor, com os recursos da aplicação no monitor
B) Logs de acesso do balanceador, agrupados por IP de cliente
C) CloudWatch RUM, com o trecho de código adicionado às páginas
D) Reachability Analyzer, com análise do internet gateway até o balanceador

## 163 (marque 1)
Tarefas do Amazon ECS no Fargate iniciam, mas o Application Load Balancer marca todas como não íntegras, com conexão recusada na porta 8080. O security group está correto. Os logs do contêiner mostram `Listening on 127.0.0.1:8080`. Qual é a correção?
A) Aumentar o período de carência do health check do serviço para dez minutos
B) Trocar o tipo de destino do target group de `ip` para `instance`
C) Fazer a aplicação escutar em `0.0.0.0:8080`
D) Liberar a porta 8080 na network ACL da sub-rede

## 164 (marque 1)
Os VPC Flow Logs de um NAT gateway, no formato padrão, mostram o IP do próprio NAT como destino do tráfego vindo das sub-redes. A equipe quer descobrir quais instâncias mais enviam dados e para quais IPs externos. O que fazer?
A) Reduzir a agregação do flow log atual de 10 para 1 minuto
B) Usar o Cost Explorer agrupado por tipo de uso, com granularidade por hora
C) Criar um flow log com `pkt-srcaddr` e `pkt-dstaddr` e agrupar os bytes por esses campos
D) Criar um flow log com `tcp-flags` e agrupar os bytes por tipo de conexão

## 165 (marque 1)
Uma rota criada para um VPC peering aparece com estado `blackhole` na tabela de rotas, e a comunicação entre as VPCs parou. O que esse estado indica?
A) O peering aguarda a ativação da resolução de DNS
B) O security group da outra VPC está bloqueando o tráfego da rota
C) O peering que era o destino da rota não existe mais
D) O CIDR da rota se sobrepõe ao de outra rota mais específica