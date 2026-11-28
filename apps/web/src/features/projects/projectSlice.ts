import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "../../types/project.types";
// import axios from "axios";
import {
  createProjectApi,
  deleteProjectApi,
  fetchProjects,
  updateProjectApi,
} from "../../services/projectApi";
import { getApiErrorMessage } from "../../utils/apiError";

// const initialProjects: Project[] = [
//   {
//     id: "1",
//     name: "GRC Compliance Dashboard",
//     description: "Internal audit and compliance monitoring system",
//     status: "IN_PROGRESS",
//     progress: 75,
//     dueDate: "Dec 15 2026",
//   },
//   {
//     id: "2",
//     name: "HR Management System",
//     description: "Employee management and HR operations",
//     status: "COMPLETED",
//     progress: 100,
//     dueDate: "Nov 30 2026",
//   },
//   {
//     id: "3",
//     name: "Finance Management",
//     description: "Financial reporting and budget management",
//     status: "PLANNING",
//     progress: 20,
//     dueDate: "Jan 20 2027",
//   },
//   {
//     id: "4",
//     name: "AI Task Automation",
//     description: "AI-powered task automation platform",
//     status: "ON_HOLD",
//     progress: 40,
//     dueDate: "Feb 10 2027",
//   },
// ]

interface ProjectState {
  items: Project[];
  loading: boolean;
  error: string | null;
}
const initialState: ProjectState = {
  items: [],
  loading: false,
  error: null,
};
// helper for api error message

function getErrorMessage(error: unknown): string {
  // if (axios.isAxiosError(error)) {
  //   return (
  //     error.response?.data?.message || error.message || "Api request failed"
  //   );
  // }

  // if (error instanceof Error) {
  //   return error.message;
  // }

  return getApiErrorMessage(error)
}

// get all projects

export const fetchProjectThunk = createAsyncThunk<
  Project[],
  void,
  { rejectValue: string }
>("projects/fetchProjects", async (_, { rejectWithValue }) => {
  try {
    return await fetchProjects();
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// create project

export const createProjectThunk = createAsyncThunk<
  Project,
  Omit<Project, "id">,
  { rejectValue: string }
>("project/createProject", async (project, { rejectWithValue }) => {
  try {
    return await createProjectApi(project);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// update project

export const updateProjectThunk = createAsyncThunk<
  Project,
  Project,
  { rejectValue: string }
>("projects/updateProject", async (project, { rejectWithValue }) => {
  try {
    return await updateProjectApi(project);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// delete project

export const deleteProjectThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("projects/deleteProject", async (projectId, { rejectWithValue }) => {
  try {
    return await deleteProjectApi(projectId);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// function loadProjects(): Project[] {
//   try {
//     const saved = localStorage.getItem("workflowx-projects");

//     if (saved) {
//       return JSON.parse(saved) as Project[];
//     }
//   } catch (error) {
//     console.error("Unable to load projects:", error);
//   }

//   return initialProjects;
// }

// const projectsSlice = createSlice({
//   name: "projects",
//   initialState: loadProjects(),

//   reducers: {
//     addProject: (state, action: PayloadAction<Project>) => {
//       state.push(action.payload);
//     },

//     updateProject: (state, action: PayloadAction<Project>) => {
//       const index = state.findIndex(
//         (project) => project.id === action.payload.id,
//       );

//       if (index !== -1) {
//         state[index] = action.payload;
//       }
//     },

//     deleteProject: (state, action: PayloadAction<string>) => {
//       return state.filter((project) => project.id !== action.payload);
//     },

//     setProjects: (_state, action: PayloadAction<Project[]>) => {
//       return action.payload;
//     },
//   },
// });

// redux slice\\\

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    clearProjectErrors: (state) => {
      state.error = null;
    },
    setProjects: (state, action: PayloadAction<Project[]>) => {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    // fetch  projects
    builder
      .addCase(fetchProjectThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProjectThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProjectThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to fetch projects";
      });
    // CREATE PROJECT

    builder
      .addCase(createProjectThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProjectThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(createProjectThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "unable to create project";
      });

    // update project
    builder
      .addCase(updateProjectThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProjectThunk.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.items.findIndex(
          (project) => project.id == action.payload.id,
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateProjectThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "unable to update project";
      });

    //  Delete project

    builder
      .addCase(deleteProjectThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteProjectThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(
          (project) => project.id != action.payload,
        );
      })

      .addCase(deleteProjectThunk.rejected, (state, action)=>{
        state.loading=false
        state.error=action.payload||"unable to delete project"
      })
  },
});

// export const { addProject, updateProject, deleteProject, setProjects } =
//   projectsSlice.actions;

export const{
  clearProjectErrors,
  setProjects
}=projectsSlice.actions

export default projectsSlice.reducer;
