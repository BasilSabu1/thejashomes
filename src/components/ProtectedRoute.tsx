import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isLogin = localStorage.getItem('isLogin');
  
  return isLogin === 'true' ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
