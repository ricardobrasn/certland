## 1 (marque 1)
Uma empresa hospeda um site em instâncias Amazon EC2 com Linux. Foi divulgada uma falha grave no kernel do sistema operacional. Segundo o modelo de responsabilidade compartilhada, quem deve aplicar a correção no sistema das instâncias?
A) A AWS, que corrige as instâncias durante a manutenção do host
B) O AWS Support, mediante abertura de um chamado técnico
C) O cliente, que administra o sistema operacional convidado
D) O fornecedor da distribuição, que acessa e atualiza cada instância

## 2 (marque 1)
Um disco de um data center da AWS chegou ao fim da vida útil. Quem é responsável por destruir essa mídia de forma segura?
A) O cliente cujos dados foram gravados por último no disco
B) Uma empresa de auditoria contratada e paga pelo cliente
C) A AWS, como parte da segurança da infraestrutura física
D) A AWS e o cliente, que precisa aprovar cada descarte por escrito

## 3 (marque 1)
Uma equipe migrou um banco MySQL de servidores próprios para o Amazon RDS. Qual tarefa passa a ser executada pela AWS?
A) Escolher quais dados são sensíveis e precisam de proteção
B) Instalar correções no sistema operacional do servidor de banco
C) Liberar no security group os endereços que podem se conectar
D) Definir quais usuários do banco podem ler cada tabela

## 4 (marque 2)
Uma empresa usa o Amazon RDS para guardar pedidos. Quais tarefas são responsabilidade do cliente? Escolha duas.
A) Controlar as regras de rede que permitem acesso ao banco
B) Controlar a entrada de pessoas nas salas de servidores
C) Atualizar o sistema operacional que sustenta o banco
D) Substituir discos com defeito nos servidores de banco
E) Gerenciar as contas e permissões criadas dentro do banco

## 5 (marque 1)
Uma startup executa sua lógica de negócio somente em funções AWS Lambda. Qual item continua sob responsabilidade da startup?
A) A troca dos servidores físicos quando apresentam falha
B) A capacidade de servidores disponível para as execuções
C) A correção do sistema operacional que executa a função
D) A segurança do código da função e das bibliotecas incluídas

## 6 (marque 1)
No modelo de responsabilidade compartilhada, há controles que se aplicam tanto à AWS quanto ao cliente, cada um no seu contexto. Qual é um exemplo desse tipo de controle?
A) Proteção elétrica dos servidores
B) Conscientização e treinamento em segurança
C) Controle de acesso ao data center
D) Classificação dos dados armazenados

## 7 (marque 2)
Ao preparar uma auditoria, uma empresa lista os controles que herda totalmente da AWS, sem precisar implementá-los. Quais controles entram nessa lista? Escolha duas.
A) Proteção contra incêndio nas instalações dos servidores
B) Definição da política de senhas dos usuários do IAM
C) Criptografia dos arquivos antes de enviá-los à nuvem
D) Controle da entrada de pessoas nos data centers
E) Treinamento de segurança dos funcionários da empresa

## 8 (marque 1)
Uma empresa armazena contratos no Amazon S3. Um contrato ficou acessível na internet porque a política do bucket permitia leitura pública. De quem era a responsabilidade por essa configuração?
A) Dos dois, porque toda política de bucket é aprovada pela AWS
B) Da AWS, porque o S3 é um serviço totalmente gerenciado por ela
C) Do cliente, que define as permissões de acesso aos objetos do bucket
D) Da AWS, porque ela deve revisar o conteúdo de cada arquivo

## 9 (marque 1)
Uma empresa vai trocar uma aplicação em Amazon EC2 por funções AWS Lambda. Como muda a divisão de responsabilidades?
A) Nada muda, porque a divisão é igual em todos os serviços
B) O cliente passa a cuidar também da camada de virtualização
C) A AWS passa a cuidar também do sistema operacional
D) A AWS passa a cuidar também das permissões dadas às funções

## 10 (marque 2)
Quais itens fazem parte da segurança DA nuvem, a cargo da AWS? Escolha duas.
A) Regras dos security groups da VPC
B) Rede física entre zonas de disponibilidade
C) Criptografia dos dados no lado do cliente
D) Configuração de MFA dos usuários do IAM
E) Hardware dos servidores em cada região

## 11 (marque 1)
Uma varredura mostrou que a porta 22 de um servidor Amazon EC2 está aberta para qualquer endereço da internet. Quem deve corrigir isso?
A) O cliente, ajustando a regra de entrada do security group
B) Ninguém, pois a AWS protege toda porta aberta por padrão
C) A AWS, bloqueando a porta 22 no roteador do data center
D) A AWS, aplicando uma correção na camada de virtualização

## 12 (marque 1)
Pesquisadores anunciaram uma vulnerabilidade no hipervisor usado para isolar instâncias de clientes diferentes. Quem corrige essa camada?
A) O cliente, por meio do AWS Systems Manager Patch Manager
B) A AWS, que opera a camada de virtualização
C) Cada cliente, na próxima reinicialização da instância
D) Os clientes que contrataram o Shield Advanced

## 13 (marque 1)
Uma empresa instalou o PostgreSQL por conta própria em uma instância Amazon EC2, em vez de usar o Amazon RDS. Quem responde pelas correções do PostgreSQL?
A) A AWS, desde que os backups da instância estejam ativos
B) A AWS, porque a instância está em um data center dela
C) A AWS, porque o PostgreSQL também é oferecido no RDS
D) O cliente, porque instalou e administra o software

## 14 (marque 1)
Uma empresa executa contêineres no Amazon ECS com AWS Fargate. O que ela precisa manter atualizado?
A) O firmware das placas de rede usadas pelos contêineres
B) O sistema operacional dos servidores que hospedam os contêineres
C) As imagens de contêiner com a aplicação e suas dependências
D) O hipervisor que separa as tarefas de clientes diferentes

## 15 (marque 1)
Um contrato obriga uma empresa a cifrar arquivos antes que saiam do seu escritório rumo à AWS. Quem deve realizar essa criptografia?
A) A AWS, pois ela controla a rede do escritório do cliente
B) A AWS, pois o S3 cifra todos os objetos novos por padrão
C) O provedor de internet, que cifra todo o tráfego do escritório
D) O cliente, pois ela ocorre antes de os dados chegarem à AWS

## 16 (marque 2)
Independentemente do serviço da AWS utilizado, quais itens são sempre responsabilidade do cliente? Escolha duas.
A) Os dados que ele armazena
B) As correções do sistema operacional
C) A manutenção da rede entre regiões
D) O descarte dos discos usados
E) A gestão de quem acessa seus recursos

## 17 (marque 2)
Uma equipe pequena quer evitar a tarefa de corrigir sistemas operacionais. Quais opções a livram dessa tarefa? Escolha duas.
A) Funções no AWS Lambda
B) Cassandra em contêineres sobre Amazon EC2
C) Tabelas no Amazon DynamoDB
D) Redis instalado em Amazon EC2
E) Site hospedado em instâncias Amazon EC2

## 18 (marque 1)
A gestão de correções é um controle compartilhado. Qual afirmação descreve corretamente essa divisão para uma aplicação no Amazon EC2?
A) A AWS corrige todas as camadas; o cliente apenas autoriza cada mudança
B) A AWS corrige a infraestrutura; o cliente, o sistema convidado e as aplicações
C) A AWS corrige o sistema convidado; o cliente, somente as próprias aplicações
D) O cliente corrige todas as camadas, exceto as que ficam em zonas locais

## 19 (marque 1)
Um desenvolvedor publicou por engano uma chave de acesso da AWS em um repositório público, e alguém criou recursos na conta. Segundo o modelo de responsabilidade compartilhada, qual foi a falha?
A) Do cliente, na atualização do hardware dos servidores
B) Do cliente, na proteção das credenciais de acesso à conta
C) Da AWS, na proteção física das regiões utilizadas
D) Da AWS, na autenticação das chamadas de API recebidas

## 20 (marque 1)
O auditor de um cliente pede para visitar um data center da AWS e verificar os controles físicos. Qual é a forma adequada de obter essa evidência?
A) Exportar o histórico de eventos do CloudTrail na região usada
B) Executar uma avaliação do Amazon Inspector no data center
C) Consultar relatórios de auditores independentes no AWS Artifact
D) Agendar a visita pelo AWS Support, conforme o plano contratado

## 21 (marque 1)
Uma clínica usa apenas serviços da AWS qualificados para HIPAA. O gestor conclui que a aplicação da clínica já está em conformidade. Por que a conclusão está errada?
A) A clínica ainda precisa configurar e operar a aplicação conforme as regras
B) A AWS precisa certificar individualmente cada aplicação criada pelos clientes
C) A conformidade só vale quando a aplicação usa instâncias dedicadas do EC2
D) A clínica deveria usar servidores próprios, pois a HIPAA proíbe o uso de nuvem

## 22 (marque 1)
O setor jurídico pediu o relatório SOC 2 da AWS para anexar a um processo de homologação de fornecedor. Onde obtê-lo?
A) AWS CloudTrail
B) AWS Config
C) AWS Trusted Advisor
D) AWS Artifact

## 23 (marque 1)
Um hospital norte-americano vai processar dados de saúde na AWS e precisa firmar um adendo de parceiro comercial (BAA). Onde ele pode revisar e aceitar esse acordo?
A) Na área de acordos (Agreements) do AWS Artifact
B) No catálogo de produtos do AWS Marketplace
C) Na página de cobrança da conta da AWS
D) Nas regras gerenciadas do AWS Config

## 24 (marque 1)
Antes de adotar um serviço novo, uma empresa de pagamentos quer saber se ele está coberto pela avaliação PCI DSS da AWS. Onde verificar?
A) Na página pública AWS Services in Scope by Compliance Program
B) Em nenhum lugar, pois todo serviço da AWS atende a todos os programas
C) Na calculadora de preços, ao adicionar o serviço à estimativa
D) No painel do Amazon GuardDuty, na lista de descobertas da conta

## 25 (marque 1)
Uma norma local exige que os dados de clientes fiquem armazenados no Brasil. Qual medida atende a essa exigência na AWS?
A) Criar a conta da AWS com endereço de cobrança no Brasil
B) Armazenar os dados somente na região São Paulo
C) Usar pontos de presença do CloudFront no Brasil
D) Cifrar os dados com o AWS KMS em qualquer região

## 26 (marque 1)
Uma empresa brasileira que trata dados pessoais na AWS pergunta quem deve atender às obrigações da LGPD sobre a finalidade do tratamento desses dados. Qual é a resposta?
A) Ninguém, porque a lei não alcança dados em serviços de nuvem
B) A AWS, porque os dados ficam gravados em equipamentos dela
C) A própria empresa, que decide como e por que usa os dados
D) A AWS, a partir do momento em que a criptografia é ativada

## 27 (marque 1)
Os clientes de uma loja enviam dados de cadastro pelo navegador. O que protege esses dados contra interceptação durante o envio?
A) Versionamento no Amazon S3
B) Volumes do EBS cifrados
C) Backups em outra região
D) Conexões HTTPS, cifradas com TLS

## 28 (marque 1)
Uma empresa quer criar e controlar chaves de criptografia usadas para cifrar dados em repouso em vários serviços da AWS, sem operar equipamentos. Qual serviço deve usar?
A) AWS Identity and Access Management (IAM)
B) AWS Key Management Service (KMS)
C) AWS Certificate Manager (ACM)
D) Amazon Macie

## 29 (marque 2)
Quais são exemplos de criptografia em trânsito? Escolha duas.
A) Cifrar um volume do Amazon EBS com chave do KMS
B) Enviar objetos ao Amazon S3 usando HTTPS
C) Cifrar os snapshots de um banco do Amazon RDS
D) Ligar o escritório à VPC com AWS Site-to-Site VPN
E) Usar a criptografia padrão de um bucket do S3

## 30 (marque 1)
Uma empresa quer obter certificados TLS públicos para usar em um Application Load Balancer e evitar a renovação manual. Qual serviço atende?
A) AWS Secrets Manager
B) AWS IAM Identity Center
C) AWS Certificate Manager
D) AWS Key Management Service

## 31 (marque 1)
Uma instância Amazon EC2 foi encerrada ontem, e o gestor quer saber qual usuário fez isso e quando. Qual serviço fornece essa informação?
A) Amazon CloudWatch
B) AWS CloudTrail
C) AWS Trusted Advisor
D) Amazon Inspector

## 32 (marque 1)
Uma empresa precisa guardar por sete anos os registros de atividade de API da conta. O histórico de eventos do AWS CloudTrail não basta. O que ela deve fazer?
A) Aumentar para sete anos a retenção do próprio histórico de eventos
B) Ativar o monitoramento detalhado em todas as instâncias da conta
C) Ativar os logs de fluxo da VPC em todas as sub-redes da conta
D) Criar uma trilha que entregue os eventos em um bucket do Amazon S3

## 33 (marque 1)
Um auditor quer ver como estavam as regras de um security group há três meses e o que mudou desde então. O serviço adequado já estava ativo na conta. Qual é ele?
A) AWS Config
B) Amazon CloudWatch
C) Amazon GuardDuty
D) AWS Artifact

## 34 (marque 1)
Uma empresa quer verificar continuamente se todos os volumes do Amazon EBS estão cifrados e ver uma lista dos que violam essa regra. Qual recurso atende?
A) Relatórios do AWS Artifact
B) Regras do AWS Config
C) Regras do AWS WAF
D) Alarmes do Amazon CloudWatch

## 35 (marque 1)
A equipe quer receber um aviso quando o uso de CPU de um servidor passar de 80%, sinal que já indicou uso indevido antes. Qual serviço cria esse aviso?
A) AWS CloudTrail
B) AWS Artifact
C) Amazon CloudWatch
D) AWS Organizations

## 36 (marque 1)
Uma aplicação grava tentativas de login em arquivos espalhados por dez servidores. A equipe quer centralizar esses registros para pesquisa e retenção. Qual opção usar?
A) Relatório de credenciais do IAM
B) Histórico do AWS CloudTrail
C) Amazon Inspector
D) Amazon CloudWatch Logs

## 37 (marque 1)
A equipe de segurança precisa saber quais endereços IP tentaram se conectar às interfaces de rede de uma VPC e se o tráfego foi aceito ou rejeitado. Qual registro deve ser ativado?
A) Relatórios de custo e uso
B) Logs de fluxo da VPC (Flow Logs)
C) Logs de acesso do Amazon S3
D) Trilhas do AWS CloudTrail

## 38 (marque 1)
Um site usa um Application Load Balancer. Para investigar abusos, a empresa quer registrar cada requisição, com IP do cliente e caminho solicitado. O que deve ativar?
A) Os logs de acesso do balanceador, gravados no S3
B) As métricas padrão do balanceador
C) As verificações de integridade dos destinos
D) A proteção contra exclusão do balanceador

## 39 (marque 1)
Uma empresa quer detectar automaticamente comportamento suspeito na conta, como instâncias se comunicando com endereços maliciosos, sem instalar nem gerenciar software de análise. Qual serviço usar?
A) Amazon GuardDuty
B) Amazon Inspector
C) AWS Shield Standard
D) Amazon Macie

## 40 (marque 1)
Uma equipe precisa varrer de forma contínua instâncias Amazon EC2 e imagens de contêiner em busca de vulnerabilidades conhecidas de software. Qual serviço atende?
A) Amazon Detective
B) AWS WAF
C) Amazon Inspector
D) AWS Config

## 41 (marque 1)
Uma empresa tem milhares de arquivos no Amazon S3 e quer descobrir quais contêm dados pessoais, como números de documentos. Qual serviço ajuda?
A) AWS Secrets Manager
B) Amazon Macie
C) AWS CloudTrail
D) Amazon GuardDuty

## 42 (marque 1)
Depois de um alerta de segurança, um analista quer visualizar as relações entre usuários, endereços IP e recursos ao longo do tempo para achar a causa raiz. Qual serviço foi feito para isso?
A) AWS Certificate Manager
B) Amazon Inspector
C) AWS Firewall Manager
D) Amazon Detective

## 43 (marque 1)
Uma empresa usa Amazon GuardDuty, Amazon Inspector e Amazon Macie, e a equipe perde tempo abrindo cada console. Qual serviço reúne e prioriza as descobertas em um só lugar?
A) AWS Control Tower
B) AWS Security Hub
C) AWS Systems Manager
D) Amazon EventBridge

## 44 (marque 1)
Um site pequeno na AWS precisa de proteção contra ataques DDoS comuns nas camadas de rede e transporte, sem custo adicional. O que a empresa deve contratar?
A) Amazon Inspector, na modalidade de proteção de rede
B) AWS Network Firewall, que é ativado em toda VPC nova
C) Nada, pois o AWS Shield Standard já vem ativo
D) AWS Shield Advanced, que é gratuito no primeiro ano

## 45 (marque 2)
Um banco avalia trocar a proteção padrão contra DDoS pelo AWS Shield Advanced. Quais benefícios a versão paga acrescenta? Escolha duas.
A) Troca automática das senhas dos bancos
B) Proteção contra custos gerados por DDoS
C) Correção automática do sistema operacional
D) Descoberta de dados pessoais no Amazon S3
E) Acesso à equipe de resposta a DDoS

## 46 (marque 1)
Uma empresa com 40 contas no AWS Organizations quer impedir que qualquer conta-membro crie recursos fora de duas regiões aprovadas, mesmo por administradores. O que usar?
A) Uma política de controle de serviço (SCP)
B) Um grupo do IAM em cada uma das contas
C) Um alarme do CloudWatch em cada região
D) Um relatório de credenciais por conta

## 47 (marque 1)
Uma SCP do AWS Organizations permite todas as ações do Amazon S3 em uma conta-membro, mas um usuário do IAM dessa conta, sem nenhuma política, não consegue listar buckets. Por quê?
A) A SCP só define limites; a permissão vem de uma política do IAM
B) A SCP leva 90 dias para valer em usuários que já existiam na conta
C) A SCP só funciona em contas que ainda não têm nenhum usuário do IAM
D) A SCP se aplica somente ao usuário raiz da conta de gerenciamento

## 48 (marque 1)
Uma empresa vai criar dezenas de contas da AWS e quer um ambiente padronizado, com controles de governança prontos e criação automatizada de contas. Qual serviço atende com menos esforço?
A) AWS Control Tower
B) AWS Trusted Advisor
C) AWS IAM Identity Center
D) AWS CloudFormation StackSets

## 49 (marque 2)
Um auditor baixou o relatório de credenciais do IAM de uma conta. Quais informações ele encontra nesse relatório? Escolha duas.
A) Quando as chaves de acesso foram trocadas
B) Quanto cada usuário gastou no último mês
C) Quais instâncias cada usuário encerrou
D) Quais vulnerabilidades existem nos servidores
E) Se cada usuário tem MFA ativo

## 50 (marque 1)
A equipe de segurança quer descobrir quais buckets do Amazon S3 e funções do IAM estão compartilhados com entidades de fora da organização. Qual ferramenta mostra isso?
A) Amazon Inspector
B) IAM Access Analyzer
C) Simulador de políticas do IAM
D) AWS Shield Advanced

## 51 (marque 1)
Uma norma exige que as chaves de criptografia fiquem em módulos de segurança de hardware dedicados a um único cliente e sob controle dele. Qual serviço atende?
A) AWS KMS com chave gerenciada pela AWS
B) AWS Certificate Manager
C) AWS CloudHSM
D) Amazon Cognito

## 52 (marque 1)
Uma empresa usa chaves gerenciadas pela AWS no AWS KMS, mas agora precisa definir a própria política da chave e poder desativá-la. O que deve usar?
A) Um par de chaves do Amazon EC2 importado
B) Uma chave de acesso do IAM com permissão no KMS
C) A mesma chave gerenciada pela AWS, com outro nome
D) Uma chave gerenciada pelo cliente no KMS

## 53 (marque 1)
Um analista vai enviar arquivos a um bucket novo do Amazon S3, sem nenhuma configuração de criptografia. O que acontece com os objetos?
A) São cifrados em repouso automaticamente pelo S3
B) Ficam sem criptografia até que ele ative o KMS
C) São cifrados somente se o bucket for público
D) São recusados até que ele escolha uma chave

## 54 (marque 1)
Um regulador exige que registros financeiros no Amazon S3 não possam ser alterados nem apagados por cinco anos. Qual recurso atende?
A) S3 Transfer Acceleration
B) S3 Object Lock
C) S3 Intelligent-Tiering
D) Criptografia SSE-KMS

## 55 (marque 1)
Uma empresa quer garantir, com uma única configuração na conta, que nenhum bucket do Amazon S3 fique público por engano. O que deve usar?
A) O Bloqueio de Acesso Público do S3 no nível da conta
B) O versionamento ativado em cada um dos buckets da conta
C) A criptografia padrão dos buckets com chave gerenciada
D) A replicação dos buckets para outra região da AWS

## 56 (marque 1)
Durante uma investigação, a empresa precisa provar que os arquivos de log entregues pelo AWS CloudTrail no Amazon S3 não foram adulterados. Qual recurso ajuda?
A) Validação de integridade dos arquivos de log
B) Alarme de faturamento do Amazon CloudWatch
C) Relatório de acesso do IAM Access Analyzer
D) Classe de armazenamento S3 Glacier Deep Archive

## 57 (marque 2)
Uma empresa quer, ao mesmo tempo, encontrar pacotes vulneráveis em suas instâncias e detectar atividade maliciosa na conta. Quais serviços atendem a essas necessidades? Escolha duas.
A) Amazon GuardDuty
B) AWS Secrets Manager
C) Amazon Cognito
D) Amazon Inspector
E) AWS Artifact

## 58 (marque 1)
Uma empresa quer que cada descoberta de alta severidade do Amazon GuardDuty gere automaticamente um e-mail para a equipe. Qual combinação atende sem servidores?
A) AWS Artifact e Amazon SQS
B) AWS Config e Amazon Macie
C) Amazon EventBridge e Amazon SNS
D) Amazon Route 53 e AWS WAF

## 59 (marque 1)
Uma empresa precisa comprovar que bancos, volumes e sistemas de arquivos de várias contas seguem a mesma política de cópias de segurança. Qual serviço centraliza isso?
A) AWS CloudTrail
B) AWS Backup
C) Amazon S3 Glacier
D) AWS DataSync

## 60 (marque 2)
Quais serviços uma equipe de auditoria deve combinar para saber quem alterou um recurso e como ficou a configuração dele após a mudança? Escolha duas.
A) AWS Shield
B) Amazon Inspector
C) AWS Config
D) AWS CloudTrail
E) Amazon Macie

## 61 (marque 1)
Um estagiário só precisa consultar relatórios em um bucket do Amazon S3. Qual permissão segue o princípio do menor privilégio?
A) Acesso total somente ao bucket dos relatórios
B) Acesso de administrador, revisto após o estágio
C) Leitura em todos os buckets existentes na conta
D) Leitura dos objetos, somente no bucket dos relatórios

## 62 (marque 1)
Uma pessoa acabou de criar uma conta da AWS. Qual é a primeira medida recomendada para proteger o usuário raiz?
A) Criar chaves de acesso para uso na linha de comando
B) Compartilhar a senha com outro administrador de confiança
C) Ativar a autenticação multifator (MFA)
D) Restringir o usuário raiz com uma política do IAM

## 63 (marque 2)
Quais práticas ajudam a proteger o usuário raiz de uma conta da AWS? Escolha duas.
A) Guardar a senha em um documento comum da equipe
B) Usá-lo apenas nas tarefas que o exigem
C) Não manter chaves de acesso do usuário raiz
D) Trocá-lo por um usuário do IAM e excluir o raiz
E) Usá-lo no dia a dia para concentrar os registros

## 64 (marque 1)
Uma empresa tem uma conta da AWS independente, fora do AWS Organizations. Qual tarefa exige o uso do usuário raiz?
A) Encerrar a própria conta da AWS
B) Criar buckets do Amazon S3
C) Encerrar instâncias do EC2
D) Criar usuários do IAM

## 65 (marque 1)
O único administrador do IAM de uma conta independente removeu por engano as próprias permissões, e ninguém mais consegue administrar o IAM. Como resolver?
A) Pedir a outro usuário sem permissões que edite a política
B) Entrar como usuário raiz e restaurar as permissões
C) Esperar 24 horas até o IAM desfazer a alteração
D) Usar o AWS Config para devolver o acesso ao usuário

## 66 (marque 1)
Vinte analistas precisam das mesmas permissões, e novos analistas entram todo mês. Usando usuários do IAM, qual é a forma mais simples de administrar isso?
A) Anexar a política a um grupo e incluir os analistas nele
B) Anexar a política a cada usuário no dia em que ele é criado
C) Dar a cada analista as credenciais do usuário raiz da conta
D) Criar um só usuário e dividir a senha entre os analistas

## 67 (marque 1)
Uma aplicação em uma instância Amazon EC2 precisa ler arquivos do Amazon S3. Qual é a forma recomendada de dar esse acesso?
A) Salvar a senha do usuário raiz em um arquivo da instância
B) Associar uma função do IAM à instância
C) Gravar uma chave de acesso no código da aplicação
D) Tornar o bucket público para leitura pela instância

## 68 (marque 1)
Uma auditoria externa, que tem a própria conta da AWS, precisa consultar recursos na conta de um cliente durante um mês. Qual é a forma recomendada?
A) Criar um usuário do IAM e enviar a senha e as chaves por e-mail
B) Entregar à auditoria o acesso ao usuário raiz durante o mês
C) Criar uma função do IAM que a conta da auditoria possa assumir
D) Mover a conta do cliente para a organização da auditoria

## 69 (marque 1)
Uma empresa com 15 contas no AWS Organizations quer que os funcionários entrem uma vez e acessem todas as contas a que têm direito. Qual serviço é o recomendado?
A) AWS IAM Identity Center
B) AWS Resource Access Manager
C) Amazon Cognito
D) Usuários do IAM iguais em cada conta

## 70 (marque 1)
Os funcionários de uma empresa já têm login em um provedor de identidade corporativo. Ela quer que eles usem essas mesmas credenciais para acessar a AWS. Como se chama essa abordagem?
A) Federação de identidades
B) Escalonamento de privilégios
C) Rotação de credenciais
D) Autenticação multifator

## 71 (marque 1)
Um aplicativo móvel precisa oferecer cadastro e login ao público em geral, incluindo entrada com redes sociais. Qual serviço deve ser usado?
A) AWS Directory Service
B) AWS IAM Identity Center
C) AWS IAM
D) Amazon Cognito

## 72 (marque 1)
Um script em um servidor fora da AWS precisa se autenticar como um usuário do IAM para chamar a API pela AWS CLI. Qual credencial o usuário do IAM usa nesse caso?
A) Certificado TLS emitido pelo Certificate Manager
B) ID da chave de acesso e chave de acesso secreta
C) Nome de usuário e senha de acesso ao console
D) Par de chaves SSH criado no Amazon EC2

## 73 (marque 1)
Uma empresa quer exigir que as senhas dos usuários do IAM tenham no mínimo 14 caracteres e expirem a cada 90 dias. Onde configurar?
A) Na política de senhas da conta, no IAM
B) Na rotação automática do Secrets Manager
C) Em um security group associado ao IAM
D) Em uma política de bucket do Amazon S3

## 74 (marque 1)
Uma empresa precisa guardar a senha de um banco Amazon RDS fora do código e trocá-la automaticamente a cada 30 dias. Qual serviço foi projetado para isso?
A) AWS Certificate Manager
B) Variáveis de ambiente cifradas do Lambda
C) AWS Secrets Manager
D) Amazon Macie

## 75 (marque 1)
Uma equipe quer guardar parâmetros de configuração e alguns valores sigilosos cifrados, sem necessidade de rotação automática e com o menor custo. Qual opção atende?
A) Parameter Store do AWS Systems Manager
B) AWS Secrets Manager
C) Amazon DynamoDB com cópia em outra região
D) AWS CloudHSM

## 76 (marque 1)
Uma empresa quer usar políticas prontas do IAM, que são atualizadas pela própria AWS quando surgem novos serviços ou ações. Qual tipo de política deve escolher?
A) Política gerenciada pelo cliente
B) Política gerenciada pela AWS
C) Política de bucket
D) Política em linha

## 77 (marque 1)
Nenhuma política pronta da AWS limita o acesso exatamente a duas tabelas do Amazon DynamoDB. A empresa quer uma política própria, reutilizável em vários grupos. O que deve criar?
A) Uma política gerenciada pelo cliente
B) Uma política de senhas para os grupos envolvidos
C) Uma política em linha em cada grupo
D) Uma cópia editada da política gerenciada original da AWS, no mesmo local

## 78 (marque 1)
Um usuário do IAM pertence a um grupo que permite excluir objetos do Amazon S3. Outra política, anexada a ele, nega explicitamente essa ação. O que acontece quando ele tenta excluir um objeto?
A) A ação é negada, pois uma negação explícita sempre prevalece
B) A ação é permitida, pois as permissões do grupo prevalecem
C) A ação é permitida, pois vale a política criada primeiro
D) A ação fica pendente até que um administrador decida

## 79 (marque 1)
Um administrador criou um usuário do IAM sem anexar política nem incluí-lo em grupos. O que esse usuário pode fazer nos serviços da conta?
A) Apenas criar recursos dentro do nível gratuito
B) Apenas ler recursos, sem criar nem alterar
C) Nada, pois todo acesso é negado por padrão
D) Tudo, até que alguém anexe uma negação

## 80 (marque 2)
Uma empresa vai exigir MFA dos usuários do IAM, além da senha. Quais opções podem ser usadas como esse segundo fator? Escolha duas.
A) Segunda senha escolhida pelo próprio usuário
B) Passkey ou chave de segurança FIDO2
C) Pergunta secreta respondida depois da senha
D) Chave de acesso usada na linha de comando
E) Código gerado por aplicativo autenticador

## 81 (marque 1)
Qual serviço da AWS emite as credenciais temporárias recebidas quando alguém assume uma função do IAM?
A) AWS Certificate Manager (ACM)
B) AWS Key Management Service (KMS)
C) AWS Security Token Service (STS)
D) AWS Secrets Manager

## 82 (marque 1)
Durante uma revisão, a equipe encontrou chaves de acesso do IAM sem uso há mais de um ano. Qual é a ação recomendada?
A) Transferir as chaves para o usuário raiz da conta
B) Manter as chaves, pois as inativas não trazem risco
C) Dar mais permissões às chaves para que voltem a ter uso
D) Desativar as chaves e, se nada falhar, excluí-las

## 83 (marque 1)
Antes de aplicar uma nova política do IAM, um administrador quer verificar quais ações ela permitiria ou negaria, sem executar nenhuma delas. Qual ferramenta usar?
A) Simulador de políticas do IAM
B) Painel do AWS Trusted Advisor
C) Histórico de eventos do CloudTrail
D) Relatório de credenciais do IAM

## 84 (marque 1)
Um administrador criou um usuário do IAM enquanto usava a região São Paulo. Ele precisa que esse usuário trabalhe também na região Virgínia. O que deve fazer quanto à identidade?
A) Nada, porque o IAM é um serviço global
B) Abrir outra conta da AWS para a segunda região
C) Ativar a replicação do IAM entre as regiões
D) Recriar o usuário na região Virgínia

## 85 (marque 1)
Uma empresa vai migrar aplicações Windows que dependem do Microsoft Active Directory e não quer administrar controladores de domínio. Qual serviço atende?
A) Grupos de identidades do Amazon Cognito, com login social
B) Active Directory instalado em instâncias do Amazon EC2
C) AWS Managed Microsoft AD, do AWS Directory Service
D) Grupos de usuários do IAM, com uma política para cada aplicação

## 86 (marque 2)
Em uma política do IAM escrita em JSON, quais elementos indicam, respectivamente, as operações abrangidas e os itens da conta aos quais elas se aplicam? Escolha duas.
A) Sid
B) Resource
C) Action
D) Effect
E) Version

## 87 (marque 2)
Quais práticas estão de acordo com as recomendações da AWS para gestão de identidades? Escolha duas.
A) Começar com acesso total e restringir depois
B) Incluir chaves de acesso no código-fonte
C) Exigir MFA para o acesso de pessoas à conta
D) Compartilhar um usuário por departamento
E) Preferir credenciais temporárias

## 88 (marque 1)
Uma funcionária que acessa várias contas pelo AWS IAM Identity Center, com usuários criados no diretório do próprio serviço, deixou a empresa. Como bloquear novos acessos com menos esforço?
A) Desativar o usuário dela no IAM Identity Center
B) Trocar a senha do usuário raiz de cada uma das contas
C) Excluir e recriar todas as contas a que ela tinha acesso
D) Remover os security groups das instâncias que ela usava

## 89 (marque 1)
Uma empresa quer definir, no próprio bucket do Amazon S3, quais contas da AWS podem ler seus objetos. Que tipo de política deve usar?
A) Política baseada em recurso
B) Política de senhas da conta
C) Política baseada em identidade
D) Política de controle de serviço

## 90 (marque 1)
Qual afirmação descreve corretamente a diferença entre um usuário e uma função do IAM?
A) A função é assumida quando necessário e não tem senha própria
B) A função pertence a uma pessoa, e o usuário só pode ser usado por serviços
C) O usuário vale em uma região, e a função vale em todas as regiões da conta
D) O usuário aceita políticas anexadas, e a função recebe apenas as do grupo dela

## 91 (marque 1)
Um site de comércio eletrônico recebe tentativas de injeção de SQL nos formulários. Qual serviço pode filtrar essas requisições antes que cheguem à aplicação?
A) Amazon Inspector
B) AWS WAF
C) Security groups
D) AWS Shield Standard

## 92 (marque 1)
Um robô faz milhares de tentativas de login por minuto a partir de poucos endereços IP. Qual recurso do AWS WAF bloqueia endereços que passam de um volume de requisições?
A) Regra baseada em país de origem
B) Registro das requisições em log
C) Regra baseada em taxa de requisições
D) Lista fixa de IPs permitidos

## 93 (marque 1)
Uma empresa com 60 contas no AWS Organizations quer aplicar e manter as mesmas regras do AWS WAF e do AWS Shield Advanced em todas elas a partir de um único lugar. Qual serviço usar?
A) AWS Systems Manager
B) AWS Firewall Manager
C) AWS Network Firewall
D) AWS Trusted Advisor

## 94 (marque 2)
A quais recursos uma proteção do AWS WAF pode ser associada? Escolha duas.
A) Usuário do IAM
B) Application Load Balancer
C) Distribuição do Amazon CloudFront
D) Volume do Amazon EBS
E) Tabela de rotas da VPC

## 95 (marque 1)
Um security group permite a entrada na porta 443. Não foi criada nenhuma regra de saída para as respostas. Os clientes conseguem receber a resposta do servidor?
A) Não, porque cada resposta exige uma regra de saída própria
B) Não, porque os security groups só aceitam regras de bloqueio
C) Sim, porque o security group guarda o estado da conexão
D) Sim, porque os security groups não analisam a porta 443

## 96 (marque 1)
Uma empresa quer bloquear explicitamente um endereço IP específico em uma sub-rede inteira da VPC. O que deve usar?
A) Internet gateway
B) Tabela de rotas
C) Network ACL
D) Security group

## 97 (marque 2)
Quais afirmações sobre controles de rede em uma VPC estão corretas? Escolha duas.
A) Network ACLs são aplicadas a usuários do IAM
B) Security groups são aplicados a recursos, como instâncias
C) Network ACLs guardam o estado das conexões
D) Security groups aceitam regras de negação explícita
E) Network ACLs são aplicadas a sub-redes

## 98 (marque 1)
Uma empresa precisa de um firewall gerenciado para inspecionar o tráfego de toda a VPC, incluindo prevenção de intrusão e filtragem por domínio. Qual serviço usar?
A) AWS WAF
B) AWS Network Firewall
C) AWS Shield Advanced
D) Network ACL

## 99 (marque 1)
Uma empresa quer usar na AWS o mesmo produto de firewall de um fornecedor terceiro que já usa em seu data center, com cobrança na fatura da AWS. Onde deve procurar?
A) AWS Marketplace
B) AWS Artifact
C) AWS Service Catalog
D) AWS Security Blog

## 100 (marque 1)
Um gestor quer uma verificação automática que aponte security groups com portas de risco abertas à internet, junto com recomendações de custo e desempenho. Qual serviço oferece isso?
A) AWS Trusted Advisor
B) AWS Cost Explorer
C) Amazon Detective
D) AWS CloudTrail

## 101 (marque 2)
Quais são categorias de verificação do AWS Trusted Advisor? Escolha duas.
A) Tolerância a falhas dos recursos
B) Segurança da conta
C) Certificação profissional
D) Qualidade do código-fonte
E) Satisfação do cliente

## 102 (marque 1)
Um administrador recebe o erro de acesso negado ao abrir um bucket e quer um artigo oficial com a solução para essa dúvida frequente. Qual recurso consultar primeiro?
A) AWS Knowledge Center
B) AWS Artifact
C) AWS Health Dashboard
D) AWS Pricing Calculator

## 103 (marque 1)
Uma analista quer acompanhar artigos da AWS com novidades, tutoriais e boas práticas de segurança. Qual fonte é a mais adequada?
A) AWS Health API
B) AWS Service Quotas
C) AWS Billing and Cost Management
D) AWS Security Blog

## 104 (marque 1)
Foi divulgada uma vulnerabilidade em um componente de código aberto. Onde a empresa encontra o comunicado oficial da AWS sobre quais serviços foram afetados?
A) No relatório de credenciais do IAM
B) Nos relatórios SOC do AWS Artifact
C) Nos boletins de segurança publicados pela AWS
D) Na documentação de preços dos serviços

## 105 (marque 1)
Uma empresa percebe que está recebendo spam e varreduras de portas a partir de endereços IP da AWS que não são dela. A quem deve denunciar?
A) À equipe AWS Trust & Safety
B) Ao suporte do AWS Marketplace
C) Ao fórum público do AWS re:Post
D) À equipe de vendas da AWS

## 106 (marque 1)
Um arquiteto quer revisar uma carga de trabalho com base em perguntas e boas práticas de segurança da própria AWS e registrar os riscos encontrados. Qual ferramenta usar?
A) AWS Trusted Advisor
B) AWS Well-Architected Tool
C) AWS Pricing Calculator
D) Amazon Inspector

## 107 (marque 1)
Uma empresa quer fazer um teste de invasão em suas próprias instâncias Amazon EC2. O que a política da AWS determina?
A) O teste é permitido em recursos de qualquer cliente da AWS
B) O teste só pode ser realizado por funcionários da própria AWS
C) O teste é permitido sem aprovação prévia, dentro das regras publicadas
D) O teste é proibido em qualquer serviço da AWS, mesmo com autorização

## 108 (marque 1)
Uma empresa quer ver avisos da AWS sobre eventos e mudanças programadas que afetam especificamente os recursos da sua conta. Onde deve olhar?
A) AWS Health Dashboard
B) Amazon CloudWatch
C) AWS Security Blog
D) AWS Config

## 109 (marque 1)
Administradores precisam abrir um terminal em instâncias Amazon EC2 sem liberar portas de entrada nem distribuir chaves SSH. Qual recurso atende?
A) Um servidor de salto em sub-rede pública
B) Session Manager, do AWS Systems Manager
C) Uma regra liberando a porta 22 para o escritório
D) Um NAT gateway ligado à sub-rede das instâncias

## 110 (marque 1)
Uma empresa tem centenas de servidores e precisa automatizar a aplicação de correções de segurança nos sistemas operacionais em uma janela semanal. Qual recurso usar?
A) Patch Manager, do AWS Systems Manager
B) Manutenção automática do host, feita pela AWS
C) Amazon Inspector
D) AWS Trusted Advisor

## 111 (marque 1)
Uma aplicação tem servidores web acessados pela internet e um banco de dados usado apenas por eles. Onde o banco deve ficar para reduzir a exposição?
A) Em uma sub-rede pública
B) Em uma sub-rede privada
C) Em um bucket do Amazon S3
D) Em um ponto de presença

## 112 (marque 1)
Instâncias em uma sub-rede privada precisam acessar o Amazon S3 sem que o tráfego passe pela internet pública. O que a empresa deve configurar?
A) Um IP elástico para cada instância
B) Um VPC endpoint do tipo gateway para o S3
C) Uma distribuição do CloudFront
D) Um internet gateway na VPC

## 113 (marque 1)
Funcionários em trabalho remoto precisam acessar, a partir de seus notebooks, recursos internos em uma VPC por uma conexão cifrada. Qual serviço atende?
A) AWS Site-to-Site VPN
B) Emparelhamento de VPCs
C) AWS Client VPN
D) AWS Direct Connect

## 114 (marque 1)
Servidores em sub-rede privada precisam baixar atualizações da internet, mas não podem receber conexões iniciadas de fora. O que usar?
A) Network ACL que permita todo o tráfego
B) NAT gateway
C) Internet gateway com IP público em cada servidor
D) AWS Transit Gateway

## 115 (marque 2)
Uma empresa descobriu que uma chave de acesso do IAM foi publicada na internet. Quais ações devem ser tomadas imediatamente? Escolha duas.
A) Esperar a próxima fatura para avaliar o impacto
B) Verificar no CloudTrail o que foi feito com ela
C) Aumentar as permissões da chave para investigar
D) Desativar a chave exposta
E) Apagar somente a publicação e manter a chave

## 116 (marque 1)
Um aplicativo precisa permitir que um cliente sem conta na AWS baixe um único arquivo privado do Amazon S3 durante dez minutos. Qual recurso usar?
A) Replicação do arquivo em outra região
B) Usuário do IAM para cada cliente
C) Política que torne o bucket público
D) URL pré-assinada do S3

## 117 (marque 1)
Uma equipe vai adotar o Amazon Aurora e quer saber como configurar com segurança especificamente esse serviço. Qual fonte oficial é a mais direta?
A) A lista de regiões e zonas da infraestrutura global da AWS
B) O capítulo de segurança no guia do usuário do serviço
C) O relatório de custo e uso da conta no período anterior
D) A página de preços do serviço, na seção de perguntas frequentes

## 118 (marque 1)
Uma empresa quer compartilhar sub-redes de uma VPC central com outras contas da organização, sem duplicar recursos nem entregar credenciais. Qual serviço usar?
A) AWS Resource Access Manager
B) AWS Certificate Manager
C) AWS Secrets Manager
D) AWS Directory Service

## 119 (marque 1)
Uma equipe sem especialistas em ataques web quer proteger um site com o AWS WAF rapidamente, sem escrever regras do zero. O que deve usar?
A) Regras gerenciadas do AWS Config
B) Regras de saída do security group
C) Grupos de regras gerenciadas da AWS
D) Regras próprias com expressões regulares

## 120 (marque 1)
Uma empresa quer contratar uma consultoria externa com experiência em segurança validada pela AWS para revisar seu ambiente. O que deve procurar?
A) Um usuário do AWS re:Post com muitas respostas publicadas
B) Um revendedor de instâncias reservadas do Amazon EC2
C) Um vendedor de conjuntos de dados do AWS Marketplace
D) Um parceiro da AWS com competência em segurança