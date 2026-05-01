'use client'

export default function Stack() {
  const tecnologias = [
    { letra: 'R', nombre: 'React', rol: 'Frontend' },
    { letra: 'Py', nombre: 'FastAPI', rol: 'Backend' },
    { letra: 'My', nombre: 'MySQL', rol: 'Base de datos' },
    { letra: 'Gh', nombre: 'GitHub', rol: 'Versiones' },
    { letra: 'Ry', nombre: 'Railway', rol: 'Despliegue' },
    { letra: 'Tw', nombre: 'Twilio', rol: 'WhatsApp API' },
    { letra: 'Gm', nombre: 'Gmail API', rol: 'Notificaciones email' },
    { letra: 'Fg', nombre: 'Figma', rol: 'Diseño UI/UX' },
  ]

  return (
    <section id="stack" style={{ padding: '9rem 4rem', background: 'var(--cream)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="sec-label reveal">Stack tecnológico</div>
        <h2 className="reveal" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(2.5rem,5vw,5rem)',
          fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em',
          margin: '1rem 0 5rem', color: 'var(--dark)'
        }}>
          Construido con<br />
          <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>tecnología real.</em>
        </h2>

        <div className="stack-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
          gap: '1px', background: 'rgba(123,63,110,0.1)'
        }}>
          {tecnologias.map((t, i) => (
            <div key={t.nombre}
              className={`reveal d${(i % 3) + 1}`}
              style={{
                background: 'var(--cream)', padding: '2.5rem 1.5rem',
                textAlign: 'center', transition: 'all 0.4s', cursor: 'default'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#F7EBF5'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--cream)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}>
              <div style={{
                fontFamily: 'var(--serif)', fontSize: '3rem', fontWeight: 900,
                color: 'transparent', background: 'linear-gradient(135deg, var(--rose), var(--gold))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                lineHeight: 1, marginBottom: '0.75rem'
              }}>{t.letra}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.1em', color: 'var(--dark)', marginBottom: '0.2rem' }}>{t.nombre}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>{t.rol}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}