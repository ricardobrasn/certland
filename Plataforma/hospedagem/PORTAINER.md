# Certland no Portainer

As seções 1 a 8 servem para um ambiente **Docker comum**. O da FAC é Swarm: veja a última seção. Rode sempre **um** container só: o banco é SQLite.

## 1. Antes de começar

- Um domínio ou subdomínio com registro DNS do tipo A apontando para o IP do servidor.
- Portas 80 e 443 liberadas no firewall do servidor.
- Saber se já existe um proxy nas portas 80 e 443 (Nginx Proxy Manager, Traefik...). Isso define a stack do passo 3.

## 2. Criar a imagem

1. Neste computador, dê dois cliques em `hospedagem\empacotar.cmd`. Ele gera `certland-imagem.tar`, sem a pasta `privado`.
2. No Portainer: **Images > Build a new image**.
3. Nome: `certland:1`. Método: **Upload**. Escolha o arquivo `.tar`. Em Dockerfile path, deixe `Dockerfile`.
4. Clique em **Build the image** e espere terminar.

Não envie esta imagem para um repositório público: ela contém todas as questões com gabarito.

## 3. Criar a stack

Em **Stacks > Add stack**, nome `certland`, método **Web editor**, cole um dos arquivos:

| Situação | Arquivo |
|---|---|
| Nada usa as portas 80 e 443 | `stack-completa.yml` (o Caddy cuida do HTTPS sozinho) |
| Já existe um proxy | `stack-com-proxy.yml` |

Em **Environment variables**, preencha:

| Variável | Valor |
|---|---|
| `VERSAO` | `1` |
| `DOMINIO` | `certland.seudominio.com.br`, sem `https://` |
| `REDE_PROXY` | só com proxy: nome da rede Docker em que ele está (veja em Networks) |
| `STRIPE_SECRET_KEY` | chave do Stripe; vazia deixa as compras desligadas |
| `STRIPE_WEBHOOK_SECRET` | veja o passo 5 |
| `RESPONSAVEL` e `CONTATO` | nome e e-mail que aparecem na política de privacidade |
| `INDEXAR` | `sim` só quando quiser aparecer no Google |

Clique em **Deploy the stack**. Se houver a opção de baixar a imagem de novo (re-pull), deixe desligada.

**Com proxy:** aponte o domínio para `http`, host `certland`, porta `8770`, e ative o HTTPS nele. Se o Cloudflare estiver na frente do proxy (nuvem laranja) ou se você usar Cloudflare Tunnel, crie também `IP_CABECALHO` com o valor `cf-connecting-ip`, e garanta que o servidor só aceite acesso vindo do Cloudflare.

## 4. Conferir e virar administrador

1. O container `certland` deve ficar **healthy** em cerca de um minuto. Se não ficar, veja **Logs**.
2. Abra `https://SEU-DOMINIO` e crie sua conta.
3. No Portainer, abra o container `certland` > **Console** > Connect, com `/bin/sh`, e rode:

       node servidor/tornar-admin.mjs seu@email.com

## 5. Stripe

1. Crie o webhook para `https://SEU-DOMINIO/api/stripe/webhook`, com os eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded` e `charge.refunded`.
2. Coloque o segredo (`whsec_...`) em `STRIPE_WEBHOOK_SECRET` e atualize a stack.
3. Faça uma compra com a chave de teste. Só depois troque para a chave real, que tem um webhook próprio.

## 6. Atualizar

1. Rode `empacotar.cmd` de novo e crie a imagem com o próximo número (`certland:2`).
2. Na stack, mude `VERSAO` para `2` e clique em **Update the stack**.
3. Se algo der errado, volte `VERSAO` para `1`.

Contas, créditos e progresso ficam no volume `certland_dados`, que não é tocado. **Nunca apague esse volume** nem marque a remoção de volumes ao excluir a stack.

No Swarm da FAC o volume é declarado como externo, então nem excluir a stack apaga o banco. Além disso, toda partida guarda o banco como estava antes de qualquer mudança, em `/dados/copias/partida-DATA.db` (as 5 últimas).

## 7. Cópias de segurança

O site guarda uma cópia por dia, dos últimos 7 dias, em `/dados/copias`. Elas ficam no mesmo servidor, então leve uma para fora toda semana. No terminal do servidor:

    docker cp certland:/dados/copias ./copias-certland
    docker cp certland:/dados/segredo.bin ./copias-certland/

Para restaurar, pare o container `certland` no Portainer e, na pasta da cópia, rode com a data desejada:

    docker run --rm --user root -v certland_dados:/dados -v "$PWD":/r certland:1 sh -c "rm -f /dados/cumulo.db-wal /dados/cumulo.db-shm && cp /r/cumulo-AAAA-MM-DD.db /dados/cumulo.db && chown node:node /dados/cumulo.db"

Depois ligue o container. O que aconteceu após a hora da cópia se perde.

## 8. Contas deste computador

O servidor começa vazio. As contas daqui foram feitas com compras de teste do Stripe, então o melhor é não levá-las.

## Antes de vender de verdade

- Não há envio de e-mail: quem esquece a senha depende de um código gerado no painel de administração.
- Os termos de uso e a política de privacidade ainda precisam de revisão jurídica.
- Marca e domínio "Certland" não foram pesquisados.

## No Portainer da FAC (já publicado)

Lá é Docker Swarm com Traefik, então a stack usada é `stack-certland-swarm.yml`, criada em 29/12/2026 com o nome `certland`, imagem `certland:N` (o número fica fixo no texto da stack, na linha `image:`; não há mais a variável `VERSAO`, para que uma aba antiga do Portainer não volte a versão sem querer) e volume `certland_dados`.

1. **DNS (HostGator):** os registros A de `certland.com.br` e `www` devem apontar para `158.69.192.45`.
2. **Certificado:** depois que o DNS mudar, atualize a stack (Update the stack) para o Traefik pedir o certificado de novo.
3. **Stripe:** `STRIPE_SECRET_KEY` aceita `sk_live_` ou `rk_live_` (a restrita precisa de escrita em Checkout Sessions). `STRIPE_WEBHOOK_SECRET` começa com `whsec_`.
4. **Google:** no Google Cloud, crie um cliente OAuth do tipo Aplicativo da Web, com a origem `https://certland.com.br` e o retorno `https://certland.com.br/api/google/volta`. Publique a tela de consentimento em produção. Preencha `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` na stack.
5. **Console do container:** `/bin/sh`, como na seção 4.

As variáveis são preenchidas em Stacks > certland > Editor > Environment variables, seguidas de Update the stack.

### Personagens da cidade

São moradores fictícios. O site público não indica quem é personagem, nem nos dados enviados ao navegador; só Painel > Ajustes e o banco mostram. Ficam só na tabela `personagens` do banco, separados de `usuarios`. A cada conta nova, um deles sai (coluna `ativo`). Para tirar todos: Painel > Ajustes > Retirar todos. Eles não voltam sozinhos.

### Painel do dono

O endereço em `DONO_EMAIL` recebe acesso total. Como o cadastro comum não confirma e-mail, vale uma destas provas:

- entrar com o Google usando esse e-mail; ou
- abrir `https://certland.com.br/#/cadastro/codigo`, criar a conta com esse e-mail e informar o **código do dono**. Na página comum de cadastro o site só diz que já existe uma conta com o e-mail, sem revelar que ele é especial. O código aparece em Services > certland_certland > Service logs, na linha "Código do dono", e muda a cada reinício.

Depois de entrar, abra o botão **Painel** no topo. Em **Administradores**, adicione quem quiser pelo e-mail da conta. Se perder o acesso, no console do container: `node servidor/tornar-admin.mjs email@exemplo.com dono`.
