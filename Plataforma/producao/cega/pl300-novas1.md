## 1 (marque 1)
Seu relatório importa uma view do SQL Server que será usada por vários analistas. Hoje cada analista repete as mesmas etapas de limpeza no próprio arquivo PBIX. Você quer centralizar a preparação para reutilização em vários modelos, com ferramentas de Power Query. O que você deve criar?
A) Um fluxo de dados (dataflow) no workspace
B) Um dashboard com blocos fixados do primeiro relatório
C) Um relatório paginado que exporte a tabela limpa
D) Um arquivo de modelo PBIT com as etapas gravadas

## 2 (marque 1)
Um arquivo de cadastro ganha colunas novas a cada trimestre, e nenhuma delas interessa ao modelo. Você precisa só de `ClienteID`, `Nome` e `UF`, sem revisar a consulta quando surgirem outras. O que você deve fazer no Power Query?
A) Desativar a detecção automática de tipos de coluna no arquivo
B) Selecionar as colunas extras de hoje e usar Remover Colunas
C) Selecionar as três colunas e usar Remover Outras Colunas
D) Carregar tudo e ocultar as colunas extras na exibição Modelo

## 3 (marque 2)
Uma mesclagem difusa liga nomes digitados a uma lista oficial de empresas. Cada nome digitado volta com várias empresas, algumas pouco parecidas. Você quer no máximo uma empresa por nome e só pares muito semelhantes. Quais duas opções da correspondência difusa deve ajustar? Escolha duas.
A) Elevar o limite de similaridade acima do padrão de 0,80
B) Marcar a opção de ignorar maiúsculas e minúsculas
C) Marcar a correspondência ao unir partes de texto
D) Reduzir o limite de similaridade para perto de 0,00
E) Definir como 1 o número máximo de correspondências

## 4 (marque 2)
Quais duas situações pedem uma medida semiaditiva? Escolha duas.
A) Saldo de contas correntes registrado ao fim de cada dia
B) Valor dos pedidos emitidos por loja
C) Quantidade de chamados registrados em cada dia
D) Percentual de margem por produto
E) Quantidade de funcionários registrada mensalmente por área

## 5 (marque 1)
Um autor vai trocar vários campos e medidas nos visuais de uma página em DirectQuery. No Power BI Desktop, cada alteração dispara consultas à origem e ele espera a resposta antes da próxima. Como fazer todas as mudanças e só depois consultar os dados?
A) Usar Pausar visuais na faixa de opções Otimizar
B) Marcar Assumir integridade referencial nas relações
C) Desativar a atualização automática da página
D) Iniciar a gravação no Analisador de Desempenho

## 6 (marque 2)
Os leitores querem escolher, em uma segmentação, se o mesmo gráfico de vendas é aberto por Região, por Canal ou por Categoria. As três colunas ficam em tabelas diferentes, e você quer evitar indicadores e gráficos duplicados. Quais duas ações fazem parte da solução? Escolha duas.
A) Relacionar as três tabelas entre si em muitos para muitos
B) Criar uma hierarquia com as três colunas no modelo
C) Criar um parâmetro de intervalo numérico com três valores
D) Usar o parâmetro no eixo do gráfico e na segmentação
E) Criar um parâmetro de campo com as três colunas

## 7 (marque 1)
Ao abrir um modelo herdado com cerca de 300 medidas, você quer ver todas as fórmulas de uma vez para achar as que usam FILTER em tabelas inteiras. Qual recurso resolve isso com menos trabalho?
A) A exibição Tabela, filtrando a coluna com o nome da medida
B) O Analisador de Desempenho, gravando todas as páginas
C) A consulta rápida Definir todas as medidas deste modelo
D) A barra de fórmulas, selecionando uma medida por vez

## 8 (marque 1)
Em um gráfico de dispersão de clientes por frequência e valor de compra, a analista quer que o Power BI identifique sozinho grupos de clientes semelhantes. Ela não tem regras de corte definidas. O que usar?
A) Compartimentos de frequência e de valor
B) Encontrar clusters automaticamente, no menu do visual
C) Um filtro avançado com intervalos dos dois campos
D) Linhas de mediana nos dois eixos do gráfico

## 9 (marque 1)
Os avisos sobre problemas em um workspace chegam a um administrador que mudou de área. Você quer direcioná-los a um grupo de suporte, sem dar funções administrativas ao grupo. O que alterar?
A) A função do grupo no workspace
B) A lista de contatos do workspace
C) O público-alvo do aplicativo
D) O proprietário do modelo semântico

## 10 (marque 1)
Um workspace em capacidade Fabric já tem um aplicativo de workspace publicado. A diretoria pede outro aplicativo, com nome, tema e link próprios, usando parte dos mesmos relatórios. A equipe não quer criar outro workspace nem copiar itens. O que você deve fazer?
A) Fixar os relatórios em um painel do workspace e marcá-lo como em destaque
B) Selecionar Criar aplicativo de novo e publicar um segundo aplicativo de workspace
C) Criar um item de aplicativo organizacional (org app) no mesmo workspace
D) Adicionar um público-alvo para a diretoria no aplicativo de workspace publicado

## 11 (marque 1)
Um modelo semântico certificado só aparece para quem já tem acesso a ele. Você quer que os demais analistas o encontrem no catálogo do OneLake e possam pedir acesso, sem ver os dados antes da aprovação. O administrador já liberou o recurso no locatário. O que fazer?
A) Marcar Tornar detectável nas configurações do modelo
B) Trocar o endosso do modelo de Certificado para Promovido
C) Dar a todos os analistas a função Visualizador no workspace
D) Conceder a permissão Compilar a todos os analistas