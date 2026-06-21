import { business } from '../data/business'

/* ============================================================
   Logo de marca · SBC Moto Mecánica
   - Imagen oficial (public/images/Logo.jpg).
   - Fuente única de verdad del logo, reutilizada en Header y Footer.
   - El group-hover funciona cuando el padre tiene la clase `group`.
   ============================================================ */
interface LogoProps {
  className?: string
}

export function Logo({ className = 'h-12 w-auto lg:h-14' }: LogoProps) {
  return (
    <img
      src="/images/Logo.jpg"
      alt={business.name}
      className={`rounded-md object-contain transition-transform group-hover:scale-105 ${className}`}
    />
  )
}
