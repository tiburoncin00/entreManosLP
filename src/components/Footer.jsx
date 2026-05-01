{/*Footer con el nombre del proyecto, autores y un correo de contacto.*/} 
export default function Footer() {
  return (
    <footer style={{
      background: 'var(--dark)', padding: '2.5rem 4rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(123,63,110,0.15)'
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--rose-pale)', letterSpacing: '0.04em' }}>
        Entre Manos
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: 'rgba(253,244,249,0.25)', letterSpacing: '0.12em' }}>
         ©Alma - 2026
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: 'rgba(253,244,249,0.25)', letterSpacing: '0.12em' }}>
        alma@gmail.com
      </div>
    </footer>
  )
}