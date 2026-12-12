import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { formatUSD } from '../../utils/currency'
import { getMenuImage } from '../../data/images'
import { useCart } from '../../context/CartContext'
import styles from './MenuItem.module.css'

export default function MenuItem({ item }) {
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  function handleAdd() {
    if (!item.available) return
    addItem(item)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return
    setJustAdded(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setJustAdded(false), 480)
  }

  return (
    <article className={styles.item}>
      <div className={styles.media}>
        <img
          src={getMenuImage(item.image)}
          alt=""
          width={600}
          height={450}
          loading="lazy"
        />
        {item.featured ? <span className={styles.featured}>Featured</span> : null}
        {!item.available ? <span className={styles.soldout}>Unavailable</span> : null}
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h3>{item.name}</h3>
          <div className={styles.priceRow}>
            <p className="price">{formatUSD(item.priceCents)}</p>
            {item.available ? (
              <button
                type="button"
                className={`${styles.add} ${justAdded ? styles.addPulse : ''}`}
                onClick={handleAdd}
                aria-label={`Add ${item.name} to cart`}
              >
                <Plus size={16} aria-hidden="true" strokeWidth={2.5} />
                <span className={styles.addLabel} aria-hidden="true">
                  {justAdded ? 'Added' : 'Add'}
                </span>
              </button>
            ) : null}
          </div>
        </div>
        <p className={styles.desc}>{item.description}</p>
        <div className={styles.meta}>
          {item.dietary.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
          {item.allergens.length > 0 ? (
            <span className="tag">Contains: {item.allergens.join(', ')}</span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
