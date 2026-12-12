import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import Marquee from '../brand/Marquee'
import CartDrawer from '../cart/CartDrawer'
import MobileReserveBar from './MobileReserveBar'
import styles from './Layout.module.css'

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (main) {
      main.focus({ preventScroll: true })
    }
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Marquee />
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <MobileReserveBar />
    </div>
  )
}
