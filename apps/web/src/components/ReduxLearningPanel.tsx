import {
  toggleSidebar,
  clearNotifications,
  addNotification,
  updateWorkspaceName,
} from "../features/workspace/workspaceSlice"

import {
  useAppDispatch,
  useAppSelector,
} from "../hooks/reduxHooks"

function ReduxLearningPanel() {
  const dispatch = useAppDispatch()

  const workspace = useAppSelector(
    (state) => state.workspace
  )

  return (
    <section className="redux-panel">
      <h2>Redux Toolkit Demo</h2>

      <p>
        Workspace: <strong>{workspace.workspaceName}</strong>
      </p>

      <p>
        Sidebar:{" "}
        {workspace.sidebarCollapsed ? "Collapsed" : "Expanded"}
      </p>

      <p>
        Unread Notifications:{" "}
        <strong>{workspace.unreadNotifications}</strong>
      </p>

      <div className="redux-buttons">
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
        >
          Toggle Sidebar
        </button>

        <button
          type="button"
          onClick={() => dispatch(addNotification())}
        >
          Add Notification
        </button>

        <button
          type="button"
          onClick={() => dispatch(clearNotifications())}
        >
          Clear Notifications
        </button>

        <button
          type="button"
          onClick={() =>
            dispatch(updateWorkspaceName("Benny's Workspace"))
          }
        >
          Rename Workspace
        </button>
      </div>
    </section>
  )
}

export default ReduxLearningPanel