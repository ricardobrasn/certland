## 1 (marque 1)
Um Deployment com 4 réplicas não pode ficar, durante a atualização, com menos de 4 Pods disponíveis. O cluster tem folga para um Pod extra. Qual configuração de `rollingUpdate` atende?
A) `maxUnavailable: 1` e `maxSurge: 0`
B) `maxUnavailable: 0` e `maxSurge: 0`
C) `maxUnavailable: 1` e `maxSurge: 1`
D) `maxUnavailable: 0` e `maxSurge: 1`

## 2 (marque 1)
Uma aplicação não tolera duas versões rodando ao mesmo tempo, e a equipe aceita alguns minutos de parada. Qual estratégia de atualização do Deployment é indicada?
A) `Recreate`
B) `Canary`
C) `RollingUpdate`
D) `OnDelete`

## 3 (marque 1)
A equipe mantém dois ambientes completos, um com a versão atual e outro com a nova. Depois dos testes, altera o seletor do Service e todo o tráfego passa para a versão nova. Que estratégia é essa?
A) Teste A/B de produto
B) Implantação blue/green
C) Atualização rolling
D) Implantação canary

## 4 (marque 1)
Qual é o principal objetivo de uma implantação canary?
A) Parar a versão antiga por completo antes de iniciar a versão nova
B) Expor a versão nova a uma pequena parcela do tráfego antes de ampliá-la
C) Copiar o tráfego real para a versão nova e descartar suas respostas
D) Manter dois ambientes idênticos e trocar todo o tráfego de uma só vez

## 5 (marque 1)
Um Service seleciona apenas `app: loja`. Há um Deployment estável com 9 réplicas e outro com a versão nova e 1 réplica, ambos com esse rótulo e prontos. Sem service mesh, quanto tráfego a versão nova recebe, aproximadamente?
A) 10%
B) 50%
C) 0%
D) 100%

## 6 (marque 1)
Na terminologia do Helm, o que é uma release?
A) O pacote com os templates e os valores padrão
B) Uma instância de um chart instalada em um cluster
C) O arquivo que sobrescreve os valores padrão
D) O servidor em que os pacotes são publicados

## 7 (marque 1)
O mesmo chart Helm será instalado em homologação e em produção, mudando apenas réplicas e domínio. Qual é a forma recomendada de tratar as diferenças?
A) Editar os recursos com `kubectl edit` após cada instalação
B) Usar um arquivo de valores por ambiente, passado com `-f`
C) Fixar os valores de produção diretamente dentro dos templates
D) Manter uma cópia separada do chart para cada ambiente

## 8 (marque 1)
Depois de um `helm upgrade`, a aplicação passou a falhar. A equipe quer voltar rapidamente ao estado da revisão 3 da release `loja`. Qual comando usar?
A) `helm rollback loja 3`
B) `helm history loja`
C) `helm install loja 3`
D) `helm uninstall loja`

## 9 (marque 1)
Uma pessoa quer ver o YAML que um chart local vai gerar, sem instalar nada e sem precisar de um cluster. Qual comando do Helm atende?
A) `helm package`
B) `helm status`
C) `helm get manifest`
D) `helm template`

## 10 (marque 1)
Uma equipe quer manter manifestos YAML comuns e aplicar pequenas alterações por ambiente, sem usar linguagem de templates. Qual ferramenta foi feita para isso?
A) Prometheus, com regras de gravação
B) Harbor, com projetos e robôs
C) Kustomize, com base e overlays
D) Helm, com charts e valores

## 11 (marque 1)
Há um `kustomization.yaml` no diretório `overlays/prod`. Qual comando gera os manifestos e os aplica ao cluster em um só passo?
A) `kubectl apply -k overlays/prod`
B) `kubectl kustomize overlays/prod`
C) `kubectl create -R overlays/prod`
D) `kubectl apply -f overlays/prod`

## 12 (marque 1)
Com o `configMapGenerator` padrão do Kustomize, mudar o conteúdo de um arquivo de configuração faz o Deployment que o usa iniciar uma nova atualização. Por quê?
A) O gerador grava a configuração na imagem do contêiner e publica uma tag nova
B) O nome do ConfigMap recebe um hash do conteúdo, e a referência no Pod template muda
C) O Kubernetes reinicia todos os Pods do namespace quando um ConfigMap é alterado
D) O Kustomize mantém um agente no cluster que apaga os Pods desatualizados

## 13 (marque 1)
Uma empresa quer que o servidor de CI deixe de guardar credenciais administrativas dos clusters de produção. Que característica do GitOps ajuda nisso?
A) Cada commit gera uma imagem nova com uma tag exclusiva
B) O pipeline executa `kubectl apply` ao final de cada compilação
C) Os manifestos passam a ser gerados com templates e valores
D) Um agente dentro do cluster busca o estado desejado no Git

## 14 (marque 2)
Quais características fazem parte dos princípios do OpenGitOps? Escolha duas.
A) O estado desejado é sobrescrito sem guardar versões anteriores
B) O estado desejado é expresso de forma declarativa
C) Agentes reconciliam continuamente o estado real com o desejado
D) O estado desejado precisa ser escrito como chart do Helm
E) As mudanças são feitas por comandos manuais no cluster

## 15 (marque 1)
Uma aplicação do Argo CD tem sincronização automática. Alguém alterou as réplicas com `kubectl scale`, e a mudança não foi desfeita. Que opção faz o Argo CD reverter alterações feitas direto no cluster?
A) `retry`
B) `prune`
C) `selfHeal`
D) `allowEmpty`

## 16 (marque 1)
Um manifesto de Service foi apagado do repositório Git, mas o Service continua no cluster, mesmo com a sincronização automática do Argo CD ligada. Qual é a causa mais provável?
A) O Argo CD só gerencia Deployments
B) Services não podem ser excluídos
C) O Git não registra arquivos apagados
D) A opção de prune está desativada

## 17 (marque 1)
O painel do Argo CD mostra uma aplicação como `OutOfSync`. O que isso significa?
A) Os Pods da aplicação estão falhando nas verificações
B) O relógio dos nós está diferente do servidor Git
C) O repositório Git está fora do ar ou sem permissão
D) O estado no cluster difere do estado definido no Git

## 18 (marque 1)
No Flux, qual recurso declara que uma versão de um chart Helm deve ser instalada e mantida no cluster?
A) `HelmRelease`
B) `Kustomization`
C) `ImagePolicy`
D) `GitRepository`

## 19 (marque 2)
Quais atividades pertencem à integração contínua (CI), e não à entrega contínua (CD)? Escolha duas.
A) Compilar e testar cada commit integrado ao ramo principal
B) Rodar análise estática do código a cada pull request
C) Promover a versão aprovada de homologação para produção
D) Reconciliar o cluster com os manifestos do repositório Git
E) Aumentar aos poucos o tráfego destinado à versão nova

## 20 (marque 1)
Em uma equipe, toda mudança aprovada nos testes automáticos vai para produção sem aprovação humana. Qual termo descreve essa prática?
A) Entrega contínua
B) Infraestrutura como código
C) Implantação contínua
D) Integração contínua

## 21 (marque 1)
Duas instalações do mesmo manifesto com a imagem `app:latest` rodaram códigos diferentes. Qual referência garante que sempre seja usada exatamente a mesma imagem?
A) O nome `app` sem tag
B) O digest `app@sha256:...`
C) A tag `app:stable`
D) A tag `app:1`

## 22 (marque 2)
A equipe quer canary com percentuais definidos, pausas e análise automática de métricas para promover ou abortar a versão. Quais projetos acrescentam isso ao Kubernetes? Escolha duas.
A) CoreDNS
B) Argo Rollouts
C) Fluentd
D) Flagger
E) Argo Workflows

## 23 (marque 1)
Qual projeto define pipelines de CI/CD como recursos personalizados do Kubernetes, em que cada etapa roda em um contêiner?
A) Harbor
B) Linkerd
C) Rook
D) Tekton

## 24 (marque 2)
Uma equipe que adota GitOps precisa tratar senhas sem gravá-las em texto claro no Git. Quais abordagens são adequadas? Escolha duas.
A) Guardar no Git uma referência a um cofre externo, lida por um operador
B) Guardar as senhas em um ConfigMap de um repositório privado
C) Guardar no Git apenas o segredo cifrado, com SOPS ou Sealed Secrets
D) Guardar as senhas na imagem do contêiner e versionar só a tag
E) Guardar no Git o manifesto do Secret, já que o valor está em base64

## 25 (marque 1)
Logo após atualizar a imagem de um Deployment criado com `kubectl`, a versão nova apresentou erros. Qual comando volta à revisão anterior?
A) `kubectl rollout undo deployment/api`
B) `kubectl delete pod -l app=api`
C) `kubectl rollout restart deployment/api`
D) `kubectl rollout pause deployment/api`

## 26 (marque 1)
Um pipeline aplica um Deployment e precisa falhar se a atualização não for concluída no prazo. Qual comando deve vir após o `kubectl apply`?
A) `kubectl describe deployment api --show-events=true`
B) `kubectl get deployment api --output=wide`
C) `kubectl rollout status deployment/api --timeout=120s`
D) `kubectl rollout history deployment/api --revision=2`

## 27 (marque 1)
É preciso alterar imagem, variáveis e limites de um Deployment em vários comandos, mas provocar uma única atualização. O que fazer?
A) Pausar o rollout, fazer as alterações e retomá-lo
B) Definir o histórico de revisões do Deployment como zero
C) Reduzir para zero réplicas e alterar um campo por vez
D) Reiniciar o rollout depois de cada uma das alterações

## 28 (marque 2)
Quais alterações em um Deployment disparam uma nova atualização, com criação de outro ReplicaSet? Escolha duas.
A) Adicionar uma anotação nos metadados do Deployment
B) Trocar a imagem usada pelo contêiner
C) Mudar uma variável de ambiente do contêiner
D) Alterar o limite de revisões guardadas no histórico
E) Aumentar o número de réplicas de 3 para 5

## 29 (marque 2)
Quais vantagens o `kubectl apply -f` com arquivos versionados tem sobre sequências de `kubectl create` e `kubectl scale` em um pipeline de entrega? Escolha duas.
A) Garante que os Pods fiquem prontos antes de o comando terminar
B) Declara o estado final e pode ser repetido com o mesmo resultado
C) Permite revisar a mudança no repositório antes de aplicá-la
D) Dispensa autenticação ao falar com o servidor de API
E) Impede que outras pessoas alterem os mesmos recursos depois

## 30 (marque 1)
Uma equipe quer transformar código-fonte em imagens de contêiner sem escrever nem manter Dockerfiles. Qual projeto da CNCF atende?
A) containerd
B) Kustomize
C) Harbor
D) Buildpacks

## 31 (marque 1)
Um chart Helm precisa executar a migração do banco de dados antes de atualizar os Pods em cada `helm upgrade`. Qual recurso do Helm atende?
A) Um subchart com a versão nova do banco de dados
B) Um Job com a anotação de hook `pre-upgrade`
C) Um Job comum incluído na pasta de templates
D) Um arquivo `NOTES.txt` com o comando da migração

## 32 (marque 1)
Um chart da aplicação deve instalar também um chart de Redis publicado por terceiros. Onde essa dependência é declarada?
A) No arquivo `_helpers.tpl` dos templates
B) Na seção `dependencies` do `Chart.yaml`
C) Na seção `images` do `values.yaml`
D) Na anotação `depends-on` do Deployment

## 33 (marque 1)
Em um `Chart.yaml`, qual é a diferença entre `version` e `appVersion`?
A) `version` é o número da release; `appVersion`, o da revisão atual
B) `version` é a versão do chart; `appVersion`, a da aplicação empacotada
C) `version` é a versão do Helm exigida; `appVersion`, a do chart
D) `version` é a versão do Kubernetes; `appVersion`, a da API usada

## 34 (marque 1)
Uma empresa já tem um registro de contêineres compatível com OCI e quer publicar nele seus charts Helm, sem criar outro servidor. Isso é possível?
A) Não, registros OCI armazenam somente imagens de contêiner
B) Sim, mas antes é preciso converter o chart em Dockerfile
C) Sim, com `helm push` para um endereço `oci://`
D) Não, charts só podem ser baixados de repositórios HTTP

## 35 (marque 1)
Um pipeline deve instalar a release na primeira execução e atualizá-la nas seguintes, com o mesmo comando. Qual usar?
A) `helm install app ./chart`
B) `helm rollback app ./chart`
C) `helm upgrade --install app ./chart`
D) `helm upgrade app ./chart`

## 36 (marque 1)
Um pipeline deve verificar se um manifesto seria aceito pelo servidor de API, incluindo admissão, sem gravar nada. Qual opção do `kubectl apply` usar?
A) `--dry-run=server`
B) `--force=true`
C) `--validate=false`
D) `--dry-run=client`

## 37 (marque 1)
A equipe quer colocar código novo em produção já implantado, mas desligado, e ativá-lo depois para certos clientes sem nova implantação. Que técnica usar?
A) Blue/green
B) Feature flags
C) Tags imutáveis
D) Atualização rolling

## 38 (marque 1)
Uma loja envia metade dos usuários a um botão verde e metade a um azul, para medir qual vende mais. Como essa prática se chama?
A) Implantação canary
B) Blue/green
C) Teste A/B
D) Teste de carga

## 39 (marque 1)
Uma equipe quer automatizar no Kubernetes a operação de um banco de dados: instalação, backup, failover e atualização de versão. Qual padrão é o mais indicado?
A) Operator
B) Ambassador
C) Init container
D) Sidecar

## 40 (marque 1)
A versão nova de um Deployment sobe, mas não consegue atender requisições. Que configuração impede que a atualização gradual substitua os Pods saudáveis pelos defeituosos?
A) Um limite de memória maior para o contêiner da aplicação
B) Uma readiness probe que verifique se a aplicação atende
C) Uma política `imagePullPolicy: Always` no contêiner
D) Um valor maior de réplicas no manifesto da versão nova

## 41 (marque 1)
Um rollout passou do prazo definido em `progressDeadlineSeconds`. O que o controlador do Deployment faz?
A) Reduz a versão antiga a zero e força a versão nova
B) Volta automaticamente ao ReplicaSet da revisão anterior
C) Registra a falha na condição `Progressing`, sem reverter
D) Exclui o Deployment e seus Pods para liberar recursos

## 42 (marque 1)
Um Deployment foi configurado com `revisionHistoryLimit: 0`. Qual é a consequência?
A) As atualizações passarão a usar a estratégia `Recreate`
B) Não será possível desfazer uma atualização com `rollout undo`
C) Todas as revisões serão guardadas por tempo indeterminado
D) O Deployment deixará de aceitar novas versões da imagem

## 43 (marque 1)
Uma equipe recompila a imagem separadamente para teste, homologação e produção. Qual prática reduz o risco de a produção receber algo diferente do que foi testado?
A) Construir uma vez e promover a mesma imagem entre os ambientes
B) Recompilar a partir do mesmo commit em cada um dos ambientes
C) Compilar somente em produção, onde o ambiente é o definitivo
D) Usar a mesma tag `latest` nas três compilações da imagem

## 44 (marque 1)
Uma equipe de plataforma precisa criar a mesma aplicação do Argo CD em 30 clusters, gerando as definições automaticamente. Qual recurso usar?
A) `Workflow`
B) `AppProject`
C) `Rollout`
D) `ApplicationSet`

## 45 (marque 1)
Em um ambiente GitOps com sincronização automática, a última mudança causou um incidente. Qual é a forma mais coerente de voltar atrás?
A) Reverter o commit no repositório Git
B) Desinstalar o agente e editar os objetos
C) Rodar `kubectl rollout undo` no cluster
D) Apagar o histórico do repositório Git

## 46 (marque 2)
Durante atualizações, alguns usuários recebem erros porque os Pods antigos encerram com requisições em andamento. Quais medidas ajudam? Escolha duas.
A) Trocar a estratégia do Deployment de rolling para `Recreate`
B) Fazer a aplicação tratar o SIGTERM e concluir as requisições
C) Remover a readiness probe para acelerar a troca dos Pods
D) Usar um hook `preStop` com breve espera antes do encerramento
E) Definir `terminationGracePeriodSeconds: 0` no template do Pod

## 47 (marque 1)
Uma equipe quer atualizar primeiro só a réplica de maior ordinal de um StatefulSet de 3 réplicas, observar e depois seguir. Qual campo permite isso?
A) `spec.persistentVolumeClaimRetentionPolicy`
B) `updateStrategy.rollingUpdate.maxSurge`
C) `updateStrategy.rollingUpdate.partition`
D) `spec.podManagementPolicy: Parallel`

## 48 (marque 2)
Que benefícios o GitOps traz para a entrega de aplicações? Escolha duas.
A) Detecção de diferenças entre o cluster e o repositório
B) Histórico auditável de quem mudou o quê e quando
C) Compilação automática das imagens dentro do cluster
D) Eliminação da necessidade de testes automatizados
E) Criptografia automática dos Secrets salvos no Git

## 49 (marque 1)
Um contêiner está em `CrashLoopBackOff`. `kubectl logs` mostra apenas as primeiras linhas da nova tentativa. Como ver a saída da execução que falhou?
A) `kubectl logs POD --follow`
B) `kubectl logs POD --previous`
C) `kubectl attach POD`
D) `kubectl logs POD --timestamps`

## 50 (marque 2)
Um Pod recém-implantado está em `ImagePullBackOff`. Quais causas explicam esse estado? Escolha duas.
A) A aplicação termina com erro ao iniciar
B) A tag indicada não existe no registro
C) Falta a credencial de um registro privado
D) A readiness probe aponta para a porta errada
E) O limite de memória do contêiner é baixo

## 51 (marque 1)
Uma aplicação em execução usa uma imagem distroless, sem shell. É preciso inspecioná-la com ferramentas de diagnóstico sem reiniciar o Pod. O que usar?
A) `kubectl exec` com o comando `sh`
B) `kubectl rollout restart` no Deployment
C) `kubectl debug` com um contêiner efêmero
D) `kubectl edit` incluindo um sidecar no Pod

## 52 (marque 1)
Uma desenvolvedora quer abrir no navegador da sua máquina uma aplicação que só tem um Service ClusterIP, apenas para um teste rápido. Qual é a forma mais simples?
A) `kubectl port-forward service/web 8080:80`
B) `kubectl expose service web --type=LoadBalancer`
C) `kubectl annotate service web public=true`
D) `kubectl cp web:/index.html ./index.html`

## 53 (marque 1)
Uma aplicação em execução se conecta ao banco errado. Como conferir rapidamente que valor da variável `DB_HOST` o contêiner recebeu?
A) `kubectl get events --field-selector DB_HOST`
B) `kubectl exec POD -- printenv DB_HOST`
C) `kubectl top pod POD --containers`
D) `kubectl cluster-info dump DB_HOST`

## 54 (marque 1)
Um Pod tem os contêineres `app` e `proxy`. Qual comando mostra somente os logs do `proxy`?
A) `kubectl logs POD -l proxy`
B) `kubectl describe POD proxy`
C) `kubectl logs proxy -p POD`
D) `kubectl logs POD -c proxy`

## 55 (marque 1)
Um contêiner reinicia com frequência. O `describe` mostra `Reason: OOMKilled` e `Exit Code: 137`. O que aconteceu?
A) O contêiner ultrapassou seu limite de memória
B) O comando de entrada não existe na imagem
C) O contêiner ultrapassou seu limite de CPU
D) A imagem não foi encontrada no registro

## 56 (marque 1)
Os Pods de uma aplicação estão em `Running`, mas com `0/1` na coluna READY, e o Service não entrega tráfego a eles. Qual é a explicação mais provável?
A) O agendador não encontrou um nó
B) A readiness probe está falhando
C) A imagem ainda está sendo baixada
D) A liveness probe está falhando

## 57 (marque 1)
A aplicação responde quando acessada direto pelo IP do Pod, mas não pelo Service. `kubectl get endpointslices` mostra que o Service não tem endereços, e os Pods estão prontos. O que verificar primeiro?
A) Se o Service foi criado antes do Deployment da aplicação
B) Se a imagem do contêiner está na versão mais recente
C) Se o seletor do Service corresponde aos rótulos dos Pods
D) Se o Deployment tem limites de CPU e de memória definidos

## 58 (marque 1)
Após a implantação, o Pod fica em `CreateContainerConfigError`. O que normalmente causa esse estado?
A) Erro de lógica no código durante a inicialização
B) Referência a um ConfigMap ou Secret inexistente
C) Senha incorreta ao acessar o registro de imagens
D) Falta de CPU livre em todos os nós do cluster

## 59 (marque 1)
Um Pod está há dez minutos em `Init:0/1`. O que isso indica e onde investigar?
A) O Pod aguarda um nó; ver os logs do agendador
B) O init container não terminou; ver os logs dele com `-c`
C) A readiness probe falhou; aumentar o tempo limite dela
D) O contêiner principal falhou; ver seus logs com `-p`

## 60 (marque 1)
Um contêiner termina logo ao iniciar, então não dá tempo de usar `kubectl exec`. A equipe quer abrir um shell com a mesma imagem e configuração, sem alterar o Pod original. O que fazer?
A) `kubectl attach POD -it --container=app --pod-running-timeout=60s`
B) `kubectl debug POD -it --copy-to=POD-debug --container=app -- sh`
C) `kubectl run POD-debug -it --image=busybox:1.28 --restart=Never -- sh`
D) `kubectl exec POD -it --container=app -- sleep 3600`

## 61 (marque 1)
Depois de um deploy com falha, a pessoa de plantão quer ver em ordem cronológica o que o Kubernetes registrou sobre todos os objetos do namespace. Qual comando usar?
A) `kubectl get events --sort-by=.metadata.creationTimestamp`
B) `kubectl rollout history deployment --all-namespaces`
C) `kubectl get all --show-labels --output=wide`
D) `kubectl logs --all-containers --prefix --timestamps`

## 62 (marque 1)
Para depurar lentidão, uma pessoa roda `kubectl top pod` e recebe a mensagem `Metrics API not available`. O que falta no cluster?
A) O metrics-server
B) O Jaeger
C) O Grafana
D) O Fluent Bit

## 63 (marque 1)
Um contêiner falha ao iniciar com a mensagem `exec format error`. A imagem foi construída em um notebook ARM, e os nós são x86-64. Como resolver?
A) Executar o contêiner como root com o modo privilegiado ativado
B) Construir a imagem para `linux/amd64` ou para várias arquiteturas
C) Trocar `imagePullPolicy` para `Always` e reiniciar o Deployment
D) Aumentar o limite de memória e de CPU definido para o contêiner

## 64 (marque 1)
Uma aplicação grava seus registros apenas em `/var/log/app.log`, dentro do contêiner, e `kubectl logs` não mostra nada. Qual é a mudança mais alinhada às práticas nativas da nuvem?
A) Fazer a aplicação escrever na saída padrão
B) Entrar no contêiner para ler quando houver falha
C) Copiar o arquivo com `kubectl cp` a cada hora
D) Aumentar o tamanho do disco usado pelo nó

## 65 (marque 2)
Um contêiner reiniciou durante a madrugada, e o Pod ainda existe. Onde encontrar indícios da causa? Escolha duas.
A) No histórico do `kubectl rollout history`
B) No campo `Last State` do `kubectl describe pod`
C) Na saída de `kubectl exec` com o comando `ps`
D) Na saída de `kubectl logs` com `--previous`
E) Na lista de imagens do registro de contêineres

## 66 (marque 1)
Uma compra passa por oito microsserviços e está lenta. Qual tipo de telemetria mostra em qual deles o tempo está sendo gasto em uma requisição específica?
A) Métricas agregadas
B) Traces distribuídos
C) Eventos do cluster
D) Logs de auditoria

## 67 (marque 1)
No Prometheus, qual tipo de métrica é adequado para o total de requisições atendidas desde que o processo iniciou?
A) Summary
B) Histogram
C) Gauge
D) Counter

## 68 (marque 2)
Quais destas medidas devem ser representadas como gauge no Prometheus? Escolha duas.
A) Memória em uso pelo processo no momento
B) Total de bytes enviados pela interface
C) Número atual de itens em uma fila
D) Total de erros desde o início do processo
E) Distribuição das durações das requisições

## 69 (marque 1)
Uma equipe quer calcular o percentil 95 da latência somando os dados de todas as réplicas da API. Que tipo de métrica do Prometheus permite isso?
A) Histogram
B) Counter
C) Gauge
D) Summary

## 70 (marque 1)
Como o Prometheus obtém, por padrão, as métricas das aplicações que monitora?
A) Recebe as métricas enviadas por um agente em cada Pod
B) Lê a saída padrão dos contêineres por meio do kubelet
C) Consulta periodicamente um endpoint HTTP de cada alvo
D) Consulta diretamente o banco etcd do plano de controle

## 71 (marque 1)
Um job em lote dura poucos segundos e termina antes de o Prometheus coletar suas métricas. Qual componente resolve esse caso?
A) Alertmanager
B) Pushgateway
C) Node exporter
D) Grafana

## 72 (marque 1)
Uma falha de rede gera 200 alertas parecidos, e a equipe quer receber uma única notificação agrupada. Qual componente do ecossistema Prometheus faz isso?
A) Pushgateway
B) Alertmanager
C) Servidor Prometheus
D) kube-state-metrics

## 73 (marque 1)
Qual ferramenta é usada com o Prometheus principalmente para montar painéis visuais a partir de várias fontes de dados?
A) Harbor
B) Fluentd
C) Grafana
D) Falco

## 74 (marque 1)
Em PromQL, qual consulta mostra quantas requisições por segundo a aplicação recebeu, em média, nos últimos cinco minutos?
A) `count(http_requests_total)`
B) `max_over_time(http_requests_total[5m])`
C) `http_requests_total`
D) `rate(http_requests_total[5m])`

## 75 (marque 1)
Um banco de dados de terceiros não expõe métricas no formato do Prometheus, e seu código não pode ser alterado. Qual é a abordagem usual?
A) Apontar o Prometheus para os logs
B) Instrumentar o banco com uma biblioteca
C) Executar um exporter ao lado do banco
D) Migrar o banco para um StatefulSet

## 76 (marque 1)
Uma empresa quer instrumentar suas aplicações uma só vez e poder trocar de fornecedor de observabilidade sem refazer o código. Qual projeto atende?
A) Fluent Bit
B) Jaeger
C) Prometheus
D) OpenTelemetry

## 77 (marque 1)
No OpenTelemetry Collector, qual componente envia os dados já tratados para uma ferramenta de armazenamento?
A) Receiver
B) Exporter
C) Extension
D) Processor

## 78 (marque 2)
Quais destes são sinais de telemetria tratados pelo OpenTelemetry? Escolha duas.
A) Manifestos
B) Painéis
C) Métricas
D) Backups
E) Traces

## 79 (marque 1)
O que permite ligar, em um mesmo trace, as operações feitas por serviços diferentes?
A) A propagação de contexto, que leva o ID do trace nas chamadas
B) A sincronização dos relógios, que ordena todas as operações
C) A gravação dos dados de todos os serviços em um só banco
D) O uso da mesma linguagem de programação em todos os serviços

## 80 (marque 1)
Em rastreamento distribuído, o que é um span?
A) O conjunto completo de etapas da requisição
B) O tempo durante o qual um log fica guardado
C) Uma unidade de trabalho com início e duração
D) O intervalo entre duas coletas de métricas

## 81 (marque 1)
Um serviço tem como meta interna atender 99,9% das requisições com sucesso a cada 30 dias. Como se chama essa meta?
A) SLO
B) SLI
C) SLA
D) RTO

## 82 (marque 1)
Um serviço tem SLO de disponibilidade de 99,9%. O que é o seu orçamento de erro (error budget)?
A) Os 0,1% de falhas tolerados no período
B) O dinheiro reservado para corrigir as falhas
C) A multa paga ao cliente por indisponibilidade
D) O número de alertas permitido por plantão

## 83 (marque 1)
Os logs dos contêineres precisam ser coletados em todos os nós e enviados a um armazenamento central. Qual arranjo é o mais comum e exige menos mudanças nas aplicações?
A) Uma biblioteca de envio em cada uma das aplicações
B) Um CronJob que execute `kubectl logs` a cada hora
C) Um agente como o Fluent Bit em um DaemonSet
D) Um sidecar de coleta em cada Pod das aplicações

## 84 (marque 1)
Qual é a principal vantagem de emitir logs estruturados, por exemplo em JSON, em vez de frases livres?
A) As métricas e os traces deixam de ser necessários
B) Os campos podem ser filtrados e consultados por máquina
C) Os dados sensíveis ficam automaticamente protegidos
D) Os logs passam a ocupar sempre menos espaço em disco

## 85 (marque 1)
Depois que uma equipe incluiu o ID do usuário como rótulo de uma métrica, o Prometheus passou a consumir muita memória. Qual é a causa?
A) Falta de um exporter, pois rótulos exigem um componente extra
B) Alta cardinalidade, pois cada valor do rótulo cria uma série
C) Retenção curta, pois os dados são apagados e recriados
D) Coleta por pull, pois cada usuário passa a ser um novo alvo

## 86 (marque 1)
Uma equipe quer criar um alerta para Deployments com menos réplicas disponíveis do que o desejado. Qual componente expõe esse dado ao Prometheus?
A) metrics-server
B) kube-state-metrics
C) cAdvisor
D) node exporter

## 87 (marque 1)
Qual projeto graduado da CNCF é voltado a armazenar, consultar e visualizar traces distribuídos?
A) Prometheus
B) Fluentd
C) Jaeger
D) Harbor

## 88 (marque 1)
A área financeira quer saber quanto cada namespace custa no cluster compartilhado. Qual projeto da CNCF foi criado para isso?
A) OpenFeature
B) OpenKruise
C) OpenFGA
D) OpenCost

## 89 (marque 2)
Quais itens fazem parte dos quatro sinais de ouro (golden signals) do monitoramento? Escolha duas.
A) Saturação
B) Latência
C) Número de commits
D) Idade da imagem
E) Cobertura de testes

## 90 (marque 1)
Pods são criados e removidos o tempo todo, com IPs diferentes. Como o Prometheus mantém atualizada a lista de alvos em um cluster?
A) Usa a descoberta de serviços integrada à API do Kubernetes
B) Varre todos os endereços da rede em busca de portas abertas
C) Usa um arquivo com os IPs, editado a cada novo Pod criado
D) Pede que cada Pod se registre no Alertmanager ao iniciar

## 91 (marque 2)
Segundo a definição de cloud native da CNCF, quais características os sistemas nativos da nuvem devem ter? Escolha duas.
A) Baixo acoplamento entre os componentes
B) Execução restrita a nuvens públicas
C) Observabilidade do comportamento do sistema
D) Alterações manuais feitas direto nos servidores
E) Uso obrigatório de um único fornecedor

## 92 (marque 1)
Uma empresa quer que cada equipe implante e escale sua parte do sistema sem depender das outras. Qual arquitetura favorece isso?
A) Serviços que gravam no mesmo esquema de banco
B) Microsserviços com APIs bem definidas
C) Monólito replicado em várias máquinas
D) Monólito implantado como uma só unidade

## 93 (marque 1)
Uma equipe corrige falhas criando servidores novos a partir de uma imagem e descartando os antigos, sem alterar os que estão em uso. Qual princípio ela segue?
A) Escala vertical
B) Multilocação
C) Consistência eventual
D) Infraestrutura imutável

## 94 (marque 1)
Uma equipe quer executar no próprio cluster aplicações HTTP que caiam a zero instâncias sem tráfego e voltem a subir quando houver requisições. Qual projeto da CNCF oferece isso?
A) Knative
B) Kyverno
C) CoreDNS
D) Longhorn

## 95 (marque 1)
Consumidores devem escalar conforme o número de mensagens em uma fila externa, até mesmo a zero. Qual projeto da CNCF acrescenta essa escala por eventos ao Kubernetes?
A) Karmada
B) KEDA
C) Kubescape
D) KubeEdge

## 96 (marque 1)
Qual é a diferença entre escala horizontal e escala vertical de uma aplicação?
A) A horizontal só vale para nós do cluster; a vertical só vale para os Pods
B) A horizontal muda o número de instâncias; a vertical, os recursos de cada uma
C) A horizontal muda os recursos de cada instância; a vertical, o número delas
D) A horizontal é sempre manual; a vertical é sempre feita de forma automática

## 97 (marque 1)
O Horizontal Pod Autoscaler criou mais réplicas, mas elas ficaram pendentes porque os nós estão cheios. O que complementa essa escala, acrescentando máquinas ao cluster?
A) O metrics-server com um intervalo menor de coleta
B) Um segundo HPA apontado para o mesmo Deployment
C) Um autoscaler de nós, como o Cluster Autoscaler
D) O Vertical Pod Autoscaler em modo automático

## 98 (marque 1)
Sistemas de vários fornecedores trocam eventos, e cada um usa um formato próprio para tipo, origem e identificador. Qual projeto da CNCF padroniza esses metadados?
A) CloudEvents
B) cert-manager
C) CoreDNS
D) containerd

## 99 (marque 1)
Uma aplicação guarda o carrinho de compras na memória do processo, e os clientes perdem itens quando um Pod é substituído. Que mudança segue os princípios nativos da nuvem?
A) Proibir atualizações e reinícios enquanto houver clientes ativos
B) Manter apenas um Pod e aumentar bastante a memória dele
C) Mover o estado para um serviço externo, como um banco ou cache
D) Gravar o carrinho no sistema de arquivos do próprio contêiner

## 100 (marque 1)
O serviço de pedidos chama o de e-mail diretamente e falha quando este fica fora do ar. O envio pode ocorrer minutos depois. Que abordagem reduz esse acoplamento?
A) Repetir a chamada sem parar até que o serviço de e-mail responda
B) Juntar os dois serviços no mesmo contêiner para evitar a rede
C) Publicar uma mensagem em uma fila, consumida pelo serviço de e-mail
D) Aumentar o tempo limite da chamada direta ao serviço de e-mail

## 101 (marque 1)
Uma dependência lenta está esgotando as conexões de quem a chama e derrubando outros serviços em cascata. Qual padrão interrompe temporariamente as chamadas à dependência com falha?
A) Blue/green
B) Service discovery
C) Circuit breaker
D) Sidecar injection

## 102 (marque 1)
Uma equipe desliga instâncias de propósito, em experimentos controlados, para verificar se o sistema resiste. Como se chama essa prática, apoiada por projetos como Chaos Mesh e Litmus?
A) Engenharia do caos
B) Teste de carga
C) Resposta a incidentes
D) Teste de regressão

## 103 (marque 1)
Uma empresa quer reunir em um portal interno o catálogo de serviços, a documentação e os modelos para criar projetos. Qual projeto da CNCF é voltado a isso?
A) Notary Project
B) Contour
C) Backstage
D) Thanos

## 104 (marque 2)
Uma equipe tem vários servidores Prometheus e quer consultá-los em conjunto, guardando métricas por anos em armazenamento de objetos. Quais projetos da CNCF atendem? Escolha duas.
A) Strimzi
B) Thanos
C) Falco
D) Cortex
E) Rook

## 105 (marque 1)
Por que o Kubernetes define interfaces como CNI para rede e CSI para armazenamento, em vez de embutir uma única implementação?
A) Para dispensar os clusters de ter plugins de rede instalados
B) Para que as aplicações acessem o hardware sem intermediários
C) Para obrigar o uso de produtos mantidos somente pela CNCF
D) Para permitir trocar de implementação sem mudar o Kubernetes

## 106 (marque 1)
Na CNCF, qual grupo define a visão técnica e aprova a entrada de novos projetos?
A) Governing Board
B) End User Technical Advisory Board
C) Technical Oversight Committee (TOC)
D) Kubernetes Steering Committee

## 107 (marque 1)
Qual é a ordem dos níveis de maturidade pelos quais um projeto da CNCF pode avançar?
A) Incubating, Sandbox, Graduated
B) Draft, Candidate, Released
C) Sandbox, Incubating, Graduated
D) Alpha, Beta, Stable

## 108 (marque 1)
Uma empresa avessa a riscos vai adotar um projeto da CNCF em um sistema crítico. O que o nível Graduated indica?
A) Adoção comprovada em produção e governança madura
B) Garantia de que não há nenhuma vulnerabilidade no código
C) Suporte técnico pago prestado diretamente pela CNCF
D) Encerramento do projeto, que deixa de receber mudanças

## 109 (marque 1)
No projeto Kubernetes, qual tipo de grupo é permanente e responde por uma área do código, como rede ou armazenamento?
A) Special Interest Group (SIG)
B) Working Group (WG)
C) Technical Advisory Group (TAG)
D) End User Group

## 110 (marque 1)
Alguém quer propor uma mudança significativa no Kubernetes, que afeta usuários e a API. Qual é o caminho formal?
A) Escrever um KEP e discuti-lo com o SIG responsável
B) Publicar o código em um fork e esperar a adoção automática
C) Enviar um e-mail ao Governing Board pedindo aprovação
D) Abrir um chamado com um provedor de nuvem que use Kubernetes

## 111 (marque 1)
O que o programa Certified Kubernetes, da CNCF, oferece a quem escolhe uma distribuição ou um serviço gerenciado?
A) Garantia de um mesmo preço entre os fornecedores
B) Confiança de que as APIs exigidas funcionam como esperado
C) Certificação profissional para as pessoas da equipe
D) Auditoria de segurança anual do cluster do cliente

## 112 (marque 2)
Uma pessoa quer começar a contribuir com o Kubernetes, mas não programa em Go. Quais caminhos são adequados? Escolha duas.
A) Participar das reuniões abertas de um SIG de seu interesse
B) Contribuir com documentação, traduções ou triagem de issues
C) Obter a certificação KCNA, exigida para abrir pull requests
D) Esperar a contratação por uma empresa membro da CNCF
E) Pagar a taxa de associação individual antes de participar

## 113 (marque 1)
Em um canal da comunidade Kubernetes, um participante ofende outro repetidamente. Que mecanismo da comunidade trata essa situação?
A) O processo de KEP, com votação dos SIGs envolvidos
B) O landscape da CNCF, com a remoção do participante
C) O programa de conformidade, com a repetição dos testes
D) O Código de Conduta, com um comitê que recebe relatos

## 114 (marque 1)
Uma arquiteta quer uma visão geral de projetos e produtos do ecossistema, organizados por categoria, como runtime e observabilidade. Que recurso da CNCF consultar?
A) CNCF Landscape
B) Artifact Hub
C) DevStats
D) KubeCon

## 115 (marque 2)
Quais responsabilidades são típicas de uma equipe de SRE (Site Reliability Engineering)? Escolha duas.
A) Desenhar as telas e a experiência de uso das aplicações
B) Aprovar manualmente cada mudança enviada à produção
C) Acompanhar os SLOs e os orçamentos de erro dos serviços
D) Definir preços e pacotes comerciais dos serviços em nuvem
E) Usar engenharia de software para tornar a operação confiável