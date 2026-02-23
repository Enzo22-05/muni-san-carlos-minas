import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faChevronDown } from '@fortawesome/free-solid-svg-icons'
import styles from './Navbar.module.css'

const menuItems = [
  { label: 'Inicio', href: '#' },
  {
    label: 'San Carlos Minas', href: '#',
    children: ['El Pueblo', 'Historia', 'Naturaleza y Geografía', 'Fotos']
  },
  {
    label: 'Gobierno', href: '#',
    children: ['Intendente', 'Equipo de Gobierno', 'Objetivos']
  },
  {
    label: 'Turismo', href: '#',
    children: ['Atracciones', 'Alojamiento', 'Gastronomía', 'Eventos', 'Cómo llegar']
  },
  {
    label: 'Salud', href: '#',
    children: ['Centro de Salud', 'Servicios', 'Turnos']
  },
  { label: 'Talleres', href: '#' },
  { label: 'Deportes', href: '#' },
  {
    label: 'HCD', href: '#',
    children: ['Concejales', 'Ordenanzas', 'Resoluciones', 'Sesiones']
  },
  { label: 'Noticias', href: '#' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const toggleDropdown = (label) => {
    setOpenDropdown(prev => prev === label ? null : label)
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <button className={styles.toggle} onClick={() => setMenuOpen(o => !o)}>
          <FontAwesomeIcon icon={faBars} /> Menú
        </button>
        <ul className={`${styles.menu} ${menuOpen ? styles.open : ''}`}>
          {menuItems.map(item => (
            <li
              key={item.label}
              className={item.children ? styles.hasDropdown : ''}
            >
              <a
                href={item.href}
                onClick={item.children ? (e) => { e.preventDefault(); toggleDropdown(item.label) } : undefined}
              >
                {item.label}
                {item.children && <FontAwesomeIcon icon={faChevronDown} className={styles.chevron} />}
              </a>
              {item.children && (
                <ul className={`${styles.dropdown} ${openDropdown === item.label ? styles.dropdownOpen : ''}`}>
                  {item.children.map(child => (
                    <li key={child}><a href="#">{child}</a></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
