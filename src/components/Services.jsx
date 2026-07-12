import { useContent } from '../context/ContentContext.jsx'
import Icon from './Icon.jsx'

export default function Services() {
  const { content } = useContent()
  const { services, sections } = content
  const meta = sections.services || {}

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">{meta.eyebrow}</span>
          <h2 className="section__title">{meta.title}</h2>
          {meta.subtitle && <p className="section__subtitle">{meta.subtitle}</p>}
        </div>

        <div className="services__grid">
          {services.map((s) => (
            <article key={s.title} className="card service reveal">
              <div className="service__icon">
                <Icon name={s.icon} />
              </div>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text">{s.text}</p>
              <a href="#contact" className="service__link">En savoir plus →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
