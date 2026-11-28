import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

interface WorkspaceState {
  workspaceName: string
  sidebarCollapsed: boolean
  unreadNotifications: number
}

const initialState: WorkspaceState = {
  workspaceName: "WorkFlowX Workspace",
  sidebarCollapsed: false,
  unreadNotifications: 5,
}

const workspaceSlice = createSlice({
  name: "workspace",
  initialState,

  reducers: {
    updateWorkspaceName: (
      state,
      action: PayloadAction<string>
    ) => {
      state.workspaceName = action.payload
    },

    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },

    clearNotifications: (state) => {
      state.unreadNotifications = 0
    },

    addNotification: (state) => {
      state.unreadNotifications += 1
    },
  },
})

export const {
  updateWorkspaceName,
  toggleSidebar,
  clearNotifications,
  addNotification,
} = workspaceSlice.actions

export default workspaceSlice.reducer