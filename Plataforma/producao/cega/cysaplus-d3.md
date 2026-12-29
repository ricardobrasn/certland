## 1 (marque 1)
O gateway de e-mail reteve uma mensagem com um boleto falso em anexo que exploraria o leitor de PDF. Nenhum usuário chegou a abri-la. Na Cyber Kill Chain, em qual fase o ataque foi interrompido?
A) Entrega
B) Reconhecimento
C) Exploração
D) Armamento

## 2 (marque 1)
Um analista mapeou os controles da empresa às fases da Cyber Kill Chain e não encontrou nenhum que detecte a fase de armamento. O que explica essa lacuna?
A) Ela ocorre no ambiente do atacante, fora da visão da vítima
B) O armamento é opcional e só existe em negação de serviço
C) Os sensores de rede estão mal posicionados, longe da borda
D) O EDR só reconhece essa fase quando roda em modo de bloqueio

## 3 (marque 1)
Em uma estação, um exploit do navegador já executou código e gravou uma DLL carregada por uma chave `Run` do registro. O firewall bloqueou todas as tentativas de conexão da DLL com o servidor do invasor. Qual foi a última fase da Cyber Kill Chain concluída?
A) Comando e controle
B) Ações sobre os objetivos
C) Exploração
D) Instalação

## 4 (marque 1)
Uma administradora demitida usou o próprio acesso, ainda válido, para copiar contratos e apagar um repositório. A equipe não consegue encaixar o caso nas fases da Cyber Kill Chain. Qual é a razão?
A) O modelo só vale para ataques com origem em outro país
B) O modelo foi pensado para a invasão externa com carga maliciosa
C) O modelo exige a identificação do autor antes de ser aplicado
D) O modelo ignora qualquer perda de confidencialidade

## 5 (marque 1)
Uma equipe usa a matriz de cursos de ação da Cyber Kill Chain. Durante uma intrusão, ela decide limitar a 64 kbps a saída de um host comprometido, para que o roubo de dados fique lento enquanto a investigação continua. Qual curso de ação foi aplicado?
A) Detectar
B) Enganar
C) Degradar
D) Negar

## 6 (marque 1)
Um grupo de ransomware invadiu uma empresa, copiou 90 GB de documentos para fora e só então cifrou os servidores. Em qual fase da Cyber Kill Chain ficam a cópia dos dados e a criptografia?
A) As duas em ações sobre os objetivos
B) A cópia em reconhecimento, a criptografia em armamento
C) As duas em instalação, por dependerem de um programa no host
D) A cópia em comando e controle, a criptografia em exploração

## 7 (marque 1)
Uma analista registra um evento no Modelo Diamante: o grupo suspeito enviou, do domínio `atualiza-nf.example`, um carregador que explora macros, contra o setor fiscal de uma varejista. Qual vértice é ocupado pelo domínio?
A) Adversário
B) Capacidade
C) Infraestrutura
D) Vítima

## 8 (marque 1)
No Modelo Diamante, a equipe conhece apenas uma vítima e o IP de comando e controle `198.51.100.24`. Ela quer usar a pivotagem analítica para saber se há outras vítimas dentro da própria empresa. Qual passo faz isso?
A) Partir da infraestrutura e buscar que outros hosts falaram com o IP
B) Partir da capacidade e aguardar a assinatura do fabricante do antivírus
C) Partir da vítima e reinstalar o sistema dela para retirar o malware
D) Partir do adversário e publicar o nome do grupo para outras empresas

## 9 (marque 1)
Após seis meses, uma equipe tem dezenas de eventos descritos com o Modelo Diamante. Ela quer ordenar os eventos de uma mesma intrusão por fase, com suas relações de causa, e depois reunir intrusões semelhantes de um provável mesmo adversário. Quais recursos do modelo servem, respectivamente?
A) Threads de atividade e grupos de atividade
B) Metadados de direção e metadados de resultado
C) Eixo sociopolítico e eixo tecnológico
D) Grupos de atividade e threads de atividade

## 10 (marque 1)
Ao aplicar o Modelo Diamante, um relatório interno precisa explicar por que um grupo patrocinado por um Estado escolheria atacar justamente um instituto de pesquisa agrícola. Qual elemento do modelo trata dessa relação?
A) O eixo tecnológico, entre infraestrutura e capacidade
B) O eixo sociopolítico, entre adversário e vítima
C) O metadado de fase, associado a cada evento
D) O vértice de capacidade, com o arsenal do grupo

## 11 (marque 2)
Uma analista preenche o Modelo Diamante de uma intrusão em um servidor de arquivos. Quais dois itens pertencem ao vértice de capacidade? Escolha duas.
A) A conta de e-mail usada para enviar o phishing
B) A técnica de repassar hashes NTLM entre servidores
C) O servidor virtual alugado que recebeu os dados
D) O servidor de arquivos onde ficavam os projetos
E) Um ladrão de credenciais compilado pelo grupo

## 12 (marque 1)
Em um relatório baseado no MITRE ATT&CK, um colega confunde tática com técnica. Qual exemplo mostra a relação correta entre as duas?
A) Mimikatz é a tática, e o grupo que o usa é a técnica
B) Acesso a credenciais é a tática, e força bruta é a técnica
C) Força bruta é a tática, e acesso a credenciais é a técnica
D) Movimento lateral é a tática, e impacto é a técnica

## 13 (marque 1)
Durante uma investigação, a equipe comprovou que o invasor copiou a memória do processo LSASS com uma ferramenta própria. Como registrar esse achado no MITRE ATT&CK com a maior precisão?
A) Técnica T1003, OS Credential Dumping
B) Subtécnica T1003.001, LSASS Memory
C) Tática TA0006, Credential Access
D) Técnica T1110, Brute Force

## 14 (marque 1)
Um invasor criou uma tarefa agendada no Windows que roda seu programa como SYSTEM a cada inicialização. No MITRE ATT&CK, a subtécnica Scheduled Task aparece em mais de uma tática. Como registrar o caso?
A) Associar as táticas que a evidência comprova, como persistência e elevação
B) Escolher só a primeira tática da matriz, pois cada técnica tem uma
C) Descartar o achado, já que tarefas agendadas são um recurso legítimo
D) Criar uma técnica nova, porque a duplicidade é um erro da matriz

## 15 (marque 1)
Uma equipe comparou as técnicas de um incidente com a página de um grupo no MITRE ATT&CK e encontrou oito coincidências, entre elas PowerShell, phishing e contas válidas. O gerente quer afirmar que o grupo é o autor. O que o analista deve dizer?
A) A autoria está comprovada, pois mais de cinco técnicas coincidem
B) A autoria só poderia ser confirmada se todas as técnicas coincidissem
C) O ATT&CK não documenta grupos, então a comparação não tem valor
D) São técnicas comuns a muitos grupos e não bastam para apontar autoria

## 16 (marque 1)
Uma gestora pede que a linha do tempo de um incidente siga as colunas do MITRE ATT&CK da esquerda para a direita, supondo que todo ataque percorra essa ordem. Qual é a orientação correta?
A) Trocar a matriz pela Cyber Kill Chain, que aceita qualquer ordem
B) Aceitar o pedido, porque a matriz é uma sequência obrigatória
C) Inverter as colunas, pois a investigação parte sempre do impacto
D) Ordenar pelos horários, pois táticas podem se repetir ou faltar

## 17 (marque 1)
Um invasor com privilégios de administrador parou o serviço do EDR em três servidores antes de agir. A equipe registra o caso na versão atual do MITRE ATT&CK Enterprise, em que a antiga tática Defense Evasion foi dividida. Qual tática representa a ação?
A) Impact
B) Defense Impairment
C) Stealth
D) Privilege Escalation

## 18 (marque 2)
Em um incidente de ransomware, o invasor removeu as cópias de sombra e desativou a recuperação do Windows pouco antes de cifrar os arquivos. Quais duas técnicas de impacto do MITRE ATT&CK devem constar no registro? Escolha duas.
A) Exfiltration Over C2 Channel (T1041)
B) Inhibit System Recovery (T1490)
C) Data Encrypted for Impact (T1486)
D) Network Denial of Service (T1498)
E) Defacement (T1491)

## 19 (marque 1)
Um analista precisa escolher a matriz do MITRE ATT&CK para documentar um invasor que consentiu um aplicativo malicioso em um locatário SaaS e leu caixas postais. Nenhum celular ou sistema industrial foi atingido. Qual ele deve usar?
A) Enterprise, filtrando pelas plataformas de nuvem
B) Mobile, porque o e-mail também é lido em celulares
C) ICS, pois o SaaS é uma infraestrutura crítica
D) Nenhuma, pois o ATT&CK cobre só Windows e Linux

## 20 (marque 1)
Uma empresa tem uma regra que detecta uma ferramenta específica de roubo de credenciais pelo nome do arquivo. No painel, a técnica correspondente do MITRE ATT&CK está marcada como totalmente coberta. Qual é o problema?
A) A regra deveria ser removida, porque nomes de arquivo mudam
B) O painel deveria listar táticas, que não têm como ser detectadas
C) Uma técnica só pode ser marcada quando o fabricante a certifica
D) Uma técnica tem muitos procedimentos, e a regra cobre apenas um

## 21 (marque 1)
O diretor pergunta: que relação existe entre os três ataques do trimestre, vistos os servidores usados pelo invasor, as ferramentas e as áreas atingidas? Qual modelo foi feito para responder a esse tipo de pergunta?
A) CVSS
B) STRIDE
C) Modelo Diamante
D) Cyber Kill Chain

## 22 (marque 1)
Uma equipe quer usar a Cyber Kill Chain e o MITRE ATT&CK no mesmo relatório de incidente. Qual divisão de papéis aproveita melhor cada um?
A) A Kill Chain resume o avanço do ataque, e o ATT&CK detalha os comportamentos
B) A Kill Chain lista os malwares, e o ATT&CK calcula a nota de risco de cada um
C) A Kill Chain cobre só a nuvem, e o ATT&CK cobre só o ambiente local
D) A Kill Chain serve à recuperação, e o ATT&CK serve à preservação de provas

## 23 (marque 2)
Depois de um incidente, a equipe já tem a lista de técnicas do MITRE ATT&CK usadas pelo invasor. Quais dois recursos da própria base ajudam a transformar essa lista em melhorias defensivas? Escolha duas.
A) As estratégias de detecção de cada técnica
B) As assinaturas de antivírus de cada técnica
C) As notas de gravidade de zero a dez das técnicas
D) As mitigações ligadas a cada técnica
E) Os pacotes de correção para baixar por técnica

## 24 (marque 1)
Durante um incidente, a equipe perdeu quatro horas até conseguir uma conta com permissão para coletar memória dos servidores e um disco para guardar as imagens. Em qual fase do processo de resposta essa falha deveria ter sido evitada?
A) Detecção
B) Recuperação
C) Preparação
D) Contenção

## 25 (marque 1)
Uma empresa de médio porte não tem especialistas em perícia digital e quer garantir ajuda externa em poucas horas se sofrer um ataque grave. O jurídico leva semanas para aprovar contratos novos. O que fazer na fase de preparação?
A) Contratar previamente um serviço de resposta com prazo de atendimento definido
B) Listar consultorias na intranet e negociar com elas só quando houver um ataque
C) Treinar o suporte técnico em perícia no dia em que o ataque ocorrer
D) Comprar uma apólice de seguro e dispensar o plano de resposta

## 26 (marque 1)
Ao investigar um servidor, a equipe não consegue dizer se três serviços, duas portas abertas e uma conta local são normais, porque não há nenhum registro de como o servidor deveria estar. Qual item de preparação faltou?
A) Uma linha de base de configuração e atividade
B) Um acordo de nível de serviço com os usuários
C) Um banco de assinaturas de malware mais atual
D) Uma cópia extra dos backups em outro prédio

## 27 (marque 1)
Um analista abriu um incidente para cada falha isolada de login registrada no dia. Qual critério deveria orientar a separação entre evento e incidente?
A) Incidente é o que ocorre fora do expediente; evento é o que ocorre em horário comercial
B) Incidente é o que ameaça ou viola a segurança; evento é qualquer ocorrência observável
C) Incidente é o que atinge servidores; evento é o que atinge as estações de trabalho
D) Incidente é o que gera alerta no SIEM; evento é o que é percebido por pessoas

## 28 (marque 1)
Um banco parceiro avisa que credenciais de 40 funcionários de uma empresa estão à venda em um fórum. Nenhuma ferramenta interna gerou alerta. Como o aviso deve ser tratado?
A) Comprar o lote completo no fórum para confirmar a origem
B) Registrar como detecção e validar a amostra contra contas e logins reais
C) Arquivar, pois sem alerta interno não há evidência de incidente
D) Iniciar a recuperação dos servidores a partir dos backups do mês anterior

## 29 (marque 1)
O EDR confirmou um implante em uma estação. O técnico quer formatá-la imediatamente e encerrar o caso. O invasor pode ter usado credenciais dela em outros sistemas. O que a fase de análise ainda precisa entregar?
A) A nota: qual pontuação CVSS o implante recebe
B) O culpado: qual colaborador deve responder pela falha
C) O escopo: que outros hosts, contas e dados foram atingidos
D) O orçamento: quanto custará trocar as estações do setor

## 30 (marque 1)
Um alerta aponta a criação de uma conta de administrador de domínio às 22h. O nome segue o padrão da empresa e há uma janela de mudança em curso. Qual verificação decide melhor entre falso positivo e incidente?
A) Verificar se o nome da conta segue o padrão adotado pela empresa
B) Esperar 24 horas para ver se a conta é usada
C) Verificar se o alerta tem severidade alta no SIEM
D) Comparar conta, autor e horário com a mudança aprovada e confirmar com o responsável

## 31 (marque 1)
Uma equipe removeu o malware de dez servidores duas vezes, e nas duas ele voltou em poucos dias. O ponto de entrada nunca foi identificado. Qual fase foi mal executada, provocando a repetição?
A) Recuperação, que devolveu os servidores rápido demais
B) Pós-incidente, que não divulgou o relatório aos usuários
C) Análise, que não revelou como o invasor entrava
D) Preparação, que não previu a compra de outro antivírus

## 32 (marque 1)
Um worm explora SMB e já atingiu 30 estações de um andar; o número dobra a cada dez minutos. Qual é a primeira medida de contenção mais adequada?
A) Isolar o segmento do andar e bloquear SMB entre as redes
B) Enviar aviso aos usuários do andar para não abrirem anexos
C) Coletar imagem forense completa de cada uma das 30 estações
D) Reinstalar o sistema das 30 estações, uma após a outra

## 33 (marque 1)
Uma investigação revela um invasor furtivo há quatro meses na rede, com acesso a sete servidores e três contas. Ele ainda não sabe que foi descoberto, e não há destruição de dados em curso. Qual estratégia de contenção é a melhor?
A) Mapear os acessos e cortá-los todos em uma ação coordenada
B) Bloquear cada servidor assim que for achado, um por semana
C) Desligar agora a rede inteira até o fim da investigação
D) Manter o invasor ativo por tempo indefinido para estudar o grupo

## 34 (marque 2)
A senha de uma usuária de um serviço em nuvem foi roubada por phishing, e o invasor está com a sessão aberta agora. Quais duas ações contêm a conta de imediato? Escolha duas.
A) Excluir a conta e criar outra com o mesmo nome
B) Bloquear o login da conta ou redefinir sua senha
C) Reinstalar o sistema operacional da estação dela
D) Restaurar a caixa postal com o backup da semana
E) Revogar as sessões e os tokens de atualização ativos

## 35 (marque 1)
Um sistema de faturamento que não pode parar está sendo explorado por uma falha em `/relatorio`, uma função pouco usada. A correção sai em cinco dias. Qual contenção de curto prazo equilibra segurança e operação?
A) Restaurar o backup do sistema a cada noite até a correção
B) Desligar o sistema de faturamento até a chegada da correção
C) Bloquear o acesso a `/relatorio` no WAF e intensificar o monitoramento
D) Aceitar o risco por cinco dias, pois a correção já tem data

## 36 (marque 1)
Em um servidor Linux, a perícia encontrou um rootkit de kernel que oculta processos e arquivos. O sistema tem dados em um volume separado e há imagem oficial atualizada. Qual é a erradicação mais confiável?
A) Reconstruir o servidor pela imagem oficial
B) Atualizar o kernel pelo gerenciador de pacotes do próprio sistema
C) Trocar a senha do root e o endereço IP do servidor
D) Apagar os arquivos listados pelo antivírus local e reiniciar o servidor

## 37 (marque 1)
Uma web shell foi achada em um servidor de aplicação. A equipe apagou o arquivo e quer declarar a erradicação concluída. O invasor a enviou por uma falha no formulário de upload. O que ainda falta?
A) Comparar o hash da shell com o das shells vistas em outras empresas
B) Avisar os usuários de que a página de upload mudou
C) Corrigir a falha do upload e procurar outros acessos deixados
D) Reiniciar o serviço web para limpar a memória do processo

## 38 (marque 1)
Um invasor extraiu o hash da conta `krbtgt` de um domínio Active Directory e vinha forjando tíquetes. Todos os hosts comprometidos já foram reconstruídos. Que ação de erradicação invalida os tíquetes forjados?
A) Reiniciar todos os controladores para limpar os tíquetes emitidos
B) Redefinir uma única vez a senha da `krbtgt` em um controlador de domínio
C) Redefinir duas vezes a senha da `krbtgt`, com intervalo para replicação
D) Redefinir as senhas de todos os administradores de domínio

## 39 (marque 1)
Um usuário autorizou um aplicativo OAuth malicioso a ler seu e-mail na nuvem. A equipe trocou a senha e reativou o MFA, mas a leitura das mensagens continua. Qual ação elimina o acesso?
A) Exigir uma senha mais longa e trocá-la outra vez no mesmo dia útil
B) Reinstalar o cliente de e-mail no notebook do usuário
C) Bloquear no firewall da empresa o endereço IP do usuário
D) Remover o consentimento e desabilitar o aplicativo no locatário

## 40 (marque 2)
Durante a resposta a uma conta de e-mail comprometida, quais duas ações pertencem à fase de erradicação? Escolha duas.
A) Verificar qual mensagem de phishing iniciou o caso
B) Bloquear a conta assim que o alerta é confirmado
C) Discutir em reunião o que poderia ter sido melhor
D) Remover o método de MFA que o invasor cadastrou
E) Excluir a regra de encaminhamento criada pelo invasor

## 41 (marque 2)
Doze servidores foram reconstruídos após uma intrusão. O gerente quer religá-los todos à produção na sexta à noite. Quais duas práticas de recuperação reduzem melhor o risco? Escolha duas.
A) Vigiar por mais tempo os indicadores do incidente
B) Devolvê-los em etapas, com validação em cada uma
C) Devolvê-los todos juntos e rever os registros na segunda
D) Retirar o agente de EDR para poupar desempenho
E) Mantê-los desligados até completar um ano sem alertas

## 42 (marque 1)
A linha do tempo mostra o primeiro acesso do invasor a um servidor em 6 de maio e a cifragem dos arquivos em 19 de maio. Há backups diários íntegros do sistema inteiro. Que ponto usar para restaurar o sistema operacional?
A) O backup de 5 de maio
B) O backup de 7 de maio
C) O backup de 19 de maio
D) O backup de 18 de maio

## 43 (marque 1)
Todo o ambiente de uma empresa foi cifrado. O sistema de pedidos depende de um banco de dados, e ambos autenticam no Active Directory, que também responde pelo DNS. Em que ordem restaurar?
A) Banco de dados, sistema de pedidos, Active Directory e DNS
B) Os três ao mesmo tempo, para encurtar a parada total
C) Sistema de pedidos, banco de dados, Active Directory e DNS
D) Active Directory e DNS, banco de dados, sistema de pedidos

## 44 (marque 1)
Um incidente grave foi encerrado na terça-feira. A equipe quer que a reunião de lições aprendidas gere melhorias reais. Quando e com quem ela deve ocorrer?
A) Em poucos dias, com todas as áreas que participaram
B) No fim do ano, com a revisão geral dos indicadores da área
C) Em poucos dias, apenas com quem cometeu os erros
D) Assim que outro incidente igual ocorrer, com o SOC

## 45 (marque 1)
Na fase de erradicação de um incidente, o analista descobre que um 11º servidor, antes considerado limpo, conversa com o mesmo comando e controle. Como a equipe deve prosseguir?
A) Passar à recuperação, pois as fases não podem ser refeitas
B) Formatar o 11º na hora, sem coletar nada, para não atrasar
C) Seguir a erradicação dos dez e tratar o 11º depois, como um outro caso
D) Voltar à análise e à contenção para o novo servidor e rever o escopo

## 46 (marque 1)
Uma empresa está atualizando seu processo de resposta conforme a NIST SP 800-61 Revisão 3, de 2025. O que muda em relação à revisão anterior na forma de organizar as recomendações?
A) Elas passam a seguir as sete fases da Cyber Kill Chain
B) Elas passam a seguir as funções do NIST CSF 2.0
C) Elas passam a valer só para órgãos do governo federal
D) Elas deixam de abordar a preparação para incidentes

## 47 (marque 2)
Na fase pós-incidente, a equipe quer atualizar a preparação com base no que aprendeu com um ataque de phishing que levou à fraude. Quais duas ações fecham esse ciclo? Escolha duas.
A) Descartar as evidências logo que o relatório é assinado
B) Incluir no playbook o passo que faltou durante a resposta
C) Criar detecções com os comportamentos vistos no ataque
D) Bloquear a conta que clicou no link até o fim do ano
E) Manter o playbook igual, para comparar com o próximo caso

## 48 (marque 2)
Uma empresa vai escrever seu plano de resposta a incidentes. A equipe quer que ele continue válido mesmo quando ferramentas e tipos de ataque mudarem. Quais dois itens pertencem ao plano, e não a um playbook? Escolha duas.
A) Consulta do SIEM para achar cliques em phishing
B) Comandos para isolar um host pelo EDR atual
C) Critérios de severidade e de declaração
D) Escopo, autoridade e papéis da resposta
E) Passos para tratar chaves de nuvem vazadas

## 49 (marque 1)
Em um domingo, um analista precisava isolar o servidor da linha de produção, mas ninguém sabia quem podia autorizar a parada. A decisão levou cinco horas. Que ajuste no plano de resposta evita a repetição?
A) Retirar os servidores de produção do escopo do plano de resposta
B) Definir de antemão quem autoriza a parada e em que condições
C) Permitir que cada analista pare qualquer sistema sem dar aviso
D) Exigir que a presidência aprove toda e qualquer ação de contenção

## 50 (marque 1)
O plano de resposta é revisto todo mês de março. Em julho, a empresa migrou seus sistemas para a nuvem e terceirizou o SOC. Quando o plano deve ser revisto?
A) Nunca, já que o provedor assume a resposta
B) Em março, para respeitar o calendário definido
C) Depois do primeiro incidente na nuvem
D) Agora, pois houve mudança significativa

## 51 (marque 1)
Um ransomware cifrou o servidor de arquivos em que estavam o plano de resposta, a lista de contatos e os playbooks. Que medida simples teria evitado que a equipe ficasse sem eles?
A) Guardar os documentos em uma pasta oculta do mesmo servidor de arquivos
B) Restringir a leitura dos documentos à equipe de segurança
C) Manter cópias offline atualizadas, em papel ou em mídia fora da rede
D) Converter os documentos para PDF com senha

## 52 (marque 1)
Ao testar a árvore de acionamento do plano de comunicação, a equipe viu que 6 dos 20 contatos estavam errados e que três papéis tinham só uma pessoa. Qual ação corrige a causa?
A) Corrigir os seis contatos errados e dar o teste como aprovado nesta rodada
B) Nomear dono para a lista, revisá-la por trimestre e definir suplentes
C) Trocar a árvore por um e-mail enviado para toda a empresa
D) Reduzir a lista a uma única pessoa, que avisará os demais

## 53 (marque 1)
Uma equipe vai criar o primeiro playbook e tem tempo para apenas um. Os registros do ano mostram 140 casos de phishing com credencial roubada, 2 de malware em USB e nenhum de sabotagem. Qual critério leva à melhor escolha?
A) Começar pelo USB, por ser o caso mais fácil de documentar
B) Começar pela sabotagem, por ser o cenário menos conhecido
C) Escrever um texto único que cubra os três cenários por igual
D) Começar pelo phishing, que une alta frequência e impacto relevante

## 54 (marque 1)
Um playbook de phishing manda formatar a estação e trocar a senha de todos que receberam a mensagem. Em um envio a 900 pessoas, a equipe ficou dois dias nisso, embora só 11 tenham clicado. O que falta no playbook?
A) Uma etapa final de relatório com o total de estações formatadas
B) Uma equipe maior para executar os mesmos passos em menos tempo
C) Pontos de decisão conforme a ação de cada usuário
D) Um limite que dispense o tratamento em envios com muitos destinatários

## 55 (marque 1)
Um playbook manda extrair registros de um proxy desativado há oito meses. A falha só apareceu durante um incidente real. Qual prática impede que os playbooks fiquem obsoletos?
A) Proibir alterações depois da aprovação inicial
B) Escrevê-los de modo genérico, sem citar ferramenta alguma
C) Testá-los com regularidade e revisá-los quando uma ferramenta mudar
D) Permitir que cada analista mantenha sua própria versão

## 56 (marque 1)
Em um incidente grave, a melhor especialista técnica da equipe também coordena reuniões, responde à diretoria e aprova gastos. A análise do malware está parada. Qual definição de papéis resolve o problema?
A) Um comandante do incidente coordena, e ela lidera só a parte técnica
B) A diretoria assume a análise técnica, e ela cuida da comunicação
C) Ela segue com tudo, e as reuniões passam a ser de hora em hora
D) Cada analista decide sozinho suas ações, sem coordenação

## 57 (marque 1)
Dois dias após um incidente, ninguém sabe dizer quem desligou um servidor, a que horas nem com que justificativa. Qual papel deveria ter sido designado durante a resposta?
A) Relator, que anota ações, decisões e horários
B) Porta-voz, que fala com imprensa, clientes e parceiros
C) Caçador de ameaças, que busca outros hosts
D) Dono do sistema, que valida a restauração

## 58 (marque 1)
Uma matriz RACI traz, na linha "autorizar a contenção em produção", a letra A para o gerente de TI e também para o gerente de segurança. No último incidente, cada um esperou pelo outro. Como corrigir?
A) Deixar um único A na linha e tratar o outro gerente como consultado
B) Acrescentar um terceiro A para desempatar as divergências
C) Manter os dois e exigir que assinem juntos a autorização
D) Trocar os dois A por I, para que ambos só sejam informados

## 59 (marque 1)
O contrato com um provedor de SOC terceirizado diz que ele "responde a incidentes". Em um ataque às 2h, o provedor só abriu um chamado, e a empresa esperava o isolamento do host. Como evitar o mal-entendido?
A) Desligar as estações da empresa todas as noites
B) Detalhar por atividade quem executa, quem aprova e em quanto tempo
C) Contratar um segundo provedor para vigiar o primeiro
D) Pedir ao provedor que envie os chamados com prioridade máxima

## 60 (marque 1)
A diretoria nunca participou de um incidente. A equipe quer avaliar decisões como pagar resgate e avisar clientes, sem tocar em sistemas e em apenas duas horas. Qual exercício é o mais adequado?
A) Simulação ao vivo com red team
B) Failover para o site reserva
C) Teste de intrusão externo
D) Exercício de mesa (tabletop)

## 61 (marque 1)
O plano foi aprovado em um exercício de mesa. Agora o CISO quer medir quanto tempo o SOC leva, na prática, para perceber e isolar um host que apresenta comportamento de ransomware. O que fazer?
A) Uma prova escrita sobre o conteúdo do plano de resposta
B) Um segundo exercício de mesa com os mesmos participantes
C) Uma simulação controlada que execute as técnicas em hosts de teste
D) Uma varredura de vulnerabilidades em todos os servidores

## 62 (marque 2)
Uma facilitadora prepara um exercício de mesa sobre vazamento de dados. Quais duas práticas aumentam o valor do exercício? Escolha duas.
A) Introduzir fatos novos durante o cenário
B) Convidar jurídico, comunicação e negócio
C) Entregar as respostas certas com antecedência
D) Avaliar cada pessoa com nota individual
E) Encerrar sem registrar as falhas percebidas

## 63 (marque 1)
Uma empresa quer descobrir quais objetos de um bucket S3 um invasor baixou com uma chave roubada. A trilha padrão do CloudTrail mostra a criação do bucket, mas nenhum `GetObject`. Por quê?
A) Leituras feitas com chave roubada não geram evento
B) Eventos de dados não são registrados por padrão
C) O `GetObject` só aparece quando o objeto é público
D) O CloudTrail só registra ações feitas pelo console

## 64 (marque 1)
Um incidente acaba de ser declarado. Os registros do firewall são sobrescritos em 6 horas, os do proxy em 30 dias e os do SIEM em 12 meses. O que a equipe deve coletar primeiro?
A) Os registros do proxy
B) Os três, na ordem alfabética das fontes
C) Os registros do firewall
D) Os registros do SIEM

## 65 (marque 1)
Um alerta de cinco dias atrás cita o IP interno `10.20.4.77`. Hoje esse IP pertence a outra máquina. Qual fonte identifica o notebook que usava o endereço no momento do alerta?
A) Registros de concessão do servidor DHCP
B) Tabela ARP atual do switch de distribuição
C) Registro A do servidor DNS externo
D) Consulta WHOIS do endereço IP do alerta

## 66 (marque 1)
Um parceiro informa que um ataque saiu do IP público de uma empresa, que é compartilhado por 3.000 estações via NAT com tradução de portas. Que dados o parceiro precisa fornecer para que a origem interna seja encontrada?
A) Endereço MAC de origem visto no servidor
B) Sistema operacional provável da estação
C) Porta de destino e nome do servidor atacado
D) Porta de origem e horário exato com fuso

## 67 (marque 1)
Um analista quer um alerta de força bruta bem-sucedida em servidores Windows, sem notificar cada senha errada. Qual lógica de correlação atende?
A) Vários `4634` da mesma conta em servidores diferentes
B) Qualquer `4624` que ocorra fora do horário comercial da empresa
C) Vários `4625` seguidos de um `4624` da mesma origem e conta, em poucos minutos
D) Qualquer `4625`, com contagem reiniciada a cada evento

## 68 (marque 1)
Um administrador tinha quatro sessões simultâneas em um servidor Windows, e uma delas foi aberta por um invasor. Como atribuir com segurança os processos do evento `4688` à sessão do invasor?
A) Ligar o número do PID do `4688` à porta de origem no `4624`
B) Ligar o Logon ID do `4688` ao mesmo valor no evento `4624`
C) Ligar o nome da conta do `4688` ao mesmo nome no `4624`
D) Ligar o tamanho do executável ao tipo de logon no `4624`

## 69 (marque 1)
Os registros de um servidor web mostram todo o tráfego vindo do IP do balanceador. Para correlacionar as requisições com o firewall, o analista quer usar o cabeçalho `X-Forwarded-For`. Qual cuidado é necessário?
A) Confiar só no valor acrescentado pelo próprio balanceador
B) Usar sempre o primeiro valor, que é o verdadeiro
C) Descartar o cabeçalho, pois ele nunca traz o cliente
D) Trocar o balanceador por um que não altere pacotes

## 70 (marque 2)
Uma conta de e-mail em nuvem foi invadida por alguém que usou só o navegador, a partir de um computador externo. A equipe quer saber quando ele entrou e o que leu. Quais duas fontes de registros deve coletar? Escolha duas.
A) Registros de login do provedor de identidade
B) Auditoria de acesso da caixa postal
C) Eventos de segurança da estação da vítima
D) Fluxos de rede do firewall da matriz
E) Registros de concessão do DHCP interno

## 71 (marque 1)
Um analista investiga uma conexão feita há quatro meses a `203.0.113.50`. A consulta de reputação de hoje diz que o IP é limpo e pertence a uma loja. Qual fonte de enriquecimento mostra o que havia ali na época?
A) DNS passivo, com o histórico de resoluções do IP
B) Consulta de DNS reverso feita agora sobre o IP
C) Varredura de portas atual do servidor da loja
D) Teste de `ping` e `traceroute` até o endereço

## 72 (marque 1)
Os eventos do firewall chegam ao SIEM só com o IP interno. Quando o analista os consulta semanas depois, o IP já é de outra pessoa. Como enriquecer os eventos para que o usuário correto fique registrado?
A) Buscar o usuário atual do IP quando o analista abrir o evento
B) Acrescentar a cada evento o país de origem do IP interno
C) Gravar o usuário no evento no momento da ingestão
D) Trocar o IP interno pelo IP público da empresa em cada evento

## 73 (marque 1)
Um SOC envia todos os alertas, de qualquer severidade, por SMS ao plantonista. Ele recebe 300 mensagens por noite e já ignorou um alerta real. Qual mudança resolve melhor o problema?
A) Dividir os SMS entre dois plantonistas, metade para cada um
B) Desativar as notificações durante a madrugada, até a chegada do próximo turno
C) Acionar o plantão só nos casos urgentes e enviar os demais para a fila
D) Trocar o SMS por e-mail, que comporta textos mais longos

## 74 (marque 1)
Quatro alertas chegam juntos à fila. Qual deve ser tratado primeiro?
A) Processo desconhecido lendo o `ntds.dit` em um controlador de domínio
B) Exploit contra Apache bloqueado pelo IPS, com destino a um servidor IIS
C) Adware removido automaticamente do notebook de um estagiário
D) Varredura de portas vinda da internet contra o firewall de borda

## 75 (marque 1)
O antivírus informa que bloqueou e removeu um trojan em uma estação. O analista vai fechar o alerta como resolvido. O que a triagem ainda precisa responder?
A) Se o usuário aceita trocar a estação por uma mais nova
B) Quanto tempo o antivírus levou para concluir a remoção
C) Como o arquivo chegou ali e se algo mais foi executado
D) Qual é o nome comercial que outros antivírus dão ao trojan

## 76 (marque 1)
Três usuários relatam o mesmo e-mail de phishing com link para uma página falsa de login. Qual busca mostra mais rápido quem precisa de ação imediata?
A) Quem estava com o cliente de e-mail aberto na hora do envio
B) Quem recebeu a mensagem e acessou a URL, segundo e-mail e proxy
C) Quem tem caixa postal com mais espaço ocupado no servidor
D) Quem já caiu em simulações de phishing no ano passado

## 77 (marque 1)
Três fontes registram a mesma invasão: firewall `11:50:00Z`, servidor Linux `09:15:00-03:00` e proxy `13:05:00+01:00`. Qual é a ordem correta dos eventos?
A) Firewall, proxy, servidor Linux
B) Proxy, firewall, servidor Linux
C) Servidor Linux, firewall, proxy
D) Firewall, servidor Linux, proxy

## 78 (marque 1)
Um executável suspeito em um volume NTFS mostra data de criação de 2019 no Explorer, mas o servidor foi instalado em 2024. Qual verificação ajuda a comprovar que a data foi forjada?
A) Comparar a data exibida no Explorer com a exibida pelo comando `dir /tc`
B) Copiar o arquivo para outro disco e observar a data de criação nova
C) Verificar se o arquivo tem o atributo somente leitura habilitado
D) Comparar os horários de `$STANDARD_INFORMATION` e `$FILE_NAME` na MFT

## 79 (marque 2)
Um analista precisa provar, na linha do tempo de uma estação Windows 11, que `sync.exe` foi executado, e não apenas copiado para o disco. Quais dois artefatos servem como prova de execução? Escolha duas.
A) Um evento 1 do Sysmon com a imagem
B) Um arquivo Prefetch do programa
C) Uma entrada do arquivo na tabela MFT
D) Um registro de download no navegador
E) O hash do arquivo em uma lista maliciosa

## 80 (marque 1)
Um servidor web continua no ar e com desempenho normal, mas o invasor copiou 80 mil prontuários médicos. Um colega sugere severidade baixa, porque nada parou. Qual é a avaliação correta?
A) Indefinida, pois só a autoridade reguladora pode classificar
B) Alta, pois o impacto na informação pesa mesmo sem parada
C) Baixa, pois a severidade mede apenas o tempo de parada
D) Média, pois metade dos critérios de impacto foi atingida

## 81 (marque 1)
Um caso foi aberto como severidade baixa: malware em uma estação. Seis horas depois, a análise mostra que a conta de um administrador de domínio foi usada a partir dela. O que fazer com a classificação?
A) Elevar a severidade já e acionar os papéis do novo nível
B) Encerrar o caso e abrir outro só para o administrador
C) Manter a severidade inicial até o encerramento do caso
D) Elevar a severidade apenas se houver dano financeiro

## 82 (marque 1)
Um hospital sofre dois incidentes ao mesmo tempo, e a equipe só pode atuar em um: (1) o sistema de monitoramento da UTI está instável por malware; (2) dados cadastrais antigos de fornecedores vazaram. Qual vem primeiro, e por quê?
A) O dos dados, porque todo vazamento tem prioridade legal absoluta
B) O da UTI, porque há risco à vida e o dano está em curso
C) O dos dados, porque sua análise é mais rápida de concluir
D) O que foi registrado antes no sistema de chamados

## 83 (marque 2)
Um disco apreendido passou do analista A para a perita B em 3 de abril, mas o formulário de cadeia de custódia não registra essa passagem. Quais duas informações deveriam constar dela? Escolha duas.
A) A conclusão da perícia sobre o suspeito
B) O preço do disco e a loja que o vendeu
C) A senha de acesso aos dados do disco
D) Quem entregou e quem recebeu o disco
E) Data, hora e motivo da transferência

## 84 (marque 1)
Um servidor suspeito está ligado, e a equipe vai coletar evidências. Qual sequência respeita a ordem de volatilidade?
A) Memória RAM, arquivos temporários, disco, backups em fita
B) Disco, memória RAM, backups em fita, arquivos temporários
C) Backups em fita, disco, arquivos temporários, memória RAM
D) Arquivos temporários, backups em fita, memória RAM, disco

## 85 (marque 1)
Um técnico encontra uma estação com um processo malicioso que existe só na memória e quer desligá-la da tomada para evitar danos. Ela já está isolada da rede. Qual é a melhor orientação?
A) Rodar uma limpeza completa com o antivírus antes da coleta
B) Mantê-la ligada e capturar a memória antes de qualquer desligamento
C) Desligá-la da tomada, pois isso preserva todo o conteúdo da memória RAM
D) Reiniciá-la em modo seguro para que o processo não seja carregado

## 86 (marque 1)
Uma perita calculou o SHA-256 da imagem de um disco na coleta. Meses depois, antes do depoimento, ela recalcula o valor e obtém um resultado diferente. O que isso significa?
A) O arquivo foi copiado para um disco de outra marca
B) O arquivo de imagem mudou desde a coleta
C) O nome do arquivo foi alterado depois da coleta
D) O algoritmo gera valores distintos a cada execução

## 87 (marque 1)
Um analista vai copiar o disco de um notebook apreendido usando a própria estação de trabalho com Windows. Qual cuidado impede que o sistema altere o disco original?
A) Conectar o disco por um bloqueador de escrita
B) Conectar o disco e copiar as pastas pelo Explorer
C) Conectar o disco e abrir as pastas sem salvar nada
D) Conectar o disco e executar antes uma desfragmentação

## 88 (marque 1)
Uma máquina virtual comprometida faz parte de um grupo de escalonamento automático na nuvem, que encerra instâncias não íntegras. A equipe quer preservar as evidências. O que fazer primeiro?
A) Exportar a imagem usada para criar o grupo
B) Encerrar a instância e analisar a que a substituir
C) Reduzir o tamanho do grupo até restar uma instância
D) Desanexar a instância do grupo, mantendo-a ligada

## 89 (marque 1)
O notebook de um ex-funcionário está sob ordem de retenção legal (legal hold) por causa de um processo. O suporte precisa de equipamentos e quer formatá-lo para uma nova colaboradora. Qual é a conduta correta?
A) Entregá-lo como está e pedir cuidado à colaboradora
B) Formatá-lo, pois o vínculo de trabalho já terminou
C) Manter o equipamento intacto até a liberação do jurídico
D) Copiar os documentos visíveis e formatar em seguida

## 90 (marque 1)
Um EDR confirma uma intrusão ativa em um notebook remoto. A equipe quer impedir o movimento do invasor e ainda coletar dados à distância. Qual ação atende às duas necessidades?
A) Pedir ao usuário que desligue o notebook e o envie por correio
B) Isolar o host pelo EDR, preservando o canal com a console
C) Bloquear a conta do usuário e manter o notebook conectado
D) Desinstalar o agente do EDR para não alertar o invasor

## 91 (marque 1)
Uma câmera IP comprometida está atacando outros equipamentos. Ela não aceita agente de EDR, e a equipe quer mantê-la ligada para análise. Como isolá-la?
A) Reiniciar a câmera para interromper o ataque
B) Mover a porta do switch para uma VLAN de quarentena
C) Bloquear a câmera só no firewall da internet
D) Trocar a senha de administrador da câmera

## 92 (marque 1)
Uma analista de nível 1 confirma que um script malicioso rodou em um servidor de pagamentos. O procedimento dela cobre apenas estações. Ela acredita que consegue resolver sozinha em duas horas. O que deve fazer?
A) Tentar por duas horas e escalar só se não conseguir
B) Escalar agora ao nível 2, com evidências e ações já feitas
C) Adaptar por conta própria o procedimento das estações
D) Escalar agora ao nível 2, apenas com o número do alerta

## 93 (marque 1)
Após a remoção de uma persistência em 25 estações, a equipe quer verificar se a remediação funcionou. Qual evidência é a mais forte?
A) Ausência de reclamações dos usuários na primeira hora
B) Mensagem de sucesso exibida pelo script que fez a remoção
C) Nova busca pelos indicadores e comportamentos, sem achados, após reiniciar os hosts
D) Atualização dos chamados das 25 estações para o estado concluído

## 94 (marque 2)
Um servidor está em quarentena há três dias. O dono do sistema pede a volta à rede. Quais duas condições devem ser cumpridas antes da liberação? Escolha duas.
A) O dono do sistema assumiu por e-mail a pressa do pedido
B) O servidor ficou 72 horas sem gerar nenhum alerta
C) Uma busca recente não achou vestígios do invasor
D) O endereço IP do servidor foi trocado por um novo
E) A falha usada na invasão foi corrigida e o teste confirmou

## 95 (marque 1)
A equipe vai restaurar um servidor de arquivos a partir de um backup, mas não tem certeza de que o conteúdo está livre de malware. Onde a restauração deve ocorrer?
A) Na rede de produção, com o antivírus agendado para a noite
B) Em uma rede isolada, com verificação antes da conexão
C) Na estação de um analista, para conferência visual
D) No próprio servidor afetado, por cima do sistema atual

## 96 (marque 1)
Um banco de dados foi restaurado sem erros. Antes de reabrir o sistema de vendas, a equipe técnica quer declarar a restauração concluída. Qual validação ainda é indispensável?
A) O dono do sistema confirmar que os dados e as funções estão corretos
B) O suporte confirmar que o servidor responde ao comando `ping`
C) O operador do backup confirmar que a fita voltou ao cofre
D) O fornecedor do banco confirmar que a licença segue em vigor

## 97 (marque 1)
Após um ransomware, a restauração falhou: os backups estavam corrompidos havia quatro meses. O painel indicava sucesso, pois a tarefa só verifica se o arquivo foi criado. Ninguém jamais tentou restaurar um deles. Qual é a causa raiz da falha na restauração?
A) O processo de backup não prevê teste de restauração
B) O ransomware cifrou os servidores de produção da empresa
C) O operador de plantão demorou a iniciar a restauração
D) O painel exibiu a cor verde durante os quatro meses

## 98 (marque 1)
Na análise de causa raiz de um phishing bem-sucedido, a primeira versão conclui: "a causa foi o erro da usuária que clicou". Por que essa conclusão é insuficiente?
A) Ela cita uma pessoa, e a análise só pode citar máquinas
B) Ela para na pessoa e não explica por que um clique bastou
C) Ela deveria apontar como causa o autor do phishing
D) Ela deveria listar todas as pessoas que receberam o e-mail

## 99 (marque 1)
Uma análise de causa raiz concluiu que contas de ex-funcionários ficam ativas porque o RH avisa a TI por e-mail, às vezes com semanas de atraso. Qual ação corretiva é a mais eficaz?
A) Enviar ao RH um lembrete anual sobre a importância do aviso
B) Exigir senhas de 20 caracteres de todos os funcionários
C) Desativar as contas antigas encontradas nesta investigação
D) Integrar o sistema de RH ao diretório para desativar contas no desligamento

## 100 (marque 2)
O plantonista recebe uma notificação que diz só "alerta crítico no SIEM". Ele perde vinte minutos até entender o caso e saber como agir. Quais dois conteúdos a notificação deveria trazer? Escolha duas.
A) Senha de administrador do host afetado
B) Host, conta e comportamento observado
C) Registros brutos das últimas 24 horas
D) Atalho para o alerta e para o playbook
E) Lista de todos os alertas já encerrados