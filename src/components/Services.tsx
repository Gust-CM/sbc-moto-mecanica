import { services } from '../data/services'
import { business } from '../data/business'
import { Icon, WhatsAppIcon } from './Icons'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

/* ============================================================
   Servicios
   - Grid de cards oscuras con borde naranja al hover.
   ============================================================ */
export function Services() {
  return (
    <section id="servicios" className="relative bg-ink-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Lo que hacemos"
          title="Nuestros servicios"
          subtitle="Atendemos desde el mantenimiento preventivo hasta reparaciones más específicas, siempre con responsabilidad y criterio técnico."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
              <article className="card-premium accent-top group h-full overflow-hidden p-6">
                {/* Número de servicio (toque editorial racing) */}
                <span className="pointer-events-none absolute right-5 top-4 font-display text-3xl leading-none text-white/[0.06] transition-colors duration-300 group-hover:text-orange/25">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* Brillo diagonal al hover */}
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-orange/0 blur-2xl transition-all duration-300 group-hover:bg-orange/25"
                  aria-hidden="true"
                />
                <span className="clip-corner inline-flex h-14 w-14 items-center justify-center bg-gradient-to-br from-carbon-light to-carbon text-orange ring-1 ring-white/10 transition-all duration-300 group-hover:from-orange group-hover:to-red group-hover:text-white group-hover:ring-orange/40">
                  <Icon name={service.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* CTA bajo la grilla */}
        <Reveal className="relative mt-12 flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-orange/20 bg-gradient-to-r from-carbon via-carbon to-carbon-light px-6 py-8 text-center shadow-card sm:flex-row sm:text-left">
          <span className="speed-stripes pointer-events-none absolute inset-y-0 left-0 w-1.5 opacity-80" aria-hidden="true" />
          <p className="font-heading text-lg text-white sm:flex-1">
            ¿No ves el servicio que buscas?{' '}
            <span className="text-ash">Consulta disponibilidad por WhatsApp, te orientamos.</span>
          </p>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-black transition-transform hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Consultar
          </a>
        </Reveal>
      </div>
    </section>
  )
}
