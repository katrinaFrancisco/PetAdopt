import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    setCurrentUser(user);
  }, []);

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setShowDropdown(false);
    navigate('/login');
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo-wrap">
          <img src="/Images/pawlogo.svg" alt="Paw" className="paw-icon" />
          <img src="/Images/PAWtner.svg" alt="PAWtner" className="logo-text" />
        </div>

        <div className="menu">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Services</a>
          <a href="#" className="nav-link">Contact</a>
        </div>

        {currentUser ? (
          <div className="user-profile" ref={dropdownRef}>
            <div className="profile-trigger" onClick={toggleDropdown}>
              <div className="user-info">
                <span className="user-name">{currentUser.name} {currentUser.surname}</span>
              </div>
              <div className="dropdown-arrow">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            {showDropdown && (
              <div className="profile-dropdown">
                <div className="dropdown-item" onClick={handleLogout}>
                  <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button type="button" className="login-btn">Login</button>
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;