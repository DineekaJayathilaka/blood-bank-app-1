import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HospitalPage.css';

const HospitalPage = () => {
  const navigate = useNavigate();
  const [hospitalData, setHospitalData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    hospitalType: '',
    address: '',
    contactPerson: '',
    licenseNumber: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHospitalData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!hospitalData.name.trim()) {
      newErrors.name = 'Hospital name is required';
    } else if (hospitalData.name.trim().length < 2) {
      newErrors.name = 'Hospital name must be at least 2 characters';
    }

    if (!hospitalData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(hospitalData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!hospitalData.password) {
      newErrors.password = 'Password is required';
    } else if (hospitalData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!hospitalData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (hospitalData.password !== hospitalData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!hospitalData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!hospitalData.hospitalType) {
      newErrors.hospitalType = 'Hospital type is required';
    }

    if (!hospitalData.address) {
      newErrors.address = 'Address is required';
    }

    if (!hospitalData.contactPerson) {
      newErrors.contactPerson = 'Contact person is required';
    }

    if (!hospitalData.licenseNumber) {
      newErrors.licenseNumber = 'License number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Hospital registration data:', hospitalData);
      alert('Hospital registration successful! Redirecting to dashboard...');
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    navigate('/register');
  };

  return (
    <div className="hospital-container">
      {/* Header */}
      <header className="hospital-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK</div>
          <nav className="header-nav">
            <a href="/">HOME</a>
            <a href="/about">ABOUT</a>
            <a href="/contact">CONTACT</a>
          </nav>
        </div>
      </header>

      <div className="hospital-content">
        <div className="hospital-form-section">
          <div className="hospital-header-section">
            <button className="back-button" onClick={handleBack}>
              ← Back to Register
            </button>
            <h1 className="hospital-title">HOSPITAL REGISTRATION</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="hospital-form">
            <div className="form-field">
              <label>Hospital Name *</label>
              <input
                type="text"
                name="name"
                value={hospitalData.name}
                onChange={handleInputChange}
                placeholder="Enter hospital name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={hospitalData.email}
                onChange={handleInputChange}
                placeholder="Enter hospital email address"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={hospitalData.password}
                onChange={handleInputChange}
                placeholder="Create hospital password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-field">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={hospitalData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm hospital password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <div className="form-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={hospitalData.phone}
                onChange={handleInputChange}
                placeholder="Enter hospital phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-field">
              <label>Hospital Type *</label>
              <select
                name="hospitalType"
                value={hospitalData.hospitalType}
                onChange={handleInputChange}
                className={errors.hospitalType ? 'error' : ''}
              >
                <option value="">Select hospital type</option>
                <option value="general">General Hospital</option>
                <option value="specialized">Specialized Hospital</option>
                <option value="teaching">Teaching Hospital</option>
                <option value="private">Private Hospital</option>
                <option value="public">Public Hospital</option>
                <option value="emergency">Emergency Hospital</option>
                <option value="pediatric">Pediatric Hospital</option>
                <option value="maternity">Maternity Hospital</option>
              </select>
              {errors.hospitalType && <span className="error-message">{errors.hospitalType}</span>}
            </div>

            <div className="form-field">
              <label>License Number *</label>
              <input
                type="text"
                name="licenseNumber"
                value={hospitalData.licenseNumber}
                onChange={handleInputChange}
                placeholder="Enter hospital license number"
                className={errors.licenseNumber ? 'error' : ''}
              />
              {errors.licenseNumber && <span className="error-message">{errors.licenseNumber}</span>}
            </div>

            <div className="form-field">
              <label>Address *</label>
              <textarea
                name="address"
                value={hospitalData.address}
                onChange={handleInputChange}
                placeholder="Enter hospital address"
                className={errors.address ? 'error' : ''}
                rows="3"
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-field">
              <label>Contact Person *</label>
              <input
                type="text"
                name="contactPerson"
                value={hospitalData.contactPerson}
                onChange={handleInputChange}
                placeholder="Enter contact person name"
                className={errors.contactPerson ? 'error' : ''}
              />
              {errors.contactPerson && <span className="error-message">{errors.contactPerson}</span>}
            </div>

            <button type="submit" className="hospital-register-button">
              REGISTER HOSPITAL
            </button>
          </form>
        </div>

        <div className="hospital-graphic-section">
          <div className="image-container">
            <img 
              src="/assets/images/login1.jpg" 
              alt="Hospital Blood Bank" 
              className="hospital-logo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalPage; 