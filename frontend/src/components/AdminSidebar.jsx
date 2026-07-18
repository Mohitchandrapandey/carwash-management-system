import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminSidebar({ isOpen = true, onClose }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate("/login");
  };

  return (
    <>
      <div
        className={`sidebar-panel ${isOpen ? "open" : ""}`}
        role="navigation"
      >
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">👨‍💼</div>

          <div>
            <h4>Admin Panel</h4>
            <p>Car Wash Management</p>
          </div>
        </div>

        <div className="sidebar-section">

          <p className="sidebar-label">Management</p>

          <div className="d-grid gap-2">

            <NavLink
              to="/admin/dashboard"
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              📊 Dashboard
            </NavLink>

            <NavLink
              to="/admin/users"
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              👥 Users
            </NavLink>

            <NavLink
              to="/admin/services"
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              🧽 Services
            </NavLink>

            <NavLink
              to="/admin/bookings"
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              📅 Bookings
            </NavLink>

           
            <NavLink
              to="/admin/payments"
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              💳 Payments
            </NavLink>


          </div>

        </div>

        <div className="sidebar-footer">

          <button
            className="btn btn-outline-danger w-100"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>
      </div>

      <div
        className={`mobile-sidebar-backdrop ${
          isOpen ? "show" : ""
        }`}
        onClick={onClose}
      />
    </>
  );
}

export default AdminSidebar;