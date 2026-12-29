## 1 (marque 1)
Uma analista recém-chegada quer entender o ciclo básico que a equipe repete a cada mudança de infraestrutura com Terraform. Qual sequência descreve o fluxo de trabalho principal?
A) Escrever a configuração, planejar as mudanças e aplicá-las
B) Aplicar as mudanças, planejar o resultado e escrever a configuração
C) Importar os recursos, formatar os arquivos e destruir o ambiente
D) Escrever a configuração, compilar os módulos e publicar o binário

## 2 (marque 1)
Uma equipe usa pull requests para revisar código Terraform. Os revisores reclamam que, lendo só o diff do HCL, não percebem quando uma alteração recria um banco de dados. O que deve ser acrescentado à revisão?
A) O resultado de um `terraform apply` feito a partir do branch
B) A saída de `terraform validate` executado no branch proposto
C) O arquivo `.terraform.lock.hcl` atualizado junto com o branch
D) A saída de um `terraform plan` gerado a partir do branch

## 3 (marque 1)
Um pull request foi aprovado na segunda-feira com base em um plano especulativo. O merge ocorreu na quinta, depois de outras mudanças terem sido aplicadas no mesmo ambiente. O que a equipe deve fazer antes de alterar a infraestrutura?
A) Executar `terraform fmt` e `terraform validate` para renovar o plano antigo
B) Rodar `terraform init -upgrade` para sincronizar o plano com o ambiente
C) Aplicar direto com `-auto-approve`, já que o plano foi aprovado na revisão
D) Gerar e revisar um novo plano a partir do branch principal

## 4 (marque 1)
Uma equipe vai montar um pipeline sem interação humana entre os comandos, no qual o apply deve executar exatamente o plano gerado na etapa anterior. Qual sequência atende?
A) `terraform init -input=false`, `terraform plan -out=tfplan -input=false` e `terraform apply -input=false tfplan`
B) `terraform init -input=false`, `terraform plan -input=false` e `terraform apply -input=false -auto-approve`
C) `terraform init -input=false`, `terraform validate -json` e `terraform apply -input=false`
D) `terraform plan -out=tfplan -input=false`, `terraform init -input=false` e `terraform apply -input=false tfplan`

## 5 (marque 1)
Um desenvolvedor clonou um repositório que contém apenas arquivos `.tf` e o arquivo de bloqueio. Ao rodar `terraform plan`, recebe erro de provedores não instalados. Qual comando resolve?
A) `terraform providers`
B) `terraform refresh`
C) `terraform validate`
D) `terraform init`

## 6 (marque 1)
Um colega evita rodar `terraform init` em um diretório já usado em produção, com medo de apagar o estado ou recriar recursos. Qual orientação está correta?
A) O comando zera o estado local, por isso exige `terraform state pull` antes
B) O comando recria os recursos, a menos que receba a opção `-backend=false`
C) O comando pode ser repetido com segurança; não apaga o estado nem altera recursos
D) O comando só pode ser executado uma vez; depois disso, use `terraform get`

## 7 (marque 2)
Quais ações são realizadas por `terraform init` em um diretório de trabalho novo? Escolha duas.
A) Corrigir a indentação e o alinhamento dos arquivos `.tf`
B) Exibir as mudanças necessárias para alcançar o estado desejado
C) Criar na nuvem os recursos declarados na configuração raiz
D) Instalar os plugins dos provedores exigidos pela configuração
E) Baixar o código dos módulos filhos referenciados em blocos `module`

## 8 (marque 1)
Em um diretório já inicializado, você passa a usar um recurso do provedor `random`, que ainda não fazia parte da configuração. O `terraform plan` acusa inconsistência no arquivo de bloqueio de dependências. Qual é a ação correta?
A) Executar `terraform plan -lock=false` para ignorar o arquivo
B) Executar `terraform init` para instalar e registrar o provedor
C) Executar `terraform validate` para registrar o novo provedor
D) Excluir o arquivo de estado para o Terraform reconhecer o provedor

## 9 (marque 1)
Um job de CI deve apenas validar o código de um repositório. O executor não tem credenciais do backend remoto e não deve acessá-lo. Como preparar o diretório?
A) Executar `terraform init -get=false` antes de `terraform validate`
B) Executar `terraform init -reconfigure` antes de `terraform validate`
C) Executar `terraform init -backend=false` antes de `terraform validate`
D) Executar somente `terraform validate`, que dispensa inicialização

## 10 (marque 1)
A mesma configuração é usada em três ambientes, cada um com seu bucket de estado. O nome do bucket não pode ficar fixo no código e deve ser informado pelo pipeline na inicialização. O que usar?
A) Bloco `backend` parcial, completado com `terraform init -backend-config=ARQUIVO`
B) Bloco `backend` com um bucket padrão, trocado depois por `terraform plan -state=ARQUIVO`
C) Bloco `backend` com `bucket = var.bucket`, definido com `terraform init -var-file=ARQUIVO`
D) Bloco `backend` vazio, completado com `terraform apply -backend-config=ARQUIVO`

## 11 (marque 1)
Um pipeline precisa falhar se alguém alterar as restrições de provedores sem atualizar o `.terraform.lock.hcl` versionado, em vez de modificar o arquivo silenciosamente. Qual comando usar?
A) `terraform init -upgrade`
B) `terraform init -reconfigure`
C) `terraform init -lockfile=readonly`
D) `terraform init -lock=false`

## 12 (marque 1)
A restrição de um provedor é `~> 5.0` e o arquivo de bloqueio registra a versão 5.10.0. Já existe a 5.40.0, mas `terraform init` continua instalando a 5.10.0. Como adotar a versão mais nova permitida?
A) Executar `terraform init -upgrade`
B) Executar `terraform get -update`
C) Executar `terraform apply -refresh-only`
D) Executar `terraform init -reconfigure`

## 13 (marque 2)
Para liberar espaço, uma engenheira apagou a pasta `.terraform` de um projeto que usa backend S3. O que acontece em seguida? Escolha duas.
A) Os recursos criados na nuvem serão destruídos no próximo plano
B) O estado no bucket continua intacto e volta a ser usado
C) As versões de provedores terão de ser declaradas novamente no código
D) O arquivo `.terraform.lock.hcl` também terá sido excluído
E) Será preciso rodar `terraform init` antes do próximo plano

## 14 (marque 1)
Você quer começar um projeto a partir de um exemplo publicado em um repositório Git, copiando os arquivos para um diretório vazio e já inicializando-o em um único comando. Qual opção de `terraform init` serve para isso?
A) `-plugin-dir=CAMINHO`
B) `-force-copy`
C) `-from-module=ORIGEM`
D) `-backend-config=CAMINHO`

## 15 (marque 1)
Um script está em `/opt/deploy` e precisa executar um plano da configuração em `/opt/infra/rede`, sem trocar o diretório corrente do shell. Qual comando funciona nas versões atuais do Terraform?
A) `terraform plan -target=/opt/infra/rede`
B) `terraform plan -chdir=/opt/infra/rede`
C) `terraform -chdir=/opt/infra/rede plan`
D) `terraform plan /opt/infra/rede`

## 16 (marque 1)
Depois de corrigir a região no bloco `backend`, `terraform init` avisa que a configuração mudou. Não há estado anterior a preservar, e a equipe quer apenas adotar a configuração nova. Qual comando usar?
A) `terraform init -reconfigure`
B) `terraform init -upgrade`
C) `terraform init -migrate-state`
D) `terraform init -force-copy`

## 17 (marque 2)
Quais problemas o comando `terraform validate` consegue apontar? Escolha duas.
A) Uma credencial de nuvem expirada no ambiente de execução
B) Um nome de bucket que já está em uso por outra conta
C) Uma alteração feita manualmente no console da nuvem
D) Um argumento inexistente informado em um bloco `resource`
E) Uma referência a `var.regiao` sem o bloco `variable` correspondente

## 18 (marque 1)
O `terraform validate` termina com sucesso, mas `terraform apply` falha porque a imagem de máquina informada, uma string bem formada, não existe na região. Por que a validação não detectou o problema?
A) Porque ela verifica o código sem consultar as APIs dos provedores
B) Porque ela só examina arquivos passados com a opção `-var-file`
C) Porque ela precisa ser executada depois do apply para ler o estado
D) Porque ela ignora blocos `resource` e examina somente blocos `variable`

## 19 (marque 1)
Um editor de código precisa mostrar os erros do Terraform na linha em que ocorrem, lendo a contagem de erros e a posição de cada diagnóstico. Qual comando oferece isso?
A) `terraform validate -no-color`
B) `terraform show -json`
C) `terraform fmt -diff`
D) `terraform validate -json`

## 20 (marque 1)
Um módulo reutilizável tem três variáveis obrigatórias, sem valor padrão. O mantenedor quer saber se consegue rodar `terraform validate` no módulo sem informar valores. O que ele deve esperar?
A) O comando falha, pois toda variável obrigatória precisa de um valor informado
B) O comando funciona apenas se o módulo for chamado antes por uma configuração raiz
C) O comando funciona, pois a verificação independe dos valores das variáveis
D) O comando abre perguntas interativas e só continua depois das três respostas

## 21 (marque 1)
Antes de cada commit, uma equipe roda `terraform plan` só para descobrir erros de digitação em nomes de argumentos, mas a leitura do estado remoto demora minutos. Qual alternativa dá esse retorno mais rápido?
A) `terraform plan -parallelism=1`, que faz menos trabalho por vez
B) `terraform validate`, que não lê o estado nem chama as APIs
C) `terraform fmt`, que reescreve os argumentos com nomes incorretos
D) `terraform refresh`, que consulta apenas os objetos já criados

## 22 (marque 1)
Na saída de `terraform plan`, um recurso aparece com o símbolo `-/+` e o texto `# forces replacement` ao lado de um argumento. O que acontecerá no apply?
A) O recurso será criado novamente e só depois o antigo será destruído
B) O recurso será retirado do estado, mantendo o objeto na nuvem
C) O recurso será destruído e depois criado novamente
D) O argumento será alterado no objeto existente, sem interrupção

## 23 (marque 1)
Um plano altera apenas a tag de uma máquina virtual. O recurso é exibido com o símbolo `~`. Como interpretar?
A) O objeto existente será lido durante o apply, sem ser alterado
B) O objeto existente será atualizado no lugar, sem ser recriado
C) O valor da tag só será conhecido após a aplicação do plano
D) O objeto divergiu do estado e será marcado para substituição

## 24 (marque 1)
Uma mudança substitui um único recurso e não toca em mais nada. Qual linha de resumo o `terraform plan` exibirá?
A) `Plan: 1 to add, 1 to change, 1 to destroy.`
B) `Plan: 0 to add, 1 to change, 0 to destroy.`
C) `No changes. Your infrastructure matches the configuration.`
D) `Plan: 1 to add, 0 to change, 1 to destroy.`

## 25 (marque 2)
Uma empresa vai guardar arquivos gerados por `terraform plan -out=tfplan` como artefatos do pipeline. Quais afirmações sobre esse arquivo estão corretas? Escolha duas.
A) Pode conter valores sensíveis em texto claro e requer acesso restrito
B) Oculta automaticamente todo valor marcado com `sensitive = true`
C) Pode ser convertido em JSON com `terraform show -json tfplan`
D) Pode ser editado em um editor de texto antes de ser aplicado
E) Precisa ter a extensão `.tf` para ser aceito por `terraform apply`

## 26 (marque 1)
Um plano foi salvo em `tfplan` de manhã. À tarde, outra pessoa aplicou uma mudança no mesmo estado. O que ocorre ao rodar `terraform apply tfplan`?
A) O Terraform recalcula o plano em silêncio e aplica a versão atualizada
B) O Terraform aplica o arquivo e desfaz a mudança feita pela outra pessoa
C) O Terraform recusa o arquivo, por estar desatualizado em relação ao estado
D) O Terraform mostra as diferenças e pede confirmação para prosseguir

## 27 (marque 1)
Um job noturno deve abrir um chamado somente quando `terraform plan` encontrar mudanças pendentes, distinguindo esse caso de um erro de execução. Qual opção e qual código de saída usar?
A) `-input=false`, com o código 0 indicando mudanças
B) `-detailed-exitcode`, com o código 2 indicando mudanças
C) `-compact-warnings`, com o código 2 indicando mudanças
D) `-detailed-exitcode`, com o código 1 indicando mudanças

## 28 (marque 1)
O pipeline entregou o arquivo binário `tfplan` ao gestor de mudanças, que precisa ler as ações propostas em formato legível antes de liberar o apply. Qual comando ele deve executar?
A) `terraform plan tfplan`
B) `terraform show tfplan`
C) `terraform output tfplan`
D) `terraform state show tfplan`

## 29 (marque 1)
Um engenheiro passou a usar `-target` em todos os planos para acelerar o trabalho diário. Qual é a melhor avaliação dessa prática?
A) É inviável: a opção planeja só o recurso indicado e falha se ele tiver alguma dependência
B) É inofensiva: a opção só filtra o que aparece na tela, sem mudar as ações que serão aplicadas
C) É desaconselhada: a opção é para situações excepcionais e pode deixar outras mudanças de fora
D) É recomendada: a opção planeja a configuração inteira e só dá prioridade ao recurso indicado

## 30 (marque 1)
Para reduzir chamadas à API, alguém roda `terraform plan -refresh=false`. Que risco essa opção traz?
A) O plano pode ignorar mudanças feitas fora do Terraform
B) O plano pode deixar de avaliar recursos novos no código
C) O plano pode usar versões antigas dos provedores instalados
D) O plano pode apagar do estado os recursos não consultados

## 31 (marque 1)
Uma aplicação com centenas de recursos falha porque a API do provedor responde com erros de limite de requisições. Qual ajuste no comando reduz a pressão sobre a API sem alterar o código?
A) Aumentar o valor de `-lock-timeout`, cujo padrão é 0s
B) Diminuir o valor de `-parallelism`, cujo padrão é 10
C) Acrescentar `-compact-warnings` ao comando de aplicação
D) Acrescentar `-input=false` ao comando de aplicação

## 32 (marque 1)
No plano de criação de uma máquina virtual, o atributo do endereço IP aparece como `(known after apply)`. O que isso significa?
A) O valor foi ocultado, pois a variável está marcada como sensível
B) O provedor só poderá informar o valor depois de criar o objeto
C) O argumento ficou sem valor e precisa ser digitado durante o apply
D) O valor atual diverge do estado e será corrigido na próxima execução

## 33 (marque 1)
Uma máquina virtual está com o sistema corrompido, mas a configuração não mudou e o plano não mostra diferenças. Como recriar apenas essa máquina, com prévia, no Terraform atual?
A) Executar `terraform plan -replace=ENDERECO -out=tfplan` e aplicar o arquivo
B) Executar `terraform state rm ENDERECO` e aplicar a configuração novamente
C) Executar `terraform taint ENDERECO` e revisar a mudança já gravada no estado
D) Executar `terraform plan -refresh-only -out=tfplan` e aplicar o arquivo

## 34 (marque 1)
Um arquiteto quer visualizar as dependências que o Terraform calculou entre os recursos, em um formato que possa ser convertido em imagem. Qual comando usar?
A) `terraform state list`
B) `terraform graph`
C) `terraform console`
D) `terraform providers`

## 35 (marque 1)
Você executou `terraform plan` sem opções, revisou a saída e, uma hora depois, executou `terraform apply` sem argumentos. O que o apply fará?
A) Aplicará o último plano revisado, guardado na pasta `.terraform`
B) Calculará um novo plano, que pode ser diferente do revisado antes
C) Aplicará as mudanças em seguida, pois o plano já foi revisado
D) Exibirá um erro, pois um plano salvo é obrigatório para aplicar

## 36 (marque 1)
Dois jobs que usam o mesmo estado remoto às vezes coincidem, e o segundo falha na hora ao tentar obter o bloqueio. A equipe quer que ele aguarde alguns minutos antes de desistir. O que fazer?
A) Passar `-lock=false` ao comando do Terraform
B) Executar `terraform force-unlock` no começo do job
C) Passar `-lock-timeout=5m` ao comando do Terraform
D) Passar `-parallelism=1` ao comando do Terraform

## 37 (marque 1)
Um operador novo pergunta o que acontece ao rodar `terraform apply` sem argumentos em um terminal interativo. Qual resposta está correta?
A) As mudanças são executadas, e o plano é exibido ao terminar
B) O plano é exibido, e a execução só continua se ele digitar `yes`
C) O comando falha, pois exige antes um `terraform validate`
D) O plano é exibido, e a execução começa após alguns segundos

## 38 (marque 1)
Um engenheiro executa `terraform apply tfplan` e estranha que os recursos tenham sido alterados sem nenhuma pergunta de confirmação. Qual é a explicação?
A) Informar um plano salvo já equivale a aprovar as ações dele
B) O engenheiro já havia respondido `yes` no apply anterior do diretório
C) O plano salvo continha somente atualizações, que não exigem aprovação
D) O arquivo foi gerado com a opção `-auto-approve` gravada no plano

## 39 (marque 1)
Um script executa `terraform apply -var="instancias=5" tfplan` e recebe um erro. O arquivo foi criado com `instancias=3`. Como aplicar corretamente com o valor 5?
A) Trocar `-var` por `-var-file` e continuar usando o mesmo arquivo
B) Gerar outro plano com `-var` e aplicar o novo arquivo sem essa opção
C) Mover `-var` para depois do nome do arquivo no mesmo comando
D) Acrescentar `-auto-approve` para que o novo valor tenha precedência

## 40 (marque 2)
Um `terraform apply` criou quatro de sete recursos e parou com erro de permissão no quinto. Quais afirmações estão corretas? Escolha duas.
A) Os quatro recursos criados são removidos por rollback automático
B) Os quatro recursos criados permanecem e ficam registrados no estado
C) O estado fica bloqueado até que alguém rode `terraform force-unlock`
D) É preciso importar os quatro recursos antes de tentar novamente
E) Após corrigir a permissão, um novo apply trata só do que falta

## 41 (marque 1)
Uma máquina virtual foi criada, mas o provisionador `remote-exec` do mesmo recurso falhou com as configurações padrão. O que o próximo `terraform plan` proporá para ela?
A) Destruí-la e criá-la novamente, porque ficou marcada como tainted
B) Nada, porque o recurso existe e corresponde ao que está no código
C) Executar outra vez só o provisionador, mantendo a mesma máquina
D) Removê-la do estado, para que seja administrada manualmente

## 42 (marque 2)
Um servidor de automação sem terminal precisa concluir um apply. Com `-input=false`, o comando `terraform apply` falha por falta de aprovação. Quais formas resolvem? Escolha duas.
A) Passar um arquivo de plano salvo na etapa anterior
B) Acrescentar a opção `-auto-approve` ao comando
C) Definir a variável de ambiente `TF_LOG=yes` no servidor
D) Executar `terraform validate` logo antes do comando
E) Acrescentar a opção `-lock=false` ao comando

## 43 (marque 1)
Durante um apply, a criação de uma fila falha. Uma função depende dessa fila, e um bucket, sem relação com ela, ainda não começou a ser criado. O que o Terraform faz com os outros dois?
A) Cria a função e o bucket, ignorando a falha
B) Cria o bucket e destrói a função ao terminar
C) Cria o bucket e deixa de criar a função
D) Deixa de criar o bucket e também a função

## 44 (marque 1)
Uma ferramenta interna consome eventos de `terraform apply -json` em uma execução com plano automático, mas o comando termina com erro antes de começar. O que está faltando?
A) A opção `-no-color`, pois o modo JSON rejeita códigos de cor
B) A opção `-out`, pois o modo JSON grava os eventos em arquivo
C) A opção `-auto-approve`, pois o modo JSON não faz perguntas
D) A opção `-refresh=false`, pois o modo JSON não consulta a nuvem

## 45 (marque 1)
Qual comando tem o mesmo efeito de `terraform destroy`?
A) `terraform apply -replace`
B) `terraform apply -destroy`
C) `terraform plan -destroy`
D) `terraform state rm`

## 46 (marque 1)
Antes de encerrar um laboratório, a líder quer uma lista de tudo o que seria removido, para aprovar e depois executar exatamente essa lista. Qual procedimento atende?
A) Gerar a lista com `terraform state list` e, aprovada, rodar `terraform destroy -auto-approve`
B) Gerar `terraform plan -destroy -out=fim.tfplan` e, aprovado, rodar `terraform apply fim.tfplan`
C) Gerar a lista com `terraform output -json` e, aprovada, rodar `terraform destroy`
D) Gerar `terraform plan -out=fim.tfplan` e, aprovado, rodar `terraform destroy fim.tfplan`

## 47 (marque 1)
Uma sub-rede referencia uma VPC, e uma máquina referencia a sub-rede. Em que ordem `terraform destroy` remove esses três recursos?
A) Na ordem dos blocos no código
B) VPC, sub-rede e máquina
C) Máquina, sub-rede e VPC
D) Todos ao mesmo tempo

## 48 (marque 1)
Um banco de dados tem `lifecycle { prevent_destroy = true }`. Alguém executa `terraform destroy` na configuração completa, sem alterar o código. Qual é o resultado?
A) O Terraform pede uma segunda confirmação só para o banco
B) O Terraform rejeita o plano com erro, e nada é destruído
C) O Terraform destrói o restante e mantém apenas o banco
D) O Terraform retira o banco do estado e destrói o restante

## 49 (marque 1)
Um ambiente permanente tem vinte recursos, e um deles, uma fila antiga, não é mais necessário. Qual é a forma recomendada de eliminá-la com Terraform?
A) Executar `terraform destroy` e depois `terraform apply`
B) Remover o bloco da fila no código, revisar o plano e aplicar
C) Apagar a fila no console e executar `terraform apply`
D) Executar `terraform state rm` com o endereço da fila

## 50 (marque 1)
Uma configuração cria uma aplicação e consulta, por um bloco `data`, uma VPC criada por outra equipe. O que `terraform destroy` fará com essa VPC?
A) Nada, pois ela é apenas consultada e não gerenciada ali
B) Vai destruí-la por último, depois da aplicação que a usa
C) Vai pedir confirmação específica, por ser de outra equipe
D) Vai destruí-la, a menos que haja `prevent_destroy` no bloco `data`

## 51 (marque 1)
Um repositório tem a configuração raiz e vários módulos em subpastas. Rodar `terraform fmt` na raiz deixou os arquivos dos módulos sem formatação. Como formatar tudo de uma vez?
A) `terraform fmt -write=true`
B) `terraform fmt -list=false`
C) `terraform validate -recursive`
D) `terraform fmt -recursive`

## 52 (marque 1)
O pipeline deve reprovar um pull request com arquivos fora do padrão de estilo, sem modificar nada no executor. Qual comando usar na etapa?
A) `terraform fmt -check -recursive`
B) `terraform fmt -recursive`
C) `terraform validate -json`
D) `terraform plan -detailed-exitcode`

## 53 (marque 1)
Uma desenvolvedora quer ver na tela quais trechos `terraform fmt` mudaria, sem que os arquivos sejam alterados. Qual comando ela deve usar?
A) `terraform fmt -list=false`
B) `terraform fmt -diff`
C) `terraform plan -out=fmt.diff`
D) `terraform fmt -diff -write=false`

## 54 (marque 2)
Quais afirmações descrevem corretamente o comando `terraform fmt`? Escolha duas.
A) Reescreve os arquivos de configuração no estilo canônico da linguagem
B) Pode ser executado antes de `terraform init`, em um diretório novo
C) Corrige referências a variáveis que não foram declaradas no código
D) Permite definir em um arquivo de opções o tamanho da indentação
E) Reordena os blocos dos recursos de acordo com as dependências

## 55 (marque 1)
Segundo o guia de estilo do Terraform, como devem ficar argumentos simples escritos em linhas consecutivas dentro de um bloco?
A) Com uma tabulação por nível e os sinais de igual alinhados
B) Com dois espaços por nível e os sinais de igual alinhados
C) Com dois espaços por nível e nenhum espaço em volta do igual
D) Com quatro espaços por nível e um só espaço antes do igual

## 56 (marque 1)
A área de segurança publica imagens de máquina fora do Terraform. A sua configuração deve usar sempre a imagem aprovada mais recente, sem gerenciar a imagem em si. O que declarar?
A) Um bloco `output` com o ID da imagem publicada
B) Um bloco `resource` com os mesmos filtros da imagem
C) Um bloco `data` que consulte a imagem com filtros
D) Um bloco `import` apontando para o ID da imagem

## 57 (marque 1)
O plano mostra `data.aws_subnets.app will be read during apply`. O bloco filtra as sub-redes pelo ID de uma VPC criada na mesma configuração, ainda inexistente. Por que a leitura foi adiada?
A) Porque blocos `data` não podem referenciar recursos gerenciados
B) Porque o plano foi executado com o estado bloqueado por outra pessoa
C) Porque fontes de dados são sempre lidas durante a fase de apply
D) Porque o argumento do filtro só será conhecido após criar a VPC

## 58 (marque 1)
Um arquivo declara `resource "aws_s3_bucket" "logs"` duas vezes, com nomes de bucket diferentes. O que o Terraform fará?
A) Retornará erro, pois tipo e nome local devem ser únicos no módulo
B) Criará os dois buckets, pois o que os identifica é o argumento `bucket`
C) Criará um bucket com os argumentos dos dois blocos combinados
D) Usará apenas o último bloco, que sobrescreve os argumentos do primeiro

## 59 (marque 1)
Três filas são criadas com `count = length(var.filas)` a partir da lista `["a", "b", "c"]`. Ao remover `b`, o plano também recria a fila `c`. Qual mudança no código evita esse efeito em futuras remoções?
A) Usar `for_each = var.filas`, com a lista passada diretamente
B) Usar `depends_on` entre as filas, na ordem em que aparecem
C) Usar `count = length(sort(var.filas))`, com a lista ordenada
D) Usar `for_each = toset(var.filas)`, com o nome como chave

## 60 (marque 2)
Quais valores podem ser atribuídos diretamente a `for_each` em um bloco `resource`? Escolha duas.
A) Um conjunto de strings, como `toset(["dev", "prod"])`
B) Uma lista de strings, como `["dev", "prod"]`
C) Um valor sensível vindo de `sensitive = true`
D) Um número inteiro com a quantidade de instâncias
E) Um mapa com chaves conhecidas durante o plano

## 61 (marque 1)
Um bastion deve existir apenas quando a variável booleana `criar_bastion` for verdadeira. Qual argumento no bloco do recurso atende?
A) `count = var.criar_bastion ? 1 : 0`
B) `count = var.criar_bastion`
C) `enabled = var.criar_bastion`
D) `depends_on = [var.criar_bastion]`

## 62 (marque 1)
Um grupo de autoescalonamento tem a capacidade desejada alterada ao longo do dia pela própria nuvem. A cada `terraform apply`, o valor volta ao que está no código. Como manter o recurso gerenciado sem brigar com o escalonamento?
A) Trocar o bloco `resource` do grupo por um bloco `data`
B) Definir `lifecycle { prevent_destroy = true }` no grupo
C) Executar todo apply com a opção `-refresh=false`
D) Listar `desired_capacity` em `lifecycle { ignore_changes = [...] }`

## 63 (marque 1)
A troca de um certificado causa indisponibilidade, porque o Terraform remove o antigo antes de criar o novo. O nome é gerado com sufixo aleatório, então os dois podem coexistir. O que adicionar ao recurso?
A) `depends_on = [aws_acm_certificate.antigo]`
B) `lifecycle { ignore_changes = all }`
C) `lifecycle { prevent_destroy = true }`
D) `lifecycle { create_before_destroy = true }`

## 64 (marque 1)
Uma máquina virtual deve ser recriada sempre que um recurso `terraform_data.versao_app`, da mesma configuração, for alterado, embora nenhum argumento dela mude. Como expressar isso?
A) Com `replace_triggered_by` no bloco `lifecycle` da máquina
B) Com `ignore_changes` listando o recurso na máquina
C) Com `depends_on` apontando para o recurso na máquina
D) Com `create_before_destroy` no bloco `lifecycle` da máquina

## 65 (marque 1)
A configuração contém `data "aws_vpc" "principal"`. Qual expressão obtém o ID dessa VPC em um recurso?
A) `var.aws_vpc.principal.id`
B) `data.principal.aws_vpc.id`
C) `aws_vpc.principal.id`
D) `data.aws_vpc.principal.id`

## 66 (marque 1)
O recurso `aws_instance.web` usa `count = 3`. Um output precisa devolver a lista com os IDs das três instâncias. Qual expressão usar?
A) `aws_instance.web.ids`
B) `aws_instance.web[count.index].id`
C) `aws_instance.web[*].id`
D) `aws_instance.web[0].id`

## 67 (marque 1)
O recurso `aws_instance.srv` foi criado com `for_each` sobre um mapa. O output `aws_instance.srv[*].id` não devolve a lista de IDs esperada. Qual expressão corrige?
A) `[for s in aws_instance.srv : s.id]`
B) `aws_instance.srv[count.index].id`
C) `aws_instance.srv[each.key].id`
D) `tolist(aws_instance.srv).id`

## 68 (marque 1)
Um recurso `aws_instance.srv` usa `for_each = { api = "t3.small", web = "t3.micro" }`. Como referenciar o IP privado apenas da instância `api`?
A) `aws_instance.api.private_ip`
B) `aws_instance.srv.api.private_ip[0]`
C) `aws_instance.srv["api"].private_ip`
D) `aws_instance.srv[0].private_ip`

## 69 (marque 1)
Um módulo lê um modelo de script que fica na pasta do próprio módulo. Quando chamado por outra configuração, `templatefile("init.tftpl", {})` não encontra o arquivo. Qual caminho usar?
A) `"${path.cwd}/init.tftpl"`
B) `"${path.root}/init.tftpl"`
C) `"${path.module}/init.tftpl"`
D) `"${terraform.workspace}/init.tftpl"`

## 70 (marque 1)
A variável `regiao` tem valores diferentes em `terraform.tfvars`, em `prod.auto.tfvars`, em `TF_VAR_regiao` e na opção `-var` da linha de comando. Qual valor o Terraform usa?
A) O informado com `-var` na linha de comando
B) O definido em `prod.auto.tfvars`
C) O definido no arquivo `terraform.tfvars`
D) O exportado na variável `TF_VAR_regiao`

## 71 (marque 1)
Um pipeline exporta `TF_VAR_ambiente=homolog`, mas o plano usa `dev`. O repositório tem um `terraform.tfvars` com `ambiente = "dev"`. Qual é a causa?
A) O valor de `TF_VAR_` só é lido durante `terraform init`
B) O nome da variável de ambiente precisa ficar em maiúsculas
C) O prefixo correto é `TERRAFORM_VAR_`, e não `TF_VAR_`
D) O `terraform.tfvars` prevalece sobre variáveis de ambiente

## 72 (marque 1)
Um projeto tem os arquivos `terraform.tfvars` e `prod.tfvars`. Ao rodar `terraform plan` sem opções, os valores de `prod.tfvars` não são usados. Como carregá-los nessa execução?
A) Executar antes `terraform workspace select prod`
B) Executar antes `terraform init prod.tfvars`
C) Informar `-var-file=prod.tfvars` no comando
D) Informar `-var=prod.tfvars` no comando

## 73 (marque 1)
Uma variável sem `default` não recebeu valor em nenhuma fonte. O que acontece em `terraform plan -input=false`?
A) O comando assume `null` e segue com o planejamento
B) O comando assume o valor vazio do tipo declarado
C) O comando falha, informando que a variável não tem valor
D) O comando pede que o valor seja digitado no terminal

## 74 (marque 1)
A variável `zonas` é do tipo `list(string)`. Um pipeline em Bash quer defini-la por variável de ambiente, com dois valores. Qual comando está correto?
A) `export TF_VAR_zonas='tolist(a, b)'`
B) `export TF_VAR_zonas='["a", "b"]'`
C) `export TF_VAR_LIST_zonas='a b'`
D) `export TF_VAR_zonas[0]=a TF_VAR_zonas[1]=b`

## 75 (marque 1)
A expressão `"${var.projeto}-${var.ambiente}"` aparece em quinze recursos. A equipe quer defini-la uma vez, sem permitir que quem executa altere o resultado diretamente. O que usar?
A) Um output `prefixo`, referenciado como `output.prefixo`
B) Uma variável `prefixo` cujo `default` contenha a expressão
C) Um valor em `locals`, referenciado como `locals.prefixo`
D) Um valor em `locals`, referenciado como `local.prefixo`

## 76 (marque 1)
Um script de shell precisa do endereço do balanceador, publicado no output `url`, como texto puro e sem aspas. Qual comando usar?
A) `terraform output url`
B) `terraform output -raw url`
C) `terraform show -raw url`
D) `terraform output -json url`

## 77 (marque 1)
Você adicionou um bloco `output` a uma infraestrutura já aplicada e rodou `terraform output`, mas o novo valor não aparece. O que falta?
A) Marcar o output com `sensitive = false`, para torná-lo visível
B) Rodar `terraform apply`, para gravar o output no estado
C) Rodar `terraform init`, para registrar o output no diretório
D) Rodar `terraform validate`, para liberar a leitura do output

## 78 (marque 2)
Um valor é informado para `tamanhoo`, variável que não foi declarada no módulo raiz. O que ocorre conforme a origem do valor? Escolha duas.
A) Com `-var` na linha de comando, a execução termina com erro
B) Com `TF_VAR_tamanhoo` no ambiente, o valor é ignorado sem aviso
C) Com `TF_VAR_tamanhoo` no ambiente, a execução termina com erro
D) Com `terraform.tfvars`, a variável é criada automaticamente
E) Com `-var` na linha de comando, o valor é ignorado sem aviso

## 79 (marque 1)
Uma variável do tipo objeto deve aceitar `{ nome = "web" }` e assumir porta 80 quando o atributo `porta` não for informado. Qual declaração de tipo atende?
A) `object({ nome = string, porta = default(number, 80) })`
B) `map(object({ nome = string, porta = 80 }))`
C) `object({ nome = string, porta = optional(number, 80) })`
D) `object({ nome = string, porta = number })`

## 80 (marque 2)
Quais afirmações sobre os tipos `list(string)` e `set(string)` estão corretas? Escolha duas.
A) Os dois podem ser usados em `for_each` sem conversão
B) Converter lista em conjunto elimina os valores repetidos
C) Somente a lista mantém a ordem e permite acesso por índice
D) Os dois identificam cada elemento por uma chave de texto
E) Somente o conjunto pode ter elementos de tipos diferentes

## 81 (marque 1)
Uma variável deve receber, em um único valor, o nome (texto), o número de réplicas (número) e se há backup (booleano), com cada tipo conferido. Qual restrição usar?
A) `object({ nome = string, replicas = number, backup = bool })`
B) `list(any)` com os três valores em uma ordem combinada
C) `map(string)` com as chaves `nome`, `replicas` e `backup`
D) `set(object({ nome = string }))` com três elementos

## 82 (marque 1)
Uma equipe quer criar vários bancos com `for_each`, informando para cada um o motor e o tamanho, e referir-se a eles pelo nome. Qual tipo de variável se encaixa sem conversões?
A) `map(string)` com motor e tamanho na mesma string
B) `list(object({ motor = string, tamanho = number }))`
C) `object({ motor = string, tamanho = number })`
D) `map(object({ motor = string, tamanho = number }))`

## 83 (marque 1)
Um grupo de segurança precisa de um bloco aninhado `ingress` para cada porta da lista `var.portas`, que varia por ambiente. Como gerar esses blocos dentro de um único recurso?
A) Com `ingress = join(",", var.portas)` como argumento do recurso
B) Com `for_each = toset(var.portas)` no próprio bloco `resource`
C) Com um bloco `dynamic "ingress"` e `for_each = var.portas`
D) Com `count = length(var.portas)` dentro do bloco `ingress`

## 84 (marque 1)
Avalie `merge({ dono = "ti", env = "dev" }, { env = "prod" })`. Qual é o resultado?
A) Erro por chave duplicada
B) `{ env = "prod" }`
C) `{ dono = "ti", env = "prod" }`
D) `{ dono = "ti", env = "dev" }`

## 85 (marque 1)
A variável `usuarios` é um mapa de objetos com o atributo booleano `ativo`. É preciso um novo mapa só com os usuários ativos, mantendo as chaves. Qual expressão usar?
A) `{ for k, u in var.usuarios : k => u if u.ativo }`
B) `[ for k, u in var.usuarios : u if u.ativo ]`
C) `{ if u.ativo : for k, u in var.usuarios => k }`
D) `{ for k, u in var.usuarios : k => u.ativo }`

## 86 (marque 1)
Uma variável traz redes, e cada rede contém uma lista de sub-redes. O recurso de sub-rede precisa de uma única sequência com todas elas. Qual função transforma a lista de listas em uma lista simples?
A) `flatten`
B) `compact`
C) `zipmap`
D) `distinct`

## 87 (marque 1)
Qual é o resultado de `cidrsubnet("10.0.0.0/16", 8, 2)`?
A) `10.0.2.0/24`
B) `10.0.0.0/18`
C) `10.0.1.0/24`
D) `10.2.0.0/16`

## 88 (marque 1)
Um script de inicialização fica em um arquivo separado e precisa receber o nome do banco, calculado na configuração. Qual função lê o arquivo e substitui os marcadores pelos valores?
A) `templatefile(caminho, variaveis)`
B) `filebase64(caminho)`
C) `file(caminho)`
D) `format(caminho, variaveis)`

## 89 (marque 1)
Antes de colocar uma expressão complexa em um recurso, uma engenheira quer testá-la interativamente, usando as variáveis e o estado da configuração, sem alterar nada. Qual comando usar?
A) `terraform console`
B) `terraform get`
C) `terraform validate`
D) `terraform output`

## 90 (marque 1)
Um arquivo YAML é decodificado, e o atributo `rede.porta` às vezes não existe. A expressão deve devolver 443 nesse caso, em vez de gerar erro. Qual função usar?
A) `lookup(local.cfg.rede.porta, 443)`
B) `coalesce(local.cfg.rede.porta, 443)`
C) `can(local.cfg.rede.porta, 443)`
D) `try(local.cfg.rede.porta, 443)`

## 91 (marque 1)
Dez servidores criados com `count` devem ser distribuídos em rodízio por três zonas da lista `var.zonas`. Qual expressão funciona para todos os índices?
A) `element(var.zonas, count.index)`
B) `var.zonas[count.index]`
C) `slice(var.zonas, 0, count.index)`
D) `lookup(var.zonas, count.index)`

## 92 (marque 1)
Uma equipe quer uma função de texto que não existe na linguagem do Terraform. Qual afirmação sobre as opções é correta?
A) Funções próprias podem ser importadas de um script Python com `file`
B) Funções próprias podem ser escritas em HCL, com um bloco `function`
C) Funções próprias podem ser criadas em um módulo, usando `output`
D) Funções próprias podem vir de um provedor, desde a versão 1.8

## 93 (marque 1)
Um recurso tem a tag `atualizado_em = timestamp()`. Todo `terraform plan` propõe uma alteração, mesmo sem mudança no código. Qual é a causa?
A) A função devolve a hora no fuso local, então o valor muda conforme a máquina
B) A função devolve a hora corrente a cada execução, então o valor sempre difere
C) A função só pode ser usada em `locals`, e fora dali o valor nunca é gravado
D) A função torna o valor sensível, então o Terraform não consegue compará-lo

## 94 (marque 1)
Uma política de acesso em JSON precisa incluir o ARN de um bucket criado na mesma configuração. A equipe quer evitar erros de aspas e vírgulas. Qual abordagem usar?
A) Escrever a política como texto JSON e lê-la com `jsondecode`
B) Escrever a política como objeto HCL e convertê-la com `jsonencode`
C) Escrever a política como objeto HCL e convertê-la com `tostring`
D) Escrever a política em um arquivo JSON e lê-la com `file`

## 95 (marque 1)
Uma máquina deve ser criada depois da sub-rede declarada na mesma configuração. Qual é a forma recomendada de estabelecer essa dependência?
A) Usar `lifecycle { create_before_destroy = true }` na sub-rede
B) Usar `depends_on = [aws_subnet.app]` além da referência ao ID
C) Usar `subnet_id = aws_subnet.app.id` no bloco da máquina
D) Usar `subnet_id = "subnet-0abc"` e declarar a máquina abaixo

## 96 (marque 1)
Uma aplicação na máquina virtual usa, ao iniciar, uma política de permissões criada na mesma configuração. Nenhum argumento da máquina referencia essa política, e às vezes ela é criada tarde demais. O que fazer?
A) Declarar `depends_on` na política, apontando para a máquina
B) Executar o apply com `-parallelism=1`, para criar um item por vez
C) Declarar `depends_on` na máquina, apontando para a política
D) Colocar o bloco da política antes do bloco da máquina no arquivo

## 97 (marque 1)
Dois grupos de segurança têm regras embutidas que referenciam o ID um do outro, e o Terraform retorna `Error: Cycle`. Como resolver mantendo as duas regras?
A) Executar o apply com `-target` em um grupo e depois no outro
B) Adicionar `depends_on` nos dois grupos, cada um apontando para o outro
C) Trocar as referências por `create_before_destroy` nos dois grupos
D) Mover as regras para recursos separados, que dependam dos dois grupos

## 98 (marque 1)
Uma variável de texto deve aceitar apenas um bloco CIDR válido e, caso contrário, exibir uma mensagem clara antes do plano. Qual condição usar no bloco `validation`?
A) `can(cidrhost(var.rede, 0))`
B) `try(cidrhost(var.rede, 0))`
C) `cidrhost(var.rede, 0) != null`
D) `length(var.rede) > 0`

## 99 (marque 1)
A validação da variável `max` precisa conferir se ela é maior que a variável `min`, do mesmo módulo. Em uma versão atual, como a 1.12, isso é possível em `validation`?
A) Sim, mas só se as duas variáveis estiverem no mesmo arquivo `.tf`
B) Não, comparações entre variáveis exigem um bloco `check`
C) Não, a condição só pode referenciar a própria variável validada
D) Sim, a condição pode referenciar outros objetos do mesmo módulo

## 100 (marque 1)
Antes de criar uma máquina, o Terraform deve confirmar que a imagem obtida por uma fonte de dados tem arquitetura `arm64` e interromper a operação se não tiver. O que declarar no recurso da máquina?
A) Um bloco `precondition` dentro de `lifecycle`
B) Um bloco `validation` dentro do recurso
C) Um bloco `postcondition` dentro de `lifecycle`
D) Um bloco `check` com `assert` no módulo

## 101 (marque 2)
Após criar uma instância, é preciso garantir que ela recebeu um DNS público; se não recebeu, os recursos dependentes não devem prosseguir. Quais elementos compõem a solução? Escolha duas.
A) Um bloco `precondition` no `lifecycle` da instância
B) O objeto `self`, como em `self.public_dns != ""`
C) Um bloco `postcondition` no `lifecycle` da instância
D) Um bloco `check` com `assert` sobre o DNS público
E) O objeto `each`, como em `each.public_dns != ""`

## 102 (marque 1)
Ao fim de cada apply, a equipe quer testar se o site responde com código 200. Uma falha deve ser informada, mas sem fazer a execução terminar em erro. Qual recurso da linguagem usar?
A) Um bloco `postcondition` no recurso do balanceador
B) Um bloco `check` com fonte de dados `http` e `assert`
C) Um bloco `validation` na variável com o endereço
D) Um output com `precondition` sobre o endereço

## 103 (marque 2)
Uma variável com a senha do banco foi marcada com `sensitive = true` e é usada em um argumento comum de um recurso. O que isso garante e o que não garante? Escolha duas.
A) O valor deixa de ser enviado ao provedor de nuvem
B) O valor é ocultado na saída de `plan` e `apply`
C) O valor continua gravado em texto claro no estado
D) O valor é criptografado antes de ir para o estado
E) O valor é descartado do estado ao fim do apply

## 104 (marque 1)
O output `token` está marcado com `sensitive = true`. O pipeline registra em log a saída de `terraform output -json`. Qual é o risco?
A) O token é removido do estado após a leitura e se perde
B) Nenhum, pois outputs sensíveis são omitidos do resultado em JSON
C) O token aparece em texto claro, pois `-json` não oculta valores
D) Nenhum, pois o token é substituído por `<sensitive>` no resultado

## 105 (marque 1)
Um token temporário é passado por variável só para configurar um provedor, em Terraform 1.12. Ele não pode ficar no estado nem no arquivo de plano. Como declarar a variável?
A) Com `default = ""`
B) Com `sensitive = true`
C) Com `nullable = false`
D) Com `ephemeral = true`

## 106 (marque 1)
Um banco usa o argumento write-only `password_wo`, alimentado por um recurso efêmero, e `password_wo_version = 1`. A senha de origem mudou, mas o plano não mostra diferença. Como enviar a nova senha?
A) Marcar `password_wo` com `sensitive = true` e aplicar
B) Executar `terraform init -upgrade` e aplicar novamente
C) Executar `terraform apply -refresh-only` e confirmar
D) Aumentar `password_wo_version` para 2 e aplicar

## 107 (marque 2)
Em quais lugares um valor efêmero, como `ephemeral.vault_kv_secret_v2.db.data`, pode ser referenciado? Escolha duas.
A) Em um argumento de configuração de um bloco `provider`
B) Em um argumento `count` de um bloco de recurso
C) Em um argumento write-only de um recurso
D) Em um output comum do módulo raiz
E) Em um argumento comum de um recurso gerenciado

## 108 (marque 1)
Uma configuração lê uma senha do Vault com um bloco `data` do provedor `vault`. A auditoria encontrou a senha no arquivo de estado. Qual mudança mantém o Vault como origem e elimina a gravação?
A) Manter o bloco `data` e mover o estado para um backend com bloqueio
B) Ler com um bloco `resource` do provedor e usar `ignore_changes = all`
C) Manter o bloco `data` e marcar com `sensitive = true` cada output
D) Ler com um bloco `ephemeral` do provedor e usar argumento write-only

## 109 (marque 1)
Uma empresa quer que cada execução do Terraform use credenciais de nuvem próprias, de curta duração, em vez de uma chave fixa compartilhada. Como o Vault ajuda nisso?
A) Substituindo o backend e armazenando o estado sem a chave
B) Criptografando os arquivos `.tf` que contêm a chave da nuvem
C) Gerando credenciais dinâmicas com prazo, lidas pelo provedor `vault`
D) Guardando a chave fixa e copiando-a para o `terraform.tfvars`

## 110 (marque 1)
Um plano salvo contém credenciais dinâmicas lidas do Vault por uma fonte de dados. Aplicado no dia seguinte, ele falha com acesso negado na nuvem. Qual é a causa mais provável?
A) As credenciais foram apagadas do Vault pelo `terraform plan`
B) O arquivo de plano omite dados lidos de fontes externas
C) As credenciais expiraram entre o plano e o apply
D) O apply de um plano salvo não aceita o provedor `vault`

## 111 (marque 1)
O módulo de rede fica na pasta `modules/rede`, dentro do mesmo repositório da configuração raiz. Qual valor de `source` faz o Terraform tratá-lo como módulo local?
A) `source = "./modules/rede"`
B) `source = "infra/modules/rede"`
C) `source = path.modules.rede`
D) `source = "local::modules/rede"`

## 112 (marque 1)
Uma equipe quer usar um módulo do Terraform Registry público. Qual formato de endereço deve ir no argumento `source`?
A) `terraform-<PROVEDOR>-<NOME>`
B) `<PROVEDOR>/<NAMESPACE>/<NOME>`
C) `<NAMESPACE>/<NOME>/<PROVEDOR>`
D) `registry::<NAMESPACE>/<NOME>`

## 113 (marque 1)
A empresa Acme publicou o módulo `vpc` para AWS no registro privado da organização `acme` no HCP Terraform. Que endereço a configuração deve usar em `source`?
A) `app.terraform.io/acme/aws/vpc`
B) `app.terraform.io/acme/vpc/aws`
C) `private::acme/vpc/aws`
D) `acme/vpc/aws`

## 114 (marque 1)
Um módulo é lido de um repositório Git com `source = "git::https://exemplo.com/vpc.git"`. O time acrescentou `version = "1.2.0"` ao bloco e o `terraform init` falhou. Como fixar a versão 1.2.0?
A) Trocar `version` por `?ref=v1.2.0` no fim do endereço em `source`
B) Mover `version` para `required_providers`, no bloco `terraform`
C) Manter `version` e acrescentar o prefixo `v`, como em `"v1.2.0"`
D) Trocar `version` por `tag = "v1.2.0"` dentro do bloco `module`

## 115 (marque 1)
O repositório Git `infra.git` guarda vários módulos, e a configuração precisa só do que está na pasta `modules/fila`, na tag `v2.0.0`. Qual endereço está correto?
A) `git::https://exemplo.com/infra.git?path=modules/fila&ref=v2.0.0`
B) `git::https://exemplo.com/infra.git/modules/fila?tag=v2.0.0`
C) `git::https://exemplo.com/infra.git//modules/fila?ref=v2.0.0`
D) `git::https://exemplo.com/infra.git?ref=v2.0.0//modules/fila`

## 116 (marque 1)
Um desenvolvedor acrescentou à configuração, já inicializada, um bloco `module` que aponta para o registro público. O `terraform plan` avisa que o módulo não está instalado. Qual é o próximo passo?
A) Apagar o estado e rodar `terraform apply` outra vez
B) Rodar `terraform plan -refresh-only` para sincronizar a pasta
C) Rodar `terraform validate` para registrar o módulo novo
D) Rodar `terraform init` para baixar o módulo novo

## 117 (marque 1)
Além do `terraform init`, qual comando baixa os módulos declarados na configuração sem inicializar o backend nem instalar provedores?
A) `terraform get`
B) `terraform providers mirror`
C) `terraform modules`
D) `terraform state pull`

## 118 (marque 1)
Um bloco `module` do registro usa `version = "~> 3.4.0"`. As versões publicadas são 3.4.0, 3.4.7, 3.5.1 e 4.0.0. Em uma pasta recém-clonada, qual será instalada pelo `terraform init`?
A) 3.4.7
B) 3.5.1
C) 3.4.0
D) 4.0.0

## 119 (marque 1)
Um bloco `module` aponta para o registro público e não define `version`. Qual é o risco dessa escolha?
A) O Terraform instala sempre a primeira versão publicada do módulo
B) O `terraform init` falha, porque `version` é obrigatório nesse caso
C) Uma nova inicialização pode trazer uma versão mais nova e incompatível
D) O módulo é baixado outra vez a cada `terraform plan` executado

## 120 (marque 1)
A restrição de um módulo do registro é `version = "~> 2.1"`, e a versão 2.1.0 já está instalada na pasta. Saiu a 2.3.0, e o time quer passar a usá-la. O que fazer?
A) Rodar `terraform apply -replace=module`
B) Rodar `terraform init -reconfigure`
C) Rodar `terraform init` sem opções
D) Rodar `terraform init -upgrade`

## 121 (marque 1)
A configuração raiz declara `variable "regiao"`. Dentro de um módulo filho, um recurso usa `var.regiao`, mas o módulo não declara essa variável. O que acontece?
A) O módulo filho recebe `null` e o recurso usa o padrão do provedor
B) O módulo filho usa o valor da raiz, porque variáveis são herdadas
C) O Terraform pede o valor no terminal, uma vez para cada módulo
D) O Terraform acusa erro de variável não declarada no módulo filho

## 122 (marque 1)
O módulo `rede` cria `aws_subnet.privada`. A configuração raiz precisa do ID dessa sub-rede para criar uma instância. Como obter o valor?
A) Declarar um `local` no módulo e ler `module.rede.local.<NOME>`
B) Ler `module.rede.aws_subnet.privada.id` diretamente na raiz
C) Declarar uma `variable` na raiz com o nome do recurso do módulo
D) Declarar um `output` no módulo e ler `module.rede.<OUTPUT>` na raiz

## 123 (marque 1)
Um módulo é chamado com `for_each = toset(["dev", "prod"])` e tem o output `url`. Como a raiz lê a URL do ambiente de produção?
A) `module.site["prod"].url`
B) `module.prod.url`
C) `module.site.url["prod"]`
D) `module.site[1].url`

## 124 (marque 1)
O módulo `servidor` é chamado com `count = 3` e expõe o output `ip`. Qual expressão devolve a lista com os três endereços?
A) `values(module.servidor).ip`
B) `module.servidor[*].ip`
C) `module.servidor[0].ip`
D) `module.servidor.*.outputs.ip`

## 125 (marque 1)
Um módulo declara `variable "cidr" { type = string }`, sem valor padrão. A raiz chama o módulo sem informar `cidr`. Qual é o resultado?
A) Leitura do valor em `terraform.tfvars`, na pasta do módulo
B) Pergunta no terminal pedindo o valor de `cidr` do módulo
C) Erro dizendo que falta o argumento obrigatório `cidr`
D) Uso de um texto vazio, padrão do tipo `string`

## 126 (marque 1)
A raiz define o provedor AWS padrão em `us-east-1` e outro com `alias = "sp"` em `sa-east-1`. Todos os recursos do módulo `backup` devem nascer em `sa-east-1`. O módulo não declara aliases. O que escrever na chamada?
A) `providers = { aws = aws.sp }`
B) `provider = aws.sp`
C) `providers = { aws.sp = aws }`
D) `alias = "sp"`

## 127 (marque 1)
Um módulo reutilizável cria uma conexão entre duas regiões e precisa receber de quem o chama duas configurações do provedor AWS, `aws.origem` e `aws.destino`. Onde o módulo declara essa exigência?
A) Em `depends_on`, com a lista dos provedores necessários
B) Em dois blocos `provider "aws"` com `alias`, dentro do módulo
C) Em duas variáveis de entrada do tipo `provider`
D) Em `configuration_aliases`, dentro de `required_providers`

## 128 (marque 2)
Um módulo antigo tem um bloco `provider "aws"` com alias dentro dele. Ao acrescentar `for_each` à chamada, o Terraform recusa a configuração. Quais mudanças resolvem o problema? Escolha duas.
A) Entregar a configuração com alias pelo mapa `providers`
B) Tirar o bloco `provider` do módulo e configurá-lo na raiz
C) Rodar `terraform init -upgrade` para renovar o provedor
D) Trocar o alias do bloco `provider` que está no módulo
E) Trocar `for_each` por `count`, que aceita esse tipo de módulo

## 129 (marque 1)
O módulo `app` só funciona depois que as permissões criadas por `aws_iam_role_policy.app`, na raiz, existirem. Nenhum valor desse recurso é passado ao módulo. Como garantir a ordem?
A) Declarar o bloco `module` depois do recurso, no mesmo arquivo
B) Usar `depends_on = [aws_iam_role_policy.app]` no bloco `module`
C) Usar `lifecycle { create_before_destroy = true }` no módulo
D) Rodar `terraform apply -parallelism=1` nessa configuração

## 130 (marque 2)
A raiz chama os módulos `rede` e `banco`. O módulo `banco` precisa dos IDs das sub-redes criadas por `rede`. Quais passos fazem a ligação entre eles? Escolha duas.
A) Declarar o output `subnet_ids` no módulo `rede`
B) Na raiz, passar `module.rede.subnet_ids` a uma variável do `banco`
C) Na raiz, copiar os IDs das sub-redes para `terraform.tfvars`
D) No `banco`, ler `module.rede.subnet_ids` diretamente
E) No `banco`, chamar `rede` de novo para obter as sub-redes

## 131 (marque 1)
Uma equipe tem módulos que chamam módulos, em cinco níveis, e sofre para reaproveitar partes. Que organização a documentação da HashiCorp recomenda?
A) Um único módulo com todos os recursos e variáveis para ligar partes
B) Árvore plana, com a raiz compondo módulos filhos independentes
C) Cinco níveis, mas com `depends_on` declarado em cada chamada
D) Um módulo para cada recurso, sempre com o mesmo nome do recurso

## 132 (marque 2)
O módulo `cluster` cria a própria VPC. Agora ele será usado também em contas que já têm VPC. Quais mudanças seguem o princípio de inversão de dependência? Escolha duas.
A) Manter uma cópia do módulo com VPC e outra cópia sem VPC
B) Verificar no módulo se a VPC existe e criá-la caso não exista
C) Fixar no módulo os IDs das VPCs que já existem em cada conta
D) Na raiz, obter esses IDs de outro módulo ou de um data source
E) Receber o ID da VPC e das sub-redes como variáveis do módulo

## 133 (marque 1)
Na estrutura padrão de módulos, quais arquivos compõem o módulo mínimo recomendado, além do `README.md`?
A) `module.tf`, `inputs.tf` e `exports.tf`
B) `main.tf`, `variables.tf` e `outputs.tf`
C) `main.tf`, `backend.tf` e `terraform.tfvars`
D) `main.tf`, `providers.tf` e `terraform.tfstate`

## 134 (marque 2)
Uma empresa vai publicar no Terraform Registry público um módulo que cria filas na AWS. Quais requisitos o repositório precisa cumprir? Escolha duas.
A) Declarar um bloco `provider` com a região usada nos testes
B) Ter ao menos uma tag de versão semântica, como `v1.0.0`
C) Incluir o `terraform.tfstate` de uma aplicação de exemplo
D) Ser público no GitHub, com nome como `terraform-aws-filas`
E) Trazer um arquivo `versions.json` com a lista de versões

## 135 (marque 1)
Uma equipe confia no `.terraform.lock.hcl` para que todos usem a mesma versão de um módulo do registro, declarado com `>= 2.0`. Por que isso não funciona?
A) O arquivo só registra módulos vindos de um repositório Git
B) O arquivo registra só versões de provedores, não as de módulos
C) O arquivo só passa a valer depois de `terraform providers lock`
D) O arquivo é local e não pode ir para o controle de versão

## 136 (marque 1)
No Terraform 1.12, alguém escreveu `source = "git::https://exemplo.com/vpc.git?ref=${var.versao}"` em um bloco `module`, e o `terraform init` falhou. Por quê?
A) `source` com `git::` exige também o argumento `version`
B) `source` precisa ser um texto literal, sem expressões
C) `ref` aceita só hash de commit, e não um nome de versão
D) `var.versao` precisa ser marcada com `sensitive = true`

## 137 (marque 1)
O que é o módulo raiz (root module) em uma configuração do Terraform?
A) O módulo do registro público do qual os demais são derivados
B) A pasta `modules`, onde ficam guardados todos os módulos locais
C) O primeiro módulo declarado com um bloco `module` nos arquivos
D) O conjunto de arquivos `.tf` da pasta em que o Terraform é executado

## 138 (marque 1)
Um módulo guardado em `./modules/web` já está instalado. Um colega altera um recurso dentro dessa pasta. O que é preciso para o próximo `terraform plan` considerar a alteração?
A) Apagar a pasta `.terraform` e inicializar tudo novamente
B) Nada: o Terraform lê a pasta do módulo local diretamente
C) Aumentar o valor de `version` no bloco `module` da raiz
D) Rodar `terraform init -upgrade` para copiar a pasta outra vez

## 139 (marque 1)
O módulo `banco` tem um output `senha` marcado com `sensitive = true`. A raiz declara `output "senha" { value = module.banco.senha }`, e o plano falha. O que falta?
A) Marcar também o output da raiz com `sensitive = true`
B) Trocar a referência por `module.banco.outputs.senha`
C) Retirar `sensitive` do output declarado dentro do módulo
D) Declarar a senha como `local` antes de usá-la no output

## 140 (marque 2)
Uma empresa mantém o mesmo conjunto de VPC, sub-redes e rotas copiado em doze configurações. Que ganhos ela terá ao transformá-lo em um módulo versionado? Escolha duas.
A) Corrigir o padrão em um lugar e distribuí-lo por versões
B) Esconder detalhes atrás de poucas variáveis e outputs
C) Dispensar o arquivo de estado nas configurações que o usam
D) Usar o mesmo código em qualquer nuvem sem reescrevê-lo
E) Aplicar a mudança nas doze configurações sem novo `apply`

## 141 (marque 1)
Uma equipe declarou `locals { prefixo = "loja" }` na raiz e quer usar o prefixo nos nomes criados por um módulo filho. Qual é o caminho correto?
A) Usar `local.prefixo` nos recursos do módulo filho, sem mais nada
B) Usar `parent.local.prefixo` nos recursos que ficam no módulo filho
C) Criar uma variável no módulo e passar `local.prefixo` na chamada
D) Marcar o valor da raiz com `export = true` para que ele seja herdado

## 142 (marque 1)
O módulo `plataforma` chama internamente o módulo `rede`, que tem o output `vpc_id`. A raiz chama só `plataforma` e precisa desse ID. O que fazer?
A) Repassar o valor em um output de `plataforma` e lê-lo na raiz
B) Marcar o output de `rede` com `global = true` para expô-lo
C) Ler `module.plataforma.module.rede.vpc_id` nos arquivos da raiz
D) Ler `module.rede.vpc_id` na raiz, já que os nomes são globais

## 143 (marque 1)
Um módulo no GitHub público está em `github.com/acme/terraform-aws-fila`. Qual valor de `source` o Terraform reconhece como atalho para esse repositório, por HTTPS?
A) `acme/fila/aws`
B) `acme/terraform-aws-fila`
C) `github.com/acme/terraform-aws-fila`
D) `github::acme/terraform-aws-fila`

## 144 (marque 1)
Um módulo está em um repositório Git privado, acessado por SSH. Como o Terraform se autentica ao rodar `terraform init` na máquina do desenvolvedor?
A) Usa o token gravado pelo `terraform login` para o registro público
B) Usa as chaves SSH já configuradas para o Git naquela máquina
C) Usa as credenciais do provedor de nuvem declarado na raiz
D) Usa os argumentos `username` e `password` do bloco `module`

## 145 (marque 1)
Um módulo compactado em `vpc.zip` fica em um bucket S3 privado. Qual endereço permite usá-lo como `source`?
A) `s3::https://s3-sa-east-1.amazonaws.com/meu-bucket/vpc.zip`
B) `app.terraform.io/meu-bucket/vpc/aws`
C) `arn:aws:s3:::meu-bucket/vpc.zip`
D) `aws::meu-bucket/vpc.zip?region=sa-east-1`

## 146 (marque 1)
Uma equipe quer criar o mesmo módulo em três regiões da AWS usando `for_each`, com um provedor diferente em cada instância. No Terraform 1.12, qual é a alternativa correta?
A) Passar `providers = { aws = aws[each.key] }` no bloco com `for_each`
B) Escrever três blocos `module`, cada um com o próprio `providers`
C) Trocar `for_each` por `count` e escolher o provedor pelo índice
D) Declarar três blocos `provider` com alias dentro do módulo filho

## 147 (marque 1)
Um arquivo `terraform.tfvars` foi colocado na pasta de um módulo filho, com `tamanho = "grande"`. A raiz chama o módulo sem informar `tamanho`, que tem o padrão `"pequeno"`. Que valor é usado?
A) Nenhum: o Terraform pede o valor no terminal ao planejar
B) `"grande"`, pois o arquivo tem precedência sobre o padrão
C) `"pequeno"`, pois o arquivo `.tfvars` do filho é ignorado
D) Nenhum: o Terraform acusa conflito entre os dois valores

## 148 (marque 1)
Alguém removeu da configuração raiz o bloco `module "fila"`, que já tinha sido aplicado, e não fez mais nada. O que o próximo `terraform apply` vai propor?
A) Nada, porque recursos de módulos não são acompanhados
B) Manter os recursos e só retirá-los do arquivo de estado
C) Mover os recursos do módulo para o estado da raiz
D) Destruir todos os recursos que o módulo havia criado

## 149 (marque 1)
Um auditor pede a lista de todos os módulos declarados em uma configuração, com origem e versão, em formato legível por máquina. Qual comando atende?
A) `terraform modules -json`
B) `terraform providers`
C) `terraform get -json`
D) `terraform state list module`

## 150 (marque 1)
Um repositório de módulo tem a pasta `modules/interno`, sem arquivo README. Segundo a estrutura padrão, como quem usa o módulo deve interpretar isso?
A) É um módulo aninhado privado, acessível só com um token do registro
B) É um exemplo de uso, que o registro mostra na aba de exemplos
C) É um módulo aninhado inválido, que o `terraform init` recusa
D) É um módulo aninhado de uso interno, embora nada impeça chamá-lo

## 151 (marque 1)
Na pasta `examples` de um módulo que será publicado no registro, qual `source` os exemplos devem usar para chamar o módulo?
A) O caminho absoluto da pasta do módulo na máquina do autor
B) O endereço que um usuário externo usaria, como o do registro
C) Nenhum, porque os exemplos herdam o módulo da pasta superior
D) O caminho relativo `../../`, para testar o código da pasta atual

## 152 (marque 1)
Um módulo proposto contém só um `aws_s3_bucket` e repassa cada argumento por uma variável de mesmo nome. O que a documentação da HashiCorp sugere?
A) Dividir o módulo em dois, um para o bucket e outro para tags
B) Usar o recurso diretamente, pois o módulo não cria abstração
C) Acrescentar ao módulo um bloco `provider` para justificá-lo
D) Publicar o módulo, pois todo recurso deve ficar dentro de um

## 153 (marque 1)
Um módulo compartilhado funciona com o provedor AWS a partir da versão 5.40. Como declarar a versão em `required_providers` sem atrapalhar quem chama o módulo?
A) `version = "5.40.0"`, para que todos usem a mesma versão
B) Sem `version`, porque ela é herdada da configuração raiz
C) `version = "< 5.40.0"`, para evitar mudanças futuras
D) `version = ">= 5.40.0"`, só com o mínimo necessário

## 154 (marque 1)
Um módulo tem `variable "retencao" { default = 30 }`, sem outros argumentos. A raiz passa `retencao = null`. O módulo deveria usar 30 nesse caso, mas recebe `null`. Que ajuste resolve?
A) Acrescentar `nullable = false` à variável do módulo
B) Acrescentar `ephemeral = true` à variável do módulo
C) Trocar `null` por `""` na chamada feita pela raiz
D) Acrescentar `sensitive = true` à variável do módulo

## 155 (marque 1)
Várias configurações precisam localizar a mesma rede já existente, por regras de busca que mudam de tempos em tempos. Qual solução com módulos evita repetir essas regras?
A) Um módulo com o recurso da rede, chamado por cada configuração
B) Um módulo só com data sources, que devolve os IDs em outputs
C) Um módulo com `import`, que põe a rede no estado de cada equipe
D) Um módulo só com variáveis, preenchidas à mão com os IDs

## 156 (marque 2)
Um módulo do registro público deve aceitar qualquer versão 5.x a partir da 5.2, mas nunca a 6. Quais restrições em `version` atendem ao pedido? Escolha duas.
A) `!= 6.0.0, <= 5.2`
B) `>= 5.2, < 6.0`
C) `~> 5.2`
D) `~> 5.2.0`
E) `>= 5.2, != 6.0.0`

## 157 (marque 1)
No Terraform Registry, alguns módulos aparecem com o selo de parceiro (Partner). O que esse selo indica?
A) Que o módulo dispensa a definição de `version` na chamada
B) Que o módulo é pago e exige uma assinatura do HCP Terraform
C) Que o módulo é escrito e mantido pela equipe da própria HashiCorp
D) Que o módulo foi revisado pela HashiCorp quanto à compatibilidade

## 158 (marque 1)
Uma empresa usa o módulo `rede` duas vezes na mesma raiz, uma para `loja` e outra para `estoque`, com valores diferentes. Os dois blocos têm o mesmo `source`. O que é obrigatório?
A) Que cada bloco `module` use uma versão diferente do módulo
B) Que cada bloco `module` fique em um workspace separado
C) Que cada bloco `module` tenha um nome diferente na raiz
D) Que cada bloco `module` aponte para uma cópia própria da pasta

## 159 (marque 1)
Um módulo expõe um grupo de segurança, e quem o usa precisa do ID, do ARN e do nome. O autor quer evitar um output para cada atributo. O que ele pode fazer?
A) Expor o recurso com `export = all` no bloco do próprio recurso
B) Expor o recurso inteiro com `value = aws_security_group.app`
C) Expor o recurso com `for_each` aplicado ao bloco `output`
D) Expor o recurso com um `data` declarado na raiz para cada atributo

## 160 (marque 1)
O autor de um módulo quer recusar já no plano, com uma mensagem clara, um `ambiente` diferente de `dev` ou `prod`. Onde essa regra deve ficar?
A) Em um bloco `validation` na variável `ambiente` do módulo
B) Em um `output` do módulo que devolva o valor recebido
C) Em um comentário no README, listando os valores permitidos
D) Em um bloco `validation` dentro da chamada `module` na raiz