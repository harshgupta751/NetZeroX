import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPage from './components/auth/AuthPage';
import SinglePageLayout from './components/layout/SinglePageLayout';
import DashboardPage from './components/pages/DashboardPage';
import LearnMoreSection from './components/sections/LearnMoreSection';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import TermsOfService from './components/pages/TermsOfService';
import CookiePolicy from './components/pages/CookiePolicy';
import LoadingSpinner from './components/ui/LoadingSpinner';
import './styles/globals.css';
import './styles/animations.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  return user ? children : <Navigate to="/learn-more" replace />;
};

// Public Route Component (redirect to main if logged in)
const PublicRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  return !user ? children : <Navigate to="/" replace />;
};

// Public Legal Route Component (always accessible, no redirect)
const PublicLegalRoute = ({ children }) => {
  const { isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  return children;
};

const AppContent = () => {
  return (
    <Router>
      <div className="min-h-screen bg-dark-100 text-white">
        <AnimatePresence mode="wait">
          <Routes>
            {/* Public Legal Routes (Always Accessible) */}
            <Route path="/privacy-policy" element={
              <PublicLegalRoute>
                <PrivacyPolicy />
              </PublicLegalRoute>
            } />
            <Route path="/terms-of-service" element={
              <PublicLegalRoute>
                <TermsOfService />
              </PublicLegalRoute>
            } />
            <Route path="/cookie-policy" element={
              <PublicLegalRoute>
                <CookiePolicy />
              </PublicLegalRoute>
            } />
            
            {/* Public Routes (Redirect to main if logged in) */}
            <Route path="/learn-more" element={
              <PublicRoute>
                <LearnMoreSection />
              </PublicRoute>
            } />
            <Route path="/auth" element={
              <PublicRoute>
                <AuthPage />
              </PublicRoute>
            } />
            
            {/* Main App Routes (Protected) */}
            <Route path="/" element={
              <ProtectedRoute>
                <SinglePageLayout />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />
            
            {/* Fallback redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;