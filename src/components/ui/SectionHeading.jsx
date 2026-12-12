export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  className = '',
}) {
  return (
    <header className={`section-head ${className}`.trim()}>
      {number ? <p className="section-number">{number}</p> : null}
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag>{title}</Tag>
      {description ? <p className="lede">{description}</p> : null}
    </header>
  )
}
