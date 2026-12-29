// SAP-C03, domínio 2
add("sap","2.1","s211","Uma empresa usa o Microsoft Entra ID e tem 90 contas da AWS. Quer login único, contas de usuário criadas e removidas automaticamente e permissões padronizadas. O que implementar?",1,[
["IAM Identity Center com SAML e provisionamento SCIM do Entra ID, usando conjuntos de permissões","Unifica o login, sincroniza usuários e grupos e padroniza o acesso nas contas."],
["Um provedor SAML do IAM em cada uma das contas, com papéis criados e mantidos por StackSets","Funciona para login, mas não sincroniza usuários e aumenta a operação."],
["Usuários do IAM criados em cada conta por uma função Lambda que lê o diretório todas as noites","Cria credenciais de longa duração e atrasa a remoção."],
["Um grupo de usuários do Cognito federado ao Entra ID, com papéis para cada conta da organização","O Cognito atende usuários de aplicações, não o acesso da força de trabalho às contas."]],
"Força de trabalho em muitas contas é Identity Center. SAML autentica; SCIM cria e remove usuários.",
["Ative o Identity Center na organização e delegue a administração.","Troque metadados SAML com o Entra ID.","Ative o SCIM com o token gerado.","Associe grupos e conjuntos de permissões às contas."]);

add("sap","2.1","s212","Um fornecedor de monitoramento precisa ler métricas na sua conta. Ele atende centenas de clientes com a mesma conta da AWS. Como conceder acesso evitando o problema do representante confuso?",1,[
["Um papel que confie na conta do fornecedor e exija um External ID exclusivo na condição da política","O External ID garante que o fornecedor aja em nome do cliente certo."],
["Um papel que confie na conta do fornecedor e exija autenticação multifator na condição da política","Sistemas automatizados do fornecedor não usam MFA, e isso não identifica o cliente."],
["Um usuário do IAM com permissão de leitura e uma chave de acesso enviada por canal criptografado","É credencial de longa duração fora do seu controle."],
["Um papel que confie em qualquer conta e limite o acesso pelo endereço IP público do fornecedor","A confiança ampla é perigosa, e o IP não distingue clientes."]],
"Terceiro com muitos clientes assumindo papel na sua conta: a palavra-chave é External ID.",
["Peça ao fornecedor o External ID gerado para você.","Crie o papel com `sts:ExternalId` na política de confiança.","Conceda apenas as leituras necessárias.","Audite os `AssumeRole` no CloudTrail."]);

add("sap","2.1","s213","Pods em um cluster do EKS precisam de acesso a buckets diferentes por serviço. Hoje todos usam o papel do nó. A equipe quer privilégio mínimo e a configuração mais simples em dezenas de clusters. O que usar?",1,[
["EKS Pod Identity, associando um papel do IAM à service account de cada serviço","Dispensa um provedor OIDC por cluster, e o mesmo papel pode ser reutilizado."],
["Um grupo de nós separado para cada serviço, cada um com seu próprio papel de instância","Desperdiça capacidade e complica o agendamento."],
["Chaves de acesso do IAM em Secrets do Kubernetes, montadas como variáveis de ambiente","São credenciais estáticas e expostas."],
["Políticas de rede do Kubernetes que limitam quais pods podem alcançar o Amazon S3","Controlam rede, não autorização."]],
"Papel por pod existe com IRSA ou Pod Identity. 'Mais simples em muitos clusters' favorece o Pod Identity.",
["Instale o complemento Pod Identity Agent.","Crie o papel confiando em `pods.eks.amazonaws.com`.","Crie a associação entre cluster, namespace, service account e papel.","Bloqueie o acesso dos pods ao IMDS do nó."]);

add("sap","2.1","s214","A segurança quer impedir que credenciais da empresa sejam usadas para copiar dados a buckets de fora da organização a partir das VPCs, e que identidades externas acessem buckets da empresa. Quais DUAS medidas atendem?",2,[
["Política do endpoint de VPC do S3 que só permita recursos com `aws:ResourceOrgID` da organização","Impede o envio a buckets externos pela rede da empresa."],
["RCP que negue acesso ao S3 quando `aws:PrincipalOrgID` não for o da organização","Impede que principais externos acessem os buckets, mesmo com política permissiva."],
["Security groups de saída que permitam apenas os endereços IP públicos do Amazon S3","Os mesmos endereços atendem buckets de qualquer conta."],
["Criptografia padrão SSE-S3 ativada em todos os buckets existentes da organização","É transparente a quem tem acesso; não cria perímetro."],
["Versionamento e exclusão com MFA ativados em todos os buckets da organização","Protege contra exclusão, não contra exfiltração."]],
"Perímetro de dados combina três lados: identidade, recurso e rede. Associe cada frase do enunciado a um deles.",
["Mapeie exceções legítimas, como buckets da AWS usados por serviços.","Escreva a política do endpoint com `aws:ResourceOrgID`.","Escreva a RCP com exceção para serviços da AWS via `aws:PrincipalIsAWSService`.","Teste em uma OU antes de expandir."]);

add("sap","2.1","s215","Servidores no data center precisam chamar APIs da AWS sem chaves de longa duração. A empresa já tem uma infraestrutura de chaves públicas própria. O que usar?",1,[
["IAM Roles Anywhere, com a autoridade certificadora da empresa como âncora de confiança","Troca o certificado X.509 do servidor por credenciais temporárias."],
["AWS Verified Access, com uma política baseada no certificado do dispositivo de origem","Dá acesso de usuários a aplicações, não credenciais a servidores."],
["Usuários do IAM por servidor, com rotação das chaves a cada trinta dias por script","Continuam sendo chaves de longa duração."],
["Amazon Cognito, com um grupo de identidades e acesso de convidado para os servidores","Acesso de convidado não autentica os servidores."]],
"Carga fora da AWS com certificado X.509 próprio: IAM Roles Anywhere.",
["Cadastre a CA como âncora de confiança.","Crie um papel que confie em `rolesanywhere.amazonaws.com` com condição sobre o certificado.","Crie o perfil com a política de sessão.","Configure o auxiliar de credenciais no `credential_process`."]);

add("sap","2.2","s221","Uma aplicação criptografa dados com KMS em `us-east-1` e os replica para `eu-west-1`, onde precisam ser descriptografados mesmo que a Região de origem esteja indisponível, sem recriptografar. O que usar?",1,[
["Uma chave multi-Região do KMS, com réplica em `eu-west-1`","As chaves relacionadas compartilham o material e descriptografam em qualquer das Regiões."],
["Duas chaves independentes do KMS com o mesmo alias em cada Região","O alias igual não torna o material igual."],
["Uma chave gerenciada pela AWS, que está disponível em todas as Regiões","Cada Região tem uma chave diferente."],
["Uma chave de Região única com concessão para o papel usado em `eu-west-1`","Depende da Região de origem disponível."]],
"'Descriptografar em outra Região sem recriptografar' é chave multi-Região. O tipo é definido na criação.",
["Crie a chave com `--multi-region`.","Replique com `aws kms replicate-key`.","Defina a política da réplica, que é independente.","Teste a descriptografia em `eu-west-1` usando o ARN local."]);

add("sap","2.2","s222","Um órgão regulador exige que as chaves fiquem em HSMs de uso exclusivo do cliente, com controle total sobre os usuários do HSM, e a aplicação usa PKCS#11. Qual serviço atende?",1,[
["AWS CloudHSM, com um cluster distribuído em várias zonas de disponibilidade","Oferece HSM dedicado, usuários sob controle do cliente e interface PKCS#11."],
["AWS KMS, com chaves gerenciadas pelo cliente e rotação automática ativada","Usa HSMs multilocatários e não oferece PKCS#11."],
["AWS KMS, com material de chave importado e data de expiração configurada","O material é do cliente, mas o HSM é compartilhado."],
["AWS Secrets Manager, com segredos criptografados por chave do próprio cliente","Guarda segredos; não é HSM."]],
"HSM exclusivo ou PKCS#11 indicam CloudHSM. Controle da chave sem HSM dedicado seria KMS.",
["Crie o cluster e inicialize com seu certificado.","Adicione HSMs em pelo menos duas zonas.","Crie os usuários criptográficos.","Configure a biblioteca PKCS#11 na aplicação e teste a perda de um HSM."]);

add("sap","2.2","s223","Uma empresa teme que dados capturados hoje sejam descriptografados no futuro por computadores quânticos e precisa assinar firmware que ficará em campo por 15 anos. Quais DUAS medidas da AWS tratam esses riscos?",2,[
["Usar TLS com troca de chaves híbrida baseada em ML-KEM nas conexões aos serviços que a suportam","Protege o sigilo do tráfego capturado para uso futuro."],
["Assinar o firmware com chaves ML-DSA no AWS KMS","É um algoritmo de assinatura resistente a ataques quânticos."],
["Trocar as chaves AES-256 dos dados em repouso por chaves RSA de 4096 bits","RSA é vulnerável a ataques quânticos; AES-256 é considerado resistente."],
["Reduzir a validade dos certificados TLS públicos para trinta dias","Não protege tráfego já capturado."],
["Assinar o firmware com ECDSA P-384 em um cluster dedicado do CloudHSM","Curvas elípticas também são vulneráveis."]],
"Separe as funções: ML-KEM é para troca de chaves (sigilo) e ML-DSA é para assinatura (autenticidade).",
["Inventarie onde há criptografia assimétrica.","Atualize SDKs e políticas TLS para versões com troca híbrida.","Crie uma chave KMS com especificação ML-DSA.","Inclua a verificação da assinatura no dispositivo antes da distribuição."]);

add("sap","2.3","s231","Uma empresa precisa garantir que nenhuma conta da organização torne um bucket S3 acessível a principais externos, mesmo que um administrador local escreva uma política permissiva. Existem 300 contas. Qual controle é o mais eficaz?",1,[
["Uma política de controle de recursos (RCP) na raiz da organização negando principais externos","Limita as permissões máximas dos recursos, independentemente da política do bucket."],
["Uma política de controle de serviços (SCP) na raiz negando `s3:GetObject` a principais externos","SCPs afetam principais das contas-membro, não identidades externas."],
["Uma permissions boundary nos administradores de cada conta que limite as ações do S3","Precisa ser aplicada a cada identidade e não limita o externo."],
["Uma regra do AWS Config com remediação que remova a política permissiva do bucket","Há um intervalo de exposição antes da correção."]],
"SCP controla o que seus principais podem fazer. RCP controla quem pode acessar seus recursos.",
["Ative as políticas do tipo RCP no Organizations.","Negue quando `aws:PrincipalOrgID` for diferente, com exceção de serviços da AWS.","Teste com o Access Analyzer e em uma OU piloto.","Documente exceções para parceiros."]);

add("sap","2.3","s232","A equipe de segurança quer consolidar logs do CloudTrail, VPC Flow Logs, Route 53 e fontes de terceiros de toda a organização em um formato padrão, para consulta e uso por um SIEM. O que propor?",1,[
["Amazon Security Lake, com administrador delegado e assinantes para o SIEM","Centraliza e normaliza no formato OCSF, em um data lake da própria empresa."],
["AWS Security Hub, com agregação entre Regiões e integração com o SIEM","Reúne achados, não os logs brutos."],
["Amazon Detective, com todas as contas da organização como contas-membro","Serve para investigação e não exporta um lago de logs."],
["CloudWatch Logs em cada conta, com painéis compartilhados para a equipe","Não normaliza nem consolida."]],
"'Logs normalizados de várias fontes' é Security Lake e OCSF. 'Achados' seria Security Hub.",
["Delegue a administração à conta de segurança.","Ative as fontes nas contas e Regiões e defina a Região de consolidação.","Configure retenção e ciclo de vida.","Crie um assinante com acesso a dados ou por consulta."]);

add("sap","2.3","s233","Uma empresa quer que a equipe de redes mantenha as sub-redes em uma conta central, enquanto dezenas de contas de aplicação lançam recursos nelas, sem criar VPCs próprias. O que usar?",1,[
["Compartilhamento das sub-redes com as contas de aplicação pelo AWS Resource Access Manager","As contas participantes lançam recursos, e a central mantém rotas e ACLs."],
["VPC peering entre a VPC central e uma VPC criada em cada conta de aplicação","Exige as VPCs que se quer evitar."],
["AWS PrivateLink com um endpoint para cada aplicação dentro da VPC central","Expõe serviços; não permite lançar recursos na sub-rede."],
["Papéis entre contas para que as equipes de aplicação lancem recursos na conta central","Os recursos ficariam todos na conta central, sem isolamento."]],
"Lançar recursos em sub-redes de outra conta é VPC compartilhada, com o RAM.",
["Ative o compartilhamento com a organização no RAM.","Compartilhe as sub-redes com a OU.","Use os IDs de zona, e não os nomes, para alinhar zonas entre contas.","Acompanhe o consumo de endereços IP e as cotas."]);

add("sap","2.3","s234","Uma conta adquirida em uma fusão entrará na organização. A SCP da OU de destino é restritiva, e a empresa quer evitar interrupções. Qual é a melhor sequência?",1,[
["Colocar a conta em uma OU de transição, analisar o uso real e só então movê-la para a OU de destino","Permite ajustar cargas ou políticas antes da restrição."],
["Mover a conta direto para a OU de destino e corrigir os erros que os usuários relatarem após a mudança","Causa as interrupções que se quer evitar."],
["Anexar a política `FullAWSAccess` à conta na OU de destino para anular a SCP restritiva","Uma permissão não anula negações herdadas."],
["Manter a conta fora da organização e replicar os controles manualmente em cada serviço","Perde a governança central."]],
"SCPs herdadas se acumulam como interseção, e negações sempre vencem. A resposta segura é gradual.",
["Convide a conta e aceite o convite.","Coloque-a em uma OU de transição com políticas básicas.","Use CloudTrail e dados de último acesso para mapear o uso.","Ajuste e mova; depois registre a conta no Control Tower."]);

add("sap","2.3","s235","Contas criadas pelo Control Tower devem nascer com VPC, papéis e ferramentas de segurança padronizadas. A empresa usa Terraform como padrão. Qual opção é a mais adequada?",1,[
["Account Factory for Terraform, com personalizações globais e por tipo de conta em repositórios","Integra o provisionamento do Control Tower a pipelines de Terraform."],
["CloudFormation StackSets autogerenciados, iniciados manualmente após a criação de cada conta","Não usa Terraform e depende de ação manual."],
["Um script de Terraform executado por cada equipe assim que recebe acesso à sua nova conta","A padronização depende de cada equipe."],
["Um documento do Systems Manager que instala o Terraform em uma instância de cada conta","Não padroniza nem automatiza o provisionamento."]],
"Control Tower com Terraform e contas personalizadas: Account Factory for Terraform (AFT).",
["Crie uma conta dedicada ao AFT.","Implante o módulo do AFT a partir da conta de gerenciamento.","Configure os repositórios de solicitação e de personalização.","Solicite uma conta por commit e valide o resultado."]);

add("sap","2.4","s241","Uma empresa de saúde só pode armazenar e processar dados na União Europeia, inclusive ao usar modelos do Bedrock com inferência entre Regiões. Como garantir isso?",1,[
["Usar perfis de inferência geográficos da UE e SCPs que neguem Regiões fora da lista permitida","O perfil restringe o roteamento à geografia, e a SCP impõe o limite às contas."],
["Usar perfis de inferência globais com criptografia por chave KMS criada na União Europeia","O processamento poderia ocorrer fora da UE."],
["Usar qualquer perfil de inferência e desativar o registro de invocações do modelo nas contas","Remove a evidência e não controla o local."],
["Usar perfis globais e exigir que os usuários acessem o console a partir de países europeus","A localização do usuário não define onde o dado é processado."]],
"Residência vale para armazenamento e processamento. Chave na UE não impede processamento fora dela.",
["Liste as Regiões de destino do perfil geográfico escolhido.","Permita na SCP exatamente essas Regiões.","Negue os perfis de inferência globais.","Verifique a Região de processamento nos registros do CloudTrail."]);

add("sap","2.4","s242","Uma instituição financeira precisa guardar registros por sete anos de forma que ninguém, nem o usuário raiz, possa alterá-los ou apagá-los. Qual configuração atende?",1,[
["S3 Object Lock em modo de conformidade com retenção de sete anos","Nenhum usuário pode encurtar a retenção ou excluir a versão protegida."],
["S3 Object Lock em modo de governança com retenção de sete anos","Quem tem permissão especial pode contornar a proteção."],
["S3 Versioning com exclusão por MFA e replicação para outra conta","O usuário raiz com MFA ainda pode excluir versões."],
["S3 Glacier Deep Archive com política de bucket que negue exclusão","A política pode ser alterada."]],
"'Nem o raiz' define modo de conformidade. Governança é a pegadinha recorrente.",
["Ative o Object Lock e o versionamento no bucket.","Defina a retenção padrão: conformidade, sete anos.","Teste antes com um prazo curto, pois não há como desfazer.","Adicione ciclo de vida para uma classe de arquivo, que respeita o bloqueio."]);

add("sap","2.4","s243","Um auditor externo pede o relatório SOC 2 da AWS e evidências contínuas de que as contas da empresa seguem os controles do PCI DSS. Quais DUAS ações atendem?",2,[
["Baixar o relatório SOC 2 pelo AWS Artifact, aceitando os termos aplicáveis","É o portal de relatórios de conformidade da AWS."],
["Ativar o padrão PCI DSS no Security Hub CSPM para todas as contas da organização","Avalia controles continuamente e mostra o resultado por conta."],
["Abrir um chamado no AWS Support pedindo acesso do auditor aos data centers da AWS","A AWS não concede esse acesso; fornece relatórios de terceiros."],
["Apresentar o relatório PCI DSS da AWS como prova de conformidade da aplicação","Cobre a parte da AWS, não a do cliente."],
["Executar o Amazon Inspector uma vez ao ano e anexar o resultado ao relatório final","É pontual e trata só de vulnerabilidades."]],
"Aplique a responsabilidade compartilhada: relatórios da AWS vêm do Artifact; a sua parte precisa de avaliação contínua.",
["Baixe o SOC 2 no Artifact e confira as condições de compartilhamento.","Ative o Config e o Security Hub na organização.","Ative o padrão PCI DSS e trate as falhas.","Exporte os achados periodicamente como evidência."]);

add("sap","2.5","s251","Um assistente de atendimento com Bedrock não pode dar conselho de investimento, deve ocultar CPFs nas respostas e deve evitar afirmações sem apoio nos documentos recuperados. O que configurar?",1,[
["Bedrock Guardrails com temas negados, filtro de informações sensíveis e verificação de fundamentação contextual","Cada requisito corresponde a uma política do Guardrails."],
["Instruções detalhadas no prompt de sistema e temperatura zero em todas as chamadas feitas ao modelo do assistente","Ajuda, mas pode ser contornado e não garante o bloqueio."],
["Ajuste fino do modelo com exemplos de recusas e de respostas em que os CPFs aparecem ocultos","É caro e probabilístico."],
["Amazon Macie analisando em tempo real cada resposta do modelo antes do envio ao cliente","O Macie analisa objetos no S3, não respostas em tempo real."]],
"Associe cada exigência a uma política do Guardrails. Prompt orienta, Guardrails aplica.",
["Crie o Guardrail com o tema negado e exemplos.","Adicione CPF por expressão regular com ação de mascarar.","Ative a verificação de fundamentação e ajuste o limite.","Publique uma versão, referencie-a na chamada e teste tentativas de contorno."]);

add("sap","2.5","s252","Um agente de IA pode emitir reembolsos. A empresa exige que valores acima de R$ 1.000 sejam aprovados por uma pessoa e que tudo fique registrado. Qual desenho é o mais seguro?",1,[
["A ferramenta de reembolso inicia um fluxo do Step Functions que aplica o limite e aguarda aprovação por token","O limite é imposto fora do modelo, com histórico de cada decisão."],
["O prompt do agente instrui o modelo a pedir aprovação antes de reembolsar valores acima do limite definido","O modelo pode errar ou ser manipulado."],
["O agente envia um e-mail ao gestor e, sem resposta em uma hora, conclui o reembolso automaticamente","Transforma silêncio em aprovação."],
["O agente registra o reembolso no CloudWatch Logs para que a equipe revise os valores no fim do mês","Revisa depois que o dinheiro saiu."]],
"Controles sobre ações de IA devem ser determinísticos e ficar fora do modelo.",
["Exponha uma ferramenta que apenas inicia o fluxo.","Valide o valor em um estado `Choice`.","Use `.waitForTaskToken` para a aprovação, negando por padrão ao expirar.","Dê a permissão de reembolso ao papel do fluxo, não ao agente."]);

add("sap","2.5","s253","Um agente no Bedrock AgentCore precisa ler a agenda de cada usuário em um serviço externo com OAuth 2.0. A segurança proíbe credenciais no código e exige acesso limitado ao usuário da sessão. O que usar?",1,[
["AgentCore Identity, com um provedor de credenciais OAuth e consentimento de cada usuário","Obtém e guarda tokens vinculados ao agente e ao usuário."],
["Uma conta de serviço com acesso a todas as agendas e a senha no Secrets Manager com rotação","Dá ao agente acesso muito além do usuário da sessão."],
["Tokens de cada usuário armazenados no prompt de sistema enviado ao modelo","Expõe credenciais ao modelo e aos registros."],
["Um papel do IAM com política de sessão contendo o nome do usuário da agenda","O IAM não autoriza em um serviço externo com OAuth."]],
"Acesso delegado por usuário em serviço de terceiros é OAuth com consentimento, gerido pelo AgentCore Identity.",
["Registre o cliente OAuth no serviço externo.","Crie o provedor de credenciais no AgentCore Identity.","Solicite apenas o escopo de leitura da agenda.","Teste com dois usuários e confirme o isolamento."]);
