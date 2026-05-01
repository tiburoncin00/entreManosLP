'use client'
import { useEffect } from 'react'


{/* Este componente no renderiza nada, solo se encarga de observar los elementos con clase 'reveal' y agregarles la clase 'visible' cuando entran al viewport, para activar las animaciones CSS.  */}
export default function RevealObserver() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      })
    }, { threshold: 0.08 })
    reveals.forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  return null
}