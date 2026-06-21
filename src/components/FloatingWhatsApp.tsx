import { business } from '../data/business'
import { WhatsAppIcon } from './Icons'

/* ============================================================
   Botón flotante de WhatsApp
   - Circular en móvil, con texto en desktop.
   - Fijo en la esquina inferior derecha.
   ============================================================ */

export function FloatingWhatsApp() {
  return (
    <a
      href={business.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a SBC Moto Mecánica"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-4 text-black shadow-xl shadow-[#25D366]/30 ring-1 ring-black/10 transition-transform hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6"
    >
      <span className="pulse-ring absolute inset-0 rounded-full" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="relative hidden pr-1 font-heading text-sm font-bold uppercase tracking-wide lg:inline">
        WhatsApp
      </span>
    </a>
  )
}
