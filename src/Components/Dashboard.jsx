import React from "react";
import dashboardImg from "../assets/main-dashboard.png";

import "../styles/Dashboard.scss";

const Dashboard = () => {
  return (
    <div className="dashboard-page">
    
      <img src={dashboardImg} alt="Dashboard" className="dashboard-image" />
    </div>
  );
};

export default Dashboard;
