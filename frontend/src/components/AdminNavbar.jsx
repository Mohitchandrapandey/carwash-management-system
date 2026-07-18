import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminNavbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3 shadow-sm sticky-top">

      <div className="d-flex align-items-center">

        <button
          className="btn btn-outline-light btn-sm d-lg-none me-3"
          onClick={onMenuClick}
        >
          ☰
        </button>

        <Link
          className="navbar-brand fw-bold mb-0"
          to="/admin/dashboard"
        >
          👨‍💼 Admin Panel
        </Link>

      </div>

      <div className="d-flex align-items-center gap-3">

        <span className="text-light">
          Welcome, {user?.sub || user?.name || "Admin"}
        </span>

        <button
          className="btn btn-outline-light btn-sm"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default AdminNavbar;