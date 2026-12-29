## 1 (marque 1)
Uma empresa contrata máquinas virtuais em um provedor de IaaS. De quem é a responsabilidade de aplicar patches no sistema operacional convidado?
A) Do provedor de internet da empresa
B) Do fabricante do hardware usado no data center
C) Do provedor de nuvem
D) Do cliente que contratou as máquinas

## 2 (marque 2)
Em um serviço de e-mail contratado como SaaS, quais tarefas continuam sendo responsabilidade do cliente? Escolha duas.
A) Gerenciar quais usuários têm acesso às caixas
B) Substituir discos com defeito no data center
C) Corrigir falhas no código da aplicação de e-mail
D) Atualizar o sistema operacional dos servidores de e-mail
E) Definir como os dados podem ser compartilhados

## 3 (marque 1)
Uma organização mantém dados sensíveis em servidores próprios e usa nuvem pública para o site, com integração entre os dois. Qual cuidado é específico desse modelo híbrido?
A) Transferir ao provedor a segurança dos servidores próprios
B) Usar o mesmo endereço IP em todos os servidores
C) Aplicar políticas consistentes e proteger a conexão entre os ambientes
D) Eliminar a autenticação entre os dois ambientes

## 4 (marque 1)
Uma equipe cria ambientes manualmente e descobre configurações de segurança diferentes entre servidores que deveriam ser iguais. Qual abordagem corrige a causa do problema?
A) Mais administradores para configurar os servidores
B) Infraestrutura como código (IaC)
C) Virtualização dos servidores existentes
D) Segmentação da rede em VLANs

## 5 (marque 2)
Ao adotar funções serverless, quais preocupações de segurança permanecem com o cliente? Escolha duas.
A) Falhas no código da função
B) Controle de acesso físico aos servidores
C) Aplicação de patches no sistema operacional que hospeda a função
D) Permissões excessivas atribuídas à função
E) Atualização do hipervisor do provedor

## 6 (marque 1)
Uma aplicação monolítica foi dividida em dezenas de microsserviços. Que efeito de segurança deve ser considerado?
A) O número de componentes a monitorar diminui
B) A falha de um serviço passa a derrubar obrigatoriamente todos os outros
C) Há mais APIs e comunicações a autenticar e proteger
D) A criptografia entre os serviços deixa de ser necessária

## 7 (marque 1)
Uma usina mantém o sistema de controle sem nenhuma conexão com a internet nem com a rede corporativa. Qual termo descreve essa arquitetura?
A) Rede isolada fisicamente (air-gapped)
B) Rede definida por software (SDN)
C) Rede segmentada por VLAN
D) Sub-rede filtrada (screened subnet)

## 8 (marque 1)
Visitantes e servidores compartilham os mesmos switches, mas não devem se comunicar. Qual solução separa os dois grupos sem comprar equipamentos?
A) Segmentação lógica com VLANs
B) Isolamento físico com cabeamento e switches dedicados
C) Aumento da largura de banda dos enlaces
D) Balanceador de carga entre os grupos

## 9 (marque 1)
Qual característica define uma rede definida por software (SDN)?
A) Plano de controle separado do plano de encaminhamento
B) Uso exclusivo de enlaces sem fio
C) Ausência de qualquer equipamento físico na rede
D) Cada roteador toma decisões de modo isolado e é configurado à mão

## 10 (marque 1)
Qual é uma vantagem da conteinerização em relação a máquinas virtuais tradicionais, e que cuidado ela exige?
A) Dispensa atualizações, mas exige hardware dedicado
B) Inclui um sistema operacional completo, mas demora a iniciar
C) Tem isolamento mais forte, mas consome mais memória do que uma VM
D) É mais leve, mas compartilha o kernel do host

## 11 (marque 1)
Um atacante em uma máquina virtual consegue executar código no hipervisor e alcançar outras VMs. Qual medida reduz mais diretamente esse risco?
A) Criar mais cópias da mesma VM no mesmo host
B) Manter o hipervisor atualizado
C) Aumentar a memória das máquinas virtuais
D) Trocar a senha dos usuários da aplicação

## 12 (marque 2)
Uma empresa instala centenas de câmeras IoT baratas. Quais riscos são típicos desses dispositivos? Escolha duas.
A) Exigência de certificados em cada acesso administrativo
B) Impossibilidade de conectá-los a uma rede separada
C) Excesso de capacidade de processamento ociosa
D) Credenciais padrão mantidas em uso
E) Atualizações de firmware raras ou inexistentes

## 13 (marque 2)
Um controlador industrial em um ambiente SCADA não pode ser reiniciado, e o fabricante não oferece mais patches. Quais são as melhores medidas imediatas? Escolha duas.
A) Monitorar passivamente o tráfego do controlador
B) Desligar o controlador até a compra de um substituto
C) Conectá-lo à rede corporativa para facilitar o monitoramento
D) Isolar o controlador em um segmento com acesso restrito
E) Aplicar um patch de outro modelo do fabricante

## 14 (marque 1)
Por que um equipamento médico de suporte à vida utiliza um sistema operacional de tempo real (RTOS)?
A) Para dispensar testes de homologação
B) Para garantir resposta dentro de prazos previsíveis
C) Para eliminar vulnerabilidades de segurança
D) Para executar muitos aplicativos de escritório ao mesmo tempo

## 15 (marque 1)
Um sensor embarcado movido a bateria não consegue executar o algoritmo de criptografia exigido pela empresa. Qual limitação da arquitetura está em evidência?
A) Restrição de computação e energia
B) Falta de escalabilidade horizontal do data center
C) Transferência de risco para terceiros
D) Dispersão geográfica insuficiente

## 16 (marque 1)
Uma empresa com filiais em vários países quer uma única equipe definindo e aplicando as configurações de segurança. Qual modelo ela busca e qual é o principal risco?
A) Descentralizado, com risco de políticas divergentes
B) Descentralizado, com risco de resposta local lenta
C) Centralizado, com risco de ponto único de falha
D) Centralizado, com risco de cada filial criar regras próprias

## 17 (marque 1)
Uma loja recebe dez vezes mais acessos em datas comemorativas. Qual característica da arquitetura permite aumentar recursos durante os picos e reduzi-los depois?
A) Escalabilidade elástica
B) Disponibilidade de patches
C) Transferência de risco
D) Facilidade de recuperação

## 18 (marque 1)
Uma empresa contrata um seguro cibernético para cobrir perdas financeiras de incidentes. Qual consideração de arquitetura e risco isso representa?
A) Eliminação do risco
B) Transferência de risco
C) Aumento da resiliência técnica dos sistemas
D) Aceitação do risco sem tratamento

## 19 (marque 1)
Um provedor de nuvem usa um subcontratado para o suporte técnico, com acesso a dados de clientes. Que consideração de arquitetura em nuvem o cliente deve avaliar?
A) O modo de falha dos equipamentos de rede
B) A frequência dos snapshots das máquinas virtuais
C) O risco de fornecedores terceiros (third-party vendors)
D) A capacidade de processamento dos dispositivos embarcados

## 20 (marque 1)
Um servidor web precisa ser acessível pela internet sem expor diretamente a rede interna. Onde ele deve ser posicionado?
A) Na mesma sub-rede dos servidores de banco de dados
B) Em uma sub-rede filtrada (screened subnet)
C) Em uma rede air-gapped
D) Na VLAN de gerenciamento dos equipamentos de rede

## 21 (marque 1)
Um servidor novo tem doze serviços ativos, mas a aplicação usa apenas dois. Qual ação reduz a superfície de ataque com menor esforço?
A) Desativar os dez serviços sem uso
B) Mudar o nome do servidor para algo menos óbvio
C) Aumentar o tempo de retenção dos logs
D) Instalar um segundo servidor idêntico para redundância

## 22 (marque 1)
O firewall que protege um banco de dados sigiloso pode falhar. A política diz que a confidencialidade vale mais do que a disponibilidade. Qual modo de falha deve ser configurado?
A) Modo de monitoramento (tap)
B) Fail-open
C) Modo de balanceamento ativo/ativo
D) Fail-closed

## 23 (marque 1)
Uma empresa quer inspecionar o tráfego para detectar ataques sem nenhum risco de interromper a rede se o equipamento falhar. Como ele deve ser conectado?
A) Em linha (inline), entre o roteador e o switch
B) Por tap ou porta espelhada, recebendo cópia do tráfego
C) Como servidor DNS primário da rede
D) Como gateway padrão das estações

## 24 (marque 1)
Qual é a diferença essencial entre um IPS em linha e um IDS?
A) O IPS pode bloquear o ataque; o IDS apenas alerta
B) O IPS analisa só e-mails; o IDS analisa só páginas web
C) O IDS funciona sem assinaturas; o IPS depende somente delas
D) O IDS cifra o tráfego; o IPS apenas o decifra

## 25 (marque 1)
Administradores precisam acessar servidores em uma zona restrita. A empresa quer um único ponto de entrada, reforçado e auditado. Qual solução atende?
A) Balanceador de carga
B) Jump server
C) Proxy direto (forward proxy) de navegação
D) Liberação do SSH de cada servidor para toda a rede interna

## 26 (marque 1)
Uma empresa quer filtrar sites acessados pelos funcionários, registrar o uso e guardar páginas em cache. Qual appliance atende às três necessidades?
A) Proxy reverso (reverse proxy)
B) Concentrador de VPN
C) Proxy direto (forward proxy)
D) Switch de camada 2

## 27 (marque 2)
Quais funções um balanceador de carga oferece a uma aplicação web? Escolha duas.
A) Distribuir requisições entre vários servidores
B) Substituir os backups dos dados
C) Deixar de enviar tráfego a servidores com falha
D) Corrigir vulnerabilidades no código da aplicação
E) Autenticar dispositivos na porta do switch

## 28 (marque 1)
Uma empresa quer que uma porta de switch só libere a rede depois que o dispositivo ou usuário se autenticar em um servidor central. Qual padrão deve usar?
A) IEEE 802.1Q
B) IEEE 802.1X
C) IEEE 802.3af
D) Spanning Tree Protocol

## 29 (marque 1)
Em uma rede com 802.1X, qual método EAP exige certificado digital tanto no servidor quanto no cliente?
A) PEAP com usuário e senha
B) EAP-MD5
C) Captive portal
D) EAP-TLS

## 30 (marque 1)
Um site de comércio sofre tentativas de injeção de SQL e cross-site scripting nas requisições HTTP. Qual firewall é o mais indicado para filtrá-las?
A) Firewall de camada 4
B) Firewall de host na estação do cliente
C) WAF (web application firewall)
D) Lista de controle de acesso em um roteador de borda

## 31 (marque 1)
Uma pequena filial sem equipe dedicada quer firewall, antimalware, filtro de conteúdo e IPS em um único equipamento simples de administrar. O que atende melhor?
A) Um appliance dedicado para cada função
B) Balanceador de carga com verificação de integridade
C) UTM (unified threat management)
D) WAF em frente ao roteador

## 32 (marque 1)
Um firewall de próxima geração (NGFW) permite o uso de uma rede social, mas bloqueia os jogos dentro dela. Qual capacidade torna isso possível?
A) Identificação de aplicações na camada 7
B) Filtragem por porta de destino na camada 4
C) Filtragem por endereço MAC
D) Tradução de endereços de rede (NAT)

## 33 (marque 1)
Uma filial precisa de um canal cifrado permanente com a matriz pela internet, transparente para os usuários. Qual solução atende?
A) VPN de acesso remoto instalada em cada estação
B) VPN site a site com IPSec
C) Compartilhamento de tela com a matriz
D) VLAN estendida na internet pública sem criptografia

## 34 (marque 1)
No IPSec, qual protocolo oferece confidencialidade ao conteúdo dos pacotes?
A) GRE (Generic Routing Encapsulation)
B) ESP (Encapsulating Security Payload)
C) IKE (Internet Key Exchange)
D) AH (Authentication Header)

## 35 (marque 1)
Funcionários em viagem precisam acessar um sistema interno a partir de redes que só liberam a porta 443. Qual tipo de VPN tende a funcionar melhor?
A) VPN baseada em TLS
B) Acesso direto por RDP exposto na internet
C) VPN IPSec com IKE na porta UDP 500
D) Túnel L2TP sem criptografia

## 36 (marque 1)
Uma empresa com cinquenta filiais usa internet, 4G e enlaces dedicados. Ela quer gerenciar tudo de um ponto central e escolher o melhor caminho por aplicação. Qual tecnologia atende?
A) 802.1X em todas as filiais
B) VLAN
C) SD-WAN
D) Proxy reverso

## 37 (marque 1)
Uma organização com equipe remota quer unir, em um serviço de nuvem, conectividade SD-WAN e funções como gateway web seguro, CASB e acesso zero trust. Qual arquitetura descreve isso?
A) SASE (secure access service edge)
B) Sub-rede filtrada na matriz
C) SCADA
D) UTM local em cada escritório

## 38 (marque 1)
Ao desenhar zonas de segurança (security zones), qual critério deve orientar o agrupamento de sistemas?
A) Quantidade igual de máquinas em cada zona
B) Ordem de compra dos equipamentos
C) Marca do fabricante de cada servidor
D) Nível de confiança e sensibilidade semelhantes

## 39 (marque 2)
Quais características são de um dispositivo de segurança ativo e em linha? Escolha duas.
A) Recebe somente uma cópia do tráfego
B) Só funciona com a rede desligada
C) Pode adicionar latência à comunicação
D) Sua falha nunca afeta a rede
E) Pode bloquear tráfego malicioso em tempo real

## 40 (marque 1)
Onde sensores de rede devem ser colocados para revelar movimentação lateral entre servidores internos?
A) Somente no enlace com a internet
B) Nos segmentos internos entre os servidores
C) Na rede de visitantes
D) No provedor de internet da empresa

## 41 (marque 1)
Um firewall aplica as regras de cima para baixo. A primeira permite todo o tráfego e a segunda bloqueia a porta 23. O que acontece com o tráfego Telnet?
A) É bloqueado, pois as regras de negação têm sempre prioridade
B) É permitido, pois a primeira regra já corresponde
C) É cifrado antes de ser encaminhado
D) É bloqueado, pois a segunda regra é mais específica

## 42 (marque 1)
Ao escolher controles para um site institucional de baixo valor, a equipe propõe uma solução que custa muito mais do que a perda estimada. Qual princípio deve guiar a decisão?
A) Sempre adotar o controle mais caro disponível
B) Controles proporcionais ao risco
C) Adiar todos os controles até que ocorra um incidente
D) Aplicar os mesmos controles a todos os ativos

## 43 (marque 1)
Um atacante conectado a uma porta de rede envia quadros com milhares de endereços MAC falsos para esgotar a tabela do switch. Qual recurso do switch contém o ataque?
A) Agregação de enlaces
B) Limite de endereços MAC por porta (port security)
C) Marcação de VLAN nos quadros
D) Qualidade de serviço (QoS)

## 44 (marque 2)
Um proxy reverso é colocado à frente dos servidores web. Quais benefícios de segurança ele pode trazer? Escolha duas.
A) Centraliza o encerramento das conexões TLS
B) Filtra os sites que os funcionários visitam
C) Oculta os servidores internos dos clientes externos
D) Garante backups automáticos dos servidores web
E) Elimina a necessidade de atualizar os servidores web

## 45 (marque 1)
Um servidor de arquivos usa um protocolo de administração em texto claro. Qual troca oferece comunicação segura para a mesma finalidade?
A) De SNMPv3 para SNMPv1
B) De Telnet para SSH
C) De HTTPS para HTTP
D) De SFTP para FTP

## 46 (marque 1)
Após a venda de uma filial, sua conexão com a matriz foi mantida ativa sem necessidade. Qual consideração de infraestrutura foi negligenciada?
A) A conexão ociosa torna os backups mais lentos
B) A matriz perde o direito de usar endereços privados
C) A conectividade desnecessária amplia a superfície de ataque
D) A conexão reduz a resolução das câmeras de vigilância

## 47 (marque 1)
Uma empresa guarda a fórmula exclusiva de um produto, que dá vantagem competitiva e nunca foi divulgada. Qual tipo de dado é esse?
A) Dado público
B) Dado regulado por lei de privacidade
C) Informação financeira auditada
D) Segredo comercial (trade secret)

## 48 (marque 1)
Prontuários médicos e números de cartão de pagamento têm em comum a proteção exigida por leis ou normas externas. Como esse tipo de dado é chamado?
A) Dados não legíveis por humanos
B) Propriedade intelectual
C) Dados regulados (regulated)
D) Dados públicos

## 49 (marque 1)
Um arquivo binário só pode ser interpretado por um programa específico. Por que esse dado, não legível por humanos (non-human-readable), ainda precisa de proteção?
A) Porque o formato binário já é uma forma de criptografia forte
B) Porque arquivos binários não podem ser copiados sem senha
C) Porque um software pode convertê-lo em informação legível
D) Porque todo arquivo binário contém malware

## 50 (marque 1)
Uma empresa classifica um folheto de marketing já divulgado e uma planilha com salários. Qual combinação de classificações é a mais adequada?
A) Ambos públicos, para simplificar o controle
B) Folheto restrito e planilha pública
C) Folheto público e planilha confidencial
D) Ambos críticos, para garantir a proteção máxima

## 51 (marque 1)
Um arquivo trafega entre um navegador e um servidor web. Qual medida protege os dados nesse estado?
A) Backup diário do servidor
B) TLS na conexão
C) Criptografia do disco do servidor
D) Enclave seguro no processador

## 52 (marque 1)
Qual situação descreve dados em uso (data in use)?
A) Registros carregados na memória e sendo processados
B) Arquivos guardados em uma fita de backup no cofre
C) Mensagens passando por um enlace de fibra
D) Banco de dados arquivado em um disco desligado

## 53 (marque 1)
Uma empresa brasileira armazena dados em um data center de outro país. Que conceito trata da sujeição desses dados às leis do local onde estão?
A) Dispersão geográfica (geographic dispersion)
B) Transferência de risco por contrato
C) Soberania de dados (data sovereignty)
D) Classificação de dados

## 54 (marque 2)
Uma empresa precisa impedir que seus dados sejam acessados de fora do país, com base na localização de quem se conecta. Quais medidas ajudam? Escolha duas.
A) Restrição geográfica por endereço IP de origem
B) Compressão dos arquivos antes do armazenamento
C) Aumento da frequência dos backups
D) Hash dos arquivos com SHA-256
E) Política de acesso condicional baseada em localização

## 55 (marque 1)
Atendentes precisam confirmar a identidade de clientes vendo apenas os quatro últimos dígitos do cartão na tela. Qual método deve ser aplicado?
A) Criptografia do disco do servidor
B) Segmentação da rede dos atendentes
C) Mascaramento de dados (data masking)
D) Hashing do número completo

## 56 (marque 1)
Um portal oferece um instalador para download e quer que o usuário verifique se o arquivo não foi alterado. O que o portal deve publicar?
A) O hash SHA-256 do instalador
B) A chave privada usada para assinar o instalador
C) Uma versão compactada do instalador
D) O tamanho aproximado do arquivo em megabytes

## 57 (marque 1)
Um desenvolvedor torna o código-fonte distribuído difícil de entender, trocando nomes e embaralhando a estrutura, sem mudar seu funcionamento. Qual técnica ele usou?
A) Criptografia assimétrica
B) Ofuscação (obfuscation)
C) Classificação de dados
D) Hashing do código

## 58 (marque 1)
Um funcionário transferido do RH para o marketing ainda consegue abrir a pasta de folhas de pagamento. Qual método de proteção de dados falhou?
A) Tokenização dos valores
B) Restrição geográfica
C) Criptografia em trânsito
D) Restrições de permissão

## 59 (marque 1)
Para reduzir o impacto de um vazamento, uma empresa guarda dados de clientes, financeiros e de projetos em repositórios separados, com acessos distintos. Qual método ela adotou?
A) Consolidação em um repositório único
B) Replicação síncrona de dados
C) Deduplicação de dados
D) Segmentação de dados

## 60 (marque 1)
Qual classificação costuma indicar dados cuja indisponibilidade ou perda comprometeria seriamente a operação da empresa?
A) Não legível por humanos (non-human-readable)
B) Privado (private)
C) Público (public)
D) Crítico (critical)

## 61 (marque 2)
Quais itens são exemplos de propriedade intelectual de uma empresa? Escolha duas.
A) Patente de um mecanismo desenvolvido por ela
B) Extrato bancário mensal da empresa
C) Endereço IP privado de um servidor
D) Código-fonte de um software criado por ela
E) Lista de feriados nacionais do calendário

## 62 (marque 1)
Uma empresa precisa retomar as operações em minutos após um desastre no data center principal, e o custo é secundário. Qual tipo de site é o indicado?
A) Escritório alugado após o desastre
B) Warm site
C) Hot site
D) Cold site

## 63 (marque 1)
Uma empresa aceita ficar semanas sem o sistema secundário e quer o menor custo para um local alternativo. Qual site deve escolher?
A) Warm site com servidores parcialmente configurados
B) Cold site
C) Cluster ativo/ativo entre dois data centers
D) Hot site com replicação contínua

## 64 (marque 1)
O data center principal e o de contingência ficam na mesma cidade, sujeita a enchentes. Qual recomendação trata esse risco?
A) Instalação de um segundo no-break no data center principal
B) Dispersão geográfica dos sites
C) Aumento da frequência de testes de mesa
D) Uso de servidores idênticos nos dois locais

## 65 (marque 1)
Qual afirmação diferencia corretamente balanceamento de carga e clustering?
A) No cluster, os nós cooperam como um só sistema; no balanceamento, um intermediário distribui requisições
B) O balanceamento exige servidores desligados; o cluster exige servidores isolados da rede
C) No cluster há um único servidor; no balanceamento há sempre vários servidores reunidos em um grupo
D) O cluster faz backup de dados em fita; o balanceamento cifra os dados em trânsito

## 66 (marque 1)
Uma empresa usa sistemas operacionais de fornecedores diferentes em servidores redundantes. Qual benefício ela busca?
A) Obter licenças com menor preço
B) Evitar que uma única vulnerabilidade derrube todos
C) Reduzir o trabalho de administração dos servidores
D) Dispensar a aplicação de patches

## 67 (marque 1)
Uma empresa distribui um serviço crítico entre dois provedores de nuvem distintos. Qual risco essa estratégia reduz diretamente?
A) A dependência da disponibilidade de um único provedor
B) A complexidade de gerenciar identidades e configurações
C) O erro humano na configuração dos recursos
D) O vazamento causado por senhas fracas

## 68 (marque 1)
Durante uma queda prolongada dos sistemas, um hospital continua atendendo com formulários em papel e equipes remanejadas. Qual planejamento orienta essa manutenção das funções essenciais?
A) Planejamento de capacidade
B) Plano de reversão de mudanças
C) Continuidade de operações (COOP)
D) Plano de recuperação de desastres (DRP)

## 69 (marque 2)
Ao planejar capacidade (capacity planning) para um novo turno de atendimento, uma empresa já avaliou servidores e licenças. Quais outros fatores ela deve considerar? Escolha duas.
A) Nome de domínio registrado pela empresa
B) Quantidade e preparo das pessoas
C) Espaço, energia e conexão do local
D) Classificação dos documentos já arquivados
E) Algoritmo de hash usado nos downloads

## 70 (marque 1)
Gestores se reúnem para discutir, passo a passo, como reagiriam a um incidente hipotético, sem tocar em sistemas. Que tipo de teste é esse?
A) Processamento paralelo (parallel processing)
B) Teste de failover
C) Exercício de mesa (tabletop exercise)
D) Teste de intrusão

## 71 (marque 1)
Uma empresa quer comprovar que o site secundário processa as transações corretamente, mantendo o principal em operação ao mesmo tempo. Qual teste atende?
A) Failover completo
B) Exercício de mesa
C) Processamento paralelo
D) Leitura do plano pela diretoria

## 72 (marque 1)
Qual teste demonstra com mais realismo que os sistemas reserva assumem a carga quando o principal para, embora possa afetar a produção?
A) Exercício de mesa com os gestores
B) Teste de failover
C) Revisão documental do plano de recuperação
D) Simulação com dados fictícios em laboratório

## 73 (marque 1)
Uma empresa mantém todas as cópias de backup no mesmo prédio dos servidores. Qual mudança protege melhor contra um incêndio no local?
A) Trocar os discos por modelos mais rápidos
B) Manter uma cópia fora do local (offsite)
C) Aumentar a frequência das cópias locais
D) Comprimir os backups para economizar espaço

## 74 (marque 1)
Fitas de backup serão transportadas por uma empresa terceirizada até outro local. Qual medida protege melhor o conteúdo se uma fita for perdida?
A) Calcular o hash de cada fita antes do envio
B) Etiquetar a fita com a lista dos arquivos
C) Criptografar os backups
D) Gravar duas fitas iguais no mesmo malote

## 75 (marque 1)
Uma empresa aceita perder no máximo quinze minutos de dados. O backup é diário, à meia-noite. O que deve ser ajustado?
A) O tipo de site alternativo contratado
B) A frequência das cópias
C) O tamanho do disco de destino
D) A quantidade de pessoas autorizadas a restaurar

## 76 (marque 1)
Antes de atualizar uma máquina virtual, o administrador quer registrar seu estado exato para voltar a ele em poucos minutos, se necessário. O que deve usar?
A) Cold site
B) Backup em fita armazenada em outra cidade
C) Balanceamento de carga
D) Snapshot

## 77 (marque 1)
Um banco de dados grava cada alteração em um registro sequencial antes de aplicá-la, para reconstruir o estado após uma queda. Qual técnica é essa?
A) Journaling
B) Backup completo semanal
C) Mascaramento
D) Clustering geográfico

## 78 (marque 1)
Um ransomware cifrou o servidor principal e, segundos depois, a réplica síncrona também ficou cifrada. Que conclusão está correta?
A) Mais réplicas síncronas teriam evitado a perda
B) A replicação síncrona é incompatível com servidores de arquivos
C) Replicação não substitui backup
D) A réplica deveria estar no mesmo rack do principal

## 79 (marque 1)
Um data center quer manter os servidores ligados durante uma queda de energia de dois dias. Qual combinação atende?
A) Somente UPS, com baterias para alguns minutos
B) PDU gerenciável em cada rack
C) UPS para a transição e gerador para o período longo
D) Somente gerador, sem nenhuma bateria

## 80 (marque 2)
Quais ações aumentam a confiança de que um backup poderá ser usado em um desastre? Escolha duas.
A) Gravar as cópias no mesmo disco dos dados originais
B) Compartilhar a conta de administrador do backup
C) Manter uma cópia offline ou imutável
D) Restaurar periodicamente dados de teste
E) Desativar os alertas de falha das rotinas

## 81 (marque 2)
Quais medidas eliminam pontos únicos de falha em um serviço? Escolha duas.
A) Um contrato de suporte em horário comercial
B) Um único firewall com maior capacidade
C) Fontes de alimentação redundantes nos servidores
D) Um só servidor com mais memória
E) Dois enlaces de internet de operadoras diferentes