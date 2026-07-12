import { useContent } from '../context/ContentContext.jsx'

export default function Projects() {
  const { content } = useContent()
  const { projects, sections } = content
  const meta = sections.projects || {}

  return (
    <section id="projets" className="section section--alt">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">{meta.eyebrow}</span>
          <h2 className="section__title">{meta.title}</h2>
          {meta.subtitle && <p className="section__subtitle">{meta.subtitle}</p>}
        </div>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <article key={i} className="project reveal">
              <div className="project__media">
                <img src={p.img} alt={p.title} loading="lazy" />
                <div className="project__overlay">
                  <span className="project__category">{p.category}</span>
                  <h3 className="project__title">{p.title}</h3>
                  <span className="project__arrow">Voir le projet →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
