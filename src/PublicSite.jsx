import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Clients from './components/Clients.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Stats from './components/Stats.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import useReveal from './hooks/useReveal.js'
import { useContent } from './context/ContentContext.jsx'

export default function PublicSite() {
  const { content, loading } = useContent()
  const { sections } = content
  useReveal(!loading)

  if (loading) {
    return (
      <div className="site-loader">
        <div className="site-loader__spinner" />
        <p>Chargement…</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {sections.clients?.enabled !== false && <Clients />}
        {sections.services?.enabled !== false && <Services />}
        {sections.about?.enabled !== false && <About />}
        {sections.stats?.enabled !== false && <Stats />}
        {sections.process?.enabled !== false && <Process />}
        {sections.projects?.enabled !== false && <Projects />}
        {sections.contact?.enabled !== false && <Contact />}
      </main>
      <Footer />
      {sections.whatsapp?.enabled !== false && <WhatsAppButton />}
    </>
  )
}
