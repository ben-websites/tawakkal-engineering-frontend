import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

export function ProtectedAdminRoute() {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F1EB] p-6">
        <img
          src="/tawakkal-engineering-icon.svg"
          alt="Tawakkal Engineering"
          className="h-12 w-12 animate-pulse"
        />
        <p className="mt-4 text-sm font-medium text-stone-600">
          Verifying administrator access...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
