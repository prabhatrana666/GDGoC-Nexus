import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../firebase/auth';
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaHome, FaCalendar, FaUsers, FaBullhorn, FaTrophy } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, userData } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: <FaHome /> },
    { path: '/events', label: 'Events', icon: <FaCalendar /> },
    { path: '/members', label: 'Members', icon: <FaUsers /> },
    { path: '/announcements', label: 'Announcements', icon: <FaBullhorn /> },
    { path: '/leaderboard', label: 'Leaderboard', icon: <FaTrophy /> },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/dashboard" className="nav-logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">GDGoC</span>
          <span className="logo-sub">ConnectHub</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {user && navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="nav-link"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        {/* User Section */}
        <div className="nav-user">
          {user ? (
            <>
              <div className="user-info">
                <div className="user-avatar">
                  {userData?.displayName?.charAt(0) || 'U'}
                </div>
                <div className="user-details">
                  <span className="user-name">{userData?.displayName || 'User'}</span>
                  <span className="user-role">{userData?.role || 'Member'}</span>
                </div>
              </div>
              <button onClick={handleLogout} className="logout-btn" title="Logout">
                <FaSignOutAlt />
              </button>
            </>
          ) : (
            <Link to="/login" className="login-btn">Login</Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && user && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="mobile-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          <button onClick={handleLogout} className="mobile-logout">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;