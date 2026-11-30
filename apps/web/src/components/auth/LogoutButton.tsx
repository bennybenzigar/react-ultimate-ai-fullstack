
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { logoutThunk } from "../../features/auth/authSlice";
import { useAppDispatch } from "../../hooks/reduxHooks";

function LogoutButton() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  async function handleLogout() {
    await dispatch(logoutThunk());
    navigate("/login", {
      replace: true,
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="logout-button"
    >
      <LogOut size={18} />
      <span>Logout</span>
    </button>
  );
}

export default LogoutButton;
