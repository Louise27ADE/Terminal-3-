import { useContent } from '../context/ContentContext.jsx'
import Icon from './Icon.jsx'

export default function About() {
  const { content } = useContent()
  const { site, values, sections } = content
  const meta = sections.about || {}

  return (
    <section id="apropos" className="section section--alt">
      <div className="container about__inner">
        <div className="about__media reveal">
          <img
            src={meta.image}
            alt={`L’équipe ${site.name}`}
            loading="lazy"
          />
          <div className="about__media-badge">
            <strong>{meta.badgeValue}</strong>
            <span style={{ whiteSpace: 'pre-line' }}>{meta.badgeLabel}</span>
          </div>
        </div>

        <div className="about__text reveal">
          <span className="section__eyebrow">{meta.eyebrow}</span>
          <h2 className="section__title">{meta.title}</h2>
          <p>{meta.paragraph1}</p>
          <p>{meta.paragraph2}</p>
        </div>
      </div>

      <div className="container about__values-grid">
        {values.map((v) => (
          <div key={v.title} className="card value-card reveal">
            <div className="value-card__icon">
              <Icon name={v.icon} />
            </div>
            <h3 className="value-card__title">{v.title}</h3>
            <p className="value-card__text">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
