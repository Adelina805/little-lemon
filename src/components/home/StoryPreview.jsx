import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { siteImages } from '../../data/images'
import styles from './StoryPreview.module.css'

export default function StoryPreview() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="story-preview-title">
      <div className={`container-wide ${styles.grid}`}>
        <div className={styles.media}>
          <img
            src={siteImages.interior}
            alt="Warm restaurant dining room with low lighting and set tables"
            width={1200}
            height={800}
            loading="lazy"
          />
          <p className={styles.caption} aria-hidden="true">
            West Loop energy · Mediterranean roots
          </p>
        </div>
        <div>
          <SectionHeading
            number="02 / Intro"
            title="A little louder after dark."
            description="We're Loud Lime. A Chicago kitchen with Mediterranean roots, a citrus obsession, and absolutely no interest in keeping the volume down. Come hungry, stay late, and leave with something worth talking about."
          />
          <h2 id="story-preview-title" className="sr-only">
            A little louder after dark
          </h2>
          <Button to="/about" variant="secondary">
            Our Story
          </Button>
        </div>
      </div>
    </section>
  )
}
