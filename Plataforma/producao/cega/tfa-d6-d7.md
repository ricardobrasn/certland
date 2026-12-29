## 1 (marque 1)
Uma configuração não tem bloco `backend` nem `cloud`. Onde o Terraform guarda o estado depois do primeiro `terraform apply`?
A) Em um workspace gratuito do HCP Terraform, criado no init
B) No arquivo `.terraform.lock.hcl`, junto com os provedores
C) No arquivo `terraform.tfstate`, na pasta da configuração raiz
D) Em uma área temporária da memória, descartada no fim do comando

## 2 (marque 1)
Uma pessoa trabalha sozinha com o backend local e quer que o arquivo de estado fique em `estado/rede.tfstate`, e não no nome padrão. Qual configuração atende?
A) `backend "local" { path = "estado/rede.tfstate" }`
B) `backend "local" { key = "estado/rede.tfstate" }`
C) `backend "file" { path = "estado/rede.tfstate" }`
D) `backend "local" { workspace_dir = "estado/rede.tfstate" }`

## 3 (marque 1)
Com o backend local padrão, alguém cria o workspace `teste` pela CLI e aplica a configuração. Onde fica o estado desse workspace?
A) Em `terraform.tfstate.d/teste/terraform.tfstate`
B) Em `terraform.tfstate`, numa seção chamada `teste`
C) Em `.terraform/teste/terraform.tfstate`
D) Em `env:/teste/terraform.tfstate`

## 4 (marque 1)
Duas pessoas abrem dois terminais na mesma máquina e na mesma pasta, com backend local, e rodam `terraform apply` ao mesmo tempo. O que o Terraform faz?
A) Executa as duas, porque só backends remotos oferecem bloqueio
B) Cria um segundo arquivo de estado para a segunda operação
C) Trava o estado pelo sistema operacional e recusa a segunda operação
D) Executa as duas e junta os dois estados quando terminam

## 5 (marque 2)
Quatro engenheiros mantêm a mesma infraestrutura, cada um com o backend local no próprio notebook. Que problemas esse arranjo causa? Escolha duas.
A) Cada um tem uma cópia do estado, que logo diverge das demais
B) O bloqueio não protege execuções feitas em máquinas diferentes
C) O backend local deixa de gravar os atributos marcados como sensíveis
D) O backend local não aceita mais de um workspace por configuração
E) O backend local impede o uso de módulos do registro público

## 6 (marque 2)
Um colega sugere compartilhar o `terraform.tfstate` pelo repositório Git, já que todos têm acesso a ele. Quais são os principais motivos para não fazer isso? Escolha duas.
A) O Git altera o formato JSON do arquivo a cada commit
B) O arquivo pode conter senhas e chaves em texto claro
C) O arquivo só pode ser aberto na máquina que o criou
D) O Terraform se recusa a ler um estado versionado
E) O Git não bloqueia o estado durante uma operação

## 7 (marque 1)
Quando o Terraform bloqueia o estado, em um backend com suporte a bloqueio?
A) Só quando o comando é executado com a opção `-lock=true`
B) Automaticamente, em toda operação que possa gravar o estado
C) Automaticamente, mas apenas durante o `terraform init`
D) Só no `terraform destroy`, por ser uma operação irreversível

## 8 (marque 1)
O `terraform apply` não consegue adquirir o bloqueio do estado, que está com o pipeline. O que ele faz por padrão?
A) Continua e grava o estado em um arquivo separado
B) Interrompe com erro e não altera nada
C) Toma o bloqueio para si depois de avisar o usuário
D) Continua em modo somente leitura até o fim

## 9 (marque 1)
O notebook de Ana desligou no meio de um apply, e o bloqueio ficou preso no backend remoto. Ela confirmou que nenhuma outra execução está ativa. O que deve fazer?
A) Apagar o estado remoto e recriá-lo com um novo apply
B) Rodar `terraform force-unlock` com o ID mostrado no erro
C) Rodar `terraform init -reconfigure` na pasta do projeto
D) Rodar `terraform apply -lock=false` a partir de agora

## 10 (marque 1)
Bruno vê o estado bloqueado há 20 minutos por um apply de outra pessoa, que ainda está criando um banco de dados. Ele pensa em usar `terraform force-unlock`. Qual é o risco?
A) A criação do banco é cancelada e desfeita na nuvem
B) Dois processos podem gravar o estado e corrompê-lo
C) O estado é apagado junto com o registro do bloqueio
D) O backend deixa de aceitar novos bloqueios depois disso

## 11 (marque 1)
Um script de CI usa `terraform apply -lock=false` para nunca parar em erro de bloqueio. Qual é a avaliação correta?
A) É seguro: a opção só esconde as mensagens de bloqueio
B) É arriscado: outra execução pode gravar o estado ao mesmo tempo
C) É inútil: o `apply` ignora a opção e sempre bloqueia o estado
D) É seguro: o backend remoto continua a bloquear por conta própria

## 12 (marque 1)
Uma equipe nova vai usar o backend `s3` com o Terraform 1.12 e quer bloqueio de estado sem criar outro serviço na AWS. O que deve configurar?
A) `use_lockfile = true`
B) `encrypt = true`
C) Nada, pois o bloqueio já vem ativado
D) `dynamodb_table = "locks"`

## 13 (marque 1)
Um projeto antigo usa `dynamodb_table` para bloquear o estado no backend `s3`. Como passar ao bloqueio nativo do S3 com uma fase de transição segura?
A) Trocar `dynamodb_table` por `s3_table`, mantendo o mesmo nome
B) Copiar os itens da tabela do DynamoDB para dentro do bucket do estado
C) Criar outro bucket e recriar ali toda a infraestrutura gerenciada
D) Definir `use_lockfile` junto com `dynamodb_table` e depois tirar a tabela

## 14 (marque 1)
Com `use_lockfile = true`, o pipeline cria o arquivo de bloqueio no S3, mas falha com acesso negado ao liberá-lo. O estado está em `app/terraform.tfstate`. Que permissão falta?
A) `s3:DeleteObject` sobre `app/terraform.tfstate.tflock`
B) `s3:DeleteObject` sobre `app/terraform.tfstate`
C) `s3:PutBucketVersioning` sobre o bucket do estado
D) `dynamodb:DeleteItem` sobre a tabela de bloqueio

## 15 (marque 1)
Um estado guardado no S3 foi sobrescrito por engano. Que recurso do bucket, recomendado na documentação do backend, permite voltar ao arquivo anterior?
A) Versionamento de objetos
B) Criptografia com chave do KMS
C) Bloqueio com `use_lockfile`
D) Bloqueio de acesso público

## 16 (marque 1)
Em que lugar da configuração se declara o backend que vai guardar o estado?
A) Em um bloco `resource` do tipo `terraform_backend`
B) Em um bloco `backend`, dentro do bloco `terraform` da raiz
C) Em um bloco `backend` próprio dentro de cada módulo filho
D) Em um bloco `backend`, dentro do bloco `provider` da nuvem

## 17 (marque 1)
Alguém escreveu `bucket = var.bucket_estado` no bloco `backend "s3"`, e o `terraform init` falhou. Qual é a causa?
A) O bucket precisava ser criado antes na mesma configuração
B) A variável precisava ter um valor `default` definido
C) O argumento correto do backend seria `bucket_name`
D) O bloco `backend` não aceita referências a variáveis

## 18 (marque 1)
Ao usar configuração parcial do backend, o que precisa continuar escrito nos arquivos `.tf`?
A) Um bloco `backend` com o tipo, mesmo que esteja vazio
B) Um bloco `backend` completo, com valores de exemplo
C) Só o bloco `terraform`, sem mencionar o backend
D) Uma variável para cada valor que será informado

## 19 (marque 1)
O bloco `backend` traz `key = "base.tfstate"`. O pipeline roda `terraform init -backend-config="key=a.tfstate" -backend-config="key=b.tfstate"`. Que chave é usada?
A) `a.tfstate`, a primeira opção da linha de comando
B) `base.tfstate`, o valor escrito na configuração
C) Nenhuma, pois a chave repetida gera um erro no init
D) `b.tfstate`, a última opção da linha de comando

## 20 (marque 1)
Para não gravar no código as credenciais do backend `s3`, um engenheiro pensa em passá-las com `-backend-config`. O que a documentação recomenda?
A) Usar variáveis de ambiente ou arquivos de credenciais da nuvem
B) Usar um `local` marcado como sensível no bloco `backend`
C) Usar `-backend-config`, porque o Terraform criptografa o valor
D) Usar o `.terraform.lock.hcl`, que é lido na inicialização

## 21 (marque 1)
Uma equipe adicionou `backend "s3"` a um projeto que já tem estado local com 80 recursos. Qual comando leva esse estado ao S3?
A) `terraform import -config=s3`
B) `terraform init -reconfigure`
C) `terraform init -migrate-state`
D) `terraform apply -refresh-only`

## 22 (marque 1)
Um projeto deixará de usar o backend remoto e voltará a guardar o estado em disco. Quais são os passos?
A) Rodar `terraform destroy` e recriar tudo com o estado em disco
B) Remover o bloco `backend` e rodar o init, aceitando a migração
C) Remover o bloco `backend` e rodar o apply com a mesma pasta
D) Apagar a pasta `.terraform` e o bloco `backend` antes do init

## 23 (marque 1)
Um pipeline precisa migrar o estado entre dois backends sem ninguém para responder às perguntas do `terraform init`. Que opção responde "sim" à migração?
A) `-input=false`
B) `-auto-approve`
C) `-force-copy`
D) `-reconfigure`

## 24 (marque 2)
Quais são bons motivos para não versionar a pasta `.terraform`? Escolha duas.
A) Ela é apagada e recriada pelo Terraform a cada `terraform plan`
B) Ela pode ser refeita em qualquer máquina com `terraform init`
C) Ela guarda o estado completo da infraestrutura no backend remoto
D) Ela só pode ser lida pela versão do Terraform que a criou na máquina
E) Ela guarda a configuração do backend, que pode incluir credenciais

## 25 (marque 1)
Uma empresa tem um armazenamento próprio e quer instalar, pelo Terraform Registry, um plugin que acrescente um novo tipo de backend. Isso é possível?
A) Não: só o HCP Terraform guarda estado fora do disco
B) Não: só existem os tipos de backend embutidos no Terraform
C) Sim: basta declarar o plugin em `required_providers`
D) Sim: basta apontar `source` no bloco `backend`

## 26 (marque 1)
Alguém mudou as tags de um servidor pelo console da nuvem. Qual comando mostra essa diferença em relação ao estado, sem propor desfazê-la?
A) `terraform plan`
B) `terraform state list`
C) `terraform validate`
D) `terraform plan -refresh-only`

## 27 (marque 2)
Depois de uma mudança manual em um balanceador, a equipe roda `terraform apply -refresh-only` e confirma. Quais afirmações descrevem o resultado? Escolha duas.
A) Os arquivos `.tf` recebem os valores do balanceador
B) O estado passa a refletir o balanceador real
C) O código segue pedindo a configuração anterior
D) O balanceador volta à configuração do código
E) O balanceador sai do estado e deixa de ser gerenciado

## 28 (marque 1)
Durante um incidente, alguém aumentou o tamanho de uma instância pelo console, e a equipe decidiu manter a mudança. O que evita que o próximo apply a desfaça?
A) Rodar `terraform init -upgrade` antes do próximo apply
B) Rodar `terraform apply -refresh-only` e parar por aí
C) Retirar a instância do estado com `terraform state rm`
D) Atualizar o tamanho da instância também no código

## 29 (marque 1)
Uma regra de firewall foi aberta à mão, contra a política da empresa. O código do Terraform continua correto. Como voltar ao estado desejado?
A) Rodar um apply no modo `-refresh-only`
B) Editar o arquivo de estado e apagar a regra
C) Rodar o plano comum, revisar e aplicar
D) Importar a regra aberta com `terraform import`

## 30 (marque 1)
Por que `terraform refresh` está obsoleto e dá lugar a `terraform apply -refresh-only`?
A) Ele grava o estado sem mostrar as mudanças para aprovação
B) Ele altera a infraestrutura real para igualar ao estado
C) Ele só funciona com o backend local e com um workspace
D) Ele baixa de novo os provedores a cada vez que é executado

## 31 (marque 1)
Um recurso foi apagado diretamente no console da nuvem, mas continua no código e no estado. O que o próximo `terraform plan` mostra?
A) A proposta de criar o recurso outra vez
B) A proposta de remover o recurso do código
C) Um erro, até que o recurso seja retirado do estado
D) Nenhuma mudança, porque o estado ainda o registra

## 32 (marque 1)
Um engenheiro quer renomear `aws_instance.web` para `aws_instance.site` no código sem recriar a máquina, com a mudança revisada no pull request e no plano. O que usar?
A) Um bloco `removed` apontando para o endereço antigo
B) Só trocar o nome, pois o Terraform reconhece a máquina
C) Um bloco `lifecycle` com `create_before_destroy`
D) Um bloco `moved` com o endereço antigo e o novo

## 33 (marque 1)
O recurso `aws_sqs_queue.pedidos`, da raiz, foi levado para dentro do módulo `fila`, com o mesmo nome. Qual bloco `moved` preserva a fila existente?
A) `from = module.fila.aws_sqs_queue.pedidos` e `to = aws_sqs_queue.pedidos`
B) `from = aws_sqs_queue.pedidos` e `to = module.fila.aws_sqs_queue.pedidos`
C) `from = "./main.tf"` e `to = "./modules/fila/main.tf"`
D) `from = aws_sqs_queue.pedidos` e `to = module.fila`

## 34 (marque 1)
Três buckets criados com `count` passarão a usar `for_each`, com as chaves `logs`, `fotos` e `notas`. Como evitar que sejam recriados?
A) Um bloco `moved` único, do recurso para ele mesmo
B) Um bloco `moved` por instância, do índice para a chave
C) Nenhum bloco, porque o Terraform associa pela ordem
D) Um bloco `import` por chave, mantendo o estado atual

## 35 (marque 1)
O autor de um módulo público quer apagar os blocos `moved` antigos para limpar o código. Qual é o risco?
A) O estado de todos os usuários passa a ser considerado inválido
B) Quem já atualizou terá os objetos devolvidos ao endereço antigo
C) Quem ainda não atualizou verá os objetos destruídos e recriados
D) O módulo deixa de poder ser baixado do registro público

## 36 (marque 1)
Um banco de dados passará a ser administrado por outra ferramenta. Ele deve continuar no ar, mas sair do controle do Terraform, com revisão no plano. O que fazer?
A) Trocar o `resource` por um bloco `removed` com `destroy = true`
B) Trocar o `resource` por um bloco `removed` com `destroy = false`
C) Apagar o bloco `resource` e aplicar o plano gerado
D) Acrescentar `prevent_destroy = true` ao bloco `resource`

## 37 (marque 1)
Um bloco `removed` traz só o argumento `from`, sem `lifecycle`. O que acontece com o objeto real ao aplicar?
A) Ele é destruído e sai do estado
B) Ele é mantido e sai do estado
C) Ele é mantido e continua no estado
D) Ele é recriado com outro endereço

## 38 (marque 2)
Uma configuração enorme será dividida em duas, cada uma com o próprio estado. As sub-redes precisam passar para a nova sem ser recriadas. Que abordagem a documentação recomenda, a partir da versão 1.7? Escolha duas.
A) Usar o mesmo `key` de backend nas duas configurações
B) Usar `removed` com `destroy = false` na configuração antiga
C) Usar um bloco `moved` com o caminho do outro estado
D) Usar `terraform_remote_state` para transferir a posse
E) Usar blocos `import` para as sub-redes na configuração nova

## 39 (marque 1)
A configuração `app` usa `terraform_remote_state` para ler a configuração `rede`. O módulo `vpc`, chamado em `rede`, tem o output `vpc_id`, mas `app` não consegue lê-lo. O que falta?
A) Um output na raiz de `rede` que repasse `module.vpc.vpc_id`
B) Um segundo backend em `app`, com o mesmo estado de `rede`
C) Um `depends_on` em `app` apontando para o módulo `vpc`
D) Um bloco `moved` que leve o output do módulo para a raiz

## 40 (marque 1)
Outra equipe só precisa do ID da VPC, e a proposta é dar a ela acesso de leitura ao bucket para usar `terraform_remote_state`. O estado contém senhas. Qual é a ressalva?
A) Quem lê os outputs precisa de acesso ao estado inteiro, com as senhas
B) Quem lê os outputs recebe as senhas como valores comuns do data source
C) Quem lê os outputs também consegue alterar os recursos da outra equipe
D) Quem lê os outputs bloqueia o estado e atrasa a equipe que é a dona

## 41 (marque 1)
No backend `s3`, com `key = "app/terraform.tfstate"` e o prefixo padrão, onde fica o estado do workspace `homolog`?
A) `env:/homolog/app/terraform.tfstate`
B) `app/terraform.tfstate#homolog`
C) `app/homolog/terraform.tfstate`
D) `terraform.tfstate.d/homolog/app`

## 42 (marque 1)
Uma empresa quer separar produção e desenvolvimento, com credenciais e permissões de acesso ao estado diferentes. Por que os workspaces da CLI não bastam?
A) Todos precisam ter a mesma quantidade de recursos em cada estado
B) Todos compartilham um único arquivo de estado, com seções por nome
C) Todos usam o mesmo backend e as mesmas credenciais de acesso
D) Todos são apagados quando o workspace `default` é removido

## 43 (marque 2)
Que verificações o `terraform state push` faz antes de sobrescrever o estado remoto, quando não se usa `-force`? Escolha duas.
A) Se os dois estados têm a mesma `lineage`
B) Se os recursos do arquivo ainda existem na nuvem
C) Se o `serial` do destino não é maior que o do arquivo
D) Se o código da pasta descreve os mesmos recursos
E) Se os provedores do arquivo estão na última versão

## 44 (marque 1)
A rede caiu no fim de um apply, e o Terraform avisou que não conseguiu gravar o estado remoto, mas salvou `errored.tfstate` na pasta. O que fazer quando a rede voltar?
A) Apagar o arquivo e rodar `terraform apply` mais uma vez
B) Renomear o arquivo para `terraform.tfstate` e seguir o trabalho
C) Rodar `terraform init -upgrade` para reenviar o arquivo
D) Enviar o arquivo com `terraform state push errored.tfstate`

## 45 (marque 2)
Quais são vantagens de um backend remoto com bloqueio em relação ao backend local? Escolha duas.
A) Os valores sensíveis são retirados do estado antes da gravação
B) Os provedores deixam de precisar de credenciais próprias
C) O código passa a ser corrigido quando surge um desvio
D) Em geral, o estado não fica gravado no disco de quem executa
E) O bloqueio vale para execuções feitas em máquinas diferentes

## 46 (marque 1)
Um grupo de instâncias tem a quantidade ajustada por um autoescalador, e todo plano do Terraform propõe voltar ao número inicial. Como tratar esse desvio esperado?
A) Incluir o atributo em `ignore_changes`, no bloco `lifecycle`
B) Declarar o grupo com `prevent_destroy`, no bloco `lifecycle`
C) Retirar o grupo do estado e recolocá-lo antes de cada plano
D) Rodar um apply no modo `-refresh-only` antes de cada plano

## 47 (marque 1)
Um plano foi salvo com `-out=tfplan`. Que cuidado a documentação do backend pede com esse arquivo?
A) Enviá-lo ao repositório, para que outras pessoas possam aplicá-lo
B) Convertê-lo para JSON, já que o formato binário perde validade
C) Guardá-lo na pasta `.terraform`, para o apply poder localizá-lo
D) Tratá-lo como sensível, pois guarda a configuração do backend

## 48 (marque 1)
Uma equipe escolhe entre backends remotos e supõe que qualquer um deles bloqueia o estado. Qual orientação está correta?
A) Declarar `lock = true` no bloco, opção comum a todos os tipos
B) Conferir a documentação de cada backend, pois o suporte varia
C) Usar qualquer um, pois o Terraform recusa backends sem bloqueio
D) Usar somente o `local`, o único tipo com bloqueio garantido

## 49 (marque 1)
Uma empresa usa Azure e quer estado remoto com bloqueio, sem configurar nada além do armazenamento. Qual backend atende?
A) `azurerm`, com uma tabela do Cosmos DB para o bloqueio
B) `azurerm`, que usa o bloqueio nativo do Blob Storage
C) `local`, com o arquivo em um disco gerenciado do Azure
D) `remote`, com o endereço da conta de armazenamento

## 50 (marque 1)
Ao rodar `terraform plan`, aparece "Backend initialization required". Ninguém mexeu nos recursos, mas um colega alterou o `bucket` no bloco `backend`. O que explica a mensagem?
A) O bucket novo está vazio e precisa receber um primeiro apply
B) O provedor AWS precisa ser atualizado para acessar o bucket
C) O estado foi alterado por outra pessoa e está desatualizado
D) O bloco difere da configuração de backend gravada em `.terraform`

## 51 (marque 1)
Uma instância criada à mão tem o ID `i-0abc123` e deve ser associada ao recurso `aws_instance.web`, já escrito no código. Qual comando faz isso?
A) `terraform state mv i-0abc123 aws_instance.web`
B) `terraform apply -import=i-0abc123`
C) `terraform import aws_instance.web i-0abc123`
D) `terraform import i-0abc123 aws_instance.web`

## 52 (marque 1)
Alguém roda `terraform import aws_s3_bucket.fotos fotos-2024`, mas não há nenhum bloco `aws_s3_bucket.fotos` no código. O que acontece?
A) O comando importa e o bucket é apagado no apply seguinte
B) O comando cria o bloco no arquivo `main.tf` automaticamente
C) O comando falha e pede que o recurso seja declarado antes
D) O comando cria um bucket novo com o nome que foi informado

## 53 (marque 1)
Uma equipe quer importar recursos existentes pelo pipeline, vendo no plano o que será importado antes de gravar no estado. O que usar?
A) O comando `terraform state push` com um estado pronto
B) Blocos `import` na configuração, com plan e apply
C) O comando `terraform import` com a opção `-dry-run`
D) Blocos `data` com o identificador de cada recurso

## 54 (marque 1)
Um engenheiro escreveu blocos `import` para doze recursos, mas não tem o código deles. Como o Terraform pode ajudar a criá-lo?
A) Com `terraform show -json > gerado.tf`
B) Com `terraform import -generate-config-out=gerado.tf`
C) Com `terraform plan -generate-config-out=gerado.tf`
D) Com `terraform fmt -write=gerado.tf`

## 55 (marque 1)
O comando `terraform plan -generate-config-out=recursos.tf` falhou logo de início. O arquivo `recursos.tf` já existia, com outros recursos. Qual é a causa?
A) A opção exige o caminho de um arquivo que ainda não existe
B) A opção exige um arquivo com a extensão `.tfimport`
C) A opção exige que o arquivo tenha um bloco `terraform` no topo
D) A opção exige um arquivo dentro da pasta `.terraform`

## 56 (marque 1)
A geração de configuração para uma instância terminou com erro de argumentos conflitantes entre `ipv6_address_count` e `ipv6_addresses`, mas o arquivo foi criado. O que fazer?
A) Atualizar o provedor para que o conflito deixe de existir
B) Mudar o ID do bloco `import` e gerar a configuração outra vez
C) Apagar o arquivo e importar pelo comando `terraform import`
D) Remover um dos dois argumentos e rodar o plano de novo

## 57 (marque 1)
Onde descobrir se o identificador usado na importação de um recurso é um nome, um ARN ou uma combinação de campos?
A) No arquivo `.terraform.lock.hcl`, junto da versão do provedor
B) Na saída de `terraform providers schema`, no campo chamado `import_id`
C) Na saída de `terraform validate`, que lista os IDs aceitos pelo recurso
D) Na seção de import da página do recurso, na documentação do provedor

## 58 (marque 1)
Logo depois de importar um banco de dados, o `terraform plan` propõe alterar três atributos dele. O que isso significa?
A) O banco será recriado, pois todo recurso importado é refeito
B) A importação falhou e precisa ser repetida com outro ID
C) O código ainda não descreve o banco como ele realmente é
D) O estado foi corrompido e deve voltar para o backup

## 59 (marque 1)
Uma fila existente deve ser importada para o recurso `aws_sqs_queue.pedidos`, que fica dentro do módulo `mensagens`. Que endereço usar no import?
A) `module.mensagens.aws_sqs_queue.pedidos`
B) `./modules/mensagens/aws_sqs_queue.pedidos`
C) `mensagens.aws_sqs_queue.pedidos`
D) `aws_sqs_queue.mensagens.pedidos`

## 60 (marque 1)
Em um shell Bash, é preciso importar a instância `prod` de um recurso com `for_each`. Qual comando está escrito corretamente?
A) `terraform import 'aws_instance.app[0]' i-0abc123`
B) `terraform import 'aws_instance.app[each.key="prod"]' i-0abc123`
C) `terraform import 'aws_instance.app' i-0abc123 --key prod`
D) `terraform import 'aws_instance.app["prod"]' i-0abc123`

## 61 (marque 1)
Vinte buckets parecidos precisam ser importados para um recurso que usa `for_each` com o mapa `local.buckets`. Como fazer isso com menos código?
A) Um bloco `import` com `for_each` sobre o mesmo mapa
B) Um comando `terraform import` com os vinte IDs na sequência
C) Um bloco `import` com `count = 20` e IDs em ordem
D) Um bloco `import` com uma lista de IDs no argumento `id`

## 62 (marque 1)
Um bloco `import` usa como `id` o atributo de um recurso que ainda será criado no mesmo apply. O plano falha. Por quê?
A) O `id` só aceita texto literal, nunca expressões
B) O `id` precisa ser marcado como sensível
C) O `id` precisa ser conhecido na hora do plano
D) O `id` só pode apontar para um recurso do mesmo tipo

## 63 (marque 1)
Com um bloco `import`, o plano de um banco de produção mostra `1 to import, 1 to add, 1 to destroy`, e aponta `forces replacement` no argumento `username`. O que fazer?
A) Trocar o bloco pelo comando `terraform import` e aplicar
B) Aplicar assim mesmo, pois todo import exige recriar o objeto
C) Corrigir `username` no código para o valor real e replanejar
D) Aplicar com `-refresh=false`, para ignorar a diferença lida

## 64 (marque 1)
Um recurso está em `eu-west-1`, e a configuração tem um provedor AWS com `alias = "irlanda"` para essa região. Como importá-lo com um bloco `import`?
A) Indicar `alias = "irlanda"` no bloco `import` e omitir no recurso
B) Indicar `provider = aws.irlanda` no bloco `import` e no recurso
C) Indicar `region = "eu-west-1"` no bloco `import` e no recurso
D) Indicar o ID no formato `eu-west-1/ID` e omitir o provedor

## 65 (marque 1)
Um bloco `import` já foi aplicado com sucesso, e o recurso está no estado. O que acontece se o bloco permanecer no código?
A) Nada: os próximos planos não repetem a importação
B) O recurso é recriado, porque há duas definições dele
C) O plano falha até que o bloco seja apagado do código
D) O recurso é importado de novo, com um segundo endereço

## 66 (marque 1)
Um recurso foi importado pela CLI para o endereço errado. Ele deve continuar existindo na nuvem. Como desfazer a associação?
A) `terraform state rm ENDERECO`
B) `terraform destroy -target=ENDERECO`
C) `terraform import -undo ENDERECO`
D) `terraform untaint ENDERECO`

## 67 (marque 1)
O `terraform import` falha porque o bloco `provider` obtém a região de um data source. Qual é a regra que está sendo violada?
A) No import, o provedor só aceita valores escritos no código
B) No import, o provedor não pode depender de um data source
C) No import, o provedor é ignorado, e vale a região do ID
D) No import, o provedor precisa ser informado com `-provider`

## 68 (marque 2)
Uma equipe importa um cluster já existente, sem outras alterações no plano. Quais são as consequências? Escolha duas.
A) O cluster é reiniciado para receber as etiquetas do Terraform
B) O cluster continua como está e passa a constar no estado
C) O cluster é copiado, e o original é apagado no fim
D) O cluster deixa de aceitar alterações feitas pelo console
E) O cluster passa a poder ser destruído pelo Terraform

## 69 (marque 2)
Quais afirmações sobre as duas formas de importar, o comando `terraform import` e o bloco `import`, estão corretas? Escolha duas.
A) O comando grava no estado assim que é executado, sem plano
B) O comando gera sozinho os blocos `resource` que faltam
C) O comando deixou de existir a partir da versão 1.5
D) O bloco dispensa a existência do recurso no código no apply
E) O bloco permite importar vários recursos em um só apply

## 70 (marque 2)
O arquivo criado por `-generate-config-out` funciona, mas tem dezenas de argumentos nulos e IDs fixos. Quais ajustes são recomendados antes de incorporá-lo ao projeto? Escolha duas.
A) Remover os argumentos opcionais que só repetem o padrão
B) Manter o arquivo intocado, pois o Terraform o atualiza
C) Converter o arquivo para JSON, o formato exigido
D) Trocar IDs fixos por referências a outros recursos
E) Copiar os mesmos valores para o `terraform.tfstate`

## 71 (marque 1)
No Terraform 1.12, um bloco `import` aceita `identity` em vez de `id`. Para que serve esse argumento?
A) Complementar o `id`, quando os dois são exigidos no bloco
B) Informar o usuário que autorizou a importação do recurso
C) Identificar o objeto por um conjunto de atributos nomeados
D) Informar a credencial usada para ler o objeto na nuvem

## 72 (marque 1)
Um engenheiro herdou um projeto e quer ver quais recursos o Terraform gerencia, só com os endereços. Que comando usar?
A) `terraform show`
B) `terraform state list`
C) `terraform providers`
D) `terraform output`

## 73 (marque 1)
É preciso consultar no estado o IP e o tipo de uma única instância, `aws_instance.web`. Qual comando mostra só os atributos dela?
A) `terraform state show aws_instance.web`
B) `terraform state list aws_instance.web`
C) `terraform state pull aws_instance.web`
D) `terraform show aws_instance.web`

## 74 (marque 1)
Um alerta cita o grupo de segurança `sg-1234abcd`. Qual comando descobre a que endereço do Terraform ele corresponde?
A) `terraform state list -id=sg-1234abcd`
B) `terraform console -id=sg-1234abcd`
C) `terraform state show sg-1234abcd`
D) `terraform import sg-1234abcd`

## 75 (marque 1)
Em um estado com centenas de recursos, como listar só os que pertencem ao módulo `rede`, incluindo os módulos dentro dele?
A) `terraform state list -filter=rede`
B) `terraform state list module.rede`
C) `terraform modules rede`
D) `terraform state show module.rede`

## 76 (marque 1)
Um script precisa ler valores do estado de forma estável, sem depender do texto formatado para pessoas. O que usar?
A) `terraform show -json`
B) `terraform state show`
C) `terraform state list`
D) `terraform show -no-color`

## 77 (marque 1)
Um pipeline publica como artefato a saída de `terraform show -json`. A equipe marcou as senhas com `sensitive`. Qual é o problema?
A) Os valores sensíveis aparecem em texto claro no JSON
B) Os valores sensíveis são trocados por textos aleatórios
C) Os valores sensíveis somem do estado depois da consulta
D) Os valores sensíveis fazem o comando terminar em erro

## 78 (marque 1)
Um plano foi gravado em `tfplan`, um arquivo binário. Como uma pessoa pode lê-lo antes da aprovação?
A) `terraform apply tfplan`
B) `terraform state show tfplan`
C) `terraform show tfplan`
D) `terraform plan tfplan`

## 79 (marque 1)
Alguém rodou `terraform state rm aws_s3_bucket.logs`, mas manteve o bloco `resource` no código. O que o próximo `terraform plan` propõe?
A) Nada, porque o bucket continua existindo na nuvem
B) Importar o bucket, porque o nome é igual ao do código
C) Destruir o bucket, porque ele foi retirado do estado
D) Criar o bucket, porque o Terraform não o conhece mais

## 80 (marque 1)
Antes de rodar `terraform state rm 'module.antigo'`, a equipe quer saber exatamente que instâncias seriam retiradas do estado. O que fazer?
A) Acrescentar `-dry-run` ao comando
B) Acrescentar `-backup=lista.txt` ao comando
C) Acrescentar `-lock=false` ao comando
D) Acrescentar `-refresh-only` ao comando

## 81 (marque 1)
Em um projeto preso ao Terraform 1.0, sem suporte a blocos `moved`, o recurso `aws_instance.worker` foi renomeado para `helper` no código. Como evitar a recriação?
A) `terraform state mv aws_instance.worker aws_instance.helper`
B) `terraform apply -replace=aws_instance.worker`
C) `terraform state mv aws_instance.helper aws_instance.worker`
D) `terraform state replace-provider worker helper`

## 82 (marque 1)
Em uma equipe grande, por que a documentação alerta para combinar com os colegas antes de usar `terraform state mv` em um estado compartilhado?
A) Durante o comando, a infraestrutura fica fora do ar para todos os usuários
B) Entre o comando e a mudança no código, um plano alheio pode recriar o objeto
C) Sem a presença de todos, o comando não consegue adquirir o bloqueio
D) Depois do comando, os colegas precisam reinstalar todos os provedores

## 83 (marque 1)
Um analista quer uma cópia do estado que está no backend remoto, para examinar com `jq`, sem alterar nada. Qual comando usar?
A) `terraform state push > copia.json`
B) `terraform state pull > copia.json`
C) `terraform init -migrate-state=copia.json`
D) `terraform get > copia.json`

## 84 (marque 1)
Uma empresa passou a usar uma versão própria do provedor AWS, publicada em `registry.acme.corp/acme/aws`. Como fazer os recursos do estado apontarem para ela?
A) `terraform init -upgrade registry.acme.corp/acme/aws`
B) `terraform state replace-provider hashicorp/aws registry.acme.corp/acme/aws`
C) `terraform state mv hashicorp/aws registry.acme.corp/acme/aws`
D) `terraform providers lock registry.acme.corp/acme/aws`

## 85 (marque 2)
Quais afirmações sobre os backups criados pelos subcomandos de `terraform state` estão corretas? Escolha duas.
A) A opção `-no-backup` impede a gravação do arquivo
B) O `terraform state list` também grava um backup
C) O backup é apagado sozinho depois do próximo apply
D) Os subcomandos que alteram o estado sempre gravam um backup
E) O backup fica no disco local, mesmo com estado remoto

## 86 (marque 1)
Um projeto passou do backend local para um remoto. O que muda no uso de comandos como `terraform state list` e `terraform state show`?
A) O uso é o mesmo, com a possível demora da rede
B) É preciso rodar `terraform state pull` antes de cada comando
C) Os comandos deixam de funcionar e dão lugar a `terraform show`
D) É preciso informar o endereço do backend com a opção `-state`

## 87 (marque 1)
Alguém mudou o tipo de uma instância pelo console há cinco minutos. O comando `terraform state show aws_instance.web` ainda mostra o tipo antigo. Por quê?
A) O comando mostra o que está escrito no código `.tf`
B) O comando guarda a resposta da nuvem em cache por uma hora
C) O comando exige a opção `-refresh` para buscar o valor novo
D) O comando só lê o estado gravado, sem consultar a nuvem

## 88 (marque 1)
Um provisionador falhou durante a criação de uma máquina, e o recurso ficou marcado como `tainted`. A máquina foi corrigida à mão e está boa. Como impedir que o próximo apply a recrie?
A) Rodar `terraform apply -replace` com o endereço do recurso
B) Rodar `terraform untaint` com o endereço do recurso
C) Rodar `terraform taint` com o endereço do recurso
D) Rodar `terraform state rm` com o endereço do recurso

## 89 (marque 1)
Para corrigir um endereço no estado, um colega sugere abrir o `terraform.tfstate` em um editor e alterar o JSON. Por que os subcomandos de `terraform state` são preferíveis?
A) Eles bloqueiam o estado, criam backup e mantêm o formato válido
B) Eles aplicam a mudança também nos objetos reais da nuvem
C) Eles atualizam o código `.tf` para combinar com o novo endereço
D) Eles exigem a aprovação de um segundo usuário antes de gravar

## 90 (marque 1)
O comando `terraform state show aws_instance.app` falha, embora o recurso exista. Na lista do estado aparecem `aws_instance.app[0]` e `aws_instance.app[1]`. O que corrigir?
A) Informar a instância, como em `'aws_instance.app[0]'`
B) Informar o módulo, como em `module.aws_instance.app`
C) Informar a opção `-all`, para mostrar as duas instâncias
D) Informar o ID da nuvem no lugar do endereço do recurso

## 91 (marque 1)
Um `terraform apply` falha com uma mensagem genérica. O suporte pediu o log mais detalhado possível. O que configurar antes de repetir o comando?
A) O argumento `log_level` no bloco `terraform`
B) A opção `-verbose` no `terraform apply`
C) A variável de ambiente `TF_LOG=TRACE`
D) A variável de ambiente `TF_LOG=ERROR`

## 92 (marque 1)
Um engenheiro definiu só `TF_LOG_PATH=./terraform.log` e rodou um plano. O arquivo não recebeu nenhum log. Por quê?
A) Falta rodar o apply, pois o plano não gera logs
B) Falta ativar os logs, por exemplo com `TF_LOG=DEBUG`
C) Falta usar um caminho absoluto no valor da variável
D) Falta criar o arquivo antes de executar o comando

## 93 (marque 1)
Há suspeita de que o defeito está no plugin do provedor, e os logs do núcleo do Terraform só atrapalham. O que configurar?
A) `TF_LOG_PROVIDER=TRACE`
B) `TF_LOG_CORE=TRACE`
C) `TF_LOG=TRACE`
D) `TF_PLUGIN_LOG=TRACE`

## 94 (marque 1)
Um plano demora muito ao montar o grafo e ao ler o estado, antes de qualquer chamada ao provedor. Que variável mostra os logs só dessa parte?
A) `TF_LOG_PATH`
B) `TF_LOG_PROVIDER`
C) `TF_LOG_CORE`
D) `TF_LOG_GRAPH`

## 95 (marque 1)
Quando `TF_LOG` está definida e `TF_LOG_PATH` não, para onde vão os logs detalhados?
A) Para a saída de erro padrão (stderr)
B) Para o arquivo `terraform.log`, na pasta atual
C) Para o backend, ao lado do arquivo de estado
D) Para a pasta `.terraform/logs`

## 96 (marque 1)
Resolvido o problema, os comandos continuam despejando centenas de linhas de log no terminal. A variável foi definida com `export TF_LOG=DEBUG`. Como desligar os logs nessa sessão?
A) `export TF_LOG=INFO`
B) `terraform init -no-log`
C) `rm -rf .terraform`
D) `unset TF_LOG`

## 97 (marque 1)
No PowerShell do Windows, como ativar os logs em nível `DEBUG` só para a sessão atual do terminal?
A) `terraform -log=DEBUG`
B) `$TF_LOG = "DEBUG"`
C) `$env:TF_LOG = "DEBUG"`
D) `export TF_LOG=DEBUG`

## 98 (marque 1)
Um time quer processar os logs com uma ferramenta própria e definiu `TF_LOG=JSON`. Qual ressalva a documentação faz?
A) O formato só funciona com o HCP Terraform
B) O formato exige que `TF_LOG_PATH` seja definida
C) O formato não é estável e pode mudar sem aviso
D) O formato só registra mensagens do nível `ERROR`

## 99 (marque 2)
Você vai abrir um relato de defeito no repositório de um provedor. Quais itens ajudam mais os mantenedores a investigar? Escolha duas.
A) O arquivo `terraform.tfstate` completo de produção
B) A pasta `.terraform` compactada, com os plugins
C) Um log no nível `TRACE`, revisado para tirar segredos
D) Um log no nível `ERROR`, por ser o mais resumido
E) As versões mostradas por `terraform version`

## 100 (marque 1)
Um engenheiro repete o mesmo plano três vezes com `TF_LOG=DEBUG` e `TF_LOG_PATH=tf.log`. O que ele encontra em `tf.log`?
A) Os logs das três execuções, um depois do outro
B) Os logs das três, em arquivos numerados `tf.log.1` a `.3`
C) Os logs só da primeira, pois o arquivo fica protegido
D) Os logs só da última execução, pois o arquivo é refeito