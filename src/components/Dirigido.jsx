'use client'

{/* Sección que describe a quién va dirigido el producto. Cada tipo de usuario tiene un efecto hover que cambia su fondo y el color de su borde. */}

export default function Dirigido() {
  const usuarios = [
    { letra: 'C', tipo: 'El cliente', desc: 'Quien quiere agendar su cita a cualquier hora, desde su celular, sin llamar ni esperar respuesta por WhatsApp.' },
    { letra: 'P', tipo: 'La profesional', desc: 'Estilistas, manicuristas y esteticistas que necesitan ver su agenda del día sin depender de papel ni mensajes.' },
    { letra: 'A', tipo: 'El administrador', desc: 'El dueño del salón que quiere control total: citas, pagos, horarios y reportes desde un solo lugar.' },
  ]

  return (
    <section id="dirigido" style={{ padding: '9rem 4rem', background: 'var(--dark2)', position: 'relative', overflow: 'hidden' }}>
      {/* Letra fondo */}
      <div style={{
        position: 'absolute', right: '-3rem', top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'var(--serif)', fontSize: '28vw', fontWeight: 900,
        color: 'transparent', WebkitTextStroke: '1px rgba(196,127,181,0.04)',
        pointerEvents: 'none', lineHeight: 1, userSelect: 'none'
      }}>¿Quién?</div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="sec-label reveal" style={{ color: 'rgba(253,244,249,0.4)' }}>
          ¿A quién va dirigido?
        </div>
        <h2 className="reveal" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(2.5rem,4.5vw,4rem)',
          fontWeight: 700, color: 'var(--cream)', lineHeight: 1.1, margin: '1rem 0 4rem'
        }}>
          Hecho para quienes<br />
          <em style={{ fontStyle: 'italic', color: 'var(--rose-pale)' }}>crean belleza</em> todos los días.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {usuarios.map((u, i) => (
            <div key={u.letra}
              className={`reveal d${i + 1}`}
              style={{
                border: '1px solid rgba(196,127,181,0.12)', padding: '2.5rem 2rem',
                position: 'relative', overflow: 'hidden', transition: 'all 0.4s', cursor: 'default'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(196,127,181,0.3)'
                e.currentTarget.style.background = 'rgba(123,63,110,0.08)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(196,127,181,0.12)'
                e.currentTarget.style.background = 'transparent'
              }}>
              <div style={{
                fontFamily: 'var(--serif)', fontSize: '2.5rem', fontWeight: 900,
                color: 'var(--rose)', lineHeight: 1, marginBottom: '1.25rem'
              }}>{u.letra}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--cream)', marginBottom: '0.5rem' }}>{u.tipo}</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(253,244,249,0.55)', lineHeight: 1.8 }}>{u.desc}</div>
            </div>
          ))}
          <div className="dir-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}></div>
        </div>
      </div>
    </section>
  )
}