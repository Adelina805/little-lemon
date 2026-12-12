import fullMascot from '../../assets/brand/lime-mascot-full.svg'
import headMascot from '../../assets/brand/lime-mascot-head.svg'
import confusedMascot from '../../assets/brand/lime-mascot-confused.svg'

const VARIANTS = {
  full: fullMascot,
  head: headMascot,
  confused: confusedMascot,
}

export default function LimeMascot({
  variant = 'full',
  className = '',
  decorative = true,
  alt,
  wiggle = false,
}) {
  const src = VARIANTS[variant] || VARIANTS.full
  const classes = `${wiggle ? 'mascot-wiggle' : ''} ${className}`.trim()

  if (decorative) {
    return (
      <img
        src={src}
        alt=""
        className={classes}
        aria-hidden="true"
        draggable="false"
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt || 'Loud Lime screaming lime mascot'}
      className={classes}
      draggable="false"
    />
  )
}
