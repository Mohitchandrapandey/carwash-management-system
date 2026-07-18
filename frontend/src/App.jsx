import { Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";

// User Pages
import Dashboard from "./pages/user/Dashboard";
import Cars from "./pages/user/Cars";
import Services from "./pages/user/Services";
import Bookings from "./pages/user/Bookings";
import Payments from "./pages/user/Payments";
import CreateBooking from "./pages/user/CreateBooking";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import Users from "./pages/admin/Users";
import AdminServices from "./pages/admin/Services";
import AdminBookings from "./pages/admin/Bookings";
import AdminPayments from "./pages/admin/Payments";

function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* Public Routes */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Layout */}

        <Route
          element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/cars" element={<Cars />} />

          <Route path="/services" element={<Services />} />

          <Route path="/bookings" element={<Bookings />} />

          <Route path="/payments" element={<Payments />} />

          <Route path="/bookings/new/:serviceId" element={<CreateBooking />} />
        </Route>

        {/* Admin Layout */}

        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/users"
            element={<Users />}
          />

          <Route
            path="/admin/services"
            element={<AdminServices />}
          />

          <Route
            path="/admin/payments"
            element={<AdminPayments />}
          />

          <Route
            path="/admin/bookings"
            element={<AdminBookings />}
          />
        </Route>

      </Routes>
    </AuthProvider>
  );
}

export default App;