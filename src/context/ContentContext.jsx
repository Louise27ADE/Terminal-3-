import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client.js'
import * as fallback from '../data/content.js'

const ContentContext = createContext(null)

const defaultSections = {
  clients: { enabled: true, label: 'Ils nous font confiance' },
  services: { enabled: true, eyebrow: 'Nos services', title: 'Ce que nous faisons', subtitle: '' },
  about: { enabled: true },
  stats: { enabled: true },
  process: { enabled: true },
  projects: { enabled: true },
  contact: { enabled: true },
  whatsapp: { enabled: true },
}

const defaultHero = {
  eyebrow: fallback.site.tagline,
  titleLine1: 'Nous construisons vos',
  titleHighlight: 'solutions digitales',
  text: '',
  image: 'https://images.unsplash.com/photo-1655720357872-ce227e4164ba?auto=format&fit=crop&w=760&h=540&q=75',
  ctaPrimary: 'Démarrer un projet →',
  ctaSecondary: 'Nos services',
  miniStats: [],
  floatBadge: 'En ligne 24/7',
}

function mergeContent(data) {
  return {
    site: { ...fallback.site, ...data?.site },
    sections: { ...defaultSections, ...data?.sections },
    hero: { ...defaultHero, ...data?.hero },
    services: data?.services ?? fallback.services,
    stats: data?.stats ?? fallback.stats,
    projects: data?.projects ?? fallback.projects,
    values: data?.values ?? fallback.values,
    clients: data?.clients ?? fallback.clients,
    process: data?.process ?? fallback.process,
    navLinks: data?.navLinks ?? fallback.navLinks,
  }
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => mergeContent(null))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = async () => {
    try {
      const data = await api.getContent()
      setContent(mergeContent(data))
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  return (
    <ContentContext.Provider value={{ content, loading, error, refresh }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent doit être utilisé dans ContentProvider')
  return ctx
}

export { mergeContent }
