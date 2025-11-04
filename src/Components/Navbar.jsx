import React from "react";
import heroImg from "../assets/banner-avater.png"; // background image
import logo from "../assets/LOGO.png";
import "../styles/Navbar.scss";

const Navbar = () => {
  return (
    <div className="hero-section">
     
      <img src={heroImg} alt="Hero Background" className="hero-bg" />

     
      <div className="overlay"></div>

    
      <nav className="hero-navbar">
        <img src={logo} alt="Logo" className="hero-logo" />

        <ul className="nav-links">
          <li><a href="#">Features</a></li>
          <li><a href="#">Resources</a></li>
          <li><a href="#">Comparison</a></li>
          <li><a href="#">Blogs</a></li>
        </ul>
      </nav>

      
      <div className="hero-content">
        <div className="hero-badge">
          Raised $1.5 Million funding • <span>Read More →</span>
        </div>

        <h1>
          Manage your sales <br />
          and analytics at one place
        </h1>

        <p>
          Empowering your projects and enhancing your success—<br />
          every step of the way.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-white">Buy Template</button>
          <button className="btn btn-green">Book Demo</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
