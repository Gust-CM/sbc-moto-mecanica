import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustBar } from './components/TrustBar'
import { Services } from './components/Services'
import { WhyChooseUs } from './components/WhyChooseUs'
import { Gallery } from './components/Gallery'
import { SocialMedia } from './components/SocialMedia'
import { Location } from './components/Location'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'

/* ============================================================
   App — estructura general de la landing page
   ============================================================ */
function App() {
  return (
    <>
      <a
        href="#servicios"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-orange focus:px-4 focus:py-2 focus:font-semibold focus:text-black"
      >
        Saltar al contenido
      </a>

      <Header />

      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <SocialMedia />
        <Location />
        <ContactCTA />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
