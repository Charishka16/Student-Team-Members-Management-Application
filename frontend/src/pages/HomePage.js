import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="home-glow"></div>
        <div className="home-content">
        
          <h1 className="home-title">TEAM CHARISHKA</h1>
          <p className="home-subtitle">Welcome to the CHARISHKA Team Management Portal</p>
          <p className="home-desc">
          
          </p>

          <div className="home-card">
            <h2>Manage Team</h2>
            <div className="home-buttons">
              <Link to="/add" className="btn btn-primary">
                ➕ Add Member
              </Link>
              <Link to="/view" className="btn btn-secondary">
                👥 View Members
              </Link>
            </div>
          </div>

          <div className="home-stats">
            <div className="stat-box">
              <span className="stat-icon">🎓</span>
              <span className="stat-label">B.Tech Students</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">💻</span>
              <span className="stat-label">Full Stack Dev</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">🚀</span>
              <span className="stat-label">MERN Stack</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
