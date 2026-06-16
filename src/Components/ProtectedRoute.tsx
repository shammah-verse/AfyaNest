import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { authStore } from '@/stores/authStore';
import { UserRole } from '@/types';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: UserRole | 'SPECIALIST' | 'CLIENT' | 'ADMIN';
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const { user, isAuthenticated } = authStore();

  if (!isAuthenticated() || !user) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user?.user_metadata?.role || user?.role;

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
