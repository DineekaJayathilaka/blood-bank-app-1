import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">BLOOD BANK</div>
        <ul className="navbar-links">
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/about">ABOUT</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
        </ul>
      </nav>
      
      <div className="homepage-container">
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Blood Bank</h1>
            <p className="hero-subtitle">Saving Lives Through Blood Donation</p>
            <p className="hero-description">
              Join us in our mission to provide safe and reliable blood supply to those in need. 
              Every donation counts and can save up to three lives.
            </p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary">Login</Link>
              <Link to="/register" className="btn btn-secondary">Register</Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="/assets/images/login2.jpg" 
              alt="Blood Donation" 
              className="homepage-image"
            />
          </div>
        </div>
        
        <div className="features-section">
          <h2 className="section-title">Why Donate Blood?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🩸</div>
              <h3>Save Lives</h3>
              <p>Your blood donation can save up to three lives and help patients in emergency situations.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>Medical Support</h3>
              <p>Blood is needed for surgeries, cancer treatments, and various medical procedures.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Community Health</h3>
              <p>Regular blood donations help maintain a stable blood supply for our community.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Quick Process</h3>
              <p>The donation process is safe, simple, and takes only about 10-15 minutes.</p>
            </div>
          </div>
        </div>
        
        <div className="stats-section">
          <h2 className="section-title">Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Lives Saved</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5,000+</div>
              <div className="stat-label">Donors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Partner Hospitals</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Support</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
