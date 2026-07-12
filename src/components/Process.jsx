import { useContent } from '../context/ContentContext.jsx'

export default function Process() {
  const { content } = useContent()
  const { process, sections } = content
  const meta = sections.process || {}

  return (
    <section className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">{meta.eyebrow}</span>
          <h2 className="section__title">{meta.title}</h2>
          {meta.subtitle && <p className="section__subtitle">{meta.subtitle}</p>}
        </div>

        <div className="process__grid">
          {process.map((p) => (
            <div key={p.step} className="process__item reveal">
              <span className="process__step">{p.step}</span>
              <h3 className="process__title">{p.title}</h3>
              <p className="process__text">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
