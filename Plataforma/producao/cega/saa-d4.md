## 1 (marque 1)
Uma plataforma de cursos guarda vídeos de 200 MB em média no S3. Alguns voltam a ser populares meses depois, sem padrão previsível, e precisam abrir em milissegundos. A equipe quer reduzir o custo de armazenamento sem analisar acessos nem pagar taxa de recuperação. Qual classe usar?
A) S3 Glacier Instant Retrieval, gravando direto nessa classe
B) S3 Standard-IA, com transição por ciclo de vida após 30 dias
C) S3 Intelligent-Tiering, sem as camadas opcionais de arquivamento
D) S3 Glacier Flexible Retrieval, com restauração expressa

## 2 (marque 1)
Um site gera miniaturas a partir de fotos originais guardadas no S3 Standard. As miniaturas têm cerca de 300 KB, são lidas uma vez por mês, ficam guardadas por um ano e podem ser recriadas em minutos. Qual é a forma mais barata de guardá-las com acesso imediato?
A) S3 Glacier Flexible Retrieval
B) S3 One Zone-IA
C) S3 Standard-IA
D) S3 Express One Zone

## 3 (marque 1)
Uma rede de clínicas guarda exames de imagem por sete anos. Depois de seis meses, cada exame é aberto no máximo uma vez por trimestre, mas o médico precisa vê-lo na tela em milissegundos. Qual destino da regra de ciclo de vida, após seis meses, tem o menor custo?
A) S3 Standard-IA em todas as zonas
B) S3 Glacier Deep Archive com cópia em lote
C) S3 Glacier Instant Retrieval
D) S3 Glacier Flexible Retrieval com capacidade provisionada

## 4 (marque 1)
Uma seguradora precisa guardar 400 TB de apólices encerradas por dez anos, por exigência legal. Os arquivos têm vários GB cada e, se houver auditoria, a empresa tem dois dias para apresentá-los. Qual opção tem o menor custo de armazenamento?
A) S3 Intelligent-Tiering, com as três camadas automáticas
B) S3 Glacier Flexible Retrieval, com recuperação em lote gratuita
C) Volumes EBS sc1 anexados a uma instância pequena
D) S3 Glacier Deep Archive, com expiração após dez anos

## 5 (marque 1)
Um laboratório precisa restaurar 90 TB guardados no S3 Glacier Flexible Retrieval para uma análise que começa em 24 horas. Os objetos têm cerca de 1 GB cada. Qual opção de recuperação atende ao prazo com o menor custo?
A) Recuperação padrão (Standard)
B) Recuperação em lote (Bulk)
C) Recuperação expressa (Expedited) sob demanda
D) Recuperação expressa com capacidade provisionada

## 6 (marque 1)
Um instituto publica 60 TB de dados climáticos em um bucket S3. Dezenas de empresas, todas com conta AWS própria, baixam o conjunto toda semana, e a transferência já custa mais que o armazenamento. O instituto quer continuar pagando apenas pelo armazenamento. O que fazer?
A) Replicar o conjunto para um bucket em cada região das empresas
B) Ativar Requester Pays no bucket e exigir requisições autenticadas
C) Gerar URLs pré-assinadas de curta duração para cada empresa
D) Ativar o S3 Transfer Acceleration no bucket de origem dos dados

## 7 (marque 1)
A fatura do S3 mostra 18 TB em um bucket, mas a lista de objetos soma apenas 11 TB. O versionamento nunca foi ativado. O aplicativo envia arquivos grandes em partes e às vezes perde a conexão no meio. Como eliminar esse custo de forma permanente e automática?
A) Criar uma regra de ciclo de vida que expire versões não atuais após alguns dias
B) Criar uma regra de ciclo de vida que aborte envios multiparte incompletos após alguns dias
C) Mover o bucket inteiro para o S3 Intelligent-Tiering por uma regra de ciclo de vida
D) Ativar o S3 Inventory e apagar toda semana os objetos duplicados do relatório

## 8 (marque 2)
Um bucket com versionamento guarda relatórios que são sobrescritos todos os dias e depois excluídos. O custo cresce sem parar. A empresa só precisa poder voltar às versões dos últimos 30 dias. Quais ações de ciclo de vida reduzem o custo e a quantidade de itens inúteis? Escolha duas.
A) Expirar as versões atuais após 30 dias, sem outras ações
B) Excluir permanentemente as versões não atuais após 30 dias
C) Suspender o versionamento do bucket e manter as regras atuais
D) Remover os marcadores de exclusão que ficaram sem versões
E) Ativar MFA Delete para o usuário raiz antes de cada exclusão

## 9 (marque 1)
Uma empresa vai arquivar 500 milhões de recibos de 6 KB no S3 Glacier Deep Archive por oito anos. A estimativa mostrou que transições e metadados custariam mais que os próprios dados. Os recibos são consultados só em auditorias, por mês inteiro. Como reduzir o custo?
A) Ativar a compactação do lado do servidor no bucket antes de criar a transição
B) Gravar os recibos no S3 Standard-IA, que não acrescenta metadados por objeto
C) Juntar os recibos de cada mês em arquivos grandes e gravar esses arquivos na classe
D) Criar um filtro de tamanho no ciclo de vida para forçar a transição dos objetos pequenos

## 10 (marque 1)
Um servidor usa um volume EBS gp2 de 3 TB, embora só ocupe 400 GB. O tamanho foi escolhido para alcançar 9.000 IOPS. Como pagar menos mantendo os 9.000 IOPS e o espaço necessário?
A) Trocar por um volume st1 de 500 GB, que tem custo por GB menor que o do gp2
B) Trocar por um volume io2 de 500 GB com 9.000 IOPS provisionados
C) Reduzir o volume gp2 para 500 GB com Elastic Volumes, sem parar a instância
D) Criar um volume gp3 menor, configurar 9.000 IOPS e copiar os dados

## 11 (marque 1)
Um cluster próprio de processamento de logs em EC2 lê arquivos grandes de forma sequencial, o dia todo. Precisa de alta vazão e usa 8 TB por nó. Qual tipo de volume EBS para dados tem o melhor custo?
A) HDD frio (sc1)
B) SSD de uso geral (gp3)
C) SSD de IOPS provisionados (io2)
D) HDD otimizado para throughput (st1)

## 12 (marque 1)
Ao encerrar cada projeto, uma construtora tira um snapshot final do volume EBS, que é o único daquele volume, e deve guardá-lo por cinco anos. A restauração é muito rara e pode esperar até três dias. Qual ação reduz mais o custo com pouco esforço?
A) Criar volumes sc1 a partir dos snapshots e desanexá-los
B) Mover os snapshots para a camada EBS Snapshots Archive
C) Copiar os snapshots para uma região com preço menor
D) Criar uma regra de ciclo de vida do S3 para os snapshots

## 13 (marque 2)
Um sistema Linux guarda 30 TB de documentos em um Amazon EFS regional com throughput elástico. Quase todos os arquivos deixam de ser lidos após um mês, e os mais antigos são abertos uma ou duas vezes por ano. O aplicativo não pode mudar os caminhos dos arquivos. Quais ações reduzem o custo? Escolha duas.
A) Trocar o throughput elástico por provisionado e manter os arquivos no EFS Standard
B) Migrar os dados para volumes EBS sc1 compartilhados entre as instâncias
C) Criar uma política de ciclo de vida que mova para EFS IA os arquivos sem acesso há 30 dias
D) Criar uma política de ciclo de vida que mova para EFS Archive os arquivos mais antigos
E) Mover os arquivos antigos para o S3 Glacier Flexible Retrieval com o DataSync

## 14 (marque 1)
Uma equipe de desenvolvimento compartilha arquivos de compilação por NFS entre instâncias Linux, todas na mesma zona de disponibilidade. Os arquivos podem ser gerados de novo a partir do repositório. Hoje usam EFS regional. Qual mudança reduz o custo com menor esforço operacional?
A) Montar um servidor NFS em uma instância EC2 com um volume gp3 anexado
B) Criar um segundo EFS regional e dividir os arquivos entre os dois sistemas
C) Usar um sistema de arquivos EFS One Zone na mesma zona das instâncias
D) Migrar os arquivos para o Amazon FSx for Windows File Server de uma zona

## 15 (marque 2)
Uma empresa vai migrar 40 TB de pastas departamentais do Windows para o Amazon FSx for Windows File Server. São planilhas e documentos com muitas cópias repetidas e acesso leve. Quais escolhas reduzem o custo de armazenamento? Escolha duas.
A) Ativar a deduplicação de dados do sistema de arquivos
B) Escolher armazenamento HDD ao criar o sistema de arquivos
C) Ativar cópias de sombra com retenção mais longa
D) Provisionar IOPS de SSD acima do padrão automático
E) Escolher a implantação Multi-AZ no lugar da Single-AZ

## 16 (marque 1)
O NAS de um escritório está cheio. Os usuários acessam arquivos por SMB, mas só usam com frequência os do último mês. A empresa quer parar de comprar discos, manter o acesso local rápido aos arquivos recentes e guardar tudo no S3. Qual solução atende?
A) Montar o Amazon EFS nas estações do escritório por VPN
B) Implantar o Volume Gateway com volumes armazenados localmente
C) Agendar o AWS DataSync para copiar o NAS ao S3 toda noite
D) Implantar o S3 File Gateway do Storage Gateway no escritório

## 17 (marque 1)
Um banco faz backup em fitas físicas com um software já licenciado que será mantido. O contrato de guarda externa das fitas é caro, e a retenção é de sete anos. Como reduzir o custo sem trocar o software nem o processo de backup?
A) Usar o Tape Gateway e arquivar as fitas virtuais nas classes Glacier
B) Usar o AWS Backup para copiar os servidores locais e arquivar em cofre frio
C) Usar o S3 File Gateway e apontar as unidades de fita para o compartilhamento
D) Usar o AWS DataSync para ler as fitas físicas e gravar no Glacier Deep Archive

## 18 (marque 1)
Uma produtora tem um link Direct Connect de 1 Gbps pouco usado à noite. Ela precisa levar 25 TB de um servidor NFS para o S3 em duas semanas e depois sincronizar só as alterações diárias, com verificação de integridade. Qual opção tem menor custo e esforço?
A) Usar o AWS DataSync agendado para a noite pelo link existente
B) Levar discos próprios a um AWS Data Transfer Terminal a cada alteração
C) Contratar um segundo Direct Connect de 10 Gbps só para a migração
D) Criar um servidor SFTP no AWS Transfer Family e enviar por scripts

## 19 (marque 1)
Um bucket com bilhões de objetos usa criptografia SSE-KMS com chave gerenciada pelo cliente, exigida pela política interna. Um job lê milhões de objetos por hora, e o custo de requisições ao KMS disparou. Como reduzir esse custo mantendo a mesma chave?
A) Trocar a criptografia padrão do bucket para SSE-S3, sem mudar os objetos
B) Ativar S3 Bucket Keys no bucket e recriptografar os objetos existentes
C) Criar um endpoint de interface do KMS para o tráfego do job de leitura
D) Criar várias chaves KMS e distribuir os objetos entre elas por prefixo

## 20 (marque 1)
Uma organização tem 90 contas e mais de 2.000 buckets. O arquiteto quer descobrir, em um só painel, quais buckets acumulam versões não atuais e envios incompletos, sem criar scripts. O que usar?
A) Amazon Macie com varredura automática em todas as contas
B) S3 Storage Lens com um painel no nível da organização
C) S3 Storage Class Analysis ativado em cada bucket da organização
D) S3 Server Access Logging com todos os logs em um bucket central

## 21 (marque 1)
Um pipeline grava 5 TB por dia de arquivos intermediários no S3. Eles são lidos algumas vezes no mesmo dia e perdem a utilidade depois de uma semana. Qual configuração tem o menor custo total?
A) S3 Intelligent-Tiering, com expiração após sete dias
B) S3 Glacier Instant Retrieval, com expiração após sete dias
C) S3 Standard-IA, com expiração após sete dias
D) S3 Standard, com expiração após sete dias

## 22 (marque 1)
Uma empresa usa o AWS Backup para sistemas de arquivos EFS. A norma exige cópias mensais por três anos, mas ninguém restaura nada com mais de dois meses. Como reduzir o custo das cópias mensais dentro da ferramenta atual?
A) Reduzir a retenção para um ano e guardar o relatório de conformidade do plano
B) Copiar os pontos de recuperação para um segundo cofre em outra região
C) Ativar o Vault Lock em modo de conformidade no cofre que guarda as cópias
D) Definir no plano a transição para armazenamento frio após 60 dias e a expiração após três anos

## 23 (marque 1)
Por exigência de recuperação de desastres, os objetos de um bucket são replicados para outra região. A réplica só seria lida se a região principal caísse, e a leitura precisa ser imediata. O bucket principal já é resiliente a falha de zona. Como baixar o custo da réplica?
A) Definir S3 One Zone-IA como classe de destino na regra de replicação
B) Definir S3 Glacier Deep Archive como classe de destino na regra de replicação
C) Trocar a replicação por uma cópia diária do bucket com `aws s3 sync`
D) Ativar o S3 Replication Time Control na regra de replicação

## 24 (marque 1)
Uma empresa de engenharia roda simulações de 6 horas, duas vezes por mês, em centenas de instâncias Linux que precisam de um sistema de arquivos paralelo de alta vazão. As entradas e os resultados ficam no S3. Qual desenho de armazenamento custa menos?
A) Criar um FSx for Lustre do tipo scratch ligado ao bucket a cada execução e apagá-lo ao fim
B) Manter um FSx for Lustre do tipo persistente ligado ao bucket durante todo o mês
C) Manter um EFS regional com throughput provisionado no pico das simulações o mês todo
D) Anexar volumes io2 Multi-Attach de uma só zona a todas as instâncias da simulação

## 25 (marque 1)
Sensores enviam 20 mil eventos de 1 KB por segundo, e cada evento é gravado como um objeto no S3 Standard. As requisições PUT custam muito mais que o armazenamento. A análise tolera cinco minutos de atraso. O que reduz o custo com pouco código?
A) Enviar os eventos ao Amazon Data Firehose e gravar no S3 em lotes
B) Gravar os eventos no S3 Standard-IA para reduzir o preço por GB armazenado
C) Ativar o S3 Transfer Acceleration para concluir cada gravação mais depressa
D) Distribuir os eventos entre muitos prefixos para elevar o limite de requisições

## 26 (marque 1)
Um serviço de renderização usa volumes io2 apenas para arquivos temporários de cada quadro. Se a instância parar, o quadro é refeito a partir do S3. São exigidos muitos IOPS e baixa latência. Como reduzir o custo do armazenamento temporário?
A) Usar volumes gp3 com snapshots do EBS a cada hora
B) Usar tipos de instância com armazenamento de instância NVMe
C) Usar volumes sc1 grandes para acumular créditos de vazão
D) Usar o Amazon EFS com throughput provisionado entre as instâncias

## 27 (marque 1)
Um bucket guarda 800 milhões de arquivos JSON de 15 KB, lidos raramente e mantidos por dois anos com acesso imediato. Um analista propõe mover tudo para o S3 Standard-IA. O que o arquiteto deve concluir sobre o custo?
A) Diminuiria, porque o Standard-IA cobra menos por GB em objetos de qualquer tamanho
B) Diminuiria, porque a taxa de recuperação substitui a cobrança por armazenamento
C) Ficaria igual, porque arquivos raramente lidos custam o mesmo nas duas classes
D) Aumentaria, porque o Standard-IA cobra cada objeto como se tivesse no mínimo 128 KB

## 28 (marque 2)
Uma revisão encontrou centenas de volumes EBS no estado `available` e snapshots diários de anos atrás, criados por um script abandonado. A política interna exige só 14 snapshots diários por volume. Quais ações reduzem o custo e evitam que o problema volte? Escolha duas.
A) Parar as instâncias que criaram os volumes para suspender a cobrança do EBS
B) Tornar os snapshots antigos públicos para transferir o custo a quem os copiar
C) Converter os volumes desanexados para io2 e mantê-los prontos para uso
D) Tirar um snapshot final dos volumes sem uso e excluí-los, marcando a opção de excluir ao encerrar nos novos
E) Criar políticas no Amazon Data Lifecycle Manager que mantenham os 14 snapshots mais recentes

## 29 (marque 1)
Um estúdio converte vídeos em lotes que podem rodar a qualquer hora da semana. O trabalho grava pontos de controle no S3 a cada cinco minutos e pode ser retomado em outra instância. Qual opção de compra do EC2 tem o menor custo?
A) Instâncias Spot, com vários tipos de instância permitidos
B) Instâncias dedicadas, compartilhadas entre todos os lotes
C) Instâncias reservadas padrão de três anos, pagas adiantado
D) Instâncias sob demanda, desligadas ao fim de cada lote

## 30 (marque 1)
Uma empresa tem gasto de computação estável, mas está mudando: parte do EC2 irá para o Fargate, algumas rotinas para o Lambda, e uma carga trocará de região. Ela aceita um compromisso de três anos. Qual opção mantém o desconto em todas essas mudanças?
A) Instâncias reservadas padrão regionais
B) Compute Savings Plans
C) EC2 Instance Savings Plans
D) Instâncias reservadas conversíveis

## 31 (marque 1)
Um ERP roda 24 horas por dia em instâncias da família `r7i`, sempre na região de São Paulo. A família e a região não mudarão nos próximos três anos, mas o tamanho das instâncias pode variar. Não há Fargate nem Lambda. Qual opção oferece o maior desconto mantendo essa liberdade?
A) Compute Savings Plans de três anos para toda a conta
B) EC2 Instance Savings Plans de três anos para `r7i` nessa região
C) Reservas de capacidade sob demanda para as instâncias `r7i`
D) Instâncias Spot da família `r7i` com solicitação persistente

## 32 (marque 2)
Uma aplicação web sem estado roda em um grupo do Auto Scaling e precisa de pelo menos quatro instâncias sempre no ar. Os picos podem usar capacidade mais barata, mesmo sujeita a interrupção. Quais configurações reduzem o custo sem ameaçar a base? Escolha duas.
A) Substituir a escala dinâmica por uma capacidade fixa igual ao maior pico do último ano
B) Definir todo o grupo como Spot e fixar um único tipo de instância na zona mais barata
C) Definir um preço máximo Spot muito baixo para limitar o gasto do grupo inteiro
D) Definir uma política de instâncias mistas com base de quatro sob demanda e o restante em Spot
E) Permitir vários tipos de instância com a estratégia de alocação `price-capacity-optimized`

## 33 (marque 2)
Quarenta instâncias EC2 de homologação são usadas de segunda a sexta, das 8h às 18h, mas ficam ligadas o tempo todo e, mesmo no expediente, usam menos de 10% da CPU e da memória. Elas não fazem parte de grupos do Auto Scaling, e os dados nos volumes EBS devem ser preservados. Quais ações reduzem o custo com pouco esforço? Escolha duas.
A) Comprar instâncias reservadas de um ano para todas as instâncias de homologação
B) Migrar as instâncias para hosts dedicados e concentrá-las em menos servidores físicos
C) Encerrar as instâncias toda noite e recriá-las pela manhã a partir da AMI original
D) Agendar a parada e o início das instâncias por tag, com o Instance Scheduler on AWS
E) Trocar as instâncias por tamanhos menores, seguindo o AWS Compute Optimizer

## 34 (marque 1)
Uma aplicação de análise leva 25 minutos para carregar dados na memória. Ela é usada em alguns períodos do dia, e no resto do tempo a instância fica ociosa. A empresa não quer pagar computação ociosa nem esperar o carregamento a cada uso. O que fazer?
A) Trocar por uma instância expansível da família T com o mesmo volume de dados
B) Parar a instância entre os usos e iniciá-la pouco antes do próximo período
C) Reiniciar a instância entre os usos para liberar a memória e a CPU ociosas
D) Lançar a instância com hibernação ativada e hiberná-la entre os usos

## 35 (marque 1)
Um webhook recebe cerca de 3.000 chamadas por dia, em horários irregulares, e cada uma processa em 200 ms. Hoje ele roda em duas instâncias `t3.medium` atrás de um ALB. Qual arquitetura tem o menor custo?
A) Uma instância Spot com endereço IP elástico no lugar do ALB
B) As mesmas instâncias com um Savings Plan de três anos
C) Função Lambda com URL de função
D) Um serviço ECS no Fargate com duas tarefas pequenas atrás do ALB

## 36 (marque 2)
Funções Lambda em Python, sem bibliotecas compiladas, somam 400 milhões de execuções por mês. A memória foi definida em 3.008 MB por precaução, e os registros mostram uso máximo de 300 MB, quase todo em espera de rede. Quais mudanças reduzem o custo? Escolha duas.
A) Mudar a arquitetura das funções para arm64
B) Aumentar o tempo limite das funções para 15 minutos
C) Ajustar a memória com base em testes de duração e custo
D) Conectar as funções a uma VPC com gateway NAT próprio
E) Ativar simultaneidade provisionada para todas as funções

## 37 (marque 1)
Uma API em Java roda em 60 instâncias `m7i.large` com cobrança por Savings Plan de computação. A aplicação usa só bibliotecas Java puras, e a empresa quer melhor relação entre preço e desempenho sem trocar de serviço nem de modelo de compra. O que recomendar?
A) Migrar para instâncias `m8g` com AMI para Arm, após testes de carga
B) Migrar para instâncias `m7i.metal` e agrupar a API em um só servidor
C) Migrar para instâncias `x8g` do mesmo tamanho, após testes de carga
D) Migrar para instâncias `p5` e executar a API com aceleração de GPU

## 38 (marque 1)
Um serviço ECS no Fargate consome mensagens de uma fila SQS e pode repetir qualquer mensagem sem efeito colateral. A equipe não quer administrar instâncias e precisa cortar o custo de computação. Uma tarefa deve estar sempre ativa. O que fazer?
A) Dobrar a CPU de cada tarefa do Fargate e reduzir pela metade o número delas
B) Migrar o serviço para o Amazon EKS com perfis do Fargate para cada espaço de nomes
C) Trocar o cluster para instâncias EC2 Spot gerenciadas por um grupo próprio
D) Usar uma estratégia com base de uma tarefa no FARGATE e as demais no FARGATE_SPOT

## 39 (marque 1)
Uma empresa opera 300 contêineres no Fargate com uso constante de CPU e memória acima de 85% do reservado, dia e noite. A equipe já administra outros grupos de EC2 com automação madura e quer o menor custo de computação no ECS. Qual mudança faz sentido?
A) Executar as tarefas em EC2 com provedor de capacidade, posicionamento `binpack` e Savings Plans
B) Converter cada contêiner em uma função Lambda com simultaneidade provisionada constante
C) Manter o Fargate e reduzir a memória reservada de cada tarefa pela metade, sem outras mudanças
D) Executar as tarefas em EC2 com posicionamento `spread` e uma tarefa por instância

## 40 (marque 1)
Uma empresa tem licenças de um banco de dados comercial, cobradas por soquete físico, com direito de uso na nuvem. Ela quer reaproveitar essas licenças no EC2 e precisa comprovar em quais soquetes cada instância roda. Qual opção escolher?
A) Instâncias sob demanda em um grupo de posicionamento em cluster
B) Instâncias com licença incluída vendidas pela AWS
C) Hosts dedicados do EC2 (Dedicated Hosts)
D) Instâncias dedicadas do EC2 (Dedicated Instances)

## 41 (marque 1)
Um varejista precisa garantir 80 instâncias em uma zona específica durante as três semanas de uma campanha. Depois, a carga volta ao normal. Ele já tem um Compute Savings Plan com folga. Qual opção garante a capacidade sem compromisso de longo prazo?
A) Criar reservas de capacidade sob demanda e cancelá-las após a campanha
B) Comprar instâncias reservadas zonais de um ano para as 80 instâncias
C) Aumentar o compromisso do Savings Plan antes do início da campanha
D) Solicitar 80 instâncias Spot persistentes na zona desejada

## 42 (marque 1)
Um portal de RH mantém 20 instâncias ligadas o dia todo por causa de um pico conhecido: das 7h30 às 9h nos dias úteis. No resto do tempo, 4 bastam. A aplicação leva 10 minutos para iniciar, e reagir ao pico já causou lentidão. O que fazer?
A) Criar uma política de rastreamento de destino com meta de 50% de CPU
B) Criar ações agendadas que elevem a capacidade às 7h15 e a reduzam após as 9h
C) Comprar instâncias reservadas para as 20 instâncias da frota atual
D) Aumentar o tamanho das instâncias e reduzir a frota fixa de 20 para 10

## 43 (marque 1)
Um servidor interno de wiki roda em uma `m7i.large`. O CloudWatch mostra CPU média de 6%, com picos curtos de 40% algumas vezes ao dia, e uso de 5 GB de memória. O servidor precisa ficar sempre ligado. Qual troca reduz o custo sem prejudicar o uso?
A) Uma `t3.large`, com monitoramento dos créditos de CPU
B) Uma `m7i.xlarge`, com monitoramento da CPU nos picos
C) Uma `r7i.large`, com monitoramento da memória livre
D) Uma `c7i.large`, com monitoramento da CPU média

## 44 (marque 1)
Um cache próprio em EC2 usa instâncias `m7i.4xlarge`, com 16 vCPUs e 64 GB. A memória fica em 90%, e a CPU, em 8%. A frota cresce sempre por falta de memória. Qual família de instâncias reduz o custo para a mesma quantidade total de memória?
A) Família R, otimizada para memória
B) Família I, otimizada para armazenamento
C) Família G, com aceleração gráfica
D) Família C, otimizada para computação

## 45 (marque 1)
O AWS Compute Optimizer foi ativado há um mês para ajustar o tamanho de instâncias Linux. As recomendações não levam em conta o consumo de memória, e a equipe teme reduzir servidores que dependem dela. O que fazer para melhorar as recomendações?
A) Instalar o agente do CloudWatch nas instâncias e publicar a métrica de memória
B) Ativar os logs de fluxo da VPC e enviá-los ao Compute Optimizer
C) Ativar o monitoramento detalhado do EC2 em todas as instâncias da conta
D) Ativar as métricas de infraestrutura aprimoradas do Compute Optimizer

## 46 (marque 1)
Um relatório em contêiner roda uma vez por noite, leva 40 minutos e usa 8 GB de memória. Hoje ocupa uma instância EC2 ligada 24 horas. A equipe quer pagar só pela execução, não pode ser interrompida e não quer administrar servidores. Qual opção usar?
A) Instância EC2 reservada de um ano que executa o contêiner por cron
B) Tarefa do ECS no Fargate Spot iniciada pelo EventBridge Scheduler
C) Função Lambda com imagem de contêiner e 8 GB de memória
D) Tarefa do ECS no Fargate iniciada pelo EventBridge Scheduler

## 47 (marque 1)
Um fluxo do Step Functions valida pedidos: tem oito etapas, dura menos de 10 segundos, é idempotente e roda 50 milhões de vezes por mês. O custo por transição de estado ficou alto. Qual mudança reduz mais o custo mantendo o fluxo?
A) Usar fluxos do tipo Standard com menos novas tentativas
B) Usar uma fila SQS padrão antes de cada uma das oito etapas
C) Usar uma instância EC2 para iniciar as execuções em lotes
D) Usar fluxos do tipo Express no lugar do Standard

## 48 (marque 1)
Uma empresa comprou instâncias reservadas padrão de três anos. Após um ano, encerrou o produto que as usava, e nenhuma outra carga aproveita aquele tipo. Como recuperar parte do valor do compromisso restante?
A) Vender as reservas no Reserved Instance Marketplace
B) Cancelar as reservas no console e pedir o reembolso proporcional
C) Converter as reservas em um Compute Savings Plan equivalente
D) Trocar as reservas por outras de uma família diferente

## 49 (marque 1)
O time financeiro precisa analisar custos por hora e por recurso de todas as contas da organização, cruzar com dados internos em SQL e guardar o histórico por anos. Qual solução atende com baixo custo?
A) Exportar o Cost and Usage Report pelo AWS Data Exports para o S3 e consultar no Athena
B) Usar o Cost Explorer com agrupamento por serviço e baixar um CSV a cada mês
C) Consultar as métricas de cobrança estimada no CloudWatch com o Logs Insights
D) Criar orçamentos no AWS Budgets para cada recurso e guardar os alertas por e-mail

## 50 (marque 1)
Uma conta de testes não pode ultrapassar US$ 2.000 por mês. Ao chegar a 90%, algumas instâncias EC2 conhecidas devem parar sozinhas e o time deve receber um aviso, sem código próprio. O que configurar?
A) Um relatório salvo no Cost Explorer com filtro da conta e envio mensal ao time
B) Um monitor no Cost Anomaly Detection com limite de US$ 1.800 e assinatura por e-mail
C) Uma política de controle de serviços que negue despesas acima de US$ 2.000 na conta
D) Um orçamento no AWS Budgets com alerta em 90% e uma ação que pare as instâncias

## 51 (marque 2)
Uma empresa quer separar a fatura consolidada por centro de custo. Os recursos já têm a tag `CentroCusto`, mas ela não aparece no Cost Explorer, e alguns times usam grafias diferentes. Quais ações resolvem? Escolha duas.
A) Criar um grupo de recursos para cada centro de custo em todas as regiões
B) Ativar `CentroCusto` como tag de alocação de custos na conta de gerenciamento
C) Criar uma política de tags no AWS Organizations com os valores aceitos
D) Aplicar a tag `CentroCusto` em cada usuário do IAM que cria recursos
E) Ativar o AWS CloudTrail em todas as contas para registrar as tags criadas

## 52 (marque 1)
Um grupo empresarial tem 15 contas AWS pagas separadamente. Várias usam muito S3, e uma delas comprou Savings Plans que sobram à noite. O grupo quer pagar menos sem mover recursos entre contas. O que fazer?
A) Reunir as contas no AWS Organizations com faturamento consolidado
B) Pedir um cartão corporativo único como forma de pagamento das 15 contas
C) Criar funções do IAM entre contas para que todas usem os mesmos buckets
D) Compartilhar os Savings Plans com as outras contas pelo AWS RAM

## 53 (marque 1)
Um erro de configuração gerou gastos anormais no Lambda por dez dias, até a fatura chegar. O consumo da empresa varia muito, e limites fixos já causaram alarmes falsos. Qual serviço avisa cedo sobre desvios com menor esforço?
A) AWS Budgets, com um limite mensal fixo por serviço
B) AWS Cost Anomaly Detection, com assinatura de alertas
C) AWS Pricing Calculator, com a estimativa refeita a cada mês
D) AWS Trusted Advisor, com a verificação semanal de custos

## 54 (marque 1)
Uma organização com 50 contas recebe sugestões de economia de várias ferramentas: ajuste de tamanho, recursos ociosos e Savings Plans. Os valores se sobrepõem, e ninguém sabe a economia total real. Qual serviço reúne e prioriza essas recomendações?
A) AWS Service Quotas
B) AWS Cost Categories
C) AWS Cost Optimization Hub
D) AWS Billing Conductor

## 55 (marque 1)
Uma empresa comprou Savings Plans há seis meses. A diretoria pergunta duas coisas: se todo o compromisso está sendo usado e quanto do gasto elegível ainda é cobrado pela tarifa sob demanda. Onde obter as respostas com menor esforço?
A) Nos registros de eventos do CloudTrail da conta de gerenciamento
B) Nos relatórios de utilização e de cobertura de Savings Plans
C) Nas recomendações de compra de Savings Plans do console
D) Nas recomendações de tamanho do AWS Compute Optimizer

## 56 (marque 1)
Em uma organização com faturamento consolidado, a unidade de pesquisa comprou instâncias reservadas com verba própria. Por contrato, só a conta dela pode receber esse desconto, mesmo que sobrem horas. As demais contas devem continuar dividindo descontos entre si. O que configurar?
A) Marcar as reservas com uma tag de alocação de custos da unidade de pesquisa
B) Desativar o compartilhamento de descontos da conta de pesquisa nas preferências de faturamento
C) Aplicar uma SCP que impeça as outras contas de lançar o mesmo tipo de instância
D) Mover a conta de pesquisa para uma unidade organizacional separada das demais

## 57 (marque 1)
Um banco PostgreSQL de desenvolvimento é usado poucas horas por dia, em horários que ninguém consegue prever. A equipe aceita esperar alguns segundos na primeira conexão e não quer criar agendamentos. Qual opção tem o menor custo de computação?
A) RDS para PostgreSQL Multi-AZ com a menor instância
B) Aurora provisionado com instância reservada de um ano
C) Aurora serverless com capacidade mínima de 0,5 ACU
D) Aurora serverless com capacidade mínima de 0 ACU

## 58 (marque 1)
Uma startup vai lançar um jogo com DynamoDB. O tráfego pode ficar quase zerado por dias e subir muito se um influenciador falar dele. Não há histórico para prever capacidade. Qual modo de cobrança é o mais econômico e simples no início?
A) Modo provisionado, com capacidade mínima e sem auto scaling
B) Modo sob demanda, com pagamento por requisição
C) Modo provisionado, com capacidade igual ao pico esperado
D) Modo provisionado, com capacidade reservada de um ano

## 59 (marque 2)
Uma tabela DynamoDB da classe Standard, em uma única região, usa o modo sob demanda. Há um ano o tráfego segue uma curva diária suave, com uma base alta que nunca diminui. A empresa quer reduzir o custo de throughput. Quais ações tomar? Escolha duas.
A) Converter a tabela em tabela global com outra região
B) Mudar para o modo provisionado com auto scaling
C) Mudar para a classe Standard-IA do DynamoDB
D) Trocar as leituras eventuais por leituras consistentes
E) Comprar capacidade reservada para a base constante

## 60 (marque 1)
Uma loja guarda dez anos de histórico de pedidos em uma tabela DynamoDB de 12 TB. As leituras são poucas, mas precisam de poucos milissegundos, e o armazenamento responde por 85% do custo da tabela. A aplicação não pode ser alterada. O que fazer?
A) Reduzir a capacidade de leitura provisionada da tabela ao mínimo
B) Exportar a tabela para o S3 Glacier Instant Retrieval e apagá-la
C) Colocar um cluster DynamoDB Accelerator na frente da tabela
D) Mudar a classe da tabela para DynamoDB Standard-IA

## 61 (marque 1)
Uma tabela DynamoDB guarda sessões de usuários, inúteis após 24 horas. Um job percorre a tabela com Scan toda madrugada para apagá-las, consumindo muita capacidade. Alguma demora na exclusão é aceitável. Como reduzir o custo?
A) Criar um índice secundário global por data e fazer o job consultar por ele
B) Ativar o TTL em um atributo com a data de expiração e remover o job
C) Ativar o DynamoDB Streams e excluir cada sessão com uma função Lambda
D) Trocar o Scan do job por um Scan paralelo com mais segmentos

## 62 (marque 1)
Um banco RDS para MySQL de 500 GB é usado só no fechamento anual, por duas semanas. Hoje a equipe o deixa parado, mas ele volta a ligar sozinho, e o armazenamento provisionado segue na conta. Qual abordagem custa menos nos outros meses?
A) Converter a instância em Multi-AZ e parar somente a cópia em espera
B) Criar um snapshot manual, excluir a instância e restaurá-la no próximo fechamento
C) Parar a instância novamente a cada semana com uma função Lambda agendada
D) Criar uma réplica de leitura menor e parar a instância principal durante o ano

## 63 (marque 1)
Um cluster Aurora MySQL na configuração Standard processa muitos pagamentos. No último trimestre, as operações de E/S foram 45% do custo total do Aurora, e o valor varia a cada mês. Qual mudança reduz o custo e o torna mais previsível?
A) Mudar o cluster para a configuração Aurora I/O-Optimized
B) Reduzir o período de retenção de backup do cluster para um dia
C) Migrar o cluster para volumes EBS gp3 com IOPS provisionados
D) Adicionar réplicas do Aurora para dividir as operações de gravação

## 64 (marque 1)
Um portal de notícias faz as mesmas consultas de leitura milhares de vezes por minuto em um RDS para PostgreSQL. A equipe já dobrou o tamanho da instância duas vezes. Os resultados podem ter um minuto de atraso. Qual opção evita novos aumentos com melhor custo?
A) Ativar a implantação Multi-AZ de instância para dividir as leituras
B) Criar três réplicas de leitura do mesmo tamanho da instância principal
C) Aumentar os IOPS provisionados do armazenamento da instância
D) Guardar os resultados no Amazon ElastiCache com validade de um minuto

## 65 (marque 1)
Uma empresa paga caro por licenças Oracle em um sistema interno com esquema simples e poucos procedimentos. Quer um mecanismo de código aberto gerenciado na AWS, com pouca parada na virada. Qual plano atende?
A) Converter o esquema com o AWS SCT e migrar com o AWS DMS para o Aurora PostgreSQL
B) Instalar o Oracle em instâncias EC2 Spot e replicar com o Oracle Data Guard
C) Restaurar um backup do Oracle no Aurora PostgreSQL e trocar a conexão da aplicação
D) Migrar para o RDS para Oracle com licença incluída e instância Multi-AZ

## 66 (marque 2)
Analistas consultam com o Athena 10 TB de registros CSV no S3. Quase sempre filtram por data e usam 4 das 60 colunas, mas cada consulta lê tudo. O Athena cobra por dado lido. Quais mudanças reduzem mais o custo? Escolha duas.
A) Adicionar `LIMIT 100` ao final de todas as consultas
B) Dividir os arquivos CSV em milhões de arquivos de 10 KB
C) Mover os arquivos CSV para o S3 Glacier Flexible Retrieval
D) Converter os arquivos para Apache Parquet com compactação
E) Particionar os dados por data no S3 e no catálogo

## 67 (marque 1)
A fatura do RDS passou a mostrar uma cobrança de suporte estendido em um banco MySQL cuja versão principal perdeu o suporte padrão. A aplicação já foi testada na versão seguinte. Como eliminar a cobrança?
A) Atualizar o banco para uma versão principal ainda em suporte padrão
B) Comprar uma instância reservada para o banco na versão atual
C) Aplicar a versão secundária mais recente da mesma versão principal
D) Rebaixar o plano de suporte da conta de Enterprise para Developer

## 68 (marque 1)
Um banco RDS para PostgreSQL foi criado com 6 TB por receio de falta de espaço, mas usa 700 GB e cresce de forma irregular. Para o próximo banco com esse perfil, como evitar pagar por espaço vazio sem risco de parar por disco cheio?
A) Criar com 1 TB e adicionar uma réplica de leitura para guardar o excedente
B) Criar com 6 TB e reduzir o armazenamento quando o uso real for conhecido
C) Criar com 1 TB e ativar o auto scaling de armazenamento com um limite máximo
D) Criar com 1 TB e montar um EFS na instância para os arquivos do banco

## 69 (marque 1)
Uma empresa gasta um valor estável por hora com RDS para MySQL. Nos próximos meses vai mover parte para o Aurora e parte para o DynamoDB, talvez em outra região. Quer um desconto por compromisso que acompanhe essas mudanças. Qual opção escolher?
A) Database Savings Plans
B) Capacidade reservada do DynamoDB
C) Compute Savings Plans
D) Instâncias reservadas do RDS

## 70 (marque 1)
Instâncias em sub-redes privadas gravam 60 TB por mês no S3, na mesma região, passando por um gateway NAT. A cobrança de processamento de dados do NAT é o maior item da rede. Qual mudança reduz mais o custo?
A) Criar um endpoint de gateway do S3 e associá-lo às tabelas de rotas privadas
B) Criar um gateway NAT adicional em cada zona e dividir o tráfego entre eles
C) Criar um endpoint de interface do S3 em cada zona usada pelas instâncias
D) Mover as instâncias para sub-redes públicas com endereços IPv4 públicos

## 71 (marque 1)
Um ambiente de testes tem sub-redes privadas em três zonas, com um gateway NAT em cada uma. As instâncias só baixam pacotes pequenos algumas vezes por semana, e uma hora sem internet é aceitável. Como reduzir o custo mantendo um serviço gerenciado?
A) Trocar os três por uma instância NAT própria em cada zona do ambiente
B) Trocar os três por um gateway NAT regional que cubra as três zonas
C) Manter um único gateway NAT e apontar para ele as rotas das três zonas
D) Trocar os três por endpoints de interface para os repositórios da internet

## 72 (marque 1)
Duas VPCs na mesma região trocam 200 TB por mês, com instâncias na mesma zona de disponibilidade. Hoje usam o Transit Gateway só para essa conexão. Não há previsão de novas VPCs, e os blocos de IP não se sobrepõem. Como reduzir o custo?
A) Trocar o Transit Gateway por uma VPN entre as duas VPCs
B) Manter o Transit Gateway e ativar anexos em mais zonas de disponibilidade
C) Trocar o Transit Gateway por AWS PrivateLink nos dois sentidos
D) Trocar o Transit Gateway por emparelhamento de VPCs

## 73 (marque 2)
Um site distribui manuais em PDF direto do S3 para usuários do mundo todo. São 50 TB por mês, e os mesmos arquivos são baixados repetidamente. A saída de dados é o maior custo. Quais ações reduzem o custo e melhoram a latência? Escolha duas.
A) Distribuir os arquivos pelo CloudFront, com o bucket como origem privada
B) Replicar o bucket para cinco regiões e usar roteamento por latência no Route 53
C) Definir um tempo de cache longo para os PDFs e versionar o nome dos arquivos
D) Distribuir os arquivos pelo Global Accelerator, com um ALB na frente do bucket
E) Ativar o S3 Transfer Acceleration e publicar o endpoint acelerado no site

## 74 (marque 1)
Uma filial precisa acessar sistemas internos na AWS com criptografia. O tráfego é de cerca de 20 Mbps, a internet local é estável e o acesso deve funcionar ainda nesta semana. Qual conexão tem o menor custo?
A) Uma VPN de cliente da AWS com uma conexão por funcionário
B) Uma VPN site a site da AWS pela internet existente
C) Um Direct Connect hospedado de 50 Mbps por um parceiro
D) Um Direct Connect dedicado de 1 Gbps com VPN por cima

## 75 (marque 1)
Uma empresa transfere 300 TB por mês da AWS para o próprio data center por uma VPN na internet. A saída de dados pesa na fatura, e a velocidade oscila. O uso continuará por anos. Qual opção reduz o custo mensal e estabiliza a vazão?
A) Ativar a aceleração da VPN site a site com o Global Accelerator
B) Contratar um AWS Direct Connect com porta adequada ao volume
C) Baixar os dados pelo S3 Transfer Acceleration a partir do data center
D) Criar mais túneis VPN com ECMP em um Transit Gateway

## 76 (marque 1)
Uma empresa tem 25 microsserviços HTTP de baixo tráfego na mesma VPC, cada um com seu próprio Application Load Balancer e nome de domínio. A cobrança por hora dos balanceadores supera a das tarefas. Como reduzir o custo mantendo os domínios?
A) Usar um único ALB com regras por nome de host para cada grupo de destino
B) Remover os ALBs e apontar os domínios para os IPs privados das tarefas
C) Trocar cada ALB por um Gateway Load Balancer com um endpoint por serviço
D) Trocar cada ALB por um Network Load Balancer com um ouvinte TCP

## 77 (marque 2)
Uma auditoria achou 120 instâncias web com IPv4 público, embora todo o tráfego de clientes chegue por um ALB. Administradores usam SSH pelos IPs públicos, e há 30 IPs elásticos sem uso. As instâncias já alcançam os serviços da AWS por endpoints de VPC. Quais ações reduzem o custo com segurança? Escolha duas.
A) Trocar os IPs públicos automáticos por IPs elásticos fixos nas instâncias
B) Associar os 30 IPs elásticos livres a instâncias paradas da conta
C) Liberar os IPs elásticos que não estão associados a nenhum recurso
D) Remover os IPs públicos das instâncias e administrar pelo Session Manager
E) Criar um gateway NAT por instância e manter o acesso por SSH

## 78 (marque 1)
Milhares de tarefas em sub-redes privadas baixam 40 TB por mês de um fornecedor na internet que aceita IPv6. A VPC já tem IPv6. As tarefas não podem receber conexões iniciadas de fora, e o gateway NAT domina o custo. Qual mudança reduz mais o custo?
A) Enviar o tráfego IPv6 por um gateway de internet somente de saída
B) Enviar o tráfego IPv6 pelo gateway NAT com NAT64 ativado
C) Enviar o tráfego IPv6 por um gateway de internet comum com rota padrão
D) Enviar o tráfego IPv4 por um endpoint de gateway criado para o fornecedor

## 79 (marque 1)
Um cluster de simulação troca 500 TB por mês entre nós EC2 espalhados em três zonas. O trabalho pode ser refeito se falhar, e os resultados ficam no S3. A cobrança de transferência entre zonas é alta. O que recomendar?
A) Executar todos os nós em uma única zona, comunicando-se por IPs privados
B) Manter as três zonas e fazer os nós se comunicarem por IPs elásticos
C) Distribuir os nós em duas regiões ligadas por emparelhamento de VPCs
D) Manter as três zonas e ligar os nós por endpoints de interface próprios

## 80 (marque 1)
Uma API REST no API Gateway aciona o Lambda. Um dos parceiros, identificado por chave de API, envia requisições em excesso e eleva o custo de computação. Os outros não podem ser afetados. O que configurar com menor esforço?
A) Uma fila SQS entre o API Gateway e o Lambda para absorver o excesso
B) Um limite de taxa menor no estágio da API, igual para todos os métodos
C) Um plano de uso com limite de taxa e cota para a chave do parceiro
D) Uma simultaneidade reservada menor na função Lambda usada pela API