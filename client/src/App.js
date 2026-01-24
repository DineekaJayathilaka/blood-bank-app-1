import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import AdminPage from './pages/AdminPage';
import OrganizationPage from './pages/OrganizationPage';
import HospitalPage from './pages/HospitalPage';
import Dashboard from './pages/Dashboard'; // Import Dashboard component
import DonorInventory from './pages/DonorInventory';
import HospitalInventory from './pages/HospitalInventory';
import OrganizationInventory from './pages/OrganizationInventory';
import AdminInventory from './pages/AdminInventory';
import InventoryOverview from './pages/InventoryOverview';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/organization" element={<OrganizationPage />} />
        <Route path="/hospital" element={<HospitalPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/donor-inventory" element={<ProtectedRoute><DonorInventory /></ProtectedRoute>} />
        <Route path="/hospital-inventory" element={<ProtectedRoute><HospitalInventory /></ProtectedRoute>} />
        <Route path="/organization-inventory" element={<ProtectedRoute><OrganizationInventory /></ProtectedRoute>} />
        <Route path="/admin-inventory" element={<ProtectedRoute><AdminInventory /></ProtectedRoute>} />
        <Route path="/inventory-overview" element={<ProtectedRoute><InventoryOverview /></ProtectedRoute>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;