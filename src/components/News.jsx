import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import styles from './News.module.css'

const newsItems = [
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=70',
    date: '20 de febrero, 2026',
    title: 'Apertura de inscripciones para talleres municipales 2026',
    excerpt: 'Se abrieron las inscripciones para los talleres de verano que ofrece la municipalidad de forma gratuita para todos los vecinos.',
  },
  {
    image: 'https://images.unsplash.com/photo-1530099486328-e021101a494a?w=400&q=70',
    date: '15 de febrero, 2026',
    title: 'Obra de pavimentación en calle San Martín avanza con éxito',
    excerpt: 'Los trabajos de mejoramiento vial continúan según cronograma, beneficiando a numerosos vecinos del centro.',
  },
  {
    image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&q=70',
    date: '10 de febrero, 2026',
    title: 'Festival de la Tradición Serrana: éxito rotundo',
    excerpt: 'El evento congregó a miles de visitantes de toda la provincia que disfrutaron de música, gastronomía y artesanías locales.',
  },
  {
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400&q=70',
    date: '5 de febrero, 2026',
    title: 'Nuevo equipo para el Centro de Salud Municipal',
    excerpt: 'Se incorporó equipamiento moderno al centro de salud para mejorar la atención a los vecinos de San Carlos Minas.',
  },
  {
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&q=70',
    date: '1 de febrero, 2026',
    title: 'Campaña de reforestación en las sierras',
    excerpt: 'Voluntarios y funcionarios participaron en la plantación de árboles nativos en las laderas cercanas al pueblo.',
  },
  {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=70',
    date: '28 de enero, 2026',
    title: 'HCD: aprobación del presupuesto 2026',
    excerpt: 'El Honorable Concejo Deliberante aprobó el presupuesto municipal para el corriente año con amplio respaldo.',
  },
]

export default function News() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Últimas Noticias</h2>
        <div className={styles.grid}>
          {newsItems.map((item, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.img} style={{ backgroundImage: `url('${item.image}')` }} />
              <div className={styles.body}>
                <span className={styles.date}>
                  <FontAwesomeIcon icon={faCalendar} /> {item.date}
                </span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <a href="#" className={styles.link}>
                  Leer más <FontAwesomeIcon icon={faArrowRight} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.more}>
          <a href="#" className={styles.btnMore}>
            Ver todas las noticias <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </div>
    </section>
  )
}
