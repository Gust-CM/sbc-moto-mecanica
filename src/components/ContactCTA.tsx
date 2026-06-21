import { business } from '../data/business'
import { Reveal } from './Reveal'
import { WhatsAppIcon, PhoneIcon, MailIcon, MotorcycleIcon } from './Icons'

/* ============================================================
   Contacto / CTA final
   - Sección de cierre con llamados a la acción muy claros.
   ============================================================ */

export function ContactCTA() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      {/* Brillos de marca */}
      <div
        className="absolute left-1/2 top-0 -z-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-orange/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-orange/25 bg-gradient-to-b from-carbon to-ink-soft p-8 text-center shadow-2xl shadow-black/50 sm:p-12">
          {/* Franjas de velocidad en las esquinas */}
          <span className="speed-stripes pointer-events-none absolute inset-x-0 top-0 h-1.5 opacity-80" aria-hidden="true" />
          <span className="speed-stripes pointer-events-none absolute inset-x-0 bottom-0 h-1.5 opacity-80" aria-hidden="true" />

          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-orange to-red text-white shadow-ember">
            <MotorcycleIcon className="h-9 w-9" />
          </span>

          <h2 className="mt-6 font-display text-[2.5rem] uppercase leading-[0.95] tracking-wide text-white sm:text-5xl">
            ¿Tu moto necesita <span className="text-ember">revisión?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ash sm:text-lg">
            Escribinos por WhatsApp y contanos qué necesita tu motocicleta. Te orientamos con gusto.
          </p>

          {/* Microcopy de confianza */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-heading text-xs font-medium uppercase tracking-wider text-ash">
            <span>Respuesta rápida</span>
            <span className="h-1 w-1 rounded-full bg-orange" />
            <span>Atención personalizada</span>
            <span className="h-1 w-1 rounded-full bg-orange" />
            <span>Repuestos en taller</span>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-7 py-4 font-heading text-base font-bold uppercase tracking-wide text-black transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Contactar por WhatsApp
            </a>
            <a
              href={business.phoneLink}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-white/20 bg-white/5 px-7 py-4 font-heading text-base font-semibold uppercase tracking-wide text-white transition-colors hover:border-orange hover:text-orange sm:w-auto"
            >
              <PhoneIcon className="h-5 w-5" />
              Llamar al {business.phoneDisplay}
            </a>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-x-7 gap-y-2 border-t border-white/10 pt-7 text-sm sm:flex-row">
            <a
              href={business.emailLink}
              className="inline-flex items-center gap-2 text-ash transition-colors hover:text-orange"
            >
              <MailIcon className="h-5 w-5 text-orange" />
              {business.email}
            </a>
            <a
              href={business.phoneLink}
              className="inline-flex items-center gap-2 text-ash transition-colors hover:text-orange"
            >
              <PhoneIcon className="h-5 w-5 text-orange" />
              {business.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
