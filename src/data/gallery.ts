/* ============================================================
   GALERÍA / TRABAJOS REALIZADOS  —  SBC Moto Mecánica
   ------------------------------------------------------------
   Cada item puede usar una imagen real o un placeholder con
   gradiente. Para usar una foto real:
     1. Coloca la imagen en  public/images/
     2. Pon su ruta en "image", por ejemplo: image: '/images/trabajo-1.jpg'
   Si "image" queda como undefined, se muestra un placeholder elegante.
   ============================================================ */

export interface GalleryItem {
  title: string
  caption: string
  /** Ruta a la imagen real en /public/images. Déjalo sin definir para usar placeholder. */
  image?: string
  /** Color base del placeholder (de menos a más intenso) */
  tone: 'orange' | 'red' | 'steel'
}

export const gallery: GalleryItem[] = [
  {
    title: 'Mantenimiento general',
    caption: 'Servicio integral de mantenimiento',
    image: '/images/Motor.jpg',
    tone: 'orange',
  },
  {
    title: 'Revisión mecánica',
    caption: 'Diagnóstico y revisión a detalle',
    image: '/images/Filtro_Aire.jpg',
    tone: 'steel',
  },
  {
    title: 'Cambio de fibras de clutch',
    caption: 'Servicio de embrague',
    image: '/images/Motor.jpg',
    tone: 'red',
  },
  {
    title: 'Motos deportivas',
    caption: 'Atención para todo tipo de motocicleta',
    image: '/images/Motos_2.jpg',
    tone: 'steel',
  },
  {
    title: 'Repuestos y componentes',
    caption: 'Repuestos disponibles en taller',
    image: '/images/Lubricantes.jpg',
    tone: 'orange',
  },
  {
    title: 'Trabajos en taller',
    caption: 'Trabajo realizado con detalle',
    image: '/images/Carburadores.jpg',
    tone: 'red',
  },
]
