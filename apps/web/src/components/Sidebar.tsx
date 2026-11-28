const menuItems = [
  { label: "Dashboard", icon: "▦" },
  { label: "Projects", icon: "📁" },
  { label: "My Tasks", icon: "✓" },
  { label: "Calendar", icon: "▣" },
  { label: "Analytics", icon: "▥" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">W</div>
        <span>WorkFlowX</span>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => (
          <a href="#" className="sidebar-link" key={item.label}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">B</div>
        <div>
          <strong>Workspace Admin</strong>
          <small>Administrator</small>
        </div>
      </div>


    </aside>
  );
}

export default Sidebar;
