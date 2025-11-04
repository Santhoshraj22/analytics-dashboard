import React, { useState } from "react";
import "../styles/Video.scss";
import video from "../assets/lapbanner.png";

const Video = () => {
  const [activeView, setActiveView] = useState("creator");

  return (
    <div className="video-section">
      <h1>Focus on what matters</h1>
      <p>Check out how both end of forms look like for our users.</p>

      <div className="video-buttons">
        <button
          className={`btn ${activeView === "creator" ? "active" : ""}`}
          onClick={() => setActiveView("creator")}
        >
          Creator View
        </button>

        <button
          className={`btn ${activeView === "user" ? "active" : ""}`}
          onClick={() => setActiveView("user")}
        >
          End User View
        </button>
      </div>

      <div className="video-image">
        <img src={video} alt="Video Preview" />
      </div>
    </div>
  );
};

export default Video;
