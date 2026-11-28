
import type { Project } from "../types/project.types"

interface ProjectCardProps {
  project: Project
  onDelete: (projectId: string) => void
  onEdit: (project: Project) => void
}

function ProjectCard({
  project,
  onDelete,
  onEdit,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <h3>{project.name}</h3>

        <span className={`status-badge ${project.status.toLowerCase()}`}>
          {project.status.replace("_", " ")}
        </span>
      </div>

      <p className="project-description">
        {project.description}
      </p>

      <div className="progress-information">
        <span>Progress</span>
        <strong>{project.progress}%</strong>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <div className="project-card-footer">
        <span>Due: {project.dueDate}</span>

        <div className="project-actions">
          <button
            type="button"
            className="edit-project-button"
            onClick={() => onEdit(project)}
          >
            Edit
          </button>

          <button
            type="button"
            className="delete-project-button"
            onClick={() => onDelete(project.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
