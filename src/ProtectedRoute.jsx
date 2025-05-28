import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

// Function to check if the user is authenticated
const isAuthenticated = () => {
  // This should match the key you use in localStorage in Login and App components
  const authStatus = localStorage.getItem("Login");
  console.log('ProtectedRoute: Checking auth. localStorage "Login" is:', authStatus);
  return authStatus === "yes";
};

const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  if (!isAuthenticated()) {
    alert("Please Login to access this page."); // Show popup before redirecting
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children; // If authenticated, render the child components
};

export default ProtectedRoute;