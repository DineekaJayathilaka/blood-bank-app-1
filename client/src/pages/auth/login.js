import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setError('');
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value
    });
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Basic form validation
    if (!selectedRole) {
      setError('Please select a role');
      return;
    }

    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Hardcoded credentials for testing
      const validCredentials = {
        admin: { email: 'admin@gmail.com', password: 'admin123' },
        donor: { email: 'donor@gmail.com', password: 'donor123' },
        hospital: { email: 'hospital@gmail.com', password: 'hospital123' },
        organization: { email: 'org@gmail.com', password: 'org123' }
      };
      
      // Check if credentials match
      const roleCredentials = validCredentials[selectedRole];
      
      if (roleCredentials && 
          formData.email === roleCredentials.email && 
          formData.password === roleCredentials.password) {
        
        // Store user info in localStorage
        localStorage.setItem('token', 'mock-jwt-token');
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          role: selectedRole,
          name: selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)
        }));
        
        // Redirect to dashboard
        navigate('/dashboard');
      } else {
        // Show error for incorrect credentials
        setError('Invalid email or password. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">BLOOD BANK</div>
        <ul className="navbar-links">
          <li><a href="/">HOME</a></li>
          <li><a href="/about">ABOUT</a></li>
          <li><a href="/contact">CONTACT</a></li>
        </ul>
      </nav>
      
      <div className="row">
        {/* Left Panel - Login Form */}
        <div className="col-md-4">
          <div className="login-container">
            <h2>LOGIN</h2>
            
            {/* Role Selection */}
            <div className="role-selection">
              <div className="checkbox-grid">
                <div className="checkbox-item">
                  <input 
                    type="checkbox" 
                    id="donor" 
                    checked={selectedRole === 'donor'}
                    onChange={() => handleRoleChange('donor')}
                  />
                  <label htmlFor="donor">Donor</label>
                </div>
                <div className="checkbox-item">
                  <input 
                    type="checkbox" 
                    id="admin" 
                    checked={selectedRole === 'admin'}
                    onChange={() => handleRoleChange('admin')}
                  />
                  <label htmlFor="admin">Admin</label>
                </div>
                <div className="checkbox-item">
                  <input 
                    type="checkbox" 
                    id="organization" 
                    checked={selectedRole === 'organization'}
                    onChange={() => handleRoleChange('organization')}
                  />
                  <label htmlFor="organization">Organization</label>
                </div>
                <div className="checkbox-item">
                  <input 
                    type="checkbox" 
                    id="hospital" 
                    checked={selectedRole === 'hospital'}
                    onChange={() => handleRoleChange('hospital')}
                  />
                  <label htmlFor="hospital">Hospital</label>
                </div>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin}>
              {error && (
                <div className="error-message" style={{ color: 'red', marginBottom: '15px', textAlign: 'center' }}>
                  {error}
                </div>
              )}
              <div className="form-group">
                <label htmlFor="email">Email :</label>
                <input 
                  type="email" 
                  id="email" 
                  className="form-control" 
                  placeholder="Enter your email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password :</label>
                <input 
                  type="password" 
                  id="password" 
                  className="form-control" 
                  placeholder="Enter your password" 
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="btn-container">
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={loading || !selectedRole}
                >
                  {loading ? 'LOGGING IN...' : 'LOGIN'}
                </button>
                <Link to="/register" className="btn btn-secondary">REGISTER</Link>
              </div>
            </form>
          </div>
        </div>

        {/* Right Panel - Clickable Image */}
        <div className="col-md-8">
          <div className="image-container">
            <Link to="/" className="image-link">
              <img 
                src="/assets/images/login1.jpg" 
                alt="Blood Bank Login" 
                className="login-image"
              />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;