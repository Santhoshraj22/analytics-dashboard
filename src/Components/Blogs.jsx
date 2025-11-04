import React from "react";
import image1 from "../assets/image-section-one.png";
import image2 from "../assets/image-section-two.png";
import image3 from "../assets/image-section-three.png";
import "../styles/Blogs.scss";

const Blogs = () => {
  return (
    <div className="blogs-section">
      <h1>Blogs and Newsroom Updates</h1>
      <p>
        A community for India’s investors to hang out and talk about investments
        and personal finance.
      </p>

      
      <div className="blogs-row">
        <div className="image-container large">
          <img src={image1} alt="Blog 1" />
          <div className="image-text">
            <h3>Investment Trends 2025</h3>
            <p>Discover the future of finance with expert insights Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident accusamus mollitia, odio quis illum esse! Tempora inventore totam laudantium nam..</p>
          </div>
        </div>

        <div className="image-container small">
          <img src={image2} alt="Blog 2" />
          <div className="image-text">
            <h3>Smart Budgeting</h3>
            <p>Learn how to manage your money efficiently Lorem  quidem enim eum iure omnis quam reprehenderit unde. Labore.</p>
          </div>
        </div>
      </div>

     
      <div className="image-container full">
        <img src={image3} alt="Blog 3" />
        <div className="image-text">
          <h3>Global Market Insights</h3>
          <p>Stay updated with the latest financial developments Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus, suscipit..</p>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
