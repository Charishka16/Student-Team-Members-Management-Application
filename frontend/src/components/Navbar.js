import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">⚡ TEAM BLUE</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/add" className={location.pathname === '/add' ? 'active' : ''}>Add Member</Link>
        <Link to="/view" className={location.pathname === '/view' ? 'active' : ''}>View Members</Link>
      </div>
    </nav>
  );
}

export default Navbar;
