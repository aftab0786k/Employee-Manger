import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username, password) => {
    if (username === 'testuser' && password === 'Test123') {
      setIsAuthenticated(true);
      localStorage.setItem('isAuthenticated', 'true');
      await fetchEmployees();
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    setEmployees([]);
    setCapturedPhoto(null);
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch('/data.json'); // GET method by default
      if (response.ok) {
        const data = await response.json();
        setEmployees(Array.isArray(data.fakeEmployeeData) ? data.fakeEmployeeData : []);
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    isAuthenticated,
    employees,
    capturedPhoto,
    loading,
    login,
    logout,
    fetchEmployees,
    setCapturedPhoto
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};