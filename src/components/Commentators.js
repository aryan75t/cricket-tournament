import React from 'react';
import './Commentators.css';

function Commentators() {
  const commentators = [
    "कुनाल पाटनकर",
    "नरेन्द्र (नंदू) नावंगे",
    "विकाश पुण्डे"
  ];

  return (
    <section className="commentators-section">
      <h2 className="section-title">
        <span className="icon">🎙️</span>
        विशेष कमेंटेटर
      </h2>
      <div className="commentators-grid">
        {commentators.map((name, index) => (
          <div 
            key={index} 
            className="commentator-card"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="mic-icon">🎙️</div>
            <h3>{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Commentators;
