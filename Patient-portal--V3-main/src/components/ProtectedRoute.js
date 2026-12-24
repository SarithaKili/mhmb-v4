import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  // Demo mode: Set to true to bypass authentication for demo purposes
  const demoMode = true;

  console.log("PrivateRoute: demoMode =", demoMode);

  if (demoMode) {
    console.log("PrivateRoute: Demo mode enabled, bypassing authentication");
    return <Outlet />;
  }

  const token = localStorage.getItem("authToken");
  const userType = localStorage.getItem("userType");
  console.log("PrivateRoute check:", { token, userType });

  return token && userType === "Patient" ? <Outlet /> : <Navigate to="/user/login" />;
};

export default PrivateRoute;