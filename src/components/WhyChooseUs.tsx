import { business } from '../data/business'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'
import {
  CheckIcon,
  StarIcon,
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
  MapPinIcon,
} from './Icons'

/* ============================================================
   Por qué elegir SBC
   - Razones de confianza + números reales (sin exagerar).
   ============================================================ */

const reasons = [
  'Atención directa y personalizada.',
  'Experiencia en mantenimiento y reparación de motocicletas.',
  'Pasión real por las motos.',
  'Repuestos disponibles en taller.',
  'Ubicación accesible en Cartago, La Trinidad.',
  'Comunicación rápida por WhatsApp.',
  'Trabajos documentados en nuestras redes sociales.',
]

export function WhyChooseUs() {
  const stats = [
    {
      icon: <FacebookIcon className="h-6 w-6" />,
      value: business.social.facebook.followers,
      label: 'en Facebook',
    },
    {
      icon: <TikTokIcon className="h-6 w-6" />,
      value: business.social.tiktok.followers,
      label: 'en TikTok',
    },
    {
      icon: <StarIcon className="h-6 w-6" />,
      value: business.rating.value,
      label: `en ${business.rating.platform}`,
    },
  ]

  return (
    <section id="por-que-elegirnos" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div
        className="absolute right-0 top-1/4 -z-0 h-72 w-72 rounded-full bg-orange/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Columna texto + razones */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Confianza"
              title="Por qué elegir SBC"
              subtitle="Trabajamos con responsabilidad y cercanía para que cada cliente salga seguro, satisfecho y con su moto en óptimas condiciones."
            />

            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {reasons.map((reason, i) => (
                <Reveal as="li" key={reason} delay={(i % 2) * 80}>
                  <div className="flex h-full items-start gap-3 rounded-lg border border-white/10 bg-gradient-to-br from-carbon to-carbon/40 p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/50">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange/15 text-orange ring-1 ring-orange/25">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-white">{reason}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Columna estadísticas + tarjeta de cierre */}
          <Reveal className="lg:pl-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-premium flex flex-col items-center justify-center p-5 text-center"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-orange/10 text-orange ring-1 ring-orange/20">
                    {stat.icon}
                  </span>
                  <span className="mt-3 font-display text-3xl tracking-wide text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs text-ash">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="card-premium relative mt-5 overflow-hidden p-7">
              <span className="speed-stripes pointer-events-none absolute right-0 top-0 h-full w-1.5 opacity-70" aria-hidden="true" />
              <p className="font-display text-2xl uppercase tracking-wide text-white">
                Pasión por las <span className="text-ember">dos ruedas</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {business.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm text-ash">
                <MapPinIcon className="h-5 w-5 text-orange" />
                {business.location.short}
              </div>

              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-orange to-red px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-white shadow-ember transition-transform hover:scale-[1.02] active:scale-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Hablar con el taller
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
