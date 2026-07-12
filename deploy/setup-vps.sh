#!/usr/bin/env bash
# Installation initiale sur Ubuntu 22.04/24.04
# Usage (sur le VPS, en root ou sudo) :
#   curl -fsSL https://raw.githubusercontent.com/Louise27ADE/Terminal-3-/main/deploy/setup-vps.sh | bash
#   — ou après git clone —
#   bash deploy/setup-vps.sh

set -euo pipefail

APP_DIR="/var/www/stacktrio"
DOMAIN="stacktrio.tech"
REPO_URL="https://github.com/Louise27ADE/Terminal-3-.git"
NODE_MAJOR="22"

echo "==> Mise à jour système"
apt-get update -qq
apt-get upgrade -y

echo "==> Paquets de base"
apt-get install -y curl git nginx certbot python3-certbot-nginx \
  build-essential python3 ufw

echo "==> Node.js ${NODE_MAJOR}"
if ! command -v node &>/dev/null || [[ "$(node -v)" != v${NODE_MAJOR}* ]]; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
  apt-get install -y nodejs
fi

echo "==> PM2"
npm install -g pm2

echo "==> Code source"
mkdir -p /var/www
if [[ ! -d "${APP_DIR}/.git" ]]; then
  git clone "${REPO_URL}" "${APP_DIR}"
else
  echo "    Dépôt déjà présent dans ${APP_DIR}"
fi
cd "${APP_DIR}"

echo "==> Variables d'environnement"
if [[ ! -f .env ]]; then
  cp deploy/env.production.example .env
  echo ""
  echo "    ⚠️  Éditez .env avant de continuer : nano ${APP_DIR}/.env"
  echo "    (JWT_SECRET, ADMIN_PASSWORD, SMTP_*)"
  echo ""
  read -r -p "    Appuyez sur Entrée une fois .env configuré..." _
fi

echo "==> Build application"
npm install
npm run build

echo "==> PM2"
pm2 start deploy/ecosystem.config.cjs
pm2 save
pm2 startup systemd -u root --hp /root || true

echo "==> Nginx"
cp deploy/nginx/stacktrio.tech.conf "/etc/nginx/sites-available/${DOMAIN}"
ln -sf "/etc/nginx/sites-available/${DOMAIN}" "/etc/nginx/sites-enabled/${DOMAIN}"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "==> Pare-feu"
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo ""
echo "=============================================="
echo "  Installation terminée"
echo "=============================================="
echo "  DNS requis (chez votre registrar) :"
echo "    stacktrio.tech     A  ->  162.35.175.22"
echo "    www.stacktrio.tech A  ->  162.35.175.22"
echo ""
echo "  Puis SSL :"
echo "    certbot --nginx -d stacktrio.tech -d www.stacktrio.tech"
echo ""
echo "  Site      : https://${DOMAIN}"
echo "  Admin     : https://${DOMAIN}/admin"
echo "  Santé API : https://${DOMAIN}/api/health"
echo "=============================================="
