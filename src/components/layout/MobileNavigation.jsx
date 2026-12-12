import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import styles from './MobileNavigation.module.css'

export default function MobileNavigation({ id, open, items, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (previous && typeof previous.focus === 'function') {
        // Focus restored by parent via toggleRef; keep body unlock clean
      }
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div
        id={id}
        className={`${styles.drawer} ${styles.open}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className={styles.top}>
          <Logo compact />
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className={styles.nav} aria-label="Mobile primary">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={onClose}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button to="/reservations" variant="primary" className={styles.cta} onClick={onClose}>
          Reserve a Table
        </Button>
      </div>
    </>
  )
}
