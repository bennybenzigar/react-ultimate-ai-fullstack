import { useState } from "react";
import type { FormEvent } from "react";

import type { Project, ProjectStatus } from "../types/project.types";
import Modal from "./Modal";

interface EditProjectModalProps {
  project: Project;
  onSave: (updatedProject: Project) => void;
  onClose: () => void;
}

function EditProjectModal({ project, onSave, onClose }: EditProjectModalProps) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [status, setStatus] = useState(project.status);
  const [progress, setProgress] = useState(project.progress);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const updatedProject: Project = {
      ...project,
      name: name.trim(),
      description: description.trim(),
      status,
      progress,
    };
    onSave(updatedProject);
  }

  return (
    <Modal title="Edit Project" onClose={onClose}>
      <form className="project-form" onSubmit={handleSubmit}>
        <label htmlFor="project-name">Project Name</label>
        <input
          id="project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <label htmlFor="project-description">Description</label>

        <textarea
          id="project-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />

        <label htmlFor="project-status">Status</label>

        <select
          id="project-status"
          value={status}
          onChange={(event) => setStatus(event.target.value as ProjectStatus)}
        >
          <option value="PLANNING">Planning</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="ON_HOLD">On Hold</option>
        </select>

           <label htmlFor="project-progress">
          Progress: {progress}%
        </label>

        <input id="project-progress" type="range"  min="0" max="100" value={progress}  onChange={(event)=> setProgress(Number(event.target.value))}/>
  <div className="modal-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button type="submit" className="save-button">
            Save Changes
          </button>
        </div>

      </form>
    </Modal>
  );
}

export default EditProjectModal