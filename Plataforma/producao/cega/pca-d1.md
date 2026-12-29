## 1 (marque 1)
Em um workshop, a diretoria comercial de uma seguradora pede que o novo portal de cotações seja "rápido e sempre disponível". O arquiteto precisa transformar o pedido em um requisito que oriente o projeto. Qual é o próximo passo?
A) Definir limites de uso de CPU e memória para as instâncias que atenderão ao portal
B) Escolher uma arquitetura multirregional e apresentar à área a disponibilidade resultante
C) Acordar com a área metas mensuráveis, como 95% das cotações em até 2 s e 99,9% de sucesso por mês
D) Registrar 100% de disponibilidade como meta, já que a área pediu que o portal nunca fique fora do ar

## 2 (marque 2)
Uma rede de clínicas entregou a lista de requisitos de um sistema de agendamento. Quais itens são requisitos não funcionais e, por isso, influenciam principalmente a topologia e os níveis de serviço? Escolha duas.
A) Permitir que o paciente remarque a consulta pelo aplicativo
B) Enviar ao paciente um lembrete na véspera da consulta marcada
C) Exibir ao médico a agenda da semana filtrada por unidade de atendimento
D) Atender 20 mil usuários simultâneos com resposta abaixo de 1 segundo
E) Perder no máximo 5 minutos de agendamentos em caso de desastre

## 3 (marque 1)
No plano de continuidade de um banco, o portal do cliente tem RTO de 1 hora. O serviço de autenticação, sem o qual ninguém entra no portal, foi classificado com RTO de 24 horas. O que o arquiteto deve corrigir no plano?
A) Manter os dois valores, pois cada sistema tem seu próprio dono e sua própria classificação
B) Aumentar o RTO do portal para 24 horas, igualando-o ao da sua dependência mais lenta
C) Adicionar réplicas do portal em uma segunda região para compensar a autenticação lenta
D) Dar ao serviço de autenticação um RTO de no máximo 1 hora e recuperá-lo antes do portal

## 4 (marque 1)
Uma startup lançará um serviço HTTP em contêiner. O uso deve ficar horas sem nenhuma requisição e ter picos imprevisíveis. A equipe tem dois desenvolvedores e o principal requisito é não pagar por capacidade ociosa. Qual plataforma atende?
A) Grupo gerenciado de instâncias com escalonamento por CPU e uma VM mínima
B) VMs com desconto por compromisso de um ano dimensionadas para a média
C) Cluster GKE Standard com um pool de nós de máquinas compartilhadas
D) Cloud Run com cobrança por requisição, escalonamento automático e mínimo de zero instâncias

## 5 (marque 1)
Uma empresa gasta um valor mínimo estável por hora em computação, mas nos próximos três anos pretende mover cargas do Compute Engine para o GKE e o Cloud Run e trocar de região. Qual opção de desconto preserva essa liberdade?
A) Desconto por compromisso baseado em recursos na região atual
B) Desconto por compromisso flexível, baseado em gasto por hora
C) VMs spot para toda a carga estável, já que têm o maior desconto
D) Descontos por uso prolongado aplicados automaticamente às VMs atuais

## 6 (marque 1)
Um site de vendas recebe até 3.000 pedidos por minuto, mas o ERP legado só aceita 200 chamadas HTTP por minuto. Nenhum pedido pode ser perdido e o ERP não pode ser alterado. Como integrar os dois?
A) Aumentar o tempo limite das chamadas síncronas do site ao ERP para 10 minutos
B) Enfileirar as chamadas no Cloud Tasks e configurar na fila um limite de envio por minuto
C) Colocar um balanceador de carga na frente do ERP para distribuir os pedidos
D) Publicar no Pub/Sub com assinatura push direta para o ERP e sem fila intermediária

## 7 (marque 1)
Ao confirmar um pedido, um varejista precisa avisar estoque, antifraude e marketing. Novos consumidores surgirão, e o sistema de pedidos não deve ser alterado a cada inclusão. Qual padrão adotar?
A) Usar uma única assinatura do Pub/Sub compartilhada entre os três sistemas
B) Gravar os pedidos em uma planilha exportada a cada hora para os três sistemas
C) Criar no serviço de pedidos uma chamada REST síncrona para cada consumidor
D) Publicar o evento em um tópico do Pub/Sub, com uma assinatura por consumidor

## 8 (marque 1)
Uma reserva de viagem envolve quatro APIs: voo, hotel, carro e pagamento. Se uma etapa falhar, as anteriores devem ser desfeitas em ordem. A equipe quer um fluxo visível, com novas tentativas e sem servidores para manter. O que propor?
A) Encadear as APIs por eventos no Pub/Sub, deixando cada serviço reagir ao anterior
B) Agendar no Cloud Scheduler um trabalho que procura reservas incompletas à noite
C) Orquestrar as etapas no Workflows, com novas tentativas e passos de compensação
D) Abrir uma transação única de banco de dados que englobe as quatro APIs externas

## 9 (marque 1)
Uma distribuidora quer relatórios no BigQuery com poucos minutos de atraso em relação a um Oracle local. Consultas pesadas no banco de produção estão proibidas, e a equipe quer uma solução gerenciada. Qual abordagem usar?
A) Executar consultas federadas do BigQuery diretamente no Oracle a cada relatório
B) Replicar as mudanças com o Datastream, lendo os registros de log do Oracle para o BigQuery
C) Criar gatilhos em cada tabela que chamem uma API de gravação no BigQuery
D) Exportar todas as tabelas à noite para o Cloud Storage e carregá-las no BigQuery

## 10 (marque 1)
O marketing quer levar diariamente ao BigQuery os dados de campanhas do Google Ads e do YouTube, sem desenvolver nem manter código. O que recomendar?
A) Um pipeline do Dataflow que consulte as APIs de anúncios
B) O Storage Transfer Service apontado para as contas de anúncios
C) Transferências agendadas do BigQuery Data Transfer Service
D) O Database Migration Service em modo de replicação contínua diária

## 11 (marque 1)
Um sistema interno de controle de brindes é usado em horário comercial por 30 pessoas. O negócio aceita ficar um dia sem ele e perder até um dia de dados. Um desenvolvedor propôs Spanner multirregional. Qual é a melhor decisão?
A) Usar uma instância zonal pequena do Cloud SQL com backups automáticos diários
B) Hospedar o banco em uma VM spot, com um disco persistente e sem rotina de backup
C) Usar Cloud SQL em alta disponibilidade com réplica de leitura em outra região
D) Aceitar o Spanner multirregional, pois a disponibilidade maior evita revisões futuras

## 12 (marque 1)
Uma empresa mantém um sistema próprio de folha de pagamento, sem diferencial competitivo, com alto custo de atualização a cada mudança legal. Existem produtos SaaS consolidados que cobrem as regras. Qual destino recomendar para essa carga?
A) Reescrevê-lo como microsserviços no GKE para facilitar as atualizações legais
B) Substituí-lo por um SaaS de mercado e planejar a migração dos dados
C) Movê-lo sem alterações para VMs no Compute Engine e manter a mesma equipe
D) Desativá-lo e calcular a folha manualmente até surgir uma opção melhor

## 13 (marque 1)
No inventário para a nuvem, uma aplicação de relatórios aparece sem dono, sem acessos há 14 meses e com funções já cobertas pelo novo BI. Auditoria exige guardar os dados por cinco anos. O que propor?
A) Excluir a aplicação e os dados de uma vez, visto que não há acessos recentes
B) Conteinerizar a aplicação no Cloud Run para que o custo fique próximo de zero
C) Migrar a aplicação para uma VM pequena e desligá-la fora do horário comercial
D) Aposentar a aplicação e arquivar os dados no Cloud Storage com retenção de cinco anos

## 14 (marque 1)
Um marketplace implantou recomendações personalizadas para aumentar as vendas. A diretoria quer saber se o projeto deu resultado. Qual medida responde melhor à pergunta?
A) Receita total do trimestre comparada com a do mesmo trimestre do ano anterior
B) Tempo médio de resposta do serviço de recomendações nos horários de pico
C) Diferença de receita por visita entre um grupo com e outro sem recomendações
D) Total de recomendações exibidas por dia desde a entrada em produção

## 15 (marque 2)
O CFO pediu o retorno sobre o investimento da migração de um data center próprio para o Google Cloud. A planilha atual compara apenas o preço dos servidores com o preço das VMs. Que itens devem entrar para que a comparação seja justa? Escolha duas.
A) Energia, espaço, refrigeração e pessoal de operação do data center atual
B) Valor já pago pelos servidores comprados há quatro anos e totalmente depreciados
C) Custo único da migração, como projeto, treinamento e operação dos dois ambientes em paralelo
D) Quantidade de VMs criadas no projeto piloto pela equipe de infraestrutura
E) Preço de tabela sob demanda para toda a carga, sem considerar descontos por compromisso

## 16 (marque 1)
Um fabricante quer oferecer a três redes varejistas acesso a dados de vendas no BigQuery, sempre atualizados. As redes usam BigQuery em organizações próprias, e o fabricante não quer copiar dados nem criar pipelines. O que propor?
A) Exportar as tabelas todo dia para um bucket de cada varejista em formato Parquet
B) Replicar as tabelas para um Cloud SQL público e entregar um usuário por rede
C) Publicar os conjuntos de dados como listagens no compartilhamento do BigQuery
D) Conceder às redes a função de administrador do BigQuery no projeto do fabricante

## 17 (marque 1)
Uma empresa assumiu metas públicas de redução de carbono. Um processamento noturno de imagens pode rodar em qualquer região, sem restrição de latência ou residência de dados. Que decisão de projeto mais contribui para a meta sem mudar o código?
A) Executá-lo na região mais próxima do escritório para encurtar a rede
B) Escolher para ele uma região com alto percentual de energia livre de carbono
C) Dividi-lo entre três regiões ativas para equilibrar o consumo elétrico
D) Reservar VMs maiores o dia todo para que o lote termine em menos tempo

## 18 (marque 1)
Uma empresa oferece um software a 15 bancos. Cada contrato exige isolamento de dados e de rede, custos separados e possibilidade de encerrar o ambiente sem afetar outros clientes. Qual modelo de locação propor?
A) Uma VPC por banco dentro do mesmo projeto, com as mesmas contas de serviço
B) Um projeto por banco, criado a partir do mesmo modelo de infraestrutura como código
C) Um único projeto, com um namespace do GKE por banco e banco de dados compartilhado
D) Uma tabela única com coluna de identificação do banco e filtro na aplicação

## 19 (marque 1)
Um fluxo de checkout depende em série de três serviços com disponibilidade mensal de 99,95%, 99,95% e 99,99%. O negócio pede 99,95% de ponta a ponta. Qual conclusão está correta?
A) O fluxo supera 99,99%, porque três serviços gerenciados se complementam
B) O fluxo fica perto de 99,89%, abaixo do pedido, e requer mudar o projeto
C) O fluxo atinge 99,95%, pois prevalece o menor valor entre os serviços
D) O fluxo fica em 99,963%, a média dos três, e já atende ao que foi pedido

## 20 (marque 1)
Uma empresa brasileira quer validar em seis semanas se clientes pagariam por um novo serviço de assinatura. Se der certo, o volume pode crescer 50 vezes. Qual estratégia de arquitetura combina com a estratégia de produto?
A) Construir já a plataforma completa, multirregional, dimensionada para 50 vezes o volume
B) Lançar uma versão mínima com serviços gerenciados que escalem, adiando otimizações
C) Adiar o lançamento até concluir um estudo comparativo entre três provedores de nuvem
D) Montar a versão inicial em uma VM única administrada pela própria equipe de produto

## 21 (marque 1)
Uma loja virtual em um grupo gerenciado de instâncias perde o carrinho dos clientes sempre que o escalonamento remove uma VM. O acesso ao carrinho precisa ser de poucos milissegundos. Que mudança de projeto resolve a causa?
A) Ativar afinidade de sessão por cookie no balanceador de carga da loja
B) Aumentar o período de resfriamento do escalonador para trinta minutos
C) Guardar as sessões no Memorystore e deixar as instâncias sem estado
D) Desativar a redução automática e manter sempre o número máximo de VMs

## 22 (marque 2)
Uma plataforma de cursos definirá os requisitos de observabilidade ainda na fase de projeto. Ela tem 25 microsserviços, e a diretoria quer saber quando os alunos não conseguem concluir uma aula. Quais decisões atendem melhor? Escolha duas.
A) Propagar o contexto de rastreamento entre serviços com OpenTelemetry desde o início
B) Coletar apenas CPU e memória de cada serviço, com alerta a partir de 80%
C) Gravar os logs de cada serviço em arquivos no disco local do próprio contêiner
D) Deixar a instrumentação para depois do lançamento, quando surgirem os primeiros incidentes
E) Emitir uma métrica de negócio de aulas concluídas e definir alertas sobre ela

## 23 (marque 1)
Durante uma revisão com o Well-Architected Framework do Google Cloud, a equipe propõe dobrar o número de réplicas de um serviço não crítico para ganhar confiabilidade. A recomendação elevaria o custo em 90%. Como o arquiteto deve usar o framework nessa situação?
A) Pesar os pilares conforme a meta de confiabilidade do serviço e documentar a escolha
B) Adiar a decisão até que todos os pilares tenham recebido a nota máxima na revisão
C) Aplicar a recomendação, porque confiabilidade tem precedência fixa sobre os outros pilares
D) Rejeitar a recomendação, porque otimização de custos prevalece em serviços não críticos

## 24 (marque 1)
Um serviço precisa de 12 VMs para suportar o pico. Ele usará um grupo gerenciado de instâncias regional distribuído igualmente em três zonas e deve manter a capacidade de pico no instante em que uma zona inteira falhar. Quantas VMs o projeto deve prever no pico?
A) 15 VMs, cinco em cada zona
B) 18 VMs, seis em cada zona
C) 12 VMs, quatro em cada zona
D) 36 VMs, doze em cada zona

## 25 (marque 2)
Um serviço no Cloud Run escala até 500 instâncias nos picos, e cada uma abre 10 conexões com um Cloud SQL que suporta 1.000. O banco recusa conexões e o serviço falha. Que decisões tornam o conjunto escalável sem trocar o banco? Escolha duas.
A) Acrescentar uma instância de espera em outra zona para dividir as conexões
B) Limitar o máximo de instâncias do serviço ao que o banco consegue atender
C) Remover o limite de instâncias para que as requisições não formem fila
D) Reduzir a simultaneidade para uma requisição por instância do serviço
E) Colocar um agrupador de conexões entre o serviço e o banco de dados

## 26 (marque 1)
Um sistema usa Cloud SQL para PostgreSQL em uma única zona. Se a zona falhar, ele deve voltar sozinho em poucos minutos, sem perder transações confirmadas e sem trocar o endereço de conexão. O que projetar?
A) Backups automáticos diários, com recuperação para um ponto no tempo em uma nova instância
B) Réplica de leitura em outra zona da mesma região, promovida por script em caso de falha
C) Instância zonal com mais vCPUs e disco SSD maior, para reduzir a chance de indisponibilidade
D) Instância com alta disponibilidade regional, com instância de espera em outra zona

## 27 (marque 1)
Um banco digital usa Cloud SQL para MySQL com alta disponibilidade na edição Enterprise. O contrato passou a exigir SLA de 99,99% que inclua as janelas de manutenção, sem reescrever a aplicação. Qual é a mudança mais simples?
A) Manter a edição e criar duas réplicas de leitura adicionais em zonas diferentes
B) Atualizar a instância para a edição Enterprise Plus, mantendo a alta disponibilidade
C) Migrar o banco para o Spanner regional com o dialeto PostgreSQL e adaptar a aplicação
D) Manter a edição e recusar todas as janelas de manutenção durante o ano

## 28 (marque 1)
Uma empresa alemã precisa de um banco relacional com SLA de 99,999% e perda zero de dados se uma região cair. Por lei, nenhuma réplica pode ficar fora da Alemanha. Qual configuração atende?
A) Spanner em configuração multirregional que abrange a Europa
B) Spanner em configuração regional, somente em Frankfurt
C) Spanner em configuração de duas regiões, com Berlim e Frankfurt
D) Cloud SQL em Frankfurt com réplica de leitura em Berlim

## 29 (marque 1)
Um sistema de reservas usa um banco relacional já na maior máquina disponível. As gravações, que não podem ser particionadas pela aplicação, dobram a cada ano e exigem transações ACID e SQL. Que caminho sustenta o crescimento?
A) Migrar para o Spanner, que distribui dados e gravações entre nós
B) Migrar para o Bigtable, que absorve milhões de gravações por segundo
C) Migrar para o BigQuery, que não exige escolher o porte de máquina
D) Adicionar réplicas de leitura ao banco atual a cada ano que passar

## 30 (marque 1)
Um acervo de documentos históricos é consultado poucas vezes por mês. Em caso de perda da região, o negócio aceita esperar 48 horas e perder o último dia de dados. Qual estratégia de recuperação tem o menor custo que atende?
A) Backup diário guardado em outra região e infraestrutura recriada por código na falha
B) Snapshots semanais dos discos, mantidos na mesma região em que a aplicação é executada
C) Aplicação ativa em duas regiões, com balanceamento global e banco multirregional
D) Réplica contínua do banco em outra região, com um grupo de VMs reduzido sempre ligado

## 31 (marque 1)
Uma instância do Bigtable será replicada em dois clusters de regiões distintas para alta disponibilidade. Um dos aplicativos grava um saldo e precisa lê-lo atualizado logo em seguida, sempre. Que decisão de projeto atende a esse aplicativo?
A) Usar um perfil de aplicativo com roteamento para um único cluster
B) Acrescentar um terceiro cluster para que a maioria confirme cada gravação
C) Usar um perfil de aplicativo com roteamento para qualquer cluster
D) Usar o mesmo cluster para gravar e o cluster remoto para todas as leituras

## 32 (marque 1)
Em um site de notícias, a página inicial chama um serviço de recomendações que às vezes fica fora do ar. Quando isso ocorre, a página inteira retorna erro. Como redesenhar o fluxo segundo o pilar de confiabilidade?
A) Definir tempo limite curto e exibir uma lista padrão de notícias quando houver falha
B) Unir as recomendações e a página inicial em um só serviço para evitar a rede
C) Repetir a chamada às recomendações até obter resposta, sem limite de tentativas
D) Exibir uma página de manutenção completa enquanto o serviço estiver indisponível

## 33 (marque 1)
Uma aplicação foi movida para `southamerica-east1`, mas seu banco ficou em `us-east1`. Cada tela faz 40 consultas em sequência e passou a levar mais de 5 segundos. A CPU dos dois lados está baixa. Que mudança ataca a causa?
A) Dobrar as instâncias da aplicação para dividir as consultas de cada tela
B) Aumentar o número de vCPUs do banco para que as consultas terminem antes
C) Contratar mais largura de banda entre as duas regiões utilizadas
D) Colocar aplicação e banco na mesma região e agrupar as consultas da tela

## 34 (marque 1)
Uma aplicação em VMs leva 8 minutos para iniciar. A carga sobe todos os dias úteis às 9h, e os usuários enfrentam lentidão até as novas VMs ficarem prontas. O escalonador já usa CPU há semanas. Qual ajuste exige menos esforço?
A) Ativar o escalonamento preditivo no grupo gerenciado de instâncias
B) Trocar a métrica do escalonador pela taxa de requisições do balanceador
C) Reescrever a aplicação como funções para eliminar o tempo de inicialização
D) Reduzir a meta de CPU do escalonador de 60% para 20% durante o ano todo

## 35 (marque 1)
Uma emissora transmitirá uma final em um domingo às 16h. O tráfego deve subir dez vezes em cinco minutos, algo que nunca ocorreu antes. A aplicação roda em um grupo gerenciado de instâncias. Como preparar a capacidade?
A) Criar uma programação de escalonamento que eleve o mínimo de VMs antes das 16h
B) Ativar o escalonamento preditivo na véspera para que o modelo antecipe o pico do jogo
C) Fixar o grupo permanentemente no tamanho de pico e desativar o escalonador
D) Confiar no escalonamento por CPU, que reagirá assim que a audiência começar a subir

## 36 (marque 1)
Uma API em uma única região atende usuários de quatro continentes, que se queixam de latência variável. As respostas são personalizadas e não podem ser armazenadas em cache. Outra região está fora do orçamento. Qual escolha de rede ajuda mais?
A) Contratar um Cloud Interconnect para levar o tráfego dos usuários até a região
B) Usar o nível Standard, com entrada na rede do Google perto da região da API
C) Usar o nível Premium, com entrada pelo ponto de presença mais próximo do usuário
D) Ativar o Cloud CDN no balanceador e aplicar um tempo de vida curto às respostas

## 37 (marque 2)
Um portal de receitas está lento. O Cloud SQL opera com 90% de CPU por causa de leituras repetidas das mesmas mil receitas, e as fotos são servidas pelas próprias VMs a usuários de todo o país. Quais mudanças aliviam as duas causas? Escolha duas.
A) Guardar as receitas mais lidas no Memorystore, com tempo de expiração
B) Trocar as VMs por outras com GPU para acelerar a entrega das fotos
C) Ativar a alta disponibilidade regional na instância do Cloud SQL
D) Aumentar o número máximo de conexões aceitas pelo banco de dados
E) Mover as fotos para o Cloud Storage e distribuí-las pelo Cloud CDN

## 38 (marque 1)
Um arquiteto quer descrever em linguagem natural uma aplicação web de três camadas, receber um diagrama inicial no console, refiná-lo e obter o Terraform correspondente. Qual recurso do Google Cloud foi feito para isso?
A) Cloud Asset Inventory com exportação para o BigQuery
B) Gemini Cloud Assist integrado ao App Design Center
C) Active Assist com as recomendações do Recommender
D) Security Command Center com simulação de caminhos de ataque

## 39 (marque 1)
Uma empresa executa no GKE aplicações com estado, cujos dados ficam em volumes persistentes. O projeto de recuperação deve salvar juntos os manifestos do cluster e os dados, e permitir restaurar um namespace em outro cluster. O que incluir?
A) Backup para GKE, com um plano de backup agendado por namespace
B) Cluster regional, com réplicas dos pods em três zonas da região
C) Repositório Git com todos os manifestos, aplicado por um pipeline
D) Snapshots agendados dos discos persistentes usados pelos volumes

## 40 (marque 1)
Um banco de 30 TB tem RTO de 4 horas para a perda da região. Em teste, a restauração do backup na região secundária avançou a 1 TB por hora. O RPO de 24 horas é cumprido. Que conclusão o arquiteto deve levar ao projeto?
A) O projeto está adequado, visto que o RPO de 24 horas já é cumprido no teste
B) O backup não cumpre o RTO; é preciso manter uma réplica na região secundária
C) A retenção dos backups deve subir para 30 dias, cobrindo todo o volume do banco
D) O backup deve ser feito a cada 4 horas, para que o intervalo seja igual ao RTO

## 41 (marque 2)
Uma API sem estado será executada no GKE e deve continuar atendendo se uma zona falhar e durante atualizações dos nós. Quais decisões de projeto são necessárias? Escolha duas.
A) Distribuir as réplicas entre zonas e definir um PodDisruptionBudget
B) Montar um disco persistente em cada pod para preservar os dados da API
C) Criar um cluster zonal com nós maiores e autoescalonamento vertical de pods
D) Executar uma única réplica com alta prioridade para que nunca seja removida
E) Criar um cluster regional, com plano de controle e nós em várias zonas

## 42 (marque 1)
Um software comercial em uma única VM grava em disco local ao sistema e não oferece replicação própria. Se a zona falhar, ele deve voltar em outra zona da região sem perder dados gravados. Qual projeto atende?
A) Grupo gerenciado de instâncias regional, com um disco zonal novo para cada VM
B) Disco SSD local de alta velocidade, com cópia para o Cloud Storage no desligamento
C) Disco Hyperdisk Balanced comum, com snapshots a cada hora para outra zona da região
D) Disco Hyperdisk Balanced High Availability, anexado a uma VM em outra zona na falha

## 43 (marque 1)
Uma indústria no interior precisa de 2 Gbps privados e estáveis até o Google Cloud. Ela não tem equipamentos em nenhuma instalação de colocation onde o Google está presente e não pretende ter. Qual conexão projetar?
A) Partner Interconnect, por meio de uma operadora que já atende o local
B) Dedicated Interconnect, com um circuito de 10 Gbps da própria empresa
C) Emparelhamento direto com o Google em um ponto de troca de tráfego
D) HA VPN pela internet, com vários túneis para somar a banda necessária

## 44 (marque 1)
Um projeto precisa ligar o escritório à VPC em até três dias, com cerca de 300 Mbps, tráfego cifrado e SLA de 99,99% na conexão. A internet do local é estável e o orçamento é baixo. Qual opção atende?
A) HA VPN com dois túneis para dispositivos redundantes e BGP no Cloud Router
B) Partner Interconnect com um anexo de VLAN de 500 Mbps em uma zona
C) VPN clássica com um túnel e rotas estáticas para a sub-rede do escritório
D) Dedicated Interconnect com duas conexões na mesma área metropolitana

## 45 (marque 1)
Uma empresa com 25 equipes quer que a área de redes controle centralmente sub-redes, rotas, firewall e a conexão com o data center. Cada equipe deve administrar suas VMs em projeto próprio e se comunicar por IP interno. Que desenho propor?
A) Uma VPC por equipe, todas ligadas entre si por emparelhamento direto de redes VPC
B) VPC compartilhada, com projeto host da área de redes e projetos de serviço das equipes
C) Uma VPC por equipe, com IP externo nas VMs e regras de firewall por endereço
D) Um único projeto para todas as equipes, com uma sub-rede e um rótulo para cada uma

## 46 (marque 1)
Um órgão regulador exige que o TLS de um portal público seja encerrado dentro do país. Todos os back-ends estão em uma região desse país, e o portal precisa de roteamento por caminho de URL. Qual balanceador especificar?
A) Balanceador de carga de aplicativo externo regional
B) Balanceador de carga de aplicativo externo global
C) Balanceador de carga de rede de passagem externo
D) Balanceador de carga de aplicativo interno regional

## 47 (marque 1)
Um cluster GKE Standard nativo de VPC deverá chegar a 200 nós, com o padrão de até 110 pods por nó. Cada nó recebe um bloco `/24` para pods. Qual é a menor faixa secundária de pods que comporta esse crescimento?
A) Uma faixa `/14`, que oferece 1.024 blocos `/24`
B) Uma faixa `/16`, que oferece 256 blocos `/24`
C) Uma faixa `/20`, que oferece 4.096 endereços de pods
D) Uma faixa `/17`, que oferece 128 blocos `/24`

## 48 (marque 1)
Uma aplicação de três camadas usa grupos gerenciados de instâncias, e os IPs das VMs mudam o tempo todo. Só a camada de aplicação pode acessar o banco na porta 5432, e a regra não pode depender de quem edita rótulos nas VMs. Como desenhar o firewall?
A) Permitir a porta com origem na conta de serviço da camada de aplicação
B) Permitir a porta com origem na lista de IPs atuais da camada de aplicação
C) Permitir a porta com origem em toda a faixa da sub-rede das três camadas
D) Permitir a porta com origem na tag de rede atribuída às VMs de aplicação

## 49 (marque 1)
Sensores no mundo todo enviam dados por um protocolo próprio sobre TCP com TLS, que não é HTTP. O projeto pede um único IP anycast, encerramento do TLS no balanceador e back-ends em duas regiões. Qual balanceador escolher?
A) Balanceador de carga de rede proxy externo global
B) Balanceador de carga de rede de passagem externo
C) Balanceador de carga de aplicativo externo global
D) Balanceador de carga de rede proxy interno regional

## 50 (marque 1)
A VPC `hub` alcança um Cloud SQL por acesso privado a serviços. A VPC `vendas`, emparelhada com a `hub`, não consegue chegar ao banco. O projeto deve dar a ela acesso privado sem administrar proxies. O que propor?
A) Abrir no firewall da VPC `hub` a porta do banco para as faixas da VPC `vendas`
B) Adicionar à VPC `vendas` uma rota estática com a VPC `hub` como próximo salto
C) Emparelhar uma segunda vez as VPCs `hub` e `vendas`, exportando as sub-redes
D) Habilitar o Private Service Connect na instância e criar um endpoint na VPC `vendas`

## 51 (marque 1)
VMs sem IP externo precisam baixar atualizações de repositórios públicos na internet. Nenhuma conexão pode ser iniciada de fora para elas, e a equipe não quer manter servidores intermediários. O que incluir no projeto de rede?
A) Acesso privado do Google ativado na sub-rede em que estão as VMs
B) IPs externos nas VMs, com regra de firewall que bloqueie toda a entrada
C) Cloud NAT na região das VMs, associado a um Cloud Router
D) Uma VM com encaminhamento de IP atuando como gateway NAT da rede

## 52 (marque 2)
Uma empresa desenha sua primeira VPC de produção. Ela será ligada ao data center e a outra nuvem no próximo ano, e as regiões usadas serão apenas duas. Quais decisões tomar agora para evitar retrabalho? Escolha duas.
A) Escolher sub-redes `/29` para economizar endereços e recriá-las quando crescerem
B) Criar a VPC em modo personalizado, com sub-redes somente nas duas regiões
C) Reservar faixas de IP que não se sobreponham às do data center e da outra nuvem
D) Criar uma VPC para cada região, já que uma VPC não pode abranger mais de uma
E) Usar a rede padrão do projeto, que já traz sub-redes e regras de firewall prontas

## 53 (marque 2)
Um fabricante quer um assistente que responda sobre manuais técnicos alterados toda semana, com indicação do documento de origem. O modelo de base não conhece os manuais. Quais decisões atendem melhor? Escolha duas.
A) Treinar do zero um modelo de linguagem próprio usando apenas os manuais
B) Aumentar a temperatura do modelo para que ele explore respostas mais variadas
C) Medir a fidelidade das respostas às fontes com um conjunto de perguntas validadas
D) Fazer um ajuste fino do modelo a cada semana com a versão nova dos manuais
E) Recuperar trechos dos manuais e incluí-los no contexto da pergunta (RAG)

## 54 (marque 1)
Analistas que só conhecem SQL querem prever o cancelamento de clientes com dados tabulares que já estão no BigQuery. A empresa não tem cientistas de dados e não quer mover os dados. Qual solução indicar?
A) BigQuery ML, treinando e aplicando o modelo com instruções SQL
B) A API Natural Language aplicada aos nomes das colunas da tabela
C) Treinamento personalizado em contêiner com TensorFlow e GPUs
D) Um modelo Gemini que receba a tabela de clientes a cada pergunta

## 55 (marque 2)
Um laboratório treinará durante semanas um grande modelo de linguagem próprio, distribuído em centenas de aceleradores. O treinamento salva pontos de controle enormes com frequência. Quais componentes escolher na arquitetura do AI Hypercomputer? Escolha duas.
A) Fatias de TPU ou VMs com GPU em cluster, com interconexão de alta largura de banda
B) Funções do Cloud Run, com uma função para cada etapa do treinamento distribuído
C) Filestore Basic HDD como origem única dos dados lidos por todos os aceleradores
D) VMs E2 com CPU em grande número, em um grupo gerenciado de instâncias
E) Armazenamento de arquivos paralelo, como o Managed Lustre, para dados e pontos de controle

## 56 (marque 1)
Um escritório faz centenas de perguntas por dia sobre os mesmos três contratos longos. Cada chamada ao modelo Gemini reenvia o texto completo, e quase todo o custo vem desses tokens repetidos. Como reduzir o gasto sem perder o conteúdo integral?
A) Enviar cada pergunta a três modelos diferentes e escolher a melhor das respostas
B) Usar o cache de contexto para o trecho fixo e enviar apenas a pergunta nova
C) Resumir os contratos em uma página e enviar apenas o resumo a cada pergunta
D) Diminuir o limite de tokens de saída para que as respostas fiquem mais curtas

## 57 (marque 1)
Três departamentos criaram agentes de IA com frameworks diferentes. A empresa quer que eles descubram as capacidades uns dos outros e deleguem tarefas entre si, sem reescrevê-los nem expor sua lógica interna. Que padrão adotar?
A) Uma tabela do BigQuery em que cada agente grave seus prompts internos
B) O Model Context Protocol (MCP) como substituto dos agentes
C) Um único agente reescrito que reúna os três conjuntos de instruções
D) O protocolo aberto Agent2Agent (A2A) entre os agentes

## 58 (marque 1)
Uma editora vai resumir 4 milhões de artigos com um modelo Gemini. O resultado será carregado no BigQuery e pode ficar pronto no dia seguinte. A prioridade é o custo. Como projetar as chamadas ao modelo?
A) Provisioned Throughput dimensionado para concluir tudo em uma hora
B) Inferência em lote, lendo os artigos e gravando a saída no BigQuery
C) Um modelo próprio, treinado para resumos e hospedado em GPUs dedicadas
D) Chamadas síncronas em paralelo, com milhares de conexões simultâneas

## 59 (marque 1)
Uma seguradora criou com o Agent Development Kit um agente que consulta apólices e abre sinistros. Precisa publicá-lo com sessões, memória entre conversas e escalonamento, sem administrar contêineres ou clusters. Onde executá-lo?
A) No BigQuery, como consulta agendada que chama o modelo
B) Em um cluster GKE Standard com pools de nós com GPU
C) No Agent Runtime da Gemini Enterprise Agent Platform
D) Em VMs de um grupo gerenciado, com sessões no disco local

## 60 (marque 1)
Uma central classifica mensagens curtas em oito categorias, 3 milhões de vezes por dia, com resposta em menos de um segundo. Nos testes, o modelo Gemini mais avançado e um mais leve acertaram quase o mesmo. Qual escolher?
A) Um modelo aberto com ajuste fino, hospedado em GPUs próprias
B) O modelo mais avançado, para ter margem em tarefas futuras
C) O modelo leve, mantendo a avaliação periódica de acerto
D) Os dois em sequência, com o avançado revisando cada resposta

## 61 (marque 1)
Uma fábrica usa visão computacional para parar uma prensa em poucos milissegundos. O link com a nuvem cai com frequência, mas a empresa quer os serviços do Google, com hardware gerenciado por ele no próprio local. O que propor?
A) Cloud Run com GPU na região do Google Cloud mais próxima
B) Google Distributed Cloud somente software, em servidores da fábrica
C) Google Distributed Cloud conectado, instalado na fábrica
D) VMs com GPU em duas zonas, acessadas por Interconnect

## 62 (marque 1)
Um catálogo com 2 milhões de produtos está no AlloyDB para PostgreSQL. A loja quer busca por similaridade semântica combinada com filtros de preço e estoque sempre atuais, na mesma consulta e sem novo sistema para sincronizar. O que propor?
A) Aplicar `LIKE` com vários sinônimos nos campos de nome e descrição do produto
B) Guardar os embeddings no AlloyDB e usar um índice vetorial junto aos filtros SQL
C) Enviar o catálogo completo ao modelo Gemini no contexto de cada busca feita
D) Exportar os produtos todas as noites para um índice separado do Vector Search

## 63 (marque 1)
Uma concessionária de energia receberá 2 milhões de leituras de medidores por segundo. As consultas buscam o histórico recente de um medidor, em poucos milissegundos, sempre pela mesma chave. Qual banco escolher?
A) Cloud Storage, com um objeto gravado para cada leitura de medidor
B) Bigtable, com chave de linha iniciada pelo identificador do medidor
C) BigQuery, com a tabela particionada por dia e agrupada por medidor
D) Cloud SQL, com índice composto por medidor e por horário da leitura

## 64 (marque 1)
Um aplicativo móvel para agentes de saúde precisa funcionar em áreas sem sinal e sincronizar os registros quando a conexão voltar, atualizando as telas em tempo real. A equipe é pequena e não quer criar um servidor de sincronização. Qual banco indicar?
A) Firestore, com persistência offline dos SDKs para dispositivos móveis
B) Bigtable, com um perfil de aplicativo exclusivo para os dispositivos
C) Memorystore, com persistência ativada e acesso pela rede privada
D) Cloud SQL, com uma API que recebe os registros pendentes de cada aparelho

## 65 (marque 1)
Um sistema em PostgreSQL atende pedidos e, ao mesmo tempo, painéis analíticos sobre os dados do momento. As agregações prejudicam as transações. A empresa quer manter a compatibilidade com PostgreSQL e evitar pipelines. O que escolher?
A) AlloyDB, com o mecanismo colunar em um pool de leitura para os painéis
B) Cloud SQL, com exportação de hora em hora das tabelas para o BigQuery
C) Memorystore, com os pedidos do dia mantidos em memória para os painéis
D) Bigtable, com os pedidos gravados em famílias de colunas para análise

## 66 (marque 1)
Um jogo exibe um ranking global atualizado a cada partida, com milhares de atualizações por segundo e leitura das 100 melhores posições em menos de um milissegundo. Uma pequena perda em caso de falha é aceitável. Onde manter o ranking?
A) Cloud Storage, em um arquivo JSON reescrito a cada partida
B) Memorystore para Valkey, em um conjunto ordenado por pontuação
C) Cloud SQL, em uma tabela com índice na coluna de pontuação
D) BigQuery, em uma tabela consultada com ordenação por pontuação

## 67 (marque 1)
Um escritório de arquitetura levará para o Google Cloud servidores Windows que compartilham arquivos por SMB, com permissões do Active Directory. A equipe quer um serviço gerenciado e nenhuma mudança nos aplicativos. Qual armazenamento escolher?
A) Filestore na camada regional, com um compartilhamento por departamento
B) Google Cloud NetApp Volumes, com volumes SMB ligados ao domínio
C) Cloud Storage FUSE, com um bucket montado em cada servidor de arquivos
D) Hyperdisk Balanced em uma VM Windows, com a função de servidor de arquivos

## 68 (marque 1)
Um serviço de inferência inicia dezenas de VMs com GPU na mesma zona, e todas baixam 300 GB de pesos do modelo antes de atender. O início lento desperdiça GPU. Os pesos são somente leitura. Qual armazenamento acelera a partida?
A) Um volume Filestore Basic HDD, montado por NFS em todas as VMs do serviço
B) Um bucket multirregional, para que o download venha da região mais próxima
C) Um volume Hyperdisk ML com os pesos, anexado a todas as VMs em modo leitura
D) Um Hyperdisk Balanced por VM, preenchido na inicialização a partir do bucket

## 69 (marque 1)
Um hospital deve guardar imagens por 20 anos. Após o primeiro ano, elas são consultadas menos de uma vez por ano, mas, quando pedidas por um médico, devem abrir de imediato. Qual classe do Cloud Storage usar após o primeiro ano?
A) Coldline, pois a classe Archive exige horas de restauração antes da leitura
B) Archive, pois mantém acesso em milissegundos com o menor preço de guarda
C) Standard, pois somente ela permite abrir a imagem imediatamente ao médico
D) Nearline, pois é a classe indicada para dados acessados uma vez por ano

## 70 (marque 1)
Um pipeline deve somar vendas por minuto conforme a hora em que ocorreram nas lojas. Algumas lojas ficam sem conexão e enviam eventos com até 30 minutos de atraso, que devem corrigir os totais já calculados. Qual serviço de processamento usar?
A) Cloud Run functions, somando em memória as vendas recebidas a cada minuto
B) Dataflow, com janelas por tempo do evento e tolerância a dados atrasados
C) Uma assinatura do Pub/Sub que grava cada evento diretamente no BigQuery
D) Um job do BigQuery Data Transfer Service programado para cada minuto

## 71 (marque 1)
Uma empresa tem 200 jobs Apache Spark em um cluster Hadoop local. Quer executá-los no Google Cloud com o mínimo de mudança no código, sem administrar o cluster permanentemente e pagando só durante os jobs. O que propor?
A) Managed Service for Apache Spark, com os dados movidos do HDFS para o Cloud Storage
B) Dataflow, com os 200 jobs convertidos para pipelines do Apache Beam em Java ou Python
C) VMs permanentes com Hadoop instalado, reproduzindo o cluster local e o seu HDFS
D) BigQuery, com toda a lógica dos jobs reescrita em consultas e procedimentos SQL

## 72 (marque 1)
Eventos de cliques já chegam ao Pub/Sub no formato final e devem ser gravados no BigQuery sem nenhuma transformação. A equipe quer o menor número de componentes possível. O que projetar?
A) Um pipeline contínuo do Dataflow entre o tópico e a tabela
B) Um serviço no Cloud Run que recebe por push e insere na tabela
C) Um job agendado que lê o tópico e carrega arquivos a cada hora
D) Uma assinatura do BigQuery no próprio tópico do Pub/Sub

## 73 (marque 1)
A equipe de BI usa BigQuery e a de ciência de dados usa Spark de código aberto. As duas devem consultar as mesmas tabelas, em formato aberto, em um bucket da empresa e sem duplicar dados. O que propor?
A) Um Hyperdisk com arquivos Parquet, anexado às VMs do Spark e também ao BigQuery
B) Um banco Cloud SQL central, com as duas equipes conectadas a réplicas de leitura
C) Tabelas nativas do BigQuery, exportadas toda noite em CSV para um bucket do Spark
D) Tabelas Apache Iceberg gerenciadas pelo BigQuery, armazenadas no Cloud Storage

## 74 (marque 1)
Uma empresa quer orquestrar contêineres Linux e também contêineres Windows Server com uma aplicação .NET Framework antiga, na mesma plataforma, com a API do Kubernetes. Qual plataforma atende?
A) Cloud Run functions, com o .NET Framework empacotado em cada função
B) GKE no modo Autopilot, com uma classe de computação para cada sistema
C) Cloud Run, com um serviço para cada sistema operacional do contêiner
D) GKE no modo Standard, com um pool de nós Linux e outro Windows Server

## 75 (marque 1)
Sempre que uma foto chega a um bucket, é preciso gerar uma miniatura. O código tem 40 linhas, leva dois segundos e roda algumas centenas de vezes por dia. A equipe não quer criar imagens de contêiner. Qual opção de computação usar?
A) Um cluster GKE Autopilot com um Deployment que vigia o bucket
B) Uma VM E2 pequena com um script que lista o bucket a cada minuto
C) Um job do Cloud Run iniciado pelo Cloud Scheduler toda madrugada
D) Uma função do Cloud Run acionada pelo evento de criação do objeto

## 76 (marque 2)
Um arquiteto avalia quais cargas de uma empresa podem usar VMs spot para reduzir custo. Quais delas são candidatas adequadas? Escolha duas.
A) Testes de integração de código, que podem ser executados outra vez se falharem
B) Simulação dividida em tarefas curtas e independentes, que podem ser refeitas
C) Banco de dados principal da loja, com gravações contínuas durante todo o dia
D) Atendimento por voz em tempo real, com SLA contratual de 99,95% para os clientes
E) Servidor de licenças único, do qual dependem todos os engenheiros da empresa

## 77 (marque 1)
Uma aplicação legada em Linux usa 6 vCPUs e 44 GB de memória, de forma estável. O tipo predefinido mais próximo que comporta a memória tem 8 vCPUs e 64 GB, com sobra cara nos dois recursos. Como dimensionar melhor?
A) Tipo predefinido da série C4 com 8 vCPUs, mais desconto por compromisso
B) Tipo com núcleo compartilhado da série E2, com expansão temporária de CPU
C) Tipo da família otimizada para memória, com a menor configuração disponível
D) Tipo de máquina personalizado da série N4, com 6 vCPUs e 44 GB de memória

## 78 (marque 1)
Uma empresa opera centenas de microsserviços em Java e Go, com código próprio e imagens recompiláveis. Quer melhor relação entre preço e desempenho em Compute Engine e GKE, sem perder a capacidade de resposta. Que opção avaliar primeiro?
A) Máquinas com processador Arm Axion, como a série C4A, com imagens multiarquitetura
B) Máquinas com GPU da série G2, para acelerar o processamento das requisições
C) Máquinas da série Z3, com SSD local de alta densidade para cada microsserviço
D) Máquinas da série M4, com memória ampliada para acomodar mais serviços por nó

## 79 (marque 2)
Um centro de pesquisa fará simulações de dinâmica de fluidos com MPI em centenas de núcleos. Os processos trocam mensagens o tempo todo, e a latência entre VMs limita o desempenho. Quais escolhas atendem? Escolha duas.
A) VMs com núcleo compartilhado e expansão temporária de CPU
B) Política de posicionamento compacto para as VMs do cluster
C) Balanceador de carga interno entre todos os processos do MPI
D) VMs da série H4D, voltada a computação de alto desempenho
E) Política de posicionamento distribuído em várias zonas

## 80 (marque 2)
Uma plataforma de cursos guardará vídeos de até 10 GB e um catálogo com autores, turmas, matrículas e notas, muito relacionados entre si e consultados com junções. O volume do catálogo é de 50 GB, em uma só região. Quais armazenamentos combinar? Escolha duas.
A) Cloud SQL para o catálogo e as matrículas
B) Bigtable para o catálogo e as matrículas
C) Cloud Storage para os arquivos de vídeo
D) Cloud SQL para os arquivos de vídeo
E) Spanner multirregional para o catálogo

## 81 (marque 1)
Uma empresa vai avaliar 700 servidores locais antes de migrar. O arquiteto precisa de inventário automático, dimensionamento sugerido no Google Cloud e estimativa do custo total de propriedade para apresentar à diretoria. O que usar?
A) Cloud Asset Inventory, com exportação dos ativos para o BigQuery
B) Migrate to Virtual Machines, com replicação dos 700 servidores
C) Calculadora de preços, preenchida à mão com os dados de cada equipe
D) Google Cloud Migration Center, com varredura do ambiente local

## 82 (marque 1)
No plano de migração, três aplicações em ondas diferentes usam o mesmo banco local com milhares de consultas pequenas por minuto. A latência até a nuvem é de 25 ms. Que ajuste reduz o risco de lentidão?
A) Migrar as três aplicações e o banco na mesma onda, como um só grupo
B) Migrar primeiro o banco e deixar as três aplicações para o fim do projeto
C) Manter as ondas e dobrar a banda do enlace entre o data center e a nuvem
D) Migrar uma aplicação por onda e o banco na última, para diluir o risco

## 83 (marque 1)
A equipe nunca migrou nada para a nuvem e precisa escolher a primeira carga entre quatro candidatas. O objetivo é aprender e gerar confiança com pouco risco. Qual é a melhor escolha?
A) Um servidor de testes esquecido, sem usuários nem dono identificado
B) O ERP, que se integra a trinta sistemas e exige parada nacional
C) Um portal interno relevante, com poucas dependências e dono engajado
D) O sistema de faturamento, que concentra a maior parte da receita

## 84 (marque 1)
Uma empresa precisa enviar 100 TB ao Cloud Storage em no máximo 20 dias. O enlace é de 1 Gbps e cerca de 80% dele pode ser usado pela transferência. O que o arquiteto deve registrar no plano?
A) A transferência pela rede é inviável, pois levaria perto de 93 dias
B) A transferência exige o Transfer Appliance em qualquer volume acima de 10 TB
C) A transferência pela rede é viável, com duração próxima de 12 dias
D) A transferência pela rede leva perto de 28 horas e dispensa planejamento

## 85 (marque 1)
Uma empresa tem licenças do SQL Server por núcleo com Software Assurance ativo e migrará o banco para VMs do Compute Engine. Quer aproveitar o que já pagou, sem contratar hardware dedicado. O que registrar no plano de licenças?
A) Usar as imagens do Google com SQL Server incluído e abandonar as licenças atuais
B) Levar as licenças pela mobilidade de licenças da Microsoft para VMs comuns
C) Contratar nós de locatário único, obrigatórios para qualquer produto da Microsoft
D) Migrar sem tratar de licenças, porque o preço da VM já inclui todos os aplicativos

## 86 (marque 1)
Um PostgreSQL local de 2 TB será migrado para o Cloud SQL. A loja aceita poucos minutos de parada. A equipe quer um serviço gerenciado e sem reescrever o banco. Como planejar a migração?
A) Migração contínua no Database Migration Service, com promoção quando o atraso zerar
B) Migração única no Database Migration Service, com a loja no ar durante a carga
C) Exportação com `pg_dump` no início da madrugada e importação no destino até de manhã
D) Cópia dos arquivos de dados do PostgreSQL para o disco da instância do Cloud SQL

## 87 (marque 1)
O orçamento de uma migração de nove meses considera só o custo final na nuvem. O contrato de suporte do data center renova por um ano no quinto mês, e os sistemas rodarão em paralelo por algumas semanas. O que o arquiteto deve ajustar no plano?
A) Manter o orçamento e tratar as despesas extras como imprevistos do projeto
B) Incluir o custo do período duplicado e negociar a renovação conforme as ondas
C) Eliminar a execução em paralelo de todos os sistemas para não pagar dois ambientes
D) Cancelar o suporte do data center no primeiro mês e usar a verba na nuvem

## 88 (marque 1)
Uma empresa tem licenças de um software cobradas por núcleo físico, cujo contrato exige hardware dedicado. Ela quer reaproveitá-las no Google Cloud e manter baixo o número de servidores físicos usados ao longo do tempo. O que planejar?
A) Nós de locatário único, com política de manutenção que limite a troca de servidores
B) VMs comuns em uma política de posicionamento compacto na mesma zona da região
C) Cluster GKE Autopilot, com o software em contêiner e afinidade entre os pods
D) VMs comuns com plataforma mínima de CPU definida e desconto por compromisso de três anos

## 89 (marque 1)
O contrato do data center termina em quatro meses. Há 400 VMs VMware com IPs fixos em código, e a equipe domina vSphere, vCenter e NSX. Não há tempo para adaptar aplicações. Que destino planejar?
A) Cloud Run, com as 400 VMs convertidas em serviços sem estado gerenciados
B) Compute Engine, com troca de IP e ajuste do código em cada uma das VMs
C) Google Cloud VMware Engine, estendendo a rede local durante a transição
D) GKE, com cada aplicação dividida em contêineres antes do fim do contrato

## 90 (marque 1)
Um sistema de controle de acesso roda em duas VMs Linux locais. O fornecedor fechou, não há código-fonte e o aluguel dos servidores termina em seis semanas. A substituição está prevista para o próximo ano. Que estratégia de migração adotar agora?
A) Rehospedar as VMs no Compute Engine, sem alterações, até a substituição
B) Refatorar o sistema para usar serviços gerenciados e bancos nativos da nuvem
C) Desativar o sistema já e retomar a função quando chegar o substituto
D) Reconstruir o sistema do zero no Cloud Run antes do fim do aluguel

## 91 (marque 1)
O cronograma prevê migrar a primeira aplicação na próxima semana. Ainda não há hierarquia de projetos, conexão com o data center, padrão de identidade nem coleta de logs. O que o arquiteto deve propor?
A) Deixar que cada equipe defina rede e identidade ao migrar a própria aplicação
B) Montar antes uma zona de destino mínima, com identidade, rede, hierarquia e logs
C) Adiar todas as migrações até concluir a automação completa de toda a plataforma
D) Migrar já para um projeto provisório e criar a estrutura depois da última onda

## 92 (marque 2)
A virada de um sistema de pedidos para a nuvem ocorrerá em um domingo. O plano descreve apenas os passos de ida. Que itens faltam para permitir um retorno seguro ao ambiente antigo? Escolha duas.
A) Aumento do TTL do DNS para 48 horas antes da virada para reduzir consultas
B) Forma de levar de volta ao banco antigo os pedidos gravados após a virada
C) Critérios objetivos e horário limite para decidir entre seguir e voltar
D) Lista dos benefícios da nuvem para apresentar às áreas no dia da mudança
E) Exclusão do ambiente antigo logo após a virada, para reduzir o custo mensal

## 93 (marque 1)
O mainframe de um banco ficará no data center por mais três anos. Os novos canais no Google Cloud farão milhões de consultas de saldo por dia, e o mainframe cobra por processamento e já está no limite. Como integrar os dois mundos?
A) Manter na nuvem uma cópia de leitura atualizada por captura de mudanças
B) Fazer cada canal consultar o mainframe em tempo real pelo Interconnect
C) Copiar todos os saldos à noite e exibir o mesmo valor durante o dia seguinte
D) Permitir que os canais gravem na cópia e corrigir as diferenças no fim do mês

## 94 (marque 1)
Um sistema de um fornecedor só é homologado para Oracle em Exadata. A empresa quer desativar o data center e manter esse banco com baixa latência para as aplicações que irão ao Google Cloud. O que planejar?
A) Oracle instalado em VMs do Compute Engine com Hyperdisk
B) AlloyDB, com conversão do PL/SQL feita pela própria empresa
C) Oracle Database@Google Cloud, com Exadata Database Service
D) Exadata mantido no local atual, com acesso por HA VPN

## 95 (marque 1)
Depois de migrada, uma aplicação recebeu queixas de lentidão, mas ninguém sabe dizer se ela está pior que antes. Que atividade deveria constar do plano de migração para responder a essa dúvida?
A) Medir a linha de base de desempenho na origem e repetir o mesmo teste no destino
B) Coletar opiniões dos usuários em uma pesquisa enviada um mês depois da virada
C) Verificar se as VMs do destino iniciam e respondem a ping após a migração
D) Dimensionar o destino com o dobro de CPU e de memória dos servidores de origem

## 96 (marque 1)
Um motor que calcula juros de 2 milhões de contratos será migrado com novo banco e nova versão do sistema operacional. Um erro de centavos gera multa. Que tipo de teste dá mais segurança antes de desligar o antigo?
A) Teste de carga com contratos fictícios, medindo o tempo total do cálculo
B) Execução em paralelo com as mesmas entradas, comparando os resultados
C) Teste de recuperação em outra zona, com restauração do último backup
D) Verificação manual de dez contratos escolhidos pela equipe de negócio

## 97 (marque 1)
Um ano após migrar 80 servidores sem alterações, a empresa ainda gasta muito tempo com patches, backups e versões de bancos em VMs. A diretoria adotou o princípio "nuvem em primeiro lugar". Qual é a próxima melhoria mais coerente?
A) Trocar todas as VMs por modelos maiores para alongar o ciclo de atualização
B) Reescrever as 80 cargas como microsserviços em um único projeto simultâneo
C) Contratar mais administradores para executar patches e backups nas VMs atuais
D) Passar os bancos para serviços gerenciados, começando pelos de maior esforço

## 98 (marque 1)
Uma rede de farmácias atualiza o estoque entre lojas com arquivos noturnos. Ela planeja lançar retirada em loja em uma hora, o que exige estoque atual, sem trocar de uma vez os sistemas das 900 lojas. Como evoluir a arquitetura?
A) Publicar eventos de venda e estoque em paralelo aos arquivos e migrar lojas por ondas
B) Aumentar a frequência do arquivo noturno para duas vezes por dia em todas as lojas
C) Pedir às lojas que confirmem por telefone cada pedido até a troca dos sistemas
D) Substituir os sistemas das 900 lojas em um fim de semana, antes de lançar o serviço

## 99 (marque 1)
Uma empresa integrou um modelo Gemini a cinco aplicações, cada uma com o nome da versão no código. A cada aposentadoria de versão, a troca vira um projeto e a qualidade muda sem aviso. Como preparar a solução para o futuro?
A) Isolar o modelo em uma camada configurável e avaliar cada versão com testes fixos
B) Permanecer na versão atual e pedir ao provedor que ela nunca seja aposentada
C) Manter cada aplicação em uma versão diferente para diluir o impacto da troca
D) Trocar todas as aplicações para a versão mais nova no dia em que for lançada

## 100 (marque 2)
Uma empresa em crescimento por aquisições espera incorporar sistemas que rodam em outras nuvens nos próximos anos. Que decisões de hoje facilitam essa evolução sem abrir mão dos serviços do Google Cloud? Escolha duas.
A) Permitir que sistemas adquiridos leiam direto os bancos de produção
B) Empacotar as aplicações em contêineres e usar APIs e padrões abertos
C) Manter desde já uma cópia ativa de cada sistema em três provedores
D) Usar apenas recursos que existam de forma idêntica em todas as nuvens
E) Integrar os sistemas por APIs e eventos com contratos versionados