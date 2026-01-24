import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HospitalInventory.css';
import { updateInventoryOverview } from '../utils/bloodInventoryManager';

const HospitalInventory = () => {
  const navigate = useNavigate();
  const [inventories, setInventories] = useState(() => {
    // Load hospital inventories from localStorage on component mount
    const savedInventories = localStorage.getItem('hospitalInventories');
    if (savedInventories) {
      return JSON.parse(savedInventories);
    }
    // Default hospital inventories if no data in localStorage
    return [
      {
        id: 1,
        hospitalName: "City General Hospital",
        bloodGroup: "A+",
        email: "bloodbank@cityhospital.com",
        quantity: "2000",
        requestType: "Emergency",
        dateAdded: "12/15/2024",
        status: "Pending"
      },
      {
        id: 2,
        hospitalName: "Memorial Medical Center",
        bloodGroup: "O-",
        email: "blood@memorial.com",
        quantity: "1500",
        requestType: "Regular",
        dateAdded: "12/14/2024",
        status: "Approved"
      },
      {
        id: 3,
        hospitalName: "Regional Health Center",
        bloodGroup: "B+",
        email: "bloodbank@regional.com",
        quantity: "3000",
        requestType: "Emergency",
        dateAdded: "12/13/2024",
        status: "Pending"
      },
      {
        id: 4,
        hospitalName: "Community Hospital",
        bloodGroup: "AB+",
        email: "blood@community.com",
        quantity: "1200",
        requestType: "Regular",
        dateAdded: "12/12/2024",
        status: "Delivered"
      },
      {
        id: 5,
        hospitalName: "University Medical Center",
        bloodGroup: "A-",
        email: "bloodbank@university.com",
        quantity: "2500",
        requestType: "Emergency",
        dateAdded: "12/11/2024",
        status: "Approved"
      }
    ];
  });
  const [formData, setFormData] = useState({
    hospitalName: '',
    bloodGroup: '',
    email: '',
    quantity: '',
    requestType: ''
  });
  const [errors, setErrors] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const requestTypes = ['Regular', 'Emergency', 'Scheduled'];

  // Save hospital inventories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('hospitalInventories', JSON.stringify(inventories));
    // Update inventory overview when hospital data changes
    updateInventoryOverview();
  }, [inventories]);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector('.hospital-inventory-container');
      if (container) {
        setShowScrollTop(container.scrollTop > 300);
      }
    };

    const container = document.querySelector('.hospital-inventory-container');
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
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

    if (!formData.hospitalName.trim()) {
      newErrors.hospitalName = 'Hospital name is required';
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Quantity is required';
    } else if (isNaN(formData.quantity) || parseInt(formData.quantity) <= 0) {
      newErrors.quantity = 'Quantity must be a positive number';
    }

    if (!formData.requestType) {
      newErrors.requestType = 'Request type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newInventory = {
        id: Date.now(),
        ...formData,
        dateAdded: new Date().toLocaleDateString(),
        status: 'Pending'
      };

      setInventories(prev => [...prev, newInventory]);
      
      // Reset form
      setFormData({
        hospitalName: '',
        bloodGroup: '',
        email: '',
        quantity: '',
        requestType: ''
      });
      
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    setInventories(prev => prev.filter(inventory => inventory.id !== id));
  };

  const handleStatusChange = (id, newStatus) => {
    setInventories(prev => prev.map(inventory => 
      inventory.id === id ? { ...inventory, status: newStatus } : inventory
    ));
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const scrollToTop = () => {
    const container = document.querySelector('.hospital-inventory-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f39c12';
      case 'Approved': return '#3498db';
      case 'Delivered': return '#27ae60';
      case 'Rejected': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  return (
    <div className="hospital-inventory-container">
      <div className="hospital-inventory-header">
        <button className="back-button" onClick={handleBack}>
          ← Back to Dashboard
        </button>
        <h1>Hospital Inventory Management</h1>
      </div>

      <div className="hospital-inventory-content">
        <div className="inventory-form-section">
          <h2>Add New Blood Request</h2>
          <form onSubmit={handleSubmit} className="inventory-form">
            <div className="form-group">
              <label htmlFor="hospitalName">Hospital Name *</label>
              <input
                type="text"
                id="hospitalName"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleInputChange}
                placeholder="Enter hospital name"
                className={errors.hospitalName ? 'error' : ''}
              />
              {errors.hospitalName && <span className="error-message">{errors.hospitalName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bloodGroup">Blood Group *</label>
              <select
                id="bloodGroup"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleInputChange}
                className={errors.bloodGroup ? 'error' : ''}
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              {errors.bloodGroup && <span className="error-message">{errors.bloodGroup}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email address"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity (ml) *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter quantity in ml"
                min="1"
                className={errors.quantity ? 'error' : ''}
              />
              {errors.quantity && <span className="error-message">{errors.quantity}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="requestType">Request Type *</label>
              <select
                id="requestType"
                name="requestType"
                value={formData.requestType}
                onChange={handleInputChange}
                className={errors.requestType ? 'error' : ''}
              >
                <option value="">Select Request Type</option>
                {requestTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.requestType && <span className="error-message">{errors.requestType}</span>}
            </div>

            <button type="submit" className="add-inventory-btn">
              Add Blood Request
            </button>
          </form>
        </div>

        <div className="inventory-list-section">
          <h2>Blood Requests</h2>
          {inventories.length === 0 ? (
            <div className="empty-inventory">
              <p>No blood requests added yet.</p>
              <p>Add your first request using the form above.</p>
            </div>
          ) : (
            <div className="inventory-grid">
              {inventories.map(inventory => (
                <div key={inventory.id} className="inventory-card">
                  <div className="inventory-header">
                    <h3>{inventory.hospitalName}</h3>
                    <span className={`blood-group ${inventory.bloodGroup.replace('+', 'positive').replace('-', 'negative')}`}>
                      {inventory.bloodGroup}
                    </span>
                  </div>
                  <div className="inventory-details">
                    <p><strong>Email:</strong> {inventory.email}</p>
                    <p><strong>Quantity:</strong> {inventory.quantity} ml</p>
                    <p><strong>Request Type:</strong> <span className="request-type">{inventory.requestType}</span></p>
                    <p><strong>Date Added:</strong> {inventory.dateAdded}</p>
                    <p><strong>Status:</strong> 
                      <select 
                        value={inventory.status}
                        onChange={(e) => handleStatusChange(inventory.id, e.target.value)}
                        className="status-select"
                        style={{ color: getStatusColor(inventory.status) }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </p>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(inventory.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {/* Additional content to ensure scrolling */}
          <div className="additional-content">
            <h3>Hospital Blood Management Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h4>Emergency Requests</h4>
                <ul>
                  <li>Process within 30 minutes</li>
                  <li>Verify patient details immediately</li>
                  <li>Contact blood bank directly</li>
                  <li>Document all emergency procedures</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Regular Requests</h4>
                <ul>
                  <li>Submit 24 hours in advance</li>
                  <li>Include patient information</li>
                  <li>Specify blood type requirements</li>
                  <li>Confirm delivery arrangements</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Quality Control</h4>
                <ul>
                  <li>Verify blood product integrity</li>
                  <li>Check expiration dates</li>
                  <li>Maintain proper storage conditions</li>
                  <li>Document all transactions</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Inventory Management</h4>
                <ul>
                  <li>Monitor stock levels regularly</li>
                  <li>Track usage patterns</li>
                  <li>Maintain minimum stock levels</li>
                  <li>Report shortages immediately</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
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

export default HospitalInventory; 