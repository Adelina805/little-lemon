export default function SectionHeading({
  title,
  description,
  as: Tag = 'h2',
  className = '',
}) {
  return (
    <header className={`section-head ${className}`.trim()}>
      <Tag>{title}</Tag>
      {description ? <p className="lede">{description}</p> : null}
    </header>
  )
}
