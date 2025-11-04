import React from "react";
import "../styles/Footer.scss";
import Appstore from "../assets/app-store.png";
import Playstore from "../assets/play-store.png";
import Linkedin from "../assets/LIND-MEDIA.png";
import Twitter from "../assets/X-MEDIA.png";
import FooterImg from "../assets/footer-img.png";
import Arrow from "../assets/arrow.png";

const Footer = () => {
  return (
    <div className="footer-section">
   
      <div className="footer-left">
        <h1>
          Manage your sales and analytics at one place
        </h1>

        <div className="footer-subtext">
          <img src={Arrow} alt="Arrow" className="arrow-icon" />
          <p>
            Empowering Your Projects,
            <br />
            Enhancing Your Success, Every Step of the Way.
          </p>
        </div>

        <div className="footer-socials">
          <img src={Linkedin} alt="LinkedIn" />
          <img src={Twitter} alt="Twitter" />
          <img src={Linkedin} alt="LinkedIn" />
         
        </div>

        <p className="footer-credit">© ropflow.in</p>
      </div>

      
      <div className="footer-center">
        <h4>Download our App</h4>
        <div className="download-buttons">
          <img src={Playstore} alt="Play Store" className="store-btn" />
          <img src={Appstore} alt="App Store" className="store-btn" />
        </div>
      </div>

     
      <div className="footer-right">
        <img src={FooterImg} alt="Footer Visual" className="footer-img" />
        <p className="privacy-link">Privacy Policy</p>
      </div>
    </div>
  );
};

export default Footer;
