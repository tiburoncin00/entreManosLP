import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Problema from '@/components/Problema'
import Caracteristicas from '@/components/Caracteristicas'
import Dirigido from '@/components/Dirigido'
import Stack from '@/components/Stack'
import Equipo from '@/components/Equipo'
import Cta from '@/components/Cta'
import Footer from '@/components/Footer'
import RevealObserver from '@/components/RevealObserver'

{/* Componente principal que renderiza toda la página, incluyendo el Navbar, Hero, Marquee, secciones de Problema, 
Características, Dirigido, Stack, Equipo, Cta y el Footer. También incluye el RevealObserver para las animaciones de scroll. */}
export default function Home() {
  return (
    <main>
      <RevealObserver />
      <Navbar />
      <Hero />
      <Marquee />
      <div className="divider" />
      <Problema />
      <div className="divider" />
      <Caracteristicas />
      <div className="divider" />
      <Dirigido />
      <div className="divider" />
      <Stack />
      <div className="divider" />
      <Equipo />
      <Cta />
      <Footer />
    </main>
  )
}