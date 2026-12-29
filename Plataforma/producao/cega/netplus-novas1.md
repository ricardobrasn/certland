## 1 (marque 1)
Uma captura em um túnel IPsec mostra pacotes com o protocolo IP 51. O conteúdo está legível, mas qualquer alteração no caminho faz o receptor descartar o pacote. O que o túnel está usando?
A) GRE, que encapsula protocolos em um túnel
B) IKE, que negocia as chaves entre os pares
C) AH, que autentica os pacotes sem criptografar
D) ESP, que autentica e criptografa o conteúdo

## 2 (marque 1)
Dois switches do mesmo prédio, separados por 250 metros, serão ligados a 10 Gbps com módulos 10GBASE-SR, que operam em 850 nm. Qual fibra deve ser usada?
A) Multimodo OM3
B) Monomodo OS2
C) Multimodo OM1
D) Multimodo OM2

## 3 (marque 1)
Um conversor de mídia antigo tem duas entradas ópticas quadradas. O conector encaixa ao empurrar e solta ao puxar, sem girar nem apertar trava, e usa ferrolho de 2,5 mm. Qual conector o cordão deve ter?
A) ST
B) SC
C) MPO
D) LC

## 4 (marque 1)
Um hospital quer identificar ataques na rede dos equipamentos médicos. A regra é não colocar no caminho do tráfego nada que possa atrasá-lo ou interrompê-lo. O que deve ser instalado?
A) Um firewall entre os equipamentos e a rede
B) Um IPS em linha, com bloqueio automático
C) Um IDS que receba uma cópia do tráfego
D) Um proxy para as conexões dos equipamentos

## 5 (marque 2)
Dois roteadores ligados ao mesmo segmento Ethernet têm OSPF ativo e respondem ao ping entre si, mas não formam adjacência. Quais itens precisam ser iguais nas duas interfaces? Escolha duas.
A) ID do processo OSPF
B) Número da área OSPF
C) Custo OSPF da interface
D) Temporizadores hello e dead
E) Identificador do roteador

## 6 (marque 1)
Um hotel oferece Wi-Fi em um SSID de visitantes, já isolado das redes internas. Agora quer que cada hóspede leia e aceite os termos de uso antes de navegar. O que deve ser configurado?
A) Uma senha WPA3 no SSID de visitantes
B) Um servidor RADIUS para os visitantes
C) Um captive portal no SSID de visitantes
D) Uma rede oculta só para os visitantes

## 7 (marque 1)
O fabricante anunciou que um roteador deixou de ser vendido, mas continuará recebendo correções de segurança por mais três anos. Como descrever a situação do equipamento hoje?
A) Passou do fim da vida comercial (EOL) e também do fim do suporte (EOS)
B) Passou do fim da vida comercial (EOL), mas não do fim do suporte (EOS)
C) Segue no ciclo normal de vendas, sem data de fim do suporte (EOS)
D) Passou do fim do suporte (EOS), mas não do fim da vida comercial (EOL)

## 8 (marque 1)
Um roteador recebe respostas de quatro servidores NTP, que se anunciam como stratum 1, 3, 5 e 8. O que a informação de stratum indica?
A) O de stratum 1 está mais próximo da fonte de referência
B) O de stratum 5 é cinco vezes mais preciso que os demais
C) O de stratum 8 é o relógio atômico principal da rede
D) O de stratum 3 aceita no máximo três clientes por vez

## 9 (marque 1)
Notebooks em viagem precisam criptografar as consultas DNS, mas muitas redes de hotel só liberam as portas TCP 80 e 443. Qual opção funciona nessas redes sem usar VPN?
A) DNS over TLS (DoT)
B) DNS tradicional sobre TCP
C) DNS over HTTPS (DoH)
D) DNSSEC na zona da empresa

## 10 (marque 1)
A sala de rede usa uma fechadura comum. Chaves já foram copiadas, e ex-funcionários podem ter guardado as suas. A empresa quer cancelar o acesso de uma pessoa sem afetar as demais. O que instalar?
A) Câmera com gravação contínua na porta da sala
B) Fechadura mecânica nova com chave mais resistente
C) Teclado com um único código para toda a equipe
D) Fechadura eletrônica com crachá individual

## 11 (marque 2)
Uma fábrica quer ligar a rede de escritório à rede dos sensores IIoT e dos controladores industriais (SCADA/ICS), que param se receberem tráfego inesperado. Quais medidas são adequadas? Escolha duas.
A) Usar monitoramento passivo na rede industrial
B) Reiniciar os controladores a cada correção do escritório
C) Unir as redes em uma VLAN para simplificar o suporte
D) Separar as redes de TI e de OT com um firewall
E) Liberar a navegação na internet nos controladores

## 12 (marque 1)
Um técnico precisa saber qual switch é a raiz do spanning tree. SW1 tem prioridade 32768 e MAC 0011.1111.1111; SW2, 28672 e 00AA.AAAA.AAAA; SW3, 28672 e 0055.5555.5555; SW4, 61440 e 0001.0101.0101. Qual é a raiz?
A) SW1
B) SW3
C) SW2
D) SW4

## 13 (marque 2)
Depois que as filiais passaram a usar um túnel IPsec, o ping comum funciona, mas páginas com muito conteúdo travam ao carregar. O firewall do caminho descarta todo o ICMP. Quais ações corrigem a causa? Escolha duas.
A) Trocar o servidor DNS usado pelas filiais
B) Aumentar a MTU dos computadores para 9000
C) Reduzir a concessão do DHCP nas filiais
D) Reduzir o MSS do TCP nos roteadores do túnel
E) Permitir o ICMP de fragmentação necessária

## 14 (marque 1)
Um computador Windows aparece com o endereço 169.254.77.12 e não acessa a rede. Outros computadores do setor, ligados antes, funcionam. O escopo do DHCP mostra 100% de uso. Qual é a causa?
A) Endereço duplicado no segmento
B) Registro incorreto no servidor DNS
C) Esgotamento do pool de endereços
D) Máscara incorreta no escopo ativo

## 15 (marque 2)
Ao investigar um caminho, um técnico executa `show ip route` e lê a linha `O 10.20.0.0/16 [110/30] via 192.168.1.2, GigabitEthernet0/1`. O que ela informa? Escolha duas.
A) O próximo salto é o endereço 192.168.1.2
B) O roteador usará a rota para qualquer destino
C) A rota foi aprendida pelo protocolo OSPF
D) A métrica da rota até a rede é igual a 110
E) A rede de destino está conectada ao roteador