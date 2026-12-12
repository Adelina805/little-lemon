import { formatUSD } from '../../utils/currency'
import { getMenuImage } from '../../data/images'
import { useCart } from '../../context/CartContext'
import styles from './MenuItem.module.css'

export default function MenuItem({ item, showAdd = false }) {
  const { addItem } = useCart()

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
          <p className="price">{formatUSD(item.priceCents)}</p>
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
        {showAdd ? (
          <button
            type="button"
            className={styles.add}
            disabled={!item.available}
            onClick={() => addItem(item)}
          >
            Add to cart
          </button>
        ) : null}
      </div>
    </article>
  )
}
