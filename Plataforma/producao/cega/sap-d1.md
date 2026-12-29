## 1 (marque 1)
Um hospital publica atualizações de prontuário que precisam chegar a três sistemas independentes. Cada sistema deve receber todas as atualizações de um mesmo paciente na ordem em que ocorreram e pode ficar horas fora do ar sem perder mensagens. Qual desenho atende sem código de distribuição?
A) Um tópico SNS FIFO com o paciente como grupo de mensagens e uma fila SQS FIFO assinada por sistema
B) Uma única fila SQS FIFO lida pelos três sistemas, com o paciente como grupo de mensagens
C) Um barramento do EventBridge com três regras, cada uma apontando para uma fila SQS padrão
D) Um tópico SNS padrão com três filas SQS FIFO, usando o paciente como grupo de mensagens

## 2 (marque 1)
Um SaaS usa uma fila SQS padrão compartilhada por 900 clientes. Quando um cliente envia uma carga de 2 milhões de mensagens, os demais esperam horas pelo processamento. A ordem não importa, e a equipe quer resolver sem criar filas por cliente nem alterar os consumidores. O que fazer?
A) Migrar para uma fila SQS FIFO com o ID do cliente em `MessageGroupId` e alta vazão ativada
B) Criar uma fila de mensagens mortas e mover para ela o excedente do cliente que mais envia
C) Enviar cada mensagem com o ID do cliente em `MessageGroupId`, ativando as filas justas do SQS
D) Aumentar o tempo limite de visibilidade da fila e ativar a sondagem longa nos consumidores

## 3 (marque 1)
Uma plataforma executa em Lambda scripts enviados pelos próprios clientes. A auditoria reprovou o desenho porque um ambiente de execução pode ser reutilizado por clientes diferentes, com risco de vazar dados em memória ou em `/tmp`. São milhares de clientes, e a equipe não quer uma função para cada um. O que propor?
A) Ativar a simultaneidade provisionada na função atual para que cada cliente tenha ambientes já aquecidos
B) Limpar as variáveis globais e o diretório `/tmp` no fim de cada execução, por uma camada comum
C) Publicar uma versão da função por cliente e direcionar as chamadas usando aliases ponderados
D) Criar uma nova função com o modo de isolamento de locatários e informar o ID do cliente em cada invocação

## 4 (marque 2)
Uma empresa com 60 contas no AWS Organizations quer que eventos de negócio de todas elas cheguem a um barramento do EventBridge na conta de integração. Novas contas da organização devem poder enviar eventos sem alterar a conta de integração. Quais ações atendem? Escolha duas.
A) Em cada conta de origem, ativar o arquivamento do barramento e apontar a reprodução para o barramento central
B) Em cada conta de origem, criar uma regra que tenha como destino o barramento central e use um papel do IAM
C) Na conta de integração, dar ao barramento uma política que permita `events:PutEvents` com a condição `aws:PrincipalOrgID`
D) Na conta de integração, criar um papel com confiança em cada conta e fazer sondagem periódica dos barramentos de origem
E) Compartilhar o barramento `default` das contas de origem com a organização inteira pelo AWS RAM

## 5 (marque 1)
Um defeito em um consumidor gravou valores errados durante seis horas. Os eventos chegam a ele por uma regra em um barramento personalizado do EventBridge. A empresa quer poder reenviar apenas a esse consumidor os eventos de um intervalo passado, sem pedir nada aos produtores. O que deveria estar configurado?
A) Uma regra que envia os eventos ao CloudWatch Logs, com consulta do período no Logs Insights
B) Um arquivo de eventos no barramento, com reprodução do intervalo limitada à regra do consumidor
C) Uma política de novas tentativas de 24 horas no destino da regra, com o máximo de 185 repetições
D) Uma fila de mensagens mortas no destino da regra, com redirecionamento das mensagens ao consumidor

## 6 (marque 1)
Uma loja virtual roda em instâncias EC2 com Auto Scaling atrás de um ALB com sessões persistentes. A cada redução de capacidade, parte dos clientes perde o carrinho, que fica na memória do servidor. A leitura do carrinho precisa levar menos de um milissegundo. Qual mudança corrige a causa?
A) Ativar a proteção contra redução nas instâncias que tenham alguma sessão aberta no momento
B) Aumentar o atraso de cancelamento de registro do grupo de destino para uma hora
C) Guardar o carrinho no ElastiCache for Valkey com réplicas Multi-AZ e desativar as sessões persistentes
D) Gravar o carrinho em um volume EBS de cada instância, com snapshot no gancho de encerramento

## 7 (marque 1)
Uma função Lambda cobra o cartão do cliente a partir de mensagens de uma fila SQS padrão. Alguns clientes foram cobrados duas vezes, com minutos de intervalo, embora o pedido tivesse o mesmo ID. A fila precisa continuar padrão por causa de outros produtores. Como evitar a cobrança repetida?
A) Reduzir o tempo limite de visibilidade da fila para um valor menor que a duração da função
B) Preencher `MessageDeduplicationId` com o ID do pedido em todas as mensagens enviadas à fila
C) Definir a simultaneidade reservada da função como 1, para que duas mensagens nunca rodem ao mesmo tempo
D) Registrar o ID do pedido no DynamoDB com gravação condicional antes da cobrança e ignorar IDs já registrados

## 8 (marque 1)
Sensores enviam eventos JSON continuamente. Analistas consultam os dados pelo Athena por cliente e por dia, com atraso aceitável de alguns minutos. As consultas estão caras porque leem JSON sem partição. A equipe não quer escrever nem operar código de transformação. Qual pipeline montar?
A) Gravação direta dos eventos no S3 e um crawler do Glue agendado para descobrir novos arquivos
B) Kinesis Data Streams com uma função Lambda que agrupa os eventos e grava arquivos JSON compactados
C) Amazon Data Firehose com particionamento dinâmico e conversão para Parquet, gravando no S3
D) Amazon MSK com um conector do S3 configurado para gravar os eventos no formato em que chegaram

## 9 (marque 1)
Uma vez por mês, uma empresa precisa processar 12 milhões de imagens que estão em um bucket S3. Cada imagem leva cerca de quatro segundos em uma função Lambda já pronta. É preciso controlar o paralelismo, tolerar até 1% de falhas e saber quais itens falharam. Qual orquestração exige menos código?
A) Step Functions com um estado Map no modo em linha, recebendo a lista de objetos na entrada
B) Step Functions com um estado Map no modo distribuído lendo os objetos do bucket
C) Notificações de eventos do S3 que acionam a função de imagem sempre que um objeto é criado no bucket
D) Uma função Lambda que lista o bucket e invoca a função de imagem de modo assíncrono para cada objeto

## 10 (marque 1)
Doze microsserviços rodam no mesmo cluster do Amazon ECS e se chamam por balanceadores internos, um por serviço. A empresa quer eliminar esses balanceadores, chamar os serviços por nomes curtos e ter novas tentativas e métricas de tráfego por serviço, sem instalar nem configurar proxies. O que usar?
A) Registros do AWS Cloud Map consultados por DNS dentro da VPC
B) Uma malha do AWS App Mesh com sidecars do Envoy em cada tarefa
C) Um único Network Load Balancer com uma porta para cada serviço
D) O Amazon ECS Service Connect, com um namespace comum aos serviços

## 11 (marque 2)
Um repositório do Amazon ECR acumula 9.000 imagens. A segurança quer que vulnerabilidades de pacotes do sistema e das linguagens sejam detectadas também em imagens antigas, quando novas falhas forem divulgadas. O financeiro quer remover sozinho o que não tem uso. Quais ações atendem? Escolha duas.
A) Criar uma política de ciclo de vida que expire imagens sem tag e versões excedentes
B) Ativar a verificação básica somente no envio da imagem ao repositório
C) Ativar a verificação aprimorada do registro com varredura contínua
D) Tornar as tags imutáveis para impedir o acúmulo de novas imagens
E) Configurar a replicação para outra Região e apagar o repositório original

## 12 (marque 1)
Um serviço do ECS no Fargate consome uma fila SQS e escala pela CPU. As tarefas passam a maior parte do tempo esperando uma API externa, então a CPU fica em 15% enquanto a fila cresce sem parar. Cada tarefa processa cerca de 100 mensagens dentro do prazo aceitável. Qual política de escalabilidade usar?
A) Rastreamento de meta sobre a CPU média do serviço, reduzindo a meta atual para 10%
B) Rastreamento de meta sobre as mensagens visíveis divididas pelas tarefas em execução, com meta 100
C) Rastreamento de meta sobre a memória média do serviço, com a meta ajustada em 100 MB
D) Escalabilidade agendada que dobra as tarefas no horário comercial e as reduz pela metade à noite

## 13 (marque 1)
Uma empresa vai padronizar o Amazon EKS para dez equipes. Pods ficam pendentes porque os grupos de nós têm tipos de instância fixos. A plataforma tem duas pessoas, que não querem mais instalar nem atualizar o escalador de nós, o driver do EBS e o controlador de balanceadores. O que adotar?
A) O Cluster Autoscaler, com um grupo de nós gerenciado para cada tipo de instância
B) O Horizontal Pod Autoscaler, com um máximo de réplicas maior em cada serviço
C) O Karpenter instalado por Helm, com atualização pela esteira de cada equipe
D) O EKS Auto Mode, com pools de nós que escolhem a instância conforme os pods

## 14 (marque 1)
Uma fila SQS aciona uma função Lambda que chama um sistema legado capaz de atender só 20 requisições simultâneas. Com a simultaneidade reservada em 20, muitas mensagens são recusadas por limitação e acabam na fila de mensagens mortas sem nunca terem sido processadas. O que fazer?
A) Definir a simultaneidade máxima em 20 no mapeamento da origem do evento e retirar a reserva da função
B) Aumentar a simultaneidade reservada para 200 e manter a fila de mensagens mortas atual
C) Configurar simultaneidade provisionada em 20 e conservar a reserva da função no mesmo valor
D) Diminuir o tempo limite de visibilidade da fila para que as mensagens recusadas voltem mais rápido

## 15 (marque 1)
Um cluster do EKS com o AWS Load Balancer Controller tem 45 objetos Ingress em 15 namespaces, e cada um criou o próprio ALB. O tráfego é baixo, e a maior parte do custo vem das horas dos balanceadores. As equipes devem continuar donas dos seus Ingress. O que mudar?
A) Trocar os Ingress por serviços do tipo `LoadBalancer`, para que cada um use um NLB
B) Mudar o tipo de destino de `instance` para `ip` em todas as anotações dos Ingress
C) Unir todas as regras em um único Ingress, mantido pela plataforma em um namespace central
D) Colocar os Ingress no mesmo grupo, com a anotação `group.name`, para compartilharem um ALB

## 16 (marque 1)
Um site no CloudFront recebe 40 milhões de requisições por dia. O marketing precisa redirecionar milhares de URLs antigas para novas e atualiza o mapa várias vezes por dia, sem nova implantação de código. O redirecionamento deve ocorrer no local de borda, com o menor custo e atraso. O que usar?
A) Uma função do CloudFront na requisição do visualizador que consulta um CloudFront KeyValueStore
B) Uma função Lambda@Edge na requisição à origem que lê o mapa em uma tabela do DynamoDB
C) Um comportamento de cache da distribuição para cada URL antiga, com origens distintas
D) Regras de ouvinte do ALB de origem, uma para cada par de URL antiga e nova do site

## 17 (marque 1)
Uma empresa recebe webhooks por uma distribuição do CloudFront. Cada POST tem até 200 KB e uma assinatura HMAC calculada sobre o corpo. Requisições com assinatura inválida devem ser barradas antes de chegar à origem, com um código em Python já existente. Onde executar a validação?
A) Em uma regra do AWS WAF na distribuição, com inspeção do corpo por expressão regular
B) Em uma função Lambda@Edge na requisição à origem, com a opção de incluir o corpo ativada
C) Em uma função do CloudFront na requisição do visualizador, com o segredo no KeyValueStore
D) Em uma função Lambda@Edge na resposta da origem, que devolve erro se a assinatura for inválida

## 18 (marque 2)
Um painel de leilões precisa enviar o novo lance a todos os navegadores conectados em menos de um segundo, sem que eles façam consultas repetidas. A equipe escolheu uma API WebSocket do API Gateway com funções Lambda, que não guardam estado. O que mais é necessário? Escolha duas.
A) Gravar o ID de cada conexão no DynamoDB na rota `$connect` e removê-lo na rota `$disconnect`
B) Enviar o lance a cada conexão pela API de gerenciamento `@connections` do estágio
C) Configurar sessões persistentes no estágio para manter cada navegador na mesma função
D) Ativar o cache do estágio para que os navegadores recebam o último lance já armazenado
E) Guardar os IDs das conexões em uma variável global da função, iniciada na partida a frio

## 19 (marque 1)
Um SaaS guarda os dados de todos os clientes em uma única tabela do DynamoDB, com o ID do cliente como chave de partição. A segurança exige que, mesmo com um erro no código, uma requisição nunca leia itens de outro cliente. Como impor isso sem criar tabelas ou papéis por cliente?
A) Criptografar os itens com uma chave do KMS diferente para cada cliente nas configurações da tabela
B) Acrescentar um filtro pelo ID do cliente em todas as consultas, por uma biblioteca compartilhada
C) Assumir um papel com o cliente como tag de sessão e exigir na política `dynamodb:LeadingKeys` igual a essa tag
D) Criar um índice secundário global por cliente e liberar cada equipe apenas para o seu índice

## 20 (marque 1)
Bancos parceiros só liberam saída para endereços IP fixos cadastrados previamente. A API da empresa está atrás de um ALB, que usa roteamento por caminho e autenticação por OIDC. A equipe quer oferecer um IP fixo por zona sem perder esses recursos nem administrar servidores. O que fazer?
A) Criar um NLB com um IP elástico por zona e registrar o ALB como destino dele
B) Resolver o nome do ALB periodicamente e enviar aos bancos a lista atual de endereços IP
C) Associar IPs elásticos diretamente às interfaces de rede criadas pelo ALB em cada zona
D) Substituir o ALB por um NLB com IPs elásticos e ouvintes TLS para cada caminho da API

## 21 (marque 2)
Um aplicativo em `eu-central-1` recebe erros de limitação do Amazon Bedrock nos horários de pico. Os dados não podem ser processados fora da União Europeia. Uma SCP da organização nega todos os serviços em qualquer Região diferente de `eu-central-1`. Quais ações aumentam a vazão respeitando a norma? Escolha duas.
A) Ajustar a SCP para permitir a inferência do Bedrock em todas as Regiões de destino do perfil
B) Invocar o modelo por um perfil de inferência entre Regiões do tipo global
C) Invocar o modelo por um perfil de inferência entre Regiões da geografia da UE
D) Criar um endpoint de interface do Bedrock Runtime em cada zona da VPC
E) Criar na SCP uma exceção para o Bedrock somente em `us-east-1`, que tem mais capacidade

## 22 (marque 1)
Uma editora quer resumir 3 milhões de artigos com um modelo do Amazon Bedrock compatível com todos os modos de inferência. O resultado pode demorar até um dia, os textos já estão no S3 e a prioridade é o menor custo, sem gerenciar filas nem novas tentativas. Qual opção usar?
A) Trabalhos de inferência em lote do Bedrock, com entrada e saída no S3
B) Chamadas sob demanda em paralelo, feitas por funções Lambda lendo de uma fila SQS
C) Chamadas com respostas em streaming, feitas por tarefas do ECS em instâncias Spot
D) Taxa de transferência provisionada do Bedrock, contratada por um mês inteiro

## 23 (marque 1)
Um assistente técnico usa o Knowledge Bases do Amazon Bedrock com OpenSearch Serverless e busca semântica. Perguntas conceituais funcionam bem, mas buscas por códigos exatos, como `VX-4471-B`, trazem trechos de peças parecidas. Qual ajuste corrige isso com menos esforço?
A) Reduzir a temperatura do modelo que escreve a resposta final
B) Trocar o modelo de embeddings por outro com mais dimensões
C) Mudar o tipo de busca da recuperação para híbrido
D) Aumentar o número de trechos recuperados em cada consulta

## 24 (marque 1)
Um SaaS mantém os documentos de 400 clientes em uma única base do Knowledge Bases do Amazon Bedrock. Cada resposta só pode usar documentos do cliente autenticado, e a empresa não quer criar uma base por cliente. O que implementar?
A) Uma barreira de proteção do Bedrock que bloqueie respostas com o nome de outros clientes
B) Um prefixo do S3 por cliente, com política de bucket que negue a leitura dos outros prefixos
C) Metadados com o ID do cliente em cada documento e um filtro obrigatório, montado no servidor, em cada consulta
D) Uma instrução no prompt de sistema para que o modelo use só documentos do cliente informado na pergunta

## 25 (marque 1)
Uma seguradora indexou apólices longas no Knowledge Bases do Amazon Bedrock. Com trechos pequenos, a busca acha a cláusula certa, mas a resposta perde o contexto da seção. Com trechos grandes, o contexto vem, mas a busca erra a cláusula. Qual estratégia de divisão equilibra os dois?
A) Nenhuma divisão, com cada apólice inteira tratada como um único trecho da base
B) Divisão em tamanho fixo de 300 tokens, sem nenhuma sobreposição entre os trechos vizinhos
C) Divisão em tamanho fixo de 300 tokens, com o dobro de resultados por consulta
D) Divisão hierárquica, com trechos filhos para a busca e trechos pais devolvidos ao modelo

## 26 (marque 1)
Investigadores perguntam coisas como "quais fornecedores têm sócios em comum com empresas já multadas". A resposta exige ligar fatos espalhados por muitos documentos do S3, e a busca vetorial comum traz trechos isolados. A equipe quer uma solução gerenciada pelo Knowledge Bases do Amazon Bedrock. O que usar?
A) Amazon S3 Vectors, com um índice separado para cada tipo de documento
B) GraphRAG, com o Amazon Neptune Analytics como armazenamento da base
C) Aurora PostgreSQL com pgvector, com uma tabela de vetores para cada fornecedor
D) OpenSearch Serverless, com busca híbrida e um modelo de reclassificação

## 27 (marque 1)
Um agente de viagens roda no Amazon Bedrock AgentCore Runtime. Os clientes reclamam de repetir, a cada nova conversa, que são vegetarianos e preferem voos diurnos. A empresa quer que o agente lembre essas preferências por meses, sem criar um pipeline de extração próprio. O que usar?
A) O AgentCore Memory, com a estratégia de longo prazo de preferências do usuário
B) O AgentCore Gateway, com uma ferramenta que devolve o histórico completo ao modelo
C) O cache de prompts do Bedrock, com as conversas anteriores no início de cada chamada
D) O AgentCore Runtime, com a mesma sessão mantida aberta por tempo indeterminado para cada cliente

## 28 (marque 1)
Um agente de atendimento chama a ferramenta `emitir_reembolso` por meio do Amazon Bedrock AgentCore Gateway. A empresa exige que reembolsos acima de R$ 500 sejam sempre bloqueados, mesmo que o modelo seja enganado, e que a regra seja auditável e fique fora do código do agente. O que implementar?
A) Uma regra no prompt de sistema do agente, com exemplos de reembolsos que devem ser recusados
B) Uma política em Cedar no AgentCore Policy, associada ao gateway, que avalie o valor da chamada
C) Uma política do IAM no papel do agente, com uma condição sobre o valor do reembolso
D) Um segundo modelo que revise cada resposta do agente e avise quando o valor parecer alto demais

## 29 (marque 1)
Uma empresa hospeda cinco modelos de linguagem próprios no SageMaker AI, um endpoint por modelo. Cada um usa só parte das GPUs da instância, e os picos ocorrem em horários diferentes. Ela quer dividir as mesmas instâncias, com GPUs reservadas e escala separada para cada modelo. O que usar?
A) Um endpoint serverless para cada modelo, com simultaneidade provisionada
B) Um endpoint com componentes de inferência, um por modelo
C) Um pipeline de inferência serial, com os cinco modelos encadeados
D) Um endpoint multimodelo, com os cinco artefatos no mesmo prefixo do S3

## 30 (marque 2)
Uma empresa liga seu data center a um Transit Gateway por uma única conexão do Direct Connect. Ela aceita desempenho menor durante uma falha, mas precisa que o tráfego mude sozinho para outro caminho, com o menor custo mensal. Quais ações atendem? Escolha duas.
A) Anunciar os mesmos prefixos locais pelo Direct Connect e pela VPN
B) Criar uma conexão Site-to-Site VPN com BGP anexada ao mesmo Transit Gateway
C) Anunciar prefixos mais específicos pela VPN do que pelo Direct Connect
D) Criar rotas estáticas para a VPN na tabela do Transit Gateway
E) Contratar uma segunda conexão dedicada do Direct Connect em outro local

## 31 (marque 1)
Uma produtora precisa enviar vídeos pela internet, com IPsec, do estúdio para VPCs na AWS. Um único fluxo TCP deve chegar a cerca de 3 Gbps, e a solução precisa ficar pronta em dias. O roteador do estúdio suporta essa taxa. Qual configuração atende?
A) Quatro Site-to-Site VPNs padrão com ECMP, anexadas a um Transit Gateway
B) Uma Site-to-Site VPN com túneis de alta largura de banda, anexada a um Transit Gateway
C) Uma conexão dedicada do Direct Connect de 10 Gbps, com uma VIF de trânsito
D) Uma Site-to-Site VPN com túneis de alta largura de banda, em um gateway privado virtual

## 32 (marque 1)
Uma empresa tem escritórios em São Paulo e em Frankfurt, cada um com sua conexão do Direct Connect em um local próximo. Ela quer trocar dados entre os dois escritórios pela rede da AWS, sem que o tráfego passe por uma Região e sem contratar um enlace entre eles. O que configurar?
A) Um acelerador do Global Accelerator com um grupo de endpoints para cada um dos escritórios
B) Um Transit Gateway em cada Região, com peering entre eles e uma interface de trânsito por escritório
C) O SiteLink nas interfaces virtuais dos dois escritórios, ligadas ao mesmo Direct Connect gateway
D) Uma VPC em cada Região com peering entre elas e rotas estáticas para as redes dos dois escritórios

## 33 (marque 1)
Uma clínica usa uma conexão hospedada de 500 Mbps do Direct Connect, fornecida por um parceiro, com uma VIF de trânsito até um Transit Gateway. Uma nova norma exige criptografar todo o tráfego entre a clínica e a AWS, sem usar endereços IP públicos. O que implementar?
A) Uma Site-to-Site VPN sobre uma VIF pública na mesma conexão
B) O MACsec na conexão atual, com o modo `must_encrypt`
C) Uma VIF privada no lugar da VIF de trânsito atual
D) Uma Site-to-Site VPN de IP privado sobre a VIF de trânsito

## 34 (marque 1)
Um laboratório precisa copiar toda noite, por Direct Connect, os arquivos novos de um NFS local de 120 TB para o Amazon EFS. É preciso conferir a integridade, limitar a banda em horário comercial e preservar permissões POSIX, sem manter scripts. O que usar?
A) Um servidor SFTP do Transfer Family com o EFS como destino
B) AWS DataSync, com um agente local e uma tarefa agendada
C) Um S3 File Gateway local, com regras de replicação para o EFS
D) Uma instância EC2 com `rsync` agendado por `cron`

## 35 (marque 2)
Uma empresa vai trocar seu servidor SFTP local pelo AWS Transfer Family. São 300 parceiros com senhas em um banco próprio. Eles não podem ter de mudar credenciais nem receber alertas de que a identidade do servidor mudou, e o nome DNS será mantido. Quais ações atendem? Escolha duas.
A) Emitir um certificado no ACM com o nome DNS atual e associá-lo ao servidor SFTP
B) Usar um provedor de identidade personalizado com uma função Lambda que consulte o banco atual
C) Publicar o servidor por um Network Load Balancer com um IP elástico novo por zona
D) Usar o provedor gerenciado pelo serviço e recadastrar nele as senhas dos 300 parceiros
E) Importar no novo servidor a chave de host do servidor SFTP atual

## 36 (marque 1)
Um sistema Java de 15 anos troca mensagens por JMS com um ActiveMQ local e usa transações e seletores de mensagens. Ele será movido para o EC2 sem mudar o código, só as configurações de conexão, e a equipe não quer mais administrar o servidor de mensagens. Qual serviço usar?
A) Amazon SNS, com uma assinatura HTTP para cada consumidor
B) Amazon MQ para ActiveMQ, em implantação ativa e em espera
C) Amazon SQS, com a biblioteca de mensagens Java compatível com JMS
D) Amazon MSK, com um tópico para cada fila do sistema atual

## 37 (marque 1)
O nome `portal.exemplo.com.br` deve abrir um ALB público para quem está na internet e um ALB interno, com recursos extras, para instâncias em três VPCs. A aplicação cliente não pode usar nomes diferentes conforme o local. Como configurar no Route 53?
A) Uma zona pública e uma zona privada com o mesmo nome, a privada associada às três VPCs
B) Uma zona privada associada às três VPCs, com um endpoint de entrada do Resolver aberto à internet
C) Uma zona pública com dois registros de geolocalização, um para o Brasil e outro padrão
D) Uma zona pública com registros de resposta com vários valores para os dois ALBs

## 38 (marque 1)
Uma mineradora quer executar Kubernetes em servidores VMware dentro de minas que passam semanas sem nenhum acesso à internet. Ela já usa o Amazon EKS na nuvem e quer uma distribuição compatível, com ferramentas de instalação e atualização mantidas pela AWS. O que escolher?
A) Amazon EKS Anywhere, com o cluster inteiro nos servidores da mina
B) Amazon EKS com um rack do AWS Outposts instalado em cada uma das minas
C) Amazon EKS Hybrid Nodes, com os servidores da mina ligados a um cluster na Região
D) Amazon ECS Anywhere, com os servidores da mina registrados como instâncias externas

## 39 (marque 1)
Uma empresa grava backups em uma biblioteca de fitas física, com um software que só trabalha com fitas por iSCSI. Os dados devem ser guardados por dez anos e raramente são lidos. Ela quer aposentar a biblioteca, mantendo o software e os procedimentos atuais, com armazenamento de longo prazo barato. O que usar?
A) O Tape Gateway do AWS Storage Gateway, com fitas virtuais arquivadas no S3 Glacier Deep Archive
B) O AWS Backup, com um plano de retenção de dez anos no armazenamento frio
C) O Volume Gateway do AWS Storage Gateway, com volumes em cache e snapshots mantidos por dez anos
D) O S3 File Gateway do AWS Storage Gateway, com uma regra de ciclo de vida no bucket

## 40 (marque 1)
Um estúdio de animação em uma cidade sem Região da AWS precisa de estações gráficas virtuais com latência abaixo de dez milissegundos para artistas locais. Existe uma Zona Local da AWS nessa cidade. O estúdio não tem sala técnica, e o restante do ambiente já está em uma VPC. O que fazer?
A) Manter as instâncias na Região mais próxima e colocar o Global Accelerator à frente delas
B) Instalar servidores do AWS Outposts no estúdio e criar neles uma sub-rede da mesma VPC
C) Usar uma zona do AWS Wavelength e acessar as estações pela rede fixa do estúdio
D) Criar uma sub-rede da VPC na Zona Local e executar nela as instâncias das estações

## 41 (marque 1)
Uma empresa tem 150 VPCs em 90 contas. Todas precisam das mesmas zonas hospedadas privadas, regras de encaminhamento do Resolver e regras do DNS Firewall. Hoje cada item é associado VPC por VPC, e novas VPCs ficam meses incompletas. Como simplificar?
A) Usar conjuntos de opções DHCP que apontem todas as VPCs para um servidor DNS próprio no EC2
B) Criar um endpoint de entrada do Resolver em cada VPC e apontar todos para uma VPC central
C) Criar um Route 53 Profile com esses recursos, compartilhá-lo pelo RAM e associá-lo às VPCs
D) Compartilhar as zonas privadas pelo RAM com a organização, para associação automática às VPCs

## 42 (marque 1)
Um Transit Gateway liga VPCs de produção, de desenvolvimento e uma de serviços compartilhados. Produção e desenvolvimento não podem se comunicar, mas ambas precisam alcançar os serviços compartilhados. A empresa quer impor isso no roteamento, de forma central. O que configurar?
A) Uma tabela de rotas do Transit Gateway para cada ambiente, propagando nela só a VPC compartilhada
B) Uma única tabela de rotas do Transit Gateway, com o modo appliance ativado na VPC compartilhada
C) Um segundo Transit Gateway para desenvolvimento, com peering e propagação entre os dois
D) Uma única tabela de rotas do Transit Gateway, com grupos de segurança que neguem o outro ambiente

## 43 (marque 1)
Duas VPCs da mesma Região, com CIDRs distintos, trocam 400 TB por mês entre instâncias que ficam na mesma zona de disponibilidade. Não há previsão de outras VPCs. A empresa quer a ligação privada com o menor custo de tráfego. O que usar?
A) Um Transit Gateway com dois anexos
B) Peering de VPC entre as duas
C) Uma Site-to-Site VPN entre as duas VPCs
D) AWS PrivateLink com um NLB na VPC de destino

## 44 (marque 2)
Uma equipe criou sub-redes somente IPv6 para economizar endereços. As instâncias nelas precisam chamar uma API de um parceiro na internet que só atende por IPv4. A VPC já tem um NAT gateway público em outra sub-rede. Quais configurações faltam? Escolha duas.
A) Associar um IP elástico IPv4 a cada instância
B) Criar um endpoint de entrada do Route 53 Resolver com endereços IPv6
C) Criar uma rota de `::/0` para um internet gateway somente de saída
D) Ativar o DNS64 nas sub-redes somente IPv6
E) Criar uma rota de `64:ff9b::/96` para o NAT gateway

## 45 (marque 1)
Um fornecedor oferece sua API por um serviço de endpoint do AWS PrivateLink em `us-east-1`. Uma empresa em `sa-east-1` precisa consumi-la de forma privada. Ela não quer manter uma VPC em `us-east-1`, e o fornecedor não quer replicar a API. Qual solução exige menos infraestrutura?
A) Colocar um acelerador do Global Accelerator à frente da API e restringir a origem por endereço IP
B) Criar uma VPC da empresa em `us-east-1` com o endpoint e ligá-la à de `sa-east-1` por peering entre Regiões
C) Criar um peering de VPC entre Regiões, ligando diretamente a rede da empresa à rede do fornecedor
D) Habilitar `sa-east-1` no serviço de endpoint do fornecedor e criar na VPC da empresa um endpoint de interface para ele

## 46 (marque 1)
Uma empresa mantém um NAT gateway público por zona, com sub-redes públicas e tabelas de rotas próprias em cada uma. Quando uma equipe passa a usar uma nova zona, alguém esquece o NAT e o tráfego cruza zonas. Ela quer alta disponibilidade sem gerenciar isso zona a zona. O que adotar?
A) Instâncias NAT em um grupo do Auto Scaling que cubra todas as zonas
B) Um NAT gateway com disponibilidade regional, no modo automático
C) Um internet gateway somente de saída, com rota padrão nas sub-redes
D) Um NAT gateway zonal compartilhado por todas as sub-redes privadas

## 47 (marque 1)
Uma API pública usa o AWS WAF com uma regra baseada em taxa por endereço IP. Um cliente corporativo, com milhares de usuários atrás de um único IP, é bloqueado, enquanto um robô que troca de IP usa a mesma chave de API sem limite. A chave vai no cabeçalho `x-api-key`. O que mudar?
A) Agregar a regra pelo endereço IP encaminhado no cabeçalho `X-Forwarded-For`
B) Criar um conjunto de IPs com os endereços do robô e uma regra de bloqueio para ele
C) Agregar a regra baseada em taxa pelo valor do cabeçalho `x-api-key`
D) Aumentar o limite da regra por IP até o cliente corporativo deixar de ser bloqueado

## 48 (marque 1)
Após uma revisão das ACLs de rede, clientes da internet não conseguem mais abrir um site em uma instância EC2. Os VPC Flow Logs da interface mostram ACCEPT na entrada para a porta 443 e REJECT na saída da porta 443 para portas altas dos clientes. O grupo de segurança não mudou. Qual é a correção?
A) Permitir na entrada da ACL de rede as portas efêmeras 1024 a 65535
B) Permitir na entrada do grupo de segurança as portas altas dos clientes
C) Permitir na saída do grupo de segurança a porta 443 para a internet
D) Permitir na saída da ACL de rede as portas efêmeras 1024 a 65535

## 49 (marque 1)
Um serviço de streaming tem catálogos licenciados por país. Usuários do Brasil devem sempre ir para o ambiente de `sa-east-1`, os do Japão para `ap-northeast-1`, e os demais países para `us-east-1`, mesmo que outra Região responda mais rápido. Qual política do Route 53 usar?
A) Geoproximidade, com um viés maior para as Regiões do Brasil e do Japão
B) Geolocalização, com registros para os dois países e um registro padrão
C) Latência, com um registro para cada uma das três Regiões
D) Ponderada, com pesos proporcionais ao número de usuários de cada país

## 50 (marque 2)
Um cluster do Amazon EKS usa o plugin Amazon VPC CNI em uma VPC `/22` ligada à rede corporativa. Os pods esgotaram os endereços IP, e a empresa não tem mais faixas RFC 1918 livres. Os nós devem ficar nas sub-redes atuais. Quais ações resolvem? Escolha duas.
A) Ativar a delegação de prefixos nas interfaces dos nós das sub-redes atuais
B) Associar à VPC um CIDR secundário já usado em outro site da empresa
C) Ampliar o CIDR principal da VPC de `/22` para `/16`
D) Configurar a rede personalizada do VPC CNI para que os pods usem as novas sub-redes
E) Associar à VPC um CIDR secundário da faixa `100.64.0.0/10` e criar sub-redes nele

## 51 (marque 1)
Uma carteira digital usa o DynamoDB em três Regiões dos Estados Unidos. Depois de gravar um saldo em uma Região, a leitura em qualquer outra precisa devolver o valor mais recente, e a perda de uma Região não pode perder gravações confirmadas. Um pequeno aumento na latência é aceitável. O que configurar?
A) Uma tabela por Região, sincronizadas por DynamoDB Streams e funções Lambda
B) Uma tabela em uma Região, com clusters do DAX nas outras duas Regiões
C) Uma tabela global com consistência eventual e leituras com `ConsistentRead`
D) Uma tabela global com consistência forte entre Regiões

## 52 (marque 1)
Um portal de notícias lê os mesmos poucos itens do DynamoDB milhões de vezes por minuto durante grandes acontecimentos, e a tabela sofre limitação em uma partição. A empresa quer leituras em microssegundos com o mínimo de mudança no código e aceita dados com segundos de atraso. O que usar?
A) DynamoDB Accelerator (DAX), trocando o cliente do DynamoDB pelo do DAX
B) Um índice secundário global com a mesma chave, para dividir as leituras com a tabela
C) ElastiCache for Valkey, com a aplicação controlando o preenchimento e a invalidação do cache
D) Modo sob demanda na tabela, para que ela absorva os picos de leitura automaticamente

## 53 (marque 2)
Um sistema usa o Aurora PostgreSQL em `us-east-1`. A empresa abriu operação na Europa e quer leituras locais em `eu-west-1`, recuperação de desastre com RPO de poucos segundos e que a aplicação europeia possa fazer gravações ocasionais sem gerenciar uma conexão com os Estados Unidos. O que implementar? Escolha duas.
A) Adicionar ao cluster atual réplicas do Aurora em zonas de `eu-west-1`
B) Ativar o encaminhamento de gravações no cluster secundário
C) Criar endpoints personalizados do cluster em `us-east-1` para os usuários da Europa
D) Transformar o cluster em um Aurora Global Database, com um cluster secundário em `eu-west-1`
E) Copiar snapshots do cluster para `eu-west-1` a cada hora

## 54 (marque 1)
Uma aplicação usa o RDS for MySQL Multi-AZ com uma instância em espera. As trocas por falha passam de um minuto, e a instância em espera não ajuda nas leituras. A empresa quer continuar no RDS for MySQL, com failover típico abaixo de 35 segundos e leituras em outras zonas. O que adotar?
A) Uma instância maior na implantação Multi-AZ atual, com IOPS provisionadas
B) Uma réplica de leitura na mesma Região, promovida por uma função Lambda
C) Um RDS Proxy à frente da implantação Multi-AZ atual, com multiplexação
D) Uma implantação de cluster de banco de dados Multi-AZ do RDS

## 55 (marque 1)
Analistas precisam consultar no Amazon Redshift os pedidos gravados no Aurora MySQL poucos segundos ou minutos depois da venda. Hoje um processo noturno do AWS Glue copia tudo e falha com frequência. A empresa quer eliminar esse pipeline e não sobrecarregar o banco transacional. O que usar?
A) Uma exportação de snapshots do Aurora ao S3, lida pelo Redshift Spectrum
B) Consultas federadas do Redshift diretamente ao Aurora MySQL
C) O mesmo trabalho do AWS Glue agendado a cada cinco minutos
D) Uma integração zero-ETL do Aurora MySQL com o Redshift

## 56 (marque 1)
Um cluster provisionado do Amazon Redshift (RA3) faz as cargas de dados e atende os painéis. As consultas da equipe de ciência de dados, imprevisíveis, atrasam tudo. Ela precisa dos mesmos dados sempre atuais, com computação e custo separados, sem cópias. O que implementar?
A) Um redimensionamento elástico do cluster nos horários em que a equipe trabalha
B) Um grupo de trabalho do Redshift Serverless para a equipe, lendo os dados por um datashare
C) Um snapshot diário do cluster, restaurado em outro cluster exclusivo da equipe
D) Uma fila separada no gerenciamento de carga do cluster, com prioridade baixa para a equipe

## 57 (marque 1)
Um grupo de pesquisa roda simulações em 500 instâncias Linux que leem em paralelo 80 TB guardados no S3, por meio de um sistema de arquivos POSIX. É preciso obter centenas de gigabytes por segundo durante três dias por mês e devolver os resultados ao S3. Qual armazenamento usar?
A) Amazon FSx for Lustre temporário, vinculado ao bucket do S3
B) Amazon FSx for Windows File Server, com cache nas instâncias
C) Amazon EFS no modo de vazão elástica, com cópia prévia dos dados
D) Volumes EBS io2 com Multi-Attach, montados por todas as instâncias

## 58 (marque 1)
Um treinamento de aprendizado de máquina em uma única zona lê bilhões de objetos pequenos do S3. A latência das requisições deixa as GPUs ociosas. Os dados podem ser recriados a partir de outro bucket, e o código deve continuar usando a API do S3. Qual opção acelera mais o acesso?
A) Um bucket de diretório S3 Express One Zone na mesma zona das instâncias
B) O S3 Transfer Acceleration ativado no bucket que guarda os objetos
C) Um endpoint de gateway do S3 na VPC em que rodam as instâncias
D) A classe S3 Intelligent-Tiering aplicada a todos os objetos do treinamento

## 59 (marque 1)
Um banco Oracle autogerenciado no EC2 precisa de um único volume de 10 TiB com 200.000 IOPS sustentadas e latência abaixo de um milissegundo. Os dados devem sobreviver à parada da instância, que é de uma família Nitro com capacidade de EBS suficiente. Qual armazenamento escolher?
A) Um volume EBS st1 com capacidade de 10 TiB
B) Discos NVMe do armazenamento de instância
C) Um volume EBS gp3 com IOPS adicionais
D) Um volume EBS io2 Block Express

## 60 (marque 1)
Um jogo precisa mostrar a posição de cada jogador entre 8 milhões, atualizada a cada partida, e os cem primeiros colocados, com resposta em menos de um milissegundo. Hoje uma consulta com `ORDER BY` no banco relacional leva segundos. Os pontos oficiais continuarão nesse banco. O que acrescentar?
A) ElastiCache for Memcached, com a lista de jogadores em uma chave
B) ElastiCache for Valkey, com um conjunto ordenado pela pontuação
C) Uma réplica de leitura do banco, dedicada à consulta de classificação
D) DynamoDB com a pontuação como chave de ordenação em um índice global

## 61 (marque 1)
Uma startup tem aplicações que já usam o cliente do Apache Kafka. O tráfego varia de quase zero a 80 MB/s de entrada, sem padrão. Ela quer manter o Kafka, sem escolher corretores nem gerenciar armazenamento e partições entre eles, e pagar conforme o uso. O que adotar?
A) Kinesis Data Streams no modo sob demanda
B) Amazon MSK Serverless
C) Kafka autogerenciado no ECS com o Fargate
D) Amazon MSK provisionado com corretores Express

## 62 (marque 1)
A área comercial quer analisar no Athena, todos os dias, as oportunidades e contas do Salesforce. A equipe de dados tem uma pessoa e não quer escrever nem manter código que chame as APIs do Salesforce. São alguns milhares de registros alterados por dia. Qual solução usar?
A) Uma tarefa do AWS DataSync, com o Salesforce como local de origem e o S3 como destino
B) Uma função Lambda agendada pelo EventBridge Scheduler, que chama a API do Salesforce
C) Um fluxo agendado do Amazon AppFlow, com o Salesforce como origem e o S3 como destino
D) Uma tarefa do AWS DMS, com o Salesforce como origem e replicação contínua para o S3