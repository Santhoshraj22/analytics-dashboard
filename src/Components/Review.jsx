import React from "react";
import "../styles/Review.scss";

const Review = () => {
  return (
    <div className="review-section">
      
      <div className="review-container">
        <div className="review">
          <p className="review-text">
            “This product has completely changed the way I work. It's fast,
            reliable, and easy to use.”
          </p>
          <p className="review-author"> John Anderson, Product Manager</p>
        </div>

        <div className="review">
          <p className="review-text">
            “A great experience from start to finish. The interface is smooth
            and the support team is amazing!”
          </p>
          <p className="review-author"> Priya Sharma, UI/UX Designer</p>
        </div>

        <div className="review">
          <p className="review-text">
            “Superb performance and intuitive design. I would highly recommend
            this to anyone.”
          </p>
          <p className="review-author"> Michael Chen, Software Engineer</p>
        </div>
      </div>
      
    </div>
  );
};

export default Review;
