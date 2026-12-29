## 1 (marque 1)
Um recurso personalizado do CloudFormation chama uma função Lambda. A stack fica em `CREATE_IN_PROGRESS` por cerca de uma hora e falha por tempo esgotado, embora os logs mostrem que a função terminou em segundos, com uma exceção. Qual é a correção?
A) Aumentar o tempo limite da função Lambda para o valor máximo permitido
B) Definir `DependsOn` entre o recurso personalizado e a função Lambda na stack
C) Fazer a função enviar a resposta à `ResponseURL` também quando houver erro
D) Conceder à função Lambda permissão para chamar `cloudformation:SignalResource`