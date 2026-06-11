import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiLayers, FiSliders, FiCode, FiTrendingUp, FiMonitor } from 'react-icons/fi'
import Button from '../../ui/Button/Button'
import Stats        from '../../components/Stats/Stats'
import { team, principles, testimonials, faqItems } from '../../data/index'
import teamImg  from '../../image/img2.jpg'
import memberImg3 from '../../image/img3.jpg'
import memberImg4 from '../../image/img4.jpg'
import memberImg5 from '../../image/img5.jpg'
import memberImg6 from '../../image/img6.jpg'

const MEMBER_PHOTOS = [memberImg3, memberImg4, memberImg5, memberImg6, memberImg3]
import styles from './About.module.css'

function ReviewFaqSection({ testimonials, faqItems, styles }) {
  const [tIdx, setTIdx] = useState(0)
  const [fIdx, setFIdx] = useState(0)
  const t = testimonials[tIdx]
  const f = faqItems[fIdx]

  return (
    <section className={styles.reviewFaq}>
      <div className="container">
        <div className={styles.reviewFaqGrid}>

          {/* Left: testimonials */}
          <div>
            <h2 className={styles.rfTitle}>О нас говорят</h2>
            <div className={styles.reviewCard}>
              <p className={styles.reviewQuote}>{t.quote}</p>
              <div className={styles.reviewBottom}>
                <div className={styles.reviewAuthor}>
                  <img src={t.avatar} alt={t.author} className={styles.reviewAvatar} />
                  <div>
                    <p className={styles.reviewName}>{t.author}</p>
                    <p className={styles.reviewRole}>{t.role}</p>
                  </div>
                </div>
                <div className={styles.reviewNav}>
                  <button className={styles.rfArrow} onClick={() => setTIdx((tIdx - 1 + testimonials.length) % testimonials.length)}>‹</button>
                  <button className={styles.rfArrow} onClick={() => setTIdx((tIdx + 1) % testimonials.length)}>›</button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: FAQ */}
          <div>
            <h2 className={styles.rfTitle}>У нас спрашивают</h2>
            <div className={styles.faqCard}>
              <h4 className={styles.faqQ}>{f.q}</h4>
              <p className={styles.faqA}>{f.a}</p>
              <div className={styles.faqDots}>
                {faqItems.map((_, i) => (
                  <button
                    key={i}
                    className={[styles.faqDot, i === fIdx ? styles.faqDotActive : ''].join(' ')}
                    onClick={() => setFIdx(i)}
                  />
                ))}
              </div>
              <p className={styles.faqPhone}>
                Будем рады ответить на любые ваши вопросы<br />
                по телефону: <strong>+996 554 201 506</strong>
              </p>
              <div className={styles.faqCta}>
                <Button variant="primary" size="md" to="/contact" className={styles.faqBtn}>
                  Заполнить заявку
                </Button>
                <span className={styles.faqCtaNote}>Это займёт не более 3 минут</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      {/* Header */}
      <section className={styles.header}>
        <div className="container">
          <div className={styles.headerGrid}>

            {/* Left: heading + text */}
            <div className={styles.headerLeft}>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <span className={styles.pink}>Создание веб-приложений</span>
                {' '}— наша страсть, ваш успех
              </motion.h1>
              <motion.div
                className={styles.headerTexts}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className={styles.headerText}>
                  Мы — команда дизайнеров и инженеров. Предоставляем инновационные
                  и выдающиеся цифровые решения, способствующие росту и успеху наших клиентов.
                </p>
                <p className={styles.headerText}>
                  Наша цель — не просто разрабатывать веб-приложения, а создавать уникальные
                  цифровые продукты, которые изменяют мир и делают его более доступным
                  и эффективным для всех.
                </p>
              </motion.div>
            </div>

            {/* Right: photo */}
            <motion.div
              className={styles.headerRight}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
            >
              <div className={styles.photoWrap}>
                <img src={teamImg} alt="Команда u!" className={styles.photo} />
                <div className={styles.photoAccent} />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Principles */}
      <section className={styles.principles}>
        <div className="container">
          <motion.h2
            className={styles.principlesTitle}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Принципы, которые делают нас лучшими
          </motion.h2>

          <div className={styles.principlesList}>
            {principles.map((p, i) => (
              <motion.div
                key={p.num}
                className={styles.principleRow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <span className={styles.principleNum}>{p.num}</span>
                <h4 className={styles.principleItem}>{p.title}</h4>
                <p className={styles.principleDesc}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection}>
        <div className="container">
          <motion.h2
            className={styles.teamTitle}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Для достижения ваших целей<br />мы собрали команду профессионалов
          </motion.h2>

          <div className={styles.teamRow}>
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                className={styles.memberCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className={styles.memberAvatar}>
                  <img src={MEMBER_PHOTOS[i]} alt={member.name} loading="lazy" />
                </div>
                <p className={styles.memberName}>{member.name}</p>
                <span className={styles.memberRole}>{member.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className={styles.offers}>
        <div className="container">
          <div className={styles.offersBox}>
          <motion.h2
            className={styles.offersTitle}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Что мы предлагаем?
          </motion.h2>
          <div className={styles.offersGrid}>
            {[
              { icon: FiSearch,     label: 'Исследование и аналитика' },
              { icon: FiLayers,     label: 'Проектирование и тестирование сайтов' },
              { icon: FiSliders,    label: 'Адаптивный дизайн под любые устройства' },
              { icon: FiCode,       label: 'Дальнейшая разработка и надзор' },
              { icon: FiTrendingUp, label: 'Поддержка и развитие проектов после запуска' },
              { icon: FiMonitor,    label: 'Обеспечение SEO-оптимизации' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={styles.offerItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <item.icon size={40} className={styles.offerIcon} />
                <p className={styles.offerLabel}>{item.label}</p>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className={styles.history}>
        <div className="container">
          <motion.h2
            className={styles.historyTitle}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Развитие в каждой главе: история<br />нашей компании
          </motion.h2>
          <div className={styles.historyGrid}>
            {[
              { year: '2016', title: 'Веб-студия U!', desc: '2016 — год основания компании. Наш путь был испытан трудностями, но результативен: мы сформировали бренд, предоставляющий выдающиеся программные услуги.' },
              { year: '2017', title: 'Путешествие началось', desc: 'К нам присоединились первые клиенты, которые положили начало нашему пути. Многие из них остаются с нами и по сей день.' },
              { year: '2018', title: 'От микро до малого', desc: 'Наша команда U-SkillZ выросла до 7 талантливых веб-дизайнеров и разработчиков, превратив нас из микрокомпании в небольшую фирму.' },
              { year: '2019', title: 'Взрывной и продуктивный', desc: 'Полны энергии и вдохновения! Новые веб-проекты и надёжные партнёры!' },
              { year: '2020', title: 'Пандемия и локдаун', desc: 'Были моменты, когда нам было действительно сложно, но именно 2020 год сделал нас ещё сильнее и лучше!' },
              { year: '2021', title: 'Релокейт', desc: 'В середине этого года мы открыли новый офис и теперь мы можем с уверенностью сказать, что успешно освоили новый рынок и интегрировались в работу.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={styles.historyCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <span className={styles.historyAccent} />
                <h4 className={styles.historyCardTitle}>
                  {item.year} — {item.title}
                </h4>
                <p className={styles.historyCardDesc}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews + FAQ */}
      <ReviewFaqSection testimonials={testimonials} faqItems={faqItems} styles={styles} />

    </>
  )
}
