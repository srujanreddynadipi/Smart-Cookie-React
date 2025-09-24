// src/components/ProtectedRoute.tsx

import React from 'react';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  userType?: string;  // Add userType prop to the interface
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, userType }) => {
  // Here you can use the userType prop to restrict access to certain routes
  // For example, you can check if the userType is 'admin' and conditionally render the children
  if (userType && userType !== 'admin') {
    return <div>Access Denied</div>;  // Or redirect to a different page
  }

  return <>{children}</>;  // If the user passes the check, render the children
};

export default ProtectedRoute;
