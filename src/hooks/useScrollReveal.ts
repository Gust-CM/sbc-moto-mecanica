import { useEffect, useRef, useState } from 'react'

/* ============================================================
   useScrollReveal
   ------------------------------------------------------------
   Activa una animación de aparición la primera vez que un
   elemento entra en el viewport. Usa IntersectionObserver
   (nativo, sin librerías) para no afectar el rendimiento.
   ============================================================ */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.15 },
) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      })
    }, options)

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible, options])

  return { ref, visible }
}
