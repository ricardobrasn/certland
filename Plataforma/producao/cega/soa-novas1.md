## 1 (marque 1)
Uma empresa quer que incidentes em aplicações na AWS sejam investigados automaticamente, com correlação entre métricas, logs e implantações recentes, e que a causa provável e um plano de mitigação fiquem prontos para o plantão. Qual serviço foi feito para isso?
A) AWS Trusted Advisor
B) AWS Config
C) AWS Compute Optimizer
D) AWS Ops Agent (antigo AWS DevOps Agent)

## 2 (marque 1)
O AWS Ops Agent (antigo AWS DevOps Agent) concluiu uma investigação e gerou um plano de mitigação. No Agent Space, as ações diretas (directed actions) estão desativadas. O que acontece com as mudanças do plano que alteram recursos da AWS?
A) São convertidas em um stack do CloudFormation implantado na próxima janela
B) São aplicadas logo após a investigação, com a função de administrador da conta
C) São aplicadas em etapas, com uma aprovação da equipe antes de cada uma
D) Aparecem como etapas manuais, com o comando da AWS CLI para a equipe executar

## 3 (marque 1)
Uma função Lambda com 256 MB redimensiona imagens e leva 12 segundos por arquivo, quase todos gastos em cálculo. Os logs mostram uso máximo de 110 MB de memória. A equipe precisa reduzir a duração sem mudar o código. O que ajustar?
A) Aumentar a memória configurada na função
B) Reduzir a memória para perto dos 110 MB usados
C) Aumentar o tempo limite de execução da função
D) Ativar a simultaneidade provisionada na função

## 4 (marque 1)
Para aumentar a resiliência, a equipe incluiu uma sub-rede da zona C no grupo do Auto Scaling, que já usava as zonas A e B. As instâncias da zona C são registradas no target group do ALB, mas ficam com o estado `unused` e o motivo `Target.NotInUse`, sem receber tráfego. O que corrigir?
A) Ativar o balanceamento entre zonas no ALB
B) Aumentar o período de tolerância do grupo do Auto Scaling
C) Habilitar no ALB uma sub-rede da zona C
D) Liberar o ALB no grupo de segurança das instâncias

## 5 (marque 1)
Um banco RDS para PostgreSQL precisa poder ser restaurado em outra Região para um instante recente à escolha, e perder um dia de dados é inaceitável. O tempo de recuperação aceito é de várias horas, e o orçamento não comporta uma instância ligada na segunda Região. Qual opção atende?
A) Criar uma réplica de leitura do banco na segunda Região
B) Ativar a implantação Multi-AZ na instância de origem
C) Replicar os backups automáticos do RDS para a segunda Região
D) Copiar um snapshot manual por dia para a segunda Região

## 6 (marque 1)
Um bucket versionado tem 2 TB em objetos atuais, mas a fatura mostra 11 TB, porque os mesmos arquivos são regravados várias vezes ao dia. A empresa precisa poder recuperar versões anteriores por 30 dias e não usa as mais antigas. Qual regra de ciclo de vida reduz o custo e mantém a proteção?
A) Expirar as versões não atuais 30 dias após serem substituídas
B) Remover os marcadores de exclusão que ficaram sem versões
C) Expirar as versões atuais dos objetos 30 dias após a criação
D) Mover as versões atuais para o S3 Glacier Deep Archive em 30 dias

## 7 (marque 1)
A replicação entre Regiões do Amazon ECR foi ativada ontem de us-east-1 para eu-west-1. Um deploy em eu-west-1 falha porque a imagem `api:2.4`, enviada no mês passado, não existe lá. Imagens enviadas hoje aparecem normalmente. Há centenas de imagens antigas na mesma situação. Qual é a correção com menor esforço?
A) Criar manualmente os repositórios na Região de destino
B) Excluir a regra de replicação e criá-la de novo com um filtro
C) Iniciar um replication backfill para a Região de destino
D) Tornar mutáveis as tags dos repositórios das duas Regiões

## 8 (marque 1)
Duas equipes vão usar o AWS Ops Agent (antigo AWS DevOps Agent). A equipe de pagamentos não pode ter investigações nem recursos visíveis à equipe de marketing, e cada uma tem as próprias contas AWS e integrações. Como organizar?
A) Um único Agent Space, com uma skill que peça para ignorar a outra equipe
B) Um único Agent Space, com um nome de investigação diferente para cada equipe
C) Um Agent Space para cada Região usada, com as duas equipes em todos eles
D) Um Agent Space para cada equipe, com contas, integrações e usuários próprios

## 9 (marque 1)
Sempre que o AWS Ops Agent (antigo AWS DevOps Agent) concluir uma investigação, a empresa quer iniciar automaticamente uma máquina de estados do Step Functions que abre uma tarefa interna. Qual abordagem exige menos componentes?
A) Uma regra do EventBridge para o evento de investigação concluída
B) Um filtro de assinatura do CloudWatch Logs que chame uma função Lambda
C) Um agendamento do EventBridge que consulte investigações a cada minuto
D) Um webhook do Agent Space configurado com a URL da máquina de estados

## 10 (marque 1)
Uma distribuição do CloudFront usa todos os pontos de presença, e a maior parte dos usuários está no Brasil. Para cortar custos, um analista propõe mudar para a Price Class 200. O que a equipe deve esperar dessa mudança?
A) Latência maior no Brasil, atendido por pontos de fora da América do Sul
B) Bloqueio dos usuários do Brasil, que passariam a receber o erro 403
C) Perda do cache no Brasil, com as requisições enviadas direto à origem
D) Latência igual no Brasil, pois só a Price Class 100 exclui a América do Sul

## 11 (marque 1)
A taxa de acerto do CloudFront é quase zero para as imagens geradas por uma aplicação. O comportamento usa uma política de cache própria, com TTL mínimo 0, TTL padrão de 24 horas e nenhum cookie, cabeçalho ou query string na chave. Os logs mostram sempre Miss para a mesma URL. O que verificar primeiro?
A) Se a origem envia `Cache-Control: no-store` ou `private` nas respostas
B) Se a distribuição usa HTTP/2 ou HTTP/3 com os navegadores
C) Se a compressão está ativada no comportamento
D) Se os clientes enviam cookies de sessão diferentes nas requisições das imagens

## 12 (marque 1)
O tráfego entre VPCs passa por um transit gateway e por firewalls stateful próprios, em duas zonas de uma VPC de inspeção. Conexões entre instâncias da mesma zona funcionam, mas as que cruzam zonas falham. Um dos firewalls registra respostas de conexões que ele nunca viu começar. O que fazer?
A) Criar um segundo transit gateway só para o tráfego de volta
B) Liberar as portas efêmeras nos security groups das instâncias
C) Ativar o appliance mode nos anexos das VPCs das instâncias
D) Ativar o appliance mode no anexo da VPC de inspeção