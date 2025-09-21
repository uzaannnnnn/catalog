import { Navigate } from "react-router-dom";
import { getToken } from "../utils/jwt";

export default function GuestRoute({ children }) {
  return !getToken() ? children : <Navigate to="/brands" replace />;
}
