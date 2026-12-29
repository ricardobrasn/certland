## 1 (marque 1)
Em um nó, usuários comuns conseguem ler o token da conta de serviço usado pelo kube-proxy. Com as permissões padrão do kubeadm, o que alguém consegue com essa credencial?
A) Alterar as NetworkPolicies aplicadas aos pods daquele nó
B) Consultar Services, EndpointSlices e nós do cluster inteiro
C) Ler os Secrets de todos os namespaces em que há Services
D) Criar pods privilegiados nos nós em que o kube-proxy roda