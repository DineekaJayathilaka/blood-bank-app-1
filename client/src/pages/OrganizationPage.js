import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OrganizationPage.css';

const OrganizationPage = () => {
  const navigate = useNavigate();
  const [orgData, setOrgData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    organizationType: '',
    address: '',
    contactPerson: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrgData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!orgData.name.trim()) {
      newErrors.name = 'Organization name is required';
    } else if (orgData.name.trim().length < 2) {
      newErrors.name = 'Organization name must be at least 2 characters';
    }

    if (!orgData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orgData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!orgData.password) {
      newErrors.password = 'Password is required';
    } else if (orgData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!orgData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (orgData.password !== orgData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!orgData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!orgData.organizationType) {
      newErrors.organizationType = 'Organization type is required';
    }

    if (!orgData.address) {
      newErrors.address = 'Address is required';
    }

    if (!orgData.contactPerson) {
      newErrors.contactPerson = 'Contact person is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Organization registration data:', orgData);
      alert('Organization registration successful! Redirecting to dashboard...');
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    navigate('/register');
  };

  return (
    <div className="org-container">
      {/* Header */}
      <header className="org-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK</div>
          <nav className="header-nav">
            <a href="/">HOME</a>
            <a href="/about">ABOUT</a>
            <a href="/contact">CONTACT</a>
          </nav>
        </div>
      </header>

      <div className="org-content">
        <div className="org-form-section">
          <div className="org-header-section">
            <button className="back-button" onClick={handleBack}>
              ← Back to Register
            </button>
            <h1 className="org-title">ORGANIZATION REGISTRATION</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="org-form">
            <div className="form-field">
              <label>Organization Name *</label>
              <input
                type="text"
                name="name"
                value={orgData.name}
                onChange={handleInputChange}
                placeholder="Enter organization name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={orgData.email}
                onChange={handleInputChange}
                placeholder="Enter organization email address"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={orgData.password}
                onChange={handleInputChange}
                placeholder="Create organization password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-field">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={orgData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm organization password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <div className="form-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={orgData.phone}
                onChange={handleInputChange}
                placeholder="Enter organization phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-field">
              <label>Organization Type *</label>
              <select
                name="organizationType"
                value={orgData.organizationType}
                onChange={handleInputChange}
                className={errors.organizationType ? 'error' : ''}
              >
                <option value="">Select organization type</option>
                <option value="blood-bank">Blood Bank</option>
                <option value="hospital">Hospital</option>
                <option value="clinic">Medical Clinic</option>
                <option value="laboratory">Laboratory</option>
                <option value="charity">Charity Organization</option>
                <option value="ngo">NGO</option>
                <option value="government">Government Agency</option>
              </select>
              {errors.organizationType && <span className="error-message">{errors.organizationType}</span>}
            </div>

            <div className="form-field">
              <label>Address *</label>
              <textarea
                name="address"
                value={orgData.address}
                onChange={handleInputChange}
                placeholder="Enter organization address"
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
                value={orgData.contactPerson}
                onChange={handleInputChange}
                placeholder="Enter contact person name"
                className={errors.contactPerson ? 'error' : ''}
              />
              {errors.contactPerson && <span className="error-message">{errors.contactPerson}</span>}
            </div>

            <button type="submit" className="org-register-button">
              REGISTER ORGANIZATION
            </button>
          </form>
        </div>

        <div className="org-graphic-section">
          <div className="image-container">
            <img 
              src="/assets/images/login1.jpg" 
              alt="Organization Blood Bank" 
              className="org-logo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationPage; 