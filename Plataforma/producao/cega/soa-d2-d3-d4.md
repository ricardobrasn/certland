## 1 (marque 1)
Uma API sem estado roda em um grupo do Auto Scaling. O tráfego varia sem padrão ao longo do dia, e a equipe quer manter a CPU média perto de 50% sem criar nem ajustar alarmes. Qual política deve ser configurada?
A) Rastreamento de destino com a CPU média do grupo em 50%
B) Ação programada que aumenta a capacidade desejada a cada hora cheia
C) Escalabilidade simples com alarme de CPU
D) Escalabilidade em etapas com faixas de CPU acima e abaixo de 50%

## 2 (marque 1)
Um portal de ingressos abre vendas toda sexta-feira às 10h, e o acesso cresce vinte vezes em um minuto. As instâncias levam seis minutos para ficar prontas, e a política por CPU sempre reage tarde. Qual é a correção mais simples?
A) Criar uma ação programada que eleve a capacidade mínima antes das 10h
B) Diminuir o período de tolerância da verificação de integridade do grupo
C) Trocar o tipo das instâncias por um maior e manter a mesma política
D) Reduzir o alvo de CPU da política de rastreamento de 60% para 40%

## 3 (marque 1)
Um sistema tem ciclos diários de carga que se repetem, mas a intensidade muda a cada semana. A aplicação demora para inicializar. A equipe quer a capacidade pronta antes de cada subida, sem revisar agendas manualmente. O que deve usar no grupo do Auto Scaling?
A) Uma política em etapas com o alarme em um período de dez segundos
B) Ações programadas com a capacidade calculada sobre a semana anterior
C) Uma política preditiva mantida em modo somente de previsão
D) Uma política de escalabilidade preditiva em modo de previsão e escala

## 4 (marque 1)
Instâncias em um grupo do Auto Scaling processam mensagens do SQS. Cada mensagem leva cerca de 2 segundos e o acordo é iniciar o processamento em até 5 minutos. A CPU permanece baixa mesmo com a fila cheia. Qual métrica deve guiar a escalabilidade?
A) O acúmulo de mensagens por instância em serviço no grupo
B) A média de `CPUUtilization` com um alvo muito mais baixo
C) O total de `ApproximateNumberOfMessagesVisible` como alvo de rastreamento
D) O valor de `NumberOfMessagesSent`, que mede a chegada à fila

## 5 (marque 1)
As instâncias de um grupo do Auto Scaling levam doze minutos para instalar bibliotecas e carregar dados. Os picos são imprevisíveis. A empresa quer resposta em menos tempo sem pagar por instâncias em execução ociosas. O que o CloudOps deve configurar?
A) Uma capacidade mínima dobrada durante os sete dias da semana
B) Um warm pool com instâncias pré-inicializadas em estado parado
C) Uma política preditiva baseada nas últimas duas semanas
D) Um período de aquecimento padrão de doze minutos para o grupo inteiro

## 6 (marque 1)
Ao reduzir a capacidade, um grupo do Auto Scaling encerra instâncias antes que os logs locais sejam copiados para o S3. A cópia leva até quatro minutos. O que garante a cópia com menos mudança?
A) Um lifecycle hook de encerramento que aguarde a conclusão da cópia
B) Um atraso de cancelamento de registro de quatro minutos no target group
C) Um lifecycle hook de lançamento com tempo limite de quatro minutos
D) Proteção contra redução de capacidade ativada em todas as instâncias

## 7 (marque 1)
Um grupo do Auto Scaling usa a verificação de integridade do ELB. Desde a última versão, as instâncias demoram cinco minutos para responder e são encerradas e substituídas em ciclo, sem nunca entrar em serviço. O que resolve?
A) Aumentar a capacidade máxima do grupo para compensar as perdas
B) Aumentar o período de tolerância da verificação de integridade
C) Suspender o processo `AZRebalance` até a versão estabilizar
D) Mudar a política de encerramento para `OldestInstance`

## 8 (marque 1)
Em cada pico, um grupo com rastreamento de destino lança mais instâncias do que precisa e depois remove o excesso. Instâncias novas passam três minutos com CPU alta durante a preparação, e essa CPU entra na média. Qual ajuste corrige o comportamento?
A) Definir o aquecimento padrão de instâncias em três minutos
B) Desativar a redução de capacidade na política de rastreamento
C) Ativar o monitoramento detalhado para ter métricas por minuto
D) Aumentar o período de espera padrão do grupo para três minutos

## 9 (marque 1)
Instâncias de um grupo do Auto Scaling executam tarefas de renderização de até uma hora. Reduções de capacidade estão interrompendo tarefas em andamento, mas as instâncias ociosas devem continuar sendo removidas. O que a aplicação deve fazer?
A) Ativar a proteção contra encerramento do EC2 em todas as instâncias
B) Trocar a política de encerramento do grupo para `NewestInstance`
C) Ligar a proteção contra redução na própria instância enquanto houver tarefa
D) Suspender o processo `Terminate` do grupo de forma permanente

## 10 (marque 1)
Um grupo do Auto Scaling tem capacidade desejada 6, mas só 4 instâncias em execução há horas. O histórico não mostra nenhuma tentativa nova de lançamento nem erro. Na véspera, um colega fez uma manutenção no grupo. Qual é a causa mais provável?
A) A conta atingiu a cota de vCPUs para esse tipo de instância
B) O processo `Launch` do grupo ficou suspenso após a manutenção
C) A capacidade máxima do grupo foi reduzida para quatro instâncias
D) O tipo de instância está sem capacidade nas zonas do grupo

## 11 (marque 1)
Durante um pico, o alarme da política de rastreamento está em `ALARM`, a CPU média está em 90% e o grupo do Auto Scaling não adiciona instâncias. Não há atividades com falha nem processos suspensos. O que verificar primeiro?
A) Se a política de encerramento está definida como `Default`
B) Se o grupo está com a proteção contra redução de capacidade ativada
C) Se a verificação de integridade usa o tipo EC2 em vez de ELB
D) Se a capacidade desejada já é igual à capacidade máxima do grupo

## 12 (marque 2)
Um serviço tolera interrupções, mas precisa manter sempre quatro instâncias que não sejam retomadas pela AWS. A capacidade adicional deve ter o menor custo e baixa chance de interrupção. Quais configurações atendem no grupo do Auto Scaling? Escolha duas.
A) A alocação `lowest-price` com apenas um pool de Spot configurado
B) Uma base sob demanda de quatro instâncias, com o restante em Spot
C) Quatro instâncias Spot com proteção contra redução de capacidade
D) Um único tipo de instância Spot em uma única zona de disponibilidade
E) Vários tipos de instância com a alocação `price-capacity-optimized`

## 13 (marque 1)
Uma instância de um grupo do Auto Scaling apresenta erros intermitentes. O CloudOps precisa investigá-la por uma hora, sem que receba tráfego e sem que o grupo a encerre, e depois devolvê-la ao serviço. O que deve fazer?
A) Colocar a instância em `Standby` e retirá-la desse estado no final
B) Marcar a instância como `Unhealthy` com a CLI durante a análise
C) Cancelar o registro da instância diretamente no target group
D) Parar a instância e criar uma AMI para analisar em outra conta

## 14 (marque 1)
Um serviço do Amazon ECS em instâncias EC2 aumenta o número desejado de tarefas nos picos, mas as novas tarefas ficam em `PENDING` ou nem são alocadas por falta de CPU no cluster. O que faz as instâncias acompanharem as tarefas?
A) Um período de tolerância maior na verificação de integridade do serviço
B) Uma estratégia de alocação `spread` por zona de disponibilidade
C) Um provedor de capacidade ligado ao grupo, com escala gerenciada
D) Um alvo de CPU menor na escalabilidade automática do serviço

## 15 (marque 1)
Uma função Lambda atende um painel usado das 8h às 18h. Os primeiros acessos da manhã sofrem com inicializações a frio de sete segundos. O negócio quer latência estável no expediente, sem pagar por capacidade preparada à noite. O que configurar?
A) Um tempo limite maior na função e novas tentativas automáticas no painel
B) Simultaneidade reservada igual ao pico de acessos simultâneos esperado
C) Simultaneidade provisionada com ações programadas no Application Auto Scaling
D) Simultaneidade provisionada fixa, com o valor do pico, o dia inteiro

## 16 (marque 1)
Relatórios pesados disparados à tarde deixam lenta a instância RDS para PostgreSQL que atende o sistema de vendas. Os relatórios aceitam dados com alguns segundos de atraso. Qual mudança alivia a instância principal com pouco esforço?
A) Ativar o escalonamento automático de armazenamento com um limite maior
B) Restaurar um snapshot a cada manhã e apontar os relatórios para a cópia
C) Ativar Multi-AZ na instância e apontar os relatórios para a instância em espera
D) Criar uma réplica de leitura e apontar os relatórios para o endpoint dela

## 17 (marque 1)
Um cluster Aurora MySQL tem duas réplicas. No fechamento do mês, as leituras triplicam por algumas horas em dias que variam. A equipe quer réplicas adicionais só quando necessário e sem mudar a aplicação, que já usa o endpoint de leitura. O que configurar?
A) Aurora Auto Scaling com alvo na CPU média das réplicas
B) Uma ação programada mensal que crie mais réplicas no primeiro dia útil
C) Um endpoint personalizado que contenha a instância gravadora e as réplicas
D) O escalonamento automático de armazenamento do volume do cluster

## 18 (marque 1)
Um banco Aurora PostgreSQL de homologação recebe carga irregular: fica quase parado por horas e depois exige muita CPU por alguns minutos. A equipe troca a classe da instância à mão e sofre interrupções. Qual opção ajusta a capacidade sem essa intervenção?
A) Usar instâncias Aurora Serverless v2 com limites mínimo e máximo de ACUs
B) Agendar a troca de classe da instância com o EventBridge Scheduler
C) Adicionar réplicas ao cluster com uma política do Aurora Auto Scaling
D) Usar uma instância provisionada da maior classe que o banco já precisou

## 19 (marque 1)
Uma instância RDS para MySQL parou na madrugada com status `storage-full`. O crescimento dos dados é difícil de prever, e a equipe quer evitar que isso se repita com o mínimo de operação. O que fazer?
A) Ativar o escalonamento automático de armazenamento com um limite máximo
B) Reduzir a retenção dos backups automáticos para liberar espaço em disco
C) Criar uma réplica de leitura para dividir o volume de dados gravado
D) Mudar a classe da instância para uma com mais memória e mais vCPUs

## 20 (marque 1)
Uma instância RDS tem escalonamento automático de armazenamento ativo, com bastante folga até o limite máximo. Durante uma grande importação, o disco cresceu uma vez e, uma hora depois, encheu de novo sem novo aumento. Qual é a explicação mais provável?
A) O aumento precisa de uma reinicialização para ficar disponível
B) A otimização de armazenamento da mudança anterior ainda não terminou
C) O recurso permite um único aumento durante toda a vida da instância
D) O recurso só aumenta o disco dentro da janela de manutenção semanal

## 21 (marque 1)
Uma empresa lançará um aplicativo com uma tabela nova do DynamoDB. Ninguém sabe estimar o volume de acessos, que pode ir de quase zero a milhares por segundo. A equipe não quer administrar capacidade. Qual configuração é a mais indicada?
A) Modo provisionado com valores fixos altos
B) Modo de capacidade sob demanda na tabela
C) Modo provisionado com ajuste automático e máximo baixo
D) Modo provisionado com capacidade reservada de um ano

## 22 (marque 1)
Uma tabela do DynamoDB em modo provisionado tem ajuste automático com alvo de 70%. Todo dia às 20h uma rotina curta multiplica as gravações por dez e recebe `ProvisionedThroughputExceededException` nos primeiros minutos. O restante do dia é estável. O que resolve com menor custo?
A) Um alvo de 20% no ajuste automático ao longo de todo o dia
B) Uma ação programada que aumente a capacidade mínima antes das 20h
C) Uma nova tentativa sem espera entre as gravações da rotina
D) Um cluster do DynamoDB Accelerator na frente da tabela existente

## 23 (marque 1)
Gravações em uma tabela provisionada do DynamoDB são limitadas, embora a tabela use só 40% da capacidade de escrita. A tabela tem um índice secundário global com capacidade de escrita bem menor. O que o CloudOps deve fazer?
A) Aumentar a capacidade de leitura da tabela base e a do índice
B) Aumentar a capacidade de escrita da tabela e manter a do índice
C) Ativar leituras fortemente consistentes nas consultas ao índice
D) Aumentar a capacidade de escrita do índice secundário global

## 24 (marque 1)
Um catálogo no DynamoDB recebe milhões de leituras repetidas dos mesmos itens, com consistência eventual. O negócio exige resposta em microssegundos, e a equipe quer alterar o mínimo de código da aplicação, que já usa a API do DynamoDB. O que adotar?
A) Um índice secundário global para o catálogo
B) Um cluster do DynamoDB Accelerator, o DAX
C) Um cluster do ElastiCache para Valkey
D) Uma réplica da tabela em outra Região

## 25 (marque 2)
Uma loja usa ElastiCache com carregamento sob demanda: a aplicação só grava no cache quando não encontra o item. Clientes reclamam que mudanças de preço demoram muito para aparecer. Quais medidas reduzem os dados desatualizados? Escolha duas.
A) Atualizar o cache na mesma operação que grava o preço no banco
B) Ativar o Multi-AZ com failover automático no grupo de replicação
C) Definir um tempo de vida curto para as chaves de preço
D) Aumentar a quantidade de réplicas de cada fragmento do cluster
E) Trocar o tipo dos nós por outro com mais memória disponível

## 26 (marque 1)
Um grupo de replicação do ElastiCache para Redis OSS com um só fragmento atingiu o limite de CPU do nó primário por causa das gravações. Os dados cabem na memória. É preciso ampliar a capacidade de escrita com o cluster no ar. Qual é a solução?
A) Usar o modo de cluster e distribuir as chaves em mais fragmentos
B) Diminuir o tempo de vida das chaves gravadas pela aplicação
C) Adicionar réplicas de leitura ao fragmento que já existe hoje
D) Ativar os backups automáticos diários do grupo de replicação

## 27 (marque 1)
Um cluster do ElastiCache mostra `Evictions` em alta constante, `DatabaseMemoryUsagePercentage` perto de 100% e queda na taxa de acertos. A CPU está baixa. As chaves já têm tempo de vida adequado. Qual ação ataca a causa?
A) Reduzir o número de conexões simultâneas abertas pela aplicação
B) Aumentar a memória disponível com nós maiores ou mais fragmentos
C) Desativar a remoção com a política `noeviction` no grupo de parâmetros
D) Adicionar réplicas de leitura para cada fragmento do cluster atual

## 28 (marque 1)
Um site atrás do ALB guarda as sessões na memória de cada instância. Quando o grupo do Auto Scaling reduz a capacidade, usuários perdem o carrinho. O que permite escalar nos dois sentidos sem perder as sessões?
A) Ativar sessões persistentes por cookie no target group
B) Guardar as sessões em um cache externo no ElastiCache
C) Copiar as sessões para o volume EBS raiz de cada instância
D) Aumentar para uma hora o atraso de cancelamento de registro

## 29 (marque 1)
Um site com conteúdo quase todo igual para todos usa o CloudFront, mas a taxa de acertos é de 8% e a origem escala sem parar. A política de cache inclui todos os cookies e todas as query strings, inclusive parâmetros de campanha. O que fazer?
A) Aumentar o número máximo de instâncias do grupo na origem
B) Aumentar o TTL máximo e manter a mesma chave de cache
C) Invalidar todos os caminhos da distribuição a cada hora
D) Incluir na chave de cache só os valores que mudam a resposta

## 30 (marque 1)
Funções Lambda abrem milhares de conexões curtas em uma instância RDS para MySQL durante os picos. O banco recusa conexões com CPU moderada. É preciso absorver os picos sem aumentar a instância. O que usar?
A) Uma implantação Multi-AZ para dividir conexões entre as zonas
B) Uma réplica de leitura para receber metade das conexões
C) O RDS Proxy entre as funções e a instância do banco
D) A simultaneidade provisionada em todas as funções do sistema

## 31 (marque 1)
Depois que a página inicial passou a redirecionar para `/login`, todos os destinos de um target group do ALB ficaram não íntegros com a mensagem `Health checks failed with these codes: [302]`. A aplicação responde normalmente. Qual é a correção adequada?
A) Reduzir o limite de falhas para que os destinos se recuperem mais rápido
B) Ativar sessões persistentes no target group para manter o login do usuário
C) Aumentar o tempo limite da verificação para tolerar o redirecionamento
D) Apontar a verificação para um caminho que responda com o código 200

## 32 (marque 1)
Instâncias novas em um target group do ALB aparecem como não íntegras com o motivo `Target.Timeout`. De dentro da instância, `curl http://localhost:8080/saude` responde 200 em poucos milissegundos. Qual é a causa mais provável?
A) O grupo de segurança das instâncias não aceita a porta 8080 vinda do ALB
B) O atraso de cancelamento de registro do target group está muito curto
C) O certificado do listener HTTPS do balanceador já está vencido
D) O caminho da verificação de integridade não existe na aplicação

## 33 (marque 1)
Em cada redução de capacidade, usuários atrás de um ALB veem erros em downloads que duram até oito minutos. O atraso de cancelamento de registro está no valor padrão. O que ajustar no target group?
A) Aumentar o intervalo da verificação de integridade para dez minutos
B) Elevar o atraso de cancelamento de registro para cerca de 600 segundos
C) Reduzir o atraso de cancelamento de registro para zero segundo
D) Ativar o início lento com duração de 600 segundos no target group

## 34 (marque 1)
Um Network Load Balancer tem um destino na zona A e nove na zona B. O destino da zona A está sobrecarregado e os demais, ociosos. O DNS reparte os clientes igualmente entre as zonas. Qual ação distribui a carga por igual entre os dez destinos?
A) Trocar o protocolo da verificação de integridade de TCP para HTTP
B) Ativar o balanceamento entre zonas, desligado por padrão no NLB
C) Ativar sessões persistentes por IP de origem no target group
D) Desabilitar a sub-rede da zona B na configuração do balanceador

## 35 (marque 1)
O ALB marca uma instância como não íntegra porque a aplicação travou, mas o grupo do Auto Scaling não a substitui. A instância passa nas verificações de status do EC2. O que corrige isso?
A) Ativar a recuperação automática simplificada na instância com defeito
B) Ativar no grupo as verificações de integridade do Elastic Load Balancing
C) Diminuir o limite de falhas da verificação no target group do ALB
D) Criar um alarme de CPU que acione a política de escalabilidade do grupo

## 36 (marque 1)
Um cache auxiliar ficou fora do ar por dois minutos. A verificação do ALB usa um caminho que testa também esse cache, e todas as instâncias foram marcadas como não íntegras e substituídas. A aplicação funciona sem o cache. O que evita novas substituições em massa?
A) Usar uma verificação que avalie só o que a própria instância precisa para responder
B) Aumentar a capacidade mínima do grupo para compensar as instâncias perdidas
C) Diminuir o intervalo da verificação para detectar mais cedo a volta do cache
D) Trocar a verificação por um teste TCP na porta 22 das instâncias da aplicação

## 37 (marque 1)
Um target group do ALB usa intervalo de verificação de 30 segundos e exige 5 falhas seguidas para marcar um destino como não íntegro. Quando uma instância trava, usuários recebem erros por mais de dois minutos. O objetivo é retirá-la do tráfego em cerca de 20 segundos. O que ajustar?
A) O limite de sucessos para 2, mantendo o intervalo de 30 segundos
B) O período de tolerância do grupo do Auto Scaling para 20 segundos
C) O intervalo para 10 segundos e o limite de falhas para 2
D) O atraso de cancelamento de registro para 20 segundos

## 38 (marque 1)
Todos os destinos de um target group do ALB estão não íntegros, mas o ALB continua encaminhando requisições a eles, e algumas são atendidas. O analista acha que é um defeito. Qual é a explicação?
A) O ALB ignora a verificação enquanto houver sessões persistentes ativas
B) Sem nenhum destino íntegro, o ALB envia o tráfego a todos os registrados
C) O ALB só respeita a verificação quando o balanceamento entre zonas está ativo
D) O ALB mantém o último estado íntegro em cache pelo TTL do registro de DNS

## 39 (marque 1)
Um serviço atrás de um NLB usa verificação TCP na porta 443. Um processo travou, a porta seguiu aberta e o NLB continuou enviando clientes a ele, que recebiam erro 500. Como fazer o NLB detectar esse tipo de falha?
A) Reduzir o intervalo da verificação TCP de trinta para dez segundos
B) Mudar a verificação de integridade para HTTPS em um caminho da aplicação
C) Ativar o encerramento de conexões ao cancelar o registro do destino
D) Ativar a preservação do IP do cliente no target group do balanceador

## 40 (marque 1)
Instâncias Java recém-adicionadas a um target group passam na verificação de integridade, mas respondem devagar no primeiro minuto porque os caches internos estão vazios. O ALB manda logo a cota cheia de requisições a elas. O que configurar?
A) As sessões persistentes por duração, com validade de 60 segundos
B) O início lento do target group, com duração de cerca de 60 segundos
C) O tempo ocioso do balanceador com o valor de 60 segundos
D) O atraso de cancelamento de registro com duração de 60 segundos

## 41 (marque 1)
Um site principal roda atrás de um ALB, e uma página estática de contingência está em um site no S3. O DNS deve apontar para a contingência só quando o ALB não tiver destinos íntegros, sem criar uma verificação separada para o ALB. Como configurar o Route 53?
A) Registros de latência apontando para o ALB e para o site no S3
B) Registros simples com os dois endereços no mesmo nome de domínio
C) Registros ponderados com peso 100 para o ALB e peso 0 para a contingência
D) Registros de failover com alias e avaliação da integridade do alvo no primário

## 42 (marque 1)
Um failover do Route 53 precisa observar um servidor que só tem IP privado em uma VPC. Uma verificação de endpoint comum criada para ele falha sempre. O que o CloudOps deve usar sem expor o servidor à internet?
A) Uma verificação comum após liberar os IPs do Route 53 no grupo de segurança
B) Uma verificação calculada que tenha o servidor privado como item filho
C) Uma verificação de endpoint privado, com origem de verificação criada na VPC
D) Uma verificação de endpoint comum, com o nome de DNS privado do servidor

## 43 (marque 1)
Uma aplicação tem cinco servidores web com verificações próprias no Route 53. O failover para outra Região só deve ocorrer quando menos de três servidores estiverem íntegros. Qual recurso atende a essa regra?
A) Um registro de resposta múltipla com as cinco verificações associadas
B) Uma verificação com correspondência de texto na página inicial
C) Uma verificação de endpoint com o limite de falhas igual a três
D) Uma verificação calculada que exija ao menos três filhas íntegras

## 44 (marque 1)
As verificações do Route 53 para um endpoint público passaram a falhar logo após o endurecimento das regras de firewall. Os usuários do escritório ainda acessam o site. Qual é a correção mais restrita?
A) Liberar a entrada na porta do site para os verificadores do Route 53
B) Liberar a entrada na porta do site para qualquer endereço da internet
C) Aumentar o intervalo da verificação de dez para trinta segundos
D) Trocar a verificação para HTTPS e ativar o envio do nome por SNI

## 45 (marque 1)
Um registro de failover do Route 53 muda para o secundário poucos minutos depois da falha, mas muitos clientes continuam tentando o endereço antigo por uma hora. O registro não é alias. O que reduz esse atraso?
A) Diminuir o TTL do registro para 60 segundos antes de precisar do failover
B) Diminuir o limite de falhas da verificação de três para uma tentativa
C) Criar uma segunda verificação para o endereço secundário
D) Aumentar o peso do registro secundário na zona hospedada

## 46 (marque 1)
Uma verificação HTTP do Route 53 continua íntegra quando o banco cai, porque a aplicação devolve código 200 com uma página que diz "Serviço indisponível". A equipe não pode alterar o código da aplicação agora. O que fazer?
A) Usar correspondência de texto para exigir um trecho que só existe na página normal
B) Aumentar o número de Regiões de onde partem os testes da verificação
C) Inverter o estado da verificação para tratar o código 200 como uma falha
D) Trocar o tipo da verificação de HTTP para TCP na mesma porta do site

## 47 (marque 1)
Uma empresa precisa que o banco RDS para Oracle continue disponível se uma zona de disponibilidade falhar, com troca automática e sem perda de transações confirmadas. Não há necessidade de escalar leituras. O que usar?
A) Uma réplica de leitura em outra zona da mesma Região
B) Uma implantação Multi-AZ com instância em espera
C) Backups automáticos com a retenção máxima de 35 dias
D) Snapshots do banco a cada hora copiados entre zonas

## 48 (marque 1)
Uma aplicação usa RDS para MySQL. O negócio quer alta disponibilidade entre zonas com failover mais rápido que o de uma instância em espera tradicional e quer que as cópias também atendam leituras. Sem trocar de serviço, qual implantação atende?
A) Instância em zona única, com duas réplicas de leitura na mesma zona
B) Cluster de banco de dados Multi-AZ, com um gravador e dois leitores
C) Instância em zona única, com backups replicados para outra Região
D) Instância Multi-AZ, com uma instância em espera em outra zona

## 49 (marque 1)
Antes de ir para produção, a equipe precisa provar que a aplicação se reconecta quando uma instância RDS Multi-AZ troca de zona. Como provocar essa troca de modo controlado?
A) Mudar o grupo de segurança para bloquear temporariamente a aplicação
B) Excluir a instância principal para o RDS promover a instância em espera
C) Parar temporariamente a instância e iniciá-la outra vez em seguida
D) Reiniciar a instância escolhendo a opção de reinicialização com failover

## 50 (marque 1)
Após um failover do RDS Multi-AZ concluído em um minuto, uma aplicação Java só voltou a gravar quando foi reiniciada, uma hora depois. Ela usa o endpoint correto do banco. O que causou o problema?
A) O endpoint do RDS foi trocado por outro nome durante o failover
B) As credenciais do usuário mestre foram redefinidas após a troca
C) A JVM guardou em cache o IP antigo do endpoint por tempo demais
D) A nova instância principal ficou somente leitura até o fim dos backups

## 51 (marque 1)
Uma aplicação crítica precisa de seis instâncias para suportar o pico e roda em três zonas de disponibilidade. Ela deve aguentar a perda de uma zona inteira no pico sem esperar novos lançamentos. Qual é o menor número de instâncias em execução que atende, com distribuição igual?
A) Nove instâncias, com três em cada zona de disponibilidade
B) Sete instâncias, com o Auto Scaling repondo as que faltarem
C) Seis instâncias, com duas em cada zona de disponibilidade
D) Doze instâncias, com quatro em cada zona de disponibilidade

## 52 (marque 1)
A zona A teve uma falha parcial, e a única instância de um sistema parou. O operador lançou outra na zona B, mas não consegue anexar a ela o volume EBS de dados, que segue íntegro na zona A. Como levar os dados atuais para a instância nova?
A) Modificar o volume com o comando `modify-volume` para mudar a zona
B) Ativar o Multi-Attach no volume e anexá-lo às duas instâncias
C) Criar um snapshot do volume e, a partir dele, um volume na zona B
D) Forçar a desanexação do volume e anexá-lo à instância da zona B

## 53 (marque 2)
Um grupo de replicação do ElastiCache para Valkey guarda sessões em um único nó na zona A. A empresa quer que a falha desse nó ou da zona seja resolvida sem intervenção. O que configurar? Escolha duas.
A) Ao menos uma réplica em outra zona de disponibilidade
B) Um tipo de nó maior para reduzir o risco de falha do primário
C) O Multi-AZ com failover automático no grupo de replicação
D) Um backup automático diário com retenção de sete dias
E) Um segundo fragmento na mesma zona para dividir as chaves

## 54 (marque 1)
Um ALB distribui tráfego entre três zonas. Instâncias da zona B estão com alta latência por um problema parcial, mas ainda passam na verificação de integridade. O operador quer retirar a zona B do tráfego por duas horas e voltar atrás com facilidade. O que usar?
A) Um zonal shift do Application Recovery Controller, com expiração definida
B) A exclusão da sub-rede da zona B na configuração do balanceador
C) Um limite de falhas menor na verificação de integridade do target group
D) Uma regra de listener que devolva erro 503 aos clientes da zona B

## 55 (marque 1)
Um sistema legado só pode ter uma instância ativa por vez. Os arquivos ficam no Amazon EFS Regional. A empresa quer que a instância seja recriada sozinha em outra zona se a atual falhar, com o menor custo. Qual configuração atende?
A) Um grupo do Auto Scaling com mínimo 2 e máximo 2, em duas zonas
B) Um grupo de posicionamento do tipo spread com uma instância em uma zona
C) Uma instância com recuperação automática simplificada ativada na zona atual
D) Um grupo do Auto Scaling com mínimo e máximo 1 e sub-redes em duas zonas

## 56 (marque 1)
Um cluster Aurora tem uma réplica grande e outra pequena, usada só em relatórios. Em um failover recente, a pequena virou a gravadora e não aguentou a carga. Como garantir que a réplica grande seja a escolhida?
A) Criar um endpoint personalizado que contenha só a réplica maior
B) Colocar a réplica maior na mesma zona da instância gravadora atual
C) Dar à réplica grande a camada de prioridade mais alta, a `tier-0`
D) Remover a réplica menor do endpoint de leitura usado pela aplicação

## 57 (marque 1)
Sete servidores EC2 de um sistema de licenças fazem o papel um do outro. A empresa quer que uma falha de hardware atinja no máximo um deles, usando duas zonas de disponibilidade. Qual recurso atende?
A) Um host dedicado com os sete servidores do sistema
B) Um grupo de posicionamento do tipo spread
C) Um grupo de posicionamento do tipo cluster
D) Um grupo de posicionamento do tipo partition com uma partição

## 58 (marque 1)
Um servidor de arquivos do Windows em uma única instância EC2 atende todos os departamentos por SMB. A empresa quer continuidade se uma zona falhar, com integração ao Active Directory e sem administrar cluster. O que recomendar?
A) Dois servidores EC2 com replicação de arquivos feita pela equipe
B) Um FSx para Windows File Server com implantação Multi-AZ
C) Um FSx para Windows File Server com implantação Single-AZ 2
D) Um sistema Amazon EFS Regional montado pelos computadores Windows

## 59 (marque 1)
Instâncias em três zonas montam um sistema Amazon EFS Regional usando o único ponto de montagem, que fica na zona A. Uma falha da zona A deixou todas sem os arquivos. Qual correção elimina essa dependência?
A) Converter o sistema de arquivos para a classe EFS One Zone na zona B
B) Montar o sistema em todas as instâncias pelo IP do ponto de montagem atual
C) Criar um ponto de montagem em cada zona e montar pelo nome de DNS do EFS
D) Aumentar a taxa de transferência provisionada do sistema de arquivos

## 60 (marque 2)
Um cluster Aurora PostgreSQL tem só a instância gravadora, e a aplicação se conecta pelo endpoint dessa instância. Na última falha, a gravação ficou parada por vários minutos até a instância ser recriada. Quais mudanças permitem retomar a gravação bem mais rápido e sem reconfigurar a aplicação a cada falha? Escolha duas.
A) Conectar a aplicação pelo endpoint de leitura para gravar e consultar
B) Adicionar uma réplica do Aurora em outra zona de disponibilidade
C) Aumentar para 35 dias a retenção dos backups automáticos do cluster
D) Copiar o volume do cluster para uma segunda zona com um script diário
E) Conectar a aplicação pelo endpoint do cluster, e não pelo da instância

## 61 (marque 1)
Uma empresa faz backup de volumes EBS, bancos RDS, tabelas DynamoDB e sistemas EFS com scripts diferentes, e recursos novos costumam ficar de fora. Ela quer uma única política diária que inclua sozinha todo recurso marcado como crítico. O que implementar?
A) Um plano do AWS Backup com seleção de recursos por tag
B) Uma política do Data Lifecycle Manager com destino por tag
C) Uma função Lambda diária que chame a API de backup de cada serviço
D) Um plano do AWS Backup com a lista de ARNs dos recursos atuais

## 62 (marque 1)
Uma organização com 70 contas no AWS Organizations quer aplicar o mesmo plano de backup a todas as contas de uma OU, inclusive às que entrarem depois, sem que os administradores locais possam alterá-lo. O que usar?
A) Uma política de controle de serviço que exija backups na OU
B) Uma política de backup do AWS Organizations ligada à OU
C) Um cofre central compartilhado por política com as 70 contas
D) Um plano exportado em JSON e importado em cada conta da OU

## 63 (marque 1)
Uma equipe só precisa de snapshots dos volumes EBS a cada seis horas, com retenção das últimas 28 cópias e replicação para outra Região. Não quer custo de serviço adicional nem scripts. Qual opção é a mais direta?
A) Uma política de snapshots do Data Lifecycle Manager
B) Uma política de ciclo de vida do S3 sobre os snapshots
C) Uma regra do EventBridge que chame `CreateSnapshot`
D) Uma regra de retenção da Lixeira para snapshots do EBS

## 64 (marque 1)
Um órgão regulador exige que os backups fiquem retidos por sete anos e que ninguém, nem o usuário raiz, possa apagá-los ou encurtar a retenção. Os backups já ficam em um cofre do AWS Backup. O que configurar?
A) O Vault Lock em modo de conformidade, com retenção mínima de sete anos
B) Uma chave do KMS exclusiva do cofre, com rotação automática anual
C) Uma política de acesso no cofre que negue `backup:DeleteRecoveryPoint`
D) O Vault Lock em modo de governança, com retenção mínima de sete anos

## 65 (marque 2)
Para se proteger de uma conta comprometida, a empresa quer copiar backups de volumes EBS para o cofre de outra conta da mesma organização. A cópia entre contas já foi habilitada na conta de gerenciamento, mas falha. Os volumes usam a chave padrão `aws/ebs`. O que falta? Escolha duas.
A) Uma chave do KMS gerenciada pelo cliente, compartilhada com o destino
B) Uma trava de cofre em modo de conformidade no cofre de destino
C) Uma política no cofre de destino que permita `backup:CopyIntoBackupVault`
D) Uma regra de replicação do S3 entre as duas contas da organização
E) Uma conexão de peering entre as VPCs das duas contas envolvidas

## 66 (marque 1)
Um script apagou milhares de itens de uma tabela do DynamoDB às 14h10. A recuperação pontual (PITR) está ativa. A equipe precisa dos dados como estavam às 14h09. O que acontece ao usar esse recurso?
A) Os dados voltam na tabela original, que fica bloqueada até o fim
B) Os dados são restaurados em uma tabela nova, com outro nome
C) Os dados voltam ao estado do último backup sob demanda feito
D) Só os itens apagados são repostos na tabela original

## 67 (marque 2)
Uma tabela do DynamoDB em modo provisionado foi restaurada por PITR e entrou em produção no lugar da original. Dias depois, itens vencidos deixaram de ser removidos e houve limitação nos picos. Quais configurações não vieram na restauração e precisam ser refeitas? Escolha duas.
A) A chave de partição e a chave de classificação
B) Os índices secundários globais da tabela
C) Os atributos dos itens que não são chave
D) O tempo de vida dos itens, conhecido como TTL
E) As políticas de ajuste automático de capacidade

## 68 (marque 2)
Após dados corrompidos, um operador fez a restauração pontual de uma instância RDS para MySQL. A restauração terminou, mas a aplicação continua lendo dados corrompidos e não consegue se conectar à instância nova em um teste. O que deve fazer? Escolha duas.
A) Apontar a aplicação para o endpoint da instância restaurada
B) Reiniciar a instância original com failover para carregar os dados
C) Aumentar o período de retenção dos backups da instância original
D) Refazer a restauração sobre a instância original, com o mesmo nome
E) Associar à instância nova o grupo de segurança que libera a aplicação

## 69 (marque 2)
Uma instância RDS será excluída, mas a auditoria pode pedir os dados pelos próximos meses e também uma restauração para um instante qualquer da última semana. O que selecionar na exclusão? Escolha duas.
A) A retenção dos backups automáticos existentes
B) A criação de um snapshot final da instância
C) A exportação dos logs de erro para o CloudWatch Logs
D) A criação de uma réplica de leitura na mesma Região
E) A conversão da instância para Multi-AZ antes da exclusão

## 70 (marque 1)
Um cluster Aurora MySQL foi criado com backtrack de 24 horas. Há vinte minutos, um `DELETE` sem `WHERE` esvaziou uma tabela. O negócio aceita perder as gravações posteriores e quer voltar em minutos, no mesmo cluster. O que fazer?
A) Fazer o backtrack do cluster para antes do comando
B) Restaurar o cluster para um instante anterior ao comando
C) Promover uma réplica do Aurora que ainda tenha a tabela
D) Fazer o backtrack só da tabela que foi esvaziada

## 71 (marque 1)
Antes de uma migração arriscada, a equipe quer testá-la em uma cópia de um cluster Aurora de 20 TB na mesma conta. A cópia deve ficar pronta rápido, custar pouco e não afetar a produção. O que usar?
A) Um clone do cluster, que copia dados só quando são alterados
B) Um backtrack do cluster logo depois de executar o teste em produção
C) Uma restauração de snapshot em outro cluster da mesma Região
D) Uma réplica do Aurora no cluster atual, usada apenas para os testes

## 72 (marque 1)
Um banco RDS para PostgreSQL precisa poder ser restaurado em outra Região, com perda máxima de cerca de meia hora. O tempo de recuperação aceito é de várias horas, e o orçamento não comporta uma instância ligada na segunda Região. Qual opção atende?
A) Criar uma réplica de leitura do banco na segunda Região
B) Ativar a implantação Multi-AZ na instância de origem
C) Replicar os backups automáticos do RDS para a segunda Região
D) Copiar um snapshot manual por dia para a segunda Região

## 73 (marque 1)
Em um plano de recuperação, um volume EBS criado de um snapshot precisa entregar o desempenho total assim que ficar disponível. Hoje, as primeiras leituras são lentas por horas. O que elimina essa fase sem trabalho no sistema operacional?
A) Ler todos os blocos do volume com o `fio` depois de anexá-lo
B) Criar o volume com o dobro do tamanho do snapshot de origem
C) Mover o snapshot para a camada de arquivamento até o desastre
D) Ativar antes a restauração rápida de snapshots nas zonas previstas

## 74 (marque 1)
Um usuário excluiu pelo console um relatório de um bucket do S3 com versionamento ativo. O objeto sumiu da listagem. Qual é a forma mais simples de recuperá-lo?
A) Abrir um chamado para a AWS recuperar o objeto excluído
B) Restaurar o objeto com o comando `restore-object` do S3
C) Suspender o versionamento do bucket para reexibir as versões
D) Remover o marcador de exclusão que ficou como versão atual

## 75 (marque 2)
Um bucket versionado tem 2 TB em objetos atuais, mas a fatura mostra 11 TB. Há muitas regravações e envios em partes que falham. A empresa só precisa das versões antigas por 30 dias. Quais regras de ciclo de vida reduzem o custo? Escolha duas.
A) Expirar as versões atuais dos objetos após 30 dias
B) Suspender o versionamento por meio da regra de ciclo de vida
C) Mover as versões atuais para o S3 Glacier Deep Archive
D) Expirar as versões não atuais após 30 dias
E) Cancelar envios em partes incompletos após alguns dias

## 76 (marque 1)
Um sistema interno de baixa criticidade aceita ficar um dia fora do ar e perder até 24 horas de dados em um desastre regional. A diretoria quer o menor custo possível na segunda Região. Qual estratégia de recuperação adotar?
A) Backup e restauração, com cópias diárias na segunda Região
B) Warm standby, com uma versão reduzida do sistema em execução
C) Ativo/ativo, com as duas Regiões atendendo usuários
D) Pilot light, com o banco replicado e ativo na segunda Região

## 77 (marque 2)
Um bucket com 40 milhões de objetos, sem versionamento, deve passar a ter cópia em outra Região. Tanto os objetos já existentes quanto os novos precisam ser replicados pelo S3. O que é necessário? Escolha duas.
A) Criar uma regra de ciclo de vida que mova os objetos para a outra Região
B) Executar um trabalho do S3 Batch Replication para os objetos antigos
C) Ativar o S3 Transfer Acceleration no bucket de origem da replicação
D) Dar aos dois buckets o mesmo nome, em Regiões diferentes da mesma conta
E) Ativar o versionamento nos dois buckets e criar a regra de replicação

## 78 (marque 1)
Uma norma exige que os arquivos gravados em um bucket do S3 estejam na segunda Região em até 15 minutos, com métrica e aviso quando o prazo não for cumprido. A replicação entre Regiões já funciona, sem prazo definido. O que acrescentar?
A) Um ponto de acesso multirregional para os dois buckets
B) O S3 Inventory diário nos buckets de origem e destino
C) O S3 Batch Replication executado a cada 15 minutos
D) O S3 Replication Time Control na regra de replicação

## 79 (marque 1)
O AWS Backup mantém um backup contínuo de um bucket do S3. Ao simular uma restauração pontual, a equipe notou que nenhum objeto dos últimos cinco dias está disponível, embora nenhum trabalho tenha falhado. Na mesma época, alguém regravou as notificações do bucket. Qual é a causa provável?
A) O período máximo do backup contínuo do S3 é de cinco dias
B) O envio de eventos do bucket ao EventBridge foi desativado
C) O versionamento do bucket copia os objetos só uma vez por semana
D) O cofre atingiu o limite de armazenamento e descartou cópias novas

## 80 (marque 1)
Usuários de um FSx para Windows File Server abrem vários chamados por semana para recuperar arquivos sobrescritos. A empresa quer que eles mesmos recuperem versões anteriores pelo Explorador de Arquivos. O que o administrador deve configurar?
A) Versionamento do Amazon S3 no sistema de arquivos do FSx
B) Uma implantação Multi-AZ com um servidor de arquivos em espera
C) Backups automáticos diários do FSx com retenção de 90 dias
D) Cópias de sombra com uma agenda no sistema de arquivos

## 81 (marque 1)
Um sistema Amazon EFS é replicado para outra Região. A Região principal ficou indisponível, e a aplicação já subiu na segunda, mas recebe erro ao gravar no sistema de destino. O que o CloudOps deve fazer?
A) Excluir a configuração de replicação para liberar a gravação
B) Criar outra replicação, com a Região de reserva como origem
C) Restaurar um ponto do AWS Backup sobre o sistema de destino
D) Remontar o sistema de arquivos com a opção de leitura e gravação

## 82 (marque 2)
Uma empresa escolheu a estratégia pilot light para um sistema com servidores EC2 e banco Aurora. O RTO é de uma hora e o RPO, de segundos. O que deve existir na segunda Região antes do desastre? Escolha duas.
A) Somente cópias diárias dos snapshots do banco e dos volumes EBS
B) AMIs e templates prontos, com os servidores ainda desligados
C) Uma frota reduzida de servidores já atendendo parte dos usuários
D) O banco replicado continuamente e em funcionamento
E) A mesma quantidade de servidores da Região principal, em execução

## 83 (marque 1)
Um serviço de pagamentos precisa voltar em até dez minutos depois da perda de uma Região. O ambiente de reserva deve funcionar de ponta a ponta o tempo todo, mas pode ter capacidade menor até ser acionado. Qual estratégia corresponde ao requisito com o menor custo?
A) Pilot light, com a aplicação desligada até o momento do failover
B) Ativo/ativo, com capacidade total nas duas Regiões
C) Warm standby, com o ambiente reduzido e ampliado no failover
D) Backup e restauração, com infraestrutura como código e automação

## 84 (marque 1)
Um aplicativo de jogos atende usuários em três continentes com ativo/ativo. Os perfis ficam no DynamoDB, e cada Região deve ler e gravar localmente, continuando a operar se outra Região cair. O que usar para os dados?
A) Tabelas globais do DynamoDB, com réplicas nas três Regiões
B) Uma tabela por Região, com exportação diária para o Amazon S3
C) Uma tabela principal, com cópias de backup nas outras Regiões
D) Uma tabela única, com um cluster DAX em cada uma das Regiões

## 85 (marque 1)
Uma empresa tem 80 servidores físicos e virtuais no próprio data center e quer usar a AWS como local de recuperação. Exige RPO de segundos e RTO de minutos, sem manter servidores equivalentes ligados na nuvem. Qual serviço atende?
A) O AWS Backup com cópias diárias das máquinas virtuais
B) O AWS Storage Gateway em modo de volumes em cache
C) O AWS DataSync com tarefas a cada hora
D) O AWS Elastic Disaster Recovery

## 86 (marque 1)
Um Aurora Global Database opera normalmente nas duas Regiões. A empresa fará um exercício programado de troca da Região principal e exige perda zero de dados, mantendo a replicação depois. Qual operação deve usar?
A) O switchover do banco global para o cluster secundário
B) O failover do banco global permitindo perda de dados
C) A restauração do último snapshot do cluster na segunda Região
D) A remoção do cluster secundário do banco global e sua promoção

## 87 (marque 1)
A auditoria pede prova mensal de que os backups do AWS Backup realmente podem ser restaurados e quanto tempo isso leva. A equipe não quer escrever automação nem lembrar de apagar os recursos do teste. O que usar?
A) Um segundo plano de backup que copie tudo para outro cofre
B) Um lembrete mensal para restaurar um snapshot pelo console
C) Um plano de teste de restauração do AWS Backup
D) Um relatório mensal dos trabalhos de backup concluídos

## 88 (marque 1)
Um usuário apagou uma única pasta de um sistema Amazon EFS de 6 TB protegido pelo AWS Backup. Os demais arquivos continuam em uso e não podem ser alterados. Qual restauração é a mais rápida e segura?
A) Uma restauração pontual do EFS para o minuto anterior à exclusão
B) Uma restauração completa em um novo sistema de arquivos do EFS
C) Uma remoção do marcador de exclusão criado no sistema de arquivos
D) Uma restauração parcial, informando o caminho da pasta apagada

## 89 (marque 1)
Backups mensais de um sistema Amazon EFS precisam ser guardados por sete anos no AWS Backup. Depois de um mês, quase nunca são consultados, e o custo de armazenamento cresceu. Qual ajuste no plano reduz o custo e mantém a exigência?
A) Mover os pontos para uma classe Glacier com uma regra de ciclo de vida do S3
B) Expirar os pontos após 30 dias e manter só o backup mais recente do sistema
C) Mover os pontos para armazenamento frio após 30 dias e expirá-los em sete anos
D) Trocar os backups mensais por backups contínuos com retenção de sete anos

## 90 (marque 2)
O AWS Backup protege tabelas do DynamoDB em uma conta, mas os pontos de recuperação não podem ser copiados para outra Região. A empresa quer essa cópia de forma automática, diária e gerenciada pelo AWS Backup. O que fazer? Escolha duas.
A) Ativar o DynamoDB Streams com imagens novas e antigas nas tabelas
B) Ativar a recuperação pontual com janela de 35 dias em cada tabela
C) Incluir na regra do plano uma cópia para o cofre da outra Região
D) Ativar os recursos avançados do DynamoDB nas configurações do AWS Backup
E) Converter as tabelas do modo provisionado para o modo sob demanda

## 91 (marque 1)
Um pipeline do EC2 Image Builder roda toda noite e quase sempre gera uma AMI idêntica à anterior, acumulando snapshots. A equipe quer manter a agenda noturna, mas só gerar imagem quando houver versão nova da imagem base ou dos componentes. O que fazer?
A) Fixar no recipe a versão exata da imagem base e de cada um dos componentes usados
B) Configurar a agenda para executar só quando houver atualização de dependências
C) Trocar a agenda do pipeline por execuções manuais pedidas pela equipe de operações
D) Remover a etapa de testes do pipeline para reduzir o tempo de cada execução noturna

## 92 (marque 1)
Pipelines do EC2 Image Builder distribuem AMIs para quatro Regiões e várias contas. A empresa precisa excluir imagens com mais de 180 dias, junto com os snapshots, mas nunca uma AMI que iniciou instância no último mês. Qual solução exige menos esforço operacional?
A) Criar em cada Região uma regra de retenção de 180 dias para AMIs na Lixeira (Recycle Bin)
B) Definir a descontinuação das AMIs em 180 dias nas configurações de distribuição do pipeline
C) Agendar uma função Lambda por conta que liste, filtre e cancele o registro das AMIs antigas
D) Criar uma política de ciclo de vida do Image Builder com exceção por último lançamento

## 93 (marque 1)
A cada nova AMI corporativa, um administrador cria uma versão de launch template em 30 grupos de Auto Scaling só para trocar o ID da imagem. A empresa quer que novas instâncias usem a AMI vigente sem criar versões do template. Qual é a solução?
A) Dar o mesmo nome a todas as AMIs novas e informar esse nome no launch template
B) Guardar o ID no Parameter Store e referenciar `resolve:ssm:` no launch template
C) Gravar o ID em uma tag do grupo e lê-la no user data durante a inicialização da instância
D) Configurar os grupos de Auto Scaling para usarem a versão `$Latest` do launch template

## 94 (marque 2)
A conta A compartilhou com a conta B uma AMI cujos snapshots do EBS são criptografados com a chave gerenciada pela AWS `aws/ebs`. A conta B não consegue iniciar instâncias. Quais ações, em conjunto, resolvem o problema? Escolha duas.
A) Tornar a AMI pública por alguns minutos para que a conta B consiga fazer uma cópia própria
B) Permitir que a conta B use a nova chave na política da chave do KMS e compartilhar a nova AMI
C) Editar a política da chave `aws/ebs` na conta A para incluir a conta B como usuária da chave
D) Criar na conta B uma chave `aws/ebs` com o mesmo identificador da chave usada na conta A
E) Copiar a AMI na conta A criptografando os snapshots com uma chave do KMS gerenciada pelo cliente

## 95 (marque 1)
Um template do CloudFormation que funciona em us-east-1 falha em sa-east-1 com a mensagem de que o ID da AMI não existe. A AMI é própria da empresa e foi criada em us-east-1. O que o administrador deve fazer?
A) Copiar a AMI para sa-east-1 e usar no template o ID gerado na Região de destino
B) Adicionar sa-east-1 à permissão de lançamento da AMI existente em us-east-1
C) Tornar pública a AMI de us-east-1 para que ela fique visível em outras Regiões
D) Solicitar aumento de cota de AMIs em sa-east-1 pelo console do Service Quotas

## 96 (marque 1)
Foi descoberta uma falha grave em uma AMI própria compartilhada com dez contas. É preciso impedir imediatamente novos lançamentos em todas elas, mas preservar a imagem para perícia e poder reverter a decisão. Qual ação atende?
A) Cancelar o registro da AMI
B) Excluir os snapshots da AMI
C) Descontinuar a AMI
D) Desabilitar a AMI

## 97 (marque 1)
Operadores já cancelaram por engano o registro de AMIs importantes duas vezes neste ano. A empresa quer poder recuperar uma AMI própria apagada nos últimos 14 dias, com o mesmo ID e sem manter cópias extras. O que configurar?
A) Uma regra de retenção de 14 dias para AMIs na Lixeira (Recycle Bin)
B) Uma regra do AWS Config que avise quando uma AMI tiver o registro cancelado
C) Uma data de descontinuação 14 dias depois da criação de cada uma das AMIs
D) Uma política do Data Lifecycle Manager que copie as AMIs a cada 14 dias

## 98 (marque 1)
Um script cria AMIs de um servidor de banco de dados em execução com `aws ec2 create-image --no-reboot`. Instâncias iniciadas dessas AMIs às vezes têm arquivos de dados corrompidos. Uma pausa curta de madrugada é aceitável. Qual correção é a mais simples?
A) Ativar a restauração rápida de snapshots nos snapshots de cada AMI gerada
B) Trocar os volumes da instância de origem de gp3 para io2 antes da captura
C) Remover a opção `--no-reboot` do comando agendado para a madrugada
D) Criptografar a AMI com uma chave própria do KMS durante a criação da imagem

## 99 (marque 1)
A replicação entre Regiões do Amazon ECR foi ativada ontem de us-east-1 para eu-west-1. Um deploy em eu-west-1 falha porque a imagem `api:2.4`, enviada no mês passado, não existe lá. Imagens enviadas hoje aparecem normalmente. Qual é a causa e a correção?
A) O nome da tag não casa com o filtro; criar um filtro de replicação por tag
B) O repositório de destino não foi criado; criá-lo manualmente antes do envio
C) A replicação só vale para envios posteriores à ativação; reenviar a imagem
D) A tag é imutável na origem; tornar as tags mutáveis nos dois repositórios

## 100 (marque 1)
Um pipeline envia dezenas de imagens por dia a um repositório do Amazon ECR sempre com a tag `latest`. O custo de armazenamento triplicou, e a maioria das imagens aparece sem tag. Como eliminar as sobras com o menor esforço operacional?
A) Ativar a imutabilidade de tags no repositório usado pelo pipeline
B) Ativar a verificação avançada de imagens com o Amazon Inspector
C) Agendar uma função Lambda que chame `BatchDeleteImage` toda noite
D) Criar uma política de ciclo de vida que expire as imagens sem tag

## 101 (marque 1)
Um deploy no Amazon ECS mudou de comportamento sem nova versão da task definition. A investigação mostrou que alguém reenviou uma imagem diferente com a tag `v5.1`. Como impedir que isso se repita no Amazon ECR?
A) Ativar a verificação de imagens no envio
B) Configurar o repositório com tags imutáveis
C) Criptografar o repositório com chave do KMS
D) Criar uma regra de cache pull-through

## 102 (marque 2)
Um pipeline novo do EC2 Image Builder falha porque o Systems Manager nunca alcança a instância de build, que fica em sub-rede privada sem rota para a internet. O security group permite toda a saída. Quais verificações tratam as causas prováveis? Escolha duas.
A) Se a instância de build tem um par de chaves do EC2 associado na configuração de infraestrutura
B) Se o perfil da instância tem as políticas gerenciadas do Image Builder e do Systems Manager
C) Se a imagem base do recipe foi publicada pela mesma conta em que o pipeline está sendo executado
D) Se o security group da instância libera a porta 22 para os endereços do serviço Image Builder
E) Se a VPC tem endpoints de interface para o Systems Manager e gateway endpoint para o Amazon S3

## 103 (marque 1)
Uma conta central guarda imagens no Amazon ECR. A função de execução de tarefas do ECS na conta de produção já tem a política `AmazonECSTaskExecutionRolePolicy`, mas o download da imagem central falha com acesso negado. O que falta?
A) Uma permissão `ecr:PutImage` na função de execução da conta de produção
B) Uma função na conta central com o mesmo nome da função de execução da tarefa
C) Um compartilhamento do repositório central pelo Resource Access Manager
D) Uma política no repositório central que permita o download pela conta de produção

## 104 (marque 1)
Antes de atualizar uma stack de produção com um banco do Amazon RDS, o administrador precisa saber se a mudança no template vai substituir a instância. Nada pode ser alterado durante a análise. O que usar?
A) Um change set, verificando o campo de substituição do recurso
B) Uma atualização com reversão desativada, verificando os eventos
C) O comando `validate-template`, verificando os avisos do recurso
D) Uma detecção de drift, verificando o status atual do recurso

## 105 (marque 2)
Uma stack do CloudFormation contém um banco do Amazon RDS. A empresa exige um snapshot final tanto se a stack for excluída quanto se uma atualização substituir o banco por outro. Quais atributos devem ser definidos no recurso? Escolha duas.
A) `CreationPolicy: Snapshot`
B) `DependsOn: Snapshot`
C) `DeletionPolicy: Snapshot`
D) `UpdatePolicy: Snapshot`
E) `UpdateReplacePolicy: Snapshot`

## 106 (marque 1)
A stack de rede exporta o ID de uma sub-rede, e três stacks de aplicação o consomem com `Fn::ImportValue`. A equipe de rede tenta excluir a stack e recebe erro informando que a exportação está em uso. Qual é o procedimento correto?
A) Renomear a exportação na stack de rede para romper o vínculo com as aplicações
B) Excluir a stack de rede informando a sub-rede em `--retain-resources` no comando
C) Remover a importação das três stacks de aplicação e depois excluir a stack de rede
D) Desativar a proteção contra encerramento da stack de rede e repetir a exclusão

## 107 (marque 1)
Uma stack do CloudFormation chega a `CREATE_COMPLETE` antes de o user data terminar de instalar a aplicação na instância EC2. Se a instalação falhar, a stack deveria falhar e ser revertida. O que o template precisa ter?
A) `DependsOn` na instância e `cfn-init` no início do user data
B) `CreationPolicy` na instância e `cfn-signal` no fim do user data
C) `UpdatePolicy` na instância e `cfn-hup` como serviço do sistema
D) `Metadata` na instância e `cfn-get-metadata` no fim do user data

## 108 (marque 1)
Várias equipes atualizam a mesma stack de produção. A empresa quer impedir que qualquer atualização da stack substitua ou exclua o banco de dados, mas permitir mudanças nos demais recursos. Qual recurso nativo do CloudFormation atende?
A) A proteção contra encerramento ativada na stack que contém o banco
B) O atributo `DeletionPolicy: Retain` definido no recurso do banco
C) Uma detecção de drift agendada na stack que contém o banco
D) Uma stack policy que negue `Update:Replace` e `Update:Delete` no banco

## 109 (marque 1)
Um bucket do S3 e uma tabela do DynamoDB em produção foram criados pelo console. A empresa quer passar a gerenciá-los em uma stack do CloudFormation, sem recriá-los nem interromper o uso. Como fazer?
A) Descrevê-los em um template e criar um change set do tipo importação
B) Adicionar neles as tags `aws:cloudformation:stack-name` pela linha de comando
C) Descrevê-los em um template e criar uma stack nova com os mesmos nomes
D) Executar a detecção de drift para que a stack passe a incluir os recursos

## 110 (marque 1)
Uma auditoria encontrou a senha mestra de um banco do Amazon RDS em texto claro no arquivo de parâmetros do CloudFormation. A senha já está no AWS Secrets Manager. Como corrigir o template com menos mudanças?
A) Usar no campo da senha uma referência dinâmica `resolve:secretsmanager`
B) Criar uma saída da stack que leia a senha do Secrets Manager e a exporte
C) Mover a senha do arquivo de parâmetros para a seção `Mappings` do template
D) Marcar o parâmetro com `NoEcho: true` e manter o valor no arquivo de parâmetros

## 111 (marque 1)
Uma stack única cresceu até perto do limite de recursos. A equipe quer mover funções Lambda e suas funções do IAM para uma stack nova, sem excluir nem recriar nada e sem alterar configurações. Qual recurso do CloudFormation é o mais direto?
A) A exclusão da stack com retenção de recursos
B) A refatoração de stacks (stack refactoring)
C) O CloudFormation StackSets com duas instâncias
D) Um change set que considere o drift da stack

## 112 (marque 1)
Durante um incidente, alguém alterou pelo console um security group gerenciado pelo CloudFormation. A equipe vai implantar um template novo e quer ver a comparação entre template novo, última implantação e estado real, e desfazer a mudança manual na mesma operação. O que usar?
A) Uma atualização direta, com reversão automática por alarme
B) Um change set com reconhecimento de drift, no modo `REVERT_DRIFT`
C) Um change set padrão, com a opção de incluir as stacks aninhadas
D) Uma detecção de drift, seguida de atualização com o mesmo template

## 113 (marque 1)
Um template é usado em várias Regiões e precisa sempre iniciar instâncias com a versão mais recente da AMI pública do Amazon Linux 2023. A equipe não quer manter tabelas de IDs nem scripts. Qual abordagem usar no CloudFormation?
A) Um parâmetro do tipo `AWS::SSM::Parameter::Value` apontando para o parâmetro público da AMI
B) Uma seção `Mappings` com os IDs por Região, revisada a cada lançamento de imagem nova
C) Um parâmetro do tipo `AWS::EC2::Image::Id` com o ID obtido em us-east-1 como padrão
D) Um recurso personalizado com função Lambda que consulte `DescribeImages` na criação

## 114 (marque 1)
Um recurso personalizado do CloudFormation chama uma função Lambda. A stack fica em `CREATE_IN_PROGRESS` por cerca de uma hora e falha por tempo esgotado, embora os logs mostrem que a função terminou em segundos, com uma exceção. Qual é a correção?
A) Fazer a função enviar a resposta à `ResponseURL` também quando houver erro
B) Aumentar o tempo limite da função Lambda para o valor máximo de 15 minutos
C) Conceder à função Lambda permissão para chamar `cloudformation:SignalResource`
D) Definir `DependsOn` entre o recurso personalizado e a função Lambda na stack

## 115 (marque 1)
Instâncias EC2 criadas por uma stack usam `AWS::CloudFormation::Init` para gerar o arquivo de configuração. O administrador altera o metadado e atualiza a stack com sucesso, mas as instâncias em execução mantêm o arquivo antigo. Como aplicar mudanças assim sem substituir as instâncias?
A) Executar o daemon `cfn-hup` nas instâncias, com um hook que chame `cfn-init`
B) Adicionar uma `CreationPolicy` ao recurso com um tempo limite maior de espera
C) Mover o conteúdo do arquivo de configuração para o user data das instâncias
D) Enviar `cfn-signal` das instâncias ao final de cada atualização feita na stack

## 116 (marque 1)
O primeiro `cdk deploy` em uma conta recém-criada falha com a mensagem de que o parâmetro `/cdk-bootstrap/hnb659fds/version` não foi encontrado. O mesmo projeto funciona nas outras contas. O que fazer?
A) Executar `cdk synth` com o perfil da conta de destino
B) Executar `cdk bootstrap` para a conta e a Região de destino
C) Criar o parâmetro manualmente com um número de versão alto
D) Limpar o cache com `cdk context --clear` e repetir o deploy

## 117 (marque 1)
Antes de aprovar um pull request em um projeto do AWS CDK, o revisor quer ver quais recursos e permissões do IAM mudariam na stack já implantada, sem alterá-la. Qual comando do CDK deve rodar no pipeline?
A) `cdk doctor`
B) `cdk diff`
C) `cdk drift`
D) `cdk watch`

## 118 (marque 2)
Um pipeline na conta de ferramentas (111111111111) precisa implantar aplicações do AWS CDK na conta de produção (222222222222), que ainda não foi preparada. Quais ações são necessárias? Escolha duas.
A) Compartilhar a stack `CDKToolkit` de 111111111111 com a outra conta usando o AWS RAM
B) Permitir que a função do pipeline assuma as funções `cdk-*` da conta 222222222222
C) Fazer o bootstrap da conta 222222222222 com `--trust 111111111111` e uma política de execução
D) Fazer o bootstrap da conta 111111111111 com `--trust 222222222222` e uma política de execução
E) Criar um usuário do IAM em 222222222222 e gravar as chaves de acesso dele no repositório

## 119 (marque 1)
Ao reorganizar o código de um projeto do AWS CDK, um desenvolvedor moveu a tabela do DynamoDB para outro construct. Nenhuma propriedade mudou, mas o `cdk diff` indica excluir a tabela e criar outra. Por quê?
A) O contexto em `cdk.context.json` expirou e gerou uma nova tabela
B) O bootstrap está desatualizado e perdeu o vínculo com a tabela
C) O ID lógico mudou, pois ele deriva do caminho do construct na árvore
D) A tabela sofreu drift, e o CDK precisa recriá-la para alinhar os dois

## 120 (marque 1)
Um serviço do Amazon ECS mantém 40 tarefas do Fargate em uma sub-rede `/26` exclusiva. Em operação normal tudo funciona, mas todo deploy gradual trava por falta de IPs. O serviço usa mínimo de 100% e máximo de 200%. Como corrigir sem mudar a rede nem reduzir a capacidade?
A) Trocar o deploy gradual por blue/green nativo do Amazon ECS
B) Reduzir o percentual mínimo de tarefas saudáveis para 50%
C) Ativar o circuit breaker de implantação com reversão automática
D) Reduzir o percentual máximo de tarefas do deploy para 125%

## 121 (marque 1)
Uma stack cria um Application Load Balancer em duas sub-redes públicas novas com máscara `/28`, em zonas diferentes. A criação falha por problema nas sub-redes, embora elas estejam vazias e tenham rota para o internet gateway. O que mudar no template?
A) Adicionar `DependsOn` das sub-redes `/28` para o load balancer
B) Usar uma única sub-rede com máscara `/28` para o load balancer
C) Usar sub-redes com máscara `/27` ou mais ampla para o load balancer
D) Associar um endereço IP elástico a cada uma das sub-redes `/28`

## 122 (marque 1)
Uma stack está em `UPDATE_ROLLBACK_FAILED` porque um parameter group que ela gerencia foi apagado pelo console, e a reversão não o encontra. A equipe quer a stack operacional e coerente com o template. O que fazer primeiro?
A) Recriar o recurso com mesmo nome e propriedades e continuar a reversão
B) Continuar a reversão pulando o recurso e só depois fazer novas mudanças
C) Enviar uma nova atualização com o template corrigido por cima da falha
D) Excluir a stack e criar outra igual, aproveitando os recursos existentes

## 123 (marque 1)
Um template cria uma função do IAM com nome definido em `RoleName`. O comando `create-stack` retorna `InsufficientCapabilitiesException`, embora o usuário seja administrador. O que corrige o erro?
A) Informar `--role-arn` com uma função administradora
B) Informar `--capabilities CAPABILITY_AUTO_EXPAND`
C) Informar `--capabilities CAPABILITY_IAM`
D) Informar `--capabilities CAPABILITY_NAMED_IAM`

## 124 (marque 1)
Um operador consegue iniciar instâncias EC2 pelo console, sem tags. Ao criar a mesma instância por uma stack do CloudFormation que define tags, sem função de serviço, recebe acesso negado. O que falta na política do operador?
A) A ação `iam:TagRole` na função usada pelas instâncias
B) A ação `cloudformation:TagResource` na stack do operador
C) A ação `ec2:ModifyInstanceAttribute` nas instâncias novas
D) A ação `ec2:CreateTags` para o lançamento de instâncias

## 125 (marque 1)
A primeira criação de uma stack falhou por um erro de digitação no template, e ela está em `ROLLBACK_COMPLETE`. Depois de corrigir o template, o administrador tenta atualizar a stack e recebe erro de validação. Qual é o próximo passo?
A) Usar `continue-update-rollback` e depois atualizar a stack
B) Excluir a stack e criá-la novamente com o template corrigido
C) Remover a stack policy que bloqueia atualizações na stack
D) Criar um change set de atualização em vez de atualizar direto

## 126 (marque 1)
A exclusão de uma stack terminou em `DELETE_FAILED` porque um bucket do S3 ainda contém objetos. A empresa quer manter o bucket com os dados e se livrar da stack. O que fazer?
A) Repetir a exclusão indicando o bucket em `--retain-resources`
B) Desativar a proteção contra encerramento e repetir a exclusão
C) Esvaziar o bucket com `aws s3 rm --recursive` e repetir a exclusão
D) Adicionar `DependsOn` ao bucket no template e repetir a exclusão

## 127 (marque 1)
Uma stack que cria 20 instâncias `m7i.4xlarge` falha com `VcpuLimitExceeded` em uma conta nova. As instâncias são necessárias nesse tamanho e nessa Região. Qual é a ação correta?
A) Distribuir as instâncias entre mais zonas de disponibilidade
B) Repetir a criação mais tarde, quando houver capacidade na zona
C) Criar uma reserva de capacidade sob demanda antes da stack
D) Pedir no Service Quotas o aumento da cota de vCPUs sob demanda

## 128 (marque 1)
Em um template, o security group da aplicação libera entrada a partir do grupo do banco, e o grupo do banco libera entrada a partir do grupo da aplicação. A validação falha por dependência circular. Como corrigir mantendo as duas regras?
A) Trocar as referências por `Fn::GetAtt` para obter o `GroupId` dos grupos
B) Colocar as regras em `Mappings` e lê-las com a função `Fn::FindInMap`
C) Declarar as regras em recursos `AWS::EC2::SecurityGroupIngress` separados
D) Adicionar `DependsOn` do grupo da aplicação para o grupo do banco

## 129 (marque 1)
A criação de uma stack falha no meio, e a reversão apaga a instância antes que alguém leia os logs do `cfn-init`. O administrador quer investigar na própria instância, aproveitando os recursos que deram certo. O que ele deve fazer?
A) Criar a stack com a opção de preservar os recursos provisionados com sucesso
B) Criar a stack com um tempo limite de criação maior em `--timeout-in-minutes`
C) Criar a stack com `DeletionPolicy: Snapshot` no recurso da instância
D) Criar a stack com a proteção contra encerramento ativada desde o início

## 130 (marque 1)
Desenvolvedores devem implantar stacks que criam bancos e redes, mas não podem ter permissão direta para criar esses recursos fora do CloudFormation. Como o administrador deve configurar os deploys?
A) Com chaves de acesso de um usuário administrador guardadas como parâmetros da stack
B) Com `CAPABILITY_NAMED_IAM` informado pelos desenvolvedores em toda operação de stack
C) Com uma função de serviço do CloudFormation que os desenvolvedores só podem entregar à stack
D) Com uma stack policy que permita aos desenvolvedores criar apenas bancos de dados e redes

## 131 (marque 2)
Tarefas do Amazon ECS no Fargate, em sub-redes privadas sem NAT, param com `CannotPullContainerError`. A imagem está no Amazon ECR da mesma Região. Quais recursos de rede são necessários para baixar a imagem sem acesso à internet? Escolha duas.
A) Um endpoint de gateway do Amazon S3 nas tabelas de rotas
B) Um endpoint de gateway do DynamoDB nas tabelas de rotas
C) Um gateway de internet somente de saída anexado à VPC
D) Um endpoint de interface da VPC para o serviço `ec2messages`
E) Endpoints de interface da VPC para `ecr.api` e `ecr.dkr`

## 132 (marque 1)
Um grupo de Auto Scaling usa um único tipo de instância em duas zonas. Durante um deploy, novas instâncias falham com `InsufficientInstanceCapacity`. A cota de vCPUs tem folga, e a aplicação roda bem em vários tipos equivalentes. Como reduzir a chance de isso se repetir sem pagar por capacidade ociosa?
A) Colocar as instâncias do grupo em um placement group do tipo cluster
B) Criar reservas de capacidade sob demanda para o tamanho máximo do grupo
C) Solicitar no Service Quotas um aumento da cota de vCPUs para a família usada
D) Permitir vários tipos de instância e mais zonas na política mista do grupo

## 133 (marque 2)
A conta de rede de uma organização do AWS Organizations quer que 15 contas de aplicação iniciem instâncias nas mesmas sub-redes centrais, sem convites individuais e sem criar peering. Quais ações são necessárias? Escolha duas.
A) Criar um compartilhamento com a sub-rede padrão da VPC padrão da conta de rede
B) Criar em cada conta de aplicação uma VPC com o mesmo CIDR da VPC da conta de rede
C) Criar um compartilhamento de recursos com as sub-redes para a OU das contas de aplicação
D) Ativar o compartilhamento com o AWS Organizations nas configurações do AWS RAM
E) Criar uma função do IAM na conta de rede para cada equipe iniciar as suas instâncias

## 134 (marque 1)
Uma conta participante usa sub-redes compartilhadas pela conta de rede com o AWS RAM. A equipe dela precisa de uma rota nova na tabela de rotas dessas sub-redes, mas recebe acesso negado, mesmo como administradora. O que fazer?
A) Conceder `ec2:CreateRoute` ao administrador da conta participante
B) Criar uma tabela de rotas própria e associá-la à sub-rede compartilhada
C) Pedir a alteração à conta de rede, que é a proprietária da VPC
D) Aceitar de novo o convite do compartilhamento no console do AWS RAM

## 135 (marque 1)
Toda conta que entrar em uma OU deve receber automaticamente uma função do IAM e regras do AWS Config definidas em um template. Contas que saírem devem perder esses recursos. Qual solução exige menos esforço operacional?
A) Compartilhamento do template com a OU pelo AWS RAM e criação manual das stacks
B) Stacks aninhadas na conta de gerenciamento, uma para cada conta-membro da OU
C) StackSets com permissões autogerenciadas e lista de contas revisada a cada mês
D) StackSets com permissões gerenciadas pelo serviço e implantação automática na OU

## 136 (marque 1)
Um StackSet atualiza 100 contas em três Regiões. A empresa quer começar por uma Região de menor impacto e interromper tudo, sem chegar às demais, se mais de cinco contas falharem nela. Como configurar a operação?
A) Regiões em sequência, na ordem desejada, com tolerância a falhas igual a 5
B) Regiões em paralelo, na ordem desejada, com tolerância a falhas igual a 5
C) Regiões em sequência, na ordem desejada, com máximo de contas simultâneas igual a 5
D) Regiões em paralelo, com tolerância a falhas de 5% e simultaneidade de 100%

## 137 (marque 2)
Uma empresa sem AWS Organizations quer usar o CloudFormation StackSets para implantar em três contas independentes a partir de uma conta administradora. O que precisa existir antes do primeiro deploy? Escolha duas.
A) A função `AWSCloudFormationStackSetAdministrationRole` na conta administradora
B) Uma conexão de peering entre a VPC administradora e as VPCs das contas de destino
C) A função `AWSCloudFormationStackSetExecutionRole` em cada conta de destino
D) Um administrador delegado do StackSets registrado em uma das contas de destino
E) Uma cópia do template em um bucket do S3 dentro de cada uma das contas de destino

## 138 (marque 1)
Uma conta gerenciada por um StackSet será vendida a outra empresa. Os recursos criados precisam continuar funcionando na conta, mas o StackSet não deve mais controlá-los. O que o administrador deve fazer?
A) Excluir o StackSet inteiro e recriá-lo sem a conta que será vendida
B) Remover a função de execução do StackSets da conta que será vendida
C) Excluir a instância de stack dessa conta com as opções padrão da operação
D) Excluir a instância de stack dessa conta com a opção de reter as stacks

## 139 (marque 1)
Um StackSet com permissões gerenciadas pelo serviço tem como alvo a raiz da organização. Todas as contas-membro receberam a stack, mas a conta de gerenciamento não. Nenhuma falha é exibida. Como aplicar o template também nela?
A) Aumentar a tolerância a falhas da operação e executar o StackSet de novo
B) Mover a conta de gerenciamento para uma OU e apontar o StackSet para ela
C) Registrar a conta de gerenciamento como administradora delegada do StackSets
D) Criar na conta de gerenciamento uma stack comum com o mesmo template

## 140 (marque 1)
Equipes sem experiência em AWS precisam criar bancos de dados aprovados, por autoatendimento, em suas próprias contas. Elas não devem ter permissão direta no Amazon RDS nem escolher opções fora do padrão. Qual solução atende?
A) Produtos do AWS Service Catalog com restrição de lançamento e portfólio compartilhado
B) Snapshots de bancos aprovados compartilhados com as contas de todas as equipes
C) Templates do CloudFormation em um bucket do S3 com acesso de leitura para as equipes
D) Runbooks do Systems Manager compartilhados e permissão de administrador nas contas

## 141 (marque 1)
Uma nova versão do launch template traz a AMI corrigida para um grupo de Auto Scaling com 40 instâncias. A troca deve manter 90% da capacidade e voltar sozinha à versão anterior se um alarme de erros disparar. O que usar com menos esforço?
A) Uma atualização de instâncias (instance refresh) com reversão automática e alarme
B) Um runbook que encerre as instâncias antigas uma por uma e consulte o alarme
C) Uma política de escalabilidade por etapas associada ao alarme de erros do grupo
D) Uma redução da capacidade do grupo a zero, seguida de retorno ao valor original

## 142 (marque 1)
Uma aplicação em instâncias EC2 atrás de um load balancer é implantada pelo CodeDeploy no modo in-place. A reversão leva 40 minutos, porque reinstala a versão antiga. O negócio exige voltar em poucos minutos e aceita pagar por capacidade dobrada durante o deploy. O que mudar?
A) Usar implantação blue/green, mantendo as instâncias originais por um período
B) Usar a configuração `CodeDeployDefault.AllAtOnce` no modo in-place atual
C) Usar um grupo de implantação com reversão automática no modo in-place atual
D) Usar a configuração `CodeDeployDefault.OneAtATime` no modo in-place atual

## 143 (marque 1)
Uma função Lambda de pagamentos deve ser atualizada enviando 10% do tráfego à versão nova por cinco minutos e, sem erros, o restante de uma vez. Se um alarme disparar, tudo deve voltar à versão anterior. Qual configuração do CodeDeploy usar?
A) `LambdaLinear10PercentEvery1Minute`, com o alarme no grupo de implantação
B) `LambdaAllAtOnce`, com o alarme no grupo de implantação
C) `LambdaCanary10Percent5Minutes`, com o alarme no grupo de implantação
D) `LambdaLinear10PercentEvery10Minutes`, com o alarme no grupo de implantação

## 144 (marque 1)
Um serviço do Amazon ECS usa atualização gradual. Uma imagem com defeito fez as tarefas novas falharem repetidamente por horas, sem que o deploy terminasse. A equipe quer que casos assim sejam detectados e revertidos sozinhos, sem criar alarmes. O que ativar?
A) O ECS Exec nas tarefas do serviço, com registro das sessões no Amazon S3
B) O período de tolerância da verificação de integridade, com um valor maior
C) O escalonamento automático do serviço, com rastreamento de CPU como alvo
D) O circuit breaker de implantação do serviço, com a opção de reversão

## 145 (marque 1)
Um serviço do Amazon ECS com Application Load Balancer precisa receber versões novas em duas etapas: 10% do tráfego real por 15 minutos e depois 100%. A equipe não quer manter recursos do CodeDeploy. O que configurar?
A) O escalonamento por etapas no serviço do Amazon ECS, com acréscimo de 10% das tarefas
B) A atualização gradual do Amazon ECS, com percentual máximo de tarefas em 110%
C) A estratégia linear nativa do Amazon ECS, com parcelas de 10% a cada 15 minutos
D) A estratégia canary nativa do Amazon ECS, com o percentual e o tempo de observação

## 146 (marque 1)
Um ambiente do Elastic Beanstalk com quatro instâncias precisa receber versões sem perda de capacidade. Se a versão nova falhar nas verificações, nenhuma instância atual pode ter sido modificada, e a volta deve ser rápida. O DNS não pode mudar. Qual política de implantação usar?
A) Rolling
B) Rolling with additional batch
C) All at once
D) Immutable

## 147 (marque 1)
Uma empresa vai trocar a versão principal da plataforma de um ambiente do Elastic Beanstalk. Ela quer testar o ambiente novo completo com URL própria, virar todo o tráfego de uma vez e poder voltar logo depois. O banco de dados é externo ao ambiente. O que fazer?
A) Restaurar no ambiente atual uma configuração salva da nova plataforma
B) Criar um segundo ambiente e trocar os CNAMEs entre os dois
C) Implantar no ambiente atual com a política de lote adicional
D) Ativar as atualizações gerenciadas de plataforma no ambiente

## 148 (marque 2)
Um deploy do CodeDeploy em instâncias EC2 falha com todos os eventos do ciclo de vida marcados como `Skipped`, sem nenhum script executado. O pacote e o AppSpec funcionam em outro ambiente. O que o administrador deve verificar primeiro? Escolha duas.
A) Se os scripts citados no AppSpec têm permissão de execução no pacote
B) Se a porta 22 das instâncias está liberada para os endereços do CodeDeploy
C) Se o tempo limite do evento `ValidateService` é suficiente para os testes
D) Se as instâncias têm perfil do IAM e rota de rede até o CodeDeploy e o S3
E) Se o agente do CodeDeploy está instalado e em execução nas instâncias

## 149 (marque 1)
Um deploy in-place do CodeDeploy falha no evento `Install` com a mensagem de que o arquivo já existe no local de destino. Os arquivos foram copiados manualmente meses antes e devem ser trocados pelos do pacote. Qual é a correção mais simples?
A) Definir o comportamento para arquivos existentes como `RETAIN`
B) Definir o comportamento para arquivos existentes como `OVERWRITE`
C) Definir a configuração de implantação como `CodeDeployDefault.OneAtATime`
D) Definir um script no evento `AfterInstall` que apague os arquivos antigos

## 150 (marque 1)
Uma stack do CloudFormation atualiza a AMI no launch template de um grupo de Auto Scaling. A atualização termina com sucesso, mas as instâncias em execução continuam com a AMI antiga. Como fazer com que as próximas atualizações da stack troquem as instâncias em lotes?
A) Adicionar ao grupo uma `UpdatePolicy` com `AutoScalingRollingUpdate`
B) Adicionar ao grupo uma `DeletionPolicy` com o valor `Delete`
C) Adicionar ao grupo uma `CreationPolicy` com `ResourceSignal`
D) Adicionar ao launch template o atributo `DependsOn` do grupo

## 151 (marque 1)
Um pipeline do CodePipeline implanta em homologação e, em seguida, em produção. A gerência exige que uma pessoa revise a homologação antes da produção e que o motivo da decisão fique registrado no pipeline. O que adicionar?
A) Uma ação de aprovação manual entre os dois estágios
B) Uma transição desativada entre os dois estágios do pipeline
C) Uma regra do EventBridge que avise a gerência a cada deploy
D) Uma ação de build que execute testes entre os dois estágios

## 152 (marque 1)
Uma aplicação já implantada precisa liberar uma funcionalidade aos poucos, sem novo deploy de código, e desligá-la automaticamente se um alarme do CloudWatch disparar durante a liberação. Qual serviço atende?
A) O Route 53, com registros ponderados e verificação de saúde
B) O AWS AppConfig, com um feature flag e estratégia gradual
C) O CodeDeploy, com uma configuração canary e reversão
D) O Parameter Store, com um parâmetro em string e versões

## 153 (marque 1)
Ambientes do Elastic Beanstalk estão com versões de plataforma desatualizadas há meses. A empresa quer aplicar automaticamente correções e versões secundárias da plataforma em uma janela semanal, mantendo a aplicação disponível. O que configurar?
A) Atualizações gerenciadas da plataforma, com janela semanal
B) Uma janela de manutenção do Systems Manager com o Patch Manager
C) Uma ação programada do Auto Scaling que recicle as instâncias
D) A reconstrução do ambiente toda semana, pela opção de rebuild

## 154 (marque 1)
Um serviço do Amazon ECS usa a implantação blue/green nativa com Application Load Balancer. A empresa quer executar testes automáticos na versão nova, com tráfego de teste, antes de qualquer usuário recebê-la, e reverter se falharem. O que adicionar?
A) Um hook com função Lambda no estágio `PRE_SCALE_UP`
B) Um tempo de observação maior depois da mudança de tráfego
C) Um hook com função Lambda no estágio `POST_PRODUCTION_TRAFFIC_SHIFT`
D) Um hook com função Lambda no estágio `POST_TEST_TRAFFIC_SHIFT`

## 155 (marque 2)
Três administradores usam Terraform com o arquivo de estado em cada notebook, e já houve recursos duplicados. A equipe quer estado compartilhado na AWS, protegido contra execuções simultâneas e recuperável, sem usar opções obsoletas. O que configurar? Escolha duas.
A) O versionamento no bucket que guarda o estado
B) Um backend `s3` com bloqueio por `dynamodb_table`
C) Um backend `s3` com `use_lockfile = true`
D) O arquivo `terraform.tfstate` no repositório Git
E) Um agendamento que separe os horários de cada pessoa

## 156 (marque 1)
O código do Terraform não mudou, mas `terraform plan` propõe alterar um security group. Descobriu-se que alguém liberou uma porta pelo console. A porta não deveria estar aberta. Qual é a ação correta?
A) Executar `terraform apply -refresh-only`
B) Revisar o plano e executar `terraform apply`
C) Adicionar a porta ao código e executar o plano
D) Executar `terraform state rm` no security group

## 157 (marque 1)
Um bucket do S3 criado no console precisa passar a ser gerenciado por um projeto Terraform. A equipe quer declarar a operação no código, revisá-la no pull request e vê-la no plano antes de executar. O que usar?
A) Um bloco `import` com o destino e o ID do bucket
B) Um bloco `data` do tipo `aws_s3_bucket` com o nome do bucket
C) Um bloco `resource` com o mesmo nome do bucket existente
D) O comando `terraform import` no notebook de um administrador

## 158 (marque 1)
Um projeto Terraform roda em uma conta de ferramentas e precisa criar, na mesma execução, recursos na conta de rede e na conta de aplicação, sem chaves de acesso de longa duração. Como configurar o projeto?
A) Um módulo por conta, com o ID da conta como variável de entrada
B) Um bloco `provider` por conta, com `alias` e `assume_role`
C) Um workspace por conta, com o mesmo bloco `provider` padrão
D) Um arquivo `.tfvars` por conta, com chaves de acesso do IAM

## 159 (marque 1)
Uma equipe guarda templates do CloudFormation no GitHub e quer que cada commit no branch principal atualize a stack correspondente. Ela não quer criar nem manter pipeline ou executores de CI. O que usar?
A) O CloudFormation StackSets, com o repositório como origem do template
B) Um webhook do GitHub que chame a API `UpdateStack` do CloudFormation
C) O CodeBuild com um projeto que execute `aws cloudformation deploy`
D) O Git sync do CloudFormation, com um arquivo de implantação da stack

## 160 (marque 2)
Um fluxo do GitHub Actions implanta infraestrutura na AWS com chaves de acesso de um usuário do IAM guardadas como segredo. A segurança exige credenciais temporárias, sem segredos da AWS no GitHub. Quais ações são necessárias? Escolha duas.
A) Criar uma função do IAM que confie nesse provedor e usá-la no fluxo
B) Criar uma rotação mensal das chaves de acesso guardadas no GitHub
C) Criar no IAM um provedor de identidade OIDC para o GitHub Actions
D) Criar um grupo do IAM só para o usuário usado pelo fluxo de deploy
E) Criar uma chave do KMS para criptografar as chaves guardadas no GitHub

## 161 (marque 1)
Em um projeto Terraform, um engenheiro renomeou um recurso de `aws_db_instance.db` para `aws_db_instance.pedidos` para deixar o código mais claro. O plano agora mostra destruir e recriar o banco. Como manter o banco e o novo nome, com a mudança registrada no código?
A) Adicionar um bloco `moved` com o endereço antigo e o novo
B) Adicionar `create_before_destroy = true` ao recurso renomeado
C) Adicionar `depends_on` do recurso novo para o endereço antigo
D) Adicionar `ignore_changes = all` ao bloco do recurso renomeado

## 162 (marque 1)
A máquina que executava `terraform apply` foi desligada no meio. Agora toda execução falha com erro ao adquirir o bloqueio do estado, e a equipe confirmou que nenhum processo do Terraform está ativo. O que fazer?
A) Executar `terraform force-unlock` com o ID do bloqueio exibido no erro
B) Executar `terraform init -reconfigure` no diretório do projeto
C) Excluir o arquivo de estado remoto e executar `terraform apply`
D) Executar todos os comandos do projeto com a opção `-lock=false`

## 163 (marque 1)
Um pipeline de Terraform passou a falhar porque instalou uma versão do provider da AWS mais nova que a usada pelos desenvolvedores. O código aceita `>= 5.0`. Como garantir que todos usem a mesma versão até uma atualização intencional?
A) Versionar no Git o diretório `.terraform` completo
B) Executar `terraform init -upgrade` no início do pipeline
C) Versionar no Git o arquivo `.terraform.lock.hcl`
D) Executar `terraform validate` no início do pipeline

## 164 (marque 1)
O Patch Manager do Systems Manager aplicou em produção correções lançadas no mesmo dia, e uma delas causou falhas. A empresa quer que correções de segurança só sejam instaladas depois de sete dias do lançamento. O que alterar?
A) O prazo de aprovação automática na linha de base de patches
B) O horário da janela de manutenção que executa a instalação
C) O limite de erros da tarefa de instalação na janela de manutenção
D) A operação do documento `AWS-RunPatchBaseline`, de Install para Scan

## 165 (marque 1)
Servidores EC2 marcados com `Ambiente=Producao` só podem receber correções aos domingos, das 2h às 5h, e nenhuma tarefa nova pode começar na última hora. Qual recurso do Systems Manager atende diretamente?
A) Uma associação do State Manager com agendamento cron de domingo
B) Um calendário do Change Calendar com um evento aos domingos
C) Uma janela de manutenção com duração de 3 horas e corte de 1 hora
D) Um comando do Run Command com tempo limite de execução de 3 horas

## 166 (marque 1)
Um agente de antivírus precisa estar instalado e em execução em todas as instâncias com a tag `Web`, inclusive as criadas depois. Se alguém o parar, ele deve voltar sem intervenção em até um dia. O que usar?
A) Uma associação do State Manager, com alvo por tag e agendamento diário
B) Um comando do Run Command, com alvo por tag, executado uma única vez
C) O inventário do Systems Manager, com coleta diária de aplicações
D) Uma sessão do Session Manager em cada instância, com um script

## 167 (marque 2)
Uma instância EC2 com Amazon Linux 2023 não aparece no Fleet Manager do Systems Manager. O SSM Agent está instalado, e a instância está em execução. Quais verificações tratam as causas mais prováveis? Escolha duas.
A) Se a instância foi criada com um par de chaves do EC2 válido
B) Se a instância alcança por HTTPS os endpoints do Systems Manager
C) Se há perfil de instância com `AmazonSSMManagedInstanceCore`
D) Se o security group libera entrada na porta 443 vinda da AWS
E) Se o monitoramento detalhado está ativado para a instância

## 168 (marque 1)
Um script de coleta executado pelo Run Command em 80 instâncias gera cerca de 2 MB de texto em cada uma, mas a saída vista na AWS CLI aparece cortada. A equipe precisa da saída completa de todas para análise. O que fazer?
A) Reduzir o número de instâncias simultâneas no comando
B) Aumentar o tempo limite de execução definido no comando
C) Enviar a saída do comando para um bucket do Amazon S3
D) Repetir o comando com `list-command-invocations --details`

## 169 (marque 1)
Uma empresa distribui um agente próprio, com instaladores diferentes para Windows e Linux, em centenas de nós gerenciados. Ela quer empacotar e versionar o software uma vez e instalar a versão certa em cada plataforma. Qual ferramenta do Systems Manager usar?
A) Distributor
B) Patch Manager
C) Session Manager
D) Parameter Store

## 170 (marque 1)
Trinta servidores Linux em um data center precisam ser administrados pelo Run Command e pelo Patch Manager, junto com as instâncias EC2. Eles têm saída para a internet. Como registrá-los no Systems Manager?
A) Criar uma VPN e importar os servidores como instâncias com o VM Import/Export
B) Criar um perfil de instância e associá-lo aos servidores pelo console do EC2
C) Criar chaves de acesso e abrir a porta 22 dos servidores para o Systems Manager
D) Criar uma ativação híbrida e registrar o SSM Agent com o código e o ID dela

## 171 (marque 1)
Uma conta tem 200 instâncias EC2, várias sem perfil de instância, com SSM Agent atualizado e IMDSv2. O administrador quer que todas, atuais e futuras, sejam gerenciadas pelo Systems Manager na Região, sem associar perfis uma a uma. O que ativar?
A) Uma ativação híbrida para as 200 instâncias
B) A Default Host Management Configuration
C) O inventário do Systems Manager na Região
D) Uma associação do State Manager para todos os nós

## 172 (marque 1)
Uma organização com 50 contas quer verificar e instalar correções em todas as instâncias, em várias Regiões, com a mesma agenda e as mesmas linhas de base, a partir de uma única configuração. Contas novas das OUs devem ser incluídas. O que usar?
A) Uma linha de base de patches padrão definida na conta de gerenciamento
B) Uma função Lambda em cada conta que chame o Run Command toda semana
C) Uma política de patches do Quick Setup do Systems Manager
D) Uma janela de manutenção compartilhada com a organização pelo AWS RAM

## 173 (marque 2)
Cada arquivo enviado ao prefixo `pedidos/` de um bucket do S3 deve acionar duas funções Lambda independentes. Ao criar a segunda notificação do bucket para o mesmo evento e prefixo, o S3 a rejeita por sobreposição. Quais soluções funcionam? Escolha duas.
A) Ativar a aceleração de transferência no bucket antes de criá-la
B) Enviar a notificação a um tópico do SNS e inscrever as duas funções
C) Trocar os destinos por versões diferentes da mesma função Lambda
D) Ativar o EventBridge no bucket e criar regras com as duas funções
E) Enviar a notificação a uma fila do SQS lida pelas duas funções

## 174 (marque 2)
Uma função Lambda é acionada quando imagens chegam a um bucket do S3 e grava as miniaturas no mesmo bucket, sem prefixo. Em minutos há milhares de execuções e custo crescente. Quais medidas evitam o ciclo de forma confiável? Escolha duas.
A) Reduzir a zero as novas tentativas de execução assíncrona da função
B) Ativar o versionamento no bucket para que as miniaturas não se repitam
C) Filtrar a notificação por um prefixo de entrada e gravar em outro prefixo
D) Gravar as miniaturas em outro bucket, sem notificação configurada
E) Aumentar a memória da função para que cada execução termine mais cedo

## 175 (marque 1)
Uma função Lambda acionada por notificações do S3 falha às vezes por erro em um serviço externo. Depois das novas tentativas automáticas, o evento se perde. A equipe quer guardar o evento original com os detalhes do erro, sem alterar o código. O que configurar?
A) Um alarme do CloudWatch sobre a métrica de erros da função Lambda
B) Um destino em caso de falha na configuração assíncrona da função
C) Um mapeamento de origem de evento entre o bucket do S3 e a função
D) Um tempo limite maior e mais memória nas configurações da função

## 176 (marque 1)
Instâncias EC2 de desenvolvimento devem ser paradas às 20h e iniciadas às 8h, de segunda a sexta, no horário de São Paulo. A empresa quer uma solução sem servidor, sem escrever código. O que usar?
A) O cron de uma instância de gerenciamento executando comandos da AWS CLI
B) O EventBridge Scheduler chamando as APIs do EC2, com fuso horário definido
C) O AWS Budgets com uma ação que pare as instâncias ao atingir o limite
D) O EventBridge com regra para a mudança de estado das instâncias EC2

## 177 (marque 1)
Uma função Lambda processa arquivos assim que chegam ao S3. Ela funciona para `relatorio.csv`, mas recebe `NoSuchKey` para `relatorio final.csv`, embora o objeto exista e a permissão seja a mesma. Qual é a causa?
A) A chave chega codificada para URL no evento, e a função não a decodifica
B) A função atingiu o limite de concorrência e tentou ler o objeto errado
C) O S3 envia a notificação antes de o objeto estar disponível para leitura
D) O filtro de sufixo da notificação não reconhece nomes que contêm espaços

## 178 (marque 1)
Um sistema exige que os avisos de novos objetos de um bucket do S3 cheguem a uma fila FIFO do SQS. Ao configurar a notificação do bucket, a fila FIFO não é aceita como destino. Como atender sem escrever código?
A) Enviar os eventos do bucket ao EventBridge, com uma regra para a fila FIFO
B) Conceder ao S3 permissão de `sqs:SendMessage` na política da fila FIFO
C) Enviar os eventos do bucket a uma função Lambda que grave na fila FIFO
D) Converter a fila FIFO em padrão nas configurações e apontar o bucket para ela

## 179 (marque 1)
Duas equipes vão usar o AWS DevOps Agent (renomeado para AWS Ops Agent). A equipe de pagamentos não pode ter investigações nem recursos visíveis à equipe de marketing, e cada uma tem as próprias contas AWS e integrações. Como organizar?
A) Um Agent Space para cada equipe, com contas, integrações e usuários próprios
B) Um Agent Space para cada Região usada, com as duas equipes em todos eles
C) Um único Agent Space, com uma skill que peça para ignorar a outra equipe
D) Um único Agent Space, com um nome de investigação diferente para cada equipe

## 180 (marque 1)
Sempre que o AWS DevOps Agent (renomeado para AWS Ops Agent) concluir uma investigação, a empresa quer iniciar automaticamente uma máquina de estados do Step Functions que abre uma tarefa interna. Qual abordagem exige menos componentes?
A) Um filtro de assinatura do CloudWatch Logs que chame uma função Lambda
B) Uma regra do EventBridge para o evento de investigação concluída
C) Um agendamento do EventBridge que consulte investigações a cada minuto
D) Um webhook do Agent Space configurado com a URL da máquina de estados

## 181 (marque 1)
Um administrador elevou de 8 para 14 caracteres o mínimo exigido na política de senhas do IAM. No dia seguinte, usuários antigos continuam entrando no console com senhas de 8 caracteres. O que explica esse comportamento?
A) A política de senhas leva até sete dias para se propagar entre todas as Regiões da conta
B) É preciso anexar a política de senhas a cada grupo do IAM
C) A nova exigência só vale quando a senha é criada ou alterada
D) A política de senhas do IAM afeta somente o usuário raiz

## 182 (marque 1)
Uma política nega `ec2:TerminateInstances` com a condição `Bool` em que `aws:MultiFactorAuthPresent` é `false`. Mesmo assim, um usuário encerrou instâncias pela AWS CLI usando chaves de acesso de longa duração, sem MFA. Qual é a correção?
A) Trocar o efeito para `Allow` e manter a mesma condição da política atual
B) Trocar o valor da condição para `true`
C) Trocar o operador para `BoolIfExists`
D) Trocar a chave da condição para `aws:SecureTransport`

## 183 (marque 1)
Uma política exige MFA para ações do S3. Um usuário do IAM tem MFA virtual e chaves de acesso, e precisa executar essas ações pela AWS CLI. O que ele deve fazer?
A) Acrescentar o código do MFA ao final da chave secreta
B) Entrar no console com MFA, o que libera por doze horas as chaves já configuradas na CLI
C) Chamar `sts get-session-token` com o número de série e o código do MFA e usar as credenciais recebidas
D) Gerar um novo par de chaves de acesso depois de ativar o dispositivo MFA no console

## 184 (marque 1)
Uma auditoria achou chaves de acesso de um usuário do IAM gravadas em um arquivo de configuração de 40 instâncias EC2. A aplicação lê uma tabela do DynamoDB pelo SDK da AWS. Qual correção elimina as chaves com menor esforço contínuo?
A) Criar um usuário do IAM para cada uma das instâncias e alternar as chaves todo mês
B) Criptografar o volume EBS
C) Guardar as chaves no Parameter Store e baixá-las na inicialização de cada instância
D) Associar às instâncias um perfil com função do IAM que permita a leitura da tabela

## 185 (marque 1)
Uma engenheira tem `ec2:RunInstances`, mas recebe `AccessDenied` ao iniciar uma instância com um perfil que contém a função `AppRole`. Sem perfil, a instância inicia normalmente. Qual permissão falta a ela?
A) `iam:PassRole` sobre o ARN de `AppRole`
B) `iam:CreateRole` em toda a conta
C) `iam:AttachRolePolicy` sobre o ARN de `AppRole`
D) `sts:AssumeRole` sobre o ARN de `AppRole`

## 186 (marque 1)
Um fornecedor de monitoramento, que atende muitos clientes, assume uma função do IAM na conta da empresa. A equipe quer impedir que outro cliente do fornecedor use o serviço dele para alcançar essa função. O que deve constar na política de confiança?
A) Uma condição `sts:ExternalId` com valor exclusivo da empresa
B) Uma condição `aws:SourceIp` com os endereços IP públicos usados pelo fornecedor
C) O curinga `*` como entidade principal
D) Uma condição `aws:MultiFactorAuthPresent` igual a `true`

## 187 (marque 1)
Uma empresa gerencia funcionários no Microsoft Entra ID e tem 30 contas no AWS Organizations. Ela quer acesso único às contas, com usuários e grupos criados e removidos automaticamente conforme o diretório. Qual solução exige menos trabalho?
A) Usar grupos de usuários do Amazon Cognito
B) Criar um provedor SAML do IAM em cada uma das 30 contas e mapear as funções do diretório
C) Criar usuários do IAM nas contas por um script diário que lê o diretório
D) Conectar o Entra ID ao IAM Identity Center por SAML e ativar o provisionamento SCIM

## 188 (marque 1)
Um fluxo do GitHub Actions assume uma função do IAM por federação OIDC. Um teste mostrou que repositórios de outras organizações do GitHub também conseguem assumi-la. O que deve ser corrigido?
A) Substituir a federação por chaves de acesso guardadas como segredo no repositório
B) Reduzir a duração máxima da sessão da função para o menor valor permitido
C) Restringir na política de confiança a declaração `sub` ao repositório e ao ramo autorizados
D) Remover da função todas as políticas de permissões

## 189 (marque 1)
Servidores em um data center próprio, com certificados X.509 emitidos pela autoridade certificadora da empresa, precisam gravar no Amazon S3. A segurança proíbe chaves de acesso de longa duração. Qual recurso atende ao requisito?
A) IAM Roles Anywhere
B) IAM Identity Center com usuários para os servidores
C) Perfil de instância do EC2 associado aos servidores
D) URLs pré-assinadas geradas uma vez por ano

## 190 (marque 1)
Um bucket do S3 com artefatos deve ser lido por qualquer conta da organização, inclusive as que forem criadas no futuro. A equipe não quer editar a política do bucket a cada conta nova. Qual abordagem usar?
A) SCP que permita `s3:GetObject` anexada à raiz da organização
B) Política do bucket com a condição `aws:PrincipalOrgID` igual ao ID da organização
C) Política do bucket com `aws:SourceVpc` da conta central
D) Política do bucket com o ARN raiz de cada conta, atualizada por uma função agendada

## 191 (marque 1)
Desenvolvedores precisam criar funções do IAM para suas aplicações sem depender do time central. A segurança exige que nenhuma função criada por eles ultrapasse um conjunto definido de serviços. Como atender aos dois lados?
A) Permitir `iam:CreateRole` só quando a função receber o limite de permissões definido
B) Negar `iam:CreateRole` e pedir abertura de chamado
C) Permitir `iam:CreateRole` e revisar semanalmente as funções criadas pelos desenvolvedores
D) Colocar os desenvolvedores em um grupo do IAM com uma política restritiva

## 192 (marque 1)
Quarenta equipes compartilham uma conta. Cada uma deve iniciar e parar somente as próprias instâncias EC2, identificadas pela tag `equipe`. Novas equipes surgem todo mês, e o administrador quer uma única política. Qual condição usar?
A) `aws:RequestTag/equipe` igual ao nome de cada equipe da empresa
B) `aws:ResourceTag/equipe` igual a `${aws:PrincipalTag/equipe}`
C) `aws:PrincipalOrgID` igual ao identificador da organização
D) `ec2:InstanceType` igual ao tipo de instância usado pela equipe

## 193 (marque 1)
Ao iniciar uma instância EC2, um operador recebe `UnauthorizedOperation` com uma longa mensagem codificada. Como descobrir qual ação e qual recurso foram negados?
A) Abrir a mensagem no console do AWS KMS com a chave `aws/ec2`
B) Decodificar o texto em Base64 com uma ferramenta local
C) Executar `aws sts decode-authorization-message` com o texto recebido
D) Consultar os logs de fluxo da VPC em que a instância seria iniciada

## 194 (marque 2)
Em uma conta-membro, uma função com `AdministratorAccess` recebe `AccessDenied` ao ler objetos de um bucket da mesma conta, criptografado com SSE-S3. Quais DUAS causas são compatíveis com esse erro? Escolha duas.
A) O bucket está em uma Região diferente daquela em que a função foi criada
B) A política do bucket tem uma negação explícita que alcança a função
C) A política do bucket não tem uma permissão explícita para a função
D) A função não tem permissão `kms:Decrypt` na política da chave do bucket
E) Uma SCP herdada pela conta nega a ação `s3:GetObject`

## 195 (marque 1)
O CloudTrail mostra que uma tabela foi excluída por `assumed-role/Implantacao/sessao1`. Oito pessoas e dois sistemas podem assumir a função `Implantacao`. Como identificar quem fez a exclusão?
A) Ler a política de confiança da função `Implantacao`
B) Consultar na função o campo de último uso, no console do IAM
C) Procurar o evento `AssumeRole` que emitiu a chave de acesso temporária usada na exclusão
D) Baixar o relatório de credenciais do IAM e comparar as datas de último acesso das oito pessoas

## 196 (marque 1)
A equipe de segurança quer ser avisada sempre que um bucket, uma chave do KMS ou uma função do IAM for compartilhado com alguém de fora da organização. O compartilhamento entre contas internas é normal e não deve gerar achados. Como configurar?
A) Analisador de acesso externo do IAM Access Analyzer com cada conta como zona de confiança
B) Regra do GuardDuty para políticas de recursos alteradas
C) Analisador de acesso externo do IAM Access Analyzer com a organização como zona de confiança
D) Analisador de acesso não utilizado do IAM Access Analyzer na conta de gerenciamento

## 197 (marque 1)
Uma empresa precisa listar, em todas as contas da organização, funções sem uso, chaves de acesso ociosas e permissões concedidas que nunca são exercidas. Qual opção entrega isso de forma contínua e com menos esforço?
A) O simulador de políticas do IAM executado para cada função
B) As verificações de segurança do AWS Trusted Advisor
C) O relatório de credenciais do IAM baixado em cada conta por um script mensal
D) Um analisador de acesso não utilizado do IAM Access Analyzer para a organização

## 198 (marque 1)
Uma função usada por uma aplicação há seis meses tem `AdministratorAccess`. A conta tem uma trilha do CloudTrail. O administrador quer uma política de menor privilégio baseada no que a aplicação realmente usou, sem escrevê-la do zero. O que usar?
A) A validação de políticas do IAM Access Analyzer aplicada à política `AdministratorAccess`
B) Uma SCP que negue os serviços não usados pela aplicação na conta inteira
C) A política gerenciada `PowerUserAccess`
D) A geração de políticas do IAM Access Analyzer com base nos eventos da trilha

## 199 (marque 1)
O simulador de políticas do IAM indica que uma função pode executar `s3:GetObject` em um bucket de uma conta-membro. Na prática, a chamada retorna `AccessDenied`. A organização usa SCPs e políticas de controle de recursos (RCPs). Qual é uma explicação coerente?
A) Uma RCP nega o acesso, e o simulador não avalia esse tipo de política
B) O simulador só avalia políticas gerenciadas pela AWS, e a função usa políticas do cliente
C) O simulador grava a permissão na função apenas após confirmação no console
D) O simulador ignora qualquer instrução com efeito `Deny`

## 200 (marque 1)
Um pipeline publica alterações de políticas do IAM. A segurança quer reprovar automaticamente qualquer versão que conceda acesso além do que a versão atual já concede. Qual verificação deve ser incluída?
A) `get-policy-version` do IAM, comparando o número de linhas das duas versões
B) `validate-policy` do IAM Access Analyzer, analisando apenas a nova versão
C) `check-no-new-access` do IAM Access Analyzer, comparando a versão nova com a atual
D) `simulate-principal-policy` do IAM, testando as dez ações mais comuns

## 201 (marque 2)
Uma função na conta A precisa assumir a função `Auditoria` na conta B, mas recebe `AccessDenied`. Não há SCP restritiva. Quais DUAS configurações devem ser verificadas? Escolha duas.
A) Se as duas contas usam a mesma chave do KMS
B) Se existe emparelhamento de VPC entre as contas A e B
C) Se a função `Auditoria` tem o mesmo nome nas duas contas da organização
D) Se a política de confiança de `Auditoria` autoriza a função da conta A
E) Se a função da conta A tem permissão `sts:AssumeRole` sobre o ARN de `Auditoria`

## 202 (marque 1)
Após um incidente, a perícia precisa provar que os arquivos de log do CloudTrail entregues no S3 não foram alterados nem apagados depois da entrega. Qual recurso deveria estar ativo na trilha?
A) Validação da integridade dos arquivos de log
B) Criptografia dos arquivos com uma chave do KMS gerenciada pelo cliente
C) Integração da trilha com o CloudWatch Logs
D) Transferência dos arquivos para o S3 Glacier Flexible Retrieval após trinta dias

## 203 (marque 1)
Uma empresa só pode operar em `sa-east-1`. A equipe anexou às contas-membro uma SCP que nega tudo quando `aws:RequestedRegion` é diferente de `sa-east-1`. Logo depois, administradores perderam o acesso ao IAM e ao Route 53. Qual é a correção?
A) Trocar `Deny` por `Allow` com a mesma condição de Região
B) Mover a SCP das contas para a conta de gerenciamento da organização
C) Anexar `AdministratorAccess` aos administradores afetados
D) Usar `NotAction` na negação para excluir os serviços globais

## 204 (marque 1)
Uma SCP anexada à OU `Dados` tem apenas uma instrução que permite `s3:*` e substituiu a `FullAWSAccess`. Um analista de uma conta dessa OU, sem nenhuma política do IAM, não consegue listar buckets. Qual é o motivo?
A) A SCP só produz efeito 24 horas depois de ser anexada à unidade organizacional
B) O S3 não é um serviço compatível com SCPs
C) A SCP só define o limite máximo; falta conceder a permissão por política do IAM
D) A SCP deve ser anexada ao usuário analista, e não à OU

## 205 (marque 1)
Uma SCP na raiz da organização nega a exclusão de chaves do KMS. Um teste mostrou que um administrador da conta de gerenciamento ainda consegue agendar a exclusão de uma chave nessa conta. O que a equipe deve concluir?
A) A SCP precisa ser anexada diretamente à conta de gerenciamento para ter efeito nela
B) O administrador usou a CLI, e SCPs valem só para o console
C) É o esperado, pois SCPs não restringem a conta de gerenciamento; convém não manter cargas nela
D) O KMS ignora SCPs, e a proteção deve ficar só na política da chave

## 206 (marque 1)
Políticas de buckets são mantidas por dezenas de equipes. A segurança quer garantir, em todas as contas-membro, que nenhuma entidade de fora da organização leia objetos do S3, mesmo que a política do bucket permita. Qual controle central aplicar?
A) Uma SCP que negue `s3:GetObject` quando a entidade não pertencer à organização
B) Uma política de controle de recursos (RCP) que negue o S3 a entidades de fora da organização
C) Uma regra do AWS Config que avalie as políticas de todos os buckets a cada 24 horas
D) Um limite de permissões em todas as funções da organização

## 207 (marque 1)
Uma organização tem 120 contas-membro. A auditoria aponta que é inviável guardar senhas e dispositivos de MFA do usuário raiz de todas elas. Qual solução reduz o risco e elimina esse trabalho?
A) Trocar os endereços de e-mail do usuário raiz por caixas pessoais dos gestores
B) Cadastrar o mesmo dispositivo de MFA para o usuário raiz de todas as contas da organização
C) Ativar o gerenciamento centralizado de acesso raiz e remover as credenciais raiz das contas-membro
D) Criar uma SCP que permita ao usuário raiz apenas ações de leitura

## 208 (marque 1)
Operadores acessam as contas pelo IAM Identity Center com o conjunto de permissões `Operacao`, com configuração padrão. Durante janelas de manutenção de quatro horas, a sessão no console expira a cada hora. O que o administrador deve mudar?
A) A política de senhas do IAM nas contas de destino
B) A validade do token SCIM do provedor de identidade da empresa
C) A duração máxima da sessão na função criada em cada conta de destino
D) A duração da sessão no conjunto de permissões `Operacao`

## 209 (marque 1)
A equipe de segurança administra GuardDuty, Security Hub e Inspector de toda a organização usando logins na conta de gerenciamento. Qual mudança segue a boa prática de múltiplas contas?
A) Dar à equipe o usuário raiz da conta de gerenciamento, protegido por MFA
B) Designar uma conta de segurança como administradora delegada desses serviços
C) Transferir as cargas de produção para a conta de gerenciamento e aplicar SCPs nela
D) Ativar cada serviço separadamente nas contas e consultar os achados uma a uma

## 210 (marque 2)
Uma organização precisa registrar a atividade de API de todas as contas, atuais e futuras, e impedir que administradores das contas-membro interrompam ou apaguem esses registros. Quais DUAS medidas atendem ao pedido? Escolha duas.
A) Usar o histórico de eventos do CloudTrail de cada conta como registro oficial da empresa
B) Pedir a cada conta-membro que crie uma trilha própria com o mesmo padrão de nome
C) Criar uma trilha de organização que grave em um bucket de uma conta dedicada a logs
D) Restringir na conta de logs a exclusão de objetos, com política do bucket e Object Lock
E) Ativar os logs de fluxo da VPC em todas as contas

## 211 (marque 1)
O Trusted Advisor marca em vermelho grupos de segurança com a porta 22 aberta para `0.0.0.0/0`. Os administradores precisam continuar acessando o shell das instâncias, que têm o SSM Agent. Qual correção remove a exposição por completo?
A) Trocar a porta do SSH para 2222 e manter a origem `0.0.0.0/0`
B) Excluir esses grupos de segurança dos resultados no console do Trusted Advisor
C) Trocar as chaves SSH das instâncias a cada trinta dias e manter a regra atual
D) Usar o Session Manager e excluir as regras de entrada da porta 22

## 212 (marque 1)
A verificação de chaves de acesso expostas do Trusted Advisor alerta que uma chave de um usuário do IAM foi achada em um repositório público. Quais são os primeiros passos corretos?
A) Aguardar que a verificação volte ao verde antes de agir
B) Alterar a senha de console do usuário e ativar o MFA para os próximos logins dele
C) Apagar o arquivo do repositório e manter a chave, já que a AWS limita o uso dela
D) Desativar a chave e examinar no CloudTrail o que foi feito com ela

## 213 (marque 1)
O Trusted Advisor aponta vários buckets do S3 com acesso público por listas de controle de acesso (ACLs) e políticas antigas. Nenhum bucket da conta deve ser público, hoje ou no futuro. Qual correção resolve com menos esforço?
A) Ativar as quatro opções do Bloqueio de Acesso Público do S3 no nível da conta
B) Editar a política e a ACL de cada bucket apontado e repetir a revisão todo mês
C) Ativar a criptografia SSE-KMS em todos os buckets apontados pela verificação
D) Ativar o versionamento com MFA Delete

## 214 (marque 1)
O Trusted Advisor alerta que a chave de acesso de um sistema legado não é trocada há mais de 90 dias. O sistema roda fora da AWS e não pode parar. Qual sequência faz a rotação sem interrupção?
A) Criar a segunda chave, atualizar o sistema, desativar a antiga, observar e então excluí-la
B) Excluir a chave antiga, criar uma nova e atualizar o sistema em seguida
C) Desativar e reativar a chave atual para renovar a data de rotação
D) Criar um novo usuário do IAM com as mesmas permissões e deixar as duas chaves ativas de modo permanente

## 215 (marque 1)
Uma empresa precisa avaliar continuamente 40 requisitos em todas as contas da organização, com regras e correções tratadas como um único pacote versionado. Os administradores locais não devem alterar esse pacote. O que implantar?
A) Um painel do CloudWatch com métricas de todas as contas
B) Uma SCP com quarenta instruções de negação
C) Um pacote de conformidade do AWS Config implantado para toda a organização
D) Quarenta regras do AWS Config criadas manualmente em cada conta da organização

## 216 (marque 1)
Grupos de segurança com SSH aberto ao mundo reaparecem a cada poucos dias. A equipe quer que a regra indevida seja removida automaticamente assim que surgir, usando recursos gerenciados. O que configurar?
A) Regra do GuardDuty com a lista de grupos de segurança autorizados pela empresa
B) Regra gerenciada `restricted-ssh` do AWS Config com correção automática por documento do Systems Manager
C) Logs de fluxo da VPC com alarme para tráfego na porta 22
D) Verificação de grupos de segurança do Trusted Advisor com e-mail semanal aos responsáveis

## 217 (marque 2)
Uma norma interna diz que as contas de homologação só podem usar EC2, S3 e RDS, e que qualquer volume EBS anexado a instâncias sem criptografia precisa ser apontado em até um dia. Quais DUAS configurações cumprem a norma? Escolha duas.
A) Regra do AWS Config que bloqueie a criação de recursos de outros serviços
B) Relatório de credenciais do IAM gerado diariamente nas contas
C) Regra `encrypted-volumes` do AWS Config nas contas de homologação
D) SCP na OU de homologação que limite os serviços permitidos
E) Orçamento do AWS Budgets com alerta por serviço não autorizado

## 218 (marque 1)
Uma auditora precisa consultar, em uma só tela, a conformidade das regras do AWS Config de 25 contas em três Regiões. O Config já está ativo em todas. Qual é a forma mais simples?
A) Dar à auditora acesso às 25 contas com troca de função no console
B) Criar um agregador do AWS Config para a organização na conta de auditoria
C) Ativar uma única regra do Config na conta de gerenciamento
D) Exportar diariamente os itens de configuração para o S3 e montar relatórios próprios

## 219 (marque 1)
Uma regra do AWS Config marca recursos como não conformes, e a correção automática está ativada. A execução, porém, falha com erro de acesso negado no Systems Manager Automation. Qual é a causa mais provável?
A) O recurso não tem o SSM Agent instalado
B) A função informada em `AutomationAssumeRole` não tem permissão para alterar o recurso
C) O gravador do AWS Config está parado na Região em que o recurso se encontra
D) A regra é gerenciada pela AWS, e só regras personalizadas aceitam correção automática

## 220 (marque 1)
Uma regra gerenciada do AWS Config para funções Lambda não mostra nenhum recurso avaliado, embora a conta tenha dezenas de funções na mesma Região. Outras regras funcionam. O que verificar primeiro?
A) Se o gravador do Config inclui o tipo de recurso `AWS::Lambda::Function`
B) Se as funções Lambda têm uma função de execução com permissão para chamar o Config
C) Se o CloudTrail Insights está ativo na Região
D) Se existe um agregador do Config na conta

## 221 (marque 1)
A segurança quer impedir, em todas as contas e Regiões da organização, o compartilhamento público de AMIs. O controle deve valer inclusive para contas novas e exibir aos usuários uma mensagem com o link da norma interna. O que usar?
A) Política declarativa do EC2 no AWS Organizations
B) Bloqueio de acesso público a AMIs ativado por script em cada conta e Região
C) Política de tags do AWS Organizations aplicada às AMIs da empresa inteira
D) Regra do AWS Config que liste AMIs públicas

## 222 (marque 1)
Um auditor quer uma planilha com todos os usuários do IAM da conta, indicando quem tem senha, quem ativou MFA e quando cada chave de acesso foi trocada. Qual é a forma mais rápida de obtê-la?
A) Consultar no CloudTrail todos os eventos `ConsoleLogin` do último trimestre
B) Exportar os achados de acesso externo do IAM Access Analyzer para uma planilha
C) Gerar e baixar o relatório de credenciais do IAM
D) Executar o simulador de políticas do IAM para cada usuário

## 223 (marque 1)
Depois que um bucket passou a usar a propriedade de objetos `Imposto pelo proprietário do bucket`, uma aplicação começou a receber `AccessControlListNotSupported` ao enviar arquivos com `public-read`. Os arquivos devem continuar privados. Qual é a correção?
A) Reativar as ACLs no bucket para aceitar o parâmetro enviado pela aplicação
B) Enviar os arquivos com criptografia SSE-KMS
C) Remover o parâmetro de ACL do envio e controlar o acesso pela política do bucket
D) Conceder `s3:PutObjectAcl` à função da aplicação na política do IAM

## 224 (marque 2)
Uma empresa adotou os níveis de classificação `publico`, `interno` e `restrito`, registrados na tag `classificacao`. Quer padronizar os valores e impedir a criação de volumes EBS sem essa tag em toda a organização. Quais DUAS políticas do Organizations são necessárias? Escolha duas.
A) SCP que permita `ec2:CreateTags` a todas as contas
B) SCP que negue `ec2:CreateVolume` quando `aws:RequestTag/classificacao` estiver ausente
C) Política de tags com os três valores aceitos para `classificacao`
D) Política de backup com um plano para cada nível de classificação
E) Política de exclusão de serviços de IA para as contas com dados restritos

## 225 (marque 1)
Uma empresa vai aplicar uma classificação de dados, mas não sabe quais dos seus 300 buckets do S3 guardam CPF, cartões ou credenciais. É preciso uma visão contínua, sem ler todos os objetos nem escrever código. O que ativar?
A) Um trabalho único do Amazon Macie sobre todos os objetos
B) A descoberta automatizada de dados sensíveis do Amazon Macie
C) A proteção do S3 no Amazon GuardDuty para todas as contas e Regiões
D) O Amazon Inspector

## 226 (marque 1)
Um hospital quer que o Amazon Macie localize números de prontuário próprios, no formato `PRT-` seguido de oito dígitos, em arquivos do S3. Os identificadores gerenciados não os reconhecem. O que configurar?
A) Um filtro de métrica do CloudWatch Logs com o padrão `PRT-` nos logs de acesso ao bucket
B) Um identificador de dados personalizado com a expressão regular do prontuário
C) Uma regra de supressão para achados sem prontuário
D) Uma lista de permissões com a expressão regular do prontuário

## 227 (marque 1)
O Macie gera um achado quando encontra dados pessoais em um objeto do S3. A empresa quer que o objeto receba automaticamente a tag `classificacao=restrito` e que só funções autorizadas leiam objetos com essa tag. Qual desenho atende?
A) EventBridge aciona uma função Lambda que aplica a tag, e uma política nega a leitura com base em `s3:ExistingObjectTag`
B) O Macie aplica a tag por conta própria ao objeto, e a leitura é bloqueada por um identificador personalizado
C) O S3 Inventory lista os objetos e uma política de tags do Organizations impede a leitura
D) O AWS Config move o objeto para outro bucket, e uma regra de ciclo de vida impede a leitura por outros

## 228 (marque 1)
Uma função da conta B lê objetos de um bucket da conta A. A política do bucket e a da função permitem `s3:GetObject`, mas o download falha com `AccessDenied`. Os objetos usam SSE-KMS com uma chave gerenciada pelo cliente da conta A. O que falta?
A) Ativar a chave de bucket do S3 no bucket da conta A e reenviar todos os objetos
B) Permitir `kms:Decrypt` à função, na política da chave da conta A e na política do IAM da conta B
C) Permitir `kms:Encrypt` à função na política do IAM da conta B
D) Copiar o material da chave da conta A para uma chave da conta B

## 229 (marque 2)
Uma auditoria achou volumes EBS sem criptografia em duas Regiões. A empresa quer que os novos volumes nasçam criptografados e que os existentes também passem a ser. Quais DUAS ações são necessárias? Escolha duas.
A) Alterar o tipo dos volumes atuais para `gp3`
B) Ativar a criptografia padrão do EBS uma única vez, pois ela vale para todas as Regiões da conta
C) Criar volumes criptografados a partir de snapshots dos atuais e fazer a troca
D) Ativar a criptografia padrão do EBS em cada uma das Regiões usadas
E) Reiniciar as instâncias depois de ativar a criptografia padrão

## 230 (marque 1)
Um grupo do Auto Scaling parou de lançar instâncias depois que a criptografia dos volumes passou a usar uma chave do KMS gerenciada pelo cliente, na mesma conta. Um administrador consegue iniciar instâncias iguais manualmente. Qual é a correção?
A) Autorizar a função vinculada ao serviço do Auto Scaling na política da chave
B) Autorizar a função do perfil de instância na política da chave
C) Adicionar `kms:*` à função do administrador que criou o grupo
D) Desativar a rotação automática da chave gerenciada pelo cliente

## 231 (marque 1)
Um banco Amazon RDS para MySQL de produção foi criado sem criptografia. Agora a norma exige criptografia em repouso, e a parada deve ser a menor possível. Qual procedimento usar?
A) Restaurar um snapshot em uma nova instância criptografada e apontar a aplicação para ela
B) Criar uma implantação azul/verde com chave do KMS no ambiente verde e fazer a virada
C) Modificar a instância e ativar a opção de criptografia na próxima janela de manutenção
D) Ativar `require_secure_transport` no grupo de parâmetros da instância

## 232 (marque 1)
Uma aplicação passou a falhar com `KMSInvalidStateException`. A investigação mostra que alguém agendou a exclusão da chave gerenciada pelo cliente há cinco dias, com espera de 30 dias. Como restaurar o serviço?
A) Cancelar a exclusão agendada e depois habilitar a chave
B) Cancelar a exclusão agendada, o que já devolve a chave ao estado habilitado
C) Criar outra chave com o mesmo alias e reiniciar a aplicação
D) Pedir ao AWS Support a restauração do material da chave a partir de uma cópia

## 233 (marque 1)
Uma norma exige trocar a cada 180 dias o material de uma chave simétrica do KMS, gerada pelo próprio KMS e gerenciada pelo cliente. Aplicações e dados já cifrados não podem ser alterados. O que fazer?
A) Criar uma chave nova a cada 180 dias e excluir a anterior logo em seguida
B) Trocar para a chave gerenciada pela AWS do serviço, que gira a cada 180 dias
C) Ativar a rotação automática com período de 180 dias
D) Importar material novo na mesma chave a cada 180 dias com um script agendado

## 234 (marque 1)
Um bucket com SSE-KMS recebe milhões de objetos por dia. A aplicação sofre `ThrottlingException` do KMS, e o custo de requisições disparou. A empresa precisa continuar com sua chave gerenciada pelo cliente. Qual mudança ataca os dois problemas?
A) Criar uma réplica multirregional da chave e alternar as gravações entre as Regiões
B) Trocar SSE-KMS por DSSE-KMS com a mesma chave gerenciada pelo cliente
C) Trocar a criptografia do bucket para SSE-S3
D) Ativar a chave de bucket do S3 (S3 Bucket Key)

## 235 (marque 1)
Um administrador emitiu um certificado público no ACM em `sa-east-1` e ele está com o status emitido. Ao configurar um domínio alternativo em uma distribuição do CloudFront, o certificado não aparece na lista. Qual é a correção?
A) Aguardar até 24 horas para que o certificado se propague ao CloudFront
B) Copiar o certificado do ACM de `sa-east-1` para `us-east-1` pelo console
C) Solicitar o certificado no ACM em `us-east-1` e associá-lo à distribuição
D) Associar antes o certificado a um Application Load Balancer em `sa-east-1` e então à distribuição

## 236 (marque 1)
O ACM avisa que não conseguiu renovar um certificado público validado por DNS e em uso em um Application Load Balancer. A zona de DNS foi migrada para outro provedor no mês passado. Qual é a causa mais provável e a correção?
A) Certificados validados por DNS não são renovados pelo ACM; é preciso validar por e-mail
B) O balanceador precisa de um ouvinte na porta 80 para que o ACM faça o teste do domínio
C) O CNAME de validação não foi migrado; basta recriá-lo na zona atual
D) O certificado está associado a um balanceador; é preciso desassociá-lo para renovar

## 237 (marque 1)
Uma auditoria encontrou requisições HTTP sem criptografia a um bucket do S3 usado por várias aplicações internas. É preciso recusar qualquer acesso sem TLS, seja qual for o cliente. O que configurar?
A) Criptografia padrão do bucket com uma chave do KMS gerenciada pelo cliente
B) Certificado do ACM associado diretamente ao bucket
C) Política do bucket que negue `s3:*` quando `aws:SecureTransport` for `false`
D) Bloqueio de Acesso Público do S3 ativado no bucket e na conta

## 238 (marque 2)
Uma varredura mostrou que um Application Load Balancer responde em HTTP na porta 80 e aceita TLS 1.0 na porta 443. A empresa exige HTTPS com TLS 1.2 ou superior. Quais DUAS alterações resolvem? Escolha duas.
A) Associar ao ouvinte HTTPS uma política de segurança que exija TLS 1.2 ou superior
B) Ativar HTTPS entre o balanceador e os destinos do grupo
C) Bloquear a porta 443 no grupo de segurança para clientes antigos
D) Trocar a ação do ouvinte da porta 80 por redirecionamento para HTTPS
E) Emitir no ACM um novo certificado com chave RSA maior para o ouvinte HTTPS

## 239 (marque 1)
Um banco Amazon RDS para PostgreSQL 14 aceita conexões com e sem TLS. A empresa quer que o servidor recuse as conexões sem criptografia, sem depender da configuração de cada cliente. O que fazer?
A) Definir `rds.force_ssl` como 1 em um grupo de parâmetros associado à instância
B) Permitir somente a porta 443 no grupo de segurança da instância
C) Usar `sslmode=verify-full` na cadeia de conexão das aplicações
D) Ativar a criptografia de armazenamento da instância com uma chave do KMS

## 240 (marque 2)
A rotação de um segredo do Secrets Manager falha por tempo esgotado. A função Lambda de rotação está nas sub-redes privadas do banco RDS, sem rota para a internet. O log para logo após a mensagem sobre credenciais encontradas. Quais DUAS ações resolvem sem abrir saída para a internet? Escolha duas.
A) Aumentar para quinze minutos o tempo limite da função Lambda de rotação
B) Criar um endpoint de interface da VPC para o Secrets Manager, com DNS privado
C) Permitir no grupo de segurança do endpoint a entrada na porta 443 vinda da função
D) Criar um NAT gateway e uma rota padrão nas sub-redes privadas
E) Conceder `rds:ModifyDBInstance` à função de execução da Lambda

## 241 (marque 1)
A senha do usuário mestre de uma instância Amazon RDS está em um arquivo de configuração. A empresa quer guardá-la fora do código e trocá-la a cada sete dias, sem escrever nem manter função de rotação. Qual opção atende com menor esforço?
A) Ativar no RDS o gerenciamento da senha mestre pelo Secrets Manager
B) Criar um segredo no Secrets Manager e uma função Lambda própria de rotação
C) Guardar a senha no Parameter Store como `SecureString` e trocá-la por uma tarefa agendada
D) Cifrar o arquivo de configuração com uma chave do KMS e girar a chave a cada sete dias

## 242 (marque 2)
O GuardDuty emitiu um achado de alta gravidade indicando que uma instância EC2 se comunica com um servidor de mineração de criptomoedas. A empresa quer conter casos assim automaticamente e preservar evidências. Quais DUAS ações o fluxo deve executar? Escolha duas.
A) Criar snapshots dos volumes EBS da instância para análise
B) Trocar os grupos de segurança da instância por um de isolamento, a partir de regra do EventBridge
C) Criar uma regra de supressão para esse tipo de achado no GuardDuty
D) Encerrar a instância imediatamente para interromper a mineração
E) Adicionar o endereço do servidor à lista de IPs confiáveis do GuardDuty

## 243 (marque 1)
O Amazon Inspector está ativo no modo de verificação baseada em agente. Vinte instâncias Linux com volumes EBS aparecem como não gerenciadas e sem achados. Não é permitido instalar agentes nelas. Como obter a análise de vulnerabilidades?
A) Marcar as instâncias com a tag `InspectorEc2Exclusion`
B) Mudar o modo de verificação do EC2 para híbrido
C) Ativar a verificação de imagens do Amazon ECR
D) Anexar `AmazonInspector2FullAccess` ao perfil das instâncias e reiniciá-las uma a uma

## 244 (marque 1)
O AWS Security Hub CSPM recebe achados de 60 contas. A equipe quer que todo achado `HIGH` das contas de produção vire `CRITICAL` e que os `INFORMATIONAL` sejam suprimidos, sem escrever código. O que usar?
A) Regras de automação criadas na conta administradora do Security Hub CSPM
B) Regras de supressão do GuardDuty criadas na conta administradora
C) Uma função Lambda, acionada pelo EventBridge, que chame `BatchUpdateFindings`
D) Desativar os controles que geram achados `INFORMATIONAL` em todas as contas da organização

## 245 (marque 1)
Uma equipe quer usar o AWS Security Agent para executar um teste de penetração sob demanda em `https://homolog.exemplo.com`, aplicação própria. Ao criar o teste, o endereço não é aceito como alvo. O que precisa ser feito antes?
A) Pedir autorização ao AWS Support por formulário para cada teste a ser executado
B) Verificar a propriedade do domínio no AWS Security Agent
C) Instalar o SSM Agent nos servidores da aplicação
D) Ativar o Amazon Inspector nas instâncias da aplicação