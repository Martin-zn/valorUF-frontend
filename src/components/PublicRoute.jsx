// src/components/PublicRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';

function PublicRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated');

  if (isAuthenticated) {
    // Si SÍ está autenticado, no debe ver el Login.
    // Lo redirigimos a la página principal.
    return <Navigate to="/" replace />;
  }

  // Si NO está autenticado, le mostramos lo que pidió (el Login).
  return children;
}

export default PublicRoute;