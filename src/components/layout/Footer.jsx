import { Link } from 'react-router-dom'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import { restaurant } from '../../data/restaurant'
import { NAV_ITEMS } from './navItems'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>
            GOOD FOOD.
            <br />
            BAD VOLUME.
          </p>
          <p className={styles.meta}>
            {restaurant.neighborhood}, {restaurant.city}
          </p>
          <Button to="/reservations" variant="primary">
            Reserve a Table
          </Button>
        </div>

        <div>
          <h2 className={styles.heading}>Navigate</h2>
          <ul className={styles.list}>
            {NAV_ITEMS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Hours</h2>
          <ul className={styles.list}>
            {restaurant.hours.dinner.map((row) => (
              <li key={row.days} className={styles.hours}>
                <span>{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <p className={styles.meta}>{restaurant.phone}</p>
          <p className={styles.meta}>{restaurant.email}</p>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>{restaurant.demoDisclaimer}</p>
        <p>
          © {new Date().getFullYear()} Loud Lime demo ·{' '}
          <Link to="/about?section=visit">Opening Hours</Link> ·{' '}
          <Link to="/about?section=visit">Visit Us</Link> ·{' '}
          <Link to="/about?section=faq">FAQs</Link> ·{' '}
          <a href="https://github.com/Adelina805/little-lemon/blob/main/ASSET_CREDITS.md">
            Asset credits
          </a>
        </p>
      </div>
    </footer>
  )
}
