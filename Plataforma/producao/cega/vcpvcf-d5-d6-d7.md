## 1 (marque 1)
Uma empresa opera duas VCF Instances, uma em São Paulo e outra em Recife, administradas pelo mesmo conjunto de VCF Operations e VCF Automation. No vocabulário do VCF 9.0, como se chama o agrupamento formado por essas duas instâncias?
A) VCF domain
B) VCF fleet
C) NSX Federation
D) vCenter linking group

## 2 (marque 1)
Um arquiteto precisa explicar qual é o menor bloco lógico obrigatório para que exista uma VCF Instance 9.0. O que ele deve responder?
A) Um NSX Edge cluster com gateway tier-0 configurado no primeiro cluster
B) Um management domain e pelo menos um workload domain com vCenter próprio
C) Um management domain
D) Um vCenter autônomo registrado no VCF Operations da fleet

## 3 (marque 1)
Durante um levantamento, a equipe pergunta qual componente do VCF 9.0 cuida da implantação de workload domains e do ciclo de vida de ESX, vCenter e NSX em cada instância, mesmo que as ações sejam iniciadas na console do VCF Operations. Qual é ele?
A) SDDC Manager
B) VCF Operations collector
C) VCF Operations orchestrator
D) VCF Operations fleet management

## 4 (marque 2)
Uma equipe habituada ao VCF 5.x monta uma tabela de equivalência para o VCF 9.0. Quais duas correspondências estão corretas? Escolha duas.
A) SDDC Manager passa a ser VCF Operations orchestrator
B) VMware HCX passa a ser VCF Identity Broker
C) VMware Cloud Builder passa a ser VCF Installer
D) VMware Aria Suite Lifecycle passa a ser VCF Operations fleet management
E) Workspace ONE Access passa a ser VCF Operations for networks

## 5 (marque 1)
Um integrador quer usar um único appliance do VCF Installer para implantar as plataformas de três clientes, uma após a outra. Onde ele deve colocar o appliance?
A) No cluster padrão do primeiro workload domain, isolado do management domain
B) Fora da infraestrutura de gestão, em uma máquina com conectividade até ela
C) No primeiro host ESX que fará parte do management domain do primeiro cliente
D) No datastore vSAN criado pelo próprio instalador, para sobreviver à perda de um host

## 6 (marque 1)
O VCF Installer foi implantado no disco local de um dos quatro hosts que formam o management domain. A implantação terminou com sucesso. O que acontece com o appliance?
A) Ele é desligado e deve ser removido manualmente do disco local pelo administrador
B) Ele é migrado para o armazenamento do domínio e passa a operar como SDDC Manager
C) Ele se transforma no appliance de fleet management da fleet
D) Ele permanece como instalador, e um SDDC Manager novo é criado ao lado

## 7 (marque 2)
Um data center sem nenhum acesso à internet vai receber o VCF 9.0. Quais duas formas permitem levar os binários de instalação ao VCF Installer? Escolha duas.
A) Extrair os binários do vCenter do management domain
B) Implantar os binários pelo Auto Deploy nos hosts ESX
C) Usar o VCF Download Tool
D) Conectar o VCF Installer a um depósito offline
E) Informar apenas um download token no VCF Installer

## 8 (marque 1)
Um laboratório com poucos recursos escolhe o modelo de implantação Simple no VCF Installer. Quantos nós de NSX Manager o instalador cria no management domain?
A) Três, com VIP e regra de antiafinidade
B) Um
C) Nenhum, pois o NSX Manager passa a ser opcional
D) Dois, em par ativo e reserva

## 9 (marque 1)
A empresa já tem uma fleet em produção e vai abrir um segundo site, que terá VCF Instance própria, mas deve ser administrado pelo mesmo VCF Operations. O que escolher no assistente do VCF Installer?
A) Uma nova VCF fleet, para depois fundir as duas fleets no console de licenças
B) Uma VCF Instance em uma VCF fleet existente, conectada ao VCF Operations atual
C) Um novo workload domain na instância atual, com hosts do segundo site
D) Uma plataforma vSphere Foundation, promovida mais tarde a VCF Instance

## 10 (marque 2)
Em quais duas situações a implantação de uma nova VCF fleet precisa usar um arquivo de especificação JSON em vez do assistente do VCF Installer? Escolha duas.
A) Os hosts ESX têm senhas de root diferentes entre si
B) O armazenamento principal do cluster será vSAN ESA
C) O VCF Automation será implantado somente mais tarde
D) Os uplinks do distributed switch usam LACP
E) O modelo escolhido é o High Availability de três nós

## 11 (marque 1)
O VCF foi implantado sem o VCF Automation, porque a equipe ainda não estava pronta para usá-lo. Seis meses depois, ela quer acrescentá-lo. Qual é o caminho suportado?
A) Implantar a OVA do VCF Automation direto no vCenter e registrá-la no NSX
B) Executar de novo o VCF Installer sobre a instância já implantada
C) Reconstruir o management domain com o modelo High Availability
D) Usar o ciclo de vida do fleet management, no VCF Operations

## 12 (marque 2)
Depois que o VCF Installer concluiu uma implantação padrão de VCF, quais dois componentes ainda precisam ser acrescentados se a empresa quiser usá-los? Escolha duas.
A) VCF Operations fleet management
B) VCF Operations for logs
C) VCF Operations for networks
D) NSX Manager
E) SDDC Manager

## 13 (marque 1)
A norma interna exige que os appliances do VCF Operations e do VCF Automation fiquem em uma rede diferente da usada pelo vCenter. Como atender a isso em uma fleet nova?
A) Usar um standard switch exclusivo no host onde o instalador está
B) Aceitar a rede padrão e trocar o endereço IP dos appliances após a implantação
C) Marcar a configuração de rede personalizada e implantar esses componentes depois do instalador
D) Criar um segundo management domain só para os componentes de fleet

## 14 (marque 1)
Ao planejar o cluster padrão do management domain, a equipe quer usar uma cabine iSCSI já existente como armazenamento principal. O que o administrador deve informar?
A) O iSCSI só é aceito como principal se for combinado com vVols
B) O iSCSI serve como principal desde que todos os hosts usem jumbo frames
C) O iSCSI não pode ser usado em nenhum cluster de uma VCF Instance
D) O iSCSI serve só como armazenamento suplementar em uma implantação nova

## 15 (marque 1)
O cluster padrão do management domain foi criado com NFS v3 como armazenamento principal. Agora a direção quer que o management domain também ofereça vSAN ESA. Qual ação é possível?
A) Alterar o tipo de armazenamento principal do cluster atual
B) Converter o datastore NFS em vSAN sem parada
C) Reimplantar a fleet inteira com a opção vSAN ESA
D) Acrescentar ao management domain outro cluster com vSAN ESA como principal

## 16 (marque 1)
Um provedor inicializa seus hosts ESX pela rede com Auto Deploy, sem estado gravado em disco, e quer usá-los no VCF 9.0. Qual é a orientação correta?
A) Instalar o ESX em cada host, pois o VCF não suporta hosts sem estado
B) Manter o Auto Deploy, desde que os hosts usem vSAN ESA
C) Manter o Auto Deploy e aumentar o período de avaliação dos hosts
D) Manter o Auto Deploy só nos workload domains

## 17 (marque 1)
Ao implantar um VCF Automation novo no modelo High Availability, o VCF Installer pede quatro endereços IP de nó, embora o cluster tenha três nós ativos. Para que serve o quarto?
A) Para recriar um nó durante atualizações
B) Para o VIP que publica o portal dos tenants na rede externa
C) Para o nó testemunha que evita divisão do cluster
D) Para o coletor do VCF Operations na instância

## 18 (marque 1)
Um banco quer que a plataforma continue disponível se uma zona inteira do data center perder energia. As duas zonas ficam próximas e têm rede de baixa latência. Qual modelo de fleet é o mais adequado?
A) Duas fleets separadas, uma em cada zona, sem replicação
B) Site High Availability entre zonas
C) Basic Design em uma única zona, com vSphere HA
D) Basic Design com hosts reservas desligados na segunda zona

## 19 (marque 1)
Uma filial pequena tem hardware para apenas um cluster vSphere, mas precisa de uma VCF Instance completa para rodar também suas aplicações. Qual desenho atende com menos hosts?
A) Usar só o management domain e rodar as aplicações nele
B) Criar um workload domain que compartilhe os hosts do management domain
C) Adotar vSphere Foundation e registrar o vCenter como management domain
D) Criar um workload domain e remover o management domain em seguida

## 20 (marque 1)
Antes de iniciar o VCF Installer, a equipe precisa reunir FQDNs, VLANs, faixas de IP e dimensionamento em um só material oficial. Qual recurso da Broadcom serve para isso?
A) VMware Interoperability Matrix
B) Planning and Preparation Workbook
C) VCF Download Tool
D) VMware Configuration Maximums

## 21 (marque 1)
Uma empresa pretende estender a rede dos componentes de fleet entre duas instâncias com NSX Federation, para recuperação de desastres. Em que tipo de rede esses componentes devem ficar?
A) Em um distributed port group dedicado, com VLAN própria em cada site
B) Na rede de vMotion, que já existe nos dois locais
C) Em segmentos do NSX
D) No distributed port group de VM management compartilhado com o vCenter

## 22 (marque 1)
A fleet tem duas instâncias em cidades distintas. O arquiteto define onde colocar os VCF Operations collectors de cada uma. Qual é a recomendação?
A) Em cada workload domain, na mesma rede das cargas
B) Em cada instância, na rede VM management do management domain
C) Juntos, no management domain da primeira instância
D) No console de nuvem da Broadcom, fora do data center

## 23 (marque 1)
Ao preparar hosts ESX recém-instalados para o VCF, o técnico definiu o nome completo de cada host no DNS e no próprio ESX. O que falta fazer com o certificado autoassinado de fábrica?
A) Apagá-lo, para que a conexão use HTTP até o fim da implantação
B) Copiar o mesmo certificado para os demais hosts do cluster
C) Regenerá-lo, para que corresponda ao FQDN do host
D) Nada, pois o instalador ignora os certificados dos hosts

## 24 (marque 1)
Um grupo com duas subsidiárias exige que cada uma tenha seu próprio VCF Operations e seu próprio VCF Automation, sem administração em comum, embora tudo pertença à mesma nuvem privada. Qual estrutura representa isso?
A) Uma VCF fleet com uma VCF Instance para cada subsidiária
B) Uma VCF Instance com dois management domains independentes
C) Uma nuvem privada VCF com duas VCF fleets
D) Uma VCF fleet com um workload domain para cada subsidiária

## 25 (marque 1)
Uma instância VCF 5.x já existente deve passar a ser administrada pela fleet 9.0 da matriz, sem ser reinstalada. Qual procedimento atende ao pedido?
A) Restaurar o backup do SDDC Manager 5.x no SDDC Manager da matriz
B) Criar a integração da instância no VCF Operations da fleet e implantar um cloud proxy para ela
C) Importar o vCenter do management domain dela como workload domain
D) Executar o VCF Installer sobre os hosts em produção da instância

## 26 (marque 1)
Um workload domain precisa trocar rotas dinamicamente por BGP com os roteadores do data center. No assistente `Configure Network Connectivity` do vCenter, qual tipo de gateway escolher?
A) VLAN Connection adicional
B) Centralized Connectivity
C) NSX Global Manager
D) Distributed Connectivity

## 27 (marque 1)
Um cliente quer dar saída externa a VPCs sem implantar nós NSX Edge e sem configurar roteamento dinâmico. Existe uma VLAN dedicada disponível em todos os hosts. Qual opção atende com o menor esforço?
A) Centralized Connectivity com um único nó Edge
B) Centralized Connectivity com rotas estáticas e HA VIP
C) Distributed Connectivity
D) Edge em servidor bare metal fora do cluster

## 28 (marque 1)
Ao montar um NSX Edge cluster pelo fluxo simplificado do vCenter, quantos nós Edge são exigidos no mínimo?
A) Dois
B) Um
C) Três
D) Quatro

## 29 (marque 1)
A equipe vai configurar conectividade centralizada com rotas estáticas entre o tier-0 e o switch de topo de rack. Qual desenho a documentação recomenda para o próximo salto no switch?
A) Tier-0 active/standby, com o VIP do NSX Manager como próximo salto
B) Tier-0 active/active, com o IP de gestão de cada Edge como próximo salto
C) Tier-0 active/standby, com um HA VIP como próximo salto
D) Tier-0 active/active, com o TEP dos hosts como próximo salto

## 30 (marque 1)
Na conectividade distribuída, o administrador informou o gateway `10.20.30.1/24` da VLAN externa. Qual bloco externo é válido para as VPCs?
A) `10.20.30.128/25`
B) `10.20.0.0/16`
C) `192.168.30.0/24`
D) `10.20.31.0/25`

## 31 (marque 1)
Várias VPCs do mesmo workload domain precisam conversar entre si, mas seus endereços não podem ser anunciados à rede física. Qual parâmetro recebe essa faixa de endereços?
A) Service CIDR
B) External IP Blocks
C) Private - Transit Gateway IP Blocks
D) Edge TEP IP Pool

## 32 (marque 2)
Quais dois serviços continuam disponíveis para VPCs quando o workload domain usa somente conectividade distribuída? Escolha duas.
A) Uplinks de gateway em cada nó Edge
B) External IPs, com NAT um para um
C) Peering BGP entre o tier-0 e os roteadores
D) DHCP distribuído
E) Gateway tier-0 com HA VIP

## 33 (marque 1)
Durante a criação de um workload domain novo, a validação recusa o IP do vCenter porque ele está na sub-rede dos hosts do novo domínio. Qual endereço deve ser usado?
A) Um IP da rede VM management do management domain
B) Um IP da rede de vMotion do workload domain
C) Um IP da rede overlay dos hosts do workload domain
D) Qualquer IP, desde que haja rota entre as sub-redes

## 34 (marque 1)
A instância tem o management domain e um workload domain com NSX Manager próprio. Para economizar recursos, a equipe quer criar o segundo workload domain sem implantar outro NSX Manager. O que é permitido?
A) Usar o NSX Manager de outra VCF Instance da fleet
B) Compartilhar o NSX Manager do management domain
C) Compartilhar o NSX Manager do primeiro workload domain
D) Criar o domínio sem nenhum NSX Manager associado

## 35 (marque 1)
Hosts novos ficam em outro rack, com rede de camada 2 diferente da do management domain. O que deve existir antes do commissioning desses hosts?
A) Um workload domain vazio que receba os hosts
B) Um segundo SDDC Manager para o rack
C) Um NSX Edge cluster nesse rack
D) Um network pool novo, com as faixas dessa rede

## 36 (marque 1)
Um lote de hosts foi comissionado com o tipo vSAN HCI com ESA ativado. A equipe tenta usá-los em um cluster novo de vSAN OSA e eles não aparecem para seleção. Qual é a causa?
A) Hosts comissionados para ESA só podem formar clusters ESA
B) Falta atribuir a licença de vSAN a cada host antes da criação do cluster
C) O network pool deles não contém uma rede de NFS
D) O vSAN OSA deixou de ser aceito em workload domains do VCF 9.0

## 37 (marque 2)
Um workload domain usará vSAN como armazenamento principal. Quais duas redes o network pool dos hosts precisa conter? Escolha duas.
A) vSAN
B) Uplink BGP dos Edges
C) vMotion
D) VM management
E) Overlay do NSX

## 38 (marque 1)
A equipe de storage quer um cluster dedicado apenas a fornecer capacidade vSAN a outros clusters do mesmo workload domain, sem rodar VMs nele. O que selecionar na etapa de armazenamento?
A) NFS v3, com exportação feita pelo vSAN File Services
B) vSAN sem ESA, com deduplicação e compressão ativadas
C) vSAN com ESA ativado e o tipo de cluster vSAN Storage
D) vSAN com ESA ativado e o tipo de cluster vSAN HCI

## 39 (marque 1)
Cada host do novo workload domain tem seis placas de rede. A política exige switches distribuídos separados para armazenamento, para NSX e para os demais tráfegos. Qual perfil pronto atende sem configuração manual?
A) Storage Traffic and NSX Traffic Separation
B) Default
C) Storage Traffic Separation
D) NSX Traffic Separation

## 40 (marque 1)
Um workload domain foi criado com `Enable vSphere Supervisor` ativado e um NSX Manager novo. O domínio está pronto, mas a ativação do Supervisor não terminou. O que falta?
A) Trocar a conectividade para o modo distribuído
B) Implantar um NSX Edge cluster com gateway tier-0 em active-standby
C) Adicionar outros dois clusters para formar três vSphere Zones
D) Instalar o VCF Automation e criar uma organização

## 41 (marque 1)
Ao ativar o Supervisor na criação de um workload domain pelo VCF Operations, o que o fluxo cria inicialmente?
A) Uma VM de control plane e uma vSphere Zone
B) Um cluster VKS com três nós workers em cada host
C) Três VMs de control plane, distribuídas em três vSphere Zones
D) Duas VMs de control plane em par ativo e reserva, em uma vSphere Zone

## 42 (marque 2)
Na etapa do Supervisor do assistente de workload domain, o administrador preenche o Control Plane IP Range e o Service CIDR. Quais duas regras ele deve respeitar? Escolha duas.
A) O Control Plane IP Range deve estar na rede de vMotion
B) O Control Plane IP Range deve ter no mínimo cinco endereços
C) O Service CIDR não pode se sobrepor a redes roteáveis do Supervisor
D) O Service CIDR deve ser igual ao bloco de IP externo das VPCs
E) O Control Plane IP Range deve ter um endereço para cada host ESX

## 43 (marque 1)
O datastore VMFS de uma cabine Fibre Channel será o armazenamento principal de um workload domain. O que precisa estar pronto antes do commissioning dos hosts?
A) Uma VASA provider cadastrada no inventário
B) Uma LUN crua, que o SDDC Manager formata durante a criação do cluster
C) Um datastore vSAN temporário para copiar os metadados
D) O datastore VMFS montado em todos os hosts

## 44 (marque 1)
Um workload domain antigo será excluído pelo VCF Operations. Ele compartilha o NSX Manager com outro workload domain ativo. O que acontece com esse NSX Manager?
A) Ele é mantido, porque ainda atende a outro domínio
B) Ele é excluído, e o outro domínio perde a gestão de rede
C) Ele é convertido em NSX Manager do management domain
D) Ele impede a exclusão até o outro domínio ser removido

## 45 (marque 1)
Hosts liberados de um workload domain excluído serão usados em outro domínio. Qual sequência está correta?
A) Commissioning, decommission e reinstalação do ESX
B) Troca do network pool e inclusão direta no novo cluster
C) Reinstalação do ESX e inclusão direta no novo cluster
D) Decommission, reinstalação do ESX e commissioning

## 46 (marque 1)
Uma empresa tem três VCF Instances e quer um só VCF Identity Broker para todas, tolerando a perda de um nó. Qual modo de implantação é o recomendado?
A) Appliance, com um cluster de três nós
B) Embedded, em cada vCenter de workload domain
C) Embedded, no vCenter do management domain
D) Appliance, com um nó protegido por vSphere HA

## 47 (marque 2)
Depois de configurar o VCF Single Sign-On, a equipe quer saber quais acessos ainda dependerão de contas locais. Quais dois componentes ficam fora do login único na interface? Escolha duas.
A) SDDC Manager
B) ESX
C) vCenter
D) VCF Automation
E) NSX

## 48 (marque 1)
Um administrador concluiu o VCF Single Sign-On e conectou o vCenter e o NSX. Os usuários do Entra ID são provisionados, mas não conseguem trabalhar no NSX. Qual é o passo que falta?
A) Criar um segundo provedor de identidade no mesmo VCF Identity Broker
B) Copiar as senhas do Entra ID para o VCF Identity Broker
C) Atribuir funções a esses usuários ou grupos dentro do NSX
D) Ativar o Enhanced Linked Mode entre os vCenters participantes

## 49 (marque 1)
Dois vCenters participam de um grupo de Enhanced Linked Mode, e a empresa quer adotar o VCF Single Sign-On. O que fazer antes da configuração?
A) Incluir no mesmo grupo de ELM os vCenters que faltam
B) Desativar o ELM nos vCenters participantes
C) Trocar o modo do broker para appliance, mantendo o ELM
D) Atualizar apenas o NSX e deixar os vCenters como estão

## 50 (marque 1)
O VCF Single Sign-On foi configurado no modo embutido, e agora a empresa quer migrar para o modo appliance no VCF 9.0. O que essa mudança implica?
A) Redefinir o SSO e refazer provedor, usuários, componentes e funções
B) Apenas implantar o appliance, que importa toda a configuração sozinho
C) Reinstalar o vCenter do management domain com outro domínio de SSO
D) Abrir mão do modo appliance, pois a escolha inicial é definitiva

## 51 (marque 1)
Em uma fleet nova, o administrador tem um arquivo de licença VCF importado no VCF Operations. A que objeto ele atribui a licença para que os hosts ESX e o NSX também fiquem licenciados?
A) Ao SDDC Manager
B) A cada host ESX
C) Ao NSX Manager
D) Ao vCenter

## 52 (marque 1)
Uma base militar roda o VCF 9.0 sem conexão com a internet. Como o administrador deve manter as licenças válidas ao longo do tempo?
A) Trocar o arquivo de uso pelo de licença ao menos a cada 180 dias
B) Gerar um código de ativação e digitá-lo no vCenter uma vez por ano
C) Reinstalar o VCF Operations a cada 90 dias para renovar a avaliação
D) Digitar novas chaves de 25 caracteres nos hosts a cada renovação

## 53 (marque 1)
Um ambiente VCF tem 2 hosts ESX, cada um com 2 CPUs de 8 núcleos. Quantos núcleos de licença VCF são consumidos?
A) 32
B) 64
C) 128
D) 16

## 54 (marque 1)
Um vCenter 9.0 licenciado já consome toda a capacidade da licença atribuída. Um host ESX 9.0 instalado há 20 dias é acrescentado a ele. O que acontece?
A) O host é recusado até a compra de mais capacidade
B) Todos os hosts do vCenter são desconectados
C) O host toma a capacidade do host mais antigo
D) O host entra em modo de avaliação

## 55 (marque 1)
A empresa comprou capacidade extra de vSAN em TiB, mas a atribuição dessa licença a um vCenter recém-integrado não é possível. Qual condição provavelmente falta?
A) Um cluster vSAN ESA já criado
B) Uma licença própria para o witness do vSAN
C) Uma segunda instância do VCF Operations
D) Uma licença primária atribuída ao vCenter

## 56 (marque 1)
A segurança quer que os certificados dos componentes de gestão da fleet, como VCF Automation e VCF Operations, sejam assinados por uma CA configurada na console. Qual CA pode ser configurada para esses componentes?
A) Qualquer CA pública com suporte a ACME
B) OpenSSL no SDDC Manager
C) VMCA do vCenter do workload domain
D) Microsoft Certificate Authority

## 57 (marque 1)
O time ativou a renovação automática de certificados TLS em uma VCF Instance. Quanto tempo antes do vencimento a renovação ocorre?
A) 90 dias
B) 7 dias
C) 60 dias
D) 30 dias

## 58 (marque 1)
A política da empresa proíbe cadastrar a CA corporativa no VCF Operations, mas exige que o certificado do NSX Manager seja assinado por ela. Qual sequência atende?
A) Ativar a renovação automática e aguardar a troca
B) Gerar o CSR, enviá-lo à CA, importar o certificado em PEM e substituir
C) Exportar a chave privada da CA e copiá-la para o SDDC Manager
D) Gerar o CSR e escolher `Replace With Configured CA Certificate`

## 59 (marque 1)
Um operador trocou a senha de root do vCenter direto no appliance. Agora o VCF acusa falha de credencial nessa conta. Qual ação no VCF Operations corrige a situação?
A) Reset SSO
B) Sync Inventory
C) Update Password
D) Remediate Password

## 60 (marque 1)
Uma auditoria pede que as senhas do NSX sejam trocadas periodicamente por valores aleatórios, sem intervenção. No VCF 9.0, onde isso é agendado?
A) Na política de senha do vCenter Single Sign-On
B) Na rotação de senhas do SDDC Manager
C) Na ação de atualização do VCF Operations
D) No provedor de identidade ligado ao VCF Identity Broker

## 61 (marque 2)
Uma analista deve apenas trocar senhas de componentes pelo VCF Operations. O administrador cria para ela uma função personalizada com o mínimo necessário. Quais duas permissões a função precisa ter? Escolha duas.
A) `Fleet Management : Passwords : Manage`
B) `vCenter Linking : Manage`
C) `Fleet Management : Passwords : View`
D) Função Administrator com escopo em todos os objetos
E) `Manage Licenses`

## 62 (marque 2)
As senhas foram geradas automaticamente na implantação e o administrador precisa consultar a senha atual de uma conta do NSX de um workload domain. Quais duas formas são válidas? Escolha duas.
A) Executar `lookup_passwords` por SSH no SDDC Manager
B) Abrir o arquivo `/etc/shadow` do NSX Manager
C) Consultar os eventos do host ESX no vSphere Client
D) Chamar `GET /v1/credentials` na API do SDDC Manager
E) Exportar o arquivo de uso em License Management

## 63 (marque 1)
Uma empresa já tem o management domain do VCF 9.0 e um vCenter 8.0 U3 avulso com cargas em produção. Ela quer trazê-lo para a instância sem recriar as VMs. Qual ferramenta usar?
A) VCF Operations HCX, com migração em massa para um domínio vazio
B) VCF Installer, com a opção de convergência
C) VCF Download Tool, com o comando de envio de binários
D) VCF Operations, com `Import a vCenter`

## 64 (marque 1)
Um vCenter com quatro clusters será importado como workload domain. O gerente quer trazer agora só dois clusters e deixar os outros para depois. O que responder?
A) Não é possível: todos os clusters do vCenter são importados juntos
B) É possível, marcando os clusters na etapa de seleção
C) Não é possível: cada importação aceita um vCenter com um só cluster
D) É possível, se os clusters tiverem network pools distintos

## 65 (marque 2)
Quais duas características de um ambiente vSphere impedem a importação do vCenter como workload domain até serem corrigidas? Escolha duas.
A) Distributed switches com LACP ativado
B) Clusters com DRS em modo manual
C) vCenter hospedado em um cluster do management domain
D) Ausência de NSX Manager no ambiente
E) vCenter em Enhanced Linked Mode

## 66 (marque 1)
Um vCenter sem NSX foi importado como workload domain, e um NSX Manager novo foi implantado no processo. A equipe teme que VMs antigas percam comunicação. O que ocorre com o Distributed Firewall?
A) Ele é ativado só para VMs com VMware Tools atualizado
B) Ele é ativado nos port groups distribuídos, com regras padrão que permitem o tráfego
C) Ele é ativado com uma regra final que nega tudo o que não foi liberado antes
D) Ele permanece inativo até que as VMs sejam movidas para segmentos overlay

## 67 (marque 1)
A fleet está na versão 9.0.0 e será levada à 9.0.2. Qual componente deve ser atualizado primeiro?
A) VCF Operations fleet management
B) vCenter do management domain
C) SDDC Manager do management domain
D) Hosts ESX dos workload domains

## 68 (marque 1)
Ao aplicar uma versão de manutenção do VCF 9.0 aos componentes de núcleo do management domain, qual ordem deve ser seguida?
A) NSX, SDDC Manager, vCenter, vSAN e ESX
B) ESX, vSAN, vCenter, NSX e SDDC Manager
C) SDDC Manager, NSX, vCenter, ESX e vSAN
D) vCenter, SDDC Manager, ESX, NSX e vSAN

## 69 (marque 1)
Um cluster de workload domain 5.x ainda usa baselines do vSphere Lifecycle Manager. O que é necessário para que seus hosts cheguem ao ESX 9.0 no VCF?
A) Criar uma baseline de upgrade com a ISO do ESX 9.0
B) Converter o cluster para imagens do vSphere Lifecycle Manager
C) Remover os hosts e comissioná-los em um domínio novo
D) Ativar vSphere Configuration Profiles e apagar as baselines

## 70 (marque 1)
Um alerta de segurança afeta só o vCenter. A Broadcom publica uma correção urgente numerada 9.0.1.0100. Que tipo de versão é essa e como aplicá-la?
A) Minor, que exige atualizar toda a pilha em conjunto
B) Maintenance, que traz uma nova lista de materiais completa
C) Major, que pode remover funções da plataforma
D) Patch, aplicável só ao componente afetado

## 71 (marque 1)
Um administrador tenta usar `Plan Patching` em um domínio, mas já existe nele um plano de upgrade criado por um colega. O que fazer para aplicar o patch agora?
A) Criar o plano de patch em paralelo e agendar os dois
B) Aplicar o patch pelo VCF Installer
C) Apagar os binários de upgrade do SDDC Manager
D) Cancelar o plano de upgrade e criar o plano de patch

## 72 (marque 1)
Uma instância VCF 4.5 precisa chegar ao VCF 9.0. Qual é o caminho suportado?
A) Upgrade só do management domain para a 9.0, mantendo o resto em 4.5
B) Upgrade de todos os domínios para a 5.0 ou superior e depois para a 9.0
C) Importação do vCenter do management domain como workload domain de si mesmo
D) Upgrade direto para a 9.0, em modo skip-level

## 73 (marque 1)
Um host foi acrescentado a um cluster direto no vCenter. Desde então, um fluxo do VCF para esse workload domain está bloqueado por diferença de inventário. Qual ação resolve?
A) Usar `Sync Inventory` no domínio, pelo VCF Operations
B) Remediar a senha de root do vCenter
C) Usar `Import a vCenter` de novo para o mesmo domínio
D) Remover o workload domain e recriá-lo

## 74 (marque 1)
A operação quer ver os inventários de seis vCenters 9.0 da fleet em um único vSphere Client, sem Enhanced Linked Mode. Qual recurso do VCF Operations atende?
A) VCF Operations HCX
B) vCenter Linking
C) Sync Inventory
D) Tag Management

## 75 (marque 1)
O administrador precisa preparar o backup dos componentes de fleet, como o VCF Automation e o VCF Identity Broker. O que ele configura no VCF Operations antes de definir a agenda?
A) Um servidor SFTP, com frase secreta de criptografia
B) Um segundo SDDC Manager como réplica do primeiro
C) Um datastore vSAN remoto para receber os snapshots dos appliances
D) Um bucket de objetos na conta da Broadcom

## 76 (marque 1)
Uma administradora abre a página Network Operations do VCF Operations 9.0 e vê inventário, alertas e a saúde do NSX, mas os painéis de aplicações com fluxos e de resumo de tráfego não trazem dados. O que falta no ambiente?
A) Implantar o appliance do VCF Operations for networks
B) Converter o cluster para o modelo de disponibilidade contínua
C) Implantar o appliance do VCF Operations for logs
D) Adicionar outro nó de dados ao cluster do VCF Operations

## 77 (marque 1)
Uma equipe de segurança precisa descobrir quais VMs conversam entre si, com base no tráfego real, e receber sugestões de regras para planejar a microssegmentação. Qual componente atende a esse caso de uso?
A) VCF Operations HCX
B) VCF Operations for networks
C) VCF Operations for logs
D) VCF Operations orchestrator

## 78 (marque 1)
Depois de uma falha intermitente, o time quer pesquisar em um só lugar as mensagens geradas por vCenter, ESX e NSX no mesmo intervalo e comparar a quantidade de erros com a de outro período. Qual recurso usar?
A) VCF Operations for logs, integrado ao VCF Operations
B) Um super metric que some os erros de todos os objetos
C) Um relatório agendado com as visões de capacidade
D) VCF Operations for networks, com a coleta de fluxos ativa

## 79 (marque 2)
Um arquiteto compara os complementos de observabilidade do VCF 9.0. Quais dois objetivos justificam o VCF Operations for networks, e não o VCF Operations for logs? Escolha duas.
A) Ver o caminho de rede entre duas máquinas virtuais
B) Consultar as tentativas de login que falharam no vCenter
C) Descobrir aplicações e suas camadas a partir dos fluxos
D) Criar alertas disparados por uma consulta de eventos
E) Extrair campos de mensagens geradas pelos hosts ESX

## 80 (marque 1)
Na implantação de uma nova frota VCF 9.0, a equipe escolhe o modelo High Availability para o VCF Operations. Quais funções compõem o cluster de análise inicial?
A) Dois nós primários e um nó coletor remoto
B) Um nó primário, um nó réplica e um nó witness
C) Um nó primário e dois nós worker com um VIP
D) Um nó primário, um nó réplica e um nó de dados

## 81 (marque 1)
Um laboratório usa o VCF Operations no modelo Simple. O host ESX que executa o nó falha. O que acontece com o serviço de monitoramento?
A) Continua no nó réplica, que assume a função de nó primário
B) Fica interrompido até o vSphere HA reiniciar o nó em outro host
C) Continua no coletor, que guarda os dados e serve a interface
D) Fica interrompido até que o nó seja restaurado de um backup

## 82 (marque 1)
Uma empresa precisa que o VCF Operations continue ativo mesmo com a perda de um datacenter inteiro. Além dos nós espalhados entre dois locais, o que o desenho de Continuous Availability exige?
A) Um balanceador externo instalado em cada datacenter
B) Um nó witness em um terceiro domínio de falha
C) Um segundo nó primário ativo no outro datacenter
D) Um nó de dados sem par em um terceiro datacenter

## 83 (marque 1)
Um cluster do VCF Operations foi implantado no modelo High Availability e agora será convertido para Continuous Availability. Qual ação faz parte dessa conversão?
A) Desativar a alta disponibilidade no console de administração
B) Reexecutar o VCF Installer e escolher o modelo de CA
C) Trocar os nós de dados por nós worker com VIP integrado
D) Remover o nó primário e promover o witness em seu lugar

## 84 (marque 2)
A equipe de redes pede para usar DHCP em todos os nós possíveis de um cluster do VCF Operations. Quais dois nós devem receber endereço IP estático? Escolha duas.
A) O nó primário
B) O nó réplica
C) O nó de dados incluído por último
D) O nó de dados com mais objetos
E) O primeiro nó de dados

## 85 (marque 1)
Um datacenter remoto usa um único cloud proxy para coletar dados. Quando ele cai, a coleta para. A equipe quer que outro proxy assuma automaticamente, sem mexer nas contas de nuvem a cada falha. O que fazer?
A) Cadastrar cada vCenter duas vezes, uma vez em cada cloud proxy
B) Adicionar um nó réplica ao cluster e apontar as contas para ele
C) Dobrar a CPU e a memória do cloud proxy atual e reiniciá-lo
D) Criar um collector group com dois proxies e associar as contas a ele

## 86 (marque 1)
Um site remoto precisa, além de métricas, encaminhar logs ao cluster de logs e enviar pacotes de suporte pelo Log Assist. Qual tipo de cloud proxy deve ser implantado ali?
A) Classic cloud proxy
B) Data node
C) Unified cloud proxy
D) Witness node

## 87 (marque 1)
Um analista precisa de duas informações sobre os hosts: a versão do ESX instalada e o percentual de uso de CPU a cada coleta. Como o VCF Operations classifica esses dados?
A) A versão é uma métrica, e o uso de CPU é uma propriedade
B) A versão é uma propriedade, e o uso de CPU é uma métrica
C) Os dois são métricas, porque pertencem ao mesmo objeto
D) Os dois são propriedades, porque vêm do mesmo adaptador

## 88 (marque 2)
Uma equipe cria um management pack próprio e decide como modelar os dados de um storage. Quais dois itens devem ser modelados como propriedades? Escolha duas.
A) Estado de energia do equipamento
B) Vazão total em MB por segundo
C) Versão do firmware da controladora
D) Latência média de leitura
E) Quantidade de operações por segundo

## 89 (marque 1)
Nenhuma métrica pronta mostra a média de uso de CPU das VMs de cada cluster do jeito que a gerência quer. O administrador deseja um único valor por cluster, disponível em dashboards e alertas. O que ele deve criar?
A) Um super metric atribuído ao tipo de objeto cluster e ativado na política
B) Uma propriedade personalizada preenchida em cada uma das VMs do cluster
C) Um sintoma negado sobre a métrica de CPU de cada uma das VMs
D) Um limite dinâmico recalculado fora do horário para cada cluster

## 90 (marque 1)
Um serviço tem uso de memória alto toda segunda-feira e baixo nos outros dias. O time quer que o VCF Operations reconheça o que é normal para essa métrica, sem definir um valor fixo. Qual recurso faz isso?
A) As propriedades
B) Os limites dinâmicos
C) Os collector groups
D) Os payload templates

## 91 (marque 1)
A gerência quer um gráfico de pizza que mostre quantas VMs usam cada sistema operacional, para abrir a lista de VMs ao clicar em uma fatia no dashboard. Que tipo de visão deve ser criado?
A) Text View
B) List View
C) Trend View
D) Distribution View

## 92 (marque 1)
Um analista de capacidade precisa mostrar, para cada datastore, o histórico de uso e a estimativa para os próximos meses, na mesma visão. Qual tipo de visão atende?
A) Trend View, com as linhas de histórico, tendência e previsão
B) Image View, com um gráfico exportado de uma planilha externa
C) Summary View, com o total de espaço usado nos datastores
D) Distribution View, com os datastores separados por faixa de uso

## 93 (marque 1)
Ao montar um modelo de relatório, o administrador não encontra na lista a visão personalizada que criou ontem. No dashboard, porém, ela aparece normalmente. Qual é a causa provável?
A) Só as visões predefinidas, que pertencem ao System, entram em relatórios
B) A visão precisa ser exportada em XML e importada outra vez como relatório
C) Relatórios aceitam somente dashboards, então a visão tem de virar um widget
D) A opção de disponibilizar a visão para modelos de relatório não foi marcada

## 94 (marque 2)
A diretoria quer receber toda segunda-feira, por e-mail, um relatório de capacidade. O modelo já existe. O que precisa ser configurado? Escolha duas.
A) Um payload template com o relatório como anexo
B) Um plug-in de e-mail nas configurações de saída
C) Uma regra de notificação com filtro de criticidade
D) Um agendamento semanal para o modelo do relatório
E) Um dashboard compartilhado por URL sem expiração

## 95 (marque 1)
Uma analista quer adaptar uma visão predefinida do VCF Operations, mas a original deve continuar intacta e pertencer ao System. Qual é o procedimento correto?
A) Editar a visão e trocar o nome
B) Exportar a visão e excluir a original
C) Editar a visão e compartilhar a URL
D) Clonar a visão e editar o clone

## 96 (marque 1)
O time de BI usa o Microsoft Power BI e precisa consumir os dados de uma visão do VCF Operations sem baixar arquivos a cada atualização. Qual opção usar?
A) A opção Export da visão, com o arquivo de configuração em XML
B) O plug-in de SNMP Trap, com o Power BI como servidor de destino
C) O widget View em um dashboard, com a rotação automática ligada
D) A opção Share View, com a URL da API e um token de autorização

## 97 (marque 1)
Um dashboard tem um widget Object List com clusters e um widget Top-N. O operador quer que, ao selecionar um cluster na lista, o Top-N mostre só os dados daquele cluster. O que configurar?
A) Uma navegação que abra outro dashboard quando um cluster for selecionado
B) Uma interação em que a lista é o widget provedor e o Top-N é o receptor
C) Uma política própria para cada cluster, com o Top-N associado a ela
D) Um intervalo de atualização menor nos dois widgets do dashboard

## 98 (marque 1)
O dono de um dashboard quer que o grupo Operadores o veja no VCF Operations, com a própria conta de cada um, mas sem poder alterá-lo. Como compartilhar?
A) Copiar o link por URL com expiração definida em um dia
B) Compartilhar com o grupo e deixar Allow Editing desmarcado
C) Transferir a propriedade do dashboard para um dos operadores
D) Exportar o dashboard em JSON e pedir que cada um o importe

## 99 (marque 1)
Um painel de disponibilidade deve aparecer em uma TV da recepção, sem login, durante uma semana. Depois disso, o acesso tem de cessar sozinho. Qual forma de compartilhamento atende?
A) Exportação em JSON aberta no navegador da TV da recepção
B) Link por URL com prazo de expiração de uma semana
C) Compartilhamento com um grupo que contém a conta da TV
D) Relatório em PDF gerado diariamente durante uma semana

## 100 (marque 1)
Um analista saiu da empresa e sua conta foi excluída do VCF Operations. Os dashboards e agendamentos de relatório dele ainda são úteis. Onde o administrador os passa para outra pessoa?
A) Na lista de dashboards favoritos do usuário administrador
B) Na página Orphaned and Unassigned do painel de controle
C) Na tela Access Control, ao recriar um usuário de mesmo nome
D) Na página Maintenance Schedules, dentro das configurações

## 101 (marque 1)
Um volume deve gerar alerta de aviso perto do limite e alerta crítico quando o limite é atingido, usando uma única definição de alerta. Como configurá-la?
A) Incluir os dois sintomas com a condição All e fixar a criticidade em Critical
B) Incluir os dois sintomas com a condição Any e usar criticidade Symptom Based
C) Incluir só o sintoma de proximidade e negar o sintoma de limite atingido
D) Incluir só o sintoma de limite atingido e aumentar o ciclo de espera

## 102 (marque 1)
Um alerta de latência dispara e cancela várias vezes por causa de picos muito curtos. O time quer que ele só apareça se a condição persistir por algumas coletas. O que a boa prática recomenda ajustar?
A) O nome e a descrição do alerta, para informar que há picos
B) O tipo de impacto do alerta, trocando Health por Efficiency
C) O ciclo de espera do sintoma, mantendo o do alerta em 1
D) O plug-in de saída, para mandar menos mensagens por hora

## 103 (marque 1)
O plug-in de e-mail já funciona no VCF Operations. O time de storage quer receber apenas alertas críticos de datastores, e não todos os alertas. O que criar?
A) Uma regra de notificação com filtros de objeto e criticidade
B) Uma política nova com todos os alertas de VM desativados
C) Uma recomendação com o endereço de e-mail do time de storage
D) Uma segunda instância do plug-in com o mesmo servidor SMTP

## 104 (marque 1)
Um administrador cria uma definição de alerta para avisar que um cluster ficará sem capacidade em algumas semanas. Ainda não há degradação. Em qual impacto ela deve ser classificada?
A) Efficiency
B) Compliance
C) Risk
D) Health

## 105 (marque 1)
Um arquiteto expande o VCF Operations for networks para um cluster de três nós de plataforma e afirma que ganhou alta disponibilidade. Qual é a avaliação correta desse desenho no VCF 9.0?
A) O cluster traz réplica dos dados, mas reduz a escala máxima
B) O cluster traz escala e desempenho, mas não alta disponibilidade
C) O cluster traz alta disponibilidade se houver um nó witness
D) O cluster traz alta disponibilidade se tiver três coletores

## 106 (marque 1)
O time quer ser alertado quando os logs de um host registrarem falhas de vMotion nas últimas 6 horas. O VCF Operations 9.0 está integrado ao VCF Operations for logs. O que usar na definição de alerta?
A) Um super metric que conte as linhas de log de cada host
B) Um limite dinâmico recalculado a cada 6 horas para o host
C) Uma condição de log com a consulta e o período de 6 horas
D) Um sintoma de propriedade sobre a versão do VMware Tools

## 107 (marque 2)
Uma ferramenta de chamados recebe alertas do VCF Operations por HTTP, mas exige um corpo JSON com nomes de campos próprios. Quais dois itens devem ser configurados? Escolha duas.
A) Uma instância do Webhook Notification Plugin
B) Um payload template com os campos exigidos
C) Um relatório em CSV com os alertas do dia
D) Uma instância do Network Share Plug-In
E) Uma visão compartilhada com token de acesso

## 108 (marque 1)
Na página Analyze, um operador pesquisa pela palavra `err` esperando achar mensagens que contêm `error`, mas nada aparece. O período está certo. O que explica o resultado?
A) A busca ignora palavras curtas, então é preciso usar mais letras
B) A busca exige aspas, então é preciso digitar o termo entre elas
C) A busca considera termos completos, então é preciso usar `err*`
D) A busca só lê campos extraídos, então é preciso criar um antes

## 109 (marque 1)
Em um filtro de log, um operador escolhe `hostname` `contains`, digita `esx01`, tecla Enter, digita `esx02` e tecla Enter, tudo na mesma linha. Quais eventos são devolvidos?
A) Os eventos de todos os hosts, exceto esx01 e esx02
B) Os eventos em que o nome é esx01 ou esx02
C) Os eventos em que o nome contém os dois valores
D) Os eventos do host esx02, o último valor digitado

## 110 (marque 1)
O NOC quer ver, no mesmo dashboard, as métricas dos hosts e um gráfico de erros vindos dos logs, com atualização automática. O que o administrador deve adicionar ao dashboard?
A) O widget Object List, com os hosts ordenados pelo número de alertas
B) O widget Metric Chart, com o nome do arquivo de log como métrica
C) O widget Log Analysis, com uma consulta salva e Refresh Content ativo
D) O widget View, com uma visão de texto e as mensagens de erro coladas

## 111 (marque 1)
Ao configurar a coleta em Log Collection, no VCF Operations 9.0, a equipe nota que o vCenter oferece mais do que o texto dos logs. O que mais pode ser coletado dele?
A) Senhas e chaves dos hosts
B) Eventos, tarefas e alarmes
C) Fluxos de rede e rotas BGP
D) Imagens de VM e modelos OVF

## 112 (marque 1)
Um administrador quer saber, em uma só tela, se há certificados perto de vencer, desvio de NTP e falhas de DNS na plataforma VCF. Qual recurso do VCF Operations é o ponto de partida?
A) Configuration Drifts
B) Storage Operations
C) Log Assist
D) VCF Health

## 113 (marque 1)
Um boletim da Broadcom descreve um defeito conhecido em um build do ESX. O time quer saber se os seus hosts estão sujeitos a ele e qual artigo seguir. Onde verificar no VCF Operations?
A) Em Compliance, no benchmark de vSphere ativado
B) Em VCF Health, no cartão de vSphere vMotion
C) Em Diagnostics Findings, nos achados ativos
D) Em Reports, no modelo de inventário dos hosts

## 114 (marque 1)
Em Diagnostics Findings, os achados por propriedade aparecem, mas a opção de executar uma verificação sob demanda nos logs não funciona. O que é necessário?
A) Aguardar 4 horas até a próxima varredura agendada
B) Abrir um chamado e enviar os dados pelo Log Assist
C) Instalar e integrar o VCF Operations for networks
D) Instalar e integrar o VCF Operations for logs

## 115 (marque 1)
Há um chamado aberto na Broadcom, e o suporte pediu os pacotes de log do vCenter e do NSX. O administrador não quer gerar cada um à mão nem usar cliente FTP. O que usar?
A) O Refresh Findings, que envia a análise ao chamado
B) O Log Data Transfer, que copia os logs ao portal
C) O Log Assist, que gera e envia os pacotes ao chamado
D) O agendamento de relatório, que manda e-mail ao suporte

## 116 (marque 1)
Usuários dizem que uma VM está lenta e que o motivo pode ser a rede. O analista quer, no VCF Operations for networks, um grafo com as entidades relacionadas à VM e as anomalias destacadas. O que ele deve iniciar?
A) Um incidente no Guided Network Troubleshooting
B) Uma coleta de fluxos IPFIX no switch distribuído
C) Uma descoberta de aplicações por nome de VM
D) Uma exportação de regras de firewall em YAML

## 117 (marque 1)
O VCF Operations for networks já tem o vCenter como fonte de dados, mas não exibe fluxos entre as VMs do switch distribuído. O que habilitar para que os fluxos sejam exportados?
A) Syslog nos hosts ESX do cluster
B) SNMP Trap no VCF Operations
C) IPFIX no switch distribuído ou no NSX
D) Telegraf dentro de cada uma das VMs

## 118 (marque 1)
Uma empresa tem centenas de VMs nomeadas no padrão aplicação, camada e servidor. Ela quer registrar as aplicações e as camadas no VCF Operations for networks com pouco trabalho manual. Qual caminho seguir?
A) Criação de cada aplicação pela interface, com uma camada por vez
B) Descoberta de aplicações por atributos de VM, com regex no nome
C) Descoberta de serviços no VCF Operations, com senha de cada VM
D) Criação de um local tag em cada VM, com o nome da aplicação nele

## 119 (marque 1)
Um cluster vSAN novo, ainda sem cargas, precisa ter o desempenho avaliado antes de entrar em produção. Em Storage Operations, como executar o diagnóstico?
A) Executar um novo diagnóstico com objetivo de troubleshooting
B) Executar um novo diagnóstico com objetivo de benchmark
C) Consultar a pontuação de saúde do cluster no mapa
D) Consultar um relatório de diagnóstico de 30 dias atrás

## 120 (marque 1)
A página Storage Operations lista datastores VMFS, mas nenhum dado do cluster vSAN. O vCenter desse cluster já está cadastrado no VCF Operations. O que verificar primeiro?
A) Se um relatório de armazenamento foi agendado para o cluster vSAN
B) Se o vSAN está habilitado na conta do vCenter e se ela está coletando
C) Se o VCF Operations for networks está implantado e integrado ao vCenter
D) Se existe um datastore VMFS com espaço livre no mesmo cluster vSAN

## 121 (marque 2)
Ao passar o mouse sobre um cluster vSAN no mapa da página Storage Operations, o operador vê um resumo de desempenho. Quais dois indicadores fazem parte dele? Escolha duas.
A) Compliance score
B) Latência
C) Pacotes descartados
D) Contenção de CPU
E) IOPS

## 122 (marque 1)
Uma VM pertence a um grupo com a política Produção, de prioridade 1. O administrador atribui a política Testes, de prioridade 5, diretamente a essa VM. Qual política vale para ela?
A) As duas, com a soma das configurações ativadas em cada uma
B) Testes, porque a atribuição direta ao objeto prevalece
C) A política padrão, porque há conflito entre as outras duas
D) Produção, porque a política de maior prioridade prevalece

## 123 (marque 1)
Um grupo de objetos recém-criado não recebeu nenhuma política no VCF Operations. O que acontece com o monitoramento desses objetos?
A) Eles seguem a política de maior prioridade
B) Eles ficam sem coleta até receber uma política
C) Eles seguem a política definida como padrão
D) Eles geram um alerta de política ausente

## 124 (marque 1)
Toda terça-feira, da meia-noite às 3h, alguns servidores são atualizados e geram alertas falsos. O administrador criou um maintenance schedule com esse horário, mas os alertas continuam. O que faltou?
A) Desativar os limites dinâmicos dos servidores
B) Criar uma regra de notificação para o horário
C) Incluir o agendamento na política dos servidores
D) Reiniciar os coletores depois de criar o agendamento

## 125 (marque 1)
Um alerta é útil em produção, mas só atrapalha nos objetos de desenvolvimento, que têm política própria. Como parar o alerta apenas para desenvolvimento?
A) Desativá-lo em todas as políticas do ambiente
B) Excluir a definição de alerta e criar outra depois
C) Desativá-lo somente na política de desenvolvimento
D) Baixar a criticidade da definição para Info

## 126 (marque 1)
Um banco de dados roda em um servidor físico, fora do vCenter. O time quer acompanhar as métricas da aplicação no VCF Operations com o Telegraf gerenciado pelo produto. Como instalar o agente?
A) Cadastrar o servidor como host ESX em uma conta de vCenter
B) Instalar o VMware Tools e aguardar a descoberta de serviços
C) Selecionar o servidor na lista de VMs e clicar em instalar
D) Executar no servidor o script auxiliar de instalação

## 127 (marque 1)
A segurança não permite fornecer credenciais do sistema operacional das VMs, mas a operação quer descobrir quais serviços rodam em cada uma e como se relacionam. O que configurar no VCF Operations?
A) O agente Telegraf de código aberto em cada VM
B) A descoberta de serviços sem credenciais
C) A descoberta de serviços com credencial única
D) O ping adapter apontado para o endereço das VMs

## 128 (marque 1)
Um Business Application foi montado manualmente com as camadas web, aplicação e banco. Um mês depois, três servidores web novos não aparecem nele. Por quê?
A) As camadas aceitam um número fixo de objetos definido na criação
B) Os servidores novos precisam do agente Telegraf para serem incluídos
C) As camadas criadas à mão são estáticas e precisam ser editadas
D) O Business Application só recebe objetos depois de ser recriado

## 129 (marque 1)
O time monitora serviços com Telegraf e não quer perder métricas quando um cloud proxy ficar fora do ar. O que deve ser usado como destino dos agentes?
A) Um nó de dados do cluster, com um endereço IP estático
B) Um collector group comum, sem ativar a opção de aplicações
C) Um collector group com HA para monitoramento de aplicações
D) Um cloud proxy único, com o dobro de CPU e de memória

## 130 (marque 1)
Uma equipe criou alertas próprios de segurança e quer que eles contem na pontuação de um benchmark personalizado. Como a definição de alerta precisa ser classificada?
A) Com a criticidade Immediate
B) Com o subtipo Compliance
C) Com o impacto Efficiency
D) Com o subtipo Capacity

## 131 (marque 1)
Uma empresa de pagamentos precisa medir, no VCF Operations 9.0, a aderência das VMs e dos hosts ao PCI DSS. Qual é o caminho com menor esforço?
A) Ativar o pacote de conformidade do PCI DSS em Regulatory Benchmarks
B) Criar um benchmark personalizado com cada requisito do PCI DSS
C) Criar um modelo de configuração do PCI DSS em Configuration Drifts
D) Agendar um relatório de inventário e comparar com a norma

## 132 (marque 2)
O time de segurança quer ver, em Security Operations, o total de logins e as tentativas que falharam nos vCenters. Os painéis de usuário estão vazios. Quais dois requisitos conferir? Escolha duas.
A) A integração com o VCF Operations for logs
B) A coleta de logs ativada na conta do vCenter
C) A coleta de fluxos IPFIX no switch distribuído
D) O agente Telegraf instalado no vCenter Server
E) Os pacotes de conformidade regulatória instalados

## 133 (marque 1)
O VCF Operations 9.0 mostra que um vCenter está em Drift Detected em relação ao modelo de configuração. A mudança não era desejada. Como voltar ao estado correto?
A) Entrar no vCenter e reverter à mão os valores alterados
B) Clicar em corrigir na página Configuration Drifts
C) Excluir o modelo e aguardar a próxima verificação
D) Editar o modelo para que fique igual ao vCenter atual

## 134 (marque 1)
Um administrador quer acompanhar o desvio de configuração dos clusters vSphere no VCF Operations 9.0, mas alguns não aparecem como habilitados. O que esses clusters precisam ter?
A) vSphere Configuration Profiles ativado no cluster
B) vSAN ESA configurado como armazenamento principal
C) Um agente Telegraf instalado em cada um dos hosts
D) Um benchmark regulatório ativo na política do cluster

## 135 (marque 1)
Ao baixar o relatório de desvio em PDF, o administrador recebe a mensagem de que não há detalhes disponíveis para os recursos escolhidos. O modelo já está associado aos vCenters. O que fazer?
A) Reduzir o modelo para menos de 9 MB e refazer a associação
B) Executar Detect Drift nos recursos e baixar o relatório de novo
C) Aumentar a retenção do histórico e baixar o relatório de novo
D) Trocar o repositório Git do modelo e sincronizar outra vez

## 136 (marque 1)
Desenvolvedores esperam dias por VMs e clusters Kubernetes pedidos por chamado. A TI quer oferecer um portal de autoatendimento no VCF, com cotas, isolamento entre departamentos e aprovação quando necessário. Qual componente atende?
A) VCF Operations HCX
B) VCF Automation
C) VCF Operations
D) VCF Installer

## 137 (marque 1)
Uma organização no VCF Automation tem dois públicos: usuários de negócio, que precisam receber sempre a mesma aplicação padronizada, e desenvolvedores, que preferem agilidade para criar VMs e volumes. Qual combinação é a indicada?
A) Catálogo com blueprints para negócio e console de serviços IaaS para desenvolvedores
B) Provider Management Portal para os dois grupos, com funções distintas em cada um
C) vSphere Client para os dois grupos, com permissões nos mesmos resource pools
D) Console de serviços IaaS para negócio e catálogo com blueprints para desenvolvedores

## 138 (marque 1)
Um cliente do VMware Aria Automation usa modelos para provisionar VMs em clusters vSphere e também em nuvens públicas. Ele quer manter esse modo de trabalho no VCF Automation 9.0, sem adotar o Supervisor agora. Que tipo de organização usar?
A) Provider Consumption Organization
B) Organization for All Apps
C) Organization for VM Apps
D) System organization

## 139 (marque 1)
Uma empresa vai implantar o VCF Automation 9.0 em produção e exige alta disponibilidade na aplicação. Qual desenho atende?
A) Um nó de tamanho Large, com réplica do VCF Operations
B) Um nó de tamanho Small, com vSphere HA no cluster
C) Um cluster de dois nós Small, com balanceador externo
D) Um cluster de três nós, de tamanho Medium ou Large

## 140 (marque 1)
O VCF Automation foi implantado em um único nó Small para uma prova de conceito. Aprovado o projeto, a equipe quer alta disponibilidade. Qual é o caminho previsto?
A) Clonar a VM no vCenter e colocar as duas atrás de um balanceador
B) Redimensionar o nó para Medium ou Large, o que expande para três nós
C) Implantar uma segunda instância na mesma frota e replicar o conteúdo
D) Adicionar um nó witness e ativar a disponibilidade contínua no console

## 141 (marque 1)
Um administrador vê no vCenter as VMs do VCF Automation e pergunta como os serviços rodam dentro delas e quem gerencia essa camada. Qual resposta está correta?
A) Em serviços nativos de cada VM, gerenciados pelo SDDC Manager
B) Em contêineres de um cluster VKS, gerenciado pelos usuários do projeto
C) Em contêineres de um cluster Kubernetes, gerenciado pela gerência da frota
D) Em vSphere Pods do Supervisor, gerenciados pelo administrador do vCenter

## 142 (marque 1)
Durante a implantação do VCF Automation, a equipe escolhe o balanceador de carga interno. Para onde o FQDN do componente deve apontar no DNS?
A) Para o IP do primeiro nó
B) Para o Primary VIP
C) Para o VIP do NSX Manager
D) Para um IP do Internal Cluster CIDR

## 143 (marque 1)
Um provedor quer reunir em uma mesma região do VCF Automation os Supervisors de dois vCenters. Qual condição é obrigatória?
A) Os dois vCenters pertencem ao mesmo cluster vSAN
B) Os dois vCenters usam a mesma instância do NSX
C) Os dois Supervisors têm a mesma quantidade de hosts
D) Os dois Supervisors estão associados a outra região

## 144 (marque 2)
Uma região terá dois Supervisors. O provedor revisa os requisitos antes de criá-la. Quais duas condições precisam ser garantidas por ele nos ambientes vSphere? Escolha duas.
A) Versões de Kubernetes iguais nos Supervisors
B) Um tier-1 gateway criado antes para cada Supervisor
C) Classes de armazenamento com nome e configuração iguais
D) Datastores com o mesmo espaço livre nos vCenters
E) Hosts ESX do mesmo fabricante nos dois clusters

## 145 (marque 1)
Um Supervisor existente, criado com rede baseada em VDS, não pode ser usado para organizações All Apps no VCF Automation 9.0. Qual é o motivo?
A) O VCF Automation só aceita Supervisors com rede NSX VPC
B) O VCF Automation só aceita Supervisors sem namespaces
C) O VCF Automation só aceita Supervisors com três zonas
D) O VCF Automation só aceita Supervisors com vSAN ESA

## 146 (marque 1)
Um provedor precisa oferecer duas classes de serviço: uma com hardware de alto desempenho e outra econômica. Os Supervisors já estão separados por tipo de hardware. Como modelar a oferta?
A) Criar uma única região com os dois tipos e avisar os usuários
B) Criar um projeto para cada classe em todas as organizações
C) Criar um IP space para cada classe e associar às organizações
D) Criar uma região para cada classe e dar cotas às organizações

## 147 (marque 1)
Ao clicar em Create Organization, o administrador do provedor não vê a opção de escolher o tipo, e o assistente vai direto para All Apps. Já existe uma organização VM Apps. O que explica isso?
A) O portal aguarda a licença própria das VM Apps
B) O portal permite criar só uma organização VM Apps
C) O portal exige excluir antes as organizações All Apps
D) O portal exige uma região livre para cada VM Apps

## 148 (marque 1)
Uma organização All Apps recebeu cota da região Sul e agora precisa de capacidade também na região Norte. O que o provedor pode fazer?
A) Mover o Supervisor da região Norte para dentro da Sul
B) Criar outra organização, já que cada uma aceita uma região
C) Criar uma segunda cota da região Sul que inclua o Norte
D) Adicionar à mesma organização uma cota da região Norte

## 149 (marque 1)
O provedor quer desenvolver blueprints e workflows em um só lugar e publicá-los no catálogo de várias organizações All Apps. Qual recurso ele deve ativar?
A) Classic Tenant Creation
B) Quick Start
C) Provider Consumption Organization
D) Organization Auditor

## 150 (marque 2)
Ao concluir a configuração de rede regional de uma organização All Apps, quais dois objetos são criados automaticamente? Escolha duas.
A) Um tier-0 gateway exclusivo para a organização
B) Um Supervisor com três zonas para a organização
C) Um cluster de NSX Edge com dois nós novos
D) Um projeto do NSX que representa a organização
E) Uma VPC padrão com seu perfil de conectividade

## 151 (marque 1)
Uma organização All Apps será encerrada. O provedor tenta excluí-la, mas a opção não funciona. O que ele precisa fazer antes?
A) Desativar o Supervisor e excluir a região inteira usada
B) Transformar a organização em VM Apps e depois excluí-la
C) Desativar a organização e excluir suas cotas de região
D) Excluir os usuários do provedor de identidade corporativo

## 152 (marque 1)
Na criação de uma organização, o provedor cadastra o primeiro usuário. Qual é o papel esperado dessa conta?
A) Entrar na organização e conectá-la a um provedor de identidade
B) Entrar no portal do provedor e criar regiões para a organização
C) Entrar no NSX Manager e criar o tier-0 usado pela organização
D) Entrar no vCenter e ativar o Supervisor usado pela organização

## 153 (marque 1)
Um provedor vai criar o primeiro gateway de provedor no VCF Automation. O que precisa existir antes no NSX para sustentá-lo?
A) Um segmento VLAN com DHCP para cada organização
B) Um tier-1 gateway com NAT para cada organização
C) Uma VPC pública com perfil de conectividade padrão
D) Um tier-0 gateway ou um VRF ligado a um tier-0

## 154 (marque 1)
Várias organizações usam o mesmo IP space. O provedor definiu um limite padrão de endereços, mas uma delas precisa de um limite maior. O que configurar?
A) Uma cota personalizada no IP space para essa organização
B) Uma cota de IP criada pela organização para suas VPCs
C) Um limite padrão maior no IP space, válido para todas
D) Uma cota de região com mais CPU para essa organização

## 155 (marque 1)
Um provedor associou cinco IP spaces a um mesmo gateway de provedor no VCF Automation 9.0. Quantos CIDRs cada IP space pode ter nesse arranjo?
A) Cinco CIDRs por IP space, pois o limite vale para cada um
B) Dois CIDRs por IP space, pois o gateway aceita dez no total
C) Um CIDR por IP space, pois o gateway aceita cinco no total
D) CIDRs sem limite, pois a cota é definida por organização

## 156 (marque 1)
Duas organizações pequenas precisam de saída para a mesma rede externa, e só há um tier-0 disponível. O provedor pode atendê-las sem criar outro gateway?
A) Sim, pois um gateway de provedor pode atender várias organizações
B) Não, pois cada organização exige um NSX Manager dedicado
C) Não, pois cada organização exige um gateway de provedor próprio
D) Sim, desde que as duas organizações usem a mesma VPC e namespace

## 157 (marque 1)
Na aba Edge Clusters do portal do provedor, um cluster recém-ampliado ainda aparece com a quantidade antiga de nós. Qual ação resolve?
A) Clicar em Sync para sincronizar com o NSX
B) Adicionar o nó que falta na própria aba
C) Excluir e recriar o gateway de provedor
D) Recriar a região com o mesmo NSX Manager

## 158 (marque 1)
Um provedor cria uma biblioteca de conteúdo que abrange regiões com vários vCenters. As imagens chegam a um vCenter, mas não aos outros. O que verificar?
A) O transit gateway que liga as VPCs das organizações
B) A cota de armazenamento de cada organização do ambiente
C) O provedor de identidade ligado à organização System
D) A conectividade de rede entre os vCenters das regiões

## 159 (marque 1)
O provedor publicou uma biblioteca de conteúdo com imagens homologadas. Um administrador de organização tenta apagar uma imagem dela e não consegue. Por quê?
A) A imagem está em uso por uma VM que foi criada em outra região
B) Bibliotecas do provedor são somente leitura para as organizações
C) Bibliotecas do provedor só podem ser alteradas por um projeto ativo
D) O administrador precisa antes assinar a biblioteca com uma senha

## 160 (marque 2)
Ao criar uma biblioteca de conteúdo do provedor, quais duas informações definem onde as imagens ficarão disponíveis e armazenadas? Escolha duas.
A) Uma classe de armazenamento por região
B) Uma ou mais regiões
C) Uma VPC para cada zona
D) Um projeto por organização
E) Um IP space por biblioteca

## 161 (marque 1)
Um administrador de organização cria muitos namespaces com os mesmos limites de CPU e memória, as mesmas classes de VM e a mesma biblioteca. Como padronizar essa criação no VCF Automation?
A) Definir uma namespace class e usá-la em cada namespace
B) Definir uma cota de região e dividi-la entre os projetos
C) Definir uma política de lease e associá-la aos projetos
D) Definir um property group e incluí-lo em cada projeto

## 162 (marque 1)
Um membro de projeto consegue pedir itens do catálogo, mas não vê o console de serviços IaaS para criar VMs direto no namespace. Ele não deve administrar o projeto. Qual função atribuir?
A) Project Auditor
B) Project Advanced User
C) Project User
D) Project Administrator

## 163 (marque 2)
Antes de criar um namespace em uma organização All Apps, o administrador revisa os pré-requisitos. Quais dois itens já precisam existir? Escolha duas.
A) Uma VPC na região escolhida
B) Um cluster VKS em execução no projeto
C) Uma política de aprovação ativa
D) Um projeto que receberá o namespace
E) Um blueprint publicado no catálogo

## 164 (marque 1)
Em uma organização All Apps, três VPCs precisam trocar tráfego entre si por endereços roteáveis só dentro da organização, sem NAT e sem usar IPs externos. Que tipo de bloco usar?
A) External IP Block
B) Internal Cluster CIDR
C) Private - Transit Gateway
D) Private VPC CIDR

## 165 (marque 1)
Um administrador de organização vai criar várias VPCs que usarão os mesmos blocos de IP externos e privados do transit gateway. O que ele deve preparar para simplificar essa configuração?
A) Uma cota de região
B) Um IP space novo
C) Um perfil de conectividade
D) Um gateway de provedor

## 166 (marque 1)
Uma VPC de testes está consumindo quase todos os endereços externos dados à organização. O administrador da organização quer limitar o uso dessa VPC. O que ele deve configurar?
A) Uma cota personalizada no IP space
B) Uma cota de IP aplicada à VPC
C) Um namespace com menos memória
D) Um lease menor para os deployments

## 167 (marque 1)
Um arquiteto terminou um blueprint e quer publicá-lo no catálogo, mas o Current Draft não pode ser liberado. O que falta?
A) Exportar o blueprint em YAML e importá-lo
B) Criar uma versão do blueprint e publicá-la
C) Implantar o blueprint uma vez com sucesso
D) Clonar o blueprint para outro projeto

## 168 (marque 1)
Vários blueprints usam a mesma chave de licença. Os usuários não podem vê-la nem saber que ela existe no formulário, e a manutenção deve ser feita em um só lugar. O que criar?
A) Uma entrada criptografada em cada blueprint
B) Um formulário personalizado com campo oculto
C) Um property group do tipo constante
D) Um property group de entrada, somente leitura

## 169 (marque 1)
Em um blueprint, a VM de aplicação só pode ser criada depois da VM de banco, mas não usa nenhuma propriedade dela. Como expressar essa ordem?
A) Adicionar dependsOn à VM de aplicação
B) Criar uma VPC para cada uma das duas VMs
C) Adicionar dependsOn à VM de banco de dados
D) Criar um property binding na VM de aplicação

## 170 (marque 1)
Sempre que uma VM for criada, seja pelo catálogo ou pelo VM Service, ela deve ser registrada em um CMDB por um workflow. Como automatizar isso no VCF Automation?
A) Com uma event subscription no tópico Template configuration
B) Com uma event subscription no tópico IaaS resource event
C) Com um workflow publicado no catálogo para uso manual
D) Com uma política de aprovação que inclua o time do CMDB

## 171 (marque 2)
Um administrador de organização All Apps não vê a aba Orchestrate nem consegue usar workflows. Quais duas ações cabem ao administrador do provedor? Escolha duas.
A) Aumentar a cota de região da organização em CPU
B) Publicar o Orchestrator Rights Bundle para a organização
C) Criar a integração com o VCF Operations orchestrator
D) Ativar a flag Classic Tenant Creation no portal
E) Mover os usuários para a organização System

## 172 (marque 1)
Um blueprint precisa criar também um registro em um sistema externo, com criação e exclusão junto do deployment. Já há workflows do orchestrator para isso. O que o administrador deve criar?
A) Um custom resource ligado aos workflows
B) Um item de catálogo para cada workflow
C) Um formulário personalizado para o blueprint
D) Um property group com os dados do sistema

## 173 (marque 1)
Quando o lease de um deployment expira, um workflow deve interromper o backup das VMs dele. A assinatura usa o tópico Deployment action requested. O que falta para não disparar em outras ações?
A) Um segundo tópico, para blueprints
B) Uma condição que filtre a ação Expire
C) Uma aprovação para a ação de expirar
D) Um grace period de zero dia no lease

## 174 (marque 1)
Deployments de teste ficam esquecidos e consomem recursos por meses. O administrador quer que eles sejam destruídos sozinhos após 30 dias se ninguém renovar. Qual política criar?
A) IaaS Resource Policy
B) Approval Policy
C) Day 2 Action Policy
D) Lease Policy

## 175 (marque 1)
Uma organização não tinha políticas de Day 2. O administrador cria a primeira, que permite ao grupo de operações executar snapshots. Logo depois, outros usuários perdem o acesso às ações. Por quê?
A) A política precisa de aprovação, e as ações ficam suspensas até lá
B) A primeira política copia as permissões e bloqueia o administrador
C) A primeira política ativa o controle, e só entra quem está nela
D) A política foi criada como soft, que sempre bloqueia os projetos

## 176 (marque 1)
A organização quer impedir que clusters Kubernetes de produção sejam criados com menos de três nós de controle, tanto pelo catálogo quanto pelo console de serviços. Qual política usar?
A) Lease Policy, com prazo maior para os clusters de produção
B) IaaS Resource Policy, com o modelo de vários nós de controle
C) Approval Policy, com o administrador do projeto como aprovador
D) Day 2 Action Policy, sem a ação de alterar o tamanho do cluster

## 177 (marque 1)
Um deployment está sujeito a uma política de lease soft da organização e a uma hard do projeto, com valores diferentes. Como o VCF Automation decide?
A) Considera só a hard, mesmo sendo de projeto
B) Considera só a da organização, mesmo sendo soft
C) Aplica a mais recente, pela data de criação
D) Aplica a soma dos dias das duas políticas

## 178 (marque 1)
Um administrador do vSphere adicionou um Supervisor Service ao vCenter e o estado aparece como Active, mas os desenvolvedores não conseguem usá-lo. O que falta?
A) Reativar o serviço, que entrou desativado
B) Instalar o serviço nos Supervisors desejados
C) Criar um blueprint para cada namespace
D) Adicionar uma segunda versão do serviço

## 179 (marque 1)
Um Supervisor Service tem a versão 1 em uso em dois Supervisors. O administrador muda essa versão para Deactivated. Qual é o efeito?
A) Ela some do vCenter, mas segue rodando nos dois sem gestão
B) Ela continua rodando nos dois, mas não pode ir para outros
C) Ela é substituída nos dois pela versão ativa mais recente
D) Ela para nos dois e os vSphere Pods são removidos na hora

## 180 (marque 1)
Uma equipe vai instalar o Harbor como Supervisor Service e precisa que o registro seja acessado de fora por Ingress. Qual ordem de implantação seguir?
A) Instalar o Harbor e depois publicá-lo no catálogo da organização
B) Instalar o Contour no mesmo Supervisor e depois o Harbor
C) Instalar o Argo CD no mesmo Supervisor e depois o Harbor
D) Instalar o Harbor e depois o Contour em outro Supervisor