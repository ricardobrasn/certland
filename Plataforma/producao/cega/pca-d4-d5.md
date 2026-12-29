## 1 (marque 1)
Uma seguradora mantém ramificações de funcionalidade por até seis semanas. Cada integração gera dias de conflitos e atrasa a entrega. A diretoria quer reduzir esse atrito sem expor recursos incompletos aos clientes. Que mudança no processo de desenvolvimento recomendar?
A) Integrar mudanças pequenas ao tronco todos os dias, com feature flags no que falta
B) Criar uma ramificação permanente por cliente e juntar todas elas apenas nas versões principais
C) Congelar a ramificação principal e agendar uma semana de integração ao fim de cada trimestre
D) Exigir que cada ramificação de funcionalidade seja aprovada por três revisores antes da junção

## 2 (marque 2)
A diretoria de uma varejista investiu em automação de entrega e quer saber se o processo melhorou. Hoje o relatório mostra apenas linhas de código e número de tíquetes fechados. Quais dois indicadores você deve propor para medir velocidade e estabilidade da entrega? Escolha duas.
A) Percentual médio de uso de CPU dos executores de build
B) Tempo entre o commit e a chegada da mudança em produção
C) Número de pipelines criados na organização desde o início
D) Percentual de implantações que causam falha em produção
E) Quantidade de commits feitos por desenvolvedor a cada mês

## 3 (marque 1)
Em uma empresa de saúde, a equipe de segurança revisa cada aplicação na véspera do lançamento. Metade dos lançamentos atrasa porque falhas de projeto são descobertas tarde. A solução precisa reduzir retrabalho sem eliminar o controle. O que sugerir?
A) Contratar mais revisores para que a análise da véspera termine em poucas horas
B) Mover a revisão completa para uma auditoria anual conduzida por empresa externa
C) Modelar ameaças no desenho e verificar o código a cada alteração
D) Lançar no prazo e registrar as falhas encontradas para correção na versão seguinte

## 4 (marque 1)
Os defeitos de um portal só aparecem em produção. O ambiente de homologação foi montado à mão há dois anos, usa outra versão do banco e regras de rede diferentes. Qual é a correção de processo mais duradoura?
A) Aumentar o tamanho das máquinas de homologação até igualar a capacidade de produção
B) Pedir que a equipe compare os dois ambientes manualmente antes de cada lançamento importante
C) Criar os ambientes com os mesmos módulos de infraestrutura como código
D) Encerrar a homologação e testar todas as mudanças diretamente com os usuários de produção

## 5 (marque 1)
Uma fintech tem 14 microsserviços e uma única suíte ponta a ponta que leva três horas e falha de forma intermitente. Os times passaram a ignorar o resultado. Como reestruturar a estratégia de testes?
A) Substituir todos os testes automatizados por um roteiro manual executado pelo time de qualidade
B) Executar a suíte ponta a ponta três vezes seguidas e considerar o melhor dos resultados
C) Transferir a suíte ponta a ponta para o fim de semana, com relatório enviado na segunda-feira
D) Concentrar a cobertura em testes de unidade e de contrato, e manter poucos fluxos ponta a ponta

## 6 (marque 1)
Uma empresa recompila a imagem do contêiner em cada ambiente. Uma versão aprovada em homologação falhou em produção porque uma dependência mudou entre as duas compilações. Como evitar a repetição?
A) Compilar primeiro em produção e depois copiar a imagem para homologação
B) Compilar uma vez e promover o mesmo digest entre ambientes
C) Marcar a imagem de cada ambiente com a tag `latest` logo após a compilação
D) Repetir a suíte de testes de homologação após cada compilação de produção

## 7 (marque 1)
Um banco regional precisa que cada promoção para produção tenha aprovação formal e registrada de um gerente, mas quer que as etapas de desenvolvimento e teste sigam sozinhas. O destino é o GKE, e a equipe quer pouca automação própria. O que propor?
A) Um gatilho do Cloud Build que implanta em produção a cada commit e avisa o gerente por e-mail
B) Uma planilha compartilhada em que o gerente anota a versão liberada antes do comando manual
C) Uma tarefa agendada que implanta à noite toda versão que passou pelos testes automatizados
D) Um pipeline do Cloud Deploy com exigência de aprovação apenas no destino de produção

## 8 (marque 1)
Quatro equipes disputam um único ambiente de testes e esperam dias por uma vaga. A aplicação roda em Cloud Run e a infraestrutura já está em Terraform. Como acabar com a fila gastando pouco?
A) Criar um ambiente temporário por pull request e destruí-lo quando a revisão terminar
B) Implantar uma agenda de reservas com janelas de quatro horas controladas por um gerente
C) Manter quatro cópias permanentes do ambiente, uma para cada equipe, com o mesmo porte
D) Unificar as mudanças das quatro equipes em um só pacote semanal de testes conjuntos

## 9 (marque 1)
Auditores descobriram que administradores alteram os clusters GKE à mão, e o repositório já não reflete a realidade. A empresa quer que o Git seja a fonte da verdade e que desvios sejam corrigidos sozinhos em 30 clusters. Que prática adotar?
A) GitOps com Config Sync, que reconcilia continuamente cada cluster com o repositório
B) Um script que exporta diariamente os manifestos dos clusters e grava tudo no repositório
C) Um pipeline que aplica os manifestos com `kubectl apply` só quando há novo commit
D) Uma revisão mensal em que cada administrador confirma por escrito o que modificou

## 10 (marque 1)
Um pipeline executa, em sequência, testes de unidade (4 min), análise estática (6 min) e testes de integração (15 min). As etapas não dependem entre si. Os desenvolvedores reclamam da espera de 25 minutos. Qual melhoria tem maior efeito sem perder verificações?
A) Agrupar dez commits em cada execução para diminuir o número de execuções
B) Executar as três etapas em paralelo, para que o total se aproxime da mais longa
C) Colocar os testes de integração em primeiro lugar, mantendo a sequência
D) Remover a análise estática do pipeline e executá-la uma vez por mês

## 11 (marque 2)
Uma empresa quer que mudanças de infraestrutura passem pelo mesmo rigor do código de aplicação. Hoje cada engenheiro executa o Terraform no próprio notebook. Quais duas medidas formam a base desse processo? Escolha duas.
A) Aplicar somente pelo pipeline, com uma conta de serviço própria
B) Dar a todos os engenheiros o papel de Proprietário nos projetos
C) Guardar o arquivo de estado no repositório junto com o código
D) Gerar o plano no pull request e exigir que um colega o revise
E) Aplicar primeiro pelo console e atualizar o código em seguida

## 12 (marque 2)
Após uma pane de duas horas, o gerente quer identificar o engenheiro que executou o comando errado e aplicar uma advertência. Incidentes anteriores vinham sendo omitidos pelas equipes. Quais duas medidas ajudam a organização a aprender com a falha? Escolha duas.
A) Uma pesquisa anônima para que as equipes votem na causa mais provável do incidente
B) Uma nova regra que exige a assinatura do gerente antes de qualquer comando em produção
C) Um postmortem sem culpados, focado nas condições do sistema que permitiram o erro
D) Um relatório confidencial restrito à diretoria, com a identificação do responsável
E) A divulgação interna das conclusões e das ações para todas as equipes

## 13 (marque 1)
Uma empresa escreve bons postmortems, mas o mesmo tipo de falha ocorreu quatro vezes em seis meses. As ações corretivas ficam no documento e ninguém as retoma. Qual ajuste ataca o problema?
A) Transferir a redação dos postmortems para uma consultoria independente
B) Tornar o documento mais detalhado, com um mínimo de dez páginas por incidente
C) Registrar cada ação no backlog da equipe, com dono e prazo
D) Fazer postmortem apenas de incidentes que durem mais de quatro horas

## 14 (marque 1)
Às 14h02, a taxa de erros de um checkout em Cloud Run saltou para 30%. Às 14h00, uma nova revisão havia recebido todo o tráfego, e a anterior estava saudável. As vendas estão paradas. Qual deve ser a primeira ação?
A) Reunir os desenvolvedores para descobrir a causa raiz antes de alterar qualquer coisa
B) Aumentar a memória e o número máximo de instâncias da revisão que está em uso
C) Abrir um chamado de suporte com prioridade alta e aguardar a orientação do provedor
D) Devolver o tráfego à revisão anterior e investigar a causa depois da estabilização

## 15 (marque 2)
Uma VM do Compute Engine de um sistema crítico trava de forma intermitente. O plano da equipe é apagá-la e recriá-la a partir da imagem, como fez nas três vezes anteriores, sem nunca achar a causa. O serviço precisa voltar logo. Quais duas etapas acrescentar ao procedimento? Escolha duas.
A) Recriar a máquina com um tipo maior para diminuir a chance de novo travamento
B) Criar snapshots dos discos e salvar a saída serial antes de recriar a máquina
C) Enviar os logs do sistema para fora da VM de forma contínua, com o Ops Agent
D) Manter a máquina travada no ar até que a equipe conclua toda a investigação
E) Agendar a recriação automática diária da máquina para evitar novos travamentos

## 16 (marque 1)
O tempo de resposta de uma API dobrou desde ontem. Três engenheiros defendem causas diferentes e cada um altera uma configuração em produção ao mesmo tempo. O quadro ficou confuso. Como conduzir o diagnóstico?
A) Aplicar juntas todas as correções sugeridas e observar se a latência diminui
B) Seguir a hipótese do engenheiro com mais tempo de casa e descartar as demais
C) Listar hipóteses, testar uma por vez e registrar o efeito de cada alteração
D) Desfazer todas as mudanças do último mês e reaplicá-las na semana seguinte

## 17 (marque 1)
Desde uma manutenção de rede, uma VM do projeto A não alcança um banco no projeto B pela porta 5432. A equipe quer saber se o bloqueio está em rota, firewall ou emparelhamento sem capturar pacotes nem alterar regras. Qual ferramenta incluir no roteiro de diagnóstico?
A) O Cloud Trace, com amostragem total ativada na aplicação que roda na VM
B) O Network Topology, filtrado para mostrar apenas os dois projetos envolvidos
C) Os testes de conectividade do Network Intelligence Center
D) O Cloud Profiler, instalado como agente na VM do projeto que faz a consulta

## 18 (marque 1)
Um incidente foi atribuído a "erro humano": um operador apagou uma tabela de produção achando que estava em homologação. O relatório encerra aí. Como aprofundar a análise de causa raiz?
A) Aceitar a conclusão e incluir o operador em um curso de administração de bancos
B) Comparar o prejuízo do incidente com o de panes de outras empresas do setor
C) Perguntar por que aquilo foi possível, até chegar a falhas de controle
D) Calcular a probabilidade de o mesmo operador repetir a falha no próximo ano

## 19 (marque 1)
Várias equipes provisionam bancos de dados com configurações diferentes, algumas sem backup. A área de plataforma quer oferecer soluções Terraform aprovadas, com controle de quem pode vê-las e implantá-las, dentro do console do Google Cloud. O que usar?
A) Um projeto modelo do qual as equipes copiam manualmente as configurações dos bancos
B) Um bucket público do Cloud Storage com os arquivos Terraform compactados para baixar
C) Uma página de wiki com o passo a passo ilustrado para criar o banco corretamente
D) Um catálogo do Service Catalog, compartilhado com pastas e projetos

## 20 (marque 1)
A equipe de plataforma publicou um catálogo de infraestrutura, mas só 10% dos times o usam. Nas entrevistas, dizem que os modelos não atendem aos casos reais e que pedir ajuste leva semanas. Qual abordagem tem mais chance de aumentar a adoção?
A) Tratar o catálogo como produto, com usuários ouvidos e ajustes frequentes
B) Dobrar o número de modelos publicados, cobrindo todos os produtos do Google Cloud
C) Tornar o catálogo obrigatório por norma interna e bloquear qualquer outra implantação
D) Reenviar o anúncio do catálogo todos os meses com um vídeo de demonstração

## 21 (marque 1)
Um módulo interno de Terraform para criar projetos é usado por 60 equipes. Uma alteração no módulo quebrou os pipelines de todas elas no mesmo dia. Como organizar a evolução desse item do catálogo?
A) Publicar versões semânticas do módulo e fazer cada equipe fixar a versão que consome
B) Aplicar as alterações do módulo aos sábados, quando há menos pipelines em execução
C) Proibir alterações no módulo depois da primeira publicação para manter a estabilidade
D) Copiar o código do módulo para o repositório de cada equipe e encerrar o módulo comum

## 22 (marque 1)
Uma varejista espera, na Black Friday, dez vezes o tráfego habitual. A arquitetura tem autoescalonamento, mas nunca passou por mais que o dobro da carga. Falta um mês e meio. Qual validação reduz mais o risco?
A) Uma projeção em planilha a partir do consumo de CPU observado no mês passado
B) Um teste de unidade adicional para cada função usada no fluxo de compra e pagamento
C) Um teste de carga no nível esperado, com tempo para corrigir e repetir
D) Uma revisão do diagrama de arquitetura com os líderes técnicos na semana do evento

## 23 (marque 1)
Uma empresa quer impedir que mudanças de Terraform criem buckets públicos ou VMs fora de regiões aprovadas. A verificação deve ocorrer antes da aplicação e devolver um erro claro ao desenvolvedor. Onde colocar o controle?
A) Em um treinamento anual obrigatório sobre as regiões e os acessos permitidos
B) Em um relatório semanal do Cloud Asset Inventory enviado aos gestores de cada área
C) Em uma etapa do pipeline que valida o plano contra políticas em código
D) Em uma função que apaga automaticamente os recursos irregulares assim que são criados

## 24 (marque 1)
Um módulo de rede em Terraform é validado só com `terraform validate`. Ele passa sempre, mas já foi publicado duas vezes criando sub-redes com faixas erradas. Que teste acrescentar ao processo de publicação?
A) Uma verificação de `terraform fmt` obrigatória em todos os arquivos
B) Uma publicação direta em produção, seguida de conferência no console
C) Uma segunda execução de `terraform validate` com a versão mais recente da ferramenta
D) Um teste que crie o módulo em um projeto temporário, verifique o resultado e o destrua

## 25 (marque 1)
Um serviço corrigido na semana passada voltou a apresentar o mesmo defeito após a implantação de hoje. A correção tinha sido perdida em uma junção de código. Que prática evita que defeitos resolvidos reapareçam?
A) Escrever um teste automatizado que reproduza o defeito e mantê-lo no pipeline
B) Anotar o defeito em uma lista que o time consulta antes das implantações
C) Aumentar o intervalo entre implantações para dar mais tempo de revisão
D) Pedir ao autor da correção que aprove todas as implantações futuras

## 26 (marque 1)
Um hospital recuperou seus 30 sistemas em ordem alfabética durante um exercício. Vários subiram e falharam em seguida, porque a autenticação e o DNS ainda não estavam prontos. Como corrigir o roteiro de recuperação?
A) Recuperar primeiro os sistemas menores, por subirem mais rápido
B) Dobrar o RTO de todos os sistemas para absorver as falhas
C) Mapear as dependências e recuperar primeiro os serviços de base, como identidade e DNS
D) Recuperar todos os sistemas ao mesmo tempo e reiniciar os que falharem até ficarem estáveis

## 27 (marque 2)
Uma empresa tem um plano de recuperação de desastres de 60 páginas, nunca executado. A auditoria pergunta como garantir que ele funcione. Quais duas práticas dão a melhor evidência? Escolha duas.
A) Pedir que a equipe declare por escrito que leu o plano completo
B) Atualizar a data e a versão do documento no início de cada trimestre
C) Restaurar backups em ambiente isolado e conferir a integridade dos dados
D) Simular periodicamente a perda da região e cronometrar a retomada
E) Ampliar o documento com a descrição detalhada de mais cenários

## 28 (marque 1)
No teste de recuperação, a infraestrutura subiu em outra região em 20 minutos, mas os operadores de plantão ficaram duas horas sem conseguir entrar nos projetos. Que lacuna do processo deve ser corrigida?
A) O plano deveria usar uma única conta compartilhada com a senha anexada ao documento
B) Os acessos do ambiente de recuperação não eram definidos e testados como os de produção
C) A região escolhida ficava longe dos operadores e tornou lenta a autenticação
D) O RTO estava curto demais e deve ser ampliado para incluir o tempo de liberar acessos

## 29 (marque 1)
Um exercício de recuperação terminou com sucesso na região secundária. Porém, ninguém sabe como voltar à região principal levando os dados gravados durante a contingência. O que falta ao plano?
A) Um aviso aos usuários de que os dados da contingência serão descartados na volta
B) Uma terceira região permanente, para não ser necessário voltar à região principal
C) Um procedimento de retorno, com sincronização inversa dos dados e critérios para a volta
D) Uma cláusula contratual em que o provedor assume a sincronização entre as regiões

## 30 (marque 1)
Uma empresa vai introduzir revisão de código, mas os líderes temem que ela vire gargalo. Hoje as revisões do time piloto demoram três dias, e a maior parte dos comentários trata de formatação. Que ajuste traz mais ganho?
A) Dispensar a revisão para os desenvolvedores mais experientes do time, que erram menos em produção
B) Automatizar a verificação de estilo e combinar pedidos pequenos, com prazo de resposta
C) Reunir as revisões da semana em uma sessão às sextas-feiras
D) Exigir dois revisores a mais para diluir a carga de comentários

## 31 (marque 1)
Uma empresa vai trocar as janelas trimestrais de mudança por implantações diárias. O comitê de mudanças teme perder o controle e quer continuar avaliando tudo em reunião semanal. Como conciliar velocidade e governança?
A) Fazer a reunião depois das implantações, para ratificar o que já foi entregue
B) Manter a reunião semanal para todas as mudanças, mas limitar a pauta a trinta minutos por equipe
C) Pré-aprovar mudanças de baixo risco com testes automáticos e levar ao comitê só as de alto risco
D) Dissolver o comitê e deixar cada equipe decidir sem registro

## 32 (marque 2)
Operadores experientes de um data center resistem à migração para a nuvem: temem perder o emprego e não foram ouvidos no planejamento. O projeto depende do conhecimento deles. Quais duas ações tratam as causas da resistência? Escolha duas.
A) Envolvê-los no desenho da operação futura e apresentar funções e treinamento previstos para eles
B) Abrir um canal regular de perguntas, com respostas francas sobre os cargos
C) Oferecer um bônus a quem não criticar o projeto em público
D) Conduzir a migração com um fornecedor e avisá-los no dia do corte
E) Enviar um comunicado da presidência reforçando que a decisão de migrar é definitiva e que não haverá exceções

## 33 (marque 1)
Vendas quer lançar um portal em dois meses, segurança exige seis meses de revisão, e finanças quer cortar 20% do orçamento. As reuniões terminam sem decisão. Qual deve ser o próximo passo do arquiteto?
A) Seguir o plano de vendas, já que é a área que gera a receita e responde pelo lançamento do portal
B) Calcular a média dos prazos pedidos e anunciar quatro meses
C) Reunir as áreas para acordar critérios comuns e apresentar opções com seus custos e riscos
D) Aguardar que as três áreas cheguem sozinhas a um acordo por e-mail

## 34 (marque 1)
Um CTO precisa convencer o conselho a financiar a modernização de um sistema antigo. A apresentação atual lista versões obsoletas e bibliotecas sem suporte, e o conselho não reagiu. Como reformular a mensagem?
A) Repetir a apresentação para cada conselheiro em separado
B) Levar o fornecedor de nuvem para demonstrar os produtos novos
C) Acrescentar um anexo técnico com todas as vulnerabilidades de cada biblioteca e seus respectivos códigos
D) Traduzir a obsolescência em receita em risco, custo anual e prazo perdido em novos produtos

## 35 (marque 1)
Em um programa de migração, três equipes criaram a mesma rede e nenhuma cuidou da rotação das chaves. Todos afirmam que "alguém" era o responsável. Que instrumento resolve a origem do problema?
A) Um painel com o percentual de tarefas concluídas por semana
B) Uma matriz RACI com um único aprovador final por atividade
C) Uma reunião diária de quinze minutos com todas as equipes
D) Um orçamento separado para as atividades sem dono

## 36 (marque 1)
Antes de migrar, uma indústria quer entender o quanto suas equipes estão prontas para a nuvem em pessoas, processos e tecnologia, e obter um plano por temas. Qual referência do Google Cloud usar?
A) O relatório de recomendações do Active Assist para os projetos da empresa
B) O painel do Personalized Service Health com o histórico de eventos dos serviços usados
C) O Cloud Adoption Framework, que avalia aprendizado, liderança, escala e segurança
D) A calculadora de preços do Google Cloud com o inventário atual

## 37 (marque 1)
Uma equipe de 12 administradores de VMware assumirá clusters GKE em quatro meses. Ninguém tem experiência com Kubernetes, e a empresa quer autonomia ao fim do projeto. Qual plano de capacitação é mais adequado?
A) Exigir que todos tirem uma certificação antes do primeiro contato com os clusters reais da empresa e do projeto
B) Avaliar as lacunas, treinar com laboratórios e trabalhar em par com um parceiro até assumir a operação
C) Entregar a documentação do produto e reservar uma hora por semana
D) Contratar um parceiro para operar os clusters por tempo indeterminado

## 38 (marque 1)
Uma holding tem cinco subsidiárias começando na nuvem, cada uma com padrões próprios de rede, custos e segurança. A direção quer acelerar todas sem centralizar a execução. O que criar?
A) Uma regra que proíba uma subsidiária de começar antes de a anterior terminar a migração
B) Um centro de excelência que defina padrões reutilizáveis e capacite as equipes
C) Um fórum anual para as subsidiárias apresentarem os seus resultados
D) Uma equipe central que execute todas as implantações das cinco subsidiárias

## 39 (marque 1)
Um arquiteto que saiu da empresa havia escolhido Spanner para um sistema. Hoje ninguém sabe o motivo, e o time discute trocar o banco outra vez. Que prática evita esse tipo de rediscussão?
A) Limitar as escolhas de tecnologia a uma lista fixa aprovada pela diretoria uma vez por ano
B) Guardar todas as gravações das reuniões técnicas em uma pasta compartilhada
C) Manter registros de decisão de arquitetura com contexto, opções e consequências
D) Atualizar o diagrama da arquitetura a cada nova versão

## 40 (marque 1)
Duas opções de plataforma de dados estão empatadas há dois meses em debates teóricos. A maior dúvida é se a opção mais barata aguenta 50 mil eventos por segundo. Como destravar a decisão?
A) Escolher a mais cara, pois tende a ter maior capacidade
B) Fazer uma prova de conceito curta, com critério de sucesso definido antes de começar
C) Implantar as duas plataformas em produção e mantê-las por um ano para comparar resultados com calma
D) Pedir a cada participante que vote e adotar a opção mais votada

## 41 (marque 1)
Um comitê precisa escolher entre três propostas de arquitetura. Os membros valorizam aspectos diferentes, e cada reunião muda o critério. Como tornar a escolha transparente e repetível?
A) Uma matriz de decisão com critérios e pesos acordados antes das notas
B) Uma apresentação de cada proposta seguida de debate livre até haver consenso entre todos
C) Um sorteio entre as propostas que respeitam o orçamento
D) Um parecer do fornecedor da proposta mais completa

## 42 (marque 1)
Um fornecedor de software hospedado no Google Cloud perde 15% dos clientes na primeira renovação. A disponibilidade supera o SLA e há poucos chamados. As entrevistas mostram que muitos nunca usaram os recursos que contrataram. O que priorizar?
A) Um SLA mais rigoroso, com créditos maiores em caso de indisponibilidade
B) Um desconto automático de 15% em todas as renovações
C) Um programa de sucesso do cliente, com metas de adoção e acompanhamento desde a entrada
D) Um plano de suporte com resposta em quinze minutos para todos os clientes, sem custo adicional por um ano

## 43 (marque 2)
Um provedor quer detectar, meses antes da renovação, quais clientes corporativos correm risco de cancelar. Hoje só descobre ao receber o aviso. Quais dois sinais devem compor um indicador de saúde do cliente? Escolha duas.
A) Progresso nas metas de negócio combinadas na contratação
B) Número de recursos lançados no produto durante o trimestre
C) Tendência de usuários ativos em relação às licenças contratadas
D) Quantidade de instâncias que a plataforma usa para atender a todos
E) Data de vencimento do contrato e forma de pagamento cadastrada

## 44 (marque 1)
O diretor financeiro está acostumado a aprovar compras de servidores a cada quatro anos e estranha a fatura variável da nuvem. Ele pergunta o que muda na gestão financeira. Qual resposta é a mais correta?
A) O gasto fica fixo todo mês, desde que os orçamentos estejam configurados
B) O gasto passa de investimento antecipado a despesa por uso, e pede previsão e controle contínuos
C) O gasto sempre diminui, o que dispensa a etapa de aprovação
D) O gasto continua sendo CapEx, pois as máquinas virtuais entram no balanço como servidores próprios

## 45 (marque 2)
A fatura da nuvem chega a um único centro de custo, e as áreas não sabem quanto gastam. A empresa quer mostrar os valores por área primeiro e só cobrar de fato no próximo ano. Quais duas medidas compõem o primeiro passo? Escolha duas.
A) Adotar showback, com rótulos padronizados e a exportação do faturamento para o BigQuery
B) Criar uma organização do Google Cloud separada para cada área da empresa
C) Enviar a fatura em PDF a todas as áreas e pedir que cada uma identifique a sua parte do consumo
D) Definir com finanças como repartir os custos comuns, como rede e suporte
E) Adotar chargeback já, repassando a cada área uma parte igual da fatura mensal

## 46 (marque 1)
Uma startup criou um orçamento de faturamento de R$ 20 mil e ficou surpresa quando a conta chegou a R$ 31 mil. O gerente achava que o serviço pararia no limite. Como explicar e corrigir a situação?
A) Orçamentos bloqueiam o consumo, porém só a partir do segundo mês de uso
B) Orçamentos param os recursos se o gerente tiver a função Administrador da conta de faturamento
C) Orçamentos só notificam; para agir é preciso automatizar a resposta a partir do Pub/Sub
D) Orçamentos funcionam só para o Compute Engine

## 47 (marque 1)
Um banco de dados analítico roda 24 horas por dia em VMs do mesmo tipo e na mesma região, com uso estável previsto para três anos. A arquitetura não mudará. Qual opção costuma trazer o maior desconto?
A) Compromisso de uso baseado em recursos, de três anos
B) Compromisso flexível baseado em gasto, de um ano
C) VMs Spot com reinício automático após interrupções
D) Descontos por uso contínuo, sem compromisso

## 48 (marque 1)
Uma análise mostra que 200 VMs de desenvolvimento ficam ligadas à noite e nos fins de semana, sem uso. Os times trabalham das 8h às 19h. Qual medida economiza mais, com pouco esforço e sem mudar as máquinas?
A) Comprar um compromisso de três anos para as 200 VMs de desenvolvimento
B) Pedir aos desenvolvedores que desliguem as próprias VMs no fim de cada dia
C) Migrar todas as VMs para o GKE e reduzir os nós à noite
D) Aplicar uma programação de instâncias que ligue e desligue as VMs no horário de trabalho

## 49 (marque 1)
O Active Assist sugere reduzir o tamanho de 90 VMs de produção, com boa economia. O gerente quer aplicar tudo hoje. Algumas dessas VMs processam o fechamento mensal, que ocorre daqui a dez dias. O que recomendar?
A) Validar com os donos o uso nos picos e aplicar as reduções em etapas, com monitoramento
B) Comprar compromissos para as VMs antes de reduzi-las
C) Aplicar as 90 reduções de uma vez, já que a recomendação foi calculada pelo próprio Google
D) Rejeitar todas as sugestões, pois produção não deve ser alterada

## 50 (marque 1)
O gasto na nuvem de uma empresa de entregas subiu 40% no ano, e a diretoria fala em desperdício. No mesmo período, o número de entregas cresceu 70%. Qual indicador esclarece se houve ganho de eficiência?
A) O gasto total comparado com o do mesmo mês do ano anterior
B) O custo de nuvem por entrega realizada, mês a mês
C) O número de VMs ativas por equipe
D) O percentual do orçamento anual já consumido até o momento

## 51 (marque 1)
Um analista executou uma consulta que varreu 90 TB no BigQuery e gerou uma fatura inesperada. A empresa usa o preço sob demanda e quer limitar o prejuízo de erros semelhantes sem impedir o trabalho diário. O que implantar?
A) Remover dos analistas a permissão de executar consultas
B) Cotas personalizadas de bytes consultados por dia, por projeto e por usuário
C) Um alerta de orçamento em 100% do valor mensal enviado à equipe financeira
D) Um resumo mensal com as consultas de maior custo de cada analista

## 52 (marque 1)
Uma distribuidora tem um bom plano de recuperação dos sistemas. Em uma pane de seis horas, porém, os caminhões ficaram parados porque ninguém sabia emitir ordens sem o sistema. O que faltou?
A) Uma réplica do sistema de ordens em outra região, com troca automática
B) Um plano de continuidade de negócios com procedimentos manuais de contingência
C) Um contrato de suporte com tempo de resposta menor
D) Um painel público com o estado do sistema de ordens para os motoristas

## 53 (marque 1)
O plano de continuidade de uma corretora nunca foi discutido com jurídico, comunicação e atendimento. A direção quer verificar papéis e decisões em uma crise, com baixo custo e nenhum risco à operação. Que exercício propor primeiro?
A) Uma leitura individual do plano, com assinatura de ciência
B) Um teste de invasão nos sistemas de negociação feito por empresa externa
C) Uma simulação de mesa em que as áreas percorrem juntas um cenário de crise
D) Um desligamento real da região principal durante o horário de pregão

## 54 (marque 1)
A folha de pagamento depende de um SaaS de terceiros. O arquiteto notou que o plano de continuidade cobre apenas os sistemas próprios no Google Cloud. Como tratar esse risco?
A) Aumentar a disponibilidade da rede entre a empresa e o SaaS
B) Desconsiderar o serviço no plano, já que a responsabilidade pela disponibilidade é toda do fornecedor
C) Replicar o código do SaaS em um projeto próprio do Google Cloud
D) Avaliar o RTO e o RPO do fornecedor e preparar uma alternativa, com cópia dos dados essenciais

## 55 (marque 2)
O plano de recuperação de uma plataforma prevê criar 800 vCPUs em outra região só durante o desastre. O último exercício usou uma réplica com 20 vCPUs. Quais dois riscos precisam ser tratados antes de confiar no plano? Escolha duas.
A) A rede VPC precisa ser recriada, já que ela pertence a uma só região
B) O IAM precisa ser recriado, pois as funções valem só em uma região
C) A cota de vCPUs da região secundária pode ser menor que a necessária
D) O projeto precisa ser duplicado, pois um projeto não abrange duas regiões
E) Pode não haver capacidade disponível na hora sem uma reserva prévia

## 56 (marque 1)
Uma equipe de plataforma quer que desenvolvedores montem aplicações a partir de modelos aprovados, em uma tela visual, com conexões entre componentes já configuradas e Terraform gerado. Cada time deve ter um espaço isolado. Qual serviço adotar?
A) Cloud Asset Inventory, com feeds enviados para cada equipe de desenvolvimento
B) Cloud Workstations, com uma configuração padrão por equipe e acesso aos projetos de desenvolvimento
C) Application Design Center, com modelos compartilhados por catálogo entre espaços
D) Artifact Registry, com um repositório de modelos para cada equipe

## 57 (marque 1)
Uma empresa vai substituir a ferramenta de atendimento usada por 3.000 pessoas. Na troca anterior, feita de uma só vez, a produtividade caiu por semanas. Qual abordagem reduz o risco humano da mudança?
A) Trocar tudo em um feriado prolongado, com o manual completo enviado por e-mail na véspera
B) Manter as duas ferramentas para sempre, à escolha de cada pessoa
C) Liberar em ondas, começando por um piloto cujos participantes apoiem as equipes seguintes
D) Antecipar a data da troca para encurtar o período de incerteza

## 58 (marque 1)
Às 3h, um sistema perdeu acesso ao seu bucket. Nenhuma implantação ocorreu, e a equipe garante que ninguém alterou nada. Para a análise de causa raiz, onde buscar primeiro evidência de uma mudança de configuração?
A) Nos registros da aplicação, procurando as mensagens de erro anteriores às 3h
B) Nos logs de auditoria de atividade do administrador, em torno do horário da falha
C) Nas métricas de latência do bucket durante a última semana
D) No histórico de commits do repositório da aplicação e nas mensagens trocadas pela equipe na noite anterior

## 59 (marque 1)
Desenvolvedores entregam funcionalidades que passam nos testes, mas o negócio as rejeita por não atenderem à necessidade. A recusa só aparece no fim do trimestre. Como ajustar o ciclo de desenvolvimento?
A) Definir critérios de aceitação com o negócio antes do início e demonstrar o resultado a cada iteração
B) Ampliar a cobertura de testes de unidade para mais de 95% do código
C) Produzir uma especificação completa do trimestre, com assinatura das duas partes, antes de escrever código
D) Transferir a validação final para o time de qualidade

## 60 (marque 1)
Um sistema vital deve voltar em até 15 minutos se a região falhar. Manter uma cópia completa e ativa é caro demais, e restaurar tudo do backup leva quatro horas. Que padrão de recuperação propor?
A) Ativo-ativo: capacidade total nas duas regiões, com tráfego dividido
B) Zonal: réplica em outra zona da região atual
C) Espera morna: dados replicados e uma versão mínima pronta para crescer
D) Espera fria: backups em outra região e infraestrutura criada após o desastre

## 61 (marque 1)
Um contêiner funciona no notebook do desenvolvedor, mas a implantação no Cloud Run falha com a mensagem de que ele não começou a escutar na porta esperada. O código abre `localhost:3000`. O que orientar?
A) Criar uma regra de firewall na VPC do projeto que libere a porta 3000 para o serviço
B) Aumentar a memória do serviço e o tempo limite das requisições
C) Escutar em `0.0.0.0`, na porta informada pela variável `PORT`
D) Publicar a porta 3000 com a instrução `EXPOSE` no Dockerfile

## 62 (marque 1)
Cada VM nova de um grupo gerenciado instala oito pacotes da internet por script de inicialização. Ontem, um repositório externo caiu e as VMs criadas pelo escalonamento subiram incompletas. Como tornar a implantação confiável?
A) Manter o dobro de VMs ligadas para não precisar criar novas
B) Repetir o script de inicialização até dez vezes quando algum dos pacotes não puder ser baixado
C) Instalar os pacotes à mão em cada VM nova do grupo
D) Gerar no pipeline uma imagem personalizada com os pacotes já instalados e testados

## 63 (marque 1)
Uma equipe mantém três cópias dos manifestos do Kubernetes, uma por ambiente. As cópias divergiram, e uma correção não chegou à produção. Só mudam réplicas, limites e nomes de host. O que orientar?
A) Uma rotina semanal que compare as três cópias e avise sobre diferenças
B) Uma cópia única dos manifestos, com os valores de produção em todos os ambientes
C) Uma base comum no Kustomize, com uma sobreposição por ambiente
D) Um repositório separado por ambiente, com acesso restrito a cada equipe

## 64 (marque 1)
Um monólito de vendas será dividido em serviços ao longo de um ano. A empresa não aceita uma virada única nem mudança de endereço para os clientes. Como orientar a implantação?
A) Desviar no balanceador uma rota por vez para os serviços novos, até esvaziar o monólito
B) Colocar o monólito inteiro em um contêiner e criar várias réplicas dele
C) Reescrever tudo em paralelo e trocar o DNS quando os serviços estiverem completos
D) Publicar cada serviço em um domínio próprio e avisar os clientes a cada mudança

## 65 (marque 1)
Uma aplicação em contêiner no Cloud Run precisa executar o script de migração do banco uma vez por versão, antes de o serviço receber tráfego. O script leva 20 minutos. Onde executá-lo?
A) Na inicialização do contêiner do serviço, antes de abrir a porta
B) No computador do desenvolvedor, com a senha de produção guardada em um arquivo local
C) Em um job do Cloud Run, executado pelo pipeline antes de liberar o tráfego
D) Em um endpoint HTTP do serviço, chamado pelo primeiro usuário do dia

## 66 (marque 2)
Quando o GKE substitui pods, algumas compras em andamento são interrompidas. A aplicação encerra no mesmo instante em que recebe o aviso de término. Cada compra leva até 20 segundos. Quais duas orientações protegem essas compras? Escolha duas.
A) Aumentar o número de réplicas para que as compras sejam repartidas entre mais pods em execução
B) Tratar o SIGTERM, concluir as requisições abertas e ajustar o prazo de término
C) Tornar a compra idempotente, para que uma repetição não gere cobrança dupla
D) Ignorar o SIGTERM, para que o contêiner continue trabalhando normalmente
E) Tratar o SIGKILL e gravar o estado da compra em disco

## 67 (marque 1)
Um serviço HTTP em VMs está sendo trocado por uma versão reescrita. O negócio exige voltar à versão antiga em segundos se algo falhar, e aceita pagar capacidade dobrada por um dia. Que estratégia recomendar?
A) Atualização no lugar, com cópia dos arquivos novos para cada uma das VMs em execução
B) Implantação azul-verde, com a troca de back-end no balanceador
C) Implantação recriada, que desliga a versão antiga e sobe a nova
D) Atualização contínua, que troca uma VM por vez no mesmo grupo

## 68 (marque 1)
Uma empresa vende o acesso à sua API em três planos: 1 mil, 50 mil e 1 milhão de chamadas por mês. A contagem precisa ser confiável por aplicativo de cliente. Que política do Apigee orientar?
A) Quota, com os limites lidos do produto de API de cada aplicativo
B) SpikeArrest, com uma taxa por segundo derivada do total mensal
C) AccessControl, com a lista de endereços IP dos aplicativos de cada um dos três planos
D) ResponseCache, com validade de um mês para as respostas

## 69 (marque 1)
Um proxy do Apigee usa Quota e SpikeArrest. Durante um ataque curto de rajadas, clientes legítimos esgotaram a cota mensal com chamadas que deveriam ter sido barradas. Como posicionar as políticas?
A) Só a política Quota, com um limite mensal dez vezes maior para todos os clientes afetados
B) As duas no PostFlow de resposta, depois da chamada ao destino
C) SpikeArrest no começo do PreFlow de requisição, e Quota após a autenticação
D) Quota no começo do PreFlow de requisição, e SpikeArrest logo em seguida

## 70 (marque 1)
Uma empresa tem 45 proxies no Apigee, e cada equipe copiou o mesmo trecho de validação de token e de registro. Uma correção exige editar os 45. Como reorganizar para manter o trecho em um só lugar?
A) Um fluxo compartilhado, ligado aos proxies por um gancho de fluxo do ambiente
B) Um produto de API que reúna os 45 proxies em um pacote
C) Um mapa de chave-valor com o código das políticas em texto
D) Um proxy modelo, que as equipes devem copiar outra vez a cada correção feita

## 71 (marque 1)
Um banco quer usar o Apigee, mas a regulação obriga que o tráfego das APIs internas seja processado no próprio data center. A equipe opera Kubernetes e aceita cuidar desses componentes. Qual opção indicar?
A) Apigee hybrid, com o plano de execução no data center do banco
B) Apigee gerenciado, com um túnel de HA VPN até o data center
C) API Gateway, com um back-end publicado por Private Service Connect
D) Cloud Load Balancing, com um grupo de endpoints de conectividade híbrida para o data center do banco

## 72 (marque 1)
Uma startup tem uma API pequena em Cloud Run functions e precisa apenas validar chaves e tokens a partir de uma especificação OpenAPI. Não haverá portal, planos pagos nem transformação de mensagens. O que recomendar com menor custo e esforço?
A) API Gateway, configurado com a especificação OpenAPI da API
B) Apigee com um ambiente de produção e um portal para desenvolvedores
C) Cloud CDN na frente das funções, com chaves de assinatura distribuídas aos clientes da API
D) Um proxy NGINX mantido em um grupo gerenciado de instâncias

## 73 (marque 2)
Uma API pública usada por 300 parceiros precisa remover campos da resposta de pedidos. Alguns parceiros só conseguem se adaptar em seis meses. Quais duas condutas orientar à equipe da API? Escolha duas.
A) Publicar uma nova versão principal e manter a atual com data de encerramento anunciada
B) Medir o uso da versão antiga por parceiro e avisar os que ainda não migraram
C) Manter os campos na versão atual, mas preenchidos com valores fictícios
D) Remover os campos na versão atual e enviar um aviso no mesmo dia aos parceiros
E) Criar uma versão distinta da API para cada um dos 300 parceiros, com os campos que cada um pedir

## 74 (marque 1)
Parceiros esperam uma semana por uma chave de API, pois tudo é feito por e-mail. A empresa usa Apigee e quer que eles descubram as APIs, leiam a documentação, testem e obtenham credenciais sozinhos. O que implantar?
A) Uma conta no console do Google Cloud para cada parceiro
B) Um portal do desenvolvedor com os produtos de API publicados
C) Um repositório público com as chaves já geradas para uso geral
D) Um formulário que abra um chamado para a equipe de APIs aprovar e responder manualmente

## 75 (marque 1)
Um proxy do Apigee tem o endereço do back-end escrito na configuração. A cada promoção de teste para produção, alguém edita o proxy, e na última vez produção apontou para teste. Como evitar o erro?
A) Criar dois proxies separados, cada um com o endereço do seu ambiente
B) Enviar o endereço do back-end em um cabeçalho definido pelo cliente em cada uma das chamadas
C) Usar um servidor de destino com o mesmo nome e endereços distintos por ambiente
D) Acrescentar um aviso na documentação para conferir o endereço

## 76 (marque 1)
Um aplicativo móvel e sua API serão feitos por equipes diferentes. O time móvel ficou parado seis semanas esperando a API no projeto anterior. Como permitir o trabalho em paralelo desta vez?
A) Pedir ao time móvel que comece pelas telas que não usam dados da API
B) Acordar primeiro o contrato OpenAPI e publicar uma simulação da API a partir dele
C) Juntar as duas equipes em uma só até a entrega final
D) Entregar ao time móvel acesso direto ao banco de dados até a API ficar pronta para uso

## 77 (marque 1)
A equipe vai testar a carga de uma API regional no Google Cloud. Um único notebook, com uma ferramenta de código aberto, satura em 2 mil requisições por segundo, e a meta é 50 mil. O que orientar?
A) Repetir o teste no notebook durante a madrugada, quando a rede da empresa está livre
B) Diminuir as instâncias da API até ela saturar com 2 mil requisições
C) Multiplicar por 25 o resultado obtido no notebook para estimar o limite
D) Distribuir a geração de carga em vários pods no GKE, monitorando também os geradores

## 78 (marque 1)
O pipeline no Cloud Build precisa testar a integração do serviço com um PostgreSQL. Hoje todos os builds usam um banco comum, e execuções simultâneas estragam os dados umas das outras. Qual a melhor correção?
A) Iniciar um PostgreSQL em contêiner dentro de cada build e descartá-lo ao final
B) Limpar todas as tabelas do banco comum no início de cada um dos builds executados
C) Substituir o banco por respostas simuladas em todos os testes
D) Limitar o Cloud Build a uma única execução por vez em todo o projeto

## 79 (marque 1)
Os testes de unidade de um serviço chamam a API real do Cloud Storage. Demoram 12 minutos, falham quando a rede oscila e geram custo. A equipe quer retorno em segundos. O que orientar?
A) Isolar o acesso ao armazenamento atrás de uma interface e usar um dublê nos testes
B) Executar os testes em uma VM na mesma região do bucket para diminuir a latência de rede
C) Aumentar o número de tentativas de cada teste até que todos passem
D) Rodar os testes de unidade só na véspera de cada entrega

## 80 (marque 1)
Os testadores precisam de dados realistas, mas a base de produção contém CPF e prontuários. A empresa não permite dados pessoais fora de produção. Que orientação dar ao time?
A) Testar somente com três registros inventados pelo time
B) Gerar uma cópia desidentificada com o Sensitive Data Protection e testar com ela
C) Copiar a base completa e exigir termo de confidencialidade dos testadores
D) Dar aos testadores acesso de leitura à base de produção durante a janela de testes

## 81 (marque 1)
Uma migração contínua de MySQL para o Cloud SQL com o Database Migration Service está em dia, com atraso de segundos. Qual sequência de corte evita perda de dados?
A) Apagar o job de migração, promover o destino e comparar as bases
B) Redirecionar metade da aplicação e promover o destino na semana seguinte
C) Promover o destino, redirecionar a aplicação e só então parar as gravações na origem
D) Parar as gravações na origem, esperar o atraso zerar, promover o destino e redirecionar

## 82 (marque 1)
Uma empresa migrará um banco Oracle com procedimentos PL/SQL para o Cloud SQL para PostgreSQL. Quer uma ferramenta gerenciada que ajude a converter o esquema e o código e depois replique os dados. O que orientar?
A) Storage Transfer Service, com exportações diárias do Oracle
B) BigQuery Data Transfer Service, com um conector para o Oracle e destino no PostgreSQL
C) Database Migration Service, com um espaço de trabalho de conversão
D) Migrate to Virtual Machines, com a VM do Oracle como origem

## 83 (marque 1)
Uma empresa replica 60 VMs do vSphere com o Migrate to Virtual Machines. Antes do corte, quer verificar se cada uma inicia e funciona no Google Cloud, sem parar a origem nem a replicação. O que fazer?
A) Criar VMs vazias com o mesmo tamanho e instalar nelas as aplicações do zero
B) Executar o corte de cada VM e voltar à origem se houver falha
C) Criar clones de teste a partir dos dados já replicados
D) Exportar cada VM em OVF e importá-la manualmente em outro projeto

## 84 (marque 1)
Uma aplicação Java em Tomcat roda em VMs antigas. A empresa quer levá-la ao GKE sem reescrevê-la e pede uma ferramenta do Google que analise a VM e gere os artefatos de contêiner. O que indicar?
A) Migrate to Containers, usado pela linha de comando local
B) Migrate to Virtual Machines, com destino em um node pool do GKE
C) Cloud Build com buildpacks, apontado para o disco da VM
D) Backup for GKE, restaurando no cluster o conteúdo da VM original da aplicação

## 85 (marque 2)
Após migrar 4 mil tabelas do Teradata para o BigQuery, o negócio exige prova de que os dados coincidem. Comparar à mão é inviável. Quais duas orientações dar à equipe? Escolha duas.
A) Comparar o tamanho em bytes de cada tabela nos dois sistemas
B) Definir com o negócio as tabelas críticas e a tolerância de diferença em cada uma
C) Automatizar com a Data Validation Tool comparações de contagens, agregados e linhas
D) Pedir que os usuários avisem quando notarem algum número errado nos relatórios do mês
E) Conferir se todos os jobs de carga terminaram com sucesso

## 86 (marque 1)
Um time precisa converter 9 mil consultas SQL do Redshift para o GoogleSQL durante uma migração ao BigQuery. Que recurso reduz o trabalho manual?
A) As consultas federadas do BigQuery apontadas para o Redshift
B) A tradução de SQL em lote do BigQuery Migration Service
C) Um modelo do Dataflow que leia as consultas e grave o resultado em tabelas
D) A opção de SQL legado ativada nas consultas do BigQuery

## 87 (marque 1)
Uma empresa precisa copiar 90 TB de um servidor NFS local para o Cloud Storage pelo link dedicado, repetindo a cópia incremental toda noite por um mês. O uso do link não pode passar de um teto definido. O que orientar?
A) Database Migration Service, com o servidor NFS cadastrado como origem em um perfil de conexão
B) Transfer Appliance, com um novo pedido de equipamento a cada noite
C) Storage Transfer Service com agentes locais e limite de banda no pool
D) `gcloud storage cp` executado à mão por um operador, todas as noites

## 88 (marque 1)
Um líder técnico quer entender, no próprio console, por que o gasto do projeto cresceu neste mês. Ele não domina SQL e quer perguntar em linguagem natural antes de levar os números à diretoria. O que orientar?
A) Pedir ao Gemini Cloud Assist um texto final e enviá-lo à diretoria sem conferir
B) Exportar o faturamento para o BigQuery e escrever as consultas manualmente
C) Perguntar ao Gemini Cloud Assist e conferir a resposta nos relatórios de faturamento
D) Usar o Cloud Profiler para listar os serviços mais caros do projeto

## 89 (marque 2)
Desenvolvedores passaram a gerar Terraform com o Gemini Cloud Assist. Um líder teme que configurações inseguras cheguem à produção. Quais duas práticas permitem usar o assistente com segurança? Escolha duas.
A) Submeter o código gerado à mesma revisão de pull request dos demais
B) Rodar `terraform plan` e as verificações de política antes de aplicar
C) Aceitar o código se o próprio assistente afirmar que ele é seguro
D) Aplicar o código direto pelo chat em um projeto de produção vazio
E) Conceder ao assistente uma chave de conta de serviço com papel de Editor

## 90 (marque 1)
Um pipeline terminou com sucesso, mas o site ficou uma hora fora do ar: faltava uma variável de ambiente, e ninguém havia aberto a página. A equipe quer descobrir isso em segundos, sem uma suíte longa. O que acrescentar?
A) Uma análise estática com regras mais severas no pull request
B) Um teste de unidade para cada função que lê variáveis de ambiente no código
C) Um teste de carga com o tráfego de pico depois de cada implantação feita em produção
D) Um teste de fumaça após a implantação, que chame as rotas críticas e falhe o pipeline

## 91 (marque 1)
Um instrutor dará um curso com o Cloud Shell. Os alunos instalam um utilitário com `apt-get`, mas ele some na sessão seguinte, enquanto os arquivos pessoais continuam lá. Como tornar o utilitário disponível em toda sessão?
A) Instalá-lo por um script de inicialização no diretório pessoal ou guardar o binário ali
B) Instalá-lo com `sudo`, para que seja gravado no disco permanente do sistema
C) Trocar para o modo efêmero do Cloud Shell antes da instalação
D) Pedir aumento da cota semanal de horas do Cloud Shell para manter a mesma VM ligada o tempo todo

## 92 (marque 1)
Uma consultora precisa corrigir um YAML e reimplantar um serviço usando o computador de um cliente, onde não pode instalar nada. Ela tem acesso ao console do Google Cloud. Qual é o caminho mais rápido?
A) Editar o YAML no celular e enviá-lo por e-mail à equipe
B) Usar o editor e o terminal do Cloud Shell no navegador
C) Criar uma VM com interface gráfica e acessá-la por RDP
D) Baixar o gcloud CLI em um pen drive e executá-lo no computador do cliente

## 93 (marque 1)
Desenvolvedores de uma aplicação em GKE levam 10 minutos para ver cada alteração, pois constroem, enviam e implantam à mão. Eles usam o VS Code. O que agiliza o ciclo sem sair do editor?
A) O Artifact Registry, com um repositório de imagens separado para cada um dos desenvolvedores
B) O Cloud Deploy, com uma versão promovida a cada arquivo salvo
C) O Cloud Code, que reconstrói e reimplanta no cluster de desenvolvimento a cada mudança
D) O Cloud Scheduler, com uma implantação automática a cada dez minutos

## 94 (marque 1)
Um engenheiro alterna o dia todo entre três clientes, cada um com conta, projeto e região próprios. Já executou um comando no projeto errado. Que recurso do gcloud reduz esse risco?
A) A remoção do projeto padrão e a digitação do identificador completo em todos os comandos
B) Uma nova execução de `gcloud auth login` a cada troca de cliente
C) Um alias no terminal para cada comando usado com os clientes
D) Configurações nomeadas, uma por cliente, ativadas conforme o trabalho

## 95 (marque 1)
Um script Bash interpreta a tabela impressa por `gcloud compute instances list` com `awk`. Ele quebrou quando uma coluna ficou vazia. Como obter dados de forma confiável?
A) Usar `--quiet`, que simplifica a tabela para leitura por scripts
B) Usar `--verbosity=debug` e procurar os campos nas mensagens
C) Usar `--filter` e `--format` com `value` ou `json` para obter só os campos desejados
D) Usar mais expressões regulares no `awk` para tratar as colunas que podem aparecer vazias

## 96 (marque 1)
Um analista vai automatizar uma consulta no BigQuery pela linha de comando e quer saber quantos bytes ela lerá antes de executá-la, sem gerar custo. O que usar?
A) `bq query` com a cláusula `LIMIT 10`
B) `bq head` em cada uma das tabelas que são usadas pela consulta
C) `bq show` no conjunto de dados consultado
D) `bq query` com a opção `--dry_run`

## 97 (marque 1)
Uma empresa tem dezenas de scripts com `gsutil` e vai revisar a automação do Cloud Storage. Um novo script precisará de recursos recentes, como pastas gerenciadas. Que orientação está de acordo com a recomendação atual do Google?
A) Trocar tudo por `bq`, que passou a gerenciar também buckets e objetos
B) Manter `gsutil` em tudo, por ser a única CLI com cópia em paralelo
C) Escrever os scripts novos com `gcloud storage` e migrar os antigos aos poucos
D) Montar os buckets com Cloud Storage FUSE e abandonar as ferramentas de linha de comando

## 98 (marque 2)
Um script de implantação para no meio porque o gcloud pede confirmação, e em outra máquina um comando mudou de comportamento após uma atualização. Quais dois ajustes tornam a execução previsível no pipeline? Escolha duas.
A) Acrescentar `--quiet` aos comandos que pedem confirmação
B) Executar `gcloud components update` no início de cada execução
C) Usar a conta pessoal de um administrador para evitar perguntas
D) Fixar no pipeline a versão da imagem do Google Cloud CLI
E) Trocar os comandos estáveis pelos equivalentes do grupo `alpha`

## 99 (marque 1)
Uma equipe usa Pub/Sub e quer que os desenvolvedores testem publicação e assinatura no notebook, sem internet nem projeto na nuvem. O código usa as bibliotecas de cliente. O que orientar?
A) Instalar o Apache Kafka e apontar para ele as mesmas bibliotecas
B) Iniciar o emulador do Pub/Sub e definir `PUBSUB_EMULATOR_HOST`
C) Criar um tópico de teste comum e compartilhar uma chave de conta de serviço
D) Ativar o modo off-line das bibliotecas de cliente por meio de uma opção de linha de comando

## 100 (marque 1)
Um time usou o emulador do Spanner no pipeline com sucesso e agora quer usá-lo para decidir quantos nós contratar e se as permissões de IAM estão certas. O que responder?
A) Que os dois pontos exigem uma instância real do Spanner
B) Que o emulador serve para o desempenho se os dados forem mantidos entre os reinícios
C) Que o emulador serve para o IAM, mas não para o desempenho
D) Que o emulador serve para os dois, desde que rode em uma VM grande

## 101 (marque 1)
Testes automáticos com o emulador do Firestore passam sozinhos, mas falham ao rodar em sequência, porque documentos de um teste aparecem em outro. Qual orientação resolve sem gastar com nuvem?
A) Limpar os dados do emulador ou usar um ID de projeto próprio em cada teste
B) Trocar o emulador por um banco Firestore real e compartilhado por todos
C) Repetir cada teste até três vezes, aceitando o primeiro resultado positivo que aparecer
D) Executar os testes sempre na mesma ordem para obter o mesmo resultado

## 102 (marque 1)
Dois engenheiros aplicaram o Terraform ao mesmo tempo, cada um com um arquivo de estado local, e criaram recursos duplicados. Como configurar o trabalho em equipe no Google Cloud?
A) Um arquivo de estado por engenheiro, com junção manual ao fim da semana
B) Backend `gcs` em um bucket com versionamento, que guarda e bloqueia o estado
C) Uma pasta compartilhada de rede com o arquivo de estado e um aviso no chat
D) Um commit do arquivo de estado no repositório Git feito depois de cada uma das aplicações

## 103 (marque 1)
Uma empresa quer executar Terraform de forma gerenciada, sem manter servidor nem pipeline próprio para isso, com histórico de revisões e estado guardados pelo serviço. Os arquivos estão em um repositório Git. O que usar?
A) Infrastructure Manager, com o repositório Git como origem
B) Uma VM pequena, com o Terraform instalado e um agendamento local que o execute todos os dias
C) Deployment Manager, com os arquivos convertidos para YAML
D) Config Sync, com os arquivos Terraform na pasta do cluster

## 104 (marque 2)
Um ambiente criado pelo console há dois anos passará a ser gerenciado pelo Terraform. São redes e bancos em produção, que não podem ser recriados. Quais duas orientações dar à equipe? Escolha duas.
A) Escrever o código e aplicá-lo, pois o Terraform reconhece sozinho o que já existe
B) Manter os recursos antigos no console e usar o Terraform só nos que forem criados daqui em diante
C) Importar os recursos para o estado e ajustar o código até o plano não mostrar mudanças
D) Apagar os recursos e recriá-los pelo código em uma madrugada
E) Retirar o acesso de edição pelo console assim que a importação terminar

## 105 (marque 1)
Uma alteração de nome em um módulo fez o Terraform planejar a destruição do banco de produção. O erro foi visto por sorte na revisão. Que proteção acrescentar ao código para que o plano falhe nesses casos?
A) A opção `-auto-approve` na execução do `terraform apply` feita pelo pipeline de produção
B) O bloco `lifecycle` com `prevent_destroy = true` no recurso do banco
C) O bloco `lifecycle` com `create_before_destroy = true` no mesmo recurso
D) O argumento `depends_on` do banco apontando para a rede

## 106 (marque 2)
Um pipeline de Terraform que não mudava há meses falhou depois que o provedor do Google lançou uma nova versão principal. Quais duas práticas evitam surpresas assim e ainda permitem receber correções? Escolha duas.
A) Atualizar o provedor em um pull request próprio, com o plano revisado
B) Usar `>= 1.0` como restrição, para aceitar qualquer versão futura
C) Copiar o código do provedor para o repositório e nunca mais atualizá-lo dali em diante
D) Restringir a versão do provedor e versionar o arquivo `.terraform.lock.hcl`
E) Apagar o arquivo `.terraform.lock.hcl` antes de cada uma das execuções

## 107 (marque 1)
Durante um incidente, alguém alterou uma regra de firewall pelo console. A equipe quer descobrir diferenças desse tipo entre o código Terraform e a realidade, todos os dias, sem mudar nada automaticamente. O que orientar?
A) Agendar um `terraform plan` com `-detailed-exitcode` e alertar se houver diferença
B) Agendar um `terraform validate` e avisar a equipe em caso de erro
C) Agendar um `terraform apply` com `-auto-approve` para toda madrugada
D) Agendar um `terraform fmt` com `-check` em todos os diretórios do repositório de infraestrutura

## 108 (marque 1)
Uma aplicação chama a API do Google Cloud para criar VMs. Quando a rede falha antes da resposta, a nova tentativa às vezes cria uma VM duplicada, pois o nome é gerado a cada chamada. Como tornar a repetição segura?
A) Desativar as novas tentativas e pedir ao usuário que repita a operação sempre que houver erro
B) Aumentar o tempo limite do cliente para que a rede não falhe
C) Reenviar o mesmo `requestId` e o mesmo nome em todas as tentativas do pedido
D) Aguardar sessenta segundos antes de enviar um novo pedido com outro nome

## 109 (marque 2)
Um cliente de API trata todo erro da mesma forma: repete a chamada cinco vezes. A equipe quer repetir só quando faz sentido. Quais dois retornos justificam nova tentativa com espera crescente? Escolha duas.
A) 403, por falta de permissão
B) 503, por serviço indisponível
C) 429, por excesso de requisições
D) 404, por recurso inexistente
E) 400, por argumento inválido

## 110 (marque 1)
Um programa que lista objetos de um bucket com 200 mil itens pela API REST só encontra os primeiros mil. Não há mensagem de erro. O que está faltando no código?
A) Seguir o `nextPageToken` até que ele não venha mais na resposta
B) Pedir um aumento da cota de leitura do Cloud Storage no projeto
C) Conceder à conta permissão para ver os demais objetos do bucket
D) Definir `maxResults` como 200000, para receber todos os itens em uma única chamada

## 111 (marque 1)
O mesmo código Python deve acessar o Cloud Storage no notebook do desenvolvedor, no Cloud Run e em uma VM, sem alterações nem arquivos de chave no repositório. O que orientar?
A) Usar a API REST com uma chave de API gravada em variável de ambiente
B) Usar a biblioteca de cliente com as credenciais padrão do aplicativo
C) Usar a biblioteca de cliente com três blocos `if`, um para cada ambiente
D) Usar uma chave de conta de serviço embutida na imagem do contêiner e copiada para os notebooks

## 112 (marque 1)
Dois programas atualizam a política de IAM do mesmo projeto pela API. Às vezes, a concessão feita por um some depois que o outro grava. Como corrigir o código?
A) Fazer cada programa gravar a política duas vezes seguidas para confirmar a alteração feita
B) Omitir o campo `etag`, para que a gravação seja sempre aceita
C) Gravar a política inteira a partir de um arquivo local fixo em cada programa
D) Ler a política, alterá-la e gravá-la com o mesmo `etag`, repetindo se houver conflito

## 113 (marque 1)
Um painel chama a API do Compute Engine a cada minuto para listar 5 mil VMs, mas exibe só nome e estado. A resposta tem dezenas de megabytes e deixa a página lenta. Qual ajuste na chamada é mais simples?
A) Trocar a chamada JSON por uma exportação diária para uma planilha
B) Aumentar a memória do servidor do painel para receber respostas maiores a cada minuto
C) Pedir resposta parcial com o parâmetro `fields`, só com nome e estado
D) Abrir cinco mil chamadas paralelas, uma para cada VM exibida no painel

## 114 (marque 1)
Um script pede à API a criação de um cluster GKE e, logo em seguida, tenta implantar nele. Quase sempre falha com a mensagem de que o cluster não está pronto. Qual correção é mais adequada?
A) Inserir uma pausa fixa de dez minutos depois da criação do cluster
B) Repetir o pedido de criação do cluster até que a implantação funcione
C) Consultar a operação de longa duração devolvida até ela ser concluída
D) Implantar em outro cluster já pronto e transferir as cargas para o novo no dia seguinte

## 115 (marque 1)
Um script funciona no projeto de teste, mas em um projeto recém-criado toda chamada ao Pub/Sub devolve erro 403 com o motivo `SERVICE_DISABLED`. A conta tem o papel correto. O que corrigir na automação?
A) Gerar uma nova chave para a conta de serviço usada pelo script
B) Conceder à conta o papel de Proprietário do projeto
C) Repetir a chamada com espera crescente até ela ser aceita
D) Ativar a API do Pub/Sub no projeto antes de usá-la