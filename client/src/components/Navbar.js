import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('userName');
    if (token && name) {
      setUser({ name });
    } else if (token) {
      setUser({ name: 'User' });
    } else {
      setUser(null);
    }
    setShowDropdown(false); // Close dropdown on page change
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    setUser(null);
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Gala<span style={{ color: '#a94a1f' }}>Events</span></div>

        <ul className="nav-links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/EventPlanning" className={({ isActive }) => isActive ? 'active' : ''}>Event Planning</NavLink></li>
          <li><NavLink to="/AboutUs" className={({ isActive }) => isActive ? 'active' : ''}>About Us</NavLink></li>
          <li><NavLink to="/Feedback" className={({ isActive }) => isActive ? 'active' : ''}>Feedback</NavLink></li>
        </ul>

        {user ? (
          <div className="user-menu-container">
            <div className="user-profile" onClick={() => setShowDropdown(!showDropdown)}>
              <div className="user-avatar">{user.name ? user.name[0].toUpperCase() : 'U'}</div>
              <span className="user-name">Welcome, {user.name}</span>
              <span className={`arrow-down ${showDropdown ? 'open' : ''}`}>▼</span>
            </div>
            {showDropdown && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <strong>{user.name}</strong>
                </div>
                <hr className="dropdown-divider" />
                <button onClick={handleLogout} className="dropdown-item logout-btn-item">
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="login-btn" onClick={() => navigate('/auth')}>
            Login / Sign Up
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
