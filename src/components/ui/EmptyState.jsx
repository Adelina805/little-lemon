import Button from './Button'

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  children,
}) {
  return (
    <div className="empty-state" role="status">
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
      {children}
      {actionLabel && actionTo ? (
        <Button to={actionTo} variant="primary">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
