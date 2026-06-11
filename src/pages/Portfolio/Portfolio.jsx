import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import PortfolioCard from '../../ui/PortfolioCard/PortfolioCard'
import Testimonials from '../../components/Testimonials/Testimonials'
import Button from '../../ui/Button/Button'
import { portfolioItems } from '../../data/index'
import styles from './Portfolio.module.css'

const EXPERIENCE_ITEMS = [
  {
    id: 'e1',
    client: 'Texta',
    title: 'Мобильное приложение, генерирующее контент для блогов',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&auto=format',
    categoryLabel: 'Мобайл',
  },
  {
    id: 'e2',
    client: 'Генпрокуратура РФ',
    title: 'Веб-сайт для анализа статистики правоохранительных органов',
    image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&h=600&fit=crop&auto=format',
    categoryLabel: 'Разработка',
  },
]

const TOOLS = [
  {
    id: 'ps',
    label: 'Adobe Photoshop',
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
        <rect width="48" height="48" rx="8" fill="#2D2D2D"/>
        <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle"
          fontSize="15" fontWeight="700" fill="#9DA8B7" fontFamily="sans-serif">Ps</text>
      </svg>
    ),
  },
  {
    id: 'figma',
    label: 'Figma',
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
        <rect width="48" height="48" rx="8" fill="#2D2D2D"/>
        <circle cx="20" cy="18" r="5" fill="#9DA8B7"/>
        <circle cx="28" cy="18" r="5" fill="#9DA8B7"/>
        <circle cx="20" cy="28" r="5" fill="#9DA8B7"/>
        <circle cx="28" cy="28" r="5" fill="#9DA8B7"/>
      </svg>
    ),
  },
  {
    id: 'sketch',
    label: 'Sketch',
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
        <rect width="48" height="48" rx="8" fill="#2D2D2D"/>
        <polygon points="24,10 38,20 32,38 16,38 10,20" fill="none"
          stroke="#9DA8B7" strokeWidth="2" strokeLinejoin="round"/>
        <polygon points="24,10 38,20 24,38 10,20" fill="#9DA8B7" opacity="0.3"/>
      </svg>
    ),
  },
]

export default function Portfolio() {
  const items = portfolioItems.slice(0, 6)

  return (
    <>
    <section className={styles.page}>
      <div className="container">

        <motion.h1
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Дизайн
        </motion.h1>

        <div className={styles.list}>
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              className={styles.item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className={styles.row}>
                <span className={styles.num}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.desc}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools */}
        <motion.div
          className={styles.tools}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <h2 className={styles.toolsTitle}>Инструменты и технологии</h2>
          <div className={styles.toolsRow}>
            {TOOLS.map((tool, i) => (
              <motion.div
                key={tool.id}
                className={styles.toolItem}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                title={tool.label}
              >
                {tool.icon}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our experience */}
        <motion.div
          className={styles.experience}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.expHead}>
            <h2 className={styles.expTitle}>Наш опыт</h2>
            <Link to="/portfolio" className={styles.moreLink}>
              Больше проектов <FiArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.expGrid}>
            {EXPERIENCE_ITEMS.map((item, i) => (
              <PortfolioCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </motion.div>

      </div>
    </section>

    <Testimonials />

    <section className={styles.cta}>
      <div className="container">
        <motion.div
          className={styles.ctaBox}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.ctaTitle}>
            Расскажите<br />о вашем проекте
          </h2>
          <Button variant="primary" size="lg" to="/contact" className={styles.ctaBtn}>
            Заполнить заявку
          </Button>
        </motion.div>
      </div>
    </section>
    </>
  )
}
