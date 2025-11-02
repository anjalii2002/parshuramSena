import React from "react";
import "../Admin.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="logo"> Admin Panel</span>
      </div>
      <div className="navbar-center">
        <input type="text" className="search-bar" placeholder="🔍 खोजें..." />
      </div>
      <div className="navbar-right">
        <div className="icon">🔔</div>
        <div className="icon">⚙️</div>
        <div className="profile">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="profile"
            className="profile-pic"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
