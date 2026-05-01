'use client'

{/* Integrantes del Proyecto */}

export default function Equipo() {
  const miembros = [
    { iniciales: 'ZP', nombre: 'Zhary Pinto Mena', rol: 'Directora del Proyecto' },
    { iniciales: 'KH', nombre: 'Keiner Hortua Suárez', rol: 'Desarrollo & Equipo' },
  ]

  return (
    <section id="equipo" style={{
      padding: '9rem 4rem', background: 'var(--rose)',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Letra fondo */}
      <div style={{
        position: 'absolute', left: '-5rem', bottom: '-5rem',
        fontFamily: 'var(--serif)', fontSize: '35vw', fontWeight: 900,
        color: 'transparent', WebkitTextStroke: '1px rgba(253,244,249,0.05)',
        pointerEvents: 'none', lineHeight: 1, userSelect: 'none'
      }}>EM</div> 

        {/* Contenido del equipo */}

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="sec-label reveal" style={{ color: 'rgba(253,244,249,0.4)' }}>
          Estudiantes de Ingeniería de Sistemas
        </div>
        <h2 className="reveal" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(2.5rem,4.5vw,4rem)',
          fontWeight: 700, color: 'var(--cream)', lineHeight: 1.1, margin: '1rem 0 4rem'
        }}>
          El equipo<br />
          <em style={{ fontStyle: 'italic', color: 'rgba(253,244,249,0.55)' }}>detrás del proyecto </em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 480px))', gap: '3rem', justifyContent: 'center' }}>
          {miembros.map((m, i) => (
            <div key={m.nombre}
              className={`reveal d${i + 1}`}
              style={{
                border: '1px solid rgba(253,244,249,0.12)', padding: '2.5rem',
                transition: 'all 0.4s', cursor: 'default', position: 'relative', overflow: 'hidden'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(253,244,249,0.3)'
                e.currentTarget.style.background = 'rgba(253,244,249,0.06)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(253,244,249,0.12)'
                e.currentTarget.style.background = 'transparent'
              }}>
              <div style={{
                fontFamily: 'var(--serif)', fontSize: '5rem', fontWeight: 900,
                color: 'transparent', WebkitTextStroke: '1.5px rgba(253,244,249,0.3)',
                lineHeight: 1, marginBottom: '1.5rem', transition: 'all 0.4s'
              }}>{m.iniciales}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--cream)', marginBottom: '0.3rem' }}>{m.nombre}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(253,244,249,0.5)' }}>{m.rol}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}