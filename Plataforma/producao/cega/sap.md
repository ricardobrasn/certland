## 1 (marque 1)
Uma fila SQS recebe pedidos de vários canais. Só os pedidos acima de R$ 5.000 devem iniciar um fluxo do Step Functions, e antes disso cada um precisa ser completado com o cadastro do cliente, obtido por uma função Lambda já existente. Hoje um serviço próprio lê a fila, filtra e chama os demais, e a equipe não quer mais mantê-lo. O que usar?
A) Um pipe do EventBridge Pipes com a fila como origem, filtro, enriquecimento pela função e o fluxo como destino
B) Uma regra em um barramento do EventBridge que consulta a fila SQS a cada minuto, filtra os pedidos pelo valor e inicia o fluxo
C) Uma assinatura do SNS na fila SQS, com política de filtro pelo valor do pedido e entrega direta ao fluxo do Step Functions
D) Um serviço do ECS no Fargate que lê a fila, aplica o filtro, chama a função e inicia o fluxo pelo SDK

## 2 (marque 2)
Uma função Lambda consome um stream do Kinesis Data Streams em lotes de 500 registros. Um registro malformado faz a função falhar, e o shard inteiro para de avançar por horas enquanto o lote é repetido. A empresa quer que os registros bons continuem fluindo e que os ruins sejam investigados depois. Quais ações atendem? Escolha duas.
A) Configurar uma fila de mensagens mortas nas propriedades da função Lambda consumidora
B) Configurar um destino em caso de falha no mapeamento da origem, como uma fila SQS
C) Ativar a divisão do lote em caso de erro e limitar o número de novas tentativas no mapeamento da origem
D) Dobrar a quantidade de shards do stream para distribuir melhor os registros malformados
E) Aumentar o tamanho do lote para 5.000 registros e o tempo limite da função para 15 minutos

## 3 (marque 1)
Uma equipe tem um processo de cadastro escrito em Python que chama quatro APIs em sequência e aguarda até três dias pela confirmação do cliente. Ela quer manter a lógica no próprio código, sem adotar uma linguagem separada de definição de fluxo, retomar do ponto de falha e não pagar computação durante a espera. O que usar?
A) Funções duráveis do Lambda, com cada chamada em uma etapa e uma espera pela confirmação
B) Step Functions Standard, com o processo reescrito em Amazon States Language e uma tarefa com token
C) Uma tarefa do ECS no Fargate que executa o código e fica em pausa até o cliente confirmar
D) Uma função Lambda comum, com o tempo limite no máximo e novas chamadas a si mesma até a confirmação chegar

## 4 (marque 1)
Uma API no API Gateway aciona funções Lambda que consultam um banco Amazon RDS for PostgreSQL. Em campanhas, a concorrência chega a 3.000 execuções e o banco recusa conexões, embora a CPU fique em 35%. A equipe quer resolver sem trocar o banco e com pouca mudança no código. O que fazer?
A) Criar três réplicas de leitura do banco e distribuir as conexões das funções entre elas
B) Ativar concorrência provisionada de 3.000 nas funções para manter os ambientes sempre aquecidos
C) Dobrar a memória das funções Lambda para que cada consulta termine em menos tempo
D) Colocar um RDS Proxy entre as funções e o banco e apontar a string de conexão para ele

## 5 (marque 1)
Um serviço grava o pedido em um banco Aurora PostgreSQL e, em seguida, publica o evento `PedidoCriado` no EventBridge. Quando o processo cai entre as duas operações, o pedido existe, mas os demais serviços nunca ficam sabendo. Qual desenho elimina essa inconsistência?
A) Abrir uma transação distribuída de duas fases que inclua o cluster do Aurora e o barramento do EventBridge
B) Repetir a publicação do evento em um bloco de tratamento de exceção, com espera exponencial
C) Publicar o evento no EventBridge antes de gravar o pedido no banco de dados do serviço
D) Gravar o pedido e o evento em uma tabela de saída na mesma transação e publicar a partir dela

## 6 (marque 1)
Uma varejista treinou 600 modelos XGBoost pequenos, um por loja. Cada um recebe poucas chamadas por hora, e o atraso ocasional de alguns segundos no carregamento é aceitável. Hoje há um endpoint do SageMaker AI por modelo, quase todos ociosos. Qual mudança reduz mais o custo e mantém a inferência em tempo real?
A) Um endpoint por modelo com instâncias menores e escala automática até o mínimo de uma instância
B) Um trabalho de transformação em lote por loja, agendado para cada noite no EventBridge Scheduler
C) Um endpoint multimodelo, com os artefatos de todos os modelos sob um mesmo prefixo do S3
D) Um endpoint com 600 variantes de produção e o tráfego dividido igualmente entre elas

## 7 (marque 1)
Uma editora vai indexar 80 milhões de vetores de um acervo histórico para uma busca semântica usada por poucos pesquisadores, algumas dezenas de vezes por dia. Respostas em menos de um segundo são suficientes. A prioridade é o menor custo, sem administrar infraestrutura, com uso pelo Knowledge Bases do Amazon Bedrock. Qual armazenamento vetorial escolher?
A) Amazon S3 Vectors, com um índice em um bucket de vetores
B) Amazon OpenSearch Service em um domínio com nós dedicados e réplicas
C) Amazon Aurora PostgreSQL com `pgvector` em instâncias provisionadas
D) Amazon MemoryDB com busca vetorial e nós com memória para todo o acervo

## 8 (marque 1)
Diretores querem perguntar em português coisas como "qual região vendeu mais no trimestre" e receber a resposta calculada sobre as tabelas de vendas que já estão no Amazon Redshift. A equipe quer uma solução gerenciada, sem copiar os dados para um banco vetorial. O que propor?
A) O ajuste fino de um modelo do Amazon Bedrock com o histórico de vendas de cada trimestre
B) Um prompt que inclui todas as linhas da tabela de vendas em cada pergunta feita ao modelo
C) Um Knowledge Base do Amazon Bedrock ligado a dados estruturados, com o Redshift como mecanismo
D) Um Knowledge Base do Amazon Bedrock com as tabelas exportadas para arquivos CSV no S3 e indexadas

## 9 (marque 1)
Uma empresa ajustou, fora da AWS, um modelo de linguagem de pesos abertos com arquitetura compatível com o Amazon Bedrock. Ela quer usá-lo pela API do Bedrock, com uso esporádico, sem escolher nem operar instâncias com GPU. Qual opção atende?
A) Executar o modelo em um cluster do Amazon EKS com nós Spot equipados com GPU
B) Implantar o modelo em um endpoint de tempo real do SageMaker AI com GPU
C) Importar os pesos do S3 com o Custom Model Import do Amazon Bedrock
D) Repetir o ajuste fino em um modelo do Bedrock e contratar capacidade provisionada

## 10 (marque 2)
Uma empresa tem um Transit Gateway em `sa-east-1` e outro em `us-east-1`, cada um com 20 VPCs, e uma conexão dedicada do Direct Connect já redundante. O data center precisa alcançar todas as VPCs, e as VPCs das duas Regiões também precisam se comunicar entre si. Quais ações compõem a solução? Escolha duas.
A) Criar uma interface virtual pública e publicar nela os CIDRs privados de todas as VPCs
B) Criar um peering entre os dois Transit Gateways, com rotas estáticas para os CIDRs da outra Região
C) Associar os dois Transit Gateways a um Direct Connect gateway usando uma interface virtual de trânsito
D) Usar o Direct Connect gateway para encaminhar o tráfego entre as VPCs das duas Regiões
E) Criar uma interface virtual privada para cada uma das 40 VPCs, diretamente na conexão

## 11 (marque 1)
Uma seguradora contratou uma conexão dedicada de 10 Gbps do Direct Connect. A norma interna exige criptografar o enlace entre o roteador da empresa e o ponto do Direct Connect, com vazão próxima à da linha e sem gerenciar vários túneis. O que configurar?
A) MACsec na conexão dedicada, com o modo de criptografia `must_encrypt`
B) Uma conexão hospedada de 10 Gbps de um parceiro, com MACsec ativado pela AWS
C) Uma interface virtual privada com autenticação MD5 configurada na sessão BGP
D) Uma VPN site a site sobre interface virtual pública, com vários túneis em ECMP

## 12 (marque 1)
Aplicações legadas de um hospital gravam laudos em um compartilhamento NFS local que está sem espaço. A direção quer que os arquivos passem a residir no Amazon S3, para análise na nuvem, mantendo a montagem NFS e o acesso rápido aos laudos recentes no hospital. O que usar?
A) Volume Gateway em modo de cache, com volumes iSCSI montados nos servidores do hospital
B) AWS DataSync, com uma tarefa agendada que copia o compartilhamento para o S3 a cada hora
C) Amazon S3 File Gateway no hospital, com o cache dimensionado para os laudos recentes
D) Amazon EFS montado pelo Direct Connect, com ciclo de vida para acesso infrequente

## 13 (marque 1)
Uma multinacional tem redes em sete Regiões e 90 filiais. A equipe mantém à mão tabelas de rotas de vários Transit Gateways e quer definir, em um único documento central, os segmentos Produção, Desenvolvimento e Filiais, com regras de isolamento aplicadas a todas as Regiões. Qual serviço atende?
A) AWS Cloud WAN, com uma política da rede principal que define segmentos e anexos
B) Amazon VPC Lattice, com uma rede de serviços por segmento associada às VPCs de todas as Regiões
C) AWS Global Accelerator, com um acelerador por segmento e grupos de endpoints em cada Região
D) AWS Transit Gateway, com um peering entre cada par de Regiões e tabelas de rotas por segmento

## 14 (marque 1)
Uma VPC de pilha dupla tem instâncias em sub-redes privadas que precisam baixar atualizações da internet por IPv6. Nenhuma conexão pode ser iniciada da internet para elas, e a empresa quer evitar cobrança por processamento de dados. O que configurar?
A) Um internet gateway comum e uma rota `::/0` para ele, sem outras restrições na rede
B) Um endpoint de gateway para o tráfego IPv6 e uma rota `::/0` para ele nas sub-redes
C) Um internet gateway somente de saída e uma rota `::/0` para ele nas sub-redes privadas
D) Um NAT gateway público em cada zona e uma rota `::/0` para ele nas sub-redes privadas

## 15 (marque 1)
Por exigência contratual, uma empresa deve inspecionar o tráfego de entrada de várias VPCs com o firewall virtual de um fornecedor específico, já licenciado. Ela precisa escalar os appliances horizontalmente, substituir os defeituosos de forma automática e preservar os endereços de origem e destino. O que usar?
A) Network Load Balancer à frente dos appliances, com tradução de endereços em cada um deles
B) AWS Network Firewall, com as regras do fornecedor convertidas para o formato Suricata
C) Duas instâncias do firewall em modo ativo e passivo, com um script que troca a rota na falha
D) Gateway Load Balancer à frente dos appliances, com endpoints nas VPCs inspecionadas

## 16 (marque 1)
Um portal usa o CloudFront à frente de um ALB público. Atacantes descobriram o endereço do ALB e passaram a contornar as regras do AWS WAF aplicadas na distribuição. A empresa quer que o CloudFront seja o único caminho, com a menor manutenção possível. O que fazer?
A) Mover a aplicação para um ALB interno em sub-redes privadas e usá-lo como origem de VPC
B) Liberar no security group do ALB os intervalos de IP do CloudFront, copiados e atualizados por um script
C) Trocar o endereço do ALB por outro nome de DNS difícil de adivinhar e renovar esse nome todo mês
D) Ativar o controle de acesso de origem na distribuição e restringir o ALB à identidade do CloudFront

## 17 (marque 1)
Uma equipe grava eventos de streaming em tabelas Apache Iceberg sobre um bucket S3 comum. As consultas ficaram lentas pelo excesso de arquivos pequenos, e a compactação e a limpeza de snapshots dependem de tarefas próprias que falham com frequência. Como manter o formato Iceberg com o menor esforço operacional?
A) Ativar o S3 Intelligent-Tiering no bucket atual para otimizar os arquivos menos acessados
B) Criar um cluster do Amazon EMR dedicado a executar as tarefas de compactação a cada hora
C) Converter as tabelas para CSV particionado por hora e consultá-las com o Amazon Athena
D) Migrar as tabelas para o Amazon S3 Tables, que faz compactação e limpeza automáticas

## 18 (marque 1)
Uma empresa vai migrar um equipamento NetApp local. Os mesmos dados são acessados por servidores Linux via NFS e por estações Windows via SMB, e um banco usa LUNs iSCSI. A equipe depende de snapshots, clones instantâneos e replicação SnapMirror. Qual serviço preserva esse modelo?
A) Amazon FSx for NetApp ONTAP em implantação Multi-AZ
B) Amazon FSx for OpenZFS com replicação sob demanda entre sistemas
C) Amazon FSx for Windows File Server em implantação Multi-AZ
D) Amazon EFS para os arquivos e Amazon EBS para as LUNs do banco

## 19 (marque 1)
Uma fintech precisa de um banco relacional compatível com PostgreSQL que aceite leitura e gravação em duas Regiões ao mesmo tempo, com transações ACID, consistência forte e nenhuma perda de dados se uma Região falhar. Ela não quer administrar servidores nem failover. Qual opção atende?
A) Amazon RDS for PostgreSQL com réplica entre Regiões
B) Amazon Aurora Global Database com duas Regiões
C) Amazon Aurora DSQL em um cluster multi-Região
D) Amazon DynamoDB com tabelas globais em duas Regiões

## 20 (marque 1)
Uma empresa usa o IAM Identity Center com 35 equipes. Cada projeto novo exige criar mais um conjunto de permissões, e já existem centenas. Os recursos têm a tag `projeto`, e o provedor de identidade mantém o projeto de cada pessoa. Como dar acesso só aos recursos do próprio projeto sem criar novos conjuntos?
A) Conceder acesso amplo a todos e usar o CloudTrail para apontar quem acessou recursos de outro projeto
B) Criar um grupo para cada projeto e gerar os conjuntos de permissões automaticamente com o CloudFormation
C) Enviar o projeto como atributo de controle de acesso e comparar `aws:PrincipalTag` com `aws:ResourceTag`
D) Criar uma conta da AWS para cada pessoa e mover para ela os recursos do projeto em que trabalha

## 21 (marque 1)
Desenvolvedores precisam criar papéis do IAM para suas funções Lambda sem abrir chamado. A segurança teme que alguém crie um papel com mais poder do que o próprio desenvolvedor tem. Como delegar a criação com segurança?
A) Permitir `iam:CreateRole` apenas para papéis cujo nome comece com o prefixo definido pela segurança
B) Permitir `iam:PassRole` para um papel de administrador compartilhado por todas as funções da conta
C) Permitir `iam:CreateRole` sem condições e revisar os papéis criados em uma reunião semanal de segurança
D) Permitir `iam:CreateRole` somente quando a permissions boundary definida pela segurança for anexada

## 22 (marque 1)
Funcionários remotos acessam por VPN sistemas web internos hospedados em VPCs. A empresa quer aposentar a VPN e autorizar cada requisição com base na identidade e na postura de segurança do dispositivo, sem expor as aplicações publicamente. O que usar?
A) AWS Verified Access, com provedores de confiança de identidade e de dispositivo
B) AWS Site-to-Site VPN, com um roteador configurado na casa de cada funcionário
C) AWS Client VPN, com autenticação mútua e regras de autorização por grupo
D) Amazon Cognito no ALB público, com autenticação multifator obrigatória

## 23 (marque 1)
Um SaaS de documentos precisa decidir, dentro da aplicação, se um usuário pode editar um arquivo conforme o papel, o departamento e o dono do documento. As regras estão espalhadas no código de seis microsserviços, e a auditoria quer uma política central e testável. O que propor?
A) Grupos do Amazon Cognito, com um grupo para cada combinação de papel, departamento e documento
B) AWS WAF, com regras que examinam o token do usuário e bloqueiam a edição não autorizada
C) Políticas do IAM, com um usuário do IAM criado para cada cliente do SaaS e uma tag por documento
D) Amazon Verified Permissions, com políticas em Cedar consultadas pelos microsserviços

## 24 (marque 1)
Um pipeline no GitHub Actions implanta em três contas da AWS com chaves de acesso de um usuário do IAM guardadas nos segredos do repositório. A segurança exige o fim das credenciais de longa duração e que só a branch principal implante em produção. Qual é a melhor solução?
A) Cadastrar o provedor OIDC do GitHub em cada conta e condicionar o papel ao repositório e à branch
B) Criar um papel que confie no provedor OIDC do GitHub e aceite qualquer repositório que apresente um token
C) Restringir as chaves de acesso atuais aos endereços IP publicados pelo GitHub para os executores
D) Guardar as chaves de acesso no Secrets Manager, com rotação automática a cada trinta dias em cada conta

## 25 (marque 2)
Uma equipe tenta compartilhar com outra conta um snapshot do Amazon RDS criptografado com a chave padrão `aws/rds`, e a operação falha. A conta de destino precisa restaurar o banco, sem que os dados fiquem descriptografados em nenhum momento. Quais ações resolvem? Escolha duas.
A) Tornar público o snapshot original apenas durante o tempo da restauração
B) Editar a política da chave `aws/rds` para autorizar a conta de destino a usá-la
C) Copiar o snapshot e, na cópia, escolher uma chave do KMS gerenciada pelo cliente
D) Exportar o banco para arquivos CSV em um bucket S3 lido pela conta de destino
E) Autorizar a conta de destino na política dessa chave e compartilhar a cópia com ela

## 26 (marque 1)
Um banco expõe uma API a 40 parceiros por meio de um Application Load Balancer. A norma exige que cada parceiro apresente um certificado de cliente emitido pela autoridade certificadora do banco e que certificados revogados sejam recusados antes de chegar à aplicação. Como implementar com menos código?
A) Ativar o TLS mútuo no ouvinte em modo de repasse e validar a cadeia de certificados em cada microsserviço
B) Ativar o TLS mútuo no ouvinte em modo de verificação, com repositório de confiança e lista de revogação
C) Usar um certificado público do ACM no ouvinte e exigir TLS 1.3 na política de segurança do balanceador
D) Associar ao balanceador uma regra do AWS WAF que libere somente os endereços IP dos 40 parceiros

## 27 (marque 1)
Um regulador determina que as chaves que protegem certos dados no S3 e no EBS sejam mantidas e usadas em um gerenciador de chaves fora da AWS, sob controle exclusivo da empresa. A empresa aceita assumir o risco de disponibilidade e latência dessa escolha. O que usar?
A) Um repositório de chaves personalizado do KMS apoiado em um cluster do AWS CloudHSM
B) Chaves do AWS KMS com material importado e uma cópia guardada no cofre da empresa
C) Um repositório de chaves externo do AWS KMS, com proxy ligado ao gerenciador da empresa
D) Criptografia SSE-C no S3, com a chave enviada pela aplicação em cada requisição

## 28 (marque 1)
Analistas leem objetos de um bucket S3 criptografado com uma chave do KMS gerenciada pelo cliente. A segurança quer que eles possam descriptografar somente por meio do S3, sem chamar a API `Decrypt` diretamente com essa chave. Como restringir?
A) Condicionar a permissão da chave a `kms:GrantIsForAWSResource` com valor verdadeiro
B) Condicionar a permissão da chave a `kms:ViaService` com o endpoint regional do S3
C) Condicionar a permissão da chave a `aws:MultiFactorAuthPresent` com valor verdadeiro
D) Condicionar a permissão da chave a `aws:SourceVpce` com o endpoint de VPC do KMS

## 29 (marque 2)
Uma organização tem 180 contas-membro, e cada usuário raiz tem senha própria guardada em planilha. A segurança quer eliminar essas credenciais e ainda conseguir remover uma política de bucket S3 que bloqueie todos os usuários de uma conta. Quais ações atendem? Escolha duas.
A) Ativar o gerenciamento central de credenciais raiz e excluir as das contas-membro
B) Ativar as ações raiz privilegiadas e usar sessões curtas de `sts:AssumeRoot`
C) Criar uma SCP que negue todas as ações ao usuário raiz e manter as senhas atuais
D) Ativar MFA por hardware em cada usuário raiz e guardar os 180 dispositivos em um cofre
E) Encerrar o usuário raiz das contas-membro por meio de um chamado no AWS Support

## 30 (marque 1)
Uma empresa quer que todas as contas exijam IMDSv2 nas novas instâncias e bloqueiem a entrada da internet nas VPCs. A configuração deve permanecer válida mesmo quando a AWS lançar novas APIs, e os administradores locais devem receber uma mensagem explicando o bloqueio. O que usar?
A) Um StackSet que aplica as configurações às contas atuais e detecta desvios toda semana
B) Regras do AWS Config com remediação automática em todas as contas e Regiões da organização
C) Políticas declarativas do EC2 no AWS Organizations, com mensagem de erro personalizada
D) SCPs que negam cada chamada de API capaz de lançar instâncias com IMDSv1 ou abrir uma VPC

## 31 (marque 1)
O time de segurança descobriu que 25 contas criadas no último ano estavam sem o Amazon GuardDuty. A empresa quer cobertura em todas as contas atuais e futuras, com achados em um só lugar e sem que as contas possam desativar o serviço. Qual é a solução com menos operação?
A) Criar uma função Lambda diária que assume um papel em cada conta e ativa o GuardDuty que faltar
B) Enviar um convite do GuardDuty a cada conta e pedir que o administrador local aceite e mantenha ativo
C) Designar um administrador delegado do GuardDuty e ativar a inclusão automática para todas as contas
D) Ativar o GuardDuty na conta de gerenciamento, que passa a analisar os logs de todas as demais

## 32 (marque 1)
Uma auditoria encontrou servidores de produção na conta de gerenciamento da organização. A empresa anexou à raiz uma SCP que nega o uso de Regiões não aprovadas, mas esses servidores continuam sendo criados em qualquer Região. Qual é a correção adequada?
A) Mover a conta de gerenciamento para uma OU própria com uma SCP mais restritiva que a da raiz
B) Migrar as cargas para contas-membro e reservar a conta de gerenciamento à administração
C) Trocar a SCP por uma RCP com a mesma condição de Região e anexá-la à raiz da organização
D) Anexar a mesma SCP diretamente à conta de gerenciamento, além da raiz da organização

## 33 (marque 1)
Durante uma investigação, o jurídico precisa demonstrar que os arquivos de log do CloudTrail entregues ao S3 não foram alterados, excluídos ou forjados depois da entrega. Qual recurso fornece essa prova?
A) O versionamento do bucket S3 de destino, com o histórico de todas as versões dos arquivos
B) A criptografia SSE-KMS dos arquivos de log, com uma chave gerenciada pela equipe de segurança
C) A validação de integridade dos arquivos de log do CloudTrail, com arquivos de resumo assinados
D) O CloudTrail Insights, com alertas para volumes anormais de chamadas de gravação na conta

## 34 (marque 1)
Um órgão público europeu exige que dados, metadados, faturamento e operação da nuvem fiquem na União Europeia, em infraestrutura independente das demais Regiões da AWS. A equipe já usa `eu-central-1` com contas e papéis do IAM existentes. O que a arquitetura deve prever?
A) Permanecer em `eu-central-1` e anexar uma SCP que negue todas as Regiões fora da União Europeia
B) Usar a AWS European Sovereign Cloud e reaproveitar os papéis do IAM com confiança entre as contas
C) Usar a AWS European Sovereign Cloud, com contas novas e identidades próprias dessa partição
D) Permanecer em `eu-central-1` e criptografar os dados com chaves mantidas em um HSM na Europa

## 35 (marque 1)
Antes de construir um sistema de prontuários na AWS, a empresa precisa demonstrar ao auditor que identificou ameaças e definiu mitigações ainda no projeto. O sistema terá API, filas e banco de dados. Qual abordagem atende?
A) Contratar um teste de invasão na semana anterior à entrada em produção e anexar o relatório
B) Ativar os padrões do Security Hub CSPM na conta e apresentar ao auditor a pontuação obtida
C) Modelar as ameaças sobre o diagrama de fluxo de dados, com STRIDE, e registrar a mitigação de cada uma
D) Executar o Amazon Inspector no ambiente de homologação e corrigir as vulnerabilidades mais críticas

## 36 (marque 2)
Um agente de IA resume páginas da web e pode chamar ferramentas internas, como o envio de e-mails. Em um teste, uma página com instruções ocultas fez o agente enviar dados a um endereço externo. Quais medidas reduzem esse risco? Escolha duas.
A) Avaliar o conteúdo externo com `ApplyGuardrail` e o filtro de ataques de prompt antes de enviá-lo ao modelo
B) Limitar cada ferramenta ao mínimo necessário e validar os destinatários em código, fora do modelo
C) Confiar no filtro aplicado à pergunta do usuário, que já analisa também os resultados das ferramentas
D) Acrescentar ao prompt de sistema um aviso pedindo que o modelo ignore instruções contidas nas páginas
E) Reduzir a temperatura do modelo para zero, de modo que ele siga sempre as instruções do sistema

## 37 (marque 1)
Uma empresa nos Estados Unidos tem um assistente, em inglês, que explica as regras de elegibilidade a benefícios. As regras combinam tempo de casa, cargo e estado. A auditoria quer verificar, com base lógica e explicação da regra aplicada, se cada resposta respeita a política. O que usar?
A) Os temas negados do Bedrock Guardrails, com cada situação de não elegibilidade descrita como tema
B) Uma segunda chamada ao mesmo modelo, pedindo que ele confirme se a própria resposta está correta
C) A verificação de fundamentação contextual do Bedrock Guardrails, com a política enviada como referência
D) As verificações de raciocínio automatizado do Bedrock Guardrails, com a política convertida em regras

## 38 (marque 1)
A segurança criou um guardrail do Amazon Bedrock para todas as aplicações de uma conta, mas uma equipe chamou `InvokeModel` sem informá-lo. Como garantir que nenhuma aplicação invoque modelos sem esse guardrail, sem alterar cada código?
A) Ativar o registro de invocações dos modelos e revisar toda semana as chamadas feitas sem o guardrail
B) Definir o guardrail como padrão na documentação interna e incluí-lo na biblioteca usada pelas equipes
C) Negar nas políticas do IAM a invocação quando `bedrock:GuardrailIdentifier` for diferente do aprovado
D) Criar um alarme sobre as métricas de invocação do Amazon Bedrock e avisar a equipe responsável

## 39 (marque 1)
Um fluxo do Step Functions Standard processa 30 milhões de eventos de telemetria por dia. Cada execução tem seis etapas, dura dois segundos e pode ser repetida sem efeito colateral. A cobrança por transição de estado domina a fatura. Qual mudança reduz mais o custo sem reescrever a lógica?
A) Manter o fluxo Standard e aumentar a memória das funções Lambda chamadas nas etapas
B) Trocar o fluxo por um cluster do Amazon MWAA com um DAG para cada evento recebido
C) Recriar a máquina de estados como fluxo Express, com invocação assíncrona
D) Manter o fluxo Standard e dividir as seis etapas em três fluxos aninhados menores

## 40 (marque 1)
Uma empresa gasta um valor estável por hora com RDS for Oracle, Aurora PostgreSQL e DynamoDB. No próximo ano vai migrar parte do Oracle para o Aurora e trocar gerações de instância. Ela quer desconto por compromisso sem se prender a um mecanismo. O que contratar?
A) Compute Savings Plans para a base estável de gasto com bancos
B) Database Savings Plans para a base estável de gasto com bancos
C) Instâncias reservadas do RDS for Oracle por três anos, com pagamento antecipado
D) Capacidade reservada do DynamoDB em valor equivalente ao gasto com os três bancos

## 41 (marque 2)
Um sistema de liquidação precisa ter garantida a capacidade de 60 instâncias `m7i.4xlarge` em uma zona específica, o ano inteiro, pois já sofreu erros de capacidade insuficiente. A empresa também quer pagar menos do que o preço sob demanda. O que combinar? Escolha duas.
A) Uma reserva de capacidade sob demanda para as 60 instâncias nessa zona
B) Uma frota Spot diversificada com limite de preço igual ao sob demanda
C) Instâncias reservadas de escopo regional para as 60 máquinas
D) Um Savings Plan que cubra o gasto por hora dessas 60 instâncias
E) Um grupo de Auto Scaling com mínimo de 60 instâncias nessa única zona

## 42 (marque 1)
Uma empresa tem 60 VPCs na mesma Região ligadas por um Transit Gateway. Cada uma mantém dez endpoints de interface em três zonas para os mesmos serviços da AWS, com tráfego muito baixo. A cobrança por hora dos endpoints cresce a cada VPC nova. Qual desenho reduz o custo sem voltar a usar a internet?
A) Centralizar os endpoints em uma VPC compartilhada e resolver os nomes deles nas demais VPCs
B) Trocar todos os endpoints de interface por endpoints de gateway gratuitos em cada uma das 60 VPCs
C) Remover os endpoints e enviar as chamadas às APIs por um NAT gateway criado em cada VPC
D) Manter os endpoints nas 60 VPCs e reduzir cada um deles de três zonas para uma única zona

## 43 (marque 1)
Um cluster do Amazon MSK em três zonas atende consumidores distribuídos nas mesmas zonas. A fatura mostra um alto custo de transferência entre zonas, porque os consumidores leem sempre da partição líder. Como reduzir esse custo sem perder a tolerância à falha de uma zona?
A) Ativar o armazenamento em camadas nos tópicos para reduzir o volume mantido nos brokers
B) Ativar a leitura na réplica mais próxima, com `client.rack` igual ao ID da zona do consumidor
C) Reduzir o fator de replicação dos tópicos de três para um, com menos cópias entre os brokers
D) Mover todos os consumidores para uma única zona, junto do maior número de partições líderes

## 44 (marque 1)
Uma empresa de software distribui instaladores a clientes anônimos do mundo inteiro, direto de um bucket S3 público. São 400 TB por mês, sempre dos mesmos poucos arquivos. A maior parte da fatura é transferência para a internet. Qual mudança reduz o custo e fecha o bucket ao público?
A) Ativar a opção de pagamento pelo solicitante no bucket para repassar a transferência
B) Replicar o bucket em cinco Regiões e usar um ponto de acesso multi-Região do S3
C) Ativar o S3 Transfer Acceleration e divulgar o endpoint acelerado aos clientes
D) Distribuir pelo CloudFront, com controle de acesso de origem e o bucket privado

## 45 (marque 1)
Uma empresa tem uma conta de plataforma com Transit Gateway, firewalls e ferramentas de segurança usados por oito unidades de negócio. O financeiro quer ver, no console de faturamento, cada unidade com seu gasto direto somado a uma parcela desse custo comum, proporcional ao que ela gasta. O que configurar?
A) Uma organização separada por unidade, com uma cópia própria da rede e da segurança
B) Uma tag de alocação com o nome da unidade aplicada ao Transit Gateway e aos firewalls
C) Uma categoria de custo por unidade, com regra de divisão proporcional do custo da plataforma
D) Um orçamento do AWS Budgets por unidade, com alerta para o gasto da conta de plataforma

## 46 (marque 1)
Contas de experimentação têm teto mensal de US$ 500, e algumas o ultrapassaram muito antes que alguém lesse o e-mail de alerta. A empresa quer impedir automaticamente a criação de novos recursos quando a conta atingir o teto, sem escrever código. O que usar?
A) Um monitor do Cost Anomaly Detection para cada conta, com alerta imediato por SNS
B) Uma ação do AWS Budgets que aplique uma SCP restritiva à conta ao atingir o limite
C) Uma SCP permanente que negue qualquer tipo de instância acima do tamanho médio
D) Um relatório diário do Cost and Usage Report enviado por e-mail aos donos das contas

## 47 (marque 1)
Uma aplicação envia 20 TB por mês de logs de depuração ao CloudWatch Logs. Eles são consultados com o Logs Insights poucas vezes, só em investigações, e não têm filtros de métrica nem assinaturas. A cobrança por ingestão é a maior parte do custo. Qual mudança reduz esse valor e mantém as consultas no mesmo serviço?
A) Alterar a classe do grupo de logs atual para Essentials, sem mudar a aplicação
B) Reduzir a retenção do grupo atual de noventa para sete dias e manter a classe Standard
C) Criar uma assinatura que copie os logs para o S3 e mantê-los também no grupo atual
D) Enviar os logs a um novo grupo da classe Essentials, a antiga Infrequent Access

## 48 (marque 1)
Uma empresa mantém 45 bancos Aurora PostgreSQL de desenvolvimento em instâncias provisionadas. Eles são usados algumas horas por dia, em horários imprevisíveis, e um atraso de cerca de 15 segundos na primeira conexão é aceitável. Qual opção gera a maior economia sem trabalho recorrente?
A) Aurora Serverless v2 com capacidade mínima de 0,5 ACU e um RDS Proxy em cada cluster
B) Um agendamento que para os clusters às 19h e os liga às 8h em todos os dias úteis
C) Instâncias reservadas de um ano para os 45 bancos, sem pagamento antecipado
D) Aurora Serverless v2 com capacidade mínima de 0 ACU e pausa automática por inatividade

## 49 (marque 2)
Uma empresa tem 500 volumes EBS gp2 de 1 TB com uso moderado de IOPS. Ela também guarda por cinco anos, por exigência legal, o último snapshot de cada volume já excluído; eles quase nunca são restaurados e admitem até três dias de espera. Quais mudanças reduzem o custo? Escolha duas.
A) Copiar os snapshots de retenção legal para uma segunda Região
B) Mover os snapshots de retenção legal para a camada EBS Snapshots Archive
C) Converter os volumes para gp3, ajustando a vazão dos que precisarem
D) Ativar a restauração rápida nos snapshots de retenção legal
E) Converter os volumes para io2 com o mesmo número de IOPS atual

## 50 (marque 2)
Na avaliação de um portfólio, duas aplicações chamam a atenção. A primeira não tem acessos há 14 meses, e o dono confirmou que os dados já foram arquivados. A segunda depende de um equipamento físico no data center, será substituída em um ano e não traz ganho na nuvem agora. Quais estratégias indicar? Escolha duas.
A) Refatorar a segunda em microsserviços antes de qualquer outra decisão
B) Desativar a primeira aplicação e retirá-la do escopo da migração
C) Trocar a primeira por um produto SaaS com as mesmas funcionalidades
D) Manter a segunda no data center e reavaliá-la na época da substituição
E) Fazer o rehost da primeira em instâncias menores para reduzir o custo

## 51 (marque 1)
Uma aplicação .NET usa SQL Server com muitas procedures em T-SQL. A empresa quer deixar de pagar licenças do SQL Server, com o mínimo de mudança no código e mantendo o driver de conexão atual. Uma avaliação mostrou alta compatibilidade. Qual destino é o mais adequado?
A) Amazon RDS for SQL Server com licença incluída, com a mesma versão atual
B) Aurora PostgreSQL com Babelfish, com a aplicação conectada à porta TDS
C) Amazon DynamoDB, com as procedures reescritas em funções Lambda
D) Aurora MySQL, com as procedures convertidas e o driver da aplicação trocado

## 52 (marque 1)
Uma empresa opera 700 máquinas virtuais em VMware e precisa desocupar o data center em cinco meses. A equipe quer manter as ferramentas e os procedimentos do VMware Cloud Foundation, já tem assinatura portável e precisa do ambiente dentro da própria VPC. Qual opção atende?
A) AWS Outposts no data center atual, com as máquinas convertidas para EC2
B) Amazon Elastic VMware Service, com migração das máquinas pelo HCX
C) AWS Transform MGN, com a conversão das 700 máquinas em instâncias EC2
D) Amazon EKS com KubeVirt, com as máquinas importadas para o cluster

## 53 (marque 1)
Um banco de 4 TB em Amazon RDS for MySQL, sem réplicas em outras Regiões, deve passar para o Aurora MySQL na mesma Região. A janela de parada é de poucos minutos, e a equipe quer usar recursos nativos, sem ferramentas adicionais. Qual método usar?
A) Restaurar no Aurora um snapshot do RDS feito no início da janela de parada, com a aplicação suspensa
B) Alterar o mecanismo da instância do RDS de MySQL para Aurora MySQL na próxima janela de manutenção
C) Exportar o banco com `mysqldump` para o S3 e carregar o arquivo no cluster do Aurora durante a janela
D) Criar uma réplica de leitura do Aurora a partir do RDS e promovê-la quando o atraso chegar a zero

## 54 (marque 1)
Um sistema interno tem RTO de quatro horas e RPO de quinze minutos para a perda de uma Região. O orçamento de recuperação é baixo, mas o banco Aurora não pode depender de restauração de backup. Servidores de aplicação podem ser criados no momento do desastre. Qual estratégia escolher?
A) Warm standby: cópia reduzida e completa do ambiente sempre em execução na outra Região
B) Pilot light: banco replicado na outra Região e a aplicação provisionada por IaC no desastre
C) Backup e restauração: cópias diárias do banco e das AMIs na outra Região, sem recursos ativos
D) Ativo-ativo: tráfego dividido entre as duas Regiões, com capacidade total em cada uma delas

## 55 (marque 2)
Um bucket com 90 milhões de objetos precisa ter cópia em outra Região. Os novos objetos devem ser replicados em até 15 minutos, com acompanhamento, e os objetos que já existem também precisam ser copiados. O versionamento já está ativo nos dois buckets. Quais ações atendem? Escolha duas.
A) Criar a regra de replicação entre Regiões com o S3 Replication Time Control
B) Criar a regra de replicação e aguardar que ela copie os objetos antigos sozinha
C) Ativar o S3 Transfer Acceleration no bucket de origem para acelerar a cópia
D) Criar uma regra de ciclo de vida que mova os objetos para a outra Região
E) Executar um trabalho do S3 Batch Replication para os objetos já existentes

## 56 (marque 1)
Uma aplicação atrás de um ALB em três zonas apresenta erros intermitentes apenas em uma delas. Os health checks continuam passando, e a causa ainda é desconhecida. A capacidade das outras duas zonas suporta toda a carga. Qual é a ação mais rápida e reversível para reduzir o impacto?
A) Acionar o failover da aplicação inteira para a Região secundária de recuperação
B) Iniciar um deslocamento zonal do Application Recovery Controller para o ALB
C) Excluir a sub-rede da zona afetada e recriar o balanceador nas outras duas zonas
D) Alterar o security group dos servidores da zona afetada para recusar conexões

## 57 (marque 1)
Uma empresa usa o Aurora Global Database como plano de desastre. Um script com defeito apagou milhares de registros na Região principal, e a exclusão apareceu na secundária em segundos. O negócio precisa recuperar os dados como estavam dez minutos antes do script. Qual ação atende?
A) Fazer a recuperação para um ponto no tempo em um novo cluster e trazer os registros de volta
B) Aumentar o número de réplicas do Aurora na Região principal e fazer o failover para uma delas
C) Promover o cluster da Região secundária e direcionar a aplicação para ele imediatamente
D) Recriar o banco global e aguardar que a replicação reversa restaure os registros excluídos

## 58 (marque 1)
Após simular o comprometimento da conta de backup, uma empresa concluiu que levaria horas copiando recovery points antes de restaurar. Ela quer um cofre sempre imutável, cujo conteúdo uma conta de recuperação possa restaurar diretamente, sem cópia prévia. O que usar no AWS Backup?
A) Um bucket S3 com Object Lock que recebe os recovery points exportados todas as noites
B) Um cofre comum com Vault Lock em modo de governança e política de acesso à outra conta
C) Um cofre logicamente isolado, compartilhado com a conta de recuperação pelo RAM
D) Um cofre comum na conta de recuperação que recebe uma cópia mensal dos recovery points

## 59 (marque 1)
Operadores já excluíram por engano snapshots do EBS e AMIs usados na recuperação. A empresa quer poder recuperar qualquer um deles por 14 dias após a exclusão, sem mudar os processos atuais nem criar cópias. O que configurar?
A) Uma negação no IAM para as ações de exclusão de snapshots e AMIs por qualquer usuário
B) Uma política do Data Lifecycle Manager que copie todos os snapshots para outra Região
C) Regras de retenção da Lixeira do EBS para snapshots e AMIs, com prazo de 14 dias
D) Uma regra do EventBridge que avise a equipe sempre que um snapshot ou uma AMI for excluído

## 60 (marque 1)
Um SaaS atende 5.000 clientes em um único ambiente. Um pedido malformado de um cliente já derrubou o serviço para todos, e uma implantação com defeito teve o mesmo efeito. A empresa quer limitar qualquer falha a uma pequena parcela dos clientes. Qual arquitetura adotar?
A) Dividir o ambiente em células independentes, cada uma com um subconjunto dos clientes
B) Replicar o ambiente único em outra Região, com failover automático pelo Route 53
C) Dobrar a capacidade do ambiente único e distribuí-lo em mais zonas de disponibilidade
D) Colocar uma fila SQS à frente do ambiente único para absorver os picos de requisições

## 61 (marque 1)
Um template do CloudFormation cresceu e reúne rede, banco e aplicação em uma única stack. A equipe quer mover o banco para uma stack própria, sem recriá-lo, sem parada e com uma prévia das mudanças. Nenhuma propriedade dos recursos será alterada. O que usar?
A) A refatoração de stacks do CloudFormation, com os templates revisados das duas stacks
B) Uma atualização da stack que remove o banco e outra stack que o cria com o mesmo nome
C) Um StackSet que implanta o template atual em duas contas e separa os recursos entre elas
D) Uma exportação do endpoint do banco para ser importada por uma nova stack da aplicação

## 62 (marque 2)
Uma mudança em uma propriedade do banco RDS, feita por CloudFormation, provocou a substituição da instância e a perda dos dados. A equipe quer enxergar esse tipo de efeito antes de aplicar e manter uma cópia dos dados caso ele ocorra. Quais medidas adotar? Escolha duas.
A) Ativar a implantação Multi-AZ no banco para manter uma cópia síncrona em outra zona
B) Gerar um change set no pipeline e exigir aprovação quando houver substituição de recurso
C) Adicionar `DependsOn` ao banco para que ele seja atualizado depois dos demais recursos
D) Definir `UpdateReplacePolicy` e `DeletionPolicy` como `Snapshot` no recurso do banco
E) Executar a detecção de drift na stack antes de cada atualização feita pelo pipeline

## 63 (marque 1)
Uma empresa tem cerca de 300 recursos criados pelo console ao longo dos anos, sem documentação. Ela quer passar a gerenciá-los pelo CloudFormation sem recriá-los e com o menor trabalho manual de escrita de templates. Qual caminho seguir?
A) Escrever os templates a partir do inventário do AWS Config e criar as stacks com novos recursos
B) Extrair do CloudTrail as chamadas de criação e repeti-las em um script executado pelo pipeline
C) Usar o gerador de IaC para varrer a conta, criar o template e importar os recursos em uma stack
D) Ativar a detecção de drift do CloudFormation na conta para que ele registre os recursos sem stack

## 64 (marque 1)
Cientistas de dados precisam criar sozinhos ambientes padronizados com EC2, S3 e papéis do IAM. A segurança não quer dar a eles permissão direta para criar esses recursos. Como oferecer autoatendimento controlado?
A) Um papel de administrador assumido por uma hora, com registro de cada uso no CloudTrail
B) Templates do CloudFormation em um bucket compartilhado, lançados com as permissões de cada pessoa
C) Um formulário que abre um chamado para a equipe de plataforma executar o template
D) Produtos do AWS Service Catalog com restrição de lançamento por um papel próprio

## 65 (marque 1)
Uma função Lambda crítica recebe versões novas toda semana. A equipe quer enviar 10% do tráfego à versão nova por alguns minutos e voltar automaticamente à anterior se a taxa de erros subir, sem mudar os clientes que a chamam. O que configurar?
A) A publicação direta na versão `$LATEST`, com um alarme que avisa a equipe sobre os erros
B) Concorrência reservada de 10% para a versão nova e de 90% para a versão anterior da função
C) Um alias da função com implantação canary do CodeDeploy e reversão por alarme do CloudWatch
D) Duas funções separadas, com pesos de 90% e 10% em registros ponderados do Route 53

## 66 (marque 1)
Um time quer entregar código à produção todos os dias, mas liberar uma funcionalidade nova só para 5% dos clientes e ampliar aos poucos. Se um alarme disparar, a funcionalidade deve ser desligada sem uma nova implantação do código. O que usar?
A) Uma branch para cada funcionalidade, integrada à principal só quando chegar a 100% dos clientes
B) Uma implantação blue/green completa do ambiente para cada mudança no percentual de clientes
C) Sinalizadores de recurso no AWS AppConfig, com estratégia gradual e alarme associado
D) Uma variável de ambiente na função, alterada pela equipe no console conforme o plano de liberação

## 67 (marque 1)
Uma empresa usa pacotes npm internos e públicos. A segurança teme que alguém publique no registro público um pacote com o mesmo nome de um interno e versão maior, e que o build o baixe. Qual controle evita esse ataque de forma central?
A) Uma revisão de código obrigatória para cada alteração feita no arquivo `package.json`
B) Varredura das dependências pelo Amazon Inspector depois de cada build do pipeline principal
C) Repositório no AWS CodeArtifact, com origem externa bloqueada para os pacotes internos
D) Cópia da pasta `node_modules` para um bucket S3 criptografado, atualizada a cada build

## 68 (marque 1)
Uma aplicação usa implantação blue/green com um banco relacional compartilhado entre as duas versões. A próxima entrega renomeia uma coluna. A equipe precisa poder voltar à versão anterior a qualquer momento, sem parada. Como conduzir a mudança do esquema?
A) Restaurar um snapshot do banco anterior à mudança sempre que for preciso voltar a versão
B) Adicionar a coluna nova, gravar nas duas e remover a antiga só em uma entrega posterior
C) Renomear a coluna logo antes de deslocar o tráfego e desfazer o nome se houver reversão
D) Criar um segundo banco para a versão nova e copiar os dados de volta em caso de reversão

## 69 (marque 1)
Uma empresa tem 30 contas de aplicação, e a equipe de operações troca de conta várias vezes para investigar um incidente. Ela quer pesquisar métricas, logs e traces de todas as contas em um só lugar, na mesma Região, sem copiar os dados. O que configurar?
A) Assinaturas em todos os grupos de logs, enviadas pelo Data Firehose a um bucket central do S3
B) A observabilidade entre contas do CloudWatch, com uma conta de monitoramento ligada às demais
C) Um papel do IAM em cada conta, com troca de papel no console feita pela equipe a cada consulta
D) Painéis do CloudWatch criados em cada conta e compartilhados por link com a equipe de operações

## 70 (marque 1)
Quando o banco de dados fica lento, a equipe de plantão recebe dezenas de alertas: latência da API, erros do serviço, fila crescendo e CPU. Ela quer receber uma única notificação quando os sintomas ocorrerem juntos e nenhuma durante as janelas de implantação. O que usar no CloudWatch?
A) Um limite mais alto em cada alarme atual, para que eles disparem com menos frequência
B) Um alarme composto que combine os alarmes atuais, com supressão durante a implantação
C) Um tópico do SNS para cada alarme, com filtro que descarte as mensagens repetidas
D) Uma escala de plantão maior, com cada pessoa responsável por um dos alarmes atuais

## 71 (marque 1)
Uma função Lambda com milhões de invocações por hora precisa registrar métricas de negócio, como o valor do pedido por canal. Hoje ela chama `PutMetricData` a cada execução, o que aumenta a duração e causa limitação de requisições. Como publicar as métricas sem essas chamadas síncronas?
A) Aumentar a memória da função para que as chamadas a `PutMetricData` terminem mais rápido
B) Gravar cada valor em uma tabela do DynamoDB e publicar as métricas com uma tarefa por hora
C) Ativar o rastreamento do X-Ray e registrar o valor do pedido como anotação em cada trace
D) Escrever nos logs em Embedded Metric Format, do qual o CloudWatch extrai as métricas

## 72 (marque 1)
O volume de pedidos de uma loja varia muito ao longo do dia e da semana. Um alarme de limite fixo não detecta uma queda à tarde e dispara sem motivo de madrugada. A equipe quer alertar quando o volume sair do padrão esperado para aquele horário, com pouco esforço. O que usar?
A) Um alarme sobre a CPU dos servidores, que cai quando o volume de pedidos diminui
B) Um alarme de limite fixo com o valor igual à média de pedidos do último mês
C) Um alarme de detecção de anomalias do CloudWatch, abaixo da faixa esperada
D) Vinte e quatro alarmes de limite fixo, um para cada hora, revisados todo mês pela equipe

## 73 (marque 2)
Uma aplicação em EC2 tem um pico todos os dias úteis às 9h. As instâncias levam 12 minutos para inicializar, e o escalonamento por meta de CPU reage tarde demais. A empresa não quer manter a capacidade do pico ligada o dia todo. Quais medidas combinar? Escolha duas.
A) Criar um warm pool com instâncias já inicializadas e mantidas no estado parado
B) Trocar as instâncias atuais por Spot do mesmo tipo em uma única zona
C) Reduzir a meta de CPU do escalonamento atual para 10% durante todos os dias
D) Ativar o escalonamento preditivo no grupo, para lançar capacidade antes do pico diário
E) Aumentar o período de aquecimento das instâncias de 12 para 30 minutos

## 74 (marque 1)
Tarefas do ECS processam mensagens de uma fila SQS. Cada mensagem passa a maior parte do tempo esperando uma API externa, então a CPU fica em 15% mesmo com a fila acumulada, e o serviço não escala. O prazo é processar cada mensagem em até dez minutos. Qual métrica usar no escalonamento?
A) O número de mensagens na fila dividido pelo número de tarefas em execução
B) O número total de mensagens enviadas à fila desde o começo do dia
C) A utilização média de CPU das tarefas, com a meta reduzida de 70% para 20%
D) A utilização média de memória das tarefas, com meta de 50% para o serviço

## 75 (marque 1)
Uma organização tem 120 contas em quatro Regiões, com servidores Linux e Windows gerenciados pelo Systems Manager. Cada equipe mantém as próprias janelas de manutenção, e a conformidade varia muito. A empresa quer verificar todos os dias e instalar toda semana, com uma única configuração. O que usar?
A) Uma nova AMI por mês, com pedido às equipes para que recriem os servidores a partir dela
B) Uma janela de manutenção do Systems Manager criada na conta de gerenciamento da organização
C) Uma política de patches do Quick Setup aplicada às OUs e Regiões da organização
D) Uma regra do AWS Config que marque como não conformes os servidores sem os patches recentes