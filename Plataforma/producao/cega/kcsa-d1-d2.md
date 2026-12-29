## 1 (marque 1)
Uma equipe organiza seu plano de segurança pelo modelo dos 4Cs. Qual sequência apresenta as camadas da mais externa para a mais interna?
A) Cluster, Cloud, Code, Container
B) Cloud, Cluster, Container, Code
C) Cloud, Container, Cluster, Code
D) Code, Container, Cluster, Cloud

## 2 (marque 1)
O código de uma aplicação passou por revisão rigorosa, mas as credenciais de administração da conta de nuvem onde o cluster roda são compartilhadas entre várias pessoas. O que o modelo dos 4Cs diz sobre essa situação?
A) As camadas são independentes, portanto o risco fica restrito à conta de nuvem
B) O provedor responde pela guarda das credenciais, então a equipe não precisa agir
C) O código seguro não compensa a fraqueza de uma camada externa
D) O código seguro protege a aplicação mesmo que a conta de nuvem seja invadida

## 3 (marque 1)
Um teste de invasão descobriu que o campo de busca de uma aplicação aceita comandos SQL arbitrários. Em qual camada dos 4Cs a causa raiz deve ser corrigida?
A) Cluster
B) Container
C) Cloud
D) Code

## 4 (marque 2)
Pensando nos 4Cs, quais duas medidas pertencem à camada Container? Escolha duas.
A) Criar imagens que executem com usuário sem privilégios
B) Conceder papéis de RBAC mínimos a cada equipe
C) Aplicar análise estática ao código em cada commit
D) Verificar vulnerabilidades nas imagens antes do uso
E) Restringir a faixa de IPs que alcança a rede dos nós

## 5 (marque 1)
Uma empresa roda Kubernetes em servidores próprios, sem provedor público, e afirma que a camada Cloud dos 4Cs não se aplica a ela. Qual é a avaliação correta?
A) A camada deixa de existir e o modelo passa a ter apenas três níveis de proteção
B) A camada passa a ser responsabilidade do projeto Kubernetes, que protege os servidores
C) A camada só volta a valer se a empresa contratar um balanceador de carga externo
D) A camada continua valendo e corresponde ao datacenter e aos servidores da empresa

## 6 (marque 1)
Uma arquiteta exige verificação de imagens, RBAC mínimo, políticas de rede e monitoramento em execução ao mesmo tempo, embora cada item reduza riscos parecidos. Qual princípio justifica essa escolha?
A) Defesa em profundidade
B) Segurança por obscuridade
C) Segregação de funções entre as equipes
D) Responsabilidade compartilhada com o provedor

## 7 (marque 1)
A documentação do Kubernetes organiza a segurança nativa da nuvem em fases do ciclo de vida. Analisar imagens em busca de vulnerabilidades e publicá-las em um registro privado são práticas de qual fase?
A) Runtime
B) Distribute
C) Develop
D) Deploy

## 8 (marque 2)
Uma empresa usa um serviço gerenciado de Kubernetes, no qual o provedor opera o plano de controle. Quais duas tarefas normalmente continuam sendo da empresa? Escolha duas.
A) Corrigir falhas do hipervisor usado pelas máquinas
B) Controlar o acesso físico aos datacenters da região
C) Corrigir vulnerabilidades nas suas aplicações
D) Definir as permissões de RBAC das equipes
E) Substituir discos defeituosos dos servidores do etcd

## 9 (marque 1)
Um pod comprometido em um cluster na nuvem consultou o endereço 169.254.169.254 e obteve credenciais do papel atribuído ao nó. Qual medida ataca diretamente esse caminho?
A) Bloquear o acesso dos pods ao serviço de metadados da instância
B) Ativar criptografia em repouso nos discos usados pelos nós de trabalho
C) Trocar os Services do tipo NodePort por um balanceador com certificado TLS
D) Exigir autenticação multifator de todos os usuários do console de nuvem

## 10 (marque 1)
Um pod precisa gravar arquivos em um serviço de armazenamento do provedor de nuvem. A equipe quer evitar chaves de longa duração. Qual abordagem atende melhor?
A) Dar a permissão ao papel do nó para que todos os pods a herdem
B) Associar a ServiceAccount a uma identidade da nuvem por federação
C) Guardar a chave de acesso em um ConfigMap montado como arquivo
D) Gravar a chave de acesso em uma variável definida no Dockerfile

## 11 (marque 1)
O endpoint da API de um cluster gerenciado está aberto para toda a internet, mas só a rede corporativa precisa dele. Qual ação reduz a superfície de ataque sem mudar o trabalho dos usuários?
A) Aumentar a quantidade de réplicas do servidor de API
B) Trocar a porta do endpoint por um número menos conhecido
C) Reduzir o prazo de retenção dos registros de acesso à API
D) Limitar o endpoint às faixas de IP da rede corporativa

## 12 (marque 1)
Ao revisar a conta de nuvem, uma analista vê que os nós do cluster usam um papel com permissão de administrador. Por que isso é um problema?
A) O RBAC do Kubernetes é desativado quando o nó tem papel de administrador
B) Os pods passam a rodar em modo privilegiado de forma automática nesse nó
C) Quem comprometer um nó poderá controlar toda a conta de nuvem
D) O kubelet deixa de se registrar quando o papel tem permissões demais

## 13 (marque 1)
Uma equipe quer que os nós tenham o mínimo de pacotes instalados e não possam ser alterados em operação. Qual opção atende melhor?
A) Distribuição de uso geral com ambiente gráfico e atualização manual
B) Sistema operacional imutável, feito para executar contêineres
C) Distribuição de uso geral com compiladores para corrigir falhas no próprio nó
D) Sistema já descontinuado pelo fabricante, porque não recebe mais mudanças

## 14 (marque 2)
Administradores acessam os nós por SSH usando IP público e chaves compartilhadas. Quais duas mudanças reduzem esse risco? Escolha duas.
A) Publicar a chave privada no repositório da equipe para facilitar a troca
B) Usar credenciais individuais e temporárias, com registro das sessões
C) Remover os IPs públicos e acessar por um ponto intermediário controlado
D) Mudar o SSH para a porta 2222 e manter as demais configurações
E) Reunir todos os administradores no usuário root para simplificar a auditoria

## 15 (marque 1)
Alguém alterou o firewall da nuvem que protege os nós do cluster. Onde a equipe deve procurar o autor da mudança?
A) No registro de auditoria da API do provedor de nuvem
B) No log de auditoria do servidor de API do Kubernetes
C) Na saída padrão dos contêineres que recebem tráfego externo
D) Nos eventos listados por `kubectl get events` no namespace padrão

## 16 (marque 1)
A infraestrutura do cluster é descrita em Terraform. A equipe quer descobrir discos sem criptografia e portas abertas antes que os recursos sejam criados. O que ela deve fazer?
A) Executar uma varredura de portas semanal nos nós de produção
B) Analisar os arquivos de infraestrutura como código no pipeline
C) Verificar as imagens de contêiner publicadas no registro interno
D) Ativar o log de auditoria do Kubernetes no nível mais detalhado

## 17 (marque 1)
Uma empresa quer que um erro ou invasão no ambiente de testes não alcance os recursos de nuvem da produção. Qual desenho oferece a separação mais forte?
A) Contas ou projetos de nuvem distintos para cada ambiente
B) Um cluster único, com um namespace para testes e outro para produção
C) Um cluster único, com rótulos de ambiente em cada um dos pods
D) Uma conta única, com prefixos diferentes nos nomes dos recursos

## 18 (marque 1)
Uma ferramenta observa chamadas de sistema nos nós e avisa quando um shell é aberto dentro de um contêiner, sem interromper o processo. Que tipo de controle é esse?
A) Dissuasório
B) Corretivo
C) Detectivo
D) Preventivo

## 19 (marque 1)
Uma vulnerabilidade foi divulgada, mas o fornecedor só publicará a correção em três semanas. Enquanto isso, a equipe restringe o acesso de rede ao serviço afetado. Como se chama essa medida?
A) Aceitação do risco
B) Correção da causa raiz
C) Controle compensatório
D) Transferência do risco

## 20 (marque 1)
A equipe procura recomendações específicas e verificáveis de configuração para os componentes do Kubernetes, como permissões de arquivos e flags. Qual referência atende melhor?
A) ISO/IEC 27001
B) GDPR
C) Modelo de responsabilidade compartilhada
D) CIS Kubernetes Benchmark

## 21 (marque 1)
Qual publicação do NIST é um guia dedicado à segurança de contêineres e trata de riscos de imagem, registro, orquestrador, contêiner e sistema operacional do host?
A) SP 800-61
B) SP 800-207
C) SP 800-190
D) SP 800-63

## 22 (marque 1)
Um serviço interno aceita qualquer chamada vinda da rede do cluster porque a rede é considerada confiável. Qual mudança está alinhada à confiança zero?
A) Autenticar e autorizar cada chamada, seja qual for a origem
B) Reforçar o firewall de borda e manter livre a comunicação interna
C) Colocar todos os serviços na mesma sub-rede para facilitar o controle
D) Aceitar apenas chamadas de endereços IP privados do próprio cluster

## 23 (marque 1)
Hoje a mesma pessoa escreve, aprova e implanta mudanças em produção. Uma auditoria pediu segregação de funções. O que atende ao pedido?
A) Registrar em planilha as mudanças implantadas pelo autor em cada mês
B) Exigir que o autor revise duas vezes a própria mudança antes de implantar
C) Exigir que outra pessoa aprove a mudança antes de o pipeline implantar
D) Dar ao autor uma segunda conta, usada apenas no momento de implantar

## 24 (marque 2)
Quais duas medidas protegem principalmente a disponibilidade, na tríade confidencialidade, integridade e disponibilidade? Escolha duas.
A) Assinar as imagens publicadas no registro
B) Criptografar os volumes que guardam dados pessoais
C) Ocultar senhas nas telas de administração
D) Distribuir réplicas da aplicação em zonas diferentes
E) Definir cotas de recursos para cada equipe do cluster

## 25 (marque 1)
Um desenvolvedor precisa apenas consultar logs em um ambiente, mas recebeu acesso de administrador para agilizar o trabalho. Qual princípio foi violado?
A) Minimização de dados
B) Alta disponibilidade
C) Menor privilégio
D) Não repúdio

## 26 (marque 1)
Um cluster gerenciado usa grupos de nós cujas máquinas aparecem na conta do cliente. Uma falha grave do kernel foi corrigida pelo provedor em uma nova imagem de nó. O que a equipe deve verificar primeiro?
A) Se o provedor já corrigiu os nós, pois sempre faz isso sem aviso
B) Se a atualização dos nós depende de ação do cliente nesse serviço
C) Se os namespaces do cluster têm cota suficiente para receber a correção
D) Se as imagens dos contêineres trazem uma cópia corrigida do kernel

## 27 (marque 1)
Uma equipe quer um documento da comunidade de código aberto que explique a segurança nativa da nuvem ao longo do ciclo de vida, para orientar arquitetos. Qual é a escolha mais adequada?
A) Kubernetes Changelog, com as notas de cada versão
B) Cloud Native Security Whitepaper, da CNCF
C) OCI Image Specification, com o formato das imagens
D) PCI DSS, com os requisitos para dados de cartões

## 28 (marque 1)
Os volumes dos nós guardam dados temporários de aplicações. A política exige que uma cópia do disco obtida fora do ambiente seja ilegível e que a empresa controle a chave. O que usar?
A) Conexões TLS entre as aplicações e os clientes que as acessam
B) Codificação em Base64 dos arquivos antes da gravação em disco
C) Regras de firewall que bloqueiam o acesso externo aos nós
D) Criptografia de disco com chave gerenciada pelo cliente no KMS

## 29 (marque 1)
Um provedor informa que seu serviço de Kubernetes tem certificação de conformidade. O diretor conclui que as aplicações da empresa também estão em conformidade. Qual é a resposta correta?
A) A certificação só vale para clusters que não usam imagens de terceiros
B) A certificação cobre automaticamente tudo o que rodar sobre o serviço
C) A certificação perde o valor assim que um cliente cria um cluster próprio
D) A certificação cobre a parte do provedor, e a empresa deve comprovar a sua

## 30 (marque 1)
Um grupo de segurança da nuvem libera todas as portas dos nós de trabalho para a internet. As aplicações são publicadas somente por um balanceador de carga. Qual regra de entrada é a mais adequada?
A) Permitir a faixa 30000-32767 para qualquer origem, porque ela é reservada a serviços
B) Permitir só o tráfego vindo do balanceador e do plano de controle, nas portas usadas
C) Permitir a porta 10250 para qualquer origem, para o plano de controle gerenciar os nós
D) Permitir todas as portas para qualquer origem e registrar as conexões recebidas

## 31 (marque 1)
Um processo em um contêiner Linux lista os processos em execução e vê apenas os seus próprios. Qual recurso do kernel produz esse efeito?
A) Cgroup de CPU
B) Namespace de PID
C) OverlayFS
D) Perfil seccomp

## 32 (marque 1)
Qual é a diferença entre os papéis de namespaces e cgroups do Linux no isolamento de contêineres?
A) Namespaces criptografam os arquivos; cgroups autenticam os usuários
B) Namespaces existem só no Kubernetes; cgroups existem só no Docker
C) Namespaces limitam memória e CPU; cgroups isolam rede e processos
D) Namespaces isolam a visão do sistema; cgroups limitam o uso de recursos

## 33 (marque 1)
Uma ferramenta de isolamento intercepta as chamadas de sistema do contêiner e as trata em um kernel de aplicação no espaço de usuário, sem iniciar uma máquina virtual completa. Qual é ela?
A) AppArmor
B) Kata Containers
C) runc
D) gVisor

## 34 (marque 1)
O que o Kata Containers oferece em comparação com contêineres executados pelo runc?
A) Um kernel do host compartilhado, com inicialização mais rápida
B) Um kernel convidado próprio, dentro de uma máquina virtual leve
C) A correção automática das vulnerabilidades presentes na imagem
D) A eliminação do consumo adicional de memória no nó de trabalho

## 35 (marque 1)
Um serviço só precisa de um conjunto pequeno de chamadas de sistema. A equipe quer que o kernel recuse as demais. Qual mecanismo foi feito para isso?
A) seccomp
B) chroot
C) SELinux
D) cgroups

## 36 (marque 1)
Uma empresa quer impedir que um processo de contêiner, mesmo como root, leia certos caminhos do sistema, usando um perfil do módulo de segurança do Linux baseado em caminhos de arquivo. O que ela deve usar?
A) Assinatura da imagem
B) Namespace de rede
C) Cota de disco
D) AppArmor

## 37 (marque 2)
Quais duas afirmações descrevem corretamente a execução de contêineres em modo rootless? Escolha duas.
A) O contêiner fica impedido de usar o UID 0 em seu interior
B) Uma fuga do contêiner tende a dar menos poder sobre o host
C) As imagens precisam ser assinadas para que o runtime as aceite
D) O runtime é executado no host por um usuário sem privilégios
E) O contêiner deixa de compartilhar o kernel com o host

## 38 (marque 1)
Um processo de contêiner só precisa abrir uma porta abaixo de 1024, mas hoje roda com todos os poderes de root. Qual recurso do Linux permite conceder apenas esse poder?
A) Capabilities
B) Cgroups de memória
C) Namespaces de montagem
D) Atributos estendidos de imagem OCI

## 39 (marque 1)
Duas alternativas são avaliadas para executar um serviço: máquina virtual ou contêiner comum. Quanto ao isolamento, qual comparação é correta?
A) A máquina virtual tem fronteira mais forte, porque usa um kernel próprio
B) O contêiner tem fronteira mais forte, porque suas camadas são imutáveis
C) O contêiner tem fronteira mais forte, porque inicia em menos tempo
D) As duas têm a mesma fronteira, porque ambas dependem do hipervisor

## 40 (marque 1)
Várias equipes internas dividem um cluster por namespaces, mas precisam instalar CRDs e webhooks que entram em conflito. Um cluster completo por equipe foi considerado caro. Qual técnica separa melhor essa parte?
A) Um conjunto de rótulos de equipe em cada CRD
B) Uma cota de CPU e memória para cada namespace
C) Um plano de controle virtual para cada equipe
D) Um conjunto de nós dedicados para cada equipe

## 41 (marque 1)
Um manifesto usa a imagem `loja/api:1.4`. A equipe quer garantir que o conteúdo implantado seja exatamente o que foi testado, mesmo que alguém publique outra imagem com a mesma tag. O que fazer?
A) Adicionar a versão como rótulo do pod
B) Referenciar a imagem pelo digest `sha256`
C) Trocar a tag `1.4` pela tag `latest`
D) Definir `imagePullPolicy: Always`

## 42 (marque 1)
Um Dockerfile usa `COPY . .` e o diretório do projeto contém um arquivo `.env` com senhas de desenvolvimento. Qual é a forma mais simples de manter esse arquivo fora da imagem?
A) Listar o `.env` somente no arquivo `.gitignore`
B) Listar o `.env` no arquivo `.dockerignore`
C) Publicar a imagem com uma tag que indique uso interno
D) Definir `USER` com um usuário comum no Dockerfile

## 43 (marque 1)
Uma imagem de produção traz compilador, gerenciador de pacotes e código-fonte, embora o serviço precise só do binário. Qual técnica remove esses itens da imagem final?
A) Build com compressão máxima das camadas antes da publicação no registro
B) Build com a mesma base e uma tag que indique o uso em produção
C) Build em múltiplos estágios, copiando só o binário para uma base mínima
D) Build com um arquivo de rótulos que lista os pacotes desnecessários

## 44 (marque 2)
Quais duas vantagens de segurança explicam o uso de imagens distroless em produção? Escolha duas.
A) Têm criptografia automática dos arquivos da aplicação
B) Têm menos pacotes sujeitos a vulnerabilidades
C) Têm um kernel reduzido, próprio da imagem
D) Têm menos ferramentas para um invasor aproveitar
E) Têm garantia de não conter nenhuma vulnerabilidade

## 45 (marque 1)
Uma imagem foi aprovada sem vulnerabilidades há três meses e não mudou desde então. Hoje, a análise dela aponta uma falha crítica. O que explica isso?
A) A primeira análise corrigiu a falha por tempo limitado
B) A falha foi divulgada depois da primeira análise
C) O registro alterou os pacotes durante o armazenamento
D) A imagem perde a validade depois de noventa dias

## 46 (marque 2)
Um fornecedor assinou uma imagem com o Cosign, e a verificação da assinatura foi bem-sucedida. Quais duas conclusões são válidas? Escolha duas.
A) O artefato está criptografado e só o cliente consegue lê-lo
B) O artefato veio da identidade que o assinou
C) O artefato foi testado e funciona na versão atual do cluster
D) O artefato foi analisado e está livre de falhas conhecidas
E) O artefato não foi alterado após a assinatura

## 47 (marque 1)
Uma falha grave foi anunciada em uma biblioteca de log. A empresa quer descobrir rapidamente quais de suas imagens usam a biblioteca, sem inspecionar cada uma. O que ajuda mais?
A) Listas SBOM geradas para cada imagem
B) Métricas de CPU dos contêineres
C) Assinaturas digitais de cada imagem
D) Digests publicados nos manifestos

## 48 (marque 1)
Uma credencial do pipeline de build vazou. Investigando, a equipe viu que ela podia publicar e também apagar qualquer imagem do registro. Qual configuração teria reduzido o dano?
A) Permissão total, mas somente em horário comercial
B) Permissão de leitura anônima em todos os repositórios da empresa
C) Permissão de envio só nos repositórios do projeto, sem exclusão
D) Permissão total, com troca da senha uma vez por ano

## 49 (marque 1)
No registro da empresa, desenvolvedores às vezes sobrescrevem a tag `2.0`, e cada ambiente acaba com um conteúdo. Qual recurso do registro impede isso?
A) Replicação entre regiões
B) Tags imutáveis
C) Limpeza automática de imagens antigas
D) Limite de downloads por usuário

## 50 (marque 1)
Os desenvolvedores baixam imagens públicas de qualquer origem. A empresa quer controlar e analisar esse conteúdo sem proibir o uso de software aberto. Qual abordagem é a mais adequada?
A) Pedir que cada desenvolvedor leia o Dockerfile antes de baixar
B) Permitir apenas imagens públicas que tenham muitos downloads
C) Bloquear todas as imagens que não sejam escritas pela empresa
D) Espelhar imagens aprovadas em um registro interno e consumir só dele

## 51 (marque 2)
Um desenvolvedor digitou errado o nome de uma imagem pública e baixou outra, publicada por um atacante com nome quase igual. Quais duas práticas ajudam a evitar esse caso? Escolha duas.
A) Fixar as imagens aprovadas por digest nos arquivos do projeto
B) Usar imagens oficiais ou de editores verificados
C) Guardar os arquivos de log por mais tempo no repositório
D) Usar sempre a tag `latest` para receber as correções
E) Definir um limite de CPU para os contêineres de desenvolvimento

## 52 (marque 1)
No pipeline, a análise de imagens gera relatórios, mas imagens com falhas críticas corrigíveis continuam chegando ao registro. Qual mudança resolve com menor esforço?
A) Enviar o relatório também para a lista de e-mails da diretoria
B) Fazer a etapa de análise falhar e impedir a publicação
C) Analisar as imagens somente depois de um mês em produção
D) Executar a mesma análise duas vezes e comparar os relatórios

## 53 (marque 1)
Uma equipe quer que o pipeline aponte falhas no código-fonte antes mesmo de a aplicação ser executada. Que tipo de teste atende?
A) Teste de invasão em produção
B) SAST
C) DAST
D) Teste de carga

## 54 (marque 1)
A maior parte do código de uma aplicação vem de bibliotecas de terceiros. Qual prática verifica se essas dependências têm vulnerabilidades conhecidas?
A) Análise de composição de software (SCA)
B) Verificação de formatação e estilo do código
C) Teste de interface com usuários reais
D) Revisão manual do código escrito pela equipe

## 55 (marque 2)
Um token de produção foi enviado por engano a um repositório Git. O autor apagou o arquivo em um novo commit. Quais duas ações a equipe deve priorizar? Escolha duas.
A) Revogar o token e emitir outro
B) Mudar o nome do arquivo no histórico
C) Pedir que ninguém consulte os commits antigos
D) Esperar sinais de uso indevido para agir
E) Verificar nos registros se o token foi usado

## 56 (marque 1)
Uma aplicação grava em log o corpo completo das requisições, que inclui senhas e tokens. Onde está a correção mais eficaz?
A) No coletor, que deve compactar os logs antes do envio
B) No painel, que deve exigir senha para a leitura dos gráficos
C) No código, que deve omitir ou mascarar os campos sensíveis
D) No nó, que deve apagar os logs somente uma vez por mês

## 57 (marque 1)
Em qual momento a modelagem de ameaças de uma nova aplicação costuma trazer o melhor resultado com o menor custo de mudança?
A) Somente após a entrada em produção
B) Logo após o primeiro incidente de segurança
C) Na renovação anual dos certificados
D) Durante o projeto, antes da implementação

## 58 (marque 1)
Uma biblioteca que interpreta arquivos enviados por usuários precisa ser testada com muitas entradas inesperadas, geradas automaticamente. Como se chama essa técnica?
A) Implantação canário
B) Revisão por pares
C) Fuzzing
D) Teste de regressão

## 59 (marque 1)
Um atacante publicou uma versão maliciosa de uma dependência, e o build seguinte a instalou sozinho porque o projeto aceitava qualquer versão recente. O que teria evitado essa instalação automática?
A) Arquivo de lock com versões e hashes, respeitado no build
B) Intervalo de versões mais amplo, para receber correções cedo
C) Cache maior para acelerar o download das dependências
D) Arquivo de rótulos com o nome do responsável pelo projeto

## 60 (marque 1)
Dois microsserviços trocam dados pessoais por HTTP sem criptografia, dentro do mesmo cluster. Qual recomendação da camada Code se aplica?
A) Trocar HTTP por UDP, que dificulta a leitura dos pacotes
B) Usar TLS também na comunicação interna
C) Codificar os dados em Base64 antes de enviá-los
D) Manter HTTP, porque o tráfego interno já sai criptografado

## 61 (marque 1)
Uma auditoria mostra que o servidor de API aceita requisições sem credencial em vários caminhos e as trata como `system:anonymous`. Nada no cluster depende disso. Qual flag do kube-apiserver elimina esse comportamento?
A) `--anonymous-auth=false`
B) `--profiling=false`
C) `--authorization-mode=AlwaysAllow`
D) `--service-account-lookup=true`

## 62 (marque 1)
Um kube-apiserver montado manualmente não recebeu `--authorization-mode` nem arquivo de configuração de autorização. Qual é a consequência?
A) Toda requisição é negada, pois o padrão é `AlwaysDeny`
B) As requisições de usuários são negadas, e só as dos nós são permitidas por padrão
C) As requisições seguem o RBAC, que está sempre ativo no servidor
D) Toda requisição autenticada é autorizada, pois o padrão é `AlwaysAllow`

## 63 (marque 1)
O servidor de API precisa verificar a identidade do kubelet quando abre conexões para `kubectl logs` e `kubectl exec`, evitando um intermediário malicioso. Qual flag do kube-apiserver habilita essa verificação?
A) `--etcd-cafile`
B) `--kubelet-certificate-authority`
C) `--client-ca-file`
D) `--kubelet-client-certificate`

## 64 (marque 1)
Um administrador quer reduzir a superfície do servidor de API desligando os endpoints em `/debug/pprof/`, que expõem detalhes internos de desempenho. Qual ajuste atende?
A) `--audit-log-maxage=0`
B) `--event-ttl=0`
C) `--profiling=false`
D) `--secure-port=0`

## 65 (marque 1)
Em um plano de controle com três servidores de API, só dois receberam o arquivo de criptografia em repouso atualizado. Usuários passaram a ver erros intermitentes ao ler Secrets. Qual é a causa provável?
A) O etcd aceita dados criptografados vindos de no máximo dois servidores de API
B) O terceiro servidor não tem a chave usada para gravar os Secrets novos
C) O kubelet precisa receber a mesma chave para ler os Secrets
D) O RBAC é reiniciado sempre que a criptografia em repouso muda

## 66 (marque 2)
Quais duas configurações protegem a comunicação do kube-apiserver com o etcd, fazendo cada lado validar o outro? Escolha duas.
A) Definir `--etcd-prefix` com um valor difícil de adivinhar
B) Definir `--etcd-compaction-interval` com um valor menor
C) Definir `--tls-min-version` como `VersionTLS13` no kube-apiserver
D) Definir `--etcd-certfile` e `--etcd-keyfile` no kube-apiserver
E) Definir `--etcd-cafile` no kube-apiserver

## 67 (marque 1)
A empresa precisa trocar o valor de `--service-account-issuer` do kube-apiserver sem invalidar de imediato os tokens já emitidos. Como fazer isso?
A) Remover a flag até que todos os tokens antigos percam a validade
B) Repetir a flag, com o emissor antigo primeiro e o novo depois
C) Repetir a flag, com o emissor novo primeiro e o antigo depois
D) Informar só o emissor novo e aumentar a validade dos tokens

## 68 (marque 1)
Em um cluster kubeadm, o arquivo `/etc/kubernetes/manifests/kube-apiserver.yaml` está com permissão 666. Qual é o principal risco?
A) Qualquer usuário do nó pode mudar as flags do servidor de API
B) O arquivo passa a ser servido publicamente pela porta 6443
C) O kubelet deixa de ler o arquivo, e o servidor de API não inicia
D) O etcd perde a criptografia em repouso dos objetos já gravados

## 69 (marque 1)
Um servidor de API extensivo, registrado pela camada de agregação, recebe dados do usuário em cabeçalhos como `X-Remote-User`. Como ele deve garantir que esses cabeçalhos vieram do kube-apiserver?
A) Pedindo que o usuário envie sua senha em outro cabeçalho HTTP
B) Verificando se o nome recebido no cabeçalho existe como objeto User no etcd
C) Aceitando os cabeçalhos quando a conexão vem de um IP do cluster
D) Validando o certificado de cliente do proxy com a CA de request header

## 70 (marque 1)
Um pod foi excluído junto com sua ServiceAccount, mas alguém guardou o token. Com `--service-account-lookup` no valor padrão, o que o servidor de API faz ao receber esse token ainda dentro da validade?
A) Aceita, porque a assinatura do token continua correta e válida
B) Recusa, porque confere se a ServiceAccount ainda existe
C) Aceita, mas limita o uso a requisições de leitura
D) Recria a ServiceAccount e atualiza o token enviado

## 71 (marque 1)
Uma norma interna proíbe TLS 1.0, 1.1 e 1.2 nas conexões ao servidor de API. Todos os clientes já aceitam a versão mais nova. Qual configuração cumpre a norma?
A) `--tls-min-version=VersionTLS13`
B) `--client-ca-file` com uma CA exclusiva de usuários
C) `--tls-min-version=VersionTLS12`
D) `--tls-cert-file` com um certificado de validade menor

## 72 (marque 1)
No kube-controller-manager, qual é o ganho de segurança de usar `--use-service-account-credentials=true` em um cluster com RBAC?
A) Cada usuário recebe uma ServiceAccount no lugar do certificado
B) Cada Secret passa a ser criptografado com a chave de sua conta
C) Cada controlador usa uma ServiceAccount própria, com permissões mínimas
D) Cada controlador passa a rodar em um nó separado dos demais

## 73 (marque 1)
Por que a chave indicada em `--service-account-private-key-file` no kube-controller-manager exige proteção especial?
A) Ela descriptografa o etcd, e quem a obtém lê os objetos em repouso
B) Ela assina as imagens, e quem a obtém publica versões falsas no registro
C) Ela identifica os nós, e quem a obtém registra novos kubelets no cluster
D) Ela assina tokens de ServiceAccount, e quem a obtém forja identidades

## 74 (marque 1)
O kube-controller-manager de um cluster kubeadm só é consultado por sondas do próprio nó. Uma varredura encontrou a porta 10257 aberta em todas as interfaces. Qual ajuste é o mais adequado?
A) Definir `--leader-elect=false`
B) Definir `--controllers=-*`
C) Definir `--bind-address=127.0.0.1`
D) Definir `--allocate-node-cidrs=true`

## 75 (marque 1)
Certificados emitidos pela API de CertificateSigningRequest valem um ano por padrão. A equipe quer que nenhum passe de 30 dias, seja qual for o solicitante. Onde configurar esse teto?
A) No CSR, com `spec.expirationSeconds` equivalente a 30 dias
B) No etcd, com `--self-signed-cert-validity`
C) No kube-controller-manager, com `--cluster-signing-duration`
D) No kubelet, com `rotateCertificates: true`

## 76 (marque 1)
O kube-controller-manager lê sua credencial em `/etc/kubernetes/controller-manager.conf`. Um usuário comum do nó consegue ler o arquivo. O que esse usuário pode fazer?
A) Chamar a API com a identidade do controller manager
B) Ver apenas o endereço do servidor de API, sem se autenticar
C) Nada, porque o arquivo só funciona no processo que o criou
D) Ler apenas métricas, pois a credencial só vale na porta 10257

## 77 (marque 1)
Qual é a finalidade de `--root-ca-file` no kube-controller-manager, do ponto de vista dos pods que acessam a API?
A) Distribuir a chave privada que os pods usam para assinar tokens
B) Definir a CA que valida as imagens antes de sua execução
C) Distribuir a CA que permite aos pods validar o servidor de API
D) Definir a CA que o etcd usa para se comunicar com seus pares

## 78 (marque 1)
Um usuário sem privilégios de administração consegue rotular nós do cluster. Como isso pode afetar a segurança do escalonamento?
A) Ele pode fazer o escalonador ignorar a autenticação da API
B) Ele pode ler Secrets do etcd usando o rótulo como chave de busca
C) Ele pode transformar os pods do nó em contêineres privilegiados
D) Ele pode atrair cargas para nós onde elas não deveriam rodar

## 79 (marque 1)
Uma empresa escreveu um plugin para o kube-scheduler no ponto de extensão `filter`. Durante a revisão de segurança, qual risco é próprio desse ponto?
A) Marcar todos os nós como inadequados e parar o agendamento de novos pods
B) Apagar os registros de auditoria que o servidor de API já gravou
C) Mudar o usuário com que cada contêiner é iniciado pelo runtime
D) Alterar o conteúdo das imagens que os nós baixam durante a execução dos pods

## 80 (marque 2)
Quais duas medidas são recomendadas para proteger o kube-scheduler em um nó de plano de controle? Escolha duas.
A) Permitir que as consultas de autenticação sejam ignoradas
B) Vincular o escalonador ao papel `cluster-admin`
C) Fazer a porta 10259 escutar apenas em localhost
D) Deixar o perfilador ativo para detectar invasões
E) Restringir a leitura do kubeconfig do escalonador ao root

## 81 (marque 1)
Um pod foi criado com `schedulerName: financeiro`, mas não existe escalonador com esse nome. O que acontece?
A) O pod roda no plano de controle, que é o destino de reserva
B) O pod é assumido pelo escalonador padrão depois de um minuto
C) O pod fica pendente, porque nenhum escalonador o assume
D) O pod é recusado pelo etcd, que valida o nome informado

## 82 (marque 1)
Um usuário com permissão de criar pods define `nodeName` diretamente na especificação. Que efeito isso tem sobre as decisões do kube-scheduler?
A) O campo é ignorado, porque só administradores podem preenchê-lo
B) O escalonador valida o campo e escolhe outro nó quando há uma taint
C) O escalonador é contornado, e o kubelet do nó indicado recebe o pod
D) O pod é criado em todos os nós, como se fosse um DaemonSet

## 83 (marque 2)
Um firewall separa a rede do etcd do restante do ambiente. De quais duas origens a porta 2379 deve aceitar conexões? Escolha duas.
A) Das ferramentas autorizadas de backup do etcd
B) Dos servidores de API do próprio cluster
C) Dos pods de aplicação, para que leiam seus ConfigMaps
D) De todos os nós de trabalho, para que os kubelets leiam os pods
E) Das estações dos administradores, para que usem o kubectl

## 84 (marque 1)
O etcd foi configurado com certificado de servidor, mas `--client-cert-auth` está desativado e não há outra autenticação. Qual é a situação?
A) O tráfego segue em texto claro até que os clientes tenham certificado
B) O tráfego é criptografado, e apenas o servidor de API consegue se conectar
C) O etcd recusa todas as conexões, pois a flag é obrigatória com TLS
D) O tráfego é criptografado, mas qualquer cliente que alcance a porta pode ler dados

## 85 (marque 1)
Em um cluster etcd de três membros, um servidor não autorizado tentou se passar por membro. Qual flag faz cada membro exigir certificado válido dos demais?
A) `--peer-client-cert-auth`
B) `--client-cert-auth`
C) `--peer-auto-tls`
D) `--listen-client-urls`

## 86 (marque 1)
Um arquivo EncryptionConfiguration para Secrets lista os provedores nesta ordem: `identity`, depois `secretbox`. Como ficam os novos Secrets no etcd?
A) Em texto claro, porque o primeiro provedor é usado na gravação
B) Criptografados com `secretbox`, porque é o provedor mais forte
C) Criptografados duas vezes, uma por provedor listado
D) Recusados pela API, porque `identity` não pode ser combinado

## 87 (marque 1)
A equipe ativou a criptografia em repouso para Secrets, com o provedor correto em primeiro lugar. Dias depois, um backup do etcd ainda mostra Secrets antigos legíveis. O que faltou?
A) Trocar o tipo dos Secrets para `Opaque` em todos os namespaces
B) Regravar os Secrets que já existiam antes da mudança
C) Reiniciar os pods que montam esses Secrets como volume
D) Aguardar a compactação periódica, que criptografa as chaves

## 88 (marque 1)
Uma empresa quer que um invasor com cópia do disco do plano de controle, incluindo o etcd e os arquivos de configuração, não consiga descriptografar os Secrets. Qual provedor de criptografia é o mais indicado?
A) `identity`, com permissão 600 no diretório do etcd
B) `secretbox`, com a chave no arquivo de configuração
C) `kms` v2, com a chave mestra em um serviço externo
D) `aescbc`, com a chave no arquivo de configuração

## 89 (marque 2)
Um script copia todo dia o snapshot do etcd para um bucket acessível a toda a empresa. A criptografia em repouso não está ativa. Quais duas ações reduzem o risco? Escolha duas.
A) Remover os nomes dos namespaces do arquivo de snapshot
B) Criptografar o snapshot antes de enviá-lo ao armazenamento
C) Reduzir a frequência do backup para uma vez por mês
D) Limitar o acesso ao bucket a quem executa a restauração
E) Renomear o arquivo para que ele pareça um log comum

## 90 (marque 1)
O etcd confia em uma CA que também emite certificados para usuários e aplicações do cluster. Qual é o problema?
A) Qualquer certificado dessa CA deixa de ser aceito pelo servidor de API
B) O etcd para de replicar dados quando a CA emite mais de um certificado
C) Qualquer certificado de cliente dessa CA pode obter acesso total ao etcd
D) O etcd passa a exigir que os usuários informem senha além do certificado

## 91 (marque 2)
Uma revisão encontrou nós cujo kubelet aceita, na porta 10250, requisições sem credencial e permite qualquer ação a quem se conecta. Quais dois ajustes na configuração do kubelet corrigem a autenticação e a autorização? Escolha duas.
A) `authorization.mode: AlwaysAllow`
B) `rotateCertificates: true`
C) `authentication.anonymous.enabled: false`
D) `enableDebuggingHandlers: true`
E) `authorization.mode: Webhook`

## 92 (marque 1)
O que muda quando o kubelet usa `authorization.mode: Webhook` em vez de `AlwaysAllow`?
A) O kubelet bloqueia todas as requisições que não sejam de leitura
B) O kubelet decide sozinho, a partir de uma lista de usuários no nó
C) O kubelet envia cada requisição para a aprovação manual de um administrador
D) O kubelet pergunta ao servidor de API se cada requisição é permitida

## 93 (marque 1)
Um scanner detectou a porta 10255 aberta em alguns nós, devolvendo informações dos pods sem pedir credencial. O que deve ser feito?
A) Definir `readOnlyPort: 0` no kubelet
B) Definir `podPidsLimit: 0` no kubelet
C) Emitir um certificado novo para a porta 10255
D) Definir `healthzPort: 10255` no kubelet

## 94 (marque 1)
Os certificados de cliente dos kubelets expiram todo ano, e os nós ficam indisponíveis até alguém renová-los à mão. Qual configuração evita isso?
A) `--cluster-signing-duration=87600h` no plano de controle
B) `rotateCertificates: true` no kubelet
C) `--anonymous-auth=true` no servidor de API
D) `tlsMinVersion: VersionTLS13` no kubelet

## 95 (marque 1)
Um cluster ativou `serverTLSBootstrap: true` nos kubelets para que o certificado de servidor venha da CA do cluster. Depois disso, `kubectl logs` falha, e há CSRs pendentes. O que falta?
A) Trocar o tipo dos pods para `hostNetwork` em todos os nós
B) Excluir os CSRs para que o servidor de API gere outros já aprovados
C) Aprovar os CSRs de servidor dos kubelets, após validar os nós
D) Desativar o TLS da porta 10250 e manter só a autenticação

## 96 (marque 1)
Uma ferramenta coleta métricas dos kubelets usando uma ClusterRole com acesso a `nodes/proxy`. Qual mudança mantém a coleta com o menor privilégio?
A) Conceder `get` em `nodes/metrics` no lugar de `nodes/proxy`
B) Conceder `cluster-admin` apenas no namespace da ferramenta
C) Conceder só `get` em `nodes/proxy`, retirando os demais verbos
D) Conceder `get` em `secrets`, para ler o token de cada nó

## 97 (marque 1)
Um nó foi endurecido com parâmetros de kernel específicos. A equipe quer que o kubelet falhe ao iniciar, em vez de alterar em silêncio valores diferentes dos que ele espera. Qual opção usar?
A) `protectKernelDefaults: true`
B) `makeIPTablesUtilChains: false`
C) `protectKernelDefaults: false`
D) `allowedUnsafeSysctls` com todos os parâmetros do nó

## 98 (marque 1)
Um pod pede um sysctl considerado inseguro, e o kubelet se recusa a executá-lo. O pedido foi avaliado e é legítimo só para uma carga. Qual é a forma mais segura de atendê-lo?
A) Liberar esse sysctl em `allowedUnsafeSysctls` somente em nós dedicados à carga
B) Desativar a autorização do kubelet enquanto o pod estiver em execução
C) Executar o pod como privilegiado, para que ele mesmo mude o parâmetro direto no nó
D) Liberar o padrão `kernel.*` em todos os nós, para evitar novos pedidos

## 99 (marque 2)
Quais duas verificações nos arquivos de um nó de trabalho fazem parte do endurecimento do kubelet? Escolha duas.
A) O binário do kubelet pertence ao usuário que executa os contêineres
B) O arquivo de configuração do kubelet não pode ser alterado por usuários comuns
C) O diretório de manifestos estáticos permite gravação ao grupo de desenvolvedores
D) O certificado de cliente do kubelet é o mesmo em todos os nós
E) O kubeconfig do kubelet só pode ser lido e gravado pelo root

## 100 (marque 1)
Um pod sem credenciais conseguiu usar uma imagem privada porque ela já estava em cache no nó, baixada por outro time. Qual configuração do kubelet trata esse caso, exigindo nova verificação para toda imagem presente no nó?
A) `serializeImagePulls: true`
B) `imagePullCredentialsVerificationPolicy: AlwaysVerify`
C) `imagePullCredentialsVerificationPolicy: NeverVerify`
D) `imageGCHighThresholdPercent: 100`

## 101 (marque 1)
Em nós de altíssima segurança, a política proíbe abrir terminal, ler logs e redirecionar portas pela API do kubelet. Qual campo da configuração desativa esses endpoints no próprio nó?
A) `failSwapOn: false`
B) `enableDebuggingHandlers: false`
C) `eventRecordQPS: 0`
D) `registerNode: false`

## 102 (marque 1)
Qual é o papel da Container Runtime Interface (CRI) na arquitetura de um nó?
A) Permitir que o usuário envie manifestos diretamente ao runtime do nó
B) Distribuir endereços IP aos pods e criar as rotas entre os nós
C) Definir o formato das camadas gravadas nos registros de imagem
D) Permitir que o kubelet comande diferentes runtimes por uma API comum

## 103 (marque 1)
Durante um incidente, alguém criou um contêiner no nó usando diretamente o socket do containerd. Por que ele não aparece em `kubectl get pods`?
A) O containerd exige que cada contêiner seja aprovado antes de aparecer na listagem
B) O kubectl oculta os contêineres que consomem poucos recursos
C) O contêiner foi criado fora do servidor de API, que não tem registro dele
D) O contêiner foi movido para o namespace `kube-system`, que é invisível

## 104 (marque 2)
Quais duas medidas reduzem o abuso do socket do runtime de contêineres? Escolha duas.
A) Adicionar os desenvolvedores ao grupo que pode escrever no socket
B) Expor o socket por TCP para centralizar o monitoramento
C) Impedir pods de montar o socket ou seu diretório por `hostPath`
D) Manter o socket acessível somente ao root no nó
E) Trocar o caminho do socket a cada reinício do nó

## 105 (marque 1)
A equipe quer que os pods sem `seccompProfile` definido usem o perfil padrão do runtime, sem editar os manifestos. Qual configuração atende?
A) `seccompDefault: true` no kubelet de cada nó
B) `--profiling=true` no servidor de API
C) `RuntimeClass` com o nome `seccomp` no cluster
D) `privileged: true` nos pods sem perfil definido

## 106 (marque 1)
Foi publicada uma vulnerabilidade no runc que permite escapar do contêiner. As imagens das aplicações estão atualizadas. O que corrige o problema?
A) Reconstruir as imagens das aplicações com uma base mais nova e segura
B) Atualizar o runc nos nós e recriar os contêineres em execução
C) Atualizar o kubectl nas estações dos administradores
D) Aumentar os limites de memória dos pods mais importantes

## 107 (marque 1)
Um pod usa uma RuntimeClass cujo `handler` não está configurado no containerd do nó escolhido. O que acontece?
A) O pod não inicia e entra na fase `Failed`
B) O pod é movido sozinho para um nó que tenha o handler
C) O pod inicia com o runtime padrão, sem aviso
D) O pod inicia, mas sem acesso à rede do cluster

## 108 (marque 1)
Para usar um registro interno, um administrador configurou o containerd com `skip_verify = true`. Qual é o risco dessa opção?
A) O nó envia as imagens baixadas para outros registros configurados
B) O nó aceita qualquer certificado e pode baixar imagens de um impostor
C) O nó passa a executar todas as imagens desse registro em modo privilegiado
D) O nó deixa de verificar se a imagem cabe no disco antes do download

## 109 (marque 2)
Um contêiner foi definido com `privileged: true`. Quais dois efeitos isso produz? Escolha duas.
A) O processo ganha acesso aos dispositivos do host
B) O processo passa a usar a ServiceAccount do administrador do cluster
C) O processo fica isolado em uma máquina virtual com kernel próprio
D) O processo recebe todas as capabilities do Linux
E) O processo ganha prioridade de CPU e memória em relação aos demais

## 110 (marque 1)
Uma equipe criou NetworkPolicies e pergunta se é o kube-proxy que as aplica. Qual é a resposta correta?
A) Não: as políticas são aplicadas pelo servidor de API antes do envio
B) Sim: mas só quando está configurado no modo `nftables`
C) Não: ele encaminha o tráfego dos Services, e o plugin de rede aplica as políticas
D) Sim: ele converte cada política em regras de iptables em todos os nós

## 111 (marque 1)
Um administrador mudou `metricsBindAddress` do kube-proxy para `0.0.0.0:10249`, e a porta ficou acessível a toda a rede. Qual valor volta ao comportamento padrão mais restrito?
A) `127.0.0.1:10249`
B) `0.0.0.0:10256`
C) `127.0.0.1:10250`
D) `[::]:10249`

## 112 (marque 1)
Os nós têm uma interface pública e outra interna. Os Services do tipo NodePort devem responder apenas na rede interna. Qual configuração do kube-proxy ajuda?
A) Definir `healthzBindAddress` com o endereço interno
B) Definir `nodePortAddresses` com a faixa da rede interna
C) Definir `mode: ipvs` para ocultar a interface pública do nó
D) Definir `clusterCIDR` com a faixa da rede pública

## 113 (marque 1)
Ao planejar a atualização de clusters Linux que usam o kube-proxy em modo `ipvs`, a equipe quer uma opção mantida a longo prazo e adequada a kernels recentes. Qual modo a documentação recomenda como substituto?
A) `nftables`
B) `ipvs` com outro algoritmo de balanceamento
C) `userspace`
D) `kernelspace`

## 114 (marque 1)
Uma NetworkPolicy de bloqueio foi aceita pela API, mas os pods continuam trocando tráfego. A sintaxe e os seletores estão corretos. Qual é a causa mais provável?
A) O servidor de API precisa ser reiniciado para aplicar a política
B) O plugin CNI instalado não implementa NetworkPolicy
C) Os pods precisam estar em nós diferentes para haver bloqueio
D) O namespace precisa de um ResourceQuota para ativar a política

## 115 (marque 1)
Uma norma exige criptografar o tráfego entre pods de nós diferentes. As aplicações não podem ser alteradas, e a equipe não quer adotar um service mesh. Qual é a opção mais indicada?
A) Ativar a criptografia em repouso no servidor de API do cluster
B) Usar um plugin CNI com criptografia entre nós, como WireGuard ou IPsec
C) Trocar os Services para o tipo `ClusterIP`, que já criptografa o tráfego
D) Usar NetworkPolicies que permitam só os pods necessários

## 116 (marque 1)
Por que os arquivos em `/etc/cni/net.d` e os binários em `/opt/cni/bin` devem ser graváveis apenas pelo root?
A) O servidor de API os copia para o etcd sempre que são modificados
B) O escalonador os consulta para escolher o nó com a melhor rede
C) O runtime os usa com privilégios ao configurar a rede de cada pod
D) O CoreDNS os lê para resolver os nomes dos Services do cluster

## 117 (marque 1)
Pelo modelo de rede do Kubernetes, qual é o comportamento padrão entre pods de nós diferentes, sem nenhuma política aplicada?
A) Todos podem se comunicar diretamente por IP, sem NAT
B) Só pods do mesmo namespace podem se comunicar
C) Nenhum pod se comunica até que uma regra de liberação seja criada
D) Só pods publicados por um Service podem se comunicar

## 118 (marque 1)
Um desenvolvedor recebeu permissão para editar ConfigMaps no namespace `kube-system`. Quanto ao DNS do cluster, qual é o risco?
A) Ele pode alterar a configuração do CoreDNS e desviar nomes para outros destinos
B) Ele pode trocar o IP de cada pod do cluster diretamente nesse objeto
C) Ele pode apenas ler os nomes, porque o CoreDNS ignora as mudanças feitas em ConfigMaps
D) Ele pode publicar o DNS interno na internet só por ter acesso de edição

## 119 (marque 1)
Um Service do tipo LoadBalancer publica uma aplicação que só dois escritórios devem acessar. O provedor suporta filtragem de origem. Qual campo do Service restringe os clientes?
A) `spec.externalTrafficPolicy`
B) `spec.loadBalancerSourceRanges`
C) `spec.publishNotReadyAddresses`
D) `spec.sessionAffinity`

## 120 (marque 1)
O agente de um plugin CNI roda como DaemonSet privilegiado em todos os nós. Que cuidado faz mais sentido, já que esse privilégio é necessário?
A) Remover todos os privilégios do agente e manter as funções de rede
B) Dar aos desenvolvedores acesso de edição para acelerar as correções
C) Trocar o DaemonSet por um Deployment com uma única réplica no cluster
D) Restringir quem altera o DaemonSet e usar imagens verificadas do projeto

## 121 (marque 1)
Um contêiner tem `runAsNonRoot: true`, mas a imagem define o usuário root e o manifesto não informa `runAsUser`. O que acontece?
A) O contêiner inicia como root, com um aviso nos eventos
B) O contêiner inicia como root, mas sem acesso à rede
C) O kubelet se recusa a iniciar o contêiner
D) O kubelet escolhe sozinho um UID sem privilégios

## 122 (marque 1)
Ao ativar `readOnlyRootFilesystem: true`, uma aplicação falha porque precisa gravar arquivos temporários em `/tmp`. Como manter a proteção?
A) Desativar a opção e apagar os arquivos a cada hora
B) Montar o diretório `/tmp` do nó com `hostPath`
C) Executar o contêiner como root para poder gravar
D) Montar um volume `emptyDir` em `/tmp`

## 123 (marque 1)
Um pod define `runAsUser: 1000` em `spec.securityContext`, e um de seus contêineres define `runAsUser: 2000`. Com qual UID esse contêiner roda?
A) 3000, porque os dois valores são somados
B) 2000, porque o valor do contêiner prevalece
C) 1000, porque o valor do pod prevalece
D) 0, porque os valores em conflito são descartados

## 124 (marque 1)
Um pod com dois contêineres usa `shareProcessNamespace: true`. Qual consequência de segurança deve ser considerada?
A) O pod passa a usar automaticamente a identidade do kubelet na API
B) Os contêineres passam a ver todos os processos do nó e podem encerrá-los
C) Um contêiner pode ver os processos do outro e, conforme as permissões, seus arquivos
D) Os contêineres deixam de compartilhar o endereço IP e a interface de rede

## 125 (marque 1)
Uma aplicação só precisa ajustar uma regra de rede no início, o que exige `NET_ADMIN`. Depois disso, o processo principal não precisa de privilégio. Qual desenho reduz melhor a exposição?
A) Dar `NET_ADMIN` a todos os contêineres e reduzir o tempo de vida total do pod
B) Dar `hostNetwork: true` ao pod, para que ele ajuste a rede do nó
C) Dar `NET_ADMIN` a um init container e deixar o principal sem privilégios
D) Dar `privileged: true` ao principal e nenhum ajuste ao init container

## 126 (marque 1)
Um pod sem shell apresenta erro em produção. A equipe quer investigar sem reconstruir a imagem nem reduzir a segurança do contêiner original. O que usar?
A) Uma mudança para `privileged: true` no contêiner original
B) Uma sessão SSH instalada dentro do contêiner original
C) Um contêiner efêmero, adicionado com `kubectl debug`
D) Uma nova imagem com shell, publicada com a mesma tag

## 127 (marque 1)
Um pod declara `hostPort: 8080` para receber tráfego. Por que a equipe de segurança prefere usar um Service?
A) O `hostPort` abre a porta no nó e pode expor o pod fora do caminho controlado
B) O `hostPort` impede que o pod use limites de CPU e de memória
C) O `hostPort` faz o contêiner rodar como root durante toda a execução
D) O `hostPort` desativa a autenticação da API do kubelet no nó usado

## 128 (marque 1)
Um pod monta `/proc` com `procMount: Unmasked`. Do ponto de vista de segurança, o que muda?
A) Caminhos sensíveis de `/proc` passam a ser criptografados pelo kernel
B) Caminhos sensíveis de `/proc` deixam de ser ocultados pelo runtime
C) O contêiner perde acesso a `/proc` e não consegue listar processos
D) O contêiner passa a gravar em `/proc` dos outros pods do mesmo nó

## 129 (marque 2)
Quais dois campos de um pod o fazem compartilhar recursos do nó e merecem revisão antes da aprovação? Escolha duas.
A) `restartPolicy: Always`
B) `hostNetwork: true`
C) `terminationGracePeriodSeconds: 60`
D) `enableServiceLinks: false`
E) `hostIPC: true`

## 130 (marque 1)
Uma imagem inclui em `/etc/group` um grupo extra para o usuário da aplicação, e o pod o herda sem que isso apareça no manifesto. Qual configuração faz valer apenas os grupos declarados no pod?
A) `runAsNonRoot: true`
B) `supplementalGroupsPolicy: Strict`
C) `supplementalGroupsPolicy: Merge`
D) `fsGroupChangePolicy: OnRootMismatch`

## 131 (marque 1)
Um colega de outra empresa enviou um arquivo kubeconfig para teste. Por que ele deve ser examinado antes de ser usado com o kubectl?
A) Ele pode apagar os objetos do cluster assim que é salvo no disco
B) Ele pode definir um comando externo que será executado na sua máquina
C) Ele pode converter o seu usuário local em administrador do sistema
D) Ele pode bloquear o kubectl depois de cinco conexões recusadas

## 132 (marque 1)
Para eliminar um erro de certificado, um desenvolvedor passou a usar `insecure-skip-tls-verify: true` no kubeconfig. Qual é a correção adequada?
A) Manter a opção apenas em redes sem fio com senha
B) Manter a opção e trocar o token do usuário a cada semana
C) Remover a opção e usar HTTP no endereço do servidor
D) Remover a opção e informar a CA correta em `certificate-authority-data`

## 133 (marque 1)
Um engenheiro executou `kubectl proxy --address=0.0.0.0 --accept-hosts='.*'` em sua estação. Qual é o risco?
A) O kubeconfig é copiado para todos os nós do cluster
B) O servidor de API passa a aceitar conexões de toda a internet
C) Quem alcançar a estação vê só a página inicial do cluster
D) Quem alcançar a estação usa a API com as credenciais dele

## 134 (marque 1)
Um engenheiro baixou o binário do kubectl por um link enviado em um chat. Qual verificação ajuda a garantir que ele é o binário oficial?
A) Comparar o hash do arquivo com o publicado pelo projeto em `dl.k8s.io`
B) Verificar se o nome do arquivo é `kubectl` e se ele tem permissão de execução
C) Comparar o tamanho do arquivo com o do kubectl instalado em outro computador
D) Executar `kubectl version --client` e conferir se a versão exibida é a esperada

## 135 (marque 1)
O notebook de um administrador foi roubado com um kubeconfig que usa certificado de cliente válido por mais oito meses. Por que o caso é mais difícil do que com tokens OIDC de curta duração?
A) O Kubernetes impede a retirada de vínculos de RBAC de usuários com certificado
B) O Kubernetes permite que o certificado seja usado sem a chave privada
C) O Kubernetes amplia a validade do certificado a cada novo acesso
D) O Kubernetes não consulta listas de revogação para certificados de cliente

## 136 (marque 1)
Uma administradora usa a mesma conta com poder total para tarefas simples e já apagou objetos por engano. Ela quer trabalhar com poucos privilégios e assumir mais poder só quando precisar, com registro. O que usar no kubectl?
A) A opção `--v=9` em todos os comandos executados
B) A opção `--force` apenas nos comandos de exclusão
C) Personificação com `--as` e `--as-group`, autorizada por RBAC
D) Um segundo terminal aberto com o mesmo kubeconfig

## 137 (marque 1)
Um arquivo YAML com um Secret foi aplicado com `kubectl apply` no modo tradicional, do lado do cliente. Além do campo `data`, onde o valor também fica gravado no objeto?
A) No nome do objeto, como sufixo gerado pelo kubectl
B) Na anotação `kubectl.kubernetes.io/last-applied-configuration`
C) No rótulo `app.kubernetes.io/managed-by`, em formato de hash
D) No campo `status` do Secret, em texto claro

## 138 (marque 2)
Um pipeline executa `kubectl --token=VALOR get pods`, e o valor aparece na lista de processos e nos logs. Quais duas mudanças corrigem o problema? Escolha duas.
A) Passar a credencial por um kubeconfig com leitura restrita ao usuário do pipeline
B) Codificar o token em Base64 antes de colocá-lo no comando
C) Usar um token com permissão de administrador para reduzir falhas
D) Mudar a saída do comando para o formato JSON
E) Emitir um token de curta duração para cada execução

## 139 (marque 1)
Para depurar, um desenvolvedor usou `kubectl port-forward --address 0.0.0.0` até um banco de dados do cluster, em uma rede compartilhada. Como obter o mesmo acesso com menos exposição?
A) Usar o comando com uma porta local maior que 50000
B) Usar o comando em segundo plano, com a saída oculta
C) Usar o comando sem `--address`, que escuta apenas em localhost
D) Criar um Service do tipo NodePort para o banco de dados

## 140 (marque 1)
Um administrador apagou objetos do cluster de produção achando que estava no de testes, pois usa um único kubeconfig com os dois. Qual prática reduz melhor esse risco?
A) Definir produção como contexto atual em todas as estações
B) Remover os nomes dos contextos para obrigar o uso de endereços
C) Unir todos os clusters no mesmo contexto, com o mesmo usuário
D) Separar os kubeconfigs e usar em produção uma credencial de leitura por padrão

## 141 (marque 2)
Um pod precisa ler um único diretório de logs do nó, e o uso de `hostPath` foi aprovado. Quais duas configurações limitam o risco? Escolha duas.
A) Definir `mountPropagation: Bidirectional` na montagem do volume
B) Definir `type: DirectoryOrCreate` para criar o que faltar
C) Informar em `path` somente o diretório necessário
D) Definir `readOnly: true` na montagem do volume
E) Informar em `path` a raiz `/`, para acomodar mudanças futuras

## 142 (marque 1)
Uma montagem `hostPath` está com `readOnly: true`, mas o contêiner consegue gravar em um subdiretório que é outro sistema montado no nó. Qual campo corrige isso em nós compatíveis?
A) `mountPropagation: Bidirectional`
B) `recursiveReadOnly: Enabled`
C) `readOnlyRootFilesystem: true`
D) `fsGroupChangePolicy: Always`

## 143 (marque 1)
Uma política exige que todos os volumes novos de um namespace sejam criptografados em repouso, sem depender de cada desenvolvedor. O driver CSI do provedor suporta criptografia. Qual é a melhor abordagem?
A) Montar os volumes existentes com a opção de somente leitura
B) Ativar a criptografia na StorageClass usada para provisionar os volumes
C) Pedir em cada PVC o modo de acesso `ReadWriteOncePod`
D) Ativar a criptografia em repouso dos Secrets no servidor de API

## 144 (marque 1)
Uma aplicação exige que apenas um pod em todo o cluster monte o volume com leitura e gravação. O driver é CSI e compatível. Qual modo de acesso garante isso?
A) ReadWriteOnce
B) ReadOnlyMany
C) ReadWriteOncePod
D) ReadWriteMany

## 145 (marque 1)
Um banco de dados roda com UID 1000 e recebe erro de permissão ao gravar em um volume persistente cujo dono é o root. O tipo de volume suporta o ajuste de propriedade. Qual solução evita rodar como root?
A) Definir `hostPath` apontando para o disco do nó
B) Definir `runAsUser: 0` no contêiner do banco
C) Definir `privileged: true` no contêiner do banco
D) Definir `fsGroup` no `securityContext` do pod

## 146 (marque 2)
Quais duas afirmações sobre o componente de nó de um driver CSI ajudam a avaliar seu risco? Escolha duas.
A) Ele substitui o RBAC para os objetos PersistentVolumeClaim
B) Ele é executado dentro do etcd, onde ficam os dados dos volumes
C) Ele costuma rodar com privilégios, pois precisa montar volumes no host
D) Sua origem e suas atualizações merecem o mesmo cuidado de um componente do sistema
E) Ele roda isolado do nó e não tem acesso ao sistema de arquivos do host

## 147 (marque 1)
Um volume com dados pessoais é criptografado e só um namespace o utiliza. A equipe passou a criar VolumeSnapshots diários dele. Qual cuidado de segurança falta considerar?
A) Converter os snapshots em ConfigMaps, para que fiquem protegidos pelo RBAC
B) Remover a criptografia do volume, porque snapshots não funcionam com ela
C) Montar os snapshots em todos os nós, para verificar se continuam íntegros
D) Tratar os snapshots como cópias dos dados, com acesso e retenção controlados

## 148 (marque 1)
Um pod mantém uma chave descriptografada em arquivo temporário. O requisito é que ela não seja gravada no disco do nó. Qual volume usar, em um nó sem swap?
A) `persistentVolumeClaim` com reclaim `Delete`
B) `emptyDir` com a configuração padrão
C) `hostPath` apontando para `/tmp`
D) `emptyDir` com `medium: Memory`

## 149 (marque 1)
Um servidor NFS fornece volumes ao cluster e exporta o diretório para qualquer endereço da rede corporativa. O RBAC do cluster é bem restrito. Qual é o problema?
A) Os PersistentVolumes passam a ser visíveis como objetos fora do cluster
B) Uma máquina da rede precisa de um kubeconfig válido para montar o NFS
C) Os pods perdem o acesso ao NFS quando outras máquinas também o montam
D) Uma máquina da rede pode montar o NFS direto, sem passar pelo Kubernetes

## 150 (marque 1)
Uma equipe trocou a senha em um Secret montado por volume com `subPath`. Horas depois, o pod ainda lê a senha antiga, já revogada. Por quê?
A) Montagens de Secret são atualizadas somente uma vez por dia
B) O Secret precisa ter outro nome para aceitar um valor novo
C) Montagens com `subPath` não recebem atualizações do Secret
D) O etcd bloqueia a leitura de Secrets alterados há menos de um dia