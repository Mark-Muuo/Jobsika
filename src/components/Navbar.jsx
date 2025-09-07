import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const Navbar = ({ onNavigate, currentPage, user, userProfile, onSignOut }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  const handleNavClick = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleSignOut = () => {
    if (onSignOut) {
      onSignOut();
    }
    setShowUserMenu(false);
  };

  const getUserDisplayName = () => {
    if (user?.displayName) {
      return user.displayName;
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return 'User';
  };

  const getUserInitials = () => {
    const name = getUserDisplayName();
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  const getUserRole = () => {
    if (userProfile?.role === 'admin') {
      return 'Administrator';
    }
    return 'User';
  };

  const getRoleColor = () => {
    if (userProfile?.role === 'admin') {
      return '#10b981'; // Green for admin
    }
    return '#6b7280'; // Gray for regular user
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
          <img className="navbar-logo-img" src="/jobsika-logo.jpg" alt="Jobsika Logo" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/vite.svg'; }} />
          <h1 className="navbar-logo-text">Jobsika</h1>
        </div>
        <ul className="navbar-menu">
          <li className={`navbar-item ${currentPage === 'home' ? 'active' : ''}`}>
            <button 
              className="navbar-link"
              onClick={() => handleNavClick('home')}
            >
              Home
            </button>
          </li>
          <li className={`navbar-item ${currentPage === 'jobs' ? 'active' : ''}`}>
            <button 
              className="navbar-link"
              onClick={() => handleNavClick('jobs')}
            >
              Jobs
            </button>
          </li>
          <li className={`navbar-item ${currentPage === 'about' ? 'active' : ''}`}>
            <button 
              className="navbar-link"
              onClick={() => handleNavClick('about')}
            >
              About
            </button>
          </li>
        </ul>
        
        {user && (
          <div className="user-menu-container" ref={userMenuRef}>
            <button 
              className="user-menu-trigger"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="user-avatar">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={getUserDisplayName()} />
                ) : (
                  <span>{getUserInitials()}</span>
                )}
              </div>
              <span className="user-name">{getUserDisplayName()}</span>
              <svg 
                className={`dropdown-arrow ${showUserMenu ? 'rotated' : ''}`}
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <polyline points="6,9 12,15 18,9"></polyline>
              </svg>
            </button>
            
            {showUserMenu && (
              <div className="user-menu">
                <div className="user-menu-header">
                  <div className="user-info">
                    <div className="user-avatar">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt={getUserDisplayName()} />
                      ) : (
                        <span>{getUserInitials()}</span>
                      )}
                    </div>
                    <div className="user-details">
                      <p className="user-full-name">{getUserDisplayName()}</p>
                      <p className="user-email">{user.email}</p>
                      <p className="user-role" style={{ color: getRoleColor() }}>
                        {getUserRole()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="user-menu-actions">
                  <button 
                    className="user-menu-item"
                    onClick={handleSignOut}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                      <polyline points="16,17 21,12 16,7"></polyline>
                      <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 