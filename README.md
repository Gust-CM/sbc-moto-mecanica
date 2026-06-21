# SBC Moto Mecánica — Sitio web

Landing page profesional para **SBC Moto Mécanica**, taller de mantenimiento y
reparación de motocicletas en Cartago, La Trinidad, Costa Rica.

Construida con **React + Vite + TypeScript + Tailwind CSS v4**. Sin backend:
todos los contactos van a WhatsApp, teléfono, correo y Google Maps.

---

## 🚀 Comandos

```bash
npm install      # 1) Instala las dependencias (solo la primera vez)
npm run dev      # 2) Inicia el sitio en modo desarrollo -> http://localhost:5173
npm run build    # 3) Genera la versión de producción en /dist
npm run preview  # 4) Previsualiza la versión de producción localmente
```

> Requisitos: Node.js 18+ (probado con Node 24).

---

## 📁 Archivos principales

```
index.html                 SEO, meta tags, Open Graph, fuentes y JSON-LD (Schema.org)
src/
  App.tsx                  Ensambla todas las secciones de la página
  index.css                Tema de marca (colores, fuentes, animaciones) — Tailwind v4
  data/
    business.ts            ⭐ Teléfono, WhatsApp, correo, ubicación, redes y textos
    services.ts            ⭐ Lista de servicios (título, descripción, ícono)
    gallery.ts             ⭐ Trabajos de la galería (texto y/o foto)
    nav.ts                 Enlaces del menú
  components/
    Header.tsx             Navbar fija + menú hamburguesa
    Hero.tsx               Sección principal con CTAs
    Services.tsx           Grid de servicios
    WhyChooseUs.tsx        Razones de confianza + números de redes
    Gallery.tsx            Galería de trabajos
    SocialMedia.tsx        Botones de Facebook / TikTok / WhatsApp
    Location.tsx           Mapa + cómo llegar
    ContactCTA.tsx         Llamado a la acción final
    Footer.tsx             Pie de página
    FloatingWhatsApp.tsx   Botón flotante de WhatsApp
    Icons.tsx              Íconos SVG (sin librerías externas)
    Reveal.tsx             Animación de aparición al hacer scroll
    SectionHeading.tsx     Encabezado de sección reutilizable
public/
  images/                  Coloca aquí las fotos reales (ver LEEME-imagenes.txt)
  favicon.svg, robots.txt
```

⭐ = archivos pensados para que el dueño edite sin tocar el diseño.

---

## ✏️ Dónde cambiar cada cosa

| Quiero cambiar...                        | Archivo                                  |
| ---------------------------------------- | ---------------------------------------- |
| Teléfono / WhatsApp                      | `src/data/business.ts` (`phoneDisplay`, `WHATSAPP_NUMBER`) |
| Mensaje pre-escrito de WhatsApp          | `src/data/business.ts` (`WHATSAPP_MESSAGE`) |
| Correo                                   | `src/data/business.ts` (`email`)         |
| Ubicación / enlaces de mapa              | `src/data/business.ts` (`location`)      |
| Facebook / TikTok (URL y seguidores)     | `src/data/business.ts` (`social`)        |
| Textos de descripción / horario          | `src/data/business.ts`                   |
| Servicios (agregar / quitar / editar)    | `src/data/services.ts`                   |
| Trabajos de la galería                   | `src/data/gallery.ts`                    |
| Colores y tipografías de marca           | `src/index.css` (bloque `@theme`)        |
| Título y descripción para Google / redes | `index.html`                             |

### Imágenes
Lee `public/images/LEEME-imagenes.txt`. En resumen:
1. Pon las fotos en `public/images/` con los nombres sugeridos.
2. Para la galería, descomenta la línea `image:` en `src/data/gallery.ts`.
3. Para el Hero, descomenta el bloque `<img>` en `src/components/Hero.tsx`.

Mientras no haya fotos, el sitio muestra placeholders elegantes con gradientes.

---

## 🌐 Publicar el sitio (gratis)

El sitio es **100% estático**, así que se publica en segundos.

### Opción A — Vercel (recomendada)
1. Sube el proyecto a un repositorio en GitHub.
2. Entra a [vercel.com](https://vercel.com) → *Add New Project* → importa el repo.
3. Vercel detecta Vite automáticamente (Build: `npm run build`, Output: `dist`).
4. *Deploy*. Ya incluye `vercel.json` con la configuración correcta.

### Opción B — Netlify
1. Sube el repo a GitHub.
2. En [netlify.com](https://netlify.com) → *Add new site* → *Import*.
3. Build command: `npm run build` · Publish directory: `dist`.
4. El archivo `public/_redirects` ya está incluido.

### Opción C — Manual
`npm run build` y sube el contenido de la carpeta `dist/` a cualquier hosting.

> Tras publicar, reemplaza en `index.html`, `robots.txt` y `business.ts` la URL
> de ejemplo `https://sbcmotomecanica.com` por tu dominio real.

---

## ✅ Próximos pasos sugeridos
- Agregar fotos reales del taller y los trabajos.
- Confirmar y pegar las URL exactas de Facebook y TikTok (en `business.ts` y el
  bloque `sameAs` del JSON-LD en `index.html`).
- Registrar el negocio/sitio en Google Business Profile para mejorar el SEO local.
- Si se confirma un horario fijo, agregarlo en la sección de ubicación.

---

## 🔒 Nota técnica
`npm audit` reporta avisos de `esbuild`/`vite` que afectan **solo al servidor de
desarrollo**, no al sitio publicado (que es HTML/CSS/JS estático). Resolverlos
exige actualizar Vite a una versión mayor; no es necesario para producción.
