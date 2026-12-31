import React from 'react';
import { Navigate, Route, Routes, useSearchParams } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import LogoutPage from './pages/LogoutPage';
import ChildRightsDetailPage from './pages/ChildRightsDetailPage';
import SupportPage from './pages/SupportPage';
import PrivacyPage from './pages/PrivacyPage';
import DashboardPage from './pages/DashboardPage';
import ChildrenPage from './pages/ChildrenPage';
import ImmunizationsPage from './pages/ImmunizationsPage';
import GrowthPage from './pages/GrowthPage';
import ActivitiesPage from './pages/ActivitiesPage';
import AppointmentsPage from './pages/AppointmentsPage';
import BookmarksPage from './pages/BookmarksPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ChildaChatbot from './components/ChildaChatbot';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="empty-state">Loading CHILDA...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AuthRedirect() {
  const [params] = useSearchParams();
  return <Navigate to={params.get('mode') === 'register' ? '/register' : '/login'} replace />;
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rights/:category" element={<ChildRightsDetailPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/auth" element={<AuthRedirect />} />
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
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ChildaChatbot />
    </>
  );
}
