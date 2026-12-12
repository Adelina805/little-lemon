import { useEffect, useMemo, useState } from 'react'
import MenuFilters from '../components/menu/MenuFilters'
import MenuItem from '../components/menu/MenuItem'
import { filterMenuItems, MENU_CATEGORIES } from '../data/menu'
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

  const grouped = useMemo(() => {
    if (filters.category !== 'all') {
      const cat = MENU_CATEGORIES.find((c) => c.id === filters.category)
      return [{ id: filters.category, label: cat?.label || filters.category, items }]
    }
    return MENU_CATEGORIES.map((cat) => ({
      ...cat,
      items: items.filter((item) => item.category === cat.id),
    })).filter((group) => group.items.length > 0)
  }, [filters.category, items])

  return (
    <div className={`page ${styles.page}`}>
      <div className={`container ${styles.hero}`}>
        <p className="eyebrow">Menu</p>
        <h1>Good taste. Bad influence.</h1>
        <p className="lede">
          A printed-menu energy crossed with a music zine. Filter by diet, search by craving, ignore
          anyone who tells you to keep it down.
        </p>
        <p className="demo-banner">
          Menu and allergen information are illustrative for this educational demo. Do not rely on
          them for real allergy decisions.
        </p>
      </div>

      <div className="container">
        <MenuFilters
          {...filters}
          onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
          onClear={() => setFilters(initialFilters)}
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
  )
}
