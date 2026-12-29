## 1 (marque 1)
Um colega diz que o Terraform só serve para a criação inicial do ambiente e que, depois, tudo deve ser operado pelo console. Qual resposta está correta?
A) O mesmo código serve para criar, alterar e remover os recursos
B) O código serve para criar e remover, mas não para fazer alterações
C) O código deve ser reescrito do zero a cada mudança no ambiente
D) O código serve só para criar, e as mudanças exigem outra ferramenta

## 2 (marque 1)
A área financeira exige a etiqueta `centro_custo` em todos os recursos AWS de uma configuração, inclusive nos que forem criados depois. O que atende com menos repetição no código?
A) Informar a etiqueta em `required_providers`, junto da versão
B) Declarar a etiqueta em `default_tags`, no bloco `provider`
C) Escrever a etiqueta em `tags`, em cada um dos recursos
D) Incluir a etiqueta pelo console, no fim de cada mês

## 3 (marque 1)
Uma loja tem picos de acesso imprevisíveis, que duram poucos minutos. Alguém propõe rodar `terraform apply` com mais servidores a cada pico. Qual é o melhor uso da IaC nesse caso?
A) Descrever no código um grupo com escalonamento automático
B) Tirar os servidores do código e ajustá-los pelo console
C) Manter no código, o ano todo, a capacidade do maior pico
D) Deixar um `terraform apply` rodando em ciclo a cada minuto

## 4 (marque 2)
Uma empresa vai operar em duas nuvens com Terraform. Quais dois cuidados continuam por conta da equipe? Escolha duas.
A) Rodar um agente do Terraform em cada servidor criado
B) Fornecer credenciais válidas para cada uma das nuvens
C) Adotar uma linguagem de configuração em cada nuvem
D) Planejar a conectividade de rede entre as duas nuvens
E) Instalar um executável do Terraform para cada nuvem

## 5 (marque 1)
Times de produto pedem um cluster Kubernetes ora na AWS, ora no Google Cloud, e outros módulos só precisam do endereço do cluster. O Terraform não converte recursos entre nuvens. Como dar aos times uma forma parecida de uso nas duas?
A) Criar um recurso genérico, traduzido para cada nuvem
B) Criar um módulo por nuvem, com saídas de mesmo nome
C) Trocar só o bloco `provider`, com os mesmos recursos
D) Manter o código de uma nuvem e copiar o estado para a outra

## 6 (marque 1)
Com o provider AWS na versão 5, uma configuração precisa criar buckets em `us-east-1` e em `sa-east-1`, na mesma conta da AWS. Como declarar o provider?
A) Um bloco `provider "aws"` com as duas regiões em uma lista
B) Dois blocos `required_providers`, um para cada região
C) Um bloco `provider` com o nome `aws-us` e outro com `aws-sa`
D) Dois blocos `provider "aws"`, um deles com `alias`

## 7 (marque 1)
Cem executores de CI devem baixar os providers de um servidor HTTPS interno, sem mudar o `source` de nenhuma configuração. O que definir no arquivo de configuração da CLI?
A) Um `network_mirror` no bloco `provider_installation`
B) Um `filesystem_mirror` com o endereço HTTPS em `path`
C) Um bloco `credentials` com o nome do servidor interno
D) Um `plugin_cache_dir` com o endereço HTTPS do servidor

## 8 (marque 1)
Uma equipe atualizou um provider da versão 5 para a 6 e aplicou. Depois, voltou a restrição para a 5, e o plano falha dizendo que um recurso é gerenciado por uma versão mais nova do provider. Qual é a causa?
A) O arquivo de bloqueio impede instalar uma versão menor
B) O Terraform exige sempre a versão mais nova do provider
C) O estado foi gravado em um esquema que a versão 5 não lê
D) O recurso foi recriado na nuvem com uma API mais recente

## 9 (marque 1)
Na saída do `terraform init`, um provider baixado do Registry público aparece como `self-signed`, com o ID de uma chave. O que isso indica?
A) Ele foi assinado por um terceiro que a HashiCorp não verificou
B) Ele foi assinado pela HashiCorp com uma chave própria
C) Ele foi alterado durante o download e deve ser descartado
D) Ele foi compilado na sua máquina, com uma chave local

## 10 (marque 1)
Os logs do pipeline mostram, após cada plano, sugestões de próximos comandos para digitar, o que confunde a equipe. Qual ajuste reduz essas mensagens sem mudar o que o Terraform executa?
A) Definir a variável de ambiente `TF_INPUT=false`
B) Acrescentar a opção `-auto-approve` ao comando
C) Acrescentar a opção `-no-color` a cada comando
D) Definir a variável de ambiente `TF_IN_AUTOMATION`

## 11 (marque 1)
Um módulo segue o versionamento semântico e está na versão 2.3.1. O autor vai renomear uma variável de entrada obrigatória, o que quebra as chamadas atuais. Qual deve ser a próxima versão?
A) 2.4.0
B) 2.3.2
C) 3.0.0
D) 2.3.1

## 12 (marque 1)
Uma auditoria exige que o estado gravado pelo backend `s3` seja criptografado no bucket com uma chave KMS da própria empresa. O que configurar no bloco `backend`?
A) `encrypt = true` e `profile` com o nome da chave KMS
B) `sensitive = true` e `kms_key_id` com o ARN da chave
C) `use_lockfile = true` e `key` com o ARN da chave KMS
D) `encrypt = true` e `kms_key_id` com o ARN da chave

## 13 (marque 1)
Uma empresa usa o Terraform 1.12, tem um armazenamento próprio e quer instalar, pelo Terraform Registry, um plugin que acrescente um novo tipo de backend. Isso é possível?
A) Não: só existem os tipos de backend embutidos no Terraform
B) Sim: basta apontar `source` no bloco `backend`
C) Não: só o HCP Terraform guarda estado fora do disco
D) Sim: basta declarar o plugin em `required_providers`

## 14 (marque 1)
O bloco `provider "aws"` usa `assume_role` e consegue criar recursos, mas o `terraform init` falha com acesso negado ao bucket do backend `s3`. A mesma função tem acesso ao bucket. O que explica o erro?
A) O backend só aceita credenciais do usuário raiz da conta
B) O `terraform init` roda sempre sem nenhuma credencial
C) O backend não usa a configuração do bloco `provider`
D) O bloco `provider` precisa vir antes do bloco `backend`

## 15 (marque 1)
Para criar a configuração `banco`, um colega copiou a pasta `rede`, trocou os recursos e manteve o bloco `backend` igual, com o mesmo bucket e a mesma `key`. O que o `terraform plan` em `banco` vai propor?
A) Nada, pois o bucket recusa uma segunda pasta
B) Criar o banco e deixar a rede como está
C) Criar o banco e destruir os recursos de rede
D) Nada, pois o estado já pertence à outra pasta

## 16 (marque 1)
Um engenheiro quer ler no terminal todos os recursos do estado com seus atributos, em texto formatado para pessoas e com um só comando. O que usar?
A) `terraform show`
B) `terraform state show`
C) `terraform state list`
D) `terraform state pull`

## 17 (marque 1)
Para acompanhar um pipeline, a equipe quer que os logs do Terraform tragam somente avisos e erros. Qual valor usar em `TF_LOG`?
A) `INFO`
B) `WARN`
C) `ERROR`
D) `DEBUG`

## 18 (marque 1)
O recurso `aws_instance.web` já está no estado, ligado a uma máquina. Alguém roda `terraform import aws_instance.web` com o ID de outra máquina. O que acontece?
A) O comando destrói a máquina antiga e importa a nova
B) O comando liga as duas máquinas ao mesmo endereço
C) O comando falha, pois o endereço já tem um objeto
D) O comando troca o objeto antigo pelo novo no estado

## 19 (marque 1)
Em um policy set executado como policy check, uma política Sentinel deve parar a execução quando falhar, mas pessoas autorizadas precisam poder liberar exceções. Qual nível de aplicação usar?
A) `soft-mandatory`
B) `post-apply`
C) `hard-mandatory`
D) `advisory`

## 20 (marque 1)
Um workspace remoto tem estimativa de custo e políticas Sentinel executadas como policy checks. Em que ordem as etapas ocorrem em uma execução confirmada?
A) Estimativa de custo, plan, política Sentinel, apply
B) Plan, apply, estimativa de custo, política Sentinel
C) Plan, estimativa de custo, política Sentinel, apply
D) Política Sentinel, plan, estimativa de custo, apply