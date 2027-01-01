#!/usr/bin/env bash
# Repete a troca que o Coolify faz, com o Traefik na frente e visitas sem parar:
# sobe o container novo, espera ficar saudavel e da docker stop no antigo.
# Nenhuma visita pode falhar.
set -euo pipefail
cd "$(dirname "$0")/../../Site"
tmp=$(mktemp -d)
trap 'touch "$tmp/stop"; docker rm -f proxy old new >/dev/null 2>&1 || true; docker network rm swap >/dev/null 2>&1 || true' EXIT

start() {
  docker run -d --name "$1" --network swap -l traefik.enable=true \
    -l 'traefik.http.routers.site.rule=PathPrefix(`/`)' \
    -l traefik.http.routers.site.service=site \
    -l traefik.http.services.site.loadbalancer.server.port=80 site:swap >/dev/null
  for _ in $(seq 30); do
    [ "$(docker inspect -f '{{.State.Health.Status}}' "$1")" = healthy ] && return
    sleep 1
  done
  echo "$1 nao ficou saudavel"; docker logs "$1"; exit 1
}
visits() {
  while [ ! -f "$tmp/stop" ]; do
    curl -s -m 5 -o /dev/null -w '%{http_code}\n' localhost:8090/ >> "$tmp/codes.$1" || true
    sleep 0.05
  done
}

docker build -q -t site:swap . >/dev/null
docker network create swap >/dev/null
docker run -d --name proxy --network swap -p 8090:80 -v /var/run/docker.sock:/var/run/docker.sock:ro traefik:v3.6 \
  --providers.docker=true --providers.docker.exposedbydefault=false --providers.docker.network=swap \
  --entrypoints.web.address=:80 >/dev/null
start old
for _ in $(seq 30); do [ "$(curl -s -o /dev/null -w '%{http_code}' localhost:8090/)" = 200 ] && break; sleep 1; done

for i in 1 2 3 4; do visits "$i" & done
sleep 2
start new
sleep 5
began=$SECONDS
docker stop --time=30 old >/dev/null
took=$((SECONDS - began))
sleep 5
touch "$tmp/stop"; wait

echo "docker stop levou ${took}s"
sort "$tmp"/codes.* | uniq -c
[ "$(docker inspect -f '{{.State.Health.Status}}' old)" = unhealthy ] || { echo "o antigo nao avisou que ia sair"; exit 1; }
[ "$(docker inspect -f '{{.State.ExitCode}}' old)" = 0 ] || { echo "o antigo foi morto antes de terminar"; exit 1; }
[ "$took" -lt 28 ] || { echo "perto demais do prazo do Coolify"; exit 1; }
[ "$(cat "$tmp"/codes.* | wc -l)" -gt 500 ] || { echo "visitas de menos para provar algo"; exit 1; }
if grep -vx 200 "$tmp"/codes.*; then echo "houve visita com falha durante a troca"; exit 1; fi
echo "ok: nenhuma visita falhou durante a troca"
