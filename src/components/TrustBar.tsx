import { MotorcycleIcon } from './Icons'

/* ============================================================
   TrustBar — franja de confianza tipo marquesina
   - Banda angosta con mensajes de confianza que se desplazan
     en bucle. Da personalidad "racing" y refuerza credibilidad
     sin inventar números.
   - Se detiene al pasar el cursor y respeta prefers-reduced-motion
     (la animación se anula desde index.css).
   ============================================================ */

const items = [
  'Atención personalizada',
  'Repuestos disponibles en taller',
  'Diagnóstico con criterio técnico',
  'Respuesta rápida por WhatsApp',
  'Pasión real por las motos',
  'Cartago · La Trinidad',
  'Mantenimiento y reparación',
  'Trabajo bien hecho',
]

export function TrustBar() {
  // Se duplica la lista para que el bucle de la marquesina sea continuo.
  const loop = [...items, ...items]

  return (
    <div
      className="group relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-ink via-carbon to-ink py-3.5"
      aria-hidden="true"
    >
      {/* Difuminado en los bordes para una entrada/salida suave */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-24" />

      <div className="marquee-track flex w-max items-center group-hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap font-heading text-sm font-medium uppercase tracking-wider text-ash">
              {item}
            </span>
            <MotorcycleIcon className="mx-5 h-4 w-4 shrink-0 text-orange/80 sm:mx-7" />
          </span>
        ))}
      </div>
    </div>
  )
}
