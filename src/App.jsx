import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeDetails from './components/EmployeeDetails';
import PhotoResult from './components/PhotoResult';
import BarChart from './components/BarChart';
import MapView from './components/MapView';
import Navigation from './components/Navigation';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route 
              path="/*" 
              element={
                <ProtectedRoute>
                  <Navigation />
                  <div className="pt-16">
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/employees" element={<EmployeeList />} />
                      <Route path="/employee/:id" element={<EmployeeDetails />} />
                      <Route path="/photo-result" element={<PhotoResult />} />
                      <Route path="/chart" element={<BarChart />} />
                      <Route path="/map" element={<MapView />} />
                    </Routes>
                  </div>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;