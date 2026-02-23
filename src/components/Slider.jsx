import { useState, useEffect, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import styles from './Slider.module.css'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80',
    title: 'Bienvenidos a San Carlos Minas',
    subtitle: 'Un lugar distinto en el corazón de las Sierras de Córdoba',
    cta: 'Conocer más',
  },
  {
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=80',
    title: 'Naturaleza Única',
    subtitle: 'Sierras, ríos y paisajes que enamoran en cada estación del año',
    cta: 'Ver Turismo',
  },
  {
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1400&q=80',
    title: 'Gobierno Comprometido',
    subtitle: 'Trabajando cada día por el bienestar de nuestra comunidad',
    cta: 'Ver Gobierno',
  },
  {
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400&q=80',
    title: 'Cultura y Tradición',
    subtitle: 'Festivales, eventos y actividades para toda la familia durante el año',
    cta: 'Ver Eventos',
  },
]

export default function Slider() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index) => {
    setCurrent((index + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 5000)
    return () => clearInterval(timer)
  }, [current, goTo])

  return (
    <section className={styles.hero}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === current ? styles.active : ''}`}
          style={{ backgroundImage: `url('${slide.image}')` }}
        >
          <div className={styles.overlay} />
          <div className={styles.content}>
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
            <a href="#" className={styles.cta}>{slide.cta}</a>
          </div>
        </div>
      ))}
      <button className={`${styles.btn} ${styles.prev}`} onClick={() => goTo(current - 1)}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button className={`${styles.btn} ${styles.next}`} onClick={() => goTo(current + 1)}>
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  )
}
