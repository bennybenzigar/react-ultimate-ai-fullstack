import { configureStore } from "@reduxjs/toolkit"

import workspaceReducer from "../features/workspace/workspaceSlice"
import projectsReducer from "../features/projects/projectSlice"

import authReducer from '../features/auth/authSlice'
export const store = configureStore({
  reducer: {
    workspace: workspaceReducer,
    projects: projectsReducer,
    auth:authReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch