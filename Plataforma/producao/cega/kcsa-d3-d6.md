## 1 (marque 1)
Uma equipe quer que todo pod de um namespace seja obrigado a rodar com usuário não root e com perfil seccomp definido. Qual é o nível dos Pod Security Standards que exige isso?
A) Restricted
B) Baseline
C) Hardened
D) Privileged

## 2 (marque 1)
Um namespace aplica o nível Baseline. Qual destes pods será rejeitado na criação?
A) Um pod que não declara nenhum perfil seccomp
B) Um pod que adiciona a capability `NET_BIND_SERVICE`
C) Um pod cujo contêiner roda como root porque a imagem não define outro usuário
D) Um pod que monta o diretório `/var/log` do nó com um volume `hostPath`

## 3 (marque 1)
Um agente de rede (CNI) roda como DaemonSet, usa a rede do host e precisa alterar regras de rede no nó. Qual nível dos Pod Security Standards é o adequado para o namespace dedicado a ele?
A) Restricted, com a capability `NET_ADMIN` adicionada no manifesto
B) Baseline, pois ele libera os namespaces do host para DaemonSets
C) Privileged, com acesso ao namespace limitado a administradores
D) Restricted, pois agentes de sistema exigem o nível mais rígido

## 4 (marque 1)
Um servidor web não root precisa escutar na porta 80 em um namespace com nível Restricted. Como configurar as capabilities do contêiner?
A) Não declarar capabilities, porque o Restricted remove todas sozinho
B) Remover `ALL` e adicionar `NET_BIND_SERVICE`
C) Remover `ALL` e adicionar `NET_ADMIN`
D) Remover `NET_RAW` e manter as demais que o runtime concede por padrão

## 5 (marque 1)
Um pod sem qualquer `securityContext` usa uma imagem que roda como root. Ele é aceito em um namespace Baseline e recusado em um Restricted. O que explica a diferença?
A) O Baseline avalia apenas Deployments, enquanto o Restricted avalia também pods criados diretamente
B) O Baseline aceita a configuração mínima de um pod comum; o Restricted exige que o endurecimento esteja declarado
C) O Baseline corrige o usuário do contêiner para não root
D) O Baseline consulta a imagem no registro e o Restricted não

## 6 (marque 1)
Ao migrar um namespace de Baseline para Restricted, vários pods passam a ser recusados por causa do seccomp, embora nenhum use `Unconfined`. Qual é a causa?
A) O perfil está ausente, e o Restricted exige `RuntimeDefault` ou `Localhost` declarado
B) O Restricted aceita somente perfis `Localhost` criados pela equipe de segurança
C) O perfil seccomp precisa ser informado por anotação no namespace
D) O seccomp só funciona em contêineres que rodam em modo privilegiado

## 7 (marque 2)
Quais configurações do `securityContext` de um contêiner Linux são obrigatórias para o pod atender ao nível Restricted, mas não ao Baseline? Escolha duas.
A) `allowPrivilegeEscalation: false`
B) `privileged: false`
C) `runAsNonRoot: true`
D) `readOnlyRootFilesystem: true`
E) `runAsUser: 1000`

## 8 (marque 1)
Um desenvolvedor pede `hostPID: true` para depurar processos de outro pod no mesmo nó. O namespace usa o nível Baseline. O que acontece?
A) O pod é recusado, porque o Baseline proíbe compartilhar namespaces do host
B) O pod é criado com `hostPID` alterado para `false`
C) O pod é aceito, porque só o Restricted controla namespaces do host
D) O pod é aceito, mas enxerga apenas os processos do próprio namespace do Kubernetes

## 9 (marque 1)
Um pod em namespace Restricted declara um volume do tipo `nfs` diretamente em `spec.volumes` e é recusado. Como manter o uso do mesmo servidor NFS e atender ao nível?
A) Definir `fsGroup` igual ao grupo usado pelo servidor NFS
B) Montar o NFS no nó e expor a pasta ao pod com `hostPath`
C) Consumir o NFS por um PersistentVolumeClaim
D) Marcar o volume `nfs` como somente leitura

## 10 (marque 1)
Qual é a relação entre Pod Security Standards e Pod Security Admission?
A) Os Standards são a versão antiga, substituída pelo Admission no Kubernetes 1.25
B) Os Standards aplicam regras aos nós; o Admission aplica regras aos pods
C) Os Standards são objetos criados por namespace, e o Admission valida a sintaxe deles
D) Os Standards definem os níveis de segurança; o Admission é o controlador embutido que os aplica

## 11 (marque 1)
Um namespace Restricted recebe pods Windows com `spec.os.name: windows`. Eles não declaram seccomp nem capabilities Linux. Como a versão atual do nível trata esses pods?
A) Recusa os pods, pois os controles de seccomp e capabilities valem para qualquer sistema
B) Ignora os pods Windows por completo, sem avaliar nenhum controle
C) Dispensa esses controles próprios do Linux, mas mantém os demais, como `runAsNonRoot`
D) Aplica a eles o Baseline no lugar do Restricted

## 12 (marque 1)
Após adotar o nível Restricted, um auditor ainda encontra contêineres com sistema de arquivos raiz gravável. O que explica o achado?
A) O campo só é verificado em contêineres que rodam como root
B) O nível foi aplicado em versão antiga, e `latest` corrigiria o problema
C) O Restricted não exige `readOnlyRootFilesystem`, que precisa ser cobrado por outra política
D) O controlador só confere a raiz gravável no modo `audit`

## 13 (marque 1)
Qual rótulo de namespace faz o Pod Security Admission recusar pods que violem o nível Baseline?
A) `pod-security.kubernetes.io/audit: baseline`
B) `pod-security.kubernetes.io/warn: baseline`
C) `pod-security.kubernetes.io/baseline: enforce`
D) `pod-security.kubernetes.io/enforce: baseline`

## 14 (marque 1)
A equipe de segurança quer registrar silenciosamente, para análise posterior, os pods que violariam o Restricted. Ninguém deve ser bloqueado nem ver mensagens. O log de auditoria do cluster já está ativo. Qual modo usar?
A) `dry-run`
B) `audit`
C) `warn`
D) `enforce`

## 15 (marque 1)
Um namespace tem apenas `enforce: restricted`. Um Deployment com contêiner privilegiado é aceito com sucesso, mas nenhum pod aparece. O que aconteceu?
A) O kubelet encerrou os contêineres assim que detectou o privilégio
B) O Deployment foi aceito em modo de simulação até o rótulo `warn` ser incluído
C) O modo `enforce` só age sobre pods, então a recusa ocorre quando o ReplicaSet tenta criá-los
D) O agendador recusou os pods porque nenhum nó tem o rótulo do nível exigido

## 16 (marque 1)
Um namespace em produção já cumpre o Baseline. A meta é chegar ao Restricted sem interromper as aplicações, medindo antes o que falta corrigir. Qual configuração de rótulos usar agora?
A) `enforce: baseline`, com `warn` e `audit` em `restricted`
B) `enforce: restricted`, sem outros rótulos
C) `enforce: restricted`, com `warn` e `audit` em `baseline`
D) `enforce: privileged`, com `warn` e `audit` em `baseline`

## 17 (marque 1)
Uma equipe teme que a atualização do cluster traga novas verificações do Restricted e passe a recusar pods hoje aceitos. Como evitar essa surpresa com o Pod Security Admission?
A) Adicionar uma isenção para o usuário que faz a atualização do cluster
B) Fixar a versão da política com o rótulo `enforce-version`
C) Remover o rótulo `enforce` durante a atualização e recolocá-lo logo depois
D) Definir `enforce-version` como `latest`

## 18 (marque 1)
Antes de aplicar `enforce: baseline` em todos os namespaces, um administrador quer saber quais pods em execução violariam o nível, sem mudar nada. O que fazer?
A) Reiniciar todos os Deployments e observar os que falham
B) Consultar os níveis com `kubectl get podsecuritypolicies`
C) Aplicar o rótulo com `kubectl label --dry-run=server` e ler os avisos
D) Aplicar o rótulo com `kubectl label --dry-run=client` e ler os avisos

## 19 (marque 1)
Um administrador adiciona `enforce: restricted` a um namespace que já tem pods em execução fora do padrão. O que acontece com esses pods?
A) São encerrados e recriados já com as configurações corrigidas
B) Continuam rodando, mas falham se precisarem ser recriados
C) São movidos para um namespace sem o rótulo
D) Entram em quarentena, sem rede, até que o manifesto seja corrigido

## 20 (marque 2)
Quais critérios podem ser usados para configurar isenções no Pod Security Admission? Escolha duas.
A) Rótulo do nó em que o pod será agendado
B) Registro de origem da imagem do contêiner
C) Namespace em que o pod é criado
D) Nome da RuntimeClass usada pelo pod
E) Rótulo presente no próprio pod

## 21 (marque 1)
Para destravar um Deployment, alguém propõe isentar no Pod Security Admission a conta `system:serviceaccount:kube-system:replicaset-controller`. Qual é o risco?
A) Os pods dessa conta deixariam de aparecer no log de auditoria do servidor da API
B) Qualquer usuário que crie Deployments passaria a contornar a política
C) Somente os Deployments do `kube-system` ficariam isentos
D) O controlador perderia a permissão de criar pods no cluster

## 22 (marque 1)
Namespaces novos são criados todo dia e muitos ficam sem rótulos de segurança. Em um cluster autogerenciado, como garantir um nível mínimo do Pod Security Admission para os que não têm rótulo?
A) Definir o nível em um ConfigMap chamado `pod-security` no `kube-system`
B) Rotular o namespace `default` com o nível desejado
C) Criar uma ClusterRole com o nível desejado e vinculá-la a todos os usuários
D) Definir `defaults` na configuração do controlador de admissão PodSecurity

## 23 (marque 1)
Um pod é recusado no nível Restricted por falta de `allowPrivilegeEscalation: false`. O desenvolvedor esperava que o Pod Security Admission preenchesse o campo. Por que isso não ocorre?
A) Ele só preenche campos quando o modo `warn` está ativo
B) Ele só preenche campos do pod quando o nível é o Baseline
C) Ele preenche campos apenas em pods criados por Deployments
D) Ele é um controlador apenas de validação e nunca modifica o pod

## 24 (marque 1)
Uma equipe tem permissão de `update` sobre o objeto do próprio namespace, que usa `enforce: restricted`. Por que isso enfraquece o Pod Security Admission?
A) A equipe pode trocar o rótulo para `privileged` e então criar pods sem restrição
B) A equipe passa a poder alterar o nível de todos os outros namespaces do cluster
C) A atualização do namespace faz o rótulo `enforce` expirar automaticamente
D) A permissão isenta a equipe de todas as avaliações do controlador

## 25 (marque 1)
Duas equipes usam namespaces diferentes no mesmo cluster, sem nenhuma outra configuração. Uma delas acredita que os pods já estão isolados na rede. O que é correto afirmar?
A) Os pods estão isolados, mas os Services podem ser resolvidos pelo DNS
B) Os pods estão isolados apenas quando rodam em nós diferentes do cluster
C) Os pods só se comunicam se houver um Service do tipo LoadBalancer entre eles
D) Os pods das duas equipes se comunicam livremente, pois namespace não isola a rede

## 26 (marque 1)
Uma empresa de SaaS vai executar código arbitrário de clientes que não confiam entre si e exige o isolamento mais forte possível, inclusive do plano de controle. Qual desenho atende melhor?
A) Um cluster separado para cada cliente
B) Um namespace por cliente, com RBAC e NetworkPolicy
C) Um cluster único com nós exclusivos por cliente
D) Um namespace por cliente, com ResourceQuota e nível Restricted aplicado aos pods

## 27 (marque 1)
Alguns pods processam arquivos enviados por usuários e devem ter uma barreira extra entre o contêiner e o kernel do nó. Os demais pods seguem no runtime padrão. Qual recurso do Kubernetes permite escolher o runtime por pod?
A) IngressClass
B) RuntimeClass
C) PriorityClass
D) SecurityContext

## 28 (marque 1)
Em um cluster compartilhado, um namespace criou centenas de pods e esgotou a CPU dos nós, prejudicando as outras equipes. Qual objeto limita o consumo total de um namespace?
A) ResourceQuota
B) HorizontalPodAutoscaler
C) LimitRange
D) PodDisruptionBudget

## 29 (marque 1)
Um processo legado exige UID 0 dentro do contêiner. A equipe quer que, se ele escapar para o nó, não tenha poderes de root no host. Os nós Linux e o runtime têm suporte. O que configurar no pod?
A) `runAsUser: 0`, com o seccomp em `RuntimeDefault`
B) `shareProcessNamespace: false`, para separar os contêineres
C) `hostPID: false`, para esconder os processos do nó
D) `hostUsers: false`, para usar um namespace de usuário

## 30 (marque 1)
Nós dedicados recebem pods de pagamentos. A equipe quer usar um rótulo de nó para selecioná-los, mas teme que um kubelet comprometido coloque esse rótulo no próprio nó e atraia essas cargas. O que fazer?
A) Usar anotações no lugar de rótulos
B) Usar um taint `NoSchedule` nos nós de pagamentos em vez de qualquer rótulo
C) Usar rótulos com o prefixo `node-restriction.kubernetes.io/`, com NodeRestriction ativo
D) Usar o rótulo `kubernetes.io/hostname` com o nome de cada nó dedicado

## 31 (marque 1)
Um administrador novo procura o comando para criar um objeto `User` no Kubernetes para uma colega. O que ele deve saber?
A) Usuários humanos precisam ser criados como ServiceAccounts no `kube-system`
B) Usuários humanos são criados com `kubectl create user` e ficam guardados no etcd
C) Usuários humanos não são objetos da API; a identidade vem de um meio externo, como certificado ou OIDC
D) Usuários humanos só existem depois de citados em um RoleBinding

## 32 (marque 1)
Um certificado de cliente válido para o cluster tem o assunto `CN=ana,O=devs,O=auditoria`. Como o servidor da API identifica quem o apresenta?
A) Usuário `devs`, membro dos grupos `ana` e `auditoria`
B) ServiceAccount `ana`, nos namespaces `devs` e `auditoria`
C) Usuário `ana`, sem grupos, pois eles só são definidos em RoleBindings
D) Usuário `ana`, membro dos grupos `devs` e `auditoria`

## 33 (marque 1)
Uma empresa com centenas de desenvolvedores quer que o acesso ao cluster siga os grupos do provedor de identidade corporativo e termine logo após o desligamento da pessoa. Qual método de autenticação é o mais adequado?
A) Certificados de cliente com validade de um ano para cada desenvolvedor
B) Tokens OIDC de curta duração emitidos pelo provedor corporativo
C) Tokens de ServiceAccount distribuídos às equipes
D) Arquivo de tokens estáticos no servidor da API, com os grupos em uma coluna

## 34 (marque 1)
Requisições sem credencial são aceitas pelo servidor da API como `system:anonymous`. A equipe quer permitir isso apenas em `/livez` e `/readyz`, usados por um balanceador. Qual é a solução?
A) Definir `--anonymous-auth=false` no servidor da API e reiniciar o plano de controle
B) Limitar os caminhos em `anonymous.conditions` do AuthenticationConfiguration
C) Criar uma NetworkPolicy que libere somente os caminhos `/livez` e `/readyz`
D) Remover o grupo `system:unauthenticated` com `kubectl delete group`

## 35 (marque 1)
Após uma fusão, o cluster precisa aceitar tokens JWT de dois provedores de identidade diferentes. Hoje ele usa as flags `--oidc-*`. O que permite atender aos dois?
A) Migrar para um arquivo AuthenticationConfiguration com dois autenticadores `jwt`
B) Repetir a flag `--oidc-issuer-url` uma vez para cada provedor
C) Manter as flags para um provedor e usar o arquivo para o outro
D) Criar dois ClusterRoleBindings, cada um citando a URL de um provedor

## 36 (marque 2)
Quais características diferenciam o token que o kubelet monta em um pod, por volume projetado, dos antigos tokens guardados em Secrets? Escolha duas.
A) Fica vinculado ao pod e perde a validade quando ele é excluído
B) Tem prazo de validade e é renovado pelo kubelet
C) Concede permissão de leitura em todo o namespace por padrão
D) Fica criptografado no contêiner e só o servidor da API consegue lê-lo
E) Dispensa a ServiceAccount, pois usa a identidade do nó

## 37 (marque 1)
Um pod sem `serviceAccountName` usa a conta `default` do namespace. Em um cluster com RBAC e sem vínculos adicionais, o que essa conta pode fazer na API?
A) Apenas consultar informações básicas, como a descoberta das APIs disponíveis
B) Criar e excluir pods no próprio namespace
C) Nada, pois as requisições dela são tratadas como anônimas
D) Ler todos os objetos do próprio namespace, com exceção dos Secrets armazenados nele

## 38 (marque 1)
Um serviço interno recebe tokens de ServiceAccount de outros pods e precisa perguntar ao cluster se cada token é válido e a quem pertence. Qual API ele deve usar?
A) CertificateSigningRequest
B) SubjectAccessReview
C) TokenReview
D) TokenRequest

## 39 (marque 1)
Ao listar pods, uma usuária recebe o código HTTP 403. Um colega recebe 401 no mesmo comando. O que se conclui?
A) Ela foi autenticada, mas não tem permissão; a credencial dele não foi aceita
B) Os dois foram autenticados, mas em grupos com permissões diferentes
C) Os dois foram autenticados, mas pertencem a grupos com permissões diferentes no namespace
D) Ela usou credencial vencida; ele não tem um RoleBinding no namespace

## 40 (marque 1)
Nós novos precisam se autenticar no servidor da API pela primeira vez, antes de terem certificado próprio. Qual credencial temporária o Kubernetes oferece para isso?
A) Bootstrap token
B) Token de ServiceAccount do namespace `default`
C) Secret do tipo `kubernetes.io/basic-auth`
D) Certificado do grupo `system:masters` copiado para cada nó novo

## 41 (marque 1)
Uma operadora alterna entre vários kubeconfigs e quer saber com qual usuário e grupos o servidor da API a reconhece agora. Qual comando responde?
A) `kubectl auth can-i --list`
B) `kubectl get users`
C) `kubectl auth whoami`
D) `kubectl config current-context`

## 42 (marque 2)
A ServiceAccount `robo` do namespace `ci` chama a API. Quais grupos o servidor da API atribui automaticamente a ela? Escolha duas.
A) `system:serviceaccounts`
B) `system:unauthenticated`
C) `system:serviceaccounts:ci`
D) `system:masters`
E) `system:nodes`

## 43 (marque 1)
Um administrador precisa testar manualmente, por dez minutos, uma chamada à API como a ServiceAccount `relatorio`. Como obter a credencial com menor risco?
A) Criar um Secret do tipo `kubernetes.io/service-account-token` para a conta
B) Gerar um token com `kubectl create token relatorio --duration=10m`
C) Copiar o kubeconfig do administrador do cluster para o ambiente de teste
D) Criar um pod com a conta e copiar o token montado

## 44 (marque 1)
Uma requisição de criação de pod chega ao servidor da API. Em que ordem os controles são aplicados antes de o objeto ser gravado?
A) Autenticação, autorização, admissão
B) Autorização, autenticação, admissão
C) Admissão, autenticação, autorização
D) Autenticação, admissão, autorização

## 45 (marque 1)
Um usuário tem um RoleBinding que permite excluir pods em um namespace. O administrador quer impedir a exclusão criando outra Role com uma regra de negação. Por que isso não funciona no RBAC?
A) O RBAC aplica somente a regra mais antiga; é preciso recriar a Role de negação antes do vínculo
B) O RBAC só concede permissões, que se somam; é preciso remover ou reduzir o vínculo atual
C) O RBAC só avalia negações quando o modo ABAC também está ativo
D) O RBAC exige que negações fiquem em uma ClusterRole, e não em uma Role

## 46 (marque 1)
Um RoleBinding no namespace `loja` referencia a ClusterRole `edit` e o grupo `devs`. Que acesso o grupo recebe?
A) As permissões de `edit` apenas no namespace `loja`
B) As permissões de `edit` em `loja` e a leitura dos demais namespaces
C) As permissões de `edit` em todos os namespaces, por ser uma ClusterRole
D) Nenhuma permissão, pois RoleBinding só aceita referência a uma Role

## 47 (marque 1)
Um agente de inventário, em execução como pod, precisa apenas listar os nós do cluster. Qual concessão segue o menor privilégio?
A) Role com `list` em `nodes` no namespace do agente, vinculada por RoleBinding a uma conta própria
B) ClusterRole com `list` em `nodes`, vinculada por ClusterRoleBinding a uma ServiceAccount própria
C) ClusterRole `cluster-admin` vinculada a uma ServiceAccount própria do agente
D) ClusterRole `view` vinculada por ClusterRoleBinding à ServiceAccount `default` do namespace

## 48 (marque 1)
Uma Role dá apenas o verbo `list` em `secrets`, sem `get`. O autor afirma que assim o usuário vê os nomes, mas não os valores. Ele está certo?
A) Sim, desde que a criptografia em repouso esteja ativa no etcd
B) Sim, pois `list` devolve só os metadados dos objetos, e os valores exigem `get`
C) Não, pois `list` inclui também o direito de alterar os Secrets listados
D) Não, pois a resposta de `list` traz os objetos completos, inclusive os dados

## 49 (marque 2)
Quais verbos do RBAC podem permitir que alguém obtenha privilégios maiores do que os que já tem, contornando as proteções da própria API? Escolha duas.
A) `get` em `namespaces`
B) `list` em `clusterroles`
C) `impersonate` em `users` e `groups`
D) `escalate` em `clusterroles`
E) `watch` em `deployments`

## 50 (marque 1)
Uma líder de equipe pode criar e alterar Roles no seu namespace, mas não tem acesso a Secrets nem os verbos especiais do RBAC. Ela tenta criar uma Role que lê Secrets. O que ocorre?
A) A criação é recusada, pois ela não possui as permissões que tenta incluir
B) A Role é criada sem a regra de Secrets, que é descartada pelo servidor
C) A Role é criada, mas fica sem efeito até um administrador aprová-la
D) A Role é criada e passa a valer para ela assim que é gravada

## 51 (marque 1)
Um RoleBinding aponta para a Role `leitura`, mas deveria apontar para `operacao`. A edição do campo `roleRef` é recusada. Como corrigir?
A) Dar a si mesmo o verbo `escalate` e editar novamente
B) Acrescentar `operacao` em uma segunda entrada de `roleRef`
C) Excluir o vínculo e criar outro com a referência correta
D) Reiniciar o servidor da API para liberar a edição do campo

## 52 (marque 1)
Uma Role usa `resourceNames: [app-config]` em `configmaps` com os verbos `get`, `update` e `create`. O usuário lê e altera o objeto, mas não consegue criá-lo. Por quê?
A) O nome do objeto pode não ser conhecido na autorização de `create`
B) O verbo `create` precisa vir antes dos demais na lista da Role
C) O verbo `create` em ConfigMaps só existe em ClusterRoles
D) O `resourceNames` só aceita Secrets, e a regra inteira é ignorada nos demais

## 53 (marque 1)
Por que a ClusterRole padrão `view` não permite ler Secrets?
A) Os Secrets ficam fora do etcd e só podem ser lidos pelo kubelet de cada nó do cluster
B) Os Secrets são recursos de cluster, e o papel `view` só trata de recursos que pertencem a um namespace
C) Um Secret pode conter credencial de ServiceAccount, o que daria ao leitor os privilégios dela
D) Os Secrets só podem ser lidos pelo grupo `system:masters`, por regra fixa

## 54 (marque 1)
Desenvolvedores devem ver pods e logs, mas não podem abrir um terminal dentro dos contêineres. Qual permissão não deve constar na Role deles?
A) `create` em `pods/exec`
B) `get` em `pods/log`
C) `list` em `pods`
D) `watch` em `pods`

## 55 (marque 2)
Um estagiário recebeu só o direito de criar pods em um namespace. Que acessos indiretos ele ganha ali com isso? Escolha duas.
A) Ler Secrets do namespace montando-os em um pod
B) Ler Secrets de outros namespaces citando o nome completo deles
C) Usar qualquer ServiceAccount do namespace em um pod seu
D) Criar namespaces novos com o mesmo nível de acesso
E) Alterar as Roles do namespace pelo token do kubelet

## 56 (marque 1)
Uma líder deve poder conceder a colegas apenas os papéis `view` e `edit` no seu namespace, sem possuir ela mesma todas as permissões deles. Além de criar RoleBindings, o que ela precisa receber?
A) O verbo `bind` nas ClusterRoles, com `resourceNames` limitado a `view` e `edit`
B) O verbo `escalate` em todas as ClusterRoles do cluster
C) O papel `cluster-admin` no namespace, por meio de um RoleBinding
D) O verbo `update` nas ClusterRoles `view` e `edit`

## 57 (marque 1)
Depois de criar um RoleBinding, a administradora quer verificar se a ServiceAccount `leitor` do namespace `app` consegue listar pods, sem usar o token dela. Qual comando serve?
A) `kubectl auth can-i list pods -n app --as=system:serviceaccount:app:leitor`
B) `kubectl auth whoami --as=system:serviceaccount:app:leitor`
C) `kubectl describe serviceaccount leitor -n app`
D) `kubectl auth can-i list pods -n app --as=leitor`

## 58 (marque 1)
Uma auditoria encontra `--authorization-mode=AlwaysAllow,RBAC` no servidor da API. A equipe diz que o RBAC protege o cluster. Qual é a avaliação correta?
A) Toda requisição é autorizada, porque basta um autorizador permitir
B) O RBAC prevalece, pois é o último modo da lista
C) O servidor exige que os dois modos concordem antes de permitir a requisição
D) Só usuários sem RoleBinding são afetados pelo `AlwaysAllow`

## 59 (marque 1)
Um cluster antigo usa ABAC, e a equipe quer trocar por RBAC. Qual limitação do ABAC no Kubernetes motiva a mudança?
A) As políticas ficam em um arquivo no servidor, e mudá-las exige reiniciar o servidor da API
B) As políticas são ignoradas quando há mais de um namespace no cluster
C) As políticas valem apenas para ServiceAccounts, sem suporte a usuários e grupos vindos do autenticador
D) As políticas não diferenciam leitura de escrita sobre os recursos

## 60 (marque 1)
Uma ClusterRole de monitoramento usa `resources: ["*"]` com `get`, `list` e `watch`. Além de já expor Secrets, qual é o risco futuro dessa regra?
A) Ela impede que outras ClusterRoles sejam vinculadas à mesma conta de serviço
B) Ela deixa de funcionar quando um CustomResourceDefinition é instalado em um dos grupos citados
C) Ela passa a cobrir sozinha recursos criados depois, dentro dos grupos de API citados
D) Ela se converte em permissão de escrita quando o cluster é atualizado

## 61 (marque 1)
Um desenvolvedor diz que é seguro enviar o manifesto de um Secret ao Git porque os valores em `data` estão em base64. O que está errado?
A) Base64 é uma codificação reversível, sem chave, e não protege o conteúdo
B) Base64 só é seguro quando o campo usado é `stringData`
C) Base64 é uma criptografia fraca, que só protege valores com mais de 32 caracteres
D) Base64 protege o valor no Git, mas o Secret deixa de funcionar ao ser aplicado de novo

## 62 (marque 1)
Em um cluster criado com `kubeadm`, sem ajustes, alguém copia o arquivo de dados do etcd. Os Secrets podem ser lidos nessa cópia?
A) Sim, mas apenas os do namespace `kube-system`
B) Não, pois cada Secret é cifrado com o token da ServiceAccount do seu dono
C) Não, pois o etcd criptografa tudo com a chave da CA do cluster
D) Sim, pois por padrão o servidor da API os grava sem criptografia

## 63 (marque 1)
Uma aplicação lê pela API somente o Secret `db-app`. Hoje sua ServiceAccount tem `get` e `list` em todos os Secrets do namespace. Qual ajuste segue o menor privilégio?
A) Uma Role só com `list`, sem limite por nome
B) Uma Role com `get` e `watch` em todos os Secrets do namespace
C) Uma Role só com `get`, limitada por `resourceNames` a `db-app`
D) Uma ClusterRole com `get` em Secrets, vinculada por um ClusterRoleBinding

## 64 (marque 1)
A senha de um banco, guardada em um Secret, foi copiada por alguém sem autorização. Qual ação efetivamente encerra o risco dessa cópia?
A) Trocar a senha no banco e atualizar o Secret com o novo valor
B) Remover do usuário a permissão de leitura do Secret
C) Excluir o Secret e recriá-lo com o mesmo valor em outro namespace
D) Ativar a criptografia em repouso dos Secrets no servidor da API

## 65 (marque 1)
Um pod tem um contêiner de aplicação e um de coleta de logs. Só a aplicação precisa da chave guardada em um Secret. Como limitar a exposição dentro do pod?
A) Montar o volume nos dois contêineres, com `readOnly: true` no coletor
B) Declarar o volume no pod e montá-lo só no contêiner da aplicação
C) Colocar o Secret em outro namespace e montar por referência completa
D) Declarar o volume no pod e negar o `get` do Secret à conta do coletor

## 66 (marque 1)
Um cluster com três servidores da API vai trocar a chave local que cifra Secrets, sem indisponibilidade. Qual deve ser o primeiro passo?
A) Regravar todos os Secrets antes de alterar a configuração
B) Remover a chave antiga e incluir a nova na mesma mudança
C) Adicionar a chave nova como segunda da lista em todos os servidores
D) Colocar a chave nova em primeiro lugar em um servidor e observar

## 67 (marque 2)
Quais motivos favorecem entregar um Secret ao contêiner como arquivo em volume, em vez de variável de ambiente? Escolha duas.
A) O arquivo é atualizado quando o Secret muda, sem recriar o pod
B) Variáveis de ambiente não aceitam valores vindos de Secrets
C) Variáveis podem vazar em registros de erro e processos filhos
D) O arquivo fica cifrado dentro do contêiner
E) O volume dispensa a permissão da conta para ler o Secret

## 68 (marque 1)
Um Secret com a chave de assinatura de um sistema não pode ser alterado por engano depois de criado. Qual recurso nativo impede a edição dos dados?
A) A opção `readOnly: true` na montagem do volume
B) O campo `immutable: true` no Secret
C) O tipo `Opaque` no campo `type` do Secret
D) A anotação `kubernetes.io/readonly: true`

## 69 (marque 1)
Uma empresa já guarda credenciais em um cofre externo e não quer cópias delas no etcd. Os pods devem ler os valores como arquivos. Qual abordagem atende?
A) Um ConfigMap com as credenciais, montado como volume somente leitura
B) Sealed Secrets, com os valores cifrados guardados no Git
C) Secrets Store CSI Driver, montando os valores do cofre no pod
D) Um operador que sincroniza o cofre com objetos Secret do cluster

## 70 (marque 1)
Uma equipe usa GitOps e precisa versionar no Git um arquivo que gere um Secret no cluster. Quem lê o repositório não pode descobrir o valor. O que usar?
A) Um SealedSecret, cifrado com a chave pública do controlador no cluster
B) Um Secret com `immutable: true`, para que ninguém altere o valor no Git
C) Um Secret em repositório privado, com os valores em base64
D) Um Secret com `stringData` e revisão obrigatória das mudanças

## 71 (marque 1)
Um pod no namespace `web` precisa da senha guardada em um Secret do namespace `dados`. O que é verdade sobre essa referência?
A) O pod monta o Secret se o nome for escrito como `dados/NOME` no volume
B) O pod monta o Secret se a sua conta tiver um RoleBinding em `dados`
C) O pod só monta Secrets do próprio namespace, então o valor precisa existir em `web`
D) O pod monta o Secret se uma NetworkPolicy liberar o tráfego entre os dois

## 72 (marque 1)
Após um incidente, a equipe procura o log de auditoria do servidor da API e descobre que nenhum evento foi gravado. As flags do log apontam um caminho válido. Qual é a causa provável?
A) Os eventos foram movidos para `kubectl get events`
B) A flag `--audit-policy-file` não foi definida
C) O nível de log `--v` do servidor está baixo
D) O recurso só grava eventos quando há um webhook externo

## 73 (marque 1)
A política de auditoria deve mostrar quem acessou Secrets, sem copiar os valores para o log. Qual nível usar para `secrets`?
A) `Metadata`
B) `Request`
C) `None`
D) `RequestResponse`

## 74 (marque 1)
Uma política de auditoria começa com uma regra geral `level: Metadata`. Abaixo dela há outra com `level: RequestResponse` para `deployments`. Os corpos dos Deployments não aparecem no log. Por quê?
A) O nível `RequestResponse` não se aplica a recursos do grupo `apps`
B) A primeira regra que combina define o nível, e a geral vem antes
C) A regra com o nível menos detalhado sempre prevalece
D) A política aceita apenas uma regra por arquivo

## 75 (marque 1)
O log de auditoria está grande demais, com dois eventos para cada requisição comum: um na chegada e outro no fim. Como reduzir o volume sem perder o resultado das requisições?
A) Omitir o estágio `RequestReceived` com `omitStages`
B) Mudar todas as regras para o nível `RequestResponse`
C) Omitir o estágio `ResponseComplete` com `omitStages`
D) Mudar todas as regras para o nível `None`

## 76 (marque 2)
Quais informações um investigador consegue obter do log de auditoria do Kubernetes no nível `Metadata`? Escolha duas.
A) O endereço IP de origem da requisição
B) Os arquivos alterados dentro do contêiner
C) O usuário e os grupos que fizeram a requisição
D) As conexões de rede abertas entre dois pods
E) Os comandos digitados no terminal aberto por `kubectl exec`

## 77 (marque 1)
O log de auditoria fica só no disco do nó do plano de controle. A equipe teme que um invasor com root nesse nó apague os registros. Qual é a melhor mitigação?
A) Elevar o nível de auditoria para `RequestResponse` em todos os recursos
B) Enviar os eventos em tempo quase real a um sistema externo com acesso restrito
C) Mudar a permissão do arquivo para leitura e escrita apenas do root
D) Aumentar `--audit-log-maxbackup` para guardar mais arquivos antigos no nó

## 78 (marque 1)
Um Deployment de produção foi excluído há cinco dias, e ninguém assume a autoria. Onde procurar quem fez a exclusão?
A) Nos logs dos contêineres do Deployment
B) No histórico de `kubectl rollout history`
C) No log de auditoria do servidor da API
D) Nos Events do namespace, com `kubectl get events`

## 79 (marque 1)
O arquivo de auditoria cresceu até encher o disco do nó. A equipe quer manter sete dias de registros e limitar o tamanho de cada arquivo. O que configurar no servidor da API?
A) `--audit-log-mode` e `--audit-log-format`
B) `--audit-webhook-batch-max-size` e `--audit-webhook-batch-max-wait`
C) `--event-ttl` e `--audit-policy-file`
D) `--audit-log-maxage` e `--audit-log-maxsize`

## 80 (marque 1)
Qual NetworkPolicy bloqueia por padrão todo o tráfego de entrada nos pods de um namespace?
A) `podSelector: {}` com `policyTypes: [Ingress]` e a regra `ingress: [{}]`
B) `policyTypes: [Egress]` com `podSelector: {}` e sem regras de saída
C) `podSelector: {}` com `policyTypes: [Ingress]` e sem regras de entrada
D) `podSelector` com o rótulo `deny: all` e `policyTypes: [Ingress]`

## 81 (marque 1)
Um pod é selecionado por duas NetworkPolicies de entrada. Uma libera o pod `front` e a outra libera o pod `metrics`. Qual tráfego chega ao pod?
A) O de `front` e o de `metrics`
B) Só o que atende às duas políticas ao mesmo tempo
C) Só o da política criada por último
D) Nenhum, porque as políticas entram em conflito

## 82 (marque 1)
Em uma regra `from`, há dois itens separados na lista: um `namespaceSelector` com `equipe=pag` e um `podSelector` com `app=api`. O autor queria liberar só os pods `app=api` dos namespaces `equipe=pag`. Qual é o efeito real?
A) Libera os pods `app=api` de todos os namespaces do cluster
B) Libera todos os pods dos namespaces `equipe=pag` e também os `app=api` do namespace local
C) Libera apenas os pods `app=api` dos namespaces `equipe=pag`, como o autor pretendia fazer
D) Não libera nada, pois os dois seletores são incompatíveis

## 83 (marque 1)
Um Service expõe a porta 80 e encaminha para a porta 8080 dos pods. A NetworkPolicy de entrada desses pods libera só a porta 80, e os clientes não conseguem conectar. Como corrigir?
A) Liberar na política a porta 8080
B) Liberar na política o nome do Service
C) Acrescentar a porta 80 também em `egress`
D) Mudar o Service para `type: ClusterIP`

## 84 (marque 1)
Depois de aplicar uma política padrão que nega toda a saída, a equipe liberou o acesso ao Service `banco`, mas a aplicação falha ao conectar pelo nome. Pelo IP funciona. O que falta?
A) Liberar a saída para o servidor da API na porta 6443
B) Liberar a saída para o DNS do cluster na porta 53, em UDP e TCP
C) Liberar a entrada vinda do DNS nos pods da aplicação
D) Trocar o Service `banco` para o tipo `NodePort`

## 85 (marque 1)
Uma NetworkPolicy deve liberar o tráfego vindo do namespace `monitoramento`, que não recebeu rótulos da equipe. Como selecioná-lo pelo nome de forma confiável?
A) `namespaceSelector` com o rótulo `kubernetes.io/metadata.name: monitoramento`
B) `podSelector` com o rótulo `namespace: monitoramento`
C) `namespaceSelector` com o campo `name: monitoramento`
D) `ipBlock` com a faixa de IPs dos pods de `monitoramento`

## 86 (marque 2)
O namespace `web` nega toda a saída e o namespace `api` nega toda a entrada. O pod `site`, em `web`, precisa chamar o pod `pedidos`, em `api`. O DNS já está liberado. Quais regras são necessárias? Escolha duas.
A) Em `web`, liberar a saída de `site` para `pedidos`
B) Em `api`, liberar a entrada em `pedidos` vinda de `site`
C) Em `kube-system`, liberar a passagem entre os dois namespaces
D) Em `api`, liberar a saída de `pedidos` para `site`
E) Em `web`, liberar a entrada em `site` vinda de `pedidos`

## 87 (marque 1)
Uma política seleciona todos os pods do namespace, tem apenas uma seção `ingress` e não declara `policyTypes`. Um analista supõe que a saída também está bloqueada. Ele está certo?
A) Sim, pois todo pod selecionado fica isolado nas duas direções
B) Sim, pois omitir `policyTypes` equivale a declarar as duas direções
C) Não, pois sem regras de saída o padrão assume só `Ingress`
D) Não, pois sem `policyTypes` a política é recusada pela API

## 88 (marque 2)
Quais requisitos NÃO podem ser atendidos com a API NetworkPolicy padrão do Kubernetes? Escolha duas.
A) Exigir TLS mútuo entre dois serviços
B) Permitir a entrada só na porta TCP 8443 de certos pods
C) Permitir a saída apenas para uma faixa de IPs externa
D) Permitir apenas o método HTTP GET no caminho `/relatorios`
E) Permitir o acesso só a pods com determinado rótulo

## 89 (marque 1)
Os pods de um namespace devem conversar livremente entre si, mas não receber tráfego de outros namespaces. Qual regra de entrada, em uma política que seleciona todos os pods, atende?
A) `from` com um item `namespaceSelector: {}`
B) `from` com um item `podSelector: {}`
C) Uma regra vazia, sem `from` nem `ports`
D) `from` com um item `ipBlock` de `0.0.0.0/0`

## 90 (marque 1)
Um pod de faturamento deve acessar somente um banco de dados fora do cluster, na faixa 10.50.0.0/28, porta 5432, por endereço IP. Como escrever a regra de saída?
A) `to` com `podSelector` da faixa e `ports` com TCP 5432
B) `to` com `namespaceSelector: {}` e `ports` com TCP 5432
C) `to` com `ipBlock` da faixa e `ports` com TCP 5432
D) `to` com `ipBlock` da faixa, sem a seção `ports`

## 91 (marque 1)
Uma loja virtual vai processar e armazenar números de cartão de crédito em um cluster Kubernetes. Qual padrão se aplica diretamente a esse ambiente?
A) SOX
B) PCI DSS
C) FedRAMP
D) HIPAA

## 92 (marque 1)
Uma empresa brasileira vende para residentes na União Europeia e guarda nome, e-mail e endereço deles em bancos no Kubernetes. Qual norma europeia ela precisa considerar?
A) ISO/IEC 27001
B) GDPR
C) PCI DSS
D) FISMA

## 93 (marque 1)
Uma startup hospeda prontuários de pacientes para hospitais dos Estados Unidos. O contrato exige aderência à lei que protege essas informações. Qual é ela?
A) HIPAA
B) FERPA
C) GLBA
D) GDPR

## 94 (marque 1)
Um cliente quer prova de que os controles do serviço funcionaram de forma consistente nos últimos doze meses, e não só que foram bem projetados. Qual relatório pedir?
A) Relatório de teste de invasão
B) SOC 3
C) SOC 2 Tipo I
D) SOC 2 Tipo II

## 95 (marque 1)
Uma empresa quer uma certificação internacional que ateste seu sistema de gestão de segurança da informação como um todo, com base em riscos e melhoria contínua. Qual norma buscar?
A) NIST SP 800-190
B) ISO/IEC 27002
C) CIS Kubernetes Benchmark
D) ISO/IEC 27001

## 96 (marque 1)
Um fornecedor quer vender um serviço em nuvem, executado em Kubernetes, para agências federais dos Estados Unidos. Qual programa padroniza a avaliação de segurança exigida?
A) PCI DSS
B) FedRAMP
C) SOC 1
D) CSA STAR

## 97 (marque 1)
Uma organização usa o NIST Cybersecurity Framework 2.0. Em qual função se encaixa definir papéis, responsabilidades e a estratégia de risco que orienta o uso do Kubernetes?
A) Respond (responder)
B) Protect (proteger)
C) Identify (identificar)
D) Govern (governar)

## 98 (marque 1)
Ao aplicar o CIS Kubernetes Benchmark, a equipe nota que as recomendações são classificadas em Level 1 e Level 2. O que diferencia os níveis?
A) O Level 1 é verificado por ferramentas; o Level 2 depende de verificação manual
B) O Level 1 é básico, com pouco impacto; o Level 2 traz defesa adicional e pode afetar o funcionamento
C) O Level 1 vale para clusters de teste; o Level 2 é obrigatório por lei em produção
D) O Level 1 trata só dos nós de trabalho; o Level 2 trata só do plano de controle

## 99 (marque 1)
Um relatório automático do CIS Benchmark traz vários itens com estado `WARN`, ligados a recomendações marcadas como `Manual`. Como a equipe deve tratá-los?
A) Considerar os itens atendidos, pois não apareceram como `FAIL`
B) Ignorar os itens, pois não fazem parte do benchmark oficial
C) Avaliar cada item por uma pessoa e registrar a conclusão
D) Considerar os itens reprovados e abrir incidentes de segurança

## 100 (marque 2)
Uma empresa quer reduzir a parte do ambiente Kubernetes sujeita à avaliação do PCI DSS. Quais medidas ajudam nisso? Escolha duas.
A) Trocar o número do cartão por um token emitido por um provedor externo
B) Executar as cargas com dados de cartão em um cluster separado
C) Distribuir as cargas de pagamento por todos os nós do cluster
D) Enviar os números completos para o log central
E) Copiar os dados de cartão para o ambiente de testes

## 101 (marque 2)
O Kubernetes Hardening Guide, da NSA e da CISA, traz recomendações para administradores. Quais fazem parte dele? Escolha duas.
A) Usar separação de rede e criptografia nas comunicações
B) Executar contêineres como usuário não root
C) Desativar o log de auditoria para poupar disco nos nós
D) Liberar o acesso anônimo para facilitar o monitoramento
E) Conceder `cluster-admin` às ServiceAccounts de aplicações

## 102 (marque 1)
Um arquiteto precisa de um catálogo amplo de controles de segurança e privacidade, com famílias como controle de acesso e auditoria, do qual selecionar os aplicáveis. Qual publicação do NIST atende?
A) SP 800-190
B) SP 800-207
C) SP 800-61
D) SP 800-53

## 103 (marque 1)
Um projeto para o Departamento de Defesa dos Estados Unidos exige que o cluster siga um guia de configuração publicado pela DISA. Como se chama esse tipo de guia?
A) SOC 2
B) CIS Benchmark
C) CVE
D) STIG

## 104 (marque 2)
Um auditor quer evidências de que o acesso administrativo ao cluster é controlado durante todo o ano. Quais itens atendem melhor? Escolha duas.
A) Registros das revisões periódicas de RBAC, com decisões e responsáveis
B) Uma captura de tela dos papéis feita no dia da auditoria
C) O diagrama de arquitetura do cluster
D) Logs de auditoria da API retidos em local protegido contra alteração
E) Uma declaração verbal do administrador do cluster

## 105 (marque 1)
Um vazamento de dados pessoais sujeitos ao GDPR foi confirmado e traz risco aos titulares. Em regra, qual é o prazo para o controlador notificar a autoridade supervisora?
A) 30 dias após o fim da investigação
B) 12 meses, junto da auditoria anual
C) 72 horas após tomar conhecimento
D) 24 horas após o início do ataque

## 106 (marque 1)
No STRIDE, um atacante usa um token roubado de ServiceAccount para se apresentar à API como outra carga. Qual categoria descreve melhor a ameaça?
A) Tampering
B) Spoofing
C) Repudiation
D) Denial of service

## 107 (marque 1)
Durante uma análise com STRIDE, a equipe imagina que alguém altere uma imagem no registro antes da implantação. Qual par de categoria e controle está correto?
A) Spoofing, com cota de recursos
B) Tampering, com verificação de assinatura
C) Information disclosure, com criptografia do disco
D) Repudiation, com réplicas adicionais do registro

## 108 (marque 1)
Um operador pode apagar cargas e depois negar que fez isso, pois várias pessoas usam a mesma conta administrativa. Qual categoria do STRIDE trata desse risco?
A) Information disclosure
B) Elevation of privilege
C) Repudiation
D) Spoofing

## 109 (marque 2)
Quais associações entre categoria do STRIDE e propriedade de segurança violada estão corretas? Escolha duas.
A) Elevation of privilege e autorização
B) Tampering e disponibilidade
C) Spoofing e não repúdio
D) Denial of service e autenticação
E) Information disclosure e confidencialidade

## 110 (marque 1)
Na matriz MITRE ATT&CK para contêineres, o que são as táticas e as técnicas?
A) Táticas são os controles de defesa; técnicas são as ferramentas que os implementam no cluster
B) Táticas são os objetivos do atacante; técnicas são as formas de alcançá-los
C) Táticas são grupos de atacantes; técnicas são as campanhas que eles realizaram
D) Táticas são vulnerabilidades conhecidas; técnicas são as correções

## 111 (marque 1)
Um invasor usa pods do cluster para minerar criptomoedas. Em qual tática do MITRE ATT&CK para contêineres esse uso indevido de recursos é classificado?
A) Discovery
B) Initial Access
C) Impact
D) Credential Access

## 112 (marque 1)
Uma equipe quer saber quais comportamentos reais de atacantes o seu monitoramento do cluster ainda não detecta. Qual referência é a mais indicada?
A) STRIDE
B) CIS Benchmark
C) CVSS
D) MITRE ATT&CK

## 113 (marque 1)
A equipe parte do objetivo `ler os Secrets de produção` e desenha, em ramos, os caminhos e as condições que levariam um atacante até ele. Que método é esse?
A) Árvore de ataque
B) Matriz de responsabilidades
C) Diagrama de fluxo de dados
D) Análise de causa raiz

## 114 (marque 1)
Uma organização procura um método de modelagem de ameaças em sete etapas, centrado em risco, que comece pelos objetivos de negócio e inclua simulação de ataques. Qual se encaixa?
A) LINDDUN
B) STRIDE
C) PASTA
D) DREAD

## 115 (marque 1)
Com uma lista de ameaças pronta, a equipe quer ordená-las por notas de dano, reprodutibilidade, facilidade de exploração, usuários afetados e facilidade de descoberta. Qual modelo é esse?
A) PASTA
B) STRIDE
C) DREAD
D) CVSS

## 116 (marque 1)
Uma equipe iniciante quer uma lista curta, mantida pela comunidade, dos riscos mais importantes em ambientes Kubernetes, para priorizar o aprendizado. O que indicar?
A) OWASP Top 10
B) OWASP Kubernetes Top Ten
C) Catálogo KEV da CISA
D) NIST SP 800-53

## 117 (marque 1)
Um fornecedor afirma que suas imagens atendem ao SLSA Build Level 2. O que isso garante além do Level 1?
A) Build totalmente reprodutível, com resultado idêntico bit a bit
B) Build em plataforma hospedada, que gera e assina a proveniência
C) Build com revisão do código por duas pessoas
D) Imagem sem vulnerabilidades conhecidas

## 118 (marque 1)
Uma empresa teme que um build malicioso influencie outro na mesma plataforma ou use a chave que assina a proveniência. Qual nível da trilha Build do SLSA exige proteção contra isso?
A) Build L1
B) Build L2
C) Build L3
D) Build L0

## 119 (marque 1)
Uma política exige que cada imagem venha acompanhada de um documento verificável que diga de qual código-fonte, por qual plataforma e com qual processo ela foi construída. Como se chama esse documento?
A) Relatório de vulnerabilidades
B) VEX
C) SBOM
D) Proveniência (provenance)

## 120 (marque 1)
Uma equipe quer definir quais etapas a cadeia de software deve ter, quem pode executar cada uma, e depois verificar por atestações assinadas que nada foi pulado. Qual projeto da CNCF atende?
A) in-toto
B) Falco
C) cert-manager
D) Harbor

## 121 (marque 2)
Ao avaliar a SBOM de um fornecedor, a equipe usa como referência os elementos mínimos publicados pela NTIA. Quais dados devem constar para cada componente? Escolha duas.
A) A relação de dependência com outros componentes
B) O resultado dos testes de unidade do componente
C) A versão do componente
D) A quantidade de downloads do componente
E) O código-fonte completo do componente

## 122 (marque 1)
Um fabricante vende na União Europeia um produto com software e quer saber qual regulamento cria requisitos de cibersegurança para produtos digitais, incluindo tratamento de vulnerabilidades e SBOM. Qual é ele?
A) Payment Services Directive (PSD2)
B) Digital Operational Resilience Act (DORA)
C) Cyber Resilience Act (CRA)
D) General Data Protection Regulation (GDPR)

## 123 (marque 1)
Um órgão público pede que o fornecedor comprove práticas de desenvolvimento seguro ao longo do ciclo de vida do software. Qual publicação do NIST define esse conjunto de práticas?
A) SP 800-218, o SSDF
B) SP 800-190, sobre contêineres
C) SP 800-63, sobre identidade digital
D) SP 800-34, sobre planos de contingência

## 124 (marque 1)
A política da empresa cobre a trilha Build do SLSA, mas uma auditoria questiona a falta de garantias sobre como as mudanças entram no repositório. Qual parte da versão atual do SLSA trata disso?
A) O resumo de verificação (VSA)
B) O formato de proveniência do build
C) O nível Build L3
D) A trilha Source

## 125 (marque 1)
Uma equipe quer verificar automaticamente se os nós e o plano de controle autogerenciado seguem o CIS Kubernetes Benchmark. Qual ferramenta foi criada para isso?
A) kube-bench
B) kubectl-who-can
C) Falco
D) Cosign

## 126 (marque 1)
Em um serviço gerenciado de Kubernetes, o relatório do kube-bench não traz resultados dos arquivos do kube-apiserver. Como tratar essa parte na avaliação de conformidade?
A) Instalar o kube-bench nos nós do plano de controle por SSH
B) Usar a documentação de conformidade do provedor para o plano de controle
C) Marcar os itens do plano de controle como reprovados no relatório final
D) Declarar que o CIS Benchmark não se aplica a serviços gerenciados

## 127 (marque 1)
O pipeline deve reprovar manifestos cuja conformidade com o guia da NSA e da CISA fique abaixo de 80%. Qual abordagem atende com menos trabalho?
A) Rodar `kubectl apply --dry-run=server` e bloquear se houver erro
B) Escrever um script próprio que implemente cada item do guia
C) Rodar o Kubescape com o framework `nsa` e a opção `--compliance-threshold 80`
D) Rodar o kube-bench sobre os manifestos e contar as linhas com `FAIL`

## 128 (marque 1)
Uma auditoria anual aprovou o cluster em janeiro. Em junho, uma mudança manual abriu uma falha que só será vista no próximo ano. Qual prática corrige essa lacuna?
A) Guarda dos relatórios de auditoria por mais tempo
B) Verificação contínua e automatizada, com alerta de desvios
C) Assinatura de um termo de responsabilidade pelos administradores
D) Auditoria anual mais longa, com amostras maiores

## 129 (marque 2)
Quais verificações podem ser automatizadas no pipeline, antes de a carga chegar ao cluster, para apoiar a conformidade? Escolha duas.
A) Avaliar os manifestos contra políticas escritas como código
B) Revisar no log de auditoria quem acessou a carga em produção
C) Observar chamadas de sistema suspeitas do contêiner
D) Verificar se a imagem tem SBOM e assinatura válidas
E) Medir o tempo de resposta ao último incidente

## 130 (marque 1)
Antes de bloquear cargas fora do padrão, a equipe quer medir quantos recursos já existentes no cluster violam uma política do Kyverno, sem afetar ninguém. O que fazer?
A) Aplicar a política em modo `Audit` e ler os objetos PolicyReport
B) Aplicar a política em modo `Enforce` e contar as recusas
C) Ler o log do kubelet em cada nó
D) Excluir os recursos antigos e recriá-los para que sejam avaliados