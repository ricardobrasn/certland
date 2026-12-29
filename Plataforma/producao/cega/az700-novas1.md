## 1 (marque 1)
A sub-rede `snet-app` usa o bloco `10.20.1.64/26` e ainda está vazia. Uma VM precisa receber um IP privado estático nessa sub-rede. Qual endereço pode ser atribuído a ela?
A) `10.20.1.127`
B) `10.20.1.67`
C) `10.20.1.130`
D) `10.20.1.68`

## 2 (marque 1)
Um plano do App Service escala até 25 instâncias e usará integração com a VNet. A sub-rede não pode ser redimensionada depois da associação, e a recomendação é reservar o dobro da escala máxima. Qual combinação usar?
A) Sub-rede `/27` sem delegação, compartilhada com VMs
B) Sub-rede `/26` delegada a `Microsoft.Web/serverFarms`
C) Sub-rede `/28` delegada a `Microsoft.Web/serverFarms`
D) Sub-rede `/26` delegada a `Microsoft.Network/dnsResolvers`

## 3 (marque 2)
Uma VM com uma só interface de rede vai hospedar três sites, e cada um precisa responder em seu próprio IP público. Não é possível adicionar interfaces nem balanceador. O que fazer? Escolha duas.
A) Associar os três IPs públicos à configuração de IP primária da interface
B) Criar na interface uma configuração de IP por site, cada uma com seu IP público
C) Configurar os três IPs públicos dentro do sistema operacional da VM
D) Configurar no sistema operacional os IPs privados adicionais da interface
E) Associar um prefixo de IP público `/30` diretamente à interface da VM

## 4 (marque 1)
A VNet-A usa `10.1.0.0/16`, e a VNet-B usa `10.1.128.0/17`. As sub-redes criadas em cada uma não têm endereços em comum. Ao tentar emparelhar as duas VNets por inteiro, a operação é recusada. Qual é a causa?
A) As duas VNets precisam ter o mesmo tamanho de prefixo
B) Os espaços de endereços das VNets se sobrepõem
C) O emparelhamento exige que as VNets estejam na mesma assinatura
D) Falta um gateway de VPN em pelo menos uma das VNets

## 5 (marque 1)
Uma VM não consegue abrir uma API externa em TCP 443. Você quer um teste pontual, a partir dessa VM, que mostre em um só resultado a latência, os saltos e o que bloqueia a conexão, seja NSG, rota ou DNS. O que usar no Network Watcher?
A) Próximo salto (Next hop)
B) Solução de problemas de conexão (Connection troubleshoot)
C) Monitor de conexão (Connection Monitor)
D) Verificação do fluxo de IP (IP flow verify)

## 6 (marque 1)
Você vai criar um gateway de rede local para uma conexão com BGP. O par BGP do firewall é 172.16.5.1 e todas as redes locais serão anunciadas dinamicamente. Como preencher o campo de espaço de endereços?
A) Informar o IP público do firewall como /32, para fechar o túnel
B) Informar o espaço de endereços da VNet, para que ele seja anunciado
C) Informar todas as redes locais, já que o BGP apenas confirma a lista
D) Deixar o campo sem prefixos e informar só o ASN e o IP do par BGP

## 7 (marque 1)
Uma filial tem internet com IP público dinâmico, que muda várias vezes por mês. O firewall já atualiza um nome em um serviço de DNS dinâmico. Como manter a VPN site a site sem editar o Azure a cada troca de IP?
A) Informar no gateway de rede local toda a faixa de IPs do provedor
B) Habilitar o BGP na conexão, para que a filial anuncie o novo IP público
C) Informar o FQDN do firewall no gateway de rede local, em vez do IP
D) Trocar o IP público do gateway de VPN do Azure para alocação dinâmica

## 8 (marque 2)
Por norma, só o firewall do datacenter pode iniciar a negociação IKE com um gateway de VPN do Azure baseado em rota; o Azure deve apenas responder. Como a conexão site a site precisa ser configurada? Escolha duas.
A) Com o protocolo de conexão IKEv2
B) Com o modo de conexão ResponderOnly
C) Com o modo de conexão InitiatorOnly
D) Com seletores de tráfego baseados em política
E) Com o modo de conexão Default

## 9 (marque 1)
Um gateway VpnGw2AZ terá acesso ponto a site com certificado do Azure. Os Macs devem usar o cliente de VPN nativo do sistema, e as estações Linux já têm um cliente OpenVPN homologado. Que tipo de túnel configurar no gateway?
A) IKEv2 e OpenVPN
B) Somente OpenVPN
C) IKEv2 e SSTP
D) Somente IKEv2

## 10 (marque 1)
Uma migração vai usar a rede estendida do Azure (Azure Extended Network) para que 180 servidores mantenham seus IPs. Eles estão divididos em duas sub-redes locais, e já existe VPN site a site com a VNet. Que desenho atende?
A) Dois pares de appliances, um por sub-rede, com túneis VXLAN sobre a VPN
B) Um appliance por sub-rede, só no Azure, com o VXLAN encerrado no gateway de VPN
C) Um par de appliances para as duas sub-redes, com um túnel VXLAN sobre a VPN
D) Dois emparelhamentos de VNet, um por sub-rede local, com o mesmo CIDR no Azure

## 11 (marque 1)
Funcionários que saem para a internet por um bloco de IPs públicos da sede devem abrir uma versão de teste do site. Todos os demais usuários devem continuar na produção, com o mesmo nome DNS. O que configurar no Traffic Manager?
A) Roteamento por sub-rede: bloco da sede no teste, sem a produção no perfil
B) Roteamento geográfico com a cidade da sede no ponto de extremidade de teste
C) Roteamento ponderado com peso alto na produção e baixo no teste
D) Roteamento por sub-rede: bloco da sede no teste e produção sem intervalo

## 12 (marque 1)
Um NSG tem duas regras de entrada: prioridade 150, Deny, origem Internet, porta Any; e prioridade 200, Allow, origem Internet, porta 443. Os clientes externos não conseguem abrir o site em 443. Qual mudança resolve sem expor outras portas?
A) Mudar a prioridade da regra Allow de 200 para 140
B) Mudar a prioridade da regra Deny de 150 para 100
C) Remover a regra Deny e a regra padrão DenyAllInbound
D) Criar uma regra de saída Allow para a porta de origem 443

## 13 (marque 1)
Um NSG chamado nsg-web está na região East US. Você quer reaproveitá-lo em outra sub-rede, sem substituir nem remover o NSG de ninguém. Em qual delas a associação é possível?
A) Uma sub-rede de uma VNet em West US, emparelhada com a de East US
B) Uma sub-rede em East US que já tenha o NSG nsg-app associado
C) Uma sub-rede de outra VNet em East US, na mesma assinatura
D) A AzureFirewallSubnet da VNet de hub em East US