//This protects specific dashboards based on the user's UserRole.//

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { UserRole } from '../types/UserRole';

interface Props {
  allowedRoles: UserRole[];
}

const ProtectedRoute = ({ allowedRoles }: Props) => {
  const { auth } = useAuth();
  const user = auth.user;

  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user?.role as UserRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
