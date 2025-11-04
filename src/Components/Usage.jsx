import React from "react";
import "../styles/Usage.scss";

import dashboardImg from "../assets/manage-dashboard.png";
import icon1 from "../assets/icons-1.png";
import icon2 from "../assets/icons-2.png";
import icon3 from "../assets/icons-3.png";

const Usage = () => {
  return (
    <div className="usage-section">
    
      <div className="usage-content">
        <h1>Keep track of all usage</h1>
        <p>
          Tracking all usages for efficient management and comprehensive
          oversight.
        </p>

        <ul className="usage-list">
          <li>⚡ Comprehensive Usage Monitoring</li>
          <li>✅ Efficient Management</li>
          <li>📊 Enhanced Oversight</li>
        </ul>

        <button className="watchlist-btn">
          Go to Watchlist <span className="arrow">→</span>
        </button>
      </div>

     
      <div className="usage-image">
        <img src={dashboardImg} alt="Dashboard Overview" />
      </div>

      
      <div className="usage-icons">
        <div className="icon-box">
          <img src={icon1} alt="Real-time Tracking" />
          <h2>Real-time Tracking</h2>
          <p>Monitor your data and activity in real-time for instant insights.</p>
        </div>

        <div className="icon-box">
          <img src={icon2} alt="Smart Insights" />
          <h2>Smart Insights</h2>
          <p>Gain meaningful reports that help you make smarter decisions.</p>
        </div>

        <div className="icon-box">
          <img src={icon3} alt="Performance Boost" />
          <h2>Performance Boost</h2>
          <p>Optimize processes and enhance performance effortlessly.</p>
        </div>
      </div>
    </div>
  );
};

export default Usage;
