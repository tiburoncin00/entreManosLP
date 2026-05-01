'use client'

{/* Sección de características principales del producto. Estas tiene un efecto hover que cambia su fondo y el color de su letra. */}

export default function Caracteristicas() {
  const items = [
    { letra: 'A', nombre: 'Agendamiento inteligente', desc: 'El cliente escoge servicio, profesional, fecha y hora en menos de 3 minutos. Sin llamadas, sin mensajes.', tag: 'Módulo cliente' },
    { letra: 'P', nombre: 'Abono del 50%', desc: 'Pago obligatorio al agendar. Sin abono, no hay cita. Elimina las ausencias y protege el tiempo del equipo.', tag: 'Módulo pagos' },
    { letra: 'L', nombre: 'Lista de espera', desc: 'Si no hay cupo, el cliente entra a la lista. Cuando alguien cancela, recibe notificación automática al instante.', tag: 'Notificaciones' },
    { letra: 'E', nombre: 'Estimación de servicio', desc: 'Preguntas previas calculan costo y tiempo real. ¿Tienes esmalte? El sistema lo contempla automáticamente.', tag: 'Módulo cliente' },
    { letra: 'R', nombre: 'Reportes en tiempo real', desc: 'El administrador ve ingresos, servicios populares y rendimiento del equipo desde un panel visual y claro.', tag: 'Módulo admin' },
    { letra: 'H', nombre: 'Control de horarios', desc: 'El admin define ventanas mínimas de agendamiento. Nadie agenda a las 2am para las 8am del día siguiente.', tag: 'Módulo admin' },
  ]

  return (
    <section id="caracteristicas" style={{ padding: '9rem 4rem', background: 'var(--cream)' }}>
      {/* Header */}
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <div className="sec-label" style={{ justifyContent: 'center' }}>
          Características principales
        </div>
        <h2 style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(3rem,6vw,5.5rem)',
          fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--dark)'
        }}>
          Funciona{' '}
          <span style={{ color: 'transparent', WebkitTextStroke: '2px var(--rose)' }}>diferente</span>
          .<br />
          <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>De verdad.</em>
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--muted)', maxWidth: 460, margin: '1.5rem auto 0', lineHeight: 1.9 }}>
          Seis módulos diseñados para que el salón funcione solo mientras las profesionales crean belleza.
        </p>
      </div>

      {/* Grid */}
        <div
          className="carac-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: '2px',
            background: 'rgba(123,63,110,0.1)',
          }}
        >
        {items.map((item, i) => (
          <div key={item.letra}
            className={`reveal d${(i % 3) + 1}`}
            style={{ background: 'var(--cream)', padding: '3rem 2.5rem', transition: 'background 0.4s', cursor: 'default' }}
            onMouseEnter={e => e.currentTarget.style.background = '#F7EBF5'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--cream)'}>
            <div style={{
              fontFamily: 'var(--serif)', fontSize: '5rem', fontWeight: 900,
              lineHeight: 1, marginBottom: '1.5rem', color: 'transparent',
              WebkitTextStroke: '1.5px rgba(123,63,110,0.2)', transition: 'all 0.4s', display: 'block'
            }}
              onMouseEnter={e => e.currentTarget.style.WebkitTextStroke = '1.5px var(--rose)'}
              onMouseLeave={e => e.currentTarget.style.WebkitTextStroke = '1.5px rgba(123,63,110,0.2)'}>
              {item.letra}
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--dark)' }}>
              {item.nombre}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.9 }}>
              {item.desc}
            </div>
            <div style={{
              marginTop: '1.75rem', fontFamily: 'var(--mono)', fontSize: '0.58rem',
              letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--green)',
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem'
            }}>
              <span style={{ width: 16, height: 1, background: 'var(--green)', display: 'inline-block' }} />
              {item.tag}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}