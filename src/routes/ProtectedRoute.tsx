import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';

interface ProtectedRouteProps {
  isAllowed: boolean;
  redirectTo?: string;
}

export function ProtectedRoute({
  isAllowed,
  redirectTo = ROUTES.HOME,
}: ProtectedRouteProps) {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
