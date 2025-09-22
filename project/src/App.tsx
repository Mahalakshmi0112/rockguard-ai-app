import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import your layout and page components
import {DashboardLayout} from './components/DashboardLayout';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import PredictionsPage from './components/PredictionsPage';
import RiskVisualization from './components/RiskVisualization';
import AlertSystem from './components/AlertSystem';
import ContactManager from './components/ContactManager';

import './index.css';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <Router>
      <Routes>
        {/* Route for the login page */}
        <Route 
          path="/login" 
          element={
            isAuthenticated 
              ? <Navigate to="/dashboard" /> 
              : <LoginPage onLoginSuccess={handleLogin} />
          } 
        />
        
        {/* Main Protected Route */}
        <Route 
          path="/*" // This will match any path that isn't /login
          element={
            isAuthenticated 
              ? <MainRoutes /> 
              : <Navigate to="/login" />
          } 
        />
      </Routes>
    </Router>
  );
};

// A helper component to define all the routes within the dashboard
const MainRoutes: React.FC = () => (
  <Routes>
    <Route element={<DashboardLayout />}>
      {/* Nested routes render inside the DashboardLayout's <Outlet /> */}
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="predictions" element={<PredictionsPage />} />
      <Route path="risk-visualization" element={<RiskVisualization />} />
      <Route path="alerts" element={<AlertSystem />} />
      <Route path="contacts" element={<ContactManager />} />
      
      {/* A redirect from the base path to the dashboard */}
      <Route path="*" element={<Navigate to="dashboard" />} />
    </Route>
  </Routes>
);

export default App;