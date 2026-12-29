## 1 (marque 1)
Duas empresas trocam pedidos por mensagens protegidas com HMAC, usando uma chave secreta que ambas conhecem. Em uma disputa judicial, o cliente nega ter feito um pedido. Qual propriedade, necessária para resolver essa disputa, o HMAC NÃO oferece?
A) Não repúdio
B) Integridade
C) Disponibilidade
D) Autenticação de origem entre as duas partes

## 2 (marque 1)
A autoridade que fiscaliza o setor de saúde comunica a um hospital que apura possível descumprimento das normas de proteção de prontuários. Ela pede documentos em dez dias e pode aplicar multa e restringir atividades. Que tipo de investigação é essa e como o hospital deve começar a responder?
A) Regulatória; acionar o jurídico e preservar os documentos ligados ao pedido
B) Administrativa interna; pedir ao RH que apure a conduta e encerre o caso
C) Civil; propor um acordo financeiro aos pacientes que se sintam prejudicados
D) Criminal; recusar qualquer entrega até que a polícia apresente um mandado judicial

## 3 (marque 1)
Uma empresa vai usar gamificação no programa de conscientização. No piloto, um placar público mostrava quem clicou em simulações de phishing, e os funcionários pararam de avisar sobre os próprios erros. Qual mudança preserva o engajamento e corrige o efeito?
A) Restringir o jogo à equipe de segurança, que erra menos
B) Trocar as simulações por pontos dados a quem termina os vídeos
C) Manter o placar e descontar pontos em dobro de quem reincidir
D) Pontuar os avisos corretos e comparar equipes, sem expor quem errou

## 4 (marque 1)
Em uma rede corporativa, quem se autentica na VPN ganha acesso amplo aos sistemas internos. A equipe registra as ações e revisa os registros toda semana para achar abusos. Qual princípio de projeto essa arquitetura segue?
A) Privilégio mínimo, pois os registros limitam o que cada pessoa pode acessar
B) Confiança zero, pois a autenticação na VPN valida cada acesso posterior
C) Confiar, mas verificar, pois concede a confiança e confere o uso depois
D) Padrões seguros, pois a VPN vem ativada de fábrica para todos os usuários

## 5 (marque 2)
Uma empresa usa um CRM no modelo SaaS e mantém um sistema próprio em máquinas virtuais de um provedor de IaaS. Pelo modelo de responsabilidade compartilhada, quais tarefas cabem à empresa? Escolha duas.
A) Definir quem acessa os dados no CRM e com quais permissões
B) Atualizar o hipervisor que hospeda as máquinas virtuais
C) Corrigir o sistema operacional das máquinas virtuais
D) Aplicar as correções de segurança no código do CRM
E) Controlar a entrada nos data centers onde o CRM funciona

## 6 (marque 1)
Um único servidor hospeda o portal público, o compartilhamento de arquivos do RH e o serviço de impressão. Uma falha no portal deu ao invasor acesso aos documentos do RH. Qual mudança de arquitetura reduz melhor o impacto de um novo caso?
A) Separar as funções em servidores distintos e retirar serviços desnecessários
B) Instalar um segundo servidor idêntico, com balanceamento de carga entre os dois
C) Trocar a porta padrão do portal e ocultar a versão do servidor nas respostas
D) Aumentar a memória e o processamento, para que os serviços não disputem recursos

## 7 (marque 1)
Um grupo tem um só par de firewalls para três subsidiárias. Cada uma precisa administrar as próprias regras, objetos e rotas, sem ver as das outras. Não há verba para novos equipamentos. O que atende ao pedido?
A) Dividir o firewall em domínios virtuais, um por subsidiária
B) Configurar uma VRF por subsidiária nos roteadores do núcleo da rede
C) Marcar as regras com o nome de cada subsidiária e auditar as mudanças
D) Criar uma VLAN por subsidiária, sob a mesma política do firewall

## 8 (marque 1)
Um data center vai ligar servidores a um módulo externo de memória por Compute Express Link (CXL). A análise de ameaças aponta que alguém com acesso físico poderia ler ou alterar os dados no enlace. Qual controle trata esse risco diretamente?
A) Ativar a cifra completa dos discos em todos os servidores do conjunto
B) Exigir TLS nas aplicações que são executadas nesses mesmos servidores
C) Criar túneis IPsec entre os servidores que acessam o módulo de memória
D) Usar a proteção IDE do CXL, que cifra o enlace e verifica a integridade

## 9 (marque 2)
Uma empresa montou salas de reunião dedicadas, com tela, câmera e microfone sempre ligados à plataforma de videoconferência. Uma avaliação achou a conta da sala com perfil de administrador e chamadas atendidas automaticamente. Quais DUAS mudanças corrigem os achados? Escolha duas.
A) Usar na sala uma conta de recurso própria, sem privilégios administrativos
B) Entrar na sala com a conta pessoal de quem organizou cada reunião
C) Desativar o atendimento automático e exigir aceite de alguém na sala
D) Instalar câmeras com resolução maior e um microfone para cada assento
E) Dar à sala mais banda e prioridade para o tráfego de voz e de vídeo

## 10 (marque 1)
Uma equipe de computação de alto desempenho quer estender o RDMA sobre Ethernet (RoCEv2) a servidores ligados por um segmento compartilhado com outras áreas. Ela alega que a chave de acesso à memória, enviada em cada pedido, basta como proteção. Qual é a avaliação correta?
A) A chave basta, pois o RDMA cifra os dados com ela antes de cada envio
B) O risco é só de desempenho, pois o RoCEv2 não pode ser roteado por IP
C) O firewall de cada servidor filtrará os acessos, como em qualquer conexão
D) A chave trafega sem cifra; é preciso isolar o segmento ou cifrar o enlace

## 11 (marque 1)
O último relatório SOC 2 Tipo II de um fornecedor cobre o período até 30 de setembro. O auditor da sua empresa quer evidência sobre os controles até 31 de dezembro, e o próximo relatório só sai no ano que vem. O que pedir ao fornecedor?
A) Um relatório SOC 3 do mesmo período, que tem distribuição mais ampla
B) Um relatório SOC 2 Tipo I com data de setembro, para completar o Tipo II
C) Uma carta de transição que declare as mudanças nos controles desde setembro
D) Uma nova cópia do relatório atual, com a data de emissão atualizada

## 12 (marque 1)
Um fabricante testou a rede, a API e a tela de um terminal de autoatendimento. No campo, um invasor abriu o gabinete, conectou um teclado a uma porta USB livre e saiu do modo quiosque. O que faltou no plano de testes?
A) Repetir os testes de API com um volume maior de requisições simultâneas
B) Testar as interfaces físicas, como portas USB e conectores de depuração
C) Avaliar com usuários se a sequência de telas é fácil de compreender
D) Aumentar a cobertura de instruções dos testes unitários do aplicativo

## 13 (marque 1)
Um campo de um sistema de pagamentos deve aceitar de 1 a 500 parcelas. Os testadores querem achar erros de comparação, como o uso de `<` no lugar de `<=`, com poucos casos de teste. Qual conjunto de valores é o mais indicado?
A) 0, 1, 500 e 501
B) 100, 200, 300 e 1.000
C) -900, -500, 5.000 e 9.000
D) 50, 150, 250 e 350

## 14 (marque 1)
O painel do SOC mostra tempo médio de resposta de 4 horas, dentro da meta. A diretora descobre que um incidente crítico levou três dias, escondido entre centenas de casos simples. Qual mudança torna o indicador mais útil?
A) Retirar do cálculo os incidentes muito longos, por serem pontos fora da curva
B) Trocar a média mensal por uma média anual, que oscila menos ao longo do tempo
C) Mostrar o tempo por severidade, com percentis e os casos fora da meta
D) Contar os incidentes encerrados por analista, para medir a produtividade

## 15 (marque 1)
Um laboratório com rede isolada recebe arquivos de parceiros em pen drives, e o trabalho não pode parar. Um dos dispositivos trouxe malware. Qual procedimento reduz melhor o risco e mantém a troca de arquivos?
A) Permitir os pen drives apenas de parceiros que assinem um termo de compromisso
B) Pedir que os pen drives venham cifrados e com senha enviada por outro canal
C) Ligar a rede isolada à internet, para receber os arquivos por correio eletrônico
D) Examinar os arquivos em uma estação dedicada e levá-los em mídia do laboratório

## 16 (marque 2)
Durante uma auditoria, faltaram quatro fitas na fitoteca do data center. Ninguém sabe quem as retirou nem há quanto tempo sumiram. Quais controles de gestão de mídia resolvem as duas lacunas? Escolha duas.
A) Regravar as fitas em um formato com maior densidade de dados
B) Conferir periodicamente as fitas presentes com o inventário
C) Instalar mais sensores de temperatura e umidade na sala
D) Registrar cada retirada e devolução, com o nome do responsável
E) Aumentar o prazo de retenção de todas as fitas guardadas

## 17 (marque 1)
Uma organização usa o Scaled Agile Framework (SAFe), com oito equipes no mesmo trem de entrega. Requisitos de segurança comuns, como criptografia entre serviços, são implementados de formas incompatíveis e geram retrabalho. Onde é mais eficaz tratar esses requisitos?
A) No backlog individual da equipe mais experiente em segurança da organização
B) No planejamento do intervalo (PI Planning), como requisitos não funcionais comuns
C) Na reunião diária de cada equipe, conforme a necessidade surgir
D) Na retrospectiva de cada equipe, depois que a incompatibilidade for encontrada nos testes integrados

## 18 (marque 2)
Um serviço gera prévias de páginas: o usuário informa uma URL e o servidor a acessa. Em um teste, alguém informou um endereço interno da nuvem e recebeu credenciais temporárias do servidor. Quais DUAS medidas atacam essa falha? Escolha duas.
A) Aceitar somente URLs que comecem com `https`, por usarem conexão cifrada
B) Bloquear na rede a saída do serviço para endereços internos e de metadados
C) Codificar a saída HTML da prévia antes de mostrá-la ao usuário na página
D) Exigir que o usuário troque a senha antes de pedir uma nova prévia
E) Validar no servidor o endereço final de cada destino, inclusive após redirecionamentos