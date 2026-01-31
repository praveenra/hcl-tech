import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./nav.css";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    // Clear cookie or token
    document.cookie = "token=; max-age=0";
    navigate("/login");
  };

  return (
    <div className="layout">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">HealthTracker</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-logo">HealthTracker</div>
        <nav className="sidebar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/patients">Patients</Link>
          <Link to="/goals">Goals</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className={`main-content ${sidebarOpen ? "with-sidebar" : ""}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
