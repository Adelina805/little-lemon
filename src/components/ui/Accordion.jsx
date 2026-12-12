import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import styles from './Accordion.module.css'

export default function Accordion({ items }) {
  const baseId = useId()
  const [openId, setOpenId] = useState(null)

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`
        const isOpen = openId === index

        return (
          <div key={item.question} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}
                  size={20}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={styles.panel}
            >
              {typeof item.answer === 'string' ? <p>{item.answer}</p> : item.answer}
            </div>
          </div>
        )
      })}
    </div>
  )
}
