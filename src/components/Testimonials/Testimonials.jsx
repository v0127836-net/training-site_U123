import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { testimonials } from '../../data/index'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const [swiper, setSwiper] = useState(null)

  return (
    <section className={styles.section}>
      <div className="container">

        {/* Slider */}
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          loop
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          onSwiper={setSwiper}
          className={styles.swiper}
        >
          {testimonials.map(t => (
            <SwiperSlide key={t.id}>
              <div className={styles.card}>
                <blockquote className={styles.quote}>{t.quote}</blockquote>
                <div className={styles.bottom}>
                  <button className={styles.navBtn} onClick={() => swiper?.slidePrev()} aria-label="Назад">
                    <FiChevronLeft size={20} />
                  </button>
                  <div className={styles.person}>
                    <img src={t.avatar} alt={t.author} className={styles.avatar} loading="lazy" />
                    <p className={styles.authorName}>{t.author}</p>
                    <p className={styles.authorRole}>{t.role}</p>
                  </div>
                  <button className={styles.navBtn} onClick={() => swiper?.slideNext()} aria-label="Вперёд">
                    <FiChevronRight size={20} />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}
