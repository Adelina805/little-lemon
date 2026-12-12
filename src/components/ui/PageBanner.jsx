import styles from './PageBanner.module.css'

export default function PageBanner({
  image,
  alt,
  title,
  lede,
  objectPosition = 'center',
}) {
  return (
    <section className={styles.banner} aria-labelledby="page-banner-title">
      <img
        src={image}
        alt={alt}
        width={1400}
        height={900}
        className={styles.image}
        style={{ objectPosition }}
        fetchPriority="high"
      />
      <div className={styles.overlay} aria-hidden="true" />
      <div className={`container ${styles.copy}`}>
        <h1 id="page-banner-title" className="neon-flicker">
          {title}
        </h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </section>
  )
}
