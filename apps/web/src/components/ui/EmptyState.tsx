import './EmptyState.css'

interface EmptyStateProps {
    title:string,
    description:string,
    actionLabel?:string,
    onAction?:()=>void
}
export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📁</div>

      <h3>{title}</h3>

      <p>{description}</p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="empty-state-button"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}