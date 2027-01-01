# Build fora da VPS (GitHub Actions). A VPS so roda o nginx com os arquivos prontos.
#
# Durante a troca de versao o proxy atende com o container antigo e o novo ao
# mesmo tempo: o HTML vem de um e o JS pode ser pedido ao outro. Por isso o
# deploy tem duas etapas (ver .github/workflows/deploy-vps.yml):
#   1. target bridge: a versao no ar, mais os assets da versao nova
#   2. target final: a versao nova, mais os assets da versao anterior
# PREV e a imagem no ar. Sem ela (primeiro deploy, build local) vale o nginx puro.
ARG PREV=nginx:1.27-alpine

FROM node:24-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build && ls dist/assets > assets.txt

FROM ${PREV} AS bridge
COPY --from=build /app/dist/assets /usr/share/nginx/html/assets
COPY --from=build /app/assets.txt /etc/nginx/next-assets.txt

# So os assets do build da versao anterior, sem os que ela mesma ja tinha herdado.
FROM ${PREV} AS previous
RUN mkdir -p /usr/share/nginx/html/assets && cd /usr/share/nginx/html/assets && \
    if [ -f /etc/nginx/own-assets.txt ]; then \
      for f in *; do grep -qxF "$f" /etc/nginx/own-assets.txt || rm -f "$f"; done; \
    fi

FROM nginx:1.27-alpine AS final
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY serve.sh /serve.sh
COPY --from=previous /usr/share/nginx/html/assets /usr/share/nginx/html/assets
COPY --from=build /app/dist /usr/share/nginx/html
COPY --from=build /app/assets.txt /etc/nginx/own-assets.txt
EXPOSE 80
# start-interval: testa a cada 1s so na subida, para o proxy liberar o container logo (Docker 25+)
# interval de 3s: na saida, o container precisa ficar "unhealthy" bem antes de fechar (ver serve.sh)
HEALTHCHECK --interval=3s --timeout=5s --retries=3 --start-period=20s --start-interval=1s CMD wget -qO- http://127.0.0.1/healthz || exit 1
CMD ["/serve.sh"]
