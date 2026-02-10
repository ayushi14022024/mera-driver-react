import { Navigate, Outlet } from "react-router-dom";
import React from "react";

const ProtectedRoute = () => {
  const email = localStorage.getItem("email");
  const userId = localStorage.getItem("userId");
 const roleName = localStorage.getItem("roleName");
  // Agar data nahi mila → login page par redirect karo
  if (!email || !userId || !roleName) {
    // return <Navigate to="/login" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
