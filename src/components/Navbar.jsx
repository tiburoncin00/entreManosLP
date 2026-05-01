'use client'

{/* Componente del navbar, enlaces a las secciones del sitio. */}

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.5rem 4rem',
      background: scrolled ? 'rgba(253,244,249,0.95)' : 'rgba(253,244,249,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(123,63,110,0.12)' : '1px solid transparent',
      transition: 'all 0.4s ease'
    }}>
      <div style={{
        fontFamily: 'var(--serif)', fontSize: '1.2rem',
        fontWeight: 700, color: 'var(--rose)', letterSpacing: '0.02em',
        display: 'flex', alignItems: 'center', gap: '0.4rem'
      }}>
        Entre<span style={{ fontWeight: 400, fontStyle: 'italic', color: 'var(--muted)' }}>Manos</span>
      </div>

      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        {[
          { label: 'Problema', id: 'problema' },
          { label: 'Features', id: 'caracteristicas' },
          { label: 'Usuarios', id: 'dirigido' },
          { label: 'Equipo', id: 'equipo' },
        ].map(item => (
          <li key={item.id}>
            <button onClick={() => scroll(item.id)} style={{
              background: 'none', border: 'none', color: 'var(--muted)',
              fontSize: '0.68rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              cursor: 'pointer', fontFamily: 'var(--mono)', transition: 'color 0.3s'
            }}
              onMouseEnter={e => e.target.style.color = 'var(--rose)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <button className="btn-fill" onClick={() => scroll('cta')}>
        Solicitar demo
      </button>
    </nav>
  )
}