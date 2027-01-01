#!/usr/bin/env bash
# Espera ate todos os containers no ar terem o arquivo. Uso: wait-for-asset.sh <url>
# O proxy alterna entre o antigo e o novo, entao so varias respostas 200
# seguidas indicam que o antigo saiu. O ?check evita a resposta guardada no Cloudflare.
set -euo pipefail
url="$1"; need="${NEED:-15}"; pause="${PAUSE:-2}"; limit="${LIMIT:-300}"
ok=0
while [ "$SECONDS" -lt "$limit" ]; do
  code=$(curl -s -m 10 -o /dev/null -w '%{http_code}' "$url?check=$RANDOM$RANDOM" || true)
  if [ "$code" = 200 ]; then ok=$((ok + 1)); else ok=0; fi
  if [ "$ok" -ge "$need" ]; then echo "Arquivo no ar depois de ${SECONDS}s"; exit 0; fi
  sleep "$pause"
done
# Seguir e melhor que parar: sem a confirmacao, o pior caso e o 404 de antes.
echo "::warning::Nao confirmei a etapa 1 em ${limit}s (ultima resposta: $code). Sigo para a etapa 2."
