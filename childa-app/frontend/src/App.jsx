import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ChildrenPage from './pages/ChildrenPage';
import ImmunizationsPage from './pages/ImmunizationsPage';
import GrowthPage from './pages/GrowthPage';
import ActivitiesPage from './pages/ActivitiesPage';
import AppointmentsPage from './pages/AppointmentsPage';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="empty-state">Loading CHILDA...</div>;
  return user ? children : <Navigate to="/auth" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/children" element={<ChildrenPage />} />
        <Route path="/immunizations" element={<ImmunizationsPage />} />
        <Route path="/growth" element={<GrowthPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
