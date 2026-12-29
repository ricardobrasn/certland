## 1 (marque 1)
Um técnico prepara uma instalação nova do ESX 9.0. Segundo os requisitos de hardware da versão, qual é o espaço mínimo do disco de sistema?
A) 1 GB
B) 142 GB
C) 32 GB
D) 8 GB

## 2 (marque 1)
Uma empresa avalia um vSAN stretched cluster com quatro hosts em cada site de dados. Entre os sites A e B a latência é de 3 ms RTT. O site C, candidato a hospedar o witness, está a 120 ms RTT dos outros dois. O desenho é suportado?
A) Não, pois o witness precisa ficar a no máximo 5 ms RTT
B) Sim, pois os dois limites de latência foram respeitados
C) Sim, desde que o witness também armazene uma cópia dos dados
D) Não, pois os sites de dados precisam de no máximo 1 ms RTT

## 3 (marque 1)
No vSAN 9.0, um cluster já monta um datastore remoto de um cluster vSAN OSA. A equipe tenta montar também o datastore de um vSAN storage cluster e recebe um erro. Qual é o motivo?
A) Um cluster cliente só pode montar um datastore remoto por vez
B) OSA e ESA não podem ser combinadas no mesmo cluster cliente
C) Datastores remotos exigem Fibre Channel entre os clusters
D) Um storage cluster só atende clusters com o próprio vSAN desativado

## 4 (marque 2)
Uma equipe planeja um Supervisor no VCF 9.0 e define a relação entre vSphere Zones e clusters vSphere. Quais duas afirmações estão corretas? Escolha duas.
A) Cada zona corresponde a um host ESX
B) Uma zona reúne vários data centers físicos
C) Cada zona corresponde a um cluster vSphere
D) Um namespace só pode usar uma zona
E) Uma zona pertence a um só Supervisor

## 5 (marque 2)
No VCF 9.0, um Supervisor deve usar redes criadas por VPC, para integração com o VCF Automation. Quais dois requisitos de rede precisam ser atendidos? Escolha duas.
A) Foundation Load Balancer com dois nós
B) Edge cluster pronto antes de criar os namespaces
C) Transit gateway com conexão centralizada
D) Uma VLAN distinta para cada namespace
E) Transit gateway com conexão distribuída

## 6 (marque 1)
Um cluster VKS em produção roda serviços comuns em nós de trabalho pequenos. Uma nova aplicação do mesmo cluster precisa de nós com muito mais memória. Como atender sem superdimensionar os nós que já existem?
A) Trocar a classe de VM dos nós do plano de controle
B) Acrescentar um node pool com outra classe de VM
C) Aumentar o número de réplicas do node pool atual
D) Aumentar o limite de memória do vSphere Namespace

## 7 (marque 1)
Pedidos do item de catálogo Banco de Dados Grande só podem ser provisionados depois do aceite de um gestor. Os outros itens do catálogo devem continuar liberados na hora. O que o administrador da organização deve criar?
A) Uma Lease Policy com prazo curto aplicada a esse item
B) Uma Approval Policy com critério que selecione esse item
C) Uma Day 2 Action Policy que restrinja as ações desse item
D) Uma IaaS Resource Policy que valide o tamanho do banco

## 8 (marque 1)
Um blueprint publicado no catálogo pede doze parâmetros. A equipe quer que o solicitante veja só três campos, com rótulos amigáveis, e que um deles apareça apenas quando o ambiente escolhido for produção. O que deve ser configurado, sem alterar o blueprint?
A) Um formulário personalizado para o item de catálogo
B) Uma event subscription no tópico de pedido de deployment
C) Um property group com os doze parâmetros do blueprint
D) Uma política de compartilhamento de conteúdo do projeto

## 9 (marque 1)
Desenvolvedores que já usam o vSphere Client querem criar VMs e clusters Kubernetes nos próprios namespaces por uma interface gráfica dentro dele, em vez de escrever YAML para o `kubectl`. Qual Supervisor Service oferece isso?
A) Local Consumption Interface
B) ExternalDNS
C) Contour
D) Harbor