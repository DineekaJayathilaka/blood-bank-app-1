import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DonorInventory.css';

const DonorInventory = () => {
  const navigate = useNavigate();
  // Initialize with default data or load from localStorage
  const defaultInventories = [
    {
      id: 1,
      name: "John Smith",
      bloodGroup: "A+",
      email: "john.smith@email.com",
      quantity: "450",
      dateAdded: "12/15/2024",
      status: "Available"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      bloodGroup: "O-",
      email: "sarah.j@email.com",
      quantity: "400",
      dateAdded: "12/14/2024",
      status: "Available"
    },
    {
      id: 3,
      name: "Michael Brown",
      bloodGroup: "B+",
      email: "michael.b@email.com",
      quantity: "450",
      dateAdded: "12/13/2024",
      status: "Available"
    },
    {
      id: 4,
      name: "Emily Davis",
      bloodGroup: "AB+",
      email: "emily.d@email.com",
      quantity: "350",
      dateAdded: "12/12/2024",
      status: "Available"
    },
    {
      id: 5,
      name: "David Wilson",
      bloodGroup: "A-",
      email: "david.w@email.com",
      quantity: "450",
      dateAdded: "12/11/2024",
      status: "Available"
    }
  ];
  
  // Load inventories from localStorage or use defaults
  const [inventories, setInventories] = useState(() => {
    const savedInventories = localStorage.getItem('donorInventories');
    return savedInventories ? JSON.parse(savedInventories) : defaultInventories;
  });
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    email: '',
    quantity: ''
  });
  const [errors, setErrors] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector('.donor-inventory-container');
      if (container) {
        setShowScrollTop(container.scrollTop > 300);
      }
    };

    const container = document.querySelector('.donor-inventory-container');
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

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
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
        status: 'Available'
      };

      // Update state and save to localStorage
      const updatedInventories = [...inventories, newInventory];
      setInventories(updatedInventories);
      localStorage.setItem('donorInventories', JSON.stringify(updatedInventories));
      
      // Reset form
      setFormData({
        name: '',
        bloodGroup: '',
        email: '',
        quantity: ''
      });
      
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    const updatedInventories = inventories.filter(inventory => inventory.id !== id);
    setInventories(updatedInventories);
    localStorage.setItem('donorInventories', JSON.stringify(updatedInventories));
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const scrollToTop = () => {
    const container = document.querySelector('.donor-inventory-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="donor-inventory-container">
      <div className="donor-inventory-header">
        <button className="back-button" onClick={handleBack}>
          ← Back to Dashboard
        </button>
        <h1>Donor Inventory Management</h1>
      </div>

      <div className="donor-inventory-content">
        <div className="inventory-form-section">
          <h2>Add New Blood Inventory</h2>
          <form onSubmit={handleSubmit} className="inventory-form">
            <div className="form-group">
              <label htmlFor="name">Donor Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter donor name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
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

            <button type="submit" className="add-inventory-btn">
              Add to Inventory
            </button>
          </form>
        </div>

        <div className="inventory-list-section">
          <h2>Current Inventory</h2>
          {inventories.length === 0 ? (
            <div className="empty-inventory">
              <p>No blood inventories added yet.</p>
              <p>Add your first inventory using the form above.</p>
            </div>
          ) : (
            <div className="inventory-grid">
              {inventories.map(inventory => (
                <div key={inventory.id} className="inventory-card">
                  <div className="inventory-header">
                    <h3>{inventory.name}</h3>
                    <span className={`blood-group ${inventory.bloodGroup.replace('+', 'positive').replace('-', 'negative')}`}>
                      {inventory.bloodGroup}
                    </span>
                  </div>
                  <div className="inventory-details">
                    <p><strong>Email:</strong> {inventory.email}</p>
                    <p><strong>Quantity:</strong> {inventory.quantity} ml</p>
                    <p><strong>Date Added:</strong> {inventory.dateAdded}</p>
                    <p><strong>Status:</strong> <span className="status-available">{inventory.status}</span></p>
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
            <h3>Blood Donation Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <h4>Before Donation</h4>
                <ul>
                  <li>Get adequate sleep the night before</li>
                  <li>Eat a healthy meal before donating</li>
                  <li>Stay hydrated by drinking plenty of fluids</li>
                  <li>Avoid fatty foods for 24 hours before donation</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>During Donation</h4>
                <ul>
                  <li>Relax and stay calm</li>
                  <li>Inform staff if you feel unwell</li>
                  <li>The process takes about 8-10 minutes</li>
                  <li>You can donate up to 450ml of blood</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>After Donation</h4>
                <ul>
                  <li>Rest for at least 15 minutes</li>
                  <li>Drink plenty of fluids</li>
                  <li>Avoid strenuous exercise for 24 hours</li>
                  <li>Keep the bandage on for several hours</li>
                </ul>
              </div>
              <div className="guideline-card">
                <h4>Eligibility Requirements</h4>
                <ul>
                  <li>Age 18-65 years old</li>
                  <li>Weight at least 50kg</li>
                  <li>Good general health</li>
                  <li>No recent illnesses or medications</li>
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

export default DonorInventory;