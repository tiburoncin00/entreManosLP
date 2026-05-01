'use client'
import { useEffect, useState } from 'react'

export default function Problema() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const problemas = [
    { num: '01', titulo: 'Tiempo perdido.', desc: 'Las profesionales pierden horas respondiendo llamadas y mensajes para confirmar citas manualmente.' },
    { num: '02', titulo: 'Citas fantasma.', desc: 'Sin abono, los clientes no se presentan y el cupo queda vacío — dinero y tiempo que no regresan.' },
    { num: '03', titulo: 'Sin visibilidad.', desc: 'El administrador no tiene reportes claros de ingresos ni rendimiento del equipo en tiempo real.' },
  ]

  return (
    <section id="problema" style={{ padding: isMobile ? '5rem 1.5rem' : '9rem 4rem', background: 'var(--dark)', position: 'relative', overflow: 'hidden' }}>

      <div style={{
        position: 'absolute', right: '-5rem', bottom: '-5rem',
        fontFamily: 'var(--serif)', fontSize: '40vw', fontWeight: 900,
        color: 'transparent', WebkitTextStroke: '1px rgba(196,127,181,0.04)',
        pointerEvents: 'none', lineHeight: 1, userSelect: 'none'
      }}>?</div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div className="sec-label reveal" style={{ color: 'var(--rose-pale)' }}>
          El problema que resolvemos
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '2rem' : '6rem',
          alignItems: 'start',
          marginTop: '2rem'
        }}>

          <h2 className="reveal" style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(2.5rem,4.5vw,4rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            color: 'var(--cream)'
          }}>
            El caos de agendar{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--rose-pale)' }}>a mano</em>
            <br />tiene un costo real.
          </h2>

          <div>
            {problemas.map((p, i) => (
              <div key={p.num}
                className={`reveal d${i + 1}`}
                style={{
                  borderTop: '1px solid rgba(196,127,181,0.15)',
                  padding: '1.5rem 0',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '1.5rem',
                  transition: 'padding-left 0.4s'
                }}
                onMouseEnter={e => e.currentTarget.style.paddingLeft = '1rem'}
                onMouseLeave={e => e.currentTarget.style.paddingLeft = '0'}>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: '0.6rem',
                  color: 'var(--rose)', letterSpacing: '0.2em', paddingTop: '0.3rem'
                }}>{p.num}</div>
                <div style={{ fontSize: '0.88rem', color: 'rgba(253,244,249,0.6)', lineHeight: 1.8 }}>
                  <strong style={{ color: 'var(--cream)', fontWeight: 500 }}>{p.titulo}</strong> {p.desc}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}