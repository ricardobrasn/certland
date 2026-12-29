// Conteúdo de Azure e Google Cloud, laboratórios e modelos de plano.
// As questões e fichas da AWS vêm da pasta dados/.
CERTS.az104 = { nome: "Azure Administrator", codigo: "AZ-104", dominios: [
  { n: 1, nome: "Identidades e governança", peso: 25, tarefas: [["1.1", "Regras, travas e organização", []]] },
  { n: 2, nome: "Armazenamento", peso: 20, tarefas: [["2.1", "Redundância e acesso a blobs", []]] },
  { n: 3, nome: "Computação", peso: 25, tarefas: [["3.1", "Conjuntos de VMs e App Service", []]] },
  { n: 4, nome: "Redes virtuais", peso: 15, tarefas: [["4.1", "Conexão entre redes e acesso seguro", []]] },
  { n: 5, nome: "Monitoramento e backup", peso: 15, tarefas: [["5.1", "Logs e proteção de dados", []]] }] };
CERTS.ace = { nome: "Associate Cloud Engineer", codigo: "ACE", dominios: [
  { n: 1, nome: "Preparar o ambiente", peso: 25, tarefas: [["1.1", "Projetos, cobrança e APIs", []]] },
  { n: 2, nome: "Planejar e implantar", peso: 30, tarefas: [["2.1", "Contêineres e armazenamento", []]] },
  { n: 3, nome: "Operar a solução", peso: 25, tarefas: [["3.1", "Frotas de VMs e logs", []]] },
  { n: 4, nome: "Acesso e segurança", peso: 20, tarefas: [["4.1", "IAM e contas de serviço", []]] }] };

const add2 = (ficha, ...a) => { add(...a); SERVICOS_POR_QUESTAO[a[2]] = [ficha]; };
add2("azpolicy","az104","1.1","a111","Sua empresa quer que nenhuma equipe crie recursos fora da região Brazil South, em todas as assinaturas. O que usar?",1,[
["Azure Policy com efeito de negação, atribuída ao grupo de gerenciamento","A política avalia cada criação e vale para todas as assinaturas abaixo do grupo."],
["Azure RBAC com a função Leitor atribuída às equipes em cada assinatura","Impede qualquer criação, inclusive na região certa."],
["Uma trava CanNotDelete aplicada ao grupo de recursos de cada equipe","Travas evitam exclusão; não controlam região."],
["Um orçamento com alerta para gastos registrados em outras regiões","Avisa depois e não impede."]],
"RBAC responde quem pode agir; Policy responde o que pode existir.",
["Abra Policy e escolha a definição Allowed locations.","Atribua ao grupo de gerenciamento.","Informe Brazil South.","Teste criando um recurso em outra região."]);
add2("azlock","az104","1.1","a112","Um banco de produção foi excluído por engano por alguém com função Proprietário. Como evitar que isso se repita sem tirar a função da pessoa?",1,[
["Aplicar uma trava do tipo CanNotDelete ao recurso","A exclusão falha para todos até a trava ser removida."],
["Aplicar uma marca com o texto produção ao recurso","Marcas organizam; não protegem."],
["Mover o banco para outro grupo de recursos vazio","A pessoa continua podendo excluir."],
["Ativar a autenticação multifator para a pessoa","Confirma a identidade, não impede o engano."]],
"A pista é 'sem tirar a função'. Travas valem inclusive para proprietários.",
["Abra o recurso e escolha Locks.","Crie a trava Delete.","Tente excluir e confirme o bloqueio.","Restrinja quem pode remover travas."]);
add2("azstorage","az104","2.1","a211","Os dados de uma conta de armazenamento precisam sobreviver à perda de uma região e continuar legíveis na região secundária a qualquer momento. Qual redundância escolher?",1,[
["RA-GRS","Copia para outra região e mantém leitura no ponto secundário."],
["LRS","Mantém cópias em um único data center."],
["ZRS","Protege contra falha de zona, na mesma região."],
["GRS","Copia para outra região, mas só permite leitura após failover."]],
"Decodifique as siglas: G é geográfico, Z é zona e RA é acesso de leitura.",
["Abra a conta de armazenamento.","Em Redundancy, escolha RA-GRS.","Anote o ponto de extremidade secundário.","Ajuste a aplicação para ler dele em caso de falha."]);
add2("azsas","az104","2.1","a212","Um parceiro precisa baixar um único arquivo do Blob Storage nas próximas 24 horas, sem ter conta no seu diretório. Qual é a forma mais segura?",1,[
["Gerar uma SAS de delegação de usuário para o blob, com leitura e validade de 24 horas","Limita objeto, permissão e prazo, e é assinada com credenciais do Entra ID."],
["Enviar ao parceiro uma das chaves de acesso da conta de armazenamento","Dá controle total sobre todos os dados."],
["Tornar o contêiner público e avisar o parceiro quando for removido","Expõe os arquivos a qualquer pessoa."],
["Criar uma SAS de conta com todas as permissões e sem data de término","É ampla e permanente."]],
"Acesso temporário e limitado é SAS. Entre os tipos, prefira a de delegação de usuário.",
["Escolha o blob e Generate SAS.","Selecione User delegation key.","Marque só leitura e defina o prazo.","Envie a URL somente por HTTPS."]);
add2("vmss","az104","3.1","a311","Uma aplicação roda em máquinas virtuais idênticas e o tráfego varia ao longo do dia. A quantidade de VMs deve acompanhar a demanda automaticamente. O que usar?",1,[
["Conjunto de Dimensionamento de Máquinas Virtuais com regras de autoscale","Cria e remove instâncias iguais conforme a métrica."],
["Conjunto de disponibilidade com o dobro de máquinas virtuais","Aumenta a disponibilidade, sem ajustar a quantidade."],
["Uma máquina virtual maior com redimensionamento manual","Exige parada e ação humana."],
["Azure Site Recovery replicando as máquinas virtuais","Serve à recuperação de desastres."]],
"Máquinas iguais com quantidade variável: conjunto de dimensionamento.",
["Crie o conjunto a partir da imagem.","Associe um balanceador.","Defina mínimo, máximo e regra de CPU.","Gere carga e observe."]);
add2("appservice","az104","3.1","a312","Um site no App Service precisa de uma nova versão testada antes, sem parada na troca e com volta rápida. O que usar?",1,[
["Slots de implantação com troca entre homologação e produção","A troca aquece a nova versão e pode ser desfeita com outra troca."],
["Um backup do aplicativo restaurado quando houver erro","A volta é lenta e causa parada."],
["Uma segunda assinatura com o site e alteração manual do DNS","Trabalhoso e dependente de propagação."],
["Publicação direta em produção durante a madrugada","Não permite testar antes."]],
"Testar, trocar sem parada e voltar rápido são as três marcas dos slots.",
["Use o plano Standard ou superior.","Crie o slot homologação.","Marque as configurações próprias de cada slot.","Valide e execute Swap."]);
add2("vnetpeer","az104","4.1","a411","Duas redes virtuais, uma no Brasil e outra nos Estados Unidos, precisam trocar tráfego privado pela rede da Microsoft, com baixa latência e sem gateways. O que usar?",1,[
["Emparelhamento global de redes virtuais","Liga as redes diretamente pelo backbone da Microsoft."],
["VPN site a site entre as duas redes virtuais","Exige gateways e limita a banda."],
["Endereços IP públicos com regras de firewall","O tráfego não usaria endereços privados."],
["Azure Front Door entre as duas redes virtuais","É entrada global para aplicações web."]],
"Sem gateway e pela rede privada: emparelhamento. Confira se os endereços não se sobrepõem.",
["Verifique os intervalos de IP.","Crie o emparelhamento nos dois sentidos.","Confirme o estado Connected.","Teste a comunicação pelos IPs privados."]);
add2("bastion","az104","4.1","a412","Administradores precisam acessar VMs por RDP e SSH pelo navegador, sem que elas tenham IP público. O que implantar?",1,[
["Azure Bastion na rede virtual","Faz a ponte por TLS e mantém as VMs só com IP privado."],
["Uma regra do NSG liberando 3389 e 22 para a internet","Expõe as VMs, que ainda precisariam de IP público."],
["Um Azure Load Balancer público com regras de NAT","Publica as portas de administração."],
["O Azure Firewall com registro de todas as conexões","Filtra tráfego, sem oferecer acesso pelo navegador."]],
"RDP ou SSH pelo navegador sem IP público é a definição do Bastion.",
["Crie a sub-rede AzureBastionSubnet.","Implante o Bastion.","Remova os IPs públicos das VMs.","Conecte pelo portal."]);
add2("loganalytics","az104","5.1","a511","Logs de 50 VMs precisam ficar em um só lugar para consultas com KQL e alertas. Qual destino usar?",1,[
["Um workspace do Log Analytics","Centraliza logs do Azure Monitor e aceita KQL."],
["Uma conta de armazenamento em camada fria","Arquiva, mas não oferece consulta direta com KQL e alertas."],
["O log de atividades de cada assinatura","Registra operações de controle, não logs das VMs."],
["O Azure Advisor com recomendações diárias","Recomenda melhorias; não guarda logs."]],
"KQL e centralização indicam Log Analytics.",
["Crie o workspace.","Instale o Azure Monitor Agent.","Associe uma regra de coleta de dados.","Crie um alerta a partir de uma consulta."]);
add2("azbackup","az104","5.1","a512","As VMs precisam de backup diário com retenção de 30 dias e proteção contra exclusão acidental dos backups. O que configurar?",1,[
["Azure Backup em um cofre dos Serviços de Recuperação, com exclusão reversível","Agenda, retém e permite recuperar backups excluídos por um período."],
["Instantâneos manuais dos discos guardados no mesmo grupo de recursos","Não têm agenda nem proteção."],
["Um conjunto de disponibilidade com três máquinas virtuais iguais","Replica o serviço, não guarda versões."],
["Armazenamento ZRS para os discos gerenciados das máquinas","Protege contra falha de zona, não contra exclusão."]],
"Redundância não é backup: é preciso voltar no tempo.",
["Crie o cofre na região das VMs.","Defina a política diária com 30 dias.","Confirme a exclusão reversível.","Restaure uma VM de teste."]);

add2("gcpproj","ace","1.1","g111","Uma empresa quer separar desenvolvimento e produção no Google Cloud, com permissões e custos independentes. Qual é a prática recomendada?",1,[
["Um projeto para cada ambiente, organizados em pastas","O projeto é a fronteira natural de recursos, permissões e custo."],
["Um só projeto, com nomes de recursos diferentes por ambiente","Permissões e cotas ficam misturadas."],
["Um só projeto, com uma região para cada ambiente","Região não separa permissões."],
["Uma organização separada para cada ambiente","Exagera na separação e complica a gestão."]],
"Pense na hierarquia: organização, pastas, projetos e recursos.",
["Crie as pastas Desenvolvimento e Produção.","Crie um projeto em cada uma.","Atribua funções na pasta.","Vincule a conta de faturamento."]);
add2("gbudget","ace","1.1","g112","Você criou um orçamento de R$ 1.000 com alerta em 100%. O gasto passou do valor e os recursos continuaram ligados. Por quê?",1,[
["Orçamentos avisam, mas não interrompem o uso por padrão","Para agir, é preciso automatizar a partir da notificação."],
["O alerta só funciona quando configurado em 50% ou menos","Qualquer percentual pode ser usado."],
["Orçamentos valem somente para o Compute Engine","Podem cobrir todos os serviços."],
["O orçamento precisa ser criado em cada região usada","Ele é ligado à conta de faturamento."]],
"Alerta não é limite. Essa diferença aparece muito na prova.",
["Defina alertas em 50%, 90% e 100%.","Envie a notificação a um tópico do Pub/Sub.","Ligue uma função que reaja ao aviso.","Teste em um projeto sem importância."]);
add2("gapi","ace","1.1","g113","Em um projeto novo, o comando para criar um cluster do GKE falha dizendo que a API não está ativada. O que fazer?",1,[
["Executar `gcloud services enable container.googleapis.com`","Ativa a API do GKE no projeto."],
["Executar `gcloud auth login` com outra conta de usuário","O problema não é de autenticação."],
["Executar `gcloud config set compute/zone` para outra zona","A zona não ativa APIs."],
["Executar `gcloud projects delete` e recriar o projeto","O projeto novo teria a mesma falta."]],
"Cada serviço tem uma API que precisa estar ativa no projeto.",
["Confira o projeto com `gcloud config list`.","Ative a API.","Aguarde a propagação.","Repita o comando."]);
add2("cloudrun","ace","2.1","g211","Um contêiner sem estado responde a HTTP e passa horas sem acesso. Você quer pagar só pelo uso e não gerenciar servidores. Onde executar?",1,[
["Cloud Run","Executa contêineres e pode reduzir a zero quando não há requisições."],
["Compute Engine com um grupo de instâncias","Exige gerenciar VMs e manter ao menos uma ativa para atender."],
["GKE Standard com três nós","Cobra pelos nós, mesmo ociosos."],
["App Engine flexível","Mantém ao menos uma instância ativa."]],
"Contêiner HTTP, sem estado e com escala a zero: Cloud Run.",
["Envie a imagem ao Artifact Registry.","Execute `gcloud run deploy`.","Defina o máximo de instâncias.","Ajuste quem pode invocar o serviço."]);
add2("gke","ace","2.1","g212","A equipe precisa de Kubernetes, mas não quer cuidar de nós, atualizações do sistema e dimensionamento da infraestrutura. Qual opção escolher?",1,[
["GKE no modo Autopilot","O Google gerencia os nós, e você cuida das cargas."],
["GKE no modo Standard com nós preemptivos","Você continua gerenciando os nós."],
["Kubernetes instalado em VMs do Compute Engine","Toda a operação fica com a equipe."],
["Cloud Functions com um gatilho para cada pod","Não executa Kubernetes."]],
"Kubernetes sem cuidar de nós é Autopilot.",
["Crie o cluster com `gcloud container clusters create-auto`.","Defina os recursos pedidos por pod.","Implante com `kubectl apply`.","Acompanhe o custo por pod."]);
add2("gcs","ace","2.1","g213","Documentos fiscais serão guardados por cinco anos e acessados menos de uma vez por ano. Qual classe do Cloud Storage tem o menor custo de armazenamento?",1,[
["Archive","É a mais barata para guardar, com acesso inferior a uma vez por ano."],
["Coldline","É indicada para acesso a cada trimestre."],
["Nearline","É indicada para acesso mensal."],
["Standard","É indicada para acesso frequente."]],
"Associe a frequência: Nearline mensal, Coldline trimestral, Archive anual.",
["Crie o bucket com a classe Archive.","Defina uma política de retenção de cinco anos.","Adicione regra de exclusão ao final.","Considere o custo de recuperação."]);
add2("mig","ace","3.1","g311","Uma aplicação em VMs às vezes trava, embora a máquina continue ligada. As instâncias travadas devem ser recriadas automaticamente. O que configurar?",1,[
["Um grupo gerenciado de instâncias com autorrecuperação por verificação de integridade","Verifica a aplicação e recria a instância que não responde."],
["Um grupo não gerenciado de instâncias com um balanceador de carga","O balanceador desvia o tráfego, mas nada é recriado."],
["A opção de reinício automático nas configurações de cada máquina virtual","Age quando a VM para, não quando a aplicação trava."],
["Um instantâneo diário do disco com restauração feita pela equipe","Depende de ação manual."]],
"VM ligada com aplicação travada exige verificação no nível da aplicação.",
["Crie o modelo de instância.","Crie o grupo gerenciado.","Associe a verificação de integridade.","Defina a espera inicial e simule uma falha."]);
add2("glogging","ace","3.1","g312","A auditoria pede logs guardados por dois anos e disponíveis para consultas em SQL. O que configurar?",1,[
["Um coletor do Cloud Logging que exporte para o BigQuery","Encaminha os logs a um conjunto de dados consultável em SQL."],
["Um painel do Cloud Monitoring compartilhado com a auditoria","Mostra métricas, não guarda os logs."],
["Uma captura de tela mensal do Explorador de registros","Não é consultável nem confiável."],
["Um alerta baseado em logs enviado por e-mail à auditoria","Avisa sobre eventos, sem armazená-los."]],
"Retenção longa e SQL: exporte com um coletor (sink) para o BigQuery.",
["Crie o conjunto de dados.","Crie o coletor com filtro.","Dê ao coletor permissão de escrita.","Defina a expiração das partições."]);
add2("gsa","ace","4.1","g411","Uma aplicação em uma VM do Compute Engine precisa ler um bucket. Qual é a forma recomendada de autenticação?",1,[
["Associar à VM uma conta de serviço com permissão de leitura no bucket","As credenciais são temporárias e obtidas automaticamente."],
["Baixar uma chave JSON da conta de serviço e copiá-la para o disco","Chaves de longa duração podem vazar."],
["Usar o login pessoal de um administrador dentro da VM","Mistura identidades e dá acesso demais."],
["Tornar o bucket público somente durante a execução","Expõe os dados."]],
"Carga dentro do Google Cloud não precisa de chave baixada.",
["Crie a conta de serviço.","Dê `roles/storage.objectViewer` no bucket.","Associe-a à VM.","Teste com a biblioteca cliente."]);
add2("giam","ace","4.1","g412","Uma analista precisa somente consultar dados no BigQuery. Qual abordagem segue o privilégio mínimo?",1,[
["Conceder funções predefinidas de leitura de dados e de execução de consultas","Dá apenas o que a tarefa exige."],
["Conceder a função básica Editor no projeto inteiro","Permite alterar quase todos os recursos."],
["Conceder a função básica Proprietário por tempo limitado","É a mais ampla de todas."],
["Compartilhar a conta de serviço usada pela aplicação","Perde a rastreabilidade."]],
"Evite funções básicas. Prefira as predefinidas, no menor escopo possível.",
["Conceda `roles/bigquery.dataViewer` no conjunto de dados.","Conceda `roles/bigquery.jobUser` no projeto.","Prefira grupos a pessoas.","Revise com o recomendador do IAM."]);

Object.assign(SERVICOS, {
  azpolicy: ["Azure Policy", "Serviço que define e verifica regras sobre os recursos do Azure.", ["Nega recursos fora do padrão", "Avalia o que já existe", "Corrige configurações com tarefas de remediação", "Agrupa regras em iniciativas"], "Governança automática em muitas assinaturas.", "RBAC controla quem age; Policy controla o que pode existir."],
  azlock: ["Travas de recursos do Azure", "Proteção contra exclusão ou alteração acidental.", ["CanNotDelete impede a exclusão", "ReadOnly impede alterações", "Vale para assinatura, grupo ou recurso", "É herdada pelos recursos filhos"], "Segurança extra em recursos críticos.", "A trava protege o recurso, não o conteúdo dentro dele."],
  azstorage: ["Redundância do Azure Storage", "Opções de cópia dos dados de uma conta de armazenamento.", ["LRS copia em um data center", "ZRS copia entre zonas", "GRS e GZRS copiam para outra região", "O prefixo RA libera leitura na região secundária"], "Equilíbrio entre custo e proteção.", "Redundância repete também a exclusão; ela não substitui o backup."],
  azsas: ["Assinatura de acesso compartilhado (SAS)", "URL assinada que concede acesso limitado a dados do Azure Storage.", ["Define permissões", "Define prazo e IPs aceitos", "Alcança um objeto, um contêiner ou serviços", "Pode ser assinada com o Entra ID"], "Acesso temporário sem entregar chaves da conta.", "A chave da conta dá acesso total; a SAS dá só o necessário."],
  vmss: ["Conjuntos de Dimensionamento de VMs", "Grupo de máquinas virtuais iguais gerenciado como uma unidade.", ["Ajusta a quantidade por métrica ou agenda", "Distribui entre zonas", "Atualiza a imagem aos poucos", "Trabalha com balanceadores"], "Capacidade que acompanha a demanda.", "Conjunto de disponibilidade protege contra falhas, mas não escala."],
  appservice: ["Azure App Service", "Plataforma gerenciada para sites e APIs.", ["Hospeda código ou contêineres", "Troca versões com slots", "Escala automaticamente", "Cuida de certificados e domínios"], "Publicar aplicações sem administrar servidores.", "Em VMs você cuida do sistema; no App Service, só da aplicação."],
  vnetpeer: ["Emparelhamento de redes virtuais", "Ligação direta entre redes virtuais do Azure.", ["Usa IPs privados", "Funciona entre regiões", "Dispensa gateway", "Aproveita a rede da Microsoft"], "Comunicação rápida entre redes.", "Não é transitivo: cada par precisa da sua ligação ou de um hub."],
  bastion: ["Azure Bastion", "Serviço de acesso seguro a máquinas virtuais.", ["Abre RDP e SSH pelo navegador", "Dispensa IP público nas VMs", "Usa TLS na conexão", "Fica dentro da sua rede virtual"], "Administração sem expor portas.", "O Firewall filtra o tráfego; o Bastion dá o acesso remoto."],
  loganalytics: ["Log Analytics", "Espaço do Azure Monitor onde logs são guardados e consultados.", ["Reúne logs de várias origens", "Consulta com KQL", "Alimenta alertas e painéis", "Define a retenção"], "Diagnóstico em um só lugar.", "Métricas mostram números no tempo; logs trazem o detalhe."],
  azbackup: ["Azure Backup", "Serviço gerenciado de backup do Azure.", ["Protege VMs, bancos e arquivos", "Segue políticas de agenda e retenção", "Recupera backups excluídos", "Restaura para outra região, quando configurado"], "Voltar no tempo após erro ou ataque.", "Site Recovery mantém o serviço no ar; Backup guarda versões."],
  gcpproj: ["Projetos e pastas do Google Cloud", "Estrutura que organiza recursos, permissões e custos.", ["Projeto agrupa recursos", "Pasta agrupa projetos", "Permissões descem pela hierarquia", "O custo é acompanhado por projeto"], "Ambientes separados e fáceis de governar.", "O nome do projeto pode mudar; o ID, não."],
  gbudget: ["Orçamentos do Cloud Billing", "Acompanhamento de gastos com alertas.", ["Compara gasto e previsão com um valor", "Envia e-mail", "Publica no Pub/Sub", "Filtra por projeto e serviço"], "Perceber cedo que o custo saiu do plano.", "Orçamento avisa; ele não desliga nada sozinho."],
  gapi: ["APIs e serviços do Google Cloud", "Controle de quais serviços um projeto pode usar.", ["Ativa e desativa APIs", "Mostra uso e erros", "Aplica cotas", "Gerencia credenciais"], "Projetos com apenas o necessário ativado.", "API ativa não dá permissão; isso cabe ao IAM."],
  cloudrun: ["Cloud Run", "Execução de contêineres sem servidores para gerenciar.", ["Atende requisições e eventos", "Escala de zero a muitas instâncias", "Divide tráfego entre revisões", "Executa tarefas em lote com jobs"], "Do contêiner à URL em minutos, pagando pelo uso.", "GKE dá controle do Kubernetes; Cloud Run dispensa o cluster."],
  gke: ["Google Kubernetes Engine (GKE)", "Kubernetes gerenciado pelo Google.", ["Opera o plano de controle", "Autopilot gerencia os nós", "Standard dá controle dos nós", "Escala pods e infraestrutura"], "Kubernetes com menos operação.", "No Autopilot, paga-se em geral pelo que os pods pedem; no Standard, pelos nós."],
  gcs: ["Cloud Storage", "Armazenamento de objetos do Google Cloud.", ["Oferece quatro classes de acesso", "Move objetos com ciclo de vida", "Retém dados por política", "Replica em região, duas regiões ou várias"], "Guardar qualquer volume pelo menor custo adequado.", "Classe mais barata para guardar custa mais para ler."],
  mig: ["Grupos gerenciados de instâncias", "Frota de VMs iguais criada a partir de um modelo.", ["Escala automaticamente", "Recria instâncias com falha", "Atualiza a versão aos poucos", "Distribui entre zonas"], "VMs que se recuperam sozinhas.", "Grupos não gerenciados não criam nem recuperam VMs."],
  glogging: ["Cloud Logging", "Serviço central de logs do Google Cloud.", ["Coleta logs dos serviços", "Pesquisa no Explorador de registros", "Exporta com coletores", "Cria métricas a partir de logs"], "Investigação e auditoria centralizadas.", "Monitoring trata de métricas; Logging, de registros."],
  gsa: ["Contas de serviço", "Identidade usada por aplicações, não por pessoas.", ["Associa-se a VMs, Cloud Run e GKE", "Recebe funções do IAM", "Fornece credenciais temporárias", "Pode ser usada por personificação"], "Autenticação sem senha no código.", "Evite chaves JSON; use a conta associada ao recurso."],
  giam: ["IAM do Google Cloud", "Controle de quem pode fazer o quê, em qual recurso.", ["Funções básicas são amplas", "Funções predefinidas são específicas", "Funções personalizadas cobrem exceções", "Condições limitam por tempo ou recurso"], "Privilégio mínimo com gestão por grupos.", "Permissões se acumulam ao descer pela hierarquia."]
});

window.CURSOS = [
  { id: "sap", nuvem: "aws", nivel: "Profissional" }, { id: "dop", nuvem: "aws", nivel: "Profissional" },
  { id: "az104", nuvem: "azure", nivel: "Associado" }, { id: "az305", nuvem: "azure", nivel: "Especialista", nome: "Azure Solutions Architect", codigo: "AZ-305" },
  { id: "ace", nuvem: "google", nivel: "Associado" }, { id: "pca", nuvem: "google", nivel: "Profissional", nome: "Professional Cloud Architect", codigo: "PCA" }];
window.NUVENS = { aws: "AWS", azure: "Azure", google: "Google Cloud" };

// tem: trechos que o comando precisa conter, em qualquer ordem
window.LABS = [
  { id: "bucket", nuvem: "aws", nome: "Notas fiscais expostas", tempo: "10 min", alvo: "bucket notas-fiscais",
    historia: "São 9h. Um cliente avisou que abriu uma nota fiscal de outra empresa só trocando o link. O bucket `notas-fiscais` está público.",
    estados: ["Público, sem versões", "Exposição confirmada", "Acesso público bloqueado", "Bloqueado e versionado"],
    passos: [
      { o: "Confirme se o bloqueio de acesso público está desligado.", tem: ["aws s3api get-public-access-block", "--bucket notas-fiscais"], c: "aws s3api get-public-access-block --bucket notas-fiscais", s: '{\n  "PublicAccessBlockConfiguration": {\n    "BlockPublicAcls": false,\n    "IgnorePublicAcls": false,\n    "BlockPublicPolicy": false,\n    "RestrictPublicBuckets": false\n  }\n}', d: "O comando começa com `aws s3api get-` e termina com o nome do bucket." },
      { o: "Bloqueie todo o acesso público, com as quatro opções ligadas.", tem: ["aws s3api put-public-access-block", "--bucket notas-fiscais", "BlockPublicAcls=true", "IgnorePublicAcls=true", "BlockPublicPolicy=true", "RestrictPublicBuckets=true"], c: "aws s3api put-public-access-block --bucket notas-fiscais --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true", s: "", d: "Troque `get` por `put` e passe as quatro opções como `true` em `--public-access-block-configuration`." },
      { o: "Ative o versionamento, para recuperar arquivos alterados ou apagados.", tem: ["aws s3api put-bucket-versioning", "--bucket notas-fiscais", "Status=Enabled"], c: "aws s3api put-bucket-versioning --bucket notas-fiscais --versioning-configuration Status=Enabled", s: "", d: "Use `put-bucket-versioning` com `Status=Enabled`." }],
    fim: "O link antigo agora responde 403. Em produção, revise também a política do bucket e use o IAM Access Analyzer para achar outros casos." },
  { id: "nsg", nuvem: "azure", nome: "SSH aberto para o mundo", tempo: "8 min", alvo: "nsg-web",
    historia: "O monitoramento registrou milhares de tentativas de login por hora na VM da loja. A regra `permitir-ssh` do `nsg-web` aceita qualquer origem.",
    estados: ["SSH aberto à internet", "Regra localizada", "SSH só da rede interna", "Correção conferida"],
    passos: [
      { o: "Liste as regras do grupo de segurança `nsg-web`, no grupo de recursos `loja`.", tem: ["az network nsg rule list", "loja", "--nsg-name nsg-web"], c: "az network nsg rule list -g loja --nsg-name nsg-web -o table", s: "Name          Priority  Access  Port  Source\npermitir-web  100       Allow   443   *\npermitir-ssh  110       Allow   22    *", d: "A família é `az network nsg rule`. Informe o grupo com `-g` e o NSG com `--nsg-name`." },
      { o: "Restrinja a regra `permitir-ssh` à rede `10.0.0.0/16`.", tem: ["az network nsg rule update", "loja", "--nsg-name nsg-web", "permitir-ssh", "--source-address-prefixes 10.0.0.0/16"], c: "az network nsg rule update -g loja --nsg-name nsg-web -n permitir-ssh --source-address-prefixes 10.0.0.0/16", s: '{\n  "name": "permitir-ssh",\n  "provisioningState": "Succeeded",\n  "sourceAddressPrefix": "10.0.0.0/16"\n}', d: "Use `update` com `-n permitir-ssh` e `--source-address-prefixes`." },
      { o: "Confira a regra corrigida.", tem: ["az network nsg rule show", "loja", "--nsg-name nsg-web", "permitir-ssh"], c: "az network nsg rule show -g loja --nsg-name nsg-web -n permitir-ssh -o table", s: "Name          Priority  Access  Port  Source\npermitir-ssh  110       Allow   22    10.0.0.0/16", d: "Troque `update` por `show`." }],
    fim: "As tentativas caíram a zero. Para administrar a VM sem abrir portas, o próximo passo seria o Azure Bastion." },
  { id: "run", nuvem: "google", nome: "Deploy que derrubou os pedidos", tempo: "8 min", alvo: "serviço pedidos",
    historia: "Cinco minutos após o deploy, os pedidos começaram a falhar. O serviço `pedidos` roda no Cloud Run, em `southamerica-east1`. A revisão anterior funcionava.",
    estados: ["Erro 500 em 100%", "Revisões comparadas", "Tráfego na revisão estável", "Serviço conferido"],
    passos: [
      { o: "Liste as revisões do serviço para achar a última estável.", tem: ["gcloud run revisions list", "--service", "pedidos", "southamerica-east1"], c: "gcloud run revisions list --service pedidos --region southamerica-east1", s: "REVISION       ACTIVE  DEPLOYED\npedidos-00008  yes     há 5 minutos\npedidos-00007          há 6 dias", d: "Use `gcloud run revisions list` com `--service` e `--region`." },
      { o: "Mande 100% do tráfego para a revisão `pedidos-00007`.", tem: ["gcloud run services update-traffic pedidos", "--to-revisions", "pedidos-00007=100", "southamerica-east1"], c: "gcloud run services update-traffic pedidos --to-revisions pedidos-00007=100 --region southamerica-east1", s: "Updating traffic... done.\nTraffic:\n  100% pedidos-00007", d: "O comando é `update-traffic`, com `--to-revisions revisão=porcentagem`." },
      { o: "Confira o estado do serviço.", tem: ["gcloud run services describe pedidos", "southamerica-east1"], c: "gcloud run services describe pedidos --region southamerica-east1", s: "Service pedidos in region southamerica-east1\nTraffic:\n  100% pedidos-00007\nReady: True", d: "Use `services describe` com o nome e a região." }],
    fim: "Os pedidos voltaram sem novo deploy. Da próxima vez, libere a nova revisão para 5% do tráfego antes." }];

// semana: atividade de segunda a domingo (a aula, l laboratório, r revisão, s simulado, - descanso)
window.MODELOS = [
  { id: "constante", nome: "Quinze minutos por dia", dias: 90, min: 15, semana: "aaraalr", para: "Rotina apertada. Um pouco todo dia, sem perder o ritmo." },
  { id: "fds", nome: "Só no fim de semana", dias: 70, min: 120, semana: "-----al", para: "Semana cheia. Blocos longos no sábado e no domingo." },
  { id: "trinta", nome: "Prova em trinta dias", dias: 30, min: 60, semana: "aalaars", para: "Data marcada. Avança rápido e simula toda semana." },
  { id: "maos", nome: "Mão na massa", dias: 60, min: 45, semana: "alalrl-", para: "Aprende fazendo. Um laboratório depois de cada aula." },
  { id: "reta", nome: "Reta final", dias: 7, min: 90, semana: "rsrsrs-", para: "Já estudou. Corrige pontos fracos e simula." },
  { id: "zero", nome: "Começando do zero", dias: 120, min: 40, semana: "a-ar-l-", para: "Primeira certificação. Ritmo leve, com muita revisão." }];
