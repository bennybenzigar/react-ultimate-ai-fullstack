import { useUser } from "../context/useUser";

function Header() {
  const { user } = useUser();

  return (
    <header className="dashboard-header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="header-actions">
        <button className="notification-button">♧</button>

        <div className="header-avatar">{user.name[0]}</div>
        <div>{user.role}</div>
      </div>
    </header>
  );
}

export default Header;
