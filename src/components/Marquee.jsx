export default function Marquee() {
  const items = [
    'Agendamiento inteligente', 'Abono del 50%', 'Lista de espera',
    'Notificaciones automáticas', 'Control de horarios', 'Reportes en tiempo real',
  ]

{/* Componente de marquee que muestra las características principales del producto en un carrusel horizontal continuo. */}

  return (
    <div style={{ overflow: 'hidden', background: 'var(--rose)', padding: '0.85rem 0', borderTop: '1px solid rgba(196,127,181,0.3)' }}>
      <div style={{ display: 'flex', animation: 'marquee 18s linear infinite', width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ fontFamily: 'var(--serif)', fontSize: '1rem', fontWeight: 700, fontStyle: 'italic', color: 'var(--cream)', padding: '0 2.5rem', whiteSpace: 'nowrap', opacity: 0.9 }}>
            {item}
            <span style={{ color: 'var(--gold)', fontStyle: 'normal', marginLeft: '2.5rem' }}>·</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
    </div>
  )
}