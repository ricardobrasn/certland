## 1 (marque 1)
Um site de vendas recebe até 3.000 pedidos por minuto, mas o ERP legado só aceita 200 chamadas HTTP por minuto. Nenhum pedido pode ser perdido e o ERP não pode ser alterado. Como integrar os dois?
A) Aumentar o tempo limite das chamadas síncronas do site ao ERP para 10 minutos
B) Publicar no Pub/Sub com assinatura push direta para o ERP e sem fila intermediária
C) Colocar um balanceador de carga na frente do ERP para distribuir os pedidos
D) Enfileirar as chamadas no Cloud Tasks e configurar na fila uma taxa máxima de envio

## 2 (marque 1)
Um arquiteto quer descrever em linguagem natural uma aplicação web de três camadas, receber um diagrama inicial no console, refiná-lo e obter o Terraform correspondente. Qual recurso do Google Cloud foi feito para isso?
A) Active Assist com as recomendações do Recommender
B) Gemini Cloud Assist integrado ao Application Design Center
C) Cloud Asset Inventory com exportação para o BigQuery
D) Security Command Center com simulação de caminhos de ataque

## 3 (marque 1)
Uma emissora grava contratos digitalizados no Cloud Storage. Se uma região cair, eles devem continuar acessíveis pelos mesmos caminhos, com perda de no máximo 15 minutos de arquivos novos. Que projeto atende?
A) Bucket birregional com replicação turbo ativada
B) Bucket multirregional com a replicação padrão
C) Dois buckets regionais com cópia agendada toda noite
D) Bucket regional com versionamento e soft delete

## 4 (marque 1)
Uma fábrica usa visão computacional para parar uma prensa em poucos milissegundos. O link com a nuvem cai com frequência, mas a empresa quer os serviços do Google no próprio local, em hardware certificado por ele, com o software e o plano de controle do Kubernetes mantidos remotamente pelo Google. O que propor?
A) Google Distributed Cloud conectado, instalado na fábrica
B) Google Distributed Cloud somente software, em servidores da fábrica
C) VMs com GPU em duas zonas, acessadas por Interconnect
D) Cloud Run com GPU na região do Google Cloud mais próxima

## 5 (marque 1)
VMs sem IP externo saem pela internet via Cloud NAT e só devem alcançar `api.parceiro.com`, cujo IP muda algumas vezes por ano, com registro DNS de TTL de uma hora. A equipe quer usar regras de firewall nativas e não precisa de inspeção de conteúdo. Qual regra criar?
A) Saída permitida para um objeto FQDN, com uma regra de negação de menor prioridade
B) Saída permitida para a faixa de IP atual do parceiro, revisada por um script agendado
C) Saída permitida para `0.0.0.0/0` na porta 443, com registro das conexões em log
D) Entrada permitida a partir do domínio do parceiro, com a saída liberada por padrão

## 6 (marque 1)
VMs com GPU em uma única zona releem muitas vezes os mesmos dados de treinamento de um bucket multirregional. A leitura limita o treino, e a equipe não quer mover os dados nem mudar o código. O que ativar?
A) Replicação turbo no bucket existente
B) Cloud CDN com o bucket como back-end
C) Rapid Cache (antigo Anywhere Cache) na zona das VMs
D) Memorystore com os arquivos de treino

## 7 (marque 1)
Um varejista precisa ter certeza de que conseguirá criar 300 VMs N2 em uma zona específica na semana da Black Friday, que começa em dois dias. O que provisionar?
A) Um desconto por compromisso de uso de um ano para as vCPUs e a memória N2
B) Um grupo gerenciado de instâncias com o máximo de 300 VMs e escala por CPU
C) Um aumento da cota de CPUs N2 na região, aprovado antes da data do evento
D) Uma reserva de Compute Engine na zona, com a quantidade e o tipo de máquina

## 8 (marque 1)
Uma central de atendimento precisa transcrever milhares de gravações telefônicas, separando a fala do cliente e a do atendente, para análise posterior no BigQuery. Qual API é a mais adequada?
A) Natural Language API com análise de sentimento
B) Text-to-Speech com vozes distintas por falante
C) Speech-to-Text em lote, com diarização de falantes
D) Conversational Agents (Dialogflow CX) com telefonia

## 9 (marque 1)
Um banco quer automatizar por voz e chat a segunda via de boleto. O atendimento tem etapas obrigatórias, consulta um sistema interno e deve passar ao humano quando o cliente pedir. O que configurar?
A) Um caderno do Gemini Notebook compartilhado com os clientes do banco
B) Um aplicativo do Agent Search com o manual de emissão de boletos
C) Um agente do Conversational Agents (Dialogflow CX) com fluxos, webhook e transferência ao humano
D) A Speech-to-Text API ligada a uma planilha de respostas prontas

## 10 (marque 1)
Uma startup criou um orçamento só com alertas, de R$ 20 mil, para um projeto com VMs do Compute Engine. A conta chegou a R$ 31 mil, e o gerente achava que as VMs parariam no limite. Como explicar e corrigir a situação?
A) Orçamentos param os recursos se o gerente tiver a função Administrador da conta de faturamento
B) Orçamentos param qualquer serviço, porém só a partir do segundo mês de uso
C) Orçamentos funcionam só para o Compute Engine
D) Esse orçamento só notifica; para agir sobre as VMs, automatize a resposta pelo Pub/Sub

## 11 (marque 1)
Um banco de dados analítico roda 24 horas por dia em VMs do mesmo tipo e na mesma região, com uso estável previsto para três anos, e não pode ser interrompido. A arquitetura não mudará. Entre as opções que atendem, qual costuma trazer o maior desconto?
A) Compromisso de uso baseado em recursos, de três anos
B) Compromisso flexível baseado em gasto, de um ano
C) Descontos por uso contínuo, sem compromisso
D) VMs Spot com reinício automático após interrupções

## 12 (marque 1)
Um serviço interno no Cloud Run só aceita chamadas autenticadas. Os desenvolvedores precisam abrir as páginas dele no navegador para testar, sem torná-lo público nem mudar o código. O que orientar?
A) Usar `gcloud run services proxy`, com o papel de chamador no serviço
B) Liberar o acesso a `allUsers` durante o horário dos testes
C) Enviar o e-mail do desenvolvedor como parâmetro na URL
D) Criar uma revisão com tag e abrir o endereço próprio dela

## 13 (marque 1)
Desenvolvedores em casa, com IPs que mudam, precisam acessar um Cloud SQL para PostgreSQL de desenvolvimento que tem IP público. A empresa não quer manter listas de IPs nem certificados e exige controle por IAM. O que orientar?
A) Criar na VPC uma regra de firewall que libere a porta 5432
B) Conectar pelo Cloud SQL Auth Proxy, com o papel Cliente do Cloud SQL
C) Incluir `0.0.0.0/0` nas redes autorizadas e exigir senhas longas
D) Atualizar todos os dias as redes autorizadas com os IPs da equipe

## 14 (marque 1)
Uma mudança no argumento `name` do banco de produção, dentro de um módulo, fez o Terraform planejar a destruição e a recriação dele. O erro foi visto por sorte na revisão. Que proteção acrescentar ao código para que o plano falhe nesses casos?
A) O argumento `depends_on` do banco apontando para a rede
B) O bloco `lifecycle` com `create_before_destroy = true` no mesmo recurso
C) O bloco `lifecycle` com `prevent_destroy = true` no recurso do banco
D) A opção `-auto-approve` na execução do `terraform apply` feita pelo pipeline de produção

## 15 (marque 1)
Engenheiros precisam responder a perguntas como "quais dez clientes tiveram mais erros por hora nesta semana", cruzando e agregando registros já guardados no Cloud Logging. Querem usar SQL e não manter outra cópia dos dados. O que recomendar?
A) Baixar os registros com a CLI e processá-los em planilhas locais
B) Criar um coletor para o BigQuery e consultar as tabelas exportadas
C) Usar a linguagem de consulta no Explorador de registros
D) Atualizar o bucket de logs para usar o Observability Analytics, antigo Log Analytics

## 16 (marque 1)
Desde o último lançamento, a CPU do Cloud SQL para PostgreSQL de uma loja vive alta. A equipe quer saber quais consultas geram a carga, de que rota da aplicação elas vêm e quais são seus planos de execução. O que usar?
A) O painel de CPU e conexões da instância no Cloud Monitoring
B) O Query Insights, com marcações da aplicação nas consultas
C) O Cloud Profiler, instalado nos servidores da aplicação
D) Os testes de conectividade entre a aplicação e o banco

## 17 (marque 1)
O custo de tráfego entre zonas de uma VPC dobrou. A equipe de redes quer ver no console quais pares de VMs mais trocam dados, com base no tráfego real, sem escrever SQL nem manter coletores. O que usar?
A) Os testes de conectividade entre os pares de VMs
B) O registro em log das regras de firewall da VPC
C) Os VPC Flow Logs, explorados no Flow Analyzer
D) O espelhamento de pacotes para uma VM em cada zona