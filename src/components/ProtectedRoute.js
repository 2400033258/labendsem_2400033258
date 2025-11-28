import React from "react";
import { Navigate, useLocation } from "react-router-dom";

/**
 * A simple protected route wrapper.
 * If user is not authenticated (no token in localStorage) -> redirect to login.
 */
const isAuthenticated = () => {
  // In real app, check cookie, httpOnly token, or call an API.
  return !!localStorage.getItem("auth_token");
};

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    // preserve attempted URL in state so you can redirect back after login
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}
