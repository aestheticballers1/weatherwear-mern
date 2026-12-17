
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/useAuth";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";

const PlaceholderPage = ({ title }) => (
  <main className="min-h-screen bg-slate-50 p-10">
    <h1 className="text-3xl font-bold text-slate-900">
      {title}
    </h1>
    <p className="mt-3 text-slate-500">
      WeatherWear development in progress.
    </p>
  </main>
);

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return isAuthenticated
    ? <Navigate to="/dashboard" replace />
    : children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      <Route element={<ProtectedRoute />}>
  <Route element={<DashboardLayout />}>
    <Route
  path="/dashboard"
  element={<Dashboard />}
/>

    <Route
      path="/forecast"
      element={<PlaceholderPage title="Five-Day Forecast" />}
    />

    <Route
      path="/history"
      element={<PlaceholderPage title="Weather History" />}
    />

    <Route
      path="/saved-outfits"
      element={<PlaceholderPage title="Saved Outfits" />}
    />

    <Route
      path="/profile"
      element={<PlaceholderPage title="Profile & Preferences" />}
    />
  </Route>
</Route>

      <Route
        path="*"
        element={<PlaceholderPage title="404 - Page Not Found" />}
      />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
