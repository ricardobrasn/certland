## 1 (marque 1)
Uma loja tem fotos separadas de uma caneca, de um pão e de uma toalha. Ela quer uma cena única com esses mesmos produtos. O que fazer com um modelo `gpt-image`?
A) Pedir três imagens em uma geração, com `n=3`
B) Enviar as três fotos a um modelo de chat com visão e pedir que ele descreva a cena final
C) Enviar as três fotos como entrada de uma edição, com um prompt que descreva a cena
D) Gerar a cena só com texto, citando o nome de cada produto

## 2 (marque 1)
Um assistente de voz usa a Realtime API. Durante a conversa, o usuário quer mostrar a foto de uma peça e continuar falando sobre ela. Como atender?
A) Colocar a foto nas instruções da sessão como texto livre
B) Encerrar a sessão, pois a Realtime API só recebe áudio
C) Adicionar a foto à conversa como um item `input_image`
D) Converter a foto em áudio e enviá-la pelo buffer de entrada

## 3 (marque 1)
Um jornal recebe uma imagem e quer verificar se ela traz metadados assinados que indiquem criação por IA no Foundry. O que procurar?
A) O valor de `quality` gravado no nome do arquivo
B) Credenciais de Conteúdo, no padrão C2PA
C) Um texto alternativo escrito pelo autor da página
D) A pontuação do filtro de conteúdo

## 4 (marque 1)
Um manual em PDF explica a montagem quase só por diagramas. O aplicativo envia o arquivo como `input_file` a um modelo com visão. Por que ele consegue responder sobre os desenhos?
A) O modelo recebe apenas o texto extraído, e os diagramas são deduzidos dele
B) O modelo recebe o texto extraído e também uma imagem de cada página
C) O serviço treina o modelo com o manual antes de responder
D) O serviço procura na internet uma versão do manual em texto

## 5 (marque 1)
Um aplicativo envia duas fotos da mesma parede, antes e depois da reforma, e o modelo às vezes troca uma pela outra. Que ajuste no pedido é o mais indicado?
A) Identificar cada foto com um texto, como "Antes" e "Depois", logo antes dela
B) Enviar cada foto em uma conversa separada
C) Aumentar a temperatura da resposta
D) Juntar as duas fotos em uma só imagem, sem marcação, para reduzir o número de arquivos

## 6 (marque 1)
Um aplicativo de viagem deve receber a foto de um cardápio em japonês e responder em português quais pratos não têm carne. Qual é a solução mais simples?
A) Treinar um modelo próprio com cardápios japoneses já traduzidos
B) Enviar a foto e a pergunta a um modelo de chat com visão
C) Usar um modelo de transcrição de fala para ler o cardápio
D) Enviar a foto a um modelo de geração de imagens

## 7 (marque 1)
Uma equipe fotografa o rascunho de uma tela desenhado no papel e quer obter um primeiro código HTML dela. Que tipo de modelo implantar?
A) Modelo de chat com visão, que recebe imagem e devolve texto
B) Modelo de embeddings, que transforma o conteúdo em vetores
C) Modelo de geração de imagens, que devolve uma figura da tela
D) Modelo de texto em fala, que lê o rascunho em voz alta