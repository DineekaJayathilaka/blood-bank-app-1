import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHome = () => {
    navigate('/');
  };

  const handleContact = () => {
    navigate('/contact');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="about-wrapper">
      {/* Header */}
      <header className="about-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK SYSTEM</div>
          <nav className="navigation">
            <button onClick={handleHome} className="nav-link">HOME</button>
            <button className="nav-link active">ABOUT</button>
            <button onClick={handleContact} className="nav-link">CONTACT</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="about-body">
        <h1>About Our Blood Bank Management System</h1>
        <p className="subtitle">Connecting donors, hospitals, and organizations for efficient blood management</p>

        {/* Section 1: System Overview */}
        <section id="overview" className="content-section">
          <h2>System Overview</h2>
          <div className="section-content">
            <p>Our Blood Bank Management System is a comprehensive digital platform designed to streamline blood donation, inventory management, and distribution processes. We connect donors, hospitals, and blood banks to ensure efficient blood supply management and save lives.</p>
            
            <h3>Key Features</h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🩸</div>
                <h4>Donor Management</h4>
                <p>Register donors, track donation history, and manage donor information securely.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🏥</div>
                <h4>Hospital Integration</h4>
                <p>Connect with hospitals for blood requests and real-time inventory updates.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h4>Inventory Tracking</h4>
                <p>Monitor blood stock levels, expiration dates, and blood type availability.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🚨</div>
                <h4>Emergency Alerts</h4>
                <p>Quick response system for urgent blood requirements and emergency situations.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📱</div>
                <h4>Mobile Access</h4>
                <p>Access the system from anywhere with our responsive mobile-friendly interface.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h4>Secure Platform</h4>
                <p>Advanced security measures to protect sensitive medical and donor information.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: How It Works */}
        <section id="how-it-works" className="content-section">
          <h2>How Our System Works</h2>
          <div className="section-content">
            <p>Our blood bank management system operates through a seamless process that connects all stakeholders in the blood donation ecosystem.</p>
            
            <h3>The Process Flow</h3>
            <div className="process-flow">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Donor Registration</h4>
                  <p>Donors register through our platform, providing essential information and medical history.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Blood Collection</h4>
                  <p>Donors visit collection centers where blood is drawn and initial testing is performed.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Testing & Processing</h4>
                  <p>Blood samples undergo comprehensive testing for safety and compatibility.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Inventory Management</h4>
                  <p>Processed blood units are cataloged and stored with detailed tracking information.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">5</div>
                <div className="step-content">
                  <h4>Distribution</h4>
                  <p>Hospitals and medical facilities request blood units through the platform.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">6</div>
                <div className="step-content">
                  <h4>Delivery & Tracking</h4>
                  <p>Blood units are delivered to requesting facilities with complete traceability.</p>
                </div>
              </div>
            </div>

            <h3>Blood Types We Handle</h3>
            <div className="blood-types-grid">
              <div className="blood-type-card">
                <h4>A+</h4>
                <p>Universal recipient, can receive A+ and O+</p>
              </div>
              <div className="blood-type-card">
                <h4>A-</h4>
                <p>Can receive A- and O-</p>
              </div>
              <div className="blood-type-card">
                <h4>B+</h4>
                <p>Can receive B+ and O+</p>
              </div>
              <div className="blood-type-card">
                <h4>B-</h4>
                <p>Can receive B- and O-</p>
              </div>
              <div className="blood-type-card">
                <h4>AB+</h4>
                <p>Universal recipient, can receive all types</p>
              </div>
              <div className="blood-type-card">
                <h4>AB-</h4>
                <p>Can receive AB-, A-, B-, and O-</p>
              </div>
              <div className="blood-type-card">
                <h4>O+</h4>
                <p>Universal donor, can donate to all positive types</p>
              </div>
              <div className="blood-type-card">
                <h4>O-</h4>
                <p>Universal donor, can donate to all blood types</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Benefits & Impact */}
        <section id="benefits" className="content-section">
          <h2>Benefits & Impact</h2>
          <div className="section-content">
            <p>Our blood bank management system delivers significant benefits to all stakeholders in the healthcare ecosystem.</p>
            
            <h3>For Donors</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <h4>Easy Registration</h4>
                <p>Simple online registration process with appointment scheduling.</p>
              </div>
              <div className="benefit-item">
                <h4>Donation History</h4>
                <p>Track your donation history and receive notifications for eligibility.</p>
              </div>
              <div className="benefit-item">
                <h4>Health Monitoring</h4>
                <p>Regular health updates and blood test results access.</p>
              </div>
            </div>

            <h3>For Hospitals</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <h4>Quick Access</h4>
                <p>Immediate access to available blood units and real-time inventory.</p>
              </div>
              <div className="benefit-item">
                <h4>Emergency Response</h4>
                <p>Fast emergency blood requests with priority processing.</p>
              </div>
              <div className="benefit-item">
                <h4>Quality Assurance</h4>
                <p>Guaranteed quality blood products with complete traceability.</p>
              </div>
            </div>

            <h3>For Blood Banks</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <h4>Efficient Management</h4>
                <p>Streamlined inventory management and donor coordination.</p>
              </div>
              <div className="benefit-item">
                <h4>Data Analytics</h4>
                <p>Comprehensive reporting and analytics for better decision making.</p>
              </div>
              <div className="benefit-item">
                <h4>Cost Reduction</h4>
                <p>Reduced operational costs through automated processes.</p>
              </div>
            </div>

            <h3>Community Impact</h3>
            <div className="impact-stats">
              <div className="stat-item">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Lives Saved</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Partner Hospitals</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5,000+</div>
                <div className="stat-label">Registered Donors</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Emergency Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Technology & Security */}
        <section id="technology" className="content-section">
          <h2>Technology & Security</h2>
          <div className="section-content">
            <p>Our system is built with cutting-edge technology and follows the highest security standards to ensure data protection and system reliability.</p>
            
            <h3>Technology Stack</h3>
            <div className="tech-grid">
              <div className="tech-item">
                <h4>Frontend</h4>
                <p>React.js with modern UI/UX design principles</p>
              </div>
              <div className="tech-item">
                <h4>Backend</h4>
                <p>Node.js with Express.js framework</p>
              </div>
              <div className="tech-item">
                <h4>Database</h4>
                <p>MongoDB for flexible data storage</p>
              </div>
              <div className="tech-item">
                <h4>Authentication</h4>
                <p>JWT-based secure authentication system</p>
              </div>
            </div>

            <h3>Security Measures</h3>
            <div className="security-features">
              <div className="security-item">
                <h4>Data Encryption</h4>
                <p>All sensitive data is encrypted using industry-standard protocols.</p>
              </div>
              <div className="security-item">
                <h4>Access Control</h4>
                <p>Role-based access control ensures data privacy and security.</p>
              </div>
              <div className="security-item">
                <h4>Audit Trails</h4>
                <p>Complete audit trails for all system activities and data access.</p>
              </div>
              <div className="security-item">
                <h4>Compliance</h4>
                <p>HIPAA compliant system for healthcare data protection.</p>
              </div>
            </div>

            <h3>System Reliability</h3>
            <ul>
              <li>99.9% uptime guarantee</li>
              <li>Automated backup systems</li>
              <li>Disaster recovery protocols</li>
              <li>24/7 technical support</li>
              <li>Regular security updates</li>
            </ul>
          </div>
        </section>

        {/* Section 5: Get Started */}
        <section id="get-started" className="content-section">
          <h2>Get Started Today</h2>
          <div className="section-content">
            <p>Join our blood bank management system and be part of the solution to save lives through efficient blood management.</p>
            
            <div className="cta-section">
              <h3>Ready to Make a Difference?</h3>
              <p>Whether you're a donor, hospital, or blood bank organization, we have the tools and support you need to get started.</p>
              
              <div className="cta-buttons">
                <button className="cta-button primary" onClick={handleContact}>
                  Contact Us
                </button>
                <button className="cta-button secondary" onClick={handleHome}>
                  Learn More
                </button>
              </div>
              
              <div className="contact-info">
                <h4>Need Immediate Assistance?</h4>
                <p>📞 Emergency Hotline: 1-800-BLOOD-HELP</p>
                <p>📧 Email: support@bloodbanksystem.com</p>
                <p>🌐 Website: www.bloodbanksystem.com</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
};

export default About; 