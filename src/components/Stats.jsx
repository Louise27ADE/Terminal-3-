import { useContent } from '../context/ContentContext.jsx'

export default function Stats() {
  const { content } = useContent()
  const { stats } = content

  return (
    <section className="stats">
      <div className="container stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="stats__item reveal">
            <div className="stats__value">{s.value}</div>
            <div className="stats__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
