import { ChevronDown } from 'lucide-react'
import Button from '../ui/Button'
import LimeMascot from '../brand/LimeMascot'
import { siteImages } from '../../data/images'
import { restaurant } from '../../data/restaurant'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.media}>
        <img
          src={siteImages.hero}
          alt="Dimly lit restaurant bar with bottles and warm ambient light"
          width={1600}
          height={1200}
          fetchPriority="high"
          className={styles.image}
        />
        <div className={styles.overlay} aria-hidden="true" />
      </div>

      <div className={`container-wide ${styles.content}`}>
        <div className={`${styles.copy} anim-stagger`}>
          <p className={styles.location}>
            <span className={styles.dot} aria-hidden="true" />
            {restaurant.neighborhood} · Chicago
          </p>
          <p className={`${styles.brand} neon-flicker`} id="hero-heading">
            LOUD LIME
          </p>
          <p className={styles.tagline}>{restaurant.tagline}</p>
          <p className={styles.support}>
            Mediterranean street food, citrus-forward plates, and a lounge that gets louder after
            dark.
          </p>
          <div className={styles.actions}>
            <Button to="/reservations" variant="primary">
              Reserve a Table
            </Button>
            <Button to="/menu" variant="secondary">
              Explore the Menu
            </Button>
          </div>
          <p className={styles.annotation}>Fig. 01 — good taste, bad volume</p>
        </div>

        <div className={styles.mascotWrap}>
          <LimeMascot variant="full" className={styles.mascot} wiggle decorative={false} alt="Screaming lime mascot for Loud Lime" />
          <p className={styles.sticker} aria-hidden="true">
            Stay out.<br />Eat loud.
          </p>
        </div>
      </div>

      <a href="#featured" className={styles.scroll} aria-label="Scroll to featured dishes">
        <ChevronDown size={22} aria-hidden="true" />
        <span>Scroll</span>
      </a>
    </section>
  )
}
