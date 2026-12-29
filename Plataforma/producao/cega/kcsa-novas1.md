## 1 (marque 1)
Um grupo de segurança da nuvem libera todas as portas dos nós de trabalho para a internet. As aplicações são publicadas somente por um balanceador de carga. Qual regra de entrada é a mais adequada?
A) Permitir só o balanceador, o plano de controle e os próprios nós, nas portas usadas
B) Permitir todas as portas para qualquer origem e registrar as conexões recebidas
C) Permitir a faixa 30000-32767 para qualquer origem, porque ela é reservada a serviços
D) Permitir a porta 10250 para qualquer origem, para o plano de controle gerenciar os nós

## 2 (marque 1)
Um cliente autenticado troca o número no endereço `/pedidos/1001` por `1002` e vê o pedido de outra pessoa. Que correção resolve a causa?
A) Exigir uma senha mais longa e a troca dela a cada três meses
B) Esconder o número do pedido no código da página exibida
C) Conferir no servidor se o pedido pertence ao usuário da sessão
D) Publicar a página somente por HTTPS com um certificado válido

## 3 (marque 1)
Em um nó, o arquivo kubeconfig usado pelo kube-proxy pode ser lido por usuários comuns. Com as permissões padrão do kubeadm, o que alguém consegue com essa credencial?
A) Ler os Secrets de todos os namespaces em que há Services
B) Consultar Services, EndpointSlices e nós do cluster inteiro
C) Criar pods privilegiados nos nós em que o kube-proxy roda
D) Alterar as NetworkPolicies aplicadas aos pods daquele nó

## 4 (marque 1)
Ao listar pods, uma usuária recebe o código HTTP 403. Um colega recebe 401 no mesmo comando. O que se conclui?
A) Os dois foram autenticados, mas em grupos com permissões diferentes
B) Ela foi recusada por um webhook de admissão; ele, por uma cota do namespace
C) Ela usou credencial vencida; ele não tem um RoleBinding no namespace
D) Ela foi autenticada, mas não tem permissão; a credencial dele não foi aceita

## 5 (marque 1)
Um pod tem a aplicação e um sidecar de terceiros. A aplicação expõe funções administrativas sem senha em `127.0.0.1:9000`, supondo que só ela as acesse. Por que a suposição falha?
A) O kube-proxy publica em todos os nós as portas abertas no pod
B) O CoreDNS cria um nome público para cada porta de contêiner
C) Os contêineres de um pod dividem o mesmo namespace de rede
D) O endereço `127.0.0.1` do pod é o mesmo endereço local do nó

## 6 (marque 1)
A falha CVE-2025-1974 permitia tomar o controlador ingress-nginx por meio do webhook de admissão dele. Que acesso o atacante precisava ter?
A) Um certificado de cliente assinado pela CA do cluster
B) Alcance de rede ao webhook, como o de qualquer pod do cluster
C) Permissão de RBAC para criar objetos Ingress no cluster
D) Acesso de root ao nó em que o controlador estava rodando

## 7 (marque 2)
Para um teste, uma equipe mudou o Service de um painel interno de `ClusterIP` para `NodePort`. Com o kube-proxy na configuração padrão, o que um atacante na rede dos nós ganha? Escolha duas.
A) Pode abrir a porta 6443 da API sem apresentar credenciais
B) Pode chegar ao painel pelo endereço de qualquer nó do cluster
C) Pode ler os Secrets do namespace em que o painel está rodando
D) Pode trocar os pods de destino editando a porta do nó
E) Pode chegar ao painel sem passar pelas regras do Ingress

## 8 (marque 1)
Um operador guarda a senha do banco no campo `spec` de um recurso customizado. A criptografia em repouso do cluster lista apenas `secrets`. Qual é a exposição?
A) A senha é cifrada no etcd, mas some quando o operador reinicia
B) A senha fica em claro no etcd e visível a quem lê o recurso
C) A senha é cifrada, pois a API reconhece campos confidenciais
D) A senha fica só na memória do operador, fora do banco de dados

## 9 (marque 1)
Uma ServiceAccount define `automountServiceAccountToken: false`. Mesmo assim, um atacante encontrou o token da conta montado em um pod invadido. O que explica isso?
A) O kubelet ignora o campo se o contêiner não roda como root
B) O campo na conta só vale para pods de outros namespaces
C) O token é gravado na imagem durante a etapa de build
D) O manifesto do pod define o mesmo campo como `true`

## 10 (marque 1)
Para se identificar em um serviço externo, um pod envia o token padrão da ServiceAccount, o mesmo que usa na API do cluster. Quem opera o serviço poderia reutilizá-lo contra a API. Como reduzir esse risco?
A) Enviar um token projetado com `audience` próprio do serviço
B) Enviar o mesmo token, codificado em base64 pela aplicação
C) Enviar o token no endereço da requisição, e não no cabeçalho
D) Enviar o token guardado em um Secret do tipo permanente

## 11 (marque 1)
Uma conta sem acesso ao banco de dados pode criar VolumeSnapshots, PVCs e pods no namespace em que o banco roda. Como ela consegue ler os dados do banco?
A) Pedindo o snapshot ao scheduler, que guarda cópias dos volumes
B) Abrindo o snapshot pelo kubectl, que mostra os arquivos do disco
C) Restaurando um snapshot em um PVC novo e montando em um pod
D) Convertendo o snapshot em Secret e lendo o campo `data` do objeto

## 12 (marque 1)
Pods de um namespace precisam baixar imagens de um registro privado que exige login. Qual é a forma nativa de fornecer a credencial apenas a esse namespace?
A) Um ConfigMap com a senha, citado em `envFrom` no contêiner
B) Um certificado TLS no Ingress que publica a aplicação
C) Um rótulo no namespace com o usuário e a senha do registro
D) Um Secret do tipo `kubernetes.io/dockerconfigjson` citado em `imagePullSecrets`

## 13 (marque 1)
Em um cluster cujos kubelets não verificam credenciais de imagens em cache, uma imagem privada foi baixada em um nó por um time autorizado. Outro inquilino cria no mesmo nó um pod com essa imagem e `imagePullPolicy: IfNotPresent`. Qual plugin de admissão garante que ele também precise de credencial válida?
A) NamespaceLifecycle
B) AlwaysPullImages
C) LimitRanger
D) DefaultStorageClass

## 14 (marque 1)
Uma imagem publicada continha uma chave privada. A equipe apagou apenas a tag no registro, que segue o padrão OCI. Por que a imagem ainda pode ser baixada?
A) O manifesto continua no registro e atende pelo digest
B) O manifesto passa a ser servido com a tag `latest`
C) O registro recria a tag a partir do arquivo Dockerfile
D) O registro mantém cada tag ativa até o fim do mês