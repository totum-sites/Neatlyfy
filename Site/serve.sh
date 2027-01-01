#!/bin/sh
# Roda o nginx e faz a saida sem travar visitas.
#
# O proxy so tira o container da rota quando ele morre ou fica "unhealthy". Se o
# nginx fechasse logo no docker stop, as visitas dos segundos seguintes ficariam
# presas. Entao, ao receber o sinal: o health check passa a falhar (nginx.conf),
# o nginx continua atendendo por DRAIN_SECONDS e so depois fecha.
# DRAIN_SECONDS precisa ser menor que o prazo do docker stop (30s no Coolify).
DRAIN_SECONDS="${DRAIN_SECONDS:-20}"

# Um container reiniciado guarda o arquivo da saida anterior.
rm -f /tmp/draining

nginx -g 'daemon off;' &
pid=$!

drain() {
  trap '' QUIT TERM
  touch /tmp/draining
  sleep "$DRAIN_SECONDS"
  kill -QUIT "$pid"
}
trap drain QUIT TERM

# O sinal interrompe o primeiro wait. O segundo espera o nginx terminar.
wait "$pid"
code=$?
if [ -f /tmp/draining ]; then wait "$pid"; code=$?; fi
exit "$code"
