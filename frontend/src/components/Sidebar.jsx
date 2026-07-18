import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/cars', label: 'Cars', icon: '🚘' },
  { to: '/services', label: 'Services', icon: '🧽' },
  { to: '/bookings', label: 'Bookings', icon: '📅' },
  { to: '/payments', label: 'Payments', icon: '💳' },
];

function Sidebar({ isOpen = true, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin' || user?.is_admin;

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate('/login');
  };

  return (
    <>
      <div className={`sidebar-panel ${isOpen ? 'open' : ''}`} role="navigation" aria-label="Sidebar navigation">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🚗</div>
          <div>
            <h4>CarWash</h4>
            <p>Management Suite</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">Main</p>
          <div className="d-grid gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <span>{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {isAdmin && (
          <div className="sidebar-section">
            <p className="sidebar-label">Admin</p>
            <NavLink
              to="/admin/dashboard"
              onClick={onClose}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span>👨‍💼</span>
              Admin
            </NavLink>
          </div>
        )}

        <div className="sidebar-footer">
          <button className="btn btn-outline-danger w-100" onClick={handleLogout}>
            <span>🚪</span>
            Logout
          </button>
        </div>
      </div>
      <div className={`mobile-sidebar-backdrop ${isOpen ? 'show' : ''}`} onClick={onClose} />
    </>
  );
}

export default Sidebar;
