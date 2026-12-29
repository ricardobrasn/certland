# Como escrever questões do Cúmulo
Arquivo: JSON UTF-8, array de objetos, em conteudo/questoes/<prova>/<nome>.json
{"dominio":1,"tarefa":"1.1","enunciado":"...","nCorretas":1,"alternativas":[["texto","por que está certa/errada"],...],"resolver":"...","executar":["passo","passo"],"uso":"simulado"}
- As alternativas CORRETAS vêm primeiro (o site embaralha). 4 alternativas com 1 correta; 5 com 2 corretas (e o enunciado termina dizendo "Escolha duas."). Cerca de 15% com 2 corretas.
- `tarefa` é opcional; se usar, tem de existir na prova. `uso`: "simulado" reserva a questão para simulados; "estudo" só para estudo; ausente = ambos.
- Português do Brasil, conteúdo 100% ORIGINAL. Nunca copie nem parafraseie questões reais, dumps ou simulados de terceiros. Não afirme que é questão oficial.
- Nível e estilo da prova real: cenário curto, com uma restrição decisiva (custo, menor esforço operacional, RTO/RPO, conformidade). Uma única resposta defensável; erradas plausíveis, mas claramente erradas por um motivo técnico que o comentário explica em uma frase.
- As alternativas devem ter tamanhos parecidos. A correta NÃO pode ser a mais longa em mais de 35% das questões (o conferidor mede).
- `resolver`: 1 a 3 frases com a pista do enunciado e o raciocínio. `executar`: 2 a 5 passos práticos, com comando ou caminho real no console.
- Precisão acima de tudo: em limites, nomes, cotas, recursos novos ou aposentados, confira na documentação oficial (busca na web). Na dúvida, não use o fato. Evite serviços aposentados como resposta correta.
- Varie os assuntos: não repita o mesmo conceito com outra história. Marcação permitida: só `código` entre crases.
- Valide: ./ferramentas/node.exe servidor/conferir-questoes.mjs <prova>  (na pasta Plataforma)
- A correta também não pode ser a mais CURTA em mais de 35%.
- Serviços AWS em manutenção (não usar como resposta correta; ver docs.aws.amazon.com/general/latest/gr/maintenance_services.html): SageMaker Model Monitor, Clarify, A2I, Audit Manager, CloudTrail Lake, Bedrock Agents Classic, Application Discovery Service.
