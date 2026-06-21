import { business } from '../data/business'
import { navLinks } from '../data/nav'
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
  MotorcycleIcon,
} from './Icons'
import { Logo } from './Logo'

/* ============================================================
   Footer
   ============================================================ */

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Marca + descripción */}
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ash">{business.tagline}</p>

            <div className="mt-5 flex gap-3">
              <a
                href={business.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de SBC Moto Mecánica"
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-carbon text-white transition-colors hover:border-[#1877F2] hover:text-[#3b82f6]"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={business.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de SBC Moto Mecánica"
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-carbon text-white transition-colors hover:border-white"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de SBC Moto Mecánica"
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-carbon text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Enlaces del pie de página">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ash transition-colors hover:text-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={business.phoneLink}
                  className="flex items-center gap-2.5 text-ash transition-colors hover:text-orange"
                >
                  <PhoneIcon className="h-5 w-5 text-orange" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={business.emailLink}
                  className="flex items-center gap-2.5 break-all text-ash transition-colors hover:text-orange"
                >
                  <MailIcon className="h-5 w-5 shrink-0 text-orange" />
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.location.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-ash transition-colors hover:text-orange"
                >
                  <MapPinIcon className="h-5 w-5 shrink-0 text-orange" />
                  <span>{business.location.full}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-center text-xs text-ash sm:text-left">
            © 2026 {business.name}. Todos los derechos reservados.
          </p>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ash transition-colors hover:text-[#25D366]"
          >
            <MotorcycleIcon className="h-4 w-4 text-orange" />
            Hecho con pasión por las motos · WhatsApp {business.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  )
}
