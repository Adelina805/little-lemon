import { useEffect, useMemo, useState } from 'react'
import MenuFilters from '../components/menu/MenuFilters'
import MenuItem from '../components/menu/MenuItem'
import Button from '../components/ui/Button'
import { filterMenuItems, MENU_CATEGORIES } from '../data/menu'
import { useCart } from '../context/CartContext'
import { formatUSD } from '../utils/currency'
import styles from './OrderPage.module.css'

const initialFilters = {
  category: 'all',
  query: '',
  vegetarian: false,
  vegan: false,
  glutenFree: false,
}

export default function OrderPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [pickup, setPickup] = useState({ name: '', phone: '', time: 'asap' })
  const [errors, setErrors] = useState({})
  const { items, subtotalCents, placeDemoOrder, lastOrder, clearLastOrder, openCart } = useCart()

  useEffect(() => {
    document.title = 'Order Online · Loud Lime'
  }, [])

  const menuItems = useMemo(() => filterMenuItems(filters), [filters])

  const grouped = useMemo(() => {
    return MENU_CATEGORIES.map((cat) => ({
      ...cat,
      items: menuItems.filter((item) => item.category === cat.id),
    })).filter((g) => g.items.length > 0)
  }, [menuItems])

  function validatePickup() {
    const next = {}
    if (!pickup.name.trim()) next.name = 'Enter a name for pickup.'
    if (pickup.phone.trim() && pickup.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Enter a valid phone number, or leave it blank.'
    }
    if (!pickup.time) next.time = 'Choose a pickup window.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleCheckout(event) {
    event.preventDefault()
    if (submitting || items.length === 0) return
    if (!validatePickup()) return
    setSubmitting(true)
    placeDemoOrder({
      name: pickup.name.trim(),
      phone: pickup.phone.trim(),
      time: pickup.time,
    })
    setCheckoutOpen(false)
    setSubmitting(false)
  }

  if (lastOrder) {
    return (
      <div className={`page container ${styles.confirm}`}>
        <p className="eyebrow">Demo order</p>
        <h1>Order received (demo).</h1>
        <p className="lede">
          Reference {lastOrder.id}. Subtotal {formatUSD(lastOrder.subtotalCents)}. No payment was
          processed and no food will be prepared.
        </p>
        <ul className={styles.orderItems}>
          {lastOrder.items.map((item) => (
            <li key={item.id}>
              {item.quantity}× {item.name} — {formatUSD(item.priceCents * item.quantity)}
            </li>
          ))}
        </ul>
        <Button type="button" variant="primary" onClick={clearLastOrder}>
          Place another demo order
        </Button>
      </div>
    )
  }

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <p className="eyebrow">Order Online</p>
        <h1>Pickup only. Payment never.</h1>
        <p className="lede">
          Browse the menu, build a cart, and run a simulated pickup checkout. This is a front-end
          demonstration — not a real ordering system.
        </p>
        <p className="demo-banner">
          Do not enter real payment card details. None are collected.
        </p>
        <div className={styles.cartSummary}>
          <p>
            Cart · {items.length} line{items.length === 1 ? '' : 's'} · {formatUSD(subtotalCents)}
          </p>
          <Button type="button" variant="secondary" onClick={openCart}>
            View cart
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={items.length === 0}
            onClick={() => setCheckoutOpen(true)}
          >
            Demo checkout
          </Button>
        </div>
      </div>

      <div className="container">
        <MenuFilters
          {...filters}
          onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
          onClear={() => setFilters(initialFilters)}
        />

        {grouped.map((group) => (
          <section key={group.id} className={styles.group} aria-labelledby={`order-${group.id}`}>
            <h2 id={`order-${group.id}`}>{group.label}</h2>
            {group.items.map((item) => (
              <MenuItem key={item.id} item={item} showAdd />
            ))}
          </section>
        ))}
      </div>

      {checkoutOpen ? (
        <div className={styles.modalBackdrop}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <h2 id="checkout-title">Demo pickup checkout</h2>
            <p className={styles.modalNote}>
              Simulated only. Subtotal {formatUSD(subtotalCents)}. No charges.
            </p>
            <form className="form-grid" onSubmit={handleCheckout} noValidate>
              <div className="field">
                <label htmlFor="pickup-name">Name</label>
                <input
                  id="pickup-name"
                  value={pickup.name}
                  onChange={(e) => setPickup((p) => ({ ...p, name: e.target.value }))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'pickup-name-error' : undefined}
                  required
                />
                {errors.name ? (
                  <p id="pickup-name-error" className="field-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="field">
                <label htmlFor="pickup-phone">Phone (optional)</label>
                <input
                  id="pickup-phone"
                  type="tel"
                  value={pickup.phone}
                  onChange={(e) => setPickup((p) => ({ ...p, phone: e.target.value }))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'pickup-phone-error' : undefined}
                />
                {errors.phone ? (
                  <p id="pickup-phone-error" className="field-error">
                    {errors.phone}
                  </p>
                ) : null}
              </div>
              <div className="field">
                <label htmlFor="pickup-time">Pickup window</label>
                <select
                  id="pickup-time"
                  value={pickup.time}
                  onChange={(e) => setPickup((p) => ({ ...p, time: e.target.value }))}
                >
                  <option value="asap">ASAP (demo)</option>
                  <option value="30">In about 30 minutes</option>
                  <option value="60">In about 60 minutes</option>
                </select>
              </div>
              <div className={styles.modalActions}>
                <Button type="submit" variant="primary" disabled={submitting}>
                  {submitting ? 'Placing…' : 'Place demo order'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setCheckoutOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
