import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : "/dashboard";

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
          to={dashboardPath}
        >
          🚗 CarWash
        </Link>

        <Link
          to={user?.role === "admin" ? "/admin/services" : "/cars"}
          className="nav-link text-light d-none d-md-inline ms-3"
        >
          {user?.role === "admin" ? "Services" : "Cars"}
        </Link>

      </div>

      <div className="d-flex align-items-center gap-2">

        <span className="text-light d-none d-md-inline">
          Hi, {user?.sub || user?.name || "User"}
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

export default Navbar;