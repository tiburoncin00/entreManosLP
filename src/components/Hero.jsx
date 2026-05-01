'use client'

{/* Componente del hero, con un título grande, un subtítulo, un fondo con una letra gigante y animaciones de entrada para cada elemento. El fondo tiene un efecto parallax al hacer scroll. */}

import { useEffect, useRef } from 'react'

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const s = window.scrollY
        bgRef.current.style.transform = `translateY(calc(-52% + ${s * 0.15}px))`
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="inicio" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: '8rem 4rem 4rem',
      position: 'relative', overflow: 'hidden', background: 'var(--cream)'
    }}>
      {/* Letra de fondo */}
      <div ref={bgRef} style={{
        position: 'absolute', right: '-8rem', top: '50%',
        transform: 'translateY(-52%)', fontFamily: 'var(--serif)',
        fontSize: '50vw', fontWeight: 900, lineHeight: 1,
        color: 'transparent', WebkitTextStroke: '1px rgba(123,63,110,0.05)',
        pointerEvents: 'none', userSelect: 'none', zIndex: 0
      }}>E</div>

      {/* Línea lateral animada */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: 'linear-gradient(to bottom, transparent, var(--rose), var(--gold), transparent)',
        animation: 'lineAnim 3s ease-in-out infinite'
      }} />

      <style>{`
        @keyframes lineAnim { 0%,100%{opacity:0.3} 50%{opacity:0.9} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-3rem)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideIn2 { from{opacity:0;transform:translateX(-3rem)} to{opacity:1;transform:translateX(4rem)} }
        @keyframes slideIn3 { from{opacity:0;transform:translateX(-3rem)} to{opacity:1;transform:translateX(7rem)} }
        @keyframes scrollPulse { 0%,100%{opacity:0.3;transform:scaleY(0.5)} 50%{opacity:1;transform:scaleY(1)} }
        @keyframes lineGrow { from{transform:scaleX(0)} to{transform:scaleX(1)} }
      `}</style>

      {/* Contenido */}
      <div style={{ position: 'relative', zIndex: 1 }}>
         {/* Tag */}
        <div style={{
          fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.4em',
          textTransform: 'uppercase', color: 'var(--green)', marginBottom: '2.5rem',
          display: 'flex', alignItems: 'center', gap: '1rem',
          animation: 'fadeUp 1s 0.3s ease both'
        }}>
          <span style={{ width: 40, height: 1, background: 'var(--green)', display: 'inline-block', animation: 'lineGrow 1s 0.5s ease both' }} />
          Sistema de agendamiento · Entre Manos · 2026
        </div>

        {/* Título */}
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(4rem,10vw,9rem)', fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.03em', marginBottom: '3rem' }}>
          Entre Manos
        </h1>
      </div>

        {/* Subtítulo */}
        <p style={{
          maxWidth: 440, fontSize: '0.95rem', lineHeight: 2, color: 'var(--muted)',
          marginBottom: '3rem', paddingLeft: '2.5rem',
          borderLeft: '2px solid var(--rose-pale)',
          animation: 'fadeUp 1s 1.1s ease both', opacity: 0
        }}>
          Una plataforma de agendamiento inteligente diseñada para salones de estética.
          Sin filas. Sin llamadas. Sin citas perdidas.
        </p>

        {/* Botones */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', animation: 'fadeUp 1s 1.3s ease both', opacity: 0 }}>
            <button className="btn-fill" onClick={() => window.open('https://cookie-horn-13079715.figma.site', '_blank')}>
                Ver prototipo
            </button>
            <button className="btn-ghost" onClick={() => document.getElementById('caracteristicas')?.scrollIntoView({ behavior: 'smooth' })}>
                Explorar sistema
            </button>
        </div>
      {/* Métricas */}
      <div style={{
        position: 'absolute', bottom: '4rem', left: '4rem',
        display: 'flex', gap: '3rem',
        animation: 'fadeUp 1s 1.5s ease both', opacity: 0
      }}>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '4rem', right: '4rem',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
        color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: '0.58rem',
        letterSpacing: '0.25em', textTransform: 'uppercase',
        animation: 'fadeUp 1s 1.7s ease both', opacity: 0
      }}>
        <div style={{ width: 1, height: 55, background: 'linear-gradient(to bottom, var(--rose), transparent)', animation: 'scrollPulse 2s ease-in-out infinite', transformOrigin: 'top' }} />
        <span>Scroll</span>
      </div>
    </section>
  )
}