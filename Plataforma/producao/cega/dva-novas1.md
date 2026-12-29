## 1 (marque 2)
Uma API REST do API Gateway com integração Lambda proxy deve devolver um gráfico em PNG gerado pela função. O navegador, que envia `Accept: image/png`, recebe um texto em base64 no lugar da imagem. O que é preciso configurar? Escolha duas.
A) Retornar na função o corpo em base64 com `isBase64Encoded` verdadeiro
B) Ativar no estágio a compressão de conteúdo com tamanho mínimo zero
C) Associar ao método um modelo em JSON Schema que descreva a imagem PNG
D) Declarar `image/png` nos tipos de mídia binária da API e reimplantá-la
E) Retornar na função os bytes da imagem direto no campo `body` da resposta

## 2 (marque 1)
Um fluxo do Step Functions deve processar 3 milhões de objetos de um bucket S3, com milhares de itens em paralelo. A versão atual usa um estado `Map` comum e falha pelo limite de 25 mil eventos do histórico. Qual mudança atende com menos código?
A) Manter o `Map` em modo inline e elevar o `MaxConcurrency` para o maior valor aceito
B) Trocar o `Map` por um estado `Parallel` com uma ramificação para cada objeto do bucket
C) Converter o fluxo para o tipo Express e manter o `Map` em modo inline sobre os objetos
D) Usar o `Map` em modo distribuído, com um `ItemReader` que liste os objetos do bucket

## 3 (marque 1)
Uma função Lambda com tempo limite de 60 segundos consome uma fila SQS padrão, sem janela de lote. O tempo limite de visibilidade da fila também é de 60 segundos. Quando a função sofre limitação, mensagens reaparecem antes de o Lambda concluir as novas tentativas. Qual ajuste segue a recomendação da AWS?
A) Elevar o período de retenção da fila para o máximo de 14 dias
B) Elevar o tempo limite da função para pelo menos 360 segundos
C) Elevar a visibilidade da fila para pelo menos 360 segundos
D) Reduzir a visibilidade da fila para no máximo 30 segundos

## 4 (marque 1)
Várias funções Lambda em uma VPC precisam ler e alterar, ao mesmo tempo, os mesmos 40 GB de arquivos. Os dados devem persistir entre invocações, e a biblioteca usada só trabalha com caminhos e operações de um sistema de arquivos POSIX. O que usar?
A) O armazenamento efêmero das funções, configurado com o tamanho máximo permitido
B) Um sistema de arquivos do Amazon EFS, montado nas funções por um ponto de acesso
C) Uma camada do Lambda com os arquivos, associada a todas as funções envolvidas
D) Um volume do Amazon EBS com Multi-Attach, anexado às interfaces de rede da função

## 5 (marque 2)
Um bucket S3 com versionamento não tem regras de ciclo de vida. Todo dia a aplicação sobrescreve alguns objetos e apaga outros, e o custo não para de crescer. É preciso apagar o conteúdo antigo e, em seguida, os marcadores que sobrarem, sem afetar as versões atuais. O que configurar? Escolha duas.
A) Uma ação `NoncurrentVersionExpiration` com o prazo desejado
B) Uma ação `Expiration` com `ExpiredObjectDeleteMarker` ativado
C) Uma ação `Expiration` com `Days` igual a 7 para todo o bucket
D) Uma ação `NoncurrentVersionTransition` para S3 Standard-IA
E) Uma ação `AbortIncompleteMultipartUpload` com prazo de um dia

## 6 (marque 1)
Uma tabela do DynamoDB guarda 200 milhões de pedidos, e só 0,5% deles está pendente de revisão. Um painel precisa listar apenas os pendentes, com o menor custo de leitura e de armazenamento do índice. Qual desenho usar?
A) Um índice local com o atributo `status` como chave de classificação dos pedidos
B) Um índice global com o atributo `status`, preenchido em todos os pedidos da tabela
C) Um índice global cuja chave seja um atributo presente só nos pedidos pendentes
D) Um `Scan` paralelo na tabela com um filtro que retorne só os pedidos pendentes

## 7 (marque 1)
Um aplicativo usa um user pool do Cognito ligado a um identity pool. Usuários do grupo `editores` devem receber credenciais da AWS com permissão de gravação, e os do grupo `leitores`, só de leitura. A equipe não quer código próprio para escolher o papel. O que configurar?
A) Associar um papel do IAM a cada grupo e fazer o identity pool escolher o papel pelo token
B) Dar ao papel autenticado padrão a permissão de gravação e ocultar os botões dos leitores
C) Criar um app client para cada grupo e definir nele os escopos de leitura ou de gravação
D) Criar um usuário do IAM para cada grupo e guardar as chaves de acesso no aplicativo

## 8 (marque 1)
Um serviço assume o papel `Relatorios`, que lê um bucket inteiro, e entrega credenciais temporárias a processos de clientes. Cada credencial deve alcançar apenas o prefixo do cliente atendido, definido na hora. A equipe não quer criar papéis nem alterar a política de `Relatorios`. O que fazer?
A) Passar em `AssumeRole` um ID externo com o prefixo do cliente atendido
B) Passar em `AssumeRole` um nome de sessão igual ao prefixo do cliente
C) Passar em `AssumeRole` uma política de sessão restrita ao prefixo do cliente
D) Passar em `AssumeRole` a duração mínima de sessão para cada cliente

## 9 (marque 1)
Cada ambiente criado por um template do CloudFormation precisa de um token interno próprio, aleatório e com 40 caracteres. Ninguém deve digitar o valor, e ele não pode aparecer no template nem nos parâmetros. Como obter isso sem código adicional?
A) Declarar a função `Fn::Base64` sobre o nome da stack na propriedade do token
B) Declarar um `AWS::SecretsManager::Secret` com `GenerateSecretString`
C) Declarar em `Mappings` um token diferente para cada ambiente da empresa
D) Declarar um `AWS::SSM::Parameter` com o valor vindo de um parâmetro `NoEcho`

## 10 (marque 1)
Uma API REST pública do API Gateway, implantada em uma única Região, atende clientes espalhados por vários continentes. A equipe quer reduzir o tempo de conexão desses clientes sem criar nem administrar uma distribuição própria do CloudFront. Qual tipo de endpoint escolher?
A) Endpoint otimizado para borda (edge-optimized)
B) Endpoint regional com um domínio personalizado
C) Endpoint regional com cache ativado no estágio
D) Endpoint privado com um VPC endpoint por continente

## 11 (marque 1)
Imagens no Amazon ECR passam por varredura básica só no envio. Uma imagem publicada há quatro meses, ainda em produção, tinha uma vulnerabilidade divulgada depois do envio, e ninguém foi avisado. A equipe também quer cobrir pacotes de linguagem. O que configurar?
A) Varredura aprimorada com o Amazon Inspector em modo contínuo
B) Replicação do repositório para uma segunda Região, com varredura no envio
C) Uma política de ciclo de vida que expire imagens com mais de 90 dias
D) Varredura básica no envio, com imutabilidade de tags no repositório

## 12 (marque 1)
Uma função de cálculo de descontos passa em todos os testes de exemplo, mas falha em produção com combinações que ninguém previu. A equipe usa specs no Kiro e quer testar regras gerais dos requisitos, como `o total nunca fica negativo`, com muitas entradas geradas. Qual abordagem adotar?
A) Testes de snapshot, gerados a partir das respostas atuais da função
B) Testes baseados em propriedades, gerados a partir dos requisitos da spec
C) Testes de carga, gerados a partir do volume de acessos em produção
D) Testes de exemplo, gerados a partir dos casos que já falharam antes

## 13 (marque 1)
Uma equipe quer testar consultas e expressões de condição do DynamoDB sem rede e sem custo de tabela. Dublês do SDK não servem, porque não avaliam as expressões. O que usar nos testes automatizados?
A) O NoSQL Workbench, aberto por um desenvolvedor antes de cada execução
B) O DynamoDB local em um contêiner, com o endpoint do cliente apontado para ele
C) Uma tabela sob demanda na conta de testes, apagada ao final de cada execução
D) Um cluster do DAX na conta de testes, com o cliente do DAX nos testes

## 14 (marque 1)
Uma função de um template do AWS SAM lê a variável `TABELA`, cujo valor aponta para a tabela do ambiente na nuvem. Ao testar com `sam local invoke`, um desenvolvedor quer usar outro nome de tabela, sem alterar o template. O que fazer?
A) Passar um arquivo JSON com o novo valor na opção `--event`
B) Passar um arquivo JSON com o novo valor na opção `--env-vars`
C) Alterar a variável na função implantada antes de invocar localmente
D) Exportar `TABELA` no terminal com um nome não declarado no template

## 15 (marque 1)
Uma API REST do API Gateway com integração Lambda ficou lenta. No CloudWatch, a métrica `Latency` da API está em 1.900 ms, enquanto `IntegrationLatency` está em 90 ms. Onde o desenvolvedor deve procurar a causa primeiro?
A) Na rede entre o cliente e o API Gateway, como uma conexão móvel ruim
B) No processamento do próprio API Gateway, como o autorizador Lambda da rota
C) Na inicialização a frio da função de back-end chamada pela integração
D) No código da função de back-end, como consultas lentas feitas ao banco

## 16 (marque 1)
Uma aplicação Node.js atrás de um Application Load Balancer responde bem, mas gera alguns erros 502 por hora, sem padrão de carga. Os destinos seguem íntegros. O tempo de inatividade do balanceador é de 60 segundos, e o keep-alive do servidor Node.js é de 5 segundos. Qual é a correção?
A) Aumentar o keep-alive do servidor para um valor acima de 60 segundos
B) Aumentar o tempo de inatividade do balanceador para 120 segundos
C) Diminuir o intervalo das verificações de integridade do grupo de destino
D) Diminuir o atraso de cancelamento de registro do grupo de destino

## 17 (marque 1)
Gravações em uma tabela DynamoDB provisionada passaram a sofrer limitação após a criação de um índice secundário global. A tabela usa 30% da capacidade de gravação, e a métrica de limitação aponta o índice, criado com capacidade bem menor. O tráfego do índice é bem distribuído. O que fazer?
A) Aumentar a capacidade de gravação do índice até acompanhar a da tabela
B) Aumentar a capacidade de gravação da tabela e manter a do índice
C) Trocar as leituras do índice por leituras fortemente consistentes
D) Aumentar a capacidade de leitura do índice e manter a de gravação

## 18 (marque 1)
Uma função Lambda tem só `s3:GetObject` nos objetos de um bucket com SSE-S3. Para a maioria das chaves a leitura funciona, mas para algumas o S3 devolve 403 AccessDenied. O desenvolvedor confirmou que essas chaves não existem. Por que o erro não é 404?
A) A role não tem `s3:ListBucket`, então o S3 não revela que o objeto não existe
B) A role não tem `s3:GetObjectAcl`, então o S3 não confirma o dono do objeto
C) A role não tem `kms:Decrypt`, então o S3 não consegue abrir o objeto pedido
D) A role não tem `s3:GetObjectVersion`, então o S3 não localiza a versão atual

## 19 (marque 2)
Uma função Lambda executa e devolve respostas corretas, e `Invocations` cresce, mas o log group `/aws/lambda/NOME_FUNCAO` não recebe nenhum evento novo desde uma mudança de configuração. O que o desenvolvedor deve verificar? Escolha duas.
A) Se a configuração de logs da função aponta para outro log group
B) Se a política baseada em recurso da função autoriza o CloudWatch Logs
C) Se a role de execução ainda permite criar log streams e gravar eventos
D) Se o log group padrão está com um período de retenção muito longo
E) Se a função tem simultaneidade reservada suficiente para o tráfego

## 20 (marque 1)
A atualização da stack de rede do CloudFormation falha com a mensagem de que uma exportação não pode ser alterada porque está em uso por outra stack. O valor exportado realmente precisa mudar. Qual é o caminho correto?
A) Alterar o nome lógico da saída e manter o mesmo nome de exportação
B) Remover antes, na stack consumidora, o uso de `Fn::ImportValue` dessa exportação
C) Repetir a atualização da stack de rede com a opção de desativar o rollback
D) Executar a detecção de desvios na stack de rede e repetir a atualização

## 21 (marque 1)
Um deploy do CodeDeploy em instâncias EC2 falha no evento `AfterInstall` com a mensagem de que o script retornou código diferente de zero. O desenvolvedor precisa ver a saída completa do script na instância. Onde ela está?
A) No histórico de eventos do CloudTrail da conta em que ocorreu o deploy
B) No log de estado da instância, disponível pelo console do Amazon EC2
C) No arquivo `scripts.log`, na pasta do deployment sob a raiz do agente
D) No arquivo `appspec.yml`, na raiz do pacote baixado pelo agente

## 22 (marque 1)
Um build no CodeBuild constrói a imagem com sucesso, mas o `docker push` para o Amazon ECR falha com `no basic auth credentials`. A role do projeto tem as permissões do ECR necessárias. O que falta no buildspec?
A) Exportar chaves de acesso de um usuário do IAM nas variáveis do projeto
B) Autenticar o Docker no registro com a senha de `get-login-password` antes do envio
C) Criar o repositório do ECR com o mesmo nome da imagem antes de cada novo envio
D) Marcar a imagem com a tag `latest` além da tag de versão antes de cada envio

## 23 (marque 1)
Uma regra do EventBridge deveria reagir a eventos `PedidoCriado`, mas o destino nunca é acionado. Os eventos chegam ao barramento correto, e a métrica `TriggeredRules` da regra não tem dados. O que o desenvolvedor deve investigar primeiro?
A) A política de recurso do destino, para que o EventBridge possa invocá-lo
B) O padrão da regra, comparando-o com um evento real recebido no barramento
C) O transformador de entrada do destino, para corrigir o JSON enviado
D) A política de novas tentativas do destino, com mais horas de duração

## 24 (marque 1)
Uma função Lambda em Node.js com pacote de 60 MB tem inicialização a frio de 1,8 segundo. A análise mostra que quase todo o tempo é gasto carregando módulos, e o código usa só dois clientes do SDK. A equipe quer reduzir esse tempo sem pagar por ambientes prontos. O que fazer?
A) Empacotar com um bundler que elimine código não usado e importar só os clientes necessários
B) Mover todos os `import` para dentro do handler, mantendo o mesmo pacote da função
C) Colocar todas as dependências em uma camada, mantendo as mesmas importações
D) Aumentar o armazenamento efêmero da função, mantendo o mesmo pacote e o código

## 25 (marque 1)
Um grupo do Auto Scaling atende picos súbitos, mas cada instância EC2 leva 9 minutos para instalar e aquecer a aplicação. Quando ela fica pronta, o pico já causou erros. Manter instâncias extras em execução o dia todo é caro. Qual recurso reduz esse atraso?
A) Um cooldown maior entre as atividades de escalonamento do grupo
B) Um warm pool com instâncias já inicializadas e mantidas paradas
C) Um período de tolerância menor na verificação de integridade
D) Um mínimo maior de instâncias em execução durante o dia inteiro

## 26 (marque 1)
Um serviço Java em contêineres de longa duração no Amazon ECS abre e fecha uma conexão TLS com o PostgreSQL a cada requisição. O rastreamento mostra 60 ms para conectar e 4 ms para a consulta. A equipe não quer incluir novos componentes na infraestrutura. O que fazer?
A) Usar um pool de conexões na aplicação, com tamanho limitado por tarefa
B) Usar um índice adicional nas tabelas e manter a conexão por requisição
C) Usar mais tarefas do serviço e manter a abertura de conexão por requisição
D) Usar uma réplica de leitura para as consultas e manter a conexão por requisição

## 27 (marque 1)
Uma função Lambda consulta cinco serviços externos independentes, um após o outro, e cada resposta leva cerca de 300 ms. A CPU quase não é usada, e todos os serviços suportam mais carga. Como reduzir a duração e o custo de cada invocação com menos mudanças?
A) Fazer as cinco chamadas de forma concorrente e aguardar todas as respostas
B) Dividir o código em cinco funções invocadas em sequência pela primeira
C) Aumentar a memória da função para receber uma fração maior de vCPU
D) Configurar simultaneidade reservada igual a cinco para a função

## 28 (marque 1)
Uma fila SQS FIFO com lotes de dez mensagens atingiu o limite de transações por segundo, e os produtores recebem erros de limitação. Há milhares de valores de `MessageGroupId`, bem distribuídos, e a ordem por grupo é obrigatória. O que fazer?
A) Trocar por uma fila padrão com `MessageGroupId` em cada envio
B) Usar um único `MessageGroupId` para todas as mensagens da fila
C) Ativar o modo de alta taxa de transferência para FIFO na fila
D) Aumentar o tempo limite de visibilidade das mensagens da fila

## 29 (marque 2)
Um serviço publica cerca de 5 milhões de eventos pequenos por hora em um tópico SNS, um por chamada. O número de requisições encarece a conta, e a latência de rede limita o ritmo. Como otimizar sem perder eventos nem alterar os assinantes? Escolha duas.
A) Considerar o lote inteiro entregue sempre que a resposta HTTP for 200
B) Examinar a lista `Failed` da resposta e reenviar apenas essas entradas
C) Criar dez tópicos iguais e alternar entre eles a cada nova publicação
D) Publicar com `PublishBatch`, reunindo até dez mensagens em cada chamada
E) Juntar dez eventos em um único corpo JSON enviado com a ação `Publish`

## 30 (marque 1)
Produtores enviam registros de 150 bytes, um a um, a um stream provisionado do Kinesis. Todos os shards chegam ao limite de registros por segundo, mas usam só 15% do limite em bytes. A distribuição das chaves é uniforme. Como aumentar a vazão sem pagar por mais shards?
A) Registrar os consumidores do stream com enhanced fan-out, um por aplicação
B) Enviar os mesmos registros em chamadas `PutRecords`, com até 500 em cada uma
C) Agregar registros pequenos em registros maiores com a Kinesis Producer Library
D) Usar uma chave de partição aleatória diferente para cada registro enviado

## 31 (marque 1)
Uma aplicação web entrega pelo CloudFront arquivos JSON e JavaScript de 2 MB, enviados sem compressão pela origem no S3. O cache funciona bem, mas usuários em redes móveis esperam muito pelo download. Qual ajuste reduz o tempo com menos esforço?
A) Incluir o cabeçalho `User-Agent` na chave de cache para separar celulares
B) Aumentar o TTL padrão e o máximo na política de cache usada pelos arquivos
C) Ativar a compressão automática no comportamento, com Gzip e Brotli na política de cache
D) Ativar o Origin Shield na origem, com a Região mais próxima do bucket dos arquivos