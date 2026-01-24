// Blood Inventory Manager - Centralized blood inventory calculations

// Calculate total blood quantities from all inventory sources
export const calculateTotalBloodInventory = () => {
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const totals = {};

  // Initialize totals for all blood groups
  bloodGroups.forEach(group => {
    totals[group] = {
      quantity: 0,
      donors: 0,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  });

  // Get donor inventories
  try {
    const donorInventories = JSON.parse(localStorage.getItem('donorInventories') || '[]');
    donorInventories.forEach(donor => {
      if (totals[donor.bloodGroup]) {
        totals[donor.bloodGroup].quantity += parseInt(donor.quantity) || 0;
        totals[donor.bloodGroup].donors += 1;
      }
    });
  } catch (error) {
    console.error('Error parsing donor inventories:', error);
  }

  // Get hospital inventories
  try {
    const hospitalInventories = JSON.parse(localStorage.getItem('hospitalInventories') || '[]');
    hospitalInventories.forEach(hospital => {
      if (totals[hospital.bloodGroup]) {
        totals[hospital.bloodGroup].quantity += parseInt(hospital.quantity) || 0;
        // Hospitals don't count as donors, so we don't increment donors count
      }
    });
  } catch (error) {
    console.error('Error parsing hospital inventories:', error);
  }

  // Get organization inventories
  try {
    const organizationInventories = JSON.parse(localStorage.getItem('organizationInventories') || '[]');
    organizationInventories.forEach(organization => {
      if (totals[organization.bloodGroup]) {
        totals[organization.bloodGroup].quantity += parseInt(organization.quantity) || 0;
        // Organizations don't count as donors, so we don't increment donors count
      }
    });
  } catch (error) {
    console.error('Error parsing organization inventories:', error);
  }

  return totals;
};

// Get inventory statistics
export const getInventoryStatistics = () => {
  const totals = calculateTotalBloodInventory();
  
  const totalQuantity = Object.values(totals).reduce((sum, data) => sum + data.quantity, 0);
  const totalDonors = Object.values(totals).reduce((sum, data) => sum + data.donors, 0);
  
  return {
    totalQuantity,
    totalDonors,
    bloodGroups: Object.keys(totals).length
  };
};

// Get low stock alerts
export const getLowStockAlerts = (threshold = 5000) => {
  const totals = calculateTotalBloodInventory();
  const alerts = [];

  Object.entries(totals).forEach(([bloodGroup, data]) => {
    if (data.quantity < threshold) {
      alerts.push({
        bloodGroup,
        quantity: data.quantity,
        status: data.quantity < 2000 ? 'Critical' : 'Low'
      });
    }
  });

  return alerts.sort((a, b) => a.quantity - b.quantity);
};

// Update inventory overview data
export const updateInventoryOverview = () => {
  const totals = calculateTotalBloodInventory();
  localStorage.setItem('inventoryOverview', JSON.stringify(totals));
  return totals;
};

// Get inventory overview data
export const getInventoryOverview = () => {
  try {
    const saved = localStorage.getItem('inventoryOverview');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error parsing inventory overview:', error);
  }
  
  // Return default data if no saved data
  return {
    'A+': { quantity: 12500, donors: 28, lastUpdated: '2024-12-15' },
    'A-': { quantity: 8500, donors: 19, lastUpdated: '2024-12-14' },
    'B+': { quantity: 9800, donors: 22, lastUpdated: '2024-12-15' },
    'B-': { quantity: 6200, donors: 14, lastUpdated: '2024-12-13' },
    'AB+': { quantity: 4200, donors: 9, lastUpdated: '2024-12-12' },
    'AB-': { quantity: 2800, donors: 6, lastUpdated: '2024-12-11' },
    'O+': { quantity: 15800, donors: 35, lastUpdated: '2024-12-15' },
    'O-': { quantity: 7200, donors: 16, lastUpdated: '2024-12-14' }
  };
}; 