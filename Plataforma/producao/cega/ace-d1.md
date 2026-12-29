## 1 (marque 1)
Uma empresa acabou de criar seu recurso de organização. Três projetos antigos continuam em "Sem organização" e devem ficar sob a pasta `Legado`, sem recriar nada. O que fazer?
A) Renomear os projetos com o prefixo da pasta para que a organização os reconheça
B) Vincular os projetos à conta de faturamento da organização, o que os move para a hierarquia
C) Migrar os projetos para a pasta, com as permissões de mover e de criar projetos no destino
D) Exportar os recursos com o Cloud Asset Inventory e importá-los em projetos novos da pasta

## 2 (marque 1)
Cada diretoria deve criar as próprias subpastas e administrar os acessos nelas, sem interferir nas pastas das outras diretorias. Como delegar com o menor privilégio?
A) Conceder Administrador de pastas na organização a um grupo com todas as diretorias
B) Conceder Administrador da organização a um representante de cada diretoria
C) Conceder Proprietário ao grupo da diretoria em cada projeto existente na pasta
D) Conceder Administrador de pastas ao grupo de cada diretoria na pasta dela

## 3 (marque 1)
Logo após criar a organização com o Cloud Identity, percebeu-se que qualquer pessoa do domínio consegue criar projetos. Só a equipe de plataforma deveria poder. O que ajustar?
A) Reduzir para zero a cota de projetos das contas de faturamento usadas pelos demais usuários
B) Remover do domínio a função Criador de projetos na organização e concedê-la ao grupo da plataforma
C) Conceder a função Leitor da organização ao domínio para substituir as permissões atuais
D) Suspender no Admin Console o acesso ao Google Cloud de quem não é da plataforma

## 4 (marque 2)
O superadministrador do Cloud Identity vem sendo usado todos os dias para conceder funções IAM na organização. Quais duas mudanças seguem as práticas recomendadas? Escolha duas.
A) Compartilhar a senha do superadministrador entre os membros da equipe por um cofre corporativo
B) Exigir verificação em duas etapas no superadministrador
C) Conceder Proprietário ao superadministrador em cada projeto, retirando-o da organização
D) Delegar Administrador da organização a um grupo dedicado
E) Transformar o superadministrador em uma conta de serviço para automatizar as concessões

## 5 (marque 1)
Um projeto foi criado com o ID `loja-tset-01`, com erro de digitação. A empresa exige o ID correto porque ele aparece em nomes de recursos. O que fazer?
A) Pedir ao Administrador da organização que edite o ID
B) Excluir o projeto e restaurá-lo informando o novo ID
C) Executar `gcloud projects update` com o novo ID
D) Criar outro projeto com o ID certo e migrar tudo

## 6 (marque 1)
Ontem alguém excluiu por engano um projeto de homologação com várias VMs. A equipe quer recuperá-lo no menor tempo. O que fazer?
A) Reativar o faturamento, o que cancela a exclusão pendente
B) Abrir um chamado pedindo o backup automático do projeto
C) Restaurar o projeto com `gcloud projects undelete`
D) Criar outro projeto com o mesmo ID e aguardar os recursos

## 7 (marque 1)
O projeto `rede-central` nunca pode ser excluído por acidente, nem por quem tem a permissão de exclusão, até que alguém remova conscientemente a proteção. O que usar?
A) Uma garantia (lien) no projeto com a restrição de exclusão
B) Um alerta de log acionado quando o projeto for excluído
C) Um rótulo `protegido=true` aplicado ao projeto
D) Uma política de retenção de 30 dias na conta de faturamento

## 8 (marque 1)
Uma organização quer reproduzir no Google Cloud todo o organograma, com 14 níveis de pastas aninhadas. Qual orientação técnica está correta?
A) Criar uma organização filha para cada ramo que passe do décimo nível
B) Usar projetos dentro de projetos nos níveis que excederem o limite das pastas
C) Seguir o desenho, pois só o número de projetos por pasta tem limite de profundidade
D) Simplificar o desenho, pois pastas podem ser aninhadas em até 10 níveis

## 9 (marque 2)
Um projeto será movido da pasta `Teste` para a pasta `Producao`. O que acontece com os acessos IAM ligados a ele? Escolha duas.
A) Os vínculos da pasta `Teste` são copiados para a política do projeto
B) Os vínculos concedidos diretamente no projeto continuam valendo
C) Os vínculos herdados passam a ser os da pasta `Producao`
D) As contas de serviço do projeto são recriadas com novos e-mails
E) Todos os acessos são apagados até que um administrador os refaça

## 10 (marque 1)
Antes de mover um projeto entre pastas, você quer um relatório de quais políticas do IAM e da organização mudariam, sem executar a mudança. Que ferramenta usar?
A) Testes de conectividade do Network Intelligence Center
B) Painel do Personalized Service Health
C) Simulador de custos do Cloud Billing
D) Análise de movimentação do Cloud Asset Inventory

## 11 (marque 1)
A organização proíbe IP externo em VMs. O projeto `borda` precisa de uma exceção para duas VMs específicas, e o restante deve continuar bloqueado. O que fazer?
A) Conceder Administrador de rede do Compute aos responsáveis pelo projeto `borda`
B) Criar as duas VMs com o IP externo reservado antes e associado manualmente
C) Remover a restrição na organização e recriá-la em cada um dos outros projetos
D) Definir em `borda` uma política dessa restrição que permita só as duas VMs

## 12 (marque 1)
Após impor uma restrição que proíbe IP externo em VMs, a auditoria ainda encontra VMs antigas com IP externo. Qual é a explicação correta?
A) A restrição só passa a valer depois que os projetos são reiniciados
B) A restrição vale apenas para VMs criadas pelo console
C) A restrição não é retroativa e as VMs anteriores precisam de correção à parte
D) A restrição foi ignorada porque os donos dos projetos têm a função Proprietário

## 13 (marque 1)
A segurança quer aplicar uma restrição gerenciada em toda a organização, mas teme quebrar implantações. Primeiro é preciso ver o que seria bloqueado, sem bloquear. O que usar?
A) A política da organização em modo de simulação (dry run)
B) Um orçamento com notificação para cada projeto afetado
C) A mesma política aplicada só na pasta de produção
D) Uma política de negação do IAM com exceção para todos

## 14 (marque 1)
A empresa quer permitir somente clusters do GKE com atualização automática de nós ativada. Nenhuma restrição predefinida atende à regra. Qual é a solução preventiva?
A) Criar uma função personalizada sem a permissão de criar clusters
B) Criar um alerta sobre os logs de criação de clusters fora do padrão
C) Criar um rótulo obrigatório que informe se a atualização está ativada
D) Criar uma restrição personalizada na organização e impô-la

## 15 (marque 1)
Em uma organização criada neste ano, uma desenvolvedora recebe erro ao gerar uma chave para uma conta de serviço, embora tenha a função Administrador de chaves. Qual é a causa provável?
A) Chaves só podem ser geradas pelo superadministrador do Cloud Identity
B) A conta de serviço precisa ter faturamento próprio antes de receber chaves
C) Organizações novas já nascem com uma política que bloqueia a criação de chaves
D) O formato JSON foi descontinuado e só o formato P12 é aceito

## 16 (marque 2)
Descobriu-se que gerentes de projeto concedem funções IAM a contas pessoais do Gmail. A empresa quer impedir novas concessões desse tipo e eliminar as que já existem. O que fazer? Escolha duas.
A) Uma regra hierárquica de firewall que bloqueie os endereços do Gmail
B) Uma função personalizada que substitua Leitor nos projetos da empresa
C) Localizar os vínculos externos atuais e removê-los
D) Impor a restrição de compartilhamento por domínio na organização
E) A verificação em duas etapas obrigatória para os usuários do domínio

## 17 (marque 1)
Uma restrição da organização deve valer para todos os projetos, menos os de um conjunto marcado como laboratório, que muda toda semana e está espalhado em várias pastas. Qual é a solução de menor manutenção?
A) Mover os projetos de laboratório para fora da organização enquanto forem usados
B) Criar uma tag `ambiente=laboratorio` e usar uma regra condicional por tag na política
C) Manter uma política própria em cada projeto de laboratório e revisá-la toda semana
D) Criar um rótulo `ambiente=laboratorio` e citá-lo na regra condicional da política

## 18 (marque 1)
Um Administrador da organização tenta editar uma política da organização e o botão está desativado. Como resolver com a função adequada?
A) Conceder a ele Administrador de papéis da organização
B) Conceder a ele Editor em todos os projetos da organização
C) Conceder a ele Administrador de políticas da organização
D) Conceder a ele Administrador da conta de faturamento

## 19 (marque 1)
Todo projeto novo nasce com uma rede `default` e regras de firewall permissivas. A empresa quer que projetos futuros não tenham essa rede. O que fazer?
A) Impor a restrição `compute.skipDefaultNetworkCreation`
B) Impor a restrição `compute.vmExternalIpAccess`
C) Excluir a rede com uma tarefa agendada após cada criação
D) Reduzir para zero a cota de redes VPC em cada projeto criado

## 20 (marque 1)
Projetos da pasta `Regulado` só podem usar uma lista aprovada de serviços do Google Cloud, como Compute Engine e Cloud Storage. Os demais devem ser negados. O que configurar?
A) A restrição `gcp.restrictServiceUsage` na pasta, com os serviços permitidos
B) A restrição `gcp.resourceLocations` na pasta, com as regiões aprovadas
C) Um painel do Cloud Monitoring com o consumo de APIs de cada projeto
D) A desativação manual das APIs não aprovadas em cada projeto da pasta

## 21 (marque 1)
Uma empresa usa outro provedor de e-mail e só precisa de contas gerenciadas para as pessoas entrarem no Google Cloud, sem pagar por aplicativos de escritório. O que contratar?
A) Cloud Identity Free, com o domínio da empresa verificado
B) Google Workspace para todos, com o Gmail desativado
C) Contas pessoais do Google criadas com o e-mail da empresa
D) Uma conta de serviço para cada pessoa que usa o console

## 22 (marque 1)
A empresa já sincroniza usuários com o Cloud Identity e quer que a senha seja sempre validada pelo provedor de identidade corporativo, compatível com SAML. O que configurar?
A) Exportação semanal das senhas do diretório para o Admin Console
B) Logon único (SSO) com o provedor de identidade corporativo
C) Uma chave de conta de serviço por usuário para entrar no console
D) Federação de identidade de cargas de trabalho com um pool por área

## 23 (marque 1)
Uma funcionária foi desligada hoje. O acesso dela a todos os projetos deve ser cortado de uma vez, com possibilidade de preservar os dados da conta. Qual é a primeira ação?
A) Trocar as chaves de todas as contas de serviço da empresa
B) Excluir a conta dela imediatamente no Admin Console
C) Remover os vínculos IAM dela em cada um dos projetos
D) Suspender a conta dela no Admin Console

## 24 (marque 1)
Ao adotar o Cloud Identity, a empresa descobre que funcionários já tinham criado contas pessoais do Google usando o e-mail corporativo. Como trazer essas contas para a gestão da empresa?
A) Enviar solicitações pela ferramenta de transferência de usuários não gerenciados
B) Criar no Cloud Identity usuários com o mesmo e-mail, unindo as contas
C) Conceder a função Proprietário aos e-mails atuais até que as contas expirem
D) Pedir que cada um troque a própria senha pela senha padrão da empresa

## 25 (marque 2)
Pessoas de um provedor externo entram por um pool de identidade de colaboradores já configurado. Só quem está no grupo `auditores` do provedor deve ver um projeto. O que fazer? Escolha duas.
A) Criar um grupo do Google com os mesmos nomes e conceder a função a ele
B) Conceder a função ao `principalSet` do grupo no pool
C) Conceder a função a uma conta de serviço e distribuir a chave aos auditores
D) Conceder a função ao pool inteiro e pedir que os demais não acessem o projeto
E) Mapear os grupos do token para `google.groups` no provedor

## 26 (marque 1)
Um script de criação de projetos precisa saber quais APIs já estão ativadas em um projeto antes de prosseguir. Qual comando fornece essa lista?
A) `gcloud components list`
B) `gcloud services list --enabled`
C) `gcloud services list --available`
D) `gcloud projects describe ID`

## 27 (marque 1)
Uma integrante da plataforma deve poder ativar e desativar APIs em um projeto, sem criar nem alterar outros recursos. Que função conceder?
A) Editor do projeto
B) Consumidor do Service Usage
C) Administrador do Service Usage
D) Leitor do projeto

## 28 (marque 1)
Ao desativar uma API em um projeto, o `gcloud` responde que outros serviços ativados dependem dela. Qual é a conduta mais segura?
A) Verificar se os serviços dependentes estão em uso antes de desativar o conjunto
B) Usar `--force` logo de início, pois os dependentes voltam sozinhos quando chamados
C) Remover o faturamento do projeto por alguns minutos para liberar a dependência
D) Excluir as contas de serviço ligadas à API para desfazer o vínculo existente

## 29 (marque 1)
A criação de uma VM em `southamerica-east1-a` falha com `ZONE_RESOURCE_POOL_EXHAUSTED`. A cota do projeto está folgada e a VM pode ficar em qualquer zona da região. O que fazer?
A) Pedir aumento da cota regional de CPUs
B) Vincular o projeto a outra conta de faturamento
C) Desativar e reativar a API Compute Engine
D) Tentar criar a VM em outra zona da mesma região

## 30 (marque 2)
Um script recebe erros 429 de uma API porque ultrapassa o limite de chamadas por minuto, embora o total diário seja pequeno. Quais dois ajustes são recomendados no script? Escolha duas.
A) Mudar o script para uma conta com a função Proprietário
B) Repetir as chamadas com espera exponencial
C) Excluir recursos antigos do projeto para liberar cota
D) Criar projetos novos e alternar entre eles a cada erro
E) Distribuir as chamadas ao longo do tempo

## 31 (marque 1)
Analistas usam o BigQuery sob demanda e a empresa quer um limite diário de dados processados que bloqueie novas consultas ao ser atingido. O que configurar?
A) Um rótulo de custo em cada conjunto de dados consultado
B) Uma exportação detalhada do faturamento para outro projeto
C) Uma cota personalizada de consultas por dia no projeto
D) Um orçamento com alertas em 50%, 90% e 100% do valor diário

## 32 (marque 1)
A equipe quer ser avisada quando o uso de qualquer cota do Compute Engine passar de 80% do limite, antes que implantações falhem. Qual é a abordagem indicada?
A) Criar uma política da organização que limite o uso a 80%
B) Criar no Cloud Billing um orçamento de 80% do gasto mensal
C) Criar no Monitoring um alerta sobre as métricas de cota
D) Criar um rótulo com o limite de cada cota nos projetos

## 33 (marque 1)
Um analista deve solicitar aumentos de cota em vários projetos de uma pasta, sem poder administrar os recursos deles. Qual é a concessão adequada?
A) Administrador da organização
B) Administrador de cotas na pasta
C) Leitor de cotas na pasta
D) Editor em cada projeto da pasta

## 34 (marque 1)
Você vai definir a organização da rede: uma equipe central administrará a VPC e as áreas usarão as sub-redes em projetos próprios. Que função permite ativar um projeto host de VPC compartilhada?
A) Usuário de rede do Compute, nas sub-redes do projeto host
B) Administrador de VPC compartilhada do Compute, na organização ou pasta
C) Proprietário, em cada um dos projetos de serviço das áreas
D) Administrador de segurança do Compute, no projeto host

## 35 (marque 1)
Um novo ambiente será ligado por VPN ao data center, que usa vários blocos dentro de `10.0.0.0/8`. Qual é o tipo de VPC mais adequado para evitar conflito de endereços?
A) VPC em modo personalizado, com intervalos escolhidos pela equipe
B) Uma VPC por sub-rede, todas com o mesmo intervalo do data center
C) VPC em modo automático, com uma sub-rede em cada região
D) Rede `default` do projeto, com as regras de firewall revisadas

## 36 (marque 1)
Uma VPC em modo automático ganha sub-redes em regiões que a empresa não usa. A equipe quer parar com isso sem recriar a rede nem mover as VMs. O que fazer?
A) Reduzir a cota de sub-redes para o total atual da rede
B) Converter a rede para o modo personalizado
C) Alternar a rede para o modo personalizado só nas regiões não usadas
D) Excluir a rede e importá-la em modo personalizado

## 37 (marque 1)
Você precisa saber em quais zonas de uma região o tipo de máquina `n2-standard-8` é oferecido, para um script de implantação. O que usar?
A) `gcloud compute instances list` com filtro por nome e zona
B) `gcloud compute instance-templates list` com filtro por região
C) `gcloud compute machine-types list` com filtro por nome e zona
D) `gcloud compute regions describe` com o nome da região

## 38 (marque 1)
Você vai configurar o Google Cloud Observability para dezenas de projetos. Onde ficam guardados os painéis e as políticas de alerta criados em uma visão com vários projetos?
A) No projeto de escopo, que reúne os projetos monitorados
B) Em um bucket do Cloud Storage criado pelo próprio serviço
C) Na organização, disponíveis automaticamente a todos os projetos
D) Em cada projeto monitorado, com uma cópia de cada painel

## 39 (marque 2)
A segurança quer receber, em um só projeto, os logs de auditoria de todos os projetos atuais e futuros da organização, com pouca manutenção. O que configurar? Escolha duas.
A) Um coletor agregado na organização, incluindo os recursos filhos
B) Um coletor em cada projeto, criado por um script agendado
C) Permissão de gravação no destino para a identidade do coletor
D) Um painel do Monitoring com o total de logs por projeto
E) Uma exportação manual mensal do Explorador de registros

## 40 (marque 1)
Ao configurar a observabilidade de um projeto, a equipe pede que os logs de aplicação do bucket `_Default` fiquem disponíveis por 90 dias. O que fazer?
A) Aumentar o intervalo de atualização das métricas para 90 dias
B) Alterar a retenção do bucket `_Default` para 90 dias
C) Manter a configuração, pois o padrão do bucket já é de 90 dias
D) Alterar a retenção do bucket `_Required` para 90 dias

## 41 (marque 1)
Uma automação deve reagir em segundos sempre que uma regra de firewall for criada ou alterada em qualquer projeto da organização. O que configurar no Cloud Asset Inventory?
A) Uma pesquisa salva no console que liste as regras de firewall
B) Um feed de recursos que publique mudanças no Pub/Sub, por tipo
C) Uma consulta ao histórico de recursos no fim de cada semana
D) Uma exportação diária dos recursos para uma tabela do BigQuery

## 42 (marque 1)
Uma regra de firewall foi alterada há cerca de duas semanas e ninguém sabe como ela era antes. O Cloud Asset Inventory está ativo. Como descobrir a configuração anterior?
A) Abrir o painel de recomendações do Active Assist
B) Consultar o histórico do recurso no Cloud Asset Inventory
C) Restaurar o snapshot mais recente da rede VPC
D) Consultar os registros de fluxo da VPC do período

## 43 (marque 2)
Um operador iniciante quer perguntar, em linguagem natural e dentro do console, quais recursos existem no projeto e receber ajuda para analisá-los. O que preparar para ele? Escolha duas.
A) Ativar a API Gemini Cloud Assist no projeto
B) Gerar uma chave de conta de serviço para o operador
C) Conceder Proprietário do projeto ao operador
D) Criar um cluster do GKE para hospedar o modelo
E) Conceder a função Usuário do Gemini Cloud Assist

## 44 (marque 1)
Uma pessoa sem domínio próprio, sem Google Workspace e sem Cloud Identity começa agora no Google Cloud com um endereço do Gmail, mas quer usar recursos de organização. O que é verdade?
A) Ela pode ter uma organização independente (standalone), sem domínio
B) Ela precisa registrar um domínio antes de criar qualquer projeto
C) Ela precisa contratar o Google Workspace para ter uma organização
D) Ela pode converter o próprio projeto em organização pelo console

## 45 (marque 1)
Você alterna várias vezes ao dia entre dois clientes, cada um com conta, projeto e zona diferentes no `gcloud`. Como reduzir erros nessa troca?
A) Executar `gcloud init` do zero toda vez que mudar de cliente
B) Criar uma configuração nomeada por cliente e ativar a que for usar
C) Reinstalar a CLI em duas pastas, uma para cada cliente
D) Usar uma única conta com função Editor nos dois clientes

## 46 (marque 1)
Em um computador emprestado, onde não se pode instalar nada, você precisa executar alguns comandos `gcloud` e `kubectl` em um projeto. O que usar?
A) Cloud Shell, pelo navegador
B) Uma chave de conta de serviço salva no computador
C) Uma VM nova com a CLI instalada por script
D) O aplicativo Google Cloud no celular, como roteador

## 47 (marque 1)
Avisos importantes do Google sobre segurança e suspensão chegam só ao antigo administrador. A empresa quer que cada categoria de aviso vá para o grupo responsável. O que configurar?
A) Contatos essenciais na organização, por categoria de aviso
B) Canais de notificação do Cloud Monitoring em cada projeto
C) Um filtro de encaminhamento na caixa do antigo administrador
D) A função Leitor da organização para os grupos responsáveis

## 48 (marque 1)
Um tutorial pede o número do projeto, e não o ID, para montar o e-mail de um agente de serviço. Como obtê-lo por linha de comando?
A) `gcloud iam service-accounts list --project=ID`
B) `gcloud billing projects describe ID`
C) `gcloud projects describe ID --format='value(projectNumber)'`
D) `gcloud config get-value project`

## 49 (marque 1)
Um grupo empresarial tem duas empresas com CNPJ próprio, que precisam pagar em separado, cada uma com sua fatura e forma de pagamento. Os projetos ficam na mesma organização. O que criar?
A) Uma conta de faturamento única, com um rótulo de empresa em cada projeto
B) Uma conta de faturamento por empresa, com os projetos vinculados à respectiva conta
C) Uma conta de faturamento única, com um orçamento separado para cada empresa
D) Uma organização por empresa, ambas usando a mesma conta de faturamento

## 50 (marque 1)
Um script cria projetos e precisa vinculá-los à conta de faturamento da empresa antes de ativar APIs pagas. Que comando executa esse vínculo?
A) `gcloud projects add-iam-policy-binding`
B) `gcloud billing accounts list`
C) `gcloud billing projects link`
D) `gcloud config set billing/quota_project`

## 51 (marque 1)
No meio do mês, um projeto passou da conta de faturamento A para a conta B. O financeiro pergunta onde aparecem os custos. O que responder?
A) O uso anterior à troca fica na conta A e o posterior, na conta B
B) O mês é dividido igualmente entre as contas, sem relação com a data
C) Todo o mês passa para a conta B, que é a conta vigente no fechamento
D) Todo o mês permanece na conta A, e a B só começa no mês seguinte

## 52 (marque 1)
Para economizar, alguém sugere desativar o faturamento de um projeto que ainda tem VMs, discos e buckets importantes. Qual é o principal risco?
A) Os recursos seguem ativos e a cobrança fica acumulada para depois
B) O projeto passa a usar a conta de faturamento da pasta em que está
C) As VMs param, mas todos os dados ficam guardados de graça para sempre
D) Os serviços param e recursos podem ser removidos sem recuperação

## 53 (marque 1)
O projeto de produção não pode perder nem trocar a conta de faturamento por engano. Qual recurso do próprio Cloud Billing atende?
A) Criar um orçamento exclusivo do projeto com alerta de 100%
B) Adicionar o rótulo `producao` ao projeto
C) Bloquear o vínculo entre o projeto e a conta
D) Ativar a exportação detalhada para o BigQuery

## 54 (marque 1)
Uma controladora financeira precisa ver custos e faturas de todos os projetos pagos por uma conta, sem alterar vínculos nem acessar recursos. Que função conceder na conta de faturamento?
A) Administrador da conta de faturamento
B) Leitor da conta de faturamento
C) Usuário da conta de faturamento
D) Criador de contas de faturamento

## 55 (marque 1)
A equipe de FinOps deve criar e editar orçamentos em uma conta de faturamento, sem gerenciar pagamentos nem o acesso de outras pessoas. Qual função é a mais adequada?
A) Administrador da conta de faturamento
B) Gerenciador de faturamento do projeto
C) Gerente de custos da conta de faturamento
D) Leitor da conta de faturamento

## 56 (marque 1)
O responsável por um projeto quer ser avisado antes de estourar o orçamento mensal, com base no ritmo atual de gastos. Como configurar o alerta?
A) Usar uma exportação de preços com consulta no fim do mês
B) Usar um limite do tipo previsto em 100% do orçamento
C) Usar um limite do tipo real em 100% do orçamento
D) Usar um orçamento de período personalizado com limite previsto

## 57 (marque 2)
Um projeto de testes, descartável, deve ter os serviços pagos interrompidos automaticamente quando o gasto atingir o orçamento de alertas. Quais duas peças formam a solução? Escolha duas.
A) Orçamento conectado a um tópico do Pub/Sub
B) Política da organização que negue a criação de recursos quando houver um alerta ativo
C) Orçamento com alertas por e-mail para o grupo de administradores do projeto e do financeiro
D) Exportação padrão do faturamento para o BigQuery com um painel atualizado diariamente
E) Função acionada pelo tópico que desvincula o faturamento

## 58 (marque 1)
O gasto de um projeto cresce de forma sazonal, e a equipe quer que o orçamento de cada mês seja igual ao que foi gasto no mês anterior, sem edição manual. O que escolher?
A) Um orçamento por serviço, cada um com valor fixo
B) Um limite previsto de 200% sobre um valor fixo
C) O tipo de valor especificado, com o maior gasto do ano
D) O tipo de valor baseado no gasto do último período

## 59 (marque 1)
Uma startup tem créditos promocionais, e por isso o orçamento nunca dispara alertas. Ela quer acompanhar o consumo como se não houvesse créditos. O que ajustar?
A) Vincular o projeto a uma conta sem créditos
B) Trocar os limites de reais para previstos
C) Aumentar o valor do orçamento no total dos créditos
D) Desmarcar os créditos no escopo do orçamento

## 60 (marque 1)
O financeiro precisa saber, por SQL, quanto custou cada VM e cada disco individualmente no mês. Que exportação de faturamento ativar?
A) Exportação de custo de uso padrão
B) Exportação de custo de uso detalhada
C) Exportação de preços
D) Exportação de logs de auditoria

## 61 (marque 1)
Uma empresa vai ativar hoje, pela primeira vez, a exportação padrão de custos para o BigQuery e quer também os dados desde o início do mês passado. Que escolha é decisiva?
A) Criar o conjunto de dados na região mais próxima do financeiro
B) Criar uma tabela com os custos passados dentro do conjunto exportado
C) Criar o conjunto de dados em um local multirregional, US ou EU
D) Criar antes um orçamento retroativo com início no mês passado

## 62 (marque 1)
Você quer cruzar, no BigQuery, o consumo exportado com o preço de lista de cada SKU aplicável à sua conta. Que dado adicional exportar?
A) Os metadados do Cloud Asset Inventory
B) As métricas de uso do Cloud Monitoring
C) Os documentos de fatura em PDF
D) Os dados de preços do Cloud Billing

## 63 (marque 1)
Recursos de vários centros de custo convivem no mesmo projeto. O financeiro quer ver o gasto de cada centro nos relatórios de faturamento, com pouco esforço. O que fazer?
A) Aplicar o rótulo `centro-custo` aos recursos e agrupar por ele
B) Escrever o centro de custo na descrição de cada recurso
C) Criar uma conta de faturamento para cada centro de custo
D) Aplicar tags de rede com o nome do centro de custo às VMs

## 64 (marque 2)
Várias equipes dividem um cluster do GKE, cada uma em um namespace. A empresa quer consultar por SQL o custo de cada namespace. O que ativar? Escolha duas.
A) A alocação de custos do GKE no cluster
B) Um orçamento com filtro pelo serviço Compute Engine
C) A exportação detalhada do faturamento para o BigQuery
D) Uma cota de recursos em cada namespace
E) O escalonamento automático vertical de Pods

## 65 (marque 2)
Um orçamento da conta de faturamento deve alertar o time de dados apenas sobre o gasto do BigQuery em dois projetos. Como configurar? Escolha duas.
A) Restringir o escopo do orçamento ao serviço BigQuery
B) Mover os dois projetos para uma pasta chamada BigQuery
C) Desativar as outras APIs nos dois projetos
D) Restringir o escopo do orçamento aos dois projetos
E) Definir a cota de consultas dos dois projetos como valor do orçamento

## 66 (marque 1)
O financeiro recebeu a fatura do mês e quer conferir o total, projeto a projeto, com descontos e créditos discriminados, sem escrever consultas. Onde olhar?
A) No painel de cotas de cada projeto
B) Na calculadora de preços do Google Cloud
C) Na tabela de custos do Cloud Billing
D) No histórico do Cloud Asset Inventory

## 67 (marque 1)
Uma arquiteta precisa estimar o custo mensal de uma solução que ainda não existe, para aprovação do orçamento. Que ferramenta usar?
A) Recomendações do Active Assist
B) Relatórios do Cloud Billing
C) Calculadora de preços do Google Cloud
D) Exportação de custos para o BigQuery

## 68 (marque 1)
O faturamento de um projeto deve sair da conta atual e ir para outra. O operador é Proprietário do projeto. O que ainda é necessário na conta de destino?
A) Ser superadministrador do Cloud Identity da empresa
B) Ser Administrador da organização que contém o projeto
C) Ser ao menos Usuário da conta de faturamento de destino
D) Ser Leitor da conta de faturamento de destino

## 69 (marque 1)
O único Administrador da conta de faturamento saiu da empresa, e ninguém consegue gerenciar pagamentos. Que prática teria evitado o problema com menor privilégio?
A) Guardar a senha do administrador em um documento comum
B) Conceder a função a todos os donos de projetos
C) Conceder a função a um grupo com mais de um responsável
D) Vincular os projetos a duas contas de faturamento ao mesmo tempo

## 70 (marque 1)
Um revendedor paga uma conta de faturamento principal e quer separar as cobranças de cada cliente final, mantendo o pagamento consolidado. Que recurso usar?
A) Orçamentos, um por cliente, com alertas
B) Perfis de pagamento, um por projeto
C) Pastas com o nome de cada cliente
D) Subcontas de faturamento, uma por cliente

## 71 (marque 1)
Um script precisa executar um único comando `gcloud` em outro projeto, sem alterar o projeto padrão da configuração ativa. O que fazer?
A) Executar antes `gcloud config set project ID`
B) Passar `--project=ID` no comando
C) Executar antes `gcloud auth login`
D) Criar um rótulo com o ID no projeto padrão