## 1 (marque 1)
As credenciais temporárias da role de uma instância EC2 foram copiadas por um invasor. A instância já foi isolada, mas o invasor continua chamando APIs de fora. Outras instâncias usam a mesma role; aceita-se que elas percam o acesso até receberem credenciais novas, sem trocar de role. O que fazer?
A) Desativar as chaves de acesso do usuário que criou a role da instância
B) Encerrar a instância isolada para invalidar as credenciais dela
C) Excluir a role e criar outra com o mesmo nome e as mesmas políticas
D) Revogar as sessões ativas da role com negação por `aws:TokenIssueTime`