import React from "react";
import "../styles/Media.scss";
import media from "../assets/list-of-media.png";
import qr from "../assets/bar-code-scan.png";

const Media = () => {
  return (
    <div className="media-section">
     
      <div className="media-box left">
        <h2>Timely alerts & sync ups</h2>
        <p>
          Pick winning stocks confidently with 130+ filters or create your own
          goal-based screens for better management.
        </p>

        <div className="notification-box">
          <h4>Notification Title</h4>
          <p>
            Pick winning stocks confidently with 130+ filters or create your own
            goal-based screens.
          </p>
          
        </div>
        <h3>Encrypted integration across</h3>
        <p>
          Pick winning stocks confidently with 130+ filters or create your own
          goal-based screens for better management.
        </p>
        <div className="media-image">
          <img src={qr} alt="AI Optimisation Preview" />
        </div>

      </div>

     
      <div className="media-box right">
        <h2>AI suggested optimisation</h2>
        <p>
          Our AI analyses data patterns and suggests optimisations to help you
          make smarter decisions effortlessly.
        </p>

        <div className="media-image">
          <img src={media} alt="AI Optimisation Preview" />
        </div>
      </div>
    </div>
  );
};

export default Media;
