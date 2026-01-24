import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Contact.css';


const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    console.log('Contact page loaded successfully!');
  }, []);

  useEffect(() => {
    const wrapper = document.querySelector('.contact-wrapper');
    const handleScroll = () => {
      if (wrapper) {
        setShowScrollTop(wrapper.scrollTop > 300);
      }
    };
    if (wrapper) {
      wrapper.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (wrapper) {
        wrapper.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    const wrapper = document.querySelector('.contact-wrapper');
    if (wrapper) {
      wrapper.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHome = () => {
    navigate('/');
  };

  const handleAbout = () => {
    navigate('/about');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);

    setFormData({ name: '', email: '', mobile: '', message: '' });
  };

  return (
    <div className="contact-wrapper">
      {/* Header */}
      <header className="contact-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK</div>
          <nav className="navigation">
            <button onClick={handleHome} className="nav-link">HOME</button>
            <button onClick={handleAbout} className="nav-link">ABOUT</button>
            <button className="nav-link active">CONTACT</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="contact-body">
        <h1>Contact With Us</h1>
        
        <div className="contact-content">
          {/* Map Section */}
          <div className="map-section">
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.63162500000!2d79.78616400000000!3d6.92707900000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blood Bank Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="form-section">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name :</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email :</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mobile">Mobile Number :</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your mobile number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message :</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your message"
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Test Section to verify rendering */}
        <div style={{ background: 'red', color: 'white', padding: '20px', margin: '20px 0', textAlign: 'center' }}>
          <h2>TEST SECTION - If you can see this, the page is working!</h2>
          <p>All sections should be visible below this test section.</p>
        </div>

        {/* Emergency Contact Section */}
        <section className="emergency-section">
          <h2>Emergency Contacts</h2>
          <div className="emergency-grid">
            <div className="emergency-card">
              <div className="emergency-icon">🚨</div>
              <h3>24/7 Emergency Hotline</h3>
              <p className="emergency-number">+94 11 236 9931</p>
              <p>Available round the clock for urgent blood requirements</p>
            </div>
            <div className="emergency-card">
              <div className="emergency-icon">🏥</div>
              <h3>Hospital Direct Line</h3>
              <p className="emergency-number">+94 11 236 9932</p>
              <p>Direct connection for hospital blood requests</p>
            </div>
            <div className="emergency-card">
              <div className="emergency-icon">📱</div>
              <h3>WhatsApp Emergency</h3>
              <p className="emergency-number">+94 77 123 4567</p>
              <p>Quick response via WhatsApp for urgent cases</p>
            </div>
          </div>
        </section>

        {/* Operating Hours Section */}
        <section className="hours-section">
          <h2>Operating Hours</h2>
          <div className="hours-content">
            <div className="hours-grid">
              <div className="day-schedule">
                <h3>Monday - Friday</h3>
                <p className="time">8:00 AM - 8:00 PM</p>
                <p className="note">Full blood donation services</p>
              </div>
              <div className="day-schedule">
                <h3>Saturday</h3>
                <p className="time">8:00 AM - 6:00 PM</p>
                <p className="note">Limited services</p>
              </div>
              <div className="day-schedule">
                <h3>Sunday</h3>
                <p className="time">9:00 AM - 4:00 PM</p>
                <p className="note">Emergency services only</p>
              </div>
              <div className="day-schedule special">
                <h3>24/7 Emergency</h3>
                <p className="time">Always Available</p>
                <p className="note">For urgent blood requirements</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">🩸</div>
              <h3>Blood Donation</h3>
              <p>Safe and comfortable blood donation process with professional staff</p>
            </div>
            <div className="service-item">
              <div className="service-icon">🔬</div>
              <h3>Blood Testing</h3>
              <p>Comprehensive blood testing and screening for safety</p>
            </div>
            <div className="service-item">
              <div className="service-icon">🚚</div>
              <h3>Blood Delivery</h3>
              <p>Emergency blood delivery to hospitals and medical facilities</p>
            </div>
            <div className="service-item">
              <div className="service-icon">📊</div>
              <h3>Blood Inventory</h3>
              <p>Real-time blood inventory management and tracking</p>
            </div>
            <div className="service-item">
              <div className="service-icon">👥</div>
              <h3>Donor Management</h3>
              <p>Comprehensive donor registration and management system</p>
            </div>
            <div className="service-item">
              <div className="service-icon">🏥</div>
              <h3>Hospital Support</h3>
              <p>24/7 support for hospitals and medical institutions</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-content">
            <div className="faq-item">
              <h3>How often can I donate blood?</h3>
              <p>You can donate whole blood every 56 days (8 weeks). For platelets, you can donate every 7 days.</p>
            </div>
            <div className="faq-item">
              <h3>What are the requirements to donate blood?</h3>
              <p>You must be at least 18 years old, weigh at least 110 pounds, and be in good health. You'll need to pass a health screening.</p>
            </div>
            <div className="faq-item">
              <h3>How long does the donation process take?</h3>
              <p>The entire process takes about 45-60 minutes, including registration, health screening, donation, and recovery.</p>
            </div>
            <div className="faq-item">
              <h3>Is it safe to donate blood?</h3>
              <p>Yes, blood donation is very safe. We use sterile, disposable equipment for each donation.</p>
            </div>
            <div className="faq-item">
              <h3>What happens to my donated blood?</h3>
              <p>Your blood is tested, processed, and stored until needed by patients in hospitals and medical facilities.</p>
            </div>
            <div className="faq-item">
              <h3>Can I donate if I have a cold or flu?</h3>
              <p>No, you should wait until you're feeling well and symptom-free for at least 24 hours before donating.</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <h2>What Our Donors Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The staff was very professional and made the donation process comfortable. I'm proud to be a regular donor."</p>
              </div>
              <div className="testimonial-author">
                <h4>Sarah Johnson</h4>
                <span>Regular Donor</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Quick and efficient service. The emergency response team helped save a life when we needed blood urgently."</p>
              </div>
              <div className="testimonial-author">
                <h4>Dr. Michael Chen</h4>
                <span>Hospital Director</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The online registration system is so convenient. I can schedule my donations easily and track my donation history."</p>
              </div>
              <div className="testimonial-author">
                <h4>Lisa Rodriguez</h4>
                <span>Blood Donor</span>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Lives Saved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">25,000+</div>
              <div className="stat-label">Donors Registered</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100+</div>
              <div className="stat-label">Partner Hospitals</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Service</div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer - Now outside the contact-body div */}
      <footer className="contact-footer">
        <div className="footer-content">
          <h2>Contact us</h2>
          
          <div className="footer-info">
            <div className="address-section">
              <h3>Address :</h3>
              <p>Blood Center,</p>
              <p>No. 555/5D,</p>
              <p>Elvitigala Mawatha,</p>
              <p>Narahenpita,</p>
              <p>Colombo 05,</p>
              <p>Sri Lanka.</p>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <h3>Telephone :</h3>
                <p>+94 11 236 9931</p>
              </div>
              
              <div className="contact-item">
                <h3>Fax :</h3>
                <p>+94 11 236 9939</p>
              </div>
              
              <div className="contact-item">
                <h3>Email :</h3>
                <p>info@nbts.health.gov.lk</p>
              </div>

              <div className="social-media">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://wa.me/94112369931" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} title="Scroll to top">↑</button>
      )}
    </div>
  );
};

export default Contact; 