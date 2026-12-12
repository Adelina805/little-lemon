import styles from './MenuFilters.module.css'
import { MENU_CATEGORIES } from '../../data/menu'

export default function MenuFilters({
  category,
  query,
  vegetarian,
  vegan,
  glutenFree,
  onChange,
  onClear,
}) {
  return (
    <div className={styles.filters}>
      <div className={styles.search}>
        <label htmlFor="menu-search" className="sr-only">
          Search menu
        </label>
        <input
          id="menu-search"
          type="search"
          placeholder="Search dishes, drinks…"
          value={query}
          onChange={(e) => onChange({ query: e.target.value })}
        />
      </div>

      <div className={styles.categories} role="tablist" aria-label="Menu categories">
        <button
          type="button"
          role="tab"
          aria-selected={category === 'all'}
          className={category === 'all' ? styles.active : undefined}
          onClick={() => onChange({ category: 'all' })}
        >
          All
        </button>
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            className={category === cat.id ? styles.active : undefined}
            onClick={() => onChange({ category: cat.id })}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={styles.toggles}>
        <label>
          <input
            type="checkbox"
            checked={vegetarian}
            onChange={(e) => onChange({ vegetarian: e.target.checked })}
          />
          Vegetarian
        </label>
        <label>
          <input
            type="checkbox"
            checked={vegan}
            onChange={(e) => onChange({ vegan: e.target.checked })}
          />
          Vegan
        </label>
        <label>
          <input
            type="checkbox"
            checked={glutenFree}
            onChange={(e) => onChange({ glutenFree: e.target.checked })}
          />
          Gluten-free
        </label>
        <button type="button" className={styles.clear} onClick={onClear}>
          Clear filters
        </button>
      </div>
    </div>
  )
}
