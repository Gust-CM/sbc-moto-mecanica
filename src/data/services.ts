/* ============================================================
   SERVICIOS  —  SBC Moto Mecánica
   ------------------------------------------------------------
   Edita, agrega o quita servicios libremente.
   "icon" debe coincidir con una clave de src/components/Icons.tsx
   ============================================================ */

import type { IconName } from '../components/Icons'

export interface Service {
  icon: IconName
  title: string
  description: string
}

export const services: Service[] = [
  {
    icon: 'shield',
    title: 'Mantenimiento preventivo',
    description:
      'Revisiones periódicas para mantener tu moto en óptimas condiciones y prevenir fallas antes de que ocurran.',
  },
  {
    icon: 'wrench',
    title: 'Reparación general',
    description:
      'Atendemos fallas mecánicas y reparaciones para que tu motocicleta vuelva a rodar con seguridad.',
  },
  {
    icon: 'oil',
    title: 'Cambio de aceite',
    description:
      'Cambio de aceite y filtros para cuidar el motor de tu moto y prolongar su vida útil.',
  },
  {
    icon: 'brake',
    title: 'Revisión de frenos',
    description:
      'Inspección y ajuste del sistema de frenos para que viajes con la máxima seguridad.',
  },
  {
    icon: 'clutch',
    title: 'Ajuste y revisión de clutch',
    description:
      'Diagnóstico y servicio del embrague para una transmisión suave y precisa.',
  },
  {
    icon: 'diagnostic',
    title: 'Diagnóstico mecánico',
    description:
      'Identificamos el origen de la falla con criterio técnico antes de intervenir tu moto.',
  },
  {
    icon: 'engine',
    title: 'Revisión de motor',
    description:
      'Revisión del estado general del motor para detectar desgaste o puntos de atención.',
  },
  {
    icon: 'gear',
    title: 'Repuestos para motocicleta',
    description:
      'Contamos con repuestos disponibles. Consulta disponibilidad para tu modelo por WhatsApp.',
  },
  {
    icon: 'sparkle',
    title: 'Limpieza y ajuste básico',
    description:
      'Limpieza, lubricación y ajustes básicos para que tu moto se sienta y funcione mejor.',
  },
  {
    icon: 'road',
    title: 'Revisión antes de viaje',
    description:
      '¿Vas de ruta? Revisamos los puntos clave para que salgas con tranquilidad y seguridad.',
  },
]

// Nota: para servicios muy específicos, el sitio invita a
// "Consulta disponibilidad por WhatsApp" en lugar de prometer de más.
