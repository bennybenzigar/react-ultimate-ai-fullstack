// import axios from "axios";
import type { Project } from "../types/project.types";
import { apiClient } from "./apiClient";
// Backend project response format
interface ApiProject {
  _id: string;
  name: string;
  description: string;
  status: Project["status"];
  progress: number;
  dueDate: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",

//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// convert mongo db _id into id

function mapProject(project: ApiProject): Project {
  return {
    id: project._id,
    name: project.name,
    description: project.description,
    status: project.status,
    progress: project.progress,
    dueDate: project.dueDate,
  };
}



// getAll products

export async function fetchProjects():Promise<Project[]>{
    const response = await apiClient.get<ApiResponse<ApiProject[]>>("/projects")
    return response.data.data.map(mapProject)
}

// create project

export async function createProjectApi(project:Omit<Project,"id">):Promise<Project>{
    const response = await apiClient.post<ApiResponse<ApiProject>>('/projects',project)
    return  mapProject(response.data.data)

}

// UPDATE PROJECT

export async function updateProjectApi(project:Project){
     const { id, ...updatedData } = project
  const response = await apiClient.put(`/projects/${id}`, updatedData)

    return mapProject(response.data.data)

}

// Deleet project

export async function deleteProjectApi(projectId:string):Promise<string>         {
    await apiClient.delete(`/projects/${projectId}`)
    return projectId
}