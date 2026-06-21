import { business } from '../data/business'
import {
  WhatsAppIcon,
  ArrowRightIcon,
  PhoneIcon,
  MapPinIcon,
  StarIcon,
  CheckIcon,
  MotorcycleIcon,
  WrenchIcon,
} from './Icons'

/* ============================================================
   Hero Section
   - Fondo oscuro + fibra de carbono + brillos ember de marca.
   - Para usar una foto real, coloca /public/images/hero-moto.jpg
     y descomenta el bloque <img> indicado más abajo.
   ============================================================ */
export function Hero() {
  const sideCard = ['Atención personalizada', 'Repuestos disponibles', 'Diagnóstico y revisión']

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-ink pt-28 pb-16 sm:pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Franja de velocidad superior */}
      <div className="speed-stripes absolute inset-x-0 top-0 -z-10 h-1.5 opacity-80" aria-hidden="true" />

      {/* Capa de fondo: patrón + brillos de marca */}
      <div className="absolute inset-0 -z-10 bg-grid" aria-hidden="true" />
      <div
        className="absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-orange/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-24 -z-10 h-80 w-80 rounded-full bg-red/15 blur-[120px]"
        aria-hidden="true"
      />

      {/* Fondo: logo oficial del taller */}
      <img
        src="/images/Logo.jpg"
        alt="Taller SBC Moto Mecánica"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden="true" />


      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:px-8">
        {/* Columna de texto */}
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-orange/40 bg-orange/10 py-1.5 pl-2 pr-4 font-heading text-xs font-semibold uppercase tracking-widest text-orange">
            <span className="relative grid h-4 w-4 place-items-center">
              <span className="ember-dot absolute inset-0 rounded-full bg-orange/50" aria-hidden="true" />
              <span className="relative h-2 w-2 rounded-full bg-orange" />
            </span>
            Taller especializado en motocicletas
          </span>

          <h1 className="mt-6 font-display uppercase text-white">
            <span className="block text-[2.75rem] leading-[0.92] tracking-wide sm:text-6xl lg:text-[5.25rem]">
              Tu moto en manos <span className="text-ember">expertas</span>
            </span>
            <span className="mt-2 block font-heading text-base font-semibold tracking-[0.2em] text-ash sm:text-lg">
              Mantenimiento · Reparación · Repuestos
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ash sm:text-lg">
            En {business.name} cuidamos tu moto con experiencia, precisión y pasión por el mundo de
            las dos ruedas. Diagnóstico honesto y trabajo bien hecho, sin promesas de más.
          </p>

          {/* Chips de confianza */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {[
              { icon: <StarIcon className="h-4 w-4 text-orange" />, label: `${business.rating.value} en ${business.rating.platform}` },
              { icon: <WrenchIcon className="h-4 w-4 text-orange" />, label: 'Repuestos en taller' },
              { icon: <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />, label: 'Respuesta rápida' },
              { icon: <MapPinIcon className="h-4 w-4 text-orange" />, label: business.location.short },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-white/90"
              >
                {chip.icon}
                {chip.label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-orange to-red px-7 py-4 font-heading text-base font-bold uppercase tracking-wide text-white shadow-ember transition-transform hover:scale-[1.03] active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="group inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-7 py-4 font-heading text-base font-semibold uppercase tracking-wide text-white transition-colors hover:border-orange hover:text-orange"
            >
              Ver servicios
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Datos rápidos: teléfono + microcopy de confianza */}
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
            <a
              href={business.phoneLink}
              className="inline-flex items-center gap-2 text-white transition-colors hover:text-orange"
            >
              <PhoneIcon className="h-5 w-5 text-orange" />
              <span className="font-semibold">{business.phoneDisplay}</span>
            </a>
            <span className="text-ash-dim">·</span>
            <span className="text-ash">Sin cita previa obligatoria — consultá disponibilidad</span>
          </div>
        </div>

        {/* Tarjeta lateral */}
        <div className="relative">
          <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-orange/60 via-red/30 to-transparent blur-[2px]" />
          <div className="card-premium overflow-hidden p-7">
            {/* Marca de agua: moto */}
            <MotorcycleIcon className="pointer-events-none absolute -right-6 -top-4 h-40 w-40 text-white/[0.03]" />

            <div className="relative flex items-center gap-3 border-b border-white/10 pb-5">
              <span className="clip-corner grid h-12 w-12 place-items-center bg-gradient-to-br from-orange to-red text-white shadow-ember">
                <MotorcycleIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="font-display text-xl tracking-wide text-white">¿Tu moto al día?</p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="h-3.5 w-3.5 text-orange" />
                    ))}
                  </span>
                  <span className="text-xs text-ash">{business.rating.value} · {business.rating.platform}</span>
                </div>
              </div>
            </div>

            <ul className="relative mt-5 space-y-3.5">
              {sideCard.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange/15 text-orange ring-1 ring-orange/30">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-white">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine relative mt-6 flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-black transition-transform hover:scale-[1.02] active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Consultar disponibilidad
            </a>
            <p className="relative mt-3 text-center text-xs text-ash">{business.scheduleNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
