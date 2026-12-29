## 1 (marque 1)
Um usuário recebe erro de permissão ao ler um objeto em um bucket, apesar de pertencer a um grupo com acesso. Que ferramenta explica qual política permite ou bloqueia esse acesso específico?
A) Simulador de políticas (Policy Simulator)
B) Painel de atividade do Cloud Billing
C) Solucionador de problemas de políticas (Policy Troubleshooter)
D) Recomendador de funções do Active Assist

## 2 (marque 1)
Antes de trocar a função Editor de um grupo por outra mais restrita, você quer saber se alguém perderia acessos que usou recentemente. O que fazer?
A) Testar a mudança no Simulador de políticas
B) Exportar a política atual para um arquivo YAML e conferir a sintaxe
C) Aplicar a mudança em produção e aguardar reclamações dos usuários
D) Consultar no Solucionador de problemas cada permissão do grupo

## 3 (marque 1)
A auditoria pergunta quem, em toda a organização, consegue ler um conjunto de dados sensível do BigQuery, contando herança e grupos. Como responder com menor esforço?
A) Ler a política IAM do projeto com `gcloud projects get-iam-policy`
B) Consultar o Analisador de políticas do Cloud Asset Inventory
C) Consultar os logs de Acesso a dados dos últimos trinta dias
D) Pedir ao dono de cada grupo a lista atualizada de membros

## 4 (marque 1)
Ninguém, nem Proprietários, deve poder excluir projetos da pasta `Producao`, exceto o grupo `plataforma-emergencia`. Qual mecanismo do IAM atende?
A) Uma política de negação na pasta, com o grupo como principal de exceção
B) Uma política de permissão na pasta, com Leitor para todos menos o grupo
C) Uma condição de horário no vínculo de Proprietário de cada projeto
D) Uma função personalizada sem a permissão, concedida também aos Proprietários

## 5 (marque 1)
Um usuário tem uma função que permite excluir VMs, e uma política de negação no projeto cita a mesma permissão para ele. O que ocorre quando ele tenta excluir uma VM?
A) A operação é recusada, porque a negação é avaliada primeiro
B) A operação fica pendente até um administrador resolver o conflito
C) A operação é aceita se a função tiver sido concedida em nível mais alto
D) A operação é aceita, porque a função foi concedida diretamente a ele

## 6 (marque 1)
A mesma função personalizada deve ser concedida em pastas diferentes de uma organização. Onde ela precisa ser criada?
A) No Cloud Identity
B) Na organização
C) Em cada uma das pastas
D) Em um projeto de administração

## 7 (marque 1)
Uma função personalizada parece não ser mais usada, mas há dúvida. Você quer anular seu efeito de imediato e poder voltar atrás a qualquer momento. O que fazer?
A) Remover todas as permissões da função e anotá-las em um documento
B) Excluir a função e restaurá-la quando alguém sentir falta
C) Retirar os vínculos da função em cada projeto da organização
D) Mudar o estágio de lançamento da função para `DISABLED`

## 8 (marque 1)
Uma empresa criou uma função personalizada copiando as permissões de uma função predefinida. Meses depois, um recurso novo do serviço falha só para quem usa a personalizada. Qual é a causa?
A) As funções personalizadas não funcionam com recursos lançados após a criação
B) A função predefinida foi alterada e bloqueou a cópia feita pela empresa
C) As funções personalizadas expiram após noventa dias e precisam ser renovadas
D) O Google atualiza só as predefinidas, e a cópia não recebe novas permissões

## 9 (marque 2)
Você precisa criar no projeto uma função parecida com uma predefinida, mas sem duas permissões. Qual é o caminho mais rápido na linha de comando? Escolha duas.
A) Retirar as duas com `gcloud iam roles update --remove-permissions`
B) Copiar a função com `gcloud iam roles copy`
C) Editar a função predefinida com `gcloud iam roles update`
D) Conceder a predefinida com uma condição que exclua as permissões
E) Criar uma conta de serviço que tenha só as permissões desejadas

## 10 (marque 1)
Antes de conceder uma função predefinida pouco conhecida, você quer ver a lista exata de permissões dela. Que comando usar?
A) `gcloud iam list-grantable-roles`
B) `gcloud projects get-iam-policy`
C) `gcloud iam roles describe`
D) `gcloud iam list-testable-permissions`

## 11 (marque 1)
Dois administradores leem a política IAM de um projeto, editam cópias locais e gravam com `set-iam-policy`. O que evita que o segundo apague a mudança do primeiro sem perceber?
A) O uso da mesma versão da CLI pelos dois administradores
B) O registro das duas operações nos logs de auditoria
C) O campo `version` definido com o valor 3 no arquivo
D) O campo `etag` mantido no arquivo enviado

## 12 (marque 1)
Um script deve acrescentar um único vínculo IAM a um projeto que já tem dezenas deles, com o menor risco de remover algum. O que usar?
A) `gcloud projects set-iam-policy` com um arquivo contendo só o vínculo novo
B) `gcloud projects remove-iam-policy-binding` seguido de uma nova concessão
C) `gcloud projects update` com o principal e a função nos parâmetros
D) `gcloud projects add-iam-policy-binding`

## 13 (marque 1)
Após aplicar um módulo do Terraform que concede uma função a uma conta, vários acessos feitos pelo console sumiram do projeto. Que recurso do módulo provavelmente causou isso?
A) `google_service_account`
B) `google_project_service`
C) `google_project_iam_member`
D) `google_project_iam_policy`

## 14 (marque 1)
Um grupo deve ler apenas os objetos cujo nome começa com `relatorios/` em um bucket com acesso uniforme. Como conceder?
A) Leitor de objetos com uma condição sobre o nome do recurso
B) Administrador do Storage com um aviso para usar somente o prefixo
C) Leitor de objetos com uma lista de controle (ACL) em cada arquivo do prefixo
D) Leitor do projeto com um rótulo igual ao prefixo aplicado ao bucket

## 15 (marque 1)
Desenvolvedores devem administrar VMs de desenvolvimento, mas não as de produção, que estão no mesmo projeto. As VMs já têm tags de recurso `ambiente`. Qual solução usa o que já existe?
A) Conceder a função com uma condição baseada no rótulo da VM
B) Conceder Editor e criar um alerta para mudanças em produção
C) Conceder a função com uma condição baseada na tag
D) Criar uma regra de firewall que separe as VMs dos dois ambientes

## 16 (marque 1)
Ao tentar conceder Editor com uma condição de data, o administrador recebe um erro. Qual é o motivo e a saída correta?
A) Funções básicas legadas não aceitam condições; use funções predefinidas
B) Condições de data não existem no IAM; use um lembrete no calendário
C) Condições só funcionam em pastas; conceda Editor na pasta do projeto
D) Condições exigem uma conta de serviço; troque o usuário por uma delas

## 17 (marque 1)
Engenheiros de plantão precisam, às vezes, de acesso elevado por até duas horas, com justificativa, aprovação de um líder e registro. O acesso não pode ser permanente. O que usar?
A) Uma condição IAM de data renovada a cada plantão pela equipe de segurança
B) Uma função personalizada com as permissões elevadas, concedida ao grupo
C) Privileged Access Manager, com um direito de acesso para o grupo
D) Uma conta compartilhada de emergência com a senha guardada em um cofre

## 18 (marque 1)
A empresa teme que funcionários, mesmo com funções concedidas por terceiros, acessem recursos fora da organização. Que política do IAM limita os recursos que os principais podem alcançar?
A) Limite de acesso do principal (principal access boundary)
B) Política de permissão com funções só de leitura no domínio
C) Política de negação com exceção para os recursos da organização
D) Compartilhamento restrito por domínio nas políticas da organização

## 19 (marque 1)
Os arquivos de um bucket com o site público da empresa devem ser lidos por qualquer visitante, sem login. A organização permite acesso público. O que conceder?
A) Leitor de objetos do Storage a `allAuthenticatedUsers`
B) Leitor de objetos do Storage a `allUsers`
C) Leitor de objetos do Storage ao domínio da empresa
D) Administrador de objetos do Storage a `allUsers`

## 20 (marque 1)
Alguém concedeu uma função indevida em um projeto na semana passada. Como descobrir quem fez a concessão e quando?
A) Ler o campo de autor em cada vínculo da política atual
B) Buscar `SetIamPolicy` nos logs de Atividade do administrador
C) Ativar agora os logs de Acesso a dados e repetir a pesquisa
D) Buscar `SetIamPolicy` nos registros de fluxo da VPC do projeto

## 21 (marque 1)
Um auditor precisa ver as políticas IAM de todos os projetos da organização, sem ler dados nem alterar acessos. Qual concessão é a mais adequada?
A) Leitor (`roles/viewer`) concedido em cada projeto da organização
B) Avaliador de segurança (`roles/iam.securityReviewer`) na organização
C) Administrador de segurança (`roles/iam.securityAdmin`) na organização
D) Navegador (`roles/browser`) concedido no projeto do próprio auditor

## 22 (marque 1)
Na política IAM de um projeto aparece um membro `deleted:serviceAccount:app@...?uid=123`. O que isso significa?
A) A conta pertence a outro projeto que perdeu o faturamento
B) A conta foi excluída, mas o vínculo dela continua na política
C) A conta foi desativada e volta a funcionar ao ser reativada
D) A conta teve todas as chaves removidas pelo administrador

## 23 (marque 2)
Uma equipe entra e sai de projetos com frequência, e os acessos ficam desatualizados. Todos devem ler logs em qualquer projeto atual ou futuro da pasta `Apps`. O que fazer? Escolha duas.
A) Conceder Visualizador de registros a cada pessoa por projeto
B) Criar uma conta de serviço e compartilhá-la com a equipe
C) Reunir as pessoas em um grupo do Google
D) Conceder Editor ao grupo na organização inteira
E) Conceder Visualizador de registros ao grupo na pasta

## 24 (marque 1)
Uma analista com a função Visualizador de registros não enxerga os logs de Acesso a dados de um projeto. Que função resolve com menor privilégio?
A) Administrador do Logging
B) Visualizador de registros particulares
C) Gravador de registros
D) Proprietário do projeto

## 25 (marque 1)
Uma aplicação deve ler apenas a senha `db-prod` no Secret Manager, entre as dezenas de segredos do projeto. Onde e o que conceder à conta de serviço dela?
A) Administrador do Secret Manager, no segredo `db-prod`
B) Acessador de secrets do Secret Manager, no segredo `db-prod`
C) Acessador de secrets do Secret Manager, no projeto inteiro
D) Leitor do Secret Manager, no segredo `db-prod`

## 26 (marque 2)
Um serviço do Cloud Run é privado e só deve ser chamado por outro serviço, que tem a própria conta de serviço. O que configurar? Escolha duas.
A) Conceder Invocador do Cloud Run à conta do serviço chamador
B) Conceder Invocador do Cloud Run a `allUsers` no serviço
C) Enviar a chave JSON da conta no corpo de cada requisição
D) Enviar um token de identidade (OIDC) no cabeçalho da chamada
E) Conceder Administrador do Cloud Run à conta do serviço chamador

## 27 (marque 1)
Um serviço publica mensagens em um único tópico do Pub/Sub e não consome nada. Qual concessão segue o menor privilégio?
A) Publicador do Pub/Sub para a conta do serviço, somente nesse tópico
B) Editor do Pub/Sub para a conta do serviço, somente nesse tópico
C) Publicador do Pub/Sub para a conta do serviço, no projeto
D) Assinante do Pub/Sub para a conta do serviço, na assinatura

## 28 (marque 1)
Um líder deve poder conceder no projeto somente as funções Publicador e Assinante do Pub/Sub, e nenhuma outra. Como delegar?
A) Administrador de IAM do projeto, com alerta para concessões fora da lista
B) Administrador do Pub/Sub, com um acordo escrito sobre as funções a conceder
C) Proprietário do projeto, com revisão mensal da política por outra equipe
D) Administrador de IAM do projeto, com condição que limite as funções concedidas

## 29 (marque 1)
Pesquisadores devem consultar só algumas colunas agregadas de uma tabela do BigQuery, sem acesso à tabela original. Que recurso usar?
A) Uma cota de consultas menor para o grupo de pesquisadores
B) Uma visualização autorizada em outro conjunto de dados
C) Uma visualização comum e Leitor de dados nos dois conjuntos
D) Uma cópia diária da tabela completa em um bucket com acesso público

## 30 (marque 1)
Uma aplicação deve criptografar e descriptografar dados com uma chave do Cloud KMS, mas nunca gerenciar a chave. O que conceder à conta de serviço dela na chave?
A) Leitor do Cloud KMS
B) Administrador do Cloud KMS
C) Criptografador/Descriptografador de CryptoKey do Cloud KMS
D) Editor do projeto

## 31 (marque 1)
A política de permissão de um projeto dá Leitor a uma pessoa. Na pasta acima, ela tem Editor. Qual é o acesso efetivo dela no projeto?
A) Nenhum, pois concessões divergentes se anulam até a correção
B) Editor, pois as permissões dos dois níveis se somam
C) Leitor, pois a função mais restrita é sempre a escolhida
D) Leitor, pois a política mais próxima do recurso prevalece

## 32 (marque 1)
O Google Cloud recomenda reduzir as permissões de uma conta que tem Editor e usa poucas delas há meses. Onde ver essa sugestão com a função substituta?
A) Nas recomendações de dimensionamento de VMs
B) Nas recomendações de funções do IAM
C) Nas cotas e limites do sistema do projeto
D) Nos relatórios de desempenho do Cloud Profiler

## 33 (marque 1)
Uma pessoa foi retirada há poucos minutos de um grupo com acesso a um projeto, mas ainda consegue abrir os recursos. Não há outro vínculo. Qual é a explicação mais provável?
A) O grupo perdeu o vínculo, mas a pessoa ficou com uma cópia dele
B) O IAM só atualiza os membros de um grupo uma vez por mês
C) A mudança de grupo ainda está se propagando
D) O acesso só termina quando o projeto é reiniciado pelo dono

## 34 (marque 2)
Você vai criar uma identidade para um job que lê o Cloud Storage. Quais dois passos preparam a conta de serviço segundo o menor privilégio? Escolha duas.
A) Conceder Leitor de objetos do Storage só no bucket usado
B) Conceder Leitor do projeto para cobrir usos futuros
C) Criar a conta com `gcloud iam service-accounts create`
D) Conceder Criador de tokens à própria conta no projeto
E) Gerar uma chave JSON e guardá-la no repositório do job

## 35 (marque 1)
Uma VM usa a conta de serviço correta, que tem permissão de gravar em um bucket, mas a gravação falha por escopo insuficiente. Qual é a correção recomendada?
A) Adicionar uma tag de rede à VM e liberar a porta 443 de saída
B) Baixar uma chave da conta e copiá-la para o disco da VM
C) Conceder Proprietário à conta de serviço para superar o limite do escopo
D) Usar o escopo `cloud-platform` na VM e controlar o acesso pelo IAM

## 36 (marque 1)
Você precisa trocar a conta de serviço associada a uma VM em execução do Compute Engine. O que é necessário fazer?
A) Parar a VM, trocar a conta de serviço e iniciá-la de novo
B) Trocar a conta com a VM ligada, pois a mudança é imediata
C) Copiar a chave da nova conta para os metadados da VM
D) Recriar a VM do zero, pois a conta é definida só na criação

## 37 (marque 1)
Um serviço no Cloud Run usa a conta de serviço padrão, com mais permissões que o necessário. Como trocar por uma conta dedicada já criada?
A) Definir a variável de ambiente `GOOGLE_CLOUD_PROJECT`
B) Incluir a chave da conta na imagem do contêiner
C) Implantar uma nova revisão com `--service-account`
D) Conceder à conta dedicada a função Invocador no serviço

## 38 (marque 1)
Uma conta de serviço usada em produção foi excluída há três dias, e nenhuma outra foi criada com o mesmo nome. Qual é a melhor forma de recuperar o serviço?
A) Restaurar a conta com `undelete`, usando seu ID numérico
B) Restaurar a conta pela lixeira do IAM no console
C) Criar outra conta com o mesmo e-mail, que herda as funções
D) Abrir um chamado, pois só o suporte consegue restaurar

## 39 (marque 1)
Há uma conta de serviço que talvez não seja mais usada. A equipe quer retirá-la com o menor risco de interromper algo. Qual é o primeiro passo?
A) Desativar a conta e observar por um período
B) Trocar o nome de exibição para indicar desuso
C) Excluir a conta e observar por um período
D) Remover o e-mail da conta de cada bucket e tópico

## 40 (marque 1)
Em uma organização com centenas de contas de serviço, a segurança quer achar as que não autenticam há mais de 90 dias, sem ler logs manualmente. O que usar?
A) Os insights de contas de serviço do recomendador
B) Os testes de conectividade entre as contas de serviço
C) A lista de contas ordenada pela data de criação
D) O relatório de custos agrupado por conta de serviço

## 41 (marque 1)
Um sistema legado externo só aceita chave de conta de serviço, e a política exige trocá-la a cada 90 dias sem parar o sistema. Qual sequência seguir?
A) Editar a data de validade no arquivo JSON e reenviá-lo ao sistema a cada trimestre
B) Criar uma nova conta de serviço com o mesmo e-mail e reutilizar o arquivo de chave
C) Criar a chave nova, atualizar o sistema, desativar a antiga e depois excluí-la
D) Excluir a chave antiga, criar a chave nova e por último atualizar o sistema em uso

## 42 (marque 2)
Uma chave de conta de serviço foi publicada por engano em um repositório aberto. Quais duas ações vêm primeiro? Escolha duas.
A) Examinar nos logs o que foi feito com essa conta
B) Apagar o commit e manter a chave em uso
C) Reduzir a cota de CPU do projeto e aguardar
D) Tornar o repositório privado e encerrar o caso
E) Desativar ou excluir a chave exposta

## 43 (marque 1)
Enquanto elimina o uso de chaves, a empresa quer que toda chave nova de conta de serviço deixe de valer automaticamente depois de um prazo definido. O que configurar?
A) Uma regra de ciclo de vida no bucket em que as chaves são guardadas
B) A restrição da organização `iam.serviceAccountKeyExpiryHours`
C) Um lembrete do Cloud Scheduler enviado aos donos das contas
D) Uma condição de data na função Administrador de chaves

## 44 (marque 1)
Uma desenvolvedora quer testar localmente um código que usa as bibliotecas do Google Cloud com as permissões de uma conta de serviço, sem chave. Ela já pode representar a conta. O que executar?
A) `gcloud auth application-default login --impersonate-service-account=EMAIL`
B) `gcloud auth activate-service-account EMAIL --key-file=chave.json`
C) `gcloud iam service-accounts describe EMAIL --format=json`
D) `gcloud config set auth/impersonate_service_account EMAIL`

## 45 (marque 1)
Um script de curta duração precisa de um token de acesso OAuth que represente uma conta de serviço, válido por no máximo uma hora. Quem o executa já é Criador de tokens nessa conta. O que usar?
A) `gcloud auth print-access-token --impersonate-service-account=EMAIL`
B) `gcloud iam service-accounts add-iam-policy-binding EMAIL` a cada execução
C) `gcloud auth print-access-token` depois de conceder Leitor à pessoa
D) `gcloud iam service-accounts keys create chave.json --iam-account=EMAIL`

## 46 (marque 1)
Um processo em lote usa um token de conta de serviço obtido por representação, mas roda por oito horas e não consegue renovar o token. O que permite tokens com essa duração?
A) Aumentar a cota de requisições da API de credenciais do projeto
B) Solicitar oito tokens de uma hora de uma só vez, no início do lote
C) Conceder Proprietário à conta de serviço durante a execução do lote
D) Incluir a conta na restrição que estende a vida útil das credenciais

## 47 (marque 1)
Uma ferramenta deve emitir apenas tokens de identidade (OIDC) de uma conta de serviço, sem poder gerar tokens de acesso às APIs. Que função conceder nessa conta?
A) Usuário de conta de serviço
B) Criador de tokens de identidade do OpenID Connect da conta de serviço
C) Criador de tokens de conta de serviço
D) Administrador de chaves da conta de serviço

## 48 (marque 1)
Um grupo tem Criador de tokens de conta de serviço no projeto inteiro. A segurança aponta risco de escalada de privilégio. Qual é o motivo?
A) O grupo pode representar todas as contas de serviço do projeto
B) O grupo pode excluir o projeto inteiro usando os próprios tokens
C) O grupo pode criar contas de faturamento em nome da organização
D) O grupo pode ler as senhas pessoais dos administradores do projeto

## 49 (marque 2)
Para usar a federação de identidade da carga de trabalho em um cluster Standard já existente do GKE, quais duas ativações são necessárias? Escolha duas.
A) A chave da conta de serviço em um Secret do Kubernetes
B) O endereço IP externo em todos os nós do cluster
C) O servidor de metadados do GKE nos pools de nós
D) O pool de identidades da carga de trabalho no cluster
E) O escopo de leitura do Storage em cada nó do cluster

## 50 (marque 2)
Um Pod no GKE precisa representar uma conta de serviço do IAM, porque a API usada não aceita identidade federada diretamente. O cluster já está pronto. O que falta? Escolha duas.
A) Anotar a conta do Kubernetes com o e-mail da conta do IAM
B) Conceder Usuário da identidade da carga de trabalho à conta do Kubernetes
C) Dar às duas contas exatamente o mesmo nome
D) Conceder Administrador do GKE à conta do IAM
E) Montar no Pod uma chave JSON da conta do IAM

## 51 (marque 1)
Você vai criar uma conta de serviço dedicada para os nós de um cluster do GKE, sem usar a padrão do Compute Engine. Que função mínima o Google indica para ela no projeto?
A) Administrador de instâncias do Compute
B) Desenvolvedor do Kubernetes Engine
C) Administrador do Kubernetes Engine
D) Conta de serviço de nó padrão do Kubernetes Engine

## 52 (marque 1)
A empresa usa federação de identidade com um serviço de CI público, compartilhado por muitos clientes. Como garantir que só os repositórios da empresa possam trocar tokens?
A) Definir no provedor uma condição de atributo que verifique o dono do repositório
B) Definir no pool um nome difícil de adivinhar e não divulgá-lo
C) Definir uma regra de firewall com os endereços IP do serviço de CI
D) Definir uma cota baixa de trocas de token para o projeto

## 53 (marque 1)
Uma aplicação em instâncias EC2 da AWS precisa ler um bucket do Cloud Storage, sem chave de conta de serviço. O que configurar?
A) Um pool de identidades de colaboradores com um provedor SAML
B) Um pool de identidades da carga de trabalho com um provedor AWS
C) Uma conta do Cloud Identity para cada instância EC2 da aplicação
D) Um túnel do Cloud VPN entre a VPC da AWS e a do Google Cloud

## 54 (marque 1)
Ao ativar CMEK em um bucket, a gravação falha por falta de acesso à chave. Os usuários têm permissão no bucket. Quem precisa de permissão para usar a chave?
A) O agente de serviço do Cloud Storage do projeto
B) O superadministrador do Cloud Identity da empresa
C) Cada usuário que grava ou lê objetos no bucket
D) A conta de serviço padrão do Compute Engine

## 55 (marque 1)
Um técnico precisa abrir SSH por meio do Identity-Aware Proxy somente em uma VM, e não nas demais do projeto. Onde conceder o acesso ao túnel?
A) Na VPC, com a função Usuário de rede do Compute
B) Na VM, com a função Usuário do túnel protegido pelo IAP
C) No projeto, com a função Usuário do túnel protegido pelo IAP
D) No projeto, com a função Administrador de políticas do IAP

## 56 (marque 1)
Uma pessoa precisa navegar pela hierarquia de pastas e projetos da organização, sem ver os recursos dentro deles. Que função conceder na organização?
A) Administrador de pastas (`roles/resourcemanager.folderAdmin`)
B) Leitor (`roles/viewer`)
C) Leitor do Compute (`roles/compute.viewer`)
D) Navegador (`roles/browser`)

## 57 (marque 2)
Quais duas afirmações descrevem corretamente contas de serviço no IAM? Escolha duas.
A) São criadas uma vez por organização e copiadas nos projetos
B) São principais, que podem receber funções em recursos
C) São obrigatoriamente usadas com um arquivo de chave JSON
D) São recursos, com política própria sobre quem pode usá-las
E) São usuários do Cloud Identity, com senha e login no console

## 58 (marque 1)
Você precisa saber quem tem vínculos concedidos diretamente em uma conta de serviço para representá-la. Que comando mostra isso?
A) `gcloud iam service-accounts describe EMAIL`
B) `gcloud iam service-accounts get-iam-policy EMAIL`
C) `gcloud iam service-accounts keys list --iam-account=EMAIL`
D) `gcloud iam roles list --project=ID`

## 59 (marque 1)
Uma conta de serviço do projeto `identidades` deve ser associada a VMs do projeto `cargas`. Além das permissões de uso da conta, o que costuma impedir essa associação?
A) A falta de peering entre as redes VPC dos dois projetos
B) A regra de que contas de serviço só funcionam na região em que foram criadas
C) A exigência de que os dois projetos usem a mesma conta de faturamento
D) A restrição que desativa o uso de contas de serviço entre projetos

## 60 (marque 1)
Uma automação interna precisa ler as agendas de todos os usuários do Google Workspace da empresa, sem pedir consentimento a cada um. Que mecanismo permite isso?
A) Federação de identidade de colaboradores ligada ao Google Workspace
B) Função Leitor concedida à conta de serviço no nível da organização
C) Função Usuário de conta de serviço concedida a todos os funcionários
D) Delegação em todo o domínio para a conta de serviço, com escopos limitados

## 61 (marque 1)
Um log de auditoria mostra uma alteração feita por uma conta de serviço que várias pessoas representam. Como descobrir a pessoa por trás da ação?
A) Ver o relatório de custos da conta no dia da alteração
B) Ver as informações de delegação no próprio registro de auditoria
C) Ver qual pessoa criou originalmente a conta de serviço
D) Ver a lista atual de membros com a função Criador de tokens

## 62 (marque 1)
Um pipeline cria chaves novas a cada execução para a mesma conta de serviço e passou a falhar ao gerar mais uma. Qual é a causa e a correção adequada?
A) O projeto atingiu o limite de VMs; peça aumento da cota de instâncias
B) A conta atingiu o limite de funções; retire as funções antigas do pipeline
C) A conta atingiu o limite de 10 chaves; associe a identidade em vez de criar chaves
D) A conta expirou após 30 dias; crie uma conta nova a cada mês

## 63 (marque 1)
Você precisa registrar quem lê dados em um serviço, mas só em um projeto, e sem registrar os acessos de uma conta de serviço de monitoramento muito ativa. O que configurar?
A) Logs de leitura de dados em toda a organização, sem isenções
B) Registros de fluxo da VPC, com um filtro pelo endereço da conta
C) Logs de leitura de dados no serviço, com a conta como principal isento
D) Logs de Atividade do administrador, com a conta como principal isento

## 64 (marque 2)
Um grupo tem Editor em um projeto só porque precisa implantar serviços no Cloud Run com uma conta de execução já existente. Que combinação substitui Editor? Escolha duas.
A) Administrador de projetos do IAM, no projeto
B) Usuário de conta de serviço, na conta de execução
C) Invocador do Cloud Run, no projeto
D) Desenvolvedor do Cloud Run, no projeto
E) Criador de contas de serviço, no projeto

## 65 (marque 1)
Um serviço precisa ler um único conjunto de dados do BigQuery que está em outro projeto e executar as consultas no projeto dele. Como distribuir as funções?
A) Usuário de jobs no conjunto de dados e Leitor de dados no projeto do serviço
B) Leitor de dados e Usuário de jobs, ambos no projeto que guarda os dados
C) Leitor de dados no conjunto e Usuário de jobs no projeto do serviço
D) Administrador do BigQuery no projeto que guarda os dados, para simplificar