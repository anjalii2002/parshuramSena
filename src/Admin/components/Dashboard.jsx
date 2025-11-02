import React from "react";
import "../Admin.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2>👋 स्वागत है, एडमिन!</h2>

      <div className="cards">
        <div className="card gradient1">
          <h3>1,250</h3>
          <p>कुल यूज़र्स</p>
        </div>
        <div className="card gradient2">
          <h3>320</h3>
          <p>सक्रिय कोर्सेस</p>
        </div>
        <div className="card gradient3">
          <h3>87%</h3>
          <p>एंगेजमेंट</p>
        </div>
        <div className="card gradient4">
          <h3>12</h3>
          <p>लंबित रिपोर्ट्स</p>
        </div>
      </div>

      <div className="chart-table">
        <div className="chart">
          📊 <h3>एनालिटिक्स</h3>
          <div className="chart-placeholder">Chart Coming...</div>
        </div>
        <div className="table-section">
          <h3>नए यूज़र्स</h3>
          <table>
            <thead>
              <tr>
                <th>नाम</th><th>ईमेल</th><th>स्टेटस</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>अंजलि</td><td>anjali@email.com</td><td>Active</td>
              </tr>
              <tr>
                <td>रवि</td><td>ravi@email.com</td><td>Inactive</td>
              </tr>
              <tr>
                <td>नेहा</td><td>neha@email.com</td><td>Active</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
