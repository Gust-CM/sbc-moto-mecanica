import { useEffect, useState } from 'react'
import { business } from '../data/business'
import { navLinks } from '../data/nav'
import { MenuIcon, CloseIcon, WhatsAppIcon } from './Icons'
import { Logo } from './Logo'

/* ============================================================
   Header / Navbar
   - Fijo al hacer scroll, con fondo que se opaca al bajar.
   - Menú hamburguesa accesible en móvil.
   ============================================================ */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Bloquea el scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <a href="#inicio" className="group" aria-label="Ir al inicio">
          <Logo />
        </a>

        {/* Navegación desktop */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-heading text-sm font-medium uppercase tracking-wide text-ash transition-colors hover:text-orange"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA WhatsApp desktop */}
        <a
          href={business.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine hidden items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 font-heading text-sm font-semibold uppercase tracking-wide text-black transition-transform hover:scale-105 active:scale-95 lg:inline-flex"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>

        {/* Botón hamburguesa móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </nav>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`overflow-hidden border-t border-white/10 bg-ink/98 backdrop-blur-md transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-4 py-3 font-heading text-base uppercase tracking-wide text-ash transition-colors hover:bg-white/5 hover:text-orange"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href={business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3.5 font-heading text-base font-semibold uppercase tracking-wide text-black"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escribir por WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
