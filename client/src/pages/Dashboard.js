import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const content = document.querySelector('.dashboard-content');
      if (content) {
        setShowScrollTop(content.scrollTop > 300);
      }
    };

    const content = document.querySelector('.dashboard-content');
    if (content) {
      content.addEventListener('scroll', handleScroll);
      return () => content.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavigation = (section) => {
    if (section === 'donor') {
      navigate('/donor-inventory');
    } else if (section === 'hospital') {
      navigate('/hospital-inventory');
    } else if (section === 'organization') {
      navigate('/organization-inventory');
    } else if (section === 'admin') {
      navigate('/admin-inventory');
    } else if (section === 'inventory') {
      navigate('/inventory-overview');
    } else {
      setActiveSection(section);
      // Scroll to top when changing sections
      const content = document.querySelector('.dashboard-content');
      if (content) {
        content.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleLogout = () => {
    navigate('/');
  };

  const scrollToTop = () => {
    const content = document.querySelector('.dashboard-content');
    if (content) {
      content.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="dashboard-container">
      {/* Top Navigation Bar */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK</div>
          <nav className="header-nav">
            <a href="/">HOME</a>
            <a href="/about">ABOUT</a>
            <a href="/contact">CONTACT</a>
          </nav>
        </div>
      </header>

      <div className="dashboard-main">
        {/* Left Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-section">
              <h3 className="sidebar-title">Navigation</h3>
              <ul className="sidebar-menu">
                <li 
                  className={`sidebar-item ${activeSection === 'inventory' ? 'active' : ''}`}
                  onClick={() => handleNavigation('inventory')}
                >
                  <div className="sidebar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                      <path d="M12 6c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"/>
                    </svg>
                  </div>
                  <span>Inventory</span>
                </li>
                
                <li 
                  className={`sidebar-item ${activeSection === 'donor' ? 'active' : ''}`}
                  onClick={() => handleNavigation('donor')}
                >
                  <div className="sidebar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <span>Dorner</span>
                </li>
                
                <li 
                  className={`sidebar-item ${activeSection === 'hospital' ? 'active' : ''}`}
                  onClick={() => handleNavigation('hospital')}
                >
                  <div className="sidebar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.96.76 1.58V19z"/>
                    </svg>
                  </div>
                  <span>Hospital</span>
                </li>
                
                <li 
                  className={`sidebar-item ${activeSection === 'organization' ? 'active' : ''}`}
                  onClick={() => handleNavigation('organization')}
                >
                  <div className="sidebar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/>
                    </svg>
                  </div>
                  <span>Organization</span>
                </li>
                
                <li 
                  className={`sidebar-item ${activeSection === 'admin' ? 'active' : ''}`}
                  onClick={() => handleNavigation('admin')}
                >
                  <div className="sidebar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                  <span>Admin</span>
                </li>
              </ul>
            </div>
            
            <div className="sidebar-footer">
              <button className="logout-button" onClick={handleLogout}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-content">
          <div className="content-header">
            <h1 className="content-title">
              {activeSection === 'inventory' && 'Inventory Management'}
              {activeSection === 'donor' && 'Donor Management'}
              {activeSection === 'hospital' && 'Hospital Management'}
              {activeSection === 'organization' && 'Organization Management'}
              {activeSection === 'admin' && 'Admin Management'}
              {activeSection === 'dashboard' && 'Welcome to Blood Bank Dashboard'}
            </h1>
            <p className="content-subtitle">
              {activeSection === 'inventory' && 'Manage blood inventory, track supplies, and monitor stock levels'}
              {activeSection === 'donor' && 'Register donors, manage donor information, and track donations'}
              {activeSection === 'hospital' && 'Manage hospital partnerships and blood requests'}
              {activeSection === 'organization' && 'Manage organization partnerships and collaborations'}
              {activeSection === 'admin' && 'Manage admin users, roles, and system permissions'}
              {activeSection === 'dashboard' && 'Select a section from the sidebar to get started'}
            </p>
          </div>

          <div className="content-body">
            {activeSection === 'dashboard' && (
              <div className="welcome-section">
                <div className="welcome-card">
                  <h2>Welcome to Blood Bank Management System</h2>
                  <p>This dashboard provides comprehensive management tools for blood bank operations.</p>
                  <div className="feature-grid">
                    <div className="feature-item">
                      <h3>Inventory</h3>
                      <p>Track blood supplies and manage inventory levels</p>
                    </div>
                    <div className="feature-item">
                      <h3>Donors</h3>
                      <p>Manage donor registrations and donation records</p>
                    </div>
                    <div className="feature-item">
                      <h3>Hospitals</h3>
                      <p>Coordinate with hospitals and manage blood requests</p>
                    </div>
                    <div className="feature-item">
                      <h3>Organizations</h3>
                      <p>Manage partnerships with organizations</p>
                    </div>
                    <div className="feature-item">
                      <h3>Admin</h3>
                      <p>Manage admin users, roles, and system permissions</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'inventory' && (
              <div className="section-content">
                <h2>Inventory Management</h2>
                <p>This section will contain inventory management features.</p>
                
                <div className="content-sections">
                  <div className="content-section">
                    <h3>Blood Stock Overview</h3>
                    <p>Monitor current blood stock levels across all blood types and manage inventory efficiently.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Stock Alerts</h3>
                    <p>Set up automated alerts for low stock levels and critical blood type shortages.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Inventory Reports</h3>
                    <p>Generate detailed reports on blood inventory, usage patterns, and stock movements.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Supply Chain Management</h3>
                    <p>Track blood supply chain from collection to distribution and ensure quality control.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Storage Management</h3>
                    <p>Monitor storage conditions, expiration dates, and maintain optimal storage environments.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Quality Control</h3>
                    <p>Implement quality control measures and track blood product quality throughout the process.</p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'donor' && (
              <div className="section-content">
                <h2>Donor Management</h2>
                <p>This section will contain donor management features.</p>
                
                <div className="content-sections">
                  <div className="content-section">
                    <h3>Donor Registration</h3>
                    <p>Register new donors and maintain comprehensive donor profiles with medical history.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Donation Scheduling</h3>
                    <p>Schedule blood donation appointments and manage donor availability.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Donor Records</h3>
                    <p>Maintain detailed records of all donations, donor health status, and donation history.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Donor Communication</h3>
                    <p>Send notifications, reminders, and updates to donors about their donation status.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Donor Analytics</h3>
                    <p>Analyze donor patterns, retention rates, and optimize donor recruitment strategies.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Donor Recognition</h3>
                    <p>Implement donor recognition programs and track donor achievements and milestones.</p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'hospital' && (
              <div className="section-content">
                <h2>Hospital Management</h2>
                <p>This section will contain hospital management features.</p>
                
                <div className="content-sections">
                  <div className="content-section">
                    <h3>Hospital Partnerships</h3>
                    <p>Manage partnerships with hospitals and coordinate blood supply agreements.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Blood Requests</h3>
                    <p>Process and track blood requests from hospitals and ensure timely delivery.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Emergency Orders</h3>
                    <p>Handle emergency blood orders and prioritize urgent requests from hospitals.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Hospital Analytics</h3>
                    <p>Analyze hospital blood usage patterns and optimize supply distribution.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Quality Assurance</h3>
                    <p>Ensure blood products meet hospital quality standards and regulatory requirements.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Communication Hub</h3>
                    <p>Maintain communication channels with hospitals for coordination and updates.</p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'organization' && (
              <div className="section-content">
                <h2>Organization Management</h2>
                <p>This section will contain organization management features.</p>
                
                <div className="content-sections">
                  <div className="content-section">
                    <h3>Organization Partnerships</h3>
                    <p>Manage partnerships with various organizations and coordinate collaborative efforts.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Event Management</h3>
                    <p>Organize blood donation drives and events in collaboration with partner organizations.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Resource Sharing</h3>
                    <p>Coordinate resource sharing and joint initiatives with partner organizations.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Collaboration Tools</h3>
                    <p>Provide tools and platforms for effective collaboration with partner organizations.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Performance Tracking</h3>
                    <p>Track the performance and impact of organizational partnerships and initiatives.</p>
                  </div>
                  
                  <div className="content-section">
                    <h3>Communication Management</h3>
                    <p>Maintain effective communication channels with all partner organizations.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
};

export default Dashboard; 