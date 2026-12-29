## 1 (marque 1)
Uma equipe desenha o diagrama de fluxo de dados de um cluster e precisa marcar as fronteiras de confiança. O que caracteriza uma fronteira de confiança nesse diagrama?
A) O limite de CPU e memória que o agendador aplica a cada nó do cluster
B) O ponto em que dados passam entre zonas com níveis de confiança diferentes
C) A separação entre objetos criados por YAML e objetos criados por Helm
D) A linha que separa componentes escritos em linguagens de programação diferentes

## 2 (marque 1)
Um atacante obteve permissão de escrita direta no etcd, sem passar por nenhum outro componente. Qual é a consequência mais precisa para o modelo de ameaças?
A) Ele altera o estado do cluster sem passar por RBAC nem por admissão
B) Ele só consegue ler objetos, pois o etcd recusa escrita que não venha do scheduler
C) Ele fica limitado ao namespace em que o pod do etcd está em execução
D) Ele precisa ainda de um RoleBinding para que as mudanças tenham efeito

## 3 (marque 2)
No fluxo de dados normal de um cluster, quais dois caminhos têm o API server como iniciador da conexão até o kubelet? Escolha duas.
A) A atualização periódica do estado do nó por Lease
B) A leitura de logs de um contêiner com `kubectl logs`
C) A obtenção da lista de pods atribuídos ao próprio nó
D) O envio dos eventos de falha de sonda de um pod
E) A execução de comando em um contêiner com `kubectl exec`

## 4 (marque 1)
Em um contêiner comum, sem sandbox adicional, qual elemento compartilhado torna a fronteira entre contêiner e nó mais fraca que a de uma máquina virtual?
A) O arquivo kubeconfig, montado por padrão em todos os pods do nó
B) O kernel do host, usado por todos os contêineres do nó
C) O registro de imagens, consultado durante a execução de cada processo
D) O banco etcd, acessado diretamente por todos os contêineres do nó

## 5 (marque 1)
Uma empresa usa um webhook de admissão hospedado por um fornecedor externo, registrado para todos os objetos. Qual ameaça essa seta do fluxo de dados acrescenta?
A) O fornecedor passa a emitir os certificados de cliente do cluster
B) O fornecedor ganha automaticamente acesso de shell a todos os nós
C) O fornecedor pode ler o conteúdo dos objetos enviados, inclusive Secrets
D) O fornecedor passa a receber cópias de todos os volumes persistentes

## 6 (marque 1)
Um atacante roubou a credencial do kubelet de um nó. O cluster usa o autorizador Node e o plugin NodeRestriction. Quais Secrets ele consegue ler com essa credencial?
A) Os Secrets referenciados por pods agendados naquele nó
B) Todos os Secrets de todos os namespaces do cluster inteiro
C) Nenhum Secret, já que o kubelet recebe esses dados do scheduler
D) Somente os Secrets do namespace `kube-system` do cluster

## 7 (marque 1)
Um pod em um cluster gerenciado consegue consultar o endpoint de metadados da instância em 169.254.169.254. Que fronteira de confiança pode ser cruzada a partir daí?
A) Do pod para a conta de nuvem, com a identidade do nó
B) Do pod para o etcd, com o certificado do API server
C) Do pod para outro cluster, com o token do scheduler
D) Do pod para o registro, com a chave de assinatura das imagens

## 8 (marque 2)
Dois times que não confiam um no outro dividem um cluster, separados apenas por namespaces e RBAC. Quais dois elementos continuam compartilhados entre eles? Escolha duas.
A) Os Secrets, que podem ser montados a partir de outro namespace
B) Os Roles, que valem ao mesmo tempo nos dois namespaces
C) O control plane, que atende às requisições dos dois times
D) Os nós, onde pods dos dois times podem ser agendados juntos
E) As ServiceAccounts, criadas uma única vez para todo o cluster

## 9 (marque 1)
Ao rastrear o caminho de um Secret montado como volume, em que momento o dado passa a existir em claro no nó?
A) Quando o kubelet o busca e o grava em tmpfs para o pod
B) Quando a imagem do contêiner é baixada com o Secret embutido
C) Quando o kube-proxy programa as regras do Service do pod
D) Quando o scheduler escolhe o nó e copia o Secret junto

## 10 (marque 1)
Durante a modelagem, a equipe pergunta qual entrada do cluster recebe dados de usuários finais não confiáveis na internet em uma aplicação web típica. Qual é ela?
A) O socket do runtime de contêiner em cada nó
B) O Ingress ou gateway que publica a aplicação
C) O canal de eleição de líder do scheduler
D) A porta de pares do etcd no control plane

## 11 (marque 1)
Após comprometer um nó de control plane, o atacante grava um manifesto em `/etc/kubernetes/manifests`. Por que essa técnica de persistência é difícil de remover pela API?
A) O API server marca o pod como imutável e bloqueia a exclusão dele
B) O kubelet recria o pod estático enquanto o arquivo existir no nó
C) O scheduler prende o pod ao nó e ignora comandos de administradores
D) O etcd guarda o manifesto em uma área que só o runtime altera

## 12 (marque 1)
Um pod malicioso foi apagado, mas um novo pod idêntico surge todo dia às 3h, sempre com nome diferente. Que objeto o investigador deve procurar primeiro?
A) Um ConfigMap editado pelo atacante
B) Um CronJob criado pelo atacante
C) Um EndpointSlice alterado à mão
D) Um PersistentVolume deixado para trás

## 13 (marque 1)
Mesmo após reimplantar tudo a partir do Git, cada pod novo aparece com um sidecar desconhecido que não está nos manifestos. Qual mecanismo de persistência explica o sintoma?
A) Um RoleBinding criado para a conta do atacante
B) Um NetworkPolicy que redireciona o tráfego dos pods
C) Um webhook de mutação registrado pelo atacante
D) Um webhook de validação registrado pelo atacante

## 14 (marque 1)
Ao revogar o acesso de um invasor, a equipe encontra um certificado de cliente que ele emitiu pela API de CSR, válido por um ano, para o usuário `suporte-ext`. O que corta o acesso sem trocar a CA?
A) Apagar o objeto CertificateSigningRequest que originou o certificado
B) Remover os vínculos RBAC do usuário e dos grupos do certificado
C) Publicar o certificado na lista de revogação que o API server consulta
D) Reiniciar o kube-apiserver para limpar a lista de sessões ativas

## 15 (marque 1)
Um atacante com permissão em um namespace cria um Secret do tipo `kubernetes.io/service-account-token`. Por que isso favorece a persistência?
A) Gera um token que passa a valer para todas as contas do cluster
B) Gera uma cópia oculta que a listagem de Secrets deixa de exibir
C) Gera um certificado de administrador assinado pela CA do cluster
D) Gera um token sem expiração, que serve fora do cluster

## 16 (marque 1)
Um contêiner comprometido tem um volume `hostPath` com escrita em `/etc` do nó. Como o atacante mantém acesso mesmo depois que o pod for excluído?
A) Gravando uma tarefa em `/etc/cron.d` do nó
B) Alterando o rótulo do pod para um valor reservado
C) Gravando um arquivo na camada de escrita do contêiner
D) Definindo uma variável de ambiente no processo do pod

## 17 (marque 1)
Um invasor quer execução contínua em todos os nós, inclusive nos que forem adicionados depois. Qual objeto ele tende a criar, disfarçado entre os agentes de `kube-system`?
A) Um DaemonSet
B) Um Job paralelo
C) Um StatefulSet
D) Um ReplicaSet

## 18 (marque 1)
Para manter acesso discreto, um atacante cria um ClusterRole com o rótulo `rbac.authorization.k8s.io/aggregate-to-view: "true"` e a regra de ler Secrets. Qual é o efeito?
A) Nada muda até alguém criar um ClusterRoleBinding para o papel novo
B) Quem já tem o ClusterRole `view` perde o acesso que tinha antes
C) Quem já tem o ClusterRole `view` passa a poder ler Secrets
D) Só o criador do ClusterRole passa a ter a permissão de leitura

## 19 (marque 2)
Quais dois achados indicam persistência criada por um atacante no plano da API, e não no sistema do nó? Escolha duas.
A) Uma chave SSH nova em `/root/.ssh/authorized_keys` de um nó de trabalho
B) Um Deployment desconhecido que recria o pod malicioso sempre que ele é apagado
C) Um serviço systemd desconhecido habilitado na inicialização do nó de trabalho
D) Um ClusterRoleBinding novo que liga uma ServiceAccount comum a `cluster-admin`
E) Um módulo de kernel não assinado carregado no nó de trabalho

## 20 (marque 1)
Um contêiner sem limite de memória sofre um ataque e consome a RAM do nó, derrubando pods vizinhos. Qual controle restringe o dano ao próprio contêiner?
A) Definir apenas `resources.requests.memory` no contêiner
B) Definir `resources.limits.memory` no contêiner
C) Definir `imagePullPolicy: Always` em todos os contêineres
D) Definir `terminationGracePeriodSeconds` maior no pod

## 21 (marque 1)
Um script em um contêiner comprometido cria processos sem parar até que o nó não consiga iniciar nenhum outro. Qual configuração do kubelet mitiga essa bomba de processos?
A) `maxPods`, que limita quantos pods o nó aceita
B) `podPidsLimit`, que limita os processos por pod
C) `readOnlyPort`, que define a porta de leitura do kubelet
D) `eventRecordQPS`, que limita os eventos por segundo

## 22 (marque 1)
Um inquilino com permissão de criar ConfigMaps gera centenas de milhares deles e deixa o etcd sem espaço. Qual controle nativo evita isso por namespace?
A) HorizontalPodAutoscaler com máximo de réplicas
B) ResourceQuota com contagem de objetos
C) LimitRange com teto de CPU por contêiner
D) PodDisruptionBudget com mínimo disponível

## 23 (marque 1)
Um controlador com defeito inunda o API server com listagens, e os kubelets começam a ter pedidos atrasados. Qual recurso do API server separa os fluxos para que um cliente não prejudique os outros?
A) API Priority and Fairness
B) Aggregated API Server
C) Vertical Pod Autoscaler
D) Pod Priority and Preemption

## 24 (marque 1)
Um atacante grava arquivos gigantes na camada de escrita do contêiner até o nó sofrer pressão de disco. Que ajuste no pod limita esse ataque?
A) Uma `topologySpreadConstraint` por zona
B) Uma `livenessProbe` com intervalo menor
C) Um limite de `cpu` no contêiner
D) Um limite de `ephemeral-storage` no contêiner

## 25 (marque 1)
Um webhook de validação cobre a criação de todos os pods, com `failurePolicy: Fail`, e roda em uma só réplica no próprio cluster. Que risco de negação de serviço existe?
A) Se ele cair, nenhum pod novo é criado, nem o do próprio webhook
B) Se ele cair, o API server passa a aceitar qualquer pod sem avaliação
C) Se ele cair, todos os pods em execução são encerrados pelo kubelet
D) Se ele cair, o etcd entra em modo de leitura até o webhook voltar

## 26 (marque 1)
Em um cluster compartilhado, um usuário cria pods com uma PriorityClass muito alta e expulsa cargas de outros times. O que restringe esse abuso?
A) Limite de `podPidsLimit` maior no kubelet
B) ResourceQuota com escopo por PriorityClass
C) NetworkPolicy de negação padrão na entrada
D) Sonda de prontidão obrigatória em cada pod

## 27 (marque 2)
Um atacante sem credenciais envia tráfego em massa a uma API pública. O HPA dobra as réplicas várias vezes, o autoscaler cria nós e a fatura dispara. Quais duas medidas limitam o impacto? Escolha duas.
A) Definir máximos no HPA e no autoscaler de nós
B) Limitar a taxa de requisições na borda da aplicação
C) Conceder `cluster-admin` à conta do HPA
D) Trocar o Service por um Service headless
E) Remover os limites de CPU dos contêineres da API

## 28 (marque 1)
Um pod comprometido dispara milhões de consultas de nomes, e todas as aplicações do cluster passam a falhar ao resolver Services. Qual componente está sendo esgotado?
A) kube-scheduler
B) metrics-server
C) kube-controller-manager
D) CoreDNS

## 29 (marque 1)
Uma aplicação sofre picos que fazem um contêiner sem limites usar toda a CPU livre do nó. O que acontece com um vizinho que tem `requests.cpu` definido, quando há disputa?
A) Ele recebe CPU em proporção ao seu request
B) Ele é expulso do nó por falta de CPU
C) Ele é migrado ao vivo para um nó mais livre
D) Ele fica sem CPU até o outro contêiner terminar

## 30 (marque 1)
Uma falha de execução remota de código permite que um atacante rode comandos em uma aplicação web em contêiner. Com que privilégios esses comandos começam a rodar?
A) Com os do processo da aplicação dentro do contêiner
B) Com os do usuário que implantou a aplicação pelo kubectl
C) Com os do kubelet que iniciou o contêiner naquele nó
D) Com os do administrador do cluster, por meio do API server

## 31 (marque 2)
Após explorar uma aplicação, o atacante tenta baixar uma ferramenta da internet e gravá-la em `/usr/local/bin` do contêiner. Quais dois controles fazem esse plano falhar? Escolha duas.
A) `automountServiceAccountToken: false`
B) Política de rede que negue a saída do pod para a internet
C) `enableServiceLinks: false`
D) `shareProcessNamespace: false`
E) `readOnlyRootFilesystem: true`

## 32 (marque 1)
Um contêiner que servia páginas estáticas passou a usar 100% de CPU sem parar e a manter conexões com um domínio de pool desconhecido. Qual é a hipótese mais provável?
A) Rotação automática do token da ServiceAccount
B) Coleta de métricas pelo Prometheus do cluster
C) Reagendamento do pod por pressão de memória
D) Mineração de criptomoeda por código injetado

## 33 (marque 1)
Um atacante com execução em um pod quer abrir um shell reverso até seu servidor na internet. A aplicação só conversa com um banco interno. Qual controle corta esse caminho com menos efeito colateral?
A) Exigir TLS nas conexões entre o pod e o banco
B) Bloquear na entrada do pod todo o tráfego externo
C) Permitir na saída do pod só o banco e o DNS
D) Reduzir o número de réplicas do pod para uma só

## 34 (marque 1)
Uma aplicação foi invadida, mas a imagem não tem shell, gerenciador de pacotes nem utilitários de rede. Qual é o efeito prático dessa imagem mínima?
A) Cifra a memória do processo e protege as chaves carregadas
B) Dificulta as ações seguintes, sem corrigir a falha explorada
C) Impede a exploração, pois falhas de código exigem um shell
D) Bloqueia as chamadas à API do Kubernetes feitas pelo processo

## 35 (marque 1)
Uma conta de desenvolvedor vazada tem somente a permissão `create` em `pods/exec` e `get` em `pods` de um namespace. O que o atacante consegue fazer?
A) Ler Secrets de outros namespaces por meio da listagem da API
B) Criar novos pods privilegiados para escapar até o nó do cluster
C) Alterar a imagem dos Deployments que controlam aqueles pods
D) Rodar comandos nos contêineres e usar o token montado neles

## 36 (marque 1)
Um pod em produção foi comprometido e pertence a um Deployment. A equipe quer parar o tráfego malicioso e preservar evidências na memória do processo. O que fazer primeiro?
A) Reiniciar o nó para encerrar todas as conexões abertas no kernel
B) Atualizar a imagem do Deployment e esperar a troca dos pods
C) Isolar o pod com NetworkPolicy de quarentena e retirá-lo do Service
D) Apagar o pod imediatamente para o Deployment criar outro limpo

## 37 (marque 1)
Uma varredura de imagens não apontou nada, mas o contêiner executa código malicioso baixado da internet depois de iniciar. Por que a varredura falhou em mostrar o problema?
A) Ela analisa o conteúdo da imagem, não o que ocorre em execução
B) Ela precisa que o pod esteja em `kube-system` para agir
C) Ela ignora imagens cujo contêiner roda com usuário comum
D) Ela só funciona em imagens assinadas com a chave do registro

## 38 (marque 1)
Um atacante carrega um binário direto na memória do processo, sem gravar nada em disco. Qual fonte de dados tem mais chance de revelar a técnica?
A) As chamadas de sistema observadas no nó
B) A lista de camadas guardada no registro
C) Os manifestos guardados no repositório Git
D) O log de auditoria do API server do cluster

## 39 (marque 2)
Quais dois controles reduzem o que um atacante consegue fazer logo após executar código em um contêiner já em operação? Escolha duas.
A) Remoção de todas as capabilities desnecessárias
B) Aumento do histórico de revisões do Deployment
C) Uso de nomes longos e aleatórios para o namespace
D) Rótulos padronizados de equipe e centro de custo
E) Perfil seccomp que restringe chamadas de sistema

## 40 (marque 1)
Um painel administrativo do cluster foi publicado na internet sem autenticação, usando uma ServiceAccount com `cluster-admin`. O que um visitante mal-intencionado pode fazer?
A) Criar cargas em qualquer namespace com a identidade do painel
B) Apenas derrubar o painel, pois a API exige certificado do visitante
C) Apenas visualizar gráficos, porque a interface web é somente leitura
D) Alterar apenas o namespace em que o painel está instalado

## 41 (marque 1)
Um cluster sem nenhuma NetworkPolicy tem um pod de blog comprometido. Qual movimento o modelo de rede do Kubernetes facilita ao atacante?
A) Alcançar diretamente pods de outros namespaces pela rede
B) Entrar no namespace de rede dos outros pods sem privilégio
C) Alterar as rotas do nó com uma chamada comum ao CoreDNS
D) Receber cópia de todo o tráfego que passa pelos outros nós

## 42 (marque 1)
Um atacante em um contêiner envia respostas ARP falsas para se passar por outro pod na mesma rede de camada 2. Qual capability, presente no conjunto padrão de vários runtimes, viabiliza isso?
A) `NET_RAW`
B) `CHOWN`
C) `KILL`
D) `SETFCAP`

## 43 (marque 1)
Um atacante na rede dos nós encontra a porta 10250 de um kubelet que aceita acesso anônimo e autoriza tudo. O que ele consegue?
A) Ler o banco do etcd inteiro, porque o kubelet mantém uma réplica local
B) Mudar o algoritmo do scheduler para atrair pods a outro nó do cluster
C) Executar comandos nos pods daquele nó, sem passar pelo API server
D) Criar objetos em qualquer namespace, com registro no log de auditoria

## 44 (marque 1)
Um pod captura credenciais ao observar tráfego HTTP entre dois serviços, porque o atacante controla um nó por onde esse tráfego passa. Qual medida protege o conteúdo mesmo com o atacante nesse caminho?
A) Criar uma NetworkPolicy entre os dois serviços
B) Aumentar as réplicas para espalhar as conexões
C) Cifrar a comunicação entre os serviços com TLS
D) Trocar o Service de ClusterIP para NodePort

## 45 (marque 1)
Um inquilino cria um Service com `externalIPs` contendo o endereço de um site usado por outros pods do cluster. Qual ataque ele está tentando?
A) Obter um certificado válido emitido pela CA do cluster para o site
B) Esgotar os endereços livres da faixa de ClusterIP do cluster
C) Interceptar o tráfego dos pods destinado àquele endereço
D) Remover as NetworkPolicies aplicadas aos pods das vítimas

## 46 (marque 1)
Uma aplicação aceita uma URL do usuário e busca o conteúdo no servidor, sem validar o destino. Como um atacante externo explora isso contra a rede do cluster?
A) Fazendo a aplicação registrar o navegador dele como nó do cluster
B) Fazendo a aplicação consultar serviços internos que ele não alcança
C) Fazendo a aplicação trocar o plugin de rede usado pelos nós
D) Fazendo a aplicação cifrar o etcd com uma chave escolhida por ele

## 47 (marque 1)
Um pod comprometido foi criado com `hostNetwork: true`. Por que as NetworkPolicies do namespace podem não contê-lo?
A) Ele recebe prioridade de sistema, e o API server apaga as políticas dele
B) Ele usa IPv6 obrigatoriamente, e NetworkPolicy só trata endereços IPv4
C) Ele muda de namespace a cada reinício, e a política perde o seletor original
D) Ele usa a pilha de rede do nó, e o plugin costuma não distingui-lo do host

## 48 (marque 2)
Um atacante na rede dos nós consegue abrir conexão com a porta 2379 do control plane. Quais duas condições impedem que isso vire vazamento do estado do cluster? Escolha duas.
A) O namespace `kube-system` usa rótulos de Pod Security Restricted
B) O etcd exige certificado de cliente assinado por CA própria
C) O firewall só aceita os API servers como origem dessa porta
D) O kubeconfig dos administradores usa um token de curta duração
E) O CoreDNS não publica nenhum nome para o serviço do etcd

## 49 (marque 1)
Um atacante consegue responder a consultas de DNS de um pod com endereços falsos. A aplicação usa HTTPS para falar com um serviço interno. O que impede que ela entregue dados ao servidor falso?
A) A validação do certificado do servidor pelo cliente
B) O uso de porta não padrão no serviço de destino
C) O tempo de vida curto do registro de nome no DNS
D) A cifra do tráfego, mesmo com validação desativada

## 50 (marque 1)
Um Secret foi criado por `kubectl apply` a partir de um arquivo com `stringData`. Uma ferramenta de inventário copia só as anotações dos objetos para um portal aberto. Por que isso vaza a senha?
A) O campo `metadata.uid` é derivado do valor e permite revertê-lo
B) A anotação `kubernetes.io/description` guarda o valor decifrado
C) O campo `stringData` é convertido em anotação pelo etcd
D) A anotação `last-applied-configuration` guarda o manifesto enviado

## 51 (marque 1)
Um usuário não tem nenhuma permissão sobre Secrets, mas pode criar pods no namespace. Como ele ainda consegue ler um Secret dali?
A) Criando um pod que monta o Secret e mostra o valor
B) Criando um pod sem limites, que recebe todos os Secrets
C) Criando um pod com um rótulo igual ao nome do Secret
D) Criando um pod em outro namespace que aponte para ele

## 52 (marque 1)
Uma aplicação Java grava despejos de memória em um volume compartilhado por vários times quando falha. Que ameaça o modelo deve registrar?
A) Os despejos podem reiniciar os pods dos outros times que os abrirem
B) Os despejos podem revelar a chave da CA guardada no control plane
C) Os despejos podem conter senhas e tokens que estavam em memória
D) Os despejos podem trocar as permissões de RBAC de quem os gravou

## 53 (marque 1)
Um serviço recebe a senha do banco por variável de ambiente. Em uma falha, a biblioteca de erros envia o ambiente completo do processo a uma ferramenta externa. Qual mudança reduz esse vazamento?
A) Entregar a senha por arquivo montado e filtrar os relatórios
B) Codificar a senha em base64 antes de colocá-la na variável
C) Definir a mesma variável no Dockerfile com a instrução `ENV`
D) Guardar a senha em ConfigMap e manter a variável de ambiente

## 54 (marque 1)
Uma conta sem acesso ao banco de dados pode criar VolumeSnapshots e PVCs no namespace dele. Como ela consegue ler os dados do banco?
A) Convertendo o snapshot em Secret e lendo o campo `data` do objeto
B) Pedindo o snapshot ao scheduler, que guarda cópias dos volumes
C) Abrindo o snapshot pelo kubectl, que mostra os arquivos do disco
D) Restaurando um snapshot em um PVC novo e montando em um pod

## 55 (marque 1)
Uma equipe instala um chart do Helm passando a senha do banco em `--set`. Onde essa senha continua disponível, mesmo que o chart não crie nenhum Secret com ela?
A) No certificado do API server, em um campo de extensão próprio
B) No manifesto do CoreDNS, atualizado a cada nova instalação
C) No Secret da release, lido por quem tem acesso a Secrets ali
D) No kubeconfig de cada usuário que consultar a release depois

## 56 (marque 1)
Um PersistentVolume com política `Retain` guardava dados de clientes, e o PVC foi apagado. Um administrador quer reutilizar o disco para outro time. Qual ameaça ele deve tratar antes?
A) O PV antigo continua montado nos pods e corromperia os novos arquivos
B) Os dados antigos foram cifrados e deixariam o disco inutilizável
C) Os dados antigos continuam no disco e ficariam visíveis ao novo time
D) O PV antigo copia os dados para o etcd e esgotaria o espaço dele

## 57 (marque 1)
Um pod monta `/var/lib/kubelet` do nó com leitura, para um suposto agente de inventário. Por que isso é um risco de acesso a dados sensíveis?
A) Ali ficam volumes de Secrets e tokens dos pods daquele nó
B) Ali fica a chave privada da CA usada para assinar todo o cluster
C) Ali fica uma cópia local do banco do etcd com todos os objetos
D) Ali ficam as senhas dos usuários humanos do cluster em texto puro

## 58 (marque 2)
Quais dois hábitos expõem dados sensíveis a leitores que não têm acesso a Secrets no RBAC? Escolha duas.
A) Ativar a criptografia em repouso com provedor de KMS externo
B) Escrever tokens completos nos logs enviados ao coletor central
C) Gravar senhas em ConfigMaps liberados para toda a empresa
D) Montar Secrets como volume apenas no contêiner que os utiliza
E) Usar tokens de ServiceAccount projetados com validade curta

## 59 (marque 1)
Um contêiner de build monta `/run/containerd/containerd.sock` do nó. Um atacante o compromete. Qual é o caminho de elevação de privilégio?
A) Pedir ao runtime um contêiner novo com acesso total ao nó
B) Pedir ao runtime a mudança das regras de RBAC do namespace
C) Pedir ao runtime um token de `cluster-admin` do API server
D) Pedir ao runtime a senha de root cadastrada no provedor

## 60 (marque 1)
Um operador de RBAC recebeu o verbo `bind` sobre ClusterRoles e pode criar ClusterRoleBindings. Hoje ele não tem outras permissões. Que ameaça isso representa?
A) Ele pode agir como outro usuário em cada chamada
B) Ele pode editar as regras de `cluster-admin` diretamente
C) Ele pode emitir certificados com qualquer nome de grupo
D) Ele pode vincular `cluster-admin` a si mesmo

## 61 (marque 1)
Um agente de monitoramento tem somente `get` em `nodes/proxy`, tido como leitura inofensiva. O que o revisor de segurança deve apontar?
A) O acesso permite trocar o plugin de rede instalado nos nós
B) O acesso permite executar comandos em pods pela API do kubelet
C) O acesso permite apenas ver o nome e a versão de cada nó
D) O acesso permite apagar nós do cluster por meio do scheduler

## 62 (marque 1)
Um pod de depuração foi criado com `privileged: true` e `hostPID: true`. Como um atacante dentro dele chega a um shell de root no nó?
A) Usando `helm rollback` para restaurar o root do nó
B) Usando `etcdctl` para trocar o usuário do contêiner
C) Usando `nsenter` nos namespaces do processo 1 do host
D) Usando `kubectl cordon` para assumir a posse do nó

## 63 (marque 2)
Um processo sem root em um contêiner executa um binário com bit setuid e vira root dentro dele. Quais duas medidas impedem esse ganho? Escolha duas.
A) `procMount: Default`
B) `allowPrivilegeEscalation: false`
C) `terminationMessagePolicy: File`
D) Retirar o bit setuid dos binários da imagem
E) `runAsGroup: 3000`

## 64 (marque 2)
Quais duas permissões de RBAC permitem que uma conta comum passe a agir com a identidade de outra conta mais poderosa? Escolha duas.
A) `create` em `serviceaccounts/token`
B) `watch` em `events` do namespace
C) `impersonate` em `users` ou `serviceaccounts`
D) `get` em `resourcequotas` do namespace
E) `list` em `namespaces` do cluster

## 65 (marque 1)
Usuários de um namespace com Pod Security Baseline também receberam permissão para criar PersistentVolumes. Como isso pode levar ao controle de um nó?
A) Um PV com muita capacidade obriga o scheduler a usar nós do control plane
B) Um PV com `ReadWriteMany` transforma o contêiner em privilegiado ao ser montado
C) Um PV do tipo `hostPath` dá ao pod acesso ao disco do nó por meio de um PVC
D) Um PV sem StorageClass recebe a credencial do kubelet dentro do volume montado

## 66 (marque 2)
Um cliente exige que o fornecedor entregue a lista de componentes do software em formato padronizado e legível por máquina. Quais dois formatos atendem ao pedido? Escolha duas.
A) SPDX
B) CloudEvents
C) OpenMetrics
D) CycloneDX
E) SARIF

## 67 (marque 1)
Uma equipe verifica com o Cosign imagens assinadas sem chave (keyless) por um pipeline. Além de validar a assinatura, o que precisa ser informado para saber quem assinou?
A) A senha da conta do registro e o nome do repositório
B) O digest da imagem base e a versão do Dockerfile
C) O nome do nó de build e o endereço IP de saída
D) A identidade esperada no certificado e o emissor OIDC

## 68 (marque 1)
No projeto Sigstore, qual componente emite certificados de curta duração para assinatura depois de confirmar a identidade OIDC do solicitante?
A) Rekor
B) Fulcio
C) Cosign
D) Gitsign

## 69 (marque 1)
Uma empresa quer poder descobrir depois se alguém assinou artefatos usando indevidamente a identidade do seu pipeline. Que recurso do Sigstore dá essa visibilidade?
A) O log de transparência Rekor, em que registros só são acrescentados
B) O certificado do Fulcio, que é revogado a cada nova versão da imagem
C) O cache local do Cosign, compartilhado entre todos os desenvolvedores
D) O digest da imagem, que muda quando a identidade é usada por terceiros

## 70 (marque 1)
Um atacante com acesso ao registro publica uma imagem compilada no próprio computador. O nome e a tag estão corretos. Que evidência permite ao cluster perceber que ela não veio do pipeline oficial?
A) A atestação de proveniência assinada pelo serviço de build
B) O relatório de vulnerabilidades sem nenhuma falha crítica
C) O rótulo `maintainer` com o nome da equipe responsável
D) O tamanho da imagem próximo ao da versão anterior

## 71 (marque 1)
Um servidor de build permanente executa jobs de vários projetos. Um job malicioso deixa um programa que altera os builds seguintes. Qual mudança elimina essa contaminação?
A) Usar um ambiente de build descartável por execução
B) Guardar o histórico completo dos logs de cada execução
C) Aumentar a memória e o número de CPUs do servidor de build
D) Agendar os jobs de cada projeto em horários diferentes

## 72 (marque 2)
Uma empresa usa o pacote interno `util-pagamentos`. Um atacante publica no repositório público um pacote de mesmo nome e versão maior, e o build passa a instalá-lo. Quais duas medidas evitam isso? Escolha duas.
A) Remover os testes de unidade que dependem do pacote interno
B) Instalar pelo arquivo de lock, com versão e hash fixados
C) Associar o nome ou escopo interno só ao repositório privado
D) Aumentar a frequência dos builds para detectar a troca antes
E) Publicar a aplicação final com uma tag de versão mais alta

## 73 (marque 1)
Duas equipes independentes compilam o mesmo código-fonte, com as mesmas instruções, e obtêm binários idênticos bit a bit. Que ganho de segurança isso traz?
A) Garante que o código-fonte não tem nenhuma vulnerabilidade
B) Cifra os binários para que só as duas equipes os executem
C) Permite detectar por comparação um build adulterado
D) Dispensa a verificação da origem das dependências do projeto

## 74 (marque 1)
O analisador aponta uma CVE em uma biblioteca da imagem, mas o fornecedor confirma que a função vulnerável nunca é chamada. Que documento comunica isso de forma padronizada aos consumidores?
A) Uma declaração VEX
B) Uma nova SBOM sem a biblioteca
C) Um certificado do Fulcio
D) Um manifesto OCI multiarquitetura

## 75 (marque 1)
Hoje o servidor de CI guarda um kubeconfig com poder de administrador e aplica manifestos em produção. Como o modelo GitOps por pull reduz esse risco?
A) O agente dispensa revisão de código, porque o cluster corrige qualquer manifesto
B) O CI passa a guardar a credencial em Git, onde o histórico registra seu uso
C) Um agente dentro do cluster busca o estado no Git, e o CI fica sem a credencial
D) O cluster passa a aceitar comandos sem autenticação, vindos da rede do Git

## 76 (marque 1)
Um pipeline usa uma ação de terceiros referenciada pela tag `v3`. O repositório da ação foi invadido e a tag passou a apontar para código malicioso. Que prática teria evitado a execução desse código?
A) Referenciar a ação pela tag `latest` do mesmo autor
B) Referenciar a ação pela branch principal do repositório
C) Referenciar a ação pelo hash completo do commit revisado
D) Referenciar a ação em um arquivo separado do pipeline

## 77 (marque 1)
Um pipeline publica imagens usando uma chave de nuvem estática, criada há dois anos e copiada em vários repositórios. Qual substituição reduz mais o valor de um vazamento?
A) Credenciais temporárias obtidas por federação OIDC do CI
B) A mesma chave, agora em uma variável de ambiente mascarada
C) A mesma chave, gravada na imagem do executor de builds
D) Uma chave nova única, compartilhada por todos os repositórios

## 78 (marque 1)
Pods de um namespace precisam baixar imagens de um registro privado que exige login. Qual é a forma nativa de fornecer a credencial apenas a esse namespace?
A) Um ConfigMap com a senha, citado em `envFrom` no contêiner
B) Um rótulo no namespace com o usuário e a senha do registro
C) Um Secret do tipo `docker-registry` citado em `imagePullSecrets`
D) Um certificado TLS no Ingress que publica a aplicação

## 79 (marque 1)
Uma imagem privada foi baixada em um nó por um time autorizado. Outro inquilino cria no mesmo nó um pod com essa imagem e `imagePullPolicy: IfNotPresent`. Qual plugin de admissão garante que ele também precise de credencial válida?
A) LimitRanger
B) AlwaysPullImages
C) DefaultStorageClass
D) NamespaceLifecycle

## 80 (marque 1)
Para facilitar um teste, um nó foi configurado para usar um registro interno por HTTP simples. O registro contém imagens de produção. Qual é o principal risco?
A) O registro pode apagar as tags após cada download sem cifra
B) O nó pode recusar imagens maiores que o limite do protocolo HTTP
C) Alguém na rede pode trocar o conteúdo ou capturar a credencial
D) O scheduler pode deixar de escolher nós que usem esse registro

## 81 (marque 1)
Uma empresa quer que só imagens aprovadas em testes e análise cheguem ao repositório de onde a produção baixa. Qual organização do registro atende melhor?
A) Um repositório por desenvolvedor, todos liberados à produção
B) Um repositório único, com a palavra `aprovada` na descrição
C) Um repositório público, com aviso de uso restrito à produção
D) Repositórios separados, com promoção após a aprovação

## 82 (marque 1)
Uma imagem assinada foi copiada do registro de testes para o de produção com `docker pull` e `docker push`. No destino, a verificação da assinatura falha. Qual é a causa provável?
A) A assinatura vence quando a imagem é baixada mais de uma vez
B) A assinatura exige que os dois registros usem o mesmo endereço IP
C) A assinatura é um artefato separado no registro e não foi copiada
D) A assinatura só vale enquanto o contêiner original estiver ativo

## 83 (marque 1)
Uma equipe quer parar de manter Secrets com senha fixa do registro em cada namespace de um cluster na nuvem. Os nós têm identidade própria no provedor. Qual mecanismo do Kubernetes atende?
A) Um PodDisruptionBudget aplicado a cada namespace
B) Um plugin de provedor de credenciais de imagem no kubelet
C) Um plugin CSI para montar a imagem como volume cifrado
D) Um Ingress com autenticação básica diante do registro

## 84 (marque 2)
O registro acumula milhares de imagens antigas, muitas com falhas críticas, e às vezes alguém implanta uma delas. Quais duas ações reduzem o risco sem afetar as versões em uso? Escolha duas.
A) Liberação de leitura anônima para facilitar a limpeza manual
B) Política de retenção que apague imagens antigas sem uso
C) Aumento do espaço em disco do registro para novas imagens
D) Renomeação das imagens antigas com um prefixo de alerta
E) Bloqueio de download para imagens acima da gravidade aceita

## 85 (marque 1)
Todos os nós baixam imagens públicas direto da internet, e um limite de downloads do provedor passou a impedir o início de pods. A equipe também quer registrar o que entra. O que resolve os dois pontos?
A) Um DaemonSet que reinicie o runtime quando houver falha
B) Um registro interno que funcione como proxy com cache
C) Uma NetworkPolicy que libere toda a saída dos pods
D) Um HPA que aumente as réplicas até o download funcionar

## 86 (marque 1)
Uma equipe quer ser avisada quando um processo de contêiner ler `/etc/shadow` ou abrir um shell inesperado em produção. Qual projeto da CNCF foi feito para isso?
A) Falco
B) Harbor
C) CoreDNS
D) Helm

## 87 (marque 2)
Quais duas fontes de eventos o Falco consegue avaliar com suas regras? Escolha duas.
A) Camadas de imagens analisadas em repouso no registro
B) Chamadas de sistema capturadas do kernel por eBPF
C) Eventos de auditoria do Kubernetes recebidos por plugin
D) Manifestos ainda não aplicados em um repositório Git
E) Código-fonte da aplicação antes de sua compilação

## 88 (marque 1)
O endpoint `/metrics` de várias aplicações responde sem autenticação e está publicado na internet junto com o serviço. Por que isso é um problema de segurança?
A) Permite que visitantes alterem os alertas configurados no Prometheus
B) Impede que o Prometheus interno continue coletando os mesmos dados
C) Concede aos visitantes o token da ServiceAccount usada na coleta
D) Revela versões, rotas e volumes úteis ao planejamento de um ataque

## 89 (marque 1)
Um pod suspeito foi removido e o nó dele, reciclado. A equipe descobre que não há mais logs do contêiner para investigar. O que deveria existir antes do incidente?
A) Um limite maior de memória nos contêineres
B) Uma cópia do kubeconfig em cada nó de trabalho
C) Uma sonda de vida mais frequente no Deployment
D) Envio contínuo dos logs a um local central

## 90 (marque 1)
Ao ativar rastreamento distribuído, a equipe nota que os spans incluem o cabeçalho `Authorization` e o CPF dos clientes. Onde aplicar uma correção única para todos os serviços?
A) No scheduler, separando os serviços em nós diferentes
B) No registro de imagens, assinando a biblioteca de rastreio
C) No coletor OpenTelemetry, removendo os atributos sensíveis
D) No painel do backend, ocultando a coluna aos analistas

## 91 (marque 1)
O monitoramento da auditoria mostra que a ServiceAccount de um site gerou centenas de respostas 403 em um minuto, em recursos variados. Qual é a interpretação mais provável?
A) Alguém usa o token para descobrir o que ele pode fazer
B) O site recebeu mais visitas do que o normal
C) O etcd ficou indisponível e recusou as gravações
D) O certificado do API server venceu durante a coleta

## 92 (marque 1)
A equipe já recebe alertas de execução suspeita, mas quer que o processo seja encerrado no kernel no instante da violação. Qual ferramenta oferece essa ação de forma nativa, com eBPF?
A) Trivy
B) Tetragon
C) Prometheus
D) Jaeger

## 93 (marque 1)
Após criar políticas de rede, um serviço para de responder. A equipe usa Cilium e quer ver quais fluxos foram negados, com pod de origem e destino. O que usar?
A) kube-state-metrics
B) Hubble
C) metrics-server
D) kube-bench

## 94 (marque 1)
Um detector de execução gera 5 mil alertas por dia, quase todos de um agente de backup legítimo, e a equipe deixou de olhar. Qual é a melhor correção?
A) Criar exceção específica para o agente e manter a regra
B) Desativar a regra inteira até o próximo ciclo de revisão
C) Enviar os alertas a uma caixa que ninguém acompanha
D) Dar privilégio total ao agente para ele não ser notado

## 95 (marque 1)
Uma requisição passa por oito microsserviços, e a equipe quer saber quais deles tocaram os dados de um cliente em certa chamada. Qual sinal de observabilidade responde melhor?
A) Evento do Kubernetes
B) Métrica de CPU por pod
C) Rastreamento distribuído
D) Sonda de prontidão

## 96 (marque 1)
Todos os serviços de um namespace já têm proxies do Istio, mas ainda aceitam conexões em texto claro. O que configurar para recusar tudo que não use mTLS?
A) PeerAuthentication com `mtls.mode: PERMISSIVE`
B) VirtualService com regra de nova tentativa
C) PeerAuthentication com `mtls.mode: STRICT`
D) RequestAuthentication com as chaves do emissor

## 97 (marque 1)
Em uma malha com mTLS estrito, só a carga `checkout` pode chamar `POST /cobrar` no serviço de pagamentos. Que recurso do Istio expressa essa regra?
A) ServiceEntry com o endereço do serviço e a porta usada na cobrança
B) PeerAuthentication com o nome do serviço, o método e o caminho
C) AuthorizationPolicy com a identidade de origem, o método e o caminho
D) DestinationRule com o subconjunto de versões do serviço chamado

## 98 (marque 1)
Um administrador aplica uma AuthorizationPolicy do Istio com `action: ALLOW` e sem o campo `rules`, selecionando uma carga. Não há outras políticas. Qual é o efeito?
A) Só as requisições com mTLS são aceitas
B) A política é ignorada até ter uma regra
C) Todas as requisições à carga são aceitas
D) Todas as requisições à carga são negadas

## 99 (marque 1)
Um serviço na malha Istio recebeu uma RequestAuthentication que valida JWT. Requisições com token inválido são recusadas, mas as sem token continuam passando. Como exigir o token?
A) Mudar o modo da PeerAuthentication do namespace para permissivo
B) Acrescentar uma segunda RequestAuthentication com o mesmo emissor
C) Acrescentar uma AuthorizationPolicy que exija a identidade do token
D) Reduzir a validade dos tokens emitidos no provedor de identidade

## 100 (marque 2)
Uma equipe adota o modo ambient do Istio e quer cifrar o tráfego e também autorizar por método HTTP. Quais dois componentes cumprem cada parte? Escolha duas.
A) O waypoint, um proxy Envoy, para regras de camada 7
B) O ztunnel, um proxy por nó, para mTLS e regras de camada 4
C) O kube-proxy, que passa a cifrar o tráfego dos Services
D) Um sidecar Envoy, exigido em cada pod do modo ambient
E) O CoreDNS, que passa a autorizar cada método HTTP

## 101 (marque 1)
Um arquiteto quer remover todas as NetworkPolicies porque a malha de serviço já tem mTLS e autorização. Qual é a melhor resposta?
A) Remover a malha, pois as políticas de rede também cifram o tráfego do pod
B) Remover as políticas, pois os dois controles atuam na mesma camada e ponto
C) Manter as duas, pois a política de rede vale mesmo se o proxy for contornado
D) Manter as políticas só nos nós do control plane, onde a malha não funciona

## 102 (marque 1)
Por que uma malha de serviço prefere autorizar chamadas pela identidade da carga em vez do endereço IP de origem?
A) IPs de pods mudam e são reutilizados, e a identidade vem de um certificado
B) IPs de pods só existem no control plane, e a identidade existe nos nós
C) IPs de pods são iguais em todo o cluster, e só a identidade é diferente
D) IPs de pods são cifrados no mTLS, e a identidade segue em texto claro

## 103 (marque 1)
Um namespace com Pod Security Restricted rejeita pods com sidecar do Istio, porque o contêiner de inicialização pede `NET_ADMIN` e `NET_RAW`. Como manter o nível de segurança e a malha?
A) Remover o proxy e manter só as anotações da malha no pod
B) Mudar o namespace para Privileged e manter o contêiner atual
C) Usar o agente CNI do Istio, que configura a rede no nó
D) Rodar o contêiner de inicialização com um usuário diferente

## 104 (marque 1)
No Istio, uma política DENY e uma política ALLOW combinam com a mesma requisição. Não há política CUSTOM. Qual é o resultado?
A) A requisição é aceita e registrada como violação leve
B) A requisição é negada, pois DENY é avaliada primeiro
C) A requisição é aceita, pois ALLOW é mais específica
D) A requisição segue a política criada mais recentemente

## 105 (marque 1)
A equipe já usa cifra WireGuard entre os nós, feita pelo plugin de rede. O que o mTLS de uma malha de serviço acrescenta?
A) Autenticação mútua por carga, útil para autorizar cada serviço
B) Cifra em repouso dos Secrets guardados no banco do control plane
C) Cifra dos volumes persistentes usados pelos pods de cada serviço
D) Proteção contra falhas de código na própria aplicação de destino

## 106 (marque 1)
Um cluster kubeadm nunca foi atualizado. Depois de um ano, os componentes do control plane falham com erro de certificado vencido. Que prática evitaria o problema?
A) Aumentar o número de réplicas do CoreDNS nos nós do control plane
B) Reiniciar os nós todo mês para que o kubelet recrie a CA do cluster
C) Atualizar o cluster com regularidade ou renovar com `kubeadm certs renew`
D) Copiar o `admin.conf` para todos os nós de trabalho como reserva

## 107 (marque 1)
Um administrador executou `kubeadm certs renew all`, mas o API server continua apresentando o certificado antigo. O que faltou?
A) Reiniciar os pods estáticos do control plane
B) Apagar os Secrets do tipo TLS das aplicações
C) Reinstalar o plugin de rede em cada nó
D) Recriar todos os namespaces do cluster

## 108 (marque 1)
O kubeadm gera `admin.conf` e `super-admin.conf`. Por que o segundo deve ser guardado fora do nó, para emergências?
A) Ele contém a chave privada da CA do etcd em texto claro
B) Ele é o único arquivo que o kubelet usa para iniciar pods
C) Ele perde a validade se for lido mais de uma vez no nó
D) Ele pertence a `system:masters`, que ignora o RBAC

## 109 (marque 1)
Uma empresa não quer manter a chave privada da CA nos nós de um cluster kubeadm. Ela copia só o `ca.crt` e assina os certificados fora. Qual consequência deve planejar?
A) A renovação automática deixa de funcionar e passa a exigir processo próprio
B) Os Secrets existentes deixam de ser decifrados quando o etcd for reiniciado
C) O API server deixa de validar os certificados de cliente apresentados a ele
D) Os pods passam a acessar a API sem usar TLS até a chave ser devolvida ao nó

## 110 (marque 1)
Várias equipes, cada uma no seu namespace, precisam de certificados TLS emitidos pela mesma autoridade com o cert-manager. A plataforma quer manter uma única configuração. Qual recurso usar?
A) Issuer
B) ClusterIssuer
C) IngressClass
D) StorageClass

## 111 (marque 1)
Os certificados TLS das aplicações são trocados à mão, e dois venceram neste trimestre, derrubando sites. O que o cert-manager faz para evitar a repetição?
A) Substitui o TLS por senhas trocadas a cada início de contêiner
B) Desativa a verificação de validade nos navegadores dos visitantes
C) Emite e renova antes do vencimento, gravando em um Secret
D) Estende a data de validade dos certificados que já foram emitidos

## 112 (marque 1)
Um CertificateSigningRequest com `signerName: kubernetes.io/kube-apiserver-client` aguarda aprovação. O que quem aprova está concedendo?
A) Um certificado de cliente que autentica na API com o nome e grupos pedidos
B) Um certificado de servidor para uso de sites publicados por meio do Ingress
C) Um certificado de assinatura de imagens aceito pelo registro da empresa
D) Um certificado de CA que permite ao solicitante assinar outros certificados

## 113 (marque 1)
A chave privada da CA do cluster vazou. Para trocá-la sem derrubar todos os componentes de uma vez, qual é o princípio da rotação?
A) Publicar a CA antiga em uma lista de revogação lida pelos kubelets
B) Renovar só o certificado do API server e manter a mesma chave de CA
C) Distribuir a confiança nas duas CAs, reemitir tudo e retirar a antiga
D) Apagar a CA antiga primeiro e reemitir os certificados aos poucos

## 114 (marque 1)
Uma aplicação bancária exige que nem o controlador de Ingress veja o conteúdo em claro. O próprio backend tem o certificado do site. Qual configuração atende?
A) Redirecionamento de HTTP para HTTPS feito na borda
B) Término do TLS na borda, com HTTP até o backend
C) Passagem direta do TLS, com encaminhamento pelo SNI
D) Término na borda e nova conexão TLS até o backend

## 115 (marque 1)
Na Gateway API, um HTTPRoute do namespace `web` aponta para um Service do namespace `api`, e a referência é recusada. O que o dono de `api` deve criar para permitir isso?
A) Um Gateway novo em `api`, com o mesmo endereço IP
B) Um ReferenceGrant em `web`, liberando Services de `api`
C) Um RoleBinding em `web`, com acesso de leitura a `api`
D) Um ReferenceGrant em `api`, liberando rotas de `web`

## 116 (marque 1)
O TLS dos clientes termina no controlador de Ingress, e uma norma exige cifra também dali até os pods. O WAF na borda deve continuar inspecionando. O que fazer?
A) Usar passagem direta do TLS, do cliente até os pods do backend
B) Trocar o Service de backend para o tipo ExternalName no mesmo cluster
C) Limitar a porta HTTP do backend ao controlador com NetworkPolicy
D) Abrir nova conexão TLS da borda ao backend, validando o certificado

## 117 (marque 1)
Um parceiro externo só libera conexões vindas de um IP fixo. Os pods que falam com ele rodam em nós variados e saem com IPs diferentes. Qual recurso de conectividade resolve, mantendo controle central?
A) Um NodePort em cada nó, com a mesma porta para o parceiro
B) Um Service headless, com um nome para cada pod de origem
C) Um gateway de saída, por onde passa o tráfego desses pods
D) Uma liberação no parceiro para todas as faixas da internet

## 118 (marque 1)
O control plane está em uma rede separada e não alcança os nós diretamente. Que componente oficial do Kubernetes cria um túnel para que o API server chegue a kubelets e pods?
A) Cluster Autoscaler
B) Node Problem Detector
C) ExternalDNS
D) Konnectivity

## 119 (marque 1)
No fluxo de admissão, por que a validação final ocorre depois das mutações?
A) Para que o usuário aprove as mudanças antes da gravação
B) Para que a autorização use os campos já modificados
C) Para que a mutação corrija o que a validação recusou
D) Para avaliar o objeto na forma em que será gravado

## 120 (marque 1)
Uma ValidatingAdmissionPolicy que proíbe a tag `latest` foi criada sem erros, mas pods com essa tag continuam sendo aceitos. Qual é a causa mais provável?
A) Falta criar um ValidatingAdmissionPolicyBinding
B) Falta instalar um servidor de webhook para o CEL
C) Falta reiniciar os kubelets para carregar a regra
D) Falta conceder RBAC aos pods para ler a política

## 121 (marque 1)
A equipe precisa barrar pods sem o rótulo `time`, mas não quer operar nenhum servidor extra nem certificados. Qual opção é a mais adequada?
A) Webhook de validação escrito pela equipe
B) Pod Security Admission no nível Restricted
C) ValidatingAdmissionPolicy com expressão CEL
D) ImagePolicyWebhook com serviço de backend

## 122 (marque 1)
Uma política nova pode quebrar implantações existentes. Com ValidatingAdmissionPolicy, como avisar os usuários e registrar violações sem bloquear nada ainda?
A) Usar `validationActions: [Warn, Audit]` no vínculo
B) Usar `failurePolicy: Ignore` na política em uso
C) Usar `validationActions: [Deny, Warn]` no vínculo
D) Usar `paramKind` vazio na definição da política

## 123 (marque 1)
O plugin ImagePolicyWebhook está ativo com `defaultAllow: true`. O serviço que avalia as imagens fica fora do ar por uma hora. O que acontece com os pods criados nesse período?
A) São aceitos sem avaliação da imagem
B) São recusados até o serviço voltar
C) São colocados em fila para avaliação
D) São aceitos só com imagens assinadas

## 124 (marque 1)
O OPA Gatekeeper foi instalado com uma política que proíbe contêineres privilegiados. Há pods privilegiados antigos em execução. Como a ferramenta os trata?
A) Passam a ser ignorados para sempre, sem nenhum registro
B) São encerrados assim que a política é criada pelo administrador
C) Continuam rodando, e a auditoria os aponta como violação
D) Têm o campo `privileged` alterado para falso sem reiniciar

## 125 (marque 1)
A empresa assina suas imagens no pipeline, mas o cluster ainda aceita imagens sem assinatura. Qual peça falta para que a assinatura tenha efeito na implantação?
A) Um segundo par de chaves guardado em cada nó do cluster
B) Uma anotação no Deployment com o nome do signatário
C) Um rótulo de versão novo aplicado a cada assinatura
D) Um controlador de admissão que verifique a assinatura

## 126 (marque 2)
Quais dois ajustes reduzem o impacto de um webhook de validação sobre a API sem abrir mão da regra de segurança? Escolha duas.
A) Definir `timeoutSeconds` curto e manter várias réplicas
B) Limitar `rules` e `matchConditions` aos objetos que ele avalia
C) Definir `failurePolicy: Ignore` para a regra obrigatória
D) Remover o `caBundle` para acelerar a conexão com o serviço
E) Cobrir todos os recursos com `*` para uniformizar as regras

## 127 (marque 1)
Um webhook de mutação cria um registro em um sistema externo a cada pod. Comandos com `--dry-run=server` também estão gerando registros. O que corrigir?
A) Declarar `sideEffects: NoneOnDryRun` e respeitar o campo `dryRun`
B) Declarar `reinvocationPolicy: IfNeeded` e ignorar o campo `dryRun`
C) Declarar `matchPolicy: Exact` e aceitar só a versão atual da API
D) Declarar `failurePolicy: Fail` e devolver erro quando for simulação

## 128 (marque 1)
Um operador com defeito cria milhares de objetos Event por minuto e sobrecarrega o API server. Qual plugin de admissão, desativado por padrão, foi feito para esse caso?
A) ResourceQuota
B) TaintNodesByCondition
C) RuntimeClass
D) EventRateLimit

## 129 (marque 1)
Uma empresa quer que toda imagem venha de `registro.exemplo.com`. Uma política confere só `spec.containers`. Que brecha um revisor deve apontar?
A) Contêineres com sonda de vida definida ficam fora da avaliação
B) Contêineres de inicialização e efêmeros podem usar outra origem
C) Contêineres sem limite de memória são aceitos sem avaliação
D) Contêineres de pods criados por Deployment não passam na admissão

## 130 (marque 2)
Uma malha de serviço com sidecar está em mTLS estrito em todo o cluster. Quais dois riscos continuam sem tratamento por esse mTLS? Escolha duas.
A) Uma falha de injeção de SQL no código do serviço chamado
B) Uma carga legítima invadida que use a própria identidade
C) A alteração de pacotes entre os proxies durante o trânsito
D) A leitura do tráfego entre proxies por alguém no caminho
E) A conexão de um cliente sem certificado emitido pela malha