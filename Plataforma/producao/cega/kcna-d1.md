## 1 (marque 1)
Ferramentas como o kubectl, os controladores e o kubelet precisam ler e alterar o estado do cluster. Por qual componente todas essas requisições passam?
A) kube-apiserver
B) kube-controller-manager
C) kube-scheduler
D) kube-proxy

## 2 (marque 1)
Onde o Kubernetes guarda, de forma consistente, os dados de todos os objetos do cluster, como Deployments e ConfigMaps?
A) Em arquivos YAML no nó do plano de controle
B) No cache local do kubelet de cada nó
C) No etcd, um armazenamento de chave e valor
D) Em um banco relacional embutido no scheduler

## 3 (marque 1)
Um Pod já foi atribuído ao nó `worker-2`. Qual componente garante que os contêineres desse Pod estejam em execução e saudáveis nesse nó?
A) O kubelet em execução no `worker-2`
B) O kube-scheduler do plano de controle
C) O kube-proxy em execução no `worker-2`
D) O etcd que guarda a definição do Pod

## 4 (marque 1)
Qual é a função do kube-controller-manager?
A) Executar os processos controladores que levam o estado atual ao desejado
B) Baixar as imagens e iniciar os contêineres em cada nó do cluster
C) Escolher o nó mais adequado para cada Pod que ainda não foi atribuído
D) Autenticar os usuários e validar os objetos enviados pelo kubectl

## 5 (marque 1)
Um cluster roda em uma nuvem pública e precisa criar balanceadores de carga e consultar instâncias pela API do provedor. Qual componente concentra essa integração?
A) Container Runtime Interface
B) cloud-controller-manager
C) kube-apiserver
D) kube-controller-manager

## 6 (marque 2)
Quais componentes fazem parte do plano de controle, e não dos componentes que rodam em todos os nós? Escolha duas.
A) containerd
B) kube-scheduler
C) kube-proxy
D) kubelet
E) etcd

## 7 (marque 1)
Todos os nós do plano de controle ficaram fora do ar por alguns minutos, mas os nós de trabalho seguem saudáveis. O que acontece com os contêineres que já estavam rodando?
A) Continuam rodando, mas o cluster deixa de reagir a mudanças
B) Ficam pausados até que o etcd confirme o estado de cada um
C) São movidos para outros nós pelo kube-proxy de cada máquina
D) São encerrados de imediato, porque dependem do servidor de API

## 8 (marque 1)
Um Deployment pede 3 réplicas. Um Pod é apagado por engano e, segundos depois, outro aparece sem ação humana. Qual princípio do Kubernetes explica isso?
A) Restauração do Pod apagado a partir de um backup
B) Execução imperativa de scripts de recuperação
C) Reconciliação entre estado desejado e atual
D) Replicação síncrona de dados entre os contêineres

## 9 (marque 1)
Em um objeto do Kubernetes, qual é a diferença entre os campos `spec` e `status`?
A) `spec` traz o estado observado; `status`, o estado desejado
B) `spec` identifica o objeto; `status` guarda seus labels e anotações
C) `spec` vale para Pods; `status` vale para os demais objetos
D) `spec` traz o estado desejado; `status`, o estado observado

## 10 (marque 2)
Um manifesto de Pod tem `metadata` e `spec`, mas o kubectl o rejeita porque não sabe que tipo de objeto criar nem em qual versão da API. Quais campos faltam? Escolha duas.
A) `namespace`
B) `kind`
C) `labels`
D) `status`
E) `apiVersion`

## 11 (marque 1)
Qual é a menor unidade de computação que se pode criar e gerenciar no Kubernetes?
A) Pod
B) Nó
C) Contêiner
D) Deployment

## 12 (marque 2)
Dois contêineres foram colocados no mesmo Pod porque trabalham muito acoplados. O que eles podem compartilhar por estarem juntos? Escolha duas.
A) Os volumes declarados no Pod, montados em cada contêiner
B) O endereço IP e as portas, comunicando-se por `localhost`
C) A mesma imagem, que precisa ser idêntica em todos eles
D) O sistema de arquivos raiz, com os arquivos das duas imagens
E) O contador de réplicas, para escalar um sem escalar o outro

## 13 (marque 1)
Um contêiner coletor de logs precisa iniciar antes da aplicação e continuar ativo durante toda a vida do Pod. Como declarar isso com o suporte nativo a sidecars?
A) Em `initContainers`, sem definir `restartPolicy` no contêiner
B) Em `ephemeralContainers`, com a imagem do coletor de logs
C) Em `containers`, com `restartPolicy: Never` no Pod inteiro
D) Em `initContainers`, com `restartPolicy: Always` no contêiner

## 14 (marque 1)
A aplicação só pode iniciar depois que um script preparar arquivos de configuração e terminar com sucesso. Qual recurso do Pod atende a isso?
A) Contêiner efêmero
B) Init container
C) Liveness probe
D) Hook `preStop`

## 15 (marque 1)
Um Pod foi aceito pelo cluster, mas ainda espera um nó ou o download da imagem. Em que fase (`phase`) ele aparece?
A) Running
B) Pending
C) Unknown
D) Succeeded

## 16 (marque 1)
Um Pod foi criado diretamente, sem Deployment nem outro controlador. O nó em que ele estava falhou de vez. O que acontece?
A) O Pod se perde, e nenhum substituto é criado em outro nó
B) O etcd recria o Pod a partir da última cópia guardada
C) O scheduler move o mesmo Pod para um nó saudável
D) O kubelet de outro nó assume o Pod e mantém o seu UID

## 17 (marque 1)
Qual é o propósito de um ReplicaSet?
A) Manter um número estável de réplicas de um Pod em execução
B) Manter cópias dos dados de um volume em nós diferentes
C) Manter uma cópia de um Pod em cada nó do cluster
D) Manter o histórico de versões para desfazer atualizações

## 18 (marque 1)
Uma equipe vai publicar uma API sem estado e quer réplicas e atualizações declarativas. A documentação recomenda criar qual objeto, em vez de criar um ReplicaSet diretamente?
A) Um Deployment, que cria e gerencia os ReplicaSets
B) Um DaemonSet, que cria um ReplicaSet para cada nó
C) Um Pod com várias cópias do mesmo contêiner na `spec`
D) Um Job, que recria os ReplicaSets quando eles terminam

## 19 (marque 1)
Um banco de dados em cluster precisa que cada réplica tenha nome previsível, identidade de rede estável e o próprio volume, mesmo após ser recriada. Qual recurso usar?
A) StatefulSet
B) Deployment
C) DaemonSet
D) ReplicaSet

## 20 (marque 1)
Um agente de monitoramento deve rodar em todos os nós, inclusive nos que forem adicionados depois ao cluster. Qual recurso atende a isso sem ajuste manual?
A) CronJob
B) Deployment
C) StatefulSet
D) DaemonSet

## 21 (marque 1)
Uma migração de dados deve rodar uma única vez até terminar com sucesso, com novas tentativas se o Pod falhar. Qual recurso usar?
A) Um Pod avulso com `restartPolicy: Never` e o script
B) Um Deployment com uma réplica, que roda o script de migração
C) Um Job, que cria Pods até obter as conclusões pedidas
D) Um DaemonSet, que inicia o script em cada nó do cluster

## 22 (marque 1)
Um relatório precisa ser gerado toda madrugada, às 2h. O que o CronJob faz em cada horário programado?
A) Cria um objeto Job, que por sua vez cria os Pods da tarefa
B) Reinicia o mesmo Pod, que fica suspenso entre as execuções
C) Aumenta as réplicas de um Deployment e as reduz no final
D) Registra a tarefa no cron do sistema operacional de um nó

## 23 (marque 1)
A equipe quer guardar nos objetos o link do repositório e o contato do responsável. Essas informações nunca serão usadas para selecionar objetos. Onde colocá-las?
A) Em annotations, feitas para metadados não identificadores
B) Em labels, feitos para qualquer texto livre do objeto
C) Em finalizers, que documentam quem cuida do objeto
D) Em `status`, reservado às informações da equipe

## 24 (marque 1)
Qual comando lista somente os Pods cujo label `ambiente` seja `homologacao` ou `producao`?
A) `kubectl get pods -n ambiente=homologacao,producao`
B) `kubectl get pods -l ambiente=homologacao,ambiente=producao`
C) `kubectl get pods -l 'ambiente in (homologacao,producao)'`
D) `kubectl get pods -o 'ambiente in (homologacao,producao)'`

## 25 (marque 1)
Um Pod chamado `teste` foi apagado, e outro com o mesmo nome foi criado no mesmo namespace. O que permite ao Kubernetes distinguir as duas ocorrências?
A) O label `app`, preenchido de forma automática e exclusiva
B) O UID, único para cada objeto criado durante a vida do cluster
C) O nome, que recebe um sufixo oculto quando é reaproveitado
D) O endereço IP, que fica reservado para sempre a cada Pod

## 26 (marque 2)
Quais recursos pertencem ao cluster como um todo, e não a um namespace? Escolha duas.
A) PersistentVolume
B) Service
C) Deployment
D) ConfigMap
E) Node

## 27 (marque 1)
Em um cluster recém-criado, em qual namespace ficam os objetos criados pelo próprio sistema Kubernetes, como o DNS do cluster?
A) `kube-node-lease`
B) `kube-public`
C) `kube-system`
D) `default`

## 28 (marque 1)
Como o kube-scheduler e os controladores ficam sabendo que um objeto novo foi criado?
A) Eles leem direto do etcd as chaves que foram alteradas
B) Eles esperam que o kubectl chame cada um dos componentes
C) Eles observam (watch) os recursos pelo servidor de API
D) Eles recebem um aviso enviado pelo kubelet de cada nó

## 29 (marque 1)
Um DaemonSet do kube-proxy existe no cluster atual. Em um cluster novo, a equipe quer dispensar esse componente. Em que situação isso é possível?
A) Quando o plugin de rede implementa por conta própria o encaminhamento dos Services
B) Quando o runtime de contêineres segue o padrão CRI
C) Quando todos os Pods são criados por Deployments
D) Quando o cluster tem mais de um nó de plano de controle

## 30 (marque 1)
Além de manter nomes estáveis, como um StatefulSet com a política padrão cria os Pods quando pede 3 réplicas?
A) Um por nó, na ordem em que os nós entraram no cluster
B) Em ordem inversa, do maior índice até o índice 0
C) Em ordem, esperando cada Pod ficar pronto antes do seguinte
D) Todos ao mesmo tempo, sem esperar nenhum deles ficar pronto

## 31 (marque 1)
Ao apagar um Deployment com o kubectl, seus ReplicaSets e Pods também somem. Que informação dos objetos o coletor de lixo do Kubernetes usa para saber disso?
A) As datas em `metadata.creationTimestamp`
B) Os labels iguais entre os objetos do namespace
C) Os prefixos em comum no nome dos objetos
D) As referências em `metadata.ownerReferences`

## 32 (marque 1)
Um objeto foi apagado, mas continua aparecendo com `deletionTimestamp` preenchido e nunca desaparece. Qual é a causa mais provável?
A) Há uma annotation que marca o objeto como somente leitura
B) Há um finalizer que ainda não foi removido do objeto
C) O kubelet precisa reiniciar para apagar o objeto do etcd
D) O objeto tem labels que ainda são usados por um Service

## 33 (marque 1)
A mesma imagem deve rodar em teste e em produção, mudando apenas a URL de um serviço, que não é sigilosa. Qual objeto separa essa configuração da imagem?
A) LimitRange
B) Secret
C) ConfigMap
D) ServiceAccount

## 34 (marque 1)
Um colega afirma que os valores de um Secret estão protegidos porque aparecem ilegíveis no YAML. Qual é a avaliação correta?
A) Os valores são mascarados pelo kubectl e não chegam a sair do cluster
B) Os valores estão só codificados em base64, o que qualquer pessoa reverte
C) Os valores estão criptografados com uma chave exclusiva de cada namespace
D) Os valores são hashes, por isso o original não pode ser recuperado

## 35 (marque 1)
Um ConfigMap é consumido como variável de ambiente. Ele foi alterado, mas a aplicação continua com o valor antigo. O que fazer?
A) Recriar os Pods, pois variáveis são lidas só na criação do contêiner
B) Apagar o ConfigMap, pois a aplicação volta a ler os valores da imagem
C) Esperar o kubelet sincronizar, pois as variáveis mudam em alguns minutos
D) Reiniciar o etcd, pois ele mantém em cache a versão anterior do objeto

## 36 (marque 1)
Uma aplicação às vezes trava: o processo continua ativo, mas não responde mais, e só volta com um reinício. Qual sonda faz o kubelet reiniciar o contêiner nesse caso?
A) Startup probe
B) Resource quota
C) Liveness probe
D) Readiness probe

## 37 (marque 1)
O que acontece quando a readiness probe de um Pod começa a falhar, mas a liveness probe continua com sucesso?
A) O Pod deixa de receber tráfego dos Services, mas segue em execução
B) O Service é apagado até existir ao menos um Pod pronto para atendê-lo
C) O contêiner é reiniciado pelo kubelet até que a sonda volte a passar
D) O Pod é apagado e recriado em outro nó pelo controlador do Deployment

## 38 (marque 1)
Uma aplicação legada leva até 4 minutos para iniciar e está sendo reiniciada pela liveness probe antes disso. Depois de pronta, travamentos devem ser detectados rápido. Qual é o melhor ajuste?
A) Aumentar o período da liveness probe para mais de 4 minutos
B) Adicionar uma startup probe com tolerância maior que 4 minutos
C) Trocar a liveness probe por um init container de espera
D) Remover a liveness probe e manter só a readiness probe

## 39 (marque 1)
Um Pod avulso executa um script. Ele deve ser reiniciado se o script terminar com erro, mas não se terminar com sucesso. Qual `restartPolicy` usar?
A) `Never`
B) `Recreate`
C) `Always`
D) `OnFailure`

## 40 (marque 1)
Ao apagar um Pod, como o Kubernetes encerra os contêineres por padrão?
A) Congela o contêiner e grava a memória para retomá-lo depois
B) Envia SIGKILL no mesmo instante, sem nenhum prazo de espera
C) Espera todas as conexões abertas terminarem, sem prazo máximo
D) Envia SIGTERM, espera até 30 segundos e então usa SIGKILL

## 41 (marque 1)
Um ReplicaSet com `replicas: 3` teve o label de um dos seus Pods alterado, e esse Pod deixou de corresponder ao seletor. O que acontece?
A) Ele não faz nada, pois o vínculo entre os dois é feito pelo nome do Pod
B) Ele cria um novo Pod, e o antigo continua rodando fora do seu controle
C) Ele devolve o label original ao Pod, pois faz parte do modelo declarado
D) Ele apaga o Pod alterado e fica com 2 réplicas até o próximo ajuste

## 42 (marque 1)
Um Deployment foi recusado pela API porque `spec.selector.matchLabels` traz `app: loja` e o modelo do Pod traz `app: site`. Por que essa combinação é inválida?
A) O modelo do Pod não pode ter labels definidos pelo usuário
B) O seletor precisa ser igual ao nome dado ao Deployment
C) O seletor precisa corresponder aos labels do modelo do Pod
D) O label `app` é reservado aos componentes do Kubernetes

## 43 (marque 1)
Uma equipe quer criar objetos do tipo `Backup` e gerenciá-los com o kubectl, como se fossem nativos, sem alterar o código do Kubernetes. O que deve ser instalado primeiro?
A) Um ConfigMap com a lista de campos do novo tipo
B) Um namespace chamado `backup` para os objetos
C) Uma CustomResourceDefinition que descreva o tipo
D) Um plugin do kubectl que conheça o novo tipo

## 44 (marque 1)
O que caracteriza um operator no Kubernetes?
A) Um nó reservado para executar os componentes do plano de controle
B) Um perfil de usuário com permissão total para administrar o cluster
C) Um controlador que usa recursos personalizados para operar uma aplicação
D) Um pacote de manifestos que instala a aplicação e não atua mais depois

## 45 (marque 1)
Por que o `apiVersion` de um Pod é `v1`, enquanto o de um Deployment é `apps/v1`?
A) O Pod está no grupo principal da API, sem nome; o Deployment, no grupo `apps`
B) O Pod é um objeto do cluster; o Deployment é um objeto de um namespace
C) O Pod usa a versão estável da API; o Deployment ainda está em fase de testes
D) O Pod é criado pelo sistema; o Deployment, pelas aplicações dos usuários

## 46 (marque 1)
Qual opção descreve o uso declarativo do kubectl?
A) `kubectl scale deployment web --replicas=5`, digitado quando há pico
B) `kubectl apply -f deploy.yaml`, com o arquivo descrevendo o estado final
C) `kubectl run web --image=nginx`, repetido a cada novo ambiente
D) `kubectl delete pod web`, seguido de `kubectl create` com os ajustes

## 47 (marque 1)
Um contêiner precisa saber o nome do próprio Pod e o namespace em que está, sem chamar a API do Kubernetes. Qual recurso oferece isso?
A) Metrics API
B) Aggregation layer
C) Admission webhook
D) Downward API

## 48 (marque 1)
Uma configuração usada por centenas de Pods não deve ser alterada por acidente. Qual ajuste no ConfigMap atende a isso e ainda reduz a carga no servidor de API?
A) Definir `immutable: true`
B) Mudar o tipo para Secret
C) Mover para `kube-system`
D) Definir um finalizer

## 49 (marque 2)
De que formas um contêiner pode consumir os dados de um ConfigMap sem mudanças no código para chamar a API? Escolha duas.
A) Como camadas adicionadas à imagem do contêiner
B) Como arquivos em um volume montado no Pod
C) Como variáveis de ambiente do contêiner
D) Como réplicas adicionais do próprio contêiner
E) Como parâmetros do kernel aplicados ao nó

## 50 (marque 2)
Quais vantagens os namespaces trazem a um cluster usado por várias equipes? Escolha duas.
A) Reservam nós físicos exclusivos para os Pods de cada equipe
B) Dão a cada equipe um plano de controle separado e isolado
C) Servem de escopo para aplicar cotas de recursos a cada equipe
D) Permitem que objetos do mesmo tipo repitam o nome em equipes diferentes
E) Bloqueiam por padrão todo o tráfego de rede entre as equipes

## 51 (marque 1)
Em um arquivo kubeconfig, o que é um contexto?
A) A combinação de um cluster, um usuário e, se quiser, um namespace
B) O histórico de comandos executados pelo usuário em cada cluster
C) O certificado que o servidor de API apresenta para provar quem é
D) O conjunto de permissões concedidas ao usuário dentro do cluster

## 52 (marque 1)
Um administrador tem os contextos `dev` e `prod` no mesmo kubeconfig. Qual comando faz os próximos comandos do kubectl usarem o cluster de desenvolvimento?
A) `kubectl create namespace dev`
B) `kubectl config use-context dev`
C) `kubectl get nodes --context=dev`
D) `kubectl config get-contexts dev`

## 53 (marque 1)
Sem sair do terminal, um administrador quer ver a documentação dos campos aceitos em `spec.strategy` de um Deployment. Qual comando usar?
A) `kubectl help deployment.spec.strategy`
B) `kubectl api-resources deployment.spec.strategy`
C) `kubectl describe deployment.spec.strategy`
D) `kubectl explain deployment.spec.strategy`

## 54 (marque 1)
Um administrador recebeu um cluster com várias extensões e quer descobrir quais tipos de recurso existem, seus nomes curtos e se pertencem a um namespace. Qual comando mostra isso?
A) `kubectl api-versions`
B) `kubectl api-resources`
C) `kubectl get all -A`
D) `kubectl cluster-info`

## 55 (marque 1)
Qual comando mostra, em uma lista, em que nó cada Pod está rodando e qual é o seu endereço IP?
A) `kubectl get nodes -o wide`
B) `kubectl logs pods --all-pods`
C) `kubectl get pods -o name`
D) `kubectl get pods -o wide`

## 56 (marque 1)
Um administrador quer um manifesto inicial de Deployment para editar, sem criar nada no cluster. Qual comando gera esse arquivo?
A) `kubectl create deployment web --image=nginx --dry-run=client -o yaml`
B) `kubectl create deployment web --image=nginx --replicas=0 -o yaml`
C) `kubectl apply deployment web --image=nginx --validate=strict`
D) `kubectl get deployment web --output=yaml --ignore-not-found`

## 57 (marque 1)
Antes de aplicar um manifesto alterado, a equipe quer ver exatamente o que mudaria em relação ao que está no cluster. Qual comando usar?
A) `kubectl describe -f app.yaml`
B) `kubectl get -f app.yaml`
C) `kubectl replace -f app.yaml`
D) `kubectl diff -f app.yaml`

## 58 (marque 1)
Um script de instalação aplica um Deployment e só pode continuar quando ele estiver disponível, falhando se isso levar mais de 2 minutos. Qual comando faz essa espera?
A) `kubectl get deployment web --watch --request-timeout=120s`
B) `kubectl logs deployment/web --follow --since=120s`
C) `kubectl describe deployment web --show-events=true`
D) `kubectl wait --for=condition=Available deployment/web --timeout=120s`

## 59 (marque 1)
Um pipeline e um administrador alteram o mesmo Deployment com `kubectl apply --server-side`. O segundo recebe um aviso de conflito no campo `replicas`. O que isso indica?
A) O etcd perdeu o quórum e recusou a gravação desse campo
B) Outro gerenciador é o dono desse campo e definiu outro valor
C) O campo `replicas` só pode ser alterado com `kubectl scale`
D) O cluster não aceita dois usuários ligados ao mesmo tempo

## 60 (marque 1)
Um monitor externo precisa saber se o servidor de API está pronto para atender requisições. O que consultar?
A) O arquivo kubeconfig do administrador
B) O objeto Lease de cada nó de trabalho
C) O endpoint `/metrics` do kube-proxy
D) O endpoint `/readyz` do servidor de API

## 61 (marque 1)
Um administrador quer que um nó pare de receber novos Pods, mas sem mexer nos que já estão rodando nele. Qual comando usar?
A) `kubectl delete node worker-1`
B) `kubectl cordon worker-1`
C) `kubectl uncordon worker-1`
D) `kubectl drain worker-1`

## 62 (marque 2)
Um nó será desligado para troca de memória. O que o comando `kubectl drain` faz com ele? Escolha duas.
A) Transfere os Pods em execução para outro nó, sem reiniciá-los
B) Marca o nó como não agendável, para que não receba novos Pods
C) Despeja os Pods do nó, respeitando os PodDisruptionBudgets
D) Desliga o sistema operacional do nó quando ele fica vazio
E) Remove do etcd o objeto Node para liberar o nome da máquina

## 63 (marque 1)
A manutenção de um nó drenado terminou, e a máquina já voltou como `Ready,SchedulingDisabled`. O que falta para ele receber novos Pods?
A) Aguardar, pois a marca expira quando o nó fica pronto
B) Executar `kubectl uncordon` para esse nó
C) Reiniciar o kube-scheduler do plano de controle
D) Executar `kubeadm join` de novo nesse nó

## 64 (marque 1)
O `kubectl drain` de um nó parou com um aviso sobre Pods gerenciados por DaemonSet. Qual é a forma correta de prosseguir?
A) Reduzir para zero as réplicas dos DaemonSets
B) Repetir o comando com `--grace-period=0`
C) Apagar os DaemonSets do cluster antes do drain
D) Repetir o comando com `--ignore-daemonsets`

## 65 (marque 1)
Um serviço com 3 réplicas precisa manter ao menos 2 disponíveis enquanto os administradores drenam nós. Qual objeto expressa essa regra?
A) PodDisruptionBudget com `minAvailable: 2`
B) LimitRange com mínimo de 2 Pods por nó
C) ResourceQuota com limite de 2 Pods no namespace
D) Deployment com `minReadySeconds: 2` na `spec`

## 66 (marque 1)
Um Pod avulso, sem controlador, está em um nó que será drenado. O `kubectl drain` se recusa a continuar. O que acontece se o administrador usar `--force`?
A) O Pod é apagado e não volta em nenhum outro nó
B) O Pod é apagado e o drain cria uma cópia em outro nó
C) O Pod é mantido, e o drain segue com os demais Pods
D) O Pod vira parte de um Deployment criado na hora

## 67 (marque 1)
Para que servem os objetos Lease do namespace `kube-node-lease`?
A) Reservar endereços IP para os Pods, como faz um DHCP
B) Limitar o tempo em que cada Pod pode usar um nó
C) Guardar as licenças de software instaladas nos nós
D) Registrar sinais de vida dos nós, renovados pelo kubelet

## 68 (marque 1)
Um nó perdeu a rede, e o plano de controle não recebe mais notícias do kubelet. Que valor a condição `Ready` desse nó passa a ter depois do período de tolerância?
A) `Unknown`
B) `False`
C) `Pending`
D) `True`

## 69 (marque 2)
Ao ler as condições no `kubectl describe node`, quais delas, com valor `True`, indicam um problema no nó? Escolha duas.
A) `PIDPressure`
B) `ContainersReady`
C) `Initialized`
D) `MemoryPressure`
E) `Ready`

## 70 (marque 1)
Um cluster será atualizado para a próxima versão secundária (minor). Qual componente deve ser atualizado primeiro?
A) kube-scheduler
B) kube-proxy
C) kubelet
D) kube-apiserver

## 71 (marque 1)
O servidor de API está na versão 1.37. Segundo a política de diferença de versões, qual versão do kubelet NÃO é aceita?
A) 1.38
B) 1.36
C) 1.37
D) 1.34

## 72 (marque 1)
O servidor de API de um cluster está na versão 1.37. Quais versões do kubectl têm suporte para administrá-lo?
A) Qualquer versão a partir da 1.37
B) Somente 1.37
C) 1.34, 1.35, 1.36 e 1.37
D) 1.36, 1.37 e 1.38

## 73 (marque 1)
Um cluster criado com kubeadm está na versão 1.35 e precisa chegar à 1.38. Qual é o caminho suportado para o plano de controle?
A) Ir direto à 1.38, começando pelos nós de trabalho
B) Ir direto à 1.38, desde que exista backup do etcd
C) Passar por 1.36 e 1.37 antes de chegar à 1.38
D) Passar por todas as versões de correção até a 1.38

## 74 (marque 1)
Uma equipe vai montar um cluster com kubeadm em três servidores. Qual sequência está correta?
A) `kubeadm init` no primeiro servidor e `kubeadm join` nos demais
B) `kubectl create node` para cada servidor, a partir do primeiro
C) `kubeadm join` no primeiro servidor e `kubeadm init` nos demais
D) `kubeadm init` nos três servidores, com o mesmo nome de cluster

## 75 (marque 1)
Semanas depois da criação do cluster com kubeadm, um novo nó não consegue ingressar porque o token impresso na instalação expirou. O que fazer?
A) Gerar outro com `kubeadm token create --print-join-command`
B) Usar `kubeadm join` sem token, pois o cluster já está ativo
C) Executar `kubeadm init` outra vez no nó do plano de controle
D) Copiar o `admin.conf` para o novo nó e reiniciar o kubelet dele

## 76 (marque 1)
Por que se recomenda um número ímpar de membros no etcd, como 3 em vez de 4?
A) Porque o etcd se recusa a iniciar com um número par de membros
B) Porque 4 membros toleram a mesma quantidade de falhas que 3
C) Porque cada membro atende a um componente do plano de controle
D) Porque o membro extra serve só para guardar cópias de segurança

## 77 (marque 1)
Em um cluster próprio, o administrador quer uma cópia que permita restaurar todos os objetos do Kubernetes após um desastre. O que ele deve copiar com regularidade?
A) O arquivo kubeconfig usado pelo administrador
B) A pasta de logs do kubelet em cada nó do cluster
C) Um snapshot do etcd, guardado fora do cluster
D) As imagens de contêiner em cache nos nós de trabalho

## 78 (marque 2)
Quais medidas aumentam a disponibilidade do plano de controle de um cluster administrado pela própria empresa? Escolha duas.
A) Aumentar as réplicas dos Deployments executados no cluster
B) Executar várias instâncias do kube-apiserver atrás de um balanceador
C) Colocar todos os componentes em uma só máquina mais potente
D) Criar mais namespaces para dividir a carga entre os componentes
E) Distribuir os membros do etcd por máquinas ou zonas diferentes

## 79 (marque 1)
Em um plano de controle com três instâncias do kube-controller-manager, por que elas não executam as mesmas correções em triplicidade?
A) O kubelet escolhe a cada minuto qual delas pode trabalhar
B) Uma instância é eleita líder, e as outras ficam em espera
C) Cada instância cuida de um terço dos namespaces do cluster
D) O kube-apiserver descarta as requisições que são repetidas

## 80 (marque 1)
Várias equipes dividem um cluster, e uma delas consumiu quase toda a CPU. Como limitar o total de CPU e memória que cada equipe pode solicitar no seu namespace?
A) Com um PodDisruptionBudget por equipe
B) Com um ResourceQuota em cada namespace
C) Com um LimitRange em cada namespace
D) Com um PriorityClass para cada equipe

## 81 (marque 1)
Muitos desenvolvedores esquecem de declarar requests e limits. O administrador quer que valores padrão sejam aplicados aos contêineres criados em um namespace. O que usar?
A) Um ConfigMap chamado `defaults` no mesmo namespace
B) Um LimitRange com valores `default` e `defaultRequest`
C) Um ResourceQuota com `requests.cpu` e `limits.cpu`
D) Um label `resources=default` aplicado ao namespace

## 82 (marque 2)
Um namespace já tem 10 Pods quando o administrador cria um ResourceQuota com `pods: 5`. Quais são os efeitos? Escolha duas.
A) Os 5 Pods mais antigos são apagados na hora
B) A criação de novos Pods passa a ser recusada
C) A cota é recusada por já estar ultrapassada
D) Os 10 Pods existentes continuam em execução
E) Os Pods excedentes passam a outro namespace

## 83 (marque 1)
Uma requisição de criação de Pod já foi autenticada e autorizada. Que etapa ainda pode alterá-la ou recusá-la antes da gravação no etcd?
A) O agendamento do Pod
B) O controle de admissão
C) A sonda de prontidão
D) A coleta de lixo

## 84 (marque 1)
Um administrador executou `kubectl delete namespace testes`. O que acontece com os Deployments, Services e Secrets que estavam nele?
A) Impedem a exclusão até serem apagados à mão
B) Ficam sem namespace até serem adotados
C) São movidos para o namespace `default`
D) São apagados junto com o namespace

## 85 (marque 1)
Um manifesto usa um recurso em `v1alpha1`. O que essa versão indica a quem planeja usá-lo em produção?
A) Que o recurso está na primeira correção de segurança da versão estável
B) Que o recurso é experimental e pode mudar ou sumir sem aviso
C) Que o recurso foi testado e vem habilitado por padrão nos clusters novos
D) Que o recurso é estável e será mantido em toda a versão 1 do Kubernetes

## 86 (marque 1)
Antes de atualizar o cluster, a equipe descobriu que alguns manifestos usam uma versão beta de API que deixará de ser servida na nova versão. O que fazer?
A) Apagar todos os objetos criados com a versão beta da API
B) Atualizar assim mesmo, pois os arquivos são convertidos sozinhos
C) Migrar os manifestos para a versão da API que a substitui
D) Trocar o `apiVersion` de todos os arquivos por `v1`

## 87 (marque 1)
Segundo a política do projeto Kubernetes, por quantas versões secundárias (minor) mais recentes são mantidos ramos de lançamento com correções?
A) Todas
B) Três
C) Uma
D) Seis

## 88 (marque 1)
Uma empresa pequena quer usar Kubernetes sem administrar o etcd nem o servidor de API. O que um serviço gerenciado, como EKS, GKE ou AKS, muda para ela?
A) O provedor opera o plano de controle; a empresa cuida das suas cargas
B) O provedor troca a API do Kubernetes por uma API própria e mais simples
C) O provedor elimina os nós, pois os contêineres rodam no plano de controle
D) O provedor opera as aplicações; a empresa cuida do plano de controle

## 89 (marque 2)
Uma estudante quer criar um cluster Kubernetes no próprio notebook, para aprender e descartar depois. Quais ferramentas atendem a isso? Escolha duas.
A) kind
B) etcdctl
C) kubectl
D) CoreDNS
E) minikube

## 90 (marque 1)
Ao entrar em um cluster criado com kubeadm, o kubelet de uma nova máquina faz o próprio registro. O que isso cria na API?
A) Um objeto Namespace com o nome da máquina
B) Um objeto Pod que contém o sistema da máquina
C) Um objeto Node que representa a máquina
D) Um objeto Deployment com uma réplica por CPU

## 91 (marque 1)
Ao escolher o nó de um Pod, o kube-scheduler trabalha em duas etapas principais. Quais são elas, na ordem?
A) Pontuação de todos os nós e, depois, filtragem
B) Download da imagem e, depois, início do contêiner
C) Filtragem dos nós viáveis e, depois, pontuação
D) Autenticação do Pod e, depois, autorização no nó

## 92 (marque 1)
O kube-scheduler decidiu em qual nó um Pod vai rodar. Como essa decisão chega ao nó?
A) O scheduler abre uma conexão SSH com o nó e executa o comando que cria o contêiner
B) O scheduler registra o vínculo na API, e o kubelet do nó percebe o Pod atribuído
C) O scheduler envia a imagem ao kube-proxy, que inicia o contêiner naquele nó
D) O scheduler grava o Pod direto no etcd, e o etcd avisa o runtime de contêiner

## 93 (marque 1)
Um nó mostra uso real de CPU de 10%, mas o scheduler o descarta por CPU insuficiente para um novo Pod. O que explica isso?
A) O scheduler soma os limits dos Pods e ignora os requests
B) O uso real só é lido pelo scheduler uma vez por dia
C) O kubelet precisa reiniciar para liberar a CPU ociosa
D) Os requests dos Pods já alocados somam quase toda a CPU do nó

## 94 (marque 1)
Alguns nós têm o rótulo `disco=ssd`. Qual é a forma mais simples de garantir que um Pod só rode neles?
A) Declarar uma toleration com a chave `disco` e o valor `ssd`
B) Adicionar o rótulo `disco: ssd` aos metadados do próprio Pod
C) Definir `nodeSelector` com `disco: ssd` na especificação do Pod
D) Criar um Service com seletor `disco: ssd` na frente do Pod

## 95 (marque 1)
Uma equipe quer aceitar nós cuja zona seja `a` OU `b`, regra que o `nodeSelector` não expressa. Qual recurso atende?
A) Dois campos `nodeSelector` no mesmo Pod, um por zona
B) Afinidade de nó com o operador `In` e os dois valores
C) Um taint `NoSchedule` aplicado aos nós das zonas `a` e `b`
D) Um PriorityClass com as duas zonas em sua descrição

## 96 (marque 1)
Um Pod deveria ir para nós com GPU mais nova quando houver, mas pode rodar em outros se não houver. Qual regra de afinidade de nó usar?
A) `nodeName` com o nome do nó de GPU mais nova
B) `requiredDuringSchedulingIgnoredDuringExecution`
C) `nodeSelector` com o rótulo do modelo da GPU
D) `preferredDuringSchedulingIgnoredDuringExecution`

## 97 (marque 1)
Um Pod foi agendado com `requiredDuringSchedulingIgnoredDuringExecution`. Depois, o rótulo exigido foi removido do nó. O que acontece com o Pod?
A) É migrado ao vivo para outro nó
B) É despejado do nó imediatamente
C) Volta ao estado `Pending` no mesmo nó
D) Continua em execução no mesmo nó

## 98 (marque 1)
Um administrador aplica um taint com efeito `NoSchedule` em um nó que já executa Pods sem toleration. Qual é o resultado?
A) Novos Pods sem toleration são barrados, e os atuais permanecem
B) O nó é removido do cluster até que o taint seja retirado
C) Novos Pods entram no nó apenas se não houver outro disponível
D) Todos os Pods sem toleration são despejados do nó na mesma hora

## 99 (marque 1)
Um nó vai passar por investigação e precisa expulsar os Pods que não toleram essa condição, além de barrar novos. Qual efeito de taint usar?
A) `PreferNoSchedule`
B) `IfNotPresent`
C) `NoSchedule`
D) `NoExecute`

## 100 (marque 1)
Qual é o efeito de um taint `PreferNoSchedule` em um nó?
A) O kubelet encerra os Pods do nó com a menor prioridade
B) O scheduler tenta evitar o nó, mas pode usá-lo se for preciso
C) O nó passa a receber só Pods criados por um DaemonSet
D) O scheduler nunca usa o nó, mesmo para Pods com a toleration

## 101 (marque 2)
Um grupo de nós com GPU deve receber somente as cargas de IA, e essas cargas devem rodar somente nesse grupo. Quais duas configurações, juntas, garantem isso? Escolha duas.
A) Afinidade de nó obrigatória, nos Pods de IA, para o rótulo dos nós de GPU
B) Toleration nos Pods de IA, sem aplicar taint algum nos nós de GPU
C) PriorityClass alta nos Pods de IA, sem regras adicionais para os nós
D) Service do tipo NodePort apontando para as portas dos nós de GPU
E) Taint nos nós de GPU, com a toleration correspondente nos Pods de IA

## 102 (marque 1)
Um Pod tem uma toleration para o taint de um nó dedicado, mas foi agendado em um nó comum. Por quê?
A) A toleration só passa a valer depois de reiniciar o scheduler
B) A toleration só funciona em Pods criados por um StatefulSet
C) A toleration permite usar o nó com taint, mas não obriga
D) A toleration deveria estar no nó, e o taint deveria estar no Pod

## 103 (marque 1)
Um nó recebe um taint `NoExecute`. Um Pod o tolera com `tolerationSeconds: 120`. O que acontece se o taint permanecer?
A) O Pod fica no nó sem prazo, pois a toleration está presente
B) O Pod recebe 120 segundos para concluir o desligamento
C) O Pod é despejado agora e pode voltar em 120 segundos
D) O Pod fica no nó por mais 120 segundos e é despejado

## 104 (marque 1)
Um nó ficou inacessível. Os Pods de um Deployment, sem tolerations declaradas pela equipe, só foram despejados cerca de cinco minutos depois. Qual é a explicação?
A) Os Pods recebem por padrão tolerations de 300 segundos para nós fora do ar
B) O scheduler aguarda cinco minutos antes de criar qualquer Pod substituto
C) O Deployment consulta a lista de nós do cluster uma vez a cada cinco minutos
D) O etcd mantém os dados do nó em cache e só os atualiza após cinco minutos

## 105 (marque 1)
Três réplicas de uma aplicação caíram juntas porque estavam no mesmo nó. Qual regra impede que duas réplicas dividam um nó?
A) Antiafinidade entre Pods, obrigatória, com `topologyKey` do hostname
B) Afinidade de nó, obrigatória, para um rótulo presente em todos os nós
C) Afinidade entre Pods, obrigatória, com `topologyKey` do hostname
D) Toleration, em todas as réplicas, para o taint do nó que falhou

## 106 (marque 1)
Um servidor web faz muitas chamadas a um cache e deve ficar na mesma zona que ele para reduzir a latência. Qual recurso expressa essa relação?
A) Classe de prioridade usando o mesmo valor nos dois Deployments
B) Afinidade entre Pods (`podAffinity`) usando a zona como topologia
C) Restrição de distribuição usando `maxSkew` igual a 1 entre as zonas
D) Afinidade de nó (`nodeAffinity`) usando o rótulo do Pod de cache

## 107 (marque 1)
Em regras de afinidade entre Pods, o que o campo `topologyKey` define?
A) O rótulo de nó que delimita o domínio, como host ou zona
B) O nome da rede em que os Pods vão se comunicar
C) A ordem em que os nós da zona serão preenchidos
D) O rótulo de Pod que identifica as réplicas da aplicação

## 108 (marque 1)
Um Deployment com 9 réplicas deve ficar distribuído por igual entre 3 zonas, com diferença máxima de um Pod. Qual recurso foi feito para isso?
A) `podAntiAffinity` obrigatória por zona
B) `topologySpreadConstraints` com `maxSkew: 1`
C) `PodDisruptionBudget` com `maxUnavailable: 1`
D) `nodeSelector` com o rótulo de uma das zonas

## 109 (marque 1)
Em uma restrição de distribuição por topologia, a equipe prefere equilíbrio, mas não aceita Pods pendentes por causa dela. Qual valor usar em `whenUnsatisfiable`?
A) `DoNotSchedule`
B) `Never`
C) `ScheduleAnyway`
D) `PreferNoSchedule`

## 110 (marque 1)
O que acontece quando um Pod é criado com o campo `spec.nodeName` já preenchido?
A) O scheduler ignora o Pod, e o kubelet daquele nó tenta executá-lo
B) O scheduler dá ao nó a maior nota, mas ainda avalia os outros nós
C) O Pod é agendado em outro nó se o indicado não tiver recursos
D) O Pod é recusado pela API, pois o campo só pode ser lido

## 111 (marque 1)
Uma equipe instalou um segundo scheduler, chamado `meu-scheduler`, ao lado do padrão. Como fazer um Pod específico ser tratado por ele?
A) Informar `schedulerName: meu-scheduler` na especificação do Pod
B) Criar o Pod em um namespace que se chame `meu-scheduler`
C) Remover o kube-scheduler padrão antes de criar o novo Pod
D) Adicionar o rótulo `scheduler=meu-scheduler` a todos os nós

## 112 (marque 1)
O cluster está cheio, e um Pod de pagamentos precisa rodar mesmo que Pods menos importantes sejam removidos. Qual recurso permite isso?
A) Um PriorityClass de valor alto associado ao Pod
B) Um ResourceQuota maior no namespace do Pod
C) Um HorizontalPodAutoscaler ligado ao Deployment
D) Um valor de `limits` de CPU mais alto no Pod

## 113 (marque 1)
Jobs de análise devem passar à frente na fila de agendamento, mas nunca remover Pods em execução. Como configurar o PriorityClass?
A) Valor alto e `preemptionPolicy: PreemptLowerPriority`
B) Valor zero e `globalDefault: true`
C) Valor alto e `preemptionPolicy: Never`
D) Valor negativo e `preemptionPolicy: Never`

## 114 (marque 1)
Nenhum PriorityClass do cluster está marcado como `globalDefault`. Qual é a prioridade de um Pod comum que não informa `priorityClassName`?
A) Zero
B) A média das classes existentes
C) Nenhuma, e o Pod é recusado
D) A mais alta do cluster

## 115 (marque 1)
Um Pod tem uma toleration com `operator: Exists`, sem `key` e sem `effect`. Quais taints ele tolera?
A) Só os que o próprio Kubernetes aplica
B) Só os que têm o efeito `NoSchedule`
C) Todos, com qualquer chave, valor e efeito
D) Nenhum, pois a chave não foi informada

## 116 (marque 1)
Um DaemonSet de monitoramento roda em todos os nós de trabalho, mas não nos nós do plano de controle criados com kubeadm. Qual ajuste resolve?
A) Aumentar os requests de CPU dos Pods de monitoramento
B) Definir `restartPolicy: Always` no template do DaemonSet
C) Incluir uma toleration para o taint do plano de controle
D) Trocar o DaemonSet por um Deployment com mais réplicas

## 117 (marque 2)
Quais duas afirmações sobre Pods estáticos (static Pods) estão corretas? Escolha duas.
A) São criados pelo kubelet a partir de manifestos no próprio nó
B) Não passam pelo kube-scheduler, pois já pertencem a um nó
C) São removidos de vez com `kubectl delete pod` a partir de qualquer nó
D) São geridos por um Deployment que reside no namespace `kube-system`
E) São distribuídos pelo kube-scheduler entre os nós com mais CPU livre

## 118 (marque 1)
Um sistema externo precisa aprovar a cota antes que certos Pods sejam considerados pelo scheduler. Os Pods já existem na API. Qual campo os mantém em espera?
A) `startupProbe`
B) `tolerationSeconds`
C) `schedulingGates`
D) `readinessGates`

## 119 (marque 1)
No `kubectl describe node`, o que significa o valor `Allocatable`, em comparação com `Capacity`?
A) O que sobra para Pods depois das reservas do sistema
B) O que o nó teria se recebesse mais memória e CPU
C) O que está livre no nó neste exato momento
D) O que os Pods do nó já reservaram por meio de requests

## 120 (marque 1)
Depois da entrada de nós novos, os Pods antigos continuam concentrados nos nós originais. Qual afirmação descreve corretamente o kube-scheduler padrão nessa situação?
A) Ele não redistribui Pods em execução; só atua em Pods sem nó
B) Ele migra os Pods aos poucos, sempre fora do horário de pico
C) Ele redistribui apenas os Pods que não têm limits definidos
D) Ele redistribui os Pods assim que o nó novo fica `Ready`

## 121 (marque 1)
Um Pod define `nodeSelector` com `disco: ssd` e também uma afinidade de nó obrigatória para a zona `a`. Em quais nós ele pode rodar?
A) Nos que têm disco SSD ou estão na zona `a`
B) Nos que têm disco SSD e estão na zona `a`
C) Só nos da zona `a`, pois a afinidade substitui o `nodeSelector`
D) Em nenhum, pois os dois campos não podem coexistir

## 122 (marque 2)
Quais duas afirmações descrevem como a afinidade de nó obrigatória combina suas condições? Escolha duas.
A) Várias expressões em um mesmo `matchExpressions` são combinadas com E
B) Várias expressões em um mesmo `matchExpressions` são combinadas com OU
C) Só a primeira expressão é avaliada, e as demais servem de desempate
D) Vários itens em `nodeSelectorTerms` são combinados com E
E) Vários itens em `nodeSelectorTerms` são combinados com OU

## 123 (marque 1)
Um Pod tem duas regras `preferred` de afinidade de nó: SSD com `weight` 80 e zona `a` com `weight` 20. Para que serve o `weight`?
A) Definir a porcentagem de réplicas que vai para cada tipo de nó
B) Reservar para o Pod uma parte da CPU do nó escolhido
C) Eliminar, na filtragem, os nós que não somam 100 pontos
D) Somar pontos ao nó que atende à regra, na fase de pontuação

## 124 (marque 1)
Um cluster usa o device plugin da NVIDIA. Como um contêiner pede uma GPU, de modo que o scheduler só escolha nós com GPU livre?
A) Declarando `nvidia.com/gpu: 1` em `resources.limits`
B) Declarando `cpu: 1` com a anotação `gpu=true` no Pod
C) Montando o diretório `/dev` do nó como um volume do Pod
D) Criando um Service chamado `nvidia` no mesmo namespace

## 125 (marque 1)
Na Alocação Dinâmica de Recursos (DRA), qual objeto representa o pedido de um dispositivo, como uma GPU, feito para uma carga?
A) ResourceClaim
B) ResourceSlice
C) ResourceQuota
D) DeviceClass

## 126 (marque 2)
O kube-scheduler de um cluster parou, mas os demais componentes seguem normais. Quais dois comportamentos são esperados? Escolha duas.
A) Pods novos, sem nó definido, permanecem em `Pending`
B) Pods que já estão em execução continuam funcionando
C) Pods novos são distribuídos em rodízio pelo kube-proxy
D) Pods em execução são encerrados por falta de supervisão
E) Pods com falha no contêiner deixam de ser reiniciados

## 127 (marque 1)
O disco de um nó ficou quase cheio, e a condição `DiskPressure` passou a verdadeira. Como o Kubernetes evita novos Pods ali?
A) Aplicando ao nó um taint correspondente com `NoSchedule`
B) Apagando o objeto Node até que o disco tenha espaço
C) Mudando para `Never` a política de imagem de todos os Pods
D) Reduzindo a zero os requests dos Pods que estão no nó

## 128 (marque 1)
Um Pod tem dois contêineres de aplicação, cada um pedindo 1 CPU. Há dois nós, cada um com 1,5 CPU livre. O que acontece?
A) O Pod fica `Pending`, pois precisa de 2 CPUs em um só nó
B) O Pod roda com um contêiner em cada um dos dois nós
C) O Pod roda em um nó, com os requests reduzidos a 0,75
D) O Pod roda em um nó, com só um dos contêineres iniciado

## 129 (marque 1)
Um Pod tem um init container comum que pede 2 GiB de memória e um contêiner de aplicação que pede 1 GiB. Quanta memória o scheduler considera?
A) 2 GiB
B) 1 GiB
C) 3 GiB
D) 1,5 GiB

## 130 (marque 1)
Um evento mostra `1 node(s) had untolerated taint {dedicado: lab}`. O nó não é mais dedicado. Qual comando corrige a causa?
A) `kubectl label nodes no1 dedicado-`
B) `kubectl taint nodes no1 dedicado=lab:NoSchedule`
C) `kubectl uncordon no1`
D) `kubectl taint nodes no1 dedicado:NoSchedule-`

## 131 (marque 1)
Um cluster mistura nós amd64 e arm64, e uma imagem existe só para amd64. Qual rótulo padrão de nó usar para agendar o Pod corretamente?
A) `kubernetes.io/hostname`
B) `topology.kubernetes.io/region`
C) `kubernetes.io/os`
D) `kubernetes.io/arch`

## 132 (marque 1)
O kube-scheduler organiza suas verificações e notas em plugins, ligados a pontos de extensão. Como se chama essa arquitetura?
A) Admission Control
B) Container Runtime Interface
C) Operator Framework
D) Scheduling Framework

## 133 (marque 2)
Um Pod está em `Pending` e sem nó atribuído. Quais duas causas explicam essa situação? Escolha duas.
A) Nenhum nó tem o rótulo exigido no `nodeSelector` do Pod
B) Nenhum nó tem memória alocável livre para os requests do Pod
C) O contêiner ultrapassa o limite de memória e é encerrado
D) A `readinessProbe` do contêiner falha em todas as verificações
E) O processo principal do contêiner termina com erro logo ao iniciar

## 134 (marque 1)
Um administrador cria hoje um PriorityClass com `globalDefault: true` e valor 1000. Quais Pods sem classe definida passam a ter essa prioridade?
A) Todos, inclusive os que já estão em execução
B) Somente os criados a partir de agora
C) Somente os do namespace `default`
D) Somente os que estão na fila de agendamento

## 135 (marque 1)
Um nó está quase sem memória, e Pods são encerrados com o motivo `Evicted`, mesmo sem nenhum Pod novo no cluster. Qual componente tomou essa decisão?
A) O controlador do Deployment, por nova versão
B) O kube-proxy, por excesso de conexões
C) O kube-scheduler, por preempção de Pods
D) O kubelet do nó, por pressão de recursos

## 136 (marque 1)
Qual é a principal diferença de arquitetura entre contêineres Linux comuns e máquinas virtuais?
A) Contêineres compartilham o kernel do host; cada VM tem o seu
B) Contêineres exigem um hipervisor; as VMs rodam direto no kernel
C) Contêineres emulam o hardware; as VMs usam o hardware sem camadas
D) Contêineres guardam dados para sempre; as VMs perdem dados ao parar

## 137 (marque 1)
Um processo em um contêiner enxerga só os próprios processos e a própria interface de rede. Qual recurso do kernel Linux cria essa visão isolada?
A) Módulos do kernel
B) Control groups (cgroups)
C) Namespaces do Kubernetes
D) Namespaces do kernel

## 138 (marque 1)
Quando um contêiner tem limite de memória e de CPU, qual recurso do kernel Linux aplica esses limites?
A) cgroups
B) namespaces
C) seccomp
D) overlayfs

## 139 (marque 1)
Qual é a relação entre uma imagem de contêiner e um contêiner?
A) O contêiner é uma instância em execução criada a partir da imagem
B) O contêiner é um arquivo compactado que guarda várias imagens
C) A imagem é uma cópia da memória de um contêiner em execução
D) A imagem é o processo, e o contêiner é o seu arquivo de configuração

## 140 (marque 1)
Dez contêineres da mesma imagem de 500 MB rodam em um host, e o disco usado fica perto de 500 MB, não de 5 GB. Por quê?
A) O runtime mantém os arquivos da imagem só na memória do host
B) O registry envia os arquivos sob demanda a cada leitura feita
C) As camadas da imagem são somente leitura e compartilhadas entre eles
D) Os contêineres além do primeiro são links para o processo original

## 141 (marque 1)
Uma aplicação grava relatórios em `/tmp/relatorios`, sem volume. O contêiner falha, e o kubelet o recria no mesmo Pod. O que acontece com os relatórios?
A) São mantidos, pois `/tmp` é sempre um volume do nó
B) São perdidos, pois estavam na camada de escrita do contêiner
C) São mantidos, pois o Pod continua sendo exatamente o mesmo
D) São incluídos na imagem e aparecem no novo contêiner

## 142 (marque 2)
A Open Container Initiative (OCI) mantém padrões abertos para contêineres. Quais dois itens são especificações da OCI? Escolha duas.
A) O formato de manifestos de Deployment e Service (Workload Specification)
B) O formato das imagens de contêiner (Image Specification)
C) A comunicação entre kubelet e runtime (Container Runtime Interface)
D) A configuração de rede dos Pods (Container Network Interface)
E) A execução de contêineres a partir de um bundle (Runtime Specification)

## 143 (marque 1)
Qual interface permite que o kubelet trabalhe com diferentes runtimes, como containerd e CRI-O, sem ser recompilado?
A) CRI
B) CNI
C) CRD
D) CSI

## 144 (marque 1)
O dockershim foi removido no Kubernetes 1.24. O que isso significa para imagens criadas com `docker build`?
A) Continuam funcionando, pois seguem o padrão OCI
B) Precisam ser recriadas com uma ferramenta do Kubernetes
C) Só rodam em nós que mantenham o Docker Engine instalado
D) Precisam ser convertidas em imagens de máquina virtual

## 145 (marque 1)
Em um nó com containerd, qual é o papel do `runc`?
A) Escolher em qual nó do cluster o contêiner vai rodar
B) Baixar as imagens e gerenciar o armazenamento delas
C) Criar o contêiner no kernel, com namespaces e cgroups
D) Oferecer ao kubelet o serviço gRPC da interface CRI

## 146 (marque 1)
Um nó usa containerd e não tem Docker. Qual ferramenta de linha de comando, compatível com a CRI, lista os contêineres diretamente no nó?
A) `kubeadm`
B) `crictl`
C) `helm`
D) `etcdctl`

## 147 (marque 1)
Um cluster oferece o runtime comum e outro com isolamento reforçado. Como um Pod escolhe o segundo?
A) Com `runtimeClassName`, que aponta para um RuntimeClass
B) Com `priorityClassName`, que aponta para o isolamento desejado
C) Com `schedulerName`, que aponta para o runtime desejado
D) Com `imagePullPolicy`, que aponta para o runtime que baixa a imagem

## 148 (marque 2)
Uma plataforma executa código de clientes desconhecidos e quer isolamento mais forte que o do runtime comum. Quais dois projetos oferecem isso? Escolha duas.
A) Buildah
B) Kata Containers
C) gVisor
D) runc
E) Harbor

## 149 (marque 1)
Ao preparar nós Linux com systemd, que cuidado tomar com o driver de cgroup?
A) Usar `systemd` no kubelet e `cgroupfs` no runtime, para dividir a carga
B) Usar o mesmo driver no kubelet e no runtime, de preferência `systemd`
C) Usar um driver diferente em cada nó, para isolar melhor as falhas
D) Desativar os cgroups no kernel, pois o kubelet já aplica os limites

## 150 (marque 1)
Uma equipe tem uma aplicação em contêiner Windows e um cluster só com nós Linux. O que é necessário para executá-la no cluster?
A) Trocar o plano de controle inteiro para Windows Server
B) Adicionar nós Windows e direcionar o Pod para eles
C) Adicionar o rótulo `kubernetes.io/os=windows` a um nó Linux
D) Definir `imagePullPolicy: Always` para obter a versão Linux

## 151 (marque 1)
Um Pod é criado com a imagem `loja/api:2.3`, sem `imagePullPolicy`. O nó já tem essa imagem armazenada. O que o kubelet faz?
A) Usa a imagem local, pois a política padrão nesse caso é `IfNotPresent`
B) Consulta o registry, pois a política padrão nesse caso é `Always`
C) Recusa o Pod, pois a política de imagem é um campo obrigatório
D) Falha ao iniciar, pois a política padrão nesse caso é `Never`

## 152 (marque 2)
Sem declarar `imagePullPolicy`, em quais dois casos o Kubernetes define a política como `Always` na criação do Pod? Escolha duas.
A) A imagem vem de um registry privado, com a tag `2.3`
B) A imagem é informada como `loja/api`, sem tag
C) A imagem é informada como `loja/api:latest`
D) A imagem é informada por digest, com `@sha256:`
E) A imagem é informada como `loja/api:2.3`

## 153 (marque 1)
Uma equipe evita `imagePullPolicy: Always` por achar que a imagem inteira é baixada a cada início do contêiner. O que acontece de fato?
A) A imagem local é usada sem consulta, até que alguém a apague
B) O registry é consultado, e só as camadas ausentes no nó são baixadas
C) O registry é consultado uma vez por dia, e a imagem inteira é baixada
D) A imagem inteira é baixada de novo, mesmo que nada tenha mudado

## 154 (marque 1)
Como uma única referência, como `nginx:1.27`, funciona tanto em nós amd64 quanto em nós arm64?
A) A tag aponta para um índice que lista uma imagem por plataforma
B) A imagem traz um emulador que traduz as instruções do processador
C) O registry converte os binários no momento de cada download
D) O kubelet recompila os binários da imagem ao chegar no nó

## 155 (marque 1)
Um Pod precisa baixar uma imagem de um registry privado que exige usuário e senha. Qual é a forma nativa de fornecer a credencial no Pod?
A) Criar um ConfigMap com a senha e montá-lo em um volume
B) Escrever usuário e senha antes do nome, no campo `image`
C) Definir usuário e senha em variáveis de ambiente do contêiner
D) Criar um Secret de registry e citá-lo em `imagePullSecrets`

## 156 (marque 1)
Com a configuração usual do runtime, a que imagem o nome curto `nginx` se refere em um Pod?
A) `docker.io/library/nginx:latest`
B) `quay.io/library/nginx:latest`
C) `localhost/nginx:latest`
D) `registry.k8s.io/nginx:stable`

## 157 (marque 1)
Uma imagem de aplicação Go ficou com 900 MB porque leva junto o compilador. Qual técnica de Dockerfile resolve isso de forma direta?
A) Uma instrução `RUN` no fim, apagando o compilador já instalado
B) Build em vários estágios, copiando só o binário para o estágio final
C) Uma instrução `EXPOSE` com a porta do binário, no início do arquivo
D) Uma tag diferente para o build e outra para a imagem publicada

## 158 (marque 1)
Um Dockerfile copia todo o código e depois instala as dependências. Cada mudança no código refaz a instalação. Como acelerar o build?
A) Copiar antes só o arquivo de dependências e instalá-las, e depois o código
B) Juntar a cópia e a instalação em uma única instrução ao fim do arquivo
C) Trocar a instrução `COPY` por `ADD` para copiar o código mais rápido
D) Construir com a opção `--no-cache` para evitar camadas desatualizadas

## 159 (marque 1)
Um Dockerfile copia um arquivo de 300 MB em uma instrução e o apaga com `RUN rm` na instrução seguinte. Qual é o efeito no tamanho da imagem?
A) Não muda, pois arquivos copiados nunca contam no tamanho
B) Diminui 300 MB, pois a camada anterior é reescrita sem o arquivo
C) Continua incluindo os 300 MB, guardados na camada anterior
D) Dobra para 600 MB, pois a remoção faz outra cópia do arquivo

## 160 (marque 1)
O build de uma imagem envia a pasta `.git` e arquivos locais ao construtor, e parte deles acaba na imagem. Como evitar isso?
A) Marcar esses arquivos como ocultos no sistema
B) Listar esses caminhos em instruções `VOLUME`
C) Listar esses caminhos em um arquivo `.dockerignore`
D) Usar `imagePullPolicy: Never` no manifesto do Pod

## 161 (marque 1)
Em um manifesto de Pod, a que instruções do Dockerfile correspondem os campos `command` e `args`?
A) `command` substitui `RUN`, e `args` substitui `ARG`
B) `command` substitui `SHELL`, e `args` substitui `ENV`
C) `command` substitui `ENTRYPOINT`, e `args` substitui `CMD`
D) `command` substitui `CMD`, e `args` substitui `ENTRYPOINT`

## 162 (marque 1)
Uma imagem tem `ENTRYPOINT ["ping"]` e `CMD ["localhost"]`. O Pod define só `args: ["example.com"]`. O que é executado?
A) `ping localhost`
B) `ping localhost example.com`
C) `ping example.com`
D) `example.com`

## 163 (marque 1)
Um contêiner com `ENTRYPOINT python app.py` (forma de shell) não recebe o SIGTERM e só para depois do prazo. Qual ajuste no Dockerfile resolve?
A) Trocar por `CMD python app.py`, mantendo a forma de shell
B) Trocar por `RUN python app.py`, executado no build
C) Usar a forma exec: `ENTRYPOINT ["python", "app.py"]`
D) Acrescentar `EXPOSE 15`, o número do sinal SIGTERM

## 164 (marque 1)
Um Dockerfile contém `EXPOSE 8080`. O que essa instrução faz por si só?
A) Documenta a porta que a aplicação pretende usar
B) Cria um Service na porta 8080 no Kubernetes
C) Faz a aplicação escutar na porta 8080
D) Abre a porta 8080 no firewall do host

## 165 (marque 2)
Uma equipe trocou uma imagem base completa por uma mínima (distroless). Quais dois benefícios são esperados? Escolha duas.
A) Download mais rápido da imagem em nós novos
B) Dados gravados que persistem após a recriação
C) Mais ferramentas para diagnóstico no contêiner
D) Menos pacotes que possam conter vulnerabilidades
E) Kernel próprio e isolado para cada contêiner

## 166 (marque 2)
Um pipeline precisa construir imagens a partir de Dockerfiles sem depender do daemon do Docker Engine. Quais duas ferramentas servem? Escolha duas.
A) Podman
B) crictl
C) CRI-O
D) containerd
E) Buildah

## 167 (marque 1)
Ao listar processos em um nó Linux, aparece um contêiner `pause` para cada Pod. Para que ele serve?
A) Manter os namespaces do Pod, como o de rede, para os outros contêineres
B) Guardar uma cópia das imagens do Pod para acelerar o próximo início
C) Suspender os contêineres do Pod quando não houver requisições de usuários
D) Reiniciar os contêineres do Pod que falham nas sondas de integridade

## 168 (marque 1)
Qual é a função de um registry, como Harbor ou Docker Hub, no fluxo de trabalho com contêineres?
A) Armazenar e distribuir imagens para quem vai executá-las
B) Executar as imagens e repartir a carga entre os nós
C) Guardar o código-fonte e o histórico de cada alteração
D) Guardar o estado do cluster e a configuração dos objetos

## 169 (marque 1)
O disco de um nó vai se enchendo de imagens antigas que nenhum contêiner usa. Como o Kubernetes trata isso por padrão?
A) O registry apaga as imagens do nó quando sai uma versão mais nova
B) O kubelet remove imagens sem uso quando o disco passa de um limite
C) O kube-scheduler move as imagens para um nó com mais espaço livre
D) Nada é feito, e a limpeza depende sempre de um administrador

## 170 (marque 1)
Em uma rede isolada, as imagens são carregadas nos nós com antecedência, e o kubelet jamais deve tentar baixá-las. Qual política usar?
A) `Always`
B) `Never`
C) `IfNotPresent`
D) `OnFailure`

## 171 (marque 1)
Um cluster atual (1.35 ou superior) permite aumentar a CPU de um contêiner em execução sem recriar o Pod. Como se chama esse recurso?
A) Preempção de Pods por prioridade (preemption)
B) Escalonamento horizontal de Pods (HPA)
C) Atualização gradual do Deployment (rolling update)
D) Redimensionamento de Pod no local (in-place resize)

## 172 (marque 1)
Um hook `postStart` grava um arquivo que o processo principal do contêiner lê ao iniciar. Às vezes o arquivo não existe. Por quê?
A) O hook roda sem garantia de terminar antes do processo principal
B) O hook roda somente no primeiro Pod criado pelo Deployment
C) O hook roda só quando o contêiner é encerrado pelo kubelet
D) O hook roda em outro nó e depende da velocidade da rede do cluster

## 173 (marque 1)
Um contêiner auxiliar precisa ver os processos do contêiner principal do mesmo Pod e enviar sinais a eles. Qual campo do Pod permite isso?
A) `enableServiceLinks: true`
B) `shareProcessNamespace: true`
C) `hostNetwork: true`
D) `automountServiceAccountToken: true`

## 174 (marque 1)
Em um Dockerfile, qual é a diferença entre `ARG` e `ENV`?
A) `ARG` guarda senhas cifradas; `ENV` guarda valores em texto claro
B) `ARG` define argumentos do `CMD`; `ENV`, os do `ENTRYPOINT`
C) `ARG` vale no contêiner em execução; `ENV`, só durante o build
D) `ARG` vale durante o build; `ENV` também fica no contêiner

## 175 (marque 2)
Quais duas instruções de Dockerfile acrescentam à imagem uma camada com arquivos? Escolha duas.
A) `EXPOSE`
B) `RUN`
C) `CMD`
D) `LABEL`
E) `COPY`

## 176 (marque 2)
Quais duas vantagens explicam a adoção de contêineres no lugar de instalar aplicações direto no servidor? Escolha duas.
A) A aplicação fica imune a falhas de segurança do kernel do servidor
B) Os dados gravados no contêiner são copiados para os outros servidores
C) A aplicação leva suas dependências e roda igual em ambientes diferentes
D) Versões diferentes de uma biblioteca convivem no mesmo servidor
E) A aplicação ganha alta disponibilidade sem precisar de réplicas

## 177 (marque 1)
Alguém corrigiu um arquivo com `kubectl exec` em um contêiner de produção, e a correção sumiu depois. Qual prática evita o problema?
A) Corrigir na origem, gerar uma nova imagem e implantá-la
B) Desativar o reinício dos contêineres para preservar a correção
C) Repetir o `kubectl exec` em cada réplica sempre que houver reinício
D) Aumentar o limite de memória para que o arquivo continue em cache

## 178 (marque 1)
O que acontece quando um contêiner em um nó Linux tenta usar mais CPU do que o seu `limits.cpu`?
A) Ele é encerrado, e o motivo registrado no Pod é `OOMKilled`
B) Ele fica mais lento, pois o kernel restringe o seu tempo de CPU
C) Ele é movido para outro nó que tenha mais CPU disponível
D) Ele usa a CPU extra enquanto houver sobra no nó escolhido

## 179 (marque 1)
Uma imagem tem uma instrução `HEALTHCHECK` no Dockerfile. O que o Kubernetes faz com ela ao executar a imagem em um Pod?
A) Ignora; a verificação deve ser declarada como sonda no Pod
B) Recusa a imagem, pois a instrução não é aceita no cluster
C) Converte em uma `livenessProbe` com o mesmo comando
D) Executa e retira o Pod dos Services quando ela falha

## 180 (marque 1)
Um administrador quer saber se um nó Linux usa cgroup v2, versão exigida por recursos novos do Kubernetes. Como verificar no próprio nó?
A) Rodar `kubectl version` e procurar o número da versão 2
B) Rodar `ip addr` e procurar a interface de nome `cgroup2`
C) Rodar `stat -fc %T /sys/fs/cgroup/` e procurar `cgroup2fs`
D) Rodar `docker images` e procurar a imagem `cgroup:v2`