
import type { Project } from "../types/project.types"
import ProjectCard from "./ProjectCard"

interface ProjectListProps {
  projects: Project[]
  onDelete: (projectId: string) => void,
    onEdit: (project: Project) => void
}

function ProjectList({ projects, onDelete,onEdit }: ProjectListProps) {
  return (
    <section className="projects-section">
      <div className="section-heading">
        <div>
          <h2>Recent Projects</h2>
          <p>Monitor your team's project progress.</p>
        </div>
      </div>

      <div className="projects-grid">
        {projects.length === 0 ? (
          <p>No projects yet. Create your first project!</p>
        ) : (
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default ProjectList
