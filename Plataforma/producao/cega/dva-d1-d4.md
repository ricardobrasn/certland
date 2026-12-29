## 1 (marque 1)
O serviço de pedidos chama por HTTP o serviço de notas fiscais e só responde ao cliente quando a nota é emitida. Quando o serviço de notas cai, os pedidos também falham. A nota pode sair minutos depois, mas nenhuma pode ser perdida. O que o desenvolvedor deve fazer?
A) Colocar um Application Load Balancer na frente do serviço de notas fiscais
B) Publicar a solicitação no Amazon ElastiCache e notificar o serviço por pub/sub
C) Aumentar o tempo limite da chamada HTTP e repetir a requisição até três vezes
D) Gravar cada solicitação em uma fila SQS consumida pelo serviço de notas

## 2 (marque 1)
Quando uma venda é concluída, os sistemas de estoque, de fidelidade e de análise precisam receber a mesma mensagem. Cada um processa no próprio ritmo e pode ficar horas fora do ar sem perder dados. Qual desenho atende com menos código?
A) Um tópico SNS com uma fila SQS assinada para cada sistema consumidor
B) Uma função Lambda que chama a API dos três sistemas a cada venda
C) Um tópico SNS com os três sistemas assinados diretamente por endpoints HTTPS
D) Uma única fila SQS padrão lida em paralelo pelos três sistemas consumidores

## 3 (marque 1)
Um banco digital processa lançamentos de milhares de contas. Os lançamentos de uma mesma conta têm de ser aplicados em ordem, mas contas diferentes podem ser processadas em paralelo. A equipe já criou uma fila SQS FIFO. Como enviar as mensagens?
A) Usar o número da conta como `MessageDeduplicationId`
B) Usar `DelaySeconds` crescente em cada mensagem da mesma conta
C) Usar o número da conta como `MessageGroupId`
D) Usar um único `MessageGroupId` fixo para todos os lançamentos

## 4 (marque 1)
Um endpoint REST Regional do API Gateway chama uma função Lambda que gera um relatório em cerca de 4 minutos. Os clientes recebem erro de tempo esgotado. O relatório é baixado depois, e a equipe não quer conexões abertas durante a geração. Qual é a melhor abordagem?
A) Aumentar a concorrência provisionada da função Lambda
B) Ativar o cache do estágio para que o API Gateway guarde o relatório enquanto ele é gerado
C) Aumentar o tempo limite da função Lambda para 15 minutos e manter a integração síncrona atual
D) Iniciar o trabalho de forma assíncrona, responder 202 com um identificador e oferecer uma rota de consulta do status

## 5 (marque 2)
Uma equipe precisa reagir a eventos de um parceiro SaaS e também de serviços da AWS. Cada evento deve ir para destinos diferentes conforme campos do conteúdo, e novas equipes devem se inscrever sem alterar os produtores. Quais recursos do EventBridge atendem a isso? Escolha duas.
A) Um barramento de eventos associado à origem de eventos do parceiro
B) Regras com padrões de evento que filtram campos do conteúdo
C) O EventBridge Scheduler com uma programação por parceiro
D) Uma política de fila SQS que seleciona as mensagens pelo corpo
E) Uma fila SQS FIFO com um grupo de mensagens por equipe assinante

## 6 (marque 1)
Um fluxo do AWS Step Functions precisa pausar até que um gerente aprove um empréstimo em um portal web, o que pode levar 3 dias. A equipe não quer pagar por computação nem fazer consultas repetidas durante a espera. O que usar?
A) Um fluxo Standard com uma tarefa `.waitForTaskToken`, concluída pelo portal com `SendTaskSuccess`
B) Um fluxo Standard com um laço de estados `Wait` e `Choice` que lê a aprovação a cada minuto
C) Uma tarefa Lambda que aguarda a aprovação com `sleep`
D) Um fluxo Express com uma tarefa `.waitForTaskToken`, concluída pelo portal com `SendTaskSuccess`

## 7 (marque 1)
Uma plataforma de IoT inicia mais de 20 mil execuções por segundo de um fluxo do Step Functions. Cada execução dura menos de 10 segundos, e todas as etapas são idempotentes. O objetivo é o menor custo. Qual configuração escolher?
A) Fluxo Standard com histórico de execução completo
B) Fluxo Express síncrono chamado por um estado `Map` de um fluxo Standard
C) Fluxo Express assíncrono com logs no CloudWatch
D) Fluxo Standard aninhado dentro de outro fluxo Standard

## 8 (marque 1)
Após uma instabilidade de segundos, centenas de instâncias de um cliente próprio repetem as chamadas a uma API exatamente nos instantes 1 s, 2 s e 4 s. A API volta a cair a cada onda. Qual mudança no cliente resolve?
A) Dobrar o número máximo de tentativas mantendo os mesmos intervalos
B) Repetir imediatamente a primeira falha e só depois aplicar a espera exponencial
C) Acrescentar um componente aleatório (jitter) à espera exponencial
D) Trocar a espera exponencial por um intervalo fixo de 1 segundo

## 9 (marque 1)
Um desenvolvedor envolveu as chamadas do SDK ao DynamoDB em um laço próprio que repete qualquer exceção 10 vezes. Nos logs há milhares de repetições de `ValidationException`, sempre com o mesmo resultado. Qual é a correção adequada?
A) Manter o laço e aumentar a capacidade de gravação da tabela do DynamoDB
B) Remover o laço e deixar o SDK repetir apenas erros transitórios e de limitação
C) Manter o laço e aumentar a espera entre as tentativas para reduzir a carga
D) Ativar o modo `adaptive` do SDK e manter o laço para todas as exceções

## 10 (marque 1)
Uma função Lambda lê uma fila SQS padrão e cobra o cartão do cliente. Em casos raros, a mesma mensagem é entregue duas vezes e o cliente é cobrado em dobro. Como tornar o processamento seguro?
A) Gravar o ID do pagamento no DynamoDB com `attribute_not_exists` antes de cobrar e parar se a condição falhar
B) Ler o ID do pagamento no DynamoDB com leitura eventual antes de cobrar e gravá-lo depois da cobrança
C) Reduzir o tamanho do lote do mapeamento de origem para uma mensagem
D) Aumentar o período de retenção da fila para que a mensagem não seja entregue novamente

## 11 (marque 2)
A página de produto chama um serviço de recomendações que às vezes fica lento por vários minutos. Nesses períodos, as threads se esgotam e a página inteira cai. A página deve continuar funcionando sem as recomendações personalizadas. Quais medidas tomar? Escolha duas.
A) Repetir a chamada até obter resposta, sem limite de tentativas
B) Definir um tempo limite curto e um disjuntor (circuit breaker) na chamada
C) Exibir uma lista padrão de produtos quando a chamada falhar
D) Executar a página e o serviço de recomendações no mesmo processo
E) Aumentar o tempo limite da chamada para suportar os períodos de lentidão

## 12 (marque 1)
Um processador em lote, que grava em uma única tabela do DynamoDB, sofre limitação frequente. Ele tolera latência maior. A equipe quer que o próprio SDK diminua o ritmo das requisições quando perceber limitação, sem escrever código. O que configurar?
A) O modo de novas tentativas `legacy`
B) O modo de novas tentativas `standard`
C) O valor 1 em `AWS_MAX_ATTEMPTS`
D) O modo de novas tentativas `adaptive`

## 13 (marque 1)
Uma API REST do API Gateway com integração Lambda recebe muitos corpos JSON sem campos obrigatórios. A equipe quer recusar essas requisições com erro 400 antes de invocar a função, com o mínimo de código. O que fazer?
A) Criar um autorizador Lambda que leia o corpo e recuse os campos ausentes
B) Configurar uma resposta de integração que mapeie os erros da função para 400
C) Associar um modelo em JSON Schema ao método e ativar o validador de requisição
D) Validar o corpo no início da função com Powertools for AWS Lambda e retornar 400

## 14 (marque 1)
Um sistema legado só aceita XML, e os novos clientes enviam JSON a uma API REST do API Gateway. A conversão é simples, e a equipe não quer manter código nem servidores intermediários. Qual solução usar?
A) Integração Lambda proxy com uma função que converta o conteúdo nas duas direções
B) API HTTP com mapeamento de parâmetros para reescrever o corpo da requisição
C) Integração HTTP proxy com modelos de mapeamento VTL na requisição e na resposta
D) Integração HTTP não proxy com modelos de mapeamento VTL na requisição e na resposta

## 15 (marque 1)
Quando uma requisição é limitada ou recusada pelo autorizador, uma API REST do API Gateway devolve erros em um formato diferente do padrão JSON da empresa. Esses erros ocorrem antes da integração. Como padronizá-los?
A) Personalizar as respostas do gateway (gateway responses) para esses tipos de erro
B) Personalizar as respostas de integração (integration responses) para esses códigos de erro
C) Alterar a função Lambda da integração para devolver o corpo padronizado
D) Criar modelos de resposta no Method response para cada código

## 16 (marque 2)
Um site em `https://app.exemplo.com` chama uma API REST do API Gateway em outro domínio, com integração Lambda proxy. O navegador bloqueia um `PUT` por erro de CORS, embora a chamada funcione no Postman. O que é preciso fazer? Escolha duas.
A) Associar um certificado do ACM ao domínio personalizado da API
B) Responder ao método `OPTIONS` com os cabeçalhos de CORS
C) Adicionar os cabeçalhos de CORS às requisições enviadas pelo site
D) Incluir `Access-Control-Allow-Origin` na resposta da função Lambda
E) Configurar o CORS em um bucket S3 com o nome do domínio

## 17 (marque 1)
Uma função Python ligada a uma API REST por integração Lambda proxy termina sem erro nos logs, mas o cliente recebe 502 com a mensagem `Internal server error`. A função retorna diretamente um dicionário com os dados do cliente. Qual é a causa?
A) O retorno não segue o formato exigido, com `statusCode` e `body` em texto
B) O tempo limite de integração do API Gateway foi excedido pela função
C) A função não tem permissão para gravar os logs de execução no CloudWatch
D) O API Gateway não tem permissão para invocar a função Lambda

## 18 (marque 1)
Uma startup vai expor funções Lambda por HTTP com autenticação por tokens JWT de um provedor OIDC. Não precisa de validação de esquema, cache nem planos de uso, e quer o menor custo por requisição no API Gateway. O que escolher?
A) Uma API REST com autorizador Lambda que valide o JWT
B) Uma API HTTP com autorizador JWT
C) Uma API WebSocket com autorizador Lambda na rota `$connect`
D) Uma API REST com chaves de API e um plano de uso por cliente

## 19 (marque 1)
Uma API REST tem os estágios `dev` e `prod`. Cada estágio deve chamar um alias diferente da mesma função Lambda, sem duplicar a definição da API. Como fazer isso?
A) Usar uma variável de estágio no ARN da integração e autorizar a invocação de cada alias
B) Usar uma variável de ambiente da função para indicar o alias que a integração deve chamar
C) Criar uma API REST para cada estágio e importar nela o mesmo arquivo OpenAPI
D) Apontar a integração para `$LATEST` e ativar o cache nos dois estágios

## 20 (marque 1)
Uma API REST ativou o cache no estágio. O método `GET /precos` aceita o parâmetro de consulta `moeda`, mas usuários que pedem `USD` às vezes recebem valores em `BRL`. Qual é a correção?
A) Incluir `moeda` como chave de cache do método
B) Reduzir o TTL do cache do estágio para 60 segundos
C) Ativar a criptografia dos dados do cache no método
D) Aumentar a capacidade do cache do estágio para o dobro

## 21 (marque 1)
Um aplicativo de leilão precisa enviar cada novo lance do servidor para milhares de navegadores conectados, em tempo real, e também receber lances deles. A equipe quer continuar sem servidores. O que usar?
A) Um tópico SNS com cada navegador assinado por um endpoint HTTPS
B) Uma API WebSocket do API Gateway, com os IDs de conexão guardados no DynamoDB
C) Uma API REST do API Gateway com cache de um segundo no estágio
D) Uma API HTTP do API Gateway, consultada pelos navegadores a cada segundo

## 22 (marque 1)
Uma empresa vende o acesso a uma API REST em três níveis, cada um com taxa por segundo e cota mensal próprias. Como aplicar esses limites por cliente sem escrever código?
A) Criar uma regra baseada em taxa do AWS WAF para cada endereço IP de cliente
B) Definir a concorrência reservada da função Lambda conforme o nível contratado
C) Criar um estágio por nível e definir a limitação de cada estágio com o valor contratado
D) Criar um plano de uso por nível e associar a chave de API de cada cliente ao plano dele

## 23 (marque 1)
Um endpoint do API Gateway apenas recebe eventos de telemetria e os coloca em uma fila SQS. Hoje uma função Lambda só repassa o conteúdo, sem nenhuma lógica. A equipe quer reduzir custo e pontos de falha. O que fazer?
A) Invocar a função Lambda de forma assíncrona a partir do gateway
B) Trocar a função Lambda por uma tarefa do Fargate que receba e repasse os eventos
C) Integrar o API Gateway diretamente ao SQS por meio de uma integração de serviço da AWS
D) Aumentar a memória da função Lambda para que cada repasse termine mais rápido

## 24 (marque 1)
Uma API REST com integração Lambda não proxy deve acionar um processamento em segundo plano e responder ao cliente de imediato, sem esperar a função terminar e sem criar novos recursos. Como configurar a integração?
A) Enviar o cabeçalho `X-Amz-Invocation-Type` com o valor `Event`
B) Enviar o cabeçalho `X-Amz-Invocation-Type` com o valor `DryRun`
C) Definir o tempo limite da função Lambda em um segundo
D) Reduzir o tempo limite da integração para o menor valor permitido

## 25 (marque 1)
Um script em Python lista os objetos de um bucket com `list_objects_v2` e processa apenas mil, embora existam 40 mil. Qual é a correção mais simples e robusta?
A) Aumentar o parâmetro `MaxKeys` da chamada para 50000
B) Usar o paginador do SDK para `list_objects_v2`
C) Repetir a mesma chamada 40 vezes e juntar os resultados
D) Aumentar o número máximo de tentativas do cliente do SDK

## 26 (marque 1)
Uma rotina com o SDK cria uma tabela do DynamoDB e grava o primeiro item em seguida, mas falha com `ResourceNotFoundException`. O tempo de criação varia. Como corrigir com menos código?
A) Adicionar uma pausa fixa de 5 segundos entre a criação e a gravação
B) Chamar o waiter `table_exists` do SDK entre a criação e a gravação
C) Criar a tabela no modo sob demanda para que fique disponível na hora
D) Gravar o primeiro item com `TransactWriteItems` em vez de `PutItem`

## 27 (marque 1)
Usuários autenticados de um aplicativo móvel enviam vídeos de até 2 GB. Hoje o arquivo passa pela API, que fica sobrecarregada. O bucket S3 deve continuar privado, e o aplicativo não pode ter credenciais da AWS. Qual é a solução?
A) O API Gateway recebe o vídeo e o repassa ao S3 por integração de serviço
B) O bucket libera `s3:PutObject` ao público somente no prefixo de envios
C) O backend cria uma chave de acesso do IAM para cada usuário e a envia ao aplicativo
D) O backend gera uma URL pré-assinada de envio, e o aplicativo manda o arquivo direto ao S3

## 28 (marque 1)
Um serviço grava no S3 arquivos de 30 GB por uma rede instável. Quando a conexão cai, o envio recomeça do zero. O que o desenvolvedor deve usar?
A) Uma gravação na classe S3 Express One Zone com um único `PutObject`
B) Um único `PutObject` com número maior de novas tentativas no SDK
C) Upload em várias partes (multipart), reenviando só as partes que falharem
D) Um único `PutObject` pelo endpoint do S3 Transfer Acceleration

## 29 (marque 1)
Arquivos de 8 GB no S3 têm um índice nos últimos 64 KB. Uma aplicação precisa apenas do índice para decidir se processa o arquivo e quer reduzir tempo e transferência. Como ler?
A) Chamar `HeadObject` e ler o índice nos metadados retornados
B) Chamar `SelectObjectContent` com um filtro na última linha do arquivo
C) Chamar `GetObject` com o cabeçalho `Range: bytes=-65536`
D) Chamar `GetObject` completo e descartar tudo antes do índice

## 30 (marque 2)
Uma aplicação em instâncias EC2 usa o SDK da AWS com chaves de acesso gravadas no código. A equipe de segurança exige credenciais temporárias, renovadas automaticamente. Quais ações são necessárias? Escolha duas.
A) Associar às instâncias um perfil com uma role do IAM
B) Criar o cliente do SDK sem informar credenciais no código
C) Chamar `GetSessionToken` com as chaves atuais ao iniciar a aplicação
D) Mover as chaves para variáveis de ambiente da instância
E) Gravar as chaves em `~/.aws/credentials` em cada instância

## 31 (marque 1)
Um consumidor em EC2 chama `ReceiveMessage` em laço em uma fila SQS quase sempre vazia. A conta mostra milhões de respostas vazias por dia. Como reduzir o custo sem atrasar a entrega das mensagens?
A) Acrescentar uma pausa de 20 segundos entre as chamadas de recebimento
B) Definir `WaitTimeSeconds` como 20 nas chamadas de recebimento
C) Definir `MaxNumberOfMessages` como 10 nas chamadas de recebimento
D) Definir `VisibilityTimeout` como 20 nas chamadas de recebimento

## 32 (marque 1)
Trabalhadores em ECS processam vídeos a partir de uma fila SQS com tempo limite de visibilidade de 5 minutos. A maioria leva 3 minutos, mas alguns chegam a 40 e acabam processados por dois trabalhadores. A equipe quer que falhas reais voltem rápido à fila. O que fazer?
A) Renovar o prazo com `ChangeMessageVisibility` periodicamente enquanto o trabalho estiver em andamento
B) Aumentar o tempo limite de visibilidade da fila para uma hora e manter o código atual
C) Aumentar o período de retenção da fila para o máximo de 14 dias
D) Apagar a mensagem assim que for recebida e só então iniciar o processamento do vídeo

## 33 (marque 1)
Algumas mensagens malformadas fazem o consumidor de uma fila SQS falhar sempre, e elas voltam à fila sem parar. A equipe quer isolá-las após 5 tentativas e, depois de corrigir o código, reprocessá-las. O que configurar?
A) Um tempo de visibilidade cinco vezes maior na fila original
B) Uma fila de atraso com `DelaySeconds` igual a 5 e um segundo consumidor para as mensagens atrasadas
C) Uma retenção de mensagens igual a 5 minutos na fila e o reenvio manual a partir dos registros de log
D) Uma fila de mensagens mortas com `maxReceiveCount` igual a 5 e, após a correção, o redrive para a origem

## 34 (marque 1)
Um serviço Java precisa enviar por SQS documentos de até 50 MB, preservando a semântica de fila. A equipe quer mudar o mínimo de código no produtor e no consumidor. O que usar?
A) A SQS Extended Client Library, que guarda o conteúdo no S3 e envia uma referência
B) Uma solicitação de aumento da cota de tamanho de mensagem
C) A compactação gzip do documento, com o corpo da mensagem codificado em base64
D) O envio em lote com `SendMessageBatch`, dividindo o documento em dez mensagens

## 35 (marque 1)
Ao criar um pedido, a aplicação coloca uma mensagem em uma fila SQS padrão para cancelar a reserva não paga. O cancelamento deve ser avaliado 10 minutos depois, mas outras mensagens da mesma fila são imediatas. Qual é a forma mais simples?
A) Fazer o consumidor receber a mensagem e aguardar 600 segundos
B) Configurar `DelaySeconds` igual a 600 como atributo da fila
C) Enviar somente essa mensagem com `VisibilityTimeout` igual a 600
D) Enviar somente essa mensagem com `DelaySeconds` igual a 600

## 36 (marque 1)
Um produtor envia a uma fila SQS FIFO e, por falhas de rede, repete o envio segundos depois. A repetição tem o corpo idêntico, e o consumidor não deve recebê-la. O produtor não gera identificadores. O que fazer com menos código?
A) Ativar o modo de alta vazão da fila FIFO
B) Gerar um `MessageDeduplicationId` aleatório em cada envio
C) Ativar a deduplicação baseada em conteúdo na fila
D) Usar o mesmo `MessageGroupId` em todos os envios do produtor

## 37 (marque 1)
Uma regra do EventBridge envia eventos de pedidos a um sistema que espera um JSON pequeno, com nomes de campos diferentes dos originais. Não há necessidade de lógica nem de consulta externa. Como adaptar o conteúdo com menos componentes?
A) Configurar um transformador de entrada no destino da regra
B) Adicionar uma função Lambda entre a regra e o sistema de destino
C) Criar um segundo barramento de eventos dedicado ao sistema de destino
D) Alterar o padrão de evento da regra para selecionar só os campos necessários

## 38 (marque 1)
Um aplicativo precisa enviar um lembrete a cada usuário no horário que ele escolher, uma única vez e no fuso horário dele. São milhões de lembretes por mês. Qual serviço usar com menos operação?
A) Programações únicas do EventBridge Scheduler, com o fuso horário de cada usuário
B) Uma regra agendada do EventBridge por usuário, com expressão cron em UTC
C) Uma fila SQS padrão com `DelaySeconds` calculado até o horário do lembrete
D) Uma função Lambda executada a cada minuto que varre todos os lembretes da tabela

## 39 (marque 1)
Uma aplicação publica lotes de eventos com `PutEvents`. A chamada devolve HTTP 200 e não gera exceção, mas às vezes alguns eventos se perdem. O que falta no código?
A) Enviar os eventos um a um para que a chamada tenha uma única entrada
B) Reenviar o lote inteiro sempre que a resposta demorar mais que o normal
C) Verificar `FailedEntryCount` e reenviar apenas as entradas com `ErrorCode`
D) Capturar a exceção de limitação do SDK e aumentar o número de tentativas

## 40 (marque 1)
Um defeito em um consumidor de eventos do EventBridge ficou 6 horas em produção e gravou dados errados. Depois da correção, a equipe quer processar de novo os eventos daquele período, sem pedir nada aos produtores. O que precisava estar configurado?
A) Um registro do CloudTrail com eventos de gerenciamento, para reconstruí-los
B) Um número maior de novas tentativas no destino da regra
C) Uma fila de mensagens mortas no destino da regra, para reler as mensagens
D) Um arquivo (archive) no barramento, para fazer o replay do intervalo

## 41 (marque 1)
Um tópico SNS distribui pedidos para várias filas SQS. A fila de fraude só deve receber pedidos com valor acima de 1000, campo que está no corpo JSON da mensagem. O produtor não pode ser alterado. O que fazer?
A) Criar um tópico separado e pedir que os pedidos de alto valor sejam publicados nele
B) Aplicar à assinatura uma política de filtro com escopo `MessageAttributes`
C) Aplicar à assinatura uma política de filtro com escopo `MessageBody`
D) Aplicar à fila uma política de acesso com condição sobre o valor do pedido

## 42 (marque 2)
Objetos enviados ao prefixo `fotos/` de um bucket precisam acionar três consumidores independentes, com filtros diferentes, inclusive por tamanho do objeto. Notificações diretas do S3 com prefixos sobrepostos foram recusadas. Quais ações resolvem? Escolha duas.
A) Criar três notificações do S3 com o mesmo prefixo e destinos diferentes
B) Ativar o envio de eventos do bucket para o Amazon EventBridge
C) Ativar o S3 Inventory diário e comparar as listas de objetos
D) Ativar o log de acesso ao servidor do S3 e ler os arquivos gerados
E) Criar uma regra do EventBridge por consumidor, com o próprio filtro

## 43 (marque 1)
Uma função Lambda é acionada por `s3:ObjectCreated:*`, cria uma miniatura e a grava no mesmo bucket. Em minutos, a função passa a ser invocada sem parar e a fatura dispara. Qual é a melhor correção definitiva?
A) Reduzir para zero as novas tentativas da invocação assíncrona
B) Trocar o evento por `s3:ObjectCreated:Put` na notificação do bucket
C) Gravar as miniaturas em outro bucket, que não tenha gatilho para a função
D) Definir a concorrência reservada da função como 1

## 44 (marque 1)
Uma função acionada por eventos do S3 funciona com `relatorio.pdf`, mas falha com `NoSuchKey` para `relatório final.pdf`. O objeto existe no bucket. Qual é a causa?
A) A chave chega codificada para URL no evento e precisa ser decodificada
B) A role da função não tem `s3:GetObject` para nomes com acento
C) O S3 leva alguns segundos para tornar visível um objeto recém-criado
D) O S3 não aceita acentos nem espaços em nomes de objetos

## 45 (marque 1)
Mensagens de uma fila SQS devem ser filtradas, enriquecidas por uma consulta e enviadas a um fluxo do Step Functions. Hoje uma função Lambda faz tudo, e a maior parte do código é só integração. Como reduzir esse código?
A) Criar uma assinatura do SNS que leia a fila SQS e publique no fluxo do Step Functions
B) Criar uma regra do EventBridge com a fila SQS como origem e o fluxo do Step Functions como destino
C) Dividir a função Lambda em três funções ligadas por filas
D) Criar um pipe do EventBridge Pipes com filtro, etapa de enriquecimento e o fluxo como destino

## 46 (marque 1)
Uma regra do EventBridge entrega eventos a um destino que ficou indisponível por mais de um dia. Alguns eventos se perderam depois que as novas tentativas acabaram. Como evitar isso daqui em diante?
A) Configurar uma fila SQS FIFO como fila de mensagens mortas do barramento de eventos
B) Ativar as métricas detalhadas da regra no Amazon CloudWatch
C) Configurar uma fila SQS padrão como fila de mensagens mortas do destino da regra
D) Aumentar o número de novas tentativas do destino para mil em 7 dias

## 47 (marque 2)
Dados de cliques precisam ser lidos por três aplicações independentes, em ordem por usuário, e reprocessados por até 7 dias após uma correção. Quais características do Kinesis Data Streams atendem a esses requisitos? Escolha duas.
A) A retenção configurável, que permite reler registros já consumidos
B) A ordem dos registros dentro do shard, definida pela chave de partição
C) A ordem global de todos os registros entre todos os shards do stream
D) O armazenamento permanente dos registros sem configuração adicional
E) A exclusão do registro logo após a confirmação da leitura

## 48 (marque 1)
Um stream provisionado do Kinesis com 10 shards recebe `ProvisionedThroughputExceededException`, embora o tráfego total use só 20% da capacidade. A chave de partição é o país, e 85% dos dados vêm do Brasil. O que corrigir?
A) Registrar os consumidores com enhanced fan-out
B) Usar uma chave de partição de alta cardinalidade, como o ID do dispositivo
C) Aumentar o período de retenção do stream para 7 dias
D) Dobrar o número de shards mantendo o país como chave de partição

## 49 (marque 1)
Cinco aplicações leem o mesmo stream do Kinesis com `GetRecords` e passaram a ter atraso e limitação de leitura. Cada uma precisa de vazão própria e de latência próxima de 70 ms. O que mudar?
A) Registrar cada aplicação como consumidora com enhanced fan-out
B) Aumentar o parâmetro `Limit` das chamadas `GetRecords`
C) Usar a mesma aplicação da KCL nas cinco leitoras
D) Reduzir o intervalo entre as chamadas `GetRecords` das aplicações

## 50 (marque 1)
Eventos JSON chegam continuamente e precisam ser gravados no S3 em formato Parquet, com atraso aceitável de alguns minutos. A equipe não quer escrever nem operar consumidores. O que usar?
A) Amazon SNS com entrega direta a um bucket do S3
B) Amazon Data Firehose com conversão de formato de registro
C) Amazon SQS com uma função Lambda que converta cada mensagem
D) Amazon Kinesis Data Streams com uma aplicação da KCL

## 51 (marque 1)
Uma aplicação da KCL lê um stream do Kinesis com 4 shards e roda em 4 instâncias. Para acelerar, a equipe subiu para 8 instâncias, mas o atraso não mudou, e 4 delas ficam ociosas. Por quê?
A) A KCL precisa de uma tabela de concessões separada para cada instância da aplicação
B) Cada shard é processado por um único trabalhador da aplicação por vez
C) A tabela de concessões do DynamoDB ficou sem capacidade de leitura para 8 trabalhadores
D) As novas instâncias precisam usar outro nome de aplicação para receber registros

## 52 (marque 1)
Uma função Lambda em Python acionada pelo Kinesis falha em `json.loads(registro['kinesis']['data'])`, embora o produtor envie JSON válido. O que corrigir?
A) Descompactar o campo com gzip antes de interpretar o JSON
B) Decodificar o campo de base64 antes de interpretar o JSON
C) Ler o campo `body` do registro em vez do campo `data`
D) Descriptografar o campo com o KMS antes de interpretar o JSON

## 53 (marque 1)
Um código Python com o recurso `Table` do boto3 falha ao gravar `{'preco': 19.9}` no DynamoDB com a mensagem `Float types are not supported`. Qual é a correção, sem perder a precisão nem o tipo numérico?
A) Converter o número em texto com `str()`
B) Criar um `Decimal` a partir do float `19.9`
C) Converter o número em inteiro com `int()`
D) Criar um `Decimal` a partir do texto `'19.9'`

## 54 (marque 1)
Várias equipes consomem eventos personalizados do EventBridge e escrevem à mão as classes que representam cada evento, com erros frequentes. Como obter classes tipadas a partir dos eventos reais do barramento?
A) Ativar o arquivo de eventos no barramento e gerar as classes durante o replay
B) Ativar a descoberta de esquemas no barramento e baixar as vinculações de código
C) Criar uma regra com padrão de evento para cada classe e exportá-la como código
D) Ativar o rastreamento do X-Ray e gerar as classes pelo mapa de serviços

## 55 (marque 1)
Uma equipe usa o Kiro para criar uma funcionalidade complexa. Pedidos soltos no chat geraram código que não cobria casos de borda. A equipe quer requisitos, desenho e tarefas revisáveis antes da implementação. O que usar?
A) Um servidor MCP que exponha a documentação interna do produto
B) Um arquivo de steering com as convenções de código do time
C) Uma spec, com `requirements.md`, `design.md` e `tasks.md`
D) Um hook do agente disparado ao salvar cada arquivo do projeto

## 56 (marque 1)
O assistente do Kiro gera testes com uma biblioteca que a equipe não usa, e cada pessoa repete as mesmas instruções em toda conversa. Como fornecer essas convenções a todos que abrirem o repositório?
A) Escrever as convenções em `tasks.md` dentro da última spec implementada
B) Criar arquivos de steering na pasta `~/.kiro/steering/` de uma das máquinas
C) Colar as convenções no início de cada nova conversa do chat
D) Versionar arquivos de steering na pasta `.kiro/steering/` do projeto

## 57 (marque 1)
Uma equipe quer que, sempre que o agente do Kiro salvar um arquivo Python, o analisador de estilo seja executado automaticamente, sem ninguém pedir. Qual recurso usar?
A) Um servidor MCP que publique as regras de estilo do Python
B) Um hook com gatilho de arquivo salvo e ação de comando de shell
C) Um arquivo de steering que peça ao agente para rodar o analisador
D) Uma tarefa opcional no `tasks.md` de cada especificação

## 58 (marque 2)
Um assistente de IA gerou uma função que consulta um banco de dados, e o desenvolvedor vai abrir o pull request. Quais práticas reduzem o risco de levar defeitos e vulnerabilidades à produção? Escolha duas.
A) Pedir ao mesmo assistente que declare se o código é seguro
B) Submeter o código à análise de segurança e à revisão humana
C) Escrever testes a partir dos requisitos, incluindo casos de borda
D) Colar credenciais reais no prompt para testar a consulta gerada
E) Aceitar o código se ele compilar e passar no formatador

## 59 (marque 1)
Uma aplicação de chat usa o Amazon Bedrock e monta o corpo JSON específico de cada fornecedor de modelo com `InvokeModel`. Trocar de modelo exige reescrever código. Qual mudança reduz esse trabalho?
A) Migrar as chamadas para `InvokeModelWithResponseStream`
B) Migrar as chamadas para a API `Converse`
C) Migrar as chamadas para `ApplyGuardrail`
D) Migrar as chamadas para `CreateModelInvocationJob`

## 60 (marque 1)
Um chat com o Amazon Bedrock leva 12 segundos para mostrar qualquer texto, pois as respostas são longas. Os usuários querem ver o texto aparecer logo, com a mesma qualidade e o mesmo modelo. O que fazer?
A) Aumentar o tempo limite de leitura do cliente do SDK para 60 segundos
B) Aumentar o parâmetro `temperature` da chamada de inferência ao modelo
C) Trocar `Converse` por `ConverseStream` e exibir os trechos conforme chegam
D) Reduzir `maxTokens` de forma que a resposta termine em menos tempo

## 61 (marque 1)
Um assistente interno deve responder com base em manuais PDF guardados no S3, que mudam toda semana, e citar a fonte de cada resposta. A equipe não quer treinar modelos nem programar a busca. O que usar?
A) Um tópico do Amazon SNS que envie os manuais novos ao modelo do Bedrock
B) Uma base do Amazon Bedrock Knowledge Bases ligada ao bucket dos manuais
C) Um ajuste fino (fine-tuning) de um modelo do Bedrock com os textos dos manuais
D) Um prompt de sistema com o texto completo de todos os manuais em cada chamada

## 62 (marque 1)
Um chatbot no Amazon Bedrock não pode discutir aconselhamento jurídico e deve mascarar dados pessoais nas respostas. As regras precisam valer para modelos diferentes, sem depender do texto do prompt. O que configurar?
A) Um guardrail com tópico negado e filtro de informações sensíveis, informado em cada chamada
B) Uma regra do AWS WAF que bloqueie palavras jurídicas nas requisições
C) Um prompt de sistema detalhado que proíba o tema jurídico e peça para omitir os dados pessoais
D) Uma política do IAM que negue `bedrock:InvokeModel` quando o texto tratar de temas jurídicos

## 63 (marque 1)
Uma equipe tem várias funções Lambda e uma API descrita em OpenAPI. Agentes de IA feitos em diferentes frameworks precisam usá-las como ferramentas via Model Context Protocol (MCP), sem reescrever os serviços. Qual componente do Amazon Bedrock AgentCore usar?
A) AgentCore Memory
B) AgentCore Gateway
C) AgentCore Browser
D) AgentCore Observability

## 64 (marque 1)
Um agente de atendimento, já executado no Amazon Bedrock AgentCore Runtime, esquece as preferências do cliente quando ele volta dias depois em outra sessão. A equipe quer que elas persistam sem criar um banco próprio. O que integrar?
A) AgentCore Memory, com memória de longo prazo por cliente
B) AgentCore Runtime, com sessões sem limite de duração
C) AgentCore Code Interpreter, com um arquivo de preferências
D) AgentCore Identity, com as preferências no token do cliente

## 65 (marque 1)
Uma aplicação recebe formulários em PDF digitalizados com várias páginas e precisa extrair pares de campo e valor e também tabelas, preservando a relação entre eles. Qual serviço chamar?
A) Amazon Textract, com `StartDocumentAnalysis` para formulários e tabelas
B) Amazon Textract, com `DetectDocumentText` em cada documento
C) Amazon Comprehend, com `DetectEntities` sobre o arquivo PDF digitalizado
D) Amazon Rekognition, com `DetectText` em cada página convertida

## 66 (marque 2)
Uma função Lambda precisa consultar um banco Amazon RDS em sub-redes privadas, sem acesso público. O que é necessário para a função alcançar o banco? Escolha duas.
A) Informar sub-redes e grupo de segurança da VPC na configuração da função
B) Dar à role de execução permissão para gerenciar interfaces de rede
C) Ativar a opção de acesso público do banco de dados
D) Associar um endereço IP elástico à função em uma sub-rede pública
E) Criar um gateway NAT e apontar para ele a rota da função

## 67 (marque 1)
Depois de ser ligada a uma VPC para acessar um banco privado, uma função Lambda deixou de conseguir chamar a API pública de um parceiro na internet. O acesso ao banco funciona. O que fazer?
A) Criar um endpoint de gateway na VPC apontando para o domínio da API do parceiro
B) Colocar a função em sub-redes públicas com rota direta para um internet gateway
C) Liberar todas as portas de entrada no grupo de segurança da função
D) Colocar a função em sub-redes privadas com rota para um gateway NAT em sub-rede pública

## 68 (marque 1)
Uma função Lambda em sub-redes privadas, sem NAT, recebe tempo esgotado ao acessar o DynamoDB. A política da empresa proíbe saída para a internet, e o custo deve ser o menor possível. O que criar?
A) Um proxy em uma instância EC2 que repasse as chamadas ao DynamoDB
B) Uma permissão `dynamodb:*` mais ampla na role de execução da função
C) Um endpoint de gateway para o DynamoDB, associado às tabelas de rotas das sub-redes
D) Um gateway NAT em sub-rede pública, com rota padrão nas sub-redes da função

## 69 (marque 1)
Em picos, centenas de execuções simultâneas de uma função Lambda abrem conexões em um banco Aurora MySQL, que recusa novas conexões por excesso. A equipe quer manter a concorrência e alterar pouco o código. O que adicionar?
A) Um tempo limite maior na função e no cliente do banco
B) Uma réplica de leitura do Aurora para a função
C) Um RDS Proxy entre a função e o banco
D) Uma concorrência reservada baixa na função

## 70 (marque 1)
Funções Lambda leem opções de funcionalidades (feature flags) que mudam várias vezes por dia. A mudança deve ser validada, liberada aos poucos e revertida se um alarme disparar, sem reimplantar as funções. O que usar?
A) Variáveis de ambiente da função, alteradas pelo console a cada mudança de opção
B) Um parâmetro do Systems Manager Parameter Store lido no início da função
C) Um arquivo JSON empacotado em uma camada compartilhada por todas as funções
D) AWS AppConfig, com a extensão do Lambda para manter a configuração em cache

## 71 (marque 1)
Uma função Lambda com 256 MB comprime imagens e leva 9 segundos, com CPU sempre no limite. O uso de memória é de 120 MB. Como reduzir a duração sem mudar o código?
A) Aumentar a memória configurada na função
B) Aumentar o tempo limite da função
C) Aumentar a concorrência reservada da função
D) Aumentar o armazenamento efêmero em `/tmp`

## 72 (marque 1)
Uma função Lambda chama um sistema legado que suporta no máximo 20 requisições simultâneas. Cada execução faz uma chamada por vez. Como garantir que esse limite nunca seja ultrapassado, sem custo adicional?
A) Configurar concorrência reservada igual a 20 na função
B) Configurar o tamanho do lote da origem de eventos em 20
C) Configurar concorrência provisionada igual a 20 na função
D) Configurar o tempo limite da função em 20 segundos

## 73 (marque 1)
Uma API com funções Node.js precisa responder em poucos milissegundos das 8h às 18h em dias úteis, sem partidas a frio. Fora desse horário, a latência não importa. Qual solução tem o melhor custo?
A) Concorrência provisionada em um alias, com escalonamento agendado do Application Auto Scaling
B) Concorrência provisionada em `$LATEST`, com o mesmo valor durante todo o dia
C) Lambda SnapStart ativado nas versões publicadas da função durante o horário comercial
D) Concorrência reservada em um alias, com escalonamento agendado do Application Auto Scaling

## 74 (marque 1)
Uma função Lambda em Java com Spring demora 6 segundos na partida a frio. A equipe quer reduzir muito esse tempo, sem custo adicional e sem reescrever a aplicação. O que fazer?
A) Ativar o SnapStart e invocar a versão `$LATEST` da função
B) Ativar a concorrência provisionada na versão publicada da função
C) Reduzir a memória da função para que o ambiente seja criado mais depressa
D) Ativar o SnapStart e invocar uma versão publicada da função

## 75 (marque 1)
Após ativar o SnapStart, uma função passou a gerar o mesmo identificador de transação em execuções diferentes. O identificador é criado fora do handler, na inicialização. Como corrigir?
A) Publicar uma nova versão da função a cada hora para renovar o snapshot
B) Gerar o identificador em uma camada do Lambda, antes do handler
C) Gravar o identificador em uma variável de ambiente da função
D) Gerar o identificador dentro do handler, depois da restauração

## 76 (marque 1)
Quinze funções Lambda em Python usam a mesma biblioteca interna, copiada em cada pacote. Atualizá-la exige refazer 15 pacotes. Qual é a forma recomendada de compartilhar a biblioteca?
A) Publicar uma camada com a biblioteca na raiz do arquivo zip e referenciá-la nas funções
B) Guardar a biblioteca em uma variável de ambiente comum às funções
C) Publicar uma camada com a biblioteca na pasta `python/` e referenciá-la nas funções
D) Copiar a biblioteca para `/tmp` em uma função e lê-la a partir das demais

## 77 (marque 1)
Uma função Lambda de inferência precisa de bibliotecas que somam 3 GB descompactadas. O deploy por arquivo zip falha pelo tamanho. A equipe quer continuar no Lambda. O que fazer?
A) Aumentar o armazenamento efêmero da função para 10 GB
B) Dividir as bibliotecas entre cinco camadas anexadas à função
C) Enviar o arquivo zip pelo Amazon S3 em vez do envio direto
D) Empacotar a função como imagem de contêiner no Amazon ECR

## 78 (marque 1)
Uma função Lambda baixa um arquivo de 3 GB do S3 para extrair dados e falha com `No space left on device`. O arquivo não precisa ser mantido depois. Qual é a solução mais simples?
A) Montar um volume do Amazon EBS no ambiente da função
B) Montar um sistema de arquivos do Amazon EFS na função
C) Aumentar o armazenamento efêmero da função para 4 GB
D) Aumentar a memória da função para 4 GB

## 79 (marque 2)
Uma função Lambda muito acionada cria o cliente do SDK e abre a conexão com o banco dentro do handler. Cada invocação perde 300 ms nisso, mesmo em ambientes já aquecidos. Quais mudanças reduzem a latência? Escolha duas.
A) Reutilizar a conexão já aberta e refazê-la só quando estiver inválida
B) Fechar a conexão com o banco ao final de cada invocação
C) Mover a criação dos clientes para fora do handler
D) Guardar o cliente do SDK serializado no diretório `/tmp`
E) Aumentar a concorrência reservada da função

## 80 (marque 1)
Uma função Lambda processa listas de tamanho variável e às vezes é encerrada por tempo esgotado no meio, sem registrar onde parou. Como fazê-la salvar o progresso e encerrar de forma controlada antes do limite?
A) Consultar o tempo restante pelo objeto `context` a cada item
B) Configurar uma fila de mensagens mortas na função
C) Capturar a exceção de tempo esgotado no fim do handler
D) Ler a variável de ambiente `AWS_LAMBDA_FUNCTION_TIMEOUT` a cada item

## 81 (marque 1)
Uma função invocada de forma assíncrona deve registrar em uma fila os eventos que falharem em todas as tentativas, com o erro retornado, e avisar um barramento do EventBridge quando tiver sucesso. Como fazer isso sem mudar o código?
A) Configurar uma fila de mensagens mortas no EventBridge para a função
B) Configurar uma fila de mensagens mortas na função e outra para os sucessos
C) Configurar um filtro de assinatura nos logs da função para os dois casos
D) Configurar destinos do Lambda, um em caso de falha e outro em caso de sucesso

## 82 (marque 1)
Uma função assíncrona envia códigos de verificação válidos por 5 minutos. Durante uma limitação, eventos com mais de uma hora foram processados e geraram mensagens inúteis. O que configurar?
A) Reduzir a idade máxima do evento assíncrono para 300 segundos
B) Reduzir para zero o número máximo de tentativas na configuração assíncrona
C) Reduzir a memória da função para que os eventos expirem antes
D) Reduzir o tempo limite de execução da função para 300 segundos

## 83 (marque 1)
Uma função Lambda processa mensagens de uma fila SQS. A equipe configurou uma fila de mensagens mortas na função, mas ela continua vazia, embora mensagens falhem repetidamente. Qual é o motivo?
A) A fila de mensagens mortas deve ser configurada na fila SQS de origem
B) A fila de mensagens mortas da função precisa ser do tipo FIFO para receber as falhas
C) A role da função não tem permissão para apagar mensagens da fila de origem
D) A função precisa retornar a mensagem com erro para que o Lambda a encaminhe

## 84 (marque 2)
Uma função recebe lotes de 10 mensagens do SQS. Quando uma falha, todas voltam à fila, e 9 são processadas de novo. Como fazer só a mensagem com erro ser repetida? Escolha duas.
A) Retornar em `batchItemFailures` os IDs das mensagens que falharam
B) Ativar `BisectBatchOnFunctionError` no mapeamento da origem de eventos
C) Retornar o código HTTP 207 com o resultado de cada mensagem
D) Ativar `ReportBatchItemFailures` no mapeamento da origem de eventos
E) Lançar uma exceção contendo o ID da mensagem que falhou

## 85 (marque 1)
Uma função Lambda atende uma API e também consome uma fila SQS. Quando a fila acumula, ela usa toda a concorrência da função e a API sofre limitação. Como limitar apenas o consumo da fila?
A) Definir uma concorrência reservada menor para a função
B) Definir uma concorrência provisionada para a versão `$LATEST` da função Lambda
C) Definir um tempo limite de visibilidade maior na fila SQS
D) Definir a concorrência máxima no mapeamento da origem de eventos do SQS

## 86 (marque 1)
Uma função Lambda consome uma fila SQS padrão com mensagens pequenas e constantes. Quase toda invocação recebe uma ou duas mensagens, e o custo por requisição está alto. Um atraso de até 1 minuto é aceitável. O que ajustar?
A) Aumentar o atraso de entrega da fila para 60 segundos
B) Aumentar o tempo limite de visibilidade da fila de origem para 60 segundos
C) Aumentar o tamanho do lote e definir uma janela de lote de 60 segundos
D) Aumentar a memória da função para processar cada mensagem mais rápido

## 87 (marque 1)
Uma tabela do DynamoDB tem streams ativados e uma função Lambda ligada a eles. A função só deve agir quando itens são excluídos, o que representa 1% dos eventos, e a equipe quer pagar só por essas invocações. O que fazer?
A) Criar uma condição na role para aceitar somente exclusões
B) Adicionar ao mapeamento um critério de filtro com `eventName` igual a `REMOVE`
C) Verificar no início da função se `eventName` é `REMOVE` e encerrar nos outros casos
D) Alterar o tipo de visualização do stream para `KEYS_ONLY`

## 88 (marque 2)
Um registro corrompido em um stream do DynamoDB faz a função Lambda falhar repetidamente e bloqueia o shard por horas. A equipe quer isolar o registro ruim, seguir adiante e saber qual lote falhou. O que configurar no mapeamento? Escolha duas.
A) Um destino em caso de falha para os registros descartados
B) Um número maior de lotes simultâneos por shard
C) Uma posição inicial `TRIM_HORIZON` no mapeamento existente
D) Uma política de redrive com `maxReceiveCount` no stream
E) Divisão do lote em caso de erro e um limite de tentativas

## 89 (marque 1)
Uma função Lambda lê um stream do Kinesis e não acompanha o volume: `IteratorAge` só cresce. O processamento é lento por registro e precisa manter a ordem por chave de partição. A equipe não quer aumentar o número de shards. O que ajustar?
A) Aumentar a concorrência reservada da função além do número de shards
B) Aumentar o `ParallelizationFactor` do mapeamento da origem
C) Aumentar a concorrência máxima em `ScalingConfig` no mapeamento
D) Aumentar o período de retenção do stream para 7 dias

## 90 (marque 1)
Uma função acionada pelo DynamoDB Streams precisa calcular a diferença entre o valor antigo e o novo de um item alterado, mas o evento traz apenas o valor novo. O que mudar?
A) Ler o item na tabela com `ConsistentRead` dentro da função
B) Usar no stream o tipo de visualização `NEW_AND_OLD_IMAGES`
C) Ler o item na tabela com `ReturnValues` dentro da função
D) Usar no stream o tipo de visualização `OLD_IMAGE`

## 91 (marque 1)
Uma função Lambda foi implantada com o código em `src/pedidos.py`, cujo ponto de entrada é a função `processar`. O arquivo zip mantém a pasta `src`. A invocação falha com `Runtime.ImportModuleError`. O handler está como `processar.pedidos`. Qual valor usar?
A) `src.processar.pedidos`
B) `src/pedidos.py`
C) `pedidos.processar`
D) `src.pedidos.processar`

## 92 (marque 1)
Uma ferramenta de monitoramento de terceiros precisa coletar telemetria de várias funções Lambda, em Node.js e Java, e enviar os dados mesmo depois que o handler responde. O código das funções não deve mudar. Como integrá-la?
A) Adicionar a ferramenta como destino de sucesso da invocação assíncrona
B) Adicionar a ferramenta como biblioteca importada no início de cada handler
C) Adicionar a ferramenta como variável de ambiente com o endereço do coletor
D) Adicionar a ferramenta como extensão externa, distribuída em uma camada

## 93 (marque 1)
Um fluxo de aprovação escrito em Python tem etapas com novas tentativas e pode esperar dias por uma resposta humana. A equipe quer manter toda a lógica em código comum dentro do Lambda, sem outro serviço de orquestração e sem pagar pela espera. O que usar?
A) Uma função comum do Lambda, com o tempo limite no máximo e uma pausa no código
B) Uma função durável do Lambda, com etapas e esperas do SDK de execução durável
C) Uma função que chama a si mesma a cada minuto até a aprovação
D) Um fluxo Standard do Step Functions, com uma função para cada etapa do processo

## 94 (marque 1)
Uma função Lambda precisa ser invocada quando objetos chegam a um bucket S3 da mesma conta. A role de execução tem todas as permissões de S3, mas a criação da notificação falha porque o S3 não consegue validar o destino. O que falta?
A) Uma permissão `s3:GetObject` para o serviço Lambda na política do bucket
B) Um mapeamento de origem de eventos entre o bucket e a função
C) Uma permissão na política baseada em recurso da função para `s3.amazonaws.com`
D) Uma permissão `lambda:InvokeFunction` na role de execução da função

## 95 (marque 2)
Uma função Lambda em Node.js gera relatórios de 40 MB e falha por exceder o tamanho máximo da resposta síncrona. O cliente deve receber os dados pelo mesmo HTTP, à medida que são gerados, por uma URL de função. O que é necessário? Escolha duas.
A) Compactar a resposta e codificá-la em base64
B) Configurar a URL da função com o modo `RESPONSE_STREAM`
C) Invocar a função com o tipo `Event` pela URL da função
D) Escrever o handler com `awslambda.streamifyResponse()`
E) Aumentar a memória da função para 10.240 MB

## 96 (marque 1)
Logs de auditoria no S3 são consultados com frequência por 60 dias. Depois, quase nunca são lidos, e uma restauração de até 48 horas é aceitável. Devem ser apagados após 7 anos. Qual configuração tem o menor custo de armazenamento sem código?
A) Uma regra de ciclo de vida que move para S3 Glacier Instant Retrieval aos 60 dias e expira aos 2555
B) Uma regra de ciclo de vida que move para S3 Glacier Deep Archive aos 60 dias e expira aos 2555
C) Uma função agendada que copia os logs para outro bucket e apaga os antigos
D) Uma regra de ciclo de vida que move para S3 Standard-IA aos 60 dias e expira aos 2555

## 97 (marque 2)
Um bucket com versionamento tem uma regra que expira objetos em 30 dias, mas o custo não para de crescer. O bucket guarda objetos que são sobrescritos todo dia. O que acrescentar ao ciclo de vida para liberar espaço e limpar marcadores inúteis? Escolha duas.
A) Uma ação `NoncurrentVersionExpiration` com o prazo desejado
B) Uma ação `Transition` para a classe S3 Standard-IA
C) Uma ação `AbortIncompleteMultipartUpload` de um dia
D) Uma ação que remova marcadores de exclusão expirados
E) Uma ação `Expiration` com prazo menor, de 7 dias

## 98 (marque 1)
O CloudWatch mostra que um bucket ocupa muito mais do que a soma dos objetos listados. O bucket não tem versionamento, e uma aplicação envia arquivos grandes que às vezes são interrompidos. Como evitar esse custo de forma automática?
A) Criar uma regra de ciclo de vida com `Expiration` para todos os objetos
B) Criar uma regra de ciclo de vida com `AbortIncompleteMultipartUpload`
C) Ativar o versionamento e expirar as versões não atuais
D) Ativar o S3 Intelligent-Tiering em todo o bucket

## 99 (marque 1)
Uma aplicação grava sessões no DynamoDB com o atributo `expiraEm` e ativou o TTL nele. Semanas depois, nenhum item foi apagado. O valor gravado é a string `2027-01-15T10:00:00Z`. Qual é a correção?
A) Gravar o atributo como Number, em segundos desde a época Unix
B) Gravar o atributo como Number, em milissegundos desde a época Unix
C) Gravar o atributo como String, no fuso horário da Região da tabela
D) Definir o atributo como chave de classificação da tabela

## 100 (marque 1)
Uma tabela do DynamoDB usa TTL para expirar cupons. Clientes ainda conseguem usar cupons vencidos havia poucas horas, porque os itens continuam aparecendo nas consultas. Como corrigir?
A) Comparar a expiração com a hora atual na leitura e desconsiderar os vencidos
B) Usar leitura fortemente consistente em todas as consultas de cupons
C) Aumentar a capacidade de gravação para acelerar a exclusão por TTL
D) Desativar e reativar o TTL da tabela para forçar a exclusão imediata

## 101 (marque 1)
Arquivos em um bucket S3, todos com mais de 1 MB, têm padrão de acesso desconhecido e que muda sem aviso. A equipe quer reduzir custo, sem taxa de recuperação e sem perder o acesso em milissegundos. O que escolher?
A) S3 Standard-IA, com uma regra de ciclo de vida aos 30 dias para todos os objetos
B) S3 Glacier Flexible Retrieval, com restauração expressa quando houver acesso
C) S3 Intelligent-Tiering, sem ativar as camadas de arquivamento opcionais
D) S3 One Zone-IA, com replicação para outro bucket na mesma Região

## 102 (marque 1)
Um jogo precisa mostrar em tempo real os 100 melhores entre 5 milhões de jogadores, com atualizações constantes e resposta abaixo de 1 ms. O placar pode ser reconstruído a partir de outra base. Qual armazenamento usar?
A) Uma tabela do Amazon RDS com índice na coluna de pontuação
B) Conjuntos ordenados do Amazon ElastiCache com Valkey
C) Conjuntos de dados do Amazon ElastiCache com Memcached
D) Uma tabela do Amazon DynamoDB lida com `Scan` e ordenada na aplicação

## 103 (marque 1)
Um sistema financeiro precisa de junções complexas entre dezenas de tabelas, relatórios ad hoc em SQL, integridade referencial e transações entre várias entidades. O volume varia muito ao longo do dia. Qual opção exige menos gestão de capacidade?
A) Amazon RDS com uma instância dimensionada para o pico de uso
B) Amazon Athena com os dados guardados no S3
C) Amazon Aurora com capacidade Serverless v2
D) Amazon DynamoDB no modo de capacidade sob demanda

## 104 (marque 1)
Uma aplicação guarda documentos de 2 MB com metadados pesquisáveis por cliente e data. Ao gravar tudo em um item do DynamoDB, ocorre erro de tamanho. Qual é o desenho recomendado?
A) Guardar o documento no S3 e, no DynamoDB, os metadados e a chave do objeto
B) Guardar o documento no DynamoDB no tipo Binary, com o TTL ativado
C) Guardar o documento e os metadados em tags do objeto no S3
D) Guardar o documento no DynamoDB dividido em partes de 400 KB por atributo

## 105 (marque 1)
Uma loja mantém o catálogo no DynamoDB e precisa oferecer busca por texto livre, com tolerância a erros de digitação e ordenação por relevância. O DynamoDB deve continuar como fonte principal, com pouco código de integração. O que fazer?
A) Sincronizar a tabela com o Amazon OpenSearch Service por integração zero-ETL
B) Criar um índice secundário global com a descrição do produto como chave
C) Colocar um cluster do DynamoDB Accelerator na frente da tabela
D) Usar `Scan` com a função `contains` na expressão de filtro da descrição

## 106 (marque 1)
Uma aplicação lê repetidamente os mesmos itens populares de uma tabela do DynamoDB e precisa de latência em microssegundos. Leituras eventualmente consistentes são aceitas, e a equipe quer mudar o mínimo de código. O que adicionar?
A) Um cluster do DynamoDB Accelerator (DAX)
B) Um cluster do Amazon ElastiCache com lógica cache-aside
C) Uma capacidade de leitura provisionada maior na tabela
D) Uma tabela global do DynamoDB com réplica em outra Região

## 107 (marque 2)
Um cache no ElastiCache usa carregamento sob demanda (lazy loading), sem expiração. Após mudanças de preço no banco, usuários veem valores antigos por dias. A equipe quer dados atuais logo após cada gravação e um limite para dados esquecidos. O que adotar? Escolha duas.
A) Atualizar o cache a cada gravação no banco (write-through)
B) Mudar a política de remoção para `noeviction`
C) Aumentar o número de réplicas de leitura do cache
D) Pré-carregar todo o catálogo ao iniciar a aplicação
E) Definir um TTL para as chaves gravadas no cache

## 108 (marque 1)
Um painel executa as mesmas consultas SQL pesadas em um Amazon RDS for PostgreSQL centenas de vezes por minuto. Os resultados podem ter até 5 minutos de atraso. Como aliviar o banco com a resposta mais rápida?
A) Guardar os resultados no DynamoDB Accelerator com TTL de 5 minutos
B) Criar uma réplica de leitura do banco e apontar o painel para ela
C) Converter o banco para uma implantação Multi-AZ com uma instância em espera
D) Guardar os resultados no Amazon ElastiCache com TTL de 5 minutos

## 109 (marque 1)
Um CloudFront na frente de uma API tem taxa de acerto de cache próxima de zero. A política de cache inclui todos os cabeçalhos, cookies e parâmetros, mas a resposta só varia conforme o parâmetro `idioma`. O que ajustar?
A) Ativar o Origin Shield na Região mais próxima da origem
B) Incluir na chave de cache apenas o parâmetro `idioma`
C) Aumentar o TTL máximo da política de cache para um ano
D) Ativar a compactação automática dos objetos na distribuição

## 110 (marque 1)
Uma tabela do DynamoDB registra votos ao vivo com o ID do candidato como chave de partição. São 3 candidatos, e as gravações são limitadas mesmo com capacidade de sobra na tabela. É preciso ter o total por candidato. Qual desenho resolve?
A) Acrescentar um índice secundário global com o ID do candidato como chave de partição
B) Mudar a tabela para o modo sob demanda, mantendo a chave atual
C) Acrescentar uma chave de classificação com a data e a hora de cada voto
D) Acrescentar um sufixo aleatório à chave do candidato e somar as partes na leitura

## 111 (marque 2)
Depois de atualizar o saldo no DynamoDB, a aplicação lê de imediato e às vezes vê o valor antigo. A leitura usa um índice secundário global. Quais mudanças, juntas, garantem que a leitura reflita a gravação? Escolha duas.
A) Informar `ConsistentRead` como verdadeiro na consulta ao índice
B) Informar `ConsistentRead` como verdadeiro na leitura
C) Ler o item diretamente na tabela pela chave primária
D) Projetar todos os atributos da tabela no índice global
E) Aumentar a capacidade de leitura do índice global

## 112 (marque 1)
Uma tabela de pedidos do DynamoDB tem `clienteId` como chave de partição e `dataPedido` como chave de classificação. Para listar os pedidos de um cliente em janeiro, o código usa `Scan` com filtro e está lento e caro. Qual é a melhor alternativa?
A) `Query` com `clienteId` e `BETWEEN` em `dataPedido`
B) `Query` com `clienteId` e filtro por mês feito na aplicação
C) `BatchGetItem` com todas as datas possíveis de janeiro
D) `Scan` paralelo com vários segmentos e o mesmo filtro

## 113 (marque 1)
Uma tabela do DynamoDB em produção tem `pedidoId` como chave primária. Surgiu a necessidade de listar pedidos por `status`, ordenados por data, sem recriar a tabela nem indisponibilidade. O que fazer?
A) Adicionar um índice secundário global com `status` e a data como chaves
B) Ativar o DynamoDB Streams e listar os pedidos a partir dos registros
C) Adicionar um índice secundário local com `status` e a data como chaves
D) Alterar a chave primária da tabela para `status` com a data

## 114 (marque 1)
Ao projetar uma nova tabela do DynamoDB com `contaId` e `data` como chaves, a equipe precisa também consultar as transações de uma conta ordenadas por `valor`, com leitura fortemente consistente. Cada conta terá menos de 1 GB. O que definir?
A) Uma expressão de filtro por `valor` nas consultas da tabela
B) Um índice secundário local com `valor` como chave de classificação
C) Um índice secundário global com `contaId` e `valor` como chaves
D) Uma tabela adicional com `valor` como chave de partição

## 115 (marque 1)
Uma tabela do DynamoDB com capacidade provisionada deve atender a 20 leituras fortemente consistentes por segundo de itens de 10 KB. Quantas unidades de capacidade de leitura (RCU) são necessárias?
A) 30 RCU
B) 200 RCU
C) 50 RCU
D) 60 RCU

## 116 (marque 2)
Uma consulta ao DynamoDB retorna 5 itens, mas consome capacidade equivalente a 800. Ela usa uma `FilterExpression` sobre um atributo que não é chave. O que explica o consumo e como reduzi-lo? Escolha duas.
A) O filtro cria uma cópia temporária dos itens, cobrada como gravação
B) O filtro é aplicado depois da leitura, então tudo que foi lido é cobrado
C) Um valor de `Limit` igual a 5 devolve os mesmos cinco itens com menos leitura
D) Um índice cuja chave inclua o atributo reduz os itens lidos
E) Uma `ProjectionExpression` com menos atributos reduz a capacidade consumida

## 117 (marque 1)
Dois operadores editam o mesmo cadastro no DynamoDB, e a última gravação apaga a mudança do outro. Conflitos são raros, e a equipe quer detectá-los sem bloquear o item. O que implementar?
A) Um item de trava criado antes da edição e apagado ao terminar
B) Uma leitura fortemente consistente imediatamente antes de cada gravação
C) Uma chamada `PutItem` com o cadastro completo em vez de `UpdateItem`
D) Um atributo de versão conferido por condição e incrementado a cada gravação

## 118 (marque 1)
Ao fechar uma compra, a aplicação deve criar o pedido e baixar o estoque em duas tabelas do DynamoDB na mesma Região. Se o estoque for insuficiente, nada pode ser gravado. Como implementar?
A) `PutItem` do pedido seguido de `UpdateItem` condicional do estoque
B) `TransactWriteItems` com um `Put` e um `Update` condicionado ao estoque
C) `ExecuteStatement` com uma instrução PartiQL para cada tabela
D) `BatchWriteItem` com o pedido e a baixa de estoque no mesmo lote

## 119 (marque 2)
Uma carga usa `BatchWriteItem` para gravar 100 mil itens no DynamoDB. Não há exceções, mas faltam itens ao final. O que o código deve fazer? Escolha duas.
A) Aumentar o lote para 100 itens por chamada
B) Ativar a leitura fortemente consistente na tabela
C) Aplicar espera exponencial entre os reenvios
D) Reenviar os itens devolvidos em `UnprocessedItems`
E) Reenviar o lote inteiro quando a chamada retornar 200

## 120 (marque 1)
Um contador de visualizações é atualizado por centenas de processos. O código lê o valor no DynamoDB, soma 1 e grava, e o total final fica menor que o real. Pequenas repetições em caso de falha são aceitáveis. Qual é a correção mais simples?
A) Usar `UpdateItem` com a expressão `ADD visualizacoes :um`
B) Usar `BatchWriteItem` para agrupar as gravações dos processos
C) Usar `GetItem` com leitura fortemente consistente antes de gravar
D) Usar `PutItem` com a condição `attribute_not_exists` no contador

## 121 (marque 1)
Uma função Lambda que chama uma API pública de câmbio funcionava bem. Depois de ser conectada a sub-redes privadas de uma VPC para acessar o Amazon RDS, toda chamada à API externa termina em timeout, mas o banco responde. O que resolve o problema?
A) Mover a função para uma sub-rede pública que tenha rota para o internet gateway
B) Rotear as sub-redes privadas da função para um NAT gateway em sub-rede pública
C) Criar um gateway endpoint na VPC e associá-lo às tabelas de rotas da função
D) Aumentar o timeout da função e o número de novas tentativas do cliente HTTP

## 122 (marque 1)
Uma API REST do Amazon API Gateway usa integração proxy com Lambda. O cliente recebe 502, porém os logs da função mostram execução concluída sem erro, retornando diretamente um objeto com os dados do pedido. Qual é a causa mais provável?
A) A resposta da função não segue o formato com `statusCode` e `body` em texto
B) A função excedeu o tempo máximo de integração configurado no método da API
C) A API não tem permissão na política baseada em recurso para invocar a função
D) A função atingiu o limite de simultaneidade reservada durante a chamada

## 123 (marque 1)
Uma função Lambda recebe permissão `s3:PutObject` em um bucket, mas a gravação falha com AccessDenied. O bucket usa por padrão criptografia SSE-KMS com uma chave gerenciada pelo cliente. A política do bucket não tem negações. O que o desenvolvedor deve verificar primeiro?
A) Se o código envia o cabeçalho com o algoritmo de criptografia do objeto
B) Se a role da função tem `s3:GetBucketLocation` no bucket de destino
C) Se a role da função tem `kms:GenerateDataKey` na chave usada pelo bucket
D) Se a role da função tem `kms:CreateGrant` para o serviço Amazon S3

## 124 (marque 1)
Trabalhadores no Amazon EC2 leem uma fila SQS padrão. Cada mensagem leva cerca de 90 segundos para ser processada e apagada, e a mesma mensagem costuma ser processada por dois trabalhadores. O tempo limite de visibilidade é o padrão. Qual correção trata a causa?
A) Configurar um atraso de entrega na fila maior que a duração do processamento
B) Aumentar o tempo limite de visibilidade para além da duração do processamento
C) Aumentar o tempo de espera do recebimento para ativar o long polling na fila
D) Aumentar o período de retenção das mensagens para o máximo de 14 dias

## 125 (marque 1)
Uma tabela DynamoDB sob demanda registra votos de um programa ao vivo, com o id do programa como chave de partição. As gravações falham, e a exceção traz o motivo `TableWriteKeyRangeThroughputExceeded`. Qual ação corrige o problema?
A) Converter a tabela para o modo provisionado com mais unidades de gravação
B) Distribuir as gravações acrescentando um sufixo calculado à chave de partição
C) Pedir aumento da cota de unidades de gravação por tabela no Service Quotas
D) Elevar o limite máximo de gravação sob demanda configurado para a tabela

## 126 (marque 1)
Uma função Lambda é acionada por objetos criados em um bucket do Amazon S3, gera uma miniatura e grava o resultado no mesmo bucket. Minutos após o deploy, as invocações disparam e a métrica `RecursiveInvocationsDropped` aparece. Qual é a correção mais segura?
A) Definir a simultaneidade reservada da função com o valor de uma execução
B) Criar uma fila de mensagens mortas para as invocações assíncronas da função
C) Desativar a detecção de loops recursivos na configuração da função
D) Gravar as miniaturas em um bucket diferente do que aciona a função

## 127 (marque 1)
Clientes que invocam uma função Lambda de forma síncrona recebem 429. No CloudWatch, `Errors` está em zero, `Invocations` está estável e `Throttles` cresce. A função tem simultaneidade reservada de 20, e a conta tem folga. O que o desenvolvedor deve concluir?
A) A conta atingiu a cota regional de execuções e precisa de aumento de cota
B) A função está com memória insuficiente e o ambiente de execução é encerrado
C) A função esgotou a simultaneidade reservada, e o limite precisa ser revisto
D) O código da função lança exceções que não estão sendo gravadas nos logs

## 128 (marque 2)
Uma função Lambda consome um stream do Kinesis. Desde ontem, um único registro com formato inválido faz o lote falhar, a métrica `IteratorAge` cresce sem parar e registros posteriores do shard não avançam. Quais ajustes no mapeamento de origem de eventos isolam o registro ruim sem perder sua referência? Escolha duas.
A) Aumentar o fator de paralelização para processar mais lotes por shard
B) Configurar um destino em caso de falha para os lotes que forem descartados
C) Aumentar o tamanho do lote para diluir o registro inválido entre os demais
D) Ativar a divisão do lote em caso de erro e limitar o número de tentativas
E) Alterar a posição inicial do mapeamento existente para `LATEST`

## 129 (marque 1)
No AWS X-Ray, um desenvolvedor precisa listar somente os rastreamentos em que o serviço `pagamentos` respondeu com erro 5xx, ignorando erros do cliente e limitação de requisições. Qual expressão de filtro deve usar?
A) `service("pagamentos") { responsetime > 5 }`
B) `service("pagamentos") { throttle = true }`
C) `service("pagamentos") { error = true }`
D) `service("pagamentos") { fault = true }`

## 130 (marque 1)
Uma requisição passa pelo serviço A e depois pelo serviço B, ambos em contêineres instrumentados e enviando dados ao AWS X-Ray. Porém cada um aparece em um rastreamento separado, sem ligação no mapa. O que provavelmente está faltando?
A) O serviço A repassar o contexto de rastreamento no cabeçalho da chamada HTTP a B
B) O serviço B gravar o id do cliente como metadado em cada segmento enviado
C) A regra de amostragem registrar 100% das requisições que chegam aos serviços
D) As duas tasks usarem a mesma role do IAM para enviar segmentos ao X-Ray

## 131 (marque 1)
Usuários reclamam de lentidão esporádica em uma API apoiada por Lambda. O painel mostra a média de `Duration` estável em 120 ms. O desenvolvedor precisa confirmar se uma pequena parcela das requisições está muito lenta, sem alterar código. O que fazer?
A) Exibir a métrica `Invocations` com a estatística Maximum no período
B) Exibir a métrica `Duration` com a estatística Sum no mesmo período
C) Exibir a métrica `Duration` com a estatística p99 no mesmo período
D) Exibir a métrica `Duration` com a estatística Average em período menor

## 132 (marque 1)
Uma aplicação grava logs em JSON com os campos `nivel` e `rota` no CloudWatch Logs. O desenvolvedor precisa saber quantos erros cada rota teve a cada 5 minutos na última hora. Qual consulta do CloudWatch Logs Insights atende?
A) `filter nivel = "ERROR" | stats count(*) by rota, bin(5m)`
B) `stats count(*) by nivel, rota | filter bin(5m) = "ERROR"`
C) `filter nivel = "ERROR" | sort @timestamp desc | limit 5`
D) `filter nivel = "ERROR" | display rota, @timestamp, bin(5m)`

## 133 (marque 1)
Um serviço legado grava no CloudWatch Logs linhas de texto como `pedido=123 tempo=87ms status=OK`. O desenvolvedor não pode alterar o serviço e quer calcular o tempo médio com o CloudWatch Logs Insights. Qual comando torna isso possível?
A) `dedup`, para remover as mensagens repetidas antes de calcular a média
B) `pattern`, para agrupar as mensagens semelhantes em estruturas recorrentes
C) `parse`, para extrair o valor de tempo de `@message` em um campo temporário
D) `diff`, para comparar as mensagens com as do período anterior equivalente

## 134 (marque 1)
Um desenvolvedor quer medir, só com os logs já existentes de uma função Lambda, quantas invocações tiveram inicialização a frio e qual a duração média dessa inicialização. Como fazer isso?
A) Consultar no Logs Insights os eventos `REPORT` e agregar o campo `@initDuration`
B) Consultar a métrica `Duration` da função usando a estatística de valor máximo
C) Consultar no Logs Insights os eventos `START` e agregar o campo `@timestamp`
D) Consultar a métrica `ConcurrentExecutions` da função usando a estatística média

## 135 (marque 1)
O suporte pesquisa o tempo todo um `pedidoId` em dezenas de log groups JSON da classe Standard. Cada consulta no Logs Insights varre terabytes e demora. Como reduzir o volume varrido e acelerar a busca com o mínimo de mudança?
A) Criar um filtro de métrica para `pedidoId` e pesquisar o valor nas métricas
B) Criar um índice de campo para `pedidoId` e usar `filterIndex` nas consultas
C) Migrar os log groups para a classe Essentials e manter as mesmas consultas
D) Incluir `limit 1` nas consultas para que a varredura pare no primeiro achado

## 136 (marque 1)
Logo após um deploy, um serviço passou a gravar milhares de linhas por minuto. A equipe quer descobrir rapidamente que tipos de mensagem são novos em relação à hora anterior, sem conhecer os textos de antemão. Qual recurso do CloudWatch Logs Insights usar?
A) O comando `unmask`, que revela o conteúdo protegido das mensagens novas
B) O comando `sort`, que ordena as mensagens da mais nova para a mais antiga
C) O comando `diff`, que compara os padrões com os do período anterior
D) O comando `parse`, que extrai campos de cada mensagem do novo período

## 137 (marque 1)
Durante um teste de um novo endpoint, o desenvolvedor quer ver os eventos do log group aparecerem na tela à medida que são ingeridos, destacando os que contêm o próprio id de teste. Qual recurso é o mais indicado?
A) Uma sessão do CloudWatch Logs Live Tail com um padrão de filtro
B) Um filtro de métrica com o id de teste ligado a um alarme do CloudWatch
C) Uma consulta agendada do Logs Insights executada a cada minuto
D) Uma exportação do log group para o Amazon S3 consultada no Athena

## 138 (marque 1)
Alguém alterou as variáveis de ambiente de uma função Lambda há três dias e causou uma falha. O desenvolvedor precisa descobrir qual identidade fez a alteração e quando. Onde procurar?
A) No log group da função, pelas linhas emitidas na inicialização do ambiente
B) No AWS X-Ray, pelos rastreamentos das invocações feitas no dia da alteração
C) Nas métricas do CloudWatch, pela mudança no número de invocações da função
D) No histórico de eventos do CloudTrail, pela chamada de atualização da configuração

## 139 (marque 1)
Uma atualização de stack do CloudFormation falhou e a reversão também: a stack está em `UPDATE_ROLLBACK_FAILED` porque um security group foi apagado manualmente fora do CloudFormation. A stack precisa voltar a aceitar atualizações sem ser recriada. O que fazer?
A) Continuar a reversão, corrigindo o recurso ou indicando que ele seja ignorado
B) Executar uma nova atualização da stack com o template da versão anterior
C) Ativar a proteção contra encerramento e repetir a última atualização da stack
D) Executar a detecção de desvios para que o CloudFormation recrie o recurso

## 140 (marque 1)
A criação de uma stack com 40 recursos falha no último, uma função Lambda, e o CloudFormation apaga tudo. Cada tentativa leva 25 minutos. O desenvolvedor quer corrigir só o recurso com falha e retomar do ponto em que parou. Qual opção usar?
A) Aumentar o tempo limite de criação configurado para a stack
B) Validar a sintaxe do template antes de cada nova tentativa
C) Definir `DeletionPolicy: Retain` em todos os recursos do template
D) Preservar os recursos provisionados com sucesso ao criar a stack

## 141 (marque 1)
Um template do CloudFormation usa um recurso personalizado apoiado por Lambda. A função executa a tarefa em 5 segundos e termina sem erro nos logs, mas a stack fica parada por muito tempo em `CREATE_IN_PROGRESS` e depois falha. Qual é a causa mais provável?
A) A função não envia a resposta de sucesso ou falha à URL recebida no evento
B) A função não retorna um objeto com `statusCode` ao fim do processamento
C) A função não foi declarada no mesmo template que define o recurso
D) A função não tem permissão para descrever a stack que solicitou a criação

## 142 (marque 1)
Um deploy do CodeDeploy em instâncias EC2 falha no evento `AfterInstall` com a mensagem de que o script retornou código diferente de zero. O desenvolvedor precisa ver a saída completa do script na instância. Onde ela está?
A) No arquivo `scripts.log`, na pasta do deployment sob a raiz do agente
B) No log de estado da instância, disponível pelo console do Amazon EC2
C) No arquivo `appspec.yml`, na raiz do pacote baixado pelo agente
D) No histórico de eventos do CloudTrail da conta em que ocorreu o deploy

## 143 (marque 1)
Um deploy do CodeDeploy no EC2 com load balancer falha no evento `AllowTraffic`, sem nenhum erro nos logs do deployment. Os scripts anteriores terminaram com sucesso. O que o desenvolvedor deve investigar?
A) O acesso da instância ao bucket do S3 que armazena o pacote da aplicação
B) As permissões do sistema de arquivos usadas nos scripts do evento `BeforeInstall`
C) A versão do agente do CodeDeploy, que pode não reconhecer o arquivo AppSpec
D) As verificações de integridade do target group, que podem estar mal configuradas

## 144 (marque 1)
Um projeto do CodeBuild compila uma imagem de contêiner. O log da fase `build` mostra `Cannot connect to the Docker daemon`. A imagem gerenciada do ambiente é uma imagem Linux padrão. Qual é a correção?
A) Ativar o modo privilegiado no ambiente do projeto
B) Conectar o projeto do CodeBuild a uma VPC com NAT gateway
C) Conceder à role do projeto acesso total ao Amazon ECR
D) Mover os comandos do Docker para a fase `post_build`

## 145 (marque 2)
Tasks do Amazon ECS no Fargate, em sub-redes privadas sem NAT, param antes de iniciar com `CannotPullContainerError` por timeout ao acessar o Amazon ECR. A empresa proíbe rota para a internet. O que deve existir na VPC? Escolha duas.
A) Um internet gateway anexado à VPC e IP público nas tasks do serviço
B) Interface endpoints do ECR para as APIs `ecr.api` e `ecr.dkr`
C) Um gateway endpoint do ECR na tabela de rotas das sub-redes privadas
D) Um gateway endpoint do Amazon S3 na tabela de rotas das sub-redes
E) Um interface endpoint do Amazon EC2 para criar as interfaces de rede das tasks

## 146 (marque 1)
Uma task do Amazon ECS é reiniciada várias vezes por dia. O `describe-tasks` mostra código de saída 137 e o motivo `OutOfMemoryError: Container killed due to memory usage`. O código foi revisado e não há vazamento. Qual ação é a mais adequada?
A) Aumentar o tempo de parada do contêiner na definição da task do serviço
B) Aumentar o limite de memória do contêiner na definição de task
C) Aumentar o número desejado de tasks na configuração do serviço
D) Aumentar o período de carência do health check na configuração do serviço

## 147 (marque 1)
Um pod no Amazon EKS está em `CrashLoopBackOff`. O contêiner atual acabou de reiniciar e seu log está vazio. Qual comando mostra a mensagem emitida antes da última queda?
A) `kubectl rollout status deploy/NOME`
B) `kubectl get pod NOME_POD -o wide`
C) `kubectl logs NOME_POD --previous`
D) `kubectl logs NOME_POD --follow`

## 148 (marque 1)
Uma fila SQS foi inscrita em um tópico SNS padrão por meio de um template. As publicações retornam sucesso, a inscrição está confirmada, mas nada chega à fila. As métricas do tópico mostram entregas com falha. Não há filtro nem criptografia com KMS. O que corrigir?
A) A role do publicador, permitindo a ação `sqs:SendMessage` na fila
B) A role do consumidor, permitindo a ação `sns:Subscribe` no tópico
C) A política da fila, permitindo ao tópico a ação `sqs:SendMessage`
D) A política do tópico, permitindo à fila a ação `sns:Publish`

## 149 (marque 1)
Uma aplicação web chama do navegador uma API REST com integração proxy Lambda. A preflight `OPTIONS` funciona, mas o `GET` é bloqueado pelo navegador por falta de `Access-Control-Allow-Origin`. Pelo `curl`, o `GET` retorna 200. O que corrigir?
A) Incluir o cabeçalho CORS na resposta montada pelo código da função
B) Incluir a origem da página na política de recursos associada à API
C) Incluir o cabeçalho CORS na resposta simulada do método `OPTIONS`
D) Incluir o cabeçalho CORS na requisição enviada pelo código da página

## 150 (marque 2)
Uma regra do EventBridge deveria enviar eventos a uma fila SQS. As métricas mostram `TriggeredRules` crescendo junto com `FailedInvocations`, e a fila segue vazia. Quais ações ajudam a corrigir a entrega e a não perder os próximos eventos que falharem? Escolha duas.
A) Trocar o barramento padrão por um barramento personalizado novo
B) Aumentar o período de retenção configurado para a fila de destino
C) Revisar a política da fila para que a regra possa enviar mensagens
D) Associar uma fila de mensagens mortas ao destino da regra
E) Ampliar o padrão de eventos da regra para aceitar mais origens

## 151 (marque 1)
Um alarme do CloudWatch indica aumento de erros em uma API. O desenvolvedor de plantão não conhece bem o sistema e quer que uma IA correlacione métricas, logs e eventos de deploy e proponha hipóteses de causa raiz, direto no console e sem configuração prévia. O que usar?
A) Iniciar uma investigação do CloudWatch a partir do alarme
B) Criar um canário do CloudWatch Synthetics para o endpoint
C) Criar um detector de anomalias no log group da aplicação
D) Pedir ao CloudWatch uma consulta gerada em linguagem natural

## 152 (marque 1)
Uma equipe quer que incidentes comecem a ser investigados de forma autônoma quando um alerta chega, cruzando telemetria, repositório de código e deploys, com plano de mitigação e avisos no Slack. Qual serviço atende com menos desenvolvimento?
A) AWS Compute Optimizer, com as recomendações exportadas para o canal da equipe
B) AWS Ops Agent, com um espaço de agente conectado às ferramentas da equipe
C) Amazon EventBridge, com uma regra que envia o texto do alarme ao Slack
D) AWS X-Ray, com grupos de rastreamento criados para cada serviço monitorado

## 153 (marque 1)
Um defeito complexo no cálculo de frete já foi corrigido duas vezes, e cada correção quebrou outro comportamento. A equipe usa o Kiro e quer que a causa raiz seja analisada e que o comportamento que não pode mudar fique registrado antes de alterar o código. O que usar?
A) Um arquivo de steering, que descreve a pilha de tecnologia e as convenções do projeto
B) Uma bugfix spec, que registra defeito, comportamento esperado e o que deve ser mantido
C) Um hook de salvamento, que executa o linter a cada arquivo alterado pelo agente
D) Um servidor MCP de documentação, que permite ao agente consultar as páginas da AWS

## 154 (marque 1)
Uma analista precisa consultar logs de produção no CloudWatch Logs Insights para achar as dez requisições mais lentas, mas não domina a linguagem de consulta. Os dados devem ficar no CloudWatch. Qual é o caminho mais rápido?
A) Exportar os logs para o Amazon S3 e consultar os arquivos com SQL no Athena
B) Criar um filtro de métrica para a latência e ler o maior valor em um painel
C) Criar uma assinatura do log group e indexar os eventos no OpenSearch Service
D) Descrever a pergunta em linguagem natural no editor e revisar a consulta gerada

## 155 (marque 1)
Uma ferramenta de IA analisou um erro de acesso negado e sugeriu trocar a política da role da função por `Action: "*"` e `Resource: "*"`. O log mostra que falhou apenas `dynamodb:Query` em um índice secundário. Como o desenvolvedor deve usar a sugestão?
A) Aplicar a política sugerida em produção e reduzi-la na próxima revisão
B) Descartar o diagnóstico e recriar a tabela com o índice em outra chave
C) Conferir a causa no log e conceder só `dynamodb:Query` no ARN do índice
D) Conceder `dynamodb:*` em todas as tabelas para evitar novos erros parecidos

## 156 (marque 1)
Uma execução de um fluxo Standard do AWS Step Functions falhou no oitavo de dez passos por indisponibilidade de um serviço externo, já normalizado. Os sete primeiros passos são caros e não devem ser repetidos. O que fazer?
A) Converter o fluxo para o tipo Express e iniciar de novo a execução
B) Usar o redrive da execução para retomar a partir do passo que falhou
C) Iniciar uma nova execução informando a mesma entrada da que falhou
D) Adicionar um bloco `Retry` ao oitavo passo e aguardar a nova tentativa

## 157 (marque 1)
Funções Lambda em Python gravam logs em texto com a biblioteca `logging`. A equipe quer logs JSON pesquisáveis por nível, incluindo os logs de sistema da Lambda, sem mudar o código. Qual ação atende?
A) Adicionar uma assinatura que converta os eventos em JSON
B) Adicionar uma camada com biblioteca própria de formatação
C) Alterar a classe do log group da função para Essentials
D) Alterar o formato de log da função para JSON na configuração

## 158 (marque 1)
Um pedido passa por API Gateway, três funções Lambda e uma fila SQS. Ao investigar uma falha, a equipe não consegue reunir as linhas de log de um mesmo pedido. Qual prática de logging resolve isso?
A) Gravar em cada log o id da requisição gerado pela própria invocação da Lambda
B) Gravar todos os logs no nível DEBUG para registrar mais detalhes do pedido
C) Propagar um id de correlação e gravá-lo como campo em todo log estruturado
D) Gravar os logs das três funções em um mesmo log group compartilhado por elas

## 159 (marque 1)
Uma função Lambda usa formato de log JSON e emite muitas mensagens DEBUG, que respondem pela maior parte do custo do CloudWatch Logs em produção. No ambiente de testes elas são úteis. Como cortar o custo em produção sem alterar o código?
A) Definir a retenção do log group de produção para o prazo de um dia
B) Criar uma assinatura que descarte as mensagens de nível DEBUG
C) Criar um filtro de métrica que ignore as mensagens de nível DEBUG
D) Definir o nível de log da aplicação como INFO na função de produção

## 160 (marque 1)
Um serviço gera grande volume de logs que só são lidos em investigações raras, sempre por consultas no Logs Insights. A equipe não usa assinaturas, Live Tail nem filtros de métrica. Como reduzir o custo de ingestão mantendo os logs no CloudWatch?
A) Criar índices de campo no log group para diminuir os dados consultados
B) Alterar para Essentials a classe do log group que o serviço já utiliza
C) Criar um log group na classe Essentials e direcionar o serviço a ele
D) Reduzir para sete dias a retenção do log group que o serviço já utiliza

## 161 (marque 1)
Uma função Lambda de alto volume chama `PutMetricData` a cada pedido para publicar o valor da venda, o que aumenta a latência e às vezes sofre limitação. A métrica precisa continuar por pedido. Qual mudança é a melhor?
A) Chamar `PutMetricData` com alta resolução para agrupar os pedidos
B) Gravar a métrica nos logs no formato de métrica incorporada (EMF)
C) Gravar a métrica em uma tabela do DynamoDB lida por um painel próprio
D) Chamar `PutMetricData` em uma segunda função invocada de forma síncrona

## 162 (marque 1)
Após adotar o EMF, a conta de métricas personalizadas do CloudWatch disparou. O código define `clienteId`, com 200 mil valores, como dimensão. A equipe só cria gráficos por `operacao`, mas às vezes pesquisa um cliente. O que mudar?
A) Manter as duas dimensões e encurtar a retenção do log group da função
B) Manter `operacao` como dimensão e gravar `clienteId` como propriedade do log
C) Manter `clienteId` como dimensão e remover `operacao` dos eventos do log
D) Manter as duas dimensões e publicar os valores com a resolução padrão

## 163 (marque 1)
Um sistema de negociação precisa detectar em até 10 segundos a queda na taxa de ordens processadas, usando uma métrica própria. Como configurar a métrica e o alarme no CloudWatch?
A) Métrica com `StorageResolution` 1 e alarme com período de 60 segundos
B) Métrica com `StorageResolution` 60 e alarme avaliado em 1 de 1 período
C) Métrica com `StorageResolution` 1 e alarme com período de 10 segundos
D) Métrica com `StorageResolution` 60 e alarme com período de 10 segundos

## 164 (marque 1)
Uma aplicação de terceiros, cujo código não pode ser alterado, já envia logs ao CloudWatch Logs. A equipe quer um alarme quando a frase `falha no pagamento` aparecer mais de 10 vezes em 5 minutos. Qual solução exige menos esforço?
A) Uma sessão do Live Tail filtrada pela frase, observada pela equipe
B) Uma assinatura para o Amazon Data Firehose e uma consulta no Athena
C) Uma função Lambda agendada que consulte os logs e envie e-mails
D) Um filtro de métrica no log group e um alarme sobre a métrica criada

## 165 (marque 1)
Um desenvolvedor quer um alarme quando a memória de instâncias EC2 passar de 85%, mas não encontra a métrica no namespace `AWS/EC2`. O que deve fazer?
A) Ativar o monitoramento detalhado nas instâncias do serviço
B) Consultar a métrica `StatusCheckFailed` de cada instância
C) Instalar o agente do CloudWatch e configurar a coleta de memória
D) Ativar os logs do console serial e criar um filtro de métrica

## 166 (marque 1)
A simultaneidade de Lambda da conta já chegou ao limite uma vez e derrubou várias APIs. A equipe quer ser avisada por e-mail quando o uso atingir 80% da cota, sem escrever código. Como fazer?
A) Criar no EventBridge uma regra agendada que leia a cota e notifique via SNS
B) Criar no AWS Budgets um alerta de 80% do custo do serviço e notificar por e-mail
C) Criar no CloudTrail uma trilha de chamadas `Invoke` e notificar por tópico SNS
D) Criar no Service Quotas um alarme de 80% para a cota e notificar via SNS

## 167 (marque 1)
A equipe quer receber no e-mail um aviso sempre que uma execução de um pipeline do CodePipeline falhar ou terminar com sucesso, com a menor configuração possível. O que criar?
A) Uma regra de notificação no pipeline com um tópico SNS como destino
B) Uma ação de aprovação manual no último estágio com um tópico SNS
C) Uma função Lambda no último estágio que publique em um tópico SNS
D) Um alarme do CloudWatch sobre a duração do pipeline com um tópico SNS

## 168 (marque 1)
Um serviço do Amazon ECS usa atualização contínua com deployment circuit breaker. A equipe quer abrir um chamado automaticamente, por uma função Lambda já existente, quando um deployment falhar. Qual gatilho usar?
A) Um filtro de métrica para a palavra `failed` nos logs da aplicação
B) Um alarme do CloudWatch sobre a métrica `CPUUtilization` do serviço
C) Uma regra do EventBridge para o evento `SERVICE_DEPLOYMENT_FAILED`
D) Uma regra do EventBridge agendada para consultar o serviço a cada hora

## 169 (marque 1)
O plantão recebe dezenas de avisos por noite: o alarme de CPU dispara sozinho em rotinas normais. Só há problema real quando CPU e taxa de erros ficam altas ao mesmo tempo. Como reduzir o ruído no CloudWatch mantendo os dois alarmes?
A) Criar um painel com os dois alarmes e retirar todas as notificações
B) Criar um filtro na inscrição do tópico SNS para o alarme de erros
C) Criar um alarme composto com `OR` e notificar somente por ele
D) Criar um alarme composto com `AND` e notificar somente por ele

## 170 (marque 1)
Um job agendado publica a métrica `JobConcluido` com valor 1 ao terminar, uma vez por hora. Quando o job não roda, nenhum dado é publicado e o alarme `menor que 1` fica em `INSUFFICIENT_DATA`, sem avisar. O que alterar?
A) Trocar a estatística do alarme de Sum para Average no mesmo período
B) Tratar dados ausentes como dentro do limite no mesmo alarme
C) Publicar a métrica em alta resolução e reduzir o período do alarme
D) Tratar dados ausentes como violação na configuração do alarme

## 171 (marque 1)
O volume de pedidos varia muito conforme a hora e o dia da semana, então limites fixos geram alarmes falsos à noite e perdem quedas durante o dia. Qual tipo de alarme do CloudWatch se adapta a esse padrão com menos manutenção?
A) Um alarme composto que una limites estáticos de várias métricas
B) Um alarme de limite estático com o valor médio de pedidos da semana
C) Um alarme baseado em detecção de anomalias da métrica de pedidos
D) Um conjunto de alarmes estáticos ativados por agendamento de hora em hora

## 172 (marque 1)
Um time vai instrumentar novos serviços com rastreamento distribuído e quer enviar os dados ao AWS X-Ray usando a opção que a AWS recomenda para o futuro. O que deve adotar?
A) AWS CloudTrail, registrando os eventos de dados de cada serviço
B) AWS X-Ray SDK, junto com o daemon do X-Ray em cada servidor
C) OpenTelemetry, por exemplo com o AWS Distro for OpenTelemetry
D) CloudWatch agent, coletando somente os arquivos de log dos serviços

## 173 (marque 2)
Um desenvolvedor quer ver no AWS X-Ray as invocações de uma função Lambda definida em um template do AWS SAM e também as chamadas que ela faz ao DynamoDB. Quais ações são necessárias? Escolha duas.
A) Criar um filtro de métrica no log group para o texto `XRAY TraceId`
B) Executar o daemon do X-Ray em uma instância na mesma VPC da função
C) Instrumentar no código o cliente do SDK da AWS usado pela função
D) Definir `Tracing: PassThrough` nas propriedades da função no template
E) Definir `Tracing: Active` nas propriedades da função no template

## 174 (marque 1)
A equipe precisa localizar no X-Ray os rastreamentos de um determinado `plano` de assinatura e também guardar em cada um o JSON completo da resposta de um parceiro, que nunca será usado em buscas. Como registrar os dados?
A) `plano` como anotação e o JSON do parceiro como metadado
B) `plano` como metadado e o JSON do parceiro como anotação
C) `plano` e o JSON do parceiro como metadados no mesmo segmento
D) `plano` e o JSON do parceiro como anotações no mesmo segmento

## 175 (marque 1)
Um serviço instrumentado com X-Ray recebe chamadas de health check a cada poucos segundos, que dominam os rastreamentos e o custo. As requisições de `/checkout`, raras, precisam ser rastreadas com taxa alta. Qual é a solução sem novo deploy?
A) Criar grupos por caminho com expressões de filtro próprias no X-Ray
B) Criar anotações por caminho nos segmentos enviados ao X-Ray
C) Criar regras de amostragem por caminho, com taxas distintas, no X-Ray
D) Criar índices de campo por caminho no log group da aplicação

## 176 (marque 1)
Uma empresa quer definir para seus serviços objetivos como `99,9% das requisições abaixo de 300 ms`, acompanhar o orçamento de erro e ver o mapa de dependências, com pouco código e sem montar painéis. Qual recurso do CloudWatch usar?
A) Metrics Insights, com uma consulta criada para cada serviço
B) Contributor Insights, com uma regra criada para cada log group
C) Container Insights, com um painel criado para cada cluster
D) Application Signals, com SLOs criados para cada serviço

## 177 (marque 1)
Um site de vendas quase não tem acessos de madrugada, e falhas nesse horário só são percebidas pela manhã. A equipe quer verificar a cada 5 minutos o fluxo de login e busca, mesmo sem usuários. O que usar?
A) Uma verificação de integridade do ALB na página inicial do site
B) O CloudWatch RUM com um trecho de código instalado nas páginas do site
C) Um canário do CloudWatch Synthetics que execute o fluxo em intervalos
D) Um alarme do CloudWatch para a métrica de erros 5xx do ALB

## 178 (marque 1)
No Amazon EKS, um serviço leva alguns segundos para recarregar o cache e, nesse período, não deve receber requisições. Reiniciar o contêiner só piora a situação, pois o cache recomeça do zero. Qual verificação deve falhar durante a recarga?
A) A startup probe, que atrasa as demais verificações do contêiner
B) A liveness probe, que indica ao kubelet que o contêiner travou
C) A readiness probe, que retira o pod dos endpoints do Service
D) A verificação de status do EC2, que avalia o nó onde está o pod

## 179 (marque 2)
Um serviço do ECS tem `HEALTHCHECK` definido no Dockerfile, mas o console mostra a integridade das tasks como `UNKNOWN`, e contêineres travados não são substituídos. Além disso, a aplicação leva 60 segundos para iniciar. O que o desenvolvedor deve fazer? Escolha duas.
A) Declarar o health check do contêiner na definição de task
B) Mover o `HEALTHCHECK` para a primeira linha do Dockerfile da imagem
C) Aumentar o limite de CPU do contêiner para que a verificação seja lida
D) Definir `startPeriod` que cubra o tempo de inicialização da aplicação
E) Definir `essential` como falso no contêiner principal da task

## 180 (marque 1)
Um agente de IA no Amazon Bedrock AgentCore às vezes demora muito e devolve respostas erradas. O desenvolvedor precisa ver cada etapa da execução, como chamadas ao modelo e a ferramentas, com latência e uso de tokens. O que deve usar?
A) O histórico de eventos do AWS CloudTrail, filtrado pela role do agente
B) O AWS AppConfig, com um perfil de configuração próprio para o agente
C) O AgentCore Observability, com os dados exibidos no Amazon CloudWatch
D) O AWS Compute Optimizer, com as recomendações geradas para a conta

## 181 (marque 1)
Uma função Lambda em Node.js atende o checkout e precisa responder sempre em dezenas de milissegundos. Inicializações a frio de 2 segundos violam o contrato nos horários de pico, que são previsíveis. Qual solução garante a latência com custo controlado?
A) Lambda SnapStart na função, com uma nova versão publicada antes de cada pico
B) Simultaneidade reservada na função, com valor igual ao tráfego máximo esperado
C) Simultaneidade provisionada em um alias, com escalonamento agendado para o pico
D) Timeout maior na função, com novas tentativas do cliente durante os picos

## 182 (marque 1)
Uma equipe configurou simultaneidade provisionada no alias `prod` de uma função Lambda, mas os clientes ainda sofrem inicialização a frio. A métrica `ProvisionedConcurrencyInvocations` fica em zero, embora haja tráfego. Qual é a causa mais provável?
A) A quantidade provisionada é menor do que o número de chamadas simultâneas
B) A função não tem uma política de escalonamento automático no alias
C) A função tem memória insuficiente para manter os ambientes inicializados
D) A integração chama a função sem qualificador, e não pelo ARN do alias

## 183 (marque 1)
Uma função Lambda em Java 21 com framework pesado demora 6 segundos para inicializar. O tráfego é imprevisível, tolera inicializações abaixo de 1 segundo, e a equipe não quer pagar por ambientes ociosos nem reescrever o código. O que fazer?
A) Agendar chamadas periódicas para manter a função ativa
B) Ativar o SnapStart e invocar versões publicadas da função
C) Mover a inicialização do framework para dentro do handler
D) Ativar a simultaneidade provisionada em uma versão da função

## 184 (marque 1)
Uma função Lambda recebe em média 200 requisições por segundo, e cada uma dura 250 ms. A equipe quer reservar simultaneidade suficiente para a média, com 20% de folga. Qual valor deve configurar?
A) 50 execuções simultâneas
B) 60 execuções simultâneas
C) 960 execuções simultâneas
D) 240 execuções simultâneas

## 185 (marque 1)
Uma única função Lambda recebe mensagens de uma fila SQS e também chamadas de uma API. Quando a fila acumula, ela consome toda a simultaneidade da função, e a API sofre limitação. Como restringir só o consumo da fila?
A) Definir a simultaneidade reservada da função com um valor mais baixo
B) Definir um tamanho de lote igual a 1 no mapeamento da origem de eventos
C) Definir a simultaneidade máxima no mapeamento da origem de eventos SQS
D) Definir a simultaneidade provisionada da função para um alias novo

## 186 (marque 1)
Centenas de execuções simultâneas de uma função Lambda abrem conexões com um Amazon RDS for PostgreSQL, que passa a recusar novas conexões. As consultas são rápidas e a CPU do banco está baixa. Qual solução exige menos mudança?
A) Migrar o banco para uma classe com mais vCPU e memória
B) Abrir e fechar a conexão a cada invocação da função
C) Colocar o Amazon RDS Proxy entre a função e o banco
D) Criar uma réplica de leitura e dividir as consultas

## 187 (marque 1)
Depois de adotar o Amazon RDS Proxy, a equipe vê poucas conexões reaproveitadas e a métrica `DatabaseConnectionsCurrentlySessionPinned` alta. O código executa os mesmos comandos `SET` no início de cada sessão. O que deve fazer?
A) Aumentar o percentual máximo de conexões do proxy e manter os `SET` no código
B) Retirar do código o estado de sessão, movendo os `SET` iniciais para o proxy
C) Criar um segundo proxy para o mesmo banco e dividir as sessões entre os dois
D) Reduzir o tempo limite de conexão ociosa do cliente e manter os `SET` no código

## 188 (marque 2)
Uma função Lambda cria um cliente do DynamoDB e lê parâmetros de configuração estáveis dentro do handler a cada invocação. A duração média é de 300 ms, dos quais 220 ms são esses preparativos. Quais mudanças reduzem a duração das invocações subsequentes? Escolha duas.
A) Aumentar o timeout da função para acomodar os preparativos
B) Guardar a configuração em memória com tempo de expiração
C) Aumentar o armazenamento temporário em `/tmp` da função
D) Encerrar o cliente do SDK ao final de cada invocação
E) Criar o cliente do SDK fora do handler, na inicialização

## 189 (marque 1)
Um serviço Java no Amazon ECS usa 200 threads para chamar o DynamoDB por um único cliente do SDK. Sob carga surgem erros de espera por conexão do pool HTTP, mas a CPU está baixa e a tabela não limita requisições. O que ajustar?
A) Aumentar o número de threads do serviço para esvaziar mais rápido o pool
B) Aumentar a capacidade de leitura e gravação provisionada na tabela consultada
C) Aumentar o número de novas tentativas do SDK para as chamadas com falha
D) Aumentar o máximo de conexões do cliente HTTP conforme o número de threads

## 190 (marque 1)
Um grupo de Auto Scaling de instâncias EC2 processa uma fila SQS. A CPU fica em 30% porque o trabalho é de espera por rede, e o escalonamento por CPU nunca aciona, enquanto a fila cresce. Qual métrica é a mais adequada para o rastreamento de alvo?
A) O tamanho médio das mensagens recebidas da fila
B) O total de mensagens enviadas para a fila por minuto
C) O uso médio de memória das instâncias do grupo
D) O acúmulo de mensagens por instância em serviço

## 191 (marque 1)
Uma função Lambda com 512 MB faz cálculos intensivos em CPU em 8 segundos e usa no máximo 180 MB de memória. A equipe quer reduzir a duração sem necessariamente gastar mais. O que deve tentar primeiro?
A) Testar valores maiores de memória e comparar duração e custo
B) Reduzir a memória para 256 MB, valor mais próximo do consumo real
C) Aumentar o armazenamento temporário para evitar gargalo de leitura em disco
D) Aumentar a simultaneidade reservada para dividir o cálculo entre ambientes

## 192 (marque 2)
Uma função Lambda com uma única thread é limitada por CPU. Ao passar de 1.024 para 1.769 MB a duração caiu bastante, mas de 1.769 para 3.538 MB não mudou, e o custo dobrou. Quais opções fazem sentido? Escolha duas.
A) Aumentar o tempo limite para que o cálculo use a CPU excedente
B) Paralelizar o código para que ele use mais de uma vCPU
C) Voltar a função para cerca de 1.769 MB de memória
D) Ativar a simultaneidade provisionada para acelerar o cálculo
E) Elevar a memória ao máximo para obter mais velocidade por thread

## 193 (marque 1)
Uma conta tem centenas de funções Lambda e serviços do ECS no Fargate com tamanhos definidos por palpite. A equipe quer recomendações de memória e CPU baseadas no uso real, sem instrumentar as aplicações. Qual serviço usar?
A) AWS AppConfig
B) AWS CloudTrail
C) AWS Compute Optimizer
D) AWS X-Ray

## 194 (marque 1)
Uma função Lambda em Python puro, sem dependências nativas, custa caro por alto volume. A equipe quer melhor relação entre preço e desempenho com alteração mínima. O que avaliar?
A) Mudar a arquitetura da função de x86_64 para arm64
B) Mudar a função para execução dentro de uma VPC privada
C) Mudar o gatilho da função de síncrono para assíncrono
D) Mudar o pacote da função de arquivo zip para imagem

## 195 (marque 2)
Um consumidor em EC2 consulta uma fila SQS em ciclo contínuo. A fila passa horas vazia, e a fatura mostra milhões de chamadas `ReceiveMessage` sem mensagens. Quando chegam, as mensagens vêm em rajadas. Quais mudanças reduzem o número de chamadas à API? Escolha duas.
A) Ativar o long polling com espera de até 20 segundos
B) Trocar a fila padrão por uma FIFO com o mesmo consumidor
C) Receber e apagar as mensagens em lotes de até dez
D) Reduzir o tempo limite de visibilidade das mensagens da fila
E) Aumentar o número de threads que consultam a mesma fila

## 196 (marque 1)
Uma plataforma SaaS usa uma fila SQS padrão compartilhada. Quando um cliente envia um milhão de mensagens de uma vez, os demais esperam horas. A ordem não importa, e a equipe não quer criar uma fila por cliente. O que fazer?
A) Enviar o id do cliente como `MessageGroupId` na fila padrão
B) Enviar o id do cliente como atributo e filtrar no consumidor
C) Aumentar o período de retenção das mensagens da fila padrão
D) Converter a fila para FIFO com um único grupo para os clientes

## 197 (marque 1)
Uma função Lambda processa lotes de 10 mensagens de uma fila SQS. Quando uma falha, as dez voltam para a fila, e pedidos já processados são refeitos. Como reprocessar apenas as que falharam sem perder o ganho do lote?
A) Ativar `ReportBatchItemFailures` e retornar os ids que falharam
B) Reduzir o tamanho do lote para 1 no mapeamento de eventos
C) Ativar a divisão do lote em caso de erro no mapeamento
D) Capturar as exceções no código e registrar os ids nos logs

## 198 (marque 1)
Um tópico SNS envia todos os eventos de pedidos a cinco filas, cada uma lida por uma função Lambda. A função de cancelamentos descarta 95% do que recebe. Como reduzir invocações e custo sem criar novos tópicos?
A) Aplicar uma condição no início do código da função de cancelamentos
B) Aplicar uma política de acesso ao tópico para a fila de cancelamentos
C) Aplicar uma política de filtro à inscrição da fila de cancelamentos
D) Aplicar um atraso de entrega de 15 minutos à fila de cancelamentos

## 199 (marque 1)
Ao fechar um pedido, uma API chama em sequência os serviços de estoque, nota fiscal e e-mail. A resposta demora a soma dos três, e a queda de um derruba o fechamento. Os três podem ocorrer depois da resposta. Qual desenho melhora latência e isolamento?
A) Publicar em uma única fila SQS lida pelos três serviços ao mesmo tempo
B) Publicar em um tópico SNS com uma fila SQS inscrita para cada serviço
C) Chamar os três serviços por um ALB com verificação de integridade ativa
D) Chamar os três serviços em paralelo e responder quando todos terminarem

## 200 (marque 1)
Uma fila SQS FIFO recebe eventos de contas bancárias e usa sempre o mesmo `MessageGroupId`. A função Lambda consumidora nunca passa de uma execução simultânea, e a fila atrasa. A ordem só importa dentro de cada conta. O que mudar?
A) Usar o número da conta como identificador de deduplicação da mensagem
B) Usar um tempo limite de visibilidade menor na fila de eventos
C) Usar uma simultaneidade reservada maior na função consumidora
D) Usar o número da conta como identificador do grupo de mensagens

## 201 (marque 1)
Um catálogo no Amazon RDS tem muitas leituras repetidas dos mesmos produtos. A equipe adotará o Amazon ElastiCache e quer guardar só o que for realmente lido, aceitando dados com até 5 minutos de atraso. Qual estratégia usar?
A) Carregamento sob demanda sem TTL, com chaves permanentes
B) Carga completa do catálogo no cache em uma rotina noturna
C) Gravação simultânea no cache e no banco, sem definir um TTL
D) Carregamento sob demanda com TTL de 5 minutos em cada chave

## 202 (marque 2)
Uma página muito acessada depende de uma única chave no ElastiCache. Quando ela expira, centenas de processos consultam o banco ao mesmo tempo e a CPU dele chega a 100% por segundos. Como evitar isso mantendo o cache? Escolha duas.
A) Aumentar o número de processos para dividir a carga da expiração
B) Usar uma trava para que só um processo recalcule o valor expirado
C) Renovar o valor em segundo plano antes que a chave expire
D) Diminuir o TTL da chave para que o valor seja sempre mais recente
E) Remover o TTL da chave e reiniciar o cache quando o dado mudar

## 203 (marque 1)
Um jogo lê milhões de vezes por minuto os mesmos itens de uma tabela DynamoDB com `GetItem` de consistência eventual. A equipe quer latência de microssegundos com o mínimo de mudança no código. O que usar?
A) Amazon ElastiCache com lógica de cache escrita na aplicação
B) Amazon CloudFront com a tabela configurada como origem
C) Tabelas globais do DynamoDB com uma réplica em outra Região
D) Amazon DynamoDB Accelerator (DAX) com o cliente do DAX

## 204 (marque 1)
Após migrar para o DAX, a latência de uma rotina de saldo não melhorou, e o consumo de leitura da tabela continua alto. O código usa `ConsistentRead: true` em todas as leituras. O que explica o comportamento?
A) O DAX repassa leituras fortemente consistentes ao DynamoDB sem usar o cache
B) O DAX armazena leituras fortemente consistentes somente no cache de consultas
C) O DAX exige um índice secundário global para leituras fortemente consistentes
D) O DAX rejeita leituras fortemente consistentes e força novas tentativas do cliente

## 205 (marque 1)
Uma distribuição do CloudFront tem taxa de acertos de 12%. A política de cache inclui na chave todos os cabeçalhos, cookies e query strings, mas a origem só varia a resposta pelo parâmetro `idioma`. O que fazer?
A) Aumentar o TTL máximo e manter a chave de cache da política
B) Criar uma invalidação periódica para renovar os objetos em cache
C) Incluir também o `User-Agent` na chave de cache da política
D) Incluir somente `idioma` na chave de cache da política

## 206 (marque 1)
Arquivos JavaScript e CSS são servidos pelo CloudFront com TTL longo. Após cada deploy, parte dos usuários recebe arquivos antigos, inclusive do cache do navegador. A equipe quer manter o TTL longo e reverter versões com facilidade. Qual é a melhor prática?
A) Publicar os arquivos em um novo bucket a cada deploy
B) Publicar os arquivos com um hash do conteúdo no nome
C) Criar uma invalidação `/*` ao final de cada deploy
D) Reduzir o TTL dos arquivos para poucos segundos

## 207 (marque 1)
Após ativar o cache no estágio de uma API REST do API Gateway, usuários que chamam `GET /produtos?categoria=livros` recebem às vezes produtos de outra categoria. Como corrigir sem desativar o cache?
A) Aumentar a capacidade do cache configurada para o estágio
B) Marcar `categoria` como parâmetro da chave de cache do método
C) Marcar `categoria` como parâmetro obrigatório do método
D) Reduzir o TTL do cache configurado para o estágio da API

## 208 (marque 1)
Uma aplicação busca pedidos de um cliente em uma tabela DynamoDB com `Scan` e um filtro por `clienteId`. A chave de partição é `pedidoId`. A tabela cresceu, e a consulta ficou lenta e cara. Qual mudança resolve?
A) Criar um índice local com `clienteId` como ordenação e usar `Query`
B) Criar um índice global com `clienteId` como partição e usar `Query`
C) Adicionar uma projeção ao `Scan` para retornar menos atributos
D) Trocar o `Scan` por um `Scan` paralelo dividido em vários segmentos

## 209 (marque 1)
Uma API ficou lenta, e o X-Ray mostra que quase todo o tempo está em chamadas ao Amazon Aurora PostgreSQL. O desenvolvedor precisa descobrir quais instruções SQL mais pesam na carga do banco e em que elas esperam. O que usar?
A) CloudWatch Database Insights, analisando a carga por SQL e por esperas
B) CloudWatch Synthetics, analisando a carga por canário e por etapa do roteiro
C) CloudWatch Container Insights, analisando a carga por serviço e por tarefa
D) CloudWatch Metric Streams, analisando a carga por métrica e por destino

## 210 (marque 2)
Uma equipe quer usar o Kiro para achar ineficiências em um serviço Lambda lento e aplicar melhorias de código com segurança. O serviço tem dados de p99 e rastreamentos no CloudWatch. Quais práticas tornam o resultado mais confiável? Escolha duas.
A) Pedir a reescrita completa do serviço antes de localizar o gargalo
B) Fornecer ao agente as credenciais de administrador da conta de produção
C) Medir o p99 antes e depois da mudança em um ambiente de teste
D) Aceitar todas as sugestões de uma vez para ganhar tempo na revisão
E) Fornecer ao agente métricas e rastreamentos reais do trecho lento