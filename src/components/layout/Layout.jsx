import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import Marquee from '../brand/Marquee'
import CartDrawer from '../cart/CartDrawer'
import DemoCheckoutModal from '../cart/DemoCheckoutModal'
import DemoOrderConfirm from '../cart/DemoOrderConfirm'
import MobileCartBar from './MobileCartBar'
import { useCart } from '../../context/CartContext'
import { BOTTOM_BAR_HIDDEN_PATHS } from './navItems'
import styles from './Layout.module.css'

function CartAnnouncer() {
  const { announcement } = useCart()
  return (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {announcement}
    </div>
  )
}

function BottomBarSpacer() {
  const { pathname } = useLocation()
  const { count } = useCart()
  const hidden = BOTTOM_BAR_HIDDEN_PATHS.some((path) => pathname.startsWith(path))

  // Cart bar needs mobile bottom space when items are present.
  // Desktop hides sticky bars via CSS, so the spacer is width-gated in the module.
  if (hidden || count === 0) return null

  return <div className={styles.bottomSpacer} aria-hidden="true" />
}

export default function Layout() {
  const location = useLocation()
  const { lastOrder } = useCart()

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (main) {
      main.focus({ preventScroll: true })
    }
    const section = new URLSearchParams(location.search).get('section')
    if (!section) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.search, lastOrder])

  useEffect(() => {
    const syncGlowTop = () => {
      const header = document.querySelector('[data-site-header]')
      if (!header) return
      const bottom = Math.max(0, header.getBoundingClientRect().bottom)
      document.documentElement.style.setProperty('--glow-top', `${bottom}px`)
    }

    syncGlowTop()
    window.addEventListener('scroll', syncGlowTop, { passive: true })
    window.addEventListener('resize', syncGlowTop)
    return () => {
      window.removeEventListener('scroll', syncGlowTop)
      window.removeEventListener('resize', syncGlowTop)
    }
  }, [location.pathname])

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <CartAnnouncer />
      <Marquee />
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {lastOrder ? <DemoOrderConfirm /> : <Outlet />}
      </main>
      <Footer />
      <BottomBarSpacer />
      <CartDrawer />
      <DemoCheckoutModal />
      <MobileCartBar />
    </div>
  )
}
