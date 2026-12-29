## 1 (marque 1)
Um ReplicaSet com `replicas: 3` teve o label de um dos seus Pods alterado, e esse Pod deixou de corresponder ao seletor. O que o ReplicaSet faz?
A) Não faz nada, pois o vínculo entre os dois é feito pelo nome do Pod
B) Apaga o Pod alterado e fica com 2 réplicas até o próximo ajuste
C) Cria um novo Pod, e o antigo continua rodando fora do seu controle
D) Devolve o label original ao Pod, pois faz parte do modelo declarado

## 2 (marque 1)
Um CronJob dispara a cada 10 minutos, mas às vezes a execução anterior ainda não terminou. Nesse caso, a nova execução deve ser pulada. Qual ajuste faz isso?
A) `concurrencyPolicy: Allow`
B) `concurrencyPolicy: Replace`
C) `concurrencyPolicy: Forbid`
D) `suspend: true`

## 3 (marque 1)
Um pipeline e um administrador alteram o mesmo Deployment com `kubectl apply --server-side`, cada um com seu próprio `--field-manager`. O administrador informa outro valor em `replicas` e recebe um erro de conflito. O que isso indica?
A) O etcd perdeu o quórum e recusou a gravação desse campo
B) Outro gerenciador, o pipeline, já é o dono desse campo
C) O campo `replicas` só pode ser alterado com `kubectl scale`
D) O cluster não aceita dois usuários ligados ao mesmo tempo

## 4 (marque 1)
Um HorizontalPodAutoscaler deve manter a CPU de um Deployment em 70% de utilização, mas mostra `<unknown>` como valor atual. O metrics-server funciona. O que provavelmente falta?
A) Trocar o Deployment por um DaemonSet
B) Declarar o request de CPU nos contêineres
C) Criar um Service apontando para o Deployment
D) Declarar uma readiness probe nos contêineres

## 5 (marque 1)
Um nó ficou sem memória, e o kubelet precisa despejar Pods. Pela classe de qualidade de serviço (QoS), quais tendem a ser despejados primeiro?
A) Os `BestEffort`, sem requests nem limits de CPU e memória
B) Os `Guaranteed`, com requests iguais aos limits
C) Os de qualquer classe, em ordem de criação no cluster
D) Os `Burstable`, com requests menores que os limits

## 6 (marque 1)
O `kubectl describe node no1` mostra o taint `dedicado=lab:NoSchedule`, que impede novos Pods sem toleration. O nó não é mais dedicado. Qual comando corrige a causa?
A) `kubectl taint nodes no1 dedicado=lab:NoSchedule`
B) `kubectl taint nodes no1 dedicado:NoSchedule-`
C) `kubectl label nodes no1 dedicado-`
D) `kubectl uncordon no1`

## 7 (marque 1)
No modelo clássico dos 4 Cs da segurança nativa da nuvem, qual é a ordem das camadas, da mais externa para a mais interna?
A) Code, Container, Cluster, Cloud
B) Cluster, Cloud, Container, Code
C) Cloud, Cluster, Container, Code
D) Cloud, Container, Cluster, Code

## 8 (marque 1)
O `kubectl get pods` funciona, mas `kubectl logs` e `kubectl exec` dão timeout só para os Pods de um nó novo, protegido por firewall. Que acesso provavelmente está bloqueado?
A) Do nó às portas 2379 e 2380 do etcd
B) Do nó à porta 6443 do kube-apiserver
C) Do plano de controle à porta 10250 do nó
D) Dos usuários à faixa 30000-32767 do nó

## 9 (marque 1)
O EndpointSlice de um Service lista os IPs dos Pods certos, e os Pods estão prontos, mas as conexões ao Service dão `connection refused`. O processo no contêiner escuta em 3000. O que conferir primeiro?
A) Se o `targetPort` do Service aponta para a porta 3000
B) Se o seletor do Service corresponde aos Pods
C) Se há um PersistentVolume ligado à aplicação
D) Se o Service e os Pods têm nomes parecidos

## 10 (marque 1)
Um contêiner roda com o usuário 1000 e recebe `Permission denied` ao gravar em um volume de disco recém-criado, que pertence ao root. Qual campo do Pod ajusta o grupo do volume para permitir a gravação?
A) `spec.serviceAccountName`
B) `securityContext.fsGroup`
C) `securityContext.runAsNonRoot`
D) `spec.hostUsers`

## 11 (marque 1)
Antes de liberar uma versão, a equipe quer enviar a ela uma cópia das requisições reais, sem que os usuários recebam suas respostas. Que técnica é essa?
A) Implantação canary
B) Atualização gradual (rolling update)
C) Espelhamento de tráfego
D) Implantação blue/green

## 12 (marque 1)
Antes de instalar um chart Helm de terceiros, a equipe quer ver quais opções pode personalizar e os seus padrões. Qual comando mostra isso?
A) `helm search repo CHART`
B) `helm get values RELEASE`
C) `helm show values REPO/CHART`
D) `helm history RELEASE`

## 13 (marque 2)
Uma pessoa implantou uma aplicação com sucesso, mas depois `kubectl get pods` responde `No resources found in default namespace`. Quais verificações são as mais indicadas? Escolha duas.
A) Aumentar as réplicas, com `kubectl scale`
B) Conferir o cluster em uso, com `kubectl config current-context`
C) Reiniciar o Deployment, com `kubectl rollout restart`
D) Ler os logs da aplicação, com `kubectl logs`
E) Procurar os Pods em todos os namespaces, com `-A`