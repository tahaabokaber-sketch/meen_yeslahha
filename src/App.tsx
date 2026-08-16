import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import CustomerLayout from './layouts/CustomerLayout';
import TechnicianLayout from './layouts/TechnicianLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Technicians from './pages/Technicians';
import TechnicianProfile from './pages/TechnicianProfile';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

// Customer Dashboard
import CustomerDashboard from './pages/dashboard/CustomerDashboard';
import CreateRequest from './pages/dashboard/CreateRequest';
import Requests from './pages/dashboard/Requests';
import RequestDetail from './pages/dashboard/RequestDetail';
import Messages from './pages/dashboard/Messages';
import CustomerProfile from './pages/dashboard/CustomerProfile';
import Settings from './pages/dashboard/Settings';

// Technician Dashboard
import TechnicianDashboard from './pages/dashboard/TechnicianDashboard';
import TechnicianJobs from './pages/dashboard/TechnicianJobs';
import Earnings from './pages/dashboard/Earnings';
import TechnicianReviews from './pages/dashboard/TechnicianReviews';

// Admin Dashboard
import AdminDashboard from './pages/dashboard/AdminDashboard';
import AdminUsers from './pages/dashboard/AdminUsers';
import AdminRequests from './pages/dashboard/AdminRequests';
import AdminServices from './pages/dashboard/AdminServices';
import AdminStatistics from './pages/dashboard/AdminStatistics';
import AdminComplaints from './pages/dashboard/AdminComplaints';
import AdminReviews from './pages/dashboard/AdminReviews';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/technicians" element={<Technicians />} />
          <Route path="/technicians/:id" element={<TechnicianProfile />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Customer Dashboard Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerLayout />
          </ProtectedRoute>
        }>
          <Route index element={<CustomerDashboard />} />
          <Route path="requests" element={<Requests />} />
          <Route path="requests/new" element={<CreateRequest />} />
          <Route path="requests/:id" element={<RequestDetail />} />
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Technician Dashboard Routes */}
        <Route path="/technician" element={
          <ProtectedRoute allowedRoles={['technician']}>
            <TechnicianLayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<TechnicianDashboard />} />
          <Route path="requests" element={<TechnicianJobs />} />
          <Route path="jobs" element={<TechnicianJobs />} />
          <Route path="earnings" element={<Earnings />} />
          <Route path="messages" element={<Messages />} />
          <Route path="reviews" element={<TechnicianReviews />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="technicians" element={<AdminUsers />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="reviews" element={<AdminReviews />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="statistics" element={<AdminStatistics />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
