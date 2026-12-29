## 1 (marque 1)
Uma empresa quer que cada finding crítico do Amazon GuardDuty vire um item de trabalho rastreável, com responsável, recursos relacionados e runbooks sugeridos para execução no mesmo lugar. A equipe já usa o AWS Systems Manager e não quer contratar outra ferramenta. O que atende com menor esforço?
A) Painel do CloudWatch com métricas por severidade e alarmes de contagem por conta
B) Regra do EventBridge que publica o finding em um tópico do Amazon SNS por e-mail
C) Regra do EventBridge que cria um OpsItem no OpsCenter com o runbook associado
D) Exportação contínua dos findings para o Amazon S3 e consulta diária com o Athena

## 2 (marque 1)
Analistas repetem à mão, a cada incidente, as mesmas consultas no Athena e os mesmos gráficos, e o raciocínio de cada investigação se perde. A equipe quer um playbook executável que una explicação, código e resultados e possa ser guardado com o caso. Qual abordagem é a mais adequada?
A) Criar uma página de wiki com o texto das consultas para os analistas copiarem
B) Criar funções AWS Lambda que executem as consultas e gravem o log no CloudWatch
C) Criar um dashboard do Amazon QuickSight com os gráficos usados em incidentes
D) Criar cadernos Jupyter no Amazon SageMaker AI com as consultas e as notas

## 3 (marque 1)
A AWS detectou atividade abusiva em uma conta e enviou avisos, mas ninguém da segurança os recebeu: eles foram para a caixa do e-mail raiz, que não é monitorada. A organização tem 200 contas. Como garantir que esses avisos cheguem ao time de resposta?
A) Trocar o e-mail do usuário raiz de todas as contas pelo endereço de e-mail pessoal do gestor
B) Definir o contato alternativo de segurança em todas as contas pela Account Management API
C) Assinar o time de segurança nos alarmes de faturamento do CloudWatch de cada conta
D) Abrir um caso no AWS Support pedindo cópia dos avisos para um endereço externo

## 4 (marque 1)
Um runbook do Systems Manager Automation isola instâncias suspeitas. A diretoria exige que, em servidores de produção, um líder de plantão autorize antes do isolamento, sem que a equipe mantenha um sistema próprio de aprovação. O que fazer?
A) Acrescentar ao runbook uma etapa `aws:sleep` de 30 minutos antes do isolamento
B) Remover do time a permissão `ssm:StartAutomationExecution` e delegar tudo ao líder de plantão
C) Acrescentar ao runbook uma etapa `aws:approve` com os aprovadores e um tópico do SNS
D) Executar o runbook com `DryRun` e pedir ao líder que repita a execução de verdade

## 5 (marque 1)
Uma empresa pequena tem GuardDuty ligado em toda a organização, mas não tem plantão noturno nem especialistas em resposta. Ela quer que alguém faça a triagem dos findings, só a acione quando necessário e ofereça apoio humano 24 horas durante um incidente. Qual serviço atende?
A) AWS Shield Advanced, com engajamento proativo do time de resposta contratado
B) Amazon Detective, com a conta de segurança como administradora do grafo
C) AWS Security Incident Response, com a triagem de findings ativada na organização
D) AWS Security Hub CSPM, com todos os padrões de conformidade habilitados

## 6 (marque 2)
Uma empresa assinou o AWS Security Incident Response e espera que os engenheiros da AWS isolem instâncias comprometidas durante a madrugada, sem aguardar aprovação. Em um incidente recente, eles só enviaram orientações. O que precisa ser configurado? (Escolha duas.)
A) Mover as contas de produção para a mesma OU da conta de gerenciamento
B) Implantar o StackSet do CloudFormation que cria as roles de contenção nas contas
C) Criar usuários do IAM com chaves de acesso e entregá-los aos engenheiros da AWS
D) Contratar o Shield Advanced para liberar os runbooks de contenção do serviço
E) Registrar a preferência de contenção que permite agir sem aprovação caso a caso

## 7 (marque 1)
Uma equipe de resposta precisa investigar qualquer uma das 150 contas em minutos. Hoje ela pede acesso ao dono de cada conta quando o incidente já começou. A solução deve seguir o menor privilégio e cobrir automaticamente contas novas. O que implementar?
A) Roles de resposta pré-criadas em todas as contas por StackSets com implantação automática
B) Um usuário do IAM com `AdministratorAccess` em cada conta e senha guardada em cofre
C) Compartilhamento da senha do usuário raiz de cada conta com o time de resposta
D) Uma SCP que conceda ao time permissão de leitura sobre todas as contas da raiz

## 8 (marque 1)
O provedor de identidade corporativo é a única porta de entrada para a AWS. Em um exercício, a equipe percebeu que, se ele for comprometido ou ficar fora do ar, ninguém conseguirá conter um incidente. Qual preparação é a mais adequada?
A) Criar um segundo conjunto de permissões de administrador ligado ao mesmo provedor
B) Entregar chaves de acesso de longo prazo aos analistas para uso pela linha de comando da AWS
C) Manter poucos acessos de emergência na AWS, com MFA físico, guardados e com alarme de uso
D) Aumentar a duração das sessões federadas para 12 horas em todas as contas

## 9 (marque 1)
Durante um incidente, discos e logs foram copiados para a própria conta comprometida, e o invasor, com privilégio administrativo, apagou parte deles. Como preparar o ambiente para que isso não se repita?
A) Guardar as evidências em outra região da mesma conta, com replicação habilitada
B) Manter uma conta forense separada, em OU própria, que receba as cópias das evidências
C) Marcar as evidências com tags e criar uma política de IAM que negue sua exclusão
D) Criar na mesma conta uma VPC forense sem gateway de internet para as evidências

## 10 (marque 1)
O plano de resposta prevê colocar contas inteiras em quarentena quando houver suspeita de credencial administrativa roubada. A contenção deve valer até para administradores da conta e ser reversível em minutos. Qual preparação atende?
A) Uma permissions boundary aplicada somente aos usuários com acesso ao console
B) Uma política de IAM de negação anexada ao grupo de administradores de cada conta
C) O encerramento da conta afetada, com reabertura depois que o caso terminar
D) Uma OU de quarentena com SCP restritiva, para a qual a conta afetada é movida

## 11 (marque 2)
Uma loja virtual assinou o AWS Shield Advanced e quer que o Shield Response Team (SRT) entre em contato por iniciativa própria quando um ataque prejudicar o site. Quais itens são necessários? (Escolha duas.)
A) Amazon Detective habilitado na mesma conta para fornecer o histórico de rede
B) Engajamento proativo habilitado, com contatos de emergência cadastrados no Shield
C) Health check do Route 53 associado a cada recurso protegido que deva ser monitorado
D) Bucket de logs do WAF criptografado com chave gerenciada pelo cliente no KMS
E) Regras do AWS Network Firewall anexadas às sub-redes públicas da aplicação

## 12 (marque 1)
Para preparar um eventual DDoS, uma empresa autorizou o SRT a ler um bucket com logs do Application Load Balancer na mesma conta. O bucket usa SSE-KMS com chave própria. Em uma simulação, o SRT informou que não consegue analisar os logs. Qual ajuste resolve?
A) Replicar o bucket para uma conta de logs central e autorizar o SRT nela
B) Gravar esses logs em um bucket da mesma conta com criptografia SSE-S3
C) Tornar o bucket público somente durante o ataque e revogar o acesso depois
D) Anexar a política gerenciada `AdministratorAccess` à role assumida pelo SRT

## 13 (marque 1)
Uma empresa sofreu um DDoS que fez a frota escalar muito e gerou conta alta. Agora quer poder pedir créditos por esse tipo de custo em ataques futuros. O que deve estar em vigor antes do próximo ataque?
A) Compute Savings Plans em volume suficiente para o pico da aplicação atacada
B) Shield Standard ativo, com o health check do Route 53 ligado aos recursos
C) Assinatura do Shield Advanced com os recursos adicionados como protegidos
D) Orçamento do AWS Budgets com ação que interrompa as instâncias excedentes

## 14 (marque 1)
Nos últimos incidentes, a captura de memória falhou porque o analista tentou instalar a ferramenta na instância já comprometida e isolada da internet. Qual preparação corrige a causa?
A) Trocar a captura de memória por um snapshot de todos os volumes do Amazon EBS
B) Incluir o SSM Agent e a ferramenta de captura na imagem padrão e testar o runbook
C) Reiniciar a instância isolada para que o script de inicialização instale a ferramenta
D) Liberar saída irrestrita para a internet no grupo de segurança de quarentena

## 15 (marque 1)
Um banco quer que, mesmo que um administrador da conta de produção seja comprometido por ransomware, exista uma cópia de backup que ninguém consiga apagar e que possa ser restaurada a partir de outra conta. O que implementar com o AWS Backup?
A) Aplicar ao cofre uma política que negue exclusão a todos, exceto ao administrador
B) Copiar os backups para um cofre padrão de outra região dentro da mesma conta
C) Aumentar a retenção dos backups no cofre padrão da mesma conta para um ano
D) Copiar os backups para um cofre logicamente isolado (air-gapped) e compartilhá-lo

## 16 (marque 1)
A equipe quer validar se os alarmes e a troca automática de instâncias funcionam quando servidores param de repente, em um ambiente semelhante ao de produção. O teste deve ser interrompido sozinho se os clientes forem afetados. O que usar?
A) Script na estação de um analista que encerre instâncias escolhidas ao acaso
B) AWS Config com regra que verifique se o Auto Scaling usa várias zonas
C) AWS Fault Injection Service com condição de parada ligada a um alarme do CloudWatch
D) AWS Resilience Hub com uma política de resiliência e avaliação agendada por dia

## 17 (marque 1)
Uma empresa escreveu seu primeiro plano de resposta a incidentes e quer verificar, com baixo custo e sem tocar nos sistemas, se todos sabem seus papéis, o fluxo de escalonamento e quem decide pela comunicação externa. Qual exercício é o mais indicado para começar?
A) Teste de carga distribuído contra a página inicial durante o horário comercial
B) Exercício de red team sem aviso prévio contra as contas de produção
C) Exercício de mesa, com um cenário narrado e discussão guiada das decisões
D) Varredura de vulnerabilidades em todas as instâncias com relatório executivo

## 18 (marque 1)
A equipe criou uma automação que reage a findings do GuardDuty por EventBridge e Step Functions. Ela quer confirmar que o fluxo dispara e trata vários tipos de finding, sem gerar atividade maliciosa de verdade. Qual é a forma mais simples?
A) Gerar findings de exemplo no GuardDuty e acompanhar a execução do fluxo
B) Publicar chaves de acesso válidas em um repositório público e esperar o alerta
C) Desligar e religar o detector do GuardDuty para que ele reenvie o histórico
D) Enviar tráfego de um domínio de mineração a partir das instâncias de produção

## 19 (marque 1)
O plano de recuperação diz que os bancos voltam em 2 horas a partir de backups, mas ninguém restaura um backup há um ano. A auditoria pede prova periódica e automática de que as restaurações funcionam e quanto demoram. O que fazer?
A) Criar uma réplica de leitura dos bancos em outra zona de disponibilidade
B) Verificar todo mês no console se os trabalhos de backup terminaram sem erro
C) Criar um plano de testes de restauração no AWS Backup com validação do resultado
D) Ativar o AWS Backup Vault Lock no cofre usado pelos bancos de produção

## 20 (marque 1)
Um arquiteto precisa saber se uma aplicação em várias zonas cumpre as metas de RTO e RPO definidas no plano, receber recomendações e ser avisado se mudanças posteriores piorarem a situação. Qual serviço faz isso?
A) Amazon Inspector, com varredura contínua dos recursos da aplicação
B) AWS Trusted Advisor, com as verificações de tolerância a falhas ativas
C) AWS Resilience Hub, com política de resiliência e detecção de desvio
D) AWS CloudFormation, com detecção de drift executada todos os dias

## 21 (marque 1)
Para ensaiar a resposta a um ataque, uma empresa quer simular um DDoS volumétrico contra o próprio Application Load Balancer protegido pelo Shield Advanced. Como fazer isso de forma permitida?
A) Gerar o tráfego de instâncias na própria conta, pois testes não exigem autorização
B) Contratar um parceiro de testes de DDoS pré-aprovado pela AWS e seguir a política
C) Usar o Fault Injection Service para gerar um ataque volumétrico da internet
D) Contratar um serviço de estresse de tráfego e avisar o AWS Support no dia seguinte

## 22 (marque 1)
Um fluxo de resposta precisa isolar a instância, esperar uma captura de memória que pode levar 40 minutos, tirar snapshots, tratar erros de cada etapa e registrar o andamento. Uma única função Lambda não termina a tempo. Qual desenho é o mais adequado?
A) Máquina de estados do AWS Step Functions com esperas, novas tentativas e captura de erros
B) Função Lambda com 10 GB de memória para que todas as etapas caibam no tempo limite
C) Fila do Amazon SQS com uma mensagem por etapa e consumidores independentes
D) Regra do EventBridge com cinco funções Lambda como alvos disparados em paralelo

## 23 (marque 1)
Uma empresa quer automatizar a captura de memória e disco de instâncias EC2 suspeitas, com isolamento e análise em uma conta forense, a partir de findings do Security Hub. Ela prefere uma solução pronta e mantida pela AWS a construir a sua. O que implantar?
A) Automated Forensics Orchestrator for Amazon EC2, da biblioteca de soluções da AWS
B) Amazon Inspector com verificação sem agente das instâncias marcadas como suspeitas
C) Amazon Detective com investigação automática das roles usadas pelas instâncias
D) AWS Elastic Disaster Recovery com replicação contínua para a conta forense

## 24 (marque 1)
Uma aplicação ativa/passiva em duas regiões usa Aurora, EKS e várias contas. O plano manual de troca de região tem 30 passos e falhou no último ensaio. A empresa quer orquestrar a troca, com aprovações e execução que não dependa da região afetada. O que usar?
A) Política de roteamento por latência no Route 53 com as duas regiões cadastradas
B) Runbook do Systems Manager Automation mantido apenas na região principal
C) Zonal shift do Amazon Application Recovery Controller aplicado aos load balancers
D) Plano de Region switch do Amazon Application Recovery Controller, com blocos de execução

## 25 (marque 1)
Na resposta a um incidente regional, operadores vão mudar o tráfego entre duas células pelo routing control do Amazon Application Recovery Controller. O receio é que, sob pressão, alguém desligue as duas ao mesmo tempo. Como evitar?
A) Exigir MFA na role usada pelos operadores para mudar os routing controls
B) Criar um alarme do CloudWatch que avise quando as duas células estiverem fora
C) Criar uma safety rule de asserção que exija ao menos um routing control ligado
D) Reduzir o TTL do registro no Route 53 para 10 segundos nas duas células

## 26 (marque 1)
Pela política da empresa, nenhum grupo de segurança pode manter SSH aberto para `0.0.0.0/0`. A equipe quer detectar e corrigir isso em minutos, inclusive em mudanças feitas pelo console, com o mínimo de código. O que implementar?
A) Função Lambda agendada a cada dia que percorra as contas e apague as regras abertas
B) Relatório semanal do Trusted Advisor enviado ao dono de cada grupo de segurança
C) Regra gerenciada do AWS Config com correção automática por runbook do Systems Manager
D) Validação dos templates com CloudFormation Guard no pipeline de implantação

## 27 (marque 1)
Analistas trabalham no Security Hub CSPM e querem escolher um finding e, com um clique, acionar o isolamento do recurso, sem que isso ocorra para todos os findings. Como implementar?
A) Criar uma regra do EventBridge para todos os findings novos com destino à mesma automação
B) Criar uma ação personalizada e uma regra do EventBridge que acione a automação
C) Criar uma regra de automação que mude a severidade dos findings para crítica
D) Criar um insight personalizado agrupando os findings pelo recurso afetado

## 28 (marque 1)
Uma automação deve reagir somente a findings do GuardDuty de severidade alta ou crítica. Hoje a função Lambda recebe todos os findings e descarta a maioria, o que gera custo e ruído. Qual é a correção mais simples?
A) Criar no GuardDuty uma regra de supressão para todos os findings abaixo de alta
B) Filtrar por `detail.severity` com operador numérico no padrão da regra do EventBridge
C) Colocar uma fila do SQS entre a regra e a função para agrupar os eventos em lotes
D) Aumentar a concorrência reservada da função para absorver o volume de findings

## 29 (marque 1)
Uma instância EC2 mostra sinais de malware que roda somente em memória. O time quer preservar o máximo de evidências antes de erradicar. Qual sequência é a correta?
A) Reiniciar a instância para encerrar o malware e em seguida capturar a memória limpa
B) Isolar da rede, capturar a memória, tirar snapshots dos volumes e só então desligar
C) Desligar a instância, tirar snapshots dos volumes, religar e capturar a memória
D) Tirar snapshots dos volumes, encerrar a instância e analisar os discos em outra conta

## 30 (marque 1)
Um analista tenta compartilhar com a conta forense o snapshot de um volume EBS cifrado com a chave gerenciada pela AWS `aws/ebs`, e a operação falha. Como entregar a evidência à conta forense?
A) Copiar o snapshot com uma chave gerenciada pelo cliente e compartilhar cópia e chave
B) Copiar o snapshot sem criptografia e enviá-lo pela rede para a conta forense
C) Editar a política da chave `aws/ebs` para autorizar o uso pela conta forense
D) Tornar o snapshot público por alguns minutos e copiá-lo pela conta forense

## 31 (marque 2)
Evidências digitais de um caso serão usadas em processo judicial. A equipe precisa armazená-las no Amazon S3 de modo que ninguém, nem o usuário raiz, possa apagá-las por três anos, e poder demonstrar que não mudaram. Quais medidas atendem? (Escolha duas.)
A) Object Lock em modo de conformidade com retenção de três anos
B) Versionamento do bucket com regra de ciclo de vida para o S3 Glacier
C) Object Lock em modo de governança com retenção de três anos
D) Hash criptográfico calculado na coleta e registrado junto à cadeia de custódia
E) Tags de objeto com o número do caso e a data em que ocorreu a coleta

## 32 (marque 1)
Há suspeita de que um invasor alterou arquivos de log do CloudTrail no bucket para esconder o que fez. A validação de integridade já estava ativa na trilha. Como a equipe confirma se houve alteração ou exclusão?
A) Conferindo no bucket se a criptografia SSE-KMS continua ativa em cada arquivo
B) Comparando o tamanho dos arquivos de log com a média diária do mês anterior
C) Executando `aws cloudtrail validate-logs` para o período suspeito
D) Consultando o Event history do console, que guarda todos os eventos desde a criação

## 33 (marque 1)
Um pod do Amazon EKS está fazendo conexões suspeitas. O Deployment tem dez réplicas, e a equipe quer conter apenas o pod afetado e preservá-lo para análise, mantendo a aplicação no ar. Qual ação é a mais adequada?
A) Encerrar o nó em que o pod roda e deixar o grupo de nós criar outro servidor
B) Excluir o pod com `kubectl delete pod` para que o ReplicaSet crie uma réplica nova
C) Trocar o rótulo do pod e aplicar a ele uma NetworkPolicy que negue todo o tráfego
D) Reduzir o Deployment para zero réplicas até que a análise forense termine

## 34 (marque 1)
Uma função Lambda teve o código alterado por um invasor e agora envia dados a um endereço externo. A equipe precisa interromper as execuções de imediato e guardar o código malicioso para análise. O que fazer?
A) Reduzir o tempo limite da função para um segundo e acompanhar os logs
B) Definir concorrência reservada igual a zero e baixar o pacote com `get-function`
C) Excluir a função e recriá-la com o código original guardado no repositório
D) Publicar por cima a versão correta do código antes de analisar o ocorrido

## 35 (marque 1)
Em um incidente no Amazon EKS, a equipe descobriu que não havia registro de quem criou um ClusterRoleBinding suspeito dentro do cluster. O que deve ser habilitado para que isso possa ser respondido em casos futuros?
A) Eventos de dados do CloudTrail para as APIs do serviço EKS
B) Container Insights com métricas detalhadas por pod e por nó
C) Logs de auditoria do control plane do EKS no CloudWatch Logs
D) VPC Flow Logs nas sub-redes em que estão os nós do cluster

## 36 (marque 1)
Uma trilha da organização grava anos de eventos do CloudTrail no Amazon S3. A equipe precisa listar tudo o que uma chave de acesso fez em 200 contas nas últimas duas semanas, e a consulta no Athena lê o bucket inteiro e demora muito. O que melhora mais a busca?
A) Tabela com projeção de partições por conta, região e data, filtradas na consulta
B) Mudança dos arquivos para a classe S3 Glacier Flexible Retrieval antes da consulta
C) Cota maior de consultas simultâneas do Athena na conta central de segurança
D) Cláusula `LIMIT` ao fim da consulta para retornar apenas os mil primeiros eventos

## 37 (marque 1)
Uma aplicação grava logs em grupos do CloudWatch Logs separados para API, autenticação e pagamentos, todos com o campo `requestId` em JSON. A equipe quer reconstruir, durante um incidente, o caminho de uma requisição suspeita sem mover dados. O que usar?
A) Painel do CloudWatch com o número de erros de cada um dos três serviços
B) Filtros de métrica criados em cada grupo para contar as ocorrências do `requestId`
C) Exportação dos três grupos para o S3 e leitura dos arquivos em um editor
D) CloudWatch Logs Insights com vários grupos na consulta e filtro por `requestId`

## 38 (marque 1)
Um relatório de inteligência informa um domínio de comando e controle. A empresa quer descobrir quais instâncias de suas VPCs tentaram resolver esse nome no último mês. As instâncias usam o resolvedor padrão da VPC, e os logs já são coletados. Qual fonte responde diretamente?
A) VPC Flow Logs das interfaces das instâncias
B) Logs de consultas da zona hospedada pública
C) Logs de consultas do Route 53 VPC Resolver
D) Eventos de gerenciamento do CloudTrail na VPC

## 39 (marque 1)
Um engenheiro assume uma role em uma conta central e, dela, outras roles em várias contas. Em uma investigação, a equipe só vê nomes de sessão genéricos e não sabe qual pessoa agiu. Qual mudança permite rastrear a pessoa em toda a cadeia de roles?
A) Reduzir para 15 minutos a duração das sessões das roles
B) Exigir um `sts:ExternalId` diferente para cada conta
C) Criar uma trilha do CloudTrail separada para cada conta
D) Exigir `sts:SourceIdentity` ao assumir as roles

## 40 (marque 1)
Uma credencial vazada tinha leitura em um bucket com milhões de objetos. A diretoria quer saber exatamente quais objetos foram baixados, por qual identidade e quando. O que precisava estar ativo antes do incidente para dar a resposta mais completa?
A) S3 Inventory do bucket com geração diária
B) Eventos de dados do CloudTrail para o bucket
C) Eventos de gerenciamento do CloudTrail da conta
D) Métricas de requisição do S3 para o bucket

## 41 (marque 1)
Um invasor pode ter enviado dados de uma instância em sub-rede privada para fora, passando por um NAT gateway. Os VPC Flow Logs são coletados somente na interface do NAT gateway. O que é necessário para ligar cada fluxo da instância ao destino real e ao volume enviado?
A) Traffic Mirroring ligado agora para recuperar os pacotes já enviados
B) Formato padrão, com os campos `srcaddr`, `dstaddr` e `bytes`
C) Formato personalizado com `pkt-srcaddr`, `pkt-dstaddr` e `bytes`
D) Métrica `BytesOutToDestination` do NAT gateway no CloudWatch

## 42 (marque 1)
O GuardDuty gerou `UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS` para uma instância. A VPC envia toda a saída para a internet pelo proxy do datacenter da empresa. O que a equipe deve verificar primeiro para validar o finding?
A) Se a role da instância tem política gerenciada ou política embutida
B) Se o GuardDuty tem o Malware Protection ativo para volumes EBS
C) Se a instância está com todas as atualizações de sistema aplicadas
D) Se o IP remoto do finding pertence à saída do próprio datacenter

## 43 (marque 2)
Uma chave de acesso com permissão administrativa foi usada por um invasor durante seis horas. A chave já foi desativada. Para avaliar o alcance, o que a equipe deve procurar no CloudTrail? (Escolha duas.)
A) Criação de usuários, chaves, roles e alterações em políticas de confiança
B) Atividade da chave em todas as regiões, inclusive nas que a empresa não usa
C) Métricas de utilização de CPU das instâncias criadas antes do incidente
D) Apenas os eventos de login no console ligados ao usuário dono da chave
E) Somente eventos com `errorCode` preenchido na região principal da empresa

## 44 (marque 1)
O GuardDuty mostra um finding do tipo `AttackSequence:IAM/CompromisedCredentials`, com severidade crítica. Um analista quer tratá-lo como outro alerta isolado qualquer. O que esse tipo de finding indica?
A) Uma única chamada de API negada que se repetiu acima de um limite configurado pelo cliente
B) Uma vulnerabilidade conhecida em um pacote instalado na instância apontada
C) Um desvio de configuração em relação a um padrão de conformidade habilitado
D) Vários sinais correlacionados no tempo que, juntos, sugerem um ataque em etapas

## 45 (marque 1)
Um bucket ficou público por três dias. Para dimensionar o impacto e decidir sobre a comunicação aos titulares, a empresa precisa saber se há dados pessoais nele, entre 40 TB de arquivos variados. Qual ação ajuda mais?
A) Ler no AWS Config quando a política do bucket mudou e quem a alterou
B) Consultar no IAM Access Analyzer quais principais externos tinham acesso
C) Verificar no S3 Storage Lens a distribuição de objetos por classe e tamanho
D) Executar um job de descoberta de dados sensíveis do Amazon Macie no bucket

## 46 (marque 1)
O GuardDuty apontou comunicação de uma instância com um IP malicioso. A equipe quer verificar se há malware nos discos sem instalar agentes e sem desligar a máquina. O que fazer?
A) Iniciar uma avaliação sem agente do Amazon Inspector
B) Executar o `AWS-RunPatchBaseline` em modo Scan na instância
C) Iniciar uma verificação de malware sob demanda do GuardDuty
D) Criar uma AMI e iniciar outra instância na mesma sub-rede

## 47 (marque 1)
As credenciais temporárias da role de uma instância EC2 foram copiadas por um invasor. A instância já foi isolada, mas o invasor continua chamando APIs de fora. Outras instâncias usam a mesma role e devem continuar funcionando. O que fazer?
A) Desativar as chaves de acesso do usuário que criou a role da instância
B) Revogar as sessões ativas da role com negação por `aws:TokenIssueTime`
C) Excluir a role e criar outra com o mesmo nome e as mesmas políticas
D) Encerrar a instância isolada para invalidar as credenciais dela

## 48 (marque 1)
Uma chave de acesso de usuário do IAM vazou em um repositório público. O invasor usou-a para chamar `GetFederationToken`. A equipe desativou a chave, mas ainda há atividade do invasor. Qual é a explicação e a ação correta?
A) O repositório ainda contém a chave; apagar o arquivo e o histórico de commits
B) As sessões temporárias seguem válidas; anexar ao usuário uma política que negue tudo
C) A desativação leva até 24 horas para valer; aguardar e repetir a verificação no dia seguinte
D) A chave foi reativada pelo usuário raiz; trocar a senha e o MFA da conta raiz

## 49 (marque 1)
Um analista trocou o grupo de segurança de uma instância comprometida por outro sem nenhuma regra, mas a sessão SSH do invasor continuou aberta. O que explica isso e como cortar a conexão de imediato?
A) Grupos de segurança demoram 15 minutos para propagar; aguardar esse intervalo
B) Conexões rastreadas continuam; bloquear o tráfego com uma network ACL na sub-rede
C) Grupo sem regras permite tudo; adicionar uma regra explícita de negação de SSH
D) O SSH ignora grupos de segurança; revogar o par de chaves no console do EC2

## 50 (marque 1)
Uma instância suspeita pertence a um grupo do Auto Scaling atrás de um load balancer. Ao isolá-la com um grupo de segurança restritivo, ela falhou no health check e foi encerrada, com perda das evidências. O que faltou no runbook?
A) Trocar o health check do grupo de EC2 para o tipo do load balancer
B) Desanexar a instância do grupo, ou colocá-la em standby, antes de isolar a rede
C) Aumentar a capacidade máxima do grupo para que haja uma instância extra de reserva
D) Ativar o monitoramento detalhado do CloudWatch na instância suspeita

## 51 (marque 1)
Um servidor web foi comprometido por uma falha na aplicação, e o invasor obteve acesso de administrador no sistema operacional. As evidências já foram coletadas. Qual é a forma mais confiável de erradicar e recuperar?
A) Trocar as senhas locais e o par de chaves SSH e manter o servidor em uso
B) Substituir o servidor por um novo, de imagem confiável e já com a falha corrigida
C) Restaurar o último snapshot do servidor e recolocá-lo no load balancer
D) Remover os arquivos maliciosos achados pelo antivírus e religar o servidor atual

## 52 (marque 1)
Um script malicioso executou `DeleteObject` sem informar versão em milhares de objetos de um bucket com versionamento. O acesso já foi contido. Como recuperar os objetos com rapidez e menor custo?
A) Remover os marcadores de exclusão criados no período do ataque
B) Reverter o bucket para um snapshot do EBS tirado antes do ataque
C) Pedir ao AWS Support a restauração dos objetos apagados do bucket
D) Suspender o versionamento para que as versões antigas reapareçam

## 53 (marque 1)
Após um ataque de ransomware, a empresa tem 60 dias de backups de volumes EBS no AWS Backup, mas não sabe em que dia o malware entrou. Ela precisa escolher um ponto limpo antes de restaurar em produção. O que ajuda diretamente?
A) Verificar os pontos de recuperação com o Amazon Macie, do mais novo ao mais antigo
B) Verificar os pontos de recuperação com o GuardDuty Malware Protection for AWS Backup
C) Restaurar o ponto mais recente e executar o Patch Manager assim que iniciar
D) Restaurar sempre o ponto mais antigo disponível no cofre, por ser o mais seguro

## 54 (marque 1)
Um invasor agendou a exclusão de uma chave do KMS gerenciada pelo cliente que cifra bancos de produção. O prazo configurado foi de sete dias e a equipe percebeu no segundo. O que deve ser feito para recuperar o uso da chave?
A) Pedir ao AWS Support a recuperação após o sétimo dia
B) Cancelar a exclusão e, em seguida, habilitar a chave
C) Restaurar a chave de um backup feito pelo AWS Backup
D) Criar outra chave com o mesmo alias e a mesma política

## 55 (marque 1)
A conta de um funcionário no IAM Identity Center foi comprometida, e ele tem sessões abertas em várias contas da AWS. Desabilitar o usuário no diretório não derrubou as sessões de role já iniciadas. O que interrompe de imediato o acesso delas?
A) A redução da duração da sessão nos conjuntos de permissões que ele utiliza
B) Uma SCP que negue tudo quando o ID do usuário no Identity Store for o dele
C) A troca da senha dele no provedor de identidade com registro de novo MFA
D) A exclusão da sessão dele no portal de acesso do IAM Identity Center

## 56 (marque 2)
Há sinais de que o usuário raiz de uma conta foi usado por terceiros. A equipe recuperou o acesso ao e-mail da conta. Quais ações devem vir primeiro para retomar o controle? (Escolha duas.)
A) Excluir as chaves de acesso do usuário raiz que existirem na conta
B) Anexar ao usuário raiz uma política do IAM que negue as ações de cobrança
C) Mover os recursos para outra região enquanto a investigação prossegue
D) Criar uma permissions boundary para limitar o que o usuário raiz pode fazer
E) Trocar a senha do usuário raiz e remover dispositivos de MFA desconhecidos

## 57 (marque 1)
Um analista tem um finding de severidade alta no GuardDuty e quer entender a causa raiz: quais outros findings, identidades, IPs e recursos fazem parte do mesmo evento, sem escrever consultas. O que usar?
A) Os grupos de findings do Amazon Detective, com a visualização das entidades
B) Os insights gerenciados do Security Hub CSPM, com agrupamento por recurso
C) As avaliações do AWS Trusted Advisor sobre segurança da conta afetada
D) As consultas do CloudWatch Logs Insights sobre os logs de fluxo da VPC

## 58 (marque 1)
A equipe suspeita de uma role específica do IAM e quer uma análise automática que aponte indicadores de comprometimento, como viagem impossível e IPs sinalizados, em um período escolhido. Os logs já alimentam o Amazon Detective. O que fazer?
A) Executar o simulador de políticas do IAM para a mesma role
B) Executar uma Detective Investigation para a role no período
C) Gerar o relatório de credenciais do IAM da conta afetada
D) Consultar as informações de último acesso da role no IAM

## 59 (marque 1)
Credenciais de uma instância foram roubadas por uma falha de SSRF na aplicação. Na análise de causa raiz, a equipe quer confirmar no CloudTrail se elas foram obtidas pela versão antiga do serviço de metadados. O que procurar?
A) O campo `userAgent` com o nome do navegador usado na aplicação
B) O campo `ec2RoleDelivery` com valor `1.0` nos eventos da role
C) O campo `mfaAuthenticated` com valor `false` nos eventos da role
D) O evento `GetInstanceMetadata` emitido pela instância afetada

## 60 (marque 2)
Terminada a recuperação de um incidente, a liderança quer que o aprendizado evite repetição. A última reunião virou busca de culpados e nada mudou. Quais práticas tornam a análise pós-incidente eficaz? (Escolha duas.)
A) Registrar ações corretivas com dono e prazo e atualizar runbooks e detecções
B) Restringir o relatório à diretoria para evitar que outras equipes o comentem
C) Encerrar a análise assim que se descobrir qual operador executou o comando
D) Construir a linha do tempo e perguntar por que até chegar às causas sistêmicas
E) Aguardar seis meses para reunir vários incidentes em uma única análise

## 61 (marque 1)
Uma aplicação pública atrás de um Application Load Balancer sofre inundações HTTP de curta duração, com milhares de IPs e picos em segundos. A empresa quer uma proteção gerenciada que aprenda o tráfego normal e reaja em segundos, sem escrever regras. O que adicionar à web ACL do AWS WAF?
A) Regra de bloqueio com um IP set mantido à mão
B) Regra baseada em taxa com janela de dez minutos
C) Grupo de regras gerenciado Core rule set
D) Grupo de regras gerenciado Anti-DDoS

## 62 (marque 1)
Um portal de login recebe tentativas com pares de usuário e senha vazados de outros sites. Os IPs mudam a cada poucas requisições, e o limite por IP não resolve. O AWS WAF já protege o Application Load Balancer. O que ataca diretamente o problema?
A) Regra geográfica que bloqueie todos os países onde a empresa não atua
B) Aumento do tamanho mínimo de senha exigido no cadastro de novos usuários
C) Grupo gerenciado de SQL injection, com escopo restrito ao caminho de login
D) Account takeover prevention (ATP), configurado para o caminho de login

## 63 (marque 1)
Um site de promoções recebe milhares de cadastros falsos criados por robôs para resgatar cupons. A empresa usa o AWS WAF e quer avaliar o risco do e-mail, do telefone e do comportamento da sessão já no formulário de cadastro. Qual recurso usar?
A) Grupo gerenciado de criação de contas fraudulentas (ACFP)
B) Grupo gerenciado de entradas maliciosas conhecidas
C) Grupo gerenciado de prevenção de tomada de contas (ATP)
D) Lista gerenciada de reputação de IP da Amazon

## 64 (marque 1)
Um robô de raspagem usa milhares de IPs residenciais e troca de user agent, mas a biblioteca TLS que ele usa é sempre a mesma. Clientes legítimos usam navegadores variados. Como limitar a taxa do robô no AWS WAF?
A) Regra baseada em taxa agregada pelo cabeçalho `User-Agent`
B) Regra de correspondência que bloqueie todo user agent desconhecido
C) Regra baseada em taxa agregada pelo endereço IP de origem
D) Regra baseada em taxa agregada pela impressão digital JA4

## 65 (marque 1)
Um Application Load Balancer recebe o tráfego de uma CDN de terceiros. Uma regra de taxa do AWS WAF por IP de origem passou a bloquear clientes legítimos em massa. Qual ajuste corrige a contagem?
A) Trocar a janela de avaliação de cinco minutos pela de um minuto
B) Dobrar o limite de requisições da regra para acomodar o volume total da CDN
C) Agregar pelo IP contido no cabeçalho enviado pela CDN, como `X-Forwarded-For`
D) Adicionar os IPs da CDN a uma regra de permissão com a maior prioridade

## 66 (marque 1)
Uma empresa publica uma aplicação pelo CloudFront com AWS WAF, mas atacantes descobriram o DNS do Application Load Balancer e enviam requisições direto a ele, sem passar pelo WAF. Qual solução elimina a exposição do load balancer à internet?
A) Renomear o registro DNS do ALB e não divulgar o novo nome fora da equipe
B) Colocar o ALB em sub-redes privadas e usá-lo como VPC origin do CloudFront
C) Ativar o registro de acesso do ALB e bloquear em seguida cada IP suspeito
D) Exigir HTTPS no listener do ALB com um certificado público emitido pelo ACM

## 67 (marque 2)
Um Application Load Balancer precisa continuar voltado para a internet, porém deve aceitar somente requisições de uma distribuição específica do CloudFront. Quais controles, juntos, garantem isso? (Escolha duas.)
A) Network ACL da sub-rede do ALB que negue a porta 443 para toda a internet
B) Cabeçalho secreto incluído pela distribuição e validado em regra do listener
C) Restrição geográfica configurada na distribuição para os países atendidos
D) Grupo de segurança que aceite só a lista de prefixos gerenciada do CloudFront
E) Origin access control associado à origem do tipo Application Load Balancer

## 68 (marque 1)
Um teste de segurança apontou que um site estático entregue pelo CloudFront não envia os cabeçalhos `Strict-Transport-Security`, `Content-Security-Policy` e `X-Frame-Options`. A equipe quer corrigir sem alterar a origem nem escrever código. O que usar?
A) Política de requisição de origem do CloudFront associada ao comportamento
B) Regra do AWS WAF com cabeçalho personalizado inserido na ação de permitir
C) Política de cabeçalhos de resposta do CloudFront associada ao comportamento
D) Função Lambda@Edge no evento de resposta da origem que insira os cabeçalhos

## 69 (marque 1)
Uma empresa de streaming deve bloquear apenas o caminho `/filmes/*` para visitantes de dois países; o restante do site segue liberado no mundo todo. O site usa uma única distribuição do CloudFront com AWS WAF. Como atender?
A) Restrição geográfica nativa do CloudFront com os dois países em lista de bloqueio
B) Regra do AWS WAF que combine correspondência geográfica e caminho da URI
C) Roteamento por geolocalização no Route 53 com resposta vazia para os dois países
D) Network ACL com as faixas de IP dos dois países nas sub-redes de origem

## 70 (marque 1)
Após ativar o Core rule set do AWS WAF, uploads legítimos de um editor de textos passaram a ser bloqueados pela regra `CrossSiteScripting_BODY`. A equipe quer manter a proteção no resto do site. Qual é o ajuste mais preciso?
A) Mudar o grupo inteiro para Count até que o editor de textos seja reescrito
B) Criar uma regra de permissão para o IP de cada usuário que utiliza o editor
C) Remover o Core rule set da web ACL e depender da validação feita pela aplicação
D) Mudar essa regra para Count e bloquear pelo rótulo dela fora do caminho do editor

## 71 (marque 1)
Uma web ACL do AWS WAF inspeciona o corpo das requisições em busca de SQL injection. Um teste mostrou que cargas maliciosas colocadas depois do limite de inspeção do corpo passam até a aplicação. A API nunca recebe corpos grandes. O que corrige a falha?
A) Regra de taxa que limite cada IP a cem requisições por minuto na API
B) Regra prioritária que bloqueie corpos acima do limite, com oversize em Match
C) Regra de SQL injection com tratamento de oversize definido como Continue
D) Regra de SQL injection com tratamento de oversize definido como No match

## 72 (marque 1)
Uma web ACL tem, nesta ordem: regra 1, que permite requisições com um cabeçalho de parceiro; regra 2, com o grupo gerenciado de SQL injection. Um invasor que copiou o cabeçalho injetou SQL com sucesso. Por que o WAF não bloqueou?
A) O AWS WAF não inspeciona requisições que tragam cabeçalhos personalizados
B) A web ACL usa ação padrão Allow, que prevalece sobre as demais regras
C) A ação Allow encerra a avaliação, e a regra 2 nem chegou a ser analisada
D) O grupo gerenciado de SQL injection só atua quando é a primeira regra

## 73 (marque 1)
Um jogo usa UDP em instâncias EC2 atrás de um Network Load Balancer com IPs elásticos. A empresa sofre ataques de reflexão UDP e quer mitigação reforçada para esse protocolo, visibilidade dos ataques e apoio especializado. O que adotar?
A) Shield Standard com regras próprias para cada ataque de reflexão
B) AWS WAF com regra baseada em taxa associada ao load balancer
C) CloudFront com cache desativado na frente do load balancer
D) Shield Advanced com proteção nos IPs elásticos do load balancer

## 74 (marque 1)
Uma página em `https://app.exemplo.com` busca um JSON em um bucket S3 por `fetch`. O objeto abre no navegador quando acessado direto, mas a chamada da página falha com erro de CORS. O acesso deve servir apenas a esse site. O que fazer?
A) Incluir no CORS do bucket a origem `*` e todos os métodos aceitos pelo S3
B) Desativar o Block Public Access do bucket e tornar os objetos públicos
C) Incluir no CORS do bucket a origem `https://app.exemplo.com` e o método GET
D) Incluir na política do bucket uma condição `aws:Referer` com o endereço do site

## 75 (marque 1)
O CORS de um bucket S3 está correto, mas ao servir os arquivos pelo CloudFront o erro de CORS aparece de forma intermitente: funciona para uns usuários e falha para outros. Qual é a causa mais provável e a correção?
A) O cache ignora o cabeçalho `Origin`; encaminhá-lo e incluí-lo na chave de cache
B) O certificado da distribuição expirou em parte das bordas; emitir outro no ACM
C) O bucket está em outra região; replicá-lo para a região de cada usuário
D) O AWS WAF bloqueia o método OPTIONS; remover a web ACL da distribuição

## 76 (marque 1)
Uma frota de sensores usa uma única política do AWS IoT Core que permite `iot:*` em todos os recursos. Um sensor clonado passou a publicar nos tópicos dos outros. Cada sensor se conecta com seu nome de thing como client ID. Como restringir sem criar uma política por sensor?
A) Usar `${iot:Connection.Thing.ThingName}` nos recursos de conexão e de tópico
B) Usar uma role do IAM com uma chave de acesso gravada em cada sensor da frota
C) Usar o mesmo certificado em toda a frota e filtrar os tópicos no aplicativo
D) Usar uma regra do AWS IoT que descarte as mensagens com client ID repetido

## 77 (marque 2)
Uma empresa usa firewalls de borda de outro fornecedor e quer levar os eventos deles ao Amazon Security Lake, para consultá-los junto com os logs da AWS. O que é exigido para essa fonte personalizada? (Escolha duas.)
A) Substituir os firewalls por AWS Network Firewall antes de iniciar a coleta
B) Gravar os dados em Apache Parquet, no local do S3 definido para a fonte
C) Converter os eventos para o formato ASFF e importá-los no Security Hub CSPM
D) Enviar os eventos ao CloudTrail como eventos de gerenciamento da conta
E) Converter os eventos para uma classe do Open Cybersecurity Schema Framework

## 78 (marque 1)
Uma empresa já usa regras de um fornecedor de segurança em outra nuvem e quer aplicar regras gerenciadas do mesmo fornecedor nas suas web ACLs do AWS WAF, com atualização feita por ele. Qual é o caminho?
A) Pedir ao time de resposta do Shield que instale as regras do fornecedor
B) Copiar as assinaturas do fornecedor para um conjunto próprio de padrões regex
C) Assinar o grupo de regras do fornecedor no AWS Marketplace e incluí-lo na web ACL
D) Importar as regras no AWS Network Firewall e associá-lo ao load balancer

## 79 (marque 1)
Uma API de consulta exposta à internet recebe muitos acessos de redes Tor, VPNs comerciais e provedores de hospedagem, quase todos abusivos. A empresa quer reduzir esse tráfego com regras prontas do AWS WAF. Qual grupo gerenciado escolher?
A) Anonymous IP list
B) Admin protection
C) PHP application
D) Known bad inputs

## 80 (marque 1)
Um site de ingressos quer dificultar robôs na página de busca sem atrapalhar pessoas. A verificação deve ocorrer em segundo plano, no navegador, sem enigma visível. Qual ação de regra do AWS WAF usar?
A) Challenge
B) CAPTCHA
C) Count
D) Block

## 81 (marque 2)
Uma empresa define a proteção de borda de uma aplicação HTTP global. As ameaças previstas são DDoS nas camadas 3 e 4 e exploração do OWASP Top 10. Quais escolhas tratam cada ameaça com serviços gerenciados na borda? (Escolha duas.)
A) Colocar o Amazon Inspector na frente da aplicação para filtrar ataques
B) Associar à distribuição uma web ACL com grupos de regras gerenciados
C) Abrir a origem para a internet e confiar em network ACLs por endereço
D) Entregar a aplicação pelo CloudFront, que já conta com o Shield Standard
E) Ativar o Amazon GuardDuty para bloquear requisições HTTP maliciosas

## 82 (marque 1)
Uma equipe vai ativar pela primeira vez vários grupos de regras gerenciados em um site de vendas em produção. O maior receio é bloquear clientes. Como introduzir as regras com menor risco?
A) Ativar em um ambiente de teste vazio e copiar a configuração para produção
B) Ativar em modo Block fora do horário comercial e reverter se houver queixas
C) Ativar em modo Block apenas na metade das regras de cada grupo gerenciado
D) Ativar em modo Count, analisar os logs e só depois passar para bloqueio

## 83 (marque 1)
Uma empresa quer que toda AMI base saia com configurações reforçadas, seja testada, refeita quando houver patches e distribuída a 30 contas, sem montar um pipeline próprio. Qual serviço atende?
A) AWS CodeBuild, com scripts de shell que criem e copiem as imagens
B) AWS Backup, com um plano que copie AMIs entre as contas da organização
C) EC2 Image Builder, com componentes de hardening, testes e distribuição
D) AWS Service Catalog, com um produto que publique a AMI aprovada

## 84 (marque 1)
O time de segurança quer impedir que instâncias sejam lançadas a partir de AMIs públicas de editores desconhecidos em todas as contas, aceitando só imagens da própria organização e da Amazon. Qual controle foi criado para isso?
A) Allowed AMIs, configurado por política declarativa do EC2
B) Amazon Inspector, com varredura das AMIs públicas mais usadas
C) Block public access for AMIs, ativado em cada conta e região
D) Regra `approved-amis-by-id` do AWS Config em todas as contas

## 85 (marque 2)
Uma imagem de contêiner de produção usa um sistema completo como base, roda como root e tem centenas de pacotes com vulnerabilidades. Quais mudanças mais reduzem a superfície de ataque? (Escolha duas.)
A) Usar build em etapas e uma imagem final mínima, só com o necessário à execução
B) Guardar a imagem em um repositório público para que a comunidade a revise
C) Definir um usuário sem privilégios e um sistema de arquivos raiz somente leitura
D) Marcar a imagem como `latest` para que as tarefas usem sempre a mais recente
E) Aumentar o limite de memória da tarefa para que o processo não seja reiniciado

## 86 (marque 1)
Tarefas do Amazon ECS no Fargate falham ao iniciar com erro de acesso negado ao buscar um segredo do Secrets Manager declarado no campo `secrets` da task definition. A aplicação em si não chama o Secrets Manager. Onde conceder a permissão?
A) Na role de execução da tarefa (task execution role)
B) No perfil de instância associado ao cluster do ECS
C) Na role da tarefa (task role) usada pela aplicação
D) Na role vinculada ao serviço do Amazon ECS (SLR)

## 87 (marque 1)
Tarefas do Amazon ECS em instâncias EC2, no modo de rede `awsvpc`, têm suas próprias task roles. Um teste mostrou que um contêiner consegue obter também as credenciais da role da instância. Como impedir?
A) Remover a task role para que as tarefas não recebam credenciais
B) Ativar a criptografia do volume de dados do Docker nas instâncias
C) Ativar `ECS_AWSVPC_BLOCK_IMDS` no agente do ECS das instâncias
D) Mover as tarefas do modo `awsvpc` para o modo de rede `host`

## 88 (marque 1)
Uma empresa vai exigir o IMDSv2 em todas as instâncias novas e já sabe que alguns contêineres em EC2, na rede bridge do Docker, precisam obter o token de metadados. Após exigir o token, esses contêineres passaram a falhar. Qual é a causa provável?
A) O token do IMDSv2 dura um segundo; renová-lo antes de cada requisição
B) O grupo de segurança não libera `169.254.169.254`; criar a regra de saída
C) O IMDSv2 não funciona em contêineres; voltar a aceitar o IMDSv1 na conta
D) O limite de saltos da resposta é 1; aumentá-lo para 2 nessas instâncias

## 89 (marque 1)
Imagens no Amazon ECR são verificadas só no push. Uma vulnerabilidade divulgada semanas depois passou despercebida em uma imagem em uso. A equipe quer nova avaliação automática quando surgirem CVEs e cobertura de pacotes de linguagem. O que configurar?
A) Política de ciclo de vida que apague imagens com mais de sete dias
B) Tag immutability no repositório para impedir a troca das imagens
C) Enhanced scanning do ECR com varredura contínua do Amazon Inspector
D) Basic scanning do ECR com verificação manual repetida toda semana

## 90 (marque 1)
O Amazon Inspector já aponta dependências vulneráveis em funções Lambda. A equipe também quer achar falhas no código próprio, como injeção e credenciais fixas, sem mudar a implantação. O que fazer?
A) Ativar no GuardDuty a proteção do Lambda em todas as contas
B) Ativar o Lambda Insights do CloudWatch nas funções da conta
C) Ativar no Inspector a varredura de código do Lambda, além da padrão
D) Ativar o rastreamento do AWS X-Ray em cada uma das funções

## 91 (marque 1)
Uma empresa usa o Amazon Inspector e descobriu que 60 instâncias sem SSM Agent não aparecem nos resultados de vulnerabilidades. Elas usam volumes EBS e sistemas suportados, e não podem receber agente agora. O que fazer?
A) Mudar o modo de varredura do EC2 para o baseado em agente
B) Mudar o modo de varredura do EC2 para o híbrido
C) Ativar o Default Host Management Configuration
D) Ativar a inspeção profunda com caminhos adicionais

## 92 (marque 1)
Uma equipe roda tarefas do Amazon ECS no Fargate e quer detectar comportamento malicioso dentro dos contêineres, como execução de mineradores e shells reversos, sem alterar as imagens. Qual solução atende?
A) Container Insights com observabilidade aprimorada ativa no cluster do ECS
B) GuardDuty Runtime Monitoring com gerenciamento automático do agente no Fargate
C) Amazon Inspector com varredura contínua das imagens guardadas no Amazon ECR
D) AWS Config com regras que avaliem as task definitions a cada nova revisão

## 93 (marque 1)
A política exige que servidores Linux recebam patches de segurança críticos sete dias após o lançamento, enquanto os demais patches só entram com aprovação manual. Como implementar no Systems Manager Patch Manager?
A) Baseline personalizada com regra de aprovação automática em sete dias para críticos
B) Baseline padrão da AWS com janela de manutenção marcada para cada sete dias
C) Regra do AWS Config que marque como não conforme o servidor sem patch há sete dias
D) Associação do State Manager que execute a atualização de todos os pacotes por semana

## 94 (marque 1)
Uma organização com 80 contas e quatro regiões quer uma única configuração de aplicação de patches, com agenda de verificação e de instalação, válida também para contas novas. O que oferece isso com menor esforço?
A) Run Command executado pela conta de gerenciamento contra todas as instâncias
B) Pipeline do EC2 Image Builder executado em cada uma das contas
C) Janela de manutenção criada em cada conta e região por um script agendado
D) Patch policy criada no Quick Setup do Systems Manager para a organização

## 95 (marque 2)
Depois da janela mensal de patches, a equipe declara os servidores corrigidos com base apenas no comando ter terminado. Um servidor seguia vulnerável, pois faltava reiniciá-lo. Quais práticas dão validação contínua? (Escolha duas.)
A) Consultar a conformidade do Patch Manager, incluindo o estado de reinício pendente
B) Conferir se os findings do Amazon Inspector foram encerrados após a instalação
C) Guardar no S3 a saída do comando e arquivá-la por um ano para auditoria
D) Executar o mesmo comando de instalação duas vezes na mesma janela
E) Aumentar a duração da janela de manutenção para o dobro do tempo atual

## 96 (marque 1)
Uma frota sem estado em um grupo do Auto Scaling usa imagens imutáveis, e ninguém altera servidores em execução. Saiu uma correção crítica do sistema operacional. Qual é a forma adequada de aplicá-la?
A) Entrar em cada instância pelo Session Manager e atualizar os pacotes à mão
B) Aplicar o patch com Run Command nas instâncias e manter o mesmo launch template atual
C) Gerar uma AMI corrigida, atualizar o launch template e fazer um instance refresh
D) Reiniciar as instâncias em sequência para que carreguem a versão corrigida

## 97 (marque 1)
Instâncias em sub-redes sem rota para a internet têm o SSM Agent ativo e o perfil de instância correto, mas não aparecem no Session Manager. O que falta para o acesso funcionar de forma privada?
A) Endpoints de interface `ssm` e `ssmmessages` na porta 443
B) Regra de entrada na porta 22 a partir da rede dos administradores
C) Um endpoint de gateway do Amazon S3 na tabela de rotas da sub-rede
D) Um gateway de internet com IP público em cada uma das instâncias

## 98 (marque 1)
Auditores exigem que toda sessão administrativa em servidores EC2 seja gravada, com a saída dos comandos retida e cifrada, e que nenhuma porta de entrada fique aberta. O que implementar?
A) EC2 Serial Console com acesso habilitado na conta e senhas locais fortes
B) EC2 Instance Connect com chave temporária e trilha do CloudTrail habilitada
C) Session Manager com registro da sessão em S3 ou CloudWatch Logs e chave do KMS
D) Bastion host com SSH liberado só para o IP da empresa e histórico do shell

## 99 (marque 1)
Desenvolvedores precisam conectar por SSH, com o cliente que já usam, a instâncias só com IP privado e sem SSM Agent. A empresa não quer bastion, VPN nem IP público, e pretende controlar o acesso pelo IAM. O que usar?
A) EC2 Instance Connect Endpoint na VPC
B) Session Manager com documento de SSH
C) Network Load Balancer voltado à internet
D) NAT gateway em uma sub-rede pública

## 100 (marque 1)
Uma empresa quer que toda instância EC2 da conta seja gerenciada pelo Systems Manager, mesmo quando a equipe esquece de anexar um perfil de instância. As instâncias têm um SSM Agent recente e exigem IMDSv2. O que ativar?
A) Ativação híbrida do Systems Manager para cada instância
B) Default Host Management Configuration no Systems Manager
C) Perfil de instância padrão definido nas configurações da VPC
D) SCP que permita `ssm:UpdateInstanceInformation` a todos

## 101 (marque 1)
Um DBA precisa acessar, da própria estação, um Amazon RDS em sub-rede privada. Já existe uma instância gerenciada pelo Systems Manager que alcança o banco. A política proíbe abrir portas de entrada. Como conceder o acesso?
A) Sessão de encaminhamento de porta para host remoto pelo Session Manager
B) Opção de acesso público no RDS com regra só para o IP do DBA
C) Run Command com o cliente do banco executado a cada consulta
D) Peering entre a VPC do banco e a rede doméstica do DBA

## 102 (marque 1)
Uma empresa hospeda código no GitHub e quer analisar código próprio, dependências e infraestrutura como código, com retorno nas pull requests e findings centralizados junto aos demais achados de vulnerabilidade da AWS. O que usar?
A) Amazon Inspector com o recurso Code Security integrado ao repositório
B) Amazon CodeGuru Profiler com o agente instalado na aplicação em produção
C) AWS CloudFormation Guard com regras executadas pelos desenvolvedores
D) Amazon Macie com um job de descoberta sobre os artefatos de build

## 103 (marque 1)
Um pipeline deve impedir que imagens de contêiner com vulnerabilidades críticas cheguem ao registro. A verificação precisa acontecer no build, antes do push, usando a base de vulnerabilidades do Amazon Inspector. Como fazer?
A) Ativar a varredura no push do Amazon ECR e consultar os findings no dia seguinte
B) Exigir a revisão manual do Dockerfile por um segundo desenvolvedor antes do merge
C) Gerar o SBOM da imagem no build, enviá-lo à Inspector Scan API e falhar se houver críticos
D) Configurar uma regra de ciclo de vida do ECR que apague todas as imagens com findings críticos

## 104 (marque 1)
As imagens de uma empresa já são assinadas com o AWS Signer ao chegar ao Amazon ECR. Mesmo assim, um teste conseguiu criar no Amazon EKS um pod com uma imagem sem assinatura, vinda de outro registro. O que falta para o cluster recusar esse pod?
A) Controlador de admissão que verifique a assinatura e o perfil confiável
B) Tags imutáveis em todos os repositórios do ECR que servem ao cluster
C) Nova assinatura das imagens com um perfil de validade mais longa
D) Varredura contínua do Amazon Inspector nas imagens usadas no cluster

## 105 (marque 1)
Um auditor pede relatório periódico que mostre se o sistema operacional das instâncias EC2 segue o CIS Benchmark, com cada verificação aprovada ou reprovada. As instâncias são gerenciadas pelo Systems Manager e a empresa já usa o Amazon Inspector. O que configurar?
A) Uma configuração de CIS scan no Inspector, com agenda, nível e alvos por tag
B) A varredura de pacotes do Inspector, com exportação mensal dos findings para o S3
C) O padrão CIS AWS Foundations no Security Hub CSPM, em todas as contas da empresa
D) O inventário do Systems Manager, com sincronização dos dados para um bucket do S3

## 106 (marque 1)
Um chatbot com RAG no Amazon Bedrock usa Guardrails com o filtro de prompt attack. Os usuários injetam instruções e o filtro não reage como esperado, pois as instruções do sistema e a entrada do usuário vão misturadas em um único texto. O que corrigir?
A) Aumentar a temperatura do modelo usado nas respostas
B) Marcar com tags de entrada o trecho que vem do usuário
C) Repetir as instruções do sistema ao final de cada prompt
D) Trocar o filtro por uma lista de palavras proibidas

## 107 (marque 2)
Um agente de IA consegue consultar pedidos e também tem uma ferramenta que executa qualquer comando SQL com credencial administrativa. Um prompt malicioso o levou a apagar registros. Quais controles tratam o risco de agência excessiva? (Escolha duas.)
A) Trocar a ferramenta genérica por funções específicas com role de menor privilégio
B) Escrever no prompt de sistema que o agente nunca deve apagar registros
C) Exigir confirmação humana antes de operações que alterem ou apaguem dados
D) Aumentar o limite de tokens para que o agente explique melhor suas decisões
E) Usar um modelo maior, treinado para seguir as instruções com mais precisão

## 108 (marque 1)
Um assistente resume páginas enviadas por clientes. Um texto oculto em uma página fez o modelo incluir na resposta um script, que o portal exibiu e o navegador executou. Qual correção trata a falha no ponto certo?
A) Cifrar as páginas enviadas com uma chave do KMS antes de resumi-las
B) Aumentar o tamanho do contexto do modelo para que ele perceba o texto oculto
C) Tratar a saída do modelo como não confiável e codificá-la antes de exibir
D) Exigir que os clientes autentiquem com MFA antes de enviar uma página

## 109 (marque 1)
Um call center usa um modelo auto-hospedado no Amazon EKS, fora do Bedrock, e precisa mascarar CPF e telefone nas respostas antes de mostrá-las. A empresa quer usar os filtros do Amazon Bedrock Guardrails. É possível?
A) Não, os guardrails só funcionam durante a invocação de modelos do Bedrock
B) Sim, chamando a API `ApplyGuardrail` com o texto e um filtro de dados sensíveis
C) Sim, mas só após importar o modelo para o Bedrock e invocá-lo por lá
D) Não, os guardrails só bloqueiam a resposta inteira, sem mascarar trechos

## 110 (marque 2)
Uma API pública que chama um modelo no Amazon Bedrock teve a conta multiplicada por dez: poucos clientes enviavam prompts enormes, em alta frequência. Quais controles limitam esse consumo descontrolado? (Escolha duas.)
A) Limite no tamanho da entrada e no máximo de tokens de saída por requisição
B) Limite de taxa por cliente na borda, com AWS WAF ou planos de uso do API Gateway
C) Filtro de tópicos negados no guardrail, com os assuntos fora do negócio
D) Verificação de fundamentação contextual nas respostas geradas pelo modelo
E) Criptografia dos prompts com chave gerenciada pelo cliente em cada chamada

## 111 (marque 1)
Várias equipes chamam modelos do Amazon Bedrock em 20 contas, e algumas esquecem de informar o guardrail corporativo. A segurança quer que ele seja aplicado a toda invocação, sem mudar as aplicações. O que usar?
A) Política do Amazon Bedrock no AWS Organizations com o guardrail obrigatório
B) Biblioteca interna que acrescente o guardrail às chamadas de cada equipe
C) SCP que negue a invocação quando o guardrail não for informado na chamada
D) Regra do AWS Config que verifique se cada conta tem um guardrail criado

## 112 (marque 1)
Um assistente jurídico com RAG às vezes inventa cláusulas que não estão nos contratos recuperados. A empresa quer bloquear respostas não sustentadas pelas fontes, usando recursos do Amazon Bedrock. O que configurar?
A) Contextual grounding check no guardrail, com limiar definido
B) Filtro de palavras do guardrail, com os termos dos contratos
C) Registro de invocações do modelo, com envio ao Amazon S3
D) Filtro de conteúdo do guardrail, com força máxima em tudo

## 113 (marque 1)
Uma função Lambda recebe acesso negado ao ler uma tabela do DynamoDB. O desenvolvedor já adicionou uma política baseada em recurso na função, permitindo `dynamodb:GetItem`, sem resultado. Qual é a correção?
A) Conceder `lambda:InvokeFunction` ao DynamoDB na política da função
B) Conceder `iam:PassRole` à própria função na política dela
C) Conceder `dynamodb:GetItem` na role de execução da função
D) Conceder `dynamodb:GetItem` ao usuário que publicou a função

## 114 (marque 1)
Uma arquitetura de três camadas usa Auto Scaling na camada de aplicação, e os IPs mudam sempre. O banco deve aceitar conexões na porta 5432 apenas dessas instâncias, sem atualizar regras a cada mudança. Como configurar?
A) Regra de entrada no grupo do banco com o bloco CIDR de toda a VPC como origem
B) Regra de entrada no grupo do banco com origem no grupo de segurança da aplicação
C) Network ACL na sub-rede do banco com uma regra para cada instância da aplicação
D) Função Lambda que atualize no grupo do banco os IPs a cada evento de escala

## 115 (marque 1)
Uma equipe endureceu a network ACL da sub-rede web: entrada permitida em 443 e saída permitida só em 443. O grupo de segurança não mudou. Os usuários da internet deixaram de conseguir abrir o site. Qual é a causa?
A) Falta liberar na saída as portas efêmeras usadas pelos clientes
B) Falta criar no grupo de segurança a regra de saída para a resposta
C) Falta liberar na saída a porta 80 para redirecionar os clientes
D) Falta associar a network ACL ao gateway de internet da VPC

## 116 (marque 1)
Nos VPC Flow Logs de uma interface, a requisição que entra na porta 443 aparece como ACCEPT, e a resposta que sai aparece como REJECT. O que esse par de registros indica?
A) Bloqueio da resposta pelo grupo de segurança, sem regra de saída
B) Processo da aplicação parado, sem escutar na porta 443
C) Bloqueio da resposta pela network ACL, que não guarda estado
D) Ausência de rota para a internet na tabela da sub-rede

## 117 (marque 1)
Instâncias em sub-redes privadas podem acessar na internet apenas uma lista de domínios HTTPS aprovados. A regra deve valer para todos os processos, sem agente nem configuração de proxy nas instâncias. O que implementar?
A) AWS Network Firewall no caminho de saída, com lista de domínios permitidos
B) Grupos de segurança com os nomes dos domínios aprovados nas regras de saída
C) Network ACL com os endereços IP atuais de cada um dos domínios aprovados
D) AWS WAF associado ao NAT gateway, com regra que inspecione o cabeçalho Host

## 118 (marque 1)
Um AWS Network Firewall em uma VPC de inspeção filtra tráfego entre VPCs por um Transit Gateway, com anexos em duas zonas. Algumas conexões entre zonas diferentes caem de forma intermitente. Qual é a causa provável e a solução?
A) MTU incompatível; ativar jumbo frames em todas as interfaces das VPCs
B) Roteamento assimétrico; ativar o appliance mode no anexo da VPC de inspeção
C) Falta de capacidade; aumentar o número de endpoints do firewall em cada zona
D) Regras sem ordem estrita; mudar a política para a avaliação em ordem padrão

## 119 (marque 1)
Uma empresa vai inspecionar o tráfego entre 40 VPCs ligadas a um Transit Gateway. Ela não quer criar nem manter uma VPC de inspeção com sub-redes e rotas próprias. Qual opção do AWS Network Firewall reduz esse trabalho?
A) Firewall anexado diretamente ao Transit Gateway
B) Firewall associado a um Network Load Balancer
C) Firewall com um endpoint em cada uma das 40 VPCs
D) Firewall ligado às VPCs por conexões de peering

## 120 (marque 2)
Um AWS Network Firewall filtra a saída por SNI, mas a segurança descobriu malware baixado por HTTPS de um domínio permitido. A empresa controla as instâncias e quer que o firewall inspecione o conteúdo dessas conexões. O que é necessário? (Escolha duas.)
A) Trocar as regras stateful por regras stateless, que leem o conteúdo cifrado
B) Exportar para o firewall a chave privada de cada site externo que é acessado
C) Liberar o protocolo QUIC para que o firewall inspecione também o HTTP/3
D) Associar à política uma configuração de inspeção TLS com um certificado de CA
E) Instalar a CA da empresa como confiável nas instâncias que usam essa saída

## 121 (marque 1)
Uma empresa já usa o AWS Network Firewall e quer bloquear comunicação com infraestrutura maliciosa ativa, como servidores de comando e controle e pools de mineração, usando inteligência da própria AWS, sem manter listas. O que fazer?
A) Adicionar ao GuardDuty uma lista de ameaças com os IPs conhecidos
B) Adicionar à política um grupo próprio com listas públicas de domínios
C) Adicionar ao AWS WAF a lista gerenciada de reputação de IP da Amazon
D) Adicionar à política o grupo gerenciado de active threat defense

## 122 (marque 1)
Instâncias só têm saída liberada para serviços internos por grupos de segurança. Mesmo assim, um malware exfiltrou dados codificados em consultas DNS ao resolvedor padrão da VPC. Qual controle atua exatamente nesse caminho?
A) Network ACL que negue a saída para a porta 53 de qualquer endereço
B) Zona hospedada privada com o mesmo nome do domínio usado no ataque
C) Route 53 Resolver DNS Firewall, com regra avançada para DNS tunneling
D) Grupo de segurança sem regra de saída para a porta 53 em UDP e TCP

## 123 (marque 1)
Um laboratório quer que as instâncias de uma VPC resolvam apenas os domínios de uma lista aprovada; qualquer outro nome deve falhar. As instâncias usam o resolvedor padrão da VPC. Como configurar com menor esforço?
A) DNS Firewall com regra que permita a lista e outra, de menor prioridade, que bloqueie `*`
B) Servidores DNS próprios em duas instâncias, com encaminhamento apenas dos nomes aprovados
C) Arquivo `hosts` distribuído pelo Systems Manager com os endereços dos domínios aprovados
D) DNS Firewall com as listas gerenciadas de malware e de botnet em modo de bloqueio

## 124 (marque 1)
Uma empresa tem uma conexão hospedada (hosted) de 1 Gbps do Direct Connect, fornecida por um parceiro, e usa um Transit Gateway. É preciso cifrar o tráfego do datacenter até a AWS sem passar pela internet. O que implementar?
A) Interface virtual pública do Direct Connect com HTTPS nas aplicações
B) VPN Site-to-Site com IP público pelo provedor de internet do datacenter
C) VPN Site-to-Site com IP privado sobre a transit VIF do Direct Connect
D) MACsec ativado pela empresa na conexão hospedada fornecida pelo parceiro

## 125 (marque 1)
Uma empresa ativou o MACsec em uma conexão dedicada do Direct Connect. Em um teste com a chave errada no roteador, o enlace continuou passando tráfego, só que sem cifra. A norma exige que, sem criptografia, nada trafegue. O que ajustar?
A) Mudar o modo de criptografia da conexão para `should_encrypt`
B) Mudar o modo de criptografia da conexão para `must_encrypt`
C) Substituir a interface virtual privada por uma interface pública
D) Cadastrar mais dois pares de chaves CKN e CAK na mesma conexão

## 126 (marque 1)
Uma empresa precisa ligar redes de outra nuvem pública a várias VPCs em um Transit Gateway, com tráfego cifrado, rotas trocadas dinamicamente e mais banda do que um único túnel oferece. Qual desenho atende?
A) Conexões VPN Site-to-Site no Transit Gateway com BGP e ECMP
B) Conexões VPN Site-to-Site no virtual private gateway de cada VPC
C) AWS Client VPN com um túnel aberto por servidor da outra nuvem
D) Peering entre as VPCs da AWS e as redes virtuais da outra nuvem

## 127 (marque 1)
Uma equipe criou no AWS Verified Access a instância, o provedor de identidade, o grupo e o endpoint de uma aplicação interna. Os usuários autenticam com sucesso, mas todos recebem acesso negado. Nenhuma política foi escrita. Qual é a causa?
A) Sem um provedor de confiança de dispositivos, a autenticação fica incompleta
B) Sem uma política que permita, o Verified Access nega todas as requisições
C) Sem um cliente VPN instalado, a aplicação privada não pode ser alcançada
D) Sem um endereço IP público na aplicação, o endpoint não encaminha o tráfego

## 128 (marque 1)
Um Transit Gateway liga VPCs de produção, desenvolvimento e serviços compartilhados. Produção e desenvolvimento devem alcançar os serviços compartilhados, mas nunca uma à outra. Como segmentar?
A) Peering direto entre produção e desenvolvimento, com as rotas do Transit Gateway removidas
B) Tabelas de rotas separadas no Transit Gateway, propagando só o que cada uma pode alcançar
C) Uma única tabela de rotas no Transit Gateway e tags de ambiente em todos os anexos
D) Uma única tabela de rotas no Transit Gateway e nomes DNS diferentes para cada ambiente

## 129 (marque 1)
Um banco de dados com dados de saúde deve ficar em sub-redes sem caminho de entrada ou saída para a internet, mas ainda precisa gravar exportações no Amazon S3. Como desenhar essas sub-redes?
A) Sem rota padrão, com um endpoint de gateway do S3 na tabela de rotas
B) Com rota padrão para um gateway de internet e sem IP público no banco
C) Sem rota padrão, com cópia manual das exportações por um bastion
D) Com rota padrão para um NAT gateway e network ACL restrita ao S3

## 130 (marque 1)
Uma empresa precisa usar o firewall virtual de um fornecedor, já homologado, para inspecionar todo o tráfego norte-sul das VPCs, de forma transparente, com escala horizontal e preservando os IPs originais. Qual serviço distribui o tráfego aos appliances?
A) Gateway Load Balancer com endpoints nas tabelas de rotas
B) Application Load Balancer com regras por caminho e host
C) Network Load Balancer com destinos do tipo endereço IP
D) Global Accelerator com um grupo de endpoints por região

## 131 (marque 1)
A segurança quer provar que não existe nenhum caminho de rede da internet até os bancos em todas as VPCs de uma conta, e encontrar os que existirem, sem gerar tráfego. Qual ferramenta é a indicada?
A) Network Access Analyzer, com um escopo da internet para os bancos
B) Traffic Mirroring, com cópia dos pacotes enviados às interfaces dos bancos
C) Reachability Analyzer, com uma análise para cada par de recursos
D) VPC Flow Logs, com consulta por conexões aceitas nas portas dos bancos

## 132 (marque 1)
Uma instância da VPC A não consegue conectar na porta 443 de uma instância da VPC B, ligadas por peering. A equipe já revisou várias regras e quer saber qual componente bloqueia o caminho, sem capturar pacotes. O que usar?
A) Amazon Detective com o grafo das duas contas no período
B) Amazon Inspector com a análise de alcance de rede da instância
C) Reachability Analyzer entre as duas instâncias, na porta 443
D) AWS Config com o histórico das duas VPCs nos últimos dias

## 133 (marque 1)
Uma equipe quer saber de forma contínua, sem instalar nada, quais instâncias EC2 têm portas como SSH e RDP alcançáveis da internet, e receber isso com os achados de vulnerabilidade. Qual fonte usar?
A) Métrica `NetworkIn` das instâncias no CloudWatch
B) Findings de port scan emitidos pelo Amazon GuardDuty
C) Findings de network reachability do Amazon Inspector
D) Relatório de credenciais gerado pelo IAM na conta

## 134 (marque 1)
Uma empresa quer impedir, por conta e região, que qualquer VPC receba conexões iniciadas na internet, mesmo que alguém crie um gateway de internet e regras abertas. Atualizações pela internet via NAT gateway devem continuar. O que configurar?
A) Regra do AWS Config que apague os gateways de internet criados
B) S3 Block Public Access ativado no nível de cada conta
C) VPC Block Public Access no modo bidirecional, sem exclusões
D) VPC Block Public Access no modo que bloqueia só a entrada

## 135 (marque 2)
Uma filial tem um roteador com IP público dinâmico e precisa de uma VPN Site-to-Site com a AWS. A política proíbe chaves pré-compartilhadas. Quais itens compõem a solução? (Escolha duas.)
A) Certificado público do ACM instalado no roteador da filial da empresa
B) Certificado privado emitido por uma CA subordinada do AWS Private CA
C) Chave pré-compartilhada guardada no Secrets Manager com rotação mensal
D) Endpoint do AWS Client VPN instalado no lugar do customer gateway
E) Customer gateway criado com o certificado e sem informar endereço IP

## 136 (marque 1)
Uma empresa com 60 contas no AWS Organizations usa o Microsoft Entra ID como diretório corporativo. A equipe quer login único em todas as contas e exige que usuários desativados no Entra ID sejam desativados também do lado da AWS, sem tarefa manual. O que configurar?
A) IAM Identity Center com o Entra ID como fonte de identidade via SAML e usuários criados manualmente no console
B) Um grupo de usuários do Amazon Cognito federado ao Entra ID, com um banco de identidades em cada conta
C) IAM Identity Center com o Entra ID como fonte de identidade via SAML e provisionamento automático por SCIM
D) Um provedor de identidade SAML do IAM em cada uma das contas, com uma função federada por grupo do Entra ID

## 137 (marque 1)
Uma seguradora quer usar o Active Directory local como fonte do IAM Identity Center. A política interna proíbe guardar cópia do diretório na nuvem e a empresa não quer operar controladores de domínio novos. Já existe Direct Connect. Qual opção do AWS Directory Service atende?
A) AWS Managed Microsoft AD com cópia dos usuários do domínio local
B) Simple AD
C) AWS Managed Microsoft AD sem relação de confiança com o domínio local
D) AD Connector

## 138 (marque 1)
Após um ataque de phishing em que códigos TOTP foram capturados em uma página falsa, o CISO quer um segundo fator resistente a esse ataque para os usuários do diretório do IAM Identity Center. Qual mudança atende?
A) Reduzir a duração da sessão do portal de acesso para uma hora em toda a organização
B) Trocar a exigência de MFA do modo por contexto para a solicitação em todo login, mantendo o TOTP
C) Permitir apenas chaves de segurança e autenticadores integrados FIDO2 como tipos de MFA
D) Obrigar o cadastro de dois aplicativos autenticadores diferentes por usuário

## 139 (marque 1)
Uma empresa usa o Okta como fonte de identidade externa do IAM Identity Center. O auditor exige MFA em todo acesso às contas AWS. O administrador procura a opção de MFA no Identity Center e não consegue aplicá-la a esses usuários. O que fazer?
A) Criar usuários do IAM com MFA para cada pessoa e mantê-los em paralelo ao login federado
B) Configurar a exigência de MFA no próprio Okta, para o aplicativo que representa a AWS
C) Trocar a sincronização SCIM por criação manual de usuários, o que libera o MFA nativo
D) Registrar dispositivos MFA do IAM nas funções com prefixo `AWSReservedSSO_`

## 140 (marque 2)
Um aplicativo móvel de fotos precisa cadastrar usuários com e-mail e senha e, depois do login, enviar imagens direto ao Amazon S3 com credenciais temporárias da AWS, sem servidor intermediário. Quais componentes do Amazon Cognito cumprem cada papel? Escolha duas.
A) O access token do user pool enviado diretamente ao S3 no cabeçalho de autorização
B) Um servidor de recursos com escopos personalizados para gerar as chaves de acesso do S3
C) Um gatilho Lambda de pré-cadastro que devolve chaves de um usuário do IAM ao aplicativo
D) Um banco de identidades (identity pool) para trocar o token por credenciais de uma função do IAM
E) Um grupo de usuários (user pool) para cadastrar, autenticar e emitir os tokens JWT

## 141 (marque 1)
Um parceiro mantém um serviço em lote, sem usuário humano, que chama uma API da empresa protegida por um user pool do Amazon Cognito. O serviço deve receber somente permissão de leitura de pedidos. Qual configuração usar?
A) Um app client com segredo, o fluxo client credentials e um escopo personalizado de leitura
B) Um app client público com authorization code e PKCE, usando um escopo personalizado de leitura
C) Um usuário do user pool para o parceiro, com senha fixa guardada no serviço em lote
D) O fluxo implicit com um escopo personalizado de leitura e renovação do token a cada execução

## 142 (marque 1)
Um e-commerce com user pool do Amazon Cognito no plano Essentials quer bloquear o login com senhas que apareceram em vazamentos públicos e exigir MFA quando o acesso parecer arriscado. A equipe não quer escrever código de detecção. O que fazer?
A) Manter o plano Essentials e exigir senhas de 16 caracteres, com troca a cada 60 dias e histórico de senhas
B) Mudar o user pool para o plano Plus e ativar a proteção contra ameaças em modo de aplicação
C) Manter o plano Essentials e associar um web ACL do AWS WAF ao user pool
D) Mudar o user pool para o plano Lite e exigir MFA por SMS para todos

## 143 (marque 1)
Uma aplicação de página única (SPA) em JavaScript usa a página de login do Amazon Cognito com o fluxo implicit. A revisão de segurança pede que tokens não apareçam na URL de retorno e que nenhum segredo fique no navegador. Qual fluxo adotar?
A) Authorization code com o segredo do app client embutido no JavaScript
B) Authorization code com PKCE em um app client público
C) Client credentials com um app client dedicado para a SPA
D) Implicit com tokens de cinco minutos e renovação frequente

## 144 (marque 1)
Uma empresa vai aposentar um banco de dados próprio de usuários e passar para o Amazon Cognito. As senhas estão em um formato de hash antigo, e o negócio não aceita forçar 2 milhões de clientes a redefinir a senha. Qual abordagem usar?
A) Uma importação por arquivo CSV com os hashes na coluna de senha
B) Uma chamada a `AdminCreateUser` por cliente, com senha temporária enviada por e-mail
C) Um gatilho Lambda de pré-geração de token que copia o hash para um atributo personalizado
D) Um gatilho Lambda de migração de usuário que valida a senha no banco antigo no primeiro login

## 145 (marque 1)
Servidores Linux em um data center próprio usam chaves de acesso do IAM para gravar no Amazon S3. A empresa já tem uma autoridade certificadora interna que emite certificados X.509 para todos eles. A meta é eliminar as chaves com pouca mudança nas aplicações. O que usar?
A) AWS Secrets Manager, com rotação automática das chaves de acesso a cada 30 dias
B) Amazon Cognito, com um banco de identidades que aceite acesso de visitantes não autenticados
C) IAM Identity Center, com um usuário por servidor e login periódico pela AWS CLI
D) IAM Roles Anywhere, com a autoridade certificadora interna registrada como âncora de confiança

## 146 (marque 1)
Um servidor local que usa o IAM Roles Anywhere foi furtado. O certificado dele vale por mais oito meses e foi emitido pela CA interna registrada como âncora de confiança. Outros 200 servidores usam a mesma âncora e não podem parar. Como impedir novas credenciais só para o servidor furtado?
A) Reduzir para 15 minutos a duração da sessão no perfil do Roles Anywhere
B) Revogar o certificado na CA e aguardar a consulta por OCSP que o Roles Anywhere faz a cada pedido
C) Revogar o certificado na CA e importar a lista de certificados revogados (CRL) no Roles Anywhere
D) Desativar a âncora de confiança e criar outra com a mesma CA

## 147 (marque 1)
Pipelines do GitHub Actions implantam em uma conta AWS com chaves de acesso guardadas como segredo do repositório. O time de segurança quer credenciais temporárias, sem armazenar segredo algum da AWS no GitHub. O que implementar?
A) Um provedor SAML do IAM para o GitHub e uma função cuja confiança verifique o público `SAML:aud`
B) Um provedor OIDC do IAM para o GitHub e uma função cuja confiança verifique o repositório na declaração `sub`
C) Uma função de implantação que confie na conta da AWS do GitHub, protegida por ID externo guardado no repositório
D) Um usuário do IAM que assume a função de implantação, com a chave de acesso trocada toda semana

## 148 (marque 1)
Uma empresa cria clusters novos do Amazon EKS, com nós no Amazon EC2, quase toda semana. Hoje cada cluster exige um provedor OIDC no IAM e ajustes na política de confiança de dezenas de funções. Como dar funções do IAM aos pods reaproveitando as mesmas funções, sem mexer na confiança a cada cluster?
A) Colocar as permissões na função dos nós, compartilhada por todos os pods
B) Manter IRSA e usar curinga no emissor OIDC da política de confiança
C) Guardar chaves de acesso em Secrets do Kubernetes, replicados entre os clusters
D) Adotar o EKS Pod Identity, com funções que confiam no serviço `pods.eks.amazonaws.com`

## 149 (marque 1)
Uma aplicação em instâncias do Amazon EC2 conecta a um Amazon RDS for PostgreSQL com usuário e senha em arquivo de configuração. A equipe quer eliminar a senha e autenticar com a função da instância. Qual solução atende?
A) Política baseada em recurso na instância do RDS que permite a conexão do ARN da função da instância
B) AWS Secrets Manager, com rotação automática da senha do banco de dados a cada sete dias
C) Autenticação de banco de dados do IAM, com token de 15 minutos gerado a partir da função
D) Grupo de segurança do RDS que aceita conexões só do grupo de segurança da aplicação

## 150 (marque 1)
Funções do AWS Lambda chamam a API de um fornecedor SaaS que aceita tokens OIDC. Hoje a chave da API fica no AWS Secrets Manager. A empresa quer provar a identidade da função ao fornecedor sem guardar segredo de longa duração. Qual recurso usar?
A) A chamada `AssumeRoleWithWebIdentity`, enviando ao fornecedor as credenciais obtidas do STS
B) Um banco de identidades do Cognito que emita chaves temporárias para o fornecedor
C) Um provedor de identidade OIDC no IAM que aponte para o endereço do fornecedor
D) A federação de identidade de saída do IAM, pedindo um JWT com `sts:GetWebIdentityToken`

## 151 (marque 1)
Administradores assumem uma função privilegiada pela AWS CLI a partir de usuários do IAM. A função só pode ser assumida por quem usou MFA nas últimas duas horas. Onde e como impor isso?
A) Na política de confiança da função, com condição em `aws:MultiFactorAuthAge` menor que 7200
B) Na política de permissões da função, com condição em `aws:MultiFactorAuthAge` menor que 7200
C) Na política de senhas da conta, com expiração e exigência de MFA para a CLI
D) Na duração máxima de sessão da função, fixada em duas horas

## 152 (marque 1)
Um portal interno já autentica funcionários em um diretório legado que não fala SAML nem OIDC. A empresa quer que, ao clicar em um link do portal, a pessoa abra o console da AWS com permissões da sua área, sem criar usuários do IAM. Como o portal deve funcionar?
A) Gerar uma URL pré-assinada do Amazon S3 que aponte para a página inicial do console
B) Chamar `AssumeRoleWithSAML` com o nome da pessoa e redirecionar para a página inicial do console
C) Assumir uma função por área com `AssumeRole` e trocar as credenciais por um token de login no endpoint de federação
D) Criar um perfil de login temporário no IAM para cada clique e apagá-lo ao final do dia

## 153 (marque 1)
Um site permite que visitantes sem conta na AWS enviem um currículo em PDF direto do navegador para o Amazon S3. O envio deve expirar em minutos e o próprio S3 deve recusar arquivos maiores que 5 MB. O que o servidor deve gerar?
A) Um formulário POST pré-assinado com a condição `content-length-range`
B) Uma URL PUT pré-assinada com validade de cinco minutos e nome de objeto fixo
C) Uma URL GET pré-assinada com validade de cinco minutos e tipo de conteúdo PDF
D) Uma política de bucket que permita `s3:PutObject` a todos, com condição no endereço do site em `aws:Referer`

## 154 (marque 1)
Uma aplicação em instâncias do Amazon EC2 gera URLs pré-assinadas do Amazon S3 com validade de sete dias. Os clientes reclamam que os links param de funcionar depois de algumas horas. Qual é a causa?
A) A URL pré-assinada só aceita um número limitado de acessos por objeto do bucket
B) As credenciais temporárias da função da instância expiram antes da URL
C) O bucket tem uma regra de ciclo de vida que muda a classe dos objetos
D) O limite de validade de uma URL pré-assinada feita pelo SDK é de 12 horas

## 155 (marque 1)
Vários sistemas geram URLs pré-assinadas para o mesmo bucket do Amazon S3, alguns com validade de dias. A segurança quer garantir, em um único ponto, que nenhuma URL seja aceita mais de 10 minutos após a assinatura, sem alterar os sistemas. O que fazer?
A) Negar na política do bucket as requisições em que `s3:signatureAge` passe de 600000 milissegundos
B) Negar na política do bucket as requisições em que `aws:TokenIssueTime` tenha mais de 10 minutos
C) Ativar o Block Public Access no bucket e na conta
D) Reduzir para 10 minutos a duração máxima de sessão das funções que assinam as URLs

## 156 (marque 1)
Um job assume a função A e, com as credenciais dela, assume a função B em outra conta. A duração máxima de sessão da função B é de 12 horas, mas a chamada com `DurationSeconds` de 14400 falha. Qual é a explicação?
A) O acesso entre contas limita a sessão a no máximo uma hora
B) O encadeamento de funções limita a sessão a no máximo uma hora
C) A função B precisa de uma política de sessão que autorize mais de uma hora
D) A função A precisa ter a mesma duração máxima de sessão da função B

## 157 (marque 1)
Trinta usuários do IAM assumem a mesma função de suporte, sem encadear outras. Cada um digita o nome de sessão que quiser, e os registros mostram valores como "teste". A equipe quer que o nome da sessão seja sempre o nome do usuário do IAM que a abriu, com uma única política. O que fazer?
A) Criar uma função de suporte para cada usuário, com o nome dele no nome da função
B) Exigir nas permissões da função que `aws:userid` seja igual a `${aws:username}`
C) Exigir na confiança da função que `sts:RoleSessionName` seja igual a `${aws:username}`
D) Exigir na confiança da função que `sts:ExternalId` seja igual a `${aws:username}`

## 158 (marque 1)
Um intermediário de identidade assume a função Hub passando a tag de sessão `equipe=pagamentos`. Quando a sessão assume a função Dados em outra conta, a política baseada em `aws:PrincipalTag/equipe` nega o acesso porque a tag não chegou. Qual correção mantém o valor original até a função Dados?
A) Marcar `equipe` como chave transitiva ao assumir a função Hub
B) Remover `sts:TagSession` da política de confiança da função Dados
C) Aumentar a duração máxima de sessão da função Hub na primeira conta
D) Aplicar a tag `equipe=pagamentos` diretamente na função Dados da outra conta

## 159 (marque 1)
Uma empresa contratou uma plataforma SaaS de monitoramento que atende milhares de clientes a partir da mesma conta AWS. A plataforma pede uma função na conta da empresa. Como evitar que outro cliente da plataforma a induza a acessar os recursos da empresa?
A) Dar à função um nome longo e aleatório, informado só à plataforma por canal criptografado
B) Criar um usuário do IAM com chave de acesso para a plataforma, restrito pelo IP de origem dela
C) Exigir em `sts:ExternalId`, na confiança da função, o valor único gerado pela plataforma para a empresa
D) Exigir em `aws:PrincipalOrgID`, na confiança da função, o ID da organização da própria empresa

## 160 (marque 2)
Uma empresa ativou uma região que vem desabilitada por padrão. Um sistema antigo obtém credenciais no endpoint global do AWS STS e recebe erro de token inválido ao chamar serviços nessa região. Nas regiões padrão ele funciona. Quais ações, cada uma suficiente, resolvem? Escolha duas.
A) Alterar a conta para que o endpoint global emita tokens da versão 2
B) Criar uma cópia da função do IAM na nova região
C) Configurar o sistema para usar um endpoint regional do STS
D) Ativar um endpoint de VPC do tipo gateway para o STS na nova região
E) Aumentar para 12 horas a duração da sessão pedida ao STS

## 161 (marque 1)
Um aplicativo de banco quer que clientes entrem sem senha, usando a biometria do celular, com user pool do Amazon Cognito. O user pool está no plano Lite. O que é necessário?
A) Mudar para o plano Essentials e habilitar chaves de acesso (passkeys) no login por escolha
B) Manter o plano Lite e habilitar MFA por aplicativo autenticador
C) Mudar para o plano Plus, o único que oferece login por passkey
D) Manter o plano Lite e habilitar a memorização de dispositivos

## 162 (marque 1)
Uma fintech quer que cientistas de dados, autenticados pelo IAM Identity Center com grupos do Entra ID, acessem prefixos diferentes de um bucket do Amazon S3. São 300 grupos e prefixos, e a política do bucket já estourou o limite de tamanho. Qual solução escala melhor?
A) Dividir a política do bucket em várias políticas anexadas ao mesmo bucket, uma por grupo do diretório
B) Criar 300 usuários do IAM, um por grupo do diretório, e distribuir as chaves de acesso aos cientistas
C) Conceder o acesso por grupo do diretório com o S3 Access Grants integrado ao Identity Center
D) Usar ACLs de objeto com o identificador de cada grupo do Entra ID como beneficiário

## 163 (marque 1)
O time de operações tem 40 instâncias com credenciais herdadas em variáveis de ambiente. Depois de anexar um perfil de instância com as permissões certas, uma aplicação continua recebendo `AccessDenied`, e a mensagem cita um usuário do IAM antigo. Qual é a correção?
A) Dar ao usuário antigo as mesmas permissões da função, até a próxima janela de manutenção
B) Reiniciar a instância, porque perfis de instância só passam a valer na próxima inicialização
C) Aumentar o limite de saltos do IMDSv2 para que a aplicação alcance os metadados
D) Remover as chaves das variáveis de ambiente, que têm precedência sobre o perfil de instância

## 164 (marque 1)
Um usuário do IAM obtém credenciais com `aws sts get-session-token`, sem informar MFA. Com elas consegue listar buckets do Amazon S3, mas `aws iam list-users` falha, embora a política dele permita `iam:*`. Com as chaves originais, o comando funciona. Por quê?
A) Credenciais temporárias nunca podem chamar APIs do IAM
B) O endpoint do IAM só aceita chamadas da região us-east-1
C) Credenciais de `GetSessionToken` recebem só permissões de leitura
D) Credenciais de `GetSessionToken` sem MFA não podem chamar APIs do IAM

## 165 (marque 1)
Um workflow do GitHub Actions assumia uma função do IAM por OIDC sem problemas. Depois que o time configurou o job para usar um GitHub Environment chamado `producao`, `AssumeRoleWithWebIdentity` passou a retornar acesso negado. A confiança exige `sub` igual a `repo:acme/loja:ref:refs/heads/main`. Qual é a causa?
A) O valor de `sub` mudou para `repo:acme/loja:environment:producao`
B) A função precisa de `sts:TagSession` para receber o nome do ambiente como tag
C) O valor de `aud` mudou para `producao` no token emitido pelo GitHub
D) O certificado do GitHub expirou e a impressão digital no IAM ficou inválida

## 166 (marque 1)
Uma analista teve a conta apagada por engano no provedor de identidade externo e recriada com o mesmo nome. O SCIM a recriou no IAM Identity Center, e o nome dela continua aparecendo na atribuição da conta Financeiro, mas o acesso falha. Como resolver?
A) Pedir à usuária que registre de novo o dispositivo de MFA
B) Provisionar novamente o conjunto de permissões na conta Financeiro
C) Gerar um novo token de acesso SCIM e reiniciar a sincronização
D) Remover a atribuição antiga e atribuir de novo a usuária ao conjunto de permissões

## 167 (marque 1)
No IAM Identity Center, um conjunto de permissões que referencia a política gerenciada pelo cliente `LeituraFaturas` foi atribuído com sucesso à conta A, mas a atribuição à conta B falha. O que explica o erro?
A) A conta B não tem um provedor de identidade SAML criado manualmente pelo administrador
B) A política `LeituraFaturas` tem permissões diferentes nas contas A e B
C) Conjuntos de permissões aceitam só políticas gerenciadas pela AWS e políticas em linha
D) A política `LeituraFaturas` não existe na conta B com o mesmo nome e caminho

## 168 (marque 1)
Após migrar o IAM Identity Center para um provedor SAML externo, parte dos usuários recebe `An unexpected error has occurred` ao entrar. Os usuários já existem no Identity Center. Nos que falham, o nome de usuário é a matrícula, e o provedor envia o e-mail no NameID. Qual é a correção?
A) Preencher o atributo de e-mail desses usuários com o mesmo valor enviado no NameID
B) Ativar a criação automática de usuários no primeiro login SAML
C) Ativar a criptografia das asserções SAML no provedor de identidade
D) Fazer o valor do NameID coincidir exatamente com o nome de usuário no Identity Center

## 169 (marque 1)
Um administrador da conta de Desenvolvimento tenta acrescentar uma permissão à função `AWSReservedSSO_Dev_1a2b3c` no console do IAM e recebe `Cannot perform the operation on the protected role`. Como conceder a permissão corretamente?
A) Alterar o conjunto de permissões correspondente no IAM Identity Center e provisioná-lo de novo
B) Assumir a função raiz da conta de Desenvolvimento e editar a política em linha
C) Remover a política de confiança da função para liberar a edição das permissões
D) Pedir ao time de Organizations a retirada da SCP que protege a função

## 170 (marque 1)
Todos os usuários que entram no portal do IAM Identity Center com credenciais do Active Directory local passaram a receber erro na mesma manhã. A integração usa AD Connector, a rede não mudou, e na véspera houve troca geral de senhas de contas de serviço. O que fazer primeiro?
A) Atualizar no AD Connector a senha da conta de serviço
B) Recriar a relação de confiança entre o AD local e o Identity Center
C) Trocar a fonte de identidade para o diretório interno do Identity Center
D) Reimportar o certificado SAML do Active Directory no Identity Center

## 171 (marque 1)
Um funcionário foi desligado às 9h e teve o acesso desativado no IAM Identity Center na mesma hora. Às 14h, o CloudTrail ainda mostra chamadas dele em uma conta de produção, feitas pela AWS CLI. O conjunto de permissões tem sessão de 12 horas. Qual é a explicação?
A) As sessões de conta são encerradas em até 30 minutos, então as chamadas vêm de outra pessoa
B) A AWS CLI guarda a senha do usuário e renova a sessão sem consultar o Identity Center
C) A sessão da função do IAM já aberta continua válida até expirar, mesmo com o usuário desativado
D) A desativação no Identity Center só tem efeito após a próxima sincronização SCIM do provedor

## 172 (marque 1)
Uma aplicação que assina requisições à AWS sem SDK começou a receber `SignatureDoesNotMatch` e `RequestExpired` em um único servidor. As mesmas credenciais funcionam nos demais. Qual é a causa mais provável?
A) A chave de acesso foi desativada no IAM
B) O relógio do servidor está fora de sincronia
C) O servidor não consegue alcançar o endpoint do AWS STS
D) A política do IAM não permite a ação chamada

## 173 (marque 1)
Dez pessoas usam a mesma função `Operador`. Uma chamada `DeleteTable` no CloudTrail mostra só `assumed-role/Operador/sessao1` e uma chave de acesso com prefixo `ASIA`. Todos usam o nome `sessao1`. Como descobrir quem fez a chamada?
A) Procurar o evento `AssumeRole` que devolveu essa mesma chave `ASIA` e ver quem o chamou
B) Consultar a data de último uso da função `Operador` na página do IAM
C) Consultar o relatório de credenciais do IAM e localizar o dono da chave `ASIA`
D) Chamar `aws sts get-access-key-info` com a chave `ASIA` e ler o nome do usuário

## 174 (marque 1)
Usuários federados a uma conta por um provedor SAML do IAM começaram a receber `Response signature invalid` ao entrar no console. Na véspera, o time do AD FS renovou o certificado de assinatura de tokens. O que corrige o problema?
A) Importar o novo certificado no AWS Certificate Manager e associá-lo às funções federadas
B) Atualizar no provedor SAML do IAM o documento de metadados exportado do AD FS
C) Incluir na política de confiança da função o número de série do novo certificado
D) Aumentar a duração de sessão enviada na asserção pelo AD FS

## 175 (marque 1)
Um API Gateway REST usa um autorizador do tipo user pool do Amazon Cognito, e o método tem o escopo `pedidos/ler` configurado. O aplicativo envia o ID token do usuário no cabeçalho e recebe 401. O token é válido e não expirou. O que corrigir?
A) Enviar o refresh token, que comprova a sessão ativa
B) Trocar as credenciais do usuário por chaves no identity pool
C) Enviar o access token, que é o que carrega os escopos
D) Adicionar o escopo `pedidos/ler` como atributo do perfil do usuário

## 176 (marque 1)
Uma aplicação obtém credenciais em um identity pool do Amazon Cognito. Usuários logados recebem `Not authorized to perform sts:AssumeRoleWithWebIdentity`, enquanto visitantes conseguem acesso. A função dos autenticados foi copiada da função dos visitantes. Qual é o erro?
A) A confiança da função ainda exige `amr` igual a `unauthenticated`
B) Os usuários logados precisam pertencer a um grupo do user pool com função associada
C) As permissões da função não incluem `sts:AssumeRoleWithWebIdentity`
D) A confiança da função ainda aponta para o serviço `cognito-idp.amazonaws.com`

## 177 (marque 1)
Uma empresa de gestão documental precisa decidir, dentro da própria aplicação, se um usuário pode ver, editar ou aprovar cada documento, com regras por papel e por atributos como departamento e valor. As regras hoje estão espalhadas no código. O que usar para centralizá-las e auditá-las?
A) Amazon Verified Permissions, com políticas em Cedar consultadas a cada ação
B) AWS IAM Identity Center, com um conjunto de permissões para cada tipo de documento
C) Políticas do IAM, com um usuário do IAM para cada usuário da aplicação
D) Grupos do Amazon Cognito, com um grupo para cada combinação de papel e documento

## 178 (marque 1)
Em um repositório do Amazon Verified Permissions, uma política `permit` deixa gerentes aprovarem qualquer despesa. Outra, `forbid`, proíbe qualquer pessoa de aprovar a própria despesa. Um gerente tenta aprovar uma despesa que ele mesmo criou. Qual é a decisão?
A) Indefinida, e a aplicação precisa resolver o conflito entre as duas
B) Permitida, porque a primeira política criada tem precedência
C) Negada, porque um `forbid` atendido prevalece sobre qualquer `permit`
D) Permitida, porque o `permit` cita o papel e é mais específico

## 179 (marque 1)
Em um editor colaborativo que usa o Amazon Verified Permissions, o dono de um arquivo pode compartilhá-lo com outra pessoa como leitor. São milhares de compartilhamentos por dia, e uma mudança na regra de leitor deve valer para todos de uma vez. Como modelar?
A) Um repositório de políticas por arquivo, com a lista de leitores nas políticas
B) Uma única política `permit` sem restrição, com o controle de leitores feito no código
C) Uma política estática por compartilhamento, com a pessoa e o arquivo escritos no próprio texto
D) Um modelo de política (template), com uma política vinculada a cada compartilhamento

## 180 (marque 1)
Um SaaS usa o Amazon Verified Permissions e atende clientes regulados que exigem isolamento: cada cliente quer regras e esquema próprios, e um erro na política de um não pode afetar outro. Qual desenho atende melhor?
A) Um repositório único, com o ID do cliente como atributo nas políticas
B) Um repositório de políticas para cada cliente
C) Um repositório único, com um modelo de política para cada cliente
D) Uma fonte de identidade por cliente em um repositório único

## 181 (marque 1)
Equipes de produto podem criar funções do IAM, mas o time central quer que elas passem adiante (`iam:PassRole`) só as funções de aplicação, sem listar nomes e sem depender de prefixos no nome da função. Qual recurso do IAM organiza isso?
A) Políticas em linha, com uma cópia da permissão dentro de cada função de aplicação
B) Grupos do IAM, com as funções de aplicação reunidas em um grupo `app`
C) Caminhos do IAM, com as funções criadas em `/app/` e a política limitada a `role/app/*`
D) Aliases de conta, com um alias `app` associado às funções de aplicação

## 182 (marque 2)
Uma função do IAM usada pelo IAM Roles Anywhere confia em `rolesanywhere.amazonaws.com` sem condição alguma. A CA interna emite certificados para toda a empresa. A função deve servir só ao servidor `backup01` e só pela âncora de confiança correta. Quais condições incluir na confiança? Escolha duas.
A) `aws:PrincipalOrgID` igual ao ID da organização
B) `aws:SourceArn` igual ao ARN da âncora de confiança
C) `sts:ExternalId` igual ao número de série do certificado
D) `aws:PrincipalTag/x509Subject/CN` igual a `backup01`
E) `aws:SourceIp` igual ao endereço interno do servidor

## 183 (marque 1)
Uma função na conta A precisa ler objetos de um bucket do Amazon S3 na conta B. A política do bucket permite `s3:GetObject` ao ARN da função, os objetos usam SSE-S3 e não há SCPs. Mesmo assim, o acesso é negado. O que falta?
A) Uma política de identidade na função que permita `s3:GetObject` no bucket
B) Uma permissão na chave do KMS para a conta A
C) Uma relação de confiança da função com a conta B
D) Uma ACL no bucket que conceda leitura à conta A

## 184 (marque 1)
Uma aplicação na conta A deve operar vários serviços na conta B: EC2, CloudWatch e RDS, muitos deles sem política baseada em recurso. As políticas da conta B são geridas pela própria conta B. Qual forma de acesso usar?
A) Uma política de identidade na conta A que liste os ARNs dos recursos da conta B
B) Um usuário do IAM na conta B, com as chaves de acesso guardadas na conta A
C) Uma função na conta B que confie na função da conta A, que por sua vez pode chamar `sts:AssumeRole`
D) Uma política baseada em recurso em cada instância do EC2 e do RDS, com a função da conta A como principal

## 185 (marque 1)
Uma fila do Amazon SQS permite `sqs:SendMessage` ao serviço `sns.amazonaws.com`, sem condições. Um auditor aponta que qualquer cliente da AWS poderia usar um tópico próprio para enviar mensagens a ela. Qual mudança corrige isso com a maior precisão?
A) Incluir condição em `aws:PrincipalOrgID` com o ID da organização
B) Incluir condição em `aws:SourceArn` com o ARN do tópico esperado
C) Trocar o serviço por `Principal: *` com condição em `aws:SecureTransport`
D) Incluir condição em `aws:SourceAccount` com o número da própria conta

## 186 (marque 1)
Um tópico do Amazon SNS precisa aceitar publicações de funções de qualquer conta da organização. Novas contas surgem toda semana, e hoje alguém edita a política do tópico a cada uma. Contas externas não podem publicar. Como eliminar a manutenção?
A) Usar uma função Lambda agendada que acrescenta à política o ARN de cada conta nova
B) Usar principal `*` com condição em `aws:PrincipalOrgID` igual ao ID da organização
C) Usar principal `*` com condição em `aws:SourceOrgID` igual ao ID da organização
D) Usar o ID da organização diretamente no elemento `Principal` da política

## 187 (marque 1)
Uma automação apagou a função `Coletor` da conta A e a recriou com o mesmo nome. Desde então, ela não consegue assumir a função `Leitura` da conta B, que confiava no ARN dela. Na confiança de `Leitura` aparece agora um principal que começa com `AROA`. O que fazer?
A) Renomear a função `Coletor` para o valor `AROA` que aparece na confiança
B) Aguardar a propagação do IAM, que recupera o vínculo pelo nome da função
C) Aumentar a duração máxima da sessão da função `Leitura` na conta B
D) Regravar a política de confiança de `Leitura` com o ARN da função `Coletor`

## 188 (marque 2)
Desenvolvedores precisam criar funções Lambda e associar a elas a função de execução `lambda-app`. A política atual tem `iam:PassRole` em `*`. Um teste mostrou que alguém poderia criar uma instância do EC2 com uma função administrativa. Como restringir ao necessário? Escolha duas.
A) Limitar o `Resource` de `iam:PassRole` ao ARN da função `lambda-app`
B) Trocar `iam:PassRole` por `sts:AssumeRole` no ARN da função `lambda-app`
C) Remover `iam:PassRole` por completo e manter apenas `lambda:CreateFunction` em todos os recursos
D) Condicionar `iam:PassRole` a `iam:PassedToService` igual a `lambda.amazonaws.com`
E) Condicionar `iam:PassRole` a `aws:CalledVia` igual a `lambda.amazonaws.com`

## 189 (marque 1)
Uma empresa tem 50 projetos e cria outros todo mês. Cada equipe deve gerenciar só as instâncias do Amazon EC2 do seu projeto. Hoje existe uma política por projeto, com ARNs. A meta é ter uma só política, que não mude quando surgir um projeto. Como fazer?
A) Permitir a ação quando `aws:RequestTag/projeto` for igual a `${aws:PrincipalTag/projeto}`
B) Permitir a ação quando `aws:ResourceTag/projeto` for igual a `${aws:PrincipalTag/projeto}`
C) Permitir a ação quando `aws:ResourceTag/projeto` estiver em uma lista com os 50 nomes
D) Permitir a ação em uma função por projeto, assumida por um grupo do IAM por projeto

## 190 (marque 1)
Em um modelo ABAC, equipes só operam instâncias do Amazon EC2 cuja tag `projeto` é igual à delas. Um auditor descobriu que a mesma política permite `ec2:CreateTags` e `ec2:DeleteTags` em `*`. Por que isso é grave?
A) Uma equipe pode ultrapassar o limite de tags por recurso e bloquear novas instâncias
B) Uma equipe pode apagar as tags reservadas com prefixo `aws:`
C) Uma equipe pode trocar a tag de uma instância alheia e passar a controlá-la
D) Uma equipe pode trocar a tag da própria sessão e assumir outro projeto

## 191 (marque 1)
Uma política ABAC só funciona se toda instância do Amazon EC2 nascer com a tag `centro` igual à tag do criador. Qual condição deve ser aplicada a `ec2:RunInstances` no recurso instância para recusar a criação sem a tag ou com valor diferente?
A) `aws:ResourceTag/centro` igual a `${aws:PrincipalTag/centro}`
B) `aws:TagKeys` contendo a chave `centro`, com `ForAllValues`
C) `aws:PrincipalTag/centro` diferente de vazio
D) `aws:RequestTag/centro` igual a `${aws:PrincipalTag/centro}`

## 192 (marque 1)
Uma empresa usa o IAM Identity Center com o Okta e quer que um só conjunto de permissões dê a cada pessoa acesso apenas a segredos do AWS Secrets Manager com a tag do departamento dela. O departamento já é atributo no Okta. Qual configuração leva esse atributo à sessão na AWS?
A) Aplicar uma tag de departamento ao conjunto de permissões e usá-la como `aws:PrincipalTag`
B) Ativar os atributos para controle de acesso e mapear o departamento, usado como `aws:PrincipalTag`
C) Aplicar a tag de departamento às funções `AWSReservedSSO_` de cada conta
D) Criar um conjunto de permissões por departamento, com os ARNs dos segredos

## 193 (marque 1)
Um aplicativo usa um identity pool do Amazon Cognito para acessar o Amazon S3. Todos os usuários autenticados assumem a mesma função, e cada um só pode ler e gravar os próprios arquivos em um bucket compartilhado. Como escrever a política da função?
A) Limitar o recurso a `BUCKET/${aws:PrincipalAccount}/*`
B) Limitar o recurso a `BUCKET/${aws:username}/*`
C) Limitar o recurso a `BUCKET/${cognito-identity.amazonaws.com:sub}/*`
D) Limitar o recurso a `BUCKET/*` e filtrar o prefixo do usuário no código do aplicativo

## 194 (marque 1)
Um painel web usa user pool e identity pool do Amazon Cognito. Usuários do grupo `analistas` devem receber credenciais de leitura no Amazon Athena, e os do grupo `admins`, credenciais de escrita no Amazon S3. A equipe não quer lógica de mapeamento no aplicativo. O que configurar?
A) Criar um grupo do IAM com o mesmo nome de cada grupo do user pool e anexar as políticas a ele
B) Definir um escopo OAuth por grupo e fazer o Athena e o S3 validarem o access token do usuário
C) Associar uma função do IAM a cada grupo do user pool e, no identity pool, escolher a função pelo token
D) Associar uma política do IAM a cada grupo do user pool e, no identity pool, manter só a função padrão

## 195 (marque 1)
Um cluster do Amazon EKS usa Pod Identity. Vinte namespaces precisam ler segredos do AWS Secrets Manager, cada um apenas os seus. A equipe quer uma única função do IAM para todos. Os segredos já têm a tag `namespace`. Como escrever a condição da política?
A) `secretsmanager:ResourceTag/namespace` igual a `${aws:PrincipalTag/kubernetes-namespace}`
B) `secretsmanager:ResourceTag/namespace` igual a `${aws:RequestTag/kubernetes-namespace}`
C) `secretsmanager:ResourceTag/namespace` igual a `${aws:userid}`
D) `secretsmanager:ResourceTag/namespace` igual a `${aws:PrincipalTag/namespace}`, com a tag criada na associação

## 196 (marque 2)
Desenvolvedores precisam criar funções do IAM para suas aplicações, sem poder criar uma função mais poderosa do que o permitido pela segurança. Já existe a política gerenciada `LimiteDev`, pensada como teto. Quais controles aplicar aos desenvolvedores? Escolha duas.
A) Permitir `iam:CreateRole` só com sessões autenticadas por MFA
B) Anexar `LimiteDev` como política de permissões em cada função criada
C) Exigir que os nomes das funções criadas comecem com `dev-`
D) Permitir `iam:CreateRole` só quando `iam:PermissionsBoundary` for o ARN de `LimiteDev`
E) Negar que eles removam o limite das funções ou editem a política `LimiteDev`

## 197 (marque 1)
O usuário do IAM `ana` tem um limite de permissões que só permite ações do Amazon EC2. Na mesma conta, a política de um bucket do Amazon S3 permite `s3:GetObject` diretamente ao ARN de `ana`. Não há negação explícita em nenhum lugar. O que acontece quando ela lê um objeto?
A) A leitura é negada, porque falta `s3:GetObject` na política de identidade
B) A leitura é permitida só se a sessão tiver sido iniciada com MFA
C) A leitura é permitida
D) A leitura é negada, porque o limite de permissões não inclui o S3

## 198 (marque 1)
Uma função tem política de identidade que permite `ec2:*`, `s3:*` e `iam:*`. O limite de permissões dela permite `ec2:*`, `s3:*` e `sqs:*`. A sessão foi aberta com uma política de sessão que permite `s3:*` e `sqs:*`. Sem políticas de recurso nem SCPs, o que essa sessão pode usar?
A) S3, EC2 e SQS
B) S3 e EC2
C) S3 e SQS
D) Somente o S3

## 199 (marque 1)
Um SaaS processa arquivos de centenas de clientes em um bucket do Amazon S3, um prefixo por cliente. O processador usa uma função com acesso ao bucket todo. A segurança exige que cada tarefa enxergue só o prefixo do cliente atendido, sem criar uma função por cliente. O que fazer?
A) Incluir na política do bucket uma negação para cada prefixo de cliente que não esteja em processamento
B) Assumir a função a cada tarefa, passando uma política de sessão restrita ao prefixo do cliente
C) Assumir a função a cada tarefa, passando o ID do cliente como nome da sessão
D) Anexar um limite de permissões à função e atualizá-lo antes de cada tarefa, com o prefixo do cliente

## 200 (marque 1)
Uma política permite `ec2:CreateTags` com a condição `ForAllValues:StringEquals` em `aws:TagKeys` para as chaves `custo` e `projeto`. Um teste mostrou que a permissão também vale quando a requisição não traz nenhuma chave de tag. Como corrigir mantendo a lista de chaves aceitas?
A) Acrescentar `aws:TagKeys` à lista de recursos da instrução
B) Acrescentar a condição `Null` com `aws:TagKeys` igual a `false`
C) Trocar `ForAllValues` por `ForAnyValue`
D) Trocar `StringEquals` por `StringEqualsIgnoreCase`

## 201 (marque 1)
Uma política nega ações do Amazon EC2 quando `aws:MultiFactorAuthPresent` é `false`, usando o operador `Bool`. Usuários do IAM que chamam a AWS CLI diretamente com chaves de acesso de longo prazo continuam agindo sem MFA. Qual é a correção?
A) Trocar o efeito `Deny` por `Allow`, mantendo a mesma condição
B) Trocar a chave por `aws:MultiFactorAuthAge` maior que zero
C) Trocar o valor da condição de `false` para `true`
D) Trocar o operador `Bool` por `BoolIfExists`

## 202 (marque 1)
Um analista recebeu esta política: `s3:ListBucket` e `s3:GetObject` permitidos em `arn:aws:s3:::relatorios/*`. Ele baixa objetos cujo nome conhece, mas `aws s3 ls s3://relatorios` retorna `AccessDenied`. O que corrigir, com o menor privilégio?
A) Permitir `s3:ListBucket` em `arn:aws:s3:::relatorios`
B) Permitir `s3:ListAllMyBuckets` em `*`
C) Permitir `s3:ListBucketVersions` em `arn:aws:s3:::relatorios`
D) Permitir `s3:List*` em `arn:aws:s3:::*`

## 203 (marque 1)
Analistas devem consultar dados do Amazon S3 somente por meio do Amazon Athena. Baixar os mesmos objetos direto pela CLI, com as mesmas credenciais, deve falhar. Qual condição usar na permissão de `s3:GetObject` dos analistas?
A) `aws:SourceArn` igual ao ARN do workgroup do Athena
B) `aws:UserAgent` contendo o nome do Athena
C) `aws:CalledVia` contendo `athena.amazonaws.com`
D) `aws:PrincipalServiceName` igual a `athena.amazonaws.com`

## 204 (marque 2)
O simulador de políticas do IAM informa que uma função pode chamar `s3:GetObject`, mas a mesma chamada, feita de uma instância em sub-rede privada, retorna acesso negado. Quais controles podem explicar a diferença por não serem reproduzidos fielmente na simulação? Escolha duas.
A) A política do endpoint de VPC por onde a chamada passa
B) Uma política de controle de recursos (RCP) da organização
C) Uma política gerenciada pelo cliente anexada à função
D) O limite de permissões anexado à função
E) Uma negação explícita na política em linha da função

## 205 (marque 1)
Ao iniciar uma instância do Amazon EC2 pela CLI, um operador recebe `You are not authorized to perform this operation` seguido de um texto longo e ilegível. O administrador quer saber exatamente qual ação, recurso e condição causaram a negação. O que fazer?
A) Decifrar a mensagem com `aws kms decrypt`, usando a chave padrão do EBS
B) Consultar a mensagem no IAM Access Analyzer, em descobertas de acesso externo
C) Decodificar a mensagem com `aws sts decode-authorization-message`
D) Decodificar a mensagem em Base64 no terminal do operador

## 206 (marque 1)
Uma função recebe este erro: `is not authorized to perform: codedeploy:ListDeployments because no permissions boundary allows the codedeploy:ListDeployments action`. A política anexada à função permite `codedeploy:*`. Qual ação resolve?
A) Remover da política usada como limite a instrução `Deny` da ação
B) Incluir a ação em uma segunda política de identidade da função
C) Incluir a ação na SCP aplicada à conta da função
D) Incluir a ação na política usada como limite de permissões

## 207 (marque 2)
Uma organização que usa três regiões quer ser avisada quando filas, segredos, chaves do KMS ou funções do IAM forem compartilhados com alguém de fora dela. Compartilhamentos entre contas da própria organização não devem gerar descobertas. O que configurar no IAM Access Analyzer? Escolha duas.
A) O analisador criado em cada uma das três regiões em uso
B) Um analisador de acesso externo com a organização como zona de confiança
C) Um analisador de acesso externo por conta, com a conta como zona de confiança
D) Um analisador de acesso não utilizado com janela de 90 dias
E) Um só analisador na região us-east-1, que cobre as demais

## 208 (marque 1)
Um banco precisa responder ao auditor: quais usuários e funções das 80 contas da organização conseguem ler um bucket específico do Amazon S3, somando políticas de identidade, do bucket, SCPs e RCPs. O que usar com o menor esforço?
A) Eventos de dados do AWS CloudTrail do bucket nos últimos 90 dias
B) Um analisador de acesso interno do IAM Access Analyzer para esse bucket
C) O simulador de políticas do IAM, executado para cada função das 80 contas
D) Um analisador de acesso externo do IAM Access Analyzer na organização

## 209 (marque 1)
Uma empresa quer encontrar de forma contínua, em todas as contas, funções sem uso, chaves de acesso esquecidas e permissões concedidas que ninguém exerce, para reduzir privilégios. Qual recurso atende sem desenvolver scripts?
A) Analisador de acesso externo do IAM Access Analyzer
B) Verificações personalizadas de política do IAM Access Analyzer
C) Relatório de credenciais do IAM, exportado por conta
D) Analisador de acesso não utilizado do IAM Access Analyzer

## 210 (marque 2)
Uma função com `AdministratorAccess` executa um pipeline. A equipe gerou uma política a partir de 90 dias de CloudTrail com o IAM Access Analyzer. O pipeline passa funções a serviços e lê objetos do Amazon S3. Quais permissões precisarão ser acrescentadas à mão antes de trocar a política? Escolha duas.
A) `iam:PassRole`
B) `s3:GetObject`
C) `sts:AssumeRole`
D) `iam:CreateRole`
E) `ec2:RunInstances`

## 211 (marque 2)
Um pipeline de infraestrutura deve reprovar automaticamente mudanças em políticas do IAM que ampliem o acesso em relação à versão em produção ou que concedam ações críticas como `iam:CreateAccessKey`. Quais verificações do IAM Access Analyzer incluir? Escolha duas.
A) `check-access-not-granted`
B) `check-no-public-access`
C) `validate-policy`
D) `check-no-new-access`
E) `start-policy-generation`

## 212 (marque 1)
Antes de aplicar uma nova política a uma chave do AWS KMS, o time quer saber quais acessos externos ela abriria, sem alterar a chave em uso. A checagem deve ser feita por API. O que usar?
A) Uma nova varredura do recurso no IAM Access Analyzer
B) A aplicação da política por alguns minutos, seguida da leitura das descobertas
C) O último acesso por serviço, no IAM, das funções que usam a chave
D) Uma prévia de acesso do IAM Access Analyzer, com a política proposta

## 213 (marque 2)
Um estagiário tem uma política gerenciada pelo cliente que, além de leituras, inclui algumas ações do IAM com `Resource: *`. Quais dessas ações, sozinhas, permitem que ele se torne administrador? Escolha duas.
A) `iam:CreateRole`
B) `iam:CreatePolicyVersion`
C) `iam:AttachUserPolicy`
D) `iam:GetAccountAuthorizationDetails`
E) `iam:SimulatePrincipalPolicy`

## 214 (marque 1)
Em uma revisão, um engenheiro encontrou uma função antiga cuja confiança aceita o provedor OIDC do GitHub Actions verificando apenas `aud`. Ao tentar só atualizar a descrição da confiança e salvar, recebeu `MalformedPolicyDocument`. O que explica o risco e o erro?
A) O público `aud` ficou obsoleto no GitHub, e o IAM passou a exigir a impressão digital do certificado na confiança
B) Os tokens do GitHub seriam aceitos depois de expirados, e o IAM passou a exigir uma condição de data na confiança
C) Qualquer usuário da mesma conta AWS poderia assumir a função, e o IAM passou a exigir MFA em confianças com OIDC
D) Qualquer repositório do GitHub poderia assumir a função, e o IAM passou a exigir uma condição que identifique a origem

## 215 (marque 2)
Um aplicativo móvel acessa uma tabela do Amazon DynamoDB direto com credenciais temporárias. A chave de partição é o ID do usuário. Cada pessoa deve ler só os próprios itens e nunca ver o atributo `score_interno`. Quais condições do IAM impõem isso? Escolha duas.
A) `dynamodb:ReturnConsumedCapacity` igual a `NONE`
B) `dynamodb:Attributes` com a lista de atributos permitidos
C) `dynamodb:LeadingKeys` igual ao ID do usuário federado
D) `dynamodb:FullTableScan` igual a `false`
E) `dynamodb:ResourceTag` igual ao ID do usuário federado