#!/usr/bin/env bash
# Fixa a tag no Coolify e dispara o deploy. Uso: coolify-deploy.sh <tag>
# Precisa de HOOK e TOKEN no ambiente.
set -euo pipefail
tag="$1"
if [ -z "${HOOK:-}" ]; then echo "COOLIFY_WEBHOOK nao configurado, so a imagem foi publicada"; exit 0; fi
if [ -n "${TOKEN:-}" ]; then
  base="${HOOK%%/api/*}"
  uuid=$(printf '%s' "$HOOK" | sed -n 's/.*uuid=\([a-z0-9]*\).*/\1/p')
  if [ -z "$uuid" ]; then echo "UUID do app nao encontrado no webhook"; exit 1; fi
  curl -fsS -m 60 -o /dev/null -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    -d "{\"docker_registry_image_tag\":\"$tag\"}" "$base/api/v1/applications/$uuid"
fi
curl -fsS -m 60 -X POST -H "Authorization: Bearer ${TOKEN:-}" "$HOOK"
