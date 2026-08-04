import React, { useState } from 'react';
import Home from './pages/Home';
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';


function App() {
  return (
    <Routes>

      {/* Default Route */}

      <Route path="/" element={<PublicRoute><Navigate to="/login" replace /></PublicRoute>} />

      {/* Auth Routes */}
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route
        path="/Home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;
