import SectionHeading from '../ui/SectionHeading'
import { siteImages } from '../../data/images'
import styles from './DrinksSpotlight.module.css'

export default function DrinksSpotlight() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="drinks-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionHeading
            title="Freshly squeezed. Questionably loud."
            description="Signature cocktails and zero-proof pours built around citrus, herbs, and a little static in the glass."
          />
          <h2 id="drinks-title" className="sr-only">
            Freshly squeezed. Questionably loud.
          </h2>
          <ul className={styles.list}>
            <li>
              <strong>The Screamer</strong>
              <span>Gin · lime · chartreuse</span>
            </li>
            <li>
              <strong>Chicago Static</strong>
              <span>Mezcal · grapefruit · chili</span>
            </li>
            <li>
              <strong>Citrus Frequency</strong>
              <span>Zero-proof · lime · blossom</span>
            </li>
          </ul>
        </div>
        <div className={styles.media}>
          <img
            src={siteImages.cocktail}
            alt="Cocktail in a glass with citrus garnish and condensation"
            width={900}
            height={600}
            loading="lazy"
            className={styles.cocktail}
          />
          <img
            src={siteImages.drinkClose}
            alt="Close-up of a brightly colored drink with ice"
            width={900}
            height={546}
            loading="lazy"
            className={styles.offset}
          />
        </div>
      </div>
    </section>
  )
}
