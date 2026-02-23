import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLandmark, faSearch } from '@fortawesome/free-solid-svg-icons'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <FontAwesomeIcon icon={faLandmark} />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoMain}>Municipalidad</span>
            <span className={styles.logoSub}>San Carlos Minas</span>
          </div>
        </div>
        <form className={styles.searchForm} onSubmit={e => e.preventDefault()}>
          <input type="text" placeholder="Buscar en el sitio..." />
          <button type="submit">
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </form>
      </div>
    </header>
  )
}
