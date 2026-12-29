## 1 (marque 1)
Você precisa listar, pelo terminal, apenas as VMs em execução de um projeto, em todas as zonas de uma vez. Qual comando usar?
A) `gcloud compute instances list --filter="status=RUNNING"`
B) `kubectl get nodes --field-selector=status.phase=Running`
C) `gcloud compute zones list --filter="status=UP"`
D) `gcloud compute instances describe --filter="status=RUNNING"`

## 2 (marque 1)
Você vai criar uma imagem personalizada a partir do disco de inicialização de uma VM em produção e quer garantir a consistência dos dados. A equipe aceita uma parada curta. O que fazer antes de criar a imagem?
A) Converter o disco de inicialização em um disco permanente regional
B) Parar a VM, para que nada seja gravado no disco durante a criação
C) Ativar a proteção contra exclusão na VM e no disco de inicialização
D) Colocar a VM em um grupo gerenciado de instâncias com uma réplica

## 3 (marque 1)
Um modelo de instância aponta para a família de imagens `web-app`. A imagem mais recente da família tem um defeito, e novas VMs precisam voltar a usar a imagem anterior sem que o modelo seja alterado. O que fazer?
A) Mover a imagem defeituosa para outro local de armazenamento
B) Marcar a imagem defeituosa como descontinuada (deprecated)
C) Adicionar à imagem anterior um rótulo com o valor `latest`
D) Criar um snapshot da imagem anterior com o nome da família

## 4 (marque 1)
Uma VM com um único disco permanente zonal precisa passar de `us-central1-a` para `southamerica-east1-b`. Uma parada planejada é aceitável. Qual é o procedimento adequado?
A) Criar um snapshot do disco e, a partir dele, um disco e uma VM no destino
B) Editar a VM parada e trocar o campo de zona para a zona de destino
C) Anexar o disco atual a uma nova VM criada na zona de destino
D) Adicionar a zona de destino ao disco, convertendo-o em regional

## 5 (marque 1)
O projeto `imagens` guarda as imagens aprovadas da empresa. A equipe do projeto `loja` deve criar VMs com essas imagens, sem poder alterá-las. Que função conceder à equipe no projeto `imagens`?
A) `roles/compute.imageUser`
B) `roles/compute.networkUser`
C) `roles/compute.storageAdmin`
D) `roles/storage.objectViewer`

## 6 (marque 2)
O disco permanente de dados de uma VM Linux está quase cheio. O disco tem um sistema de arquivos ext4, sem partições, e a VM não pode ser desligada. Quais duas ações tomar? Escolha duas.
A) Formatar o disco de novo com `mkfs.ext4` depois da ampliação
B) Reiniciar a VM pelo console para que o novo tamanho apareça
C) Recriar o disco a partir de um snapshot com tamanho maior
D) Aumentar o tamanho do disco permanente com a VM ligada
E) Expandir o sistema de arquivos com `resize2fs` dentro da VM

## 7 (marque 1)
Depois de uma edição errada em `/etc/fstab`, uma VM Linux não termina a inicialização e o SSH não responde. Você quer ver as mensagens de inicialização e interagir com o sistema. O que usar?
A) O encaminhamento de TCP do IAP
B) O OS Login com verificação em duas etapas
C) O console serial interativo da VM
D) O Logs Explorer com filtro da VM

## 8 (marque 1)
Uma VM `e2-standard-2` está com CPU saturada, e a equipe decidiu passá-la para `e2-standard-8`, mantendo discos e nome. Qual é a sequência correta?
A) Suspender a VM, alterar o tipo de máquina e retomar a execução
B) Excluir a VM e criar outra a partir de um snapshot do disco
C) Alterar o tipo de máquina com a VM ligada e depois reiniciar o sistema
D) Parar a VM, alterar o tipo de máquina e iniciá-la de novo

## 9 (marque 1)
Um grupo gerenciado com dez VMs vai receber um novo modelo de instância. Durante a atualização gradual, a capacidade nunca pode ficar abaixo de dez instâncias em serviço. Como configurar?
A) `maxUnavailable` igual a 0 e `maxSurge` maior que 0
B) Método de substituição `recreate` com as VMs em lotes de duas
C) `maxUnavailable` maior que 0 e `maxSurge` igual a 0
D) Tipo de atualização oportunista com o autoescalador desligado

## 10 (marque 1)
Você quer testar um novo modelo de instância em 20% das VMs de um grupo gerenciado, atrás do mesmo balanceador, antes de atualizar o restante. O que fazer?
A) Aplicar nas VMs um script de inicialização que sorteie qual versão será instalada
B) Editar o modelo atual e aguardar o autoescalador substituir parte das VMs
C) Trocar o modelo do grupo e reiniciar manualmente 20% das instâncias existentes
D) Iniciar uma atualização canário, com o segundo modelo em 20% do tamanho desejado

## 11 (marque 1)
Um grupo gerenciado escala por CPU, mas todo dia útil às 9h chega um pico conhecido e as VMs demoram dez minutos para ficar prontas. O que adicionar para que a capacidade já exista às 9h?
A) Um período de inicialização (cool down) mais curto no autoescalador do grupo
B) Uma programação de instâncias que ligue e desligue cada VM do grupo gerenciado
C) Uma programação de escalonamento que eleve o mínimo de instâncias antes das 9h
D) Uma verificação de integridade com intervalo menor para as instâncias do grupo

## 12 (marque 1)
Uma VM com um sistema crítico quase foi apagada por engano no console por um administrador. A equipe quer que a exclusão falhe até que alguém remova conscientemente uma trava. O que ativar?
A) A migração em tempo real na manutenção
B) A opção de manter o disco ao excluir a VM
C) A proteção contra exclusão na própria VM
D) A reinicialização automática da instância

## 13 (marque 2)
Você precisa anexar uma GPU a uma VM N1 já existente, criada com as opções padrão. Quais duas ações são necessárias antes de adicionar o acelerador? Escolha duas.
A) Transformar a VM em uma instância do tipo Spot
B) Definir a manutenção do host como encerrar a VM
C) Mover a VM para uma rede com sub-redes automáticas
D) Parar a VM
E) Converter o disco de inicialização em SSD local

## 14 (marque 1)
Um script de inicialização guardado nos metadados de uma VM Debian parece não ter instalado um pacote. Você tem acesso SSH. Onde encontrar a saída do script dentro da VM?
A) No histórico de comandos do usuário que criou a VM
B) Nos logs de atividade do administrador do projeto
C) No servidor de metadados, em `startup-script-status`
D) No journal do serviço `google-startup-scripts`

## 15 (marque 1)
Você acabou de criar uma VM com Windows Server no Compute Engine e precisa entrar por RDP pela primeira vez. Não existe domínio configurado. Como obter as credenciais?
A) Gerar uma senha para o usuário com `gcloud compute reset-windows-password`
B) Consultar a senha padrão da imagem na página de detalhes da VM no console
C) Cadastrar uma chave pública SSH nos metadados do projeto e usá-la no RDP
D) Entrar com o e-mail e a senha da conta do Google usada no console do projeto

## 16 (marque 1)
Um disco tem uma cadeia de cinco snapshots incrementais. Para cumprir a política de retenção, você exclui o segundo. O que acontece com os snapshots posteriores?
A) Ficam corrompidos, pois cada um depende diretamente de todos os anteriores
B) São excluídos em cascata, restando somente o primeiro snapshot completo
C) Ficam bloqueados até que um novo snapshot completo do disco seja criado
D) Continuam utilizáveis, pois os dados de que dependem passam ao snapshot seguinte

## 17 (marque 1)
Uma VM será excluída, mas o disco de inicialização dela precisa ser preservado para uma análise forense. A VM foi criada com as opções padrão. O que fazer antes da exclusão?
A) Remover todos os rótulos e tags de rede aplicados à VM
B) Desativar a exclusão automática do disco de inicialização
C) Desanexar a interface de rede principal da instância
D) Aplicar ao disco uma programação diária de snapshots

## 18 (marque 2)
Uma das VMs de um grupo gerenciado, sem escalonamento automático, apresenta comportamento estranho. A equipe quer tirá-la do grupo sem apagá-la, para investigar, e manter a mesma quantidade de instâncias no grupo. Quais duas ações tomar? Escolha duas.
A) Parar a VM diretamente na lista de instâncias do projeto
B) Abandonar a instância no grupo gerenciado
C) Aumentar o tamanho do grupo até o valor original
D) Reduzir em um o tamanho do grupo e aumentar em seguida
E) Usar a ação de recriar a instância na página do grupo

## 19 (marque 1)
Uma pesquisadora usa uma VM de 32 GB de memória, sem GPU, com horas de estado carregado na RAM. Ela quer pausar o uso à noite, deixar de pagar pela CPU e continuar de manhã do mesmo ponto. O que fazer?
A) Parar a VM à noite e iniciá-la de manhã
B) Suspender a VM à noite e retomá-la de manhã
C) Criar uma imagem de máquina toda noite e recriar a VM
D) Executar `systemctl suspend` dentro da VM

## 20 (marque 1)
Quarenta VMs avulsas de desenvolvimento ficam ligadas dia e noite, mas só são usadas das 8h às 19h em dias úteis. Como reduzir o custo com o menor esforço e sem código próprio?
A) Comprar um desconto por compromisso de um ano para o total de vCPUs
B) Colocar as VMs em um grupo não gerenciado com escalonamento automático
C) Criar uma função acionada pelo Cloud Scheduler que pare e inicie cada VM
D) Anexar às VMs uma programação de instâncias com horários de início e parada

## 21 (marque 1)
Antes de uma migração arriscada, você quer um único recurso que guarde a configuração da VM, os metadados, as permissões e os dados de todos os discos anexados. O que criar?
A) Um snapshot do disco de inicialização
B) Um modelo de instância baseado na VM
C) Uma imagem personalizada do sistema
D) Uma imagem de máquina da VM

## 22 (marque 1)
Um treinamento usa uma fatia de Cloud TPU com vários hosts. Você precisa instalar a mesma biblioteca em todas as VMs da TPU com um único comando. O que usar?
A) `gcloud compute tpus tpu-vm ssh NOME --worker=all --command="..."`
B) `gcloud compute tpus tpu-vm describe NOME --format="value(state)"`
C) `gcloud compute instances add-metadata NOME --metadata=pip=...`
D) `gcloud compute ssh NOME --container=tpu --command="..."`

## 23 (marque 1)
Você instalou o `kubectl` em um computador novo, mas ele não enxerga o cluster `prod` do GKE. O que executar para configurar o acesso?
A) `gcloud container clusters get-credentials prod --region=REGIAO`
B) `kubectl config set-cluster prod --region=REGIAO`
C) `gcloud config set container/cluster prod`
D) `gcloud container clusters describe prod --region=REGIAO`

## 24 (marque 1)
Um nó do GKE será investigado, e você precisa saber quais Pods de todos os namespaces estão rodando em cada nó. Qual comando mostra isso diretamente?
A) `kubectl get services --all-namespaces -o wide`
B) `gcloud container node-pools list --cluster=CLUSTER`
C) `kubectl get nodes --show-labels`
D) `kubectl get pods --all-namespaces -o wide`

## 25 (marque 1)
Depois de aumentar as réplicas de um Deployment em um cluster Standard, vários Pods ficam em `Pending`. Os eventos indicam `Insufficient cpu`. Qual ação resolve de forma duradoura e automática?
A) Excluir os Pods pendentes, para que o Deployment os crie novamente
B) Ativar o escalonamento automático no pool de nós, com um máximo adequado
C) Criar um HorizontalPodAutoscaler com meta de CPU para o Deployment
D) Aumentar as solicitações de CPU na especificação dos contêineres

## 26 (marque 1)
Um Pod no GKE está em `CrashLoopBackOff`. O contêiner reinicia tão rápido que os logs atuais aparecem vazios. Como ver a mensagem de erro da execução que falhou?
A) `kubectl exec -it POD -- sh`
B) `kubectl logs POD --previous`
C) `kubectl top pod POD`
D) `kubectl get pod POD -o yaml`

## 27 (marque 2)
Um cluster Standard tem um pool de nós `n1-standard-2` que deve ser substituído por outro com `e2-standard-8`, sem derrubar a aplicação. O pool novo já está pronto. Quais duas ações tomar antes de excluir o antigo? Escolha duas.
A) Recriar o plano de controle do cluster em outra região
B) Esvaziar os nós antigos, um a um, com `kubectl drain`
C) Bloquear novos agendamentos nos nós antigos com `kubectl cordon`
D) Reduzir a zero as réplicas dos Deployments durante a troca
E) Executar `kubectl delete node` em todos os nós ao mesmo tempo

## 28 (marque 1)
A equipe quer descobrir valores adequados de CPU e memória para um Deployment no GKE, a partir do uso real, mas sem que nenhum Pod seja alterado ou reiniciado automaticamente. O que configurar?
A) Um HorizontalPodAutoscaler com mínimo e máximo de réplicas iguais
B) Um VerticalPodAutoscaler com `updateMode` definido como `Recreate`
C) Um VerticalPodAutoscaler com `updateMode` definido como `Off`
D) Um ResourceQuota com os limites de CPU e memória do namespace

## 29 (marque 1)
Um Deployment já usa HorizontalPodAutoscaler com meta de CPU. Alguém propõe acrescentar um VerticalPodAutoscaler automático também para CPU. Qual é a orientação correta?
A) Aceitar a combinação, desde que os dois objetos estejam em namespaces diferentes
B) Evitar a combinação, pois o VPA só funciona em Pods gerenciados por StatefulSets
C) Aceitar a combinação, desde que o HPA tenha um número mínimo de três réplicas
D) Evitar a combinação, pois os dois reagiriam à mesma métrica e entrariam em conflito

## 30 (marque 1)
Um cluster GKE Autopilot roda Pods de uso geral que pedem 2 vCPUs cada, mas usam em média 0,3. Os nós não são administrados pela equipe. Qual ação reduz a conta diretamente?
A) Diminuir o número mínimo de nós no pool padrão do cluster Autopilot
B) Trocar o tipo de máquina dos nós do cluster por um modelo menor
C) Reduzir as solicitações de CPU dos Pods a valores próximos do uso real
D) Remover as solicitações dos manifestos para que o custo caia a zero

## 31 (marque 1)
Um banco distribuído no GKE exige que cada réplica tenha nome de rede estável e um volume próprio que a acompanhe quando o Pod for recriado. Qual recurso usar?
A) Um Job com paralelismo igual ao de réplicas
B) Um StatefulSet com `volumeClaimTemplates`
C) Um DaemonSet com volumes `hostPath`
D) Um Deployment com um volume `emptyDir`

## 32 (marque 1)
Uma API no GKE será chamada apenas por outros Pods do mesmo cluster. Ela precisa de um endereço estável e não deve ser alcançável de fora do cluster. Que tipo de Service criar?
A) NodePort
B) ClusterIP
C) ExternalName
D) LoadBalancer

## 33 (marque 1)
A atualização de imagem de um Deployment no GKE introduziu erros. É preciso voltar à versão anterior o mais rápido possível. Qual comando usar?
A) `kubectl rollout restart deployment/APP`
B) `kubectl rollout undo deployment/APP`
C) `kubectl scale deployment/APP --replicas=0`
D) `kubectl rollout pause deployment/APP`

## 34 (marque 1)
Durante as atualizações automáticas dos nós do GKE, um serviço com quatro réplicas chega a ficar com uma só disponível. Como garantir que ao menos três permaneçam em pé nessas interrupções voluntárias?
A) Aumentar o `terminationGracePeriodSeconds` dos Pods
B) Criar um PodDisruptionBudget com `minAvailable: 3`
C) Definir `restartPolicy: Always` na especificação dos Pods
D) Criar um LimitRange com mínimo de três no namespace

## 35 (marque 2)
Um cluster Standard precisa rodar inferência com GPU. O pool de nós com aceleradores já foi criado com o taint personalizado `equipe=ia:NoSchedule`, para afastar outras cargas. Quais duas configurações o Pod de inferência precisa ter? Escolha duas.
A) Um Service do tipo LoadBalancer para expor os aceleradores
B) Um limite de recurso `nvidia.com/gpu` no contêiner
C) Um HorizontalPodAutoscaler com meta de uso de memória
D) Uma conta de serviço com a função de administrador do GKE
E) Uma tolerância para o taint `equipe=ia:NoSchedule`

## 36 (marque 1)
No GKE, duas versões de uma aplicação têm Services próprios atrás da API Gateway do Kubernetes. Você quer enviar 5% das requisições à versão nova, sem depender da quantidade de Pods. O que fazer?
A) Criar um registro DNS com peso para cada Service
B) Definir pesos nos `backendRefs` do `HTTPRoute`
C) Usar `sessionAffinity: ClientIP` no Service antigo
D) Manter uma réplica nova para cada dezenove antigas

## 37 (marque 1)
Uma nova revisão de um serviço no Cloud Run recebeu 100% do tráfego e começou a falhar. A revisão anterior ainda existe. Qual é a forma mais rápida de restaurar o serviço?
A) Reduzir a zero o máximo de instâncias da revisão nova
B) Direcionar todo o tráfego para a revisão anterior
C) Excluir o serviço e criá-lo de novo com a imagem antiga
D) Reconstruir a imagem a partir do código anterior e implantar

## 38 (marque 1)
Em picos, um serviço do Cloud Run cria tantas instâncias que esgota as conexões de um banco Cloud SQL. Cada instância abre até cinco conexões. Qual ajuste limita diretamente o problema?
A) Definir um número mínimo de instâncias igual ao pico observado
B) Definir um número máximo de instâncias compatível com o limite do banco
C) Reduzir para um a concorrência de requisições em cada instância
D) Aumentar o tempo limite das requisições do serviço para uma hora

## 39 (marque 1)
Um código legado, movido para o Cloud Run, guarda dados da requisição em variáveis globais e mistura informações de usuários quando atende chamadas simultâneas. Qual ajuste evita o problema enquanto o código não é corrigido?
A) Definir o número máximo de instâncias como 1
B) Ativar a afinidade de sessão no serviço
C) Alocar mais CPU e memória para cada instância
D) Definir a concorrência máxima da instância como 1

## 40 (marque 1)
Testadores precisam de uma URL própria para validar uma nova revisão do Cloud Run em produção, sem que nenhum cliente seja enviado a ela. O que fazer?
A) Implantar a revisão com mínimo de uma instância
B) Implantar a revisão com `--no-traffic` e uma `--tag`
C) Implantar a revisão com entrada apenas interna
D) Implantar a revisão com 1% do tráfego do serviço

## 41 (marque 1)
Uma imagem que funciona no computador do desenvolvedor falha no Cloud Run com a mensagem de que o contêiner não iniciou nem escutou na porta esperada. O que verificar primeiro no código?
A) Se o servidor escuta em `0.0.0.0`, na porta da variável `PORT`
B) Se o Dockerfile declara um volume para os dados temporários
C) Se o servidor usa um certificado TLS válido na porta 443
D) Se a imagem inclui o agente de operações do Google Cloud

## 42 (marque 2)
Desenvolvedores esquecem estações do Cloud Workstations ligadas depois do expediente. Você quer que elas parem sozinhas sem uso, preservando os arquivos pessoais. Quais duas opções definir na configuração da estação? Escolha duas.
A) Um diretório inicial em disco persistente
B) Um tempo limite de inatividade
C) Uma conta de serviço com menos permissões
D) Uma quantidade maior de estações em reserva
E) Uma imagem de contêiner personalizada

## 43 (marque 1)
Um agente escrito com o Agent Development Kit funciona localmente. A equipe quer executá-lo no Agent Runtime da Gemini Enterprise Agent Platform, com infraestrutura gerenciada e sem escrever um Dockerfile. O que fazer?
A) Implantar o agente com `adk deploy agent_engine`, indicando projeto e região
B) Enviar a pasta do agente a um bucket e ativar a hospedagem de site estático
C) Publicar o agente com `gcloud functions deploy`, usando um acionador HTTP
D) Registrar o agente como modelo personalizado e criar um endpoint de previsão

## 44 (marque 1)
Um processamento diário em contêiner lê 5.000 arquivos, termina em 40 minutos e não atende requisições HTTP. Os arquivos podem ser divididos entre tarefas paralelas. Como executá-lo no Cloud Run?
A) Como uma função, acionada uma vez para cada usuário
B) Como um job, com várias tarefas e paralelismo definido
C) Como um serviço, com o mínimo de uma instância ativa
D) Como um serviço, com concorrência de 5.000 requisições

## 45 (marque 1)
Um bucket com versionamento ativo acumula dezenas de versões antigas de cada objeto. Você quer manter a versão atual e só as três versões não atuais mais recentes, de forma automática. O que configurar?
A) Uma suspensão do versionamento seguida de reativação a cada três gravações
B) Uma regra de ciclo de vida que exclua versões não atuais com quatro ou mais versões mais novas
C) Uma política de retenção de três dias aplicada a todos os objetos do bucket
D) Uma regra de ciclo de vida que exclua qualquer objeto do bucket com mais de três dias de idade

## 46 (marque 1)
Um objeto foi excluído ontem de um bucket sem versionamento, criado com as configurações padrão, incluindo a exclusão reversível. Como recuperá-lo?
A) Ativar agora o versionamento e buscar a versão anterior
B) Restaurar o objeto excluído de forma reversível
C) Recuperar o objeto a partir do time travel do bucket
D) Criar uma regra de ciclo de vida que reverta a exclusão

## 47 (marque 2)
Um regulador exige que registros em um bucket não possam ser alterados nem excluídos por cinco anos, e que ninguém, nem administradores, possa encurtar esse prazo. O que configurar? Escolha duas.
A) Definir no bucket uma política de retenção de cinco anos
B) Bloquear a política de retenção do bucket
C) Conceder à equipe apenas a função de leitor de objetos
D) Ativar o versionamento de objetos no bucket
E) Mover os objetos para a classe Archive no envio

## 48 (marque 1)
Uma auditoria encontrou objetos com permissões próprias por ACL, diferentes das do bucket. A empresa quer controlar o acesso somente pelo IAM, no nível do bucket. O que fazer?
A) Remover a função de leitor concedida a todos os usuários do projeto
B) Ativar o acesso uniforme no nível do bucket
C) Exigir URLs assinadas em toda leitura de objetos
D) Ativar a prevenção de acesso público no bucket

## 49 (marque 1)
Um bucket tem objetos com padrão de acesso imprevisível: alguns ficam meses parados e voltam a ser lidos com frequência. A equipe quer otimizar o custo sem criar regras nem pagar taxa de recuperação. O que ativar?
A) Uma regra de ciclo de vida por idade
B) A classe Nearline como padrão do bucket
C) O Autoclass no bucket
D) A classe Archive como padrão do bucket

## 50 (marque 1)
Objetos gravados na classe Coldline são excluídos, em média, 20 dias depois. A fatura mostra cobranças além do tempo armazenado. Qual é a causa?
A) A Coldline cobra uma taxa mensal fixa por bucket, qualquer que seja o volume
B) A Coldline converte os objetos para Standard ao excluir, com custo de conversão
C) A Coldline tem duração mínima de 90 dias, cobrada mesmo após exclusão antecipada
D) A Coldline mantém três cópias dos objetos, e cada uma é cobrada separadamente

## 51 (marque 1)
Toda noite, uma pasta local de 20 GB deve ficar igual a um prefixo no Cloud Storage: enviar só o que mudou e remover no destino o que foi apagado na origem. Qual comando usar?
A) `gcloud storage cp --recursive --no-clobber`
B) `gcloud storage rsync --recursive --delete-unmatched-destination-objects`
C) `gcloud storage mv --recursive`
D) `gcloud storage objects compose`

## 52 (marque 1)
Uma tabela do BigQuery foi sobrescrita por engano há três horas. A janela de time travel está no padrão. Qual é a forma mais simples de ver os dados como estavam antes?
A) Abrir um chamado para que o suporte restaure a tabela a partir do fail-safe
B) Restaurar um backup automático diário na página de backups da instância
C) Consultar a tabela com `FOR SYSTEM_TIME AS OF` em um horário anterior
D) Executar de novo a consulta original usando os resultados em cache

## 53 (marque 1)
Analistas usam o BigQuery sob demanda e, às vezes, disparam consultas enormes sem querer. Você quer que uma consulta falhe, sem cobrança, quando for processar mais de 100 GB. O que usar?
A) Uma expiração padrão nas tabelas do conjunto de dados
B) Um alerta de orçamento de 100 GB no faturamento
C) Uma cláusula `LIMIT` em todas as consultas
D) O limite máximo de bytes faturados na consulta

## 54 (marque 2)
Uma tabela do BigQuery particionada por dia tem dois anos de dados. Um relatório semanal lê a tabela inteira a cada execução. Quais duas medidas reduzem os bytes lidos e evitam que isso se repita? Escolha duas.
A) Exigir filtro de partição nas consultas à tabela
B) Exportar a tabela para CSV antes de cada relatório
C) Acrescentar `ORDER BY` na coluna de data do relatório
D) Filtrar a consulta pela coluna de particionamento
E) Trocar a consulta por uma visão lógica com o mesmo SQL

## 55 (marque 1)
Você precisa de um relatório em SQL com os jobs de consulta do BigQuery dos últimos sete dias no projeto, mostrando usuário, estado e bytes processados. Onde buscar?
A) Na exportação de preços do Cloud Billing
B) Na tabela `__TABLES__` de cada conjunto de dados
C) Nas visões `INFORMATION_SCHEMA.JOBS` da região
D) Na saída do comando `bq show` de cada conjunto de dados

## 56 (marque 2)
Uma instância Cloud SQL para MySQL foi criada sem proteção de dados. A empresa quer poder restaurar o banco a um minuto específico dos últimos dias. Quais duas configurações são necessárias? Escolha duas.
A) Registro binário
B) Uma réplica de leitura na mesma zona
C) Aumento automático do armazenamento
D) Uma janela de manutenção semanal
E) Backups automáticos

## 57 (marque 1)
O comando `gcloud sql export sql` falha com erro de permissão ao gravar no bucket `gs://exportacoes`. Quem executa o comando é administrador do Cloud SQL. O que corrigir?
A) Dar à conta de serviço da instância permissão de gravar objetos no bucket
B) Dar à conta de serviço padrão do Compute Engine a função de Editor no projeto
C) Tornar o bucket público para gravação durante o período da exportação
D) Ativar o IP público da instância e autorizar a faixa de endereços do bucket

## 58 (marque 2)
Um Cloud SQL em `us-east1` tem uma réplica de leitura em `us-west1`. A região principal ficou indisponível, e a aplicação precisa voltar a gravar o quanto antes. Quais duas ações tomar? Escolha duas.
A) Ativar a alta disponibilidade na réplica e aguardar o failover
B) Promover a réplica de `us-west1` a instância independente
C) Alterar a flag `read_only` da réplica, mantendo a replicação
D) Apontar a aplicação para o endereço da instância promovida
E) Restaurar na réplica o último backup da instância principal

## 59 (marque 1)
Um banco Firestore precisa de backups diários gerenciados, guardados por quatro semanas, sem código próprio. Como configurar, e o que esperar da restauração?
A) Uma programação de backups diária; a restauração cria um novo banco
B) Uma exportação diária por função; a restauração cria um novo projeto
C) Uma programação de snapshots de disco; a restauração cria uma nova VM
D) Uma programação de backups diária; a restauração sobrescreve o banco atual

## 60 (marque 1)
Uma consulta no Firestore com filtro por `status` e ordenação por `criado_em` falha, e a mensagem de erro traz um link para o console. O que falta?
A) Um índice composto com os dois campos
B) Uma chave estrangeira entre as coleções
C) Uma cota maior de leituras no projeto
D) Uma regra de segurança para os dois campos

## 61 (marque 1)
Você precisa conferir rapidamente, pelo terminal, as linhas de uma tabela do Bigtable cujas chaves começam com `sensor42#`. Qual é a forma mais eficiente?
A) `cbt ls TABELA` com a chave `sensor42#`
B) `cbt read TABELA prefix=sensor42#`
C) `gcloud sql connect TABELA` com filtro `LIKE`
D) `cbt count TABELA` seguido de `grep sensor42`

## 62 (marque 1)
Um pipeline de streaming no Dataflow lê do Pub/Sub e precisa ser encerrado em definitivo, sem perder os dados que já entraram e ainda estão em processamento. O que fazer?
A) Excluir as VMs de trabalho do job
B) Excluir a assinatura do Pub/Sub usada
C) Encerrar o job com a opção de drenar
D) Encerrar o job com a opção de cancelar

## 63 (marque 1)
A empresa tem centenas de bancos em Cloud SQL, AlloyDB e Spanner, espalhados por vários projetos. A gestão quer uma visão única de inventário e de problemas, como bancos sem backup ou com falhas de segurança. O que usar?
A) O Cloud Asset Inventory
B) O Query Insights
C) O Database Migration Service
D) O Database Center

## 64 (marque 1)
Objetos de um bucket protegido com CMEK deixaram de ser lidos por todas as aplicações desde ontem, embora o IAM do bucket não tenha mudado. O que é a causa mais provável?
A) O bucket recebeu objetos novos criptografados com a chave padrão do Google
B) A chave passou pela rotação automática e ganhou uma nova versão principal
C) A versão da chave usada na criptografia foi desativada no Cloud KMS
D) Os objetos passaram da classe Standard para a Nearline pelo ciclo de vida

## 65 (marque 1)
Antes de um projeto existir, a diretoria pede uma estimativa mensal de armazenar 50 TB em Nearline, com 2 TB lidos por mês. Como obter o valor sem criar recursos?
A) Consultar a exportação de faturamento detalhada no BigQuery
B) Usar o Recommender para obter o custo da classe Nearline
C) Criar um orçamento com o volume previsto de armazenamento
D) Montar o cenário na calculadora de preços do Google Cloud

## 66 (marque 1)
Uma aplicação legada tem o IP interno `10.10.0.15` de uma VM fixo no código. A VM será recriada, e a nova precisa usar o mesmo endereço, sem risco de outro recurso ocupá-lo. O que fazer?
A) Reservar o endereço como IP interno estático na sub-rede e usá-lo na nova VM
B) Criar uma regra de firewall que negue o uso desse endereço por outras VMs
C) Reservar um IP externo estático na região e associá-lo à interface da nova VM
D) Criar um registro no Cloud DNS apontando para o endereço interno da VM antiga

## 67 (marque 2)
Todo o tráfego de uma VPC para `172.16.0.0/12` deve passar por uma VM que funciona como firewall virtual. Quais duas configurações são necessárias? Escolha duas.
A) Uma sub-rede secundária com a faixa `172.16.0.0/12` na VPC
B) Um gateway Cloud NAT na sub-rede da VM do firewall virtual
C) Uma rota estática para `172.16.0.0/12` com a VM como próximo salto
D) O encaminhamento de IP ativado na VM do firewall virtual
E) Uma zona privada do Cloud DNS para os endereços de destino

## 68 (marque 1)
VMs de uma VPC devem encontrar um serviço pelo nome `pedidos.interno.exemplo`, que não pode ser resolvido na internet. O que criar no Cloud DNS?
A) Uma zona gerenciada privada, autorizada para essa VPC
B) Uma política de servidor com registro de consultas ativado
C) Uma zona gerenciada pública, com um registro de IP interno
D) Uma zona pública com DNSSEC, restrita por regra de firewall

## 69 (marque 1)
VMs no Google Cloud precisam resolver nomes de `corp.exemplo`, mantidos em servidores DNS do data center, já conectado por VPN. As demais consultas devem continuar no Cloud DNS. O que configurar?
A) Uma zona de peering de DNS para `corp.exemplo` com a rede do data center
B) Um arquivo `/etc/resolv.conf` alterado em todas as VMs para usar o data center
C) Uma zona de encaminhamento para `corp.exemplo` com os servidores do data center
D) Uma política de servidor de entrada na VPC com endereços para o data center

## 70 (marque 1)
VMs sem IP externo que usam Cloud NAT abrem milhares de conexões ao mesmo tempo para um único destino, e parte delas falha. As métricas indicam pacotes descartados por falta de recursos (`OUT_OF_RESOURCES`). O que ajustar?
A) Aumentar o tamanho das VMs para que tenham mais largura de banda de saída
B) Criar uma regra de firewall de saída com prioridade maior para o destino
C) Aumentar as portas por VM no gateway, com alocação dinâmica de portas
D) Reduzir o MTU da rede VPC para que os pacotes caibam na tradução

## 71 (marque 2)
Um fornecedor só aceita chamadas de endereços cadastrados. Suas VMs sem IP externo saem pelo Cloud NAT, cujos endereços são alocados automaticamente. Quais duas ações garantem uma lista fixa? Escolha duas.
A) Reservar endereços IP externos estáticos na região do gateway
B) Passar o gateway para alocação manual com os IPs reservados
C) Informar ao fornecedor a faixa de IPs internos da sub-rede
D) Reservar um IP externo global e atribuí-lo ao Cloud Router
E) Aumentar o número mínimo de portas por VM no gateway

## 72 (marque 1)
Em uma VPC, uma regra de prioridade 1000 permite `tcp:22` de `0.0.0.0/0`. Você quer bloquear só a origem `203.0.113.0/24` nessa porta, sem alterar a regra existente. O que criar?
A) Uma regra de negação de saída para essa origem com prioridade 900
B) Uma regra de negação para essa origem com prioridade 1100
C) Uma regra de permissão das demais origens com prioridade 900
D) Uma regra de negação para essa origem com prioridade 900

## 73 (marque 1)
A segurança quer bloquear uma lista de IPs maliciosos em todas as VPCs de uma pasta com 60 projetos, e os donos dos projetos não podem anular o bloqueio. O que usar?
A) Uma política hierárquica de firewall associada à pasta
B) Uma política de segurança do Cloud Armor em cada projeto
C) Uma regra de firewall com prioridade 0 criada em cada VPC
D) Uma política da organização que restrinja locais de recursos

## 74 (marque 1)
Uma VM não alcança outra na porta 5432, em redes ligadas por peering. Você quer saber se rotas ou firewalls bloqueiam o caminho, sem entrar nas máquinas nem instalar nada. O que usar?
A) O Connectivity Tests do Network Intelligence Center
B) O painel de uso de CPU das duas VMs no Cloud Monitoring
C) O Packet Mirroring com uma VM coletora na mesma rede
D) O Cloud Trace com o span da conexão com o banco

## 75 (marque 1)
VMs sem IP externo precisam acessar somente o Cloud Storage e o BigQuery. A política proíbe qualquer saída para a internet, inclusive por NAT. O que configurar?
A) Ativar o Acesso privado do Google na sub-rede das VMs
B) Criar um gateway Cloud NAT limitado à sub-rede das VMs
C) Atribuir IPs externos às VMs e bloquear toda a entrada
D) Fazer o peering da VPC com a rede do Cloud Storage

## 76 (marque 1)
Você quer ser avisado se um site público deixar de responder, com verificações feitas de várias regiões do mundo e sem instalar nada. O que configurar?
A) Uma verificação de integridade do balanceador de carga
B) Uma regra do Recommender para serviços sem tráfego
C) Uma verificação de tempo de atividade com política de alerta
D) Uma métrica baseada em logs que conte respostas com erro

## 77 (marque 1)
Uma aplicação grava a mensagem `PAGAMENTO_RECUSADO` nos logs. A equipe quer um gráfico com a quantidade por minuto e um alerta acima de 20, sem alterar o código. O que criar primeiro?
A) Um coletor de logs que envie essas mensagens a um bucket do Cloud Storage
B) Uma métrica personalizada enviada pela aplicação a cada pagamento recusado
C) Uma métrica de contador baseada em logs com filtro dessa mensagem
D) Uma verificação de tempo de atividade na página de pagamentos da loja

## 78 (marque 1)
Uma aplicação própria conhece o tamanho da fila interna de pedidos, dado que não existe em nenhuma métrica do Google Cloud. O valor deve aparecer no Cloud Monitoring a cada minuto. Qual é a melhor abordagem?
A) Instrumentar a aplicação para gravar uma métrica personalizada
B) Criar um painel com as métricas de CPU das VMs da aplicação
C) Ativar o Cloud Profiler no processo principal da aplicação
D) Ativar os logs de acesso a dados no projeto da aplicação

## 79 (marque 1)
A equipe de operações quer painéis e alertas de 12 projetos em um só lugar, sem trocar de projeto no console. O que fazer no Cloud Monitoring?
A) Mover todos os recursos para um único projeto de produção
B) Exportar as métricas de todos os projetos para planilhas compartilhadas
C) Criar em cada projeto uma cópia do mesmo painel e dos alertas
D) Adicionar os projetos ao escopo de métricas de um projeto central

## 80 (marque 1)
A segurança precisa analisar quais endereços se comunicam com as VMs de uma sub-rede, com portas e volume de bytes, sem capturar o conteúdo dos pacotes. O que ativar?
A) Os logs de atividade do administrador
B) Os registros de fluxo de VPC na sub-rede
C) O Packet Mirroring da sub-rede inteira
D) Os logs de consultas do Cloud DNS

## 81 (marque 1)
Você suspeita que uma regra de firewall da VPC criada recentemente está negando conexões legítimas e quer registrar cada conexão que ela avaliar. O que fazer?
A) Consultar as métricas de rede do agente instalado na VM
B) Ativar os logs de acesso a dados do Compute Engine
C) Ativar a geração de registros nessa regra de firewall
D) Aumentar a prioridade da regra até o problema parar

## 82 (marque 1)
O SIEM da empresa, instalado no data center, precisa receber continuamente os logs do Google Cloud quase em tempo real. Qual destino usar no coletor do Cloud Logging?
A) Um bucket do Cloud Storage, com o SIEM lendo cada arquivo
B) Um tópico do Pub/Sub, com o SIEM lendo por uma assinatura
C) Um bucket de logs em outro projeto, com o SIEM usando o console
D) Um conjunto de dados do BigQuery, com o SIEM fazendo consultas

## 83 (marque 2)
Os logs de auditoria de todos os projetos da organização, inclusive os futuros, devem ir para um conjunto de dados do BigQuery em um projeto central. Quais duas ações tomar? Escolha duas.
A) Criar na organização um coletor agregado que inclua os recursos filhos
B) Criar um coletor em cada projeto, com um script semanal para os novos
C) Reduzir a retenção do bucket `_Required` em todos os projetos
D) Dar a todos os usuários da organização leitura no conjunto de dados central
E) Dar à identidade de gravação do coletor permissão de editar dados no destino

## 84 (marque 1)
Os logs de aplicação no bucket `_Default` somem depois de 30 dias. A equipe quer mantê-los por 180 dias no próprio Cloud Logging, com o menor esforço. O que fazer?
A) Alterar para 180 dias a retenção do bucket `_Default`
B) Alterar para 180 dias a retenção do bucket `_Required`
C) Criar uma métrica baseada em logs com período de 180 dias
D) Criar um coletor para o Cloud Storage com ciclo de vida de 180 dias

## 85 (marque 1)
A equipe quer agrupar e contar entradas de log com SQL, sem exportar nem duplicar os dados em outro serviço. O que fazer no Cloud Logging?
A) Criar um coletor de logs que grave em tabelas do BigQuery
B) Atualizar o bucket de logs para usar o Log Analytics
C) Salvar o filtro do Logs Explorer como uma consulta compartilhada
D) Criar uma visão de registros com acesso para toda a equipe

## 86 (marque 1)
A maior parte do custo do Cloud Logging vem de logs `DEBUG` de um serviço, que ninguém consulta. Você quer deixar de armazená-los sem perder os demais nem alterar a aplicação. O que fazer?
A) Remover da equipe a permissão de ver os logs `DEBUG`
B) Adicionar um filtro de exclusão ao coletor `_Default`
C) Desativar a API do Cloud Logging no projeto
D) Reduzir a retenção do bucket `_Default` para um dia

## 87 (marque 1)
No Logs Explorer, você quer ver apenas entradas de VMs do Compute Engine com severidade de erro ou superior. Qual consulta usar?
A) `SELECT * FROM gce_instance WHERE severity>=ERROR`
B) `resource.type="gce_instance" AND severity>=ERROR`
C) `resource.type="gce_instance" AND severity=CRITICAL`
D) `resource.type="k8s_container" AND severity>=ERROR`

## 88 (marque 1)
Um serviço em Go consome cada vez mais CPU em produção, e a equipe quer saber quais funções do código são responsáveis, com pouco impacto no desempenho. O que usar?
A) Cloud Trace
B) Cloud Profiler
C) Metrics Explorer
D) Error Reporting

## 89 (marque 1)
Uma instância Cloud SQL para PostgreSQL ficou lenta. Você quer identificar quais consultas geram mais carga e ver os planos de execução, sem instalar ferramentas. O que usar?
A) O Query Insights da instância
B) O histórico de operações da instância
C) Os logs de atividade do administrador
D) A métrica de uso de disco da instância

## 90 (marque 1)
Um cluster GKE com o Google Cloud Managed Service for Prometheus e a coleta gerenciada ativos roda uma aplicação que expõe `/metrics`. As métricas dela ainda não aparecem no Cloud Monitoring. O que criar?
A) Um `HorizontalPodAutoscaler` que use as métricas da aplicação
B) Um `Service` do tipo LoadBalancer que exponha o caminho `/metrics`
C) Um servidor Prometheus próprio com armazenamento em disco persistente
D) Um recurso `PodMonitoring` que selecione os Pods da aplicação

## 91 (marque 1)
A empresa quer descobrir VMs ociosas e superdimensionadas com base no uso observado, sem criar análises próprias. O que consultar?
A) A página de cotas do Compute Engine
B) Os alertas de orçamento do faturamento
C) O painel do Personalized Service Health
D) As recomendações do Active Assist

## 92 (marque 1)
Um responsável por operações quer uma única página do console que reúna alertas abertos, incidentes do Google Cloud, manutenções previstas e cotas perto do limite das aplicações dele. O que usar?
A) O Cloud Asset Inventory
B) O Logs Explorer
C) O Cloud Hub
D) O Cloud Trace

## 93 (marque 1)
Uma VM desapareceu do projeto ontem. Você precisa descobrir quem a excluiu. Nenhuma configuração de auditoria foi alterada no projeto. Onde procurar?
A) Nos logs de auditoria de eventos do sistema
B) Nos logs do sistema operacional da VM excluída
C) Nos logs de auditoria de acesso a dados
D) Nos logs de auditoria de atividade do administrador

## 94 (marque 2)
O Ops Agent já está instalado em uma VM Linux, mas os registros de uma aplicação em `/var/log/loja/app.log` não chegam ao Cloud Logging. Quais duas mudanças fazer no `config.yaml` do agente? Escolha duas.
A) Trocar o nível do registro interno do agente para `debug`
B) Incluir o receptor em um pipeline do serviço de `logging`
C) Declarar um receptor do tipo `hostmetrics` para a aplicação
D) Declarar um receptor do tipo `files` com o caminho do arquivo
E) Definir nele a retenção do bucket de logs que recebe os dados

## 95 (marque 1)
Uma manutenção planejada de três horas vai disparar vários alertas do Cloud Monitoring. A equipe quer evitar notificações só nesse período, sem precisar lembrar de reativar nada depois. O que fazer?
A) Criar um adiamento (snooze) para as políticas, com início e fim definidos
B) Aumentar os limites das políticas para valores que não sejam atingidos
C) Desativar as políticas de alerta e ativá-las de novo após a manutenção
D) Remover os canais de notificação das políticas durante a manutenção