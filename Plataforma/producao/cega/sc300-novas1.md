## 1 (marque 1)
O projeto que usava o atributo de segurança personalizado `CodigoLegado` terminou. O locatário já tem 496 definições ativas, e serão criadas mais 5. O que fazer com o atributo antigo?
A) Adquirir licenças Microsoft Entra ID P2 para ampliar o limite
B) Desativar a definição, que deixa de contar no limite
C) Mover a definição para um novo conjunto de atributos
D) Renomear a definição e trocar seu tipo de dados para reutilizá-la

## 2 (marque 1)
Com o perfil de acesso à Internet ativo no Global Secure Access, o endereço do concentrador de VPN de um parceiro também é capturado, e a VPN falha. Só esse destino deve sair direto pela rede local. O que fazer?
A) Desativar o perfil de acesso à Internet para os usuários dessa VPN
B) Criar uma regra de bypass personalizado no perfil de acesso à Internet
C) Adicionar o destino como segmento de aplicativo no Quick Access
D) Criar uma regra de permissão na política de filtragem de conteúdo da Web

## 3 (marque 1)
Uma credencial federada foi criada há dias para um repositório do GitHub, com o assunto da branch `main`. O fluxo agora roda na branch `release` e a troca de token falha com AADSTS700213. Qual é a causa mais provável?
A) O segredo do aplicativo expirou e precisa ser renovado
B) O assunto do token não coincide com o da credencial
C) O aplicativo não tem função no Azure
D) A credencial ainda está se propagando pela região do Entra

## 4 (marque 1)
Um sistema local publicado pelo application proxy leva cerca de dois minutos para responder à primeira conexão, e os usuários externos recebem erro de tempo esgotado. Dentro da rede ele funciona. Que ajuste fazer na publicação?
A) Ativar a opção Translate URLs in Headers
B) Definir Backend Application Timeout como Long
C) Ativar a opção Use Persistent Cookie
D) Trocar a pré-autenticação de Microsoft Entra ID para Passthrough

## 5 (marque 1)
Um SaaS com SAML recebe dados pessoais na asserção. A norma interna exige que só o fornecedor consiga ler o conteúdo dela, mesmo que o navegador do usuário a registre. O SaaS aceita asserções cifradas. O que configurar no aplicativo empresarial?
A) Token encryption, com o certificado e a chave privada do fornecedor
B) Um novo certificado de assinatura SAML, enviado ao fornecedor
C) A verificação de assinatura das solicitações SAML do fornecedor
D) Token encryption, com o certificado de chave pública do fornecedor

## 6 (marque 1)
No Defender for Cloud Apps integrado ao Defender for Endpoint, com imposição de acesso ativa, um aplicativo de risco médio não deve ser bloqueado. O usuário precisa ver um aviso no dispositivo e poder continuar. O que fazer?
A) Reduzir a nota de risco do aplicativo no catálogo
B) Marcar o aplicativo com a tag Monitored
C) Marcar o aplicativo com a tag Unsanctioned
D) Marcar o aplicativo com a tag Sanctioned

## 7 (marque 1)
Na tabela `SigninLogs`, cada entrada traz em `ConditionalAccessPolicies` uma lista com várias políticas. Você quer contar as falhas de cada política separadamente. Qual operador KQL usar antes de filtrar o resultado e resumir?
A) `mv-expand`, para gerar uma linha por política
B) `distinct`, para listar os valores sem repetição
C) `project`, para manter só a coluna da lista
D) `join`, para unir a tabela com `AuditLogs`

## 8 (marque 1)
Uma recomendação do Microsoft Entra é válida, mas só poderá ser tratada depois de um projeto que termina em quatro meses. Ela deve sair da lista de ativas e voltar sozinha na data certa. O que fazer?
A) Marcar a recomendação como descartada e informar o motivo
B) Manter a recomendação ativa e criar um alerta no Azure Monitor
C) Marcar a recomendação como adiada e escolher a data
D) Marcar a recomendação como concluída e anotar a pendência

## 9 (marque 2)
Uma investigadora procura nos logs de auditoria quem alterou um atributo de segurança personalizado de um usuário. Ela vê as demais mudanças do diretório, mas nada sobre esses atributos. O que ela precisa? Escolha duas.
A) Receber a função Leitor de Log de Atributos
B) Abrir a guia Segurança Personalizada dos logs de auditoria
C) Abrir a guia Entradas da entidade de serviço
D) Receber a função Leitor de Relatórios
E) Aguardar 30 dias até o evento aparecer no diretório