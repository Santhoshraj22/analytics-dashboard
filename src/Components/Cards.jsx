import React from "react";
import "../styles/Cards.scss";

import histroy from "../assets/history-card.png";
import combaine from "../assets/combine-card.png";
import datacard from "../assets/date-card.png";

const Cards = () => {
  return (
    <div className="cards-section">
      <h1>Track What </h1>
      <h1>Matters to You </h1>

      <div className="cards-container">
      
        <div className="card">
          <img src={histroy} alt="QR Code Analysis" />
          <h3>Secure Analysis</h3>
          <p>
            Scan and access your data instantly with encrypted integrations for maximum security.
          </p>
        </div>

      
        <div className="card">
          <img src={combaine} alt="Combined Dashboard" />
          <h3>Unified Dashboard</h3>
          <p>
            View all your connected data sources in one powerful and simple dashboard interface.
          </p>
        </div>

       
        <div className="card">
          <img src={datacard} alt="Data Overview" />
          <h3>Smart Insights</h3>
          <p>
            AI-driven recommendations help you optimize workflows and make smarter decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cards;
