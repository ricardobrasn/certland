# Certland: como operar

**Ligar:** dois cliques em `iniciar.cmd`. O endereço público aparece na segunda janela e muda a cada vez que ela é aberta.

**Virar administrador:** crie sua conta no site e rode, nesta pasta:

    .\ferramentas\node.exe servidor\tornar-admin.mjs seu@email.com

O painel fica em Perfil > Administração: conferir certificações, denúncias, créditos, bloqueios e códigos de senha.

**Configuração:** `.env.example` lista todos os campos. Em uma instalação nova, copie para `privado\config.env` e preencha.

**Ativar compras (Stripe):** abra `privado\config.env` e preencha:

1. `STRIPE_SECRET_KEY`: painel do Stripe > Desenvolvedores > Chaves de API. Comece com a de teste (`sk_test_...`).
2. `STRIPE_WEBHOOK_SECRET`: crie um webhook para `https://SEU-ENDERECO/api/stripe/webhook` com os eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded` e `charge.refunded`. Se o endereço mudar, atualize o webhook.
3. `RESPONSAVEL` e `CONTATO`: aparecem na política de privacidade e no suporte.

Reinicie o servidor depois de salvar. Os meios de pagamento (cartão, Pix) são os que estiverem ativos na sua conta Stripe.

**Dados:** tudo fica em `privado\cumulo.db`, com cópia diária em `privado\copias` (7 dias). Nunca compartilhe a pasta `privado`. Guarde uma cópia fora deste computador.

**Preços e regras:** `servidor\base.mjs`, em `REGRAS`, `SIMULADO` e `PACOTES`. O treino gasta `treino` crédito a cada `treinoLote` questões.

**Compras:** além da volta do Stripe, o servidor confere sozinho os pedidos pendentes a cada 15 segundos.

**Banco:** SQLite. Contas, créditos e progresso ficam em `privado\cumulo.db`; provas e questões, em `privado\conteudo.db`, refeito sozinho ao ligar o servidor quando algum arquivo de `conteudo\` muda.

**Provas:** `conteudo\provas\*.json`, com número de questões, minutos, domínios e a fonte oficial. `conferido: false` indica número que o fornecedor não publica.

**Questões:** `conteudo\questoes\<prova>\*.json`. Uma prova é liberada com 60 questões e todos os domínios cobertos; os simulados (até 5) aparecem conforme o banco cresce. Para conferir: `ferramentas\node.exe servidor\conferir-questoes.mjs`.

**Rede:** amizade, conversa, recados e bloqueio ficam em `servidor\rede.mjs`. Denúncias chegam em Perfil, Administração; as feitas de dentro de uma conversa trazem as últimas 20 mensagens.

**Hospedar no Portainer:** siga `hospedagem\PORTAINER.md`.
