import { useEffect } from 'react'
import Accordion from '../components/ui/Accordion'
import Button from '../components/ui/Button'
import { restaurant } from '../data/restaurant'
import styles from './ContactPage.module.css'

const FAQ = [
  {
    question: 'Do I need a reservation?',
    answer:
      'Reservations are recommended for dinner, especially Thu–Sat. Walk-ins are welcome when we have space.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer:
      'Yes for the dining room and bar when tables are open. After Dark lounge seating can fill quickly on weekends.',
  },
  {
    question: 'Can I book for more than 10 guests?',
    answer:
      'Online booking supports 1–10 guests. Larger parties should use our private event inquiry details on this page (demo contact only).',
  },
  {
    question: 'Do you have vegetarian and vegan options?',
    answer:
      'Yes — look for dietary tags on the menu. Filters on the Menu page make them easy to find.',
  },
  {
    question: 'Can I communicate dietary requirements?',
    answer:
      'Use the special requests field when booking. Menu allergen notes are illustrative for this educational demo.',
  },
  {
    question: 'What is After Dark?',
    answer:
      'Our late-night lounge program with recurring DJ sessions and late bites after dinner service.',
  },
  {
    question: 'Is there a dress code?',
    answer:
      'Come as you are — stylish casual fits the room. No formal dress code.',
  },
  {
    question: 'Is the restaurant accessible?',
    answer: restaurant.accessibility,
  },
  {
    question: 'Can I book a private event?',
    answer:
      'Yes for fictional demo purposes. Email hello@loudlime.demo — this address does not receive real messages.',
  },
  {
    question: 'Can I change my reservation?',
    answer:
      'In this demo, start a new reservation. A real restaurant would provide manage-booking links by email.',
  },
]

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Visit Us · Loud Lime'
  }, [])

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <p className="eyebrow">Visit Us</p>
        <h1>Find the noise.</h1>
        <p className="lede">
          A fictional West Loop / Fulton Market destination. Hours, transit notes, and FAQs for the
          Loud Lime demo experience.
        </p>
      </div>

      <div className={`container ${styles.grid}`}>
        <section aria-labelledby="location-title">
          <h2 id="location-title">Location</h2>
          <p className={styles.mono}>
            {restaurant.neighborhood}
            <br />
            {restaurant.city}, {restaurant.state}
          </p>
          <p className={styles.note}>{restaurant.locationNote}</p>
          <div className={styles.map} role="img" aria-label="Illustrative stylized map of Chicago West Loop area">
            <svg viewBox="0 0 400 260" aria-hidden="true">
              <rect width="400" height="260" fill="#151915" />
              <g stroke="#343B34" strokeWidth="1">
                <path d="M0 80 H400 M0 140 H400 M0 200 H400 M80 0 V260 M160 0 V260 M240 0 V260 M320 0 V260" />
              </g>
              <rect x="150" y="110" width="90" height="50" fill="#C6FF00" />
              <text x="160" y="140" fill="#090B09" fontFamily="Space Mono, monospace" fontSize="12">
                LOUD LIME
              </text>
              <text x="24" y="36" fill="#A0A89E" fontFamily="Space Mono, monospace" fontSize="11">
                ILLUSTRATIVE · NOT A REAL PIN
              </text>
            </svg>
          </div>
        </section>

        <section aria-labelledby="hours-title">
          <h2 id="hours-title">Hours</h2>
          <h3 className={styles.sub}>Dinner</h3>
          <ul className={styles.hours}>
            {restaurant.hours.dinner.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
          <h3 className={styles.sub}>After Dark</h3>
          <ul className={styles.hours}>
            {restaurant.hours.afterDark.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={`container ${styles.info}`}>
        <section>
          <h2>Getting here</h2>
          <p>{restaurant.transit}</p>
          <p>{restaurant.parking}</p>
        </section>
        <section>
          <h2>Accessibility</h2>
          <p>{restaurant.accessibility}</p>
        </section>
        <section>
          <h2>Private events</h2>
          <p>
            Groups larger than {restaurant.maxOnlineGuests} or full buyouts: {restaurant.email} /
            {restaurant.phone}. Demo contact only — messages are not delivered.
          </p>
        </section>
      </div>

      <div className={`container ${styles.faq}`}>
        <h2>FAQ</h2>
        <Accordion items={FAQ} />
      </div>

      <div className={`container ${styles.cta}`}>
        <Button to="/reservations" variant="primary">
          Reserve a Table
        </Button>
      </div>
    </div>
  )
}
