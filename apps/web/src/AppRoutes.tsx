import { useEffect } from "react";
import { useAppDispatch } from "./hooks/reduxHooks";
import { getCurrentUserThunk } from "./features/auth/authSlice";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import App from "./App";

function AppRoutes() {
  const dispatch = useAppDispatch();

  //  restore the existing login on page refresh

  useEffect(() => {
    void dispatch(getCurrentUserThunk());
  }, [dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />}></Route>

      <Route path="/register" element={<RegisterPage />}>
        {" "}
      </Route>

      {/* protected Routes */}

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<App />} />
      </Route>

      {/* Administrator-only example */}

      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}></Route>

      <Route
        path="/admin"
        element={
          <div>
            <h1>Admin Dashboard</h1>
            <p>Administrator access granted.</p>
          </div>
        }
      />
      {/* </Route> */}

      {/* Unauthorized */}
      <Route
        path="/unauthorized"
        element={
          <div style={{ padding: 40 }}>
            <h1>403 - Access Denied</h1>
            <p>You do not have permission to access this page.</p>
            <a href="/">Return to dashboard</a>
          </div>
        }
      />

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
