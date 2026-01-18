import React from 'react';
import './style.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* LEFT SIDE: Logo & App Name */}
      <div className="navbar-brand">
        <div className="logo-icon">
          {/* Simple SVG Logo */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="app-name">InsightFlow</span>
      </div>

      {/* RIGHT SIDE: User Profile & Actions */}
      <div className="navbar-actions">
        <button className="icon-btn">
            {/* Notification Bell Icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
        </button>
        
        <div className="user-profile">
            <div className="avatar">A</div>
            <span className="user-name">Admin</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;