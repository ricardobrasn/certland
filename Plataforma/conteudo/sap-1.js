// SAP-C03, domínio 1
add("sap","1.1","s111","Uma corretora processa ordens que precisam ser executadas exatamente na sequência recebida para cada cliente, mas clientes diferentes podem ser processados em paralelo. Uma ordem duplicada pelo aplicativo não pode ser executada duas vezes. Qual desenho atende com menos operação?",1,[
["Fila SQS FIFO usando o ID do cliente como grupo de mensagens e o ID da ordem como identificador de deduplicação","Mantém a ordem dentro do grupo, paraleliza entre grupos e descarta repetições na janela de cinco minutos."],
["Fila SQS FIFO usando um único grupo de mensagens para todas as ordens e deduplicação pelo conteúdo da mensagem","Mantém a ordem, mas serializa todos os clientes."],
["Fila SQS padrão com o carimbo de data e hora na mensagem e reordenação feita pelo consumidor","Pode entregar fora de ordem e em duplicidade; exige código complexo."],
["Tópico SNS padrão com filtro por cliente e uma função Lambda inscrita para cada cliente cadastrado","Não garante ordem e não escala com o número de clientes."]],
"'Ordem por cliente, paralelismo entre clientes' é grupo de mensagens. A duplicidade pede deduplicação e, por segurança, consumidor idempotente.",
["Crie a fila `.fifo` com alta vazão, se necessário.","Envie `MessageGroupId=cliente` e `MessageDeduplicationId=ordem`.","No consumidor, grave o ID da ordem com escrita condicional no DynamoDB.","Configure uma fila de mensagens mortas FIFO e avalie o efeito de retirar uma mensagem da sequência."]);

add("sap","1.1","s112","Um processo de concessão de crédito tem doze etapas, chama APIs externas instáveis e pode esperar até cinco dias por documentos do cliente. A empresa precisa de histórico auditável de cada execução. O que propor?",1,[
["Step Functions Standard, com retorno por token de tarefa na espera e novas tentativas com backoff","Execuções duram até um ano, têm histórico e não cobram computação durante a espera."],
["Step Functions Express, com invocação assíncrona e registro de execução no CloudWatch Logs","Express dura no máximo cinco minutos."],
["Uma função Lambda comum com ciclo de verificação e tempo limite configurado no valor máximo","O limite é de 30 minutos por invocação."],
["Um serviço do ECS no Fargate que mantém o estado de cada processo na memória da tarefa","Uma reinicialização perde o estado e a espera gera custo."]],
"Espera de dias elimina Express e Lambda comum. 'Histórico auditável' reforça Standard. Funções duráveis do Lambda seriam alternativa quando a lógica vive no código.",
["Modele as etapas e use integrações nativas sempre que possível.","Na espera, use `.waitForTaskToken` e um `HeartbeatSeconds` ou tempo limite.","Defina `Retry` com backoff e jitter nas chamadas externas.","Implemente compensações com `Catch`."]);

add("sap","1.1","s113","Um SaaS atende 3.000 clientes pequenos e 12 grandes. Os grandes exigem isolamento de dados e chaves de criptografia próprias; os pequenos são sensíveis a preço. Qual modelo multi-tenant é o mais adequado?",1,[
["Modelo misto: recursos compartilhados com isolamento lógico para os pequenos e dedicados para os grandes","Concilia custo para a maioria e isolamento forte para quem exige."],
["Modelo em silo para todos os clientes, com uma conta da AWS e um banco dedicado para cada um deles","Custo e operação inviáveis para 3.000 clientes pequenos."],
["Modelo compartilhado para todos os clientes, com filtro por cliente aplicado no código da aplicação","Não atende às chaves próprias, e um erro no código expõe dados."],
["Modelo compartilhado para todos os clientes, com um esquema de banco e um usuário por cliente cadastrado","Não atende ao isolamento exigido e é difícil de operar em escala."]],
"Quando há perfis distintos de cliente, a resposta costuma ser o modelo misto (bridge ou por camada).",
["Inclua o ID do cliente no token emitido pelo Cognito.","No modelo compartilhado, aplique segurança por linha ou credenciais com escopo por tag de sessão.","Para os grandes, provisione por IaC uma conta ou pilha com chave KMS própria.","Meça o consumo por cliente para evitar o vizinho barulhento."]);

add("sap","1.1","s114","Uma empresa tem 40 microsserviços em ECS, EKS e Lambda espalhados por 15 VPCs em contas diferentes, algumas com CIDRs sobrepostos. Precisa de comunicação entre serviços com autorização por IAM, sem gerenciar sidecars. O que usar?",1,[
["Amazon VPC Lattice, com uma rede de serviços compartilhada entre contas e políticas de autenticação","Conecta na camada de aplicação, aceita CIDRs sobrepostos e autoriza por IAM."],
["AWS Transit Gateway, com anexos das 15 VPCs e security groups referenciados entre as contas","CIDRs sobrepostos não são roteáveis, e não há autorização por IAM."],
["ECS Service Connect, com um namespace do Cloud Map compartilhado por todos os microsserviços das contas","É voltado a serviços do ECS; não cobre EKS e Lambda da mesma forma."],
["VPC peering em malha completa, com um balanceador interno à frente de cada microsserviço","Não aceita CIDRs sobrepostos e cresce de forma ingovernável."]],
"Três pistas: computação heterogênea, CIDR sobreposto e autorização por IAM sem sidecar. Só o Lattice atende às três.",
["Crie a rede de serviços e compartilhe com o RAM.","Registre cada serviço com seu target group.","Associe as VPCs consumidoras.","Aplique a política de autenticação e assine as requisições com SigV4."]);

add("sap","1.2","s121","Uma empresa quer um assistente que responda com base em 200 mil documentos internos no S3, atualizados todos os dias, citando a fonte. Não há equipe de ciência de dados. Qual solução usar?",1,[
["Knowledge Bases do Amazon Bedrock, com o S3 como fonte e sincronização periódica","Gerencia ingestão, embeddings, busca e citações, sem treinar modelos."],
["Ajuste fino de um modelo do Bedrock todas as noites com o conteúdo dos documentos","É caro, não garante citação e não serve bem para fatos que mudam."],
["Um modelo treinado do zero no SageMaker AI com os documentos como conjunto de dados","Exige equipe especializada e custo muito alto."],
["Envio de todos os documentos no prompt de cada pergunta com cache de prompt ativado","Ultrapassa a janela de contexto e encarece cada chamada."]],
"Dados que mudam e citação de fonte indicam RAG. Ajuste fino ensina estilo e formato, não fatos atualizados.",
["Crie a base de conhecimento com o bucket como fonte.","Escolha o modelo de embeddings, a divisão em trechos e o banco vetorial.","Agende a sincronização com o EventBridge Scheduler.","Consulte com `RetrieveAndGenerate` e filtre por metadados conforme o acesso do usuário."]);

add("sap","1.2","s122","Um agente de IA precisa consultar APIs REST internas e funções Lambda existentes, manter sessões isoladas por usuário por até algumas horas e agir em nome do usuário autenticado. Qual arquitetura exige menos infraestrutura própria?",1,[
["Bedrock AgentCore: Runtime para o agente, Gateway para expor as APIs como ferramentas e Identity para o acesso","Oferece isolamento de sessão, ferramentas via MCP e credenciais delegadas."],
["Um cluster do EKS com um framework de agentes, um servidor de ferramentas próprio e chaves em Secrets do cluster","Funciona, mas toda a infraestrutura fica por conta da equipe."],
["Uma função Lambda que chama o modelo em ciclo e usa um papel com acesso de administrador às APIs","Tem limite de 30 minutos por invocação comum e viola o privilégio mínimo."],
["Um endpoint do SageMaker AI com o modelo e as chamadas às APIs embutidas no contêiner de inferência","Mistura inferência com orquestração e não trata identidade."]],
"Associe cada necessidade a um componente do AgentCore: execução, ferramentas e identidade.",
["Empacote o agente e implante no AgentCore Runtime.","Registre as APIs e funções como destinos do Gateway.","Configure a autenticação de entrada com o provedor de identidade e a de saída no Identity.","Ative a observabilidade e limite cada ferramenta."]);

add("sap","1.2","s123","Um modelo de visão recebe arquivos de até 500 MB, leva cerca de dez minutos por arquivo e é usado em rajadas, com horas sem nenhum pedido. Qual opção de inferência do SageMaker AI reduz o custo?",1,[
["Inferência assíncrona, com fila interna e escala a zero quando não há pedidos","Aceita cargas de até 1 GB e processamento longo, sem custo de instância ociosa."],
["Inferência em tempo real, com escala por número de invocações por instância","Tem limites de carga e tempo bem menores que os necessários."],
["Inferência serverless, com concorrência provisionada nos horários de maior uso","Tem limite de carga pequeno e de 60 segundos por invocação."],
["Endpoint multimodelo em tempo real, com vários modelos na mesma instância","Economiza com muitos modelos, não com cargas grandes e longas."]],
"Arquivo grande, processamento longo e demanda intermitente formam o perfil da inferência assíncrona. Lote seria para conjuntos inteiros sem pressa.",
["Crie a configuração do endpoint com `AsyncInferenceConfig` e saída no S3.","Configure notificações SNS de sucesso e erro.","Registre a escala com mínimo zero.","Adicione a política por `HasBacklogWithoutCapacity` para sair do zero."]);

add("sap","1.2","s124","Dez contas de aplicação vão usar modelos do Amazon Bedrock. A empresa quer controlar centralmente quais modelos são permitidos, registrar todas as chamadas e manter o tráfego fora da internet. Quais DUAS ações atendem melhor?",2,[
["Usar SCPs para negar a invocação de modelos não aprovados e endpoints de interface para o Bedrock Runtime","A SCP limita todas as contas, e o endpoint mantém o tráfego privado."],
["Ativar o registro de invocações do modelo nas contas e enviar os registros a um local central","Captura entradas, saídas e metadados das chamadas."],
["Enviar um comunicado às equipes e revisar as faturas de cada conta no fechamento do mês","Não impede nem registra as chamadas."],
["Usar somente o CloudTrail, que registra o conteúdo completo de cada prompt e resposta","O CloudTrail registra a chamada, não o conteúdo completo do prompt."],
["Criar um usuário IAM compartilhado com uma chave de acesso para todas as dez contas","Elimina a rastreabilidade e usa credencial de longa duração."]],
"Mapeie: controle de modelo é SCP; rede privada é PrivateLink; conteúdo da chamada é registro de invocação do modelo.",
["Escreva a SCP negando `bedrock:InvokeModel*` com `NotResource` para os modelos aprovados.","Crie o endpoint `bedrock-runtime` com política própria.","Ative o registro de invocações para S3 ou CloudWatch Logs.","Proteja os registros, pois podem conter dados pessoais."]);

add("sap","1.3","s131","Um banco exige a máxima resiliência na conexão entre seu data center e a AWS para cargas críticas, com largura de banda previsível. Qual desenho atende?",1,[
["Conexões do Direct Connect em dois locais distintos, com duas conexões em equipamentos separados em cada local","É o modelo de resiliência máxima: suporta falha de equipamento e de um local inteiro."],
["Duas conexões do Direct Connect no mesmo local, terminando no mesmo equipamento, agregadas em um LAG de alta banda","O LAG soma banda, mas depende de um só equipamento e local."],
["Uma conexão do Direct Connect em um local, com uma VPN site a site pela internet como contingência","Boa opção econômica, mas sem banda previsível na contingência."],
["Duas conexões VPN site a site pela internet, terminando em um Transit Gateway com ECMP ativado","A internet não oferece desempenho previsível."]],
"'Máxima resiliência' significa mais de um local e mais de um equipamento em cada. LAG não é resiliência.",
["Use o Resiliency Toolkit do Direct Connect e escolha Maximum resiliency.","Contrate provedores com caminhos físicos distintos.","Configure BGP com BFD para failover rápido.","Teste com o recurso de failover do BGP."]);

add("sap","1.3","s132","Servidores no data center precisam resolver nomes de uma zona hospedada privada do Route 53, e instâncias na VPC precisam resolver `corp.local`, hospedado no DNS local. Há Direct Connect. O que configurar? Escolha DUAS.",2,[
["Um endpoint de entrada do Route 53 Resolver, com encaminhamento condicional no DNS local para ele","Permite que o data center consulte a zona privada."],
["Um endpoint de saída do Route 53 Resolver, com regra de encaminhamento de `corp.local` ao DNS local","Permite que a VPC resolva o domínio corporativo."],
["Uma zona hospedada pública com os mesmos registros da zona privada para o data center consultar","Expõe nomes internos na internet."],
["Um encaminhamento do DNS local diretamente para o endereço `.2` da VPC pelo Direct Connect","Esse endereço só responde a consultas originadas dentro da VPC."],
["Um conjunto de opções de DHCP apontando todas as instâncias somente para o DNS local","Quebra a resolução das zonas privadas e de nomes da AWS."]],
"A direção é do ponto de vista da VPC: entrada recebe consultas do data center; saída envia consultas a ele.",
["Crie os endpoints em ao menos duas zonas.","Libere TCP e UDP 53 nos security groups.","Crie a regra para `corp.local` e compartilhe com outras contas pelo RAM.","Configure o encaminhador condicional no DNS local e teste nos dois sentidos."]);

add("sap","1.3","s133","Uma fábrica precisa processar dados com latência abaixo de cinco milissegundos em relação às máquinas e, por contrato, manter os dados no prédio. Quer usar as mesmas APIs da AWS e RDS. O que escolher?",1,[
["Um rack do AWS Outposts instalado na fábrica e conectado à Região de origem","Leva EC2, EBS e RDS para dentro do prédio com as mesmas APIs."],
["Uma Local Zone da AWS na região metropolitana mais próxima da fábrica","Reduz a latência, mas os dados saem do prédio."],
["Uma conexão do Direct Connect de 10 Gbps com a Região mais próxima da fábrica","Não mantém os dados no local."],
["O ECS Anywhere em servidores próprios com o plano de controle na Região","Executa contêineres localmente, mas não oferece o RDS."]],
"'Dados no prédio' elimina tudo que está fora dele. A exigência do RDS elimina ECS Anywhere.",
["Avalie espaço, energia e rede do local.","Dimensione o Outposts e estenda a VPC com uma sub-rede.","Garanta conexão redundante com a Região.","Planeje backups locais com S3 no Outposts, já que os dados não podem sair."]);

add("sap","1.4","s141","Uma empresa oferece um serviço interno a 80 VPCs de parceiros em contas externas, muitas com CIDRs iguais. Os parceiros só podem acessar esse serviço, e nada da VPC do provedor. O que usar?",1,[
["AWS PrivateLink, com um serviço de endpoint atrás de um Network Load Balancer","Expõe só o serviço, em um sentido, sem conflito de CIDR."],
["VPC peering com cada parceiro, com rotas restritas à sub-rede do serviço","Não funciona com CIDRs sobrepostos e abre conectividade de rede."],
["Transit Gateway compartilhado pelo RAM, com tabelas de rotas separadas por parceiro","Também conflita com CIDRs iguais e expõe a rede."],
["Um ALB público com lista de endereços IP permitidos para cada um dos parceiros","Leva o tráfego por endereços públicos e exige manter as listas."]],
"Um serviço, muitos consumidores, CIDR sobreposto e acesso em um só sentido: PrivateLink.",
["Coloque o serviço atrás de um NLB em várias zonas.","Crie o serviço de endpoint com aceitação obrigatória.","Autorize as contas dos parceiros.","Verifique um nome DNS privado para o serviço."]);

add("sap","1.4","s142","Todo o tráfego entre 50 VPCs e delas para a internet deve passar por inspeção centralizada com regras Suricata, em uma solução gerenciada. Após a implantação, conexões entre zonas falham de forma intermitente. Qual desenho corrige o problema?",1,[
["VPC de inspeção com AWS Network Firewall ligada ao Transit Gateway, com o modo appliance ativado no anexo","O modo appliance mantém ida e volta na mesma zona, evitando roteamento assimétrico."],
["VPC de inspeção com AWS Network Firewall ligada ao Transit Gateway, com ECMP ativado nos anexos das 50 VPCs","ECMP vale para VPN e Connect; não corrige a assimetria."],
["VPC de inspeção com uma única instância de firewall ligada às demais VPCs por peering","Peering não é transitivo, e a instância é ponto único de falha."],
["AWS WAF associado ao Transit Gateway, com regras gerenciadas aplicadas a todas as VPCs","O WAF não se associa ao Transit Gateway nem inspeciona esse tráfego."]],
"Falha intermitente entre zonas com firewall com estado indica assimetria. A solução é o modo appliance no anexo da VPC de inspeção.",
["Crie endpoints do firewall em cada zona da VPC de inspeção.","Separe as tabelas de rotas do Transit Gateway: VPCs e inspeção.","Ative `ApplianceModeSupport=enable` no anexo.","Implante as regras primeiro em modo de alerta."]);

add("sap","1.4","s143","Um jogo online usa UDP e tem jogadores em todos os continentes. A empresa precisa de endereços IP fixos, entrada pela rede da AWS perto do jogador e troca rápida de Região em caso de falha, sem depender de cache de DNS. O que usar?",1,[
["AWS Global Accelerator, com grupos de endpoints em cada Região","Oferece IPs anycast fixos, aceita UDP e desvia tráfego sem depender de DNS."],
["Amazon CloudFront, com origens em várias Regiões e failover de origem","Trabalha com HTTP e HTTPS, não com UDP genérico."],
["Amazon Route 53, com roteamento por latência e health checks por Região","A troca depende de o cliente respeitar o TTL."],
["Um Network Load Balancer com balanceamento entre zonas e IPs elásticos","É regional; não resolve a entrada global nem o failover entre Regiões."]],
"UDP elimina CloudFront; 'sem depender de cache de DNS' elimina Route 53.",
["Crie o acelerador com ouvinte UDP.","Adicione um NLB por Região como endpoint.","Ajuste os percentuais de tráfego por grupo.","Use afinidade de cliente se a sessão tiver estado e teste a falha de uma Região."]);

add("sap","1.4","s144","Uma empresa com 200 contas controla CIDRs em planilha e já teve sobreposições. Quer que novas VPCs recebam faixas automaticamente e que seja impossível criar uma VPC fora do padrão. O que implementar? Escolha DUAS.",2,[
["Amazon VPC IPAM com pools hierárquicos compartilhados com as OUs pelo RAM","Aloca faixas sem sobreposição e acompanha o uso."],
["Uma SCP que negue `ec2:CreateVpc` quando não for usado um pool do IPAM","Impede a criação de VPC com CIDR informado manualmente."],
["Uma tabela do DynamoDB preenchida pelas equipes antes de criarem a própria VPC","Continua dependendo de disciplina manual."],
["Uma regra do Config que envia por e-mail a lista semanal de CIDRs em uso","Detecta depois e não impede."],
["Um CIDR secundário idêntico em todas as VPCs para simplificar o roteamento","Cria a sobreposição que se quer evitar."]],
"Automatizar a alocação é IPAM; tornar impossível o desvio é SCP.",
["Delegue a administração do IPAM à conta de rede.","Crie pools por Região e ambiente.","Compartilhe os pools com as OUs.","Aplique a SCP com a condição `ec2:Ipv4IpamPoolId` e importe as VPCs existentes."]);

add("sap","1.5","s151","Um aplicativo global de perfis precisa de gravação com latência de milissegundos em três Regiões simultaneamente, acesso por chave e tolerância à falha de uma Região. Conflitos raros podem ser resolvidos pela última gravação. Qual banco usar?",1,[
["DynamoDB com tabelas globais replicadas nas três Regiões","É multiativo, com gravação local e última gravação vencendo no modo padrão."],
["Aurora Global Database com encaminhamento de gravação ativado","As gravações são enviadas à Região principal, o que aumenta a latência."],
["RDS para PostgreSQL Multi-AZ com réplicas de leitura entre Regiões","Réplicas não aceitam gravação."],
["ElastiCache para Redis com Global Datastore nas três Regiões","Só a Região principal aceita gravação."]],
"Conte quantas Regiões aceitam gravação. Com acesso por chave e várias Regiões gravando, a resposta é tabelas globais.",
["Modele a chave de partição com alta cardinalidade.","Ative streams e adicione réplicas nas outras Regiões.","Faça a aplicação usar o endpoint local.","Acompanhe `ReplicationLatency`. Se for exigido RPO zero, avalie a consistência forte multi-Região."]);

add("sap","1.5","s152","Um data lake no S3 é usado por cinco departamentos em contas separadas. É preciso liberar acesso por coluna e por linha, de forma central, sem copiar dados. Consultas são feitas no Athena e no Redshift Spectrum. O que usar?",1,[
["AWS Lake Formation, com filtros de dados e permissões baseadas em tags entre contas","Controla por tabela, coluna e linha e compartilha sem cópia."],
["Políticas de bucket do S3, com prefixos separados para cada departamento da empresa","O S3 controla objetos, não linhas e colunas."],
["Pontos de acesso do S3, com um ponto de acesso dedicado a cada departamento","Simplifica políticas, mas ainda no nível de objeto."],
["Tarefas do AWS Glue que geram um bucket filtrado para cada departamento","Duplica dados e exige manter os processos."]],
"Permissão por linha e coluna em data lake é Lake Formation.",
["Registre o local do S3 no Lake Formation.","Remova a permissão padrão `IAMAllowedPrincipals`.","Crie LF-Tags e filtros de dados.","Compartilhe com as contas e crie links de recurso no catálogo de cada uma."]);

add("sap","1.5","s153","Uma aplicação Windows em várias zonas precisa de compartilhamento SMB com permissões NTFS integradas ao Active Directory e failover automático entre zonas. Qual armazenamento usar?",1,[
["Amazon FSx for Windows File Server em implantação Multi-AZ","Oferece SMB nativo, ACLs NTFS, integração ao AD e failover."],
["Amazon EFS com armazenamento regional e pontos de acesso","Usa NFS e não atende clientes Windows com ACLs NTFS."],
["Volume EBS io2 com Multi-Attach em instâncias de duas zonas","Multi-Attach funciona em uma só zona e não é compartilhamento SMB."],
["Amazon FSx for Lustre associado a um bucket do Amazon S3","É destinado a computação de alto desempenho em Linux."]],
"SMB, NTFS e Active Directory juntos indicam FSx for Windows. FSx for NetApp ONTAP também fala SMB, mas não está entre as opções.",
["Informe o domínio do AD gerenciado ou próprio.","Crie o sistema de arquivos Multi-AZ com sub-redes em duas zonas.","Migre os arquivos com o DataSync, preservando as ACLs.","Aponte os clientes para o nome DNS e teste o failover."]);

add("sap","1.5","s154","Duas empresas querem analisar a sobreposição de suas bases de clientes para uma campanha, sem que nenhuma veja os registros brutos da outra. Ambas têm dados no S3. Qual serviço usar?",1,[
["AWS Clean Rooms, com regras de análise que permitem apenas resultados agregados","Permite a colaboração sem expor registros individuais."],
["AWS Lake Formation, com compartilhamento de tabelas entre as contas das empresas","A outra parte consultaria os registros liberados."],
["Amazon Redshift, com compartilhamento de dados entre os clusters das empresas","Dá acesso direto às tabelas compartilhadas."],
["AWS Data Exchange, com uma oferta privada contendo a base de cada empresa","Entrega o conjunto de dados à outra parte."]],
"'Analisar em conjunto sem ver os dados do outro' define o Clean Rooms.",
["Crie a colaboração e convide a outra conta.","Cada parte associa sua tabela do Glue.","Defina a regra de agregação com limite mínimo por grupo.","Execute a consulta e envie o resultado ao S3 autorizado."]);
