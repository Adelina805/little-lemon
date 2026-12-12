import { useEffect } from 'react'
import LimeMascot from '../components/brand/LimeMascot'
import Button from '../components/ui/Button'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "You've lost the plot · Loud Lime"
  }, [])

  return (
    <div className={`page container ${styles.page}`}>
      <LimeMascot
        variant="confused"
        className={styles.mascot}
        decorative={false}
        alt="Confused Loud Lime mascot"
      />
      <p className="eyebrow">404</p>
      <h1 className="neon-flicker">You&apos;ve lost the plot.</h1>
      <p className="lede">This page got squeezed out of existence.</p>
      <div className={styles.actions}>
        <Button to="/" variant="primary">
          Return Home
        </Button>
        <Button to="/menu" variant="secondary">
          Explore the Menu
        </Button>
      </div>
    </div>
  )
}
