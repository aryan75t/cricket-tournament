import React from 'react';
import './Prizes.css';

function Prizes() {
  const prizes = [
    {
      position: "प्रथम",
      amount: "₹15,000",
      sponsor: "श्रीमती नीतू रविन्द्र जी धोटे",
      title: "(सरपंच, ग्रा.प. लालावाड़ी)",
      color: "#FFD700",
      icon: "🏆"
    },
    {
      position: "द्वितीय",
      amount: "₹7,000",
      sponsor: "श्रीमती मालती फुलचंद जी मोड़क",
      title: "(जनपद सदस्य)",
      color: "#C0C0C0",
      icon: "🥈"
    },
    {
      position: "तृतीय",
      amount: "₹3,500",
      sponsor: "माँ शारदा क्रिकेट क्लब",
      title: "लालावाड़ी",
      color: "#CD7F32",
      icon: "🥉"
    }
  ];

  const specialAwards = [
    { icon: "🏏", title: "मैन ऑफ द सीरीज" },
    { icon: "🥎", title: "बेस्ट बॉलर" },
    { icon: "🏏", title: "बेस्ट बैट्समैन" }
  ];

  const attractivePrizes = [
    { icon: "🏆", title: "विजेता टीम ट्रॉफी" },
    { icon: "🥇", title: "व्यक्तिगत पदक" },
    { icon: "🎖️", title: "प्रमाण पत्र" },
    { icon: "🎁", title: "विशेष उपहार" }
  ];

  return (
    <section className="prizes-section">
      <h2 className="section-title">
        <span className="icon">🏆</span>
        इनाम एवं पुरस्कार
      </h2>
      
      <div className="prizes-grid">
        {prizes.map((prize, index) => (
          <div 
            key={index} 
            className="prize-card"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="prize-icon" style={{ color: prize.color }}>
              {prize.icon}
            </div>
            <h3 className="prize-position">{prize.position}</h3>
            <div className="prize-amount">{prize.amount}</div>
            <div className="sponsor-info">
              <p className="sponsor-name">{prize.sponsor}</p>
              <p className="sponsor-title">{prize.title}</p>
            </div>
            <div className="prize-shine"></div>
          </div>
        ))}
      </div>

      <div className="special-awards">
        <h3>🎁 आकर्षक पुरस्कार (फाइनल)</h3>
        <div className="awards-list">
          {specialAwards.map((award, index) => (
            <div key={index} className="award-item">
              <span className="award-icon">{award.icon}</span>
              <span className="award-title">{award.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="attractive-prizes">
        <h3>🌟 अन्य आकर्षक पुरस्कार</h3>
        <div className="attractive-grid">
          {attractivePrizes.map((prize, index) => (
            <div key={index} className="attractive-item">
              <span className="attractive-icon">{prize.icon}</span>
              <span className="attractive-title">{prize.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Prizes;
