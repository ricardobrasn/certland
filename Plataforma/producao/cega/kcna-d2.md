## 1 (marque 1)
Uma API de estoque será consumida apenas por outros Pods do mesmo cluster. A equipe quer um IP virtual estável e nenhuma exposição para fora. Que tipo de Service atende com a configuração mais simples?
A) ClusterIP
B) NodePort
C) ExternalName
D) LoadBalancer

## 2 (marque 1)
Um administrador criou um Service do tipo NodePort sem informar o campo `nodePort`. Com a configuração padrão do cluster, qual porta pode ter sido atribuída?
A) 31080
B) 8080
C) 6443
D) 10250

## 3 (marque 1)
Em um cluster instalado em servidores físicos próprios, um Service do tipo LoadBalancer está há horas com EXTERNAL-IP em `<pending>`. Qual é a causa mais provável?
A) Os Pods por trás do Service ainda não passaram na readiness
B) O kube-proxy está desligado em um dos nós de trabalho
C) O Service precisa de um Ingress para receber um IP externo
D) Nenhum controlador no cluster provisiona balanceadores

## 4 (marque 1)
Aplicações no cluster acessam um banco gerenciado em `db.fornecedor.example`. A equipe quer que elas usem o nome interno `banco`, resolvido por DNS, sem proxy no caminho. Que tipo de Service usar?
A) NodePort
B) ExternalName
C) ClusterIP
D) LoadBalancer

## 5 (marque 1)
Um cliente de banco distribuído precisa receber do DNS os endereços de todos os Pods do conjunto e escolher sozinho a qual se conectar. Como o Service deve ser configurado?
A) Com `type: NodePort`, expondo cada Pod em um nó
B) Com `externalTrafficPolicy: Local`, evitando saltos
C) Com `clusterIP: None`, tornando-o headless
D) Com `sessionAffinity: ClientIP`, fixando o cliente

## 6 (marque 1)
O contêiner de uma aplicação escuta na porta 8080, mas os clientes devem acessar o Service na porta 80. Como preencher a seção `ports` do Service?
A) `containerPort: 80` e `port: 8080`
B) `port: 80` e `targetPort: 8080`
C) `port: 8080` e `targetPort: 80`
D) `nodePort: 80` e `port: 8080`

## 7 (marque 1)
Segundo o modelo de rede do Kubernetes, o que deve ser verdade para dois Pods em nós diferentes, sem nenhuma política de rede aplicada?
A) Eles só se comunicam por um Service do tipo NodePort
B) Eles se comunicam pelos IPs de Pod, sem NAT
C) Eles compartilham o IP do nó e se separam por portas
D) Eles precisam publicar portas no nó, como no Docker

## 8 (marque 1)
Logo após a criação de um cluster com kubeadm, os nós aparecem como `NotReady` com a mensagem de que a rede não está pronta. Qual componente ainda falta instalar?
A) Um driver de armazenamento CSI para os volumes
B) Um plugin de rede CNI, como Calico ou Cilium
C) Um Ingress controller, como Traefik ou HAProxy
D) Um servidor de métricas, como o metrics-server

## 9 (marque 1)
Em cada nó, qual é a função típica do kube-proxy?
A) Resolver os nomes dos Services para os respectivos endereços
B) Autenticar as chamadas dos usuários antes do kube-apiserver
C) Programar regras que levam o tráfego dos Services aos Pods
D) Atribuir endereços IP aos Pods quando eles são criados no nó

## 10 (marque 1)
Um Pod no namespace `loja` precisa acessar o Service `pagamentos`, que fica no namespace `financeiro`. Qual nome ele deve usar?
A) `pagamentos.financeiro`
B) `pagamentos.loja.svc.cluster.local`
C) `pagamentos`
D) `financeiro.pagamentos`

## 11 (marque 1)
Uma empresa tem três sites HTTP no cluster e quer um único ponto de entrada que encaminhe por nome de host e caminho da URL. Qual recurso da API central do Kubernetes descreve essas regras?
A) Service do tipo NodePort
B) NetworkPolicy
C) Ingress
D) EndpointSlice

## 12 (marque 1)
Um desenvolvedor criou um objeto Ingress correto em um cluster recém-instalado. O objeto existe, mas não tem endereço e nenhuma requisição chega aos Services. O que falta?
A) Uma NetworkPolicy que libere a entrada de HTTP
B) Um Ingress controller em execução no cluster
C) Um Service headless para cada site publicado
D) Um certificado TLS associado às regras do objeto

## 13 (marque 1)
Uma regra de Ingress deve atender somente a URL `/saude`, e não `/saude/detalhes`. Qual valor de `pathType` garante isso?
A) `Prefix`
B) `Regex`
C) `Exact`
D) `ImplementationSpecific`

## 14 (marque 1)
Um Ingress precisa atender `https://loja.example.com` terminando o TLS no controlador. Onde o certificado e a chave privada devem ficar?
A) Em um Secret do tipo `kubernetes.io/tls`
B) Em um ConfigMap citado na anotação do Ingress
C) Em um campo `certificate` dentro da regra de host
D) Em um volume montado em cada Pod da aplicação

## 15 (marque 1)
Uma equipe vai montar um cluster novo e quer adotar a API que o projeto Kubernetes recomenda como sucessora do Ingress para tráfego de entrada. Qual é ela?
A) API Aggregation Layer
B) Gateway API
C) NetworkPolicy API
D) EndpointSlice API

## 16 (marque 1)
Na Gateway API, a equipe de plataforma mantém o ponto de entrada com portas e certificados. Que recurso cada equipe de aplicação cria para ligar suas próprias regras HTTP a esse ponto?
A) Gateway
B) IngressClass
C) HTTPRoute
D) GatewayClass

## 17 (marque 1)
Em um namespace sem nenhuma NetworkPolicy, que tráfego de rede os Pods aceitam?
A) Apenas o tráfego do mesmo namespace
B) Todo tráfego de entrada e de saída
C) Nenhum tráfego, até que haja uma liberação
D) Apenas o tráfego vindo de um Service

## 18 (marque 1)
Um auditor pediu que o namespace `rh` bloqueie toda a entrada, exceto o que for liberado depois. Qual NetworkPolicy cria essa base?
A) `podSelector` vazio, `policyTypes: Ingress` e nenhuma regra
B) `podSelector` vazio e uma regra `ingress` com item vazio `{}`
C) Sem `podSelector`, com uma regra `deny` para `0.0.0.0/0`
D) `podSelector` vazio e `policyTypes: Egress`, sem regras

## 19 (marque 1)
Uma NetworkPolicy de negação foi aceita pela API, mas os Pods continuam recebendo conexões de qualquer origem. Os rótulos e o namespace estão corretos. Qual é a causa provável?
A) A política só vale para Pods criados depois dela
B) O namespace precisa do rótulo de Pod Security
C) O plugin de rede do cluster não aplica NetworkPolicy
D) O kube-proxy precisa ser reiniciado depois da mudança

## 20 (marque 1)
Um Pod é selecionado por duas NetworkPolicies de entrada: uma libera o `frontend` e a outra libera o `monitoramento`. Qual é o resultado?
A) Só passa o que as duas liberam ao mesmo tempo
B) As duas origens podem se conectar ao Pod
C) Nenhuma origem é aceita, por haver conflito
D) Só vale a política criada por último

## 21 (marque 1)
Uma NetworkPolicy deve liberar a entrada somente de Pods do namespace `web`, sem criar rótulos novos. Qual seletor usar na regra `from`?
A) `namespaceSelector` com `kubernetes.io/metadata.name: web`
B) `podSelector` com `namespace: web`
C) `namespace: web` direto dentro da regra
D) `ipBlock` com o CIDR dos Pods do cluster

## 22 (marque 2)
Quais exigências NÃO podem ser atendidas apenas com o recurso padrão NetworkPolicy? Escolha duas.
A) Permitir só o método HTTP GET em um caminho
B) Restringir a saída dos Pods a um bloco CIDR
C) Cifrar o tráfego entre os Pods com mTLS
D) Aceitar conexões só de Pods com certo rótulo
E) Permitir entrada apenas na porta TCP 5432

## 23 (marque 1)
Uma empresa quer mTLS, novas tentativas e métricas de tráfego entre dezenas de microsserviços, sem mudar o código deles. Que tecnologia foi feita para isso?
A) Service mesh
B) Ingress controller
C) Plugin de rede CNI
D) DNS do cluster

## 24 (marque 1)
Em um service mesh tradicional com sidecars, qual é o papel do plano de dados (data plane)?
A) O agendador que escolhe em que nó cada Pod executa
B) Um banco que guarda as métricas geradas pelos serviços
C) Proxies que interceptam e encaminham o tráfego dos Pods
D) O componente que distribui regras e certificados

## 25 (marque 1)
Uma aplicação legada guarda a sessão na memória de cada Pod. Enquanto ela não é corrigida, as requisições de um mesmo cliente devem ir ao mesmo Pod pelo Service. O que configurar?
A) `trafficDistribution: PreferSameZone`
B) `sessionAffinity: ClientIP`
C) `internalTrafficPolicy: Local`
D) `publishNotReadyAddresses: true`

## 26 (marque 1)
Um Service do tipo LoadBalancer recebe acessos externos, e a aplicação precisa registrar o IP real do cliente em vez do IP do nó. Qual campo ajuda a preservar esse endereço?
A) `externalTrafficPolicy: Local`
B) `externalTrafficPolicy: Cluster`
C) `internalTrafficPolicy: Local`
D) `sessionAffinity: ClientIP`

## 27 (marque 1)
Um controlador próprio lê o objeto Endpoints para descobrir os Pods de um Service, e o cluster passou a emitir avisos de descontinuação. Que API ele deve passar a usar?
A) IngressClass
B) PodDisruptionBudget
C) EndpointSlice
D) ServiceAccount

## 28 (marque 2)
Além do DNS, os Pods podem descobrir Services por variáveis de ambiente como `BANCO_SERVICE_HOST`. Quais limitações esse método tem em relação ao DNS? Escolha duas.
A) Só inclui Services do mesmo namespace do Pod
B) O valor só é visível para contêineres privilegiados
C) O Service precisa existir antes do Pod que vai usá-lo
D) O Service precisa ser do tipo LoadBalancer
E) O Pod precisa rodar no mesmo nó que o Service

## 29 (marque 1)
Um cluster ocupa três zonas, e a empresa paga pelo tráfego entre elas. Para um Service, a ideia é preferir Pods da mesma zona do cliente e usar outras zonas só na falta deles. O que configurar?
A) `clusterIP: None`
B) `sessionAffinity: ClientIP`
C) `trafficDistribution: PreferSameZone`
D) `internalTrafficPolicy: Local`

## 30 (marque 1)
Depois de aplicar uma política que nega toda a saída e libera só a porta 443, os Pods deixaram de resolver nomes. O que acrescentar à política?
A) Uma regra de saída para o kubelet na porta 10250
B) Uma regra de entrada para os Pods na porta 53
C) Uma regra de entrada para o kube-apiserver na porta 6443
D) Uma regra de saída para o DNS do cluster na porta 53

## 31 (marque 1)
Uma desenvolvedora deve apenas ler Pods, e somente no namespace `vendas`. Que combinação do RBAC concede exatamente isso?
A) Role em `vendas`, sem criar um binding
B) ClusterRole e ClusterRoleBinding para ela
C) Role em `vendas` e um ClusterRoleBinding
D) Role e RoleBinding no namespace `vendas`

## 32 (marque 1)
Uma empresa tem 20 namespaces e quer definir uma única vez as permissões de leitura, concedendo-as a equipes diferentes em cada namespace. Qual abordagem do RBAC evita duplicar regras?
A) Uma Role copiada para cada um dos 20 namespaces
B) Um ClusterRole citado por um ClusterRoleBinding por equipe
C) Um ClusterRole citado por um RoleBinding em cada namespace
D) Uma Role no `default`, herdada pelos outros namespaces

## 33 (marque 1)
Um usuário recebe permissão para apagar Pods por um RoleBinding. O administrador quer criar outra Role que negue essa ação a ele. Por que isso não funciona?
A) A regra mais antiga sempre prevalece sobre a nova
B) A regra de negação precisa estar em um ClusterRole
C) O RBAC só concede permissões; não há regra de negação
D) Um usuário só pode aparecer em um binding por vez

## 34 (marque 1)
Em que ordem uma requisição de criação de objeto passa pelos controles de acesso do kube-apiserver?
A) Autenticação, autorização e controle de admissão
B) Autorização, autenticação e controle de admissão
C) Autenticação, controle de admissão e autorização
D) Controle de admissão, autenticação e autorização

## 35 (marque 1)
Um administrador quer confirmar se a conta de serviço `robo`, do namespace `ci`, consegue criar Deployments em `prod`, sem usar o token dela. Qual comando responde?
A) `kubectl auth can-i create deployments -n prod --as=system:serviceaccount:ci:robo`
B) `kubectl describe serviceaccount robo -n ci --show-permissions=deployments`
C) `kubectl create token robo -n ci --audience=deployments --duration=10m`
D) `kubectl get rolebinding robo -n prod --as=system:serviceaccount:ci:robo`

## 36 (marque 1)
Um controlador que roda em um Pod precisa chamar a API do Kubernetes com identidade própria e permissões mínimas. O que criar para ele?
A) Uma ServiceAccount dedicada, com um binding de RBAC
B) Mais permissões para a conta `default` do namespace
C) Um objeto User com senha, guardado em um Secret
D) Uma cópia do kubeconfig do administrador na imagem

## 37 (marque 1)
Um site estático roda em Pods que nunca chamam a API do Kubernetes. Como evitar que uma credencial da API fique disponível dentro deles?
A) Definir `runAsNonRoot: true` no contêiner
B) Definir `hostNetwork: false` no Pod
C) Definir `automountServiceAccountToken: false`
D) Apagar a conta `default` do namespace

## 38 (marque 1)
Como são, nas versões atuais, os tokens de ServiceAccount que o kubelet monta por padrão nos Pods?
A) São senhas definidas pelo administrador do cluster
B) São compartilhados por todos os Pods do namespace
C) São permanentes e ficam guardados em um Secret
D) Têm validade limitada e são renovados pelo kubelet

## 39 (marque 1)
Quem obtiver uma cópia dos dados do etcd não deve conseguir ler os Secrets do cluster. Que medida trata diretamente desse risco?
A) Trocar os Secrets por ConfigMaps imutáveis
B) Aplicar uma NetworkPolicy de negação aos Pods
C) Ativar a criptografia em repouso no kube-apiserver
D) Codificar os valores duas vezes em base64

## 40 (marque 1)
Um analista recebeu a ClusterRole padrão `view` em um namespace, mas não consegue ler os Secrets. O que explica isso?
A) `view` exclui Secrets de propósito, por segurança
B) Secrets só podem ser lidos pelo grupo `system:masters`
C) `view` só funciona com um ClusterRoleBinding
D) Secrets são cifrados e só o kubelet os decifra

## 41 (marque 1)
Um cluster precisa impedir Pods privilegiados em um namespace usando apenas o que já vem no Kubernetes, sem instalar ferramentas. O que usar?
A) PodSecurityPolicy, com um binding para o namespace
B) OPA Gatekeeper, com uma restrição para o namespace
C) Pod Security Admission, com um rótulo no namespace
D) NetworkPolicy, com negação padrão no namespace

## 42 (marque 1)
Qual perfil dos Pod Security Standards segue as práticas mais rígidas, exigindo por exemplo execução sem root e a remoção de todas as capabilities?
A) Restricted
B) Enforce
C) Baseline
D) Privileged

## 43 (marque 2)
A equipe quer descobrir quais Pods violariam o perfil Restricted, sem recusar nenhum por enquanto. Quais modos do Pod Security Admission servem? Escolha duas.
A) `warn`
B) `dry-run`
C) `permissive`
D) `enforce`
E) `audit`

## 44 (marque 1)
Uma imagem de terceiros inicia como root. A equipe quer que o kubelet se recuse a iniciar qualquer contêiner nessa condição. Qual campo do `securityContext` usar?
A) `fsGroup: 2000`
B) `runAsNonRoot: true`
C) `privileged: false`
D) `readOnlyRootFilesystem: true`

## 45 (marque 1)
Um invasor que explore uma falha da aplicação não deve conseguir gravar programas no sistema de arquivos da imagem. A aplicação só escreve em `/tmp`. O que configurar?
A) `allowPrivilegeEscalation: false` e um `hostPath` em `/tmp`
B) `readOnlyRootFilesystem: true` e um `emptyDir` em `/tmp`
C) `capabilities.drop: [ALL]` e um Secret montado em `/tmp`
D) `runAsUser: 1000` e um ConfigMap montado em `/tmp`

## 46 (marque 1)
Um servidor web sem root precisa apenas escutar na porta 80 do contêiner. Seguindo o menor privilégio, como tratar as Linux capabilities?
A) Manter as padrões e adicionar `NET_ADMIN`
B) Remover `ALL` e adicionar só `SYS_ADMIN`
C) Usar `privileged: true` sem listar nenhuma
D) Remover `ALL` e adicionar só `NET_BIND_SERVICE`

## 47 (marque 1)
Qual é o risco de executar um contêiner com `privileged: true`?
A) Ele deixa de respeitar os limites de memória do Pod
B) Ele ganha acesso quase total ao nó, inclusive aos dispositivos
C) Ele fica visível na internet por todas as portas do nó
D) Ele passa a ter permissão de administrador na API do cluster

## 48 (marque 1)
Para reduzir a superfície de ataque do kernel, a equipe quer limitar as chamadas de sistema que os contêineres podem fazer, usando o perfil padrão do runtime. O que configurar?
A) `procMount: Default`
B) `seLinuxOptions.type: container_t`
C) `seccompProfile.type: RuntimeDefault`
D) `appArmorProfile.type: RuntimeDefault`

## 49 (marque 2)
Uma empresa quer exigir que toda imagem venha do registro interno e que todo Deployment tenha o rótulo `dono`, com políticas escritas como recursos do Kubernetes. Quais projetos da CNCF atendem? Escolha duas.
A) Falco
B) Kyverno
C) Harbor
D) Open Policy Agent, com o Gatekeeper
E) CoreDNS

## 50 (marque 1)
Quer-se recusar Deployments com mais de 10 réplicas por uma regra declarativa em CEL, avaliada no próprio kube-apiserver e sem manter um webhook. Qual recurso usar?
A) ValidatingWebhookConfiguration
B) ResourceQuota
C) ValidatingAdmissionPolicy
D) LimitRange

## 51 (marque 1)
Um Secret foi apagado, e a segurança precisa saber quem fez a chamada e quando. Qual fonte registra isso?
A) As métricas coletadas pelo metrics-server
B) Os logs do contêiner que usava o Secret
C) Os eventos do namespace em que ele estava
D) Os logs de auditoria do kube-apiserver

## 52 (marque 1)
A equipe quer ser alertada quando alguém abrir um shell dentro de um contêiner em produção ou ler um arquivo sensível. Qual projeto da CNCF foi feito para essa detecção em tempo de execução?
A) Falco
B) Kyverno
C) cert-manager
D) Harbor

## 53 (marque 1)
Antes de publicar, o pipeline deve apontar vulnerabilidades conhecidas (CVEs) nos pacotes de uma imagem. Que tipo de ferramenta incluir?
A) Um service mesh, como o Istio
B) Um coletor de métricas, como o Prometheus
C) Um assinador, como o Cosign
D) Um scanner de imagens, como o Trivy

## 54 (marque 2)
O cluster só deve aceitar imagens que comprovadamente saíram do pipeline da empresa e não foram alteradas. Quais ações, juntas, atendem? Escolha duas.
A) Usar sempre a tag da versão mais recente
B) Assinar as imagens no pipeline, com o Cosign
C) Guardar a senha do registro em um Secret
D) Definir `imagePullPolicy: Always` nos Pods
E) Verificar a assinatura na admissão do cluster

## 55 (marque 1)
Uma auditoria pede um relatório que compare a configuração do kubelet e do kube-apiserver com as recomendações do CIS Kubernetes Benchmark. Qual ferramenta de código aberto faz essa checagem?
A) kube-bench
B) Cosign
C) Falco
D) cert-manager

## 56 (marque 1)
No modelo dos 4 Cs da segurança nativa da nuvem, qual é a ordem das camadas, da mais externa para a mais interna?
A) Cloud, Container, Cluster, Code
B) Cloud, Cluster, Container, Code
C) Cluster, Cloud, Container, Code
D) Code, Container, Cluster, Cloud

## 57 (marque 1)
Uma pessoa recebe acesso ao cluster por um certificado de cliente. De onde o Kubernetes obtém o nome de usuário e os grupos dela?
A) Do próprio certificado, nos campos CN e O
B) Do arquivo `/etc/passwd` do control plane
C) De um objeto User criado antes no cluster
D) De um ServiceAccount com o mesmo nome

## 58 (marque 1)
Um RoleBinding aponta para a Role `leitor`, e a equipe quer que passe a apontar para `editor`. A edição do campo `roleRef` é recusada. Como proceder?
A) Apagar o binding e criar outro com a nova Role
B) Reiniciar o kube-apiserver e repetir a edição
C) Converter o binding em ClusterRoleBinding
D) Pedir o verbo `escalate` e repetir a edição

## 59 (marque 2)
Quais práticas reduzem o impacto caso uma credencial de ServiceAccount vaze? Escolha duas.
A) Usar uma conta por aplicação, com papel mínimo
B) Vincular a conta à `cluster-admin` do cluster
C) Preferir tokens de curta duração do TokenRequest
D) Criar tokens sem validade em Secrets
E) Usar a mesma conta em todos os namespaces

## 60 (marque 2)
Várias equipes dividem um cluster, cada uma em um namespace. O que é preciso acrescentar para que uma equipe não alcance os Pods da outra pela rede nem altere os objetos dela? Escolha duas.
A) Um Service headless para cada aplicação
B) NetworkPolicies restringindo o tráfego entre namespaces
C) Rótulos com o nome da equipe em todos os Pods
D) RBAC com bindings limitados ao namespace de cada equipe
E) Um segundo CoreDNS para cada namespace

## 61 (marque 1)
Um contêiner gera arquivos e outro, no mesmo Pod, os envia para fora. Os arquivos são temporários e podem sumir com o Pod. Qual volume é o mais simples?
A) `emptyDir`
B) `configMap`
C) `hostPath`
D) `persistentVolumeClaim`

## 62 (marque 1)
Um contêiner que grava em um volume `emptyDir` falha e é reiniciado no mesmo Pod. O que ocorre com os dados desse volume?
A) Permanecem, pois o volume dura enquanto o Pod existir no nó
B) Passam para um PersistentVolume criado automaticamente
C) Ficam no nó mesmo depois que o Pod é removido dele
D) São apagados, pois o volume é recriado com cada contêiner

## 63 (marque 1)
Uma aplicação precisa de uma área de rascunho muito rápida, em memória, e seus dados não devem ser gravados em disco. Como declarar o volume?
A) `emptyDir` com `medium: ""`
B) PVC com `volumeMode: Block`
C) `emptyDir` com `medium: Memory`
D) `hostPath` apontando para `/var/tmp`

## 64 (marque 2)
Por que a documentação desaconselha o volume `hostPath` para a maioria das aplicações? Escolha duas.
A) Foi removido da API nas versões atuais do Kubernetes
B) Exige um driver CSI fornecido pelo provedor de nuvem
C) Só pode ser montado por um contêiner de cada Pod
D) O conteúdo muda conforme o nó em que o Pod roda
E) Pode expor arquivos sensíveis do nó ao contêiner

## 65 (marque 1)
Qual é a relação entre PersistentVolume (PV) e PersistentVolumeClaim (PVC)?
A) O PV guarda dados temporários; o PVC guarda dados permanentes
B) O PVC é o armazenamento; o PV é o pedido de quem vai usá-lo
C) O PV serve a Deployments; o PVC é exclusivo de StatefulSets
D) O PV é o armazenamento; o PVC é o pedido de quem vai usá-lo

## 66 (marque 1)
Hoje um administrador cria PVs à mão para cada pedido. Como fazer com que os volumes sejam criados sozinhos quando um PVC aparecer?
A) Aumentar o número de réplicas do kube-scheduler
B) Oferecer uma StorageClass com um provisionador
C) Criar um ResourceQuota de armazenamento por equipe
D) Trocar a política de retenção dos PVs para `Retain`

## 67 (marque 1)
Um PVC foi criado sem o campo `storageClassName` e, mesmo assim, recebeu um volume dinâmico. O que explica isso?
A) O kubelet cria um volume no disco do nó nesses casos
B) O cluster tem uma StorageClass marcada como padrão
C) Todo PVC sem classe é convertido em `emptyDir`
D) O Pod que usa o PVC informou a classe no lugar dele

## 68 (marque 1)
Um cluster tem StorageClass padrão, mas um PVC deve se vincular apenas a um PV criado à mão e sem classe. O que colocar em `storageClassName`?
A) Nada, omitindo o campo
B) O nome do PV desejado
C) Uma string vazia, `""`
D) O valor `manual`

## 69 (marque 1)
Ao apagar o PVC de um banco de dados, o disco e os dados não podem ser removidos automaticamente. Qual `persistentVolumeReclaimPolicy` o PV deve ter?
A) `Protect`
B) `Delete`
C) `Retain`
D) `Recycle`

## 70 (marque 1)
Uma StorageClass foi criada sem o campo `reclaimPolicy`. O que acontece com os volumes criados por ela quando seus PVCs são apagados?
A) São apagados junto com o armazenamento
B) São esvaziados e voltam a ficar livres
C) São mantidos até que alguém os limpe
D) São convertidos em snapshots do volume

## 71 (marque 1)
Um PV com política `Retain` está na fase `Released`. Um novo PVC compatível foi criado, mas não se vincula a ele. Por quê?
A) O PV ainda guarda a referência ao PVC anterior
B) O PV só aceita um PVC com o mesmo nome do antigo
C) O PV precisa de um Pod em execução para se vincular
D) O PV liberado muda para o modo somente leitura

## 72 (marque 2)
Um PVC usa o modo de acesso `ReadWriteOnce`. Quais afirmações estão corretas? Escolha duas.
A) Um único nó por vez pode montar o volume para gravação
B) Vários nós podem gravar no volume ao mesmo tempo
C) Vários Pods do mesmo nó podem usar o volume
D) Um único Pod do cluster pode usar o volume
E) O volume aceita uma gravação e depois só leitura

## 73 (marque 1)
Um site tem 6 réplicas em nós diferentes, e todas precisam gravar no mesmo diretório de uploads. O que o volume precisa oferecer?
A) `ReadWriteMany`, com um backend como NFS ou CephFS
B) `ReadWriteOnce`, com um disco de bloco da nuvem
C) `ReadOnlyMany`, com um PVC para cada uma das réplicas
D) `ReadWriteOncePod`, com um único PVC para o site

## 74 (marque 1)
Um banco embutido corrompe os dados se dois Pods abrirem o volume ao mesmo tempo, mesmo que estejam no mesmo nó. Qual modo de acesso evita isso?
A) `ReadWriteOncePod`
B) `ReadWriteOnce`
C) `ReadWriteMany`
D) `ReadOnlyMany`

## 75 (marque 1)
Em um cluster com várias zonas, discos são criados na zona A, mas o Pod só pode rodar na zona B e não inicia. Que ajuste na StorageClass previne isso?
A) `volumeBindingMode: WaitForFirstConsumer`
B) `volumeBindingMode: Immediate`
C) `reclaimPolicy: Retain`
D) `allowVolumeExpansion: true`

## 76 (marque 1)
Um PVC de 10 GiB está quase cheio. A StorageClass tem `allowVolumeExpansion: true`, e o driver suporta expansão. Como aumentar para 20 GiB?
A) Criar outro PVC com o mesmo nome e 20 GiB
B) Editar a capacidade diretamente no PV
C) Editar o tamanho pedido no próprio PVC
D) Aumentar o limite de memória do Pod

## 77 (marque 1)
Um fabricante de storage quer que seu produto funcione com o Kubernetes sem incluir código no projeto. Qual interface ele deve implementar?
A) CSI
B) CRI
C) SMI
D) CNI

## 78 (marque 1)
Um StatefulSet com `volumeClaimTemplates` foi reduzido de 3 para 1 réplica, com as configurações padrão. O que acontece com os PVCs das réplicas removidas?
A) São apagados junto com os Pods, na ordem inversa
B) Passam para a fase `Released`, à espera de limpeza
C) Continuam existindo e são reutilizados se a escala voltar
D) São fundidos no PVC da réplica que restou no conjunto

## 79 (marque 1)
Antes de atualizar um banco, a equipe quer uma cópia do volume naquele instante, pedida pela API do Kubernetes. O driver CSI suporta o recurso. Que objeto criar?
A) VolumeAttributesClass
B) VolumeSnapshot
C) CronJob
D) VolumeAttachment

## 80 (marque 1)
Existe um VolumeSnapshot pronto de um PVC danificado. Como obter um volume novo com aqueles dados?
A) Montar o VolumeSnapshot diretamente como volume no Pod
B) Criar um PVC com `dataSource` apontando para o snapshot
C) Mudar a fase do PV antigo de `Failed` para `Bound`
D) Aplicar o snapshot sobre o PVC que está em uso

## 81 (marque 1)
A equipe quer aumentar o IOPS de um volume já em uso, trocando apenas um campo do PVC, sem recriá-lo. O driver CSI suporta modificação. Qual recurso permite isso?
A) StorageClass
B) VolumeSnapshotClass
C) PriorityClass
D) VolumeAttributesClass

## 82 (marque 1)
Um banco especializado gerencia o próprio formato em disco e quer receber o dispositivo bruto, sem sistema de arquivos. Como pedir isso no PVC?
A) `accessModes: [ReadWriteOnce]`
B) `volumeMode: Filesystem`
C) `storageClassName: raw`
D) `volumeMode: Block`

## 83 (marque 1)
Alguém executou `kubectl delete pvc dados`, mas o PVC continua em `Terminating`. Um Pod ainda o utiliza. O que está acontecendo?
A) O PVC aguarda aprovação de um administrador do cluster
B) O driver CSI falhou, e o PVC precisa ser recriado
C) A proteção de objeto em uso adia a remoção até o Pod sair
D) O PV está com política `Retain`, que bloqueia o PVC

## 84 (marque 1)
Um PVC pede 5 GiB com provisionamento estático, e o único PV compatível tem 8 GiB. O que acontece?
A) Os dois se vinculam, e o PVC fica com o PV inteiro
B) O PVC fica pendente até haver um PV de 5 GiB
C) O PV é dividido, e sobram 3 GiB para outro PVC
D) O PV é reduzido para 5 GiB durante o vínculo

## 85 (marque 1)
Um banco usa discos NVMe físicos dos nós por meio de PVs do tipo `local`. O que esse tipo de PV obrigatoriamente precisa informar?
A) A afinidade de nó, indicando onde o disco está
B) Um endereço de servidor NFS e o caminho exportado
C) Uma quantidade de réplicas do disco entre os nós
D) O nome de um Service que publique o disco na rede

## 86 (marque 1)
Um processo precisa ler um Secret, um ConfigMap e o token da conta de serviço em um único diretório. Que tipo de volume reúne essas fontes?
A) `csi`
B) `emptyDir`
C) `projected`
D) `downwardAPI`

## 87 (marque 1)
Uma empresa quer armazenamento distribuído de blocos, arquivos e objetos rodando no próprio cluster, com operação automatizada do Ceph. Qual projeto graduado da CNCF atende?
A) Fluentd
B) Rook
C) Harbor
D) etcd

## 88 (marque 2)
Sobre o escopo e a referência dos objetos de armazenamento, quais afirmações estão corretas? Escolha duas.
A) O PVC pode ser vinculado a vários PVs
B) A StorageClass vale para todo o cluster
C) O Pod só usa PVCs do próprio namespace
D) O Pod precisa citar o PV pelo nome
E) A StorageClass guarda os dados gravados

## 89 (marque 1)
Um processamento precisa de 200 GiB de rascunho por Pod, em disco criado por uma StorageClass, que deve sumir junto com o Pod. Qual opção atende sem criar e apagar PVCs à mão?
A) PVC comum compartilhado pelos Pods
B) Volume `emptyDir` com `sizeLimit`
C) Volume efêmero genérico (`ephemeral`)
D) Volume `hostPath` por Pod

## 90 (marque 1)
Um nó passou a `NotReady`, embora a máquina responda ao ping. Qual é o primeiro serviço a verificar dentro dele?
A) O kubelet
B) O etcd
C) O CoreDNS
D) O kube-scheduler

## 91 (marque 1)
Um Pod não resolve `api.loja`, mas consegue se conectar ao IP do Service. Qual é a próxima verificação mais útil?
A) As regras do Ingress que publicam a aplicação
B) A StorageClass usada pelo namespace da aplicação
C) Os Pods do CoreDNS e seus logs em `kube-system`
D) Os limites de CPU e memória definidos no Pod

## 92 (marque 1)
Um pipeline recebe a mensagem `Error from server (Forbidden): pods is forbidden: User "system:serviceaccount:ci:deploy" cannot list resource "pods"`. O que está errado?
A) O token da conta expirou e precisa ser emitido de novo
B) O namespace `ci` não existe no cluster consultado
C) O kube-apiserver está fora do ar para esse pipeline
D) A conta foi autenticada, mas falta permissão no RBAC

## 93 (marque 1)
Um Deployment existe, mas nenhum Pod aparece. Os eventos do ReplicaSet dizem `violates PodSecurity "restricted:latest"`. Qual é a correção mais adequada?
A) Aumentar a cota de Pods permitida no namespace
B) Dar `cluster-admin` à conta de serviço do Deployment
C) Aumentar o número de réplicas até algum Pod subir
D) Ajustar o `securityContext` do Pod ao perfil exigido

## 94 (marque 1)
Um PVC está em `Pending` há minutos. O `describe` mostra `waiting for first consumer to be created before binding`. O que fazer?
A) Reiniciar o driver CSI em cada nó
B) Apagar o PVC e criar outro maior
C) Criar o Pod que vai usar o PVC
D) Mudar o modo de acesso para RWX

## 95 (marque 1)
Um PVC cita `storageClassName: rapido` e permanece em `Pending`, com o evento `storageclass.storage.k8s.io "rapido" not found`. O que houve?
A) A classe existe, mas em outro namespace
B) O Pod do PVC não tem memória suficiente
C) O volume foi criado, mas falta formatá-lo
D) A classe citada não existe no cluster

## 96 (marque 1)
Após a queda de um nó, um Pod foi recriado em outro e está em `ContainerCreating` com o evento `Multi-Attach error for volume`. Qual é a causa?
A) O volume ficou cheio e recusa novas montagens
B) A imagem do contêiner não existe na nova máquina
C) O volume RWO ainda consta como anexado ao nó antigo
D) O nome do Service aponta para dois Pods distintos

## 97 (marque 1)
Pods novos ficam em `ContainerCreating` com `failed to assign an IP address to container`. Os Pods antigos do mesmo nó funcionam. Qual hipótese investigar primeiro?
A) O Ingress controller recusou o certificado da aplicação
B) O Service deles está sem uma porta com nome definido
C) O CoreDNS não encontrou o nome escolhido para os Pods
D) Faltam IPs livres para Pods na faixa usada pelo plugin CNI

## 98 (marque 1)
É preciso inspecionar os arquivos de um nó sem acesso SSH, usando só o kubectl e permissões suficientes. Qual comando ajuda?
A) `kubectl exec node/NOME -it -- sh`
B) `kubectl drain NOME --ignore-daemonsets`
C) `kubectl attach node/NOME -it`
D) `kubectl debug node/NOME -it --image=busybox`

## 99 (marque 1)
O kube-apiserver de um cluster kubeadm não sobe, então o kubectl não responde. Como ver os logs dele no nó do plano de controle?
A) Com `kubectl logs` no namespace `kube-system`
B) Com `helm status` da release do apiserver
C) Com `kubectl debug` apontado para o nó
D) Com `crictl ps -a` e `crictl logs` no próprio nó

## 100 (marque 1)
Depois de um ano sem atualizações, todos os comandos em um cluster kubeadm falham com `x509: certificate has expired`. O que fazer?
A) Aumentar a validade do token de cada Pod
B) Trocar o plugin CNI por outro com TLS
C) Renovar os certificados do plano de controle
D) Recriar os Secrets de todas as aplicações

## 101 (marque 1)
Uma NetworkPolicy parece correta, mas o `frontend` não alcança a `api`. A entrada na `api` está liberada para ele. O que mais pode estar bloqueando?
A) A ausência de um rótulo no Service da `api`
B) A falta de uma regra para as respostas da `api`
C) Uma política de saída que isola o `frontend`
D) A ordem alfabética em que as políticas são lidas

## 102 (marque 1)
Um Service tem endpoints corretos, e os Pods estão prontos, mas as conexões dão `connection refused`. O processo no contêiner escuta em 3000. O que conferir primeiro?
A) Se o `targetPort` do Service aponta para a porta 3000
B) Se o Service e os Pods têm nomes parecidos
C) Se o seletor do Service corresponde aos Pods
D) Se há um PersistentVolume ligado à aplicação

## 103 (marque 1)
Um Service só funciona a partir dos Pods de um nó específico; nos demais nós, os Pods de destino em outras máquinas não respondem nem pelo IP. Onde está o problema mais provável?
A) No seletor do Service, que ignora parte dos Pods
B) Na readiness probe da aplicação de destino
C) No Ingress controller que publica a aplicação
D) Na rede de Pods entre os nós, mantida pelo CNI

## 104 (marque 1)
Um Pod com `hostNetwork: true` não resolve nomes de Services, embora os demais Pods resolvam. Qual ajuste corrige isso?
A) `dnsPolicy: ClusterFirstWithHostNet`
B) `dnsPolicy: None`
C) `dnsPolicy: Default`
D) `dnsPolicy: ClusterFirst`

## 105 (marque 1)
Uma equipe corrigiu a senha em um Secret, mas o Pod que o monta com `subPath` continua lendo o valor antigo, mesmo após muitos minutos. Por quê?
A) Secrets montados nunca mudam enquanto o Pod vive
B) Montagens com `subPath` não recebem atualizações
C) O Secret precisa ser cifrado de novo no etcd
D) O kube-proxy guarda o valor antigo em cache

## 106 (marque 1)
Dois clusters têm CNI funcionando, mas os Pods de um nó novo não se comunicam com os demais. O nó foi criado com um firewall mais fechado. Que tipo de tráfego costuma faltar liberar quando o CNI usa rede overlay?
A) As consultas do kubelet ao registro de imagens
B) O acesso dos usuários às portas dos NodePorts
C) O encapsulamento entre os nós, como VXLAN em UDP
D) A sincronização de relógio com servidores NTP

## 107 (marque 1)
Um Pod em `Terminating` não some há horas porque o nó dele foi desligado de vez. Qual comando remove o objeto da API sem esperar pelo kubelet?
A) `kubectl rollout undo pod/NOME --force`
B) `kubectl delete pod NOME --cascade=orphan`
C) `kubectl delete pod NOME --grace-period=0 --force`
D) `kubectl cordon NOME --grace-period=0`

## 108 (marque 2)
Um Pod não consegue falar com um serviço externo pelo nome. Quais testes, feitos de dentro do Pod, separam falha de DNS de falha de conectividade? Escolha duas.
A) Medir o consumo com `kubectl top pod`
B) Conectar direto ao IP e à porta do serviço
C) Listar os rótulos com `kubectl get pod --show-labels`
D) Consultar o histórico com `kubectl rollout history`
E) Resolver o nome com `nslookup`

## 109 (marque 2)
Um nó está `NotReady`. Quais verificações, feitas no próprio nó, têm mais chance de revelar a causa? Escolha duas.
A) As regras de host e caminho dos objetos Ingress
B) Os logs do kubelet, com `journalctl -u kubelet`
C) As revisões guardadas dos Deployments do cluster
D) O estado do runtime, como o serviço `containerd`
E) Os PVCs que estão sem uso em outros namespaces

## 110 (marque 2)
Ninguém consegue acessar um Service interno. Quais comandos ajudam a localizar em qual elo está a falha? Escolha duas.
A) `kubectl api-resources --namespaced=true`
B) `kubectl get endpointslices -l kubernetes.io/service-name=NOME`
C) `kubectl describe service NOME`
D) `kubectl config get-contexts NOME`
E) `kubectl get storageclass NOME`

## 111 (marque 1)
O kube-proxy de um cluster usa o modo `ipvs`, descontinuado na versão 1.35. Em nós Linux com kernel recente, qual modo é a alternativa moderna indicada pelo projeto?
A) `ebtables`
B) `nftables`
C) `userspace`
D) `kernelspace`

## 112 (marque 1)
Um banco fora do cluster tem IP fixo, e os Pods devem acessá-lo por um Service comum chamado `banco`, com porta própria. Como fazer isso?
A) Service com seletor igual ao IP do banco
B) Ingress com o IP do banco como host
C) Service sem seletor e um EndpointSlice com o IP
D) Service ExternalName com o IP no campo

## 113 (marque 2)
Em relação às permissões da API, quais afirmações sobre a ClusterRole padrão `cluster-admin` estão corretas? Escolha duas.
A) Ela é dada por padrão a toda conta de serviço nova
B) Com um RoleBinding, o controle vale só no namespace
C) Ela dispensa a autenticação de quem a recebe
D) Com um ClusterRoleBinding, dá controle total do cluster
E) Ela permite só leitura, inclusive de Secrets

## 114 (marque 1)
Um Service publica duas portas, 80 e 443. A API recusa o manifesto. Qual exigência para Services com mais de uma porta foi provavelmente esquecida?
A) Criar um Service para cada porta
B) Definir a mesma `targetPort` nas duas
C) Usar o tipo LoadBalancer
D) Dar um nome a cada porta

## 115 (marque 2)
Um cluster usa rede dual-stack. O que isso permite aos Pods e Services? Escolha duas.
A) Um Service dispensar o kube-proxy e o plugin CNI
B) Cada Pod receber um endereço IPv4 e um IPv6
C) Cada nó usar dois runtimes de contêiner em paralelo
D) Cada Pod ficar ligado a dois clusters distintos
E) Um Service ter ClusterIPs das duas famílias