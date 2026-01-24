import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OrganizationInventory.css';
import { updateInventoryOverview } from '../utils/bloodInventoryManager';

const OrganizationInventory = () => {
  const navigate = useNavigate();
  const [inventories, setInventories] = useState(() => {
    // Load organization inventories from localStorage on component mount
    const savedInventories = localStorage.getItem('organizationInventories');
    if (savedInventories) {
      return JSON.parse(savedInventories);
    }
    // Default organization inventories if no data in localStorage
    return [
      {
        id: 1,
        organizationName: "Red Cross Society",
        bloodGroup: "A+",
        email: "bloodbank@redcross.org",
        quantity: "5000",
        eventType: "Blood Drive",
        dateAdded: "12/15/2024",
        status: "Active"
      },
      {
        id: 2,
        organizationName: "Blood Donors Association",
        bloodGroup: "O-",
        email: "info@blooddonors.org",
        quantity: "3000",
        eventType: "Campaign",
        dateAdded: "12/14/2024",
        status: "Completed"
      },
      {
        id: 3,
        organizationName: "Community Health Initiative",
        bloodGroup: "B+",
        email: "blood@communityhealth.org",
        quantity: "4000",
        eventType: "Awareness Program",
        dateAdded: "12/13/2024",
        status: "Active"
      },
      {
        id: 4,
        organizationName: "Youth Blood Network",
        bloodGroup: "AB+",
        email: "contact@youthblood.org",
        quantity: "2500",
        eventType: "Blood Drive",
        dateAdded: "12/12/2024",
        status: "Scheduled"
      },
      {
        id: 5,
        organizationName: "Emergency Response Team",
        bloodGroup: "A-",
        email: "blood@emergency.org",
        quantity: "6000",
        eventType: "Emergency Campaign",
        dateAdded: "12/11/2024",
        status: "Active"
      }
    ];
  });
  const [formData, setFormData] = useState({
    organizationName: '',
    bloodGroup: '',
    email: '',
    quantity: '',
    eventType: ''
  });
  const [errors, setErrors] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const eventTypes = ['Blood Drive', 'Campaign', 'Awareness Program', 'Emergency Campaign', 'Community Event'];

  // Save organization inventories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('organizationInventories', JSON.stringify(inventories));
    // Update inventory overview when organization data changes
    updateInventoryOverview();
  }, [inventories]);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector('.organization-inventory-container');
      if (container) {
        setShowScrollTop(container.scrollTop > 300);
      }
    };

    const container = document.querySelector('.organization-inventory-container');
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

    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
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

    if (!formData.eventType) {
      newErrors.eventType = 'Event type is required';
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
        status: 'Active'
      };

      setInventories(prev => [...prev, newInventory]);
      
      // Reset form
      setFormData({
        organizationName: '',
        bloodGroup: '',
        email: '',
        quantity: '',
        eventType: ''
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
    const container = document.querySelector('.organization-inventory-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#27ae60';
      case 'Completed': return '#3498db';
      case 'Scheduled': return '#f39c12';
      case 'Cancelled': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  return (
    <div className="organization-inventory-container">
      <div className="organization-inventory-header">
        <button className="back-button" onClick={handleBack}>
          ← Back to Dashboard
        </button>
        <h1>Organization Inventory Management</h1>
      </div>

      <div className="organization-inventory-content">
        <div className="inventory-form-section">
          <h2>Add New Organization Event</h2>
          <form onSubmit={handleSubmit} className="inventory-form">
            <div className="form-group">
              <label htmlFor="organizationName">Organization Name *</label>
              <input
                type="text"
                id="organizationName"
                name="organizationName"
                value={formData.organizationName}
                onChange={handleInputChange}
                placeholder="Enter organization name"
                className={errors.organizationName ? 'error' : ''}
              />
              {errors.organizationName && <span className="error-message">{errors.organizationName}</span>}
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
              <label htmlFor="quantity">Target Quantity (ml) *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter target quantity in ml"
                min="1"
                className={errors.quantity ? 'error' : ''}
              />
              {errors.quantity && <span className="error-message">{errors.quantity}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="eventType">Event Type *</label>
              <select
                id="eventType"
                name="eventType"
                value={formData.eventType}
                onChange={handleInputChange}
                className={errors.eventType ? 'error' : ''}
              >
                <option value="">Select Event Type</option>
                {eventTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.eventType && <span className="error-message">{errors.eventType}</span>}
            </div>

            <button type="submit" className="add-inventory-btn">
              Add Organization Event
            </button>
          </form>
        </div>

        <div className="inventory-list-section">
          <h2>Organization Events</h2>
          {inventories.length === 0 ? (
            <div className="empty-inventory">
              <p>No organization events added yet.</p>
              <p>Add your first event using the form above.</p>
            </div>
          ) : (
            <div className="inventory-grid">
              {inventories.map(inventory => (
                <div key={inventory.id} className="inventory-card">
                  <div className="inventory-header">
                    <h3>{inventory.organizationName}</h3>
                    <span className={`blood-group ${inventory.bloodGroup.replace('+', 'positive').replace('-', 'negative')}`}>
                      {inventory.bloodGroup}
                    </span>
                  </div>
                  <div className="inventory-details">
                    <p><strong>Email:</strong> {inventory.email}</p>
                    <p><strong>Target Quantity:</strong> {inventory.quantity} ml</p>
                    <p><strong>Event Type:</strong> <span className="event-type">{inventory.eventType}</span></p>
                    <p><strong>Date Added:</strong> {inventory.dateAdded}</p>
                    <p><strong>Status:</strong> 
                      <select 
                        value={inventory.status}
                        onChange={(e) => handleStatusChange(inventory.id, e.target.value)}
                        className="status-select"
                        style={{ color: getStatusColor(inventory.status) }}
                      >
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Cancelled">Cancelled</option>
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
            <h3>Organization Blood Management Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h4>Event Planning</h4>
                <ul>
                  <li>Plan events 2-4 weeks in advance</li>
                  <li>Secure proper venue and permits</li>
                  <li>Recruit volunteers and staff</li>
                  <li>Set realistic donation targets</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Donor Recruitment</h4>
                <ul>
                  <li>Use social media and local advertising</li>
                  <li>Partner with local businesses</li>
                  <li>Offer incentives for participation</li>
                  <li>Maintain donor database</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Safety Protocols</h4>
                <ul>
                  <li>Follow health and safety guidelines</li>
                  <li>Ensure proper medical supervision</li>
                  <li>Maintain hygienic conditions</li>
                  <li>Have emergency procedures ready</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Post-Event Activities</h4>
                <ul>
                  <li>Thank donors and volunteers</li>
                  <li>Document event outcomes</li>
                  <li>Plan follow-up activities</li>
                  <li>Evaluate and improve processes</li>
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

export default OrganizationInventory; 