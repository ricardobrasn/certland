## 1 (marque 1)
Uma bolsa de valores vai ligar seu data center ao Google Cloud por Dedicated Interconnect e exige a configuração coberta pelo SLA de 99,99%. O roteamento dinâmico da VPC já é global. Como provisionar as conexões?
A) Quatro conexões: duas em cada uma de duas áreas metropolitanas, em zonas de disponibilidade distintas
B) Duas conexões em áreas metropolitanas distintas, com uma HA VPN pela internet como reserva
C) Duas conexões de 100 Gbps agrupadas por LACP no mesmo ponto de presença do provedor
D) Quatro conexões na mesma área metropolitana, repartidas entre duas zonas de disponibilidade de borda

## 2 (marque 1)
Uma seguradora já usa Dedicated Interconnect, mas a auditoria exige que o tráfego entre o data center e a VPC seja cifrado com IPsec no trajeto inteiro, sem passar pela internet. O que configurar?
A) MACsec nas conexões físicas do Interconnect, com chaves pré-compartilhadas
B) HA VPN pela internet, com o Interconnect mantido só como caminho reserva
C) Private Google Access nas sub-redes que recebem o tráfego do data center
D) HA VPN sobre o Cloud Interconnect, com túneis nos anexos VLAN

## 3 (marque 1)
Uma varejista mantém o ERP em outro grande provedor de nuvem e precisa de um enlace físico dedicado de 10 Gbps até o Google Cloud, sem operar roteadores próprios em um ponto de presença. Qual opção usar?
A) Dedicated Interconnect
B) Cross-Cloud Interconnect
C) Cross-Site Interconnect
D) HA VPN com o gateway do outro provedor

## 4 (marque 1)
Quarenta VPCs de projetos diferentes estão ligadas por peering a uma VPC central. As equipes descobriram que as VPCs periféricas não se falam entre si e o número de peerings necessários ficou inviável. Todas as faixas de IP são distintas. O que implantar?
A) Anúncio das rotas de peering por um Cloud Router na VPC central
B) Rotas estáticas nas periféricas, tendo como próximo salto a VPC central
C) Uma zona privada do Cloud DNS compartilhada com todas as VPCs periféricas
D) Um hub do Network Connectivity Center com cada VPC como spoke

## 5 (marque 1)
Uma empresa tem filiais em São Paulo e Tóquio, cada uma ligada por HA VPN à mesma VPC. Ela quer que as filiais troquem dados entre si pela rede do Google, sem contratar outro circuito. O que configurar?
A) Um balanceador de carga interno entre regiões com as filiais como back-ends
B) Spokes híbridos no Network Connectivity Center com transferência entre sites
C) Cloud NAT nas duas regiões, com IPs estáticos liberados nas filiais
D) Peering de VPC entre as duas sub-redes onde terminam os túneis

## 6 (marque 1)
Uma empresa adquirida usa as mesmas faixas de IP da VPC da matriz. A matriz precisa consumir apenas uma API interna da adquirida, por endereço privado e sem renumerar as redes. O que configurar?
A) Publicar a API com Private Service Connect e criar um endpoint na VPC da matriz
B) Estabelecer peering entre as duas VPCs e liberar a porta da API no firewall
C) Mover a API para um projeto de serviço da VPC compartilhada da matriz
D) Conectar as redes por HA VPN com BGP, anunciando as faixas das duas empresas

## 7 (marque 2)
Servidores locais sem acesso à internet precisam enviar arquivos ao Cloud Storage pelo Cloud Interconnect existente. O que é necessário configurar? Escolha duas.
A) Criar um Cloud NAT na região do anexo VLAN para traduzir os endereços locais
B) Fazer o DNS local resolver `*.googleapis.com` para `private.googleapis.com`
C) Anunciar no Cloud Router a faixa `199.36.153.8/30` de `private.googleapis.com`
D) Ativar o Private Google Access em uma sub-rede e atribuir IPs dela aos servidores
E) Registrar os IPs locais como redes autorizadas na conta do Cloud Storage

## 8 (marque 1)
Uma fintech precisa detectar e bloquear, dentro da VPC, tentativas de exploração conhecidas em tráfego cifrado com TLS entre camadas da aplicação, sem instalar appliances. O que configurar?
A) Cloud NGFW Enterprise com endpoints de firewall e inspeção TLS
B) Cloud NGFW Essentials com regras por tag segura entre as camadas
C) Google Cloud Armor com regras pré-configuradas em cada sub-rede interna
D) Packet Mirroring para um coletor que analisa os pacotes copiados

## 9 (marque 1)
VMs sem IP externo saem pela internet via Cloud NAT e só devem alcançar `api.parceiro.com`, cujo IP muda com frequência. A equipe quer usar regras de firewall nativas e não precisa de inspeção de conteúdo. Qual regra criar?
A) Saída permitida para `0.0.0.0/0` na porta 443, com registro das conexões em log
B) Entrada permitida a partir do domínio do parceiro, com a saída liberada por padrão
C) Saída permitida para a faixa de IP atual do parceiro, revisada por um script agendado
D) Saída permitida para um objeto FQDN, com uma regra de negação de menor prioridade

## 10 (marque 1)
Um serviço HTTP em Cloud Run está implantado em três regiões. Usuários do mundo todo devem usar um único domínio e ser atendidos pela região mais próxima. O que provisionar?
A) Balanceador de carga de aplicativo externo global com um NEG sem servidor por região
B) Balanceador de carga de rede de passagem externo com as três regiões como back-ends
C) Mapeamento do mesmo domínio personalizado em cada um dos três serviços regionais
D) Um conector de acesso VPC sem servidor em cada região, ligado à mesma rede global

## 11 (marque 1)
Durante uma migração gradual, um balanceador de aplicativo externo do Google deve repartir as requisições entre VMs no Compute Engine e servidores que ainda estão no data center, acessíveis por HA VPN. Como adicionar os servidores locais?
A) Em um NEG de conectividade híbrida, com pares de IP e porta locais
B) Em um NEG sem servidor, com uma função que repassa as chamadas
C) Em um NEG de internet, com o nome público do data center
D) Em um grupo de instâncias não gerenciado, com os IPs locais

## 12 (marque 1)
Um servidor de jogos em UDP roda em um grupo gerenciado de instâncias regional. As VMs precisam ver o IP de origem real dos jogadores e responder diretamente a eles. Qual balanceador configurar?
A) Balanceador de carga de rede de passagem externo
B) Balanceador de carga de aplicativo interno regional
C) Balanceador de carga de aplicativo externo global
D) Balanceador de carga de rede de proxy externo

## 13 (marque 1)
Um grupo gerenciado de instâncias novo recria as VMs sem parar. A aplicação responde localmente em `/healthz`, porém o balanceador de aplicativo marca todos os back-ends como não íntegros. A VPC nega toda entrada por padrão. Qual é a correção?
A) Atribuir IPs externos às VMs para que o balanceador consiga alcançá-las
B) Trocar a verificação HTTP por uma verificação TCP na mesma porta
C) Permitir a entrada de `35.191.0.0/16` e `130.211.0.0/22` na porta da aplicação
D) Aumentar o atraso inicial da recuperação automática para trinta minutos

## 14 (marque 1)
Uma VPC tem dois túneis até o data center: um por Dedicated Interconnect e outro por HA VPN, ambos na mesma região e com BGP. O Interconnect deve ser usado sempre que estiver ativo, e a VPN, só na falha dele. Como configurar a saída da VPC?
A) Desativar a sessão BGP da VPN e reativá-la manualmente quando o Interconnect cair
B) Anunciar pela VPN prefixos mais específicos do que os anunciados pelo Interconnect
C) Manter MED igual nos dois caminhos e deixar o ECMP decidir em caso de falha
D) Anunciar as rotas do Interconnect com MED menor que o das rotas da VPN

## 15 (marque 2)
VMs atrás de um Cloud NAT abrem milhares de conexões simultâneas ao mesmo servidor externo e parte delas falha com pacotes descartados por falta de recursos. Os IPs de saída são estáticos. Quais ajustes resolvem? Escolha duas.
A) Aumentar a banda contratada trocando as VMs por um tipo com mais vCPUs
B) Adicionar mais endereços IP estáticos ao gateway do Cloud NAT
C) Habilitar o Private Google Access na sub-rede onde as VMs estão
D) Ativar a alocação dinâmica de portas com um máximo por VM mais alto
E) Ampliar a faixa primária da sub-rede com `expand-ip-range`

## 16 (marque 1)
Aplicações na VPC precisam resolver nomes de `corp.local`, hospedados em servidores DNS no data center, acessível por Interconnect. O que configurar no Cloud DNS?
A) Uma política de servidor de entrada na VPC, com um IP por região
B) Uma zona pública de `corp.local` com cópias dos registros locais
C) Uma zona de encaminhamento de `corp.local` apontando para os servidores locais
D) Uma zona de peering de DNS entre a VPC e a rede do data center

## 17 (marque 1)
Em uma VPC compartilhada, a equipe de vendas deve criar VMs somente na sub-rede `vendas-sp`, sem enxergar como utilizáveis as sub-redes de outras equipes. O projeto da equipe já está anexado ao projeto host. O que conceder?
A) Administrador de VPC compartilhada na pasta
B) Usuário de rede do Compute na sub-rede `vendas-sp`
C) Usuário de rede do Compute no projeto host
D) Administrador de rede do Compute no projeto host

## 18 (marque 1)
Um serviço interno HTTP roda em duas regiões e é consumido por VMs das duas. Se todos os back-ends de uma região falharem, os clientes devem ser atendidos pela outra, usando endereços privados. O que provisionar?
A) Balanceador de carga de aplicativo interno regional com acesso global ativado
B) Balanceador de rede de passagem interno em cada região com o mesmo endereço IP
C) Balanceador de carga de aplicativo externo global com regra do Cloud Armor por IP
D) Balanceador de carga de aplicativo interno entre regiões com back-ends nas duas

## 19 (marque 1)
Uma loja virtual atrás de um balanceador de aplicativo global sofre picos de requisições de poucos IPs contra `/login`. É preciso conter cada IP abusivo na borda, sem afetar os demais clientes. O que configurar?
A) Uma regra de limitação de taxa por IP no Cloud Armor para `/login`
B) O Cloud CDN com cache de todas as respostas do caminho `/login`
C) Uma regra de firewall da VPC negando os IPs que aparecerem nos logs
D) O escalonamento automático do back-end com um limite máximo de VMs maior

## 20 (marque 1)
Um banco de dados em uma VM precisa de 40.000 IOPS, mas ocupa apenas 800 GB. A equipe quer pagar pelo desempenho necessário sem superdimensionar a capacidade e ajustar os IOPS depois. Que disco usar?
A) Hyperdisk Balanced
B) SSD local
C) Hyperdisk Throughput
D) Disco permanente SSD

## 21 (marque 1)
Duzentas VMs da mesma zona têm discos Hyperdisk Balanced com ocupação média de 25%. O custo de capacidade ociosa é alto, e cada equipe insiste em manter discos grandes. Como reduzir o gasto sem diminuir o tamanho visível para as equipes?
A) Recriar os discos em um Hyperdisk Storage Pool com capacidade avançada
B) Criar snapshots diários e apagar os discos das equipes fora do expediente
C) Converter os discos em discos regionais para diluir a capacidade em duas zonas
D) Ativar o Autoclass nos discos para mover blocos frios a uma classe mais barata

## 22 (marque 1)
Vários pods em zonas diferentes do GKE precisam ler e gravar ao mesmo tempo no mesmo sistema de arquivos NFS, que deve continuar disponível se uma zona cair. O que provisionar?
A) Filestore na camada zonal, com backups copiados para outra região
B) Filestore na camada regional, montado como volume ReadWriteMany
C) Hyperdisk Balanced HA montado como ReadWriteOnce em todos os pods
D) Bucket multirregional montado com o Cloud Storage FUSE em cada pod

## 23 (marque 1)
Relatórios gravados no Cloud Storage são consultados todo dia no primeiro mês, quase nunca depois, e devem ser apagados após cinco anos. O padrão é previsível. Qual configuração atende com menor custo e sem tarefas manuais?
A) Ciclo de vida: Archive aos 30 dias e exclusão aos 1.825 dias
B) Bucket em Standard, com soft delete configurado para noventa dias
C) Bucket em Standard, com política de retenção de cinco anos
D) Bucket criado em Archive, com exclusão manual aos cinco anos

## 24 (marque 1)
Uma corretora deve guardar registros no Cloud Storage por seis anos sem que ninguém, nem mesmo um administrador, possa apagá-los ou encurtar o prazo. O que configurar?
A) Object Versioning no bucket, com as versões antigas mantidas por ciclo de vida
B) Política de retenção de seis anos no bucket, seguida do bloqueio com Bucket Lock
C) Papel de Leitor de objetos do Storage para todos os usuários, sem exceção no projeto
D) Soft delete no prazo máximo permitido e alertas a cada exclusão registrada em log

## 25 (marque 1)
Em um cluster GKE regional, alguns pods com volumes novos ficam pendentes: o disco é criado em uma zona e o pod, por suas restrições, só pode rodar em outra. Como ajustar a alocação dos volumes?
A) Usar uma StorageClass com `volumeBindingMode: Immediate` em todos os pods
B) Ativar `allowVolumeExpansion` na StorageClass usada pelos volumes
C) Usar uma StorageClass com `volumeBindingMode: WaitForFirstConsumer`
D) Trocar a política de recuperação da StorageClass para `Retain`

## 26 (marque 1)
Um parceiro grava cerca de 2 TB novos por dia em um bucket do Amazon S3. Os arquivos precisam aparecer no Cloud Storage a cada hora, com verificação de integridade e sem servidores próprios. O que configurar?
A) Um agendamento cron em uma VM que executa `gcloud storage rsync`
B) Um job recorrente do Storage Transfer Service com origem no S3
C) Um gateway HA VPN entre as nuvens, com o S3 montado como disco
D) Um Transfer Appliance enviado periodicamente ao parceiro

## 27 (marque 1)
Um instituto tem 600 TB em fitas já copiadas para um NAS local e um link de internet de 200 Mbps, usado também pela operação. Os dados devem estar no Cloud Storage em poucas semanas. Qual método provisionar?
A) Storage Transfer Service com agentes no data center
B) Transfer Appliance, com carga local e envio físico
C) Uploads paralelos compostos com `gcloud storage cp`
D) Datastream apontado para o compartilhamento do NAS

## 28 (marque 2)
O disco de uma instância do Cloud SQL já encheu duas vezes e parou as gravações. O arquiteto quer que o espaço acompanhe o crescimento, mas teme que um erro de carga dispare o custo. Quais configurações atendem? Escolha duas.
A) Definir um limite máximo para o aumento automático
B) Ativar o aumento automático de armazenamento da instância
C) Criar uma réplica de leitura para dividir os dados gravados
D) Aumentar a quantidade de vCPUs e memória do tipo de máquina
E) Programar a redução automática do disco nos fins de semana

## 29 (marque 1)
Uma tabela de eventos do BigQuery cresce 1 TB por dia. As consultas quase sempre filtram por data e por cliente, e a política só permite manter 90 dias. Como configurá-la para conter custo e crescimento?
A) Criar uma tabela por dia e um script que apague as mais antigas
B) Agrupar por data e cliente e apagar linhas com `DELETE` diário
C) Particionar por data com expiração de 90 dias e agrupar por cliente
D) Definir expiração de 90 dias na tabela e consultas com `LIMIT`

## 30 (marque 1)
Um cluster do Bigtable tem nós dimensionados para o pico do horário comercial, mas fica ocioso à noite. O volume de dados cresce de forma constante. Como provisionar os nós com o menor esforço operacional?
A) Adicionar um segundo cluster e desligá-lo fora do expediente
B) Ativar o escalonamento automático com metas de CPU e de armazenamento
C) Agendar um job que altere a quantidade de nós em horários fixos
D) Converter o armazenamento do cluster de SSD para HDD à noite

## 31 (marque 1)
Um banco em uma VM Windows tem dados em um disco permanente. Os snapshots devem ocorrer toda noite, sem scripts, com 14 dias de guarda e consistência no nível da aplicação. O que configurar?
A) Uma programação de snapshots com retenção de 14 dias e VSS ativado
B) Uma programação de snapshots com retenção de 14 dias, sem outra opção
C) Uma réplica do disco em outra zona, mantida de forma síncrona
D) Uma imagem de máquina criada pelo operador ao fim de cada expediente

## 32 (marque 1)
Uma VM com um banco legado usa um disco Hyperdisk Balanced High Availability, replicado entre duas zonas. A zona da VM ficou fora do ar. Como retomar o serviço com RPO zero?
A) Restaurar o snapshot mais novo em um disco da outra zona
B) Mudar a zona do disco e reiniciar a mesma VM nela
C) Aguardar que o Compute Engine migre a VM ao vivo de zona
D) Anexar o disco à força a uma VM na zona da réplica

## 33 (marque 1)
Um bucket com acesso uniforme em nível de bucket contém os prefixos `rh/`, `vendas/` e `ti/`. Cada grupo deve ler apenas o seu prefixo, com permissões gerenciadas por IAM e sem dividir o bucket. O que usar?
A) Pastas gerenciadas, com papéis do IAM em cada prefixo
B) ACLs nos objetos de cada prefixo, liberadas por grupo
C) Rótulos nos objetos, com o nome do grupo autorizado
D) URLs assinadas renovadas e enviadas aos grupos todo mês

## 34 (marque 1)
Um aplicativo móvel envia vídeos de até 2 GB por uma API em Cloud Run, que esgota memória e tempo. Os usuários não têm conta Google. Como receber os vídeos no Cloud Storage com segurança e sem passar pela API?
A) Tornar o bucket gravável por `allUsers` durante os horários de pico
B) Embutir no aplicativo a chave de uma conta de serviço restrita ao bucket
C) Gerar na API uma URL assinada de curta duração para cada envio
D) Aumentar memória, CPU e tempo limite do serviço do Cloud Run

## 35 (marque 1)
VMs com GPU em uma única zona releem muitas vezes os mesmos dados de treinamento de um bucket multirregional. A leitura limita o treino, e a equipe não quer mover os dados nem mudar o código. O que ativar?
A) Cloud CDN com o bucket como back-end
B) Anywhere Cache na zona das VMs
C) Memorystore com os arquivos de treino
D) Replicação turbo no bucket existente

## 36 (marque 1)
O setor financeiro precisa que seus relatórios no BigQuery tenham processamento garantido, mesmo quando cientistas de dados rodam consultas pesadas. Fora do fechamento, essa capacidade pode ser aproveitada por todos. O que configurar?
A) Cópia dos dados em outro conjunto, consultado só pelo financeiro sob demanda
B) Consultas do financeiro em modo de lote, com prioridade menor que as interativas
C) Cotas diárias de bytes processados para cada cientista de dados do projeto
D) Reservas separadas, com slots de base para finanças e uso de slots ociosos

## 37 (marque 1)
Um cluster gerenciado de Apache Spark processa lotes noturnos com volume variável. A equipe quer reduzir custo com Spot sem arriscar os blocos do HDFS. Como dimensionar o cluster?
A) Primários Spot em grande número e nenhum trabalhador secundário
B) Primários e secundários padrão, dimensionados para a noite mais pesada
C) Primários padrão fixos e secundários Spot com escalonamento automático
D) Nó mestre Spot e trabalhadores primários padrão, em quantidade fixa

## 38 (marque 1)
Um pipeline grava e apaga 50 TB de arquivos temporários por dia em um bucket próprio. A fatura mostra armazenamento muito acima do volume visível no bucket, que não usa versionamento nem retenção. Qual é o ajuste?
A) Desativar o soft delete nesse bucket temporário
B) Criar uma regra de ciclo de vida de um dia
C) Mudar a classe padrão do bucket para Coldline
D) Ativar o Object Versioning e expirar versões

## 39 (marque 2)
Um job de renderização roda em um grupo gerenciado de Spot VMs. Cada quadro leva 40 minutos, e as retiradas fazem perder quadros quase prontos. Quais medidas reduzem o retrabalho mantendo as Spot VMs? Escolha duas.
A) Reservar capacidade na zona e associar as Spot VMs a essa reserva
B) Aumentar para uma hora o prazo do script de encerramento das VMs
C) Definir a política de manutenção do host das VMs como migração ao vivo
D) Gravar pontos de controle do quadro no Cloud Storage a cada poucos minutos
E) Usar um script de encerramento que salve o estado e devolva a tarefa à fila

## 40 (marque 1)
No GKE, um serviço de processamento deve usar Spot VMs quando houver capacidade e passar automaticamente a VMs padrão quando não houver, voltando às Spot depois. Como configurar?
A) Um HorizontalPodAutoscaler com o mínimo de réplicas igual ao pico de uso
B) Um seletor de nó obrigatório para `cloud.google.com/gke-spot=true` nos pods
C) Uma ComputeClass com prioridades: Spot primeiro, padrão depois, e migração ativa
D) Um node pool só de Spot e um PodDisruptionBudget com 100% dos pods disponíveis

## 41 (marque 1)
Um varejista precisa ter certeza de que conseguirá criar 300 VMs N2 em uma zona específica na semana da Black Friday, hoje daqui a dois dias. O que provisionar?
A) Um desconto por compromisso de uso de um ano para as vCPUs e a memória N2
B) Uma reserva de Compute Engine na zona, com a quantidade e o tipo de máquina
C) Um grupo gerenciado de instâncias com o máximo de 300 VMs e escala por CPU
D) Um aumento da cota de CPUs N2 na região, aprovado antes da data do evento

## 42 (marque 1)
Um serviço do Cloud Run precisa acessar um banco com IP privado na VPC. A equipe quer menor latência e não aceita pagar por instâncias de conector ligadas o tempo todo. O que configurar?
A) Cloud NAT na sub-rede do banco, com IP estático
B) Conector de acesso VPC sem servidor com duas instâncias
C) Saída direta para VPC em uma sub-rede do serviço
D) Entrada restrita a tráfego interno no serviço

## 43 (marque 1)
Um cluster GKE nativo de VPC não consegue mais adicionar nós: a faixa secundária de pods acabou, embora sobrem IPs na sub-rede dos nós. Recriar o cluster não é aceitável. O que fazer?
A) Adicionar uma nova faixa secundária e criar um node pool que a utilize
B) Converter o cluster para o modo baseado em rotas, que não usa a faixa
C) Aumentar o máximo de pods por nó no node pool que já está em produção
D) Expandir a faixa secundária atual com `expand-ip-range`, sem interrupção

## 44 (marque 1)
Desenvolvedores remotos e um CI externo precisam usar `kubectl` em um cluster GKE com nós privados. A empresa quer eliminar bastions e listas de IPs autorizados e controlar o acesso por IAM. O que habilitar?
A) O endpoint do plano de controle baseado em DNS
B) O Cloud NAT na sub-rede dos nós, com IP reservado
C) O endpoint público com redes autorizadas `0.0.0.0/0`
D) O endpoint privado com peering até a rede dos escritórios

## 45 (marque 1)
Uma empresa vai migrar 150 VMs vSphere para o Google Cloud VMware Engine, mantendo o vCenter e o HA do vSphere em produção. Qual é o menor cluster inicial aceitável em uma só zona?
A) Um nó
B) Três nós
C) Seis nós
D) Dois nós

## 46 (marque 1)
Uma empresa tem 800 VMs Linux e Windows no Compute Engine. A auditoria quer patches mensais em janela fixa, zona por zona, e um relatório de conformidade, sem ferramentas de terceiros. O que usar?
A) Implantações recorrentes do Patch, no VM Manager
B) Um script de inicialização que atualize os pacotes
C) Imagens novas todo mês e recriação das 800 VMs
D) Políticas de manutenção do host em modo de migração

## 47 (marque 1)
Todas as VMs com o rótulo `env=prod` devem ter o Agente de operações instalado, inclusive as que forem criadas no futuro, e o estado deve ser corrigido se alguém remover o agente. O que configurar?
A) Uma imagem personalizada com o agente já incluído
B) Um job de patch sob demanda filtrado pelo mesmo rótulo
C) Uma atribuição de política de SO filtrada pelo rótulo
D) Um comando por SSH executado em laço nas VMs atuais

## 48 (marque 1)
Regras de firewall da VPC usam tags de rede para separar camadas. A auditoria apontou que qualquer pessoa com permissão de editar uma VM pode colocar nela a tag `banco` e ganhar acesso. Como corrigir mantendo a segmentação por tag?
A) Migrar para políticas de firewall de rede com tags seguras
B) Trocar os nomes das tags de rede por valores difíceis de adivinhar
C) Dar prioridade numérica mais baixa às regras que citam a tag `banco`
D) Usar rótulos no lugar das tags de rede em todas as regras atuais

## 49 (marque 1)
Uma equipe pequena vai rodar microsserviços em Kubernetes usando a API padrão, sem DaemonSets privilegiados nem ajustes de kernel. Não quer dimensionar nem atualizar nós e prefere pagar pelo que os pods solicitam. O que provisionar?
A) Kubernetes instalado em um grupo gerenciado de VMs
B) Um cluster GKE Standard com autoescalonador de nós
C) Serviços do Cloud Run com o mínimo de instâncias em um
D) Um cluster GKE no modo Autopilot

## 50 (marque 2)
A cada atualização dos nós de um cluster GKE Standard, um serviço com quatro réplicas fica indisponível por minutos. É preciso manter ao menos três réplicas durante a troca dos nós. Quais configurações ajudam? Escolha duas.
A) Um PodDisruptionBudget com `minAvailable: 3` para o serviço
B) Atualização por surto, com `max-surge` 1 e `max-unavailable` 0
C) Um limite de CPU mais alto em cada contêiner das réplicas
D) Um Service do tipo LoadBalancer no lugar do ClusterIP atual
E) Uma janela de manutenção semanal fixada para a madrugada

## 51 (marque 1)
Pods no GKE consomem mensagens de uma assinatura do Pub/Sub. A CPU fica baixa mesmo quando a fila acumula, e o escalonamento por CPU não reage. Como configurar o dimensionamento?
A) HorizontalPodAutoscaler com a métrica externa de mensagens não entregues
B) HorizontalPodAutoscaler por CPU com meta reduzida de 60% para 10%
C) VerticalPodAutoscaler em modo automático nos pods consumidores
D) Autoescalonador de cluster com um mínimo de nós mais alto

## 52 (marque 2)
Uma API em Java no Cloud Run demora 9 segundos para responder à primeira requisição após períodos ociosos. O negócio aceita um pequeno custo fixo para evitar essa espera. Quais ajustes atacam o problema? Escolha duas.
A) Reduzir a simultaneidade para uma requisição
B) Ativar o aumento de CPU na inicialização
C) Limitar o número máximo de instâncias a uma
D) Aumentar o tempo limite da requisição para 60 minutos
E) Definir um número mínimo de instâncias maior que zero

## 53 (marque 1)
Toda noite, 10.000 arquivos independentes precisam ser convertidos por um contêiner que termina ao concluir. O processamento deve ser paralelo, com nova tentativa por tarefa e sem cluster para manter. O que configurar?
A) Um CronJob em um cluster GKE Standard criado para essa carga
B) Um grupo gerenciado de VMs com script de inicialização
C) Um serviço do Cloud Run que recebe uma única requisição HTTP com a lista inteira
D) Um job do Cloud Run com muitas tarefas, disparado pelo Cloud Scheduler

## 54 (marque 1)
Um consumidor de Kafka em contêiner precisa rodar continuamente, puxando mensagens, sem receber requisições HTTP. A equipe já usa Cloud Run e não quer operar Kubernetes. Qual recurso provisionar?
A) Um serviço do Cloud Run
B) Um job do Cloud Run
C) Um pool de workers do Cloud Run
D) Uma função com gatilho HTTP

## 55 (marque 1)
Um serviço do Cloud Run deve ser acionado sempre que qualquer VM for criada no projeto, para registrar o recurso no inventário interno. A equipe não quer escrever um processo que consulte APIs. O que configurar?
A) Um job do Cloud Scheduler que liste as VMs a cada minuto
B) Um gatilho do Eventarc para o evento do Cloud Audit Logs
C) Uma notificação do Cloud Storage no bucket de imagens
D) Um alerta do Cloud Monitoring por uso de CPU das VMs

## 56 (marque 2)
Cientistas de dados treinam modelos em notebooks e cada um executa preparação, treino, avaliação e registro à mão. A empresa quer que o fluxo se repita com os mesmos passos e só registre modelos que passem na avaliação. Quais medidas atendem? Escolha duas.
A) Aumentar a máquina dos notebooks para que o treino termine mais depressa
B) Incluir uma condição que só chame o registro se a métrica atingir o limite
C) Compartilhar um notebook padrão com instruções para cada etapa do fluxo
D) Registrar todos os modelos e excluir os ruins em uma revisão mensal
E) Definir as etapas como componentes no Agent Platform Pipelines

## 57 (marque 1)
Um modelo em produção passou a errar. A equipe usa o Agent Platform Pipelines e precisa descobrir qual versão do conjunto de dados e quais parâmetros geraram aquele modelo. Onde buscar?
A) Nos registros de acesso a dados do endpoint do modelo
B) No painel de latência e erros do endpoint em produção
C) No gráfico de linhagem dos artefatos da execução
D) No histórico de versões do contêiner de predição

## 58 (marque 2)
Um modelo antifraude acerta no treino e falha em produção porque os atributos são calculados de um jeito no BigQuery e de outro na aplicação. É preciso servir os mesmos atributos com baixa latência e treinar com valores da época. O que fazer? Escolha duas.
A) Montar o treino com busca pontual no tempo do histórico no BigQuery
B) Recalcular os atributos na aplicação e exportá-los ao treino por mês
C) Treinar com os valores mais recentes de cada cliente no BigQuery
D) Servir online pelo Feature Store os atributos mantidos no BigQuery
E) Consultar o BigQuery diretamente em cada transação da aplicação

## 59 (marque 1)
Analistas treinaram um modelo de regressão com BigQuery ML. Agora uma aplicação precisa de predições online por um endpoint gerenciado, sem exportar arquivos nem retreinar. Qual é o caminho mais simples?
A) Exportar os dados para CSV e treinar de novo com um contêiner próprio
B) Agendar consultas que gravem predições de todas as entradas possíveis
C) Registrar o modelo no Model Registry e implantá-lo em um endpoint
D) Fazer a aplicação executar `ML.PREDICT` a cada requisição recebida

## 60 (marque 1)
Uma startup precisa de GPUs por cerca de quatro dias seguidos para um ajuste fino. O início pode atrasar algumas horas, mas o job não deve ser interrompido no meio, e o preço importa. Que modelo de consumo escolher?
A) Flex-start
B) Compromisso de três anos
C) Spot
D) Sob demanda

## 61 (marque 1)
Um marketplace recebe milhares de fotos de produtos por hora e quer barrar automaticamente imagens adultas ou violentas antes da publicação. A equipe não quer escrever prompts nem treinar modelos. Qual recurso integrar?
A) Vector Search com embeddings das fotos
B) Document AI com processador de OCR
C) Cloud Vision API com detecção SafeSearch
D) Um modelo de imagem próprio com AutoML

## 62 (marque 1)
Um treinamento usará uma fatia de TPU com vários hosts no GKE. O arquiteto precisa explicar à equipe como o pool de nós se comporta se um dos hosts da fatia falhar. O que é correto?
A) O GKE recria o conjunto inteiro, e o treino volta do último ponto de controle
B) O GKE troca só o host com falha, e o treino segue sem interrupção perceptível
C) Os pods do host perdido vão para nós com CPU até haver outra TPU disponível
D) O pool encolhe um nó, e o treino segue mais lento com os chips que restaram

## 63 (marque 1)
Uma aplicação interna usa um modelo aberto de 9 bilhões de parâmetros, com poucas consultas por hora no expediente e nenhuma à noite. A equipe quer hospedar o modelo em contêiner próprio e não pagar GPU ociosa. Onde implantar?
A) Em um pool do GKE com GPUs e tamanho fixo de um nó
B) Em um serviço do Cloud Run com GPU e mínimo de zero instâncias
C) Em uma VM com GPU, com desconto por compromisso de um ano
D) Em um endpoint do Agent Platform com uma réplica mínima sempre ativa

## 64 (marque 2)
Um treinamento distribuído em 64 VMs com GPU perde metade do tempo sincronizando gradientes entre máquinas. Quais decisões de infraestrutura no AI Hypercomputer atacam o gargalo? Escolha duas.
A) Aumentar os discos de inicialização e os IOPS provisionados em cada VM
B) Distribuir as VMs por três zonas da região, para diluir o tráfego de rede
C) Provisionar as VMs de forma densa, com política de posicionamento compacto
D) Trocar o balanceador interno por um global com cache na borda
E) Usar máquinas com rede RDMA entre GPUs, como as séries A3 Ultra ou A4

## 65 (marque 1)
Um cluster de treinamento com centenas de GPUs precisa de um sistema de arquivos paralelo POSIX, com latência abaixo de um milissegundo, para dados e pontos de controle. A equipe não quer administrar servidores de arquivos. O que usar?
A) Lustre instalado em VMs com SSD local
B) Filestore na camada Basic HDD
C) Google Cloud Managed Lustre
D) Cloud Storage na classe Nearline

## 66 (marque 1)
Sempre que um arquivo novo de rótulos chegar a um bucket, um pipeline de treinamento do Agent Platform deve começar, com o caminho do arquivo como parâmetro. A lógica de partida é mínima e deve ser serverless. O que configurar?
A) Uma regra de ciclo de vida do bucket que copie o arquivo para o pipeline
B) Um agendamento do pipeline a cada cinco minutos, com busca de arquivos novos
C) Uma função do Cloud Run acionada pelo bucket que envia a execução do pipeline
D) Uma instância de notebook ligada o tempo todo, observando a lista do bucket

## 67 (marque 1)
Uma nova versão de um modelo de crédito deve receber 10% das requisições online do mesmo endpoint por uma semana, com volta imediata em caso de problema e sem mudar os clientes. Como configurar no Agent Platform?
A) Criar outro endpoint e pedir que 10% dos clientes troquem o endereço
B) Implantar a versão no mesmo endpoint e dividir o tráfego em 90 e 10
C) Enviar um lote semanal com 10% dos dados à versão nova do modelo
D) Substituir a versão atual e guardar o modelo anterior no Model Registry

## 68 (marque 1)
Um escritório recebe milhares de notas fiscais em PDF, com leiautes variados, e precisa extrair campos como CNPJ, itens de linha e total já estruturados. Qual serviço pré-construído usar?
A) Natural Language API, com análise de entidades
B) Document AI, com um processador de faturas
C) Agent Search, com os PDFs como fonte
D) Cloud Vision API, com detecção de texto

## 69 (marque 1)
Uma emissora quer perguntar, em linguagem natural, o que acontece em horas de vídeo gravado e obter resumos com marcação de tempo que combinem imagem e áudio. O projeto é novo e não deve treinar modelos. O que integrar?
A) A Cloud Vision API aplicada a um quadro por segundo
B) A Speech-to-Text API com marcação de tempo por palavra
C) A Video Intelligence API com detecção de rótulos
D) Um modelo Gemini multimodal com o vídeo como entrada

## 70 (marque 1)
Uma central de atendimento precisa transcrever milhares de gravações telefônicas, separando a fala do cliente e a do atendente, para análise posterior no BigQuery. Qual API é a mais adequada?
A) Speech-to-Text em lote, com diarização de falantes
B) Conversational Agents com gatilho de telefonia
C) Text-to-Speech com vozes distintas por falante
D) Natural Language API com análise de sentimento

## 71 (marque 1)
Um fabricante quer pôr em seu site uma busca com respostas geradas, baseada apenas em manuais públicos e com citações das fontes. O prazo é de duas semanas e não há equipe de ML. O que configurar?
A) Um modelo aberto ajustado com os manuais e servido no GKE
B) Um aplicativo do Agent Search com os manuais como repositório de dados
C) Um índice próprio no Vector Search com pipeline de embeddings
D) Um chatbot com fluxos fixos para as dúvidas mais frequentes

## 72 (marque 2)
Funcionários perdem tempo procurando informações em SharePoint, Jira e Google Drive. A empresa vai adotar o Gemini Enterprise e exige que cada pessoa só receba respostas de documentos que já pode abrir. Quais configurações são necessárias? Escolha duas.
A) Configurar o provedor de identidade usado pelos funcionários
B) Fazer o ajuste fino de um modelo Gemini com os documentos internos
C) Ligar as fontes por conectores que respeitam as permissões de origem
D) Copiar todos os documentos para um bucket com leitura liberada à empresa
E) Pedir no prompt que o assistente não cite documentos confidenciais

## 73 (marque 1)
Uma equipe jurídica quer reunir vinte contratos escolhidos por ela, fazer perguntas com respostas presas a esses documentos e gerar um resumo em áudio, sem projeto de desenvolvimento e com controles corporativos. O que usar?
A) Um agente feito no Agent Development Kit e publicado no Agent Runtime
B) Uma consulta do BigQuery com função de geração de texto em cada contrato
C) O Gemini Notebook corporativo, antigo NotebookLM Enterprise
D) Um tópico do Pub/Sub ligado a uma função que resume cada contrato novo

## 74 (marque 1)
Uma empresa quer usar um modelo aberto do Model Garden com ajuste fino próprio, em máquinas dedicadas no seu projeto, escolhendo o tipo de GPU e o escalonamento. Qual forma de consumo escolher?
A) Contratar Provisioned Throughput para um modelo Gemini da mesma faixa
B) Chamar o modelo aberto como serviço gerenciado, cobrado por token
C) Usar um modelo parceiro pela API, com cota maior aprovada no projeto
D) Implantar o modelo em um endpoint próprio a partir do Model Garden

## 75 (marque 1)
Um banco quer automatizar por voz e chat a segunda via de boleto. O atendimento tem etapas obrigatórias, consulta um sistema interno e deve passar ao humano quando o cliente pedir. O que configurar?
A) A Speech-to-Text API ligada a uma planilha de respostas prontas
B) Um agente do Dialogflow CX com fluxos, webhook e transferência ao humano
C) Um caderno do Gemini Notebook compartilhado com os clientes do banco
D) Um aplicativo do Agent Search com o manual de emissão de boletos

## 76 (marque 1)
Auditores externos precisam ler configurações de recursos de um projeto por 30 dias. O acesso deve cessar sozinho na data combinada, sem depender de alguém lembrar de removê-lo. Como conceder?
A) Papel de Proprietário ao grupo, removido junto com o fim do contrato
B) Chave de uma conta de serviço de leitura, enviada aos auditores e trocada após 30 dias
C) Papel de leitura ao grupo de auditores, com condição de expiração no IAM
D) Papel de leitura ao grupo, com um lembrete no calendário do administrador

## 77 (marque 1)
Várias equipes recebem papéis amplos em seus projetos. A segurança quer garantir que ninguém, exceto um grupo de emergência, possa excluir projetos na organização, mesmo que ganhe um papel com essa permissão. O que criar?
A) Um papel personalizado sem a permissão, atribuído às equipes
B) Uma política de negação na organização, com exceção para o grupo
C) Uma política de limite de acesso principal ligada a cada equipe
D) Um alerta em tempo real para cada exclusão de projeto registrada

## 78 (marque 1)
A segurança teme que funcionários enganados por phishing usem suas contas corporativas para enviar dados a projetos de outra organização onde o atacante lhes deu acesso. Que recurso do IAM limita os recursos que essas identidades podem acessar?
A) Restrição de compartilhamento por domínio
B) Papéis personalizados no nível da organização
C) Recomendações de papéis do IAM
D) Políticas de limite de acesso principal

## 79 (marque 1)
Um engenheiro recebe erro 403 ao ler um bucket, embora diga ter o papel correto no projeto. Existem políticas de negação e condições na hierarquia. Como descobrir a causa com menos esforço?
A) Procurar no Recomendador os papéis sugeridos para o usuário
B) Consultar o Solucionador de problemas de política com usuário, recurso e permissão
C) Exportar todas as políticas da organização e comparar os arquivos à mão
D) Conceder Proprietário ao usuário e retirar papéis até o erro reaparecer

## 80 (marque 1)
Um projeto de dois anos acumulou contas com o papel básico de Editor. A arquiteta quer reduzir os privilégios com base no uso real, com o mínimo de risco de interromper o trabalho. Por onde começar?
A) Trocar imediatamente todos os Editores pelo papel de Leitor
B) Aplicar em etapas as recomendações de papéis geradas pelo IAM
C) Pedir que cada usuário liste as permissões de que precisa
D) Criar um papel único com as permissões mais comuns da empresa

## 81 (marque 1)
Administradores de banco precisam de um papel poderoso em produção só durante incidentes, por até duas horas, com justificativa e aprovação do líder. Fora disso, não devem ter o acesso. O que configurar?
A) Um papel permanente com alerta para cada uso fora dos incidentes
B) Um direito no Privileged Access Manager com aprovação e duração máxima
C) Uma conta compartilhada de emergência com a senha guardada em um cofre
D) Um papel personalizado com menos permissões, sempre atribuído ao grupo

## 82 (marque 2)
Uma revisão encontrou VMs que usam a conta de serviço padrão do Compute Engine com o papel de Editor. As VMs só leem um bucket. Quais ações corrigem o excesso e evitam que ele volte em projetos novos? Escolha duas.
A) Aplicar a política da organização que impede papéis básicos às contas padrão
B) Associar às VMs uma conta de serviço própria, só com leitura no bucket
C) Gerar uma chave da conta padrão e distribuí-la apenas às VMs que leem
D) Excluir a conta padrão e deixar todas as VMs do projeto sem identidade
E) Limitar os escopos de acesso das VMs e manter o papel de Editor na conta

## 83 (marque 1)
Desenvolvedores baixam chaves JSON de uma conta de serviço para rodar o Terraform em seus notebooks. A segurança quer acabar com essas chaves sem dar aos desenvolvedores os papéis de produção diretamente. O que adotar?
A) Representação da conta de serviço, com o papel Criador de token para o grupo
B) Uma VM compartilhada com a conta associada, acessada por todos via SSH
C) Chaves JSON renovadas todo mês por um processo automático de rotação
D) Chaves JSON guardadas no Secret Manager e baixadas a cada execução

## 84 (marque 1)
Um pipeline do GitHub Actions implanta em produção no Google Cloud com uma chave de conta de serviço guardada como segredo do repositório. Como eliminar a chave e limitar o acesso a um único repositório?
A) Uma chave nova por execução, criada pelo próprio pipeline ao iniciar
B) Workforce Identity Federation com o GitHub como provedor dos desenvolvedores
C) Workload Identity Federation com condição sobre o atributo do repositório
D) Identity-Aware Proxy diante da API do Cloud Build, com o IP do GitHub

## 85 (marque 1)
Pods de um cluster GKE leem segredos e buckets com a conta de serviço do nó, então qualquer pod do nó tem os mesmos acessos. Como dar a cada aplicação só as suas permissões, sem chaves?
A) Workload Identity Federation para GKE, com uma conta do Kubernetes por aplicação
B) NetworkPolicy que bloqueie o tráfego entre os pods das aplicações
C) Um node pool por aplicação, todos com a mesma conta de serviço nos nós
D) Um Secret do Kubernetes por aplicação, contendo a chave de sua conta de serviço

## 86 (marque 1)
Uma empresa usa o Microsoft Entra ID e quer que 5.000 funcionários acessem o Google Cloud com as contas atuais, sem criar nem sincronizar usuários no Cloud Identity. O que projetar?
A) Google Cloud Directory Sync com envio diário dos usuários
B) Workload Identity Federation com um provedor OIDC do Entra ID
C) Workforce Identity Federation com o Entra ID como provedor
D) Contas do Gmail pessoais adicionadas aos grupos do IAM

## 87 (marque 1)
Uma empresa com três unidades de negócio quer políticas diferentes para produção e desenvolvimento, administração delegada por unidade e regras de segurança comuns a todos. Que hierarquia de recursos propor?
A) Todos os projetos na raiz, com as políticas definidas em cada projeto
B) Pastas por unidade, com subpastas por ambiente, e regras comuns na organização
C) Um projeto por unidade, com rótulos que indiquem o ambiente de cada recurso
D) Uma organização por unidade, com cópias manuais das regras comuns de segurança

## 88 (marque 2)
Ao montar uma organização nova, o arquiteto quer que a perda de uma única conta não comprometa todo o ambiente. Quais medidas de separação de funções adotar para os papéis do topo? Escolha duas.
A) Conceder Proprietário na organização a cada líder técnico, para haver redundância
B) Reservar o Superadministrador do Cloud Identity para tarefas raras, com MFA forte
C) Criar chaves de conta de serviço com papel de Administrador e guardá-las impressas
D) Usar uma só conta para os dois papéis, com senha dividida entre dois diretores
E) Dar Administrador da organização a um grupo distinto dos superadministradores

## 89 (marque 1)
Uma equipe compartilhou um conjunto de dados com uma conta pessoal do Gmail. A empresa quer impedir que qualquer política do IAM na organização inclua identidades externas, exceto as de um parceiro. O que aplicar?
A) Uma varredura noturna que remova principais externos das políticas
B) Uma regra de firewall hierárquica que bloqueie os IPs do Gmail
C) O Private Google Access em todas as sub-redes da organização
D) A política da organização de compartilhamento restrito por domínio

## 90 (marque 1)
A segurança quer proibir IPs externos em VMs de toda a organização, mas teme quebrar cargas que ninguém mapeou. Qual é a forma mais segura de introduzir a política?
A) Aplicá-la em modo de simulação e analisar as violações antes de impor
B) Impor só nos projetos novos e deixar os antigos sem data de revisão
C) Impor na organização e abrir exceções conforme surgirem reclamações
D) Pedir às equipes uma planilha com as VMs que usam IP externo

## 91 (marque 1)
Uma política da organização bloqueia IPs externos em VMs. Alguns projetos de borda precisam de exceção, espalhados por várias pastas, e a lista muda sempre. Como dar a exceção sem reorganizar a hierarquia?
A) Rótulos nos projetos, lidos pela mesma política da organização
B) Regras condicionais da política, baseadas em uma tag de recurso
C) Uma política própria escrita à mão em cada projeto de exceção
D) Uma pasta de exceções, com mudança dos projetos a cada alteração

## 92 (marque 1)
A equipe central quer bloquear SSH vindo da internet em todas as VPCs da organização. As equipes dos projetos continuam criando as próprias regras, mas não podem anular esse bloqueio. O que implantar?
A) Uma política de firewall hierárquica na organização negando a porta 22
B) Uma ação `goto_next` para a porta 22 na política hierárquica
C) Uma política do Cloud Armor em todos os projetos da organização
D) Uma regra de firewall com prioridade 0 em cada VPC existente

## 93 (marque 1)
Um atacante com credenciais válidas de um analista poderia copiar dados do BigQuery para um projeto dele. A empresa já usa IAM com privilégio mínimo. Que controle adicional impede essa cópia para fora?
A) Registros de acesso a dados com alerta para grandes consultas
B) Uma regra de negação de saída no firewall das VPCs do projeto
C) Chaves gerenciadas pelo cliente em todos os conjuntos de dados
D) Um perímetro do VPC Service Controls ao redor dos projetos de dados

## 94 (marque 1)
Um perímetro do VPC Service Controls protege projetos de dados. Um parceiro precisa que uma conta de serviço específica, em um projeto fora do perímetro, leia objetos do Cloud Storage de um único projeto. Como permitir com o menor alcance?
A) Um nível de acesso que aceite qualquer IP do país do parceiro
B) Uma regra de entrada limitada à conta, ao projeto e à leitura no Cloud Storage
C) Uma ponte de perímetro entre os projetos de dados e o projeto do parceiro
D) A retirada do Cloud Storage da lista de serviços restritos do perímetro

## 95 (marque 1)
Funcionários só devem usar o console e as APIs do Google Cloud a partir de notebooks da empresa com disco cifrado e tela bloqueada, de qualquer lugar e sem VPN. O que projetar?
A) Uma lista de IPs dos escritórios como condição de todos os acessos ao console
B) Acesso baseado no contexto, com níveis que avaliem a postura do dispositivo
C) Autenticação em dois fatores obrigatória para todos os usuários do domínio
D) Uma VPC com Private Service Connect para as APIs acessadas pelos notebooks

## 96 (marque 1)
Uma empresa mantém um bastion com IP público para acessar VMs por SSH. O requisito é eliminar IPs públicos, controlar o acesso por identidade e registrar quem entrou. O que adotar?
A) Encaminhamento TCP do Identity-Aware Proxy, com OS Login
B) Um novo bastion com IP público e lista de IPs de origem permitidos
C) Cloud NAT na sub-rede, com encaminhamento da porta 22 para as VMs
D) Chaves SSH nos metadados do projeto, com rotação a cada trimestre

## 97 (marque 1)
Prestadores usam navegadores em máquinas próprias para abrir um sistema interno publicado pelo IAP. A empresa quer impedir download e cópia de dados sensíveis e analisar arquivos suspeitos no navegador. O que acrescentar?
A) VPC Service Controls
B) Google Cloud Armor
C) Cloud NGFW Enterprise
D) Chrome Enterprise Premium

## 98 (marque 2)
Uma auditoria pede que quem administra chaves criptográficas não consiga ler os dados que elas protegem, e que quem usa os dados não gerencie as chaves. Quais decisões no Cloud KMS atendem? Escolha duas.
A) Guardar as chaves no projeto dos dados e dar Editor ao time de segurança
B) Conceder Administrador do KMS e Criptografador/Descriptografador ao mesmo grupo
C) Manter as chaves em um projeto dedicado, sem Proprietário atribuído às equipes
D) Dar Administrador do KMS à segurança e uso da chave só ao agente do serviço
E) Exportar uma cópia da chave para o time de dados guardar em um cofre próprio

## 99 (marque 1)
Uma empresa descobriu que um desenvolvedor aprovou, compilou e implantou sozinho uma mudança em produção. O regulador exige que nenhuma pessoa controle o fluxo inteiro. Como redesenhar os acessos?
A) Papel de Editor em produção apenas aos desenvolvedores mais experientes
B) Revisão obrigatória por outra pessoa e implantação feita só pelo pipeline
C) Uma conta compartilhada de implantação, usada por todos com aviso prévio
D) Registro detalhado das implantações, com revisão ao fim de cada trimestre

## 100 (marque 1)
Uma seguradora precisa decidir a frequência de rotação das chaves dos seus conjuntos do BigQuery e poder tornar os dados ilegíveis desativando a chave. A chave pode ficar no Google Cloud. Qual opção atende com menor esforço?
A) Cifra na aplicação antes de cada carga, com biblioteca própria
B) Criptografia padrão em repouso, com chaves do Google
C) Chaves em um HSM local, ligado por meio do Cloud EKM
D) Chaves gerenciadas pelo cliente (CMEK) no Cloud KMS

## 101 (marque 1)
Uma versão de chave do Cloud KMS usada em um bucket pode ter sido exposta. A equipe rotacionou a chave e concluiu que todos os objetos já estavam protegidos pela nova versão. O que o arquiteto deve apontar?
A) A rotação manual não vale para buckets, apenas a rotação programada
B) A versão anterior foi destruída, e os objetos antigos ficaram ilegíveis
C) Os objetos são recifrados pelo Cloud KMS em segundo plano por 30 dias
D) Os objetos antigos seguem na versão anterior até serem regravados

## 102 (marque 1)
Um administrador agendou por engano, há dez dias, a destruição da versão de chave que protege um arquivo histórico. A chave usa o prazo padrão. O que é possível fazer?
A) Criar outra versão da chave para ler os dados antigos
B) Restaurar a versão da chave e depois reativá-la
C) Recuperar os objetos pelo soft delete do bucket
D) Pedir ao suporte uma cópia do material da chave

## 103 (marque 1)
Por contrato, um órgão público exige que as chaves que protegem seus dados nunca fiquem armazenadas na infraestrutura do Google, embora os dados estejam no BigQuery. O que projetar?
A) Autokey com criação sob demanda para cada conjunto de dados
B) Chaves importadas para o Cloud KMS a partir de um HSM local
C) Cloud External Key Manager com um gerenciador de chaves parceiro
D) Cloud HSM com chaves geradas em módulos certificados

## 104 (marque 1)
Dezenas de equipes precisam de CMEK em seus recursos, e o time de segurança virou gargalo criando chaves e permissões. A empresa quer automatizar isso sem dar às equipes a gestão das chaves. O que habilitar?
A) Administrador do KMS para todas as equipes
B) Importação de chaves geradas pelas próprias equipes
C) Uma única chave compartilhada por todos os recursos
D) Cloud KMS Autokey nas pastas das equipes

## 105 (marque 1)
A criação de um bucket com CMEK falha com erro de permissão na chave, embora o administrador que executa o comando tenha todos os papéis no projeto. Qual é a causa mais provável?
A) O projeto precisa ter um perímetro do VPC Service Controls ativo
B) O agente de serviço do Cloud Storage não pode usar a chave
C) O bucket precisa existir antes, e a CMEK só entra em uma edição posterior
D) O administrador não tem uma chave SSH registrada no projeto

## 106 (marque 1)
Um banco deve provar que as chaves de assinatura de transações são geradas e usadas em módulos de hardware certificados FIPS de nível 3. A equipe não quer operar equipamentos. O que escolher?
A) Chaves do Cloud KMS com nível de proteção HSM
B) Chaves guardadas como segredos no Secret Manager
C) Chaves do Cloud KMS com nível de proteção software
D) Chaves em um vTPM de VMs protegidas

## 107 (marque 2)
Uma política interna exige que todos os novos buckets e conjuntos do BigQuery usem CMEK, e apenas com chaves do projeto central de segurança. Quais restrições da política da organização impõem isso? Escolha duas.
A) `storage.uniformBucketLevelAccess`, em toda a organização
B) `gcp.restrictNonCmekServices`, listando os dois serviços
C) `iam.allowedPolicyMemberDomains`, com o domínio da empresa
D) `gcp.resourceLocations`, com a região do projeto central
E) `gcp.restrictCmekCryptoKeyProjects`, com o projeto central

## 108 (marque 2)
A senha de um banco fica no Secret Manager e deve mudar a cada 30 dias, sem derrubar a aplicação caso a senha nova tenha problema. Quais decisões de projeto atendem? Escolha duas.
A) Apagar a versão antiga no mesmo instante em que a nova é gravada
B) Apontar a aplicação para uma versão ou alias controlado, e não para `latest`
C) Programar a rotação do segredo e tratar o aviso do Pub/Sub com uma função
D) Gravar a senha em uma variável de ambiente fixa na imagem do contêiner
E) Confiar que o Secret Manager altere sozinho a senha dentro do banco

## 109 (marque 1)
Um serviço do Cloud Run guarda a chave de uma API de pagamentos em uma variável de ambiente em texto simples. Qualquer pessoa com leitura do serviço a enxerga. Qual é a correção mais adequada?
A) Dar aos desenvolvedores um papel sem a leitura do serviço em produção
B) Mover o valor para um arquivo no repositório privado do código
C) Codificar o valor em Base64 e manter a mesma variável de ambiente
D) Guardar no Secret Manager e dar leitura só à identidade do serviço

## 110 (marque 1)
Dois hospitais processam juntos dados de pacientes em VMs e exigem que os dados fiquem cifrados também na memória, durante o uso, inclusive em relação ao operador da nuvem. O código não pode ser reescrito. O que usar?
A) Nós de locatário único
B) VMs protegidas (Shielded VMs)
C) Confidential VMs
D) Discos cifrados com CMEK

## 111 (marque 1)
Analistas precisam consultar uma tabela de clientes no BigQuery, mas a coluna de CPF deve aparecer mascarada para eles e completa para a equipe de fraude. Não se quer manter cópias da tabela. O que configurar?
A) Política de acesso por linha, filtrando os clientes com CPF preenchido
B) CMEK diferente para a tabela, com a chave liberada apenas à fraude
C) Tag de política na coluna, com regra de mascaramento para os analistas
D) Duas tabelas, uma completa e uma sem CPF, sincronizadas a cada hora

## 112 (marque 1)
Uma tabela única de vendas no BigQuery atende todas as filiais. Cada gerente só pode ver as vendas da própria região, usando os mesmos painéis e consultas. O que implementar?
A) Um filtro de região aplicado apenas dentro dos painéis
B) Tags de política na coluna de região, com mascaramento
C) Expiração de partições com base na região de cada venda
D) Políticas de acesso no nível da linha, por região e grupo

## 113 (marque 1)
Um aplicativo de saúde grava anotações no Cloud Storage. O requisito é que o Google nunca receba o conteúdo em claro, nem no momento da gravação. Que abordagem de criptografia projetar?
A) Cifra no lado do cliente, com uma biblioteca como o Tink, antes do envio
B) CMEK no bucket, com a chave mantida em um projeto só da equipe de segurança
C) Chaves fornecidas pelo cliente (CSEK) enviadas em cada requisição de gravação
D) TLS mútuo entre o aplicativo e a API, com certificados próprios da empresa

## 114 (marque 1)
Somente imagens de contêiner compiladas pelo pipeline oficial e aprovadas nos testes podem rodar no GKE de produção. Uma imagem enviada à mão ao repositório deve ser recusada na implantação. O que implementar?
A) Política de tags imutáveis no repositório de imagens de produção
B) Verificação de vulnerabilidades no Artifact Registry a cada envio
C) Autorização binária exigindo atestações assinadas pelo pipeline
D) Permissão de leitura do repositório só para os nós do cluster

## 115 (marque 2)
Após um ataque à cadeia de suprimentos em um fornecedor, a empresa quer saber de qual código saiu cada imagem e impedir que o ambiente de compilação alcance a internet livremente. Quais medidas adotar com o Cloud Build? Escolha duas.
A) Usar pools privados sem IP externo, ligados a uma rede controlada
B) Compilar nas máquinas dos desenvolvedores e enviar só a imagem final
C) Gerar e verificar a procedência SLSA das imagens compiladas
D) Dar à conta de compilação o papel de Editor, para evitar falhas de permissão
E) Marcar as imagens com a tag `latest` e com a data de compilação

## 116 (marque 1)
Foi divulgada uma falha crítica em uma biblioteca comum. A segurança precisa saber rapidamente quais imagens do Artifact Registry a contêm e receber novos avisos conforme as bases de falhas mudarem. O que habilitar?
A) Artifact Analysis com verificação automática das imagens
B) Registros de acesso a dados do Artifact Registry
C) Security Health Analytics nos projetos com repositórios
D) Web Security Scanner apontado para cada aplicação

## 117 (marque 1)
As compilações baixam pacotes Python diretamente da internet. A segurança quer um ponto único e controlado de entrada, com cópia local das versões usadas e possibilidade de bloquear a saída direta. O que implantar?
A) Uma cópia dos pacotes em cada repositório de código da empresa
B) Uma regra que permita só conexões HTTPS para qualquer destino
C) Um repositório remoto do Artifact Registry apontado para o PyPI
D) Um Cloud NAT com IP fixo para as máquinas de compilação

## 118 (marque 1)
Um chatbot usa um modelo hospedado em outra nuvem. A empresa quer detectar injeção de prompt, tentativas de jailbreak e vazamento de dados sensíveis nas entradas e saídas, com um serviço do Google Cloud. O que integrar?
A) Uma instrução de sistema que proíba revelar dados sensíveis
B) Os filtros de segurança nativos do Gemini, ativados no projeto
C) Uma política do Cloud Armor com regras contra injeção de SQL
D) A API do Model Armor, chamada antes e depois do modelo

## 119 (marque 1)
Dezenas de equipes criam seus próprios modelos de política do Model Armor. A segurança descobriu que alguns desligaram a detecção de injeção de prompt. Como garantir um mínimo em todos os projetos?
A) Definir configurações mínimas (floor settings) na organização
B) Publicar um guia com os filtros recomendados a cada equipe
C) Criar um só modelo de política e copiá-lo em cada projeto
D) Aumentar as cotas da API do Model Armor nos projetos

## 120 (marque 1)
Uma operadora quer ajustar um modelo de linguagem com transcrições de atendimento que contêm nomes, CPFs e telefones. O modelo não pode memorizar esses dados, mas o texto deve continuar útil. O que fazer antes do ajuste?
A) Instruir o modelo ajustado a nunca repetir dados pessoais nas respostas
B) Cifrar o bucket das transcrições com uma chave própria do cliente
C) Desidentificar as transcrições com o Sensitive Data Protection
D) Filtrar as respostas em produção e manter o conjunto de treino original

## 121 (marque 2)
Um agente de IA lê e-mails de clientes e pode chamar ferramentas que consultam pedidos e emitem reembolsos. Um e-mail com instruções escondidas fez o agente reembolsar um golpista. Quais mudanças de projeto limitam esse risco? Escolha duas.
A) Pôr no prompt que e-mails nunca devem conter instruções maliciosas
B) Usar a conta de serviço de um administrador, para auditar em um só lugar
C) Dar ao agente identidade própria, com permissão mínima em cada ferramenta
D) Exigir confirmação humana para reembolsos acima de um valor
E) Aumentar a temperatura do modelo, para respostas menos previsíveis

## 122 (marque 1)
Um modelo de crédito em um endpoint do Agent Platform só pode ser chamado por aplicações da VPC, por endereço privado, e seus artefatos não podem ser copiados para fora da empresa. Qual combinação projetar?
A) Endpoint privado com Private Service Connect e projeto em um perímetro de serviço
B) Endpoint privado com peering e papel de Editor para as aplicações da VPC
C) Endpoint público com chave de API e bucket de artefatos com nome difícil de prever
D) Endpoint público com limitação por IP na aplicação e registro de todas as chamadas

## 123 (marque 1)
Cientistas baixam modelos prontos de repositórios públicos e os implantam em produção. A segurança teme arquivos que executem código ao serem carregados. Que processo adotar?
A) Aceitar formatos sem código, verificar os arquivos e publicar só pelo registro interno
B) Converter os nomes dos arquivos para um padrão interno antes de cada implantação
C) Permitir qualquer formato, desde que o modelo tenha muitos downloads e boas avaliações
D) Carregar os modelos direto em produção e observar o consumo de CPU por uma semana

## 124 (marque 2)
Uma clínica dos Estados Unidos vai armazenar prontuários protegidos pela HIPAA no Google Cloud. Quais condições precisa cumprir antes de carregar esses dados? Escolha duas.
A) Usar somente produtos cobertos pelo BAA para esses dados
B) Obter um certificado HIPAA emitido pelo Google para o projeto
C) Hospedar todos os dados no data center da própria clínica
D) Aceitar com o Google o contrato de associado comercial (BAA)
E) Publicar os registros de acesso aos prontuários para os pacientes

## 125 (marque 1)
Uma editora vai lançar nos Estados Unidos um aplicativo educativo para crianças de 8 a 11 anos. O marketing quer coletar nome, localização e contatos já no cadastro. Que orientação de projeto atende à COPPA?
A) Pedir à criança que marque uma caixa declarando ter mais de 13 anos
B) Coletar tudo e cifrar com CMEK, já que a cifra dispensa o consentimento
C) Obter consentimento verificável dos pais e coletar só o necessário
D) Guardar os dados fora dos Estados Unidos para afastar a lei

## 126 (marque 1)
Um titular pediu a eliminação de seus dados. A empresa os apaga dos bancos ativos, mas os backups imutáveis só expiram em um ano. O projeto precisa tornar esses dados irrecuperáveis já, sem alterar backups. Que técnica prever?
A) Cifrar os dados de cada titular com chave própria e destruí-la no pedido
B) Mascarar os dados do titular nas consultas ao banco ativo
C) Reduzir a retenção dos backups atuais para apenas um dia
D) Restaurar cada backup, apagar o titular e gravar o backup novamente

## 127 (marque 1)
Um órgão exige que nenhum recurso de dados seja criado fora do Brasil, em nenhum projeto de uma pasta, mesmo por engano. A equipe quer um controle preventivo simples, sem pacote de conformidade. O que aplicar?
A) Um relatório semanal do Cloud Asset Inventory com a região de cada recurso
B) Um rótulo `pais=brasil` obrigatório em todos os recursos da pasta
C) Uma VPC com sub-redes apenas em `southamerica-east1` na pasta
D) A restrição `gcp.resourceLocations` na pasta, com os locais do Brasil

## 128 (marque 1)
Um fornecedor do governo dos Estados Unidos precisa de um ambiente com localização de dados, restrição de equipe de suporte e controles do FedRAMP High já aplicados, com aviso de desvios. Qual é o caminho de menor esforço?
A) Contratar apenas o Premium Support para os projetos em questão
B) Ativar o VPC Service Controls em todos os projetos da empresa
C) Montar as políticas da organização uma a uma, seguindo a norma
D) Criar uma pasta do Assured Workloads com o limite de dados correspondente

## 129 (marque 1)
Um governo europeu quer usar o Google Cloud, mas exige que uma empresa local e independente administre as chaves externas e aprove acessos administrativos do Google. Que oferta atende?
A) Sovereign Controls by Partners
B) Uma organização separada para o governo
C) Cloud HSM em uma região europeia
D) Acordo de tratamento de dados com o Google

## 130 (marque 1)
Um banco exige autorizar previamente cada acesso de funcionários do Google aos seus dados, por exemplo em um chamado de suporte. Só receber um registro depois não basta. O que habilitar?
A) Registros de acesso a dados em todos os serviços
B) Identity-Aware Proxy no console do Google Cloud
C) Access Approval, com o Access Transparency ativo
D) Access Transparency, com alerta por e-mail

## 131 (marque 1)
Uma empresa usa chaves externas no Cloud EKM e quer que o uso da chave seja negado quando o motivo não for uma requisição do próprio cliente. O que combinar com o gerenciador externo?
A) Key Access Justifications
B) Tags de política do BigQuery
C) Rotação diária da chave externa
D) Atestação de imagens na implantação

## 132 (marque 1)
Uma loja recebe números de cartão no site e os repassa a dez sistemas internos, todos hoje no escopo do PCI DSS. Nove só precisam identificar o cliente de forma consistente. Como reduzir o escopo?
A) Mover os dez sistemas para o mesmo projeto, a fim de concentrar os controles
B) Mostrar só os quatro últimos dígitos nas telas dos dez sistemas internos
C) Cifrar os discos dos dez sistemas com CMEK e fazer rotação das chaves a cada mês
D) Trocar o número por um token logo na entrada e isolar o cofre em projeto próprio

## 133 (marque 2)
O ambiente que processa cartões divide projeto e rede com um blog e ferramentas internas. O avaliador do PCI quer ver segmentação. Quais mudanças criam limites claros? Escolha duas.
A) Negar o tráfego por padrão e liberar só os fluxos documentados
B) Instalar o blog em outra zona da mesma sub-rede compartilhada
C) Mover o processamento de cartões para um projeto e uma VPC exclusivos
D) Aplicar rótulos `pci=sim` às VMs que tratam dados de cartão
E) Aumentar a retenção dos registros de todas as VMs do projeto

## 134 (marque 1)
O diretor de uma fintech afirma que, como o Google Cloud é certificado no PCI DSS, a aplicação da empresa também está em conformidade. Como o arquiteto deve responder?
A) A certificação do Google não tem utilidade, e tudo deve ser reavaliado
B) A certificação vale para a aplicação se ela usar apenas serviços gerenciados
C) A certificação cobre a infraestrutura; a empresa deve avaliar sua parte
D) A afirmação está certa, desde que todos os recursos fiquem em uma só região

## 135 (marque 1)
Um cliente corporativo pediu à empresa o relatório SOC 2 do Google Cloud, como parte da avaliação de fornecedores. Como obtê-lo?
A) Nos registros de auditoria, filtrando eventos do sistema do último ano
B) No Compliance Reports Manager, respeitando a confidencialidade
C) No Security Command Center, exportando as descobertas da organização
D) Em um chamado que peça uma visita de auditoria ao data center

## 136 (marque 1)
Uma empresa SaaS quer provar a clientes que seus controles de segurança funcionaram de forma contínua ao longo de meses, e não apenas que foram bem desenhados. Que relatório buscar?
A) SOC 2 Tipo I
B) SOC 1 Tipo II
C) SOC 2 Tipo II
D) SOC 3

## 137 (marque 1)
A auditoria pergunta quem leu determinados objetos de um bucket com dados pessoais no último mês. A equipe só encontra registros de criação e de mudança de permissões. O que faltava configurar?
A) Os registros de atividade do administrador do projeto
B) Os registros de política negada do VPC Service Controls
C) Os registros de auditoria de acesso a dados do Cloud Storage
D) Os registros de eventos do sistema do Compute Engine

## 138 (marque 2)
A norma exige guardar os registros de auditoria de toda a organização por sete anos, sem que administradores dos projetos possam apagá-los ou encurtar o prazo. Quais decisões atendem? Escolha duas.
A) Fixar a retenção de sete anos no bucket de logs e bloqueá-lo
B) Aumentar para sete anos a retenção dos buckets `_Required` dos projetos
C) Dar Leitor de logs aos administradores dos projetos de origem
D) Enviar os registros, por coletor da organização, a um projeto só da segurança
E) Exportar os registros em CSV para a estação de trabalho do auditor

## 139 (marque 1)
Um auditor precisa ler todos os registros de auditoria de um projeto, inclusive os de acesso a dados, sem poder alterar nada. Com o papel Leitor de logs, ele não vê os de acesso a dados. Que papel conceder?
A) Leitor do Monitoring
B) Leitor de registros privados
C) Gravador de registros
D) Administrador do Logging

## 140 (marque 1)
Uma empresa tem 3.000 tabelas no BigQuery e não sabe quais contêm dados pessoais. Precisa de um inventário que se atualize com tabelas novas e indique o risco, sem inspecionar cada uma à mão. O que usar?
A) Uma busca por nomes de colunas como `cpf` e `email`
B) A descoberta do Sensitive Data Protection na organização
C) Um job de inspeção completo e único em cada tabela
D) Rótulos preenchidos pelos donos de cada tabela

## 141 (marque 1)
Um time de análise precisa cruzar compras e atendimentos pelo CPF sem ver o número real. O mesmo CPF deve gerar sempre o mesmo valor, e só a equipe de privacidade poderá reverter. Que transformação escolher?
A) Criptografia determinística com chave protegida pelo Cloud KMS
B) Substituição de cada CPF pelo nome do tipo de informação
C) Hash criptográfico com chave, guardado nas duas tabelas
D) Mascaramento que mantém só os dois últimos dígitos

## 142 (marque 1)
Um cliente europeu pergunta quem é o dono dos dados que ele envia ao Google Cloud e com que finalidade o Google pode tratá-los. Onde o arquiteto encontra a resposta com valor contratual?
A) No adendo de tratamento de dados do Google Cloud
B) Na página de preços e cotas de cada produto
C) Na documentação do Well-Architected Framework
D) No SLA dos serviços usados pelo cliente

## 143 (marque 1)
A segurança quer medir todos os dias a aderência dos projetos ao benchmark CIS do Google Cloud, com descobertas por recurso e orientação de correção, sem ferramenta de terceiros. O que ativar?
A) Network Intelligence Center em cada VPC
B) Security Command Center na camada Premium
C) Cloud Asset Inventory com exportação diária
D) Active Assist com recomendações de custo

## 144 (marque 1)
Uma política europeia exige que os registros de novos projetos, inclusive os dos buckets `_Default` e `_Required`, sejam armazenados na União Europeia. Qual é a configuração adequada?
A) Criar as VMs dos novos projetos somente em regiões europeias
B) Excluir os coletores `_Required` e recriá-los na Europa
C) Mover os buckets `_Required` atuais para uma região europeia
D) Definir o local de armazenamento padrão do Logging na organização

## 145 (marque 1)
Uma revisão achou CPFs e tokens de sessão nos logs de uma aplicação, visíveis a todo o suporte. Qual correção de projeto trata a causa?
A) Reduzir a retenção dos registros da aplicação de 30 para sete dias
B) Cifrar o bucket de logs com uma chave gerenciada pelo cliente
C) Remover ou mascarar esses campos na aplicação antes de gravar o log
D) Pedir ao suporte que assine um novo termo de confidencialidade