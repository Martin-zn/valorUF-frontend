import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ConsultaUF from "./pages/ConsultaUF";
import "./App.css"; // Crearemos este archivo para estilos
import PublicRoute from "./components/PublicRoute";
import ProtectedLayout from "./layout/ProtectedLayout";
// import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
    
    <Routes>
      <Route 
          path="/login" 
          element={
            <PublicRoute> 
              <Login />
            </PublicRoute>
          } 
        />
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<ConsultaUF />} />
        {/* otras ... */}
      </Route>
    </Routes>
    </>
  );
}
export default App;
