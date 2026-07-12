# STACKTRIOTECH — Site vitrine + Backend + Dashboard

Site vitrine de STACKTRIOTECH (agence digitale, Abidjan) avec **API backend**, **base de données SQLite**, **dashboard d’administration**, **notifications email** et **upload d’images**.

## Stack

### Frontend
- React 18 + React Router
- Vite 6
- CSS natif (variables CSS)

### Backend
- Node.js + Express
- SQLite (better-sqlite3)
- JWT pour l’authentification admin
- Nodemailer (notifications email)
- Multer (upload d’images)
- Rate limiting + honeypot anti-spam

## Prérequis

- Node.js 18 ou plus
- npm

## Installation

```bash
npm install
cp .env.example .env
```

Modifiez `.env` : `JWT_SECRET`, `ADMIN_PASSWORD`, et optionnellement la config SMTP.

## Démarrer en local

```bash
npm run dev
```

- **Site public** : http://localhost:5173
- **Dashboard admin** : http://localhost:5173/admin
- **API** : http://localhost:3001/api

Identifiants par défaut (premier démarrage) :
- Email : `admin@terminal3.com`
- Mot de passe : `TERMINAL 3Admin!`

## Production

```bash
npm run build
npm start
```

Le serveur Express sert le build React, l’API et les fichiers uploadés sur le port `PORT` (3001 par défaut).

## Notifications email

Dans `.env`, activez :

```env
MAIL_ENABLED=true
NOTIFY_EMAIL=contact@terminal3.com
SMTP_HOST=smtp.votre-fournisseur.com
SMTP_PORT=587
SMTP_USER=votre-email@example.com
SMTP_PASS=mot-de-passe-app
SMTP_FROM=TERMINAL 3 <contact@terminal3.com>
APP_URL=https://votre-domaine.com
```

À chaque nouveau message ou devis, un email est envoyé à `NOTIFY_EMAIL` avec un lien vers le dashboard.

**Exemples de fournisseurs SMTP :** Brevo, Gmail (mot de passe d’application), OVH, SendGrid.

## Upload d’images

Dans le dashboard admin (Hero, Projets, section À propos), cliquez **Uploader** pour envoyer une image (JPEG, PNG, WebP, GIF — max 5 Mo).

Les fichiers sont stockés dans `server/uploads/` et servis via `/uploads/...`.

## Déploiement

### Option 1 — Docker (recommandé)

```bash
cp .env.example .env
# Éditez .env (JWT_SECRET, ADMIN_PASSWORD, MAIL_*, APP_URL)

docker compose up -d --build
```

Site accessible sur http://localhost:3001 (frontend + API).

Les volumes persistent la base SQLite et les images uploadées.

### Option 2 — VPS (Node.js + PM2)

```bash
npm install
npm run build

# Variables d'environnement
export NODE_ENV=production
export PORT=3001
export JWT_SECRET=...
export APP_URL=https://votre-domaine.com

pm2 start server/index.js --name terminal3
pm2 save
```

Placez un reverse proxy (Nginx/Caddy) devant le port 3001 avec HTTPS.

**Nginx (extrait) :**

```nginx
server {
    listen 443 ssl;
    server_name votre-domaine.com;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Option 3 — Railway / Render

1. Connectez le dépôt GitHub
2. Build command : `npm install && npm run build`
3. Start command : `npm start`
4. Variables d’environnement : copiez depuis `.env.example`
5. Ajoutez un **volume persistant** pour `server/data` et `server/uploads`

## Dashboard admin

| Section | Fonction |
|---------|----------|
| Tableau de bord | Statistiques et derniers messages |
| Messages & devis | Lire, classer et annoter les demandes |
| Paramètres du site | Nom, coordonnées, réseaux sociaux |
| Sections | Activer/désactiver et titres des sections |
| Accueil (Hero) | Bannière + upload image |
| Services / Projets | Listes éditables + upload |
| Autres contenus | Stats, valeurs, processus, navigation, clients |

## API

| Route | Accès | Description |
|-------|-------|-------------|
| `GET /api/content` | Public | Contenu du site |
| `POST /api/contact` | Public | Envoi formulaire (contact/devis) |
| `POST /api/admin/login` | Public | Connexion admin |
| `POST /api/admin/upload` | Admin | Upload d’image |
| `GET /api/admin/content` | Admin | Contenu complet |
| `PUT /api/admin/content/:key` | Admin | Mise à jour d’une section |
| `GET /api/admin/submissions` | Admin | Liste des messages |

## Structure

```
server/
  services/     Email, upload
  routes/       API publique, admin, upload
  data/         Base SQLite (gitignored)
  uploads/      Images uploadées (gitignored)
src/
  admin/        Dashboard
  api/          Client HTTP
  components/   Site public
```

## Sécurité

- Changez `JWT_SECRET` et `ADMIN_PASSWORD` en production
- Activez HTTPS via un reverse proxy
- Sauvegardez régulièrement `server/data/` et `server/uploads/`
