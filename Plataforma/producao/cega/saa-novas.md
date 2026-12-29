## 1 (marque 1)
Um site de esportes usa o CloudFront com uma origem própria em Ohio e público em todos os continentes. A cada novo vídeo, vários caches regionais pedem o mesmo arquivo à origem ao mesmo tempo, e ela satura. A chave de cache e o TTL já estão corretos. Qual ajuste reduz mais essas buscas?
A) Criar uma segunda origem e um grupo com failover de origem
B) Criar uma distribuição do CloudFront para cada continente
C) Ativar a compressão automática de objetos na distribuição
D) Ativar o Origin Shield na região mais próxima da origem

## 2 (marque 1)
Uma filial em Jacarta acessa cargas em Frankfurt por uma Site-to-Site VPN ligada a um virtual private gateway. A banda basta, mas o trajeto longo pela internet causa perdas e oscilação de latência. Não há orçamento para um circuito dedicado. Como melhorar a estabilidade?
A) Criar uma nova VPN com aceleração habilitada, ligada a um transit gateway
B) Habilitar a aceleração na VPN atual, mantendo o virtual private gateway
C) Colocar uma distribuição do CloudFront na frente do virtual private gateway
D) Criar uma segunda VPN no mesmo virtual private gateway e alternar os túneis

## 3 (marque 1)
Uma API REST regional no API Gateway devolve cotações de frete calculadas por um sistema legado lento. Muitas requisições `GET` repetem os mesmos parâmetros, e o resultado vale por 10 minutos. Como reduzir a latência e a carga no legado sem escrever código?
A) Ativar o cache do estágio com TTL de 600 segundos e os parâmetros como chave
B) Migrar para uma HTTP API, que guarda as respostas em cache automaticamente
C) Aumentar o tempo limite da integração para esperar as respostas mais demoradas
D) Configurar um usage plan com limite de requisições por segundo para cada cliente

## 4 (marque 2)
Eventos de vendas chegam a um stream do Kinesis Data Streams e precisam aparecer em consultas SQL no Amazon Redshift com atraso de segundos. A equipe não quer gravar arquivos intermediários no S3 nem manter consumidores. O que configurar no Redshift? Escolha duas.
A) Um esquema externo que aponte para o Kinesis, com uma função do IAM que permita a leitura
B) Um stream do Data Firehose com o Redshift como destino final dos eventos
C) Uma view materializada sobre o stream, com atualização automática
D) Uma tabela externa do Redshift Spectrum sobre o stream de vendas
E) Um comando `COPY` agendado a cada minuto com o ARN do stream como origem