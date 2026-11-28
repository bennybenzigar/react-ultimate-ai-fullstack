export type ProjectStatus =
  | "PLANNING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "ON_HOLD"

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  progress: number
  dueDate: string
}