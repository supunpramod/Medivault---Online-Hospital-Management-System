import React from 'react';
import { Navigate } from 'react-router-dom';
import { User } from '../types';

interface Props {
  user: User;
  allowedRoles: Array<'patient' | 'doctor' | 'admin'>;
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({ user, allowedRoles, children }) => {
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
