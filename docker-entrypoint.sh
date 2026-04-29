#!/bin/sh
set -e

echo "Docker entrypoint: MONGODB_URI=${MONGODB_URI:-not set}"
echo "Running bootstrap..."
node scripts/bootstrap.mjs

echo "Bootstrap done. Starting Wasla..."
exec "$@"
