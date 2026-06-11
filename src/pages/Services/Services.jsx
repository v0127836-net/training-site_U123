import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import Button    from '../../ui/Button/Button'
import { services } from '../../data/index'
import styles from './Services.module.css'

export default function Services() {
  return (
    <>
      {/* Heading */}
      <section className={styles.headSection}>
        <div className="container">
          <motion.h1
            className={styles.heading}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Предоставляем весь перечень услуг,<br />
            необходимый для достижения<br />
            максимальной конверсии
          </motion.h1>
        </div>
      </section>

      {/* Services list */}
      <section className={styles.listSection}>
        <div className="container">
          <div className={styles.list}>
            {services.slice(0, 4).map((s, i) => (
              <motion.div
                key={s.id}
                className={styles.item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Link to={`/services/${s.id}`} className={styles.row}>
                  <span className={styles.name}>{s.title}</span>
                  <p className={styles.desc}>{s.short}</p>
                  <span className={styles.arrowBtn}>
                    <FiArrowRight size={18} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <motion.div
            className={styles.ctaBox}
            initial={{ opacity: 0, y: 40 }}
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
