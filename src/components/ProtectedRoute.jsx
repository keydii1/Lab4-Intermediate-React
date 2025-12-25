import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Section 8: ProtectedRoute Component
 * - Checks AuthContext for authentication
 * - Renders Outlet if authenticated
 * - Redirects to login if not authenticated
 */
function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // Redirect to login page, replace prevents going back
    return <Navigate to="/" replace />;
  }

  // Render child routes
  return <Outlet />;
}

export default ProtectedRoute;
