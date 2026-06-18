# TERMINAL 3 — Site vitrine

Site vitrine de TERMINAL 3 (agence digitale, Abidjan) : développement web & mobile,
design UX/UI, formations, community management, SEO et conseil IT.

Ce dépôt contient **le frontend uniquement**. Le backend reste à concevoir (voir plus bas).

## Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vitejs.dev/)
- CSS natif (variables CSS, aucune dépendance UI)

## Prérequis

- Node.js 18 ou plus
- npm

## Démarrer en local

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:5173.

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (HMR) |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualise le build de production |

## Structure

```
src/
  components/   Composants de l'interface (Hero, Services, Projets, Contact...)
  data/         content.js — textes, services, projets, coordonnées (tout est centralisé ici)
  hooks/        useReveal.js — animations à l'apparition au scroll
  index.css     Styles globaux et thème (palette dans :root)
  App.jsx       Assemblage des sections
```

Pour modifier les textes, les services, les projets ou les coordonnées,
éditer **`src/data/content.js`**. La palette de couleurs se règle dans
le bloc `:root` de **`src/index.css`**.

## Backend à concevoir

Le formulaire de contact (`src/components/Contact.jsx`) est aujourd'hui simulé
côté client : à la soumission, il affiche un message de succès sans rien envoyer.

Il reste à :

1. Créer une API d'envoi de message (par ex. `POST /api/contact`) qui valide les
   champs côté serveur et envoie un email (ou enregistre la demande).
2. Remplacer la fonction `handleSubmit` de `Contact.jsx` par un appel `fetch`
   vers cette API.
3. Mettre en place une protection anti-spam (rate limiting, honeypot ou captcha)
   et la validation/échappement des données côté serveur.

Aucune clé ni secret ne doit être committé : utiliser des variables
d'environnement (`.env`, déjà ignoré par git).
