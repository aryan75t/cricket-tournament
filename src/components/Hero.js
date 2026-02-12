import React, { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero">
      <div className="cricket-ball" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
      <div className="cricket-bat" style={{ transform: `rotate(${scrollY * 0.1}deg)` }}></div>
      
      <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
        <div className="title-wrapper">
          <h1 className="main-title">माँ शारदा क्रिकेट क्लब</h1>
          <div className="title-accent"></div>
        </div>
        <h2 className="subtitle">टेनिस बॉल क्रिकेट प्रतियोगिता</h2>
        <div className="year">2026</div>
      </div>

      <div className="hero-details">
        <div className="detail-card">
          <span className="icon">📅</span>
          <div className="detail-text">
            <h3>प्रारंभ</h3>
            <p>10 फरवरी 2026</p>
          </div>
        </div>
        
        <div className="detail-card">
          <span className="icon">💰</span>
          <div className="detail-text">
            <h3>प्रवेश शुल्क</h3>
            <p>₹600/-</p>
          </div>
        </div>
        
        <div className="detail-card location-card" onClick={() => window.open('https://maps.app.goo.gl/AkBATg1tbkoKSWrb8', '_blank')}>
          <span className="icon">📍</span>
          <div className="detail-text">
            <h3>स्थान</h3>
            <p>माँ शारदा क्रिकेट ग्राउंड</p>
            <p className="location-sub">लालावाड़ी (आमला) - मैप देखें</p>
          </div>
        </div>
        
        <div className="detail-card final-card">
          <span className="icon">🏆</span>
          <div className="detail-text">
            <h3>फाइनल</h3>
            <p>22 फरवरी 2026</p>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">↓</div>
      </div>
    </section>
  );
}

export default Hero;
