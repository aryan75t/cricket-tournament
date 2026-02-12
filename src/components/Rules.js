import React from 'react';
import './Rules.css';

function Rules() {
  const rules = [
    "कमेटी एवं निर्णायक का निर्णय अंतिम एवं सर्वमान्य होगा।",
    "समय पर उपस्थित न होने पर विपक्षी टीम को विजय घोषित किया जायेगा।",
    "LBW बंद रहेगा, बाकी सभी नियम चालू रहेंगे।",
    "बॉल कमेटी द्वारा ही दी जायेगी।",
    "चोट लगने पर खिलाड़ी स्वयं जिम्मेदार होगा।"
  ];

  return (
    <section className="rules-section">
      <h2 className="section-title">
        <span className="icon">⚖️</span>
        नियम व शर्तें
      </h2>
      <div className="rules-container">
        {rules.map((rule, index) => (
          <div 
            key={index} 
            className="rule-item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="rule-number">{index + 1}</div>
            <p>{rule}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rules;
