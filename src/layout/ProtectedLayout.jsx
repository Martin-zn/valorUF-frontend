import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar'; 

function ProtectedLayout() {
  const isAuthenticated = localStorage.getItem('isAuthenticated');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-gray-100">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default ProtectedLayout;
