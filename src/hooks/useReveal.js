import { useEffect } from 'react'

// Ajoute la classe "is-visible" aux éléments .reveal quand ils entrent à l'écran.
// `ready` doit passer à true une fois le contenu monté (ex. après chargement API).
export default function useReveal(ready = true) {
  useEffect(() => {
    if (!ready) return

    let obs
    const frame = requestAnimationFrame(() => {
      const els = document.querySelectorAll('.reveal')
      if (!els.length) return

      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'))
        return
      }

      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              obs.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.15 }
      )
      els.forEach((el) => obs.observe(el))
    })

    return () => {
      cancelAnimationFrame(frame)
      obs?.disconnect()
    }
  }, [ready])
}
