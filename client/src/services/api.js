import axios from 'axios';

const API_URL = 'http://localhost:8080/api/v1';

const api = {
  // Auth endpoints
  login: async (email, password, role) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
        role
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { success: false, message: 'Network error' };
    }
  },
  
  // Get current user
  getCurrentUser: async (token) => {
    try {
      const response = await axios.get(`${API_URL}/auth/current-user`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : { success: false, message: 'Network error' };
    }
  }
};

export default api;