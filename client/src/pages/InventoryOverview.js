import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './InventoryOverview.css';
import { calculateTotalBloodInventory, getInventoryStatistics, getLowStockAlerts } from '../utils/bloodInventoryManager';

const InventoryOverview = () => {
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [inventoryData, setInventoryData] = useState({});
  const [statistics, setStatistics] = useState({});
  const [lowStockAlerts, setLowStockAlerts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load and update inventory data
  useEffect(() => {
    const updateData = () => {
      const calculatedData = calculateTotalBloodInventory();
      const stats = getInventoryStatistics();
      const alerts = getLowStockAlerts();
      
      setInventoryData(calculatedData);
      setStatistics(stats);
      setLowStockAlerts(alerts);
    };

    // Initial load
    updateData();

    // Set up interval to refresh data every 30 seconds
    const interval = setInterval(updateData, 30000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector('.inventory-overview-container');
      if (container) {
        setShowScrollTop(container.scrollTop > 300);
      }
    };

    const container = document.querySelector('.inventory-overview-container');
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const scrollToTop = () => {
    const container = document.querySelector('.inventory-overview-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getStatusColor = (quantity) => {
    if (quantity >= 10000) return '#27ae60'; // Green - High stock
    if (quantity >= 5000) return '#f39c12'; // Orange - Medium stock
    return '#e74c3c'; // Red - Low stock
  };

  const getStatusText = (quantity) => {
    if (quantity >= 10000) return 'High Stock';
    if (quantity >= 5000) return 'Medium Stock';
    return 'Low Stock';
  };

  const getBloodGroupColor = (bloodGroup) => {
    const colors = {
      'A+': '#e74c3c',
      'A-': '#c0392b',
      'B+': '#3498db',
      'B-': '#2980b9',
      'AB+': '#9b59b6',
      'AB-': '#8e44ad',
      'O+': '#27ae60',
      'O-': '#229954'
    };
    return colors[bloodGroup] || '#7f8c8d';
  };

  const calculateTotalQuantity = () => {
    return Object.values(inventoryData).reduce((total, data) => total + data.quantity, 0);
  };

  const calculateTotalDonors = () => {
    return Object.values(inventoryData).reduce((total, data) => total + data.donors, 0);
  };

  const filteredInventory = Object.entries(inventoryData)
    .filter(([bloodGroup, data]) => {
      const matchesSearch = bloodGroup.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });

  const bloodGroups = Object.keys(inventoryData);

  return (
    <div className="inventory-overview-container">
      <div className="inventory-overview-header">
        <button className="back-button" onClick={handleBack}>
          ← Back to Dashboard
        </button>
        <h1>Blood Inventory Overview</h1>
      </div>

      <div className="inventory-overview-content">
        {/* Summary Cards */}
        <div className="summary-section">
          <div className="summary-card total-inventory">
            <h3>Total Blood Available</h3>
            <div className="summary-value">{statistics.totalQuantity?.toLocaleString() || '0'} ml</div>
            <p>Across all blood groups</p>
          </div>
          <div className="summary-card total-donors">
            <h3>Total Donors</h3>
            <div className="summary-value">{statistics.totalDonors || '0'}</div>
            <p>Registered donors</p>
          </div>
          <div className="summary-card blood-groups">
            <h3>Blood Groups</h3>
            <div className="summary-value">{statistics.bloodGroups || '0'}</div>
            <p>Available types</p>
          </div>
          <div className="summary-card critical-stock">
            <h3>Critical Stock</h3>
            <div className="summary-value">
              {lowStockAlerts.length}
            </div>
            <p>Low stock groups</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search blood groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-buttons">
            <button 
              className="filter-btn active"
            >
              All
            </button>
          </div>
        </div>

        {/* Blood Group Cards */}
        <div className="blood-groups-section">
          <h2>Blood Group Inventory</h2>
          <div className="blood-groups-grid">
            {filteredInventory.map(([bloodGroup, data]) => (
              <div key={bloodGroup} className="blood-group-card">
                <div className="blood-group-header">
                  <div 
                    className="blood-group-badge"
                    style={{ backgroundColor: getBloodGroupColor(bloodGroup) }}
                  >
                    {bloodGroup}
                  </div>
                  <div 
                    className="stock-status"
                    style={{ color: getStatusColor(data.quantity) }}
                  >
                    {getStatusText(data.quantity)}
                  </div>
                </div>
                
                <div className="blood-group-details">
                  <div className="quantity-info">
                    <h3>Available Quantity</h3>
                    <div className="quantity-value">{data.quantity.toLocaleString()} ml</div>
                  </div>
                  
                  <div className="donor-info">
                    <h4>Donors</h4>
                    <div className="donor-count">{data.donors}</div>
                  </div>
                  
                  <div className="last-updated">
                    <h4>Last Updated</h4>
                    <div className="update-date">{data.lastUpdated}</div>
                  </div>
                </div>

                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${Math.min((data.quantity / 15000) * 100, 100)}%`,
                      backgroundColor: getStatusColor(data.quantity)
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts Section */}
        {lowStockAlerts.length > 0 && (
          <div className="alerts-section">
            <h2>Low Stock Alerts</h2>
            <div className="alerts-grid">
              {lowStockAlerts.map((alert, index) => (
                <div key={index} className={`alert-card ${alert.status.toLowerCase()}`}>
                  <div className="alert-header">
                    <div className="alert-blood-group">{alert.bloodGroup}</div>
                    <div className={`alert-status ${alert.status.toLowerCase()}`}>
                      {alert.status}
                    </div>
                  </div>
                  <div className="alert-quantity">
                    {alert.quantity.toLocaleString()} ml
                  </div>
                  <p>Current stock level</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Statistics Section */}
        <div className="statistics-section">
          <h2>Inventory Statistics</h2>
          <div className="statistics-grid">
            <div className="stat-card">
              <h3>Most Available</h3>
              <div className="stat-value">
                {Object.entries(inventoryData).reduce((max, [group, data]) => 
                  data.quantity > max.quantity ? { group, quantity: data.quantity } : max
                , { group: '', quantity: 0 }).group}
              </div>
              <p>Highest stock level</p>
            </div>
            
            <div className="stat-card">
              <h3>Least Available</h3>
              <div className="stat-value">
                {Object.entries(inventoryData).reduce((min, [group, data]) => 
                  data.quantity < min.quantity ? { group, quantity: data.quantity } : min
                , { group: '', quantity: Infinity }).group}
              </div>
              <p>Lowest stock level</p>
            </div>
            
            <div className="stat-card">
              <h3>Average Stock</h3>
              <div className="stat-value">
                {Math.round(calculateTotalQuantity() / bloodGroups.length).toLocaleString()} ml
              </div>
              <p>Per blood group</p>
            </div>
            
            <div className="stat-card">
              <h3>Stock Utilization</h3>
              <div className="stat-value">
                {Math.round((calculateTotalQuantity() / (15000 * bloodGroups.length)) * 100)}%
              </div>
              <p>Of total capacity</p>
            </div>
          </div>
        </div>

        {/* Emergency Information */}
        <div className="emergency-section">
          <h2>Emergency Blood Information</h2>
          <div className="emergency-grid">
            <div className="emergency-card">
              <h3>Universal Donor</h3>
              <div className="emergency-blood-group">O-</div>
              <p>Can donate to all blood types</p>
              <div className="emergency-stock">
                Current Stock: {inventoryData['O-']?.quantity.toLocaleString()} ml
              </div>
            </div>
            
            <div className="emergency-card">
              <h3>Universal Recipient</h3>
              <div className="emergency-blood-group">AB+</div>
              <p>Can receive from all blood types</p>
              <div className="emergency-stock">
                Current Stock: {inventoryData['AB+']?.quantity.toLocaleString()} ml
              </div>
            </div>
            
            <div className="emergency-card">
              <h3>Critical Alerts</h3>
              <div className="critical-list">
                {Object.entries(inventoryData)
                  .filter(([group, data]) => data.quantity < 5000)
                  .map(([group, data]) => (
                    <div key={group} className="critical-item">
                      <span className="critical-group">{group}</span>
                      <span className="critical-quantity">{data.quantity.toLocaleString()} ml</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop}>
          
        </button>
      )}
    </div>
  );
};

export default InventoryOverview; 