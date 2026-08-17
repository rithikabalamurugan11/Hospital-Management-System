import { NavLink, Outlet } from "react-router-dom";
import "./MainLayout.css";

function MainLayout() {
  const handleNotification = () => {
    alert("No new notifications");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      alert("Logout functionality will be connected later.");
    }
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        {/* Hospital Logo */}
        <div className="hospital-logo">

          <div className="logo-icon">
            🏥
          </div>

          <div>
            <h2>MedCare</h2>
            <span>Hospital</span>
          </div>

        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">

          <NavLink
            to="/dashboard"
            className="nav-link"
          >
            <span>📊</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/patients"
            className="nav-link"
          >
            <span>👤</span>
            Patients
          </NavLink>

          <NavLink
            to="/doctors"
            className="nav-link"
          >
            <span>👨‍⚕️</span>
            Doctors
          </NavLink>

          <NavLink
            to="/appointments"
            className="nav-link"
          >
            <span>📅</span>
            Appointments
          </NavLink>

          <NavLink
            to="/medical-records"
            className="nav-link"
          >
            <span>📋</span>
            Medical Records
          </NavLink>

          <NavLink
            to="/billing"
            className="nav-link"
          >
            <span>💰</span>
            Billing
          </NavLink>

          <NavLink
            to="/settings"
            className="nav-link"
          >
            <span>⚙️</span>
            Settings
          </NavLink>

        </nav>

        {/* Logout */}
        <div className="sidebar-bottom">

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <span>🚪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Header */}
        <header className="top-header">

          <div>
            <h1>
              Hospital Management System
            </h1>

            <p>
              Welcome back, Admin 👋
            </p>
          </div>

          {/* Admin Profile */}
          <div className="admin-profile">

            {/* Notification */}
            <button
              className="notification"
              onClick={handleNotification}
              title="Notifications"
            >
              🔔
            </button>

            {/* Profile Avatar */}
            <div className="profile-avatar">
              A
            </div>

            {/* Profile Information */}
            <div className="profile-info">

              <strong>
                Admin
              </strong>

              <span>
                Administrator
              </span>

            </div>

          </div>

        </header>

        {/* Page Content */}
        <section className="page-content">

          <Outlet />

        </section>

      </main>

    </div>
  );
}

export default MainLayout;