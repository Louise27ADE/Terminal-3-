// Contenu centralisé du site — modifie ces valeurs pour mettre à jour le site.

export const site = {
  name: 'TERMINAL 3',
  tagline: 'Votre partenaire digital',
  email: 'contact@terminal3.com',
  phone: '+225 05 75 98 43 22',
  address: 'Abidjan, Côte d’Ivoire',
  // Numéro WhatsApp au format international sans "+" ni espaces (pour wa.me)
  whatsapp: '2250575984322',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61590877175105',
    instagram: '#',
    linkedin: '#',
  },
}

export const services = [
  {
    icon: 'code',
    title: 'Développement web',
    text: 'Sites vitrines, plateformes e-commerce et applications web sur mesure, performantes et évolutives.',
  },
  {
    icon: 'mobile',
    title: 'Applications mobiles',
    text: 'Applications Android & iOS, natives ou multiplateformes, pensées pour l’expérience utilisateur.',
  },
  {
    icon: 'design',
    title: 'Design UX/UI & graphique',
    text: 'Identité visuelle, maquettes et interfaces modernes qui valorisent votre marque.',
  },
  {
    icon: 'community',
    title: 'Community management',
    text: 'Gestion de vos réseaux sociaux, création de contenu et animation de votre communauté.',
  },
  {
    icon: 'training',
    title: 'Formations',
    text: 'Formations en développement, design et outils digitaux pour individus et entreprises.',
  },
  {
    icon: 'seo',
    title: 'SEO, hébergement & conseil',
    text: 'Référencement, hébergement, maintenance et conseil pour accompagner votre croissance.',
  },
]

export const stats = [
  { value: '5+', label: 'Années d’expérience' },
  { value: '20+', label: 'Projets livrés' },
  { value: '15+', label: 'Clients satisfaits' },
  { value: '100%', label: 'Engagement' },
]

// Images produit (Unsplash) qui illustrent le TYPE de réalisation — remplace-les par tes vraies captures de projets.
const ph = '?auto=format&fit=crop&w=800&h=600&q=70'
export const projects = [
  { title: 'Plateforme e-commerce', category: 'Développement web', img: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02' + ph },     // boutique en ligne à l’écran
  { title: 'Application de livraison', category: 'Mobile', img: 'https://images.unsplash.com/photo-1760888549280-4aef010720bd' + ph },          // app de commande sur smartphone
  { title: 'Identité de marque', category: 'Design UX/UI', img: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d' + ph },         // maquettes / wireframes
  { title: 'Site vitrine corporate', category: 'Développement web', img: 'https://images.unsplash.com/photo-1530435460869-d13625c69bbf' + ph }, // page d’accueil de site à l’écran
  { title: 'Campagne réseaux sociaux', category: 'Community management', img: 'https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1' + ph }, // réseaux sociaux sur mobile
  { title: 'Tableau de bord SaaS', category: 'Développement web', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71' + ph },      // dashboard avec graphiques
]

// Valeurs (inspirées de l’esprit "groupe", reformulées pour TERMINAL 3).
export const values = [
  { icon: 'design', title: 'Passion', text: 'Un cocktail de talents pour concevoir et déployer des solutions digitales qui ont du sens.' },
  { icon: 'code', title: 'Originalité', text: 'Une équipe qui ose sortir des sentiers battus pour répondre à vos besoins avec justesse.' },
  { icon: 'community', title: 'Engagement', text: 'Un partenaire à votre écoute, présent à chaque étape de votre projet, du début à la mise en ligne.' },
]

export const clients = ['Orange', 'MTN', 'Wave', 'Jumia', 'Société Générale', 'Canal+']

export const process = [
  { step: '01', title: 'Écoute', text: 'Nous analysons votre besoin et vos objectifs.' },
  { step: '02', title: 'Conception', text: 'Maquettes et architecture pensées pour vos utilisateurs.' },
  { step: '03', title: 'Développement', text: 'Réalisation soignée avec un code propre et performant.' },
  { step: '04', title: 'Lancement', text: 'Mise en ligne, suivi et accompagnement dans la durée.' },
]

export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Services', href: '#services' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Projets', href: '#projets' },
  { label: 'Contact', href: '#contact' },
]
