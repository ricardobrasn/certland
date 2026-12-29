## 1 (marque 1)
Uma empresa usa o data lake do Microsoft Sentinel desde junho de 2026. Um cientista de dados precisa criar e agendar trabalhos nele. Ele já consulta os dados. Qual função do Microsoft Entra atende com menor privilégio?
A) Leitor de Segurança
B) Leitor Global
C) Operador de Segurança
D) Administrador de Segurança

## 2 (marque 1)
Para reduzir custos, um administrador mudou a tabela de logs de firewall da camada de análise para a camada Data Lake. Que efeito o SOC deve esperar?
A) As regras de análise que consultam a tabela deixam de funcionar
B) As regras de análise continuam ativas, com atraso de até uma hora
C) As consultas deixam de existir, até a tabela voltar à camada anterior
D) Os dados antigos são apagados, e só os novos vão para o lago

## 3 (marque 1)
Daqui em diante, os analistas precisam de 180 dias de eventos de `DeviceProcessEvents` na busca avançada. A mesma tabela também alimentará regras de análise do Sentinel. O workspace do Sentinel está integrado ao portal do Defender. O que fazer?
A) Exportar os resultados da busca avançada em CSV todos os meses
B) Aumentar a retenção de análise da tabela para 180 dias no Sentinel
C) Enviar a tabela somente para a camada Data Lake por 180 dias
D) Contar com a retenção incluída na licença do Defender XDR

## 4 (marque 1)
A equipe mantém regras de análise e pastas de trabalho próprias em um repositório do GitHub. Cada alteração aprovada deve chegar sozinha ao workspace do Sentinel, sem que a equipe escreva a integração. O que configurar?
A) Uma solução do Hub de conteúdo com o nome do repositório
B) Uma conexão em Repositórios, no gerenciamento de conteúdo
C) Uma regra de automação com o gatilho de incidente criado
D) Uma importação manual dos arquivos JSON a cada alteração

## 5 (marque 2)
Você vai trazer logs do AWS CloudTrail para o Sentinel com o conector Amazon Web Services S3. O ambiente da AWS já foi preparado pelo script do conector. Quais dois dados da AWS você informa na página do conector? Escolha duas.
A) A senha do usuário raiz da conta que tem o CloudTrail
B) A URL da fila SQS que recebe as notificações
C) O endereço IP público da instância que gera os logs
D) A chave de acesso de um usuário IAM administrador
E) O ARN da função IAM criada para o Sentinel

## 6 (marque 1)
Uma plataforma própria de inteligência precisa enviar ao Sentinel indicadores, agentes de ameaça e relações entre eles, em formato STIX. O conector Threat Intelligence Platforms, usado até ser descontinuado, só levava indicadores. O que adotar?
A) O conector Threat Intelligence - TAXII Export
B) A API de ingestão de logs, em uma tabela `_CL` própria
C) A API de carregamento de inteligência contra ameaças do Sentinel
D) A API de indicadores do Microsoft Defender for Endpoint

## 7 (marque 1)
Os alertas de uma detecção personalizada sobre `DeviceProcessEvents` saem sem a árvore de processos e sem o escopo do grupo de dispositivos. A consulta termina com `summarize count() by DeviceName`. Como corrigir, mantendo a agregação?
A) Incluir `arg_max(Timestamp, ReportId)` e agrupar também por `DeviceId`
B) Incluir `distinct DeviceName` antes da agregação feita pela consulta
C) Incluir `ago(30d)` como filtro de tempo no início da consulta
D) Incluir `take 100` no fim e ordenar o resultado por `DeviceName`

## 8 (marque 1)
Um usuário recebe no Microsoft Authenticator um pedido de MFA que não iniciou e o denuncia como suspeito. O recurso de denúncia de atividade suspeita está habilitado no Microsoft Entra. Qual é o efeito na conta?
A) A conta é excluída do diretório, e o administrador deve restaurá-la
B) O risco do usuário passa a alto, e as políticas de risco podem agir
C) O pedido é só ignorado, e nada fica registrado para a investigação
D) O método de MFA é removido, e o usuário precisa registrar outro

## 9 (marque 1)
Um funcionário investigado continua trabalhando e pode apagar mensagens e arquivos. A apuração no eDiscovery do Purview vai durar meses. Como preservar a caixa postal e o OneDrive dele durante esse tempo?
A) Criar uma política de retenção legal (hold) no caso de eDiscovery
B) Exportar uma única vez o resultado de uma busca de conteúdo
C) Aplicar um rótulo de confidencialidade aos arquivos do usuário
D) Aumentar a duração da política de retenção do log de auditoria

## 10 (marque 1)
Uma máquina virtual do Azure foi comprometida e já está isolada. A equipe vai recriá-la a partir de uma imagem limpa, mas a perícia precisa examinar os arquivos do sistema depois. O que fazer antes de excluir a máquina?
A) Exportar as métricas de CPU e de rede da máquina
B) Exportar o modelo ARM com a configuração da máquina
C) Criar um instantâneo (snapshot) do disco do sistema
D) Exportar o Log de Atividades do grupo de recursos

## 11 (marque 1)
Uma conta comprometida já teve a senha redefinida e as sessões revogadas. Na revisão, você encontra no Microsoft Entra ID um dispositivo que o invasor registrou em nome dela durante o ataque. Qual ação corta o uso desse dispositivo e preserva o registro para a apuração?
A) Isolar o dispositivo no Defender para Endpoint
B) Desabilitar o dispositivo no Microsoft Entra ID
C) Excluir o dispositivo no Microsoft Entra ID
D) Renomear o dispositivo no Microsoft Entra ID

## 12 (marque 1)
Uma conta comprometida disparou spam e foi impedida pelo Microsoft 365 de enviar mensagens. A senha já foi trocada, a MFA está ativa e as regras maliciosas foram removidas. A usuária recebe emails, mas os envios voltam com o erro 550 5.1.8. O que fazer?
A) Desbloquear a conta na página Entidades restritas do Defender
B) Atribuir de novo a licença do Exchange Online à usuária
C) Liberar as mensagens da usuária na quarentena do Defender
D) Criar uma permissão para o endereço na lista do locatário

## 13 (marque 1)
Você investiga beaconing e precisa calcular o intervalo entre conexões consecutivas de cada par dispositivo e destino em `DeviceNetworkEvents`. Depois de `sort by DeviceId asc, RemoteIP asc, Timestamp asc`, qual trecho faz esse cálculo?
A) `extend Intervalo = Timestamp - prev(Timestamp) | where isnotnull(Intervalo) | project DeviceId, RemoteIP, Timestamp, Intervalo`
B) `extend Intervalo = iff(DeviceId == prev(DeviceId) and RemoteIP == prev(RemoteIP), Timestamp - prev(Timestamp), timespan(null))`
C) `summarize Intervalo = max(Timestamp) - min(Timestamp), Conexoes = count() by DeviceId, RemoteIP | project DeviceId, RemoteIP, Intervalo`
D) `extend Intervalo = iff(DeviceId == next(DeviceId) or RemoteIP == next(RemoteIP), Timestamp - prev(Timestamp), timespan(null))`

## 14 (marque 1)
Seu locatário usa o data lake do Sentinel desde junho de 2026. Você quer descobrir, no grafo de busca (hunting graph) do Defender, os nós que aparecem no maior número de caminhos até bancos de dados SQL, para reforçar primeiro esses pontos. Qual cenário predefinido escolher?
A) Critical identities with storage access
B) Paths to domain admins
C) Choke points to SQL data stores
D) Entity relationship map

## 15 (marque 1)
Em um locatário integrado ao data lake do Sentinel em maio de 2026, o notebook de um estagiário foi comprometido. Você quer verificar no hunting graph se existe algum trajeto entre esse dispositivo e um servidor específico da folha de pagamento. Qual cenário predefinido atende melhor?
A) Paths between two entities
B) Service accounts with RDP to critical devices
C) Potential data exfiltration by device
D) Attack paths to critical asset

## 16 (marque 1)
Dois locatários têm dispositivos e permissões equivalentes. O primeiro integrou o data lake do Sentinel em junho de 2026, e o segundo, em novembro de 2026. Só o primeiro vê o hunting graph no Advanced hunting. O que explica a diferença?
A) O recurso exige a extensão do Microsoft Sentinel instalada no VS Code
B) O recurso ficou restrito a quem integrou o data lake antes de 23/09/2026
C) O recurso exige que o data lake já guarde ao menos seis meses de dados
D) O recurso exige capacidade contratada do Microsoft Security Copilot

## 17 (marque 1)
Uma empresa usa o data lake do Sentinel desde o início de 2026. Durante um incidente, a liderança quer saber até quais ativos críticos o invasor ainda poderia chegar a partir da conta comprometida. Qual recurso mostra esse alcance potencial no próprio grafo do incidente?
A) Play attack story, acima do grafo do incidente
B) Go hunt > Related alerts, no menu do nó da conta
C) Similar incidents, na página do incidente
D) View blast radius, no menu do nó da conta

## 18 (marque 1)
Em um locatário com o data lake do Sentinel desde abril de 2026, o blast radius de uma conta híbrida não mostra caminho até um servidor crítico, embora o time de infraestrutura descreva um trajeto de quatro saltos entre nuvem e rede local. Qual é a leitura correta?
A) O cálculo cobre qualquer distância, então o caminho não existe
B) O cálculo ignora contas, então é preciso partir de um dispositivo
C) O cálculo exige um alerta ativo no servidor, então falta um incidente
D) O cálculo híbrido vai até três saltos, então o caminho pode existir

## 19 (marque 1)
O locatário integrou o data lake do Sentinel em março de 2026. Os grafos de blast radius mostram poucos alvos, mesmo partindo de contas administrativas, com dados e permissões corretos. Que ação melhora a representação do risco?
A) Habilitar a coleta de eventos do Windows por encaminhamento
B) Classificar os ativos críticos da organização no Exposure Management
C) Criar regras de detecção para cada conta administrativa
D) Aumentar a retenção das tabelas de alertas no nível Analytics

## 20 (marque 1)
Sua empresa adotou o data lake do Sentinel em julho de 2026. Você criou um grafo personalizado em um notebook do VS Code com dados do data lake do Sentinel. Ele funciona na sessão, mas os colegas não o veem em Microsoft Sentinel > Graphs. O que falta?
A) Salvar os nós em uma tabela com sufixo `_CL`
B) Exportar o notebook em HTML para os colegas
C) Conceder aos colegas acesso ao seu repositório
D) Publicar o grafo por meio de um graph job

## 21 (marque 1)
Em um grafo personalizado publicado no Microsoft Sentinel, em um locatário integrado ao data lake em julho de 2026, você quer os usuários ligados a dispositivos por um a três saltos, qualquer que seja o tipo de aresta. Qual consulta em GQL expressa isso?
A) `MATCH (u:User)-[e]->{1,3}(d:Device) RETURN * LIMIT 100`
B) `MATCH (u:User&Device)-[e]->{1,3}(d) RETURN * LIMIT 100`
C) `MATCH (u:User), (d:Device) RETURN * LIMIT 100`
D) `MATCH (u:User)-[e]->(d:Device) RETURN * LIMIT 3`

## 22 (marque 1)
Em um locatário com o data lake do Sentinel desde maio de 2026, você agendou no VS Code um notebook que analisa logons de risco. Hoje precisa rodá-lo uma vez para outro usuário, sem alterar as próximas execuções agendadas. O notebook já define parâmetros. O que fazer?
A) Selecionar Run now e mudar os valores na janela de parâmetros
B) Selecionar Edit job e mudar os valores padrão dos parâmetros
C) Selecionar Disable e criar uma cópia do job com outro nome
D) Selecionar Reset all e informar o novo usuário no notebook

## 23 (marque 2)
Um SOC que integrou o data lake em fevereiro de 2026 usava o livestream do Microsoft Sentinel para acompanhar uma consulta de busca e receber avisos. O recurso não está mais disponível. Quais duas alternativas recomendadas cobrem essa necessidade? Escolha duas.
A) Uma regra de análise, que gera alertas a partir da consulta
B) Uma watchlist, que notifica a equipe quando há correspondência
C) Um marcador de busca, que executa a consulta a cada hora
D) Um KQL job agendado, que persiste o resultado da consulta
E) Uma guia fixa do Advanced hunting, que atualiza os resultados

## 24 (marque 1)
Os logs antigos de firewall estão na tabela `FirewallAntigo`, em um cluster do Azure Data Explorer. Você quer cruzá-los com `CommonSecurityLog` em uma única consulta do Advanced hunting, sem copiar dados. Qual expressão referencia a tabela externa?
A) `externaldata('https://CLUSTER.REGIAO.kusto.windows.net/BANCO').FirewallAntigo`
B) `arg('https://CLUSTER.REGIAO.kusto.windows.net/BANCO').FirewallAntigo`
C) `adx('https://CLUSTER.REGIAO.kusto.windows.net/BANCO').FirewallAntigo`
D) `workspace('https://CLUSTER.REGIAO.kusto.windows.net/BANCO').FirewallAntigo`

## 25 (marque 1)
Um locatário usa o data lake do Sentinel desde abril de 2026. Em um notebook aberto no VS Code, um analista tenta executar `pip install` para usar uma biblioteca de grafos externa e não consegue. Qual é a explicação?
A) Só há suporte a pip quando a sessão usa o pool de tamanho Large
B) Só há suporte a pip para quem tem a função Log Analytics Contributor
C) Só há suporte às bibliotecas do Azure Synapse 3.4 e do provedor do Sentinel
D) Só há suporte a pip quando o notebook é publicado como job agendado

## 26 (marque 1)
Uma empresa integrou o data lake do Sentinel em 2025. Logs de firewall de dezoito meses atrás estão só nele. A investigação precisa correlacionar várias vezes um pequeno recorte deles com tabelas do nível Analytics. Qual é a melhor abordagem?
A) Mudar a tabela inteira do data lake para o nível Analytics
B) Criar um KQL job único que promova o recorte ao nível Analytics
C) Aumentar para dezoito meses o período do Advanced hunting
D) Criar uma regra de resumo com início há dezoito meses

## 27 (marque 1)
Em um locatário integrado ao data lake do Sentinel em junho de 2026, um KQL job roda a cada 15 minutos com a janela `TimeGenerated > ago(15m)` e perde eventos recentes. Os eventos aparecem quando a consulta é refeita mais tarde. Qual ajuste resolve?
A) Deslocar a janela, terminando em `now() - 15m`
B) Aumentar o número de jobs iguais rodando em paralelo
C) Trocar o filtro por `ingestion_time() > ago(15m)`
D) Reduzir a janela, usando `ago(5m)` na mesma frequência

## 28 (marque 1)
Uma empresa usa o data lake do Sentinel desde janeiro de 2026. Um KQL job promoveu eventos de seis meses atrás ao nível Analytics, mas na tabela de destino o `TimeGenerated` mostra a data da execução. Como preservar o horário original do evento?
A) Converter o `TimeGenerated` para texto mantendo o mesmo nome
B) Gravar o horário original em outra coluna no `project` do job
C) Agendar o job com o campo From definido para seis meses atrás
D) Gravar o horário original na coluna `_TimeReceived` do destino

## 29 (marque 1)
Em um locatário com o data lake do Sentinel desde março de 2026, um administrador de segurança consegue consultá-lo, mas o KQL job que deve criar uma tabela nova no nível Analytics falha por permissão. Que atribuição está faltando?
A) Log Analytics Contributor para a identidade gerenciada do data lake
B) Log Analytics Reader para a conta do administrador
C) Storage Blob Data Owner para a identidade gerenciada do data lake
D) Microsoft Sentinel Playbook Operator para a identidade do job

## 30 (marque 1)
No modo guiado do Advanced hunting, uma analista não encontra a tabela `CommonSecurityLog`. O workspace do Sentinel está conectado ao portal, e ela consegue ler essa tabela no modo avançado. O que explica isso?
A) O modo guiado mostra somente tabelas com alertas recentes
B) O modo guiado trabalha somente com dados do Defender XDR
C) O modo guiado depende da ativação da UEBA no workspace
D) O modo guiado depende da função Sentinel Contributor

## 31 (marque 1)
Sua empresa integrou o data lake do Sentinel em 2025. Uma consulta exploratória sobre todo o histórico demora mais do que o tempo da execução interativa. Você quer o resultado só para análise hoje, sem criar tabela. O que usar?
A) Uma consulta assíncrona (Run async query)
B) Uma hunting query salva na guia Queries
C) Uma regra de resumo com intervalo de 24 horas
D) Um KQL job único com tabela nova no destino

## 32 (marque 1)
Uma empresa começou a usar o Sentinel em novembro de 2026, já com o data lake integrado. Os caçadores querem analisar as tabelas do workspace em notebooks Spark, sem duplicar os dados. Qual caminho a Microsoft indica?
A) Espelhar as tabelas do workspace no Microsoft Fabric
B) Ingerir as mesmas tabelas em um segundo workspace
C) Exportar as tabelas para uma conta de armazenamento
D) Agregar as tabelas com regras de resumo do Sentinel

## 33 (marque 2)
Seu locatário usa o data lake do Sentinel desde junho de 2026. Você vai transformar uma consulta do Log Analytics em um KQL job. Quais dois elementos da consulta não têm suporte e exigem reescrita? Escolha duas.
A) A junção de duas tabelas com `join kind=inner`
B) A leitura de um arquivo CSV com `externaldata()`
C) A chamada a uma função definida pelo usuário
D) A agregação por hora com `summarize` e `bin()`
E) A referência a uma origem com `workspace()`

## 34 (marque 1)
Uma empresa começou a usar o Sentinel em outubro de 2026 e trouxe um workspace com `SigninLogs` em 90 dias de retenção de análise e dois anos no total. No Advanced hunting, a busca por logons de oito meses atrás não devolve nada. Como obter esses registros?
A) Executar um trabalho de pesquisa (search job) no período
B) Criar uma regra de resumo que comece há dois anos
C) Ampliar para dois anos o filtro de tempo da consulta
D) Repetir a busca pelo construtor do modo guiado

## 35 (marque 1)
Em um locatário integrado ao data lake do Sentinel em junho de 2026, um caçador quer treinar um modelo de aprendizado de máquina em meses de logons guardados nele, com etapas em Python e visualizações no mesmo documento. Que ferramenta usar?
A) Regra de resumo com saída em tabela personalizada
B) Pasta de trabalho do Sentinel com o data lake como origem
C) Notebook Jupyter com a extensão do Microsoft Sentinel no VS Code
D) Consulta em KQL no Advanced hunting com `render`

## 36 (marque 1)
Em um locatário com o data lake do Sentinel desde maio de 2026, um notebook deve gravar o DataFrame `df` em uma tabela personalizada no nível Analytics do espaço de trabalho `soc-ws`, acrescentando linhas às existentes. Qual chamada está correta?
A) `data_provider.save_as_table(df, 'Risco_SPRK_CL', 'soc-ws', write_options={'mode': 'overwrite'})`
B) `data_provider.read_table(df, 'Risco_SPRK_CL', 'soc-ws', write_options={'mode': 'append'})`
C) `data_provider.save_as_table(df, 'Risco_SPRK_CL', 'soc-ws', write_options={'mode': 'append'})`
D) `data_provider.save_as_table(df, 'Risco_SPRK', 'soc-ws', write_options={'mode': 'append'})`

## 37 (marque 1)
Sua empresa integrou o data lake do Sentinel em abril de 2026. Você quer fazer perguntas em linguagem natural sobre esses dados no chat do GitHub Copilot, dentro do VS Code. Como conectar o servidor MCP do Sentinel com o menor esforço?
A) Executar `MCP: Add Server`, escolher HTTP e informar a URL da coleção
B) Executar `MCP: Add Server`, escolher Docker e informar a imagem do servidor
C) Implantar o servidor MCP em uma máquina virtual e abrir a porta no firewall
D) Criar uma chave de API no espaço de trabalho e colá-la no prompt do chat

## 38 (marque 1)
Em um locatário integrado ao data lake do Sentinel em junho de 2026, um agente conectado apenas à coleção de triagem (triage) do servidor MCP do Sentinel lista incidentes, mas não consegue consultar logs antigos do data lake. O que fazer?
A) Pedir ao agente que use `RunAdvancedHuntingQuery` com um período de dois anos
B) Adicionar a coleção de exploração de dados, que tem a ferramenta `query_lake`
C) Conceder Global Administrator à conta usada na autenticação do agente
D) Trocar o pool do agente para Large nas configurações da extensão

## 39 (marque 2)
Em um locatário com o data lake do Sentinel desde março de 2026, uma analista já usa a coleção de exploração de dados do MCP do Sentinel, mas `analyze_user_entity` falha para um usuário do Entra ID. Quais dois itens você verifica, por serem exigidos pela ferramenta? Escolha duas.
A) A função Security Copilot Contributor atribuída à analista
B) A sincronização do usuário com o Active Directory local
C) A presença de `SigninLogs`, `AlertEvidence`, `CloudAppEvents` e `IdentityInfo` no data lake
D) Uma janela de análise de no mínimo 30 dias no pedido
E) A presença de `BehaviorAnalytics` e dos dados de UEBA no data lake