import bcrypt from 'bcryptjs'
import db from './db.js'

const defaultContent = {
  site: {
    name: 'TERMINAL 3',
    tagline: 'Votre partenaire digital',
    email: 'contact@terminal3.com',
    phone: '+225 05 75 98 43 22',
    address: 'Abidjan, Côte d’Ivoire',
    whatsapp: '2250575984322',
    social: {
      facebook: 'https://www.facebook.com/profile.php?id=61590877175105',
      instagram: '#',
      linkedin: '#',
    },
    footerDesc: 'Votre partenaire digital : web, mobile, design, formation & communication.',
  },
  sections: {
    clients: { enabled: true, label: 'Ils nous font confiance' },
    services: {
      enabled: true,
      eyebrow: 'Nos services',
      title: 'Ce que nous faisons',
      subtitle: 'Une équipe polyvalente pour couvrir tous vos besoins numériques.',
    },
    about: {
      enabled: true,
      eyebrow: 'Qui sommes-nous',
      title: 'Votre partenaire digital de confiance',
      paragraph1:
        'TERMINAL 3 est une structure spécialisée dans la communication digitale, le développement web & mobile, le design et la formation. Nous réunissons une équipe jeune et talentueuse, animée par une seule ambition : donner vie à vos projets avec exigence et créativité.',
      paragraph2:
        'Notre approche est résolument novatrice : nous prenons le temps de comprendre vos besoins pour vous proposer des solutions sur-mesure, et nous nous engageons à vos côtés à chaque étape, de la première idée jusqu’à la mise en ligne.',
      image: 'https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=760&h=700&q=75',
      badgeValue: '5+',
      badgeLabel: 'années\nd’expérience',
    },
    stats: { enabled: true },
    process: {
      enabled: true,
      eyebrow: 'Notre méthode',
      title: 'Comment nous travaillons',
      subtitle: 'Un processus clair, de l’idée au lancement.',
    },
    projects: {
      enabled: true,
      eyebrow: 'Réalisations',
      title: 'Nos projets',
      subtitle: 'Quelques exemples de ce que nous avons livré pour nos clients.',
    },
    contact: {
      enabled: true,
      eyebrow: 'Contact',
      title: 'Parlons de votre projet',
      description:
        'Une idée, un besoin ? Écrivez-nous, nous revenons vers vous rapidement avec une proposition adaptée.',
    },
    whatsapp: { enabled: true, message: 'Bonjour TERMINAL 3, je souhaite avoir plus d’informations sur vos services.' },
  },
  hero: {
    eyebrow: 'Votre partenaire digital',
    titleLine1: 'Nous construisons vos',
    titleHighlight: 'solutions digitales',
    text: 'TERMINAL 3 est votre partenaire digital. Du développement web & mobile au design, à la formation et au community management, nous réunissons les talents pour donner vie à vos idées.',
    image: 'https://images.unsplash.com/photo-1655720357872-ce227e4164ba?auto=format&fit=crop&w=760&h=540&q=75',
    ctaPrimary: 'Démarrer un projet →',
    ctaSecondary: 'Nos services',
    miniStats: [
      { value: '5+', label: 'Ans d’expérience' },
      { value: '20+', label: 'Projets' },
      { value: '100%', label: 'Passion' },
    ],
    floatBadge: 'En ligne 24/7',
  },
  services: [
    { icon: 'code', title: 'Développement web', text: 'Sites vitrines, plateformes e-commerce et applications web sur mesure, performantes et évolutives.' },
    { icon: 'mobile', title: 'Applications mobiles', text: 'Applications Android & iOS, natives ou multiplateformes, pensées pour l’expérience utilisateur.' },
    { icon: 'design', title: 'Design UX/UI & graphique', text: 'Identité visuelle, maquettes et interfaces modernes qui valorisent votre marque.' },
    { icon: 'community', title: 'Community management', text: 'Gestion de vos réseaux sociaux, création de contenu et animation de votre communauté.' },
    { icon: 'training', title: 'Formations', text: 'Formations en développement, design et outils digitaux pour individus et entreprises.' },
    { icon: 'seo', title: 'SEO, hébergement & conseil', text: 'Référencement, hébergement, maintenance et conseil pour accompagner votre croissance.' },
  ],
  stats: [
    { value: '5+', label: 'Années d’expérience' },
    { value: '20+', label: 'Projets livrés' },
    { value: '15+', label: 'Clients satisfaits' },
    { value: '100%', label: 'Engagement' },
  ],
  projects: [
    { title: 'Plateforme e-commerce', category: 'Développement web', img: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?auto=format&fit=crop&w=800&h=600&q=70' },
    { title: 'Application de livraison', category: 'Mobile', img: 'https://images.unsplash.com/photo-1760888549280-4aef010720bd?auto=format&fit=crop&w=800&h=600&q=70' },
    { title: 'Identité de marque', category: 'Design UX/UI', img: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&h=600&q=70' },
    { title: 'Site vitrine corporate', category: 'Développement web', img: 'https://images.unsplash.com/photo-1530435460869-d13625c69bbf?auto=format&fit=crop&w=800&h=600&q=70' },
    { title: 'Campagne réseaux sociaux', category: 'Community management', img: 'https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1?auto=format&fit=crop&w=800&h=600&q=70' },
    { title: 'Tableau de bord SaaS', category: 'Développement web', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600&q=70' },
  ],
  values: [
    { icon: 'design', title: 'Passion', text: 'Un cocktail de talents pour concevoir et déployer des solutions digitales qui ont du sens.' },
    { icon: 'code', title: 'Originalité', text: 'Une équipe qui ose sortir des sentiers battus pour répondre à vos besoins avec justesse.' },
    { icon: 'community', title: 'Engagement', text: 'Un partenaire à votre écoute, présent à chaque étape de votre projet, du début à la mise en ligne.' },
  ],
  clients: ['Orange', 'MTN', 'Wave', 'Jumia', 'Société Générale', 'Canal+'],
  process: [
    { step: '01', title: 'Écoute', text: 'Nous analysons votre besoin et vos objectifs.' },
    { step: '02', title: 'Conception', text: 'Maquettes et architecture pensées pour vos utilisateurs.' },
    { step: '03', title: 'Développement', text: 'Réalisation soignée avec un code propre et performant.' },
    { step: '04', title: 'Lancement', text: 'Mise en ligne, suivi et accompagnement dans la durée.' },
  ],
  navLinks: [
    { label: 'Accueil', href: '#accueil', enabled: true },
    { label: 'Services', href: '#services', enabled: true },
    { label: 'À propos', href: '#apropos', enabled: true },
    { label: 'Projets', href: '#projets', enabled: true },
    { label: 'Contact', href: '#contact', enabled: true },
  ],
}

export function seedDatabase() {
  const insertContent = db.prepare(`
    INSERT INTO content (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO NOTHING
  `)

  for (const [key, value] of Object.entries(defaultContent)) {
    insertContent.run(key, JSON.stringify(value))
  }

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@terminal3.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'Terminal3Admin!'
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail)

  if (!existing) {
    const hash = bcrypt.hashSync(adminPassword, 12)
    db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)').run(
      adminEmail,
      hash,
      'Administrateur'
    )
    console.log(`Compte admin créé : ${adminEmail}`)
  }
}

export function getAllContent() {
  const rows = db.prepare('SELECT key, value FROM content').all()
  const content = {}
  for (const row of rows) {
    content[row.key] = JSON.parse(row.value)
  }
  return content
}

export function getContentKey(key) {
  const row = db.prepare('SELECT value FROM content WHERE key = ?').get(key)
  return row ? JSON.parse(row.value) : null
}

export function setContentKey(key, value) {
  db.prepare(`
    INSERT INTO content (key, value, updated_at) VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
  `).run(key, JSON.stringify(value))
}
