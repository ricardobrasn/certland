## 1 (marque 1)
Por exigência de conformidade, nenhum projeto sob a pasta `Brasil` pode criar recursos fora das regiões do país, mesmo que o dono do projeto tente. O que aplicar?
A) Uma configuração padrão de região no `gcloud` de todos os desenvolvedores
B) Um alerta de orçamento que filtre os gastos de regiões estrangeiras em cada projeto
C) Uma função IAM personalizada sem permissões de leitura em outras regiões
D) Uma política da organização com a restrição `gcp.resourceLocations` na pasta

## 2 (marque 1)
A equipe de segurança quer impedir que qualquer nova VM da organização receba endereço IP externo, com o menor esforço de manutenção. Qual é a melhor medida?
A) Definir a restrição `compute.vmExternalIpAccess` no nível da organização
B) Remover a rota padrão para a internet das redes de todos os projetos
C) Criar em cada VPC uma regra de firewall que negue todo o tráfego de entrada
D) Executar um script diário que remova os endereços externos encontrados nas VMs

## 3 (marque 1)
A empresa mantém usuários e grupos no Active Directory local e quer que eles apareçam automaticamente no Cloud Identity, sem cadastro manual e sem alterar o diretório de origem. O que usar?
A) Contas de serviço criadas com o mesmo nome de cada funcionário
B) Google Cloud Directory Sync, agendado em um servidor da empresa
C) Cloud VPN entre o Active Directory e a rede VPC do projeto
D) Importação periódica de um arquivo CSV pelo Admin Console

## 4 (marque 1)
Consultores de uma empresa parceira precisam usar o console do Google Cloud com o login do provedor de identidade deles (OIDC). Não se pode criar nem sincronizar contas Google. O que configurar?
A) Federação de identidade de cargas de trabalho com um pool no projeto
B) Federação de identidade de colaboradores com um pool no nível da organização
C) Uma conta de serviço compartilhada entre os consultores, com chave JSON
D) O Google Cloud Directory Sync apontando para o provedor do parceiro

## 5 (marque 1)
Um grupo do Google com a equipe de suporte precisa visualizar instâncias do Compute Engine em um único projeto. Como conceder o acesso seguindo boas práticas?
A) Vincular `roles/compute.viewer` a cada analista na política da organização
B) Vincular `roles/editor` ao grupo somente no projeto em questão
C) Vincular `roles/compute.viewer` ao grupo na política IAM do projeto
D) Vincular `roles/compute.admin` ao grupo na política IAM do projeto

## 6 (marque 1)
Uma implantação falhou porque o projeto atingiu a cota de CPUs em uma região. A equipe precisa continuar nessa região. Qual é o próximo passo correto?
A) Criar outra VPC no mesmo projeto e repetir a implantação nessa rede
B) Vincular o projeto a uma segunda conta de faturamento ao mesmo tempo
C) Conceder a função de Proprietário a quem executa a implantação
D) Solicitar o aumento da cota de CPUs na página de cotas do projeto

## 7 (marque 1)
Uma auditora precisa da lista de todas as VMs existentes em dezenas de projetos da organização, hoje, com um único comando e sem escrever código. O que usar?
A) O Cloud Asset Inventory, com `gcloud asset search-all-resources`
B) O Explorador de registros filtrando eventos de criação de VM
C) O comando `gcloud compute instances list` executado no projeto atual
D) O relatório do Cloud Billing agrupado por SKU no último mês

## 8 (marque 2)
Um administrador precisa vincular projetos existentes a uma conta de faturamento da empresa, sem ganhar controle total sobre os recursos nem sobre a conta. Quais duas funções atendem? Escolha duas.
A) Gerenciador de faturamento do projeto, concedida nos projetos
B) Administrador da conta de faturamento, concedida na conta
C) Leitor da conta de faturamento, concedida na conta de faturamento
D) Proprietário, concedida em cada um dos projetos existentes
E) Usuário da conta de faturamento, concedida na conta de faturamento

## 9 (marque 1)
O financeiro quer cruzar os gastos diários por projeto e SKU com dados internos usando SQL, de forma contínua. O que configurar?
A) A exportação dos dados de faturamento para o BigQuery
B) O download mensal em CSV da tabela de custos pelo console
C) Um orçamento com notificações publicadas em um tópico do Pub/Sub
D) Um coletor de logs de auditoria com destino a um bucket

## 10 (marque 1)
Um gerente que não administra o faturamento precisa receber por e-mail os alertas do orçamento de um projeto, sem ganhar permissões na conta de faturamento. O que fazer?
A) Vincular ao orçamento um canal de notificação por e-mail do Cloud Monitoring
B) Conceder ao gerente a função de Administrador da conta de faturamento
C) Adicionar o gerente como Proprietário de todos os projetos da conta
D) Criar um alerta de métrica de CPU com o e-mail do gerente como destino

## 11 (marque 1)
Uma equipe de plantão quer ver métricas e criar alertas para cinco projetos de produção em uma única tela. Qual configuração atende com menor esforço?
A) Instalar um servidor de monitoramento próprio em uma VM central
B) Mover os recursos dos cinco projetos para um único projeto compartilhado
C) Exportar os logs dos cinco projetos para um bucket do Cloud Storage
D) Adicionar os projetos ao escopo de métricas de um projeto de monitoramento

## 12 (marque 1)
Antes de planejar um treinamento de modelos, você precisa saber em quais zonas há um determinado modelo de GPU disponível para o Compute Engine. Como verificar rapidamente?
A) Executar `gcloud compute accelerator-types list` com um filtro pelo modelo
B) Presumir que todo modelo existe em qualquer zona de uma região ativa
C) Executar `gcloud compute regions list` e escolher a região mais próxima
D) Executar `gcloud services list` para conferir as APIs ativadas no projeto

## 13 (marque 1)
Um processamento noturno de imagens é dividido em tarefas independentes que podem ser repetidas se interrompidas. A prioridade é o menor custo de computação. O que usar?
A) VMs no modelo padrão com compromisso de uso de três anos
B) VMs Spot em um grupo gerenciado de instâncias
C) VMs em nós de locatário único dedicados à empresa
D) VMs padrão com o dobro de vCPUs para terminar antes

## 14 (marque 1)
Uma aplicação precisa de 6 vCPUs e 40 GB de memória. Os tipos predefinidos obrigariam a pagar por muito mais recurso do que o necessário. Qual é a melhor opção?
A) Criar a VM com um tipo de máquina personalizado
B) Adicionar um SSD local e usar o disco como se fosse memória
C) Escolher o maior tipo predefinido da família de uso geral
D) Usar duas VMs pequenas e dividir a memória entre elas pela rede

## 15 (marque 1)
Um banco de dados roda em uma VM e precisa sobreviver à queda de uma zona, com replicação síncrona do disco e sem alterar a aplicação. Qual armazenamento escolher?
A) Persistent Disk zonal com snapshots agendados a cada hora
B) SSD local anexado à VM, com cópia noturna para um bucket
C) Bucket do Cloud Storage montado como o disco de dados do banco
D) Persistent Disk regional replicado entre duas zonas

## 16 (marque 2)
Administradores entram por SSH em muitas VMs com chaves copiadas nos metadados. Ao sair da empresa, o acesso deve ser revogado centralmente, junto com a identidade. O que fazer? Escolha duas.
A) Criar senhas locais diferentes em cada VM e guardá-las em planilha
B) Ativar o OS Login pelos metadados do projeto ou das VMs
C) Liberar no firewall o SSH somente para os endereços do escritório
D) Conceder funções de login do OS Login pelo IAM
E) Trocar a cada seis meses uma chave SSH única do projeto

## 17 (marque 1)
Uma frota de centenas de VMs Linux e Windows precisa receber correções de sistema operacional em janelas agendadas, com relatório de conformidade e sem ferramenta própria. O que usar?
A) Um script de inicialização que atualize o sistema quando a VM ligar
B) Um alerta do Cloud Monitoring para uso alto de CPU em cada VM
C) Snapshots semanais de todos os discos das VMs da frota
D) A gestão de patches do VM Manager

## 18 (marque 2)
Uma aplicação web sem estado em VMs deve continuar atendendo se uma zona falhar e ajustar a quantidade de instâncias conforme a CPU. Quais duas ações tomar? Escolha duas.
A) Criar um grupo gerenciado regional a partir de um modelo de instância
B) Aumentar o tipo de máquina de uma única VM quando a CPU subir
C) Configurar o escalonamento automático com meta de uso de CPU
D) Criar todas as instâncias na zona que tiver o menor preço
E) Criar um grupo não gerenciado e incluir as VMs manualmente

## 19 (marque 1)
Sempre que um arquivo terminar de ser enviado a um bucket, um código deve gerar uma miniatura. A solução não pode ter servidores para administrar. Qual arquitetura usar?
A) VM que lista o bucket a cada minuto por meio de um agendamento no cron
B) Job do Dataflow em execução contínua observando o bucket de origem
C) Serviço no Cloud Run acionado pelo Eventarc no evento de objeto finalizado
D) Regra de ciclo de vida do bucket que execute o código de miniatura

## 20 (marque 1)
Um laboratório vai rodar simulações que dependem de bibliotecas CUDA e de kernels personalizados, com cálculos de alta precisão. Que acelerador escolher no Google Cloud?
A) Somente CPUs com mais vCPUs, pois aceleradores não usam CUDA
B) SSDs locais, para reduzir o tempo gasto nos cálculos
C) GPUs NVIDIA anexadas a VMs ou a nós do GKE
D) TPUs, porque aceleram qualquer código escrito para GPU

## 21 (marque 2)
Uma política exige que os nós de um novo cluster do GKE não tenham endereços IP externos, mas as cargas ainda precisam baixar pacotes da internet. Quais duas ações atendem? Escolha duas.
A) Atribuir um IP externo estático a cada nó depois da criação
B) Expor cada Deployment com um serviço do tipo `LoadBalancer`
C) Ativar o Cloud CDN na frente do cluster do GKE
D) Configurar o Cloud NAT para a sub-rede do cluster
E) Criar o cluster com nós privados habilitados

## 22 (marque 1)
Um sistema financeiro global precisa de banco relacional com SQL, transações fortemente consistentes entre continentes e escala horizontal. Qual produto escolher?
A) BigQuery com um conjunto de dados multirregional
B) Cloud SQL com réplicas de leitura em várias regiões
C) Spanner em uma configuração multirregional
D) Bigtable com clusters replicados em várias regiões

## 23 (marque 1)
Sensores geram milhões de leituras por segundo. A aplicação grava continuamente e consulta por chave e intervalo de tempo com latência de milissegundos. Que banco usar?
A) Cloud Storage com um objeto para cada leitura recebida
B) Cloud SQL com um índice na coluna de horário
C) Bigtable com a chave de linha baseada em sensor e horário
D) Firestore com um documento único para cada sensor

## 24 (marque 1)
Várias VMs Linux precisam ler e gravar ao mesmo tempo no mesmo sistema de arquivos, usando NFS, sem que a equipe administre um servidor de arquivos. O que usar?
A) Uma instância do Filestore montada nas VMs
B) Um bucket do Cloud Storage tratado como disco local
C) Um SSD local em cada VM sincronizado por scripts
D) Um Persistent Disk com ext4 anexado em leitura e gravação a todas

## 25 (marque 1)
Uma empresa vai copiar centenas de terabytes de um bucket do Amazon S3 para o Cloud Storage e repetir a cópia dos arquivos novos, sem manter máquinas próprias. O que usar?
A) Uma VM que baixe do S3 para o disco e depois envie ao bucket
B) Transfer Appliance enviado ao data center do provedor de origem
C) Upload manual pelo console a partir de um notebook da equipe
D) Storage Transfer Service com um job agendado

## 26 (marque 1)
A equipe de rede quer administrar sub-redes e firewalls em um só lugar, enquanto cada área cria VMs em seu próprio projeto usando essas sub-redes. Qual recurso atende?
A) Cloud VPN ligando as redes padrão de todos os projetos
B) VPC compartilhada, com um projeto host e projetos de serviço
C) VPC Network Peering entre redes criadas em cada área
D) Um projeto único onde todas as áreas criam os seus recursos

## 27 (marque 1)
Somente as VMs da camada web devem acessar o PostgreSQL das VMs de banco na porta 5432. Os IPs mudam com o escalonamento. Como escrever a regra de entrada?
A) Permitir `tcp:5432` com contas de serviço como origem e como destino
B) Permitir `tcp:5432` a partir de `0.0.0.0/0` nas VMs de banco
C) Permitir os IPs atuais das VMs web e atualizar a lista toda semana
D) Negar toda a saída das VMs web, com exceção da porta 5432

## 28 (marque 1)
Um data center precisa de conexão criptografada com a VPC em poucos dias, sobre a internet, com alta disponibilidade e SLA de 99,99%. O que implementar?
A) Um único túnel de VPN clássica com uma rota estática
B) HA VPN com túneis redundantes e roteamento BGP pelo Cloud Router
C) Dedicated Interconnect com um único circuito até um ponto de presença
D) VPC Network Peering entre o data center e a rede VPC

## 29 (marque 1)
Um serviço TCP interno, usado só por aplicações da mesma região da VPC, precisa de um endereço único e balanceamento entre VMs, preservando o IP do cliente. Que balanceador usar?
A) Balanceador de rede de passagem externo regional
B) Balanceador de carga de rede de passagem interno
C) Balanceador de aplicativo externo global
D) Cloud DNS com um registro por VM de destino

## 30 (marque 1)
Várias pessoas aplicam a mesma configuração do Terraform e os arquivos de estado locais têm divergido. Qual é a melhor correção no Google Cloud?
A) Apagar o estado local antes de cada `terraform apply`
B) Enviar o arquivo de estado por e-mail depois de cada execução
C) Usar o backend `gcs` em um bucket com versionamento
D) Guardar o estado no repositório Git junto com o código

## 31 (marque 2)
Uma analista que trabalha de casa precisa administrar por SSH uma VM Linux sem IP externo, sem VPN e sem bastion próprio, usando o Identity-Aware Proxy. O que é necessário configurar? Escolha duas.
A) A função de usuário de túnel protegido pelo IAP para a analista
B) Regra de entrada para `tcp:22` vinda da faixa `35.235.240.0/20`
C) Um IP externo temporário com a porta 22 aberta para qualquer origem
D) Um registro no Cloud DNS público apontando para o IP interno da VM
E) Um gateway Cloud NAT na sub-rede em que está a máquina virtual

## 32 (marque 1)
Os discos de um servidor precisam de cópia automática todos os dias, mantida por 14 dias, sem scripts. Qual é a solução?
A) Criar uma programação de snapshots e anexá-la aos discos
B) Criar uma imagem personalizada manualmente a cada fim de expediente
C) Agendar no sistema operacional uma cópia para outra pasta do disco
D) Replicar o disco para outra zona usando um disco regional

## 33 (marque 1)
Pods de um cluster do GKE no projeto A falham com `ImagePullBackOff` ao baixar uma imagem do Artifact Registry do projeto B. O nome da imagem está correto. O que corrigir?
A) Conceder a função de Proprietário do projeto B a todos os desenvolvedores
B) Conceder leitura no repositório à conta de serviço usada pelos nós
C) Aumentar o número de réplicas do Deployment para forçar novas tentativas
D) Recriar o repositório no modo público para qualquer usuário

## 34 (marque 1)
Um Deployment no GKE sofre picos de uso de CPU em horário comercial. O número de réplicas deve subir e descer automaticamente. O que configurar?
A) Um HorizontalPodAutoscaler com meta de utilização de CPU
B) Um VerticalPodAutoscaler no modo de recomendação apenas
C) Um DaemonSet com o mesmo contêiner da aplicação
D) Um StatefulSet com um número fixo e alto de réplicas

## 35 (marque 1)
Uma nova versão de um serviço no Cloud Run deve receber só 10% do tráfego no início, mantendo o restante na versão atual. Como fazer com menor esforço?
A) Implantar a nova versão e reverter depois de dez por cento do dia
B) Criar um segundo serviço e pedir a alguns usuários que troquem de URL
C) Implantar a revisão sem tráfego e depois dividir o tráfego entre revisões
D) Reduzir o máximo de instâncias da versão nova para um décimo

## 36 (marque 1)
Um serviço no Cloud Run demora para responder à primeira requisição depois de períodos ociosos, e o negócio aceita pagar para evitar isso. O que ajustar?
A) Definir um número mínimo de instâncias maior que zero
B) Reduzir a memória alocada para cada instância
C) Diminuir o tempo limite das requisições do serviço
D) Reduzir o número máximo de instâncias do serviço para um

## 37 (marque 2)
Relatórios em um bucket são lidos com frequência por 90 dias, raramente depois disso, e devem ser apagados após um ano. Como automatizar? Escolha duas.
A) Classe Archive desde o envio, para todos os relatórios
B) Versionamento de objetos para mover versões antigas de classe
C) Regra de ciclo de vida que exclua os objetos aos 365 dias
D) Política de retenção de um ano, para que o bucket apague sozinho
E) Regra de ciclo de vida que mude a classe para Coldline aos 90 dias

## 38 (marque 1)
Um cliente sem conta Google precisa baixar um único arquivo privado do Cloud Storage nas próximas duas horas. Qual é a forma mais adequada?
A) Gerar uma URL assinada com validade de duas horas
B) Tornar o objeto público e lembrar de reverter depois
C) Conceder ao e-mail pessoal dele a leitura no bucket inteiro
D) Enviar ao cliente uma chave JSON de uma conta de serviço

## 39 (marque 2)
A conformidade exige que os novos objetos de um bucket sejam criptografados com uma chave que a empresa controla no Cloud KMS. O que fazer? Escolha duas.
A) Manter a criptografia padrão, supondo que a chave é da empresa
B) Definir a chave do Cloud KMS como padrão do bucket
C) Conceder a cada usuário o papel de administrador da chave no projeto
D) Ativar o versionamento e a política de retenção no bucket
E) Autorizar o agente de serviço do Cloud Storage a usar a chave

## 40 (marque 1)
Um `DELETE` sem `WHERE` rodou às 14h10 em um Cloud SQL com recuperação pontual ativada. É preciso recuperar o estado de 14h09. O que fazer?
A) Executar `ROLLBACK` em uma nova sessão aberta no mesmo banco
B) Promover a réplica de leitura, que ainda guarda as linhas apagadas
C) Fazer a recuperação pontual para 14h09 em uma nova instância
D) Restaurar o backup automático da madrugada sobre a instância atual

## 41 (marque 1)
Antes de executar uma consulta grande no BigQuery com cobrança sob demanda, você quer estimar o custo sem pagar pela execução. O que fazer?
A) Executar a consulta como simulação e ver os bytes a processar
B) Contar as linhas da tabela e usar o total como custo estimado
C) Executar a consulta com `LIMIT 10` e multiplicar o resultado
D) Consultar o relatório de faturamento antes de rodar a consulta

## 42 (marque 1)
Uma sub-rede `10.0.1.0/24` de uma VPC está sem endereços livres. É preciso ampliá-la sem recriar as VMs. O que fazer?
A) Excluir a sub-rede e criar outra com o mesmo nome e uma faixa maior
B) Expandir a faixa primária da sub-rede para um prefixo como `/22`
C) Reduzir o prefixo para `/28` e liberar os endereços excedentes
D) Reservar endereços externos estáticos para cada uma das novas VMs

## 43 (marque 1)
Um parceiro liberou no firewall dele o IP externo atual da sua VM, que é temporário. A VM precisa manter esse mesmo endereço depois de reinicializações com parada. O que fazer?
A) Reservar um novo endereço estático e anexá-lo à VM
B) Promover o endereço temporário em uso a endereço estático
C) Criar um registro no Cloud DNS apontando para o endereço atual
D) Anotar o IP e definir manualmente no sistema operacional da VM

## 44 (marque 1)
VMs sem IP externo precisam baixar atualizações da internet, sem aceitar conexões iniciadas de fora e sem gerenciar máquinas intermediárias. O que configurar?
A) Um balanceador de carga externo na frente das máquinas virtuais
B) O Acesso privado do Google habilitado na sub-rede das VMs
C) Uma VM com IP externo fazendo tradução de endereços para as outras
D) Um gateway Cloud NAT associado a um Cloud Router na região

## 45 (marque 1)
É preciso criar um alerta para quando o uso de memória de VMs Linux passar de 85%, mas essa métrica não aparece no Cloud Monitoring. O que fazer?
A) Aumentar a memória das VMs para que o limite não seja atingido
B) Ativar os logs de fluxo da VPC na sub-rede onde estão as VMs
C) Instalar o Ops Agent nas VMs e criar a política de alerta
D) Criar o alerta com a métrica de CPU, que indica a memória usada

## 46 (marque 1)
A auditoria quer saber quem lê os objetos de um bucket com dados sensíveis. Os logs atuais só mostram alterações de configuração. O que habilitar?
A) Logs de auditoria de atividade do administrador no projeto
B) Versionamento de objetos no bucket com os dados sensíveis
C) Logs de auditoria de acesso a dados para o Cloud Storage
D) Logs de fluxo da VPC em todas as sub-redes da organização

## 47 (marque 1)
Uma requisição passa por vários microsserviços e ficou lenta. Você precisa descobrir em qual etapa o tempo é gasto. Qual ferramenta usar?
A) Cloud Profiler
B) Cloud Audit Logs
C) Cloud Asset Inventory
D) Cloud Trace

## 48 (marque 1)
A equipe quer ser avisada apenas sobre incidentes do Google Cloud que afetem os produtos e locais usados pelos próprios projetos. O que usar?
A) Um alerta de CPU em cada uma das VMs de todos os projetos
B) Personalized Service Health, com alertas
C) Uma verificação de tempo de atividade para cada endereço público
D) A página pública de status, verificada manualmente todos os dias

## 49 (marque 1)
Uma equipe precisa apenas iniciar e parar VMs. As funções predefinidas disponíveis concedem permissões demais. O que fazer?
A) Conceder a função Administrador de instâncias do Compute
B) Criar uma função personalizada com só as permissões necessárias
C) Conceder a função básica Editor apenas no horário comercial
D) Conceder a função de Leitor e pedir que usem a conta de um colega

## 50 (marque 1)
Um grupo recebeu `roles/storage.admin` em uma pasta. Alguém removeu o grupo da política IAM de um projeto dentro dela, mas o acesso continua. Qual é a explicação?
A) A alteração no projeto só passa a valer depois de um dia inteiro
B) O vínculo da pasta é herdado e precisa ser removido ou tratado nela
C) A política do projeto sempre substitui a política definida na pasta
D) Funções do Cloud Storage não podem ser removidas de grupos

## 51 (marque 1)
Durante uma revisão, você precisa saber quais principais têm funções concedidas diretamente em um projeto. Qual comando usar?
A) `gcloud projects describe ID_DO_PROJETO`
B) `gcloud iam roles list --project=ID_DO_PROJETO`
C) `gcloud projects get-iam-policy ID_DO_PROJETO`
D) `gcloud config list --project=ID_DO_PROJETO`

## 52 (marque 1)
Um prestador deve ter acesso de administrador a VMs de um projeto somente até o fim do mês, sem depender de alguém lembrar de remover. O que fazer?
A) Conceder a função e criar um lembrete na agenda do gestor
B) Conceder a função com uma condição IAM que expire na data
C) Definir um orçamento que encerre no último dia do mês
D) Criar uma conta de serviço com chave que será apagada depois

## 53 (marque 2)
Uma desenvolvedora precisa executar comandos `gcloud` com as permissões de uma conta de serviço, sem baixar chaves. Quais duas ações tomar? Escolha duas.
A) Executar os comandos com `--impersonate-service-account`
B) Conceder a ela a função Proprietário no projeto inteiro
C) Conceder a ela Criador de tokens de conta de serviço nessa conta
D) Criar uma chave JSON e ativá-la na máquina dela
E) Copiar o token do servidor de metadados de uma VM de produção

## 54 (marque 1)
Um usuário com a função de administrador de instâncias recebe erro ao criar uma VM que usa uma conta de serviço específica. Que permissão falta, seguindo o menor privilégio?
A) Editor, concedida ao usuário no nível da organização inteira
B) Administrador de contas de serviço, concedida no projeto inteiro
C) Criador de chaves de conta de serviço, concedida na conta
D) Usuário de conta de serviço, concedida somente nessa conta

## 55 (marque 1)
Pods de um serviço no GKE precisam ler um bucket, sem arquivos de chave e sem compartilhar as permissões dos nós com outras cargas. O que usar?
A) Permissão de leitura na conta de serviço usada por todos os nós
B) Acesso público ao bucket restrito ao horário de execução
C) Uma chave JSON armazenada como Secret no namespace
D) Federação de identidade da carga de trabalho para o GKE

## 56 (marque 1)
Um pipeline no GitHub Actions implanta no Google Cloud usando uma chave JSON guardada como segredo. A segurança quer eliminar chaves de longa duração. O que configurar?
A) Federação de identidade de colaboradores para os desenvolvedores
B) Rotação manual da chave JSON a cada trinta dias pela equipe
C) Federação de identidade de cargas de trabalho com o provedor OIDC do GitHub
D) A mesma chave guardada criptografada dentro do repositório

## 57 (marque 1)
A empresa quer impedir que qualquer pessoa crie novas chaves de contas de serviço em todos os projetos, inclusive quem é Proprietário. O que fazer?
A) Excluir diariamente por script todas as chaves encontradas
B) Remover a função de Editor de todos os usuários da organização
C) Aplicar a política da organização que desativa a criação de chaves
D) Publicar uma norma interna pedindo que ninguém crie chaves

## 58 (marque 1)
Uma VM no projeto `app` precisa gravar objetos em um bucket do projeto `dados`, usando sua própria conta de serviço. Onde conceder a permissão?
A) Em uma nova conta de serviço com o mesmo nome criada em `dados`
B) No projeto `dados`, dando à conta de serviço a função básica Proprietário
C) No bucket do projeto `dados`, para a conta de serviço do projeto `app`
D) No projeto `app`, dando à conta de serviço a função de administrador de armazenamento

## 59 (marque 2)
Novas VMs estão usando a conta de serviço padrão do Compute Engine, que neste projeto antigo tem a função Editor. Quais duas medidas reduzem o risco? Escolha duas.
A) Conceder à conta padrão também a função de Proprietário
B) Trocar a zona das VMs que usam essa conta de serviço
C) Gerar uma chave da conta padrão e distribuí-la à equipe
D) Retirar a função Editor da conta padrão após conferir quem depende dela
E) Criar contas de serviço dedicadas com apenas as funções necessárias

## 60 (marque 1)
Depois de uma limpeza no IAM, operações do GKE passaram a falhar no projeto. Descobriu-se que o vínculo de uma conta `service-NUMERO@container-engine-robot...` foi removido. Como corrigir?
A) Devolver ao agente de serviço do GKE a função própria dele
B) Conceder Proprietário a cada usuário que opera o cluster
C) Gerar uma chave JSON do agente de serviço e instalar nos nós
D) Criar uma conta de serviço com nome parecido e dar a ela Editor