
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProjectList from "./components/ProjectList";
import EditProjectModal from "./components/EditProjectModal";
import UserProfile from "./components/UserProfile";
import ReduxLearningPanel from "./components/ReduxLearningPanel";

import ProjectSkeleton from "./components/ui/ProjectSkeleton";
import EmptyState from "./components/ui/EmptyState";
import ConfirmDialog from "./components/ui/ConfirmDialog";

import type { Project } from "./types/project.types";

import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";

import {
  fetchProjectThunk,
  createProjectThunk,
  updateProjectThunk,
  deleteProjectThunk,
} from "./features/projects/projectSlice";

import {
  selectFilteredProjects,
  selectProjectStats,
} from "./features/projects/projectsSelectors";

import { useToast } from "./context/ToastContext";

import "./App.css";

function App() {
  // Redux
  const dispatch = useAppDispatch();

  const loading = useAppSelector((state) => state.projects.loading);
  const error = useAppSelector((state) => state.projects.error);

  // Toast notifications
  const { showToast } = useToast();

  // Project creation form
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // Edit project modal
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  // Delete confirmation dialog
  const [projectToDelete, setProjectToDelete] =
    useState<string | null>(null);

  // Search, filter and sorting
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);

  // Fetch projects when the application loads
  useEffect(() => {
    dispatch(fetchProjectThunk());
  }, [dispatch]);

  // Dashboard statistics
  const {
    totalProjects,
    completedProjects,
    inProgressProjects,
    onHoldProjects,
  } = useAppSelector(selectProjectStats);

  // Filtered and sorted projects
  const filteredProjects = useAppSelector((state) =>
    selectFilteredProjects(
      state,
      searchTerm,
      statusFilter,
      sortBy
    )
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredProjects.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + pageSize
  );

  const startItem =
    filteredProjects.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + pageSize,
    filteredProjects.length
  );

  // Keep the current page valid when filtering changes
  useEffect(() => {
    const maximumPage = Math.max(
      1,
      Math.ceil(filteredProjects.length / pageSize)
    );

    if (currentPage > maximumPage) {
      setCurrentPage(maximumPage);
    }
  }, [filteredProjects.length, pageSize, currentPage]);

  // CREATE PROJECT
  async function handleCreateProject(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const trimmedName = projectName.trim();
    const trimmedDescription = projectDescription.trim();

    if (!trimmedName || !trimmedDescription) {
      showToast("Please fill in all project fields.", "warning");
      return;
    }

    // Do not generate an ID here.
    // MongoDB generates the project ID.
    const newProject: Omit<Project, "id"> = {
      name: trimmedName,
      description: trimmedDescription,
      status: "PLANNING",
      progress: 0,
      dueDate: "Not set",
    };

    try {
      await dispatch(createProjectThunk(newProject)).unwrap();

      setProjectName("");
      setProjectDescription("");
      setCurrentPage(1);

      showToast("Project created successfully!", "success");
    } catch (error: unknown) {
      showToast(
        typeof error === "string"
          ? error
          : "Failed to create project.",
        "error"
      );
    }
  }

  // OPEN DELETE CONFIRMATION
  function handleDeleteRequest(projectId: string) {
    setProjectToDelete(projectId);
  }

  // CONFIRM AND DELETE PROJECT
  async function confirmDeleteProject() {
    if (!projectToDelete) {
      return;
    }

    const deletingProjectId = projectToDelete;

    try {
      await dispatch(
        deleteProjectThunk(deletingProjectId)
      ).unwrap();

      showToast("Project deleted successfully!", "success");

      // Calculate the page after deletion
      const remainingProjects = filteredProjects.filter(
        (project) => project.id !== deletingProjectId
      );

      const updatedTotalPages = Math.ceil(
        remainingProjects.length / pageSize
      );

      setCurrentPage((page) =>
        Math.max(
          1,
          Math.min(page, updatedTotalPages || 1)
        )
      );

      setProjectToDelete(null);
    } catch (error: unknown) {
      showToast(
        typeof error === "string"
          ? error
          : "Failed to delete project.",
        "error"
      );
    }
  }

  // OPEN EDIT MODAL
  function handleEditProject(project: Project) {
    setSelectedProject(project);
  }

  // UPDATE PROJECT
  async function handleSaveProject(updatedProject: Project) {
    try {
      await dispatch(
        updateProjectThunk(updatedProject)
      ).unwrap();

      showToast("Project updated successfully!", "success");

      setSelectedProject(null);
    } catch (error: unknown) {
      showToast(
        typeof error === "string"
          ? error
          : "Failed to update project.",
        "error"
      );
    }
  }

  // RENDER APPLICATION
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">

          {/* Redux Learning Panel */}
          <ReduxLearningPanel />

          {/* Welcome Section */}
          <div className="welcome-section">
            <h1>Welcome back 👋</h1>
            <p>
              Here's an overview of your workspace.
            </p>
          </div>

          {/* Dashboard Statistics */}
          <div className="stats-grid">

            <div className="stat-card">
              <span>Total Projects</span>
              <h2>{totalProjects}</h2>
            </div>

            <div className="stat-card">
              <span>In Progress</span>
              <h2>{inProgressProjects}</h2>
            </div>

            <div className="stat-card">
              <span>Completed</span>
              <h2>{completedProjects}</h2>
            </div>

            <div className="stat-card">
              <span>On Hold</span>
              <h2>{onHoldProjects}</h2>
            </div>

          </div>

          {/* User Profile */}
          <UserProfile />

          {/* CREATE PROJECT SECTION */}
          <section className="create-project-section">
            <h2>Create New Project</h2>

            <form onSubmit={handleCreateProject}>

              <input
                type="text"
                placeholder="Enter project name"
                value={projectName}
                onChange={(event) =>
                  setProjectName(event.target.value)
                }
                required
              />

              <textarea
                placeholder="Enter project description"
                value={projectDescription}
                onChange={(event) =>
                  setProjectDescription(event.target.value)
                }
                required
              />

              <button type="submit">
                + Create Project
              </button>

            </form>
          </section>

          {/* PROJECT TOOLBAR */}
          <section className="project-toolbar">

            {/* Search */}
            <input
              type="search"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
            />

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Statuses</option>
              <option value="PLANNING">Planning</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="ON_HOLD">On Hold</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="NEWEST">Newest First</option>
              <option value="NAME">Name A–Z</option>
              <option value="PROGRESS">
                Highest Progress
              </option>
            </select>

          </section>

          {/* PROJECT LIST */}
          {loading ? (
            <ProjectSkeleton count={3} />
          ) : error ? (
            <div className="error-message">
              <p>{error}</p>

              <button
                type="button"
                onClick={() =>
                  dispatch(fetchProjectThunk())
                }
              >
                Retry
              </button>
            </div>
          ) : filteredProjects.length === 0 ? (
            <EmptyState
              title="No projects found"
              description="Create your first project or change your search filters."
            />
          ) : (
            <ProjectList
              projects={paginatedProjects}
              onDelete={handleDeleteRequest}
              onEdit={handleEditProject}
            />
          )}

          {/* DELETE CONFIRMATION DIALOG */}
          <ConfirmDialog
            open={projectToDelete !== null}
            title="Delete project?"
            message="Are you sure you want to permanently delete this project? This action cannot be undone."
            loading={loading}
            onConfirm={confirmDeleteProject}
            onCancel={() => setProjectToDelete(null)}
          />

          {/* PAGINATION */}
          <div className="pagination-container">

            <div className="pagination-information">
              Showing {startItem}–{endItem} of{" "}
              {filteredProjects.length} projects
            </div>

            <div className="pagination-controls">

              <label htmlFor="page-size">
                Rows:
              </label>

              <select
                id="page-size"
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>

              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
              >
                Previous
              </button>

              <span>
                {currentPage} / {Math.max(totalPages, 1)}
              </span>

              <button
                type="button"
                disabled={
                  currentPage >= totalPages ||
                  totalPages === 0
                }
                onClick={() =>
                  setCurrentPage((page) => page + 1)
                }
              >
                Next
              </button>

            </div>
          </div>

        </div>
      </main>

      {/* EDIT PROJECT MODAL */}
      {selectedProject && (
        <EditProjectModal
          project={selectedProject}
          onSave={handleSaveProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </div>
  );
}

export default App;
