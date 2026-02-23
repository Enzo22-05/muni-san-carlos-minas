import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons'
import styles from './Intro.module.css'

export default function Intro() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.box}>
          <div className={styles.icon}>
            <FontAwesomeIcon icon={faMapMarkerAlt} />
          </div>
          <div className={styles.content}>
            <h2>Municipalidad de San Carlos Minas</h2>
            <p>
              San Carlos Minas es una localidad ubicada en el noroeste de la Provincia de Córdoba,
              en el departamento Minas. Rodeada de sierras y naturaleza exuberante, es un destino
              que combina historia, cultura y paisajes únicos.
            </p>
            <span className={styles.tagline}>¡Un lugar distinto!</span>
          </div>
        </div>
      </div>
    </section>
  )
}
