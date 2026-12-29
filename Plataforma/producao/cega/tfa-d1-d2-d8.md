## 1 (marque 1)
Uma empresa quer adotar infraestrutura como código (IaC). Qual descrição define melhor essa prática?
A) Registrar em um wiki cada passo feito manualmente no console da nuvem
B) Contratar um provedor que gerencie os servidores em nome da empresa
C) Definir e gerenciar a infraestrutura em arquivos legíveis e versionáveis
D) Hospedar o código-fonte das aplicações em servidores criados na nuvem

## 2 (marque 1)
Um colega diz que o Terraform usa uma abordagem declarativa. O que isso significa para quem escreve a configuração?
A) Declara-se cada chamada de API com o método e o corpo da requisição
B) Descreve-se o estado final desejado, e a ferramenta calcula as ações
C) Informa-se a lista de diferenças entre a versão atual e a próxima
D) Escrevem-se os comandos na ordem exata em que devem ser executados

## 3 (marque 1)
Uma configuração do Terraform tem `count = 3` em um recurso de máquina virtual, e as três já existem. Alguém altera para `count = 5` e aplica. O que acontece?
A) O Terraform recusa a mudança até que as três sejam apagadas
B) As três são destruídas e cinco novas são criadas no lugar
C) São criadas duas máquinas, e as três atuais são mantidas
D) São criadas cinco máquinas, somando oito em execução

## 4 (marque 1)
Um pipeline executa `terraform apply` toda noite com a mesma configuração. Nada mudou no código nem no ambiente, e nenhum recurso é alterado. Que propriedade explica esse resultado?
A) Interpolação
B) Idempotência
C) Elasticidade
D) Alta disponibilidade

## 5 (marque 1)
Um script de shell usa a CLI da nuvem para criar uma rede e duas máquinas. Ao rodar pela segunda vez, ele falha porque a rede já existe. Qual vantagem do Terraform resolve esse problema?
A) Ele muda o nome dos recursos quando encontra um conflito
B) Ele apaga os recursos anteriores antes de cada nova execução
C) Ele ignora os erros da API e segue para o próximo recurso
D) Ele compara o que existe com o desejado e só age na diferença

## 6 (marque 1)
Na configuração do Terraform, o bloco da máquina virtual aparece no arquivo antes do bloco da rede que ela referencia. Qual é o efeito dessa ordem?
A) A máquina é criada primeiro e fica sem rede até o próximo apply
B) Os dois são criados ao mesmo tempo, porque estão no mesmo arquivo
C) O Terraform recusa o arquivo, pois a rede precisa ser declarada antes
D) Nenhum, pois a ordem de criação vem das dependências entre recursos

## 7 (marque 1)
Uma equipe quer que toda atualização de servidor seja feita criando um novo a partir de uma imagem nova e removendo o antigo, em vez de alterar o servidor em execução. Que conceito ela está adotando?
A) Infraestrutura mutável
B) Infraestrutura definida por software
C) Infraestrutura imutável
D) Infraestrutura efêmera sob demanda

## 8 (marque 1)
Uma equipe precisa criar redes, balanceadores e máquinas e, depois, instalar pacotes e ajustar arquivos dentro de cada sistema operacional. Como o Terraform normalmente se encaixa nesse cenário?
A) Provisiona a infraestrutura, e uma ferramenta de configuração cuida do interior
B) Só começa a atuar depois que as redes e as máquinas foram criadas à mão
C) Substitui a ferramenta de configuração, pois mantém os pacotes de cada servidor
D) Instala um agente em cada servidor para receber as mudanças de infraestrutura

## 9 (marque 1)
O que é necessário instalar nos servidores que o Terraform vai criar para que ele possa gerenciá-los como recursos da nuvem?
A) O agente do Terraform, que recebe as mudanças pela rede interna
B) Um servidor central do Terraform que coordene todas as máquinas
C) O mesmo binário do Terraform, na versão usada pela equipe
D) Nada, porque o Terraform se comunica com as APIs do provedor

## 10 (marque 1)
Em que linguagem as configurações do Terraform costumam ser escritas, e que alternativa existe quando os arquivos são gerados por outro programa?
A) Python, com a opção de modelos Jinja em arquivos `.tf.j2`
B) YAML, com a opção de sintaxe TOML em arquivos `.tf.toml`
C) JSON, com a opção de sintaxe XML em arquivos `.tf.xml`
D) HCL, com a opção de sintaxe JSON em arquivos `.tf.json`

## 11 (marque 2)
Uma empresa listou cinco práticas em uso. Quais duas podem ser consideradas infraestrutura como código? Escolha duas.
A) Arquivos do Terraform em um repositório, aplicados por um pipeline
B) Uma planilha com os endereços IP e os nomes dos servidores ativos
C) Modelos do AWS CloudFormation guardados no Git e usados em cada implantação
D) Um vídeo mostrando como criar a rede no console da nuvem
E) Um chamado que pede ao time de redes a abertura de uma porta

## 12 (marque 1)
Uma auditoria pergunta quem alterou as regras de firewall em março, o que mudou e por quê. Qual prática de IaC responde a isso de forma mais direta?
A) Dividir os recursos em vários arquivos `.tf`, um para cada serviço
B) Manter as configurações em controle de versão, com mensagens de commit
C) Usar variáveis para as portas em vez de valores fixos no código
D) Rodar `terraform fmt` em todos os arquivos antes de cada implantação

## 13 (marque 1)
Um administrador derrubou a produção ao mudar uma rota pelo console, sem ninguém conferir antes. A equipe quer que uma segunda pessoa avalie cada mudança antes de ela valer. O que a IaC permite fazer?
A) Aplicar a mudança e pedir que o colega confira o console depois
B) Bloquear qualquer alteração de rota na produção até o fim do ano
C) Propor a mudança em um pull request, com o plano para revisão
D) Enviar o arquivo de estado por e-mail para o colega dar o aval

## 14 (marque 1)
Os ambientes de homologação e produção foram montados à mão e se comportam de modo diferente, o que causa falhas só na produção. Qual uso da IaC ataca a causa?
A) Escrever uma configuração separada do zero para cada ambiente
B) Descrever a produção em código e manter a homologação no console
C) Aumentar o tamanho das máquinas de homologação até a falha surgir
D) Criar os dois a partir da mesma configuração, mudando só variáveis

## 15 (marque 1)
Um servidor recebeu ajustes manuais por anos, ninguém sabe reproduzi-lo e todos têm medo de reiniciá-lo. Qual benefício da IaC evita que novos servidores cheguem a essa situação?
A) Execução mais rápida das aplicações hospedadas no servidor
B) Recriação consistente a partir de uma definição conhecida
C) Eliminação da necessidade de atualizar o sistema operacional
D) Cópia automática dos dados gravados no disco do servidor

## 16 (marque 2)
Quais são duas vantagens reais de descrever a infraestrutura com Terraform em comparação com criá-la pelo console? Escolha duas.
A) Ver as mudanças previstas antes de executá-las
B) Reutilizar a mesma definição em vários ambientes
C) Dispensar permissões na conta da nuvem
D) Garantir que nenhuma mudança cause indisponibilidade
E) Pagar um preço menor pelos mesmos recursos

## 17 (marque 1)
Um gerente lista o que espera ganhar com a IaC. Qual das expectativas está incorreta?
A) A IaC impede que erros na configuração cheguem à produção
B) A IaC reduz falhas causadas por passos manuais repetitivos
C) A IaC agiliza a criação de ambientes parecidos entre si
D) A IaC permite tratar a infraestrutura com práticas de software

## 18 (marque 1)
Uma região da nuvem ficou fora do ar. A empresa tem toda a infraestrutura em Terraform e backups dos bancos em outra região. Qual é o papel da IaC nessa recuperação?
A) Recriar rapidamente os recursos na outra região, e depois restaurar os dados
B) Recuperar também os dados dos bancos, que ficam guardados na configuração
C) Mover sozinha os recursos assim que o provedor anunciar a falha na região
D) Dispensar os backups, já que a infraestrutura inteira pode ser recriada

## 19 (marque 1)
Uma mudança aplicada ontem pelo Terraform abriu portas demais no firewall. A configuração está no Git. Como voltar à situação anterior seguindo as práticas de IaC?
A) Esperar, porque o Terraform desfaz mudanças sem revisão
B) Rodar `terraform undo` para desfazer o último apply feito
C) Reverter o commit, revisar o novo plano e aplicar
D) Fechar as portas no console e manter o commit como está

## 20 (marque 1)
Durante um incidente, um engenheiro ampliou um disco pelo console. O recurso é gerenciado pelo Terraform, e o novo tamanho deve permanecer. O que fazer depois do incidente?
A) Deixar como está, pois o Terraform copia a mudança para os arquivos `.tf`
B) Atualizar o tamanho na configuração e conferir que o plano fica vazio
C) Apagar o recurso da configuração para que ele não seja mais alterado
D) Combinar com a equipe que ninguém mais execute apply nesse ambiente

## 21 (marque 1)
Todas as equipes criam buckets de armazenamento, cada uma com regras próprias de criptografia e nomes. A área de plataforma quer um padrão único que cada equipe use sozinha. Qual recurso da IaC atende melhor?
A) Um documento com as regras, para cada equipe escrever seu código
B) Um módulo reutilizável com o padrão da empresa já embutido
C) Um script que copia o bucket de outra equipe e troca o nome
D) Um chamado para a área de plataforma criar cada bucket pedido

## 22 (marque 1)
Uma pessoa nova na equipe precisa entender quais recursos compõem um sistema e como se ligam. O diagrama existente está dois anos desatualizado. Por que a configuração do Terraform ajuda mais?
A) Ela gera e publica sozinha um diagrama atualizado a cada apply feito
B) Ela contém o histórico de incidentes e as decisões de arquitetura
C) Ela registra o consumo e o custo mensal de cada recurso implantado
D) Ela descreve o que é de fato implantado e muda junto com o ambiente

## 23 (marque 1)
O ambiente de testes fica ligado o mês todo, mas só é usado dois dias por semana. Ele já está todo em Terraform e não guarda dados. Como a IaC ajuda a reduzir o custo?
A) Trocando `terraform apply` por `terraform plan` no ambiente
B) Mantendo o ambiente, pois recursos do Terraform custam menos
C) Destruindo o ambiente após o uso e recriando quando preciso
D) Removendo o arquivo de estado nos dias em que não há testes

## 24 (marque 2)
Uma empresa vai abrir 40 lojas, e cada uma precisa da mesma rede, do mesmo servidor e do mesmo firewall. Quais duas características da IaC tornam isso viável com pouco esforço? Escolha duas.
A) Uma única definição pode ser aplicada várias vezes
B) As diferenças entre lojas viram parâmetros de entrada
C) Cada loja recebe automaticamente uma equipe de suporte
D) O provedor deixa de aplicar cotas às contas com Terraform
E) Os servidores passam a dispensar monitoramento após criados

## 25 (marque 1)
A equipe de segurança quer encontrar armazenamento público e portas abertas antes que os recursos existam. Por que a IaC facilita isso?
A) O Terraform recusa por padrão qualquer recurso com acesso público
B) Os arquivos podem ser analisados por ferramentas no pipeline
C) O provedor da nuvem revisa a configuração antes de executá-la
D) Os recursos criados por código ficam invisíveis para a internet

## 26 (marque 1)
Hoje, uma lista de regras é conferida por pessoas em cada pedido, como tipos de máquina permitidos e etiquetas obrigatórias. A empresa quer que a conferência seja automática em cada execução do Terraform. Como se chama essa abordagem?
A) Política como código
B) Controle de acesso por função
C) Integração contínua
D) Gerenciamento de configuração

## 27 (marque 1)
Uma equipe quer começar com IaC, mas tem centenas de recursos criados à mão em produção. Qual caminho traz menos risco?
A) Adiar o uso até que todos os recursos atuais sejam desativados
B) Começar por um escopo pequeno e ampliar aos poucos
C) Apagar tudo e recriar no mesmo dia a partir do código
D) Converter todos os recursos de uma vez, sem ambiente de teste

## 28 (marque 1)
Um desenvolvedor propõe gravar a senha do banco diretamente no arquivo `main.tf`, porque o repositório é privado. Qual é a melhor avaliação?
A) Aceitar, porque o Terraform cifra as senhas ao ler os arquivos `.tf`
B) Não fazer, pois o Terraform só aceita senhas digitadas durante o apply
C) Não fazer, pois o segredo ficaria no histórico para todos com acesso
D) Aceitar, desde que o arquivo passe pelo `terraform fmt` antes do commit

## 29 (marque 1)
Uma empresa usa AWS e Azure, e cada equipe aprendeu uma ferramenta diferente de provisionamento. A direção quer um único fluxo de trabalho para as duas nuvens. Por que o Terraform atende?
A) Converte os modelos do CloudFormation em modelos equivalentes do Azure
B) Usa a mesma linguagem e os mesmos comandos com providers de cada nuvem
C) Oferece recursos genéricos que funcionam em qualquer nuvem sem alteração
D) Une as duas contas em uma só, com cobrança e credenciais compartilhadas

## 30 (marque 1)
Um gerente acredita que basta trocar o provider de `aws` para `google` para que a mesma configuração rode no Google Cloud. O que você responde?
A) Os recursos são próprios de cada provider e precisam ser reescritos
B) Funciona, desde que as credenciais do Google Cloud estejam configuradas
C) Não é possível, pois o Terraform só aceita uma nuvem por empresa
D) Funciona, mas só para recursos de rede, computação e armazenamento

## 31 (marque 1)
Uma aplicação tem um balanceador no Azure, e o registro DNS dela fica na Cloudflare. O registro precisa apontar para o IP criado. Como o Terraform trata isso?
A) É preciso aplicar o Azure, copiar o IP e digitá-lo na outra ferramenta
B) Os dois recursos ficam na mesma configuração, e o DNS referencia o IP
C) O DNS precisa ir para o Azure, pois dependências só existem na mesma nuvem
D) O provider do Azure passa a criar também registros na conta da Cloudflare

## 32 (marque 1)
Uma empresa mantém máquinas virtuais em VMware vSphere no próprio datacenter e bancos gerenciados na AWS. Ela quer um só processo de provisionamento. O que é correto afirmar?
A) O Terraform gerencia só a AWS, pois exige uma API de nuvem pública
B) O Terraform gerencia só o vSphere, por ser instalado no datacenter
C) O Terraform gerencia ambos, com um provider para cada plataforma
D) O Terraform gerencia ambos, desde que as máquinas migrem para a AWS

## 33 (marque 1)
Além de nuvens públicas, uma equipe quer gerenciar por código repositórios do GitHub, monitores do Datadog e registros DNS. O Terraform serve para isso?
A) Não, porque serviços SaaS só podem ser configurados pelo navegador
B) Não, porque o Terraform só cria computação, rede e armazenamento
C) Sim, mas só dentro de máquinas virtuais que ele tenha criado
D) Sim, desde que exista um provider para a API de cada serviço

## 34 (marque 1)
Uma empresa que só usa AWS compara CloudFormation e Terraform. Ela prevê contratar serviços de outros fornecedores no próximo ano. Qual diferença pesa a favor do Terraform?
A) Ele dispensa credenciais da AWS, exigidas no CloudFormation
B) Ele é declarativo, enquanto o CloudFormation é imperativo
C) Ele permite versionar as definições, o que o CloudFormation impede
D) Ele não é ligado a um fornecedor e cobre diversas plataformas

## 35 (marque 1)
Uma empresa tem uma plataforma interna com API própria e quer gerenciá-la com o mesmo fluxo do Terraform usado nas nuvens. Não há provider publicado. Qual é a saída?
A) Desenvolver um provider próprio para a API da plataforma
B) Pedir à HashiCorp que inclua a API no binário do Terraform
C) Usar o provider da AWS e apontá-lo para a API interna
D) Migrar a plataforma para uma nuvem que já tenha provider

## 36 (marque 2)
Uma organização avalia distribuir uma aplicação em duas nuvens gerenciadas com Terraform. Quais são dois motivos válidos para isso? Escolha duas.
A) Gerenciar as duas com um fluxo de trabalho consistente
B) Aumentar a tolerância à falha de um provedor inteiro
C) Eliminar as diferenças entre os serviços das nuvens
D) Reduzir o número de credenciais que a equipe mantém
E) Replicar os dados entre nuvens sem outra ferramenta

## 37 (marque 1)
Uma equipe já usa Terraform para criar o cluster Kubernetes gerenciado e quer aplicar o mesmo fluxo aos namespaces e deployments dentro dele. O que é correto?
A) O Terraform precisa ser instalado como pod no cluster
B) O provider da nuvem cria também todos os objetos do cluster
C) Objetos do cluster só podem ser criados pelo `kubectl`
D) Há um provider de Kubernetes que gerencia objetos do cluster

## 38 (marque 1)
Uma profissional domina Terraform na AWS e vai assumir um projeto no Google Cloud. O que ela precisará aprender de novo?
A) Os serviços da nova nuvem e os recursos do provider dela
B) Os comandos do fluxo, porque mudam conforme a nuvem usada
C) O conceito de estado, que só existe quando se usa a AWS
D) A linguagem de configuração, trocada pela nativa do Google

## 39 (marque 1)
Duas equipes discutem dependência de fornecedor. Uma afirma que usar Terraform elimina o aprisionamento à nuvem. Qual avaliação é a mais correta?
A) O Terraform aumenta a dependência, pois só há providers das nuvens maiores
B) O Terraform elimina a dependência, pois move os recursos entre as nuvens
C) O Terraform reduz a dependência da ferramenta, mas não dos serviços usados
D) O Terraform não influencia, pois a linguagem dele muda em cada fornecedor

## 40 (marque 1)
Uma equipe vai migrar da AWS para o Azure. Toda a infraestrutura atual está em Terraform. O que essa condição traz de útil para a migração?
A) Um inventário preciso do que existe e um fluxo que a equipe já domina
B) A troca automática das máquinas da AWS por máquinas do Azure no plano
C) A manutenção dos endereços IP públicos da AWS nos recursos do Azure
D) A cópia dos bancos para o Azure ao executar `terraform apply`

## 41 (marque 1)
Onde uma equipe deve procurar para saber se já existe um provider público para um serviço que ela pretende gerenciar com Terraform?
A) No Terraform Registry, que lista providers e a documentação deles
B) No Docker Hub, que distribui os providers em imagens de contêiner
C) Na saída de `terraform version`, que lista os providers existentes
D) No site de cada nuvem, pois é ela que hospeda todos os providers

## 42 (marque 1)
Uma equipe quer gerar imagens de máquina com o agente de segurança já instalado e depois criar servidores a partir delas. Como dividir o trabalho entre as ferramentas da HashiCorp?
A) Packer constrói a imagem, e Terraform cria os servidores com ela
B) Terraform constrói a imagem, e Packer cria os servidores com ela
C) Packer constrói a imagem, e Consul cria os servidores com ela
D) Vault constrói a imagem, e Terraform cria os servidores com ela

## 43 (marque 1)
Uma configuração cria dez buckets independentes e uma rede com três sub-redes. A equipe nota que vários recursos são criados ao mesmo tempo. Por que isso é possível?
A) Os providers ignoram as dependências para ganhar velocidade
B) O grafo de dependências mostra o que pode ser criado em paralelo
C) Os arquivos `.tf` são divididos entre vários processos de apply
D) O Terraform reúne todos os recursos em uma única chamada de API

## 44 (marque 1)
Um projeto foi encerrado e a empresa quer remover tudo o que ele criou, sem deixar discos e endereços esquecidos gerando custo. Por que ter usado Terraform facilita?
A) Os recursos criados à mão no projeto também são localizados e removidos
B) Os recursos do projeto são conhecidos e podem ser removidos em conjunto
C) Os recursos têm validade e são apagados quando o repositório é arquivado
D) Os recursos param de ser cobrados quando ninguém roda apply neles por um mês

## 45 (marque 2)
Depois da adoção do Terraform, engenheiros continuam mudando recursos pelo console, e os planos aparecem com diferenças inesperadas. Quais duas medidas combatem a causa? Escolha duas.
A) Trocar `terraform apply` por scripts que chamam a API
B) Rodar `terraform plan` com menos frequência no ambiente
C) Remover do repositório os recursos que aparecem com diferenças
D) Restringir a escrita no console em recursos gerenciados
E) Estabelecer o repositório como único caminho de mudança

## 46 (marque 1)
Apenas uma pessoa sabe montar o ambiente de produção, seguindo passos que ela guarda de memória. Que risco a adoção de IaC reduz diretamente nesse caso?
A) A possibilidade de o provedor de nuvem ficar indisponível
B) A dependência do conhecimento de uma única pessoa
C) A perda dos registros gravados no banco de produção
D) A chance de a aplicação ter falhas no código de negócio

## 47 (marque 1)
Uma equipe quer que a infraestrutura seja atualizada sempre que uma mudança for aprovada no Git, sem alguém digitar comandos na própria máquina. O que torna isso possível com o Terraform?
A) O próprio Git, que executa os arquivos `.tf` ao receber um merge
B) Um agente nos recursos, que lê o Git e aplica as mudanças sozinho
C) O comando `terraform fmt`, que envia as mudanças ao provedor
D) A definição em arquivos, que um pipeline pode planejar e aplicar

## 48 (marque 1)
Um arquiteto compara duas abordagens para manter 200 servidores: atualizar cada um no lugar ou substituí-los por versões novas. Qual é uma vantagem da substituição?
A) Todos passam a partir da mesma versão conhecida e testada
B) Cada servidor pode manter ajustes próprios feitos à mão
C) Os dados locais dos servidores antigos passam para os novos
D) A troca ocorre sem planejar a transferência do tráfego

## 49 (marque 1)
Uma equipe quer testar mudanças de infraestrutura antes da produção, assim como já faz com software. Como a IaC viabiliza isso?
A) O provedor mantém uma cópia gratuita da produção para fazer testes
B) Cada mudança é aplicada na produção e desfeita se houver reclamação
C) O Terraform simula o comportamento da aplicação durante o `plan`
D) Um ambiente temporário é criado com o mesmo código, testado e removido

## 50 (marque 1)
Um time de produto espera dias por cada ambiente pedido por chamado. A área central quer dar autonomia sem perder o controle. Qual uso da IaC é o mais indicado?
A) Mais pessoas na área central para criar os ambientes à mão
B) Um formulário mais detalhado, com os campos técnicos do ambiente
C) Permissão de administrador na nuvem para todo o time de produto
D) Um catálogo de módulos aprovados que o próprio time aplica

## 51 (marque 1)
Um revisor quer saber o que diferencia uma configuração do Terraform de um conjunto de scripts em Bash que chama a CLI da nuvem, já que ambos ficam no Git. Qual é a principal diferença?
A) Os scripts não podem ser versionados; a configuração do Terraform pode
B) Os scripts dizem como fazer; a configuração diz o que deve existir
C) Os scripts só rodam em servidores Linux; a configuração só roda na nuvem
D) Os scripts usam a API do provedor; a configuração funciona sem usar a API

## 52 (marque 2)
Quais dois itens abaixo podem ser gerenciados com Terraform, desde que haja um provider adequado? Escolha duas.
A) O cabeamento físico entre dois racks
B) Um usuário em um serviço SaaS de identidade
C) A lógica de negócio de um aplicativo móvel
D) O conteúdo de uma reunião de planejamento
E) Uma VLAN em um equipamento de rede com API

## 53 (marque 2)
Uma empresa em nuvem híbrida mantém uma equipe com scripts para o datacenter e outra com Terraform para a nuvem. Quais dois ganhos ela teria ao adotar Terraform nos dois lados? Escolha duas.
A) Fim da necessidade de manter o datacenter atualizado
B) Menor latência de rede entre o datacenter e a nuvem
C) Um só processo de revisão e plano para as mudanças
D) Conversão dos servidores físicos em instâncias de nuvem
E) Referências diretas entre recursos locais e de nuvem

## 54 (marque 1)
Uma aplicação em um PaaS também precisa de um registro CNAME em um serviço de DNS e de uma CDN de outro fornecedor. Hoje, alguém configura os três painéis à mão. Qual é a vantagem de usar Terraform aqui?
A) Hospedar a aplicação do PaaS dentro do próprio Terraform
B) Codificar os três serviços juntos, sem usar os painéis
C) Substituir a CDN e o DNS por recursos nativos do Terraform
D) Reunir os três contratos e as faturas em um só fornecedor

## 55 (marque 1)
Em uma equipe que adota IaC, alguém pergunta o que deve ser tratado como a definição oficial de como a infraestrutura deve ser. Qual é a resposta?
A) A configuração versionada no repositório da equipe
B) O que estiver no console da nuvem no momento
C) A última saída de `terraform plan` salva em texto
D) A memória das pessoas que montaram o ambiente

## 56 (marque 1)
Você vai declarar que a configuração usa o provider `hashicorp/aws` na versão 5. Em que lugar a origem e a restrição de versão devem ficar?
A) No arquivo `.terraform.lock.hcl`, editado manualmente
B) No bloco `backend`, dentro do bloco `terraform`
C) No bloco `provider "aws"`, junto com a região e as credenciais
D) No bloco `required_providers`, dentro do bloco `terraform`

## 57 (marque 1)
A configuração traz `version = "~> 5.40"` para um provider. Qual conjunto de versões é aceito?
A) 5.40 e posteriores, abaixo de 5.41
B) 5.40 e posteriores, abaixo de 6.0
C) Somente a versão exata 5.40.0
D) Qualquer versão a partir da 5.40, sem limite

## 58 (marque 1)
Uma equipe quer receber apenas correções (patches) da versão 3.6 de um provider, a partir da 3.6.2, sem nunca passar para a 3.7. Qual restrição usar?
A) Exata, com uma única versão: `= 3.6.2`
B) Pessimista com três componentes: `~> 3.6.2`
C) Mínima, sem limite superior: `>= 3.6.2`
D) Pessimista com dois componentes: `~> 3.6`

## 59 (marque 1)
Um provider está sem o argumento `version`, e não há arquivo de bloqueio no diretório nem versão já instalada. O que `terraform init` faz?
A) Instala a versão mais antiga, para garantir compatibilidade
B) Falha, porque a restrição de versão é obrigatória no bloco
C) Pergunta qual versão deve ser instalada antes de continuar
D) Instala a versão estável mais recente disponível no registry

## 60 (marque 1)
Dois desenvolvedores clonam o mesmo repositório com semanas de diferença e acabam com versões distintas do provider, ambas dentro da restrição. O que faltou no repositório?
A) O arquivo `.terraformrc` versionado
B) O diretório `.terraform` versionado
C) O arquivo `.terraform.lock.hcl` versionado
D) O arquivo `terraform.tfstate` versionado

## 61 (marque 2)
O que o arquivo `.terraform.lock.hcl` registra? Escolha duas.
A) A versão exata escolhida para cada provider
B) O bloqueio que impede dois applies simultâneos
C) A versão exata escolhida para cada módulo remoto
D) As somas de verificação dos pacotes de provider
E) A versão do Terraform que executou o último plano

## 62 (marque 1)
Desenvolvedores usam Macs com chip ARM e o pipeline roda em Linux AMD64. Os providers vêm de um espelho interno, e o `init` do pipeline falha porque as somas do Linux não estão no arquivo de bloqueio. Como preparar o arquivo para as duas plataformas?
A) Rodar `terraform providers lock` com um `-platform` para cada uma
B) Rodar `terraform init -upgrade` no Mac e fazer o commit do arquivo
C) Manter um arquivo de bloqueio separado para cada sistema operacional
D) Apagar a seção `hashes` do arquivo e versionar apenas as versões

## 63 (marque 1)
Durante `terraform init`, surge um erro dizendo que o pacote baixado não corresponde a nenhuma das somas registradas no arquivo de bloqueio. A versão não mudou. Qual é a melhor reação?
A) Apagar o arquivo de bloqueio e repetir o `init` para eliminar o erro
B) Editar o arquivo e colar a soma do pacote que acabou de ser baixado
C) Investigar a origem do pacote antes de aceitar qualquer soma nova
D) Trocar a restrição para uma faixa maior, que aceite outras somas

## 64 (marque 1)
Uma configuração usa o recurso `datadog_monitor`, mas não tem `required_providers`. O `init` falha ao procurar `hashicorp/datadog`. Por que isso ocorre?
A) Sem `source`, o Terraform usa o namespace do repositório Git
B) Sem `source`, o Terraform supõe o namespace `hashicorp`
C) Sem `source`, o Terraform exige o bloco `provider` completo
D) Sem `source`, o Terraform só procura providers já instalados

## 65 (marque 1)
No endereço de provider `registry.terraform.io/hashicorp/random`, o que representa cada parte, da esquerda para a direita?
A) Host do registry, namespace e tipo
B) Host do registry, tipo e nome local
C) Backend, organização e workspace
D) Protocolo, namespace e versão

## 66 (marque 1)
Uma empresa publica o provider `inventario` em um registry próprio, em `registry.empresa.example`, no namespace `plataforma`. Qual valor de `source` está correto?
A) `registry.empresa.example/plataforma/inventario`
B) `plataforma/inventario@registry.empresa.example`
C) `plataforma/inventario`
D) `https://registry.empresa.example/inventario`

## 67 (marque 1)
Um código antigo define `version = "~> 4.0"` dentro do bloco `provider "aws"`. Ao revisá-lo, qual correção segue a orientação atual?
A) Manter como está, pois é a forma recomendada
B) Mover a restrição para `required_providers`
C) Repetir a restrição em cada bloco `resource`
D) Mover a restrição para `required_version`

## 68 (marque 1)
O módulo raiz exige `>= 5.30.0` de um provider, e um módulo filho exige `< 5.20.0` do mesmo provider. O que ocorre no `terraform init`?
A) Prevalece a do módulo raiz, e a do filho é ignorada
B) São instaladas duas versões, uma para cada módulo
C) Falha, pois nenhuma versão atende às duas restrições
D) Prevalece a mais baixa, por ser a mais conservadora

## 69 (marque 1)
Você é responsável pelo módulo raiz de produção, testado com a versão 5.31 de um provider. Quer receber versões 5.x novas quando decidir atualizar, mas nunca a 6 sem revisão. Que restrição a HashiCorp recomenda nesse caso?
A) Só um limite superior, com `< 6.0`
B) Só um limite inferior, com `>= 5.31`
C) Um limite inferior e um superior, com `~> 5.31`
D) Só uma exclusão, com `!= 6.0.0`

## 70 (marque 1)
A versão 4.2.1 de um provider tem um defeito que afeta a equipe. Ela quer aceitar qualquer 4.x a partir da 4.1, menos essa. Qual restrição atende?
A) Faixa e exclusão, com vírgula: `~> 4.1, != 4.2.1`
B) Faixa ou exclusão, com barras: `~> 4.1 || != 4.2.1`
C) Mínimo e máximo, com vírgula: `>= 4.1, < 4.2.1`
D) Faixa de patches e exclusão: `~> 4.1.0, != 4.2.1`

## 71 (marque 1)
A equipe quer testar a versão `6.0.0-beta1` de um provider. Com `version = ">= 5.0"`, ela nunca é escolhida. Como selecioná-la?
A) Usar a restrição `~> 6.0`, que inclui os pré-lançamentos
B) Indicar a versão exata, `6.0.0-beta1`, na restrição
C) Rodar `terraform init -upgrade` com a restrição atual
D) Omitir o argumento `version`, para aceitar todas

## 72 (marque 1)
Uma rede isolada, sem internet, precisa rodar Terraform. Uma máquina com acesso externo pode preparar os arquivos. Qual comando baixa os providers da configuração no formato de um espelho local?
A) `terraform providers schema -json`
B) `terraform providers mirror DIRETORIO`
C) `terraform init -backend=false`
D) `terraform get -update`

## 73 (marque 1)
Uma engenheira tem 30 diretórios de trabalho que usam o mesmo provider, e cada `init` baixa outra vez um pacote de centenas de megabytes. Qual ajuste evita os downloads repetidos na máquina dela?
A) Versionar a pasta `.terraform` em cada repositório
B) Definir `plugin_cache_dir` no bloco `terraform` de cada projeto
C) Definir `plugin_cache_dir` no arquivo de configuração da CLI
D) Copiar o `terraform.tfstate` entre os 30 diretórios

## 74 (marque 1)
Qual é a diferença entre `required_version` e o argumento `version` usado em `required_providers`?
A) O primeiro limita a versão do Terraform; o segundo, a do provider
B) Os dois têm o mesmo efeito, e o primeiro é a forma antiga do segundo
C) O primeiro limita a versão do provider; o segundo, a do módulo
D) O primeiro instala a versão pedida do Terraform; o segundo só confere

## 75 (marque 1)
O arquivo de bloqueio registra a versão 5.90.0. Um colega muda a restrição de `~> 5.0` para `~> 6.0` e roda `terraform init` sem opções. Qual é o resultado?
A) A instalação da 6.x mais nova, com o arquivo atualizado sozinho
B) Um erro, pois a versão registrada não atende à nova restrição
C) A manutenção da 5.90.0, com um aviso sobre a nova restrição
D) A instalação das duas versões, até o próximo apply concluir

## 76 (marque 1)
Um projeto com vários módulos baixa um provider que ninguém da equipe reconhece. Qual comando mostra quais módulos o exigem?
A) `terraform version`
B) `terraform output`
C) `terraform providers`
D) `terraform state list`

## 77 (marque 1)
No Terraform Registry, um provider traz o selo Partner. O que isso indica?
A) Ele só pode ser usado por clientes que tenham o HCP Terraform contratado
B) Ele é publicado e mantido por uma empresa parceira para as próprias APIs
C) Ele é escrito e mantido pela própria HashiCorp para as APIs de terceiros
D) Ele é mantido por voluntários, sem ligação formal com o fornecedor da API

## 78 (marque 1)
Qual é a divisão de responsabilidades entre o Terraform Core e os providers?
A) O Core cria os recursos; os providers só validam a sintaxe HCL
B) O Core lê os arquivos; os providers guardam o estado no backend
C) O Core fala com as APIs; os providers montam o grafo e o plano
D) O Core monta o grafo e o plano; os providers falam com as APIs

## 79 (marque 2)
O que um provider pode oferecer para uso na configuração do Terraform? Escolha duas.
A) Novos comandos da CLI, como `terraform aws deploy`
B) Novos tipos de bloco de nível superior na linguagem
C) Novos tipos de backend para guardar o estado
D) Funções próprias, chamadas com o prefixo `provider::`
E) Tipos de recurso e fontes de dados da plataforma

## 80 (marque 1)
Um serviço da nuvem foi lançado ontem, e a versão mais nova do provider já traz o recurso. O que é necessário para usá-lo, em geral?
A) Esperar a próxima versão do Terraform, que incluirá o provider
B) Atualizar o provider, que tem ciclo de versões próprio
C) Recriar o arquivo de estado para registrar o novo tipo de recurso
D) Instalar um agente do provider na conta da nuvem

## 81 (marque 1)
Um pipeline usa o provider `aws` e não pode ter chaves gravadas nos arquivos `.tf`. Qual prática é a mais adequada para autenticar o provider?
A) Gravar as chaves no bloco `provider` e marcar o repositório como privado
B) Guardar as chaves em `.terraform.lock.hcl`, que é um arquivo protegido
C) Deixar o provider ler as credenciais do ambiente de execução
D) Colocar as chaves em `required_providers`, que não aparece no plano

## 82 (marque 1)
A configuração usa apenas o provider `random`, que não exige argumentos. Não há nenhum bloco `provider "random"`. O que acontece?
A) Falha, a menos que o bloco esteja em um módulo filho
B) Falha, pois todo provider precisa de um bloco `provider`
C) Funciona, mas os recursos dele não entram no estado
D) Funciona, pois o Terraform assume uma configuração vazia

## 83 (marque 1)
Um bloco `provider` recebe como argumento um atributo de um recurso que ainda será criado na mesma execução. Por que isso é um problema?
A) O provider só aceita valores vindos de outro provider
B) O provider só aceita valores literais escritos no bloco
C) O provider precisa de valores conhecidos antes do apply
D) O provider é carregado depois que os recursos são criados

## 84 (marque 1)
Uma configuração precisa criar buckets em `us-east-1` e em `sa-east-1`, na mesma conta da AWS. Como declarar o provider?
A) Dois blocos `provider "aws"`, um deles com `alias`
B) Um bloco `provider "aws"` com as duas regiões em uma lista
C) Um bloco `provider` com o nome `aws-us` e outro com `aws-sa`
D) Dois blocos `required_providers`, um para cada região

## 85 (marque 1)
Existe um bloco `provider "aws"` com `alias = "oeste"`. Qual linha, dentro de um `resource`, seleciona essa configuração?
A) `provider = aws.oeste`
B) `alias = aws.oeste`
C) `provider = var.oeste`
D) `providers = ["oeste"]`

## 86 (marque 1)
Há dois blocos `provider "aws"`: um sem alias, para `us-east-1`, e outro com `alias = "europa"`. Um recurso não tem o meta-argumento `provider`. Onde ele será criado?
A) Nas duas regiões, uma cópia em cada
B) Em `us-east-1`, pela configuração sem alias
C) Em nenhuma, pois a escolha passa a ser obrigatória
D) Na região do último bloco escrito no arquivo

## 87 (marque 1)
Todos os blocos de um provider têm `alias`, e a região é informada somente neles. Um recurso é escrito sem `provider`. O que o Terraform faz?
A) Usa o primeiro alias em ordem alfabética, com um aviso
B) Cria o recurso uma vez para cada alias que foi declarado
C) Usa uma configuração padrão vazia, criada implicitamente
D) Usa o primeiro alias declarado no arquivo, sem aviso

## 88 (marque 1)
Uma pessoa copia o bloco `provider "google"` para usar um segundo projeto, muda só o argumento `project` e roda `terraform validate`. O que ocorre?
A) Sucesso, e o segundo bloco substitui os valores do primeiro
B) Sucesso, e os recursos são divididos entre os dois projetos
C) Erro de configuração duplicada, pois falta um `alias` no segundo
D) Erro de versão, pois cada bloco exige um provider próprio

## 89 (marque 2)
Uma única configuração vai criar recursos na AWS e no Azure. O que é necessário na configuração? Escolha duas.
A) Um arquivo de estado separado para cada um dos providers
B) Uma entrada para cada provider em `required_providers`
C) Um diretório de trabalho separado para cada nuvem usada
D) Um bloco `provider` com as configurações de cada nuvem
E) Um `alias` em pelo menos um dos dois blocos `provider`

## 90 (marque 1)
Um módulo precisa de `hashicorp/http` e de `mycorp/http` ao mesmo tempo. Os dois têm o mesmo nome preferido. Como resolver?
A) Declarar só um deles, pois o Terraform localiza o outro pelo tipo
B) Dar um `alias` a um deles no bloco `provider`, com o mesmo nome
C) Repetir a chave `http` com os dois valores de `source` no bloco
D) Dar um nome local diferente a um deles em `required_providers`

## 91 (marque 1)
Um recurso do Google Cloud tem um argumento disponível só no provider `google-beta`. O restante da configuração usa `google`. Qual é a forma adequada?
A) Declarar os dois providers e usar `provider = google-beta` nesse recurso
B) Trocar a `source` do provider `google` para `google-beta` em toda parte
C) Adicionar `alias = "beta"` ao provider `google`, para liberar o argumento
D) Declarar os dois e renomear o tipo do recurso com o prefixo `google-beta_`

## 92 (marque 1)
Uma configuração deve criar uma zona DNS na conta de rede e servidores na conta de produção, ambas da AWS. As credenciais iniciais podem assumir funções nas duas contas. Como fazer isso em uma só execução?
A) Um `source` diferente em `required_providers` para cada conta
B) Um argumento `account_id` em cada recurso, com o número da conta
C) Duas configurações do provider, cada uma com seu `assume_role`
D) Uma configuração do provider, com as duas funções no `assume_role`

## 93 (marque 1)
Como o Terraform decide qual provider trata um bloco `resource "azurerm_resource_group" "principal"` sem o meta-argumento `provider`?
A) Pela primeira entrada escrita no bloco `required_providers`
B) Pelo nome do recurso, `principal`, procurado no arquivo de estado
C) Pela primeira palavra do tipo, `azurerm`, usada como nome local
D) Pelas credenciais de nuvem encontradas no ambiente de execução

## 94 (marque 1)
Uma equipe quer usar a versão 5 de um provider em uma região e a versão 6 em outra, com dois aliases na mesma configuração. Isso é possível?
A) Não, pois aliases só podem ser usados entre contas, e não entre regiões
B) Sim, definindo o argumento `version` no bloco de cada alias
C) Não, pois a configuração usa uma só versão de cada provider
D) Sim, repetindo o provider em `required_providers` com versões diferentes

## 95 (marque 1)
Alguém removeu, no mesmo commit, os recursos da região oeste e o bloco `provider` com `alias = "oeste"` que eles usavam. O plano falha dizendo que a configuração do provider não está presente. Por quê?
A) O arquivo de bloqueio ainda cita o alias e precisa ser regravado
B) O alias removido precisa ser substituído por outro na mesma região
C) Os recursos seguem no estado, e destruí-los exige esse provider
D) Um bloco `provider` não pode ser removido depois do primeiro apply

## 96 (marque 1)
Como o Terraform sabe que `aws_instance.web` corresponde à máquina `i-0abc123` na conta, e não a outra parecida?
A) Pelo estado, que associa o endereço do recurso ao ID real
B) Por uma etiqueta oculta que ele grava em cada recurso
C) Pela busca de uma máquina com os mesmos argumentos
D) Pelo nome `web`, que passa a ser o nome da máquina

## 97 (marque 1)
Os blocos de um servidor e do disco ligado a ele foram apagados da configuração. Como o Terraform ainda sabe em que ordem destruí-los?
A) O histórico do Git é consultado para recuperar os blocos
B) As dependências ficam gravadas como metadados no estado
C) Os tipos de recurso têm uma ordem fixa dentro do Terraform
D) O provedor da nuvem informa a ordem ao receber o pedido

## 98 (marque 1)
Dois blocos `resource` de uma configuração acabaram associados no estado ao mesmo bucket real. Qual é a consequência?
A) A criação de um segundo bucket, para que cada bloco tenha o seu
B) Nenhuma, pois o Terraform reúne os dois blocos em um só no plano
C) Comportamento imprevisível, pois cada objeto deve ter um só dono
D) Maior segurança, pois um bloco funciona como reserva do outro

## 99 (marque 1)
Um arquivo de estado local foi apagado por engano, sem cópia. Os recursos continuam na nuvem, e a configuração não mudou. O que `terraform plan` mostrará?
A) A reconstrução do estado a partir do arquivo de bloqueio
B) A criação de todos os recursos, como se nenhum existisse
C) Nenhuma mudança, pois ele encontra os recursos pela API
D) A destruição de todos os recursos, por estarem sem dono

## 100 (marque 1)
Com as opções padrão e sem cache configurado, onde `terraform init` coloca os providers que baixa do registry?
A) Em `.terraform.lock.hcl`, junto com as versões
B) Na mesma pasta em que o binário do Terraform está
C) Em `.terraform/providers`, no diretório de trabalho
D) Em `terraform.tfstate`, no diretório de trabalho

## 101 (marque 1)
Um programa interno precisa ler valores produzidos pelo Terraform. O autor pensou em interpretar diretamente o arquivo `terraform.tfstate`. O que recomendar?
A) Converter o estado em HCL com o comando `terraform fmt`
B) Ler `.terraform.lock.hcl`, que traz os mesmos valores
C) Usar `terraform output -json` ou `terraform show -json`
D) Ler o arquivo mesmo, pois o formato do estado nunca muda

## 102 (marque 2)
Quais são finalidades do estado do Terraform? Escolha duas.
A) Fazer backup dos dados gravados nos bancos gerenciados
B) Mapear os recursos da configuração para objetos reais
C) Registrar quem aprovou cada mudança na infraestrutura
D) Guardar metadados, como as dependências entre recursos
E) Guardar as credenciais usadas para autenticar os providers

## 103 (marque 1)
Além dos IDs, o estado guarda os valores de todos os atributos de cada recurso. Segundo a documentação, para que serve esse armazenamento?
A) Como contrato, para impedir que alguém altere recursos no console
B) Como cache, para melhorar o desempenho em infraestruturas grandes
C) Como cópia de segurança, para restaurar recursos apagados na nuvem
D) Como fila, para enviar as mudanças ao provedor em outro momento

## 104 (marque 1)
Um colega criou um bucket pelo console na mesma conta usada pelo Terraform. A configuração não menciona esse bucket. O que o próximo `terraform plan` faz com ele?
A) Nada, porque ele não está no estado nem na configuração
B) Propõe destruí-lo, porque ele não está na configuração
C) Falha, porque a conta tem um recurso não gerenciado
D) Propõe incluí-lo na configuração, com um bloco `resource`

## 105 (marque 1)
Para montar um plano com as opções padrão, quais informações o Terraform confronta?
A) Configuração e todos os recursos existentes na conta
B) Configuração e estado, sem nenhuma consulta à nuvem
C) Estado atual e estado anterior, sem usar a configuração
D) Configuração, estado e a situação real lida pelos providers

## 106 (marque 2)
Depois de um apply com recursos, fontes de dados e outputs, o que fica registrado no estado? Escolha duas.
A) As versões anteriores dos arquivos `.tf`
B) O texto dos comentários dos arquivos `.tf`
C) Os valores dos outputs do módulo raiz
D) A lista de usuários com acesso ao projeto
E) Os resultados lidos pelas fontes de dados

## 107 (marque 1)
Duas pessoas aplicam a mesma configuração, cada uma em seu notebook, com estado local próprio e sem compartilhá-lo. Que problema surge?
A) A segunda execução apaga os recursos da primeira ao começar
B) Cada estado ignora o que a outra pessoa criou, e há duplicações
C) Os dois estados se unem sozinhos quando os recursos são iguais
D) O provedor recusa a segunda pessoa, por usar outra máquina

## 108 (marque 1)
Uma desenvolvedora muda apenas o rótulo de `aws_s3_bucket.logs` para `aws_s3_bucket.registros`, sem mais ajustes. Por que o plano propõe destruir um bucket e criar outro?
A) O estado liga o objeto ao endereço antigo, que sumiu da configuração
B) O rótulo é enviado à AWS como nome do bucket, que não pode mudar
C) O provider recria os recursos sempre que o arquivo `.tf` é editado
D) O arquivo de bloqueio guarda o rótulo e recusa qualquer outro nome

## 109 (marque 1)
Uma configuração usa a fonte de dados `terraform_remote_state`, sem nenhuma entrada relacionada em `required_providers`. Por que funciona?
A) Ela pertence ao provider `hashicorp/aws`, sempre instalado
B) Ela é resolvida pelo backend, sem usar nenhum provider
C) Ela pertence ao provider embutido no próprio Terraform
D) Ela é uma função da linguagem, escrita como um bloco

## 110 (marque 2)
Uma equipe vai levar um projeto Terraform para o Git. Quais itens devem ficar fora do repositório? Escolha duas.
A) O diretório `.terraform`
B) O arquivo `terraform.tfstate`
C) O arquivo `versions.tf`
D) O arquivo `.terraform.lock.hcl`
E) O arquivo `outputs.tf`

## 111 (marque 1)
Um workspace do HCP Terraform está em modo de execução remoto. Uma engenheira roda `terraform apply` no notebook dela. Onde a operação é de fato executada?
A) Em um runner do repositório Git que está ligado ao workspace
B) Em um agente que precisa ser instalado antes na rede da empresa
C) No notebook dela, com o estado enviado ao HCP Terraform no fim
D) Em máquinas virtuais descartáveis mantidas pelo HCP Terraform

## 112 (marque 1)
Uma empresa quer guardar o estado no HCP Terraform, com histórico e bloqueio, mas precisa que plan e apply continuem rodando nos servidores de CI dela. Qual modo de execução o workspace deve usar?
A) Speculative
B) Local
C) Agent
D) Remote

## 113 (marque 1)
O HCP Terraform precisa gerenciar um vSphere que fica em rede privada. A política da empresa proíbe abrir qualquer porta de entrada. O que atende à exigência?
A) Liberar no firewall os endereços IP do HCP Terraform
B) Trocar o workspace para o modo de execução remoto
C) Instalar agentes do HCP Terraform na rede privada
D) Criar um run trigger a partir de um workspace público

## 114 (marque 1)
Um workspace está ligado a um repositório Git com as opções padrão. Alguém abre um pull request para o branch monitorado. O que o HCP Terraform faz?
A) Roda plan e apply e desfaz a mudança se o pull request for recusado
B) Espera o merge, porque só commits no branch geram algum plano
C) Cria um workspace temporário com o nome do branch do pull request
D) Roda um plano especulativo e publica o resultado no pull request

## 115 (marque 1)
Um workspace está ligado a um repositório Git. Um desenvolvedor roda `terraform apply` no terminal, conectado a esse workspace, e recebe um erro. Qual é o motivo?
A) Workspaces ligados a VCS não aceitam nenhum comando vindo da CLI
B) O apply pela CLI exige que o modo de execução seja Agent
C) O apply pela CLI só é aceito depois de rodar `terraform refresh`
D) Workspaces ligados a VCS não aceitam apply remoto feito pela CLI

## 116 (marque 1)
Três commits chegam quase juntos ao branch monitorado por um workspace que está sem trava manual. Como o HCP Terraform trata as execuções geradas, que não são especulativas?
A) Processa uma por vez, na ordem, e deixa as demais na fila
B) Roda somente a última e descarta as outras sem registro
C) Recusa as três até alguém destravar o workspace manualmente
D) Roda as três ao mesmo tempo e junta os três estados no fim

## 117 (marque 1)
Um workspace novo mantém as configurações padrão. Uma execução comum terminou o plano com mudanças a fazer. O que acontece em seguida?
A) A execução aplica as mudanças logo depois do fim do plano
B) A execução é descartada se ninguém confirmar em uma hora
C) A execução para e espera a confirmação de quem tem permissão
D) A execução pede uma chave de acesso ao provedor de nuvem

## 118 (marque 1)
Um administrador vai fazer manutenção e quer impedir que novas execuções comecem em um workspace durante duas horas. As solicitações feitas nesse período devem ficar na fila. O que ele deve fazer?
A) Excluir o workspace e recriar com o mesmo nome no fim
B) Desligar o repositório Git e ligar de novo no fim
C) Travar o workspace manualmente e destravar no fim
D) Mudar o modo de execução para Local e voltar no fim

## 119 (marque 2)
O que um workspace do HCP Terraform reúne, em comparação com um diretório de trabalho local? Escolha duas.
A) Uma cópia dos recursos reais, usada para restaurar a infraestrutura perdida
B) Os valores das variáveis, que localmente ficariam em arquivos `.tfvars` ou no shell
C) O estado atual e as versões anteriores, que localmente ficariam em disco
D) Os binários compilados de todos os providers públicos do registro
E) As máquinas em que os recursos criados pela configuração são hospedados

## 120 (marque 1)
Um colega diz que os workspaces do HCP Terraform são iguais aos criados com `terraform workspace new` em um backend local. Qual correção está certa?
A) Os do HCP Terraform são opcionais, enquanto os da CLI são exigidos em qualquer projeto
B) Os do HCP Terraform guardam somente variáveis, e o estado fica sempre no disco local
C) Os do HCP Terraform funcionam como diretórios separados, com variáveis e permissões próprias
D) Os da CLI permitem dar acesso por equipe, o que não existe nos do HCP Terraform

## 121 (marque 1)
Uma configuração única cuida da rede, de três aplicações e do monitoramento de produção, cada parte com uma equipe responsável. As equipes travam umas às outras. Qual organização o HCP Terraform recomenda?
A) Manter uma configuração só e dar o papel de owner a todas as equipes
B) Manter uma configuração só e usar `-target` em toda execução
C) Criar uma organização do HCP Terraform para cada recurso criado
D) Dividir em configurações menores, cada uma com o próprio workspace

## 122 (marque 1)
Uma organização tem 200 workspaces de várias áreas de negócio. O administrador quer agrupar os de cada área e conceder acesso à equipe uma única vez, valendo para o grupo inteiro. O que ele deve usar?
A) Run triggers, com um workspace de origem para cada área
B) Conjuntos de variáveis, com um conjunto para cada área
C) Projetos, com o acesso da equipe definido em cada projeto
D) Tags, com o acesso da equipe definido em cada tag

## 123 (marque 1)
Um workspace é criado sem que ninguém informe um projeto. Em que situação ele fica?
A) Fica sem projeto até alguém atribuir um
B) Cria um projeto novo com o próprio nome
C) Vai para o Default Project da organização
D) Entra em todos os projetos da organização

## 124 (marque 1)
Uma administradora tenta excluir um projeto do HCP Terraform que ainda tem dois workspaces, e a opção não é aceita. O que ela precisa fazer antes?
A) Remover o acesso das equipes ao projeto
B) Transformar o projeto no Default Project
C) Mover ou excluir os workspaces que estão no projeto
D) Travar os workspaces que ainda estão no projeto

## 125 (marque 1)
O workspace `app` depende da rede criada pelo workspace `rede`. A equipe quer que uma execução em `app` entre na fila sempre que um apply em `rede` terminar com sucesso. O que configurar?
A) Um `depends_on` em `app`, com o endereço do workspace `rede`
B) Uma run task em `rede`, com o nome do workspace `app`
C) Um run trigger em `app`, com `rede` como workspace de origem
D) Um run trigger em `rede`, com `app` como workspace de origem

## 126 (marque 1)
Um workspace tem auto-apply habilitado para execuções comuns. Um run trigger disparou uma execução nele, e ela parou esperando confirmação. Qual é a explicação?
A) O auto-apply só funciona em execuções criadas pela interface web
B) O run trigger só cria planos especulativos, que nunca são aplicados
C) O auto-apply de run triggers é uma opção separada, e está desligada
D) O auto-apply é ignorado em workspaces que têm mais de uma origem

## 127 (marque 1)
As mesmas cinco variáveis de ambiente são usadas por 40 workspaces e hoje são copiadas à mão em cada um. Qual recurso elimina essa repetição?
A) Arquivo `terraform.tfvars` mantido em cada repositório
B) Variable set aplicado aos workspaces ou ao projeto
C) Saída `output` declarada no primeiro dos workspaces
D) Bloco `locals` repetido na raiz de cada configuração

## 128 (marque 1)
Um variable set global, sem prioridade, define `region = "us-east-1"`. O workspace `vendas` tem uma variável própria `region = "sa-east-1"`. Que valor a execução em `vendas` usa?
A) O que foi editado por último, seja qual for o escopo dele
B) `sa-east-1`, porque a variável do workspace é mais específica
C) `us-east-1`, porque o conjunto global vale para a organização toda
D) Nenhum dos dois, porque a execução falha por valor duplicado

## 129 (marque 1)
O time de plataforma mantém um variable set com `log_level`. Ele quer que esse valor prevaleça mesmo quando um workspace define outra variável com a mesma chave. O que fazer?
A) Marcar o variable set como prioritário
B) Trocar o escopo do variable set para global
C) Marcar a variável do conjunto como sensível
D) Mudar a variável do conjunto para o tipo HCL

## 130 (marque 2)
Uma senha foi cadastrada como variável sensível em um workspace. Quais afirmações estão corretas? Escolha duas.
A) O valor não pode mais ser lido na interface nem pela API
B) O valor ainda pode ir parar no estado, se um recurso o usar
C) O valor volta a aparecer para quem é da equipe owners
D) O valor não pode ser trocado, a não ser recriando o workspace
E) O valor deixa de ser enviado às execuções do workspace

## 131 (marque 1)
Uma variável do Terraform no workspace deve receber `["a", "b"]` como lista. Ao rodar o plano, o Terraform reclama que recebeu uma string. O que faltou ao cadastrar a variável?
A) Escolher a categoria de ambiente
B) Marcar a opção Sensitive
C) Marcar a opção HCL
D) Colocar o prefixo `TF_VAR_` na chave

## 132 (marque 1)
Uma equipe precisa disparar planos e ver os resultados em um workspace, mas a aprovação do apply deve ficar com outra equipe. Qual conjunto de permissões de workspace é o menor que atende à primeira equipe?
A) Admin
B) Write
C) Read
D) Plan

## 133 (marque 1)
A segurança quer que o HCP Terraform barre automaticamente qualquer execução que crie bucket público, antes do apply e em todos os workspaces. O que atende ao pedido?
A) Um change request aberto para cada workspace
B) Um policy set global com uma política obrigatória
C) Um variable set global com `public = false`
D) Uma avaliação de saúde habilitada na organização

## 134 (marque 2)
Quais linguagens ou frameworks de política são aceitos nos policy sets do HCP Terraform? Escolha duas.
A) Kubernetes, com Network Policies
B) AWS Config, com regras gerenciadas
C) Ansible, com playbooks em YAML
D) Open Policy Agent, com Rego
E) Sentinel

## 135 (marque 1)
Uma política Sentinel deve parar a execução quando falhar, mas pessoas autorizadas precisam poder liberar exceções. Qual nível de aplicação usar?
A) `hard-mandatory`
B) `soft-mandatory`
C) `post-apply`
D) `advisory`

## 136 (marque 1)
Alguém mudou um grupo de segurança direto no console da nuvem. A equipe quer que o HCP Terraform descubra esse tipo de mudança sozinho, sem esperar o próximo plano. O que habilitar?
A) A estimativa de custo, com alerta de variação
B) O auto-apply, com a confirmação desligada
C) Os planos especulativos em pull request
D) As avaliações de saúde, com detecção de drift

## 137 (marque 1)
Um certificado criado pelo Terraform expira meses depois do apply. A equipe tem um bloco `check` que testa a validade dele. Que recurso do HCP Terraform reavalia essa verificação periodicamente?
A) Validação contínua, nas avaliações de saúde
B) Histórico de versões, na aba States
C) Run trigger, ligado ao próprio workspace
D) Política Sentinel, no policy set da organização

## 138 (marque 1)
As avaliações de saúde estão habilitadas, mas um workspace nunca é avaliado. Qual característica dele explica isso?
A) Ele usa o fluxo de trabalho por VCS
B) Ele usa o modo de execução Local
C) Ele tem o apply manual como padrão
D) Ele está fora do Default Project

## 139 (marque 1)
Uma gestora quer saber quais versões do Terraform e de cada módulo estão em uso em todos os workspaces da organização, sem abrir um por um. Onde ela encontra isso?
A) No Explorer
B) Na aba States
C) Na aba Policy Sets
D) No Private Registry

## 140 (marque 1)
Uma versão de módulo com falha foi descontinuada. O administrador quer registrar, em cada workspace que a usa, uma pendência para a equipe responsável atualizar. O que usar?
A) Tags novas, criadas no repositório Git do módulo
B) Change requests, criados a partir de uma consulta no Explorer
C) Run triggers, criados a partir do workspace do módulo
D) Planos salvos, criados pela CLI em cada workspace

## 141 (marque 1)
Uma empresa quer publicar módulos próprios, versionados e com documentação, visíveis somente para os membros da organização. O que o HCP Terraform oferece para isso?
A) Variable set global
B) Policy set da organização
C) Terraform Registry público
D) Private registry

## 142 (marque 1)
A equipe de plataforma aprovou alguns módulos do Terraform Registry público. Ela quer que os desenvolvedores encontrem esses módulos, com a documentação, no mesmo catálogo dos módulos internos do HCP Terraform. O que fazer?
A) Adicionar os módulos públicos ao registro privado da organização
B) Criar um variable set global com os endereços dos módulos públicos
C) Copiar o código dos módulos públicos para cada um dos workspaces
D) Transferir os módulos públicos para um projeto chamado Default Project

## 143 (marque 1)
Um módulo do registro privado foi publicado a partir de um repositório Git, no modo por tags. Como a equipe lança a versão 1.3.0?
A) Criando no repositório um branch `v1.3.0`
B) Enviando ao repositório uma tag `v1.3.0`
C) Mudando `required_version` para 1.3.0
D) Rodando `terraform apply` no módulo

## 144 (marque 1)
Uma desenvolvedora vai usar a CLI com o HCP Terraform pela primeira vez no notebook. Qual comando obtém e guarda o token de acesso dela?
A) `terraform login`
B) `terraform init`
C) `terraform cloud auth`
D) `terraform providers lock`

## 145 (marque 1)
Sem nenhum credentials helper configurado, onde o `terraform login` guarda o token obtido?
A) Criptografado, no arquivo `terraform.tfstate` do projeto
B) Em texto simples, no arquivo `credentials.tfrc.json` do usuário
C) Em texto simples, no arquivo `.terraform.lock.hcl` do projeto
D) Criptografado, no arquivo `variables.tf` da configuração

## 146 (marque 1)
Um pipeline sem interação precisa autenticar a CLI em `app.terraform.io`. O token está no cofre do CI e não deve ser gravado em arquivo. Qual opção funciona?
A) Rodar `terraform login` como primeira etapa do pipeline
B) Expor o token na variável `TF_TOKEN_app_terraform_io`
C) Escrever o token no bloco `cloud` do repositório
D) Expor o token na variável `TF_VAR_app_terraform_io`

## 147 (marque 1)
Qual bloco conecta uma configuração ao workspace `rede-prod` da organização `acme` no HCP Terraform, na forma recomendada hoje?
A) Um bloco `cloud` dentro de `terraform`, com `organization` e `workspaces`
B) Um bloco `backend "local"` dentro de `terraform`, com `path` do workspace
C) Um bloco `module` na raiz, com `source` apontando para o workspace
D) Um bloco `provider "cloud"` na raiz, com `organization` e `workspaces`

## 148 (marque 1)
Uma configuração tem, no mesmo bloco `terraform`, um `backend "s3"` e um bloco `cloud`. O que acontece no `terraform init`?
A) Ele usa o S3 e só aproveita o `cloud` para as variáveis
B) Ele falha, porque os dois não podem coexistir
C) Ele grava o estado nos dois lugares, por redundância
D) Ele usa o `cloud` e guarda no S3 os planos salvos

## 149 (marque 1)
Um projeto usa estado local. A equipe adicionou o bloco `cloud`, já fez o login e parou outras operações. Qual é o próximo passo para levar o estado ao HCP Terraform?
A) Rodar `terraform apply` para recriar os recursos
B) Rodar `terraform state rm` e depois um novo plano
C) Rodar `terraform import` para cada recurso existente
D) Rodar `terraform init` e aceitar a migração do estado

## 150 (marque 1)
No bloco `workspaces` do bloco `cloud`, uma equipe quer que o mesmo diretório trabalhe com vários workspaces, como `app-dev` e `app-prod`, alternando pela CLI. Qual argumento usar?
A) `tags`
B) `name`
C) `prefix`
D) `hostname`

## 151 (marque 1)
A mesma configuração é usada por duas organizações do HCP Terraform. O nome da organização deve vir do ambiente do pipeline, sem mudar o código. O que fazer?
A) Escrever `organization = var.org` e definir `TF_VAR_org`
B) Omitir `organization` e definir `TF_CLOUD_ORGANIZATION`
C) Omitir o bloco `cloud` e definir `TF_CLOUD_ORGANIZATION`
D) Manter `organization` fixo e definir `TF_CLOUD_ORGANIZATION`

## 152 (marque 1)
Com um workspace no modo remoto e sem VCS, a CLI envia o diretório da configuração inteiro ao HCP Terraform. Há uma pasta de vídeos que não deve ser enviada. Como excluí-la do envio?
A) Listá-la em `exclude` no bloco `cloud`
B) Listá-la somente no arquivo `.gitignore`
C) Listá-la em um arquivo `.terraformignore`
D) Listá-la no arquivo `.terraform.lock.hcl`

## 153 (marque 1)
Uma auditoria pede o fim das chaves estáticas da AWS guardadas nos workspaces. Cada execução deve receber credenciais temporárias. Qual recurso do HCP Terraform atende?
A) Token de organização usado como chave da AWS
B) Credenciais dinâmicas de provider, por OIDC
C) Variable set prioritário com as chaves atuais
D) Variáveis de ambiente marcadas como sensíveis

## 154 (marque 1)
O workspace `app` precisa ler um output do workspace `rede`. A equipe quer dar acesso só aos outputs, e não ao estado completo. O que a documentação recomenda?
A) O data source `tfe_outputs`, do provider `tfe`
B) O data source `terraform_remote_state`, do próprio Terraform
C) O compartilhamento do estado de `rede` com toda a organização
D) O download do estado de `rede` para o repositório de `app`

## 155 (marque 1)
Um workspace novo usa `terraform_remote_state` para ler outro workspace da mesma organização e recebe erro de acesso negado. As configurações do workspace de origem são as padrão. Qual é a causa?
A) O data source só lê estados guardados em backend S3 ou local
B) A origem não compartilha o estado com outros workspaces por padrão
C) A origem e o destino precisam estar ligados por um run trigger
D) O destino precisa ser administrador da organização de origem

## 156 (marque 2)
Um repositório guarda várias configurações, cada uma em uma pasta com o próprio workspace. Hoje, qualquer commit inicia execuções em todos os workspaces. Quais ajustes em cada workspace resolvem isso? Escolha duas.
A) Habilitar o auto-apply para as execuções acabarem mais rápido
B) Desligar os planos especulativos em pull requests do repositório
C) Definir o Terraform Working Directory com a pasta da configuração
D) Disparar execuções só quando arquivos dos caminhos indicados mudarem
E) Trocar o modo de execução para Agent, com um pool por pasta

## 157 (marque 1)
Uma ferramenta externa de segurança deve receber o plano e responder se a execução pode seguir, antes do apply. Qual integração do HCP Terraform faz essa chamada durante a execução?
A) Run task no estágio post-plan
B) Avaliação de saúde
C) Notificação do workspace
D) Run trigger no workspace

## 158 (marque 1)
Um script precisa iniciar execuções em alguns workspaces pela API, sem depender da conta de uma pessoa. Que tipo de token é o mais adequado?
A) Token de organização
B) Token de trilha de auditoria
C) Token de equipe
D) Token de agente

## 159 (marque 1)
Depois de um incidente, um administrador precisa descobrir o que mudou no estado de um workspace entre ontem e hoje e qual execução causou a mudança. Onde ele vê isso com menos esforço?
A) No comando `terraform state list`, que mostra os recursos atuais
B) No registro privado, que lista as versões dos módulos usados
C) Na aba States, que lista as versões e as diferenças entre elas
D) Na aba Variables, que lista os valores e as datas de alteração

## 160 (marque 1)
Um workspace remoto tem estimativa de custo e políticas Sentinel habilitadas. Em que ordem as etapas ocorrem em uma execução confirmada?
A) Plan, apply, estimativa de custo, política Sentinel
B) Estimativa de custo, plan, política Sentinel, apply
C) Plan, estimativa de custo, política Sentinel, apply
D) Política Sentinel, plan, estimativa de custo, apply