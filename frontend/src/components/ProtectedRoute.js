import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="app-bg" style={{ flexDirection: 'column', gap: 12 }}>
        <div className="logo-icon" style={{ width: 56, height: 56, fontSize: 28 }}>FR</div>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Poppins, sans-serif', fontSize: 16 }}>
          Loading ProfitBook...
        </p>
      </div>
    );
  }

  return user ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;
