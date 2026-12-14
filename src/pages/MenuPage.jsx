import { useMemo, useState } from 'react'
import ReservationCTA from '../components/home/ReservationCTA'
import MenuFilters from '../components/menu/MenuFilters'
import MenuItem from '../components/menu/MenuItem'
import PageBanner from '../components/ui/PageBanner'
import { filterMenuItems, groupFilteredMenuItems } from '../data/menu'
import { siteImages } from '../data/images'
import useDocumentMeta from '../hooks/useDocumentMeta'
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

  useDocumentMeta(
    'Menu · Loud Lime',
    'Browse the Loud Lime menu: Mediterranean street food, citrus-forward plates, drinks, and dietary filters. Part of the Little Lemon Meta Capstone demo.',
  )

  const items = useMemo(() => filterMenuItems(filters), [filters])

  const grouped = useMemo(
    () => groupFilteredMenuItems(items, filters.category),
    [filters.category, items],
  )

  return (
    <>
      <div className={`page ${styles.page}`}>
        <PageBanner
          image={siteImages.chicken}
          alt="Crispy fried chicken on a wooden board"
          title="Good taste. Bad influence."
          lede="Filter by diet, search by craving, or build a simulated pickup. No payment, no pressure."
          objectPosition="center 40%"
        />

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

      <ReservationCTA title="Taste needs a table." titleId="menu-cta-title">
        Cravings locked in? Book dinner and taste it in the room before After Dark takes over.
      </ReservationCTA>
    </>
  )
}
