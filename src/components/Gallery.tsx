import { gallery } from '../data/gallery'
import type { GalleryItem } from '../data/gallery'
import { business } from '../data/business'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'
import { MotorcycleIcon, ArrowRightIcon } from './Icons'

/* ============================================================
   Galería / Trabajos realizados
   - Grid responsive (3 col desktop, 1 col móvil).
   - Usa fotos reales si "image" está definido; si no, muestra
     un placeholder oscuro con gradiente de marca.
   ============================================================ */

const tones: Record<GalleryItem['tone'], string> = {
  orange: 'from-orange/30 via-carbon to-ink',
  red: 'from-red/30 via-carbon to-ink',
  steel: 'from-carbon-light via-carbon to-ink',
}

export function Gallery() {
  return (
    <section id="trabajos" className="bg-ink-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galería"
          title="Trabajos realizados"
          subtitle="Un vistazo a lo que hacemos en el taller. Pronto sumaremos más fotos reales de nuestros trabajos."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 90}>
              <article className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 shadow-card ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:border-orange/50 hover:ring-orange/20">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`${item.title} — ${business.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  // Placeholder elegante (reemplazable por foto real)
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tones[item.tone]} bg-grid transition-transform duration-500 group-hover:scale-105`}
                  >
                    <MotorcycleIcon className="h-16 w-16 text-white/15 transition-colors duration-300 group-hover:text-white/25" />
                  </div>
                )}

                {/* Etiqueta de marca en la esquina */}
                <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-heading text-[0.65rem] font-semibold uppercase tracking-widest text-white/80 backdrop-blur-sm">
                  SBC
                </span>

                {/* Overlay naranja al hover + textos */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/25 to-transparent p-5">
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-orange to-red transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="relative translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                    <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-ash">{item.caption}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 text-center">
          <a
            href={business.social.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wide text-orange transition-colors hover:text-white"
          >
            Ver más trabajos en nuestras redes
            <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
