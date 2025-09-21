import { Navigate } from "react-router-dom";
import { getToken } from "../utils/jwt";

export default function ProtectedRoute({ children, role }) {
  const token = getToken();
  if (!token) return <Navigate to="/login" replace />;

  const user = JSON.parse(atob(token));
  if (role && user.role !== role) return <Navigate to="/brands" replace />;

  return children;
}
