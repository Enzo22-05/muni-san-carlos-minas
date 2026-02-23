import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLandmark, faMapMarkerAlt, faPhone, faEnvelope, faClock, faWifi
} from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faTwitter, faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.topContainer}>
          <div>
            <p className={styles.topLabel}>Seguinos en redes sociales</p>
            <div className={styles.socialIcons}>
              {[faFacebookF, faTwitter, faYoutube, faInstagram].map((icon, i) => (
                <a key={i} href="#"><FontAwesomeIcon icon={icon} /></a>
              ))}
            </div>
          </div>
          <div>
            <p className={styles.topLabel}><FontAwesomeIcon icon={faPhone} /> Línea 144</p>
            <span className={styles.topSub}>Violencia de Género — Atención gratuita las 24hs</span>
          </div>
          <div>
            <p className={styles.topLabel}><FontAwesomeIcon icon={faWifi} /> Punto Digital Municipal</p>
            <span className={styles.topSub}>Conectividad gratuita para todos los vecinos</span>
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.mainContainer}>
          <div className={styles.col}>
            <div className={styles.logo}>
              <FontAwesomeIcon icon={faLandmark} className={styles.logoIcon} />
              <div>
                <strong>Municipalidad</strong>
                <span>San Carlos Minas</span>
              </div>
            </div>
            <span className={styles.tagline}>¡Un lugar distinto!</span>
          </div>

          <div className={styles.col}>
            <h4>Navegación</h4>
            <ul>
              {['Inicio', 'San Carlos Minas', 'Gobierno', 'Turismo', 'Noticias'].map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Servicios</h4>
            <ul>
              {['Pago de Tasas Online', 'Trámites Municipales', 'Centro de Salud', 'Talleres Municipales', 'Deportes'].map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Contacto</h4>
            <ul className={styles.contactList}>
              <li><FontAwesomeIcon icon={faMapMarkerAlt} /> San Carlos Minas, Córdoba</li>
              <li><FontAwesomeIcon icon={faPhone} /> (03544) XXX-XXX</li>
              <li><FontAwesomeIcon icon={faEnvelope} /> info@sancarlominas.gob.ar</li>
              <li><FontAwesomeIcon icon={faClock} /> Lun a Vie: 7:00 - 14:00hs</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomContainer}>
          <span>&copy; 2026 Municipalidad de San Carlos Minas — Todos los derechos reservados</span>
          <a href="#">Términos y Condiciones</a>
        </div>
      </div>
    </footer>
  )
}
