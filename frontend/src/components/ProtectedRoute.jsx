import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRoles &&
    user.role !== "super_admin" &&
    !allowedRoles.includes(user.role)
  ) {
    return (
      <div className="container card">
        <h2>Access Denied</h2>
        <p>Your role ({user.role}) does not have permission to view this page.</p>
      </div>
    );
  }

  return children;
}
