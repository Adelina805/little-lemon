import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import { useCart } from '../../context/CartContext'
import { formatUSD } from '../../utils/currency'
import styles from './DemoCheckoutModal.module.css'

export default function DemoCheckoutModal() {
  const { isCheckoutOpen, closeCheckout, items, subtotalCents, placeDemoOrder } = useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [pickup, setPickup] = useState({ name: '', phone: '', time: 'asap' })
  const [errors, setErrors] = useState({})
  const titleId = useId()
  const nameRef = useRef(null)

  useEffect(() => {
    if (!isCheckoutOpen) return undefined
    nameRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') closeCheckout()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isCheckoutOpen, closeCheckout])

  if (!isCheckoutOpen) return null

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
    const order = placeDemoOrder({
      name: pickup.name.trim(),
      phone: pickup.phone.trim(),
      time: pickup.time,
    })
    setPickup({ name: '', phone: '', time: 'asap' })
    setErrors({})
    setSubmitting(false)
    if (order) navigate('/order-received')
  }

  return (
    <div className={styles.modalBackdrop} onClick={closeCheckout}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId}>Demo pickup checkout</h2>
        <p className={styles.modalNote}>
          Simulated only. Subtotal {formatUSD(subtotalCents)}. No charges.
        </p>
        <form className="form-grid" onSubmit={handleCheckout} noValidate>
          <div className="field">
            <label htmlFor="pickup-name">Name</label>
            <input
              ref={nameRef}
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
            <Button type="submit" variant="primary" disabled={submitting || items.length === 0}>
              {submitting ? 'Placing…' : 'Place demo order'}
            </Button>
            <Button type="button" variant="ghost" onClick={closeCheckout}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
