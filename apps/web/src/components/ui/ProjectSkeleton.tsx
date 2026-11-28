import "./ProjectSkeleton.css";

interface ProjectSkeletonProps {
  count?: number;
}

export default function ProjectSkeleton({
  count = 3,
}: ProjectSkeletonProps) {
  return (
    <div className="project-skeleton-list">
      {Array.from({ length: count }).map((_, index) => (
        <div
          className="project-skeleton"
          key={index}
        >
          <div className="skeleton skeleton-title" />

          <div className="skeleton skeleton-text" />

          <div className="skeleton skeleton-text short" />

          <div className="skeleton skeleton-progress" />
        </div>
      ))}
    </div>
  );
}