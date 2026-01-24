import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPage.css';

const AdminPage = () => {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    department: '',
    role: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAdminData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!adminData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!adminData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!adminData.password) {
      newErrors.password = 'Password is required';
    } else if (adminData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!adminData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (adminData.password !== adminData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!adminData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!adminData.department) {
      newErrors.department = 'Department is required';
    }

    if (!adminData.role) {
      newErrors.role = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Admin registration data:', adminData);
      alert('Admin registration successful! Redirecting to dashboard...');
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    navigate('/register');
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <header className="admin-header">
        <div className="header-content">
          <div className="logo">BLOOD BANK</div>
          <nav className="header-nav">
            <a href="/">HOME</a>
            <a href="/about">ABOUT</a>
            <a href="/contact">CONTACT</a>
          </nav>
        </div>
      </header>

      <div className="admin-content">
        <div className="admin-form-section">
          <div className="admin-header-section">
            <button className="back-button" onClick={handleBack}>
              ← Back to Register
            </button>
            <h1 className="admin-title">ADMIN REGISTRATION</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-field">
              <label>Admin Name *</label>
              <input
                type="text"
                name="name"
                value={adminData.name}
                onChange={handleInputChange}
                placeholder="Enter admin full name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={adminData.email}
                onChange={handleInputChange}
                placeholder="Enter admin email address"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={adminData.password}
                onChange={handleInputChange}
                placeholder="Create admin password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-field">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={adminData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm admin password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <div className="form-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={adminData.phone}
                onChange={handleInputChange}
                placeholder="Enter admin phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-field">
              <label>Department *</label>
              <select
                name="department"
                value={adminData.department}
                onChange={handleInputChange}
                className={errors.department ? 'error' : ''}
              >
                <option value="">Select department</option>
                <option value="blood-collection">Blood Collection</option>
                <option value="laboratory">Laboratory</option>
                <option value="inventory">Inventory Management</option>
                <option value="donor-services">Donor Services</option>
                <option value="quality-control">Quality Control</option>
                <option value="administration">Administration</option>
              </select>
              {errors.department && <span className="error-message">{errors.department}</span>}
            </div>

            <div className="form-field">
              <label>Admin Role *</label>
              <select
                name="role"
                value={adminData.role}
                onChange={handleInputChange}
                className={errors.role ? 'error' : ''}
              >
                <option value="">Select admin role</option>
                <option value="super-admin">Super Administrator</option>
                <option value="department-admin">Department Administrator</option>
                <option value="lab-manager">Laboratory Manager</option>
                <option value="inventory-manager">Inventory Manager</option>
                <option value="quality-manager">Quality Manager</option>
              </select>
              {errors.role && <span className="error-message">{errors.role}</span>}
            </div>

            <button type="submit" className="admin-register-button">
              REGISTER ADMIN
            </button>
          </form>
        </div>

        <div className="admin-graphic-section">
          <div className="image-container">
            <img 
              src="/assets/images/login1.jpg" 
              alt="Admin Blood Bank" 
              className="admin-logo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage; 