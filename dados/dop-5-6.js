// DOP-C02, domínios 5 e 6
add("dop","5.1","d511","A AWS programa a desativação de hardware que hospeda instâncias da empresa. A equipe quer que essas instâncias sejam paradas e iniciadas automaticamente fora do horário comercial. Qual é a fonte de evento correta?",1,[
["AWS Health, com regra do EventBridge que aciona um documento do Systems Manager Automation","Eventos programados que afetam seus recursos chegam pelo AWS Health."],
["CloudWatch, com alarme de `StatusCheckFailed_Instance` que aciona a reinicialização da instância","Só dispara após a falha e indica problema no sistema operacional."],
["CloudTrail, com filtro para chamadas `StopInstances` feitas pelo serviço EC2","A desativação ainda não aconteceu; não há chamada a filtrar."],
["AWS Config, com regra que avalia se a instância está em um host dedicado","Não informa manutenções programadas."]],
"Manutenção e eventos da própria AWS que afetam sua conta vêm do AWS Health.",
["Crie a regra com `source: aws.health` e a categoria `scheduledChange`.","Filtre o código de desativação de instância.","Aponte para um fluxo que espere a janela permitida.","Execute `AWS-RestartEC2Instance`, que para e inicia a instância em outro host."]);

add("dop","5.1","d512","Um upload de imagem no S3 deve acionar três processos independentes: miniatura, moderação e indexação. Se um falhar, os outros não podem ser afetados, e cada um precisa repetir no próprio ritmo. Qual desenho usar?",1,[
["Notificação do S3 para um tópico SNS com uma fila SQS inscrita para cada processo","Fan-out com filas isola falhas e permite novas tentativas independentes."],
["Notificação do S3 para uma única fila SQS consumida pelos três processos","Cada mensagem seria recebida por apenas um consumidor."],
["Notificação do S3 para uma função Lambda que chama os três processos em sequência","Uma falha no primeiro afeta os seguintes."],
["Notificação do S3 para um fluxo do Kinesis com um único shard e um consumidor","Um único consumidor volta a acoplar os processos."]],
"Um evento para vários consumidores independentes é fan-out: SNS com SQS. Fila única divide o trabalho, não o replica.",
["Crie o tópico e autorize o S3 a publicar nele.","Crie três filas, cada uma com fila de mensagens mortas.","Inscreva as filas e ajuste a política de acesso.","Ligue cada fila ao seu consumidor."]);

add("dop","5.1","d513","Uma função Lambda consome uma fila SQS em lotes de dez mensagens. Quando uma falha, as dez voltam à fila e nove são processadas de novo. Como evitar o reprocessamento e isolar mensagens defeituosas? Escolha DUAS.",2,[
["Ativar `ReportBatchItemFailures` e retornar apenas os IDs das mensagens que falharam","Só as mensagens informadas retornam à fila."],
["Configurar uma fila de mensagens mortas com `maxReceiveCount` na fila de origem","Retira do fluxo as mensagens que falham repetidamente."],
["Reduzir o tempo de visibilidade da fila para um valor menor que o da função","Causa processamento duplicado enquanto a função ainda roda."],
["Configurar um destino em caso de falha na própria função Lambda consumidora","Destinos valem para invocação assíncrona, não para a leitura de SQS."],
["Aumentar o tamanho do lote para cem mensagens com janela de agrupamento","Amplia o reprocessamento a cada falha."]],
"Falha parcial de lote se resolve na resposta da função. Mensagem defeituosa se resolve com redrive na fila de origem.",
["Ative `FunctionResponseTypes: [ReportBatchItemFailures]` no mapeamento.","Retorne `batchItemFailures` com os `itemIdentifier`.","Defina visibilidade de pelo menos seis vezes o tempo limite da função.","Crie um alarme para a fila de mensagens mortas."]);

add("dop","5.2","d521","Ao reduzir a escala, o Auto Scaling encerra instâncias antes de os logs locais serem enviados ao S3. O que garante o envio antes do término?",1,[
["Um lifecycle hook de término que coloca a instância em espera e aciona o envio dos logs","A instância fica em `Terminating:Wait` até a conclusão ou o fim do prazo."],
["Uma política de término `NewestInstance` para preservar as instâncias mais antigas","Muda qual instância sai, não o que ocorre antes."],
["Um aumento do atraso de cancelamento de registro no target group do balanceador","Espera conexões terminarem; não envia logs."],
["Um script de desligamento no user data que copia os arquivos para o bucket S3","O user data roda na inicialização; não há garantia no término."]],
"Executar algo antes de encerrar em um grupo do Auto Scaling é lifecycle hook de término.",
["Crie o hook `EC2_INSTANCE_TERMINATING` com tempo limite adequado.","Capture o evento no EventBridge.","Execute o Run Command para enviar os logs.","Finalize com `complete-lifecycle-action`."]);

add("dop","5.2","d522","Alguém alterou manualmente a configuração de criptografia de buckets S3 criados por CloudFormation. A empresa quer voltar automaticamente ao padrão sempre que isso ocorrer. Qual solução usar?",1,[
["Regra do AWS Config que detecta a mudança e aciona um runbook de remediação","Avalia após a mudança e corrige sem intervenção."],
["Detecção de drift do CloudFormation executada semanalmente pela equipe","Detecta com atraso e não corrige sozinha."],
["Política de stack que nega atualizações nos buckets definidos no template","Só limita atualizações feitas pela stack."],
["Versionamento do bucket com replicação para um segundo bucket criptografado","Protege objetos, não a configuração."]],
"Mudança por fora da stack mais correção automática é Config com remediação. Políticas de stack não alcançam mudanças diretas.",
["Escolha a regra gerenciada que corresponde ao padrão exigido.","Associe `AWS-EnableS3BucketEncryption` como remediação automática.","Dê ao papel de automação apenas as permissões necessárias.","Altere um bucket de teste e observe a correção."]);

add("dop","5.2","d523","Quando o GuardDuty indicar que uma instância está comprometida, ela deve ser isolada em segundos, preservando evidências para investigação. Qual automação usar?",1,[
["EventBridge aciona um fluxo que troca o security group por um de isolamento e cria snapshots dos volumes","Interrompe a comunicação e preserva os dados para análise."],
["EventBridge aciona uma função que encerra a instância e deixa o Auto Scaling lançar uma substituta","Encerrar destrói evidências, inclusive a memória."],
["EventBridge aciona o Patch Manager para instalar atualizações e reiniciar a instância afetada","Reiniciar apaga a memória e não isola."],
["EventBridge envia o achado por e-mail para que o plantonista decida como agir","Não isola em segundos."]],
"Resposta a incidente com evidência: isolar e preservar, nunca encerrar primeiro.",
["Crie um security group sem regras de entrada nem de saída.","Filtre os achados do GuardDuty por tipo e severidade.","No fluxo, retire a instância do Auto Scaling, troque o security group e crie os snapshots.","Revogue as sessões do papel da instância e avise a equipe."]);

add("dop","5.3","d531","Uma stack está em `UPDATE_ROLLBACK_FAILED` porque uma fila foi apagada manualmente. A equipe precisa voltar a atualizar a stack sem recriá-la. O que fazer?",1,[
["Usar `ContinueUpdateRollback`, ignorando o recurso que não pode ser revertido","Leva a stack a `UPDATE_ROLLBACK_COMPLETE`, liberando novas atualizações."],
["Usar `UpdateStack` com o template corrigido e a opção de forçar a atualização","Nesse estado a stack não aceita atualizações."],
["Usar `DeleteStack` com retenção de todos os recursos e criar a stack de novo","Contraria o requisito de não recriar."],
["Usar `DetectStackDrift` para que a stack recrie a fila que foi apagada","A detecção de drift não modifica recursos."]],
"Nesse estado, só há duas saídas: continuar o rollback ou excluir a stack.",
["Leia os eventos para identificar o recurso que falhou.","Se possível, recrie a fila com o mesmo nome e continue o rollback.","Caso contrário, use `continue-update-rollback --resources-to-skip FilaPedidos`.","Alinhe o template com a realidade na atualização seguinte."]);

add("dop","5.3","d532","Uma implantação do CodeDeploy falha no evento `ApplicationStop` em algumas instâncias, embora o script da nova revisão esteja correto. Qual é a causa e a solução?",1,[
["O script executado é o da revisão anterior, que tem defeito; implantar ignorando falhas de `ApplicationStop`","Esse hook usa os scripts da última revisão implantada com sucesso."],
["O agente do CodeDeploy está desatualizado; reinstalá-lo e aumentar o tempo limite de cada hook da implantação","O agente respondeu e executou o hook, então não é a causa provável."],
["O papel da instância não lê o bucket; adicionar `s3:GetObject` para a nova revisão","Falta de acesso falharia em `DownloadBundle`."],
["O balanceador não drenou as conexões; aumentar o atraso de cancelamento de registro","O problema apareceria em `BlockTraffic`."]],
"Cada evento aponta uma causa: ApplicationStop é o script antigo; DownloadBundle é acesso ao S3; AllowTraffic é health check.",
["Confira `/opt/codedeploy-agent/deployment-root` para ver a revisão anterior.","Reimplante com `--ignore-application-stop-failures`.","Garanta que o script de parada termine com zero se o serviço já estiver parado.","Consulte os logs do agente para confirmar."]);

add("dop","5.3","d533","Tarefas do ECS no Fargate em sub-redes privadas falham com `CannotPullContainerError` ao buscar a imagem no ECR. Não há NAT gateway, e a empresa não quer acesso à internet. O que criar?",1,[
["Endpoints de interface para `ecr.api` e `ecr.dkr` e um endpoint de gateway para o S3","O ECR usa as duas APIs e guarda as camadas no S3."],
["Um endpoint de interface apenas para `ecr.api` com DNS privado ativado na VPC das tarefas","Faltam o registro Docker e o acesso às camadas."],
["Um endpoint de gateway para o ECR associado às tabelas de rotas privadas","Endpoints de gateway existem só para S3 e DynamoDB."],
["Um internet gateway com rota restrita aos endereços públicos do serviço ECR","Viola a exigência de não usar a internet."]],
"Lembre o trio do ECR privado: `ecr.api`, `ecr.dkr` e S3. Some `logs` se usar o driver awslogs.",
["Crie os endpoints de interface com DNS privado.","Permita a porta 443 vinda do security group das tarefas.","Associe o endpoint do S3 às tabelas de rotas.","Adicione o endpoint de `logs` e reimplante o serviço."]);

add("dop","5.3","d534","Um projeto do CodeBuild configurado para acessar uma VPC falha na fase `install` com tempo esgotado ao baixar dependências públicas. Antes de usar a VPC, funcionava. O projeto está em sub-redes públicas. Qual é a correção?",1,[
["Usar sub-redes privadas cuja rota padrão aponte para um NAT gateway","As interfaces do CodeBuild não recebem IP público e precisam de NAT."],
["Atribuir um IP elástico ao projeto do CodeBuild nas sub-redes públicas","O CodeBuild não permite atribuir IP elástico às suas interfaces."],
["Liberar toda a entrada no security group associado ao projeto de build","O tráfego é de saída; a entrada não interfere."],
["Aumentar o tempo limite do build e o tipo de computação do projeto","Sem rota, mais tempo não resolve."]],
"CodeBuild e Lambda em VPC têm a mesma pegadinha: sub-rede pública não dá acesso à internet, pois não há IP público.",
["Crie ou escolha sub-redes privadas com rota para o NAT gateway.","Atualize a configuração de VPC do projeto.","Permita a saída na porta 443.","Se possível, use CodeArtifact com endpoint de VPC."]);

add("dop","6.1","d611","Um workflow do GitHub Actions implanta na AWS usando chaves de acesso de um usuário IAM guardadas como segredos. A segurança quer eliminar credenciais de longa duração. O que fazer?",1,[
["Criar um provedor de identidade OIDC no IAM e um papel cuja confiança restrinja o repositório e a branch","O workflow troca o token OIDC por credenciais temporárias."],
["Rotacionar as chaves do usuário a cada 30 dias com uma função Lambda e atualizar os segredos do repositório","As credenciais continuam sendo de longa duração."],
["Criar um usuário IAM por repositório com permissões mínimas e MFA obrigatório no console","Mantém chaves estáticas, e o MFA não se aplica ao workflow."],
["Guardar as chaves no Secrets Manager e fazer o workflow lê-las no início de cada execução","Precisaria de outra credencial para ler o segredo."]],
"Sistema externo sem credencial fixa é federação. A condição `sub` é essencial para não aceitar qualquer repositório.",
["Adicione o provedor `token.actions.githubusercontent.com` com público `sts.amazonaws.com`.","Crie o papel com a condição `sub` igual a `repo:org/repo:ref:refs/heads/main`.","No workflow, defina `permissions: id-token: write` e use a ação oficial de credenciais.","Apague as chaves antigas."]);

add("dop","6.1","d612","Desenvolvedores precisam criar papéis do IAM para suas funções Lambda, mas não podem criar papéis com mais privilégios que os próprios. Qual mecanismo usar?",1,[
["Permitir `iam:CreateRole` apenas quando uma permissions boundary específica for anexada ao papel","A boundary define o teto das permissões do papel criado."],
["Permitir `iam:CreateRole` e revisar mensalmente os papéis com o IAM Access Analyzer em cada conta","Detecta depois; não impede a elevação."],
["Aplicar uma SCP que negue `iam:CreateRole` em todas as contas de desenvolvimento","Impede também o trabalho legítimo."],
["Adicionar os desenvolvedores a um grupo com a política gerenciada `PowerUserAccess`","Essa política não permite, em geral, criar papéis."]],
"Delegar criação de papéis sem elevar privilégios é o caso clássico de permissions boundary.",
["Crie a política que será a boundary.","Permita `CreateRole` e `PutRolePolicy` com a condição `iam:PermissionsBoundary`.","Negue `DeleteRolePermissionsBoundary` e alterações na própria política.","Teste criando um papel sem a boundary."]);

add("dop","6.1","d613","Uma empresa com 60 projetos quer que cada equipe gerencie apenas instâncias do próprio projeto, sem criar uma política nova para cada projeto. O que usar?",1,[
["ABAC, com política que compara a tag `Projeto` do principal com a tag do recurso","Uma única política atende a todos os projetos."],
["RBAC, com um papel e uma política para cada projeto listando os ARNs das instâncias","Exige 60 políticas e atualização constante."],
["Uma SCP por projeto anexada à conta em que as instâncias estão sendo executadas","SCPs não concedem acesso nem distinguem equipes na conta."],
["Security groups separados por projeto com regras para os endereços de cada equipe","Controla rede, não ações de API."]],
"Muitos projetos com uma só política é a vantagem do ABAC.",
["Envie o atributo do projeto como tag de sessão pelo IAM Identity Center.","Use a condição `ec2:ResourceTag/Projeto` igual a `${aws:PrincipalTag/Projeto}`.","Exija a tag na criação com `aws:RequestTag`.","Impeça que usuários alterem a tag."]);

add("dop","6.1","d614","Um usuário tem `s3:*` em sua política de identidade. A SCP da conta permite todos os serviços, a boundary do usuário permite só `ec2:*` e não há política no bucket. O usuário consegue ler um objeto da mesma conta?",1,[
["Não, porque a boundary limita as permissões efetivas e não inclui o S3","O resultado é a interseção entre política de identidade, boundary e SCP."],
["Sim, porque a política de identidade concede `s3:*` de forma explícita","Uma permissão na identidade não ultrapassa a boundary."],
["Sim, porque a SCP da conta permite todos os serviços da AWS","SCP não concede acesso; apenas limita."],
["Não, porque todo acesso ao S3 exige uma política de bucket correspondente","Na mesma conta, a política de identidade bastaria."]],
"Desenhe a interseção: identidade ∩ boundary ∩ SCP. Falta em qualquer camada resulta em negação implícita.",
["Comece por qualquer negação explícita.","Verifique SCP e RCP, depois boundary e, por fim, a política de identidade.","Use o simulador de políticas do IAM.","Confira a mensagem de erro, que costuma indicar o tipo de política."]);

add("dop","6.1","d615","A senha de um RDS MySQL deve ser trocada a cada 30 dias sem indisponibilidade para a aplicação, que mantém conexões longas. Quais DUAS ações atendem?",2,[
["Ativar a rotação do Secrets Manager com a estratégia de usuários alternados","Um usuário permanece válido enquanto o outro é atualizado."],
["Buscar o segredo em tempo de execução com cache e renovar em caso de falha de autenticação","A aplicação acompanha a troca sem novo deploy."],
["Gravar a senha nova em uma variável de ambiente e reiniciar as instâncias","Reiniciar causa interrupção."],
["Ativar a rotação automática da chave KMS que criptografa o segredo do banco","Troca o material da chave, não a senha."],
["Aumentar o limite de conexões do banco no grupo de parâmetros antes da troca","Não tem relação com a credencial."]],
"Não confunda rotação da chave KMS com rotação da senha. Alta disponibilidade na troca sugere usuários alternados.",
["Crie o segredo do superusuário e o da aplicação.","Ative a rotação de 30 dias com a estratégia de usuários alternados.","Garanta que a função de rotação alcance o banco e o Secrets Manager.","Use a biblioteca de cache do Secrets Manager na aplicação."]);

add("dop","6.2","d621","Uma organização quer que todo ALB, atual ou futuro, de todas as contas tenha as mesmas regras do WAF. Qual serviço faz isso com menos esforço?",1,[
["AWS Firewall Manager, com uma política do WAF aplicada à organização","Aplica e mantém as regras em recursos existentes e novos."],
["AWS WAF, com uma web ACL compartilhada entre contas pelo Resource Access Manager","Web ACLs não são compartilhadas dessa forma."],
["AWS Shield Advanced, com proteção ativada em cada balanceador da organização","Protege contra DDoS; não distribui regras do WAF."],
["AWS Network Firewall, com regras de domínio na VPC de cada conta da organização","Atua na rede da VPC, não nas requisições do ALB."]],
"Gerir firewall de forma central em toda a organização, inclusive recursos futuros, é Firewall Manager.",
["Ative o Organizations com todos os recursos e o Config nas contas.","Defina o administrador do Firewall Manager.","Crie a política do WAF para ALBs com remediação automática.","Comece em modo de contagem e depois bloqueie."]);

add("dop","6.2","d622","Uma empresa precisa descobrir quais dos seus 900 buckets contêm CPF e cartões de crédito e receber alertas quando novos dados sensíveis surgirem. O que usar?",1,[
["Amazon Macie com descoberta automatizada e identificadores personalizados para o CPF","Analisa objetos do S3 e gera achados; padrões próprios podem ser adicionados."],
["Amazon GuardDuty com proteção para S3 ativada em todas as contas envolvidas","Detecta acesso suspeito, não o conteúdo."],
["Amazon Inspector com varredura contínua dos buckets e dos objetos armazenados em cada conta","Avalia vulnerabilidades em EC2, ECR e Lambda."],
["AWS Config com a regra que verifica buckets com leitura pública permitida","Verifica configuração, não conteúdo."]],
"Dados sensíveis no S3 é Macie. Decore a função de cada serviço: GuardDuty ameaças, Inspector vulnerabilidades, Config configuração.",
["Ative o Macie com administrador delegado.","Ative a descoberta automatizada de dados sensíveis.","Crie um identificador personalizado com expressão regular do CPF e palavras próximas.","Encaminhe os achados pelo EventBridge."]);

add("dop","6.2","d623","Uma política exige que nenhum objeto seja enviado a um bucket por conexão sem TLS. Qual configuração impõe isso?",1,[
["Uma política de bucket que nega `s3:*` quando `aws:SecureTransport` é falso","Rejeita qualquer requisição HTTP sem TLS."],
["A criptografia padrão do bucket com SSE-KMS e chave gerenciada pelo cliente","Protege em repouso, não em trânsito."],
["O bloqueio de acesso público ativado no bucket e na conta inteira","Impede acesso público, não conexões sem TLS."],
["Uma política de bucket que exige o cabeçalho `x-amz-server-side-encryption`","Também trata de criptografia em repouso."]],
"Diferencie trânsito de repouso. `aws:SecureTransport` é a condição de trânsito.",
["Escreva a instrução `Deny` com `Principal: *` para o bucket e seus objetos.","Use `Bool: {aws:SecureTransport: false}`.","Teste com `curl` por HTTP e espere 403.","Monitore com a regra `s3-bucket-ssl-requests-only` do Config."]);

add("dop","6.2","d624","Achados do Security Hub de alta severidade sobre buckets públicos devem ser corrigidos automaticamente em qualquer conta da organização. Qual fluxo usar?",1,[
["Regra do EventBridge na conta administradora aciona um runbook que assume um papel na conta afetada","Usa o achado como evento e corrige entre contas com privilégio limitado."],
["Assinatura do SNS envia o achado ao dono da conta, que executa o runbook no console","A correção não é automática."],
["Insight personalizado do Security Hub agrupa os buckets públicos e os corrige toda semana nas contas","Insights apenas agrupam achados."],
["Regra de automação do Security Hub muda a severidade e bloqueia o acesso público","Regras de automação alteram campos do achado, não recursos."]],
"Security Hub identifica; EventBridge aciona; Systems Manager ou Lambda corrige. Regras de automação do próprio Security Hub só editam achados.",
["Crie a regra para `Security Hub Findings - Imported` com filtro de severidade.","Implante o papel de remediação nas contas com StackSets.","Execute `AWSConfigRemediation-ConfigureS3BucketPublicAccessBlock`.","Atualize o status do achado para resolvido."]);

add("dop","6.3","d631","Auditores exigem registro de todas as chamadas de API de todas as contas, guardado em local que as contas-membro não possam alterar, com prova de que os arquivos não foram adulterados. Quais DUAS ações atendem?",2,[
["Criar uma trilha de organização multi-Região que entregue a um bucket na conta de logs","Cobre todas as contas, que não podem modificar a trilha."],
["Ativar a validação de integridade dos arquivos de log da trilha","Gera arquivos de resumo assinados que comprovam a integridade."],
["Criar uma trilha em cada conta gravando em um bucket da própria conta","Os administradores locais poderiam alterar os registros."],
["Ativar o CloudTrail Insights para registrar atividades incomuns da conta","Detecta anomalias; não prova integridade."],
["Exportar o histórico de eventos do console todos os meses para uma planilha","O histórico cobre só 90 dias e eventos de gerenciamento."]],
"Um requisito é abrangência e isolamento; o outro é integridade.",
["Crie a trilha de organização a partir da conta de gerenciamento ou do administrador delegado.","Use um bucket na conta de logs com Object Lock.","Ative a validação de arquivos de log.","Verifique com `aws cloudtrail validate-logs`."]);

add("dop","6.3","d632","A segurança quer saber quais papéis, buckets e chaves KMS estão acessíveis a entidades fora da organização e ser avisada sobre novos casos. O que usar?",1,[
["IAM Access Analyzer com analisador de acesso externo e a organização como zona de confiança","Analisa políticas de recurso e aponta acesso de fora."],
["IAM Access Advisor com o relatório de último acesso de cada papel da organização","Mostra serviços usados, não exposição externa."],
["Amazon Detective com o grafo de comportamento das contas-membro da organização","Ajuda a investigar incidentes já detectados."],
["AWS Trusted Advisor com as verificações de segurança do plano de suporte Business ativadas nas contas","Cobre alguns casos, sem a análise ampla pedida."]],
"'Acessível de fora' é Access Analyzer. 'Zona de confiança' define o que conta como dentro.",
["Defina o administrador delegado do Access Analyzer.","Crie o analisador com a organização como zona de confiança em cada Região.","Arquive automaticamente os acessos esperados.","Encaminhe novos achados pelo EventBridge."]);

add("dop","6.3","d633","Uma empresa precisa detectar continuamente vulnerabilidades conhecidas em instâncias EC2, imagens do ECR e funções Lambda e priorizar pelo risco real. O que usar?",1,[
["Amazon Inspector, com varredura contínua e pontuação que considera a exposição de rede","Cobre os três tipos e ajusta a pontuação ao ambiente."],
["Amazon GuardDuty, com proteção de execução para EC2, contêineres e Lambda","Detecta comportamento malicioso, não vulnerabilidades."],
["AWS Config, com regras gerenciadas de conformidade para os três tipos de recurso","Avalia configuração, não pacotes vulneráveis."],
["Varredura básica do ECR, combinada com linhas de base do Patch Manager para o EC2","Não cobre Lambda nem prioriza por exposição."]],
"CVE e vulnerabilidade de software é Inspector.",
["Ative o Inspector na organização com administrador delegado.","Confirme que as instâncias são gerenciadas pelo SSM ou use varredura sem agente.","Ative a varredura aprimorada no ECR.","Falhe o pipeline se houver achados críticos."]);

add("dop","6.3","d634","Após um alerta, a equipe precisa saber se uma instância enviou tráfego a um IP suspeito nos últimos dias e o volume de dados. Os registros já estão no S3. Qual combinação responde?",1,[
["VPC Flow Logs consultados com o Amazon Athena","Registram origem, destino, bytes e decisão; o Athena consulta no S3."],
["CloudTrail consultado com o CloudWatch Logs Insights","Registra chamadas de API, não tráfego de rede."],
["Logs de acesso do ALB consultados com o Amazon Athena","Registram requisições recebidas, não a saída da instância."],
["Traffic Mirroring ativado agora na interface da instância","Só captura a partir da ativação, sem histórico."]],
"IP de destino e bytes são campos de fluxo de rede. 'Últimos dias' elimina qualquer captura iniciada agora.",
["Crie a tabela no Athena com partição por data.","Filtre por `srcaddr`, `dstaddr` e `action = 'ACCEPT'`.","Some `bytes` por dia.","Compare com os achados do GuardDuty."]);
