import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminInventory.css';

const AdminInventory = () => {
  const navigate = useNavigate();
  const [adminUsers, setAdminUsers] = useState(() => {
    // Load admin users from localStorage on component mount
    const savedAdmins = localStorage.getItem('adminUsers');
    if (savedAdmins) {
      return JSON.parse(savedAdmins);
    }
    // Default admin users if no data in localStorage
    return [
      {
        id: 1,
        name: "John Admin",
        email: "john.admin@bloodbank.com",
        department: "Blood Collection",
        role: "Super Administrator",
        phone: "+1-555-0123",
        dateAdded: "12/15/2024",
        status: "Active"
      },
      {
        id: 2,
        name: "Sarah Manager",
        email: "sarah.manager@bloodbank.com",
        department: "Laboratory",
        role: "Laboratory Manager",
        phone: "+1-555-0124",
        dateAdded: "12/14/2024",
        status: "Active"
      },
      {
        id: 3,
        name: "Michael Supervisor",
        email: "michael.supervisor@bloodbank.com",
        department: "Inventory Management",
        role: "Inventory Manager",
        phone: "+1-555-0125",
        dateAdded: "12/13/2024",
        status: "Active"
      },
      {
        id: 4,
        name: "Emily Coordinator",
        email: "emily.coordinator@bloodbank.com",
        department: "Donor Services",
        role: "Department Administrator",
        phone: "+1-555-0126",
        dateAdded: "12/12/2024",
        status: "Active"
      },
      {
        id: 5,
        name: "David Controller",
        email: "david.controller@bloodbank.com",
        department: "Quality Control",
        role: "Quality Manager",
        phone: "+1-555-0127",
        dateAdded: "12/11/2024",
        status: "Active"
      }
    ];
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  const departments = [
    'Blood Collection',
    'Laboratory', 
    'Inventory Management',
    'Donor Services',
    'Quality Control',
    'Administration'
  ];

  const roles = [
    'Super Administrator',
    'Department Administrator',
    'Laboratory Manager',
    'Inventory Manager',
    'Quality Manager',
    'System Administrator'
  ];

  // Save admin users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('adminUsers', JSON.stringify(adminUsers));
  }, [adminUsers]);

  useEffect(() => {
    const handleScroll = () => {
      const wrapper = document.querySelector('.admin-inventory-wrapper');
      if (wrapper) {
        setShowScrollTop(wrapper.scrollTop > 300);
      }
    };

    const wrapper = document.querySelector('.admin-inventory-wrapper');
    if (wrapper) {
      wrapper.addEventListener('scroll', handleScroll);
      return () => wrapper.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newAdmin = {
        id: Date.now(),
        ...formData,
        dateAdded: new Date().toLocaleDateString(),
        status: 'Active'
      };

      setAdminUsers(prev => [...prev, newAdmin]);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        role: '',
        password: '',
        confirmPassword: ''
      });
      
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    setAdminUsers(prev => prev.filter(admin => admin.id !== id));
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const scrollToTop = () => {
    const wrapper = document.querySelector('.admin-inventory-wrapper');
    if (wrapper) {
      wrapper.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="admin-inventory-wrapper">
      <div className="admin-inventory-header">
        <div className="header-left">
          <button className="back-button" onClick={handleBack}>
            ← Back to Dashboard
          </button>
          <h1>Admin Management</h1>
        </div>
      </div>

      <div className="admin-inventory-body">
        <div className="inventory-form-section">
          <h2>Add New Admin User</h2>
          <form onSubmit={handleSubmit} className="inventory-form">
            <div className="form-group">
              <label htmlFor="name">Admin Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter admin full name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter admin email address"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="department">Department *</label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className={errors.department ? 'error' : ''}
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              {errors.department && <span className="error-message">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="role">Admin Role *</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className={errors.role ? 'error' : ''}
              >
                <option value="">Select Role</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              {errors.role && <span className="error-message">{errors.role}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="add-inventory-btn">
              Add Admin User
            </button>
          </form>
        </div>

        <div className="inventory-list-section">
          <h2>Current Admin Users</h2>
          {adminUsers.length === 0 ? (
            <div className="empty-inventory">
              <p>No admin users added yet.</p>
              <p>Add your first admin user using the form above.</p>
            </div>
          ) : (
            <div className="inventory-grid">
              {adminUsers.map(admin => (
                <div key={admin.id} className="inventory-card">
                  <div className="inventory-header">
                    <h3>{admin.name}</h3>
                    <span className={`role-badge ${admin.role.toLowerCase().replace(/\s+/g, '-')}`}>
                      {admin.role}
                    </span>
                  </div>
                  <div className="inventory-details">
                    <p><strong>Email:</strong> {admin.email}</p>
                    <p><strong>Phone:</strong> {admin.phone}</p>
                    <p><strong>Department:</strong> {admin.department}</p>
                    <p><strong>Date Added:</strong> {admin.dateAdded}</p>
                    <p><strong>Status:</strong> <span className="status-active">{admin.status}</span></p>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(admin.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Additional content to ensure scrolling */}
          <div className="additional-content">
            <h3>Admin Management Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h4>User Permissions</h4>
                <ul>
                  <li>Super Administrators have full system access</li>
                  <li>Department Administrators manage their specific departments</li>
                  <li>Managers oversee specific operational areas</li>
                  <li>Regular admins have limited access based on role</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Security Requirements</h4>
                <ul>
                  <li>All passwords must be at least 8 characters</li>
                  <li>Use strong, unique passwords for each account</li>
                  <li>Regular password updates are required</li>
                  <li>Two-factor authentication is recommended</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Account Management</h4>
                <ul>
                  <li>Monitor admin user activities regularly</li>
                  <li>Deactivate accounts for inactive users</li>
                  <li>Review permissions quarterly</li>
                  <li>Maintain audit logs for all actions</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Department Responsibilities</h4>
                <ul>
                  <li>Blood Collection: Manage donation processes</li>
                  <li>Laboratory: Handle blood testing and analysis</li>
                  <li>Inventory: Track blood stock levels</li>
                  <li>Quality Control: Ensure safety standards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Statistics Section */}
        <section className="admin-stats-section">
          <h2>Admin System Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{adminUsers.length}</div>
              <div className="stat-label">Active Admins</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">6</div>
              <div className="stat-label">Admin Roles</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5</div>
              <div className="stat-label">Departments</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">System Access</div>
            </div>
          </div>
        </section>

        {/* System Information Section */}
        <section className="system-info-section">
          <h2>System Information</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>System Status</h3>
              <p>All systems operational</p>
              <span className="status-indicator online">Online</span>
            </div>
            <div className="info-card">
              <h3>Last Backup</h3>
              <p>December 15, 2024</p>
              <span className="status-indicator success">Successful</span>
            </div>
            <div className="info-card">
              <h3>Security Level</h3>
              <p>High security enabled</p>
              <span className="status-indicator secure">Secure</span>
            </div>
            <div className="info-card">
              <h3>Database Status</h3>
              <p>Connected and running</p>
              <span className="status-indicator online">Active</span>
            </div>
          </div>
        </section>

        {/* Recent Activity Section */}
        <section className="activity-section">
          <h2>Recent Admin Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">👤</div>
              <div className="activity-content">
                <h4>New Admin Added</h4>
                <p>John Admin was added to the system</p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🔧</div>
              <div className="activity-content">
                <h4>System Update</h4>
                <p>Admin permissions were updated</p>
                <span className="activity-time">4 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">📊</div>
              <div className="activity-content">
                <h4>Report Generated</h4>
                <p>Monthly admin activity report created</p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🔒</div>
              <div className="activity-content">
                <h4>Security Audit</h4>
                <p>Admin access logs reviewed</p>
                <span className="activity-time">2 days ago</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} title="Scroll to top">↑</button>
      )}
    </div>
  );
};

export default AdminInventory; 