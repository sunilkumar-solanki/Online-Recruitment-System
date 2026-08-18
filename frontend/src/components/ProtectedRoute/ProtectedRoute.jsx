import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const storedUser = localStorage.getItem("loggedInUser");
  if (!storedUser) {
    return <Navigate to="/" replace />;
  }
  const user = JSON.parse(storedUser);
  if (allowedRole && user.role !== allowedRole) {
    if (user.role === "Admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (user.role === "Applicant") {
      return <Navigate to="/applicant/jobs" replace />;
    }
    return <Navigate to="/" replace />;
  }
  return children;
}

export default ProtectedRoute;
