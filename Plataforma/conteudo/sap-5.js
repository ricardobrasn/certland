// SAP-C03, domínio 5
add("sap","5.1","s511","Uma empresa quer bloquear, antes da criação, qualquer recurso do CloudFormation fora do padrão, como volume EBS sem criptografia, em todas as contas e independentemente do pipeline usado. O que implementar?",1,[
["CloudFormation Hooks com regras do Guard, ativados nas contas da organização","Avaliam o recurso antes do provisionamento e podem bloquear a operação."],
["Regras do AWS Config com remediação automática para cada tipo de recurso","Atuam após a criação."],
["Verificação do template com `cfn-lint` na máquina de cada pessoa desenvolvedora","É opcional e pode ser ignorada."],
["Detecção de drift programada para todas as stacks existentes na organização","Compara com o template; não valida o padrão."]],
"'Antes da criação' e 'independentemente do pipeline' pedem controle proativo no próprio CloudFormation.",
["Escreva as regras do Guard e guarde no S3.","Crie o Hook com modo de falha `WARN`.","Implante nas contas com StackSets.","Após ajustar as exceções, mude para `FAIL`."]);

add("sap","5.1","s512","Um template do CloudFormation recebe a senha do banco como parâmetro em texto claro, que aparece no histórico do pipeline. Qual é a melhor correção?",1,[
["Usar uma referência dinâmica a um segredo do Secrets Manager na propriedade da senha","O valor é resolvido na implantação e não fica no template nem no pipeline."],
["Marcar o parâmetro como `NoEcho` e continuar informando a senha pelo pipeline","Oculta no CloudFormation, mas a senha segue no pipeline."],
["Codificar a senha em Base64 e decodificá-la com uma função intrínseca do template","Base64 não é criptografia."],
["Guardar a senha em um `Mapping` do template com acesso restrito ao repositório","Fica em texto claro no código."]],
"`NoEcho` é a pegadinha: só mascara a exibição. Referência dinâmica tira o segredo do fluxo.",
["Crie o segredo com `GenerateSecretString` ou use `ManageMasterUserPassword` no RDS.","Use `{{resolve:secretsmanager:prod/db:SecretString:password}}`.","Dê permissão de leitura ao papel do CloudFormation.","Troque a senha que foi exposta."]);

add("sap","5.1","s513","Times usam o CDK em várias linguagens. A arquitetura quer que todo bucket S3 criado tenha criptografia e bloqueio de acesso público, verificando o código antes do deploy e sem reescrever cada projeto. O que propor?",1,[
["Um aspect do CDK, distribuído como biblioteca, que percorre os constructs e acusa ou corrige desvios","Aplica a regra a toda a árvore durante a síntese."],
["Um construct de bucket padrão, com uso recomendado na documentação interna de arquitetura da empresa","Depende de cada time adotar e não verifica o restante."],
["Uma função Lambda que analisa todos os buckets da organização uma vez por semana","Atua depois do deploy."],
["Uma migração de todos os projetos para templates YAML revisados por um comitê central","É caro e perde os benefícios do CDK."]],
"Aspect é o visitante que aplica políticas a todos os constructs. Combine com um controle no servidor, como Hooks.",
["Escreva o aspect em TypeScript e gere pacotes para as outras linguagens com o jsii.","Publique no CodeArtifact.","Adicione `Aspects.of(app).add(...)` nos projetos.","Falhe o pipeline quando `cdk synth` registrar erros."]);

add("sap","5.1","s514","Um StackSet implanta papéis em 200 contas e seis Regiões. A última atualização teve um erro e atingiu todas as contas antes de alguém notar. Como limitar o alcance de erros futuros?",1,[
["Ordenar as Regiões, usar concorrência baixa e tolerância a falhas zero, começando por uma OU piloto","A operação para no primeiro erro e atinge poucas contas."],
["Usar concorrência máxima em paralelo nas Regiões e reverter manualmente se algo falhar em alguma conta","Repete o problema mais rápido."],
["Criar uma stack independente em cada conta e atualizar todas pelo console, uma por vez","Reduz o alcance, mas é inviável em 200 contas."],
["Desativar a implantação automática do StackSet para as contas novas da organização","Afeta contas novas, não a atualização das existentes."]],
"Pense no raio de impacto: piloto, poucas por vez e parada rápida.",
["Teste em uma OU piloto com as mesmas permissões.","Defina `FailureToleranceCount=0` e `MaxConcurrentPercentage` baixo.","Defina a ordem das Regiões e a execução sequencial.","Amplie por OU depois da validação."]);

add("sap","5.2","s521","Uma empresa quer garantir que somente imagens construídas pelo pipeline oficial e sem vulnerabilidades críticas rodem em produção. Quais DUAS medidas atendem?",2,[
["Assinar as imagens no pipeline com o AWS Signer e exigir a verificação da assinatura na implantação","Comprova a origem e a integridade da imagem."],
["Usar a varredura do Amazon Inspector no ECR e interromper o pipeline com achados críticos","Impede a promoção de imagens vulneráveis."],
["Usar a tag `aprovada` nas imagens e orientar as equipes a implantar apenas essa tag","Uma tag pode ser aplicada por qualquer pessoa com permissão."],
["Replicar todas as imagens para uma segunda Região antes de cada implantação em produção","Trata de disponibilidade."],
["Criptografar o repositório do ECR com uma chave gerenciada pelo cliente no AWS KMS","Protege em repouso; não valida a origem."]],
"Origem confiável é assinatura; ausência de falhas é varredura. Tag não prova nada.",
["Crie o perfil de assinatura no Signer.","Assine a imagem pelo digest após a varredura.","Bloqueie no pipeline os achados críticos.","No EKS, valide com um controlador de admissão; em outros ambientes, verifique antes do deploy."]);

add("sap","5.2","s522","Um pipeline na conta de ferramentas deve promover o mesmo artefato por desenvolvimento, homologação e produção, em contas separadas. Qual é a prática recomendada?",1,[
["Construir uma única vez, promover o mesmo artefato imutável e assumir um papel próprio em cada conta","O que foi testado é exatamente o que chega à produção, com privilégio limitado."],
["Construir novamente em cada conta a partir da mesma branch, usando credenciais locais da conta","Os artefatos podem divergir entre ambientes."],
["Construir uma única vez e compartilhar um usuário administrador entre as três contas do pipeline","Credenciais permanentes e amplas aumentam o risco."],
["Construir na conta de produção e copiar o resultado de volta para desenvolvimento e homologação","Inverte o fluxo e testa depois da produção."]],
"Regra de ouro: construir uma vez, implantar muitas. Entre contas, sempre papéis.",
["Guarde o artefato com versão no S3 ou no ECR.","Crie um papel de deploy em cada conta que confie no pipeline.","Criptografe com chave KMS compartilhada.","Separe a configuração por ambiente do artefato e exija aprovação para produção."]);

add("sap","5.2","s523","Uma equipe altera com frequência o prompt e o modelo de um assistente no Bedrock. Quer impedir que uma mudança que piore a qualidade chegue à produção. O que incluir no pipeline?",1,[
["Uma avaliação do Bedrock Evaluations com conjunto de referência e limites mínimos de qualidade","Mede a qualidade de forma repetível e bloqueia regressões."],
["Um teste unitário que compara a resposta do modelo com um texto esperado, caractere por caractere","Respostas variam; o teste falharia sem motivo real."],
["Um teste de carga que mede a latência e a taxa de erros da API do modelo em horário de pico","Mede desempenho, não qualidade."],
["Uma verificação de sintaxe do prompt seguida de publicação direta para todos os usuários","Não avalia o resultado."]],
"IA generativa se testa com avaliação sobre um conjunto de referência e limites, não com igualdade exata.",
["Monte um conjunto com perguntas reais e respostas de referência.","Versione prompts e parâmetros.","Execute a avaliação automática, com modelo avaliador quando fizer sentido.","Compare com a versão atual e libere com canary."]);

add("sap","5.2","s524","Um serviço do ECS atrás de um ALB precisa de implantação com teste da nova versão em um ouvinte separado, mudança gradual e retorno imediato se um alarme disparar. O que usar?",1,[
["Implantação blue/green com ouvinte de teste, deslocamento canary e alarmes do CloudWatch","Valida antes, desloca aos poucos e volta ao ambiente anterior ainda ativo."],
["Atualização gradual com circuit breaker e percentual mínimo saudável de 100%","Não tem ouvinte de teste, e o retorno exige trocar as tarefas."],
["Atualização gradual com dois serviços e alteração manual do registro no Route 53","Depende de ação manual e do TTL do DNS."],
["Recriação do serviço com a nova definição de tarefa e exclusão da versão anterior do serviço","Causa indisponibilidade e elimina o retorno rápido."]],
"Ouvinte de teste e retorno imediato são marcas do blue/green, nativo no ECS ou com CodeDeploy.",
["Crie dois target groups e um ouvinte de teste.","Configure a estratégia blue/green ou canary no serviço.","Associe os alarmes e o tempo de espera antes de encerrar a versão antiga.","Execute testes automáticos no hook após o tráfego de teste."]);

add("sap","5.3","s531","Uma empresa definiu que 99,9% das requisições de checkout devem responder em até 500 ms. Quer acompanhar essa meta e ser avisada quando o orçamento de erro estiver sendo consumido rápido demais. O que usar?",1,[
["SLOs do CloudWatch Application Signals com alarmes de taxa de consumo do orçamento","Acompanham o objetivo e o ritmo de consumo do orçamento de erro."],
["Um alarme do CloudWatch sobre a latência média do balanceador em cinco minutos","A média esconde requisições lentas e não considera o orçamento."],
["Um painel do CloudWatch com latência e erros atualizado a cada minuto pela equipe","Depende de observação."],
["Um grupo do X-Ray com filtro de requisições lentas e amostragem de cinco por cento","Amostras ajudam no diagnóstico, não medem o objetivo."]],
"SLO, orçamento de erro e taxa de consumo são conceitos do Application Signals.",
["Ative o Application Signals no serviço.","Crie o SLO de latência com limite de 500 ms e meta de 99,9%.","Crie alarmes de consumo em janelas curta e longa.","Defina o que a equipe faz quando o orçamento acabar."]);

add("sap","5.3","s532","Clientes de alguns países reclamam de lentidão, mas as métricas do servidor estão normais. A equipe quer medir a experiência real no navegador e verificar os fluxos críticos mesmo sem tráfego. Quais DUAS opções usar?",2,[
["CloudWatch RUM para coletar dados das sessões reais dos usuários","Mostra desempenho por país, navegador e página."],
["CloudWatch Synthetics para executar canários nos fluxos críticos","Simula o usuário continuamente, mesmo sem tráfego."],
["Container Insights para coletar métricas detalhadas dos contêineres","Observa a infraestrutura, que já está normal."],
["VPC Flow Logs para analisar os pacotes aceitos e rejeitados","Não mede a experiência no navegador."],
["AWS Health Dashboard para verificar eventos na conta","Mostra eventos da AWS, não a experiência do cliente."]],
"Usuário real é RUM; usuário simulado é Synthetics.",
["Adicione o trecho do RUM à aplicação web.","Crie um canário para login e compra.","Execute-o em Regiões próximas dos clientes afetados.","Correlacione com o X-Ray."]);

add("sap","5.3","s533","Uma empresa usa microsserviços em EKS e ECS e quer rastreamento e métricas com um padrão aberto, enviando os dados ao X-Ray e também a uma ferramenta de terceiros sem instrumentar duas vezes. O que usar?",1,[
["AWS Distro for OpenTelemetry, com um coletor que exporta para os dois destinos","Instrumenta uma vez e encaminha a vários destinos."],
["SDK do X-Ray nos serviços, com exportação periódica dos segmentos pela API","Prende a instrumentação a um formato proprietário."],
["Agente da ferramenta de terceiros nos serviços, junto com o daemon do X-Ray","Duplica a instrumentação."],
["Logs estruturados no CloudWatch, com correlação manual por identificador","Não fornece rastreamento distribuído completo."]],
"Padrão aberto e vários destinos: OpenTelemetry.",
["Instrumente com o SDK ou a instrumentação automática do OpenTelemetry.","Implante o coletor como DaemonSet ou sidecar.","Configure os exportadores para cada destino.","Defina a amostragem no coletor para controlar custo."]);

add("sap","5.3","s534","Um modelo de previsão no SageMaker AI vem perdendo precisão desde que o perfil dos clientes mudou, sem nenhum erro técnico no endpoint. Como detectar isso cedo no futuro?",1,[
["Capturar os dados do endpoint e compará-los periodicamente com uma linha de base do treinamento","Detecta desvios de dados e de qualidade em relação ao treinamento."],
["Criar um alarme para erros 5xx e para a latência do modelo no endpoint de inferência","O endpoint está saudável; o problema é estatístico."],
["Aumentar o número de instâncias do endpoint com escala por invocações por instância","Capacidade não afeta a precisão."],
["Ativar o CloudTrail para registrar todas as chamadas feitas ao endpoint de inferência","Audita chamadas, sem analisar os dados."]],
"Queda de precisão sem erro técnico é desvio (drift) de dados ou de conceito.",
["Ative a captura de dados no endpoint.","Gere a linha de base com os dados de treinamento.","Agende um trabalho que compare as distribuições e publique métricas no CloudWatch.","Dispare o retreinamento com aprovação quando o limite for violado."]);

add("sap","5.4","s541","O serviço de pedidos chama um serviço de estoque que ficou lento. As chamadas se acumularam, os threads acabaram e tudo caiu. Quais DUAS medidas evitam essa falha em cascata?",2,[
["Aplicar circuit breaker com tempo limite curto e resposta alternativa","Para de chamar a dependência com problema e libera recursos."],
["Isolar as chamadas ao estoque em um conjunto de recursos próprio (bulkhead)","Limita quantos threads uma dependência pode consumir."],
["Repetir imediatamente cada chamada com falha até que obtenha sucesso","Aumenta a carga e agrava o problema."],
["Aumentar o tempo limite das chamadas ao estoque para cinco minutos","Prende os threads por mais tempo."],
["Remover os health checks para que as instâncias não sejam substituídas","Mantém instâncias defeituosas em serviço."]],
"Falha em cascata se combate com limite de tempo, isolamento e parada das chamadas. Repetição sem espera piora.",
["Defina o tempo limite com base no percentil 99.","Use backoff exponencial com jitter e poucas tentativas.","Configure o circuit breaker na biblioteca ou na malha de serviço.","Teste injetando latência com o Fault Injection Service."]);

add("sap","5.4","s542","Antes de uma campanha, a empresa quer evitar que cotas da AWS limitem o crescimento em várias contas. Qual abordagem é a mais proativa?",1,[
["Usar alarmes de uso do Service Quotas e pedir aumentos antes, com modelo de cotas para contas novas","Antecipa os limites e padroniza novas contas."],
["Esperar os erros de limite excedido nos logs e então abrir chamados urgentes no suporte da AWS","É reativo, e o aumento pode demorar."],
["Distribuir a aplicação em mais contas da organização durante a semana da campanha","Mudança de arquitetura arriscada e tardia."],
["Ativar o Auto Scaling sem capacidade máxima definida em todos os grupos da aplicação","O Auto Scaling também está sujeito às cotas."]],
"Cotas são por conta e Região. Proativo significa medir, alertar e solicitar com antecedência.",
["Liste os serviços do caminho crítico.","Crie alarmes em 80% de uso.","Solicite aumentos com semanas de antecedência.","Faça um teste de carga no volume esperado."]);

add("sap","5.4","s543","Uma automação corrige instâncias não saudáveis reiniciando-as. Após um defeito no monitoramento, ela reiniciou a frota inteira de uma vez. Qual mudança mantém a automação com segurança?",1,[
["Limitar a quantidade de ações por período e parar quando muitas instâncias parecerem não saudáveis","Se tudo parece com defeito, o problema provável é a detecção; o limite contém o dano."],
["Desativar a automação e exigir que um operador reinicie cada instância pelo console da AWS após análise","Elimina o benefício e aumenta o tempo de recuperação."],
["Aumentar a frequência da verificação para que a automação reaja mais rapidamente às falhas","Acelera o mesmo erro."],
["Dar à automação permissão de administrador para que ela corrija qualquer tipo de problema","Aumenta o raio de impacto."]],
"Automação segura tem limite de taxa, limiar de erro e condição de parada.",
["Use o Systems Manager Automation com `MaxConcurrency` e `MaxErrors`.","Verifique a parcela saudável antes de agir e pare acima do limite.","Confirme a falha com uma segunda fonte.","Avise a equipe quando a automação for interrompida."]);
