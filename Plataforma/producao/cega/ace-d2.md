## 1 (marque 1)
Um sistema legado de telefonia instala um módulo próprio no kernel do Linux e precisa de controle total do sistema operacional. Onde ele deve ser executado no Google Cloud?
A) Em uma função do Cloud Run
B) Em um cluster GKE Autopilot
C) Em uma VM do Compute Engine
D) Em um serviço do Cloud Run

## 2 (marque 1)
Um contêiner gera um relatório toda madrugada, leva cerca de duas horas, não atende requisições HTTP e termina ao concluir. A equipe não quer administrar infraestrutura. Como executá-lo?
A) Serviço do Cloud Run chamado por um agendamento do Cloud Scheduler
B) Deployment no GKE Autopilot com uma única réplica permanente
C) Job do Cloud Run iniciado por um agendamento do Cloud Scheduler
D) VM do Compute Engine com uma tarefa cron configurada no sistema

## 3 (marque 1)
Uma equipe criou um agente de IA com o Agent Development Kit (ADK). Ela quer hospedá-lo em um ambiente gerenciado feito para agentes, com sessões e memória integradas, sem montar essa camada. O que escolher?
A) GKE Autopilot, com um StatefulSet para cada agente publicado
B) Compute Engine, com um grupo gerenciado e discos com estado
C) Cloud Run, com o estado das sessões guardado no Memorystore
D) Agent Runtime, na plataforma de agentes do Gemini Enterprise

## 4 (marque 2)
Uma VM crítica, sem GPU, deve continuar ativa durante a manutenção do host e voltar sozinha se o hardware falhar. Quais duas configurações da política de disponibilidade atendem? Escolha duas.
A) Manutenção do host definida como migração em tempo real
B) Proteção contra exclusão ativada na instância
C) Reinicialização automática ativada para a instância
D) Limite de tempo de execução definido para a VM
E) Modelo de provisionamento definido como Spot

## 5 (marque 1)
Ao criar uma VM com uma GPU NVIDIA T4 anexada, o comando falha porque a política de manutenção está como `MIGRATE`. O que ajustar?
A) Definir a política de manutenção como `TERMINATE`
B) Definir a reinicialização automática como desativada
C) Definir a VM como nó de um grupo de locatário único
D) Definir o disco de inicialização como disco regional

## 6 (marque 1)
Um projeto usa chaves SSH nos metadados do projeto. Uma VM sensível, que ainda não pode usar OS Login, deve aceitar somente as chaves cadastradas nela mesma. O que fazer?
A) Definir `block-project-ssh-keys=TRUE` nos metadados da VM
B) Definir `enable-oslogin=TRUE` nos metadados do projeto
C) Remover todas as chaves SSH dos metadados do projeto
D) Criar uma regra de firewall que negue `tcp:22` para a VM

## 7 (marque 1)
Um banco em uma VM precisa de mais IOPS, mas o espaço em disco está sobrando. A equipe quer aumentar o desempenho sem pagar por mais capacidade. Qual armazenamento adotar, em uma VM compatível?
A) Hyperdisk Balanced
B) Hyperdisk Throughput
C) Persistent Disk SSD
D) Persistent Disk padrão

## 8 (marque 1)
Dezenas de VMs de inferência precisam carregar rapidamente os mesmos pesos de um modelo, que não mudam depois de gravados. Qual disco compartilhar entre elas?
A) Persistent Disk regional anexado a todas as VMs
B) Hyperdisk ML anexado em modo somente leitura
C) Hyperdisk Extreme anexado em modo de gravação
D) SSD local criado em uma VM e montado nas demais

## 9 (marque 1)
Um processamento de vídeo grava arquivos intermediários que podem ser perdidos e precisa da menor latência possível de disco dentro da VM. Os resultados finais vão para o Cloud Storage. O que usar para os intermediários?
A) SSD local anexado à VM
B) Persistent Disk regional
C) Bucket montado com Cloud Storage FUSE
D) Persistent Disk SSD zonal

## 10 (marque 2)
Um grupo gerenciado de instâncias precisa passar a usar uma nova imagem, trocando as VMs aos poucos e sem indisponibilidade. O modelo de instância atual aponta para a imagem antiga. Quais duas ações tomar? Escolha duas.
A) Iniciar uma atualização gradual do grupo para o novo modelo
B) Criar um novo modelo de instância com a nova imagem
C) Atualizar o sistema em cada VM do grupo por uma sessão SSH
D) Excluir o grupo e recriá-lo com o mesmo nome e outra imagem
E) Editar a imagem do modelo de instância que já está em uso

## 11 (marque 2)
Em um grupo gerenciado, às vezes a aplicação trava, mas a VM continua no estado `RUNNING` e não é substituída. As VMs demoram três minutos para iniciar a aplicação. Quais duas configurações resolvem? Escolha duas.
A) Reinicialização automática ativada no modelo de instância
B) Política de recuperação automática com verificação de integridade da aplicação
C) Atraso inicial da recuperação maior que três minutos
D) Período de resfriamento do escalonamento reduzido para zero
E) Aumento do número mínimo de instâncias do escalonamento

## 12 (marque 1)
Uma loja recebe um pico previsível todos os dias úteis às 9h. O grupo gerenciado escala por CPU, mas as VMs demoram a iniciar e os primeiros minutos ficam lentos. Qual é a solução com menor custo?
A) Trocar o escalonamento por CPU por um baseado em requisições por VM
B) Adicionar uma programação de escalonamento que suba a capacidade antes das 9h
C) Aumentar o número mínimo de instâncias do grupo durante as 24 horas do dia
D) Reduzir a meta de utilização de CPU para que o grupo reaja mais cedo

## 13 (marque 1)
VMs de um grupo gerenciado consomem tarefas de uma assinatura do Pub/Sub. A CPU fica baixa mesmo com muitas mensagens acumuladas, e o grupo não cresce. Qual sinal usar no escalonamento automático?
A) Métrica do Cloud Monitoring com as mensagens não entregues
B) Meta de utilização de CPU com um percentual bem menor
C) Capacidade de atendimento do balanceador de carga externo
D) Programação de escalonamento com horários fixos no dia

## 14 (marque 1)
Cada nó de um software em cluster precisa manter o próprio nome e o próprio disco de dados quando for recriado. A equipe quer usar um grupo gerenciado para ter recuperação automática. O que configurar?
A) Programação de snapshots para os discos de cada VM
B) Grupo não gerenciado com as VMs adicionadas manualmente
C) Configuração com estado que preserve os discos de dados
D) Modelo de instância com um disco de dados bem maior

## 15 (marque 1)
A empresa já usa OS Login. Agora a política interna exige um segundo fator sempre que alguém entrar por SSH nas VMs de produção. Qual é a mudança mais simples?
A) Trocar as chaves dos usuários por chaves mais longas
B) Instalar um módulo PAM de terceiros em cada VM
C) Definir `enable-oslogin-2fa=TRUE` nos metadados
D) Exigir o papel `roles/compute.osAdminLogin` de todos

## 16 (marque 1)
Um agente de segurança deve estar sempre instalado e em execução em todas as VMs com o rótulo `env=prod`, inclusive nas que forem criadas depois. Como garantir isso com menor esforço?
A) Atribuição de política de SO do VM Manager filtrada pelo rótulo
B) Job de patches do VM Manager executado semanalmente nas VMs
C) Playbook executado por SSH a partir da estação de um operador
D) Script de inicialização incluído à mão nas VMs já existentes

## 17 (marque 2)
Um trabalho em VMs Spot processa arquivos grandes e perde tudo quando uma VM é interrompida. O custo baixo deve ser mantido. Quais duas medidas reduzem a perda? Escolha duas.
A) Gravar pontos de verificação periódicos no Cloud Storage
B) Guardar o progresso em um SSD local de cada VM
C) Trocar as VMs Spot por VMs padrão sob demanda
D) Ativar a migração em tempo real nas VMs Spot
E) Usar um script de desligamento para salvar o progresso

## 18 (marque 1)
O fabricante de um software cobra licença por núcleo físico e exige que o servidor não seja compartilhado com outros clientes. A aplicação roda em VMs. O que usar?
A) VMs protegidas
B) Nós de locatário único
C) VMs confidenciais
D) Reservas de capacidade

## 19 (marque 1)
Um hospital precisa que os dados de pacientes fiquem criptografados também na memória enquanto são processados em uma VM, sem mudar o código da aplicação. O que usar?
A) VM confidencial do Compute Engine
B) VM protegida com inicialização segura
C) Disco com chave gerenciada no Cloud KMS
D) Certificado TLS gerenciado pelo Google

## 20 (marque 1)
Uma empresa terá gasto constante com computação por três anos, mas pretende mudar de família de máquinas e de região nesse período. Qual desconto por compromisso é mais adequado?
A) Desconto automático por uso prolongado
B) Preço reduzido das VMs Spot para toda a carga
C) Desconto por uso contratado baseado em recursos
D) Desconto por uso contratado flexível

## 21 (marque 1)
Pesquisadores precisam executar milhares de tarefas em lote, com filas, novas tentativas e VMs criadas e apagadas automaticamente. Eles não querem administrar um agendador. Qual serviço usar?
A) Cloud Tasks
B) Cloud Scheduler
C) Cloud Composer
D) Batch

## 22 (marque 1)
Um banco de dados SAP HANA em memória precisa de vários terabytes de RAM em uma única VM. Qual família de máquinas escolher?
A) Otimizada para memória, como a série M3
B) Otimizada para computação, como a série C2
C) Uso geral de baixo custo, como a série E2
D) Otimizada para aceleradores, como a série A2

## 23 (marque 1)
Você instalou o `kubectl` em um notebook novo, mas ele não consegue autenticar em um cluster do GKE e informa que falta um plugin de autenticação. O que instalar?
A) O componente `gke-gcloud-auth-plugin`
B) O componente `config-connector`
C) O componente `cloud-sql-proxy`
D) O componente `docker-credential-gcr`

## 24 (marque 1)
Um cluster do GKE foi criado por um colega. No seu terminal, `gcloud` está autenticado, mas `kubectl get pods` tenta falar com `localhost`. O que fazer?
A) Executar `gcloud auth configure-docker`
B) Executar `gcloud components update kubectl`
C) Executar `gcloud container clusters create`
D) Executar `gcloud container clusters get-credentials`

## 25 (marque 1)
Uma aplicação crítica no GKE Standard deve continuar em execução, e o plano de controle deve seguir disponível, mesmo que uma zona inteira falhe. Que tipo de cluster criar?
A) Cluster zonal com nós Spot
B) Cluster zonal com mais nós
C) Cluster multizonal
D) Cluster regional

## 26 (marque 1)
O plano de controle de um cluster do GKE não deve ter IP externo acessível. Administradores remotos precisam usar `kubectl` com controle por IAM, sem bastion nem VPN. O que configurar?
A) O endpoint interno com redes autorizadas da empresa
B) Um balanceador de carga interno na frente dos nós
C) O endpoint externo com redes autorizadas da empresa
D) O endpoint do plano de controle baseado em DNS

## 27 (marque 2)
Em um cluster GKE Standard, tarefas tolerantes a interrupções devem usar nós Spot. As cargas críticas não podem ser agendadas nesses nós. Quais duas ações tomar? Escolha duas.
A) Criar um pool de nós Spot com um taint próprio
B) Adicionar a tolerância e o seletor de nós aos Pods das tarefas
C) Criar um namespace separado para as cargas críticas
D) Converter todos os nós do cluster para nós Spot
E) Definir mais réplicas nos Deployments das tarefas

## 28 (marque 1)
Vários serviços HTTP no GKE devem ser publicados em um único endereço externo, com `/pedidos` e `/clientes` indo para serviços diferentes. O que criar?
A) Um Service `NodePort` com portas diferentes
B) Um Service `ClusterIP` com vários seletores
C) Um Gateway com uma HTTPRoute para cada caminho
D) Um Service `LoadBalancer` para cada aplicação

## 29 (marque 1)
Um serviço TCP no GKE deve ser acessado por VMs da mesma VPC, mas nunca pela internet. Como publicá-lo com um IP estável?
A) Service `ClusterIP` com um endereço definido no manifesto
B) Service `ExternalName` apontando para o nome da aplicação
C) Service `LoadBalancer` padrão com regras de firewall restritas
D) Service `LoadBalancer` com a anotação de balanceador interno

## 30 (marque 1)
Um banco distribuído em contêineres precisa que cada réplica tenha nome de rede fixo e um volume persistente próprio. Qual objeto do Kubernetes usar no GKE?
A) CronJob
B) Deployment
C) DaemonSet
D) StatefulSet

## 31 (marque 1)
Um coletor de dados de segurança deve ter exatamente um Pod em cada nó de um cluster GKE Standard, inclusive nos nós adicionados pelo escalonamento. O que usar?
A) Um HorizontalPodAutoscaler com mínimo por nó
B) Um DaemonSet
C) Um Deployment com uma réplica por nó atual
D) Um Job com paralelismo igual ao número de nós

## 32 (marque 2)
Uma imagem de contêiner usada no GKE precisa de um endereço de API diferente em teste e em produção. Esse valor não é sigiloso, e a imagem deve ser a mesma. Quais duas ações atendem? Escolha duas.
A) Ler o ConfigMap como variável de ambiente no Pod
B) Criar um ConfigMap com o valor de cada ambiente
C) Anotar o valor no nó em que o Pod é executado
D) Gerar uma imagem diferente para cada ambiente
E) Montar um PersistentVolume novo em cada réplica

## 33 (marque 1)
Uma desenvolvedora tem o código-fonte de um site em Python, sem Dockerfile, e quer publicá-lo no Cloud Run com um único comando. O que ela deve executar?
A) `gcloud run deploy site --image .`
B) `gcloud run deploy site --source .`
C) `gcloud builds submit --tag site .`
D) `gcloud run jobs create site --source .`

## 34 (marque 2)
Você tem uma pequena função HTTP em Node.js, cujo ponto de entrada se chama `calcular`, e quer implantá-la como função no Cloud Run a partir da pasta atual. Quais parâmetros são próprios desse tipo de implantação? Escolha duas.
A) `--add-cloudsql-instances=calcular`
B) `--function=calcular`
C) `--base-image` com o ambiente do Node.js
D) `--set-secrets` com o nome da função
E) `--trigger-topic=calcular`

## 35 (marque 1)
Mensagens do Pub/Sub devem ser entregues a um serviço privado do Cloud Run, que não aceita chamadas sem autenticação. Como configurar a entrega?
A) Assinatura push restrita às faixas de IP publicadas pelo Google
B) Assinatura push e acesso de `allUsers` à função Invoker do serviço
C) Assinatura push com a chave JSON de uma conta incluída no endereço
D) Assinatura push com uma conta de serviço que tenha a função Invoker

## 36 (marque 1)
Um serviço no Cloud Run deve ser acionado sempre que alguém criar um conjunto de dados no BigQuery. O serviço de origem não publica mensagens por conta própria. Como capturar o evento sem código adicional?
A) Fila do Cloud Tasks associada à API administrativa do BigQuery
B) Notificação do Pub/Sub configurada em um bucket do projeto
C) Gatilho do Eventarc baseado nos registros de auditoria do Cloud
D) Agendamento do Cloud Scheduler que liste os conjuntos a cada minuto

## 37 (marque 1)
Um serviço do Cloud Run precisa acessar uma instância do Memorystore que só tem IP interno em uma VPC. A equipe quer evitar custo de recursos intermediários sempre ligados. O que configurar?
A) Saída direta para a VPC no serviço
B) Conector de acesso VPC sem servidor
C) Cloud NAT na sub-rede do Memorystore
D) Entrada do serviço restrita à rede interna

## 38 (marque 2)
Um serviço do Cloud Run usa a senha de um banco. Ela não pode aparecer na imagem nem na configuração do serviço em texto claro. Quais duas ações atendem? Escolha duas.
A) Conceder à conta do serviço a função de acesso ao segredo
B) Guardar a senha no Secret Manager e referenciá-la no serviço
C) Definir a senha com `--set-env-vars` durante a implantação
D) Codificar a senha em base64 antes de colocá-la na imagem
E) Gravar a senha em um arquivo do repositório de código

## 39 (marque 1)
Um modelo de linguagem de pequeno porte, já em contêiner, precisa de GPU para responder a requisições esporádicas. A equipe não quer nós nem VMs ligados quando não houver uso. Onde implantar?
A) Em um serviço do Cloud Run com GPU
B) Em um pool de nós com GPU no GKE Standard
C) Em uma função do Cloud Run só com CPU
D) Em um grupo gerenciado de VMs com GPU

## 40 (marque 1)
Uma equipe vai treinar por semanas um modelo muito grande escrito em JAX, dominado por operações com matrizes e sem código CUDA próprio. Ela busca boa relação entre custo e desempenho. Que acelerador avaliar primeiro?
A) SSD local
B) CPU com alta frequência
C) Cloud TPU
D) GPU de estação virtual

## 41 (marque 1)
Um portal usa MySQL em um servidor local, com 300 GB e tráfego regional moderado. A empresa quer um serviço gerenciado compatível, com o mínimo de mudanças no código. Qual produto escolher?
A) AlloyDB para PostgreSQL
B) Firestore em modo nativo
C) Cloud SQL para MySQL
D) Spanner com dialeto GoogleSQL

## 42 (marque 1)
Um sistema em PostgreSQL ficou limitado no banco atual. Ele precisa manter a compatibilidade, processar mais transações e também executar consultas analíticas sobre os mesmos dados, com aceleração em colunas. O que adotar?
A) Cloud SQL para SQL Server
B) AlloyDB para PostgreSQL
C) Bigtable com replicação
D) BigQuery com tabelas particionadas

## 43 (marque 1)
Um aplicativo móvel de tarefas deve funcionar sem conexão e sincronizar as mudanças entre aparelhos em tempo real quando a rede voltar. Que banco reduz o código necessário?
A) Firestore
B) Cloud SQL
C) Memorystore
D) Bigtable

## 44 (marque 1)
Analistas precisam consultar com SQL dezenas de terabytes de vendas históricas, com agregações pesadas, sem dimensionar servidores. Qual serviço usar?
A) BigQuery
B) Cloud SQL
C) Memorystore
D) Firestore

## 45 (marque 1)
Páginas de um site repetem as mesmas consultas ao Cloud SQL, que está sobrecarregado de leituras idênticas. A equipe quer respostas em menos de um milissegundo para esses dados. O que acrescentar?
A) Memorystore como cache da aplicação
B) Uma réplica de leitura do Cloud SQL
C) Pub/Sub entre o site e o banco
D) Uma instância maior do Cloud SQL

## 46 (marque 1)
Um evento de compra deve chegar a três sistemas independentes. Se um deles ficar fora do ar, os outros não podem ser afetados, e ele deve receber as mensagens depois. Como montar isso?
A) Uma tabela do Cloud SQL lida pelos três a cada minuto
B) Um tópico do Pub/Sub com uma assinatura para cada sistema
C) Um tópico do Pub/Sub com uma assinatura usada pelos três
D) Uma chamada HTTP da loja para cada um dos três sistemas

## 47 (marque 1)
Uma empresa tem dezenas de aplicações que usam o protocolo e as bibliotecas do Apache Kafka. Ela quer ir para o Google Cloud sem reescrevê-las e sem administrar brokers. O que escolher?
A) Pub/Sub com um tópico por aplicação
B) Managed Service for Apache Kafka
C) Dataflow com um pipeline por aplicação
D) Kafka instalado em um grupo de VMs

## 48 (marque 1)
Eventos do Pub/Sub precisam ser enriquecidos, agregados em janelas de cinco minutos e gravados no BigQuery. A equipe quer escrever o pipeline em Apache Beam, sem administrar servidores. O que usar?
A) Cloud Composer
B) Dataflow
C) Datastream
D) Dataproc

## 49 (marque 1)
Mensagens do Pub/Sub, já no formato certo, só precisam ser gravadas em uma tabela do BigQuery, sem transformação. Qual é a solução mais simples e com menos componentes?
A) Uma exportação horária para o Cloud Storage
B) Um serviço no Cloud Run que insira linhas
C) Uma assinatura do BigQuery no tópico
D) Um pipeline em fluxo no Dataflow

## 50 (marque 1)
Algumas mensagens malformadas falham sempre e são reenviadas sem parar a um consumidor do Pub/Sub. Elas devem ser separadas para análise após algumas tentativas. O que configurar?
A) Uma chave de ordenação nas mensagens enviadas
B) Um tópico de mensagens mortas na assinatura
C) Um prazo de confirmação maior na assinatura
D) Uma retenção menor de mensagens no tópico

## 51 (marque 1)
Servidores Windows em VMs precisam de um compartilhamento de arquivos SMB gerenciado, integrado ao Active Directory, com snapshots. Qual serviço escolher?
A) Google Cloud NetApp Volumes
B) Filestore no nível regional
C) Cloud Storage montado com FUSE
D) Persistent Disk regional

## 52 (marque 1)
Um cluster de simulação científica precisa de um sistema de arquivos paralelo, compatível com POSIX e com altíssima vazão para centenas de clientes. A equipe não quer operar esse sistema. O que usar?
A) Cloud Storage na classe Standard
B) Google Cloud Managed Lustre
C) Persistent Disk SSD em uma VM NFS
D) Filestore no nível zonal

## 53 (marque 1)
Uma aplicação em duas zonas usa um compartilhamento NFS no Filestore de nível zonal. A auditoria exige que os arquivos continuem acessíveis se uma zona falhar. O que fazer?
A) Migrar para uma instância do Filestore de nível regional
B) Aumentar a capacidade da instância atual do Filestore
C) Montar a instância atual também em VMs de outra zona
D) Criar backups diários da instância atual do Filestore

## 54 (marque 1)
Backups são consultados cerca de uma vez por mês e apagados depois de 60 dias. O acesso deve ser imediato. Qual classe do Cloud Storage tende a ter o menor custo total?
A) Standard
B) Archive
C) Nearline
D) Coldline

## 55 (marque 1)
Um bucket recebe arquivos com padrão de acesso desconhecido e variável. A equipe quer que cada objeto mude de classe conforme o uso, sem criar regras. O que ativar?
A) Replicação turbo do bucket
B) Ciclo de vida de objetos
C) Controle de versões de objetos
D) Classe automática (Autoclass)

## 56 (marque 1)
Arquivos de um bucket devem estar em duas regiões escolhidas pela empresa, com objetivo de ponto de recuperação de 15 minutos em caso de perda de uma região. O que configurar?
A) Bucket regional com uma cópia diária agendada
B) Bucket birregional com replicação padrão
C) Bucket multirregional com controle de versões
D) Bucket birregional com replicação turbo

## 57 (marque 1)
Um arquivo CSV de 40 GB está em um bucket e deve ser carregado uma vez em uma tabela nova do BigQuery, detectando o esquema. Qual comando é o mais direto?
A) `gcloud storage cp` do arquivo para o conjunto de dados
B) `bq insert` com o conteúdo do arquivo CSV convertido
C) `bq load --autodetect` com o endereço `gs://` do arquivo
D) `bq extract` com o endereço `gs://` do arquivo

## 58 (marque 1)
Uma pasta local de 20 GB deve ser mantida igual a um bucket, enviando a cada execução somente os arquivos novos ou alterados. Qual comando usar?
A) `gcloud storage mv --recursive`
B) `gcloud storage rsync --recursive`
C) `gcloud storage ls --recursive`
D) `gcloud storage cp --recursive`

## 59 (marque 1)
Uma produtora precisa enviar 400 TB de um data center para o Cloud Storage em um mês. O link de internet é de 100 Mbps e não pode ser ampliado. Qual opção é viável?
A) HA VPN com dois túneis redundantes
B) Storage Transfer Service com agentes
C) Transfer Appliance
D) `gcloud storage cp` com cópias paralelas

## 60 (marque 2)
Um servidor NFS local com 50 TB deve ser copiado para o Cloud Storage por um link dedicado de 10 Gbps, com agendamento, novas tentativas e relatório. Quais duas ações resolvem com menos esforço? Escolha duas.
A) Usar o BigQuery Data Transfer Service com origem no NFS
B) Criar um job agendado que use o pool desses agentes
C) Escrever um script próprio de cópia e executá-lo pelo cron
D) Criar um job sem agentes que aponte para o servidor NFS
E) Instalar agentes do Storage Transfer Service no ambiente local

## 61 (marque 1)
Um PostgreSQL local de 500 GB deve ir para o Cloud SQL com apenas alguns minutos de parada na virada. O que usar?
A) Exportação com `pg_dump` e importação no Cloud SQL
B) Transfer Appliance com os arquivos do banco
C) Database Migration Service em modo contínuo
D) Storage Transfer Service com os arquivos do banco

## 62 (marque 1)
Um Cloud SQL de produção deve trocar automaticamente para outra zona se a zona principal falhar, sem perder transações confirmadas e sem mudar o endereço de conexão. O que configurar?
A) Alta disponibilidade regional na instância
B) Réplica de leitura em outra zona da região
C) Backups automáticos com recuperação pontual
D) Réplica de leitura em cascata em outra região

## 63 (marque 1)
Um sistema em Cloud SQL já tem alta disponibilidade entre zonas. A empresa agora quer poder retomar o banco em outra região se a região inteira ficar fora, aceitando perder alguns segundos de dados. O que acrescentar?
A) Um pool de conexões gerenciado na frente da instância
B) Uma réplica de leitura em outra região, para ser promovida
C) Um disco maior e mais rápido para a instância principal
D) Uma segunda instância em espera em outra zona da região

## 64 (marque 1)
Uma nova aplicação usará o Firestore e deve resistir à perda de uma região inteira. O banco ainda não foi criado. Que decisão deve ser tomada agora?
A) Criar o banco em uma região com exclusão protegida
B) Criar o banco em uma região com índices adicionais
C) Criar o banco em uma região e mudar o local depois
D) Criar o banco em um local multirregional

## 65 (marque 1)
Um conjunto de dados do BigQuery em `us-central1` precisa ter uma cópia consultável em `us-east4`, atualizada automaticamente, para analistas daquela região. Qual recurso usar?
A) Consultas programadas gravando na outra região
B) Replicação de conjuntos de dados entre regiões
C) Exportação diária das tabelas para um bucket regional
D) Visões materializadas criadas na região dos analistas

## 66 (marque 2)
Uma aplicação usa um cluster do Bigtable em uma região. Se essa região falhar, as requisições devem ir automaticamente para outra. Quais duas ações tomar? Escolha duas.
A) Criar uma família de colunas com os dados duplicados
B) Adicionar à instância um cluster em outra região
C) Usar um perfil de aplicativo com roteamento de cluster único
D) Usar um perfil de aplicativo com roteamento multicluster
E) Aumentar o número de nós do cluster já existente

## 67 (marque 1)
O AlloyDB de uma empresa tem um cluster secundário em outra região. Para um teste planejado de recuperação, os papéis devem ser trocados sem perda de dados e a replicação deve continuar no sentido inverso. Que operação usar?
A) Failover da instância principal
B) Promoção do cluster secundário
C) Restauração de um backup recente
D) Troca de papéis (switchover)

## 68 (marque 2)
Uma tabela de eventos do BigQuery cresce muito. Quase toda consulta filtra por data e, em seguida, por cliente. Como reduzir os bytes lidos? Escolha duas.
A) Particionar a tabela pela coluna de data
B) Adicionar `LIMIT 100` ao final das consultas
C) Criar uma tabela separada para cada cliente
D) Clusterizar a tabela pela coluna do cliente
E) Usar `SELECT *` para reaproveitar os resultados

## 69 (marque 1)
Arquivos Parquet em um bucket são atualizados por outro sistema. Analistas precisam consultá-los com SQL no BigQuery sempre na versão atual, sem criar uma cópia. O que usar?
A) Um job de carregamento executado a cada noite
B) Uma tabela externa que aponte para o bucket
C) Um clone de tabela para cada analista
D) Um snapshot de tabela criado a cada semana

## 70 (marque 1)
Uma tabela do Spanner usa como chave primária um número sequencial. Com muitas inserções por segundo, a gravação fica concentrada em um único servidor. Como corrigir o projeto?
A) Criar um índice secundário sobre a chave
B) Usar um UUID v4 como chave primária
C) Usar a data e hora como chave primária
D) Adicionar mais nós à instância do Spanner

## 71 (marque 1)
Desenvolvedores precisam acessar de suas estações um Cloud SQL com IP público, sem liberar os IPs deles e com criptografia e autorização pelo IAM. O que usar?
A) Uma chave SSH na instância
B) Uma rede autorizada `0.0.0.0/0`
C) Uma regra de firewall da VPC
D) O Cloud SQL Auth Proxy

## 72 (marque 1)
Dados de campanhas do Google Ads devem ser carregados todos os dias no BigQuery, sem escrever código. Qual serviço usar?
A) Storage Transfer Service
B) Database Migration Service
C) BigQuery Data Transfer Service
D) Datastream

## 73 (marque 1)
Mudanças feitas em um Oracle local devem aparecer no BigQuery com poucos minutos de atraso, de forma contínua e sem servidores para administrar. O que usar?
A) Datastream com destino no BigQuery
B) Transfer Appliance com cargas mensais
C) Consultas programadas do BigQuery
D) Exportação noturna em arquivos CSV

## 74 (marque 1)
Ao importar um arquivo SQL de um bucket para o Cloud SQL com `gcloud sql import sql`, ocorre erro de permissão no objeto. Seu usuário administra os dois serviços. Qual é a correção?
A) Dar ao seu usuário a função de Proprietário do projeto
B) Dar leitura no bucket à conta padrão do Compute Engine
C) Dar leitura no bucket à conta de serviço da instância
D) Tornar o arquivo do bucket público durante a importação

## 75 (marque 1)
Uma VPC nova terá sub-redes apenas em duas regiões, com faixas que não podem conflitar com a rede da empresa. Que tipo de rede criar?
A) VPC em modo personalizado
B) VPC padrão do projeto
C) VPC legada do projeto
D) VPC em modo automático

## 76 (marque 1)
A VPC `a` está conectada por peering à VPC `b`, e a `b` à VPC `c`. VMs da `a` não alcançam a `c`, embora o firewall permita. Qual é a causa e a correção mais simples?
A) O peering é regional; mova todas as VMs para a mesma região
B) O peering exige IP externo; atribua um a cada uma das VMs
C) O peering não é transitivo; crie um peering entre `a` e `c`
D) O peering bloqueia ICMP; teste a conexão somente por TCP

## 77 (marque 1)
Duas empresas do mesmo grupo querem ligar suas VPCs por peering. As duas usam `10.0.0.0/16` em sub-redes. O que acontece ao tentar criar o peering?
A) A conexão funciona, com tradução automática dos endereços
B) A conexão falha, porque as VPCs são de organizações diferentes
C) A conexão falha, porque as faixas das sub-redes se sobrepõem
D) A conexão funciona, e a VPC mais antiga tem prioridade nas rotas

## 78 (marque 1)
Existe uma regra de entrada que nega `tcp:443` com prioridade 1000 e outra que permite `tcp:443` com prioridade 900, para as mesmas VMs e origens. O que ocorre com o tráfego?
A) É permitido, porque 900 tem precedência sobre 1000
B) É negado, porque 1000 tem precedência sobre 900
C) É permitido, porque a regra mais recente sempre vence
D) É negado, porque uma negação sempre vence uma permissão

## 79 (marque 2)
VMs marcadas com a tag `restrita` só podem iniciar conexões para `10.20.0.0/16` na porta 443. Todo o resto da saída deve ser bloqueado. Quais duas regras criar? Escolha duas.
A) Saída: negar tudo para `0.0.0.0/0`, prioridade 800
B) Saída: permitir `tcp:443` para `10.20.0.0/16`, prioridade 900
C) Entrada: permitir `tcp:443` de `10.20.0.0/16`, prioridade 900
D) Saída: negar tudo para `0.0.0.0/0`, prioridade 1000
E) Entrada: negar tudo de `0.0.0.0/0`, prioridade 1000

## 80 (marque 1)
Um balanceador de carga de aplicativo externo global mostra todas as VMs como não íntegras. A aplicação responde localmente na porta 80. A VPC só tem as regras implícitas. O que falta?
A) Permitir a entrada de `130.211.0.0/22` e `35.191.0.0/16` na porta 80
B) Permitir a entrada do IP do balanceador na porta 80 das VMs
C) Permitir a saída das VMs para `0.0.0.0/0` na porta 80
D) Permitir a entrada de `35.235.240.0/20` na porta 80 das VMs

## 81 (marque 2)
Qualquer pessoa que edita VMs consegue mudar as tags de rede e, assim, escapar do firewall. A segurança quer controlar pelo IAM quem pode associar as tags usadas nas regras. Quais duas ações tomar? Escolha duas.
A) Definir prioridade zero em todas as regras de firewall
B) Usar essas tags nas regras de uma política de firewall de rede
C) Usar rótulos das VMs como destino das regras de firewall
D) Criar tags seguras e limitar pelo IAM quem pode usá-las
E) Manter as tags de rede e adotar um padrão de nomes secreto

## 82 (marque 1)
A segurança precisa bloquear um conjunto de IPs maliciosos em todos os projetos da organização, sem que administradores dos projetos possam reverter o bloqueio. O que usar?
A) Política hierárquica de firewall associada à organização
B) Regra de firewall da VPC copiada em cada projeto
C) Rota estática com destino aos IPs em cada VPC
D) Política do Cloud Armor em cada balanceador externo

## 83 (marque 1)
Uma empresa tem equipamentos em um ponto de presença atendido pelo Google. Ela precisa de 20 Gbps privados e constantes entre o data center e a VPC. Qual conectividade escolher?
A) VPC Network Peering
B) HA VPN com dois túneis
C) Cloud NAT com IPs reservados
D) Dedicated Interconnect

## 84 (marque 1)
Um escritório precisa de 500 Mbps privados até o Google Cloud, sem passar pela internet pública. Ele não está em nenhum ponto de presença do Google, mas sua operadora é parceira. O que contratar?
A) Cross-Cloud Interconnect
B) Partner Interconnect
C) HA VPN pela internet
D) Dedicated Interconnect

## 85 (marque 1)
Uma empresa já usa Dedicated Interconnect. Uma nova norma exige criptografia IPsec no tráfego entre o data center e a VPC, sem abandonar essa conexão. O que implementar?
A) HA VPN sobre o Cloud Interconnect
B) Um segundo circuito do Interconnect
C) Chaves do Cloud KMS na conexão física
D) Certificados TLS gerenciados na VPC

## 86 (marque 1)
Um site mundial tem serviços do Cloud Run em três regiões. Ele precisa de um único IP, HTTPS e envio do usuário à região mais próxima. O que implantar?
A) Balanceador de aplicativo interno entre regiões com NEGs
B) Balanceador de aplicativo externo global com NEGs sem servidor
C) Balanceador de aplicativo externo regional em cada região
D) Balanceador de rede de passagem externo com as três regiões

## 87 (marque 1)
Um jogo on-line usa UDP em VMs de uma única região. Ele precisa receber jogadores da internet por um IP só e ver o IP real de cada um. Qual balanceador usar?
A) Balanceador de carga de rede de passagem externo regional
B) Balanceador de carga de rede de proxy externo global
C) Balanceador de carga de rede de passagem interno
D) Balanceador de carga de aplicativo externo global

## 88 (marque 1)
Uma aplicação usa um protocolo próprio sobre TCP na porta 7000, com VMs em várias regiões e clientes no mundo todo. Ela precisa de um único IP global. O que escolher?
A) Balanceador de carga de aplicativo externo global
B) Balanceador de carga de rede de proxy externo global
C) Balanceador de carga de rede de proxy externo regional
D) Balanceador de carga de rede de proxy interno regional

## 89 (marque 1)
Microsserviços em VMs de uma região trocam chamadas HTTP. É preciso rotear por caminho a partir de um IP interno, sem exposição à internet. Qual balanceador usar?
A) Balanceador de aplicativo interno regional
B) Balanceador de rede de passagem interno
C) Balanceador de rede de proxy interno
D) Balanceador de aplicativo externo regional

## 90 (marque 1)
Um ambiente de testes em uma só região envia muito tráfego à internet. A equipe aceita desempenho inferior de rede para reduzir o custo de saída. O que configurar?
A) Endereços externos no nível Standard
B) Endereços externos no nível Premium
C) Peering da VPC de testes com a de produção
D) Cloud CDN na frente das VMs de teste

## 91 (marque 1)
VMs sem IP externo precisam ler objetos do Cloud Storage e consultar o BigQuery. Elas não devem ter nenhum acesso à internet. Qual é a configuração mais simples?
A) Atribuir IPs externos temporários às VMs
B) Criar um peering com a rede das APIs do Google
C) Criar um gateway do Cloud NAT na região
D) Ativar o Acesso privado do Google na sub-rede

## 92 (marque 1)
Uma empresa vai estruturar do zero sua organização no Google Cloud, com pastas, rede, segurança e projetos, usando Terraform e um modelo de referência mantido por especialistas do Google. O que adotar como ponto de partida?
A) Fabric FAST
B) Config Connector
C) Cloud Deploy
D) Helm

## 93 (marque 1)
Uma equipe trabalha só com manifestos do Kubernetes e quer criar tópicos do Pub/Sub e buckets da mesma forma, com correção contínua de desvios pelo cluster. Que ferramenta usar?
A) Helm sem complementos
B) Config Connector
C) Terraform
D) Google Cloud CLI

## 94 (marque 1)
Uma aplicação no GKE tem dezenas de manifestos, instalados em três ambientes com pequenas diferenças de valores. A equipe quer empacotar, versionar e reverter instalações. O que usar?
A) Uma cópia dos manifestos em uma pasta para cada ambiente
B) Uma imagem de contêiner com os manifestos em seu interior
C) Um chart do Helm com um arquivo de valores por ambiente
D) Um único Deployment com todas as configurações possíveis

## 95 (marque 2)
Um bucket de produção foi criado pelo console. Agora ele deve ser administrado pelo Terraform, sem ser recriado e sem perda de dados. O que fazer? Escolha duas.
A) Apagar o arquivo de estado para forçar a descoberta
B) Aplicar o código direto, sem associar o recurso existente
C) Importar o bucket para o estado do Terraform
D) Escrever no código o recurso correspondente ao bucket
E) Executar `terraform destroy` antes de aplicar o código

## 96 (marque 1)
Uma equipe já tem configurações do Terraform em um repositório Git. Ela quer que o Google Cloud as execute e guarde o estado e o histórico de revisões, sem manter servidores para isso. O que usar?
A) Artifact Registry
B) Deployment Manager
C) Cloud Scheduler
D) Infrastructure Manager

## 97 (marque 1)
Uma equipe de plataforma quer oferecer modelos aprovados de arquitetura em um catálogo. Os desenvolvedores devem personalizá-los em uma tela visual, com ajuda do Gemini, e implantá-los. Qual produto atende?
A) Cloud Asset Inventory
B) Artifact Analysis
C) Network Topology
D) Application Design Center

## 98 (marque 1)
Um administrador está no console do Google Cloud e quer descrever em linguagem natural uma arquitetura e receber uma proposta que considere o ambiente dele, sem instalar nada. O que usar?
A) Gemini Cloud Assist
B) Gemini CLI
C) Google Antigravity
D) Cloud Shell Editor

## 99 (marque 2)
Um assistente de IA no terminal gerou código Terraform para uma rede de produção. Antes de aplicá-lo, quais duas práticas reduzem o risco? Escolha duas.
A) Testar primeiro o código em um projeto separado de produção
B) Pedir ao mesmo assistente que declare o código como seguro
C) Usar `terraform apply -auto-approve` para manter o código igual
D) Dar ao assistente a função de Proprietário para evitar falhas
E) Revisar a saída de `terraform plan` com a equipe responsável