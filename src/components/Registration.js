import React, { useState } from 'react';
import './Registration.css';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyqrqD-W-U-CMwrdBOuzZhqalY-6QAp5z8snLiig_v7O2HlTFmLlgYB4R3k2sGFgEmk/exec';

function Registration() {
  const [teamName, setTeamName] = useState('');
  const [captainName, setCaptainName] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegistration = async (e) => {
    e.preventDefault();
    if (teamName && captainName && contactNo) {
      setIsSubmitting(true);
      
      // Create form data
      const formData = new FormData();
      formData.append('teamName', teamName);
      formData.append('captainName', captainName);
      formData.append('contactNo', contactNo);
      
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: formData,
          mode: 'no-cors'
        });
        
        // Since no-cors doesn't return readable response, assume success
        setShowSuccess(true);
        setTeamName('');
        setCaptainName('');
        setContactNo('');
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      } catch (error) {
        console.error('Error:', error);
        alert('पंजीकरण में त्रुटि हुई। कृपया पुनः प्रयास करें।');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section className="registration-section">
      <h2 className="section-title">
        <span className="icon">📝</span>
        टीम पंजीकरण
      </h2>
      
      <div className="registration-container">
        <form className="registration-form" onSubmit={handleRegistration}>
          <div className="form-group">
            <label htmlFor="teamName">
              <span className="label-icon">🏏</span>
              टीम का नाम
            </label>
            <input
              type="text"
              id="teamName"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="अपनी टीम का नाम दर्ज करें"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="captainName">
              <span className="label-icon">👤</span>
              कप्तान का नाम
            </label>
            <input
              type="text"
              id="captainName"
              value={captainName}
              onChange={(e) => setCaptainName(e.target.value)}
              placeholder="कप्तान का नाम दर्ज करें"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contactNo">
              <span className="label-icon">📞</span>
              संपर्क नंबर
            </label>
            <input
              type="tel"
              id="contactNo"
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
              placeholder="संपर्क नंबर दर्ज करें"
              required
            />
          </div>

          <button type="submit" className="register-button" disabled={isSubmitting}>
            <span className="button-icon">{isSubmitting ? '⏳' : '✓'}</span>
            {isSubmitting ? 'भेजा जा रहा है...' : 'पंजीकरण करें'}
          </button>

          {showSuccess && (
            <div className="success-message">
              <span className="success-icon">✓</span>
              पंजीकरण सफल! हम जल्द ही आपसे संपर्क करेंगे।
            </div>
          )}
        </form>

        <div className="registration-info">
          <div className="info-card">
            <span className="info-icon">💰</span>
            <h3>प्रवेश शुल्क</h3>
            <p className="info-highlight">₹600/-</p>
          </div>
          <div className="info-card">
            <span className="info-icon">👥</span>
            <h3>टीम साइज</h3>
            <p className="info-highlight">11-15 खिलाड़ी</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Registration;
