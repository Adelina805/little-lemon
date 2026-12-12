import { useEffect, useRef, useState } from 'react'
import styles from './Marquee.module.css'

export default function Marquee({
  text = 'CHICAGO, TURN IT UP - DINNER • DRINKS • AFTER DARK',
}) {
  const [paused, setPaused] = useState(false)
  const reduceMotion = useRef(false)

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion.current) setPaused(true)
  }, [])

  const content = `${text}  ✦  ${text}  ✦  `

  return (
    <div className={styles.strip} role="region" aria-label="Announcement">
      <div className={styles.inner}>
        <p
          className={`${styles.track} ${paused ? styles.paused : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            if (!reduceMotion.current) setPaused(false)
          }}
          onFocus={() => setPaused(true)}
          onBlur={() => {
            if (!reduceMotion.current) setPaused(false)
          }}
          tabIndex={0}
        >
          <span>{content}</span>
          <span aria-hidden="true">{content}</span>
        </p>
      </div>
      <button
        type="button"
        className={styles.pause}
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
      >
        {paused ? 'Play' : 'Pause'} announcement
      </button>
    </div>
  )
}
