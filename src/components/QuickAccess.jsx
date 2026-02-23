import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMountain, faFileInvoiceDollar, faClipboardList,
  faInfoCircle, faHeartbeat, faFutbol
} from '@fortawesome/free-solid-svg-icons'
import styles from './QuickAccess.module.css'

const items = [
  { icon: faMountain, label: 'Turismo' },
  { icon: faFileInvoiceDollar, label: 'Pago de Tasas' },
  { icon: faClipboardList, label: 'Trámites' },
  { icon: faInfoCircle, label: 'Info Útil' },
  { icon: faHeartbeat, label: 'Salud' },
  { icon: faFutbol, label: 'Deportes' },
]

export default function QuickAccess() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Accesos Rápidos</h2>
        <div className={styles.grid}>
          {items.map(item => (
            <a href="#" key={item.label} className={styles.card}>
              <div className={styles.iconWrap}>
                <FontAwesomeIcon icon={item.icon} />
              </div>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
