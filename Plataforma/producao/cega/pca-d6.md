## 1 (marque 1)
Uma loja virtual roda em GKE atrás de um balanceador de aplicativo global. A equipe mede a saúde do serviço pelo uso médio de CPU dos nós, que fica em 45% mesmo quando os clientes veem erros 502. Qual indicador (SLI) deve ser adotado?
A) O uso médio de CPU dos pods, com um limite mais baixo
B) A proporção de respostas 200 contada nos logs de cada pod
C) O número de reinicializações dos contêineres por hora
D) A proporção de requisições bem-sucedidas medida no balanceador

## 2 (marque 1)
Uma empresa de pagamentos promete em contrato 99,9% de disponibilidade mensal, com crédito ao cliente em caso de descumprimento. A arquiteta precisa definir o objetivo interno (SLO) que guiará a operação. Qual é a melhor escolha?
A) Um SLO igual ao contrato, para que as metas não divirjam
B) Um SLO um pouco mais rígido que o contrato, como 99,95%
C) Um SLO mais brando, como 99,5%, para reduzir os plantões da equipe
D) Um SLO de 100%, porque pagamentos são críticos para os clientes

## 3 (marque 1)
Um serviço tem SLO de 99,9% de requisições bem-sucedidas em 30 dias. Nas últimas horas, a taxa de erros se mantém estável em 1%, com tráfego constante. Se nada mudar e o orçamento estava intacto, em quanto tempo ele se esgota?
A) Cerca de 30 dias
B) Cerca de 7 horas
C) Cerca de 10 dias
D) Cerca de 3 dias

## 4 (marque 1)
O orçamento de erro trimestral de uma plataforma de reservas acabou na sexta semana, após lançamentos seguidos com falhas. O time de produto quer manter o ritmo de novidades, e o de operações quer parar tudo. O que a arquiteta deve ter estabelecido previamente para resolver esse impasse?
A) Uma regra em que o time de operações pode vetar qualquer lançamento a seu critério
B) Uma reunião extraordinária da diretoria para decidir cada lançamento até o fim do trimestre
C) Uma política de orçamento de erro acordada, que prioriza confiabilidade quando ele acaba
D) Um ajuste automático do SLO para baixo sempre que o orçamento terminar

## 5 (marque 2)
Uma equipe quer alertas baseados em SLO que detectem tanto panes graves quanto degradações lentas, sem acionar o plantão por oscilações curtas. Quais duas políticas de alerta deve criar? Escolha duas.
A) Queima rápida: janela de 24 horas e limite de 1 vez, com acionamento imediato
B) Queima lenta: janela de cerca de 24 horas e limite baixo, como 2 vezes
C) Erro isolado: qualquer resposta 5xx abre um incidente para o plantão
D) Queima rápida: janela de cerca de 1 hora e limite alto, como 10 vezes
E) Fim do período: aviso quando o orçamento chegar a zero no último dia

## 6 (marque 1)
O plantão de uma plataforma de streaming recebe 200 alertas por noite, quase todos de CPU ou disco que se normalizam sozinhos. Na última pane real, o aviso passou despercebido. Como reformular a estratégia?
A) Reunir os 200 alertas em um único e-mail diário enviado pela manhã
B) Elevar todos os limites de CPU e disco para 99%
C) Dobrar o número de pessoas no plantão, para que todos os alertas possam ser lidos a tempo
D) Acionar o plantão só por sintomas que afetam o usuário e exigem ação; o resto vai para painéis

## 7 (marque 1)
Durante manutenções planejadas de duas horas, as políticas de alerta de um conjunto de VMs geram dezenas de notificações. A equipe costuma desativá-las à mão e já esqueceu de reativá-las. Qual é a solução com menor esforço?
A) Criar uma pausa (snooze) das políticas afetadas para a janela da manutenção
B) Aumentar em definitivo o período de avaliação dos alertas para duas horas
C) Apagar as políticas e recriá-las com o Terraform ao fim de cada manutenção
D) Remover os canais de notificação e adicioná-los novamente depois

## 8 (marque 1)
Uma holding com 300 projetos precisa que a equipe de operações pesquise os logs de todos em um só lugar, inclusive de projetos criados no futuro, sem configurar cada um. O que deve ser implantado?
A) Uma exportação manual mensal para planilhas
B) O papel de visualizador de logs na organização, com consultas feitas projeto por projeto
C) Um coletor em cada projeto, criado por script, enviando a um bucket de logs do próprio projeto
D) Um coletor agregado na organização, com projetos filhos, enviando a um bucket de logs central

## 9 (marque 1)
O custo do Cloud Logging de um sistema dobrou. A análise mostra que 80% do volume vem de registros de acesso bem-sucedidos do balanceador, nunca consultados. Os registros de erro são essenciais. Como reduzir o custo sem perder o que importa?
A) Criar no coletor `_Default` um filtro que exclua a maior parte dos acessos bem-sucedidos
B) Reduzir a retenção do bucket `_Default` de 30 dias para um dia, mantendo todo o volume
C) Exportar tudo para o BigQuery, sem alterar o coletor `_Default`
D) Desativar os registros do balanceador

## 10 (marque 1)
Engenheiros precisam responder a perguntas como "quais dez clientes tiveram mais erros por hora nesta semana", cruzando e agregando registros já guardados no Cloud Logging. Querem usar SQL e não manter outra cópia dos dados. O que recomendar?
A) Criar um coletor para o BigQuery e consultar as tabelas exportadas
B) Atualizar o bucket de logs para usar a análise com SQL (Log Analytics)
C) Usar a linguagem de consulta no Explorador de registros
D) Baixar os registros com a CLI e processá-los em planilhas locais

## 11 (marque 1)
Um sistema legado, que não pode ser alterado, grava a frase `FALHA_CONCILIACAO` em seus logs, já enviados ao Cloud Logging. A operação quer um gráfico dessas falhas por filial e um alerta quando passarem de 20 em 10 minutos. Qual é o caminho mais simples?
A) Uma métrica de contador com base em registros, com rótulo de filial, e um alerta sobre ela
B) Uma função que lê os logs a cada minuto e grava uma métrica personalizada no Monitoring
C) Um alerta com base em registros, que notifica quando a frase aparece
D) Instrumentar o sistema com OpenTelemetry para emitir a métrica

## 12 (marque 1)
Uma aplicação em VMs do Compute Engine com Linux cai por falta de memória, mas o Cloud Monitoring só mostra CPU, rede e disco. A equipe também quer coletar os logs do Nginx. O que fazer com o menor esforço?
A) Instalar o Agente de operações (Ops Agent) e ativar o receptor do Nginx
B) Trocar o tipo de máquina por um com mais memória e manter as métricas atuais
C) Instalar os agentes legados de monitoramento e de registros
D) Ativar os registros de fluxo da VPC

## 13 (marque 1)
Uma empresa separa desenvolvimento, homologação e produção em nove projetos. O centro de operações quer painéis e alertas que combinem métricas dos nove, sem mover recursos nem copiar dados. O que configurar?
A) Uma exportação das métricas dos nove projetos para um bucket do Cloud Storage
B) Uma VPC compartilhada entre os nove projetos, com um projeto de host central
C) Um único projeto com todos os recursos, separados por rótulos de ambiente
D) Um projeto de monitoramento cujo escopo de métricas inclua os nove projetos

## 14 (marque 1)
Uma empresa opera 40 clusters GKE com métricas e painéis no formato Prometheus. Os servidores Prometheus de cada cluster perdem dados e exigem manutenção, e não há consulta global. Ela quer preservar os exportadores e as consultas PromQL. Qual é a melhor opção?
A) Centralizar a coleta em um único servidor Prometheus em uma VM grande
B) Adotar o Google Cloud Managed Service para Prometheus, com coleta gerenciada
C) Aumentar o disco e a memória de cada servidor Prometheus existente
D) Reescrever as métricas das aplicações com a API do Cloud Monitoring e refazer os painéis

## 15 (marque 1)
Durante investigações, engenheiros veem um rastro lento no Cloud Trace, mas gastam muito tempo procurando os registros daquela mesma requisição entre 12 serviços. Os logs são texto livre. O que deve mudar?
A) Emitir logs estruturados em JSON com o identificador do rastro no campo próprio
B) Elevar o nível de log de todos os serviços para DEBUG
C) Gravar em todos os serviços o horário com precisão de microssegundos
D) Enviar os logs de cada serviço para um bucket separado, com nome do serviço e da versão

## 16 (marque 1)
Um serviço em Go usa o triplo de CPU do previsto em produção, e o problema não se reproduz em testes. A equipe quer saber quais funções consomem CPU, com impacto mínimo nos usuários. Qual ferramenta usar?
A) Cloud Profiler em produção
B) Um depurador remoto que pausa o processo em cada função suspeita do serviço
C) Error Reporting
D) Cloud Trace com amostragem de 100%

## 17 (marque 2)
Uma empresa compara duas famílias de máquinas para um serviço de cálculo de preços. Um engenheiro rodou cada opção uma vez, em horários diferentes, com dados sintéticos mínimos, e a diferença foi de 4%. Quais duas mudanças tornam o benchmark confiável para a decisão? Escolha duas.
A) Medir somente o melhor resultado obtido por cada máquina
B) Escolher a máquina que teve a maior frequência de CPU na ficha técnica
C) Rodar cada opção com uma versão diferente do software
D) Repetir as execuções várias vezes e analisar a variação dos resultados
E) Usar uma carga representativa da produção em condições iguais

## 18 (marque 1)
A página inicial de um portal responde bem ao teste de disponibilidade, mas ontem os clientes passaram uma hora sem conseguir fazer login e adicionar itens ao carrinho. Como detectar esse tipo de falha antes dos clientes?
A) Um monitor sintético que percorra login e carrinho periodicamente
B) Verificações de tempo de atividade da página inicial em mais regiões
C) Uma verificação de tempo de atividade a cada minuto, em vez de cinco
D) Um alerta de uso de memória nos servidores de login

## 19 (marque 1)
Um serviço interno só é acessível por um balanceador de carga interno, sem IP externo. A equipe quer verificar periodicamente, pelo Cloud Monitoring, se ele responde, sem expô-lo à internet. O que usar?
A) Um acesso manual diário a partir de uma VM
B) Um alerta de ausência de tráfego no balanceador
C) Uma verificação pública, com firewall aberto só aos IPs dos verificadores
D) Uma verificação de tempo de atividade privada, por meio da rede VPC

## 20 (marque 1)
Uma rotina noturna grava uma métrica personalizada ao terminar com sucesso. Na semana passada ela deixou de rodar por três noites, e ninguém soube, pois o alerta só avaliava valores de erro. Qual condição de alerta corrige a lacuna?
A) Limite maior que zero na métrica de erros
B) Ausência da métrica por um período definido
C) Previsão de que a métrica passará de um limite
D) Limite de uso de CPU na máquina que executa a rotina

## 21 (marque 1)
Logo após cada lançamento, a equipe de suporte procura nos logs exceções que não existiam antes. São milhares de linhas repetidas. Qual serviço agrupa as exceções e avisa quando surge uma nova, sem código adicional para agrupar?
A) Cloud Audit Logs
B) Error Reporting
C) Cloud Profiler
D) Cloud Trace

## 22 (marque 1)
O painel de uma API de cotações mostra latência média de 120 ms, dentro da meta de 200 ms, mas grandes clientes reclamam de respostas de vários segundos. O que a arquiteta deve mudar no monitoramento?
A) Descartar as requisições mais lentas, por serem casos atípicos
B) Acompanhar percentis altos, como p95 e p99, a partir da distribuição
C) Reduzir a meta de latência média de 200 ms para 100 ms
D) Calcular a média em janelas de um dia, para suavizar os picos

## 23 (marque 2)
Quando um alerta chega de madrugada, o plantonista não sabe o que ele significa nem por onde começar, e avisos leves chegam pelo mesmo telefone que os críticos. Quais duas ações melhoram as políticas de alerta? Escolha duas.
A) Incluir na documentação da política o impacto, os primeiros passos e o link do runbook
B) Definir a gravidade e usar canais diferentes para urgências e avisos
C) Encerrar os incidentes automaticamente depois de cinco minutos
D) Retirar o nome do serviço da mensagem, para deixá-la mais curta
E) Enviar todos os alertas a todos os canais, para garantir a leitura

## 24 (marque 1)
Duas vezes neste ano, o autoescalonamento de uma varejista parou porque o projeto atingiu a cota regional de CPUs. A equipe só percebeu com a loja lenta. Qual ação evita a repetição do problema?
A) Aumentar o número máximo de instâncias no autoescalonador do grupo gerenciado de produção
B) Usar VMs Spot, que não são afetadas por cotas regionais
C) Alertar quando o uso da cota passar de um percentual e pedir aumento antes dos picos
D) Trocar o autoescalonamento por um conjunto fixo de máquinas

## 25 (marque 1)
Uma API em produção ficou instável, e a equipe perdeu 40 minutos investigando o próprio código até saber que havia um incidente no Cloud SQL naquela região. Como receber avisos de eventos do Google Cloud que afetam os projetos da empresa?
A) Pedir ao plantonista que consulte o painel público de status a cada hora
B) Configurar alertas no Personalized Service Health para os projetos
C) Criar uma verificação de tempo de atividade para o console do Google Cloud
D) Ativar os registros de acesso a dados do Cloud SQL

## 26 (marque 1)
Uma equipe entrega em GKE pelo Cloud Deploy e quer enviar cada versão a 10% do tráfego, rodar testes automáticos nessa fase e só avançar se passarem. O que configurar no pipeline de entrega?
A) Dois pipelines independentes, um para 10% dos nós e outro para o restante
B) Estratégia padrão, com testes executados após atingir todos os usuários
C) Exigência de aprovação no destino, com testes feitos manualmente por um gerente
D) Estratégia canário com fase de 10% e verificação da implantação

## 27 (marque 1)
No Cloud Deploy, lançamentos para produção às vezes falham de madrugada por erros passageiros, e outras vezes por defeito da versão. A equipe quer nova tentativa automática e, se a falha persistir, retorno à última versão boa, sem intervenção. O que usar?
A) Um alerta que acorde o plantonista para executar o rollback
B) Uma automação de reparo do lançamento, com repetição e reversão
C) Uma automação de promoção para o próximo destino
D) Um segundo pipeline que reimplante a versão anterior todas as noites

## 28 (marque 1)
A cada atualização de um Deployment no GKE, parte dos usuários recebe erros por cerca de 40 segundos. Os contêineres novos levam esse tempo para carregar o cache, mas recebem tráfego assim que iniciam. Qual é a correção?
A) Configurar uma sonda de atividade que falhe até o cache estar carregado
B) Aumentar o número de réplicas do Deployment, mantendo as sondas atuais
C) Configurar uma sonda de prontidão que só passe com o cache carregado
D) Aumentar o `maxUnavailable` para acelerar a troca dos pods

## 29 (marque 1)
Uma equipe reescreveu o motor de cálculo de frete, um serviço HTTP só de leitura em grupos gerenciados de VMs atrás de um balanceador de aplicativo global. Quer observar a versão nova com o tráfego real de produção, sem que nenhum cliente receba respostas dela. O que usar?
A) Troca azul-verde fora do horário de pico, com retorno rápido
B) Lançamento canário com 1% das requisições na versão nova
C) Espelhamento de requisições para o back-end da versão nova
D) Teste A/B direcionado por cabeçalho a um grupo de clientes

## 30 (marque 2)
Uma varejista usa GKE e quer versões já amadurecidas, atualizações só de madrugada e nenhuma mudança de versão secundária nas semanas da Black Friday. Quais duas configurações atendem? Escolha duas.
A) Remover as permissões da conta de serviço do GKE em novembro
B) Reduzir o cluster a uma única zona durante o período crítico
C) Inscrever o cluster no canal Rapid e atualizar manualmente em novembro
D) Criar uma exclusão de manutenção para o período da Black Friday
E) Inscrever o cluster no canal de lançamento Stable e definir uma janela de manutenção noturna

## 31 (marque 1)
Um pool de nós do GKE hospeda cargas sensíveis. Na atualização, a equipe quer manter os nós antigos por algumas horas, observar as cargas nos novos e poder voltar rapidamente, aceitando pagar pelos dois conjuntos nesse período. Qual estratégia escolher?
A) Atualização por surto com `maxSurge=0` e `maxUnavailable=1`
B) Atualização azul-verde do pool de nós, com tempo de observação
C) Atualização por surto com `maxSurge=1` e `maxUnavailable=0`
D) Recriação do cluster inteiro na nova versão durante a madrugada, com novo endereço

## 32 (marque 1)
Uma aplicação em um grupo gerenciado regional de 40 VMs precisa receber uma nova imagem. A equipe quer validá-la em 10% das instâncias, com tráfego real, antes de atualizar o resto. Qual é a forma mais simples?
A) Entrar por SSH em quatro VMs e instalar a nova versão manualmente
B) Criar um grupo novo com 40 VMs e mudar o DNS
C) Iniciar uma atualização canário no grupo, com o novo modelo em 10% do tamanho
D) Trocar o modelo do grupo e aplicar uma atualização gradual completa

## 33 (marque 1)
Antes de expor clientes a uma nova revisão no Cloud Run, os testadores querem acessá-la no ambiente de produção, por um endereço próprio, enquanto todo o tráfego segue na revisão atual. Como implantar?
A) Implantar normalmente e reverter se os testadores encontrarem problemas
B) Implantar com `--no-traffic` e uma tag, e testar pela URL da tag
C) Implantar em outro projeto, com outro banco
D) Implantar com divisão de 50% do tráfego entre as revisões

## 34 (marque 1)
Uma equipe vai renomear uma coluna de um banco usado por um serviço com lançamento canário. Durante horas, as versões antiga e nova do código rodarão juntas, e a reversão tem de continuar possível. Como conduzir a mudança de esquema?
A) Renomear a coluna logo antes do canário, para que a versão nova a encontre pronta
B) Parar o serviço, renomear a coluna e lançar a versão nova de uma só vez para todos
C) Criar a coluna nova, gravar nas duas, migrar os dados e só depois remover a antiga
D) Renomear a coluna assim que o canário chegar a 50% do tráfego

## 35 (marque 1)
Uma empresa opera frotas de clusters GKE de teste, homologação e produção. Quer que cada versão do GKE seja atualizada automaticamente nessa ordem, com alguns dias de observação entre as etapas. Qual recurso atende com o menor esforço?
A) O mesmo canal e a mesma janela de manutenção para todos os clusters
B) Um pipeline do Cloud Deploy com um destino por cluster
C) Atualizações desativadas, com comandos manuais em cada cluster
D) Sequenciamento de lançamentos do GKE, com tempo de observação

## 36 (marque 1)
Um grupo gerenciado de VMs usa a mesma verificação de integridade no balanceador e na autorrecuperação, com intervalo curto. Em picos de carga, VMs lentas são recriadas em massa e a pane aumenta. Como ajustar?
A) Usar na autorrecuperação uma verificação separada e mais tolerante
B) Desativar a autorrecuperação e recriar as VMs à mão
C) Reduzir o atraso inicial da autorrecuperação para agir mais rápido
D) Tornar a verificação do balanceador mais tolerante e manter a da autorrecuperação

## 37 (marque 1)
Um banco terá cargas críticas no Google Cloud e exige primeira resposta em até 15 minutos para incidentes de prioridade P1, a qualquer hora, além de um gerente técnico de contas. Qual plano do Customer Care atende?
A) Premium Support
B) Enhanced Support
C) Basic Support
D) Standard Support

## 38 (marque 2)
A produção de uma empresa está fora do ar por suspeita de falha em um serviço gerenciado, e um engenheiro vai abrir um chamado no Customer Care. Quais duas atitudes aceleram o atendimento? Escolha duas.
A) Informar projeto, recursos, região, horário com fuso e mensagens de erro exatas
B) Enviar a chave da conta de serviço, para que o suporte acesse o ambiente
C) Descrever o caso apenas como urgente e aguardar que peçam os detalhes
D) Escolher a prioridade conforme o impacto real e manter alguém disponível para responder
E) Abrir um chamado por engenheiro, para aumentar a chance de resposta

## 39 (marque 1)
Em uma pane grave, oito pessoas entram na mesma chamada, todas investigam e ninguém informa a diretoria. Duas aplicam correções conflitantes. O que deve ser adotado para os próximos incidentes?
A) Limite de duas pessoas por chamada, escolhidas por ordem de chegada
B) Papéis definidos: comando, operações e comunicação, com um único responsável por coordenar
C) Autorização para que cada engenheiro aplique de imediato a correção que julgar melhor
D) Decisões por votação entre todos os presentes antes de cada alteração

## 40 (marque 1)
Uma equipe pequena leva horas correlacionando métricas, logs e mudanças recentes ao diagnosticar falhas no Google Cloud. Quer ajuda para levantar hipóteses de causa, mantendo a decisão com os engenheiros. O que recomendar?
A) Os testes de conectividade do Network Intelligence Center
B) As recomendações de dimensionamento do Active Assist
C) As investigações do Gemini Cloud Assist
D) Um chatbot com acesso de escrita que aplique correções sozinho

## 41 (marque 1)
A equipe de operação gasta 60% do tempo reiniciando um serviço que vaza conexões, sempre com os mesmos três comandos. O número de clientes vai dobrar. Qual abordagem segue as práticas de SRE?
A) Documentar melhor os três comandos e treinar mais pessoas para executá-los
B) Contratar operadores na mesma proporção do crescimento de clientes
C) Automatizar a mitigação e reservar tempo de engenharia para corrigir o vazamento
D) Reiniciar o serviço menos vezes, para liberar o tempo da equipe

## 42 (marque 1)
Times de desenvolvimento entregam serviços à equipe de SRE sem alertas, runbooks nem estimativa de capacidade, e o plantão sofre. O que deve ser exigido antes de a SRE assumir o suporte de um serviço?
A) Uma revisão de prontidão para produção com critérios acordados
B) Uma apresentação da arquitetura feita pelo time na semana do lançamento
C) Um relatório de cobertura de testes de unidade acima de 90%
D) Um período de um ano sem nenhum incidente registrado no serviço

## 43 (marque 1)
O SLO de um aplicativo de entregas está em 99,97%, acima da meta, mas as reclamações de pedidos travados aumentam. A análise mostra que o SLI conta como sucesso toda resposta HTTP 200, inclusive as que trazem erro no corpo. O que fazer?
A) Trocar o SLI pelo uso de CPU dos servidores de pedidos
B) Subir a meta do SLO para 99,99%, mantendo o mesmo indicador
C) Redefinir o SLI para contar como bom só o pedido concluído corretamente
D) Manter o SLO, já que a meta está sendo cumprida, e reforçar o atendimento

## 44 (marque 2)
Uma fintech fará seu primeiro experimento de engenharia do caos em produção. Quais duas práticas são essenciais para fazê-lo com responsabilidade? Escolha duas.
A) Começar com alcance pequeno e um critério de interrupção imediata
B) Fazer o experimento em segredo, sem avisar o plantão nem os responsáveis
C) Formular uma hipótese sobre o comportamento normal e medir se ela se mantém
D) Desligar o monitoramento, para que os alertas não atrapalhem
E) Provocar a maior falha possível logo no início, para ganhar tempo

## 45 (marque 1)
Uma equipe com Cloud Service Mesh quer verificar se o serviço de pedidos continua funcional quando o serviço de recomendações fica lento, sem alterar o código e afetando apenas parte das requisições. Como testar?
A) Injetar atraso por regra de roteamento da malha em um percentual das chamadas
B) Apagar o serviço de recomendações em produção por alguns minutos
C) Reduzir a uma réplica o serviço de recomendações e gerar tráfego até ele ficar lento
D) Incluir uma pausa no código de recomendações e lançar uma versão especial

## 46 (marque 1)
Um sistema roda em um grupo gerenciado regional distribuído por três zonas, com uso normal de 80% da CPU em todas as VMs. A diretoria pergunta se ele suporta a perda de uma zona. O que a arquiteta deve responder e fazer?
A) Que falta folga; aumentar a capacidade e simular a perda de uma zona
B) Que não suporta; é obrigatório migrar o sistema para duas regiões
C) Que suporta; o autoescalonamento cria VMs a tempo de cobrir a perda
D) Que suporta; a distribuição por três zonas garante a continuidade

## 47 (marque 1)
Uma empresa contratou especialistas para um teste de invasão em sua aplicação no Google Cloud. O gerente quer saber o que é necessário em relação ao Google. Qual orientação está correta?
A) Não é preciso avisar o Google, desde que o teste atinja só os próprios projetos e siga as políticas de uso
B) O teste pode incluir a infraestrutura do Google e projetos de outros clientes, pois a rede é compartilhada
C) É preciso pedir autorização ao Google com 30 dias de antecedência e informar os IPs de origem do teste
D) O teste de invasão é proibido no Google Cloud, e só o provedor pode avaliar a segurança

## 48 (marque 1)
Um serviço passa em testes de carga de 20 minutos, mas em produção fica lento após três dias e só melhora ao ser reiniciado. Que teste teria revelado o problema antes do lançamento?
A) Teste de pico, com aumento súbito de usuários por poucos minutos
B) Teste de resistência, com carga normal por período prolongado
C) Teste de unidade com cobertura completa das funções
D) Teste de estresse, com carga crescente até o limite do serviço

## 49 (marque 1)
Após uma pane de dois minutos em uma API interna, o volume de chamadas ficou cinco vezes maior que o normal, e ela não conseguiu se recuperar. Os clientes repetem imediatamente cada falha, sem limite. O que corrigir nos clientes?
A) Aumentar o tempo limite das chamadas para cinco minutos
B) Repetir as chamadas em intervalo fixo de um segundo, sem limite
C) Dobrar as chamadas de cada operação, para usar a primeira resposta que chegar
D) Usar espera exponencial com variação aleatória e limite de tentativas

## 50 (marque 2)
Uma arquiteta avalia a operação de uma empresa pelo pilar de excelência operacional do Well-Architected Framework do Google Cloud. Quais duas práticas estão alinhadas aos princípios desse pilar? Escolha duas.
A) Definir SLOs, monitorar e planejar capacidade antes de o serviço entrar em operação
B) Acumular alterações em um grande lançamento anual, para reduzir a frequência de risco
C) Automatizar mudanças e lançá-las em etapas pequenas e reversíveis
D) Dimensionar todos os recursos pelo pico histórico, sem revisão posterior
E) Manter as lições dos incidentes restritas à equipe que os atendeu