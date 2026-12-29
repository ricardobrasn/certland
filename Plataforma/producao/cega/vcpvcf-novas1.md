## 1 (marque 1)
Uma empresa já virtualizou todos os servidores, mas cada VM nova depende de um chamado e de três equipes. A diretoria quer evoluir para uma nuvem privada de verdade. Qual mudança caracteriza essa evolução?
A) Aumentar o número de VMs por host para reduzir a quantidade de servidores
B) Oferecer consumo por autosserviço, com automação e medição de uso
C) Comprar servidores mais novos com suporte da mesma fabricante
D) Transferir todas as VMs para a infraestrutura compartilhada de um provedor público

## 2 (marque 1)
Um diretor afirma que a empresa só terá nuvem privada se construir um data center próprio. Qual resposta corrige essa ideia?
A) Ela só existe quando a empresa também mantém contas em nuvem pública
B) Ela pode rodar em colocation ou em provedor, desde que o ambiente seja dedicado à empresa
C) Ela exige data center próprio, mas a operação diária pode ser terceirizada
D) Ela pode rodar em qualquer lugar, inclusive dividindo hosts com outros clientes do provedor

## 3 (marque 1)
Um órgão público precisa manter os dados dos cidadãos em território nacional, sob seus próprios controles de acesso e de auditoria. Qual característica da nuvem privada justifica sua adoção nesse caso?
A) A garantia automática de conformidade com as leis do país
B) O controle sobre a localização e a segurança dos dados
C) A elasticidade ilimitada, sem planejamento de capacidade
D) A ausência de qualquer custo de operação da infraestrutura

## 4 (marque 2)
Uma varejista tem sistemas legados em VMs, serviços novos em Kubernetes e um projeto de IA com GPU. Hoje cada um roda em uma plataforma separada. Quais dois ganhos uma nuvem privada moderna como o VCF oferece nesse cenário? Escolha duas.
A) Converter automaticamente as aplicações legadas em microsserviços
B) Eliminar a necessidade de backup das aplicações críticas
C) Dispensar o planejamento de capacidade de GPU, memória e disco
D) Aplicar um modelo operacional único às várias cargas
E) Rodar VMs, contêineres e cargas com GPU na mesma plataforma

## 5 (marque 1)
Uma seguradora roda na nuvem pública um sistema com uso alto e constante, 24 horas por dia, e enfrenta cobranças imprevisíveis de tráfego de saída. Qual argumento sustenta levar essa carga para uma nuvem privada?
A) Uma carga estável e previsível aproveita bem a capacidade dedicada, com custo mais previsível
B) A nuvem privada não tem custo de rede, de energia nem de licenças
C) A nuvem privada elimina a necessidade de equipe técnica
D) Uma carga estável precisa de elasticidade imediata, que só a nuvem privada oferece

## 6 (marque 1)
Duas divisões da mesma empresa vão dividir a nuvem privada, cada uma com sua equipe, sua cota e seus usuários, sem ver os recursos da outra. Qual princípio de nuvem privada atende a esse pedido?
A) Portabilidade das cargas entre locais
B) Alta disponibilidade entre hosts físicos
C) Multilocação dentro da organização
D) Consolidação de servidores subutilizados

## 7 (marque 1)
Um integrador implanta dezenas de vCenter 9.0 iguais em laboratórios e quer executar a implantação por script, sem interação com telas. O que ele deve usar?
A) A vCenter Management Interface, na porta 5480
B) O vSphere Client, com um modelo de VM do vCenter já configurado
C) O instalador CLI do vCenter, com um arquivo JSON de configuração
D) O instalador GUI do vCenter, executado uma vez para cada laboratório

## 8 (marque 2)
Um administrador planeja o backup baseado em arquivos do vCenter 9.0, usando só recursos do próprio appliance. Quais duas afirmações estão corretas? Escolha duas.
A) Ele é agendado no vSphere Client, dentro de Content Libraries
B) Os dados são enviados a um sistema remoto, por SFTP ou SMB, por exemplo
C) Ele precisa ser feito com o vCenter desligado
D) O appliance inteiro é copiado como uma VM, com todos os discos
E) Ele é agendado na vCenter Management Interface, na porta 5480

## 9 (marque 1)
O vCenter ficou irrecuperável, mas existe um backup em arquivos de ontem no servidor SFTP. Como o administrador faz a restauração?
A) Pelo ESX Host Client, revertendo o snapshot mais antigo da VM do vCenter
B) Pelo instalador GUI, que implanta um novo appliance e copia os dados do backup
C) Pelo vSphere Client de outro vCenter, importando o arquivo como OVF
D) Pela interface na porta 5480 do appliance danificado, com a opção Restore

## 10 (marque 1)
Uma empresa quer que o próprio vCenter continue disponível após a falha do host que o executa, com um nó passivo pronto para assumir. Quais nós compõem o cluster do vCenter High Availability?
A) Active, Active e Witness
B) Active e Passive, sem um terceiro nó
C) Active, Passive e Witness
D) Primary, Secondary e Replica

## 11 (marque 1)
Um host ESX 9.0 foi adicionado ao vCenter 9.0 com o nome errado. Qual é a forma mais direta de mudar o nome do host?
A) Remover o host do cluster, reinstalar o ESX e registrá-lo de novo no vCenter
B) Clicar com o botão direito no host, no vSphere Client, e escolher Rename
C) Alterar a descrição do host na guia Summary e reconectar
D) Criar uma tag com o nome correto e associá-la ao host no inventário

## 12 (marque 1)
Os hosts de um cluster têm CPU sobrando, mas a memória está no limite, e o orçamento não permite dobrar a DRAM. Os servidores têm baias NVMe livres. Qual recurso do ESX 9.0 resolve isso com menor custo?
A) Host cache em SSD para arquivos de swap
B) Intel Optane Persistent Memory
C) Memory Tiering over NVMe
D) Resource pools com reserva de memória

## 13 (marque 2)
Uma equipe vai ativar o Memory Tiering em um host ESX 9.0. Quais dois requisitos ela precisa cumprir? Escolha duas.
A) Colocar o host em modo de manutenção antes da ativação
B) Usar um dispositivo NVMe instalado localmente no host
C) Manter módulos Intel Optane instalados como camada intermediária
D) Apresentar um namespace NVMe por TCP a partir da cabine
E) Usar um disco NVMe que já pertença ao datastore vSAN

## 14 (marque 1)
Um técnico prepara servidores para o ESX 9.0 e quer reaproveitar discos de inicialização pequenos. Qual é o espaço mínimo de disco de sistema que a versão exige para operar corretamente?
A) 32 GB
B) 8 GB
C) 142 GB
D) 1 GB

## 15 (marque 1)
Um cluster ESX 9.0 usa Host Profiles para manter os hosts iguais. A equipe quer adotar o substituto recomendado, com a configuração desejada descrita no nível do cluster. O que deve ativar?
A) vSphere Configuration Profiles
B) vSphere Auto Deploy
C) ESX Image Builder
D) Distributed Resource Scheduler

## 16 (marque 1)
Antes de ativar o vSphere Configuration Profiles em um cluster existente, o administrador pergunta se poderá desfazer a escolha depois, caso não goste do resultado. Qual é a resposta?
A) Não, exceto se o vCenter for restaurado para outro domínio de SSO
B) Não, a ativação é permanente naquele cluster
C) Sim, basta reassociar o Host Profile antigo ao cluster
D) Sim, desde que os hosts reiniciem em modo de manutenção

## 17 (marque 1)
Um vCenter 9.0 administra doze clusters com o mesmo hardware. A equipe quer criar uma única imagem do ESX, com drivers e complementos, e aplicá-la a todos sem recriá-la em cada um. Qual recurso usar?
A) Image Library do vSphere Lifecycle Manager
B) Content Library com uma ISO do ESX por cluster
C) Customization Specification do vCenter
D) Baselines do vSphere Update Manager

## 18 (marque 1)
O fornecedor de servidores monitorava o hardware por um CIM provider instalado no ESX 8. Após a ida para o ESX 9.0, os alertas pararam. Qual é a causa?
A) O vCenter HA bloqueia consultas de hardware durante a atualização
B) O serviço CIM vem desligado no ESX 9.0 e basta iniciá-lo no host
C) O ESX 9.0 removeu o CIM, e é preciso obter do fornecedor um substituto
D) O CIM provider precisa ser reinstalado com nível de aceitação CommunitySupported

## 19 (marque 1)
Um cluster reúne hosts da mesma geração de CPU Intel, mas dois modelos têm menos instruções. O modo EVC predefinido daquela geração recusa esses dois hosts. O que o vSphere 9.0 oferece para o caso?
A) Uma regra VM-Host que prenda cada VM a um único modelo de CPU
B) Um cluster sem EVC, com DRS em modo totalmente automatizado
C) Um modo EVC personalizado, baseado nos recursos comuns dos hosts
D) Um modo EVC da geração seguinte, mais recente que os hosts

## 20 (marque 2)
Um cluster com vSphere HA tem admission control ativo, tolera a falha de um host e já não tem folga de capacidade. Quais duas operações podem ser recusadas? Escolha duas.
A) Ligar uma VM que estava desligada
B) Aumentar a reserva de memória de uma VM
C) Renomear um host do inventário
D) Desligar uma VM de homologação
E) Reduzir a reserva de CPU de uma VM

## 21 (marque 1)
Um host secundário parou de enviar heartbeats de rede ao host primário do vSphere HA, mas continua gravando heartbeats em um datastore. O que o host primário conclui?
A) Que o host falhou, e reinicia imediatamente todas as VMs em outros hosts
B) Que o datastore está com defeito, e o remove da lista de heartbeat
C) Que o host está isolado ou em uma partição de rede, e segue monitorando suas VMs
D) Que o vCenter está indisponível, e suspende o vSphere HA no cluster

## 22 (marque 1)
Uma fonte de energia redundante de um host falhou. As VMs seguem normais, mas a equipe quer que, nesses casos, elas saiam do host antes de uma parada. O que deve ser configurado no cluster?
A) Proactive HA, com o DRS ativado
B) VM Component Protection com resposta a APD
C) vSphere Fault Tolerance em todas as VMs do host
D) Admission control com dedicated failover host

## 23 (marque 1)
Um administrador quer que as VMs sejam posicionadas automaticamente ao ligar, mas que nenhuma migração por balanceamento ocorra sem sua aprovação. Qual nível de automação do DRS escolher?
A) Partially Automated
B) Disabled
C) Fully Automated
D) Manual

## 24 (marque 1)
Um banco de dados é licenciado por núcleo, e suas dez VMs devem rodar em, no máximo, três hosts ao mesmo tempo. O administrador não quer indicar quais são os hosts. Qual recurso do vSphere 9.0 atende?
A) Regra Separate Virtual Machines
B) Resource pool com limite de CPU
C) Regra VM-Host do tipo Must run on
D) Span Limit policy

## 25 (marque 1)
Duas VMs têm uma regra VM-Host do tipo Must run on apontando para um grupo com apenas dois hosts. Os dois hosts falham, e o vSphere HA não religa as VMs nos demais. Que mudança permite o failover sem perder a preferência?
A) Criar uma segunda regra Must run on com os outros hosts
B) Trocar a regra para Should run on
C) Elevar o limiar de migração do DRS
D) Aumentar a prioridade de reinício das VMs

## 26 (marque 1)
Um resource pool tem 10 GHz de reserva, já toda comprometida. Uma VM nova, com reserva de 2 GHz, precisa ligar nele. O pool pai tem folga. Qual opção do pool permite que a VM ligue sem alterar o valor da reserva?
A) Expandable Reservation
B) Scalable Shares
C) Limit definido como Unlimited
D) Shares no nível High

## 27 (marque 1)
Uma aplicação pequena não aceita nem o minuto de parada que o vSphere HA causa ao religar a VM em outro host, e o fornecedor não oferece cluster próprio. Qual recurso atende?
A) vSphere vMotion com DRS automatizado
B) vSphere Fault Tolerance
C) vSphere Replication com RPO baixo
D) Snapshots com memória a cada minuto

## 28 (marque 1)
Dois controladores de domínio em VM não podem cair juntos por causa da falha de um único host. O cluster tem DRS. O que o administrador cria?
A) Uma regra Keep Virtual Machines Together
B) Uma regra Separate Virtual Machines
C) Um vApp com ordem de inicialização entre as duas
D) Um resource pool dedicado, com reserva para as duas

## 29 (marque 1)
A matriz mantém modelos de VM aprovados em uma biblioteca de conteúdo. As filiais têm vCenter próprio e devem apenas usar esses modelos, sem alterá-los, recebendo as atualizações da matriz. O que configurar nas filiais?
A) Uma biblioteca local com cópia manual dos modelos a cada mês
B) Uma biblioteca inscrita na biblioteca publicada pela matriz
C) Um datastore NFS compartilhado entre os vCenters das filiais
D) Uma customization specification exportada da matriz

## 30 (marque 1)
Um modelo do tipo VM Template em uma biblioteca de conteúdo precisa receber patches, sem impedir que outras equipes implantem VMs a partir da versão atual. Qual procedimento usar?
A) Converter o modelo em VM, atualizar e converter de volta
B) Ligar o modelo diretamente na biblioteca e instalar os patches
C) Fazer check out do modelo, atualizar a VM e fazer check in
D) Excluir o item, atualizar uma cópia e importá-la como OVF

## 31 (marque 1)
O datastore que guarda uma biblioteca de conteúdo publicada será desativado. Várias filiais estão inscritas nela. No vCenter 9.0, qual é o caminho com menos impacto para elas?
A) Migrar a biblioteca para outro datastore, sem recriá-la
B) Criar outra biblioteca e pedir que cada filial se inscreva de novo
C) Converter a biblioteca publicada em biblioteca inscrita antes da mudança
D) Mover os arquivos pelo datastore browser e reiniciar o vCenter

## 32 (marque 2)
Uma VM de produção está com vários snapshots de meses atrás, consome muito espaço e ficou lenta. Quais duas afirmações orientam a correção? Escolha duas.
A) Excluir um snapshot descarta tudo o que foi gravado depois dele
B) Excluir os snapshots consolida os discos delta no disco base
C) Snapshots servem para uso curto e não substituem backup
D) Os arquivos delta podem ser apagados pelo datastore browser
E) Aumentar o disco virtual da VM encerra a cadeia de snapshots

## 33 (marque 1)
Várias VMs antigas serão levadas a uma versão mais nova de hardware virtual. Qual ordem a documentação recomenda para cada VM?
A) Atualizar o VMware Tools e depois a compatibilidade da VM
B) Atualizar só a compatibilidade, porque ela já inclui o VMware Tools
C) Remover o VMware Tools e depois atualizar a compatibilidade
D) Atualizar a compatibilidade da VM e depois o VMware Tools

## 34 (marque 1)
Uma VM precisa sair de um host com CPU Intel para outro, em outro cluster, com CPU AMD. A janela de parada foi aprovada. Qual método funciona?
A) Cold migration com a VM desligada
B) Migração da VM suspensa entre os dois hosts
C) vMotion após ativar o EVC nos dois clusters
D) Storage vMotion para um datastore visto pelos dois hosts

## 35 (marque 1)
Um administrador tenta acrescentar memória a uma VM Windows Server ligada, mas o campo aparece bloqueado. O sistema convidado aceita a operação. O que faltou?
A) Colocar o host em modo de manutenção
B) Ativar Memory Hot Plug com a VM desligada
C) Reservar toda a memória atual da VM no cluster
D) Criar um snapshot com o estado da memória

## 36 (marque 1)
Uma VM tem 16 GB de memória configurada e 4 GB de reserva. Ao ligá-la, qual é o tamanho do arquivo `.vswp` criado pelo ESX?
A) 16 GB
B) 20 GB
C) 12 GB
D) 4 GB

## 37 (marque 1)
Uma LUN usa a política de caminhos Fixed, com um caminho preferencial definido. Esse caminho falha e, uma hora depois, volta a funcionar. O que o host ESX faz?
A) Marca a LUN como perdida até a intervenção do administrador
B) Retorna ao caminho preferencial assim que ele fica disponível
C) Continua no caminho alternativo até ser reiniciado
D) Passa a alternar as E/S entre os dois caminhos

## 38 (marque 1)
Um datastore NFS precisa de vários caminhos de rede até o servidor de arquivos, com o recurso do próprio protocolo. O servidor aceita as versões 3 e 4.1. O que o administrador deve escolher ao montar o datastore?
A) NFS 4.1, informando os vários endereços do servidor
B) NFS 4.1, com port binding dos adaptadores iSCSI
C) NFS 3, com a política Round Robin no datastore
D) NFS 3, montando o mesmo volume também como NFS 4.1

## 39 (marque 1)
A empresa quer trocar um datastore NFS 3 por NFS 4.1 sem parar as VMs. Qual procedimento é adequado?
A) Criar um datastore NFS 4.1 e mover as VMs com Storage vMotion
B) Montar o volume com 4.1 em metade dos hosts e manter 3 nos demais
C) Atualizar o ESX, que converte sozinho os datastores NFS 3 antigos
D) Editar o datastore atual e mudar a versão do protocolo para 4.1

## 40 (marque 1)
A segurança exige que o tráfego entre os hosts ESX 9.0 e um servidor NFS seja autenticado e também cifrado na rede. Qual combinação atende?
A) NFS 3 com Kerberos krb5
B) NFS 4.1 com Kerberos krb5i
C) NFS 4.1 com Kerberos krb5p
D) NFS 3 com autenticação AUTH_SYS

## 41 (marque 1)
Depois de excluir muitas VMs, a cabine com LUNs thin continua mostrando o espaço como ocupado. O datastore é VMFS5. Qual mudança faz a devolução do espaço ocorrer automaticamente?
A) Migrar as VMs para um datastore VMFS6
B) Converter os discos das VMs em thick eager zeroed
C) Ativar o vSphere HA no cluster que usa o datastore
D) Aumentar o tamanho da LUN apresentada aos hosts

## 42 (marque 1)
Uma empresa quer armazenamento NVMe compartilhado para seus hosts ESX, usando os switches Ethernet e as placas de rede que já possui, sem RDMA e sem Fibre Channel. Qual transporte escolher?
A) NVMe over TCP
B) NVMe over RDMA
C) NVMe over Fibre Channel
D) NVMe over PCIe

## 43 (marque 1)
Um cluster de datastores atualizado para o vCenter 9.0 tinha o Storage DRS balanceando por latência de E/S. O que muda após a atualização?
A) Só o balanceamento por latência some; o balanceamento por espaço continua
B) O critério de latência passa a exigir uma licença de vSAN por TiB
C) Nada muda, porque o critério de latência apenas trocou de nome no menu
D) O Storage DRS inteiro foi removido, e os clusters de datastores viram pastas

## 44 (marque 1)
Uma cabine Fibre Channel oferece três datastores VMFS com desempenhos diferentes, sem provedor VASA. O administrador quer que as VMs escolham o nível certo por uma política de armazenamento. O que usar?
A) Política com regras de vSAN, como Failures to tolerate
B) Política de armazenamento com regras baseadas em tags
C) Permissões diferentes por equipe em cada datastore
D) Cluster de datastores com os três níveis misturados

## 45 (marque 1)
Os hosts disponíveis para um cluster vSAN têm um SSD SAS de cache e quatro SSDs SATA de capacidade cada um. A empresa não vai comprar discos. Qual arquitetura é possível?
A) vSAN OSA, com grupos de discos de cache e capacidade
B) vSAN ESA, com todos os discos em um storage pool
C) vSAN storage cluster, com os hosts atuais
D) vSAN ESA, usando o SSD SAS só como cache

## 46 (marque 1)
Um cluster vSAN OSA all-flash usa deduplicação e compressão. Um único disco de capacidade de um host falha. Qual é o impacto nesse host?
A) A deduplicação é desativada em todo o cluster
B) Todo o grupo de discos ao qual ele pertence falha
C) O host inteiro deixa o cluster vSAN
D) Só o disco afetado sai, e o grupo continua ativo

## 47 (marque 2)
Um arquiteto valida servidores para um cluster vSAN ESA. Quais dois itens são exigências da arquitetura? Escolha duas.
A) Um adaptador Fibre Channel por host
B) Ao menos 128 GB de memória em cada host
C) Rede de pelo menos 10 GbE para o tráfego vSAN
D) Um SSD de cache dedicado para cada grupo de discos
E) Um controlador RAID configurado em RAID 5

## 48 (marque 1)
Um cluster vSAN tem três hosts e VMs com FTT=1 em RAID-1. Um host quebra e ficará duas semanas fora. O que ocorre com os dados?
A) São reconstruídos nos dois hosts restantes, e a redundância volta em uma hora
B) Ficam inacessíveis, porque o cluster precisa dos três hosts para operar
C) São convertidos automaticamente para FTT=0, e a política da VM é alterada
D) Continuam acessíveis, mas sem reconstrução da redundância até o host voltar

## 49 (marque 1)
Uma rede de lojas precisa de alta disponibilidade local com o menor hardware possível: dois hosts por loja. O data center central tem espaço para VMs de apoio. Qual implantação de vSAN atende?
A) Cluster padrão de dois nós, sem testemunha
B) Compute cluster que monta um datastore vSAN do data center
C) Cluster de dois nós, com o witness no data center central
D) Cluster estendido, com um host em cada duas lojas

## 50 (marque 1)
Uma empresa avalia um vSAN stretched cluster. Entre os sites A e B a latência é de 3 ms RTT. O site C, candidato a hospedar o witness, está a 120 ms RTT dos outros dois. O desenho é suportado?
A) Sim, desde que o witness também armazene uma cópia dos dados
B) Sim, pois os dois limites de latência foram respeitados
C) Não, pois os sites de dados precisam de no máximo 1 ms RTT
D) Não, pois o witness precisa ficar a no máximo 5 ms RTT

## 51 (marque 1)
Um cluster vSAN de 16 hosts ocupa quatro racks, com quatro hosts em cada. As VMs usam FTT=1 em RAID-1. O que garante que a perda de um rack inteiro não derrube os objetos?
A) Subir o FTT das VMs para 3 e manter o resto como está
B) Colocar os quatro racks em um único fault domain
C) Criar um fault domain para cada rack
D) Criar uma regra de antiafinidade do DRS para as VMs

## 52 (marque 1)
Um cluster vSAN ESA de cinco hosts usa uma política FTT=1 com RAID-5. A equipe acrescenta dois hosts. O que acontece com os objetos RAID-5?
A) Ficam fora de conformidade até o administrador criar outra política
B) Viram RAID-6 na hora, pois há mais de seis hosts disponíveis
C) Nada muda, pois o formato 3+1 é usado em qualquer tamanho de cluster
D) O vSAN muda o formato de 2+1 para 4+1, cerca de 24 horas depois

## 53 (marque 1)
Uma VM com 10 TB de dados precisa tolerar duas falhas de host. O cluster vSAN ESA tem oito hosts, e a prioridade é gastar menos capacidade. Qual política e qual consumo bruto aproximado estão corretos?
A) RAID-6 com FTT=2, cerca de 15 TB
B) RAID-5 com FTT=1, cerca de 12,5 TB
C) RAID-1 com FTT=1, cerca de 20 TB
D) RAID-1 com FTT=2, cerca de 30 TB

## 54 (marque 1)
Em um cluster vSAN ESA, uma aplicação grava dados que já chegam cifrados, e a compressão não traz ganho para ela. Como desativar a compressão só para essas VMs?
A) Desligar a compressão nas configurações do cluster inteiro
B) Mover as VMs para um grupo de discos sem compressão
C) Aplicar a elas uma política com a opção No space efficiency
D) Marcar Force provisioning na política dessas VMs

## 55 (marque 1)
Um cluster vSAN OSA all-flash hospeda bancos transacionais com poucos blocos repetidos. A equipe quer economizar espaço com o menor impacto no desempenho. O que ativar?
A) Object space reservation em 100%
B) Compression-only
C) Flash read cache reservation
D) Deduplicação e compressão

## 56 (marque 1)
Um cluster vSAN ESA padrão, em um só site e com quatro hosts, tem o Auto-Policy Management ativado e não usa Host Rebuild Reserve. Que proteção a política padrão gerada aplica?
A) FTT=3 com RAID-1
B) FTT=1 com RAID-5
C) FTT=2 com RAID-6
D) FTT=0, sem redundância

## 57 (marque 1)
Durante uma pane, sobraram dois hosts de um cluster vSAN de quatro. É urgente criar uma VM temporária com a política padrão, FTT=1, mas o provisionamento falha. Qual regra de política permite criá-la mesmo assim?
A) Disable object checksum em Yes
B) Force provisioning em Yes
C) Number of disk stripes em 12
D) Object space reservation em Thick provisioning

## 58 (marque 1)
Uma política vSAN tem IOPS limit for object igual a 1.000. A aplicação da VM só faz operações de 64 KB. Quantas dessas operações por segundo o disco consegue fazer antes de ser limitado?
A) 2.000
B) 250
C) 500
D) 1.000

## 59 (marque 1)
Para ganhar desempenho, um analista sugere desligar o checksum de objetos em um cluster vSAN ESA. O que responder?
A) Na ESA o checksum vem desligado e pode ser ativado por política
B) Na ESA o checksum está sempre ativo e não pode ser desligado
C) Ele pode ser desligado depois de remover a criptografia
D) Ele pode ser desligado só nas VMs que usam RAID-1

## 60 (marque 1)
Um host de um cluster vSAN de seis nós será devolvido ao fabricante e não voltará. Os dados precisam manter a proteção completa durante a saída. Qual opção escolher no modo de manutenção?
A) Quarantine mode
B) Ensure accessibility
C) Full data migration
D) No data migration

## 61 (marque 1)
O vSphere HA e o vSAN estão ativos no mesmo cluster. A equipe revisa os endereços de isolamento. Qual rede os agentes do HA usam para se comunicar nesse cluster?
A) A rede de gerenciamento
B) A rede do vSAN
C) A rede de provisionamento
D) A rede de vMotion

## 62 (marque 1)
Um cluster vSAN HCI com ESA, em produção, deve virar um vSAN storage cluster para servir outros clusters. Como fazer a mudança?
A) Desativar o vSAN e reconfigurar o cluster como storage cluster
B) Aplicar uma licença adicional de vSAN por TiB ao cluster
C) Retirar todas as VMs, que o tipo muda sozinho em 24 horas
D) Editar os serviços do vSAN e trocar o tipo com as VMs ligadas

## 63 (marque 1)
Um cluster já monta um datastore remoto de um cluster vSAN OSA. A equipe tenta montar também o datastore de um vSAN storage cluster e recebe um erro. Qual é o motivo?
A) OSA e ESA não podem ser combinadas no mesmo cluster cliente
B) Datastores remotos exigem Fibre Channel entre os clusters
C) Um cluster cliente só pode montar um datastore remoto por vez
D) Um storage cluster só atende clusters com o próprio vSAN desativado

## 64 (marque 2)
Uma auditoria pede dois controles no vSAN: cifrar o tráfego entre hosts e proteger os dados caso um disco seja levado do data center. Quais duas afirmações estão corretas? Escolha duas.
A) A criptografia em repouso é aplicada antes da deduplicação da OSA
B) A criptografia em repouso exige um provedor de chaves
C) A criptografia em trânsito dispensa um servidor de chaves
D) A criptografia em trânsito protege o disco removido
E) As duas precisam ser ativadas juntas no cluster

## 65 (marque 1)
Uma empresa com vSAN quer oferecer pastas compartilhadas SMB a usuários e NFS a servidores Linux, sem manter VMs de servidor de arquivos. Qual recurso usar?
A) Biblioteca de conteúdo publicada
B) vSAN iSCSI Target Service
C) vSAN File Service
D) vSAN remote datastore sharing

## 66 (marque 1)
Em um cluster vSAN ESA, a equipe quer proteger VMs com snapshots locais agendados e recuperação rápida depois de um ransomware, sem outro site. Qual recurso atende?
A) vSAN Data Protection
B) vSAN stretched cluster
C) FTT=2 na política das VMs
D) vSphere HA com VM Monitoring

## 67 (marque 1)
Um administrador explica a um colega os planos do VCF Networking. Qual componente recebe as configurações do usuário pela interface e pela API e guarda o estado desejado da rede?
A) NSX Edge node
B) NSX Manager
C) Virtual Distributed Switch
D) Host transport node

## 68 (marque 1)
Duas VMs estão em hosts diferentes, ligados por uma rede física de camada 3, e precisam ficar na mesma sub-rede sem criar VLANs no fabric. O que o administrador deve criar?
A) Um segmento de VLAN
B) Um segmento de VLAN em modo trunk
C) Um segmento de overlay
D) Um port group padrão em cada host

## 69 (marque 1)
A equipe de rede pergunta qual MTU configurar no caminho físico entre os TEPs dos hosts. As VMs usam MTU de 1.500. Qual é o mínimo exigido pelo overlay do NSX 9.0?
A) 1.500
B) 1.550
C) 9.000
D) 1.600

## 70 (marque 1)
Um segmento foi criado na transport zone A. As VMs de um cluster não conseguem usá-lo, embora os hosts estejam preparados para o NSX. O que verificar primeiro?
A) Se o DHCP foi ativado no segmento
B) Se há um Edge cluster na mesma transport zone
C) Se o segmento tem um gateway tier-1 conectado
D) Se os hosts do cluster pertencem à transport zone A

## 71 (marque 1)
Um cluster vSphere cresce com frequência, e cada host novo precisa ser preparado para o NSX com a mesma configuração, sem trabalho manual. O que usar?
A) Um Edge cluster com um nó por host
B) Um Segment Profile aplicado a cada host novo
C) Um Transport Node Profile aplicado ao cluster
D) Um Uplink Profile atribuído ao vCenter

## 72 (marque 1)
Um workload domain novo do VCF 9.0 é criado com as opções padrão. Em que modo opera o host switch dos nós de transporte ESX?
A) EDP Dedicated
B) SR-IOV
C) EDP Standard
D) Standard

## 73 (marque 1)
Um host tem dois uplinks e dois TEPs. Um dos TEPs perde conectividade, embora o link físico continue ativo. Qual recurso move as VMs para o outro TEP?
A) LACP no switch físico
B) vSphere HA
C) Edge failover
D) Multi-TEP HA

## 74 (marque 1)
Uma empresa precisa levar quatro VLANs até uma VM que atua como firewall virtual e trata as marcações 802.1Q ela mesma. Como configurar o segmento?
A) Segmento de VLAN com a faixa das quatro VLANs
B) Segmento de overlay com quatro sub-redes
C) Quatro transport zones de overlay no mesmo host switch
D) Segmento de VLAN com o ID 0

## 75 (marque 1)
Uma VM comprometida passou a usar o endereço IP de outra VM do mesmo segmento. Qual perfil de segmento impede o envio de tráfego com endereço diferente do autorizado?
A) SpoofGuard
B) QoS
C) IP Discovery
D) MAC Discovery

## 76 (marque 1)
No NSX, qual papel cabe ao gateway tier-0 e qual cabe ao tier-1 em uma topologia de dois níveis?
A) O tier-0 atende os segmentos, e o tier-1 fala com a rede física
B) O tier-0 fala com a rede física, e o tier-1 atende os segmentos
C) Os dois falam com a rede física, para dividir a carga dos uplinks
D) O tier-0 atende VLANs, e o tier-1 atende apenas overlay

## 77 (marque 1)
Um tier-0 vai usar NAT de origem com estado para toda a saída. Só há dois nós Edge, e a equipe aceita que um deles fique em espera. Qual modo de alta disponibilidade configurar?
A) Active-standby
B) Distributed-only
C) Active-active, com ECMP
D) Active-active, com NAT reflexivo

## 78 (marque 2)
Um tier-0 deve usar vários nós Edge ao mesmo tempo para somar banda norte-sul. Ele não executa serviços com estado. Quais dois elementos compõem o desenho? Escolha duas.
A) Modo active-active no tier-0
B) Standby Relocation no tier-0
C) Um tier-0 distinto em cada segmento
D) HA VIP como único próximo salto
E) ECMP com BGP para os roteadores físicos

## 79 (marque 1)
Um segmento novo foi ligado a um tier-1, que já está conectado ao tier-0. As VMs se falam entre si, mas nenhuma rota do segmento aparece no tier-0. O que falta?
A) Ativar o anúncio de segmentos conectados no tier-1
B) Ativar o BGP entre o tier-1 e o tier-0
C) Associar um Edge cluster ao tier-1
D) Criar uma rota estática no segmento

## 80 (marque 1)
Um tier-1 só roteia tráfego entre segmentos e o tier-0, sem NAT, firewall com estado ou balanceamento. O administrador pergunta se deve associar um Edge cluster a ele. O que responder?
A) Não, pois o Edge cluster só pode ser usado por gateways tier-0
B) Não, pois o roteamento distribuído nos hosts já atende
C) Sim, pois nenhum tier-1 roteia sem um Edge cluster
D) Sim, pois o Edge cluster é o que liga o tier-1 ao tier-0

## 81 (marque 1)
Um provedor interno atende duas subsidiárias que usam a mesma faixa de IP. Ambas devem sair pelo mesmo Edge cluster, com tabelas de rotas isoladas. Qual recurso do NSX usar?
A) VRF gateways ligados a um tier-0 pai
B) Uma Edge bridge para cada subsidiária
C) Dois gateways tier-0 completos nos mesmos nós Edge
D) Dois segmentos ligados ao mesmo tier-1

## 82 (marque 1)
O enlace entre um nó Edge e o roteador físico passa por um switch intermediário. Quando o caminho falha, o BGP demora a perceber. O que acelera a detecção?
A) Aumentar o MTU dos uplinks para 9.000
B) Ativar o BFD nos vizinhos BGP
C) Aumentar o temporizador de hold do BGP
D) Trocar o EBGP por rotas estáticas simples

## 83 (marque 1)
Durante uma migração, servidores físicos em uma VLAN e VMs em um segmento de overlay precisam ficar na mesma sub-rede por algumas semanas. Qual recurso atende?
A) Tier-0 com rota estática para a VLAN
B) Edge bridge entre a VLAN e o segmento
C) DHCP Relay apontando para a VLAN
D) VRF gateway dedicado aos servidores físicos

## 84 (marque 1)
A empresa já tem um servidor DHCP corporativo e quer que as VMs de vários segmentos recebam endereços dele. O que configurar no NSX?
A) Um perfil de DHCP Relay com o IP do servidor
B) Uma associação estática de IP por VM
C) Um Segment DHCP Server em cada segmento
D) Um Gateway DHCP Server no tier-1

## 85 (marque 1)
Duas equipes usam o mesmo NSX Manager. Cada uma deve administrar apenas seus próprios objetos de rede, com usuários e cotas próprios. Qual construção do NSX oferece essa separação?
A) Transport zones
B) Segment profiles
C) Projects
D) Edge clusters

## 86 (marque 1)
Um desenvolvedor precisa de uma sub-rede em uma VPC cujas VMs sejam alcançadas por seus endereços reais, a partir da rede corporativa, sem NAT. Qual modo de acesso escolher para a sub-rede?
A) Public
B) Private - VPC
C) Distributed
D) Private - Transit Gateway

## 87 (marque 1)
Uma VM em sub-rede Private - VPC precisa receber conexões da rede externa, mas a sub-rede não pode ser trocada. O que o administrador da VPC pode fazer?
A) Criar um segmento de VLAN na VPC
B) Ampliar o CIDR privado da VPC
C) Atribuir um External IP à VM
D) Ativar o Default Outbound NAT no perfil

## 88 (marque 2)
Duas VPCs do mesmo NSX Project precisam conversar sem NAT, com sub-redes que não sejam visíveis fora do ambiente. Quais dois elementos tornam isso possível? Escolha duas.
A) Sub-redes do tipo Private - VPC
B) O transit gateway do projeto
C) Uma VPN IPsec entre as duas VPCs
D) Sub-redes do tipo Private - Transit Gateway
E) Um External IP para cada VM

## 89 (marque 1)
As VMs em sub-redes privadas de uma VPC, com conectividade centralizada, não conseguem iniciar conexões para a internet. A equipe quer que todas usem um único endereço de saída. O que ativar?
A) Default Outbound NAT, no VPC Connectivity Profile
B) SpoofGuard, no perfil de segmento
C) DHCP Relay, no VPC Service Profile
D) Um External IP em cada VM da VPC

## 90 (marque 1)
Ao criar VPCs, a equipe quer que todas recebam os mesmos servidores DNS, NTP e a mesma configuração de DHCP. Onde isso é definido?
A) No Edge cluster profile
B) No VPC Service Profile
C) No VPC Connectivity Profile
D) No Transport Node Profile

## 91 (marque 1)
Um requisito pede bloquear o tráfego entre duas VMs do mesmo segmento e do mesmo host, sem desviá-lo por um appliance. Qual serviço atende?
A) Lista de acesso no switch físico
B) vDefend Distributed Firewall
C) vDefend Gateway Firewall no tier-1
D) Firewall do host ESX

## 92 (marque 1)
Um cliente comprou apenas a assinatura básica do VCF 9.0 e quer usar o firewall distribuído para microssegmentação. O que ele precisa saber?
A) É preciso implantar um nó Edge em cada host do cluster
B) Ele funciona somente em segmentos de overlay do NSX
C) O recurso já está incluído e basta criar as regras
D) É preciso ter também uma licença do VMware vDefend

## 93 (marque 1)
Um administrador criou um tier-1 novo no NSX 9.0 e notou que as regras do Gateway Firewall não estão sendo aplicadas. Qual é a causa mais provável?
A) O tier-1 está em uma transport zone de overlay
B) O Gateway Firewall só existe em gateways tier-0
C) O Gateway Firewall vem desativado em gateways novos
D) As regras só passam a valer após reiniciar o NSX Manager

## 94 (marque 1)
Um laboratório implanta um tier-1 com nós Edge e quer que, se um nó falhar de vez, o componente em espera seja recriado em outro nó do cluster. O que ativar?
A) Failover preemptivo no tier-1
B) vMotion automático do nó Edge
C) Standby Relocation no tier-1
D) ECMP no tier-0

## 95 (marque 1)
Duas interfaces de um tier-0 active-standby chegam ao roteador por dois nós Edge. O nó preferido falha e volta depois de uma hora. O failover foi deixado no padrão. O que ocorre no retorno?
A) O tier-0 para até alguém escolher o nó
B) Os dois nós ficam ativos ao mesmo tempo
C) O nó preferido reassume de imediato
D) O nó que assumiu continua ativo

## 96 (marque 2)
Uma equipe planeja os endereços IP dos TEPs de um cluster de hosts ESX. Quais duas formas de atribuição podem ser usadas no Transport Node Profile? Escolha duas.
A) Servidor DHCP na VLAN dos TEPs
B) Endereço herdado do gateway tier-1
C) IP Pool criado no NSX
D) Bloco externo de uma VPC
E) Faixa de Service CIDR do Supervisor

## 97 (marque 1)
Uma empresa quer que os desenvolvedores criem VMs, contêineres e clusters Kubernetes pela mesma API, sobre os clusters vSphere que já existem. Qual componente do VCF transforma esses clusters em uma plataforma Kubernetes?
A) vSphere Configuration Profiles
B) vSphere Kubernetes release
C) vSphere Lifecycle Manager
D) vSphere Supervisor

## 98 (marque 1)
Dentro de um host ESX que faz parte de um Supervisor, qual componente faz o papel do kubelet e permite ao host participar do cluster Kubernetes?
A) Spherelet
B) CRX
C) VM Operator
D) Antrea

## 99 (marque 1)
Uma aplicação crítica em Kubernetes deve continuar disponível mesmo com a perda de um cluster vSphere inteiro. Qual desenho de Supervisor atende?
A) Supervisor em uma vSphere Zone, com três VMs de plano de controle
B) Supervisor em duas vSphere Zones, com uma VM de reserva
C) Supervisor em três vSphere Zones, cada uma em um cluster vSphere
D) Supervisor em uma vSphere Zone, com vSphere HA e DRS ativos

## 100 (marque 1)
Um Supervisor foi ativado com uma única zona de gerenciamento. Um ano depois, a empresa quer que o plano de controle fique distribuído em três zonas. O que é possível fazer?
A) Implantar outro Supervisor com três zonas de gerenciamento
B) Acrescentar duas zonas de gerenciamento ao Supervisor atual
C) Aumentar o tamanho do plano de controle para Large
D) Passar o plano de controle de uma para três VMs

## 101 (marque 2)
Uma equipe planeja um Supervisor e define a relação entre vSphere Zones e clusters vSphere. Quais duas afirmações estão corretas? Escolha duas.
A) Uma zona pertence a um só Supervisor
B) Um namespace só pode usar uma zona
C) Cada zona corresponde a um cluster vSphere
D) Uma zona reúne vários data centers físicos
E) Cada zona corresponde a um host ESX

## 102 (marque 1)
Um grupo quer experimentar o VM Service no Supervisor com o mínimo de infraestrutura, usando a implantação simplificada do VCF 9.0 sem balanceador de carga. O que ficará indisponível nesse estado?
A) Os Supervisor Services e os vSphere Pods
B) O acesso ao vSphere Client pelos administradores
C) O vMotion das demais VMs do cluster
D) A criação de VMs pelo VM Service

## 103 (marque 1)
Um ambiente vSphere ativa o Supervisor com rede VDS, sem NSX e sem Avi. Qual componente incluído pode fornecer os endereços virtuais de camada 4?
A) Contour
B) Harbor
C) NSX Load Balancer
D) Foundation Load Balancer

## 104 (marque 2)
Um Supervisor deve usar redes criadas por VPC, para integração com o VCF Automation. Quais dois requisitos de rede precisam ser atendidos? Escolha duas.
A) Foundation Load Balancer com dois nós
B) Edge cluster pronto antes de criar os namespaces
C) Transit gateway com conexão centralizada
D) Uma VLAN distinta para cada namespace
E) Transit gateway com conexão distribuída

## 105 (marque 1)
A equipe quer executar vSphere Pods, isto é, contêineres direto nos hosts ESX. Qual pilha de rede do Supervisor permite isso?
A) Port groups padrão em cada host do cluster
B) A pilha VDS com Foundation Load Balancer
C) A pilha baseada em NSX
D) A pilha VDS com Avi Load Balancer

## 106 (marque 1)
Um desenvolvedor pergunta qual é a diferença entre um vSphere Pod e um pod comum de um cluster VKS. Qual explicação está correta?
A) O vSphere Pod compartilha o kernel do ESX com os outros pods do host
B) O vSphere Pod roda dentro de um nó de trabalho do VKS
C) O vSphere Pod é um cluster Kubernetes completo com um único nó
D) O vSphere Pod é uma pequena VM com kernel próprio, que roda direto no ESX

## 107 (marque 1)
Um administrador vai entregar um vSphere Namespace a uma equipe. Ela deve criar cargas, mas não pode consumir todo o cluster nem ver outros namespaces. O que ele configura no namespace?
A) Um cluster vSphere exclusivo, com senha de root própria
B) Uma regra de antiafinidade do DRS para as VMs da equipe
C) Permissões para a equipe e limites de CPU, memória e armazenamento
D) Uma transport zone com o nome da equipe e um segmento

## 108 (marque 1)
Uma líder técnica, com conta do vCenter SSO, deve poder criar e excluir vSphere Namespaces por `kubectl`, sem abrir chamados. Qual função ela precisa receber?
A) Read-only no vCenter
B) Can Edit
C) Owner
D) Can View

## 109 (marque 1)
Uma equipe não encontra nenhuma StorageClass ao rodar `kubectl get storageclass` em seu contexto do Supervisor. O que o administrador deve fazer?
A) Associar uma política de armazenamento ao namespace
B) Criar um datastore com o mesmo nome do vSphere Namespace
C) Instalar o Harbor no Supervisor e publicar uma imagem
D) Dar à equipe a função Administrator no vCenter

## 110 (marque 1)
Ao criar um cluster VKS, o desenvolvedor recebe erro porque a classe de VM `guaranteed-large` não está disponível. No vCenter, ela existe. Qual é a causa?
A) A classe exige um Supervisor de três zonas
B) A classe não foi associada ao vSphere Namespace
C) A classe precisa ter o mesmo nome do cluster
D) A classe só pode ser usada por vSphere Pods

## 111 (marque 1)
Um cluster VKS de produção sofre lentidão no plano de controle quando os hosts ficam disputados. Os nós usam classes best-effort. Qual ajuste ataca a causa?
A) Aumentar o número de vSphere Namespaces da equipe
B) Trocar para uma classe guaranteed
C) Trocar o plug-in de rede de Antrea para Calico
D) Mudar o VKr para uma versão com menos componentes

## 112 (marque 1)
Um ambiente sem acesso à internet precisa oferecer versões de Kubernetes para clusters VKS. Como disponibilizar os vSphere Kubernetes releases?
A) Instalar o Harbor e enviar os OVAs como imagens de contêiner
B) Copiar os OVAs para a pasta raiz de um datastore vSAN
C) Criar uma biblioteca inscrita no endereço público da Broadcom
D) Importar os OVAs em uma biblioteca de conteúdo local

## 113 (marque 1)
Um cluster VKS precisa passar do Kubernetes 1.31 para o 1.32. O operador já está no contexto do vSphere Namespace correto. Qual ação inicia a atualização?
A) Executar `apt upgrade` em cada nó do cluster por SSH
B) Editar manualmente a variável TKR_DATA do cluster
C) Alterar `topology.version` no manifesto do cluster para o novo VKr
D) Atualizar o vCenter para uma versão que já traga o Kubernetes 1.32

## 114 (marque 1)
Durante a atualização gradual de um cluster VKS para um VKr mais novo, em qual ordem os elementos são atualizados?
A) Nós de trabalho, plano de controle e complementos
B) Todos ao mesmo tempo, com parada total do cluster
C) Complementos, plano de controle e nós de trabalho
D) Plano de controle, nós de trabalho e complementos

## 115 (marque 1)
Uma empresa quer que um cluster VKS acrescente nós de trabalho sozinho quando faltarem recursos para os pods. O que instalar e com qual cuidado?
A) Cluster Autoscaler, na mesma versão secundária do VKr
B) Cluster Autoscaler, sempre na versão mais nova disponível
C) Contour, com um Service do tipo LoadBalancer
D) vSphere DRS, em modo totalmente automatizado

## 116 (marque 1)
Uma equipe instala Supervisor Services em um ambiente novo e quer usar o Harbor como registro de imagens. O que deve estar disponível antes?
A) Um cluster VKS dedicado para hospedar o Harbor
B) Um controlador de ingress, como o Contour
C) O Velero vSphere Operator, com um repositório S3
D) O Argo CD, para publicar as imagens do Harbor

## 117 (marque 2)
Quais dois serviços já vêm no Supervisor como serviços principais, que podem ser atualizados, mas não removidos? Escolha duas.
A) Velero vSphere Operator
B) vSphere Kubernetes Service
C) Harbor
D) Contour
E) Argo CD Operator

## 118 (marque 1)
Um administrador mudou um Supervisor Service para o estado Deactivated no vCenter. O serviço já estava instalado em um Supervisor. O que acontece com ele?
A) Volta automaticamente para a versão anterior do serviço
B) Continua rodando onde está, mas não pode ser instalado em outros
C) É removido na hora, junto com o namespace e os dados gravados
D) Para de responder até que alguém o ative de novo

## 119 (marque 1)
Uma aplicação legada exige um sistema operacional com kernel próprio e não pode ir para contêiner. A equipe quer declará-la em YAML, ao lado dos contêineres, no mesmo vSphere Namespace. O que usar?
A) vSphere Pod
B) VM Service
C) Secret Store Service
D) Cloud Provider Plugin

## 120 (marque 1)
Após criar um cluster VKS com VKr recente, um Deployment que roda como root e pede modo privilegiado tem os pods recusados. O cluster está saudável. O que explica isso?
A) A classe de VM best-effort não aceita pods privilegiados
B) O Pod Security Admission aplica um padrão restritivo
C) O namespace do Supervisor atingiu o limite de armazenamento
D) O Antrea bloqueia contêineres que executam como root

## 121 (marque 2)
O plano de controle de um Supervisor está no tamanho Small e ficou sobrecarregado com muitos namespaces. O administrador vai mudar o tamanho. Quais duas afirmações estão corretas? Escolha duas.
A) O tamanho não pode ser reduzido depois
B) A mudança exige recriar todos os clusters VKS
C) O tamanho é definido pela classe de VM do namespace
D) Tamanhos maiores exigem três vSphere Zones
E) O tamanho pode ser aumentado depois da ativação

## 122 (marque 1)
Uma instância do VCF 9.0 tem o management domain e um workload domain com NSX Manager próprio. Para economizar recursos, a equipe quer criar o segundo workload domain sem implantar outro NSX Manager. O que é permitido?
A) Criar o domínio sem nenhum NSX Manager associado
B) Usar o NSX Manager de outra VCF Instance da fleet
C) Compartilhar o NSX Manager do primeiro workload domain
D) Compartilhar o NSX Manager do management domain

## 123 (marque 2)
Quais duas características de um ambiente vSphere impedem a importação do vCenter como workload domain até serem corrigidas? Escolha duas.
A) vCenter em Enhanced Linked Mode
B) Clusters com DRS em modo manual
C) VM do vCenter hospedada no cluster padrão do management domain
D) Distributed switches com LACP ativado
E) Ausência de NSX Manager no ambiente

## 124 (marque 2)
Um cluster do VCF Operations já opera com um nó primário e vários nós de dados, todos perto da capacidade. A equipe quer ativar a alta disponibilidade (HA). Quais dois efeitos precisam entrar no planejamento? Escolha duas.
A) Os coletores remotos assumem o papel de nós de dados
B) Um nó passa a atuar como réplica do nó primário
C) Os dados passam a ser guardados em dobro no cluster
D) O cluster passa a tolerar a perda de um datacenter inteiro
E) As cópias de segurança do cluster deixam de ser necessárias

## 125 (marque 1)
Em um filtro de log, um operador escolhe `hostname` `contains`, digita `esx01`, tecla Enter, digita `esx02` e tecla Enter, tudo na mesma linha. Quais eventos são devolvidos?
A) Os eventos do host esx02, o último valor digitado
B) Os eventos em que o nome contém esx01 ou esx02
C) Os eventos de todos os hosts, exceto esx01 e esx02
D) Os eventos em que o nome contém os dois valores juntos