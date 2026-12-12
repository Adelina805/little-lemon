import { useEffect, useMemo, useState } from 'react'
import ReservationCTA from '../components/home/ReservationCTA'
import MenuFilters from '../components/menu/MenuFilters'
import MenuItem from '../components/menu/MenuItem'
import { filterMenuItems, groupFilteredMenuItems } from '../data/menu'
import styles from './MenuPage.module.css'

const initialFilters = {
  category: 'all',
  query: '',
  vegetarian: false,
  vegan: false,
  glutenFree: false,
}

export default function MenuPage() {
  const [filters, setFilters] = useState(initialFilters)

  useEffect(() => {
    document.title = 'Menu · Loud Lime'
  }, [])

  const items = useMemo(() => filterMenuItems(filters), [filters])

  const grouped = useMemo(
    () => groupFilteredMenuItems(items, filters.category),
    [filters.category, items],
  )

  return (
    <>
      <div className={`page ${styles.page}`}>
        <div className={`container ${styles.hero}`}>
          <h1 className="neon-flicker">Good taste. Bad influence.</h1>
          <p className="lede">
            A printed-menu energy crossed with a music zine. Filter by diet, search by craving, or add
            items for a simulated pickup. No payment, no pressure.
          </p>
        </div>

        <div className="container">
          <MenuFilters
            {...filters}
            onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
          />

          {items.length === 0 ? (
            <div className={styles.empty} role="status">
              <h2>Nothing matched that mix.</h2>
              <p>Try clearing filters or searching a different term.</p>
              <button type="button" className="btn btn-secondary" onClick={() => setFilters(initialFilters)}>
                Clear filters
              </button>
            </div>
          ) : (
            grouped.map((group) => (
              <section key={group.id} className={styles.group} aria-labelledby={`cat-${group.id}`}>
                <h2 id={`cat-${group.id}`}>{group.label}</h2>
                <div>
                  {group.items.map((item) => (
                    <MenuItem key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <ReservationCTA title="Good taste needs a table." titleId="menu-cta-title">
        Cravings locked in? Book dinner and taste it in the room before After Dark takes over.
      </ReservationCTA>
    </>
  )
}
