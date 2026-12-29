## 1 (marque 1)
Um supermercado tem milhões de cupons de compra e quer descobrir quais produtos costumam ser levados juntos. Não existe nenhum rótulo nos dados. Qual tipo de aprendizado se aplica?
A) Supervisionado
B) Não supervisionado
C) Semissupervisionado
D) Por reforço

## 2 (marque 1)
Um modelo tem boas métricas no notebook, e a equipe quer declará-lo pronto para produção. Qual verificação ainda é necessária para sustentar essa decisão?
A) Remover os registros de log para acelerar as respostas
B) Repetir o treino até a acurácia de treinamento chegar a 100%
C) Apagar os dados de teste para reduzir o armazenamento
D) Testar carga, segurança, monitoramento e plano de reversão

## 3 (marque 1)
Antes de aprovar um projeto de ML, a diretoria quer estimar quanto custará criar a primeira versão, com equipe, rotulagem de dados e computação de treino. Qual métrica de negócio reúne esses gastos?
A) Custo de desenvolvimento
B) Custo por usuário
C) Recall do modelo
D) Satisfação do cliente

## 4 (marque 1)
Usuários de negócio querem criar painéis, pesquisar dados da empresa e automatizar rotinas conversando com agentes de IA, sem programar. Qual serviço da AWS atende a esse perfil?
A) Kiro
B) Amazon SageMaker HyperPod
C) AWS Trainium
D) AWS Quick (antes Amazon Quick)

## 5 (marque 1)
Um agente redige uma proposta comercial. Outro agente critica o texto e o devolve com ajustes, até que ele cumpra os critérios definidos. Qual padrão multiagente é esse?
A) Execução paralela de subtarefas independentes
B) Gerador e avaliador em ciclo de revisão
C) Roteamento do pedido para um único especialista
D) Agente único com uma só chamada ao modelo

## 6 (marque 1)
Um assistente extraiu o valor total de 1.000 notas fiscais, e a conferência mostrou 940 valores corretos. Qual métrica a empresa calculou ao concluir que o resultado foi 94%?
A) Taxa de conversão
B) Latência média
C) Acurácia
D) Retorno sobre o investimento

## 7 (marque 1)
Uma equipe de treinamento quer transformar roteiros escritos em clipes curtos com cenas em movimento, sem filmagem. Qual capacidade de IA generativa ela deve procurar em um modelo?
A) Sumarização de textos longos
B) Geração de vídeo a partir de texto
C) Detecção de objetos em imagens
D) Síntese de fala a partir de texto

## 8 (marque 1)
Uma empresa está escolhendo o modelo de base de um agente que precisará acionar APIs internas. Qual capacidade deve ser confirmada na documentação de cada modelo candidato?
A) Clonagem de voz para respostas faladas
B) Suporte a uso de ferramentas (tool use)
C) Geração de imagens em alta resolução
D) Tradução automática para vários idiomas

## 9 (marque 1)
Uma equipe já definiu o caso de uso e agora compara modelos prontos quanto a modalidade, idioma, preço e licença, antes de qualquer ajuste. Em qual fase do ciclo de vida de modelos de base ela está?
A) Seleção do modelo
B) Pré-treinamento
C) Coleta de feedback
D) Implantação

## 10 (marque 1)
Um agente precisa preencher formulários em um portal web que não tem API. A empresa quer um navegador gerenciado e isolado para essas sessões. Qual componente do Amazon Bedrock AgentCore usar?
A) Gateway
B) Browser
C) Memory
D) Observability

## 11 (marque 1)
A diretoria teme que os prompts enviados ao Amazon Bedrock sejam usados para treinar os modelos de base oferecidos no serviço. Qual resposta está correta?
A) As entradas e as saídas não são usadas para treinar esses modelos
B) O uso para treinamento é obrigatório no modo sob demanda
C) Os prompts treinam os modelos, mas só depois de 30 dias
D) Somente clientes com vazão provisionada evitam o treinamento

## 12 (marque 1)
Uma analista de negócios quer um relatório aprofundado, com citações, que combine informações da web e dados da empresa. Qual recurso do AWS Quick (antes Amazon Quick) foi feito para isso?
A) Quick Automate
B) Quick Sight
C) Quick Flows
D) Quick Research

## 13 (marque 1)
Uma equipe quer trocar de modelo de conversa no Amazon Bedrock no futuro sem reescrever o formato das chamadas. O que ajuda a atingir esse objetivo?
A) Comprar vazão provisionada para um modelo
B) Usar a API Converse
C) Escrever um cliente HTTP próprio por modelo
D) Treinar um modelo do zero no Amazon EC2

## 14 (marque 1)
Usuários reclamam que a tela fica parada até a resposta longa do modelo ficar pronta. A equipe não pode trocar o modelo nem encurtar o texto. O que melhora a sensação de rapidez?
A) Exibir a resposta por streaming, conforme ela é gerada
B) Enviar as solicitações por inferência em lote
C) Reenviar a mesma pergunta várias vezes seguidas
D) Aumentar o limite máximo de tokens de saída

## 15 (marque 1)
Uma empresa quer que o modelo escreva, em uma única resposta, relatórios de cerca de 20 páginas. Um dos candidatos aceita entradas enormes, mas sempre para depois de poucas páginas. Qual critério de seleção foi ignorado?
A) O limite de tokens de saída do modelo
B) O número de idiomas aceitos pelo modelo
C) O preço cobrado por token de entrada
D) O suporte do modelo a imagens na entrada

## 16 (marque 2)
Um gerador de respostas para auditoria já usa temperatura baixa, mas a equipe quer restringir ainda mais os tokens candidatos. Quais ajustes contribuem para isso? Escolha duas.
A) Aumentar o máximo de tokens de saída
B) Reduzir o Top K
C) Aumentar o tamanho do prompt de sistema
D) Remover todas as sequências de parada
E) Reduzir o Top P

## 17 (marque 1)
Um instituto quer melhorar a RAG explorando relações entre pesquisadores, artigos e instituições, como em uma rede. Qual serviço AWS combina grafos com busca vetorial?
A) Amazon DynamoDB
B) Amazon ElastiCache
C) Amazon Neptune Analytics
D) Amazon Redshift

## 18 (marque 1)
Uma empresa quer que o assistente escreva no estilo dos seus laudos e também use tabelas de preços que mudam todo dia. Qual combinação equilibra custo e resultado?
A) Fine-tuning para o estilo e RAG para os preços
B) Temperatura alta para o estilo e para os preços
C) Fine-tuning diário com as novas tabelas de preços
D) Pré-treinamento de um modelo próprio a cada mês

## 19 (marque 1)
Um agente de suporte às vezes repete a mesma consulta dezenas de vezes sem concluir a tarefa, e o custo dispara. Qual controle de projeto trata diretamente esse comportamento?
A) Dar ao agente acesso a todas as ferramentas da empresa
B) Aumentar a janela de contexto do modelo utilizado
C) Remover os registros de execução de cada sessão
D) Definir um limite de etapas e um critério de parada

## 20 (marque 1)
Um agente de atendimento encontra pedidos fora do seu escopo. A empresa quer que o cliente não precise repetir tudo ao falar com uma pessoa. Qual comportamento deve ser projetado?
A) Encerrar a conversa e pedir que o cliente ligue depois
B) Tentar responder mesmo sem ter informação suficiente
C) Transferir ao atendente com um resumo da conversa
D) Reiniciar a sessão para limpar o histórico da conversa

## 21 (marque 1)
Os manuais de uma empresa estão em inglês, mas os funcionários perguntam em português. A busca vetorial da solução de RAG quase nunca acha o trecho certo. O que deve ser verificado primeiro?
A) Se o limite de tokens de saída é suficiente
B) Se o modelo de embeddings é multilíngue
C) Se o bucket do S3 tem versionamento ativo
D) Se a temperatura do modelo gerador é alta

## 22 (marque 1)
Em uma solução de RAG, a equipe aumenta de 5 para 30 o número de trechos enviados ao modelo em cada pergunta. Qual efeito é o mais provável?
A) Menor custo, pois o modelo lê os trechos sem cobrança
B) Fim das alucinações, pois há mais texto disponível
C) Novo treinamento automático do modelo com os trechos
D) Mais tokens de entrada e maior risco de conteúdo irrelevante

## 23 (marque 1)
Antes de medir se um modelo atende ao negócio, a equipe divide "melhorar o atendimento" em tarefas menores, cada uma com entrada, saída esperada e critério de sucesso. Como se chama essa prática?
A) Engenharia de tarefas
B) Ajuste de hiperparâmetros
C) Engenharia de atributos
D) Aumento de dados

## 24 (marque 1)
Uma equipe recebeu acesso a um modelo novo e ainda não sabe o que ele faz bem. Ela envia prompts variados e anota os acertos, as falhas e os comportamentos inesperados. Qual benefício da engenharia de prompt está sendo aproveitado?
A) Garantia de respostas idênticas em todas as chamadas
B) Atualização dos conhecimentos gravados no modelo
C) Redução do preço cobrado por token processado
D) Descoberta das capacidades e dos limites do modelo

## 25 (marque 1)
Um prompt longo é mantido por várias pessoas, que não entendem a finalidade de cada bloco e mudam partes erradas. Qual prática de redação de prompt ajuda, sem alterar a tarefa pedida?
A) Juntar todos os blocos em um único parágrafo contínuo
B) Aumentar a temperatura a cada nova edição do prompt
C) Incluir vários comentários curtos que expliquem cada bloco
D) Trocar as instruções por palavras-chave sem explicação

## 26 (marque 1)
O provedor lançou uma versão nova do modelo usado por uma aplicação estável. O que a equipe deve fazer antes de adotar essa versão em produção?
A) Adotar logo, pois versões novas são sempre melhores
B) Repetir a avaliação com o mesmo conjunto de testes
C) Avaliar só com perguntas novas, nunca usadas antes
D) Conferir apenas se o preço por token foi mantido

## 27 (marque 1)
Avaliadores humanos vão comparar respostas de dois modelos e já demonstram preferência por uma das marcas. Qual cuidado torna a avaliação mais justa?
A) Ocultar qual modelo gerou cada resposta
B) Mostrar primeiro o modelo preferido
C) Dispensar os critérios escritos de nota
D) Usar um único avaliador para todos os casos

## 28 (marque 1)
Uma equipe mantém instâncias com GPU ligadas o dia todo para um modelo usado apenas uma hora por dia. Qual mudança reduz o desperdício de energia sem afetar os usuários?
A) Manter a capacidade ativa só quando houver demanda
B) Copiar o ambiente completo para uma segunda Região
C) Trocar as instâncias por outras com o dobro de GPUs
D) Treinar o modelo de novo todos os dias, por precaução

## 29 (marque 1)
Um LLM recusou um pedido e, quando questionado, escreveu uma justificativa convincente. Por que a equipe não deve tratar esse texto como explicação fiel da decisão?
A) O texto sempre revela segredos dos dados de treinamento
B) O texto pode ser plausível sem refletir o que gerou a saída
C) O texto altera os pesos do modelo a cada pergunta feita
D) O texto só é válido quando a temperatura é a máxima

## 30 (marque 2)
Quais DUAS medidas, juntas, protegem os dados de uma aplicação de IA durante a transmissão e no armazenamento? Escolha duas.
A) Adicionar mais exemplos ao prompt enviado ao modelo de linguagem
B) Aumentar o limite de tokens de saída do modelo
C) Reduzir a temperatura
D) Usar TLS nas chamadas entre a aplicação e o serviço
E) Cifrar os arquivos do Amazon S3 com chaves do AWS KMS

## 31 (marque 1)
Uma marca quer impedir que o assistente cite os nomes de três concorrentes ou use palavrões. Qual recurso do Amazon Bedrock Guardrails é o mais direto?
A) Filtros de informações sensíveis
B) Verificações de raciocínio automatizado
C) Verificação de embasamento contextual
D) Filtros de palavras

## 32 (marque 1)
Uma empresa quer divulgar estatísticas de saúde de seus clientes de modo que ninguém consiga concluir se uma pessoa específica está nos dados. Qual técnica acrescenta ruído calculado para isso?
A) Compactação de dados
B) Controle de versão
C) Privacidade diferencial
D) Criptografia em repouso

## 33 (marque 1)
Um chatbot público passou a receber milhares de prompts enormes de um mesmo usuário, e o custo com tokens disparou. Qual controle trata diretamente esse abuso?
A) Limitar a taxa de requisições e o tamanho das entradas
B) Cifrar os registros de conversa com chave própria
C) Publicar o prompt de sistema na página de ajuda
D) Aumentar a temperatura do modelo usado no chatbot

## 34 (marque 1)
Funcionários já têm login corporativo e precisam acessar várias contas da AWS em que ficam os projetos de IA. A empresa não quer criar usuários do IAM em cada conta. Qual serviço usar?
A) AWS Artifact
B) AWS Secrets Manager
C) AWS IAM Identity Center
D) Amazon Macie

## 35 (marque 1)
Um modelo treinado há seis meses será investigado, mas o conjunto de dados mudou várias vezes desde então. Qual prática permitiria saber exatamente quais dados foram usados?
A) Guardar somente a versão mais recente do conjunto de dados
B) Aumentar o número de épocas no próximo treinamento feito
C) Versionar os dados e registrar a versão usada em cada treino
D) Anotar apenas o nome da pessoa que iniciou o treinamento

## 36 (marque 1)
Quando a busca de um assistente com RAG não encontra nenhum trecho relevante, ele inventa uma resposta. Qual ajuste reduz melhor esse comportamento?
A) Orientar o modelo a dizer que não encontrou a informação
B) Pedir ao modelo que responda sempre, com tom de certeza
C) Aumentar a temperatura para obter respostas mais criativas
D) Retirar as citações para que a resposta fique mais curta

## 37 (marque 1)
Uma empresa quer que as equipes saibam quais informações podem ser enviadas a cada ferramenta de IA. Qual prática de governança de dados deve ser a base dessa decisão?
A) Escolher a ferramenta de IA com mais parâmetros
B) Deixar que cada pessoa decida conforme o prazo
C) Classificar os dados por nível de sensibilidade
D) Guardar todos os dados por tempo indeterminado

## 38 (marque 2)
Uma equipe precisa saber quem alterou um recurso e se a configuração atual dele cumpre a regra da empresa. Quais DOIS serviços, juntos, atendem? Escolha duas.
A) AWS Config
B) AWS CloudTrail
C) AWS Artifact
D) Amazon Personalize
E) Amazon Inspector