import React, { useState } from 'react';
import Home from './pages/Home';
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import { Toaster } from 'react-hot-toast';


function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            color: '#f3f4f6',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            fontSize: '0.95rem',
            padding: '12px 16px',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#070a13',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#070a13',
            },
          },
        }}
      />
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
    </>
  );
}

export default App;
