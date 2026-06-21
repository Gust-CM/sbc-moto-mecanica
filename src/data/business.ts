/* ============================================================
   DATOS DEL NEGOCIO  —  SBC Moto Mecánica
   ------------------------------------------------------------
   Este es el único archivo que el dueño necesita tocar para
   cambiar teléfono, correo, ubicación, redes y textos generales.
   ============================================================ */

// Número en formato internacional SIN signos ni espacios (Costa Rica = 506)
const WHATSAPP_NUMBER = '50688049187'

// Mensaje que aparece pre-escrito al abrir WhatsApp
const WHATSAPP_MESSAGE =
  'Hola, vi la página web de SBC Moto Mecánica y quiero consultar por un servicio para mi motocicleta.'

export const business = {
  name: 'SBC Moto Mecánica',
  brandLineTop: 'SBC',
  brandLineBottom: 'Moto Mecánica',
  shortName: 'SBC',

  tagline: 'Su mejor opción en mantenimiento y reparación de su motocicleta. Contamos con repuestos.',

  description:
    'En SBC Moto Mecánica ofrecemos servicios especializados de mantenimiento, reparación y revisión de motocicletas, trabajando con responsabilidad, experiencia y pasión por las motos. Atendemos desde mantenimientos preventivos hasta reparaciones mecánicas más específicas, buscando siempre que cada cliente salga seguro, satisfecho y con su moto en óptimas condiciones.',

  // Contacto
  phoneDisplay: '8804-9187',
  phoneLink: 'tel:+50688049187',
  email: 'sbccartago@hotmail.com',
  emailLink: 'mailto:sbccartago@hotmail.com',

  // WhatsApp (mensaje ya codificado para la URL)
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,

  // Ubicación
  location: {
    short: 'Cartago, La Trinidad',
    full: 'V3HQ+CFF, Provincia de Cartago, Cartago, La Trinidad, Costa Rica',
    locality: 'La Trinidad, Cartago',
    region: 'Cartago',
    country: 'Costa Rica',
    // Coordenadas exactas del taller (ficha de Google: "SBC Moto Mecánica")
    lat: 9.8785692,
    lng: -83.9113309,
    // Enlace a la ficha de Google Maps del negocio
    mapsLink: 'https://maps.app.goo.gl/yMSx15JY3hFJqei16',
    // Enlace de indicaciones "Cómo llegar" (al punto exacto)
    directionsLink:
      'https://www.google.com/maps/dir/?api=1&destination=9.8785692%2C-83.9113309',
    // Iframe embebido centrado en el punto exacto (no requiere API key)
    embedSrc:
      'https://www.google.com/maps?q=9.8785692,-83.9113309&z=17&output=embed',
  },

  // Horario (sin inventar horas exactas)
  scheduleNote: 'Consulte disponibilidad por WhatsApp para confirmar el horario de atención.',

  // Redes sociales
  // Si tienes las URL exactas, reemplázalas aquí.
  social: {
    facebook: {
      label: 'SBC Moto Mecánica',
      // TODO: pega la URL exacta de la página de Facebook
      url: 'https://www.facebook.com/',
      followers: '+1.1 mil seguidores',
    },
    tiktok: {
      label: '@sbc.moto.mecnica',
      url: 'https://www.tiktok.com/@sbc.moto.mecnica',
      followers: '+600 seguidores',
    },
  },

  // Reseñas
  rating: {
    value: '5.0',
    platform: 'Google',
    note: 'Calificación basada en las opiniones de nuestros clientes.',
  },
} as const

export type Business = typeof business
