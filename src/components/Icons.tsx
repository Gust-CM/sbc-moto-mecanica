/* ============================================================
   ÍCONOS SVG  —  SBC Moto Mecánica
   ------------------------------------------------------------
   Íconos en línea (sin librerías externas) para mantener el
   bundle ligero. Todos heredan el color con currentColor y el
   tamaño con la prop className.
   ============================================================ */

import type { SVGProps } from 'react'

export type IconName =
  | 'shield'
  | 'wrench'
  | 'oil'
  | 'brake'
  | 'clutch'
  | 'diagnostic'
  | 'engine'
  | 'gear'
  | 'sparkle'
  | 'road'
  | 'motorcycle'

type Props = SVGProps<SVGSVGElement>

const base = (props: Props): Props => ({
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
})

/* ---------- Íconos de servicios ---------- */

export function ShieldIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 9.5C8 19 5 15.5 5 11V6l7-3z" />
      <path d="M9.5 12l1.8 1.8L15 10" />
    </svg>
  )
}

export function WrenchIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M14.7 6.3a4 4 0 00-5.4 5.2L4 16.8 7.2 20l5.3-5.3a4 4 0 005.2-5.4l-2.4 2.4-2.3-.6-.6-2.3 2.3-2.5z" />
    </svg>
  )
}

export function OilIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M3 14h9l2.5-2.5H20a1 1 0 011 1V16a2 2 0 01-2 2H6a3 3 0 01-3-3v-1z" />
      <path d="M6 14V9a1 1 0 011-1h4l2 2" />
      <path d="M16 8.5c1-1.6 2-2.5 2-2.5s2 2 2 3.4a2 2 0 11-4 0c0-.3.1-.6.2-.9z" />
    </svg>
  )
}

export function BrakeIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
    </svg>
  )
}

export function ClutchIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5c2.5 2 2.5 5 0 8.5M12 20.5c-2.5-2-2.5-5 0-8.5" />
      <path d="M3.5 12c2-2.5 5-2.5 8.5 0M20.5 12c-2 2.5-5 2.5-8.5 0" />
    </svg>
  )
}

export function DiagnosticIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M3 13h3l2-5 3 9 2.5-7L18 13h3" />
      <path d="M3.5 18.5h17" />
    </svg>
  )
}

export function EngineIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M6 9h2V7h4v2h2l2 2h2v3h-2l-2 2H9l-2-2H5v-3h1z" />
      <path d="M16 7h3M19 11v4M9 5h4" />
    </svg>
  )
}

export function GearIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" />
    </svg>
  )
}

export function SparkleIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M18.5 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" />
    </svg>
  )
}

export function RoadIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M8 4L4 20M16 4l4 16M12 4v2M12 10v2M12 16v2" />
    </svg>
  )
}

export function MotorcycleIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <circle cx="5.5" cy="16" r="3" />
      <circle cx="18.5" cy="16" r="3" />
      <path d="M5.5 16h7l3-5h3M8 11h5l2 5M12.5 11l-1-2H8M15.5 9h3" />
    </svg>
  )
}

/* ---------- Mapa de íconos por nombre ---------- */

const map: Record<IconName, (props: Props) => React.JSX.Element> = {
  shield: ShieldIcon,
  wrench: WrenchIcon,
  oil: OilIcon,
  brake: BrakeIcon,
  clutch: ClutchIcon,
  diagnostic: DiagnosticIcon,
  engine: EngineIcon,
  gear: GearIcon,
  sparkle: SparkleIcon,
  road: RoadIcon,
  motorcycle: MotorcycleIcon,
}

/** Renderiza un ícono de servicio por su nombre. */
export function Icon({ name, ...props }: { name: IconName } & Props) {
  const Cmp = map[name]
  return <Cmp {...props} />
}

/* ---------- Íconos de interfaz / contacto / redes ---------- */

export function WhatsAppIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...props}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.523 5.255l-.999 3.648 3.965-1.039zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  )
}

export function FacebookIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

export function TikTokIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

export function PhoneIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M5 4h3l1.5 4-2 1.5a12 12 0 005 5l1.5-2 4 1.5v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  )
}

export function MailIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  )
}

export function MapPinIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M12 21c4-4 7-7.5 7-11a7 7 0 10-14 0c0 3.5 3 7 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function StarIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...props}>
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
    </svg>
  )
}

export function MenuIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ArrowRightIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon(props: Props) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.5l4 4L19 7" />
    </svg>
  )
}
