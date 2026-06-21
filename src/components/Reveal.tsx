import type { ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* ============================================================
   Reveal
   ------------------------------------------------------------
   Envuelve cualquier contenido para que aparezca suavemente al
   entrar en pantalla. "delay" (en ms) permite escalonar cards.
   ============================================================ */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>()

  return (
    <Tag
      ref={ref as never}
      className={`${visible ? 'reveal-in' : 'reveal-init'} ${className}`}
      style={visible ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
