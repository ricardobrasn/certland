## 1 (marque 1)
Um sistema de leilões publica a latência dos lances uma vez por minuto, e picos de 15 segundos passam despercebidos. A equipe quer um alarme avaliado a cada 10 segundos. O que é necessário?
A) Enviar dez valores por minuto com a resolução padrão e reduzir o período do alarme
B) Publicar a métrica com `StorageResolution` igual a 1 e criar um alarme com período de 10 segundos
C) Ativar o monitoramento detalhado das instâncias e criar um alarme com período de 10 segundos
D) Manter a métrica padrão e criar um alarme de 1 minuto com a estatística `Maximum`

## 2 (marque 1)
Uma empresa usa uma plataforma de observabilidade externa que consulta a API do CloudWatch a cada poucos minutos. Os dados chegam atrasados e as chamadas são limitadas. A empresa quer envio contínuo, com baixa latência e sem manter código. O que usar?
A) Uma função Lambda agendada a cada minuto que chama `GetMetricData` e envia os dados à plataforma
B) Um filtro de assinatura em todos os grupos de logs, com destino na plataforma externa
C) Um painel compartilhado do CloudWatch incorporado à plataforma externa
D) Um metric stream do CloudWatch ligado ao Data Firehose, com destino na plataforma externa

## 3 (marque 1)
Funções Lambda muito acionadas chamam `PutMetricData` de forma síncrona para registrar métricas de negócio. A chamada aumenta a duração e às vezes sofre limitação. A equipe quer as mesmas métricas, com os detalhes de cada execução consultáveis em log. O que fazer?
A) Mover as chamadas de `PutMetricData` para uma extensão do Lambda com novas tentativas
B) Gravar os dados no log no formato de métrica incorporada (EMF)
C) Ativar o Lambda Insights em todas as funções da conta
D) Aumentar a memória das funções para que a chamada termine antes

## 4 (marque 1)
Um grupo de logs com um único fluxo de altíssimo volume tem filtro de assinatura para um Kinesis Data Streams de 20 shards. A métrica `DeliveryThrottling` sobe, mas só um shard está saturado. O que corrige com menor esforço?
A) Dobrar a quantidade de shards do fluxo de dados e manter a distribuição atual
B) Recriar o filtro de assinatura com `distribution` definido como `Random`
C) Trocar a chave KMS do fluxo por uma chave gerenciada pela AWS
D) Ativar o enhanced fan-out para os consumidores do fluxo de dados

## 5 (marque 1)
Para economizar, uma equipe criou um grupo de logs na classe Essentials, antes chamada Infrequent Access. Agora precisa de filtros de métrica e de Live Tail sobre os novos eventos desse sistema. O que fazer?
A) Aumentar a retenção do grupo atual e indexar os campos usados
B) Criar outro grupo na classe Standard e apontar a aplicação para ele
C) Alterar a classe do grupo atual para Standard nas configurações do grupo de logs
D) Criar no grupo atual um filtro de assinatura que envie os eventos a uma função Lambda

## 6 (marque 2)
Uma frota de 600 instâncias EC2, já gerenciadas pelo Systems Manager, precisa do agente do CloudWatch com a mesma configuração, inclusive nas instâncias futuras com a tag `app=loja`. Não é permitido gerar novas AMIs. Quais ações compõem a solução? Escolha duas.
A) Gravar o arquivo de configuração na descrição da tag `app` de cada instância
B) Executar o Run Command uma vez, tendo como alvo a lista de IDs atuais
C) Ativar o monitoramento detalhado no template de lançamento da frota
D) Salvar o arquivo de configuração do agente no Parameter Store
E) Criar associações do State Manager por tag que instalem e configurem o agente

## 7 (marque 1)
Uma organização tem logs no CloudWatch Logs em 80 contas e três Regiões. A auditoria quer os eventos copiados para uma única conta e Região e consultáveis no Logs Insights, com novas contas incluídas sem código e sem manter fluxos de entrega. O que usar?
A) Uma regra de centralização do CloudWatch Logs aplicada à organização
B) Um filtro de assinatura por grupo para o Data Firehose, com entrega no S3 da auditoria
C) A observabilidade entre contas do CloudWatch, com uma conta de monitoramento por Região
D) Uma tarefa de exportação diária de cada grupo de logs para um bucket S3 central

## 8 (marque 2)
Uma equipe de operações quer ver, em uma conta de monitoramento, métricas, logs e traces de todas as contas de uma OU na mesma Região, sem copiar dados e sem trocar de conta. Contas novas devem entrar automaticamente. Quais ações são necessárias? Escolha duas.
A) Implantar os vínculos nas contas da OU com StackSets e implantação automática
B) Configurar um coletor (sink) na conta de monitoramento, aceitando a organização ou a OU
C) Criar em cada conta um metric stream apontado para a conta de monitoramento
D) Criar usuários do IAM na conta de monitoramento com as chaves de cada conta
E) Peering de VPC entre a conta de monitoramento e todas as contas da OU

## 9 (marque 1)
Uma aplicação legada às vezes registra números de cartão e e-mails no CloudWatch Logs. Os desenvolvedores precisam continuar lendo os logs, mas só o time de segurança pode ver esses valores. O código não pode mudar. O que fazer?
A) Criar um filtro de métrica que conte os cartões e remova o trecho do evento
B) Aplicar uma política de proteção de dados ao grupo e dar `logs:Unmask` só à segurança
C) Criptografar o grupo com uma chave KMS cujo uso seja permitido só ao time de segurança
D) Ativar o Amazon Macie no grupo de logs para ocultar os valores

## 10 (marque 1)
Em instâncias Linux com vários serviços, a equipe precisa saber quanta memória e CPU cada processo do `nginx` consome, com alarme quando o número de processos chegar a zero. O agente do CloudWatch já está instalado. O que configurar?
A) O plugin `procstat` do agente, filtrando pelo nome do executável
B) A seção `mem` do agente, com intervalo de coleta de um segundo
C) O monitoramento detalhado do EC2, com alarme na métrica `CPUUtilization`
D) A coleta do arquivo de acesso do `nginx`, com um filtro de métrica por linha

## 11 (marque 2)
Instâncias em sub-redes sem rota para a internet precisam enviar logs e métricas personalizadas pelo agente do CloudWatch. O papel do IAM está correto, mas o agente registra tempo esgotado. Quais recursos criar na VPC? Escolha duas.
A) Um endpoint de interface para o serviço `monitoring`
B) Um endpoint de interface para o serviço `cloudtrail`
C) Um endpoint de gateway para o CloudWatch
D) Um endpoint de interface para o serviço `events`
E) Um endpoint de interface para o serviço `logs`

## 12 (marque 1)
Ao associar uma chave KMS gerenciada pelo cliente a um grupo de logs, `associate-kms-key` falha, dizendo que a chave não existe ou não pode ser usada. O administrador tem acesso total ao KMS e ao CloudWatch Logs. Qual é a correção?
A) Adicionar `kms:Decrypt` à política do IAM do administrador que executa o comando
B) Permitir na política da chave que o serviço de logs da Região a utilize
C) Esvaziar o grupo de logs antes de fazer a associação da chave
D) Trocar a chave por outra assimétrica, do tipo assinatura e verificação

## 13 (marque 1)
Tarefas do ECS no Fargate precisam enviar logs de erro ao CloudWatch Logs e todos os logs ao S3, via Data Firehose, com campos adicionados a cada registro. A imagem da aplicação não pode mudar. O que usar?
A) O ECS Exec, com um script que copia os arquivos de log periodicamente
B) O FireLens, com um contêiner Fluent Bit como roteador de logs na tarefa
C) O driver `awslogs`, com dois grupos de logs declarados no mesmo contêiner
D) O agente do CloudWatch instalado nas instâncias que hospedam as tarefas

## 14 (marque 1)
Durante uma falha de rede até o CloudWatch Logs, contêineres do ECS que usam o driver `awslogs` com `mode` igual a `blocking` pararam de responder às requisições. Perder alguns logs é aceitável; indisponibilidade, não. O que alterar?
A) Mudar `mode` para `non-blocking` e ajustar `max-buffer-size`
B) Aumentar a CPU da tarefa e manter o modo de envio atual do driver
C) Definir `awslogs-create-group` como verdadeiro na definição de tarefa
D) Aumentar a retenção do grupo de logs e a cota de ingestão da conta

## 15 (marque 1)
Eventos JSON chegam ao S3 pelo Data Firehose e são consultados no Athena. O custo por consulta cresceu, porque cada análise lê poucas colunas, mas varre arquivos inteiros. A equipe não quer criar tarefas de ETL. O que fazer?
A) Comprimir os arquivos JSON com GZIP no Firehose, mantendo o esquema atual da tabela
B) Ativar no Firehose a conversão de formato para Parquet, com esquema no Glue Data Catalog
C) Mover os objetos para a classe S3 Glacier Flexible Retrieval após um dia
D) Diminuir o intervalo de buffer do Firehose para gerar arquivos menores

## 16 (marque 1)
Um serviço agrega localmente a latência de milhares de requisições e envia ao CloudWatch, a cada minuto, um conjunto estatístico com mínimo, máximo, soma e contagem. O painel não exibe o p99. Qual é a causa?
A) Percentis precisam dos valores brutos, ausentes em um conjunto estatístico
B) Percentis exigem que a métrica seja publicada em alta resolução, de 1 segundo
C) Percentis exigem um alarme de detecção de anomalias ativo na mesma métrica
D) Percentis só estão disponíveis em métricas publicadas pelos próprios serviços da AWS

## 17 (marque 1)
Um banco no Amazon RDS mostra CPU alta no CloudWatch. A equipe precisa ver, com granularidade de segundos, quais processos do sistema operacional consomem CPU e memória. O que ativar?
A) O log de consultas lentas do banco, publicado no CloudWatch Logs
B) O Enhanced Monitoring da instância de banco de dados
C) As notificações de eventos do RDS para um tópico do SNS
D) O agente do CloudWatch, instalado por Run Command no servidor do banco

## 18 (marque 1)
Um filtro de métrica conta falhas de login. O alarme passa a maior parte do tempo em `INSUFFICIENT_DATA`, pois o grupo recebe muitos logs, mas quase nenhum corresponde ao filtro. A equipe quer que a métrica registre zero nesses períodos. O que ajustar?
A) Definir o valor padrão da métrica como 0 no filtro, sem usar dimensões
B) Reduzir a retenção do grupo de logs para que o filtro processe menos eventos
C) Adicionar o usuário como dimensão da métrica, para criar mais séries de dados
D) Trocar a estatística do alarme de `Sum` para `SampleCount`

## 19 (marque 1)
Um job grava a métrica `Heartbeat` igual a 1 a cada cinco minutos. Quando o servidor do job trava, nada é publicado e o alarme `Heartbeat < 1` nunca dispara. O que corrigir?
A) Configurar o alarme para tratar dados ausentes como `ignore`
B) Aumentar a quantidade de períodos de avaliação do alarme para doze
C) Configurar o alarme para tratar dados ausentes como `breaching`
D) Configurar o alarme para tratar dados ausentes como `notBreaching`

## 20 (marque 1)
A latência de uma API oscila: alarmes de um ponto geram ruído, e alarmes de cinco pontos seguidos não disparam, porque sempre há um minuto normal no meio. A equipe quer avisar quando a maioria dos últimos cinco minutos estiver ruim. O que configurar?
A) Três pontos de dados para alarmar em cinco períodos de avaliação
B) Cinco pontos de dados para alarmar em cinco períodos de avaliação
C) Um ponto de dados para alarmar em um período de cinco minutos com `Maximum`
D) Um alarme composto com cinco alarmes idênticos ligados por `AND`

## 21 (marque 1)
Um alarme dispara quando uma função Lambda tem mais de 50 erros por minuto. Em horários de pico isso é aceitável; de madrugada, 20 erros já são graves. A equipe quer alertar quando mais de 2% das invocações falharem, sem alterar o código. O que fazer?
A) Criar um alarme com expressão matemática que divida `Errors` por `Invocations`
B) Criar dois alarmes sobre `Errors`, com limites diferentes, e alterná-los por horário
C) Criar um alarme sobre `Throttles`, com a estatística `Average` por minuto
D) Publicar a taxa de erros de dentro da função com `PutMetricData`

## 22 (marque 1)
Clientes de uma aplicação atrás de um ALB recebem erros 5xx. `HTTPCode_ELB_5XX_Count` está alta, enquanto `HTTPCode_Target_5XX_Count` está em zero e os logs da aplicação não mostram erros. O que isso indica?
A) As respostas de erro vêm de regras do AWS WAF que bloqueiam os clientes
B) As respostas de erro vêm de clientes que enviam requisições malformadas
C) As respostas de erro são geradas pela aplicação, que está com exceções não tratadas
D) As respostas de erro são geradas pelo próprio balanceador

## 23 (marque 1)
Um serviço de alto volume está instrumentado com o X-Ray, e o custo dos traces é alto. A equipe quer registrar todas as chamadas a `/pagamento` e apenas 1% de `/saude`, podendo mudar os valores sem nova implantação. O que fazer?
A) Reduzir o tempo de retenção dos traces no console do X-Ray
B) Criar regras de amostragem no X-Ray, uma para cada caminho de URL
C) Criar grupos do X-Ray com expressões de filtro para cada caminho de URL
D) Definir as taxas em um arquivo JSON local, empacotado com a aplicação

## 24 (marque 1)
Objetos sumiram de um bucket S3 crítico. A conta tem uma trilha do CloudTrail com eventos de gerenciamento, mas nela não há nenhuma chamada `DeleteObject`. Como garantir que futuras exclusões identifiquem o autor, com custo controlado?
A) Ativar o S3 Inventory diário no bucket e comparar os relatórios
B) Registrar eventos de gerenciamento também em modo de leitura, em todas as Regiões
C) Ativar o CloudTrail Insights na trilha existente para operações de escrita
D) Registrar eventos de dados de escrita do S3, com seletor avançado limitado ao bucket

## 25 (marque 1)
A segurança quer ser avisada quando o volume de chamadas de escrita na API de uma conta fugir muito do padrão habitual, como uma rajada de `RunInstances`. Não há um limite fixo conhecido, e a equipe não quer manter análises próprias. O que ativar?
A) O AWS Config, com registro contínuo de todos os tipos de recurso da conta
B) Os eventos de dados do CloudTrail, para todas as funções e buckets da conta
C) Uma consulta agendada do Athena que lista as chamadas do último dia
D) O CloudTrail Insights, na trilha que registra os eventos de gerenciamento

## 26 (marque 1)
Logs de acesso do ALB, com anos de histórico no S3, são consultados no Athena por dia. As partições seguem o padrão `ano/mes/dia`, mas alguém precisa adicioná-las diariamente, e as consultas falham quando isso é esquecido. Como eliminar essa tarefa?
A) Agendar o comando `MSCK REPAIR TABLE` para ser executado a cada consulta
B) Configurar projeção de partições nas propriedades da tabela
C) Remover as partições da tabela e filtrar os dados pela coluna de data
D) Mover os logs para um único prefixo com arquivos maiores

## 27 (marque 1)
Os logs de uma API no CloudWatch Logs são JSON e têm os campos `rota` e `duracao`. Durante um incidente, o engenheiro precisa do p95 da duração por rota, em blocos de cinco minutos, na última hora. Qual é a forma mais rápida?
A) O Live Tail, com um padrão de filtro para cada rota da API
B) Logs Insights, com `stats pct(duracao, 95) by rota, bin(5m)`
C) Uma exportação do grupo para o S3, seguida de uma consulta no Athena
D) Um filtro de métrica sobre `duracao`, com a rota como dimensão

## 28 (marque 1)
Uma API pública sofre picos de erro causados por poucos clientes entre dezenas de milhares. A equipe quer acompanhar continuamente os dez endereços IP que mais geram erros, a partir dos logs no CloudWatch, sem criar uma métrica por cliente. O que usar?
A) Um filtro de métrica no grupo de logs, com o IP do cliente como dimensão
B) Um alarme de detecção de anomalias sobre o total de erros da API
C) Uma regra do CloudWatch Contributor Insights, com o IP como chave
D) Um mapa de serviços do X-Ray, agrupado pelo código de resposta

## 29 (marque 2)
Um security group de produção teve regras alteradas em algum momento do último mês. O auditor quer ver como estavam as regras antes e depois e quem fez a mudança. O AWS Config e uma trilha do CloudTrail estão ativos. Quais ações respondem às perguntas? Escolha duas.
A) Abrir a linha do tempo do recurso no AWS Config e comparar os itens de configuração
B) Consultar os VPC Flow Logs das interfaces associadas ao security group
C) Verificar o relatório de credenciais do IAM referente ao período
D) Localizar no CloudTrail o evento `AuthorizeSecurityGroupIngress` do mesmo horário
E) Executar uma análise de caminho no VPC Reachability Analyzer

## 30 (marque 1)
Um cluster do Amazon EKS só tem métricas dos nós EC2. A equipe quer CPU, memória, reinícios de contêineres e problemas do plano de controle no CloudWatch, com painéis prontos e pouca manutenção. O que fazer?
A) Ativar o monitoramento detalhado do EC2 em todos os grupos de nós
B) Criar um servidor do Prometheus em uma instância EC2 com painéis próprios
C) Ativar os logs do plano de controle do cluster e criar filtros de métrica
D) Instalar o complemento Amazon CloudWatch Observability no cluster

## 31 (marque 1)
O Amazon Inspector não examina parte das instâncias EC2, porque nelas o SSM Agent não pode ser instalado por exigência do fornecedor. A empresa quer detectar vulnerabilidades de pacotes também nessas instâncias, sem trocar de ferramenta. O que fazer?
A) Aumentar a frequência das varreduras baseadas em agente do Inspector
B) Ativar a varredura de imagens do Inspector no Amazon ECR
C) Ativar o modo de varredura híbrido do Inspector para o EC2
D) Criar regras de acessibilidade de rede para as portas dessas instâncias

## 32 (marque 1)
As métricas do servidor estão normais, mas usuários reclamam que as páginas demoram em certos navegadores e países. A equipe quer medir o tempo de carregamento e os erros de JavaScript nas sessões reais. O que usar?
A) CloudWatch Synthetics, com canários executados a cada minuto
B) AWS X-Ray, com traces de todas as chamadas do backend
C) Logs padrão do CloudFront, com consultas no Athena por país
D) CloudWatch RUM, com o cliente web adicionado às páginas

## 33 (marque 1)
Uma fila SQS tem tamanho que varia de centenas a milhões de mensagens sem que isso seja um problema. O contrato exige que nenhuma mensagem espere mais de dez minutos. Qual métrica deve ter o alarme?
A) `ApproximateNumberOfMessagesVisible`
B) `ApproximateAgeOfOldestMessage`
C) `ApproximateNumberOfMessagesNotVisible`
D) `NumberOfMessagesSent`

## 34 (marque 1)
Após cada versão, surgem mensagens de erro novas que nenhum filtro cadastrado reconhece. A equipe quer que o CloudWatch aponte padrões de log inéditos ou com frequência incomum, sem definir expressões antes. O que ativar?
A) Um filtro de assinatura que envie todos os eventos ao time por e-mail
B) Um detector de anomalias de logs no grupo da aplicação
C) Um filtro de métrica com o termo `ERROR` e um alarme sobre a contagem
D) Uma banda de detecção de anomalias sobre a métrica `IncomingLogEvents`

## 35 (marque 1)
Uma equipe tem objetivo de 99,9% de disponibilidade em 30 dias para um serviço. Ela quer ser acionada quando o orçamento de erro estiver sendo consumido rápido demais, sem alertar por falhas isoladas. O que configurar?
A) Um alarme na métrica de erros do serviço com limite de um erro por minuto
B) Um SLO no Application Signals com alarme de taxa de consumo
C) Um alarme na disponibilidade média medida ao longo dos 30 dias
D) Um painel com o total de erros do mês, revisado na reunião semanal da equipe

## 36 (marque 1)
Sensores enviam milhares de eventos por segundo a um Kinesis Data Streams. É preciso calcular a média por equipamento em janelas deslizantes de 30 segundos e alertar em segundos, com estado mantido após falhas e sem gerenciar servidores. O que usar?
A) Amazon Data Firehose com entrega no S3 e consultas do Athena
B) Amazon Managed Service for Apache Flink
C) Amazon Quick Sight conectado diretamente ao fluxo de dados
D) Um cluster do Amazon EMR com tarefas do Spark em lote a cada hora

## 37 (marque 2)
Um cluster do ECS usa um provedor de capacidade ligado a um grupo do Auto Scaling. Ao reduzir a escala, instâncias com tarefas longas em execução são encerradas. O objetivo é que só instâncias sem tarefas sejam removidas. Quais configurações são necessárias? Escolha duas.
A) Ativar a proteção contra redução de escala no grupo do Auto Scaling
B) Definir `targetCapacity` como 50 no provedor de capacidade
C) Ativar a proteção contra término da API do EC2 em cada instância
D) Trocar a estratégia de alocação das tarefas para `spread` por zona
E) Ativar a proteção gerenciada contra término no provedor de capacidade

## 38 (marque 1)
Uma tabela do DynamoDB em modo provisionado tem Auto Scaling, mas gravações são limitadas em horários de pico. A capacidade de escrita da tabela está em 40% de uso. O índice secundário global foi criado com capacidade fixa baixa. O que corrige a causa?
A) Ativar o DynamoDB Accelerator (DAX) na frente da tabela e do índice secundário
B) Aumentar a capacidade mínima de escrita do Auto Scaling da tabela
C) Configurar o Auto Scaling também para a capacidade de escrita do índice
D) Trocar as leituras do índice por leituras eventualmente consistentes

## 39 (marque 1)
Um banco RDS para PostgreSQL ficou sem espaço em um feriado e parou. O crescimento é gradual, mas imprevisível, e a empresa quer que isso não se repita, com um teto de custo e sem escrever automação. O que fazer?
A) Alocar desde já o maior volume permitido para a instância
B) Ativar o escalonamento automático de armazenamento com um limite máximo
C) Criar uma réplica de leitura com um volume maior que o da instância principal
D) Criar um alarme de `FreeStorageSpace` que avise o plantão por e-mail

## 40 (marque 1)
No Amazon EKS, o Horizontal Pod Autoscaler aumenta as réplicas, mas muitos pods ficam em `Pending` por falta de CPU nos nós. Os pods pedem tamanhos variados, e a equipe quer provisionar rapidamente nós adequados, sem manter vários grupos de nós. O que adotar?
A) O Metrics Server, com intervalo de coleta menor em todo o cluster
B) O Karpenter, com um NodePool que permita vários tipos de instância
C) O Vertical Pod Autoscaler, com ajuste automático dos pedidos de CPU dos pods
D) Um grupo de nós gerenciado com um só tipo grande de instância e tamanho fixo

## 41 (marque 2)
Instâncias de um grupo do Auto Scaling atrás de um ALB ficam com a aplicação travada. O ALB as marca como não íntegras, mas o grupo não as substitui. A aplicação leva seis minutos para iniciar, e novas instâncias não podem ser trocadas antes disso. Quais ações atendem? Escolha duas.
A) Diminuir o intervalo da verificação de integridade no grupo de destino do ALB
B) Ativar a proteção contra redução de escala nas instâncias do grupo
C) Ativar as verificações de integridade do Elastic Load Balancing no grupo
D) Definir o período de carência da verificação de integridade acima de seis minutos
E) Criar uma política de escala agendada que renove o grupo toda madrugada

## 42 (marque 1)
Um site tem cinco servidores de borda, cada um com seu health check no Route 53. O failover para outra Região só deve ocorrer quando menos de três deles estiverem íntegros. O que configurar?
A) Cinco registros de failover primários, cada um com o próprio health check
B) Um health check para o nome do site, com limite de falhas igual a três
C) Uma política de resposta com vários valores e três registros por resposta
D) Um health check calculado sobre os cinco, íntegro com ao menos três filhos íntegros

## 43 (marque 1)
Uma equipe trabalha em `sa-east-1` e não encontra ali a métrica `HealthCheckStatus` de um health check do Route 53 para criar o alarme. O health check funciona. Onde criar o alarme?
A) Em `us-east-1`, onde o Route 53 publica suas métricas
B) Em `sa-east-1`, depois de ativar métricas detalhadas no health check
C) Na Região do recurso verificado, depois de criar uma trilha do CloudTrail
D) Em cada Região de onde partem os verificadores do Route 53

## 44 (marque 1)
Uma função Lambda é acionada por cada objeto criado em um bucket, comprime o arquivo de log e grava o resultado no mesmo bucket. O número de invocações disparou, assim como a conta. Qual é a correção mais segura?
A) Gravar os arquivos comprimidos em outro bucket, sem notificação para a função
B) Aumentar o tempo limite da função e a memória disponível para cada execução
C) Configurar uma fila de mensagens mortas para as invocações da função
D) Ativar o versionamento do bucket para que o objeto não seja sobrescrito

## 45 (marque 1)
Dois times querem reagir à criação de objetos sob o prefixo `logs/` do mesmo bucket: um, a todos; outro, só aos maiores que 100 MB. Ao salvar a segunda notificação para o prefixo, o S3 recusa a configuração por sobreposição. O que fazer com o menor esforço?
A) Ativar o envio de eventos do bucket ao EventBridge e criar uma regra por time
B) Duplicar os objetos em um segundo bucket por replicação e notificar cada time em um
C) Trocar o destino das duas notificações por filas SQS do tipo FIFO
D) Criar duas notificações com o mesmo prefixo e o sufixo em branco

## 46 (marque 1)
Um alarme composto aciona o plantão quando a API falha. Durante manutenções do banco, marcadas pelo alarme `manutencao-banco`, o aviso é indesejado. Ao fim da manutenção, os avisos devem voltar sozinhos se a falha continuar. O que usar?
A) Executar `disable-alarm-actions` no início de cada manutenção do banco
B) Aumentar os períodos de avaliação dos alarmes que formam o composto
C) Definir `manutencao-banco` como supressor de ações do alarme composto
D) Cancelar a inscrição do plantão no tópico do SNS durante a janela

## 47 (marque 1)
Uma função Lambda atende um portal que recebe grande volume todos os dias úteis das 8h às 10h. Nesse horário os usuários sofrem com inicializações a frio. A empresa quer eliminá-las na janela, sem pagar por capacidade ociosa no resto do dia. O que fazer?
A) Agendar a concorrência provisionada do alias com o Application Auto Scaling
B) Aumentar o tempo limite da função e o tamanho do pacote de implantação
C) Manter concorrência provisionada fixa, dimensionada para o pico
D) Definir concorrência reservada para a função durante todo o dia, com valor igual ao do pico

## 48 (marque 1)
Ao investigar um incidente ocorrido há 40 dias, a equipe só consegue ver as métricas do CloudWatch em pontos de cinco minutos, embora tenham sido publicadas a cada minuto. Ela quer guardar por um ano o detalhe de um minuto das métricas futuras. O que fazer?
A) Aumentar para um ano a retenção dos grupos de logs das aplicações monitoradas
B) Enviar as métricas a um bucket S3 por um metric stream e consultá-las no Athena
C) Alterar para um ano a retenção das métricas de um minuto nas configurações do CloudWatch
D) Publicar as métricas em alta resolução, para que o CloudWatch guarde mais detalhes

## 49 (marque 1)
Nenhuma regra gerenciada do AWS Config cobre uma exigência interna: tabelas do DynamoDB precisam ter proteção contra exclusão e modo sob demanda. A equipe quer avaliar isso a cada mudança, sem manter funções Lambda. O que criar?
A) Uma regra de política personalizada do Config, escrita em Guard
B) Uma regra personalizada do Config, apoiada em uma função Python
C) Uma política de controle de serviço que negue a criação de tabelas
D) Uma consulta avançada do Config, salva e executada pela equipe