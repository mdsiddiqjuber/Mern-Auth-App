import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
  const jwtToken = localStorage.getItem("jwtToken");
  if (!jwtToken) {
    return <Navigate to="/login" />;
  }
  return children;
}