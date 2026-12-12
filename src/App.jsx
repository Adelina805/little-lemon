import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { BookingProvider } from './context/BookingContext'
import { CartProvider } from './context/CartContext'
import BookingPage from './pages/BookingPage'
import ConfirmedBooking from './pages/ConfirmedBooking'
import HomePage from './pages/HomePage'

const MenuPage = lazy(() => import('./pages/MenuPage'))
const AfterDarkPage = lazy(() => import('./pages/AfterDarkPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function RouteFallback() {
  return (
    <div className="container" style={{ padding: '4rem 0' }} role="status">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <CartProvider>
        <BookingProvider>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="menu" element={<MenuPage />} />
                <Route path="reservations" element={<BookingPage />} />
                <Route path="booking" element={<Navigate to="/reservations" replace />} />
                <Route path="confirmed" element={<ConfirmedBooking />} />
                <Route path="after-dark" element={<AfterDarkPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="visit" element={<ContactPage />} />
                <Route path="order" element={<OrderPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BookingProvider>
      </CartProvider>
    </HashRouter>
  )
}
