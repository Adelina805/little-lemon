import LimeMascot from '../components/brand/LimeMascot'
import Button from '../components/ui/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  useDocumentMeta(
    "You've lost the plot · Loud Lime",
    'Page not found on the Loud Lime Meta Capstone demo. Head home or reserve a table.',
  )

  return (
    <div className={`page container ${styles.page}`}>
      <LimeMascot
        variant="confused"
        className={styles.mascot}
        decorative={false}
        alt="Confused Loud Lime mascot"
      />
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
