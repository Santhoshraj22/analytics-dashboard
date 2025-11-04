import React, { useState } from "react";
import "../styles/Questions.scss";

const faqData = [
  {
    question: "How does the platform ensure data security?",
    answer:
      "We use end-to-end encryption, regular audits, and multi-layer authentication to protect user data.",
  },
  {
    question: "Can I track my investment performance in real time?",
    answer:
      "Yes! Our dashboard provides live updates, insights, and performance analytics for all your assets.",
  },
  {
    question: "Is there a mobile app version available?",
    answer:
      "Absolutely! You can download our mobile app from the Play Store or App Store to stay updated anytime.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can reach us via email or our 24/7 chat support for quick assistance with any issues.",
  },
];

const Questions = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <h1>Frequently Asked Questions</h1>
      <p>
        A community for India’s investors to hang out and talk about
        investments and personal finance.
      </p>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-card ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <h3>{item.question}</h3>
              <span>{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && <p className="faq-answer">{item.answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questions;
