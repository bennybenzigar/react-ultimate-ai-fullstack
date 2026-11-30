import { useAppSelector } from "../hooks/reduxHooks";
import LogoutButton from "./auth/LogoutButton";

function Header() {
  const user  = useAppSelector((state)=>state.auth.user)

  return (
    <header className="dashboard-header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="header-actions">
        <button className="notification-button">♧</button>

        <div className="header-avatar">{user?.name}</div>
        <div>{user?.role}</div>
      </div>
      <LogoutButton/>
    </header>
  );
}

export default Header;
