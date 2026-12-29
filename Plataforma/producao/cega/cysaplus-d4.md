## 1 (marque 1)
Uma analista concluiu a varredura mensal e gerou um arquivo de 900 páginas com saídas de plugins. O comitê executivo pediu o resultado para decidir o orçamento de correção. O que ela deve entregar ao comitê?
A) O arquivo completo, com um índice por severidade para facilitar a consulta dos diretores
B) Um resumo dos principais riscos ao negócio, com tendência e recursos necessários
C) Uma planilha com todos os CVEs, as pontuações CVSS e os hosts afetados
D) A lista dos plugins executados e a duração da varredura em cada sub-rede

## 2 (marque 1)
O relatório de varredura de um segmento de servidores mostra quase nenhum achado. Ao revisar, o analista vê que a autenticação falhou em 85% dos hosts. Como isso deve aparecer no relatório?
A) Como melhora do segmento, já que a quantidade de achados diminuiu bastante no mês
B) Como aceitação de risco dos hosts que recusaram a autenticação
C) Como limitação de cobertura, informando os hosts avaliados sem credenciais
D) Como falso positivo em massa, a ser descartado antes da publicação

## 3 (marque 1)
Um relatório lista 1.240 achados em 310 servidores. Quase todos vêm de quatro bibliotecas desatualizadas da mesma imagem-base. A equipe de infraestrutura diz que não sabe por onde começar. Qual mudança no relatório ajuda mais?
A) Separar os achados pela data de publicação do CVE
B) Agrupar os achados pela ação que os corrige
C) Ordenar os achados pelo endereço IP do servidor
D) Dividir os achados em um chamado por servidor

## 4 (marque 2)
Um administrador recebeu um relatório que diz apenas "servidor web vulnerável, severidade alta" e devolveu o chamado. Quais informações precisam constar no achado para que ele possa agir? Escolha duas.
A) Nome do fabricante do scanner e tipo de licença
B) Total de varreduras feitas pela ferramenta no ano
C) Correção recomendada e forma de validar o resultado
D) Média de severidade de todos os servidores da rede
E) Host e componente afetados, com a versão detectada

## 5 (marque 1)
Em março, o relatório cobria 400 ativos e mostrava 2.000 falhas abertas. Em abril, a varredura passou a cobrir 1.000 ativos e mostrou 3.000. A diretoria concluiu que a segurança piorou. Qual correção o analista deve apresentar?
A) A densidade caiu de 5 para 3 falhas por ativo
B) O número de março deve ser multiplicado por 1.000
C) A diretoria tem razão, pois o total subiu 50%
D) Os dados de abril devem ser omitidos do gráfico

## 6 (marque 1)
Uma loja virtual recebeu do fornecedor de varredura aprovado (ASV) um relatório externo do PCI DSS com uma falha de CVSS 5,3 em um servidor do escopo. O gerente quer arquivar o relatório como conforme, por ser severidade média. O que o analista deve informar?
A) A varredura reprovou, pois falhas de CVSS 4,0 ou mais exigem correção e nova varredura
B) A varredura passou, desde que a falha seja listada no relatório do próximo trimestre
C) A varredura passou, pois só falhas críticas de CVSS 9,0 ou mais reprovam o componente
D) A varredura não conta, pois o PCI DSS só aceita testes feitos pela equipe interna

## 7 (marque 1)
Um auditor apontou que a empresa não atende a um requisito de criptografia em um sistema que não suporta o recurso. A equipe adotou outros controles que reduzem o mesmo risco. Como relatar o achado de conformidade?
A) Marcar o requisito como não aplicável, já que o sistema antigo não tem suporte técnico
B) Registrar o controle compensatório, com justificativa, risco tratado e evidência
C) Declarar o requisito atendido, sem citar a limitação para não gerar dúvidas
D) Remover o sistema do inventário até que o fabricante ofereça o recurso

## 8 (marque 1)
A auditoria pede prova de que 14 falhas críticas do último ciclo foram corrigidas. A equipe enviou capturas de tela dos chamados com o status "resolvido". O auditor recusou. Qual evidência atende melhor ao pedido?
A) Um gráfico com a queda no total de chamados abertos nos últimos meses
B) Uma nova varredura dos mesmos ativos, com data, sem as 14 falhas
C) Uma lista dos patches lançados pelos fabricantes no trimestre
D) Uma declaração assinada pelo gestor da equipe de infraestrutura

## 9 (marque 1)
O CISO quer que cada diretoria veja, todo mês e em uma página, como está seu nível de risco e se ele melhora ou piora em relação à meta. Qual formato de relatório atende a esse pedido?
A) Relatório detalhado do scanner
B) Risk scorecard por diretoria
C) Registro de cadeia de custódia
D) Runbook de correção de falhas

## 10 (marque 1)
Um scorecard compara filiais pelo número absoluto de falhas críticas abertas. A filial A tem 60 falhas em 1.200 ativos, e a filial B tem 40 em 100 ativos. O gráfico mostra a filial A como a pior. Qual ajuste torna a comparação correta?
A) Mostrar falhas críticas por 100 ativos em cada filial
B) Excluir a filial B, por ter poucos ativos no inventário
C) Somar as falhas das duas filiais em um só indicador
D) Trocar o gráfico de barras por um gráfico de pizza

## 11 (marque 2)
Um plano de ação de correção traz a descrição das falhas e a frase "corrigir assim que possível". Três meses depois, nada foi feito. Quais elementos faltam para que o plano possa ser cobrado? Escolha duas.
A) O histórico de versões do scanner usado
B) Uma cópia do código do exploit público
C) Um prazo com data para cada ação
D) Um responsável nomeado para cada ação
E) Uma lista de falhas já corrigidas no passado

## 12 (marque 1)
Um plano prevê atualizar o servidor de aplicação nesta semana. A nova versão exige um driver que só funciona depois da atualização do banco de dados, marcada para o mês que vem. O que o analista deve fazer no plano de ação?
A) Fechar o item do servidor, pois ele não pode ser corrigido no prazo previsto
B) Transferir o item para o fabricante do driver e retirá-lo do relatório
C) Manter a data original e tratar o eventual erro durante a janela de mudança
D) Registrar a dependência e reordenar as datas, com mitigação até a correção

## 13 (marque 1)
Uma falha crítica exposta à internet venceu o prazo de correção. O dono do sistema não responde há uma semana, apesar de dois lembretes. A política define uma matriz de escalada. Qual é o próximo passo?
A) Enviar o terceiro lembrete ao mesmo dono do sistema e esperar mais uma semana
B) Reduzir a severidade do achado, para que o prazo volte a ficar dentro da meta
C) Acionar o nível seguinte da matriz, com risco, prazo vencido e tentativas de contato
D) Aplicar o patch em produção por conta própria, durante a noite, sem avisar a área responsável

## 14 (marque 1)
Uma regra de WAF foi aplicada para bloquear a exploração de uma falha enquanto a correção do código não fica pronta. Como o item deve aparecer no plano de ação?
A) Mitigado, com data para a correção definitiva
B) Corrigido, pois a exploração está bloqueada
C) Falso positivo, pois o ataque não funciona mais
D) Cancelado, pois o risco passou para o WAF

## 15 (marque 1)
Uma operadora prometeu aos clientes 99,99% de disponibilidade, com multa por descumprimento. A equipe adia patches que exigem reinício por medo da multa. No relatório, como classificar esse inibidor de correção?
A) Perda de funcionalidade do sistema depois da atualização
B) Obrigação contratual (acordo de nível de serviço)
C) Sistema proprietário sem acesso do cliente
D) Falta de patch publicado pelo fabricante

## 16 (marque 1)
Duas instituições dividem uma plataforma. O memorando de entendimento (MOU) entre elas exige acordo prévio para qualquer alteração. Uma falha alta foi encontrada no componente compartilhado. O que o analista deve fazer primeiro?
A) Encerrar o memorando para recuperar a autonomia sobre a plataforma
B) Omitir o achado do relatório, pois o componente não é só da empresa
C) Corrigir o componente e avisar a outra instituição na reunião seguinte
D) Comunicar o achado ao contato do MOU e pedir a aprovação da mudança

## 17 (marque 1)
O comitê de mudanças se reúne uma vez por mês. Uma falha com exploração ativa afeta o gateway de VPN, e a próxima reunião será em 20 dias. Qual caminho concilia a governança com a urgência?
A) Usar o processo de mudança emergencial, com aprovação rápida e revisão posterior
B) Aplicar o patch sem registro e apresentar o assunto apenas se houver problema
C) Aguardar a reunião mensal, pois nenhuma mudança pode ocorrer fora do calendário
D) Pedir ao fabricante que adie a divulgação da falha até a data da reunião

## 18 (marque 2)
Corrigir o servidor que processa a folha de pagamento exige quatro horas de parada. O RH recusou a data proposta, que cai no dia do fechamento. Quais ações ajudam a vencer esse inibidor sem ignorar o risco? Escolha duas.
A) Marcar a falha como aceita em nome do diretor de RH
B) Executar a correção no dia do fechamento sem avisar
C) Combinar com o RH uma janela logo após o fechamento
D) Retirar o servidor do escopo das próximas varreduras
E) Aplicar controles temporários até a data combinada

## 19 (marque 1)
Uma atualização de segurança desativa um protocolo antigo e, no teste, faz parar a impressão de etiquetas do depósito. O dono do sistema quer rejeitar o patch para sempre. Qual recomendação deve constar no relatório?
A) Instalar o patch em produção agora e deixar o depósito sem as etiquetas
B) Aceitar a rejeição definitiva, já que a operação é prioridade da empresa
C) Adaptar a impressão ao protocolo novo e isolar o servidor até a migração
D) Reinstalar a versão anterior do sistema e apagar os registros do teste

## 20 (marque 1)
Um equipamento de laboratório depende de um sistema operacional sem suporte do fabricante há anos. Trocar o equipamento leva 18 meses. O que o relatório de vulnerabilidades deve recomendar?
A) Segmentar o equipamento e incluir a substituição no plano com orçamento e data
B) Repetir em todos os ciclos a recomendação de instalar o patch do fabricante
C) Excluir o equipamento dos relatórios até a compra do modelo substituto
D) Aumentar a frequência de varredura para compensar a falta de suporte do fabricante

## 21 (marque 1)
Um appliance fechado aparece no relatório com uma biblioteca vulnerável. A equipe não tem acesso ao sistema interno, e o contrato perde a garantia em caso de alteração. Qual é a ação adequada para esse inibidor?
A) Forçar acesso ao sistema interno e trocar a biblioteca manualmente
B) Marcar o achado como falso positivo, pois a equipe não pode verificá-lo
C) Atribuir a correção aos administradores Linux, com prazo de sete dias
D) Abrir chamado com o fornecedor, pedindo posição e prazo de correção

## 22 (marque 1)
Foi divulgada uma falha explorada em um produto usado pela empresa, e o fabricante informou que o patch sai em duas semanas. O que a comunicação aos donos dos sistemas deve conter agora?
A) Um prazo de 24 horas para instalar a correção em todos os servidores
B) Um aviso de que nada será comunicado até a publicação oficial do patch
C) O código do exploit, para que cada área teste os próprios sistemas
D) As mitigações disponíveis, os sistemas expostos e a data prevista do patch

## 23 (marque 1)
O gerente de um sistema quer adiar por um ano a correção de uma falha alta e propõe que o analista de segurança "assine o risco" no relatório. Quem deve formalizar essa aceitação?
A) O dono do risco no negócio, com autoridade definida em política
B) O administrador do servidor, porque ele executaria a correção
C) O analista de segurança, porque foi ele quem encontrou e classificou a falha
D) O fornecedor do scanner, porque definiu a severidade usada no relatório

## 24 (marque 1)
Uma falha crítica atinge um servidor de integração. O analista precisa avisar as pessoas certas, mas o relatório só mostra IP e nome de host. Qual é a melhor fonte para descobrir com quem falar?
A) A lista geral de e-mails da empresa, para que o responsável se apresente
B) O log de autenticação do servidor, com o último usuário conectado
C) O registro do ativo na CMDB, com dono e serviços dependentes
D) O registro público do endereço IP em uma consulta WHOIS

## 25 (marque 1)
O analista vai apresentar ao conselho uma falha crítica no portal de pagamentos. Qual frase é a mais adequada para esse público?
A) "O portal pode ser invadido hoje; a correção custa duas horas de parada no domingo"
B) "Há uma desserialização insegura com vetor CVSS AV:N/AC:L/PR:N/UI:N em um endpoint REST da API"
C) "O scanner relatou o plugin em vermelho, e a equipe já abriu um chamado no sistema"
D) "Existem muitas falhas no portal, e a situação de segurança é bastante preocupante"

## 26 (marque 1)
Um cliente soube de um CVE em uma biblioteca que consta no SBOM do seu produto. A engenharia comprovou que o código vulnerável nunca é executado. Qual documento comunica isso de forma padronizada e legível por máquina?
A) Um boletim `TLP:RED` publicado no site do fabricante
B) Um VEX com o status `not_affected` e a justificativa
C) Um relatório de pentest completo, com todos os achados do ano
D) Um novo SBOM sem a biblioteca na lista de componentes

## 27 (marque 1)
A equipe quer incluir "principais riscos" no painel mensal de vulnerabilidades. Hoje a lista mostra os dez CVEs com mais ocorrências, todos médios e em estações internas. Qual critério representa melhor os principais riscos?
A) Número de plugins do scanner que relataram o mesmo problema
B) Quantidade de ocorrências do CVE em toda a rede da empresa
C) Explorabilidade, exposição e criticidade do ativo afetado
D) Data de publicação do CVE, do mais antigo ao mais recente

## 28 (marque 1)
O SLA interno exige corrigir falhas críticas em 15 dias. No mês, 50 falhas críticas atingiram o prazo: 42 foram corrigidas a tempo, 5 com atraso e 3 seguem abertas. Qual é a taxa de cumprimento do SLA?
A) 84%
B) 16%
C) 94%
D) 89%

## 29 (marque 1)
O tempo médio de correção de vulnerabilidades caiu de 30 para 12 dias, e a gestão comemorou. O analista nota que 200 falhas antigas continuam abertas e não entram na conta. O que ele deve acrescentar ao relatório?
A) A velocidade média do scanner
B) A idade das falhas ainda abertas
C) A média só das falhas críticas fechadas
D) O total de CVEs publicados no ano

## 30 (marque 1)
O contrato de um provedor promete ao cliente corrigir falhas críticas em 30 dias. Internamente, a equipe trabalha com a meta de 20 dias. Como descrever esses dois números no relatório?
A) Os dois são SLAs, um para cada área da empresa
B) 30 dias é o SLO e 20 dias é o SLA
C) 30 dias é o SLA e 20 dias é o SLO
D) Os dois são KPIs, pois são medidos em dias

## 31 (marque 1)
O SOC recebeu um alerta de login suspeito. A triagem confirmou que a conta foi usada por um invasor para baixar arquivos de clientes. O plano define critérios para cada situação. O que o analista deve fazer agora?
A) Avisar os clientes por e-mail antes de falar com qualquer outra área da empresa
B) Manter o caso como evento até identificar a pessoa que está por trás do ataque
C) Declarar o incidente conforme os critérios do plano e acionar os responsáveis
D) Fechar o alerta como verdadeiro positivo e registrar o caso no relatório mensal

## 32 (marque 1)
Às 3h, um analista confirma ransomware em três servidores. O coordenador de plantão não atende. A matriz de escalada prevê 15 minutos por nível. Passados 20 minutos, o que fazer?
A) Continuar ligando para o coordenador até que ele atenda ao telefone
B) Acionar o próximo nome da matriz e registrar as tentativas
C) Publicar um pedido de ajuda em um grupo aberto de profissionais
D) Deixar o caso anotado para a equipe da manhã, às 8h

## 33 (marque 2)
Durante um incidente, o analista vai escrever o resumo executivo de uma página para a presidência. Quais informações são essenciais nele? Escolha duas.
A) Lista de hashes e domínios encontrados
B) Próximos passos e decisões necessárias
C) Nome dos analistas que falharam na triagem
D) Consultas usadas no SIEM pela equipe
E) Impacto no negócio e situação atual

## 34 (marque 1)
Quatro horas após a detecção, a diretoria pergunta se houve vazamento. A análise dos logs de saída ainda não terminou. Como o analista deve redigir esse ponto no informe?
A) Dizer que o vazamento não foi confirmado nem descartado, com hora da próxima atualização
B) Afirmar que não houve vazamento, já que nenhuma prova apareceu até agora
C) Retirar o assunto do informe e só responder se a diretoria perguntar outra vez
D) Afirmar que todos os dados vazaram, para preparar a diretoria para o pior cenário possível

## 35 (marque 1)
Em um incidente anterior, o suporte, o diretor comercial e a TI deram versões diferentes à imprensa. O que deve ser incluído no plano de comunicação para evitar que isso se repita?
A) A autorização para que cada diretor responda sobre a própria área de atuação
B) A proibição de qualquer resposta à imprensa durante o incidente
C) Um porta-voz autorizado e um fluxo de aprovação das mensagens
D) Um texto técnico completo para que cada área envie aos jornalistas

## 36 (marque 1)
Um incidente em um provedor de folha de pagamento afetou dados que ele processa para a empresa. A lista de contatos do plano só tem áreas internas. Que lacuna isso revela na identificação de partes interessadas?
A) Não há lacuna, pois um incidente em terceiros não envolve a empresa
B) Faltam os contatos de terceiros e os deveres de notificação do contrato
C) Faltam os contatos pessoais de todos os funcionários do provedor afetado
D) Faltam os nomes dos possíveis autores do ataque contra o provedor

## 37 (marque 1)
A investigação indica que dados pessoais podem ter sido expostos. Por que o jurídico deve entrar no caso já nas primeiras horas?
A) Para conduzir a análise forense das máquinas envolvidas no lugar do SOC
B) Para calcular a severidade CVSS das falhas que foram exploradas
C) Para avaliar deveres de notificação, sigilo e preservação de provas
D) Para aprovar cada comando de contenção antes que ele seja executado

## 38 (marque 2)
O jurídico emitiu uma ordem de retenção (legal hold) sobre um incidente. A política apaga e-mails com 90 dias e recicla os logs a cada 30. Quais ações o analista deve tomar? Escolha duas.
A) Suspender a exclusão automática dos dados abrangidos
B) Manter o descarte, pois a política já foi aprovada
C) Avisar os custodiantes de que não podem apagar os dados
D) Publicar os dados retidos na intranet da empresa
E) Apagar os dados antigos antes que a ordem seja formalizada

## 39 (marque 1)
O site de uma empresa está fora do ar por um ataque, e clientes reclamam nas redes sociais. A causa ainda está em apuração. Qual orientação a equipe de relações públicas deve seguir na primeira nota?
A) Negar o ataque até que a investigação interna esteja totalmente concluída
B) Divulgar a falha explorada e o servidor atingido, em nome da transparência
C) Culpar o provedor de hospedagem, já que o serviço dele também sofreu instabilidade no mesmo dia
D) Reconhecer o problema, dizer o que está sendo feito e onde haverá novidades

## 40 (marque 1)
Um controlador brasileiro, que não é de pequeno porte, constatou na segunda-feira que um incidente expôs dados pessoais sensíveis, com risco relevante aos titulares. Pela Resolução CD/ANPD nº 15/2024, qual é o prazo para comunicar a ANPD?
A) Quinze dias úteis
B) Trinta dias corridos
C) Seis meses
D) Três dias úteis

## 41 (marque 1)
O prazo para notificar o regulador termina hoje, mas a equipe ainda não sabe o número exato de titulares afetados. A norma permite complementar a comunicação depois. Qual é a melhor conduta?
A) Notificar hoje com um número estimado, apresentado como definitivo
B) Notificar somente os titulares, que são os principais interessados no caso
C) Esperar a contagem final e notificar com atraso, explicando o motivo
D) Notificar no prazo com o que já se sabe e indicar o que está em apuração

## 42 (marque 1)
Após uma fraude por transferência bancária, a direção decidiu envolver a polícia. O que o analista deve providenciar para que a comunicação às autoridades seja útil e organizada?
A) Um contato único, com os fatos em ordem e as evidências preservadas
B) Acesso administrativo permanente aos sistemas para os policiais
C) A restauração imediata dos equipamentos, para mostrá-los já limpos
D) Um relato informal por telefone feito por cada funcionário envolvido na transferência

## 43 (marque 2)
Uma empresa vai avisar os clientes de que seus e-mails e hashes de senha vazaram. O que essa mensagem deve conter para ser útil a quem recebe? Escolha duas.
A) Quais dados do cliente foram expostos
B) Quem é o funcionário responsável pela falha
C) Quanto a empresa perdeu com o incidente no trimestre
D) O que ele deve fazer para se proteger
E) Quais servidores internos foram invadidos

## 44 (marque 1)
Há indícios de que um invasor controla contas de administrador do e-mail e do chat corporativos. A equipe precisa combinar a contenção. Como deve se comunicar?
A) Por comentários no sistema de chamados que usa o mesmo login único da empresa
B) Por um canal fora da infraestrutura afetada, já previsto no plano
C) Por e-mail corporativo, com um assunto que não mencione o incidente
D) Por uma conversa privada no chat corporativo, só entre os analistas

## 45 (marque 1)
Um analista quer enviar a um serviço público de análise um executável achado em um ataque direcionado. O arquivo contém o nome da empresa e só existe nesse ambiente. Qual é o risco para a segurança da operação?
A) O serviço pode devolver o arquivo já limpo e apagar os indicadores
B) O hash do arquivo pode mudar após o envio e invalidar a evidência
C) O atacante pode ver a amostra no serviço e saber que foi descoberto
D) O envio pode infectar os demais usuários do serviço de análise

## 46 (marque 1)
A investigação envolve um funcionário suspeito de repassar dados. O chamado do caso, com o nome dele, está visível para toda a TI. Qual ajuste na comunicação é necessário?
A) Avisar o funcionário por e-mail e pedir que ele explique os acessos
B) Restringir o caso a quem precisa saber e usar um nome neutro no título
C) Excluir o chamado e continuar a investigação só por conversas verbais
D) Manter o chamado aberto, para que mais pessoas da TI possam contribuir

## 47 (marque 1)
Na reunião pós-incidente, a conversa virou uma disputa sobre quem clicou no anexo, e os participantes pararam de relatar o que viram. Como conduzir o relatório pós-ação para que ele traga melhorias?
A) Cancelar a reunião e enviar um formulário anônimo
B) Focar em processos e controles, sem buscar culpados
C) Registrar o nome de quem clicou e encerrar a análise
D) Ouvir somente os gestores, para evitar novas disputas

## 48 (marque 2)
Uma equipe vai redigir o relatório pós-ação de um incidente de ransomware. Quais conteúdos são próprios desse documento? Escolha duas.
A) Comparação entre a resposta prevista e a real
B) Linha do tempo com as ações tomadas
C) Previsão de ataques do setor para os próximos anos
D) Senhas novas das contas recuperadas
E) Catálogo de preços das ferramentas do SOC

## 49 (marque 1)
O segundo incidente de mesma origem ocorreu seis meses após o primeiro. O relatório anterior já dizia "melhorar a segmentação da rede", mas nada mudou. O que faltou no processo de lições aprendidas?
A) Descrever a lição em mais detalhes, com diagramas da rede atual
B) Esperar um terceiro incidente para confirmar que existe um padrão
C) Transformar a lição em tarefa com dono, prazo e verificação
D) Enviar o relatório a todos os funcionários da empresa no mesmo dia

## 50 (marque 1)
Um servidor foi invadido por uma falha com patch disponível havia oito meses. Ele não recebia patches porque não estava no inventário, e não estava no inventário porque projetos podem criar servidores sem cadastro. Qual é a causa raiz a relatar?
A) A criação de servidores sem cadastro obrigatório
B) A falha explorada no software do servidor
C) A falta de patch naquele servidor específico
D) O invasor externo que executou o exploit

## 51 (marque 1)
A análise de um vazamento apontou como causa raiz uma chave de API publicada em um repositório. A detecção demorou porque o alerta estava desativado. Como o relatório deve tratar o alerta desativado?
A) Como um incidente à parte, sem ligação com o caso
B) Como fator contribuinte, com ação própria
C) Como a causa raiz, no lugar da chave exposta
D) Como detalhe irrelevante, fora do relatório

## 52 (marque 2)
Uma equipe do SOC encerra o turno com um incidente em andamento. Quais informações devem constar na passagem para o próximo turno? Escolha duas.
A) Desempenho individual de cada analista no turno
B) Ações já executadas e seus resultados
C) Todos os alertas fechados no último mês
D) Senhas pessoais usadas pelos analistas
E) Pendências, com responsável e prazo

## 53 (marque 1)
O turno da noite manteve uma máquina comprometida ligada e conectada, sob observação, a pedido do coordenador. O turno da manhã, sem saber disso, isolou o host e alertou o invasor. Qual falha explica o ocorrido?
A) O coordenador deveria ter desligado a máquina durante a madrugada
B) O turno da manhã não deveria isolar hosts que estão comprometidos
C) A decisão e o motivo não foram registrados na passagem de turno
D) O EDR deveria impedir que qualquer analista isolasse um host da rede

## 54 (marque 1)
O SOC repassa às áreas, toda semana, boletins de ameaças copiados de um fornecedor. Quase ninguém lê, pois a maioria trata de produtos que a empresa não usa. Como tornar o relatório interno de inteligência útil?
A) Aumentar a frequência para diária, para que as áreas criem o hábito de leitura
B) Selecionar ameaças ligadas ao setor e aos ativos da empresa, com ação sugerida
C) Contratar um segundo fornecedor e juntar os dois boletins em um só arquivo
D) Enviar a lista bruta de indicadores, para que cada área faça a própria análise

## 55 (marque 1)
Um parceiro enviou um relatório de ameaça marcado como `TLP:AMBER+STRICT`. O analista quer incluir o conteúdo em um informe para os funcionários da empresa que precisam agir e também para os clientes. O que a marcação permite?
A) Compartilhar só dentro da empresa, com quem precisa saber
B) Compartilhar sem restrição, desde que a fonte seja citada
C) Compartilhar com toda a comunidade do setor, mas sem publicar
D) Compartilhar com a empresa e com os clientes que precisam se proteger

## 56 (marque 1)
Um relatório interno de inteligência afirma que um grupo conhecido é o autor do ataque. A base é um único endereço IP, já usado por vários grupos. Como o analista deve ajustar a afirmação?
A) Retirar o IP do relatório e deixar a afirmação sem a sua fonte
B) Indicar baixa confiança na atribuição e explicar a evidência
C) Trocar o grupo por um país, que é uma atribuição mais segura de fazer
D) Manter a autoria, pois um IP conhecido basta para atribuir um ataque

## 57 (marque 1)
O volume diário de alertas caiu de 900 para 350 de um dia para o outro, sem ajuste de regras. A gerência quer destacar a melhora no relatório. O que verificar antes?
A) Se os analistas do turno fecharam mais casos
B) Se alguma fonte de log parou de enviar eventos
C) Se o tempo médio de resposta também melhorou
D) Se outras empresas do setor tiveram a mesma queda

## 58 (marque 1)
O SOC mede a proporção de falsos positivos entre os alertas triados. No mês, foram 800 alertas triados: 120 verdadeiros positivos e 680 falsos positivos. Qual valor deve constar no relatório?
A) 85%
B) 15%
C) 68%
D) 17,6%

## 59 (marque 1)
Para reduzir ruído, uma regra foi ajustada. Os falsos positivos caíram 70%, e o relatório chama isso de sucesso. Qual outro indicador precisa ser mostrado para confirmar que o ajuste foi bom?
A) Tempo de execução da consulta usada pela regra, em segundos
B) Volume total de logs recebidos por dia, em gigabytes
C) Quantidade de regras ativas no SIEM, comparada à do mês anterior
D) Taxa de verdadeiros positivos, medida com ataques simulados

## 60 (marque 1)
Três incidentes ocorreram no mês. O tempo entre o início da atividade maliciosa e a detecção foi de 2, 4 e 12 horas. A contenção levou mais 1, 2 e 3 horas. Qual é o tempo médio de detecção (MTTD)?
A) 2 horas
B) 4 horas
C) 6 horas
D) 8 horas

## 61 (marque 1)
O relatório do SOC traz apenas "MTTR: 9 horas". A TI entende como tempo até a correção definitiva; o SOC, como tempo até a primeira ação. Como resolver a ambiguidade?
A) Separar tempo de resposta e de remediação, com início e fim definidos
B) Manter a sigla e pedir que cada área use a interpretação que preferir
C) Trocar a métrica pelo tempo médio de detecção, que não gera dúvida
D) Somar os dois tempos em um só número e chamar o resultado de MTTR

## 62 (marque 1)
Depois que o tempo médio de fechamento virou meta individual, ele caiu pela metade. No mesmo período, triplicou o número de casos reabertos. O que o relatório deve apontar?
A) Os casos estão sendo fechados cedo demais para atingir a meta
B) A equipe ficou mais eficiente, e as reaberturas são coincidência
C) O sistema de chamados calcula o tempo médio de forma incorreta
D) Os atacantes passaram a repetir ataques contra os mesmos alvos

## 63 (marque 1)
A taxa de cliques na simulação de phishing foi de 4% em maio, com um e-mail cheio de erros. Em junho foi de 15%, com um e-mail convincente sobre benefícios. Como relatar o resultado?
A) Afirmar que o treinamento falhou, pois os cliques quase quadruplicaram
B) Publicar a média de 9,5% como a taxa oficial de cliques do semestre
C) Informar a dificuldade de cada simulação e não tratar a alta como piora
D) Descartar o resultado de junho, por ter usado um tema realista demais

## 64 (marque 2)
Dos 40 incidentes do trimestre, 39 foram respondidos em até 1 hora. Um levou 200 horas, e a média subiu para quase 6 horas. Quais formas de apresentar o dado representam bem o desempenho? Escolha duas.
A) Mostrar a mediana junto com a média
B) Explicar o caso de 200 horas em separado
C) Informar apenas a média de 6 horas
D) Informar apenas o melhor tempo do trimestre
E) Excluir o caso extremo sem mencioná-lo

## 65 (marque 1)
O SOC criou um plano com quatro frentes para melhorar a detecção de phishing. A diretoria quer saber, em seis meses, se o investimento funcionou. O que deve ser feito antes de iniciar o plano?
A) Contar as horas de trabalho gastas pela equipe em cada uma das frentes
B) Escolher os indicadores no fim do semestre, conforme os resultados
C) Medir a situação atual e definir metas para os indicadores escolhidos
D) Pedir à diretoria que avalie a percepção de segurança após seis meses