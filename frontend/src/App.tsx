import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { FleetProvider } from "@/context/FleetContext";
import { ThemeProvider } from "@/context/ThemeContext";
import ProtectedRoute from "@/routes/ProtectedRoute";
import AppLayout from "@/layouts/AppLayout";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import UnauthorizedPage from "@/pages/UnauthorizedPage";
import ErrorPage from "@/pages/ErrorPage";
import NotFound from "@/pages/NotFound";
import DashboardPage from "@/pages/DashboardPage";
import VehiclesPage from "@/pages/VehiclesPage";
import DriversPage from "@/pages/DriversPage";
import TripsPage from "@/pages/TripsPage";
import TripCreatePage from "@/pages/TripCreatePage";
import MaintenancePage from "@/pages/MaintenancePage";
import FuelExpensePage from "@/pages/FuelExpensePage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import ProfilePage from "@/pages/ProfilePage";
import SettingsPage from "@/pages/SettingsPage";
import ReportsPage from "@/pages/ReportsPage";

const App = () => (
  <ThemeProvider defaultTheme="light" storageKey="fleetflow-theme">
    <AuthProvider>
      <FleetProvider>
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="/error" element={<ErrorPage />} />
            <Route path="/" element={<LandingPage />} />

            {/* Protected app routes */}
            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'DISPATCHER', 'SAFETY_OFFICER', 'FINANCE']}><DashboardPage /></ProtectedRoute>} />
              <Route path="/vehicles" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'DISPATCHER', 'SAFETY_OFFICER']}><VehiclesPage /></ProtectedRoute>} />
              <Route path="/drivers" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'DISPATCHER', 'SAFETY_OFFICER']}><DriversPage /></ProtectedRoute>} />
              <Route path="/trips" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'DISPATCHER']}><TripsPage /></ProtectedRoute>} />
              <Route path="/trips/create" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'DISPATCHER']}><TripCreatePage /></ProtectedRoute>} />
              <Route path="/maintenance" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'SAFETY_OFFICER', 'FINANCE']}><MaintenancePage /></ProtectedRoute>} />
              <Route path="/fuel-expense" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'FINANCE']}><FuelExpensePage /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'FINANCE']}><AnalyticsPage /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute allowedRoles={['FLEET_MANAGER', 'FINANCE']}><ReportsPage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </FleetProvider>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
