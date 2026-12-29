# Imagem da Certland. Não leva a pasta "privado": contas, chaves e cópias ficam no volume /dados.
FROM node:26.15.1-slim
WORKDIR /app
COPY --chown=root:root servidor ./servidor
COPY --chown=root:root publico ./publico
COPY --chown=root:root conteudo ./conteudo
RUN chmod -R a+rX,go-w /app && mkdir -p /dados && chown node:node /dados && chmod 700 /dados
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8770 CUMULO_PRIVADO=/dados TZ=America/Sao_Paulo
USER node
VOLUME /dados
EXPOSE 8770
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:8770/').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "servidor/servidor.mjs"]
