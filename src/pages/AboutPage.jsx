import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import LimeMascot from '../components/brand/LimeMascot'
import { siteImages } from '../data/images'
import { restaurant } from '../data/restaurant'
import useSectionScroll from '../hooks/useSectionScroll'
import styles from './AboutPage.module.css'

const FAQ = [
  {
    question: 'Do I need a reservation?',
    answer:
      'Reservations are recommended for dinner, especially Thu–Sat. Walk-ins are welcome in the dining room and bar when tables are open. After Dark lounge seating can fill quickly on weekends.',
  },
  {
    question: 'Can I book for a large group?',
    answer: `Online booking supports 1–${restaurant.maxOnlineGuests} guests. Larger parties and buyouts are treated as private events in this demo. No real inquiries are processed through the site.`,
  },
  {
    question: 'What about dietary requirements?',
    answer:
      'Vegetarian and vegan options are on the menu, with tags and filters to find them fast. Add special requests when you book. Allergen notes here are illustrative for this educational demo.',
  },
  {
    question: 'What is After Dark?',
    answer: (
      <p>
        Our late-night lounge program with recurring DJ sessions and late bites after dinner
        service. See the{' '}
        <Link to="/after-dark">After Dark</Link> page for the current lineup.
      </p>
    ),
  },
  {
    question: 'Is there a dress code?',
    answer: 'Come as you are. Stylish casual fits the room. No formal dress code.',
  },
  {
    question: 'Is the restaurant accessible?',
    answer: restaurant.accessibility,
  },
  {
    question: 'Can I change my reservation?',
    answer:
      'In this demo, start a new reservation. A real restaurant would provide manage-booking links by email.',
  },
]

export default function AboutPage() {
  useSectionScroll()

  useEffect(() => {
    document.title = 'About Us · Loud Lime'
  }, [])

  return (
    <div className={`page ${styles.page}`}>
      <section className={`container ${styles.story}`} aria-labelledby="story-title">
        <div className={styles.storyCopy}>
          <h1 id="story-title" className="neon-flicker">
            We were never good at being quiet.
          </h1>
          <p>
            Loud Lime grew out of Mediterranean family recipes that refused to stay polite: citrus
            forward, herb bright, meant to be shared. In Chicago&apos;s West Loop, that table
            turned into a dinner room that treats weeknights like occasions and keeps the energy
            moving long after the last main course.
          </p>
          <p>
            Mario runs the kitchen with the same stubborn standards he grew up with: nothing leaves
            the pass unless it makes noise on the tongue. Adrian shapes the floor and the late
            night, building a room where dinner slides into After Dark without losing the food.
            Warehouse bones, loud music, and plates built for the long haul.
          </p>
          <p>
            The cooking stays produce forward and citrus sharp: bold char, fresh herbs, and
            shareable plates sturdy enough for last call. When the lights drop, house sets and
            guest DJs take over, late bites keep coming, and the good kind of chaos takes the
            room.
          </p>
        </div>
        <div className={styles.storyMedia}>
          <img
            src={siteImages.founders}
            alt="Shared plates on a restaurant table under warm lighting"
            width={1200}
            height={800}
            loading="eager"
          />
        </div>
      </section>

      <div className={`container ${styles.band}`}>
        <img
          src={siteImages.kitchen}
          alt="Restaurant kitchen with stainless steel surfaces and cooks at work"
          width={1200}
          height={800}
          loading="lazy"
        />
      </div>

      <section
        id="visit"
        className={`container ${styles.visit}`}
        aria-labelledby="visit-title"
      >
        <h2 id="visit-title" className="neon-flicker">
          Find the noise.
        </h2>
        <div className={styles.visitGrid}>
          <div className={styles.visitLocation}>
            <p className={styles.mono}>
              {restaurant.neighborhood}
              <br />
              {restaurant.city}, {restaurant.state}
            </p>
            <p className={styles.visitNote}>
              A fictional West Loop / Fulton Market setting for the Loud Lime demo.
            </p>
            <figure className={styles.photo}>
              <img
                src={siteImages.chicagoNight}
                alt="Chicago city skyline at night, West Loop / Fulton Market area atmosphere"
                width={1400}
                height={933}
                loading="lazy"
              />
            </figure>
          </div>

          <div className={styles.visitDetails}>
            <div>
              <h3 className={styles.sub}>Dinner</h3>
              <ul className={styles.hours}>
                {restaurant.hours.dinner.map((row) => (
                  <li key={row.days}>
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.sub}>After Dark</h3>
              <ul className={styles.hours}>
                {restaurant.hours.afterDark.map((row) => (
                  <li key={row.days}>
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.practical}>
              <h3 className={styles.sub}>Getting here</h3>
              <p>{restaurant.transit}</p>
              <p>{restaurant.parking}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className={`container ${styles.faq}`} aria-labelledby="faq-title">
        <h2 id="faq-title">FAQ</h2>
        <Accordion items={FAQ} />
      </section>

      <section className={`container ${styles.cta}`} aria-labelledby="cta-title">
        <LimeMascot
          variant="full"
          className={styles.mascot}
          decorative={false}
          alt="Loud Lime screaming lime mascot"
        />
        <div className={styles.ctaCopy}>
          <h2 id="cta-title" className="neon-flicker">
            See you tonight.
          </h2>
          <Button to="/reservations" variant="primary">
            Reserve a Table
          </Button>
        </div>
      </section>
    </div>
  )
}
