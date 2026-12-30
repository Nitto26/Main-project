import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="brand">
          Placement Platform
        </Link>
        {user ? (
          <nav className="nav-links">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/admissions">Admissions</Link>
            <Link to="/career">Career</Link>
            <Link to="/interviews">Interviews</Link>
            <Link to="/placement">Placement</Link>
            <span className="role-badge">{user.role}</span>
            <button type="button" onClick={handleLogout} className="btn-secondary">
              Logout
            </button>
          </nav>
        ) : (
          <nav className="nav-links">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
