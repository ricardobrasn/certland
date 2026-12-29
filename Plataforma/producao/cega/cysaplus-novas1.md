## 1 (marque 1)
A equipe vai criar alertas de acesso ou cópia indevidos de arquivos em controladores de domínio. Qual arquivo merece prioridade máxima por conter os hashes de senha das contas do domínio?
A) C:\Windows\NTDS\ntds.dit
B) C:\Windows\System32\config\SOFTWARE
C) C:\Windows\System32\drivers\etc\hosts
D) C:\Windows\System32\winevt\Logs\Security.evtx

## 2 (marque 1)
Uma estação do setor financeiro fez, em três minutos, milhares de consultas LDAP listando usuários, grupos e permissões de todo o domínio, e em seguida consultou as sessões ativas em dezenas de servidores. O usuário só trabalha com planilhas. O que está ocorrendo?
A) Enumeração do Active Directory para achar caminhos até contas privilegiadas
B) Sincronização normal da estação com o controlador de domínio
C) Ataque de negação de serviço contra o catálogo do domínio
D) Quebra offline dos hashes de senha do domínio

## 3 (marque 1)
Usuários receberam mensagens com o mesmo link encurtado, sem identificador do destinatário. O analista precisa conhecer o destino final sem visitar a página a partir da rede corporativa nem tornar a consulta pública. Qual é a melhor ação?
A) Abrir o link em janela anônima na estação do analista
B) Bloquear todos os domínios de encurtadores e encerrar o caso
C) Expandir o link em um serviço de análise externo, como o urlscan.io, com visibilidade restrita
D) Liberar o link, pois o domínio do encurtador é conhecido

## 4 (marque 1)
Um campo de URL de uma aplicação não mostra erro nem diferença na resposta. Mesmo assim, o Burp Collaborator registrou, logo após o teste, uma consulta DNS e, em seguida, uma requisição HTTP vinda do IP do servidor. O que isso evidencia?
A) Enumeração de usuários: o servidor revelou contas válidas
B) SSRF cega: o servidor buscou o endereço enviado pelo teste
C) Falso positivo: sem mudança na resposta, não há falha
D) XSS refletido: o navegador do testador executou o script enviado

## 5 (marque 2)
Uma operação do Caldera executou em sequência dez habilidades, cada uma de uma técnica diferente do ATT&CK, em três servidores de teste. Todas terminaram com sucesso, mas o SOC só recebeu alertas de duas. Quais duas conclusões o resultado sustenta? Escolha duas.
A) As dez técnicas correspondem a dez CVEs sem correção
B) Há lacunas de detecção em oito das técnicas emuladas
C) Os três servidores foram comprometidos por um atacante real
D) Os controles preventivos não barraram as ações nesses hosts
E) O SOC precisa excluir do SIEM os hosts usados no teste

## 6 (marque 1)
Um relatório consolidado lista o mesmo CVE crítico em um servidor de internet, em um servidor de rede interna e em uma estação de laboratório sem conexão com outras redes, avaliada por um scanner local. Como o contexto ordena a correção?
A) Todos ao mesmo tempo, por ser o mesmo CVE
B) Interno, externo e isolado
C) Externo, interno e isolado
D) Isolado, interno e externo

## 7 (marque 1)
Um invasor extraiu o hash da conta `krbtgt` de um domínio Active Directory e vinha forjando tíquetes. Todos os hosts comprometidos já foram reconstruídos. Que ação de erradicação invalida os tíquetes forjados?
A) Redefinir uma única vez a senha da `krbtgt` em um controlador de domínio
B) Reiniciar todos os controladores para limpar os tíquetes emitidos
C) Redefinir duas vezes a senha da `krbtgt`, com ao menos 10 horas entre as trocas
D) Redefinir as senhas de todos os administradores de domínio

## 8 (marque 1)
O Suricata e o Zeek observam o mesmo tráfego e enviam eventos ao SIEM. Para cada alerta do Suricata, o analista quer achar o registro da mesma conexão no Zeek sem comparar IPs, portas e protocolo campo a campo. O que fazer?
A) Correlacionar pelo `uid` do Zeek, que o Suricata também grava nos alertas
B) Ativar o Community ID nas duas ferramentas e correlacionar por esse campo
C) Correlacionar pelo IP de origem, somando todos os eventos do mesmo dia
D) Correlacionar pelo `sid` do alerta, que identifica a conexão no Suricata

## 9 (marque 1)
A mesma falha de configuração foi corrigida em 60 servidores e voltou a aparecer neles nos três ciclos seguintes. O relatório mensal a mostra sempre como achado novo, e a gestão não percebe a repetição. Qual indicador deve ser incluído?
A) Tempo médio de correção, contado de novo a cada reabertura
B) Taxa de recorrência, com o achado reaberto ligado ao original
C) Total de falhas novas por mês, com a média dos três ciclos
D) Percentual de ativos varridos, com a lista dos que ficaram de fora

## 10 (marque 1)
Um scorecard dá a cada unidade a média simples do risco de seus ativos, de 0 a 100. Uma unidade tem 199 estações com risco 5 e um servidor de pagamentos com risco 98. A nota dela é 5,5, em verde. Qual ajuste corrige a leitura?
A) Exibir junto da média os ativos críticos acima do limite de risco
B) Trocar a média pelo total de ativos avaliados em cada unidade
C) Arredondar a média para um número inteiro e manter a cor verde
D) Retirar o servidor do cálculo, por ser um valor fora do padrão

## 11 (marque 1)
Durante um incidente grave, diretores entram no canal técnico a cada dez minutos para pedir notícias, e os analistas param a contenção para responder. Qual ajuste na comunicação resolve o problema sem deixar a direção desinformada?
A) Suspender os avisos à direção até que o incidente seja encerrado
B) Enviar boletins em horários fixos, por um único ponto de contato
C) Dar aos diretores acesso ao SIEM para que acompanhem os eventos
D) Pedir a cada analista que responda aos diretores de sua própria área

## 12 (marque 1)
Durante uma invasão ativa, o link da videoconferência da resposta foi enviado a uma lista grande. Alguém entrou como "Convidado", com a câmera desligada, e não responde. Qual prática evita que o invasor acompanhe a reunião?
A) Continuar a reunião, pois um link de acesso só funciona para convidados
B) Pedir que todos mudem o nome exibido para o cargo que ocupam
C) Usar sala de espera e confirmar a identidade de cada participante
D) Gravar a reunião e publicar o vídeo para a lista que recebeu o convite

## 13 (marque 1)
Um cliente corporativo exige a análise de causa raiz de um incidente que o afetou. O documento interno traz nomes de analistas, endereços de servidores e uma falha ainda em correção. O que enviar?
A) Somente o link para a política de segurança publicada no site da empresa
B) Uma versão com causa, impacto no cliente e correções, revisada pelo jurídico
C) O documento interno completo, para demonstrar total transparência
D) Uma mensagem dizendo que a causa é sigilosa e o caso está encerrado

## 14 (marque 1)
O SOC recebe 240 alertas por dia, e a triagem de cada um leva em média 20 minutos. Os analistas somam 48 horas úteis de triagem por dia. O que o relatório de capacidade deve informar à gerência?
A) A equipe tem folga para mais 144 alertas por dia
B) A fila cresce cerca de 96 alertas por dia
C) A fila cresce cerca de 144 alertas por dia
D) A equipe tem folga para mais 96 alertas por dia