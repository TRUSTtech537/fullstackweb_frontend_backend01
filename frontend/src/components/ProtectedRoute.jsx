/*
  Protected Route Component
*/

import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {

  const token = localStorage.getItem('token');

  // If token missing redirect to login
  if (!token) {
    return <Navigate to='/' />;
  }

  return children;

}

export default ProtectedRoute;