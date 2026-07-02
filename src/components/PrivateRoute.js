import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// Wrap any route element with <PrivateRoute> to require authentication.
// Usage: <Route path="/add" element={<PrivateRoute><StudentForm /></PrivateRoute>} />
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.authState);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
