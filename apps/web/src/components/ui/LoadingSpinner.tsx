import "./LoadingSpinner.css";

interface LoadingSpinnerProps {
  message?: string;
  size?: "small" | "medium" | "large";
}

export default function LoadingSpinner({
  message = "Loading...",
  size = "medium",
}: LoadingSpinnerProps) {
  return (
    <div
      className="loading-container"
      role="status"
      aria-live="polite"
    >
      <div
        className={`loading-spinner spinner-${size}`}
      />

      <p>{message}</p>
    </div>
  );
}