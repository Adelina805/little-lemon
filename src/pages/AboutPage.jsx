import { useEffect } from 'react'
import LimeMascot from '../components/brand/LimeMascot'
import { siteImages } from '../data/images'
import { restaurant } from '../data/restaurant'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'Our Story · Loud Lime'
  }, [])

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <p className="eyebrow">Our Story</p>
        <h1 className="neon-flicker">We were never good at being quiet.</h1>
        <p className="lede">
          Loud Lime started as a family table of Mediterranean recipes and grew into a Chicago
          restaurant that refuses to separate dinner from nightlife.
        </p>
      </div>

      <div className={`container-wide ${styles.band}`}>
        <img
          src={siteImages.founders}
          alt="Shared plates on a restaurant table under warm lighting"
          width={1200}
          height={800}
          loading="eager"
        />
      </div>

      <div className={`container ${styles.story}`}>
        <p>
          Mario and Adrian built Loud Lime around what they already loved: citrus-bright Mediterranean
          cooking, warehouse rooms that feel alive, and music loud enough to make a weeknight feel like
          an occasion. The kitchen keeps dinner service sharp. After dark, the room opens up — house
          sets, guest DJs, late bites, and the good kind of chaos.
        </p>
        <p>
          Everything on this site is fictional and educational. The founders, menu, and events are a
          creative reinterpretation of Little Lemon for the Meta Front-End Developer Capstone — not a
          real restaurant history.
        </p>
      </div>

      <section className={`container ${styles.founders}`} aria-labelledby="founders-title">
        <h2 id="founders-title">Founders</h2>
        <div className={styles.founderGrid}>
          {restaurant.founders.map((person) => (
            <article key={person.name}>
              <h3>{person.name}</h3>
              <p className={styles.role}>{person.role}</p>
              <p>{person.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`container-wide ${styles.split}`} aria-labelledby="philosophy-title">
        <div>
          <h2 id="philosophy-title">Culinary philosophy</h2>
          <p>
            Bold citrus, char, herbs, and shareable plates. We cook like the night might get longer —
            fresh enough for dinner, sturdy enough for last call.
          </p>
          <h3>Sourcing</h3>
          <p>
            Produce-forward, Mediterranean pantry staples, and Chicago market energy. Descriptions here
            are brand storytelling for a demo — not real supplier claims.
          </p>
        </div>
        <img
          src={siteImages.kitchen}
          alt="Restaurant kitchen with stainless steel surfaces and cooks at work"
          width={1200}
          height={800}
          loading="lazy"
        />
      </section>

      <section className={`container ${styles.mascotSection}`} aria-labelledby="mascot-title">
        <LimeMascot variant="full" className={styles.mascot} decorative={false} alt="Loud Lime screaming lime mascot" />
        <div>
          <h2 id="mascot-title">Meet the screamer</h2>
          <p>
            Our mascot is a screaming lime sticker with zero indoor voice — equal parts vintage skate
            graphic, punk flyer, and die-cut slap. You&apos;ll see it where it helps the brand land, not
            on every section of every page.
          </p>
        </div>
      </section>
    </div>
  )
}
