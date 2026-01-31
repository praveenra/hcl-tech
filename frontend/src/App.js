import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RegisterForm from './authentication/register';
import LoginForm from './authentication/login';
import Dashboard from "./dashboards/dashboard";
import Layout from "./navbars/nav";

function App() {
  // Auth state
  const [auth, setAuth] = useState(localStorage.getItem("auth") === "true");

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LoginForm setAuth={setAuth} />} />
        <Route path="/login" element={<LoginForm setAuth={setAuth} />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Protected route */}
        <Route 
          path="/dashboard" 
          element={
            auth ? <Layout><Dashboard /></Layout> : <Navigate to="/login" replace />
          } 
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
