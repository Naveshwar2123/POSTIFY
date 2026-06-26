import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiMenu, HiX } from 'react-icons/hi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Postify</span>
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/profile-optimizer" className="nav-link" onClick={() => setMenuOpen(false)}>Profile</Link>
              <Link to="/progress" className="nav-link" onClick={() => setMenuOpen(false)}>Progress</Link>
              <Link to="/pricing" className="nav-link" onClick={() => setMenuOpen(false)}>Pricing</Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/pricing" className="nav-link" onClick={() => setMenuOpen(false)}>Pricing</Link>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                <button className="btn btn-ghost btn-sm">Login</button>
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                <button className="btn btn-primary btn-sm">Sign Up</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
