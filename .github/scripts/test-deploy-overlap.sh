#!/usr/bin/env bash
# Monta tres versoes seguidas e confere que, nas duas etapas do deploy, qualquer
# container no ar tem os arquivos que o HTML de qualquer outro pede.
set -euo pipefail
cd "$(dirname "$0")/../../Site"
trap 'docker rm -f v1 bridge v2 v3 >/dev/null 2>&1 || true; git checkout -q -- src/pages/Home.jsx' EXIT

change() { sed -i "s/^export default function Home() {/&\n  if (typeof window !== \"undefined\") window.__build = $1;/" src/pages/Home.jsx; }
run() { docker run -d --name "$1" -p "$2:80" "site:$1" >/dev/null; curl -s --retry 20 --retry-delay 1 --retry-all-errors -fo /dev/null "localhost:$2/healthz"; }
assets() { docker exec "$1" cat "/etc/nginx/$2-assets.txt"; }
serves() { # <porta> <lista>: todos os arquivos respondem 200
  local n=0
  while read -r f; do curl -fsS -o /dev/null "localhost:$1/assets/$f" || { echo "FALTA $f na porta $1"; exit 1; }; n=$((n + 1)); done <<<"$2"
  [ "$n" -gt 10 ] || { echo "lista de assets curta demais: $n"; exit 1; }
}
check() { echo "ok: $1"; }

docker build -q -t site:v1 . >/dev/null
change 2
docker build -q --target bridge --build-arg PREV=site:v1 -t site:bridge . >/dev/null
docker build -q --build-arg PREV=site:v1 -t site:v2 . >/dev/null
change 3
docker build -q --build-arg PREV=site:v2 -t site:v3 . >/dev/null
run v1 8081; run bridge 8082; run v2 8083; run v3 8084

old=$(assets v1 own); new=$(assets v2 own)
entry_old=$(grep '^index-.*\.js$' <<<"$old"); entry_new=$(grep '^index-.*\.js$' <<<"$new")
[ "$entry_old" != "$entry_new" ] || { echo "as versoes sairam iguais, o teste nao prova nada"; exit 1; }

[ "$(curl -s localhost:8081/)" = "$(curl -s localhost:8082/)" ]; check "a ponte mostra o HTML da versao no ar"
serves 8082 "$old"; serves 8082 "$new"; check "a ponte tem os arquivos das duas versoes"
serves 8083 "$old"; serves 8083 "$new"; check "a versao nova tem os arquivos das duas versoes"
[ "$(assets bridge next)" = "$new" ]; check "a ponte sabe quais arquivos esperar"
[ "$(curl -s -o /dev/null -w '%{http_code}' "localhost:8084/assets/$entry_old")" = 404 ]; check "arquivos de duas versoes atras saem"

head=$(curl -sI "localhost:8083/assets/$entry_new")
grep -qi 'cache-control: public, max-age=31536000, immutable' <<<"$head"; check "cache longo nos assets"
head=$(curl -sI localhost:8083/assets/nao-existe.js)
grep -q ' 404' <<<"$head"; grep -qi 'cache-control: no-cache' <<<"$head"; check "404 de asset nao fica em cache"
head=$(curl -sI localhost:8083/)
for h in strict-transport-security content-security-policy x-content-type-options x-frame-options referrer-policy; do grep -qi "^$h:" <<<"$head"; done
check "headers de seguranca"
