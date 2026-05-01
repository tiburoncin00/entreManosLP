import './globals.css'

export const metadata = {
  title: 'Entre Manos — Sistema de Agendamiento',
  description: 'Plataforma de agendamiento inteligente para salones de estética',
  icons: {
    icon: '/EM.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}