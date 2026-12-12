import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag } from 'lucide-react'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import MobileNavigation from './MobileNavigation'
import { useCart } from '../../context/CartContext'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/after-dark', label: 'After Dark' },
  { to: '/about', label: 'Our Story' },
  { to: '/visit', label: 'Visit Us' },
  { to: '/order', label: 'Order Online' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef(null)
  const { count, openCart } = useCart()
  const location = useLocation()
  const navId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <Logo />
          <nav className={styles.nav} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? styles.active : undefined)}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : undefined,
                  borderBottomColor: isActive ? 'var(--accent)' : undefined,
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cartBtn}
              onClick={openCart}
              aria-label={`Open cart, ${count} items`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {count > 0 ? <span className={styles.badge}>{count}</span> : null}
            </button>
            <Button to="/reservations" className={styles.reserveDesktop} variant="primary">
              Reserve a Table
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className={styles.menuToggle}
              aria-expanded={mobileOpen}
              aria-controls={navId}
              onClick={() => setMobileOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavigation
        id={navId}
        open={mobileOpen}
        items={NAV_ITEMS}
        onClose={() => {
          setMobileOpen(false)
          toggleRef.current?.focus()
        }}
      />
    </>
  )
}
