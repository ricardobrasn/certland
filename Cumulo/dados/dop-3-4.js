// DOP-C02, domínios 3 e 4
add("dop","3.1","d311","Uma aplicação roda em instâncias privadas em três zonas de disponibilidade, todas saindo para a internet por um único NAT gateway zonal. Uma falha na zona do NAT interrompeu a aplicação inteira. Qual correção segue as boas práticas?",1,[
["Criar um NAT gateway em cada zona e apontar cada tabela de rotas privada para o da própria zona","Cada zona passa a ser independente, sem tráfego de saída entre zonas."],
["Criar um segundo NAT gateway na mesma zona e dividir as sub-redes entre os dois, com um IP elástico para cada","Os dois cairiam juntos na falha da zona."],
["Substituir o NAT gateway por uma instância NAT maior com recuperação automática","Continua sendo ponto único de falha em uma zona."],
["Mover as instâncias para sub-redes públicas e atribuir endereços IP elásticos","Expõe as instâncias e muda o modelo de segurança."]],
"O NAT gateway zonal é redundante apenas dentro da sua zona. Alta disponibilidade exige um por zona, com rotas locais.",
["Crie uma sub-rede pública e um NAT gateway em cada zona.","Mantenha uma tabela de rotas privada por zona.","Aponte `0.0.0.0/0` para o NAT gateway da mesma zona.","Valide simulando a perda de uma zona com o Fault Injection Service."]);

add("dop","3.1","d312","Um sistema global usa Aurora MySQL. O negócio exige leitura local com baixa latência na Europa e recuperação de uma falha regional com RPO próximo de um segundo e RTO de poucos minutos. O que escolher?",1,[
["Aurora Global Database com um cluster secundário na Região europeia","Replica no nível do armazenamento, geralmente em menos de um segundo, e permite failover entre Regiões."],
["Aurora Multi-AZ com réplicas em três zonas da Região principal atual","Protege contra falha de zona, não de Região."],
["Snapshots automáticos do Aurora copiados de hora em hora para a Europa","O RPO seria de até uma hora ou mais."],
["AWS DMS com replicação contínua para um cluster independente na Europa","Possível, mas com mais operação e atraso maior."]],
"Falha regional elimina Multi-AZ. RPO de cerca de um segundo elimina snapshots.",
["Adicione uma Região ao cluster para criar o banco global.","Direcione as leituras europeias ao endpoint de leitura local.","Monitore `AuroraGlobalDBReplicationLag`.","Ensaie o switchover planejado e documente o failover."]);

add("dop","3.1","d313","Um ALB distribui tráfego a instâncias em duas zonas. Uma das zonas passa a apresentar latência alta, mas as instâncias continuam aprovadas no health check. A equipe quer desviar o tráfego da zona rapidamente, sem reconfigurar a aplicação. O que usar?",1,[
["Iniciar um zonal shift do Application Recovery Controller para o balanceador","Afasta temporariamente o tráfego da zona com uma única ação."],
["Reduzir o intervalo do health check do target group para cinco segundos","As instâncias continuam passando; o problema é parcial."],
["Remover a sub-rede da zona do grupo do Auto Scaling e esperar o rebalanceamento","É mais lento e altera a configuração do ambiente."],
["Diminuir o TTL do registro do Route 53 e criar um segundo balanceador","Exige infraestrutura nova durante o incidente."]],
"Falha parcial de zona com health check positivo é o cenário típico do zonal shift.",
["Confirme capacidade suficiente na zona restante.","Execute `aws arc-zonal-shift start-zonal-shift` com o ARN do ALB e um prazo.","Observe latência e erros por zona.","Avalie ativar o autoshift para eventos detectados pela AWS."]);

add("dop","3.1","d314","Sessões de usuários ficam na memória das instâncias web. Sempre que o Auto Scaling encerra uma instância, usuários são desconectados. Qual mudança resolve e permite escalar livremente?",1,[
["Guardar as sessões em um ElastiCache com Multi-AZ e failover automático","Externaliza o estado, e qualquer instância atende qualquer usuário."],
["Ativar sessões persistentes por cookie no target group do balanceador","A sessão ainda se perde quando a instância termina."],
["Ativar proteção contra redução em todas as instâncias do grupo","Impede a redução e aumenta o custo."],
["Guardar as sessões no volume raiz do EBS de cada instância do grupo","O volume é local à instância; o problema continua."]],
"Regra geral: instâncias substituíveis exigem estado externo. Sessão persistente no balanceador só disfarça.",
["Crie o cluster com réplica em outra zona.","Ajuste a aplicação para gravar a sessão no cluster com TTL.","Libere a porta apenas para o security group da aplicação.","Desative a persistência no target group e encerre uma instância para testar."]);

add("dop","3.2","d321","Workers em EC2 processam mensagens do SQS. O grupo escala por CPU, mas a fila cresce porque o processamento é limitado por chamadas externas. Qual métrica usar para manter o tempo de espera sob controle?",1,[
["Acúmulo por instância: mensagens visíveis divididas pelas instâncias em serviço","Reflete o trabalho pendente por worker e funciona bem com target tracking."],
["Utilização média de memória do grupo publicada pelo agente do CloudWatch","Também não representa o trabalho pendente."],
["Número absoluto de mensagens visíveis na fila com meta fixa de 1.000 mensagens","Não varia em proporção à capacidade e gera escala instável."],
["Idade da instância mais antiga do grupo combinada com uma escala programada","Não tem relação com a demanda da fila."]],
"Target tracking precisa de métrica que caia quando a capacidade sobe. O total da fila não é proporcional ao grupo; o acúmulo por instância é.",
["Calcule o acúmulo aceitável: latência tolerada dividida pelo tempo por mensagem.","Use metric math com `ApproximateNumberOfMessagesVisible` e `GroupInServiceInstances`.","Crie a política de target tracking com essa meta.","Proteja contra término os workers que estejam processando."]);

add("dop","3.2","d322","Uma função Lambda grava em um banco RDS PostgreSQL. Em picos, a função abre milhares de conexões e o banco recusa novas. Qual solução exige menos mudanças na aplicação?",1,[
["Colocar um RDS Proxy entre a função e o banco e apontar a função para ele","Compartilha e reutiliza conexões; basta trocar o endpoint."],
["Aumentar a concorrência provisionada da função para evitar inicializações a frio","Mantém mais ambientes ativos e pode piorar as conexões."],
["Criar réplicas de leitura do RDS e distribuir as gravações entre elas","Réplicas não aceitam gravação."],
["Migrar os dados para o DynamoDB e reescrever as consultas da aplicação","Exige mudança profunda."]],
"Lambda com banco relacional e excesso de conexões aponta para RDS Proxy.",
["Guarde a credencial no Secrets Manager.","Crie o proxy nas mesmas sub-redes e associe o banco.","Troque o endpoint na função.","Acompanhe `DatabaseConnections` e evite recursos que fixam a sessão."]);

add("dop","3.2","d323","Uma API recebe rajadas imprevisíveis, e pedidos se perdem quando o serviço de processamento satura. Os pedidos podem ser processados em até dez minutos, mas nenhum pode se perder. O que propor? Escolha DUAS.",2,[
["Receber o pedido no API Gateway e gravá-lo em uma fila SQS antes de responder ao cliente","A fila absorve o pico e guarda o pedido com durabilidade."],
["Configurar uma fila de mensagens mortas com alarme para pedidos que falham várias vezes","Preserva mensagens problemáticas para análise."],
["Aumentar o tempo limite do API Gateway e manter o processamento síncrono","A saturação continua derrubando pedidos."],
["Publicar o pedido em um tópico SNS com uma única assinatura HTTP do serviço","Sem fila, falhas prolongadas ainda perdem mensagens."],
["Guardar os pedidos na memória do serviço e processá-los em lotes maiores","Uma reinicialização perde todos os pedidos."]],
"Tolerância a atraso com zero perda indica desacoplamento por fila durável, mais uma saída para mensagens com falha.",
["Crie a fila com tempo de visibilidade superior ao de processamento.","Integre o API Gateway ao SQS diretamente.","Defina a política de redrive para a fila de mensagens mortas.","Crie alarmes para `ApproximateAgeOfOldestMessage` e para mensagens na fila morta."]);

add("dop","3.3","d331","Uma aplicação interna tolera 24 horas de perda de dados e 12 horas parada. A diretoria quer proteção contra perda da Região com o menor custo possível. Qual estratégia escolher?",1,[
["Backup e restauração, com cópias em outra Região e infraestrutura recriada por IaC","Tem o menor custo e atende RPO de 24 h e RTO de 12 h."],
["Pilot light, com o banco replicado continuamente e os servidores desligados na outra Região","Atende, mas paga por replicação desnecessária."],
["Warm standby, com uma versão reduzida do ambiente sempre em execução","Custo bem maior que o necessário."],
["Ativo-ativo em duas Regiões, com roteamento por latência no Route 53","É a opção mais cara, para RTO próximo de zero."]],
"Escolha a estratégia mais barata que ainda cumpre RTO e RPO. Horas permitem backup e restauração.",
["Crie um plano do AWS Backup diário com cópia para outra Região.","Mantenha os templates e as AMIs disponíveis na Região de recuperação.","Escreva o runbook de restauração.","Meça o tempo real em um teste semestral."]);

add("dop","3.3","d332","A empresa quer proteger backups contra um administrador comprometido na conta de produção. As cópias não podem ser apagadas antes de 35 dias, nem mesmo pelo usuário raiz. O que fazer?",1,[
["Copiar para um cofre do AWS Backup em outra conta com Vault Lock em modo de conformidade","O modo de conformidade não pode ser removido após a carência, e a outra conta isola o acesso."],
["Copiar para um cofre do AWS Backup na mesma conta com Vault Lock em modo de governança","Usuários com permissão podem remover o bloqueio nesse modo."],
["Aplicar uma política de IAM que nega a exclusão de pontos de recuperação aos administradores","Um administrador pode alterar a política; o raiz não é limitado."],
["Ativar a proteção contra exclusão nos bancos e exportar os snapshots para o S3 Standard","Não impede a exclusão das cópias exportadas."]],
"'Nem mesmo o raiz' exige modo de conformidade. 'Administrador comprometido' pede outra conta.",
["Ative o backup entre contas no Organizations.","Crie na conta de backup um cofre com sua própria chave KMS.","Aplique o Vault Lock com retenção mínima de 35 dias e carência de ao menos 72 horas.","Configure a regra de cópia e teste a restauração."]);

add("dop","3.3","d333","Um site usa Route 53 com failover entre duas Regiões. Durante uma falha do banco na Região principal, o health check do endpoint `/` continuou verde e o failover não ocorreu. Qual é a correção?",1,[
["Apontar o health check para um endpoint que verifique as dependências críticas da aplicação","Reflete a capacidade real de atender, incluindo o banco."],
["Diminuir o TTL do registro DNS para que a troca se propague mais rapidamente entre todos os clientes","Acelera a troca, mas ela nunca foi disparada."],
["Trocar a política de failover por roteamento ponderado com pesos iguais","Enviaria metade do tráfego para a Região com falha."],
["Aumentar o limite de falhas do health check para evitar falsos positivos","Deixaria a detecção mais lenta."]],
"O failover só ocorre se o health check falhar. Pergunte o que ele realmente mede.",
["Crie `/saude` com uma consulta leve ao banco.","Configure o health check para essa rota com busca de texto.","Considere um health check calculado que combine alarmes do CloudWatch.","Simule a falha do banco e cronometre a troca."]);

add("dop","3.3","d334","Um processo grava em um volume EBS de uma única instância EC2, que precisa manter o mesmo IP privado e ID. Se houver falha do hardware subjacente, a instância deve voltar sozinha. Qual é a opção mais simples?",1,[
["Usar a recuperação automática da instância para falhas de verificação de status do sistema","Migra a instância para outro host mantendo ID, IP e volumes EBS."],
["Colocar a instância em um grupo do Auto Scaling com mínimo e máximo iguais a um e health check do EC2","Cria uma instância nova, com outro ID e sem o volume anterior."],
["Criar um alarme de verificação de status da instância com ação de encerramento","Encerrar destrói a instância em vez de recuperá-la."],
["Criar uma AMI diária e restaurá-la manualmente quando um alarme for disparado","Depende de intervenção e perde dados recentes."]],
"Mesmo ID e IP eliminam o Auto Scaling. Falha de hardware corresponde à verificação do sistema, não à da instância.",
["Confirme que o tipo suporta recuperação automática simplificada.","Se quiser controle explícito, crie um alarme para `StatusCheckFailed_System` com a ação de recuperar.","Adicione uma notificação por SNS.","Garanta que a aplicação inicie junto com o sistema."]);

add("dop","4.1","d411","A equipe precisa de alarmes de uso de memória e de disco para instâncias EC2, mas essas métricas não aparecem no CloudWatch. Por quê e o que fazer?",1,[
["O hipervisor não enxerga essas métricas; instalar o agente do CloudWatch nas instâncias","Memória e uso de disco vêm de dentro do sistema operacional."],
["O monitoramento detalhado está desligado; ativá-lo para receber dados a cada minuto","Muda a frequência das métricas existentes, sem adicionar memória."],
["Falta uma trilha do CloudTrail; criá-la com eventos de dados das instâncias EC2","O CloudTrail registra chamadas de API."],
["O papel da instância não permite leitura; adicionar `cloudwatch:GetMetricData` a ele","Ler métricas não faz com que elas sejam publicadas."]],
"CPU e rede são vistas de fora. Memória e espaço em disco exigem agente.",
["Anexe ao papel a política `CloudWatchAgentServerPolicy`.","Instale o agente pelo Systems Manager.","Defina `mem_used_percent` e `disk_used_percent` na configuração.","Crie os alarmes no namespace `CWAgent`."]);

add("dop","4.1","d412","Logs de aplicações de 40 contas devem chegar quase em tempo real a um bucket central na conta de segurança, para análise posterior. Qual arquitetura gerenciada usar?",1,[
["Filtros de assinatura do CloudWatch Logs para um destino central com Data Firehose e entrega no S3","Entrega contínua, entre contas e sem servidores."],
["Tarefas de exportação do CloudWatch Logs para o S3 executadas a cada hora em cada conta","A exportação é em lote e tem limite de uma tarefa ativa por conta e Região."],
["Uma instância EC2 central que consulta os logs de cada conta e grava os arquivos no bucket central","Exige manter servidor e lidar com limites de API."],
["Metric streams do CloudWatch das 40 contas enviados ao bucket por meio do Data Firehose","Transmite métricas, não logs."]],
"'Quase em tempo real' descarta exportação. Logs em fluxo usam filtro de assinatura; metric streams servem só para métricas.",
["Na conta central, crie o Firehose com destino S3.","Crie um destino do CloudWatch Logs com política que aceite a organização.","Implante o filtro de assinatura em cada conta com StackSets.","Consulte com o Athena usando partições por conta e data."]);

add("dop","4.1","d413","Uma aplicação grava `ERRO_PAGAMENTO` no CloudWatch Logs. A equipe quer um alarme quando houver mais de cinco ocorrências em um minuto, sem alterar o código. O que fazer?",1,[
["Criar um filtro de métrica no grupo de logs e um alarme sobre a métrica gerada","Converte ocorrências no log em métrica, sem mudar a aplicação."],
["Publicar uma métrica personalizada com `PutMetricData` a cada erro encontrado","Exige mudar o código."],
["Agendar uma consulta do Logs Insights e ler o resultado no painel da equipe","Depende de alguém olhar; não gera o alarme pedido."],
["Exportar os logs para o S3 e contar as ocorrências com uma consulta do Athena","Atraso muito maior que um minuto."]],
"Texto em log que precisa virar alarme é filtro de métrica.",
["Crie o filtro com o padrão `ERRO_PAGAMENTO` e valor 1.","Defina o valor padrão como 0.","Crie o alarme: soma maior que 5 em um período de 60 segundos.","Gere entradas de teste e confirme o aviso. O filtro só conta eventos novos."]);

add("dop","4.1","d414","Logs de auditoria no CloudWatch Logs devem ser criptografados com uma chave controlada pela empresa, mantidos 90 dias para consulta e arquivados por sete anos com baixo custo. Quais DUAS ações atendem?",2,[
["Associar uma chave KMS gerenciada pelo cliente ao grupo de logs e definir retenção de 90 dias","Cumpre a criptografia e o período de consulta."],
["Enviar os logs ao S3 e usar ciclo de vida para mover os objetos ao S3 Glacier Deep Archive","É a classe de menor custo para retenção longa."],
["Manter os logs no CloudWatch Logs com retenção de sete anos na classe Standard","Cumpre o prazo com custo muito maior."],
["Guardar os logs em volumes EBS do tipo st1 com snapshots mensais automáticos","Mais caro e trabalhoso que o arquivamento em S3."],
["Ativar a criptografia padrão do serviço e solicitar ao suporte a posse da chave","A chave padrão pertence à AWS e não pode ser transferida."]],
"Separe por fase: consulta no CloudWatch e arquivo longo no Glacier Deep Archive.",
["Autorize `logs.<região>.amazonaws.com` na política da chave.","Execute `aws logs associate-kms-key`.","Defina a retenção com `put-retention-policy`.","Crie a entrega ao S3 e a regra de ciclo de vida com expiração em sete anos."]);

add("dop","4.2","d421","O tráfego de uma loja varia muito por hora e por dia da semana. Alarmes com limite fixo geram falsos positivos de madrugada e não percebem quedas ao meio-dia. O que usar?",1,[
["Um alarme com detecção de anomalia do CloudWatch, baseado na faixa esperada da métrica","O modelo aprende padrões por hora e dia e alerta fora da faixa."],
["Dois alarmes com limites fixos diferentes, ativados e desativados por uma função agendada","Exige manutenção e continua sem acompanhar o padrão semanal."],
["Um alarme composto que combina CPU, memória e latência com o operador lógico OR","Combina sinais, mas ainda com limites fixos."],
["Um painel com a métrica da semana anterior sobreposta para comparação visual pela equipe","Depende de observação humana."]],
"Sazonalidade combinada com limite fixo inadequado indica detecção de anomalia.",
["No alarme, escolha Anomaly detection como tipo de limite.","Ajuste a largura da faixa, por exemplo 2 desvios.","Exclua do treinamento períodos atípicos.","Escolha alertar acima, abaixo ou fora da faixa."]);

add("dop","4.2","d422","Uma requisição passa por API Gateway, três funções Lambda e DynamoDB. Alguns clientes relatam lentidão, e a equipe precisa localizar o trecho lento e filtrar por ID de cliente. O que fazer?",1,[
["Ativar o X-Ray e registrar o ID do cliente como anotação nos segmentos","Mostra o tempo por trecho, e anotações são indexadas para filtro."],
["Ativar o X-Ray e registrar o ID do cliente como metadado nos segmentos","Metadados não são indexados e não servem para filtrar."],
["Ativar o CloudTrail com eventos de dados e procurar o ID nas chamadas","Audita chamadas; não mede a latência entre serviços."],
["Ativar os VPC Flow Logs e correlacionar os endereços IP com os clientes","Mostra fluxos de rede, sem contexto de requisição."]],
"Trecho lento em sistema distribuído é rastreamento. Para filtrar, use anotação e não metadado.",
["Ative o rastreamento ativo no API Gateway e nas funções.","Instrumente o SDK para capturar chamadas ao DynamoDB.","Adicione a anotação `cliente_id`.","Filtre com `annotation.cliente_id = \"123\" AND responsetime > 2`."]);

add("dop","4.2","d423","Dezenas de alarmes disparam juntos quando o banco falha, e o plantonista recebe um aviso para cada um. A equipe quer um único aviso, só quando houver erro na API e problema no banco ao mesmo tempo. O que usar?",1,[
["Um alarme composto com expressão AND e notificação apenas nele","Avalia o estado dos outros alarmes e envia um só aviso."],
["Um tópico SNS com filtro de assinatura pelo nome do alarme principal","Reduz mensagens, mas não avalia a combinação de estados."],
["Uma expressão de metric math que some CPU do banco e erros da API","Somar grandezas diferentes não representa a condição."],
["Um aumento do número de períodos de avaliação em cada alarme existente","Atrasa os avisos sem uni-los."]],
"Reduzir ruído combinando estados de alarmes é a finalidade do alarme composto.",
["Remova as ações dos alarmes individuais.","Crie o composto com `ALARM(api-5xx) AND ALARM(db-cpu)`.","Associe o tópico SNS só ao composto.","Use supressão de ações durante manutenções."]);

add("dop","4.3","d431","Um security group não pode permitir SSH aberto para `0.0.0.0/0`. A correção deve ser automática, inclusive para recursos já existentes. Qual solução tem o menor esforço?",1,[
["Regra gerenciada `restricted-ssh` do AWS Config com remediação automática por documento do Systems Manager","Avalia recursos novos e existentes e corrige com documento pronto."],
["Regra do EventBridge para `AuthorizeSecurityGroupIngress` que aciona uma função Lambda de correção imediata","Só reage a mudanças novas e exige código."],
["Amazon Inspector com alertas de alcance de rede enviados à equipe por meio de um tópico SNS","Apenas avisa; não corrige."],
["Uma SCP que nega `ec2:AuthorizeSecurityGroupIngress` para todos os usuários das contas","Bloqueia toda regra de entrada, inclusive legítima, e ignora as existentes."]],
"'Recursos existentes' favorece o Config, que avalia estado. EventBridge reage só a eventos.",
["Ative o gravador do Config para security groups.","Adicione a regra `restricted-ssh`.","Associe `AWS-DisablePublicAccessForSecurityGroup` como remediação automática.","Defina o papel de execução e o número de tentativas."]);

add("dop","4.3","d432","Eventos de várias contas devem acionar uma automação na conta central de operações. Qual é a configuração correta com o EventBridge?",1,[
["Criar regras nas contas de origem que enviem ao barramento central, cuja política autorize a organização","A política de recurso aceita as contas, e as regras encaminham os eventos."],
["Criar regras no barramento central que leiam diretamente os eventos padrão das demais contas da organização","Uma regra só enxerga eventos do próprio barramento."],
["Criar um tópico SNS em cada conta e inscrever o barramento central como assinante","O barramento de eventos não é um tipo de assinante do SNS."],
["Criar uma trilha de organização no CloudTrail e apontá-la para o barramento da conta central","Trilhas entregam ao S3 e ao CloudWatch Logs."]],
"Entre contas são sempre dois lados: quem envia tem regra e papel; quem recebe tem política de recurso.",
["No barramento central, permita `events:PutEvents` com a condição `aws:PrincipalOrgID`.","Implante a regra de encaminhamento nas contas com StackSets.","Crie a regra e o destino na conta central.","Adicione uma fila de mensagens mortas ao destino."]);

add("dop","4.3","d433","Uma loja sabe que o tráfego triplica todo dia às 9h, e as instâncias levam sete minutos para ficar prontas. Com target tracking, há lentidão nos primeiros minutos. Quais DUAS ações melhoram a situação?",2,[
["Adicionar escala preditiva ao grupo do Auto Scaling para provisionar antes do pico","Usa o histórico para lançar capacidade antecipadamente."],
["Criar um warm pool com instâncias já inicializadas para o grupo","Reduz o tempo entre o lançamento e o serviço."],
["Aumentar o período de aquecimento da política para quinze minutos","Faz o grupo reagir mais devagar."],
["Trocar o target tracking por uma política baseada em alarme de disco","Disco não representa a demanda."],
["Reduzir a capacidade máxima do grupo para evitar excesso de instâncias","Limita a resposta ao pico."]],
"Pico previsível pede antecipação; inicialização lenta pede instâncias pré-aquecidas.",
["Ative a escala preditiva em modo somente previsão e confira.","Mude para previsão e escala.","Crie o warm pool com instâncias paradas.","Mantenha o target tracking para variações inesperadas."]);

add("dop","4.3","d434","Uma automação deve ser acionada quando qualquer pessoa entrar no console com o usuário raiz, em qualquer conta. Qual fonte e qual serviço usar?",1,[
["Evento de login do console registrado pelo CloudTrail e uma regra do EventBridge","O login gera evento via CloudTrail, que a regra filtra por `userIdentity.type` igual a `Root`."],
["Relatório de credenciais do IAM e uma função Lambda executada uma vez por dia","A detecção poderia demorar um dia."],
["VPC Flow Logs e um filtro de métrica com o endereço IP de origem da pessoa","O login no console não passa pela VPC."],
["AWS Trusted Advisor e a verificação de MFA ativado no usuário raiz da conta","Verifica configuração, não uso."]],
"Ação de identidade em tempo quase real é CloudTrail com EventBridge. Atenção à Região em que o evento de login é registrado.",
["Garanta uma trilha ativa em cada conta.","Crie a regra com `detail-type` igual a `AWS Console Sign In via CloudTrail`.","Filtre `detail.userIdentity.type: [\"Root\"]`.","Encaminhe ao barramento central e publique no SNS."]);
