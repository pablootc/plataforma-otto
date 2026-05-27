#!/bin/sh
set -e

# Postgres solo es alcanzable en runtime (no durante el build en Railway).
npx prisma migrate deploy
npx prisma db seed

exec npx next start -H 0.0.0.0 -p "${PORT:-3000}"
