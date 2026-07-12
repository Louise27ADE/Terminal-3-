#!/usr/bin/env bash
# Mise à jour après un git push
# Usage (sur le VPS) : bash /var/www/stacktrio/deploy/update.sh

set -euo pipefail

APP_DIR="/var/www/stacktrio"
cd "${APP_DIR}"

echo "==> git pull"
git pull

echo "==> npm install + build"
npm install
npm run build

echo "==> redémarrage PM2"
pm2 restart stacktrio

echo "==> OK — https://stacktrio.tech"
