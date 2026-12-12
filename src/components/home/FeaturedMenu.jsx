import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import { getFeaturedItems } from '../../data/menu'
import { getMenuImage } from '../../data/images'
import { formatUSD } from '../../utils/currency'
import styles from './FeaturedMenu.module.css'

export default function FeaturedMenu() {
  const items = getFeaturedItems(4)

  return (
    <section id="featured" className={`section ${styles.section}`} aria-labelledby="featured-title">
      <div className="container-wide">
        <SectionHeading
          number="01 / Featured"
          title="Turn up the taste."
          description="Signature plates built for sharing — citrus-forward, Mediterranean-rooted, and a little too loud for a quiet night in."
        />
        <div className={styles.grid}>
          {items.map((item, index) => (
            <article key={item.id} className={`${styles.card} ${styles[`pos${index}`] || ''}`}>
              <div className={styles.media}>
                <img
                  src={getMenuImage(item.image)}
                  alt=""
                  width={900}
                  height={700}
                  loading="lazy"
                />
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className={styles.body}>
                <div className={styles.topline}>
                  <h3 id={index === 0 ? 'featured-title' : undefined}>{item.name}</h3>
                  <p className={`price ${styles.price}`}>{formatUSD(item.priceCents)}</p>
                </div>
                <p>{item.description}</p>
                {item.dietary.length > 0 ? (
                  <ul className={styles.tags}>
                    {item.dietary.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className={styles.footer}>
          <Link to="/menu" className={styles.link}>
            Full menu →
          </Link>
        </div>
      </div>
    </section>
  )
}
