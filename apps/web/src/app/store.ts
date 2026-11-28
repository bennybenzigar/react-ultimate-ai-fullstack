import { configureStore } from "@reduxjs/toolkit"

import workspaceReducer from "../features/workspace/workspaceSlice"
import projectsReducer from "../features/projects/projectSlice"

export const store = configureStore({
  reducer: {
    workspace: workspaceReducer,
    projects: projectsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch