import React, { useState } from "react";
import "../Admin.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "➡️" : "⬅️"}
        </button>
        {!collapsed && <h2 className="sidebar-title">🚩 परशुराम सेना</h2>}
      </div>
      <ul>
        <li className="active">📊 डैशबोर्ड</li>
                <Link to="/admin/users">  <li>👥 यूज़र्स</li></Link>

        <li>📘 कोर्सेस</li>
        <li>📑 रिपोर्ट्स</li>
        <li>⚙️ सेटिंग्स</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
