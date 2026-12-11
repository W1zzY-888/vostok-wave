#!/bin/sh
set -eu
mkdir -p backups
chmod 700 backups
stamp=$(date +%Y%m%d-%H%M%S)
docker compose exec -T db pg_dump -U vostok -d vostok -Fc > "backups/vostok-$stamp.dump"
chmod 600 "backups/vostok-$stamp.dump"
# Copy encrypted archives to a separately secured storage account. Test restoration regularly.
