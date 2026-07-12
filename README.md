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
```

Configurez les **variables d’environnement** listées dans [`.env.example`](.env.example) sur votre machine (fichier local, ignoré par Git).

## Démarrer en local

```bash
npm run dev
```

- **Site public** : http://localhost:5173
- **Dashboard admin** : http://localhost:5173/admin
- **API** : http://localhost:3001/api

Identifiants admin : voir `ADMIN_EMAIL` et `ADMIN_PASSWORD` dans [`.env.example`](.env.example) (compte créé au premier démarrage).

## Production

```bash
npm run build
npm start
```

Le serveur Express sert le build React, l’API et les fichiers uploadés sur le port `PORT` (3001 par défaut).

## Notifications email

Variables disponibles dans [`.env.example`](.env.example) :

| Variable | Description |
|----------|-------------|
| `MAIL_ENABLED` | `true` pour activer l’envoi |
| `NOTIFY_EMAIL` | Destinataire des alertes |
| `SMTP_HOST` / `SMTP_PORT` | Serveur SMTP |
| `SMTP_USER` / `SMTP_PASS` | Identifiants SMTP |
| `SMTP_FROM` | Expéditeur affiché |
| `APP_URL` | URL publique (liens dans les emails) |

À chaque nouveau message ou devis, un email est envoyé à `NOTIFY_EMAIL` avec un lien vers le dashboard.

**Exemples de fournisseurs SMTP :** Brevo, Gmail (mot de passe d’application), OVH, SendGrid.

## Upload d’images

Dans le dashboard admin (Hero, Projets, section À propos), cliquez **Uploader** pour envoyer une image (JPEG, PNG, WebP, GIF — max 5 Mo).

Les fichiers sont stockés dans `server/uploads/` et servis via `/uploads/...`.

## Déploiement

### Option 1 — Docker (recommandé)

Configurez les variables d’environnement (voir [`.env.example`](.env.example)), puis :

```bash
docker compose up -d --build
```

Site accessible sur http://localhost:3001 (frontend + API).

Les volumes persistent la base SQLite et les images uploadées.

### Option 2 — VPS (stacktrio.tech)

Fichiers prêts dans le dossier [`deploy/`](deploy/) :

| Fichier | Rôle |
|---------|------|
| `deploy/setup-vps.sh` | Installation complète (Node, PM2, Nginx) |
| `deploy/update.sh` | Mise à jour après `git push` |
| `deploy/env.production.example` | Modèle `.env` production |
| `deploy/ecosystem.config.cjs` | Config PM2 |
| `deploy/nginx/stacktrio.tech.conf` | Reverse proxy Nginx |

**DNS** (registrar) — IP du VPS : `162.35.175.22`

```
stacktrio.tech      A  →  162.35.175.22
www.stacktrio.tech  A  →  162.35.175.22
```

**Sur le VPS (Ubuntu) :**

```bash
git clone https://github.com/Louise27ADE/Terminal-3-.git /var/www/stacktrio
cd /var/www/stacktrio
bash deploy/setup-vps.sh
# Éditez .env si demandé, puis :
certbot --nginx -d stacktrio.tech -d www.stacktrio.tech
```

Mises à jour ultérieures : `bash deploy/update.sh`

### Option 3 — Railway / Render

1. Connectez le dépôt GitHub
2. Build command : `npm install && npm run build`
3. Start command : `npm start`
4. Variables d’environnement : reprenez les clés de [`.env.example`](.env.example)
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
- Ne commitez jamais de secrets (SMTP, mots de passe) sur GitHub
- Activez HTTPS via un reverse proxy
- Sauvegardez régulièrement `server/data/` et `server/uploads/`
