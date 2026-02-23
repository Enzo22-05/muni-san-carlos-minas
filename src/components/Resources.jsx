import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGavel, faMobileAlt, faRadio, faUserTie } from '@fortawesome/free-solid-svg-icons'
import styles from './Resources.module.css'

const items = [
  { icon: faGavel, label: 'Portal HCD' },
  { icon: faMobileAlt, label: 'App Municipal' },
  { icon: faRadio, label: 'Radio Local' },
  { icon: faUserTie, label: 'Portal Empleados' },
]

export default function Resources() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {items.map(item => (
            <a href="#" key={item.label} className={styles.card}>
              <FontAwesomeIcon icon={item.icon} className={styles.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
