import React from "react";
import Amount from "../assets/Amont.png";
import Award from "../assets/pro-certificate.png";
import Rank from "../assets/Ranking position.png";
import "../styles/About.scss";

const About = () => {
  return (
    <div className="about-section">
             <div className="about-image">
             <h1>Focus on what matters</h1>
          <img src={Amount} alt="Dashboard Overview" />
        </div>
     
      <div className="about-left">
        <div className="award-card">
          <img src={Award} alt="Award" className="award-img" />
          <img src={Rank} alt="Rank" className="rank-img" />
          
         
        </div>
      </div>

      
      <div className="about-right">
    
        <div className="stats-container">
          <div className="stat">a
            <h1>40.00,000 +</h1>
            <p>Users Love Tickertape</p>
          </div>
          <div className="stat">
            <h1>4.9★</h1>
            <p>Google Rating</p>
          </div>
          <div className="stat">
            <h1>100Cr+</h1>
            <p>Transaction Value</p>
          </div>
        </div>
   
      </div>
    </div>
  );
};

export default About;
