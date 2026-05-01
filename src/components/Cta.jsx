'use client'
export default function Cta() {
  return (
    <section id="cta" style={{
      padding: '11rem 4rem', background: 'var(--cream)',
      position: 'relative', overflow: 'hidden', textAlign: 'center'
    }}>
       {/* Fondo con texto grande y difuminado */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden'
      }}>
        <div style={{
          fontFamily: 'var(--serif)', fontSize: '20vw', fontWeight: 900,
          color: 'transparent', WebkitTextStroke: '1px rgba(123,63,110,0.04)',
          whiteSpace: 'nowrap', userSelect: 'none'
        }}>AGENDA HOY</div>
      </div>

        {/* Contenido del demo */}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="sec-label reveal" style={{ justifyContent: 'center' }}>
          ¿Lista para probarlo?
        </div>
        <h2 className="reveal" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(3.5rem,9vw,8rem)',
          fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.03em',
          margin: '1rem 0 2rem', color: 'var(--dark)'
        }}>
          Tu salón,
          <span style={{ color: 'var(--rose)', fontStyle: 'italic', display: 'block' }}>organizado.</span>
        </h2>
        <p className="reveal" style={{
          fontSize: '1rem', color: 'var(--muted)', maxWidth: 440,
          margin: '0 auto 3.5rem', lineHeight: 2
        }}>
          Entre Manos elimina el caos del agendamiento manual para que las profesionales hagan lo que mejor saben: crear belleza.
        </p>
       <div className="reveal" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-fill" onClick={() => window.open('https://cookie-horn-13079715.figma.site//', '_blank')}>
            Ver prototipo en Figma
          </button>
          <button className="btn-ghost" onClick={() => window.open('https://wa.me/573233174441', '_blank')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.858L.057 23.203a.75.75 0 00.923.923l5.345-1.475A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.695-.5-5.243-1.375l-.376-.217-3.907 1.078 1.078-3.907-.217-.376A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            Contáctanos
          </button>
          <button className="btn-ghost" onClick={() => window.open('https://github.com/tiburoncin00/entreManosLP', '_blank')}>
            Ver en GitHub
          </button>
        </div>
      </div>
    </section>
  )
}