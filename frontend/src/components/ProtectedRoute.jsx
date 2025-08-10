import React from "react";
import { Navigate } from "react-router-dom";
import authService from "../services/authService";

const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem("token");
  const user = authService.getUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0 && roles.indexOf(user.role) === -1) {
    return <div className="container mt-5"><h3>Access Denied</h3></div>;
  }

  return children;
};

export default ProtectedRoute;
