import { business } from '../data/business'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'
import { MapPinIcon, ArrowRightIcon, PhoneIcon, WhatsAppIcon } from './Icons'

/* ============================================================
   Ubicación
   - Mapa embebido de Google Maps (sin API key) + botones de
     "Cómo llegar" y "Abrir en Google Maps".
   ============================================================ */

export function Location() {
  return (
    <section id="ubicacion" className="bg-ink-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cómo llegar"
          title="Ubicación"
          subtitle="Estamos en Cartago, La Trinidad. Te esperamos en el taller."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Mapa */}
          <Reveal className="overflow-hidden rounded-2xl border border-white/10 bg-carbon shadow-card">
            <iframe
              title={`Mapa de ${business.name}`}
              src={business.location.embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 grayscale-[0.2] sm:h-full sm:min-h-[22rem]"
              allowFullScreen
            />
          </Reveal>

          {/* Datos + botones */}
          <Reveal delay={120} className="card-premium flex flex-col p-7">
            <div className="flex items-start gap-4">
              <span className="clip-corner grid h-14 w-14 shrink-0 place-items-center bg-gradient-to-br from-orange to-red text-white shadow-ember">
                <MapPinIcon className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl tracking-wide text-white">{business.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ash">{business.location.full}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
              <a
                href={business.phoneLink}
                className="flex items-center gap-3 text-white transition-colors hover:text-orange"
              >
                <PhoneIcon className="h-5 w-5 text-orange" />
                <span className="font-semibold">{business.phoneDisplay}</span>
              </a>
              <p className="flex items-center gap-3 text-ash">
                <MapPinIcon className="h-5 w-5 text-orange" />
                {business.location.short}
              </p>
            </div>

            <p className="mt-6 rounded-lg border border-white/10 bg-ink/60 px-4 py-3 text-sm text-ash">
              {business.scheduleNote}
            </p>

            <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">
              <a
                href={business.location.directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-orange to-red px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-white shadow-ember transition-transform hover:scale-[1.02] active:scale-95"
              >
                Cómo llegar
                <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={business.location.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-orange hover:text-orange"
              >
                <MapPinIcon className="h-5 w-5" />
                Abrir en Maps
              </a>
            </div>

            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-black transition-transform hover:scale-[1.02] active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escribir por WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
