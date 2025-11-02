import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import "./Admin.css";

const Admin = () => {
  return (
    <div className="admin-container">
      <Navbar />
      <div className="admin-body">
        <Sidebar />
        <Dashboard />
      </div>
    </div>
  );
};

export default Admin;
