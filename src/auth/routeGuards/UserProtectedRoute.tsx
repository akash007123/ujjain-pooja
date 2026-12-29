import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useUserAuth } from '../UserAuthContext';
import { useAdminAuth } from '../AdminAuthContext';

export function UserProtectedRoute() {
  const { isAuthenticated } = useUserAuth();
  const { isAuthenticated: isAdminAuthenticated } = useAdminAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // If an admin tries to open user-only customer routes without a user session, deny cleanly
    if (isAdminAuthenticated) {
      return <Navigate to="/403" state={{ requiredRole: 'USER', from: location.pathname }} replace />;
    }
    const returnTo = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?redirect=${encodeURIComponent(returnTo)}`} state={{ from: returnTo }} replace />;
  }

  return <Outlet />;
}
