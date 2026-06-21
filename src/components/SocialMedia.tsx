import { business } from '../data/business'
import { Reveal } from './Reveal'
import { FacebookIcon, TikTokIcon, WhatsAppIcon, ArrowRightIcon } from './Icons'

/* ============================================================
   Redes sociales
   - Botones grandes hacia Facebook, TikTok y WhatsApp.
   ============================================================ */

export function SocialMedia() {
  const cards = [
    {
      icon: <FacebookIcon className="h-8 w-8" />,
      name: 'Facebook',
      handle: business.social.facebook.label,
      meta: business.social.facebook.followers,
      href: business.social.facebook.url,
      accent: 'hover:border-[#1877F2] hover:shadow-[#1877F2]/20',
      iconBg: 'bg-[#1877F2]/15 text-[#3b82f6]',
    },
    {
      icon: <TikTokIcon className="h-8 w-8" />,
      name: 'TikTok',
      handle: business.social.tiktok.label,
      meta: business.social.tiktok.followers,
      href: business.social.tiktok.url,
      accent: 'hover:border-white hover:shadow-white/10',
      iconBg: 'bg-white/10 text-white',
    },
    {
      icon: <WhatsAppIcon className="h-8 w-8" />,
      name: 'WhatsApp',
      handle: business.phoneDisplay,
      meta: 'Respuesta rápida',
      href: business.whatsappLink,
      accent: 'hover:border-[#25D366] hover:shadow-[#25D366]/20',
      iconBg: 'bg-[#25D366]/15 text-[#25D366]',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.3em] text-orange">
            <span className="h-px w-6 bg-orange" />
            Comunidad
            <span className="h-px w-6 bg-orange" />
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl uppercase leading-none tracking-wide text-white sm:text-5xl">
            Seguinos en redes y conocé nuestros trabajos más recientes
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.name} delay={i * 90}>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-carbon to-carbon-light p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 ${card.accent}`}
                aria-label={`Abrir ${card.name} de ${business.name}`}
              >
                <span className={`clip-corner grid h-16 w-16 shrink-0 place-items-center ${card.iconBg}`}>
                  {card.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-lg font-semibold text-white">
                    {card.name}
                  </span>
                  <span className="block truncate text-sm text-ash">{card.handle}</span>
                  <span className="block text-xs text-orange">{card.meta}</span>
                </span>
                <ArrowRightIcon className="h-5 w-5 shrink-0 text-ash transition-transform group-hover:translate-x-1 group-hover:text-orange" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
